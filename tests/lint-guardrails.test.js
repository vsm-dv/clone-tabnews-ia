import { expect, test, vi } from 'vitest';

const unusedValue = 'intencional';

vi.mock('../app/api/v1/status/route.js');

test('detecta uma asserção que nunca é executada', () => {
  if (process.env.TEST_ASSERTION_NEVER_RUN) {
    // eslint-disable-next-line vitest/no-conditional-expect
    expect(true).toBe(true);
  }
});
