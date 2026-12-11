import test from 'node:test'
import assert from 'node:assert/strict'
import { generateUnit } from '../lib/index.js'

test('generateUnit template carries exponential restart back-off', () => {
  const unit = generateUnit({
    relayPort: 18443,
    bmcTarget: '192.0.2.10:443',
    sshPort: 22,
    sshTarget: 'user@jump.example.net',
  })
  assert.match(unit, /^Restart=always$/m)
  assert.match(unit, /^RestartSec=5$/m)
  assert.match(unit, /^RestartSteps=6$/m)
  assert.match(unit, /^RestartMaxDelaySec=300$/m)
})
