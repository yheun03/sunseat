import test from 'node:test'
import assert from 'node:assert/strict'
import { githubPagesTarget } from '../../app/utils/deployment.ts'

test('GitHub project Pages retains the repository subpath', () => {
  assert.deepEqual(githubPagesTarget('https://github.com/yheun03/sunseat.git'), {
    base: '/sunseat/',
    url: 'https://yheun03.github.io/sunseat/',
  })
  assert.equal(githubPagesTarget('git@github.com:yheun03/renamed-repo.git').base, '/renamed-repo/')
})

test('GitHub account Pages uses the root path and non-GitHub remotes are rejected', () => {
  assert.equal(githubPagesTarget('https://github.com/yheun03/yheun03.github.io.git').base, '/')
  assert.equal(githubPagesTarget('https://example.com/user/repo.git'), null)
})
