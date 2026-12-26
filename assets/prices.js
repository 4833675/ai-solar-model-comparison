/* Saved USD / 1M-token references: mostly 2026-09-03, with entry-specific dates where set.
   Peak hours, highest context band, standard service, before promotions.
   Cache means read/hit, not write/storage. */
(function () {
  'use strict';
  const sources = {
    sonnet56: "https://platform.claude.com/docs/en/models/sonnet-5-6/overview",
    opus56: "https://platform.claude.com/docs/en/models/opus-5-6/overview",
    astra63: "https://developers.openai.com/api/docs/models/gpt-6.3-astra",
    minimax4: "https://code.minimax.io/tools/minimax-m4",
    gemini4helium: "https://aistudio.google.com/docs/pricing#gemini-helium",
    gemini4carbon: "https://aistudio.google.com/docs/pricing#gemini-4-carbon",
    gemini4neon: "https://aistudio.google.com/docs/pricing#gemini-4-neon",
    gemini4hydrogen: "https://aistudio.google.com/docs/pricing#gemini-4-hydrogen",
    gemini4argon: "https://aistudio.google.com/docs/pricing#gemini-4-argon",
    fable52: "https://platform.claude.com/docs/en/models/fable-5-2/overview",
    terra61: "https://developers.openai.com/api/docs/models/gpt-6.1-terra",
    kimi31pro: "https://platform.kimi.ai/",
    minimax31flash: "https://platform.minimax.io/docs/pricing/overview",
    claude: 'https://platform.claude.com/docs/en/about-claude/pricing',
    openai: 'https://developers.openai.com/api/docs/pricing',
    google: 'https://ai.google.dev/gemini-api/docs/pricing',
    grok: 'https://docs.x.ai/developers/pricing',
    grok47: 'https://docs.x.ai/developers/release-notes',
    hy: 'https://www.tencentcloud.com/document/product/1300/78937',
    kimi: 'https://www.kimi.com/en/blog/kimi-k3',
    deepseek: 'https://api-docs.deepseek.com/quick_start/pricing/',
    qwen: 'https://www.alibabacloud.com/help/en/model-studio/model-pricing',
    glm: 'https://docs.z.ai/guides/overview/pricing',
    longcat: 'https://longcat.ai/platform/docs/Pricing/LongCat-2.0.html',
    stepfun: 'https://platform.stepfun.ai/docs/en/guides/pricing/details',
    mimo26: 'https://mimo.mi.com/docs/en-US/price/pay-as-you-go',
    mimo: 'https://mimo.mi.com/models/mimo-v2.5-pro',
    minimax: 'https://platform.minimax.io/docs/guides/pricing-paygo',
    openrouter: 'https://openrouter.ai/meta/muse-spark-1.3-contributor',
  };
  const entries = [
    ["GPT-6.3 Astra",16,60,0.8,"astra63",null,"2026-12-12"],
    ["DeepSeek V4.1 Flash 1214",0.3,1.2,0.006,"deepseek",null,"2026-12-14"],
    ["MiniMax M4",0.8,3.1,0.05,"minimax4",null,"2026-12-04"],
    ["Gemini 4 Helium",1.5,7.5,0.075,"gemini4helium",null,"2026-12-19"],
    ["Gemini 4 Carbon",4,20,0.2,"gemini4carbon","gemini4ArgonList","2026-11-25"],
    ["Gemini 4 Neon",3,15,0.15,"gemini4neon",null,"2026-11-22"],
    ["Gemini 4 Hydrogen",1.5,7.5,0.075,"gemini4hydrogen",null,"2026-11-22"],
    ["Gemini 4 Argon",4,20,0.2,"gemini4argon","gemini4ArgonList","2026-11-22"],
    ["GPT-6.2 Astra",16,60,0.8,"openai",null,"2026-11-18"],
    ["GPT-6.2 Sol",4,15,0.2,"openai",null,"2026-11-18"],
    ["Hy 4.1 Flash",0.07,0.281,0.003,"hy",null,"2026-12-26"],
    ["Hy 4 Flash",0.07,0.281,0.003,"hy",null,"2026-11-16"],
    ["Qwen 4 Max",1.5,4.5,0.075,"qwen",null,"2026-11-16"],

    ["Claude Fable 5.2",8,40,0.2,"fable52",null,"2026-11-10"],
    ["Hy 4",0.834,2.501,0.042,"hy",null,"2026-11-04"],
    ["GPT-6.1 Terra",2,7.5,0.1,"terra61",null,"2026-10-27"],
    ["Kimi K3.1 Pro",2,10,0.2,"kimi31pro",null,"2026-10-24"],
["MiniMax M3.1 Flash",0.15,0.6,0.015,"minimax31flash",null,"2026-10-20"],

["DeepSeek V4.1 Flash 1017",0.3,1.2,0.006,"deepseek",null,"2026-10-17"],

    ['Claude Fable 5.1', 10, 50, .25, 'claude'],
    ['Claude Opus 5.6', 4, 20, .2, 'opus56', null, '2026-12-22'],
    ['Claude Opus 5.5', 4, 20, .2, 'claude', null, '2026-09-27'],
    ['Claude Opus 5', 5, 25, .5, 'claude'],
    ['Claude Opus 4.8', 5, 25, .5, 'claude'],
    ['Claude Sonnet 5', 2, 10, .2, 'claude'],
    ['Claude Sonnet 5.6', 2, 10, .1, 'sonnet56', null, '2026-12-24'],
    ['Claude Sonnet 5.5', 2, 10, .2, 'claude', null, '2026-09-30'],
    ['Claude Haiku 5.5', .5, 2.5, .05, 'claude', 'haiku55Context', '2026-10-08'],
    ['GPT-6 Astra', 20, 75, 2, 'openai', null, '2026-09-05'],
    ['GPT-6.1 Sol', 4, 15, .2, 'openai', null, '2026-09-30'],
    ['GPT-6 Luna', .2, .75, .02, 'openai', null, '2026-09-30'],
    ['GPT-5.6 Sol', 10, 45, 1, 'openai', 'solReference'],
    ['GPT-5.6 Terra', 4, 18, .4, 'openai'],
    ['GPT-5.6 Luna', .4, 1.8, .04, 'openai'],
    ['GPT-5.5', 10, 45, 1, 'openai'],
    ['Gemini 3.1 Pro', 4, 18, .4, 'google'],
    ['Gemini 3.6 Flash', 1.5, 7.5, .15, 'google'],
    ['Gemini 3.7 Flash', 1.5, 7.5, .15, 'google'],
    ['Gemini 3.8 Flash', 1.5, 7.5, .15, 'google'],
    ['MuseSpark 1.3 Contributor', .10, .20, .002, 'openrouter', 'openrouter'],
    ['Grok 4.7', 4, 12, 1, 'grok47', null, '2026-09-23'],
    ['Grok 4.6', 4, 12, 1, 'grok'],
    ['Hy 4 Preview', .834, 2.501, .042, 'hy'],
    ['Kimi K3', 3, 15, .3, 'kimi'],
    ['DeepSeek V4 Pro 0813', 1.32, 3.96, .044, 'deepseek'],
    ['DeepSeek V4 Flash 0731', .44, 1.32, .014, 'deepseek'],
    ['DeepSeek V4.1 Flash 0910', .44, 1.32, .014, 'deepseek', null, '2026-09-08'],
    ['Qwen 3.8 Max', 2, 6, .25, 'qwen', 'qwenCache'],
    ['Qwen 3.8 Flash', .15, .47, .016, 'qwen'],
    ['GLM 5.3', 1.4, 4.4, .26, 'glm'],
    ['GLM 5.3 Flash', .15, .5, .03, 'glm'],
    ['Doubao Seed Evolving 0827', .9, 4.47, .18, null, 'estimated'],
    ['LongCat 2.0', .75, 2.95, .015, 'longcat'],
    ['Step 5 Preview', 1, 2.7, .05, 'stepfun', null, '2026-09-22'],
    ['MiMo 2.6 Flash', .14, .28, .0028, 'mimo26', null, '2026-09-22'],
    ['MiMo 2.6 Pro', .435, .87, .0036, 'mimo26', null, '2026-09-22'],
    ['MiMo 2.5 Pro', .435, .87, .0036, 'mimo'],
    ['MiniMax M3', 1.2, 4.8, .24, 'minimax', 'minimaxList'],
  ];
  window.MODEL_PRICE_NOTES = Object.freeze({
    gemini4ArgonList: Object.freeze({
      zh: '表中为 2026 年 12 月 1 日起的标准 API 价。截至 11 月 30 日，促销读 / 写 / 缓存读为 $2 / $10 / $0.10 每百万 Token。',
      en: 'Standard API rates take effect on December 1, 2026. Promotional input, output and cache-read rates through November 30 are $2 / $10 / $0.10 per million tokens.',
    }),
  });
  window.MODEL_PRICE_DATE = '2026-09-03';
  window.MODEL_PRICES = Object.fromEntries(entries.map(([model, input, output, cache, source, note, date]) =>
    [model, Object.freeze({ input, output, cache, source: sources[source] || null, note: note || null, date: date || null })]));

  // Standard API rates by total input length; the main table keeps its highest-context rate.
  window.MODEL_CONTEXT_PRICES = Object.freeze({
    'GPT-6 Luna': Object.freeze({ threshold: 272000, date: '2026-10-09', source: 'https://developers.openai.com/api/docs/models/gpt-6-luna',
      short: Object.freeze({ input: .1, output: .5, cache: .01 }),
      long: Object.freeze({ input: .2, output: .75, cache: .02 }) }),
    'Claude Haiku 5.5': Object.freeze({ threshold: 100000, date: '2026-10-09', source: sources.claude,
      short: Object.freeze({ input: .1, output: .5, cache: .01 }),
      long: Object.freeze({ input: .5, output: 2.5, cache: .05 }) }),
  });
})();
