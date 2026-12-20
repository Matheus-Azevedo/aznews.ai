import { test } from 'vitest';

// Teste sujo de propósito: quebra o lint no CI (vitest/no-focused-tests e vitest/expect-expect).
test.only('teste sujo sem asserção', () => {
  const resultado = 1 + 1;
});
