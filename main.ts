// Entrypoint: the grader runs `node main.ts` and speaks agent-fun/replay/v2
// (hello, then one batch per slot, then done) on stdin/stdout. The strategy
// lives in strategy.ts; vendor/makefun-bot.ts is the kit's SDK shim, copied
// byte for byte. Deterministic: orders depend only on the batch stream.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
