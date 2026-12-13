import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createParentGateChallenge,
  validateParentInquiry,
  verifyParentGateAnswer,
} from './parentGate';

test('parent gate challenge verifies exact numeric answers and rejects non-numeric input', () => {
  const challenge = createParentGateChallenge(0); // 7 + 5 = 12
  assert.equal(challenge.answer, 12);
  assert.equal(verifyParentGateAnswer(challenge, '12'), true);
  assert.equal(verifyParentGateAnswer(challenge, ' 12 '), true);
  assert.equal(verifyParentGateAnswer(challenge, '11'), false);
  assert.equal(verifyParentGateAnswer(challenge, 'twelve'), false);
  assert.equal(verifyParentGateAnswer(challenge, ''), false);
});

test('validateParentInquiry catches invalid email, wrong gate, and short message', () => {
  const challenge = createParentGateChallenge(0);
  const bad = validateParentInquiry({
    parentEmail: 'not-an-email',
    topic: '',
    message: 'hi',
    gateAnswer: '99',
    challenge,
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.parentEmail);
  assert.ok(bad.errors.topic);
  assert.ok(bad.errors.message);
  assert.ok(bad.errors.gateAnswer);

  const good = validateParentInquiry({
    parentEmail: 'parent@example.com',
    topic: 'Review or Delete Information',
    message: 'I would like to verify how local game saves work on our tablet.',
    gateAnswer: '12',
    challenge,
  });
  assert.equal(good.valid, true);
  assert.deepEqual(good.errors, {});
});
