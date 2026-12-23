import { execFileSync } from 'node:child_process'
import { appendFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

const repo = 'kahved/FreeTube-SilenceSkip-Tabs'
const upstream = 'https://github.com/FreeTubeApp/FreeTube.git'
const ledger = 'upstream-observations'
const delay = 72 * 3600
const sha = /^[a-f0-9]{40}$/
const git = (...args) => execFileSync('git', args, { input: '', encoding: 'utf8', maxBuffer: 32e6 }).trim()
const gh = (...args) => execFileSync('gh', args, { encoding: 'utf8' }).trim()
const branch = (base, tip) => 'candidate/sync-' + base + '-' + tip
const remote = name => git('ls-remote', 'origin', 'refs/heads/' + name).split(/\s/)[0]

function report (message) {
  console.log(message)
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, message + '\n\n')
}

// Newest observations first. An observed rewrite breaks continuity.
export function eligible (history, now, ancestor, included) {
  for (let i = 0; i < history.length; i++) {
    const { tip, seen } = history[i]
    if (i && !ancestor(tip, history[i - 1].tip)) break
    if (included(tip)) break
    if (now - seen >= delay) return tip
  }
}

function ancestor (from, to) {
  try {
    git('merge-base', '--is-ancestor', from, to)
    return true
  } catch (error) {
    if (error.status !== 1) throw error
    return false
  }
}

function observations () {
  const previous = remote(ledger)
  const history = []
  if (previous) {
    git('fetch', '--no-tags', 'origin', 'refs/heads/' + ledger)
    for (const line of git('log', '--first-parent', '--format=%ct %s', previous).split('\n')) {
      const [time, id] = line.split(' ')
      if (!sha.test(id)) throw new Error('Invalid observation')
      history.push({ tip: id, seen: Number(time) })
    }
  }
  return { previous, history }
}

function observe (base) {
  git('fetch', '--no-tags', upstream, 'refs/heads/development')
  const tip = git('rev-parse', 'FETCH_HEAD')
  const { previous, history } = observations()
  // Store only transitions. Keep the first timestamp across repeated checks.
  if (history[0]?.tip !== tip) {
    const tree = git('mktree')
    const record = git('commit-tree', tree, ...(previous ? ['-p', previous] : []), '-m', tip)
    git('push', 'origin', record + ':refs/heads/' + ledger)
    history.unshift({ tip, seen: Number(git('show', '-s', '--format=%ct', record)) })
  }
  report('Development ' + tip + ' · first seen ' + new Date(history[0].seen * 1000).toISOString() +
    ' · eligible from ' + new Date((history[0].seen + delay) * 1000).toISOString())
  // A rewritten tip may no longer be reachable in a fresh checkout.
  const reachable = (id, next) => {
    try {
      git('cat-file', '-e', id)
    } catch {
      return false
    }
    return ancestor(id, next)
  }
  return eligible(history, Date.now() / 1000, reachable, id => ancestor(id, base))
}

function mergeTree (base, tip) {
  const tree = git('merge-tree', '--write-tree', base, tip)
  if (!sha.test(tree)) throw new Error('Merge requires manual review')
  if (git('diff', '--name-only', base, tree, '--', '.github/workflows', '.github/actions', '_scripts/upstream-sync.mjs')) {
    throw new Error('Review automation changes manually before integration')
  }
  return tree
}

function prepare () {
  const base = git('rev-parse', 'HEAD')
  if (base !== remote('main')) throw new Error('Run again on current main')
  const tip = observe(base)
  if (!tip) return report('No outstanding observation has completed 72 hours.')
  const name = branch(base, tip)
  let candidate = remote(name)
  if (candidate) {
    if (git('show', '-s', '--format=%P', candidate) !== base + ' ' + tip ||
        git('rev-parse', candidate + '^{tree}') !== mergeTree(base, tip)) throw new Error('Candidate changed')
  } else {
    // Never check out upstream code in the write-enabled job.
    const tree = mergeTree(base, tip)
    candidate = git('commit-tree', tree, '-p', base, '-p', tip, '-m', 'Merge FreeTube development through ' + tip)
    if (base !== remote('main')) throw new Error('Main changed during preparation')
    git('push', 'origin', candidate + ':refs/heads/' + name)
  }
  report('[Candidate ' + candidate + '](https://github.com/' + repo + '/compare/' + base + '...' + candidate + ')')
  const runs = JSON.parse(gh('api', 'repos/' + repo + '/actions/workflows/validate-upstream.yml/runs?head_sha=' + candidate))
  const prior = runs.workflow_runs.find(run => run.head_branch === name)
  if (prior) {
    return report('[Review or retry validation](' + prior.html_url + ')')
  }
  gh('workflow', 'run', 'validate-upstream.yml', '--repo', repo, '--ref', name)
  report('Validation requested for ' + name)
}

export function classify (files, patch, releases) {
  if (releases.length) return 'Numbered release ' + releases.join(', ')
  const player = files.some(file => /player|\/Watch\/|\/playback|\/sabr/i.test(file))
  if (player && /buffer|seek|stream|codec|playback|media|audio|video|retry/i.test(patch)) return 'Playback changes'
  if (/CVE-\d{4}-|GHSA-|sanitize|contentSecurityPolicy|nodeIntegration|contextIsolation|certificate|permissionRequest/i.test(patch)) return 'Security-sensitive changes'
  if (player || files.some(file => /package.json|lock.yaml|security|^src\/main\//i.test(file))) return 'Review impact'
  return 'Routine'
}

function inspect () {
  const [head, base, tip, extra] = git('rev-list', '--parents', '-1', 'HEAD').split(' ')
  if (extra || !tip || process.env.GITHUB_REF_NAME !== branch(base, tip)) throw new Error('Unexpected candidate')
  const files = git('diff', '--name-only', base, head).split('\n')
  const patch = git('diff', '-U0', base, head, '--', 'src', 'package.json').split('\n').filter(line => /^[+-][^+-]/.test(line)).join('\n')
  git('fetch', '--no-tags', upstream, '+refs/tags/v*:refs/upstream-tags/v*')
  const releases = git('for-each-ref', '--merged=' + tip, '--no-merged=' + base, '--format=%(refname:short)', 'refs/upstream-tags')
    .split('\n').map(ref => ref.split('/').at(-1)).filter(tag => /^v\d+\.\d+\.\d+(-beta)?$/.test(tag))
  const reason = classify(files, patch, releases)
  if (reason === 'Review impact') console.warn('::warning::Review impact manually and request packages if needed.')
  const packages = !['Routine', 'Review impact'].includes(reason)
  report(reason + ' · [Review ' + files.length + ' files](https://github.com/' + repo + '/compare/' + base + '...' + head + ')')
  appendFileSync(process.env.GITHUB_OUTPUT, 'packages=' + packages + '\n')
}

export function verifyApproval (run, approved, current, parents, candidate) {
  const [base, tip] = parents
  if (!sha.test(approved) || parents.length !== 2 || !sha.test(tip) || base !== current ||
      candidate !== approved || run.head_sha !== approved || run.head_branch !== branch(base, tip) ||
      run.path !== '.github/workflows/validate-upstream.yml' || run.event !== 'workflow_dispatch' ||
      run.conclusion !== 'success' || run.head_repository?.full_name !== repo) throw new Error('Stale or unverified candidate')
}

function promote () {
  const { APPROVED, RUN_ID } = process.env
  if (!sha.test(APPROVED) || !/^\d+$/.test(RUN_ID)) throw new Error('Enter the full SHA and validation run ID')
  const run = JSON.parse(gh('api', 'repos/' + repo + '/actions/runs/' + RUN_ID))
  const parents = git('show', '-s', '--format=%P', APPROVED).split(' ')
  const base = remote('main')
  verifyApproval(run, APPROVED, base, parents, remote(branch(...parents)))
  const { history } = observations()
  const observed = history.findIndex(entry => entry.tip === parents[1])
  if (observed < 0 || Date.now() / 1000 - history[observed].seen < delay ||
      history.slice(0, observed).some(entry => !ancestor(parents[1], entry.tip))) {
    throw new Error('Candidate lacks a continuous 72-hour observation')
  }
  if (base !== git('rev-parse', 'HEAD')) throw new Error('Start from current main')
  if (git('rev-parse', APPROVED + '^{tree}') !== mergeTree(...parents)) throw new Error('Unexpected candidate contents')
  // The verified first parent guarantees a fast-forward. The lease rejects races.
  git('push', '--force-with-lease=refs/heads/main:' + base, 'origin', APPROVED + ':refs/heads/main')
  report('Promoted ' + APPROVED)
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (process.env.GITHUB_REPOSITORY !== repo) throw new Error('Fork only')
  if (process.argv[2] === 'inspect') inspect()
  else if (process.env.GITHUB_REF !== 'refs/heads/main') throw new Error('Main only')
  else if (process.argv[2] === 'prepare') prepare()
  else if (process.argv[2] === 'promote') promote()
  else throw new Error('Unknown operation')
}
