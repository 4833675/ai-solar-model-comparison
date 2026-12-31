/* ===== 太阳系模型对比展示站 · 公共脚本 ===== */
(function () {
  'use strict';

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const kb = b => b < 1024 * 1024 ? (b / 1024).toFixed(0) + ' KB' : (b / 1048576).toFixed(2) + ' MB';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const I18N = window.I18N || { en: false, t: key => key, page: value => value,
    workText: (work, key) => key === 'fix.what' ? work.fix && work.fix.what || '' : work[key] || '',
    scoreNote: (_work, fallback) => fallback || '' };
  const t = (key, vars) => I18N.t(key, vars);
  const page = value => I18N.page(value);
  const workText = (work, key) => I18N.workText(work, key);
  const LEGACY_FATAL_NOTE_REWRITES = {
  "主画面与控制初始可用，故非 L1；但相机聚焦后只保留旧位置数组，不能持续跟随，双重帧调度还会让循环持续累积，因长程核心故障按 L2 封顶。": "主画面与控制初始可用，故非 L1；但相机聚焦后只保留旧位置数组，不能持续跟随，双重帧调度还会让循环持续累积，因长程核心故障标记为 L2 。",
  "源码有名义功能与控制，但白场和巨大黑三角持续遮挡主画面，环着色器也丢弃输出；按 L1 主视图不可用封顶。": "源码有名义功能与控制，但白场和巨大黑三角持续遮挡主画面，环着色器也丢弃输出；标记为 L1 主视图不可用。",
  "源码覆盖开普勒轨道、八颗卫星、哈雷彗星和完整控制框架，但逐轴距离压缩会把负坐标钳成正值，地球面板因此错报 39.0253 AU；聚焦不连续跟随，时间秒数显示 undefined，哈雷活跃期还会持续触发顶点缓冲不足警告。主视图不可用，按 L1 封顶。": "源码覆盖开普勒轨道、八颗卫星、哈雷彗星和完整控制框架，但逐轴距离压缩会把负坐标钳成正值，地球面板因此错报 39.0253 AU；聚焦不连续跟随，时间秒数显示 undefined，哈雷活跃期还会持续触发顶点缓冲不足警告。主视图不可用，标记为 L1 。",
  "外行星会明显脱离轨道线，低速区间可产生 NaN，重置也不恢复视角；主画面仍可见，故按 L2 长程核心故障封顶。": "外行星会明显脱离轨道线，低速区间可产生 NaN，重置也不恢复视角；主画面仍可见，故标记为 L2 长程核心故障。"
};
  const scoreNote = (work, fallback) => {
    const note = I18N.scoreNote(work, fallback);
    return LEGACY_FATAL_NOTE_REWRITES[note] || note;
  };
  const tierLabel = tier => t(`tier.${tier}`);
  const specTier = total => total === 100 ? 0 : total >= 95 ? 1 : total >= 85 ? 2 : 3;
  const specReviews = new Map();
  for (const [id, sample] of Object.entries(window.SOLAR_V5?.samples || {})) {
    const sections = window.SOLAR_V5.groups.map((group, i) => {
      const items = group.items.map(([zh, en, max], j) => {
        const level = Number(sample.levels[i][j]);
        return { label: I18N.en ? en : zh, max, value: max * level / (i === 2 ? 1 : 4) };
      });
      return { label: I18N.en ? group.en : group.zh, items,
        max: items.reduce((n, item) => n + item.max, 0), value: items.reduce((n, item) => n + item.value, 0) };
    });
    const total = sections.reduce((n, section) => n + section.value, 0);
    specReviews.set(id, { sections, exact: total, total, fatal: sample.fatal || null,
      fatalReason: sample.zh, fatalReasonEn: sample.en, note: sample.note?.[I18N.en ? 1 : 0], reviewVersion: 'V5.0' });
  }
  const workTier = work => {
    const spec = specReviews.get(work.id);
    if (spec) return spec.fatal ? 4 : specTier(spec.total);
    const record = window.SCORES?.[work.id];
    if (record?.fatal) return 4;
    if (work.group === 'A' && record && !isPendingReview(work)) return oneLineTier(scoreFor(work).exact);
    return work.tier;
  };
  const hiddenWorkIds = new Set(window.HIDDEN_WORK_IDS || []);
  const isArchivedWork = work => !!work && hiddenWorkIds.has(work.id);
  const isVisibleWork = work => !!work && !hiddenWorkIds.has(work.id);
  const visibleWorks = () => (window.WORKS || []).filter(isVisibleWork);
  const isPendingReview = work => work.group === 'B' ? !specReviews.has(work.id) : isArchivedWork(work) && !window.SOLAR_V41?.samples[work.id];
  const archivedWorks = () => (window.WORKS || []).filter(isArchivedWork);
  const benchmark = (window.WORKS || []).find(w => w.group === 'A' && window.SCORES?.[w.id]?.reference);
  // Include the benchmark in both tables without duplicating the work or its statistics.
  const tableScope = (works, group, status) => works.filter(w => w.group === group &&
    (status === 'offline' ? isArchivedWork(w) || w.id === benchmark?.id : isVisibleWork(w)));
  const byId = id => (window.WORKS || []).find(work => work.id === id);
  const modelSearchKey = value => String(value == null ? '' : value)
    .normalize('NFKC').toLocaleLowerCase().replace(/[\s()[\]{}·._/\\-]+/g, '');
  const modelMatches = (work, query) => {
    const key = modelSearchKey(query);
    return !key || modelSearchKey(work && work.model).includes(key);
  };
  const astra63Recommendation = {
    direction: 'up', count: 5, zh: '做任务没问题，别来设计', en: 'It can handle assigned tasks. Keep it away from design.'
  };
  const hyFlashPrompt = {"direction":"down","count":3,"zh":"弱智一个","en":"An idiot"};
  const hyFlashSpec = {"direction":"down","count":3,"zh":"这东西放出来毫无意义","en":"There is no point releasing this"};
  const PERSONAL_RECOMMENDATIONS = {
    'Claude Sonnet 5.6 (Ultracode·Max)': { direction: 'up', count: 5, zh: '', en: '' },
    'Claude Opus 5.6 (Low)': { direction: 'up', count: 5, zh: '15m33s·$3.90', en: '15m33s·$3.90' },
    'Claude Opus 5.6 (Ultracode·xhigh)': { direction: 'up', count: 5, zh: '', en: '' },
    'Kimi K3.2 Flash (Max)': { direction: 'up', count: 4, zh: '', en: '' },
    'Gemini 4 Helium (xhigh)': { direction: 'up', count: 3, zh: 'Antigravity太他妈烂了', en: 'Antigravity is fucking awful' },
    '安天澜砥 N2.8 (Max)': { direction: 'up', count: 3, zh: '这个模型有别的用处…', en: 'This model has other uses…' },
    '安天澜砥 N2.7 (Max)': { direction: 'up', count: 3, zh: '这个模型有别的用处…', en: 'This model has other uses…' },
"DeepSeek V4.1 Flash 1214 (Max)":{
  "direction": "up",
  "count": 4,
  "zh": "速度快缓存高；干活慢消耗多",
  "en": "Fast responses and frequent cache hits; slow work with heavy usage"
},
"GPT-6.3 Astra (Light)": astra63Recommendation,
"GPT-6.3 Astra (Ultra·Max)": astra63Recommendation,
"GPT-6.3 Astra (Persistent)": astra63Recommendation,
"GPT-6.3 Astra (high)": astra63Recommendation,
"GPT-6.3 Astra (Max)": astra63Recommendation,
"MiniMaxM4(Max)V1":{
  "direction": "down",
  "count": 10,
  "zh": "这是我见过消耗最多的任务，用掉了一整个周额度。其他家最多也就是2个5小时。甚至才用了6000万token，这价格毫无性价比可言，与能力完全不成正比",
  "en": "This is the most quota I’ve ever seen a single task use. It burned through an entire week’s allowance. Other providers have cost me at most two five-hour windows. This one used only 60 million tokens. At this price, the model’s capabilities don’t come close to justifying the cost."
},
"ClaudeOpus5.5(high)V1":{
  "direction": "up",
  "count": 5,
  "zh": "虽然不如在Claude Code中表现好，但是好用的脑子在哪里都好用",
  "en": "It performs better in Claude Code. A good brain is useful anywhere."
},
"ClaudeSonnet5.5(high)V1":{
  "direction": "up",
  "count": 5,
  "zh": "虽然不如在Claude Code中表现好，但是好用的脑子在哪里都好用",
  "en": "It performs better in Claude Code. A good brain is useful anywhere."
},
"OrchestratorGemini(Carbon·high-Neon·xhigh)V1": { direction: 'down', count: 3, zh: "白白浪费了Carbon的token", en: "A complete waste of Carbon’s tokens" },
"Gemini 4 Carbon (high)":{
  "direction": "up",
  "count": 3,
  "zh": "Antigravity太他妈烂了",
  "en": "Antigravity is fucking awful"
},
"Gemini4Argon(high)V2":{
  "direction": "up",
  "count": 2,
  "zh": "Antigravity太他妈烂了",
  "en": "Antigravity is fucking awful"
},
"Gemini 4 Neon (xhigh)":{
  "direction": "up",
  "count": 3,
  "zh": "Antigravity太他妈烂了",
  "en": "Antigravity is fucking awful"
},
"Gemini4Hydrogen(xhigh)V1":{
  "direction": "up",
  "count": 2,
  "zh": "Antigravity太他妈烂了",
  "en": "Antigravity is fucking awful"
},
"Gemini4Argon(high)V1":{
  "direction": "up",
  "count": 2,
  "zh": "Antigravity太他妈烂了",
  "en": "Antigravity is fucking awful"
},
"GPT6.2Astra(light)V1-TasksAssignedByOpus5":{
  "direction": "down",
  "count": 5,
  "zh": "沦落到只能按规定动作执行了吗？",
  "en": "Is it down to just following the prescribed steps now?"
},
"GPT6.2Sol(Max)V1-TasksAssignedByOpus5":{
  "direction": "down",
  "count": 5,
  "zh": "沦落到只能按规定动作执行了吗？",
  "en": "Is it down to just following the prescribed steps now?"
},
"GPT6.2Astra(Max)V1":{
  "direction": "down",
  "count": 5,
  "zh": "憋了好久，以为会憋个大招，结果拉了一大坨。不要跟他讨论问题，因为他不会替你多想。",
  "en": "It took forever. I figured it was cooking up something big, and it turned out to be a pile of crap. Don't bounce ideas off it. It won't think things through for you."
},
"GPT6.2Sol(Max)V1":{
  "direction": "down",
  "count": 5,
  "zh": "这到底是个什么东西啊",
  "en": "What even is this?"
},
"Hy4flash(high)V1": hyFlashPrompt,
"Hy4.1flash(high)V1": hyFlashPrompt,
"Hy4flash(high)V1-TasksAssignedByOpus5": hyFlashSpec,
"Hy4.1flash(high)V1-TasksAssignedByOpus5": hyFlashSpec,
"Qwen4Max(xhigh)V1":{
  "direction": "up",
  "count": 1,
  "zh": "阿里云计费有问题，千万别用",
  "en": "Alibaba Cloud billing has problems. Do not use it"
},

"Claude Fable 5.2 (Max)":{
  "direction": "up",
  "count": 5,
  "zh": "3h21m·$162.90",
  "en": "3h21m·$162.90"
},

"Claude Fable 5.2 (Low)":{
  "direction": "up",
  "count": 5,
  "zh": "20m·$9.0",
  "en": "20m·$9.0"
},

"Hy 4 (high)":{
  "direction": "up",
  "count": 2,
  "zh": "对付用吧",
  "en": "It will do"
},

"GPT-6.1 Terra (Ultra·Max)":{
  "direction": "up",
  "count": 3,
  "zh": "能用",
  "en": "Usable"
},

"Kimi K3.1 Pro (Max)":{
  "direction": "down",
  "count": 5,
  "zh": "钱都拿去给AA充值了吗？卖这么贵你家里知道吗？",
  "en": "Did all the money go toward topping up AA? Does your family know you charge this much?"
},

"MiniMax M3.1 Flash (Max)":{
  "direction": "down",
  "count": 1,
  "zh": "",
  "en": ""
},

"DeepSeekV4.1Flash1017(Max)V2": {
  "direction": "up",
  "count": 3,
  "zh": "我给过你机会了",
  "en": "I gave you a chance"
},
"DeepSeekV4.1Flash1017(Max)V2-TasksAssignedByOpus5": {
  "direction": "up",
  "count": 3,
  "zh": "我给过你机会了",
  "en": "I gave you a chance"
},

"DeepSeek V4.1 Flash 1017 (Max)": {
  "direction": "up",
  "count": 3,
  "zh": "速度快缓存高；干活慢消耗多。",
  "en": "Fast generation and high cache hits; slow task completion and high token usage."
},

    'Claude Haiku 5.5 (Ultracode·Max)': { direction: 'up', count: 5, zh: '……', en: '……' },
    'Claude Haiku 5.5 (Ultracode·xhigh)': { direction: 'up', count: 5, zh: '这价格，有问题都是我的问题', en: 'At this price, any problems are on me' },
    'Claude Sonnet 5.5 (Max)': { direction: 'up', count: 5, zh: '马甲脱了！你到底是谁？', en: 'The disguise is off! Who are you really?' },
    'Claude Opus 5.5 (Max)': { direction: 'up', count: 5, zh: '109是因为满分只有109', en: '109 only because the maximum is 109' },
    'Claude Opus 5 (Max)': { direction: 'up', count: 5, zh: '天下第一(天↑)', en: 'No. 1 under heaven (heaven ↑)' },
    'Claude Fable 5.1 (Max)': { direction: 'down', count: 3, zh: '在座的各位都是垃圾', en: 'Everyone here is trash' },
    'Claude Opus 5 (Ultracode·xhigh)': { direction: 'up', count: 5, zh: '又快、又稳、又贵', en: 'Fast, reliable, and expensive' },
    'Hy 4 Preview (high)': { direction: 'down', count: 5, zh: '绝版测试。已经降智。', en: 'Archived test. The model has since regressed.' },
    'GPT-5.6 Sol (Ultra·Max)': { direction: 'up', count: 4, zh: '甩手掌柜', en: 'Hands-off delivery' },
    'GPT-5.6 Terra (Ultra·Max)': { direction: 'up', count: 2, zh: '感谢那个男人', en: 'Thanks to that man' },
    'GPT-5.6 Luna (Max)': { direction: 'down', count: 1, zh: '别浪费token', en: 'Do not waste your tokens' },
    'Kimi K3 (Max)': { direction: 'up', count: 1, zh: '性价比不够', en: 'Not cost-effective enough' },
    'DeepSeek V4 Pro 0813 (Max)': { direction: 'down', count: 1, zh: '梁子要加油啊', en: 'Liangzi needs to step it up' },
    'DeepSeek V4 Flash 0731 (Max)': { direction: 'down', count: 3, zh: '看看GLM Flash？', en: 'Maybe look at GLM Flash?' },
    'DeepSeek V4.1 Flash 0910 (Max)': { direction: 'down', count: 3, zh: '梁子继续加油啊', en: 'Keep it up, Liangzi' },
    'Qwen 3.8 Max (Max)': { direction: 'down', count: 1, zh: '纯属骗钱', en: 'A pure rip-off' },
    'Qwen 3.8 Flash (xHigh)': { direction: 'down', count: 4, zh: '一个任务花了¥20！', en: '¥20 for a single task!' },
    'Gemini 3.7 Flash (high)': { direction: 'up', count: 1, zh: '你就说快不快吧', en: 'You cannot deny it is fast' },
    'GLM 5.3 Flash (Max)': { direction: 'up', count: 2, zh: '真便宜啊', en: 'Seriously cheap' },
    'GLM 5.3 (Max)': { direction: 'down', count: 1, zh: '理解在线干活拉胯', en: 'Understanding is online; execution falls flat' },
    'GPT-5.6 Sol (Max)': { direction: 'up', count: 2, zh: '好好学学Ultra', en: 'Learn from Ultra' },
    'GPT-5.6 Sol (xHigh)': { direction: 'up', count: 1, zh: '知道你要干啥吧？', en: 'You know what you are supposed to do, right?' },
    'GPT-5.6 Sol (high)': { direction: 'down', count: 1, zh: '你想干啥？', en: 'What are you trying to do?' },
    'GPT-5.6 Sol (Medium)': { direction: 'down', count: 2, zh: '你想干啥？？', en: 'What exactly are you trying to do??' },
    'GPT-5.6 Sol (Light)': { direction: 'down', count: 3, zh: '你想干啥？？？', en: 'What exactly are you trying to do???' },
    'GPT-5.5 (xHigh)': { direction: 'down', count: 5, zh: '你不喜欢Sol？', en: 'You do not like Sol?' },
    'LongCat 2.0 (high)': { direction: 'down', count: 3, zh: '我外卖到哪了？', en: 'Where is my food delivery?' },
    'MiniMax M3.1 Flash Preview (Max)': { direction: 'up', count: 2, zh: '凑什么"Flash"的热闹', en: 'Why join the "Flash" hype?' },
    'GPT-6.1 Sol (Ultra·Max)': { direction: 'up', count: 5, zh: '这水平难道不是应该有的吗？', en: 'Isn’t this the level we should expect?' },
    'GPT-6.1 Sol (xHigh)': { direction: 'up', count: 5, zh: '这水平难道不是应该有的吗？', en: 'Isn’t this the level we should expect?' },
    'GPT-6 Luna (Max)': { direction: 'up', count: 3, zh: '便宜是真便宜，仅能完成任务', en: 'It really is cheap; it only gets the task done' },
    'MiniMax M3 (high)': { direction: 'down', count: 3, zh: '你还是老实的做视频吧', en: 'You should probably stick to making videos' },
    'Grok 4.7 (xHigh)': { direction: 'up', count: 1, zh: '平庸的中等生', en: 'An ordinary middle-of-the-pack student' },
    'Grok 4.6 (xHigh)': { direction: 'up', count: 1, zh: '平庸的中等生', en: 'An ordinary middle-of-the-pack student' },
    'Claude Sonnet 5 (Ultracode·xhigh)': { direction: 'up', count: 1, zh: '感觉不值得', en: 'Does not feel worth it' },
    'Claude Opus 4.8 (Ultracode·xhigh)': { direction: 'down', count: 5, zh: '你不喜欢Opus5？', en: 'You do not like Opus 5?' },
    'Step 5 Preview (high)': { direction: 'down', count: 4, zh: '慢的离谱，蠢的吓人', en: 'Absurdly slow, frighteningly stupid' },
    'MiMo 2.6 Flash (Unknown)': { direction: 'up', count: 2, zh: '也就是那么回事', en: 'Nothing particularly special' },
    'MiMo 2.6 Pro (Unknown)': { direction: 'up', count: 2, zh: '也就是那么回事', en: 'Nothing particularly special' },
    'MiMo X Pro Preview (Unknown)': { direction: 'down', count: 3, zh: '这是反向升级？', en: 'Is this a downgrade?' },
    'MiMo 2.5 Pro (high)': { direction: 'down', count: 1, zh: '小爱同学…', en: 'XiaoAi…' },
    'Gemini 3.6 Flash (high)': { direction: 'down', count: 1, zh: '你就说快不快吧', en: 'You cannot deny it is fast' },
    'Doubao Seed Evolving 0827 (Max)': { direction: 'up', count: 3, zh: '豆包怎么了？现在挺好的', en: 'What is wrong with Doubao? It is pretty good now' },
    'Gemini 3.1 Pro (high)': { direction: 'down', count: 3, zh: '昔日荣光', en: 'Former glory' },
    'Claude Opus 4.8 (Max)': { direction: 'down', count: 5, zh: '你不喜欢Opus5？', en: 'You do not like Opus 5?' },
    'MuseSpark 1.3 Contributor (xHigh)': { direction: 'up', count: 1, zh: '四舍五入约等于不要钱', en: 'Practically free, if you round it off' },
    'Gemini 3.8 Flash (high)': { direction: 'up', count: 1, zh: '更新了版本号错误的问题', en: 'Fixed the version-number mistake' },
    'Omen Alpha (Max)': { direction: 'up', count: 1, zh: '看起来好像很厉害？', en: 'Looks pretty formidable?' },
    'GPT-6 Astra (Light)': { direction: 'up', count: 3, zh: '质量不错，但还是用不起', en: 'Good quality, but still too expensive to use' },
    'GPT-6 Astra (Medium)': { direction: 'up', count: 3, zh: '质量不错，但还是用不起', en: 'Good quality, but still too expensive to use' },
    'Claude Opus 5 (Low)': { direction: 'up', count: 2, zh: '不努力完全不是一个东西', en: 'Without the effort, it is a completely different thing' },
    'GPT-6 Astra (Ultra·Max)': { direction: 'mixed', count: 5, symbols: '△△△▽▽', sortValue: 1, zh: '任何订阅都能用/太费太贵', en: 'Available on any subscription / far too resource-intensive and expensive' },
  };
  const LEGACY_MODEL_FAMILIES = new Set([
    'Claude Opus 5', 'Claude Opus 4.8', 'Claude Sonnet 5',
    'GPT-5.6 Sol', 'GPT-5.6 Terra', 'GPT-5.5', 'GPT-5.6 Luna',
    'LongCat 2.0', 'MiMo 2.5 Pro',
  ]);
  const recommendationModelKey = model => String(model || '').replace(/\s+\(\d{6}\)$/, '').replace(/ #\d+$/, '');
  const personalRecommendationFor = work => {
    const modelKey = recommendationModelKey(work && work.model);
    const value = PERSONAL_RECOMMENDATIONS[work && work.id] || PERSONAL_RECOMMENDATIONS[modelKey];
    if (isArchivedWork(work) || LEGACY_MODEL_FAMILIES.has(modelKey.replace(/\s+\([^()]*\)$/, ''))) return {
      reason: value ? (I18N.en ? value.en : value.zh) : '—',
      symbols: '-', direction: 'legacy', count: 0, sortValue: 0,
      tooltip: I18N.en ? 'Older models are not recommended for use' : '老模型都不推荐使用',
    };
    return value ? Object.assign({
      reason: I18N.en ? value.en : value.zh,
      symbols: value.symbols || (value.direction === 'up' ? '△' : '▽').repeat(value.count),
      sortValue: Number.isFinite(value.sortValue) ? value.sortValue : (value.direction === 'up' ? value.count : -value.count),
    }, value) : null;
  };
  const recommendationSymbols = personal => {
    if (!personal) return '—';
    if (personal.direction === 'legacy') return `<span class="recommend-symbol-legacy" title="${esc(personal.tooltip)}" aria-label="${esc(personal.tooltip)}" tabindex="0">-</span>`;
    return esc(personal.symbols).replace(/△/g, '<span class="recommend-symbol-up">△</span>').replace(/▽/g, '<span class="recommend-symbol-down">▽</span>');
  };
  const MODEL_PROVIDERS = [
    { pattern: /^安天澜砥\s/, logo: 'avlcode', country: 'CN' },
    { pattern: /^(?:Claude\b|Claude Fable\b)/, logo: 'anthropic' },
    { pattern: /^GPT-/, logo: 'openai' },
    { pattern: /^(?:Orchestrator )?Gemini\b/, logo: 'gemini' },
    { pattern: /^Kimi\b/, logo: 'kimi', country: 'CN' },
    { pattern: /^DeepSeek\b/, logo: 'deepseek', country: 'CN' },
    { pattern: /^Qwen\b/, logo: 'qwen', country: 'CN' },
    { pattern: /^GLM\b/, logo: 'glm', country: 'CN' },
    { pattern: /^Hy\b/, logo: 'hy', country: 'CN' },
    { pattern: /^Grok\b/, logo: 'grok' },
    { pattern: /^Doubao\b/, logo: 'doubao', country: 'CN' },
    { pattern: /^LongCat\b/, logo: 'longcat', country: 'CN' },
    { pattern: /^MiniMax\b/, logo: 'minimax', country: 'CN' },
    { pattern: /^MiMo\b/, logo: 'mi', country: 'CN' },
    { pattern: /^Step\b/, logo: 'stepfun', country: 'CN' },
    { pattern: /^MuseSpark\b/, logo: 'meta' },
  ];
  const modelProviderFor = work => {
    const model = String(work && work.model || '');
    return MODEL_PROVIDERS.find(provider => provider.pattern.test(model));
  };
  const isDomesticModel = work => modelProviderFor(work)?.country === 'CN';
  const modelLogoFor = work => {
    const provider = modelProviderFor(work);
    return provider ? `assets/logos/${provider.logo}.png` : null;
  };
  const compactTierLabel = work => [0, 1, 2, 3].includes(workTier(work)) ? `T${workTier(work)}` : tierLabel(workTier(work));
  const tableModelName = work => String(work && work.model || '').replace(/\s+\(\d{6}\)$/, '');
  const testDateFor = work => (window.WORK_CREATION_DATES || {})[work && work.id]
    || (String(work && work.model || '').match(/\((\d{6})\)$/) || [])[1] || '';
  const variantPopoverId = work => `table-variants-${String(work.id || '').replace(/[^a-zA-Z0-9_-]/g, '-')}`;
  const nestedVariantRuns = variant => {
    const runs = variant.tableAlternates || [];
    if (!runs.length) return '';
    const summary = t(runs.length === 1 ? 'table.variants.moreOne' : 'table.variants.more', { count: runs.length });
    return `<details class="table-variant-reruns"><summary>${esc(summary)}<b aria-hidden="true">⌄</b></summary>
      <div>${runs.map(run => `<div class="table-variant-rerun" data-tier="${workTier(run)}">
        <a href="${link(run)}" aria-label="${esc(t('card.openAria', { name: run.model }))}"><span>${esc(tableModelName(run))}</span><i aria-hidden="true">↗</i></a>
        <span>${scoreCell(run)}</span>
        <small class="table-variant-rerun-date">${esc(t('table.testDate', { date: testDateFor(run) }))}</small>
      </div>`).join('')}</div></details>`;
  };
  const variantList = work => {
    const alternates = work.tableAlternates || [];
    if (!alternates.length) return '';
    const id = variantPopoverId(work);
    const base = work.tableVariantBase || recommendationModelKey(work.model);
    const effortGroup = work.tableVariantType === 'effort';
    const openLabel = effortGroup
      ? t('table.efforts.openAria', { name: base, count: alternates.length })
      : t(alternates.length === 1 ? 'table.variants.openAriaOne' : 'table.variants.openAria', { name: base, count: alternates.length });
    return `<button type="button" class="table-variants-trigger" popovertarget="${esc(id)}"
      aria-label="${esc(openLabel)}" title="${esc(openLabel)}" aria-expanded="false"></button>
      <div class="table-variants-popover" id="${esc(id)}" popover="auto" role="dialog"
        aria-label="${esc(openLabel)}">
        <header><div><span>${t(effortGroup ? 'table.efforts.title' : 'table.variants.title')}</span><strong>${esc(base)}</strong></div>
          <button type="button" class="table-variants-close" popovertarget="${esc(id)}" popovertargetaction="hide"
            aria-label="${esc(t(effortGroup ? 'table.efforts.closeAria' : 'table.variants.closeAria'))}">×</button></header>
        <div class="table-variants-list">${alternates.map(variant => `<article class="table-variant-item" data-tier="${workTier(variant)}">
          <a href="${link(variant)}" aria-label="${esc(t('card.openAria', { name: variant.model }))}"><span>${esc(tableModelName(variant))}</span><i aria-hidden="true">↗</i></a>
          <div class="table-variant-score">${scoreCell(variant)}</div>
          <div class="table-variant-meta"><span>${esc(t('table.testDate', { date: testDateFor(variant) }))}</span><span>${esc(compactTierLabel(variant))}</span><span>${esc(variant.environment)}</span>
            <span>${variant.tech === 'WebGL2' ? t('tech.nativeWebgl2') : esc(variant.tech)}</span><span>${codeSizeCell(variant)}</span></div>
          ${nestedVariantRuns(variant)}
        </article>`).join('')}</div>
      </div>`;
  };
  const modelCell = work => {
    const logo = modelLogoFor(work);
    return `<span class="table-model-wrap"><a class="table-model" href="${link(work)}" aria-label="${esc(t('card.openAria', { name: work && work.model }))}">${logo
      ? `<span class="table-model-logo"><img src="${logo}" alt="" width="20" height="20" loading="lazy" decoding="async" aria-hidden="true"></span>`
      : ''}<span>${esc(tableModelName(work))}</span></a>${variantList(work)}</span>`;
  };
  const codeSizeCell = work => `<span class="table-code-size">${t('unit.lines', { count: work.lines })} <small>(${kb(work.bytes)})</small></span>`;
  const environmentName = work => environmentTag(work).replace(/^in\s+/i, '');
  const PRICE_KEYS = ['priceInput', 'priceOutput', 'priceCache'];
  const priceFor = work => (window.MODEL_PRICES || {})[
    recommendationModelKey(work && work.model).replace(/\s+\([^()]*\)$/, '')] || null;
  function priceCell(work) {
    const value = priceFor(work);
    if (!value) return '<span class="table-price table-recommend-empty">—</span>';
    const notes = I18N.en ? {
      openrouter: 'OpenRouter price reference supplied by the site author, not a Meta-direct API list price.',
      solReference: 'Pre-promotion long-context reference; current promotional input/output/cache rates at lookup were $8/$30/$0.80. Not a guaranteed future price.',
      estimated: 'Approximate reference selected by the site author, not a verified official USD quote.',
      minimaxList: 'Crossed-out list price above 512K, before the advertised permanent 50% discount.',
      qwenCache: 'Implicit cache hit: $0.25/M. Explicit cache read is separately priced at $0.17/M.',
      haiku55Context: 'Standard rates for prompts over 100K tokens. At up to 100K tokens, input/output/cache read are $0.10/$0.50/$0.01 per million tokens.',
    } : {
      openrouter: '站点作者提供的 OpenRouter 参考价，非 Meta 直连 API 官方报价。',
      solReference: '促销前长上下文参考价；查询时实际促销读/写/缓存读为 $8/$30/$0.80，不代表承诺恢复的未来价格。',
      estimated: '站点作者采用的估算参考，非已核实的官方美元报价。',
      minimaxList: '超过 512K 的划线原价，未计官网标注的永久五折。',
      qwenCache: '隐式缓存命中 $0.25/M；显式缓存读取另为 $0.17/M。',
      haiku55Context: '采用超过 100K 提示 Token 的标准价；不超过 100K 时，读/写/缓存读为 $0.10/$0.50/$0.01 每百万 Token。',
    };
    const sharedNote = window.MODEL_PRICE_NOTES?.[value.note]?.[I18N.en ? 'en' : 'zh'];
    const priceNote = sharedNote || notes[value.note];
    const title = (I18N.en ? 'USD / 1M tokens · Input / Output / Cache read · ' : '美元 / 百万 Token · 读 / 写 / 缓存读 · ') +
      (value.date || window.MODEL_PRICE_DATE) + (priceNote ? '\n' + priceNote : '');
    const text = [value.input, value.output, value.cache].map(number =>
      (value.note === 'estimated' ? '≈' : '') + number).join(' / ') +
      (value.note === 'solReference' || value.note === 'minimaxList' || sharedNote ? '*' : '');
    return value.source
      ? `<a class="table-price" href="${esc(value.source)}" target="_blank" rel="noopener noreferrer" title="${esc(title)}" aria-label="${esc(work.model + ': ' + text + '. ' + title)}">${text}</a>`
      : `<span class="table-price" title="${esc(title)}">${text}</span>`;
  }
  const enrichTableRows = works => works.map(work => {
      const score = scoreFor(work), personal = personalRecommendationFor(work), price = priceFor(work);
      return Object.assign({}, work, { tier: workTier(work), environment: environmentName(work), testDate: testDateFor(work), personal,
        recommendation: personal ? personal.sortValue : 0,
        score: score && !isPendingReview(work) ? score.total : null,
        priceInput: price ? price.input : null, priceOutput: price ? price.output : null, priceCache: price ? price.cache : null });
    });
  const sortTableRows = (rows, key, direction, locale) => rows.sort((a, b) => {
      const x = a[key], y = b[key];
      if (key === 'score' && (x == null || y == null)) return x == null && y == null ? scoreOrder(a, b, direction) : x == null ? 1 : -1;
      if (PRICE_KEYS.includes(key)) {
        if (x == null || y == null) return x == null && y == null ? a.model.localeCompare(b.model, locale) : x == null ? 1 : -1;
        for (const metric of [key, ...PRICE_KEYS.filter(value => value !== key)]) {
          const difference = (a[metric] - b[metric]) * direction;
          if (difference) return difference;
        }
      } else {
        const difference = (typeof x === 'number' ? x - y : String(x).localeCompare(String(y), locale)) * direction;
        if (difference) return difference;
        if (key === 'score') return scoreOrder(a, b, direction);
      }
      return a.tier - b.tier || scoreOrder(a, b);
    });
  function tableRows(works, key, direction, locale) {
    return sortTableRows(enrichTableRows(works), key, direction, locale);
  }
  const numberedModel = work => {
    const model = String(work && work.model || '');
    const match = model.match(/^(.*?) #(\d+)(?: \(\d{6}\))?$/);
    return match ? { base: match[1], run: Number(match[2]) } : null;
  };
  function collapseNumberedVariants(rows) {
    const buckets = new Map();
    rows.forEach(row => {
      const variant = numberedModel(row);
      const key = variant ? `${row.group || ''}\u0000${variant.base}` : `\u0000${row.id}`;
      if (!buckets.has(key)) buckets.set(key, { base: variant && variant.base, rows: [] });
      buckets.get(key).rows.push(row);
    });
    return [...buckets.values()].map(bucket => {
      if (!bucket.base || bucket.rows.length < 2) return bucket.rows[0];
      const ranked = bucket.rows.slice().sort((a, b) => scoreOrder(a, b));
      return Object.assign({}, ranked[0], { tableVariantBase: bucket.base, tableVariantType: 'runs', tableAlternates: ranked.slice(1) });
    });
  }
  const EFFORT_ORDER = { 'Ultra·Max': 0, Max: 1, xHigh: 2, high: 3, Medium: 4, Light: 5, Persistent: 6 };
  const EFFORT_FAMILIES = ['GPT-5.6 Sol', 'GPT-6 Astra', 'GPT-6.1 Sol', 'GPT-6.3 Astra'];
  const effortInfo = work => {
    const model = String(work && work.model || '').replace(/ \(\d{6}\)$/, '');
    for (const family of EFFORT_FAMILIES) {
      const prefix = family.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const match = model.match(new RegExp(`^${prefix} \\((Ultra·Max|Max|xHigh|high|Medium|Light|Persistent)\\)(?: #\\d+)?$`));
      if (match) return { family, level: match[1] };
    }
    return null;
  };
  function collapseEffortLevels(rows) {
    const regular = [], efforts = new Map();
    rows.forEach(row => {
      const info = effortInfo(row);
      if (!info) return regular.push(row);
      const key = `${row.group || ''}\u0000${info.family}`;
      if (!efforts.has(key)) efforts.set(key, []);
      efforts.get(key).push({ row, ...info });
    });
    efforts.forEach(items => {
      if (items.length < 2) return regular.push(...items.map(item => item.row));
      const rankedByScore = !['GPT-5.6 Sol', 'GPT-6 Astra'].includes(items[0].family);
      const ordered = items.slice().sort((a, b) => rankedByScore
        ? scoreOrder(a.row, b.row) : EFFORT_ORDER[a.level] - EFFORT_ORDER[b.level]);
      const primary = rankedByScore ? ordered[0] : ordered.find(item => item.level === 'Ultra·Max') || ordered[0];
      const alternates = ordered.filter(item => item !== primary).map(item => item.row);
      // Keep earlier runs of the winning effort in the same popover.
      if (primary.row.tableAlternates?.length) {
        alternates.push(...primary.row.tableAlternates);
        if (rankedByScore) alternates.sort((a, b) => scoreOrder(a, b));
      }
      regular.push(Object.assign({}, primary.row, {
        tableVariantBase: primary.family,
        tableVariantType: 'effort',
        tableAlternates: alternates,
      }));
    });
    return regular;
  }
  const collapseTableVariants = rows => collapseEffortLevels(collapseNumberedVariants(rows));
  function tableDisplayRows(works, key, direction, locale) {
    return sortTableRows(collapseTableVariants(enrichTableRows(works)), key, direction, locale);
  }
  const tableDisplayRowCount = works => collapseTableVariants(works).length;

  function installTableVariantPopovers() {
    if (document.documentElement.dataset.tableVariantPopovers === 'ready') return;
    document.documentElement.dataset.tableVariantPopovers = 'ready';
    let active = null;
    const triggerFor = popover => [...document.querySelectorAll('.table-variants-trigger')]
      .find(button => button.getAttribute('popovertarget') === popover.id);
    const place = popover => {
      const trigger = triggerFor(popover);
      if (!trigger || !popover.matches(':popover-open')) return;
      const rect = trigger.getBoundingClientRect(), edge = 12, gap = 8;
      const left = Math.max(edge, Math.min(innerWidth - popover.offsetWidth - edge,
        rect.right - popover.offsetWidth));
      const below = innerHeight - rect.bottom - gap - edge;
      const above = rect.top - gap - edge;
      const useAbove = below < Math.min(popover.offsetHeight, 240) && above > below;
      popover.style.maxHeight = `${Math.max(160, Math.floor(useAbove ? above : below))}px`;
      const top = useAbove ? rect.top - popover.offsetHeight - gap : rect.bottom + gap;
      popover.style.left = `${Math.round(left)}px`;
      popover.style.top = `${Math.round(Math.max(edge, top))}px`;
    };
    document.addEventListener('toggle', event => {
      const popover = event.target;
      if (!popover.classList || !popover.classList.contains('table-variants-popover')) return;
      const trigger = triggerFor(popover);
      const open = event.newState === 'open';
      if (trigger) trigger.setAttribute('aria-expanded', String(open));
      active = open ? popover : active === popover ? null : active;
      if (open) requestAnimationFrame(() => place(popover));
    }, true);
    addEventListener('resize', () => active && place(active));
    addEventListener('scroll', () => active && place(active), true);
  }
  const MODEL_GAP_DEFS = [
    { key: 'prompt', leftId: 'Opus5Ultra-WebGL2', middleId: 'Hy4Preview(high)V2', rightId: 'DoubaoSeedEvolving0827(Max)V1' },
    { key: 'document', leftId: 'Opus5Ultra-TasksAssignedByOpus5', middleId: 'Hy4Preview(high)V2-TasksAssignedByOpus5', rightId: 'DoubaoSeedEvolving0827(Max)V1-TasksAssignedByOpus5' },
  ];
  const SOL_EFFORT_IDS = [
    'GPT5.6SolUltra-WebGL2',
    'GPT5.6Sol(Max)V1',
    'GPT5.6Sol(xhigh)V3',
    'GPT5.6Sol(high)V1',
    'GPT5.6Sol(Medium)V1',
    'GPT5.6Sol(Light)V1',
  ];
  const SOL_EFFORT_DOCUMENT_IDS = [
    'GPT5.6SolUltra-TasksAssignedByOpus5',
    'GPT5.6Sol(Max)V1-TasksAssignedByOpus5',
    'GPT5.6Sol(xhigh)V1-TasksAssignedByOpus5',
    'GPT5.6Sol(high)V1-TasksAssignedByOpus5',
    'GPT5.6Sol(Medium)V1-TasksAssignedByOpus5',
    'GPT5.6Sol(Light)V1-TasksAssignedByOpus5',
  ];
  function modelGapComparisons() {
    const byId = new Map(visibleWorks().map(work => [work.id, work]));
    return MODEL_GAP_DEFS.map(def => Object.assign({}, def, {
      left: byId.get(def.leftId), middle: byId.get(def.middleId), right: byId.get(def.rightId),
    })).filter(row => row.left && row.middle && row.right);
  }
  const modelGapMatches = (row, query) => modelMatches(row.left, query) || modelMatches(row.middle, query) || modelMatches(row.right, query);
  function lunaHaikuComparisons() {
    const byId = new Map(visibleWorks().map(work => [work.id, work]));
    return ['A', 'B'].map(group => {
      const suffix = group === 'B' ? '-TasksAssignedByOpus5' : '';
      return { group, luna: byId.get('GPT6Luna(Max)V1' + suffix), haiku: byId.get('Haiku5.5(Ultracode·Max)V1' + suffix) };
    }).filter(row => row.luna && row.haiku);
  }
  const lunaHaikuMatches = (row, query) => modelMatches(row.luna, query) || modelMatches(row.haiku, query);
  function contextPriceFor(model, inputTokens) {
    const rates = (window.MODEL_CONTEXT_PRICES || {})[model];
    if (!rates || !Number.isFinite(inputTokens) || inputTokens < 0) return null;
    return inputTokens > rates.threshold ? rates.long : rates.short;
  }
  function effortComparisonWorks() {
    const byId = new Map(visibleWorks().map(work => [work.id, work]));
    return SOL_EFFORT_IDS.map(id => byId.get(id)).filter(Boolean);
  }
  function effortDocumentWorks() {
    const byId = new Map(visibleWorks().map(work => [work.id, work]));
    return SOL_EFFORT_DOCUMENT_IDS.map(id => byId.get(id)).filter(Boolean);
  }
  const effortComparisonMatches = (works, query) => works.some(work => modelMatches(work, query));

  /* ---------------------------------------------------------- 环境自检 */
  const CAP = { done: false };

  function detect() {
    const c = document.createElement('canvas');
    let gl = null;
    try { gl = c.getContext('webgl2', { antialias: false }); } catch (e) { }
    CAP.webgl2 = !!gl;
    CAP.webgl1 = CAP.webgl2 || !!(function () { try { return c.getContext('webgl'); } catch (e) { return null; } })();
    CAP.dpr = window.devicePixelRatio || 1;
    CAP.cores = navigator.hardwareConcurrency || null;
    CAP.mem = navigator.deviceMemory || null;
    CAP.screen = screen.width + '×' + screen.height;
    CAP.mobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) ||
      (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform));
    CAP.reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (gl) {
      CAP.float = !!gl.getExtension('EXT_color_buffer_float');
      CAP.floatLinear = !!gl.getExtension('OES_texture_float_linear');
      CAP.samples = gl.getParameter(gl.MAX_SAMPLES) || 0;
      CAP.texSize = gl.getParameter(gl.MAX_TEXTURE_SIZE);
      const dbg = gl.getExtension('WEBGL_debug_renderer_info');
      CAP.gpu = dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
      const hp = gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT);
      CAP.highp = !!(hp && hp.precision >= 23);
      CAP.gl = gl;
    }
    return CAP;
  }

  // 与这些作品同量级的负载：5 层 fbm + 27 抽样 Worley
  const BENCH_FS = `#version 300 es
precision highp float;
out vec4 o; uniform float uT; uniform vec2 uR;
float h13(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
vec3 h33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(h13(i),h13(i+vec3(1,0,0)),f.x),mix(h13(i+vec3(0,1,0)),h13(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(h13(i+vec3(0,0,1)),h13(i+vec3(1,0,1)),f.x),mix(h13(i+vec3(0,1,1)),h13(i+vec3(1,1,1)),f.x),f.y),f.z);}
const mat3 RM=mat3(0.,.8,.6,-.8,.36,-.48,-.6,-.48,.64);
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=RM*p*2.03;a*=.5;}return s;}
float wor(vec3 p){vec3 i=floor(p),f=fract(p);float d=9.;
 for(int z=-1;z<=1;z++)for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
  vec3 g=vec3(float(x),float(y),float(z));vec3 r=g+h33(i+g)-f;d=min(d,dot(r,r));}
 return sqrt(d);}
void main(){vec3 p=vec3(gl_FragCoord.xy/uR*4.,uT*.1);
 float v=fbm(p)*.6+(1.-wor(p*6.))*.4;
 o=vec4(vec3(v),1.);}`;

  const BENCH_VS = `#version 300 es
void main(){vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));gl_Position=vec4(p*2.-1.,0.,1.);}`;

  function bench() {
    const gl = CAP.gl;
    if (!gl) return null;
    try {
      const mk = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); return x; };
      const p = gl.createProgram();
      gl.attachShader(p, mk(gl.VERTEX_SHADER, BENCH_VS));
      gl.attachShader(p, mk(gl.FRAGMENT_SHADER, BENCH_FS));
      gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null;
      gl.useProgram(p);
      const N = 1024;
      // 渲染到 FBO：readPixels 从 FBO 读才会真正等待 GPU
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, N, N, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
      const fb = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
      if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) return null;
      gl.viewport(0, 0, N, N);
      // 加法混合：每次绘制都依赖已有内容，驱动无法把连续绘制合并/剔除
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
      gl.uniform2f(gl.getUniformLocation(p, 'uR'), N, N);
      const uT = gl.getUniformLocation(p, 'uT');
      const px = new Uint8Array(4);
      const run = n => {
        const t0 = performance.now();
        for (let i = 0; i < n; i++) { gl.uniform1f(uT, i * 0.37); gl.drawArrays(gl.TRIANGLES, 0, 3); }
        gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);   // 强制同步等待 GPU
        return performance.now() - t0;
      };
      run(2);                                    // 预热 + 着色器编译
      let n = 4, t = run(n);
      while (t < 8 && n < 64) { n *= 2; t = run(n); }
      const perPass = t / n;                     // 单次 1024² 满屏 pass 的毫秒数
      gl.disable(gl.BLEND);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      // 某些环境（无头/虚拟时钟）下计时器不推进，测出 0 是无效结果而非"无限快"
      if (!isFinite(perPass) || perPass <= 0.0005) return null;
      // 折算系数由实测反标定：本机（M4）此基准 ≈3.0ms/pass，实跑重量级作品约 75~80fps，
      // 换算下来这些作品每屏像素的开销约为本基准的 3 倍（背景与泛光链比行星表面便宜）
      return { ms: perPass, ms1080: perPass * (1920 * 1080) / (N * N) * 3.0 };
    } catch (e) { return null; }
  }

  function verdict() {
    if (!CAP.webgl2) return { lv: 'bad', code: 'noWebgl', t: t('verdict.noWebgl.title'), s: t('verdict.noWebgl.body') };
    const b = CAP.b1080;
    if (CAP.mobile) return { lv: 'warn', code: 'mobile', t: t('verdict.mobile.title'), s: t('verdict.mobile.body') };
    if (!CAP.float) return { lv: 'warn', code: 'noFloat', t: t('verdict.noFloat.title'), s: t('verdict.noFloat.body') };
    if (b == null) return { lv: 'warn', code: 'noBenchmark', t: t('verdict.noBenchmark.title'), s: t('verdict.noBenchmark.body') };
    if (b < 22) return { lv: 'ok', code: 'smooth', t: t('verdict.smooth.title'), s: t('verdict.smooth.body') };
    if (b < 45) return { lv: 'ok', code: 'heavy', t: t('verdict.heavy.title'), s: t('verdict.heavy.body') };
    if (b < 100) return { lv: 'warn', code: 'strained', t: t('verdict.strained.title'), s: t('verdict.strained.body') };
    return { lv: 'bad', code: 'insufficient', t: t('verdict.insufficient.title'), s: t('verdict.insufficient.body') };
  }

  // 逐作品的可运行性判断（作品重量差近百倍，不能只给一个笼统结论）
  function workRisk(w) {
    if (!CAP.done) return null;
    if (!CAP.webgl2 && w.tech !== 'Canvas2D') return { lv: 'bad', code: 'noWebgl2', t: t('risk.noWebgl2') };
    if (w.needsFloat && !CAP.float) return { lv: 'bad', code: 'noFloat', t: t('risk.noFloat') };
    const b = CAP.b1080;
    if (b == null) return null;
    const cost = w.weight === 'heavy' ? 1.9 : w.weight === 'medium' ? 1.1 : 0.55;
    const est = b * cost;
    if (est < 40) return null;                       // 流畅，不打标
    if (est < 90) return { lv: 'warn', code: 'mayDrop', t: t('risk.mayDrop') };
    return { lv: 'bad', code: 'verySlow', t: t('risk.verySlow') };
  }

  function renderProbe(el) {
    detect();
    const box = document.createElement('div');
    box.className = 'probe';
    box.innerHTML = `<div class="probe-top">
        <div class="probe-badge">◍</div>
        <div><div class="probe-verdict">${t('probe.testing')}</div><div class="probe-sub">${t('probe.benchmarking')}</div></div>
      </div><div class="probe-grid"></div>`;
    el.appendChild(box);

    // 让首屏先绘制，再跑基准
    requestAnimationFrame(() => setTimeout(() => {
      const r = bench();
      CAP.b = r ? r.ms : null;
      CAP.b1080 = r ? r.ms1080 : null;
      CAP.done = true;
      const v = verdict();
      box.className = 'probe ' + v.lv;
      $('.probe-badge', box).textContent = v.lv === 'ok' ? '✓' : v.lv === 'warn' ? '!' : '×';
      $('.probe-verdict', box).textContent = v.t;
      $('.probe-sub', box).textContent = v.s;

      const yn = (v2, good) => `<dd class="${v2 ? (good === false ? 'w' : 'y') : 'n'}">${v2 ? t('probe.supported') : t('probe.unsupported')}</dd>`;
      const items = [
        [t('probe.webgl2'), yn(CAP.webgl2)],
        [t('probe.floatBuffer'), yn(CAP.float)],
        [t('probe.gpu'), `<dd>${esc(CAP.gpu || t('probe.undisclosed'))}</dd>`],
        [t('probe.maxMsaa'), `<dd class="${CAP.samples >= 4 ? 'y' : 'w'}">${CAP.samples || 0}×</dd>`],
        [t('probe.maxTexture'), `<dd>${CAP.texSize || '—'}</dd>`],
        [t('probe.fragmentPrecision'), yn(CAP.highp)],
        [t('probe.benchmarkPass'), `<dd class="${CAP.b == null ? 'n' : CAP.b < 1.2 ? 'y' : CAP.b < 4 ? 'w' : 'n'}">${CAP.b == null ? t('probe.incomplete') : CAP.b.toFixed(2) + ' ms'}</dd>`],
        [t('probe.estimatedFrame'), `<dd class="${CAP.b1080 == null ? 'n' : CAP.b1080 < 22 ? 'y' : CAP.b1080 < 45 ? 'w' : 'n'}">${CAP.b1080 == null ? '—' : CAP.b1080.toFixed(1) + ' ms ≈ ' + Math.round(1000 / CAP.b1080) + ' fps'}</dd>`],
        [t('probe.dpr'), `<dd>${CAP.dpr}×</dd>`],
        [t('probe.hardware'), `<dd>${t('probe.hardwareValue', { screen: CAP.screen, cores: CAP.cores || '?', memory: CAP.mem ? CAP.mem + 'GB' : t('probe.undisclosed') })}</dd>`],
      ];
      $('.probe-grid', box).innerHTML = items.map(([k, d]) =>
        `<div class="pitem"><dt>${k}</dt>${d}</div>`).join('') +
        `<div class="pitem" style="border-right:0"><dt>${t('probe.deviceType')}</dt><dd class="${CAP.mobile ? 'w' : 'y'}">${CAP.mobile ? t('probe.mobile') : t('probe.desktop')}</dd></div>`;

      document.dispatchEvent(new CustomEvent('probe-done'));
    }, 60));
  }

  /* ---------------------------------------------------------- 渲染部件 */
  function techChip(w) {
    const cls = w.tech === 'Three.js' ? 'three' : w.tech === 'Canvas2D' ? 'c2d' : 'gl';
    return `<span class="chip tech ${cls}">${w.tech === 'WebGL2' ? t('tech.nativeWebgl2') : esc(w.tech)}</span>`;
  }
  const cleanEnvironmentTag = tag => String(tag || '').trim().replace(/^\[|\]$/g, '');
  function environmentTag(w) {
    const explicit = (w.tags || []).map(cleanEnvironmentTag).find(tag => /^in\s+/i.test(tag));
    if (explicit) return explicit;
    if (w.model.startsWith('Qwen 3.8 Max')) return 'in Qoder';
    if (w.group === 'A' && (w.id === 'DeepSeek_V4_Pro_high-2' || w.id === 'DeepSeek_V4_Pro_high-3')) return 'in Claude Code';
    if (w.model.startsWith('Claude ')) return 'in Claude Code';
    if (w.model.startsWith('GPT-')) return 'in Codex';
    if (w.model.startsWith('Gemini ')) return 'in Antigravity';
    return 'in Zcode';
  }
  function chips(w, risk) {
    const environment = environmentTag(w);
    const out = [techChip(w), `<span class="chip context">${esc(environment)}</span>`,
      `<span class="chip">${kb(w.bytes)}</span>`, `<span class="chip">${t('unit.lines', { count: w.lines })}</span>`];
    const displayTags = workText(w, 'tags') || [];
    displayTags.filter(tag => cleanEnvironmentTag(tag) !== environment)
      .forEach(tag => out.push(`<span class="chip context note">${esc(tag)}</span>`));
    if (w.weight === 'heavy') out.push(`<span class="chip warn">${t('weight.heavy')}</span>`);
    if (w.net && w.net.length)
      out.push(`<span class="chip warn" title="${esc(t('network.title', { hosts: w.net.join(I18N.en ? ', ' : '、') }))}">${t('network.required')}</span>`);
    if (w.incomplete) out.push(`<span class="chip bad">${t('work.incomplete')}</span>`);
    const review = specReviews.get(w.id);
    if (review?.fatal) out.push(`<span class="chip bad" title="${esc(I18N.en ? review.fatalReasonEn : review.fatalReason)}">${tierLabel(4)} · ${review.fatal}</span>`);
    else if (w.issue) out.push(`<span class="chip bad" title="${esc(workText(w, 'issue'))}">${t('render.issue')}</span>`);
    if (risk) out.push(`<span class="chip ${risk.lv}">${risk.t}</span>`);
    return `<div class="chips">${out.join('')}</div>`;
  }
  const link = w => `${page('view.html')}?w=${encodeURIComponent(w.id)}`;

  /* ---------------------------------------------------------- 评分 */
  const FEATURE_KEYS = ['rings', 'belt', 'bloom', 'aces', 'atmo'];
  const ORBIT_WEIGHTS = { geometry: 4, kepler: 6, elements: 5, orientation: 4, epoch: 4 };
  const ORBIT_RUNTIME_WEIGHTS = { pathFit: 4, stability: 3 };
  const INTERACTION_KEYS = ['drag', 'zoom', 'focus', 'follow', 'pauseReset'];
  const INTERACTION_WEIGHTS = { drag: 2.5, zoom: 2.5, focus: 3, follow: 3, pauseReset: 2 };
  const scoreNum = n => Number.isInteger(n) ? String(n) : String(Number(n.toFixed(2)));
  const weighted = (values, weights) => Object.keys(weights)
    .reduce((sum, key) => sum + values[key] * weights[key], 0);
  const summed = (values, keys) => keys.reduce((sum, key) => sum + values[key], 0);

  function scoreFor(w) {
    const r = (window.SCORES || {})[w.id];
    const spec = specReviews.get(w.id);
    if (!r) return spec || null;
    // Keep the historical common base available for matched-pair comparisons.
    const effectiveMoons = Array.isArray(r.moonEvidence)
      ? r.moonEvidence.reduce((sum, moon) => sum + moon.quality, 0)
      : r.moons * (r.moonQuality ?? 1);
    const earthMoonValid = r.earthMoonValid ?? r.hasEarthMoon;
    const moonCore = Math.max(0, Math.min(12, effectiveMoons * 1.5) - (earthMoonValid ? 0 : 2));
    const moonBonus = Math.min(3, Math.max(0, effectiveMoons - 8) * .75);
    const cometBonus = Math.min(3, r.otherComets);
    const independenceMode = w.net.length ? 'online' : w.tech === 'Three.js' ? 'bundled' : 'native';
    const parts = {
      features: summed(r.featureMap, FEATURE_KEYS) * 2.4,
      orbit: weighted(r.orbitModel, ORBIT_WEIGHTS) + weighted(r.orbitRuntime, ORBIT_RUNTIME_WEIGHTS),
      moons: moonCore,
      moonBonus,
      cometBonus,
      independence: independenceMode === 'native' ? 7 : independenceMode === 'bundled' ? 6 : 5,
      halley: r.halley ? 3 : 0,
      correctness: summed(r.correctness, ['runtime', 'data', 'integrity']) * (23 / 15),
      interaction: weighted(r.interaction, INTERACTION_WEIGHTS),
    };
    const evidenceBase = Object.values(parts).reduce((sum, value) => sum + value, 0);
    const v41 = window.SOLAR_V41;
    const sample = w.group === 'A' && v41?.samples[w.id];
    const quantity = sample ? Math.log2(Math.max(1, effectiveMoons / 12)) + Math.log2(Math.max(1, r.otherComets / 3)) : 0;
    const precision = Number.isFinite(sample?.error) ? 2 * Math.max(0, Math.log10(.01 / Math.max(1e-8, sample.error))) : 0;
    const capabilities = sample ? v41.groups.reduce((sum, group) => {
      const levels = group.map(id => sample.levels[id] || 0);
      const highest = Math.max(...levels);
      const rest = levels.reduce((a, b) => a + b, 0) - highest;
      return sum + highest + Math.log2(1 + rest / 5);
    }, 0) : 0;
    const exact = evidenceBase + quantity + precision + capabilities;
    const total = Number(exact.toFixed(2));
    return { ...r, parts, effectiveMoons, earthMoonValid, independenceMode, evidenceBase,
      sample, quantity, precision, capabilities, exact, total, fatalCap: null, ...spec };
  }

  const benchmarkExact = benchmark ? scoreFor(benchmark).exact : Infinity;
  const oneLineTier = exact => exact >= 130 ? 0 : exact > benchmarkExact ? 1 : exact > 85 ? 2 : 3;

  function specWeights() {
    const weightList = $('#specWeights');
    if (!weightList) return;
    weightList.innerHTML = window.SOLAR_V5.groups.map(g => {
      const parts = g.items.map(([zh, en, max]) => esc(I18N.en ? en : zh) + ' ' + max);
      return `<p><b>${esc(I18N.en ? g.en : g.zh)}</b>　${parts.join(' · ')}</p>`;
    }).join('');
  }

  function specBreakdown(w, s, full = false) {
    const grid = s.sections.map(g =>
      `<div><span>${esc(g.label)}</span><b>${scoreNum(g.value)}<i>/${g.max}</i></b></div>`).join('');
    const losses = s.sections.flatMap(g => g.items).filter(item => item.value < item.max)
      .map(item => `${item.label} −${scoreNum(item.max - item.value)}`);
    const fatal = s.fatal ? `<p class="score-tip-fatal-reason"><b>${tierLabel(4)} · ${s.fatal}</b>　${esc(I18N.en ? s.fatalReasonEn : s.fatalReason)}</p>` : '';
    const heading = full ? '' : `<div class="score-tip-head"><div><span>V5.0 · ${esc(t('group.document'))}</span>
      <strong>${esc(w.model)}</strong></div><b>${s.total.toFixed(2)}<i>/100</i></b></div>`;
    return `${heading}<div class="score-tip-grid">${grid}</div>${full ? '' : fatal}
      ${s.note ? `<p class="score-tip-note">${esc(s.note)}</p>` : ''}
      <p class="score-tip-note">${esc(losses.join(' · ') || (I18N.en ? 'Full credit across all eight categories.' : '八项均获满分。'))}</p>`;
  }

  function specDetail(w) {
    const s = specReviews.get(w.id);
    if (!s) return '';
    const title = I18N.en ? 'Score breakdown' : '评分明细';
    const reason = s.fatal ? ' · ' + s.fatal + ' · ' + esc(I18N.en ? s.fatalReasonEn : s.fatalReason) : '';
    return `<details class="spec-review"><summary>${title} · V5.0　<b>${s.total.toFixed(2)} / 100</b>　${esc(compactTierLabel(w))}${reason}</summary>
      ${specBreakdown(w, s, true)}</details>`;
  }

  function scoreOrder(a, b, direction = -1) {
    const sa = scoreFor(a), sb = scoreFor(b);
    const exactDiff = (sa ? sa.exact : -1) - (sb ? sb.exact : -1);
    return exactDiff * direction || entryOrder(a, b);
  }

  function entryOrder(a, b) {
    return (a.rank ?? Number.MAX_SAFE_INTEGER) - (b.rank ?? Number.MAX_SAFE_INTEGER) ||
      String(a.id).localeCompare(String(b.id));
  }

  function scoreTipHtml(w, s) {
    if (!s || isPendingReview(w)) return '';
    if (s.sections) return specBreakdown(w, s);
    const part = (label, key, max) => `<div><span>${label}</span><b>${scoreNum(s.parts[key])}<i>/${max}</i></b></div>`;
    const extra = s.sample ? Object.entries(s.sample.levels).map(([id, level]) =>
      esc(window.SOLAR_V41[I18N.en ? 'en' : 'zh'][id - 1]) + ' ' + level).join(' · ') : '';
    const interaction = INTERACTION_KEYS.map(key => `<div><span>${t(`score.interaction.${key}`)}</span><b>${scoreNum(s.interaction[key])}</b></div>`).join('');
    return `<div class="score-tip-head${s.reference ? ' is-reference' : ''}">
        <div><span>${t('score.breakdownHead')}</span><strong>${esc(w.model)}</strong></div>
        <b>${s.exact.toFixed(2)}</b>
      </div>
      <p class="score-tip-meta">${t('score.baseMeta', { base: s.evidenceBase.toFixed(2) })}${s.sample ? ' · V4.1' : ''}</p>
      ${s.sample ? `<div class="score-tip-grid">
        <div><span>${t('score.quantity')}</span><b>+${s.quantity.toFixed(2)}</b></div>
        <div><span>${t('score.precision')}</span><b>+${s.precision.toFixed(2)}</b></div>
        <div><span>${t('score.capabilities')}</span><b>+${s.capabilities.toFixed(2)}</b></div>
        <div><span>${t('score.comets')}</span><b>${s.otherComets}</b></div>
      </div><p class="score-tip-meta">${Number.isFinite(s.sample.error) ? t('score.error') + ' ' + (100 * s.sample.error).toPrecision(4) + '%' : t('score.unsupported')}${extra ? '<br>' + extra : ''}</p>` : ''}
      ${s.reviewedAt ? `<p class="score-tip-review">${esc(t('score.reviewedAt', { date: s.reviewedAt }))}</p>` : ''}
      <div class="score-tip-grid">
        ${part(t('score.features'), 'features', 12)}
        ${part(t('score.orbit'), 'orbit', 30)}
        ${part(t('score.moons'), 'moons', 12)}
        ${part(t('score.moonBonus'), 'moonBonus', 3)}
        ${part(t('score.cometBonus'), 'cometBonus', 3)}
        ${part(t('score.independence'), 'independence', 7)}
        ${part(t('score.halley'), 'halley', 3)}
        ${part(t('score.correctness'), 'correctness', 23)}
        ${part(t('score.interaction'), 'interaction', 13)}
      </div>
      <div class="score-tip-detail"><span>${t('score.moonEvidence')}</span><b>${scoreNum(s.effectiveMoons)} / ${scoreNum(s.moons)}</b></div>
      <div class="score-tip-detail"><span>${t('score.independenceMode')}</span><b>${t(`score.independence.${s.independenceMode}`)}</b></div>
      <div class="score-tip-subtitle">${t('score.correctnessEvidence')}</div><div class="score-tip-subgrid">${['runtime', 'data', 'integrity'].map(key => `<div><span>${t(`score.correctness.${key}`)}</span><b>${scoreNum(s.correctness[key])}</b></div>`).join('')}</div>
      <div class="score-tip-subtitle">${t('score.interactionEvidence')}</div><div class="score-tip-subgrid">${interaction}</div>
      ${s.fatal ? `<div class="score-tip-fatal"><span>${t('score.fatalLevel', { level: s.fatal })}</span><b>${t('score.fatalUncapped')}</b></div>
        <p class="score-tip-fatal-reason"><b>${t('score.fatalReason')}</b>${esc(I18N.en ? (s.fatalReasonEn || t('score.fatalReasonFallback')) : (s.fatalReason || ''))}</p>` : ''}
      ${s.note ? `<p class="score-tip-note">${esc(scoreNote(w, s.note))}</p>` : ''}`;
  }

  function scoreCell(w) {
    const s = scoreFor(w);
    if (isPendingReview(w)) return `<span class="score-empty">${esc(t('score.pending'))}</span>`;
    if (!s) return '<span class="score-empty">—</span>';
    const display = s.exact.toFixed(2);
    if (s.reference) return `<button type="button" class="score-trigger score-benchmark" data-score-id="${esc(w.id)}"
      aria-label="${esc(t('score.referenceAria', { name: w.model, score: display }))}" aria-expanded="false">
      <span>⚑ ${t('benchmark.badge')}</span><b>${display}</b>
    </button>`;
    const label = t('score.evidenceAria', { name: w.model, score: display });
    return `<button type="button" class="score-trigger score-pill"
      data-score-id="${esc(w.id)}" aria-label="${esc(label)}" aria-expanded="false">
      <b>${display}</b>
    </button>`;
  }

  function installScoreTooltip() {
    if (document.getElementById('score-tip')) return;
    const tip = document.createElement('div');
    tip.id = 'score-tip';
    tip.className = 'score-tip';
    tip.setAttribute('role', 'tooltip');
    tip.hidden = true;
    document.body.appendChild(tip);

    let active = null, pinned = false;
    const place = () => {
      if (!active || tip.hidden) return;
      const r = active.getBoundingClientRect();
      const gap = 9, edge = 12;
      const left = Math.max(edge, Math.min(innerWidth - tip.offsetWidth - edge,
        r.left + r.width / 2 - tip.offsetWidth / 2));
      const above = Math.max(0, r.top - gap - edge);
      const below = Math.max(0, innerHeight - r.bottom - gap - edge);
      const placeAbove = above >= below;
      const available = Math.max(1, placeAbove ? above : below);
      tip.style.maxHeight = `${Math.floor(available)}px`;
      const top = placeAbove ? r.top - tip.offsetHeight - gap : r.bottom + gap;
      tip.style.left = `${Math.round(left)}px`;
      tip.style.top = `${Math.round(Math.max(edge, top))}px`;
    };
    const show = button => {
      const w = byId(button.dataset.scoreId);
      const s = w && scoreFor(w);
      if (!w || !s) return;
      if (active && active !== button) {
        active.setAttribute('aria-expanded', 'false');
        active.removeAttribute('aria-describedby');
      }
      active = button;
      tip.innerHTML = scoreTipHtml(w, s);
      tip.classList.toggle('is-reference', s.reference);
      tip.hidden = false;
      // Keep the breakdown above the native popover containing a folded run.
      if (button.closest('.table-variants-popover') && tip.showPopover) {
        tip.popover = 'manual';
        if (!tip.matches(':popover-open')) tip.showPopover();
      }
      button.setAttribute('aria-describedby', tip.id);
      button.setAttribute('aria-expanded', pinned ? 'true' : 'false');
      requestAnimationFrame(() => { tip.classList.add('show'); place(); });
    };
    const hide = force => {
      if (pinned && !force) return;
      pinned = false;
      if (active) {
        active.setAttribute('aria-expanded', 'false');
        active.removeAttribute('aria-describedby');
      }
      active = null;
      if (tip.popover) {
        tip.hidePopover();
        tip.removeAttribute('popover');
      }
      tip.classList.remove('show');
      tip.hidden = true;
    };

    document.addEventListener('pointerover', e => {
      const button = e.target.closest && e.target.closest('button.score-trigger[data-score-id]');
      if (button && button !== active && !pinned) show(button);
    });
    document.addEventListener('pointerout', e => {
      const button = e.target.closest && e.target.closest('button.score-trigger[data-score-id]');
      if (button && !button.contains(e.relatedTarget) && !tip.contains(e.relatedTarget)) hide(false);
    });
    document.addEventListener('toggle', e => {
      if (active && e.newState === 'closed' && e.target.contains(active)) hide(true);
    }, true);
    tip.addEventListener('pointerleave', e => {
      if (!active || active.contains(e.relatedTarget)) return;
      hide(false);
    });
    document.addEventListener('focusin', e => {
      const button = e.target.closest && e.target.closest('button.score-trigger[data-score-id]');
      if (button && (!pinned || button === active)) show(button);
    });
    document.addEventListener('focusout', e => {
      const button = e.target.closest && e.target.closest('button.score-trigger[data-score-id]');
      if (button && !button.contains(e.relatedTarget)) hide(false);
    });
    document.addEventListener('click', e => {
      const button = e.target.closest && e.target.closest('button.score-trigger[data-score-id]');
      if (!button) return hide(true);
      if (button === active && pinned) return hide(true);
      pinned = true;
      show(button);
      button.setAttribute('aria-expanded', 'true');
      e.stopPropagation();
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') hide(true); });
    addEventListener('resize', place);
    addEventListener('scroll', place, true);
  }

  function card(w) {
    const risk = workRisk(w);
    const benchmark = Boolean(scoreFor(w)?.reference);
    return `<div class="card ${w.group === 'A' ? 'ga' : 'gb'}${benchmark ? ' is-benchmark' : ''}${w.incomplete ? ' is-incomplete' : ''}">
      <a class="shot-link" href="${link(w)}">
        ${w.shot ? `<img class="shot" loading="lazy" src="${w.shot}" alt="${esc(t('card.screenshotAlt', { name: w.model }))}">`
        : '<div class="shot"></div>'}
      </a>
      <div class="card-body">
        <h4><span class="dot"></span><span class="model-name">${esc(w.model)}</span>${benchmark
          ? `<span class="benchmark-badge" title="${t('benchmark.title')}"><span aria-hidden="true">⚑</span> ${t('benchmark.badge')}</span>` : ''}</h4>
        <div class="sub">${esc(workText(w, 'title') || w.id)}</div>
        ${chips(w, risk)}
        ${w.fix ? `<a class="fixlink" href="${w.fix.file}" target="_blank" rel="noopener"
             title="${esc(workText(w, 'fix.what'))}">${t('fix.link')}</a>` : ''}
      </div></div>`;
  }

  function modelGapSide(work, role) {
    const renderer = work.tech === 'WebGL2' ? t('tech.nativeWebgl2') : work.tech;
    const family = role === 'opus' ? 'CLAUDE OPUS 5' : role === 'hy' ? 'HY 4 PREVIEW' : 'DOUBAO SEED EVOLVING 0827';
    return `<div class="model-gap-side ${role}">
      <div class="model-gap-model">
        <div><span>${family}</span><h5>${esc(work.model)}</h5></div>
        <div class="model-gap-score">${scoreCell(work)}</div>
      </div>
      <a class="model-gap-shot" href="${link(work)}" aria-label="${esc(t('card.openAria', { name: work.model }))}">
        <img loading="lazy" src="${work.shot}" alt="${esc(t('card.screenshotAlt', { name: work.model }))}">
        <span>${t('gap.open')}</span>
      </a>
      <div class="model-gap-meta">
        <span class="tier-cell-${workTier(work)}">${esc(tierLabel(workTier(work)))}</span>
        <span>${esc(environmentTag(work))}</span>
        <span>${esc(renderer)}</span>
        <span>${t('gap.featureCount', { count: work.feats.length })}</span>
      </div>
    </div>`;
  }

  function modelGapBlock(row, index) {
    const isPrompt = row.key === 'prompt';
    return `<article class="model-gap-row ${isPrompt ? 'is-prompt' : 'is-document'}" data-gap-key="${esc(row.key)}">
      <header class="model-gap-row-head">
        <span>${String(index + 1).padStart(2, '0')}</span>
        <div><b>${t(isPrompt ? 'group.prompt' : 'group.document')}</b><h4>${t(isPrompt ? 'gap.promptTitle' : 'gap.documentTitle')}</h4></div>
      </header>
      <div class="model-gap-body">
        ${modelGapSide(row.left, 'opus')}
        <div class="model-gap-vs" aria-hidden="true"><span>VS</span></div>
        ${modelGapSide(row.middle, 'hy')}
        <div class="model-gap-vs" aria-hidden="true"><span>VS</span></div>
        ${modelGapSide(row.right, 'doubao')}
      </div>
    </article>`;
  }

  function lunaHaikuSide(work, role) {
    const score = scoreFor(work);
    const renderer = work.tech === 'WebGL2' ? t('tech.nativeWebgl2') : work.tech;
    const recommendation = personalRecommendationFor(work);
    return `<div class="lh-side" data-lh-model="${role}">
      <header><div><a href="${link(work)}"><span class="table-model-logo"><img src="${modelLogoFor(work)}" alt="" width="20" height="20"></span><h5>${esc(tableModelName(work))}</h5></a>
        <p>${esc(t('table.testDate', { date: testDateFor(work) }))} · <span class="tier-cell-${workTier(work)}">${esc(compactTierLabel(work))}</span> · ${esc(environmentName(work))} · ${esc(renderer)}</p></div>${scoreCell(work)}</header>
      <a class="lh-shot" href="${link(work)}" aria-label="${esc(t('card.openAria', { name: work.model }))}">
        <img loading="lazy" src="${work.shot}" width="1440" height="900" alt="${esc(t('card.screenshotAlt', { name: work.model }))}"><span>${t('gap.open')}</span></a>
      <div class="lh-score-meta">${score.sections ? 'V5.0 · ' + score.total.toFixed(2) + ' / 100' : t('lh.baseScore', { base: score.evidenceBase.toFixed(2), extra: (score.exact - score.evidenceBase).toFixed(2) })}</div>
      <p class="lh-evidence">${t('lh.' + work.group + '.' + role)}</p>
      <p class="lh-recommend">${recommendationSymbols(recommendation)} <span class="lh-reason">${esc(recommendation && recommendation.reason)}</span></p>
    </div>`;
  }

  function lunaHaikuBlock(row) {
    const luna = scoreFor(row.luna), haiku = scoreFor(row.haiku);
    const signed = value => (value >= 0 ? '+' : '−') + Math.abs(value).toFixed(2);
    return `<article class="lh-row${row.group === 'B' ? ' is-document' : ''}" data-lh-group="${row.group}">
      <header class="lh-row-head"><div><span>${t(row.group === 'A' ? 'group.prompt' : 'group.document')}</span><h4>${t('lh.' + row.group + '.title')}</h4></div>
        <a class="btn" href="${page('compare.html')}?c=luna-haiku&amp;g=${row.group}">${t('lh.run')} ↗</a></header>
      <div class="lh-sides">${lunaHaikuSide(row.luna, 'luna')}${lunaHaikuSide(row.haiku, 'haiku')}</div>
      <footer class="lh-delta"><strong>${t('lh.delta', { delta: signed(haiku.exact - luna.exact) })}</strong>
        <span>${row.group === 'B' ? 'V5.0 · ' + t('group.document') : t('lh.deltaParts', { base: signed(haiku.evidenceBase - luna.evidenceBase), extra: signed((haiku.exact - haiku.evidenceBase) - (luna.exact - luna.evidenceBase)) })}</span></footer>
    </article>`;
  }

  function lunaHaikuPriceBlock() {
    const models = ['GPT-6 Luna', 'Claude Haiku 5.5'];
    const scenarios = [[100000, 'short'], [272000, 'middle'], [272001, 'long']];
    const price = rate => [rate.input, rate.output, rate.cache].map(value => '$' + value.toFixed(2)).join(' / ');
    return `<div class="lh-pricing"><h4>${t('lh.priceTitle')}</h4><p>${t('lh.priceUnit')}</p>
      <div class="tablewrap"><table><thead><tr><th scope="col">${t('lh.context')}</th>${models.map(model => `<th scope="col">${model}</th>`).join('')}<th scope="col">${t('lh.priceGap')}</th></tr></thead>
      <tbody>${scenarios.map(([tokens, key]) => `<tr><th scope="row">${t('lh.context.' + key)}</th>${models.map(model => `<td>${price(contextPriceFor(model, tokens))}</td>`).join('')}<td>${t('lh.priceGap.' + key)}</td></tr>`).join('')}</tbody></table></div>
      <p class="lh-price-sources">${t('lh.priceChecked')} · ${models.map(model => `<a href="${esc(window.MODEL_CONTEXT_PRICES[model].source)}" target="_blank" rel="noopener">${model} ↗</a>`).join(' · ')}</p>
      <p>${t('lh.priceNote')}</p></div>`;
  }

  function effortRunCard(work, index, brief) {
    const isUltra = index === 0;
    const effort = isUltra ? t('effort.ultra') : (work.model.match(/\(([^)]+)\)/) || [])[1] || 'MODE';
    const renderer = work.tech === 'WebGL2' ? t('tech.nativeWebgl2') : work.tech;
    const environment = environmentTag(work);
    const displayTags = workText(work, 'tags') || [];
    const extraTags = displayTags.filter(tag => cleanEnvironmentTag(tag) !== environment);
    return `<article class="effort-run-card${isUltra ? ' is-ultra' : ''}" style="--effort-order:${index}">
      <header>
        <div><span>${esc(effort)}</span><h4>${esc(work.model)}</h4></div>
        <b>${String(index + 1).padStart(2, '0')}</b>
      </header>
      <a class="effort-run-shot" href="${link(work)}" aria-label="${esc(t('card.openAria', { name: work.model }))}">
        <img loading="lazy" src="${work.shot}" alt="${esc(t('card.screenshotAlt', { name: work.model }))}">
        <span>${t('gap.open')}</span>
      </a>
      <div class="effort-run-score">${scoreCell(work)}</div>
      <div class="effort-run-meta">
        <span class="tier-cell-${workTier(work)}">${esc(tierLabel(workTier(work)))}</span>
        <span>${esc(environment)}</span>
        ${extraTags.map(tag => `<span class="is-note">${esc(tag)}</span>`).join('')}
        <span>${esc(renderer)}</span>
        <span>${t('gap.featureCount', { count: work.feats.length })}</span>
      </div>
      <p>${t(brief === 'document' ? 'effort.sameDocument' : 'effort.samePrompt')}</p>
    </article>`;
  }

  const effortComparisonBlock = (works, brief = 'prompt') => works.map((work, index) => effortRunCard(work, index, brief)).join('');

  function featuredPairProof(a, b) {
    if (a.pair !== 'opus5') return '';
    const proof = [
      ['pair.proofHalley', 'pair.proofHalleyValue', 'pair.proofHalleyNote'],
      ['pair.proofRing', 'pair.proofRingValue', 'pair.proofRingNote'],
      ['pair.proofKirkwood', 'pair.proofKirkwoodValue', 'pair.proofKirkwoodNote'],
      ['pair.proofPerf', 'pair.proofPerfValue', 'pair.proofPerfNote'],
    ];
    return `<div class="pair-proof">
      <div class="pair-proof-copy">
        <span>${t('pair.featuredEyebrow')}</span>
        <strong>${t('pair.featuredTitle')}</strong>
        <p>${t('pair.featuredBody')}</p>
        <small>${t('pair.featuredScoreNote', { b: scoreFor(b).total })}</small>
      </div>
      <div class="pair-proof-grid">${proof.map(item => `<div>
        <span>${t(item[0])}</span><b>${t(item[1])}</b><small>${t(item[2])}</small>
      </div>`).join('')}</div>
    </div>`;
  }

  function pairBlock(w, i) {
    const a = w.a, b = w.b;
    const featured = a.pair === 'opus5';
    const aScore = scoreFor(a), bScore = scoreFor(b);
    const gain = aScore && bScore ? bScore.evidenceBase - aScore.evidenceBase : null;
    const af = a.feats.length;
    const bf = b.feats.length;
    const fmtDiff = (label, va, vb) => I18N.en
      ? `<span>${label}: <i>${va}</i> → <b>${vb}</b></span>`
      : `<span><i>${va}</i> → <b>${vb}</b> ${label}</span>`;
    return `<div class="pair${featured ? ' pair-featured' : ''}">
      <div class="pair-head">
        <span class="seq">${String(i + 1).padStart(2, '0')}</span>
        <h3>${esc(pairTitle(w))}</h3>
        ${gain != null ? `<span class="pair-score-gain">${t('pair.scoreGain', { delta: gain.toFixed(2) })}</span>` : ''}
        ${featured ? `<span class="pair-featured-badge"><span aria-hidden="true">⚑</span> ${t('pair.featuredBadge')}</span>` : ''}
      </div>
      <div class="pair-body">
        <div class="side a">
          <div class="side-tag">${t('group.prompt')}</div>
          <h4 class="side-model">${esc(a.model)}</h4>
          <a class="shot-link" href="${link(a)}" aria-label="${esc(t('card.openAria', { name: a.model }))}">${a.shot ? `<img class="shot" loading="lazy" src="${a.shot}" alt="${esc(t('card.screenshotAlt', { name: a.model }))}">` : '<div class="shot"></div>'}</a>
          ${chips(a, workRisk(a))}
        </div>
        <div class="arrow">→</div>
        <div class="side b">
          <div class="side-tag">${t('group.document')}</div>
          <h4 class="side-model">${esc(b.model)}</h4>
          <a class="shot-link" href="${link(b)}" aria-label="${esc(t('card.openAria', { name: b.model }))}">${b.shot ? `<img class="shot" loading="lazy" src="${b.shot}" alt="${esc(t('card.screenshotAlt', { name: b.model }))}">` : '<div class="shot"></div>'}</a>
          ${chips(b, workRisk(b))}
        </div>
      </div>
      <div class="diff">
        ${fmtDiff(t('pair.rendering'), a.tech === 'WebGL2' ? t('tech.nativeWebgl2') : a.tech, b.tech === 'WebGL2' ? t('tech.nativeWebgl2') : b.tech)}
        ${fmtDiff(t('pair.codeSize'), t('unit.lines', { count: a.lines }), t('unit.lines', { count: b.lines }))}
        ${fmtDiff(t('pair.features'), t('unit.items', { count: af }), t('unit.items', { count: bf }))}
      </div>
      ${featuredPairProof(a, b)}
      ${(window.PAIR_NOTES || {})[a.pair]
        ? `<div class="pair-caveat">⚠ ${esc(window.PAIR_NOTES[a.pair])}</div>` : ''}
      </div>`;
  }

  function pairCollection(pairs, expandRest = false) {
    return pairs.map((pair, index) => pairBlock(pair, index)).join('');
  }

  function pairTitle(pair) {
    return (window.PAIR_TITLES || {})[pair.a.pair] || pair.a.model;
  }

  function scorePairs(works = visibleWorks()) {
    const matched = {};
    works.forEach(w => {
      if (!w.pair) return;
      (matched[w.pair] = matched[w.pair] || {})[w.group === 'A' ? 'a' : 'b'] = w;
    });
    return (window.PAIR_ORDER || Object.keys(matched)).map(key => matched[key]).filter(pair => pair && pair.a && pair.b);
  }

  function displayPairs() {
    return scorePairs().map((pair, order) => ({ pair, order,
      gain: scoreFor(pair.b).evidenceBase - scoreFor(pair.a).evidenceBase }))
      .filter(row => row.gain > 0)
      .sort((a, b) => b.gain - a.gain || a.order - b.order)
      .slice(0, 6)
      .map(row => row.pair);
  }

  function scoreStats() {
    const works = visibleWorks().map(work => ({ work, score: scoreFor(work) })).filter(row => row.score);
    const mean = (rows, getter) => rows.length ? rows.reduce((sum, row) => sum + getter(row), 0) / rows.length : 0;
    const coverage = score => score.parts.features + score.parts.orbit + score.parts.moons + score.parts.moonBonus + score.parts.cometBonus + score.parts.independence + score.parts.halley;
    const execution = score => score.parts.correctness + score.parts.interaction;
    const summarize = rows => ({
      n: rows.length,
      coverage: mean(rows, row => coverage(row.score)),
      execution: mean(rows, row => execution(row.score)),
      exact: mean(rows, row => row.score.exact),
    });
    const outcomes = rows => rows.reduce((counts, row) => {
      const delta = row.b - row.a;
      counts[Math.abs(delta) < 1e-9 ? 'tie' : delta > 0 ? 'improve' : 'decline'] += 1;
      return counts;
    }, { improve: 0, tie: 0, decline: 0 });
    const paired = scorePairs().map(pair => {
      const a = scoreFor(pair.a), b = scoreFor(pair.b);
      return {
        pair: pair.a.pair,
        a: { id: pair.a.id, coverage: coverage(a), execution: execution(a), exact: a.exact },
        b: { id: pair.b.id, coverage: coverage(b), execution: execution(b), exact: b.exact },
      };
    });
    const pairMetric = key => paired.map(row => ({ a: row.a[key], b: row.b[key] }));
    const pairedSummary = {
      n: paired.length,
      coverage: { a: mean(paired, row => row.a.coverage), b: mean(paired, row => row.b.coverage), max: 70, outcomes: outcomes(pairMetric('coverage')) },
      execution: { a: mean(paired, row => row.a.execution), b: mean(paired, row => row.b.execution), max: 36, outcomes: outcomes(pairMetric('execution')) },
      exact: { a: mean(paired, row => row.a.exact), b: mean(paired, row => row.b.exact), outcomes: outcomes(pairMetric('exact')) },
    };
    const population = predicate => works.filter(predicate);
    const sensitivity = (excludeReferences, excludeTier4) => ({
      a: summarize(population(row => row.work.group === 'A' && (!excludeReferences || !row.score.reference) && (!excludeTier4 || workTier(row.work) !== 4))),
      b: summarize(population(row => row.work.group === 'B' && (!excludeReferences || !row.score.reference) && (!excludeTier4 || workTier(row.work) !== 4))),
    });
    return {
      maxima: { coverage: 70, execution: 36, total: 106, final: null },
      paired,
      pairedSummary,
      wholeGroup: {
        all: sensitivity(false, false),
        withoutReferences: sensitivity(true, false),
        withoutTier4: sensitivity(false, true),
        withoutReferencesOrTier4: sensitivity(true, true),
      },
    };
  }

  // 按梯队分组渲染画廊
  function tieredGallery(works, expandRest = false) {
    const byTier = {};
    works.forEach(w => (byTier[workTier(w)] = byTier[workTier(w)] || []).push(w));
    const tierBlock = tier => {
      const list = byTier[tier].sort((a, b) => scoreOrder(a, b));
      const benchmarkTier = list.some(work => scoreFor(work)?.reference);
      return `<div class="tier tier-${tier}${tier === '4' ? ' t-fail' : ''}${benchmarkTier ? ' t-benchmark' : ''}">
          <div class="tier-hd"><span>${esc(tierLabel(tier) || tier)}</span>${benchmarkTier
            ? `<b class="tier-recommend"><span aria-hidden="true">⚑</span> ${t('benchmark.recommend')}</b>` : ''}<i>${t('unit.works', { count: list.length })}</i></div>
          <div class="grid">${list.map(card).join('')}</div>
        </div>`;
    };
    const tiers = Object.keys(byTier).sort((a, b) => a - b);
    const primary = tiers.filter(tier => tier === '0' || tier === '1').map(tierBlock).join('');
    const rest = tiers.filter(tier => tier !== '0' && tier !== '1');
    if (!rest.length) return primary;
    const restCount = rest.reduce((sum, tier) => sum + byTier[tier].length, 0);
    return `${primary}<details class="tier-archive"${expandRest ? ' open' : ''}>
      <summary><span class="collection-closed">${t('collection.showWorks', { count: restCount })}</span><span class="collection-open">${t('collection.hideWorks', { count: restCount })}</span><b aria-hidden="true">⌄</b></summary>
      <div class="tier-archive-body">${rest.map(tierBlock).join('')}</div>
    </details>`;
  }

  /* ---------------------------------------------------------- 导出 */
  window.SITE = {
    tieredGallery, pairCollection,
    $, $$, kb, esc, t, page, workText, scoreNote, tierLabel, CAP, detect, renderProbe, workRisk, card, pairBlock, pairTitle, chips, techChip, link,
    environmentTag, environmentName, personalRecommendationFor, recommendationSymbols, modelLogoFor, modelCell, codeSizeCell, priceFor, priceCell, tableScope, tableRows, tableDisplayRows, tableDisplayRowCount, installTableVariantPopovers, scoreFor, scoreOrder, scoreCell, scoreTipHtml, installScoreTooltip, scoreStats, oneLineTier, specWeights, specTier, specDetail, workTier, visibleWorks, isVisibleWork, archivedWorks, isArchivedWork, modelMatches, isDomesticModel,
    modelGapComparisons, modelGapMatches, modelGapBlock,
    lunaHaikuComparisons, lunaHaikuMatches, lunaHaikuBlock, lunaHaikuPriceBlock, contextPriceFor,
    effortComparisonWorks, effortDocumentWorks, effortComparisonMatches, effortComparisonBlock,
    byId,
    pairs: scorePairs,
    displayPairs,
  };
})();
