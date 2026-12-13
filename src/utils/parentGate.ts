export interface MathChallenge {
  a: number;
  b: number;
  operator: '+' | '×';
  prompt: string;
  answer: number;
}

export function createParentGateChallenge(seed?: number): MathChallenge {
  const pairs: Array<{ a: number; b: number; op: '+' | '×' }> = [
    { a: 7, b: 5, op: '+' },
    { a: 6, b: 4, op: '×' },
    { a: 9, b: 6, op: '+' },
    { a: 8, b: 3, op: '×' },
    { a: 12, b: 7, op: '+' },
  ];
  const index =
    typeof seed === 'number'
      ? Math.abs(seed) % pairs.length
      : Math.floor(Math.random() * pairs.length);
  const chosen = pairs[index];
  const answer = chosen.op === '+' ? chosen.a + chosen.b : chosen.a * chosen.b;
  return {
    a: chosen.a,
    b: chosen.b,
    operator: chosen.op,
    prompt: `What is ${chosen.a} ${chosen.op} ${chosen.b}?`,
    answer,
  };
}

export function verifyParentGateAnswer(challenge: MathChallenge, input: string): boolean {
  const trimmed = input.trim();
  if (!/^\d+$/.test(trimmed)) {
    return false;
  }
  return Number(trimmed) === challenge.answer;
}

export function validateParentInquiry(fields: {
  parentEmail: string;
  topic: string;
  message: string;
  gateAnswer: string;
  challenge: MathChallenge;
}): { valid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};

  if (!verifyParentGateAnswer(fields.challenge, fields.gateAnswer)) {
    errors.gateAnswer = 'Please solve the grown-up math check correctly.';
  }

  const email = fields.parentEmail.trim();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.parentEmail = 'Please enter a valid parent or guardian email address.';
  }

  if (!fields.topic.trim()) {
    errors.topic = 'Please choose an inquiry topic.';
  }

  if (fields.message.trim().length < 10) {
    errors.message = 'Please enter at least 10 characters describing your question or request.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
