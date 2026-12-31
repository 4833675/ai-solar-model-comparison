import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';
import { createHash } from 'node:crypto';

const read = path => fs.readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const asset = path => new URL(`../${path}`, import.meta.url);
const context = { window: {} };
context.window.window = context.window;
vm.createContext(context);
for (const file of ['assets/data.js', 'assets/scores.js', 'assets/spec-scores.js', 'assets/prices.js', 'assets/site.js']) {
  vm.runInContext(read(file), context, { filename: file });
}

const { WORKS, SCORES, PAIR_ORDER, HIDDEN_WORK_IDS, WORK_CREATION_DATES, SITE } = context.window;
const RETIRED_SOLAR_261118_IDS = new Set([
  "Fable5.1(Max)V1",
  "DoubaoSeedEvolving0827(Max)V1",
  "DoubaoSeedEvolving0827(Max)V1-TasksAssignedByOpus5",
  "Qwen3.8Flash(xhigh)V1",
  "Qwen3.8Flash(xhigh)V1-TasksAssignedByOpus5",
  "Qwen3.8Max(Max)V1",
  "Qwen3.8Max(Max)V2",
  "Qwen3.8Max(Max)V3",
  "Qwen3.8Max(Max)V1-TasksAssignedByOpus5",
  "Step5Preview(high)V1",
  "Step5Preview(high)V1-TasksAssignedByOpus5",
  "Gemini3.8Flash(high)V1",
  "Gemini3.8Flash(high)V1-TasksAssignedByOpus5",
  "Gemini3.8Flash(high)V2",
  "Gemini3.8Flash(high)V2-TasksAssignedByOpus5"
]);
const RETIRED_KIMIK3_IDS = new Set(["KimiK3Max-TasksAssignedByOpus5","KimiK3Max","KimiK3(Max)V2-TasksAssignedByOpus5","KimiK3(Max)V2","KimiK3(Max)V3"]);
const HELIUM_A = "Gemini4Helium(xhigh)V1";
const HELIUM_B = "Gemini4Helium(xhigh)V1-TasksAssignedByOpus5";
const GEMINI4_IDS = new Set([HELIUM_A, HELIUM_B, "Gemini4Carbon(high)V1","Gemini4Neon(xhigh)V1","Gemini4Hydrogen(xhigh)V1","Gemini4Argon(high)V1","Gemini4Argon(high)V2"]);
const CLAUDE55_HIGH_IDS = new Set(["ClaudeOpus5.5(high)V1","ClaudeSonnet5.5(high)V1"]);
const MINIMAX_M4_ID = "MiniMaxM4(Max)V1";
const ASTRA63_ID = "GPT6.3Astra(Max)V1";
const ASTRA63_ULTRA_A = "GPT6.3Astra(Ultra)V1";
const ASTRA63_PERSISTENT_A = "GPT6.3Astra(Persistent)V1";
const ASTRA63_HIGH_A = "GPT6.3Astra(high)V1";
const ASTRA63_LIGHT_A = "GPT6.3Astra(light)V1";
const ASTRA63_LIGHT_ID = "GPT6.3Astra(Light)V1-TasksAssignedByOpus5";
const RETIRED_ASTRA_IDS = new Set([
  "GPT6.2Astra(light)V1-TasksAssignedByOpus5",
  "GPT6.2Astra(Max)V1",
  "GPT6Astra(Light)V1-TasksAssignedByOpus5",
  "GPT6Astra(Ultra)V1",
  "GPT6Astra(Max)V1",
  "GPT6Astra(xhigh)V1",
  "GPT6Astra(Light)V1",
  "GPT6Astra(Medium)V1-TasksAssignedByOpus5"
]);
const FLASH1214_A = 'DeepSeekFlash1214(Max)V1';
const FLASH1214_B = 'DeepSeekFlash1214(Max)V1-TasksAssignedByOpus5';
const RETIRED_FLASH1017_IDS = new Set([
  "DeepSeekV4.1Flash1017(Max)V2",
  "DeepSeekV4.1Flash1017(Max)V2-TasksAssignedByOpus5",
  "DeepSeekV4.1Flash1017(Max)V1",
  "DeepSeekV4.1Flash1017(Max)V1-TasksAssignedByOpus5"
]);
const N28_A = "安天澜砥N2.8(Max)V1";
const N28_A2 = "安天澜砥N2.8(Max)V2";
const N28_B = "安天澜砥N2.8(Max)V1-TasksAssignedByOpus5";
const N28_GOAL = "安天澜砥N2.8(Max_GOAL)";
const N28_IDS = new Set([N28_A, N28_A2, N28_GOAL, N28_B]);
const N27_A = "安天澜砥N2.7(Max)V1";
const N27_A2 = "安天澜砥N2.7(Max)V2";
const N27_A3 = "安天澜砥N2.7(Max)V3";
const N27_B = "安天澜砥N2.7(Max)V1-TasksAssignedByOpus5";
const KIMI32_A = "kimik3.2flash(Max)V1";
const KIMI32_B = "kimik3.2flash(Max)V1-TasksAssignedByOpus5";
const ASTRA63_PERSISTENT_V2 = "GPT6.3Astra(Persistent)V2";
const GROK47_V2 = "Grok4.7(xhigh)V2";
const HY41_A = "Hy4.1flash(high)V1";
const HY41_B = "Hy4.1flash(high)V1-TasksAssignedByOpus5";
const CARBON_B = "Gemini4Carbon(high)V1-TasksAssignedByOpus5";
const NEON_B = "Gemini4Neon(xhigh)V1-TasksAssignedByOpus5";
const RELEASE_261226 = new Set([ASTRA63_PERSISTENT_V2, GROK47_V2, HY41_A, HY41_B, CARBON_B, NEON_B]);
const ORCHESTRATOR_A = "OrchestratorGemini(Carbon·high-Neon·xhigh)V1";
const SONNET56_A = "Sonnet5.6(max·Ultracode)V1";
const OPUS56_LOW_B = "Opus5.6(low)V1-TasksAssignedByOpus5";
const OPUS56_A = "Opus5.6(xhigh·Ultracode)V1";
const RECENT_SOLAR_IDS = new Set([OPUS56_LOW_B, ...N28_IDS, ...RELEASE_261226, ORCHESTRATOR_A, ASTRA63_ULTRA_A, ASTRA63_PERSISTENT_A, SONNET56_A, OPUS56_A, KIMI32_A, KIMI32_B, N27_A, N27_A2, N27_A3, N27_B, FLASH1214_A, FLASH1214_B, ...GEMINI4_IDS, ...CLAUDE55_HIGH_IDS, MINIMAX_M4_ID, ASTRA63_ID, ASTRA63_LIGHT_ID, ASTRA63_HIGH_A, ASTRA63_LIGHT_A]);
const RECENT_PRICE_FAMILIES = new Set(["Hy 4.1 Flash", "Claude Sonnet 5.6", "Claude Opus 5.6", "Gemini 4 Helium", "DeepSeek V4.1 Flash 1214", "GPT-6.3 Astra", "MiniMax M4", "Gemini 4 Carbon","Gemini 4 Neon","Gemini 4 Hydrogen","Gemini 4 Argon"]);
const GPT62_PRICE_FAMILIES = new Set(["GPT-6.2 Astra","GPT-6.2 Sol"]);
const GPT62_SPEC_IDS = new Set(["GPT6.2Astra(light)V1-TasksAssignedByOpus5","GPT6.2Sol(Max)V1-TasksAssignedByOpus5"]);
const GPT62_SOLAR_IDS = new Set(["GPT6.2Astra(Max)V1","GPT6.2Sol(Max)V1",...GPT62_SPEC_IDS]);
const SOLAR261116_IDS = new Set(["Hy4flash(high)V1","Hy4flash(high)V1-TasksAssignedByOpus5","Qwen4Max(xhigh)V1"]);
// The latest one-line and detailed submissions have no historical V3 review record.
const FIRST_RATED_V41 = new Set([OPUS56_LOW_B, ...N28_IDS, ...RELEASE_261226, ORCHESTRATOR_A, ASTRA63_ULTRA_A, ASTRA63_PERSISTENT_A, SONNET56_A, OPUS56_A, "Fable5.2(Max)V1"]);
const FABLE52_IDS = new Set(["Fable5.2(Low)V1-TasksAssignedByOpus5"]);
const HY4_IDS = new Set(["Hy4(high)V1","Hy4(high)V1-TasksAssignedByOpus5"]);
const RETIRED_HY4_PREVIEW_IDS = new Set(["Hy4Preview(high)V1","Hy4Preview(high)V2","Hy4Preview(high)V1-TasksAssignedByOpus5","Hy4Preview(high)V2-TasksAssignedByOpus5"]);
const TERRA61_IDS = new Set(["GPT6.1Terra(Ultra)V1","GPT6.1Terra(Ultra)V2","GPT6.1Terra(Ultra)V1-TasksAssignedByOpus5"]);
const KIMI31_PRO_IDS = new Set(["KimiK3.1Pro(Max)V1","KimiK3.1Pro(Max)V1-TasksAssignedByOpus5"]);
const MINIMAX_FLASH_IDS = new Set(["MiniMaxM3.1Flash(Max)V1","MiniMaxM3.1Flash(Max)V2","MiniMaxM3.1Flash(Max)V1-TasksAssignedByOpus5"]);
const RETIRED_MINIMAX_PREVIEW_IDS = new Set(["MiniMaxM3.1FlashPreview(Max)V1","MiniMaxM3.1FlashPreview(Max)V1-TasksAssignedByOpus5"]);
const HAIKU_MAX_SPEC_ID = 'Haiku5.5(Ultracode·Max)V1-TasksAssignedByOpus5';
const SOL61_SPEC_ID = 'GPT6.1Sol(Ultra·Max)V1-TasksAssignedByOpus5';
const SOL61_XHIGH_SPEC_ID = 'GPT6.1Sol(xhigh)V1-TasksAssignedByOpus5';
const RETIRED_SOL61_IDS = new Set(['GPT6.1Sol(Ultra)V1', SOL61_SPEC_ID, SOL61_XHIGH_SPEC_ID]);
const RETIRED_ARGON_MUSE_MIMO_IDS = new Set([
  "Gemini4Argon(high)V2",
  "Gemini4Argon(high)V1",
  "MuseSpark1.3Contributor(xhigh)V1",
  "MuseSpark1.3Contributor(xhigh)V1-TasksAssignedByOpus5",
  "MuseSpark1.3Contributor(xhigh)V2",
  "MuseSpark1.3Contributor(xhigh)V2-TasksAssignedByOpus5",
  "MiMoXProPreview(Unknown)V1",
  "MiMoXProPreview(Unknown)V1-TasksAssignedByOpus5"
]);
const fail = message => { throw new Error(message); };
const check = (condition, message) => { if (!condition) fail(message); };
const close = (actual, expected, label) => check(Math.abs(actual - expected) < 1e-9, `${label}: expected ${expected}, got ${actual}`);
const stripCreationDate = model => String(model || '').replace(/\s+\(\d{6}\)$/, '');
const exactKeys = (value, expected, label) => {
  const actual = Object.keys(value).sort();
  const wanted = [...expected].sort();
  check(JSON.stringify(actual) === JSON.stringify(wanted), `${label}: keys ${actual.join(', ')}; expected ${wanted.join(', ')}`);
};
const allowed = (value, values, label) => check(values.includes(value), `${label}: invalid value ${value}`);
const finiteRange = (value, min, max, label) => check(Number.isFinite(value) && value >= min && value <= max, `${label}: expected finite ${min}..${max}, got ${value}`);
const canonical = value => Array.isArray(value) ? value.map(canonical)
  : value && typeof value === 'object' ? Object.fromEntries(Object.keys(value).sort().map(key => [key, canonical(value[key])])) : value;
const digest = value => createHash('sha256').update(JSON.stringify(canonical(value))).digest('hex');

const CANONICAL_NAMES = {
  [N28_GOAL]: "安天澜砥 N2.8 (Max) #3",
  [OPUS56_LOW_B]: "Claude Opus 5.6 (Low)",
  [N28_B]: "安天澜砥 N2.8 (Max)",
  [N28_A2]: "安天澜砥 N2.8 (Max) #2",
  [N28_A]: "安天澜砥 N2.8 (Max) #1",
  [NEON_B]: "Gemini 4 Neon (xhigh)",
  [CARBON_B]: "Gemini 4 Carbon (high)",
  [HY41_B]: "Hy 4.1 Flash (high)",
  [HY41_A]: "Hy 4.1 Flash (high)",
  [GROK47_V2]: "Grok 4.7 (xHigh) #2",
  [ASTRA63_PERSISTENT_V2]: "GPT-6.3 Astra (Persistent) #2",
  [ORCHESTRATOR_A]: "Orchestrator Gemini (Carbon·high + Neon·xhigh)",
  [SONNET56_A]: "Claude Sonnet 5.6 (Ultracode·Max)",
  [OPUS56_A]: "Claude Opus 5.6 (Ultracode·xhigh)",
  [KIMI32_A]: "Kimi K3.2 Flash (Max)",
  [KIMI32_B]: "Kimi K3.2 Flash (Max)",
  [HELIUM_A]: "Gemini 4 Helium (xhigh)",
  [HELIUM_B]: "Gemini 4 Helium (xhigh)",
  [N27_A]: "安天澜砥 N2.7 (Max) #1",
  [N27_A2]: "安天澜砥 N2.7 (Max) #2",
  [N27_A3]: "安天澜砥 N2.7 (Max) #3",
  [N27_B]: "安天澜砥 N2.7 (Max)",
  [ASTRA63_LIGHT_A]: "GPT-6.3 Astra (Light)",
  [ASTRA63_ULTRA_A]: "GPT-6.3 Astra (Ultra·Max)",
  [ASTRA63_PERSISTENT_A]: "GPT-6.3 Astra (Persistent) #1",
  [ASTRA63_HIGH_A]: "GPT-6.3 Astra (high)",
  [FLASH1214_A]: "DeepSeek V4.1 Flash 1214 (Max)",
  [FLASH1214_B]: "DeepSeek V4.1 Flash 1214 (Max)",
  [ASTRA63_LIGHT_ID]: "GPT-6.3 Astra (Light)",
  [ASTRA63_ID]: "GPT-6.3 Astra (Max)",
  [MINIMAX_M4_ID]: "MiniMax M4 (Max)",
  "ClaudeOpus5.5(high)V1": "Claude Opus 5.5 (high)",
  "ClaudeSonnet5.5(high)V1": "Claude Sonnet 5.5 (high)",
  "Gemini4Carbon(high)V1": "Gemini 4 Carbon (high)",
  "Gemini4Neon(xhigh)V1": "Gemini 4 Neon (xhigh)",
  "Gemini4Hydrogen(xhigh)V1": "Gemini 4 Hydrogen (xhigh)",
  "Gemini4Argon(high)V1": "Gemini 4 Argon (high) #1",
  "Gemini4Argon(high)V2": "Gemini 4 Argon (high) #2",
  "GPT6.2Astra(light)V1-TasksAssignedByOpus5": "GPT-6.2 Astra (Light)",
  "GPT6.2Sol(Max)V1-TasksAssignedByOpus5": "GPT-6.2 Sol (Max)",
  "GPT6.2Astra(Max)V1": "GPT-6.2 Astra (Max)",
  "GPT6.2Sol(Max)V1": "GPT-6.2 Sol (Max)",
"Hy4flash(high)V1":"Hy 4 Flash (high)",
"Hy4flash(high)V1-TasksAssignedByOpus5":"Hy 4 Flash (high)",
"Qwen4Max(xhigh)V1":"Qwen 4 Max (xHigh)",

  "Fable5.2(Max)V1": "Claude Fable 5.2 (Max)",
  "Fable5.2(Low)V1-TasksAssignedByOpus5": "Claude Fable 5.2 (Low)",

  "Hy4(high)V1": "Hy 4 (high)",
  "Hy4(high)V1-TasksAssignedByOpus5": "Hy 4 (high)",

  "GPT6.1Terra(Ultra)V1": "GPT-6.1 Terra (Ultra·Max) #1",
  "GPT6.1Terra(Ultra)V2": "GPT-6.1 Terra (Ultra·Max) #2",
  "GPT6.1Terra(Ultra)V1-TasksAssignedByOpus5": "GPT-6.1 Terra (Ultra·Max)",

  "KimiK3.1Pro(Max)V1": "Kimi K3.1 Pro (Max)",
  "KimiK3.1Pro(Max)V1-TasksAssignedByOpus5": "Kimi K3.1 Pro (Max)",

  "MiniMaxM3.1Flash(Max)V1": "MiniMax M3.1 Flash (Max) #1",
  "MiniMaxM3.1Flash(Max)V2": "MiniMax M3.1 Flash (Max) #2",
  "MiniMaxM3.1Flash(Max)V1-TasksAssignedByOpus5": "MiniMax M3.1 Flash (Max)",

"DeepSeekV4.1Flash1017(Max)V2": "DeepSeek V4.1 Flash 1017 (Max) #2",
"DeepSeekV4.1Flash1017(Max)V2-TasksAssignedByOpus5": "DeepSeek V4.1 Flash 1017 (Max) #2",

  "GPT6.1Sol(xhigh)V1-TasksAssignedByOpus5": "GPT-6.1 Sol (xHigh)",
  "GPT6.1Sol(Ultra·Max)V1-TasksAssignedByOpus5": "GPT-6.1 Sol (Ultra·Max)",
  "Haiku5.5(Ultracode·Max)V1": "Claude Haiku 5.5 (Ultracode·Max)",
  "Haiku5.5(Ultracode·Max)V1-TasksAssignedByOpus5": "Claude Haiku 5.5 (Ultracode·Max)",
  "Haiku5.5(Ultracode)V1": "Claude Haiku 5.5 (Ultracode·xhigh)",
  "Haiku5.5(Ultracode)V1-TasksAssignedByOpus5": "Claude Haiku 5.5 (Ultracode·xhigh)",
  "GPT6Astra(Light)V1": "GPT-6 Astra (Light)",
  "GPT6Astra(Medium)V1-TasksAssignedByOpus5": "GPT-6 Astra (Medium)",
  "GPT6Luna(Max)V1": "GPT-6 Luna (Max)",
  "GPT6Luna(Max)V1-TasksAssignedByOpus5": "GPT-6 Luna (Max)",
  "Sonnet5.5(Max)V1": "Claude Sonnet 5.5 (Max)",
  "MiniMaxM3.1FlashPreview(Max)V1": "MiniMax M3.1 Flash Preview (Max)",
  "MiniMaxM3.1FlashPreview(Max)V1-TasksAssignedByOpus5": "MiniMax M3.1 Flash Preview (Max)",
  "GPT6.1Sol(Ultra)V1": "GPT-6.1 Sol (Ultra·Max)",
  "Opus5.5(Max)V1": "Claude Opus 5.5 (Max)",
  "Grok4.7(xhigh)V1": "Grok 4.7 (xHigh) #1",
  "Grok4.7(xhigh)V1-TasksAssignedByOpus5": "Grok 4.7 (xHigh)",
  "MiMo2.6Flash(Unknown)V1": "MiMo 2.6 Flash (Unknown)",
  "MiMo2.6Flash(Unknown)V1-TasksAssignedByOpus5": "MiMo 2.6 Flash (Unknown)",
  "MiMo2.6Pro(Unknown)V1": "MiMo 2.6 Pro (Unknown)",
  "MiMo2.6Pro(Unknown)V1-TasksAssignedByOpus5": "MiMo 2.6 Pro (Unknown)",
  "Step5Preview(high)V1": "Step 5 Preview (high)",
  "Step5Preview(high)V1-TasksAssignedByOpus5": "Step 5 Preview (high)",
  "MiMoXProPreview(Unknown)V1": "MiMo X Pro Preview (Unknown)",
  "MiMoXProPreview(Unknown)V1-TasksAssignedByOpus5": "MiMo X Pro Preview (Unknown)",
  "Opus5(Max)V1": "Claude Opus 5 (Max)",
  "Fable5.1(Max)V1": "Claude Fable 5.1 (Max)",
  "Hy4Preview(high)V1": "Hy 4 Preview (high) #1",
  "Hy4Preview(high)V2": "Hy 4 Preview (high) #2",
  "Hy4Preview(high)V1-TasksAssignedByOpus5": "Hy 4 Preview (high) #1",
  "Hy4Preview(high)V2-TasksAssignedByOpus5": "Hy 4 Preview (high) #2",
  "GLM5.3Flash(Max)V2": "GLM 5.3 Flash (Max) #2",
  "GLM5.3Flash(Max)V2-TasksAssignedByOpus5": "GLM 5.3 Flash (Max) #2",
  "GLM5.3Flash(Max)V1": "GLM 5.3 Flash (Max) #1",
  "GLM5.3Flash(Max)V1-TasksAssignedByOpus5": "GLM 5.3 Flash (Max) #1",
  "GPT5.6Sol(Medium)V1": "GPT-5.6 Sol (Medium)",
  "GPT5.6Sol(Medium)V1-TasksAssignedByOpus5": "GPT-5.6 Sol (Medium)",
  "GPT5.6Sol(Light)V1": "GPT-5.6 Sol (Light)",
  "GPT5.6Sol(Light)V1-TasksAssignedByOpus5": "GPT-5.6 Sol (Light)",
  "GPT5.6Sol(Max)V1-TasksAssignedByOpus5": "GPT-5.6 Sol (Max)",
  "GPT5.6Sol(xhigh)V1-TasksAssignedByOpus5": "GPT-5.6 Sol (xHigh)",
  "GPT5.6Sol(high)V1-TasksAssignedByOpus5": "GPT-5.6 Sol (high)",
  "DoubaoSeedEvolving0827(Max)V1": "Doubao Seed Evolving 0827 (Max)",
  "DoubaoSeedEvolving0827(Max)V1-TasksAssignedByOpus5": "Doubao Seed Evolving 0827 (Max)",
  "GPT6Astra(Light)V1-TasksAssignedByOpus5": "GPT-6 Astra (Light)",
  "Opus5(Low)V1-TasksAssignedByOpus5": "Claude Opus 5 (Low)",
  "GPT5.6Sol(high)V1": "GPT-5.6 Sol (high)",
  "Opus5Ultra-TasksAssignedByOpus5": "Claude Opus 5 (Ultracode·xhigh)",
  "DeepSeek-V4-Flash-0731": "DeepSeek V4 Flash 0731 (Max)",
  "DeepSeek-V4-Flash-0731-TasksAssignedByOpus5": "DeepSeek V4 Flash 0731 (Max) #1",
  "DeepSeek-V4-Flash-0731-V2-TasksAssignedByOpus5": "DeepSeek V4 Flash 0731 (Max) #2",
  "DeepSeek-V4-Flash-0731-V3-TasksAssignedByOpus5": "DeepSeek V4 Flash 0731 (Max) #3",
  "DeepSeek-V4-Pro-0813-V1": "DeepSeek V4 Pro 0813 (Max) #1",
  "DeepSeekV4Pro0813(Max)V1-TasksAssignedByOpus5": "DeepSeek V4 Pro 0813 (Max) #1",
  "DeepSeekV4Pro0813(Max)V2": "DeepSeek V4 Pro 0813 (Max) #2",
  "DeepSeekV4Pro0813(Max)V2-TasksAssignedByOpus5": "DeepSeek V4 Pro 0813 (Max) #2",
  "DeepSeekProMax-TasksAssignedByOpus5": "DeepSeek V4 Pro (Max)",
  "DeepSeek_V4_Pro_high-1": "DeepSeek V4 Pro (Max) #1",
  "DeepSeek_V4_Pro_high-2": "DeepSeek V4 Pro (Max) #2",
  "DeepSeek_V4_Pro_high-3": "DeepSeek V4 Pro (Max) #3",
  "GLM5.2Max-TasksAssignedByOpus5": "GLM 5.2 (Max)",
  "GLM5.2Max": "GLM 5.2 (Max)",
  "GLM5.3(Max)V1": "GLM 5.3 (Max) #1",
  "GLM5.3(Max)V2": "GLM 5.3 (Max) #2",
  "GLM5.3(Max)V3": "GLM 5.3 (Max) #3",
  "GLM5.3(Max)V1-TasksAssignedByOpus5": "GLM 5.3 (Max) #1",
  "GLM5.3(Max)V2-TasksAssignedByOpus5": "GLM 5.3 (Max) #2",
  "GLM_5_1_high-1": "GLM 5.1 (Max)",
  "GPT5.5xHigh-TasksAssignedByOpus5": "GPT-5.5 (xHigh)",
  "GPT5.6Luna(Max)V1": "GPT-5.6 Luna (Max) #1",
  "GPT5.6Luna(Max)V2": "GPT-5.6 Luna (Max) #2",
  "GPT5.6LunaMax-TasksAssignedByOpus5": "GPT-5.6 Luna (Max)",
  "GPT5.6Sol(Max)V1": "GPT-5.6 Sol (Max)",
  "GPT5.6SolUltra-TasksAssignedByOpus5": "GPT-5.6 Sol (Ultra·Max)",
  "GPT5.6SolUltra-WebGL2": "GPT-5.6 Sol (Ultra·Max)",
  "GPT5.6SolUltra": "GPT-5.6 Sol (Ultra·Max) #2",
  "GPT5.6Sol(xhigh)V1": "GPT-5.6 Sol (xHigh) #1",
  "GPT5.6Sol(xhigh)V2": "GPT-5.6 Sol (xHigh) #2",
  "GPT5.6Sol(xhigh)V3": "GPT-5.6 Sol (xHigh) #3",
  "GPT5.6TerraUltra-Three": "GPT-5.6 Terra (Ultra·Max)",
  "GPT5.6TerraUltra-TasksAssignedByOpus5": "GPT-5.6 Terra (Ultra·Max)",
  "GPT_5_5_xhigh": "GPT-5.5 (xHigh)",
  "Gemini3.1Pro-TasksAssignedByOpus5": "Gemini 3.1 Pro (high)",
  "Gemini3.5Flash-TasksAssignedByOpus5": "Gemini 3.5 Flash (high)",
  "Gemini3.6Flash(high)V0": "Gemini 3.6 Flash (high)",
  "Gemini3.6Flash-TasksAssignedByOpus5": "Gemini 3.6 Flash (high)",
  "Gemini3.7Flash(high)V1": "Gemini 3.7 Flash (high)",
  "Gemini3.7Flash(high)V1-TasksAssignedByOpus5": "Gemini 3.7 Flash (high)",
  "Gemini_3_5_flash_high": "Gemini 3.5 Flash (high)",
  "Grok4.5": "Grok 4.5 (high)",
  "Grok4.6(xhigh)V1": "Grok 4.6 (xHigh)",
  "Grok4.6(xhigh)V1-TasksAssignedByOpus5": "Grok 4.6 (xHigh)",
  "Hy3-TasksAssignedByOpus5": "Hy 3 (high)",
  "Hy3": "Hy 3 (high)",
  "KimiK3Max-TasksAssignedByOpus5": "Kimi K3 (Max) #1",
  "KimiK3Max": "Kimi K3 (Max) #1",
  "KimiK3(Max)V2-TasksAssignedByOpus5": "Kimi K3 (Max) #2",
  "KimiK3(Max)V2": "Kimi K3 (Max) #2",
  "KimiK3(Max)V3": "Kimi K3 (Max) #3",
  "LongCat2.0-TasksAssignedByOpus5": "LongCat 2.0 (high)",
  "LongCat2.0": "LongCat 2.0 (high)",
  "Mimo_2_5_Pro_high-1": "MiMo 2.5 Pro (high)",
  "MiniMaxM3-TasksAssignedByOpus5": "MiniMax M3 (high) #1",
  "MiniMaxM3(high)V2-TasksAssignedByOpus5": "MiniMax M3 (high) #2",
  "MiniMax_M3_thinking-1": "MiniMax M3 (high)",
  "Opus5Ultra-WebGL2": "Claude Opus 5 (Ultracode·xhigh)",
  "Opus_4_8_Max": "Claude Opus 4.8 (Max)",
  "Opus4.8Ultra-TasksAssignedByOpus5": "Claude Opus 4.8 (Ultracode·xhigh)",
  "Qwen3.7Max": "Qwen 3.7 Max (Max)",
  "Qwen3.8Max-TasksAssignedByOpus5": "Qwen 3.8 Max Preview (Max) #1",
  "Qwen3.8MaxV2-TasksAssignedByOpus5": "Qwen 3.8 Max Preview (Max) #2",
  "Qwen3.8MaxV2": "Qwen 3.8 Max Preview (Max) #3",
  "Qwen3.8Max-inQoder": "Qwen 3.8 Max Preview (Max) #1",
  "Qwen3.8MaxV1-inQoder": "Qwen 3.8 Max Preview (Max) #2",
  "Qwen3.8Max(Max)V1": "Qwen 3.8 Max (Max) #1",
  "Qwen3.8Max(Max)V2": "Qwen 3.8 Max (Max) #2",
  "Qwen3.8Max(Max)V3": "Qwen 3.8 Max (Max) #3",
  "Qwen3.8Max(Max)V1-TasksAssignedByOpus5": "Qwen 3.8 Max (Max)",
  "Qwen3.8Flash(xhigh)V1": "Qwen 3.8 Flash (xHigh)",
  "Qwen3.8Flash(xhigh)V1-TasksAssignedByOpus5": "Qwen 3.8 Flash (xHigh)",
  "Sonnet5Ultra": "Claude Sonnet 5 (Ultracode·xhigh)",
  "Sonnet5Ultra-TasksAssignedByOpus5": "Claude Sonnet 5 (Ultracode·xhigh)",
  "MuseSpark1.3Contributor(xhigh)V1": "MuseSpark 1.3 Contributor (xHigh) #1",
  "MuseSpark1.3Contributor(xhigh)V1-TasksAssignedByOpus5": "MuseSpark 1.3 Contributor (xHigh) #1",
  "Gemini3.8Flash(high)V1": "Gemini 3.8 Flash (high) #1",
  "Gemini3.8Flash(high)V1-TasksAssignedByOpus5": "Gemini 3.8 Flash (high) #1",
  "Gemini3.8Flash(high)V2": "Gemini 3.8 Flash (high) #2",
  "Gemini3.8Flash(high)V2-TasksAssignedByOpus5": "Gemini 3.8 Flash (high) #2",
  "MuseSpark1.3Contributor(xhigh)V2": "MuseSpark 1.3 Contributor (xHigh) #2",
  "MuseSpark1.3Contributor(xhigh)V2-TasksAssignedByOpus5": "MuseSpark 1.3 Contributor (xHigh) #2",
  "OmenAlpha(Max)V1": "Omen Alpha (Max)",
  "OmenAlpha(Max)V1-TasksAssignedByOpus5": "Omen Alpha (Max)",
  "GPT6Astra(Ultra)V1": "GPT-6 Astra (Ultra·Max)",
  "GPT6Astra(Max)V1": "GPT-6 Astra (Max)",
  "GPT6Astra(xhigh)V1": "GPT-6 Astra (xHigh)",
  "DeepSeekV4.1Flash0910(Max)V1": "DeepSeek V4.1 Flash 0910 (Max)",
  "DeepSeekV4.1Flash0910(Max)V1-TasksAssignedByOpus5": "DeepSeek V4.1 Flash 0910 (Max)",
  "DeepSeekV4.1Flash1017(Max)V1": "DeepSeek V4.1 Flash 1017 (Max) #1",
  "DeepSeekV4.1Flash1017(Max)V1-TasksAssignedByOpus5": "DeepSeek V4.1 Flash 1017 (Max) #1"
};

const ORIGINAL_EXACT = {
  [N28_GOAL]: 80.86181129800677,
  [OPUS56_LOW_B]: 98.46666666666667,
  [N28_A2]: 76.34514463134009,
  [N28_A]: 76.59514463134015,
  [HY41_B]: 79.71666666666667,
  [CARBON_B]: 98,
  [N28_B]: 94.48333333333333,
  [NEON_B]: 99.23333333333333,
  [HY41_A]: 73.18057145851031,
  [GROK47_V2]: 76.69227146136365,
  [ASTRA63_PERSISTENT_V2]: 107.43074645741302,
  [ORCHESTRATOR_A]: 98.24395518209325,
  [SONNET56_A]: 164.6775145074994,
  [OPUS56_A]: 143.239315807907,
  [KIMI32_A]: 106.572110225506,
  [KIMI32_B]: 97.983333333333,
  [HELIUM_A]: 86.347238125177,
  [HELIUM_B]: 99.233333333333,
  [N27_A]: 80.89514463134,
  [N27_A2]: 75.521811298007,
  [N27_A3]: 74.232642573236,
  [N27_B]: 91.416666666667,
  [ASTRA63_LIGHT_A]: 75.438477964673,
  [ASTRA63_ULTRA_A]: 89.601512370507,
  [ASTRA63_PERSISTENT_A]: 86.78084687842018,
  [ASTRA63_HIGH_A]: 83.740394250563,
  [FLASH1214_A]: 97.793955182093,
  [FLASH1214_B]: 98.466666666667,
  [ASTRA63_LIGHT_ID]: 98.75,
  [ASTRA63_ID]: 90.430746825165,
  [MINIMAX_M4_ID]: 84.37484570384,
  "ClaudeOpus5.5(high)V1": 101.158179037174,
  "ClaudeSonnet5.5(high)V1": 98.88057145851,
  "Gemini4Carbon(high)V1": 108.927537052676,
  "Gemini4Neon(xhigh)V1": 104.600688255391,
  "Gemini4Hydrogen(xhigh)V1": 106.218760160504,
  "Gemini4Argon(high)V1": 81.51514463134006,
  "Gemini4Argon(high)V2": 88.70514463133992,
  "GPT6.2Astra(light)V1-TasksAssignedByOpus5": 99.233333333333,
  "GPT6.2Sol(Max)V1-TasksAssignedByOpus5": 100,
  "GPT6.2Astra(Max)V1": 89.55845444823989,
  "GPT6.2Sol(Max)V1": 88.578760160504,
"Hy4flash(high)V1": 77.82,
"Hy4flash(high)V1-TasksAssignedByOpus5": 72.653333333333,
"Qwen4Max(xhigh)V1": 84.734845703841,

  "Fable5.2(Max)V1": 137.123073936036,
  "Fable5.2(Low)V1-TasksAssignedByOpus5": 100,

  "Hy4(high)V1": 79.07,
  "Hy4(high)V1-TasksAssignedByOpus5": 96.483333333333,

  "GPT6.1Terra(Ultra)V1": 68.238477964673,
  "GPT6.1Terra(Ultra)V2": 68.238477964673,
  "GPT6.1Terra(Ultra)V1-TasksAssignedByOpus5": 97.25,

  "KimiK3.1Pro(Max)V1": 78.584845703841,
  "KimiK3.1Pro(Max)V1-TasksAssignedByOpus5": 96.45,

  "MiniMaxM3.1Flash(Max)V1": 75.03321653645273,
  "MiniMaxM3.1Flash(Max)V2": 84.15133023988828,
  "MiniMaxM3.1Flash(Max)V1-TasksAssignedByOpus5": 76.443333333333,

"DeepSeekV4.1Flash1017(Max)V2": 77.70514463133993,
"DeepSeekV4.1Flash1017(Max)V2-TasksAssignedByOpus5": 95.06,

  "Opus5(Max)V1": 103.42825403573156,
  "Fable5.1(Max)V1": 108.71938200926361,
  "Qwen3.8Flash(xhigh)V1": 73.83666666666667,
  "Qwen3.8Flash(xhigh)V1-TasksAssignedByOpus5": 83.243333333333,
  "Hy4Preview(high)V1": 80.45514463133995,
  "Hy4Preview(high)V2": 80.89514463133995,
  "Hy4Preview(high)V1-TasksAssignedByOpus5": 95.01,
  "Hy4Preview(high)V2-TasksAssignedByOpus5": 97.216666666667,
  "GLM5.3Flash(Max)V2": 92.086666666667,
  "GLM5.3Flash(Max)V2-TasksAssignedByOpus5": 91.043333333333,
  "GLM5.3Flash(Max)V1": 79.171811287473,
  "GLM5.3Flash(Max)V1-TasksAssignedByOpus5": 83.493333333333,
  "DoubaoSeedEvolving0827(Max)V1": 80.30333333333333,
  "DoubaoSeedEvolving0827(Max)V1-TasksAssignedByOpus5": 91.183333333333,
  "GPT5.6Sol(high)V1": 77.08666666666667,
  "Opus5Ultra-TasksAssignedByOpus5": 84.216666666667,
  "DeepSeek-V4-Flash-0731": 70.28,
  "DeepSeek-V4-Flash-0731-TasksAssignedByOpus5": 85.7,
  "DeepSeek-V4-Flash-0731-V2-TasksAssignedByOpus5": 69.41,
  "DeepSeek-V4-Flash-0731-V3-TasksAssignedByOpus5": 79.183333333333,
  "DeepSeek-V4-Pro-0813-V1": 75.836666666667,
  "DeepSeekV4Pro0813(Max)V1-TasksAssignedByOpus5": 94.776666666667,
  "DeepSeekV4Pro0813(Max)V2": 81.086666666667,
  "DeepSeekV4Pro0813(Max)V2-TasksAssignedByOpus5": 93.543333333333,
  "DeepSeekProMax-TasksAssignedByOpus5": 75.76,
  "DeepSeek_V4_Pro_high-1": 46.42,
  "DeepSeek_V4_Pro_high-2": 51.67,
  "DeepSeek_V4_Pro_high-3": 51.480000000000004,
  "GLM5.2Max-TasksAssignedByOpus5": 83.526666666667,
  "GLM5.2Max": 53.269999999999996,
  "GLM5.3(Max)V1": 93.01062184876,
  "GLM5.3(Max)V2": 81.70514463134,
  "GLM5.3(Max)V3": 78.888477964673,
  "GLM5.3(Max)V1-TasksAssignedByOpus5": 94.76,
  "GLM5.3(Max)V2-TasksAssignedByOpus5": 92.983333333333,
  "GLM_5_1_high-1": 56.480000000000004,
  "GPT5.5xHigh-TasksAssignedByOpus5": 82.216666666667,
  "GPT5.6Luna(Max)V1": 70.24666666666667,
  "GPT5.6Luna(Max)V2": 61.64666666666667,
  "GPT5.6LunaMax-TasksAssignedByOpus5": 79.586666666667,
  "GPT5.6Sol(Max)V1": 78.19950382073938,
  "GPT5.6SolUltra-TasksAssignedByOpus5": 96.216666666667,
  "GPT5.6Sol(Max)V1-TasksAssignedByOpus5": 84.216666666667,
  "GPT5.6Sol(xhigh)V1-TasksAssignedByOpus5": 86.45,
  "GPT5.6Sol(high)V1-TasksAssignedByOpus5": 77.02,
  "GPT5.6Sol(Medium)V1": 76.14189220323837,
  "GPT5.6Sol(Medium)V1-TasksAssignedByOpus5": 78.246666666667,
  "GPT5.6Sol(Light)V1": 62.596666666666664,
  "GPT5.6Sol(Light)V1-TasksAssignedByOpus5": 77.77,
  "GPT5.6SolUltra-WebGL2": 96.15506965809432,
  "GPT5.6SolUltra": 77.61832540064366,
  "GPT5.6Sol(xhigh)V1": 80.07,
  "GPT5.6Sol(xhigh)V2": 79.98200691100323,
  "GPT5.6Sol(xhigh)V3": 80.20449484010793,
  "GPT5.6TerraUltra-Three": 75.70514463134009,
  "GPT5.6TerraUltra-TasksAssignedByOpus5": 82.776666666667,
  "GPT_5_5_xhigh": 75.80514463053271,
  "Gemini3.1Pro-TasksAssignedByOpus5": 70.916666666667,
  "Gemini3.5Flash-TasksAssignedByOpus5": 78.576666666667,
  "Gemini3.6Flash(high)V0": 42.903333333333336,
  "Gemini3.6Flash-TasksAssignedByOpus5": 76.36,
  "Gemini3.7Flash(high)V1": 56.86333333333333,
  "Gemini3.7Flash(high)V1-TasksAssignedByOpus5": 88.45,
  "Gemini_3_5_flash_high": 64.25,
  "Grok4.5": 65.07,
  "Grok4.6(xhigh)V1": 73.07,
  "Grok4.6(xhigh)V1-TasksAssignedByOpus5": 81.45,
  "Hy3-TasksAssignedByOpus5": 77.726666666667,
  "Hy3": 51.42,
  "KimiK3Max-TasksAssignedByOpus5": 96.45,
  "KimiK3Max": 83.23270412124658,
  "KimiK3(Max)V2-TasksAssignedByOpus5": 95.216666666667,
  "KimiK3(Max)V2": 80.45514463133993,
  "KimiK3(Max)V3": 77.25233671720274,
  "LongCat2.0-TasksAssignedByOpus5": 71.346666666667,
  "LongCat2.0": 49.06333333333333,
  "Mimo_2_5_Pro_high-1": 47.71333333333334,
  "MiniMaxM3-TasksAssignedByOpus5": 66.92,
  "MiniMaxM3(high)V2-TasksAssignedByOpus5": 54.43,
  "MiniMax_M3_thinking-1": 53.370000000000005,
  "Opus5Ultra-WebGL2": 102.118477964673,
  "Opus_4_8_Max": 75.32,
  "Opus4.8Ultra-TasksAssignedByOpus5": 86.233333333333,
  "Qwen3.7Max": 58.88,
  "Qwen3.8Max-TasksAssignedByOpus5": 71.993333333333,
  "Qwen3.8MaxV2-TasksAssignedByOpus5": 78.383333333333,
  "Qwen3.8MaxV2": 53.32,
  "Qwen3.8Max-inQoder": 61.38,
  "Qwen3.8MaxV1-inQoder": 61.53666666666667,
  "Qwen3.8Max(Max)V1": 65.32,
  "Qwen3.8Max(Max)V2": 66.20333333333333,
  "Qwen3.8Max(Max)V3": 71.85333333333332,
  "Qwen3.8Max(Max)V1-TasksAssignedByOpus5": 95.793333333333,
  "Sonnet5Ultra": 81.35227146136351,
  "Sonnet5Ultra-TasksAssignedByOpus5": 84.216666666667,
  "MuseSpark1.3Contributor(xhigh)V1": 77.92181129800672,
  "MuseSpark1.3Contributor(xhigh)V1-TasksAssignedByOpus5": 87.943333333333,
  "Gemini3.8Flash(high)V1": 52.61333333333333,
  "Gemini3.8Flash(high)V1-TasksAssignedByOpus5": 89.7,
  "Gemini3.8Flash(high)V2": 72.07,
  "Gemini3.8Flash(high)V2-TasksAssignedByOpus5": 90.726666666667,
  "MuseSpark1.3Contributor(xhigh)V2": 74.75805239281733,
  "MuseSpark1.3Contributor(xhigh)V2-TasksAssignedByOpus5": 90.993333333333,
  "OmenAlpha(Max)V1": 87.59514463133995,
  "OmenAlpha(Max)V1-TasksAssignedByOpus5": 97.466666666667,
  "GPT6Astra(Light)V1-TasksAssignedByOpus5": 97.25,
  "Opus5(Low)V1-TasksAssignedByOpus5": 82.216666666667,
  "GPT6Astra(Ultra)V1": 102.856549869786,
  "GPT6Astra(Max)V1": 85.19151237050711,
  "GPT6Astra(xhigh)V1": 85.19151237050718,
  "DeepSeekV4.1Flash0910(Max)V1": 89.42181129800673,
  "DeepSeekV4.1Flash0910(Max)V1-TasksAssignedByOpus5": 91.716666666667,
  "MiMoXProPreview(Unknown)V1": 72.28666666666666,
  "MiMoXProPreview(Unknown)V1-TasksAssignedByOpus5": 90.276666666667,
  "Step5Preview(high)V1": 82.07181129800675,
  "Step5Preview(high)V1-TasksAssignedByOpus5": 75.083333333333,
  "MiMo2.6Flash(Unknown)V1": 79.040578410667,
  "MiMo2.6Flash(Unknown)V1-TasksAssignedByOpus5": 89.866666666667,
  "MiMo2.6Pro(Unknown)V1": 73.214701705893,
  "MiMo2.6Pro(Unknown)V1-TasksAssignedByOpus5": 95.01,
  "Grok4.7(xhigh)V1": 89.25647489654,
  "Grok4.7(xhigh)V1-TasksAssignedByOpus5": 98.75,
  "Opus5.5(Max)V1": 140.627453687702,
  "MiniMaxM3.1FlashPreview(Max)V1": 84.94239242133645,
  "MiniMaxM3.1FlashPreview(Max)V1-TasksAssignedByOpus5": 94.543333333333,
  "GPT6.1Sol(Ultra)V1": 103.2339551820933,
  "Sonnet5.5(Max)V1": 140.506319274219,
  "GPT6Astra(Light)V1": 76.99847796467331,
  "GPT6Astra(Medium)V1-TasksAssignedByOpus5": 98.75,
  "GPT6Luna(Max)V1": 73.688477964673,
  "GPT6Luna(Max)V1-TasksAssignedByOpus5": 95.466666666667,
  "Haiku5.5(Ultracode)V1": 87.87,
  "Haiku5.5(Ultracode)V1-TasksAssignedByOpus5": 97.25,
  "Haiku5.5(Ultracode·Max)V1": 106.045608957789,
  "Haiku5.5(Ultracode·Max)V1-TasksAssignedByOpus5": 96.75,
  "GPT6.1Sol(Ultra·Max)V1-TasksAssignedByOpus5": 98.75,
  "GPT6.1Sol(xhigh)V1-TasksAssignedByOpus5": 100,
  "DeepSeekV4.1Flash1017(Max)V1": 90.61753705267658,
  "DeepSeekV4.1Flash1017(Max)V1-TasksAssignedByOpus5": 97.026666666667
};
const EXPECTED_SPEC = {
  [OPUS56_LOW_B]: [98.25, null],
  [N28_B]: [95.25, null],
  [NEON_B]: [98, null],
  [CARBON_B]: [97, null],
  [HY41_B]: [80, null],
  "GPT6.2Sol(Max)V1-TasksAssignedByOpus5": [100, null],
  "DeepSeekFlash1214(Max)V1-TasksAssignedByOpus5": [99.5, null],
  "GPT6.3Astra(Light)V1-TasksAssignedByOpus5": [98.5, null],
  "Fable5.2(Low)V1-TasksAssignedByOpus5": [98.5, null],
  "kimik3.2flash(Max)V1-TasksAssignedByOpus5": [98.25, null],
  "Gemini4Helium(xhigh)V1-TasksAssignedByOpus5": [98, null],
  "Hy4(high)V1-TasksAssignedByOpus5": [97.5, null],
  "Grok4.7(xhigh)V1-TasksAssignedByOpus5": [95, null],
  "安天澜砥N2.7(Max)V1-TasksAssignedByOpus5": [94.75, null],
  "KimiK3.1Pro(Max)V1-TasksAssignedByOpus5": [95, null],
  "Haiku5.5(Ultracode)V1-TasksAssignedByOpus5": [92.5, null],
  "GLM5.3Flash(Max)V2-TasksAssignedByOpus5": [91.75, null],
  "Haiku5.5(Ultracode·Max)V1-TasksAssignedByOpus5": [90.25, null],
  "GPT6.1Terra(Ultra)V1-TasksAssignedByOpus5": [84.75, null],
  "GPT6Luna(Max)V1-TasksAssignedByOpus5": [81.25, null],
  "MiMo2.6Pro(Unknown)V1-TasksAssignedByOpus5": [80, null],
  "MiMo2.6Flash(Unknown)V1-TasksAssignedByOpus5": [72, "L2"],
  "GLM5.3Flash(Max)V1-TasksAssignedByOpus5": [68.75, "L2"],
  "Hy4flash(high)V1-TasksAssignedByOpus5": [62.25, "L1"],
  "GPT5.6SolUltra-TasksAssignedByOpus5": [98.75, null],
  "GPT6.2Astra(light)V1-TasksAssignedByOpus5": [98.25, null],
  "GPT6.1Sol(xhigh)V1-TasksAssignedByOpus5": [97.75, null],
  "DeepSeekV4.1Flash1017(Max)V2-TasksAssignedByOpus5": [95.75, null],
  "GPT6Astra(Medium)V1-TasksAssignedByOpus5": [95.75, null],
  "GPT6.1Sol(Ultra·Max)V1-TasksAssignedByOpus5": [95.75, null],
  "Opus5Ultra-TasksAssignedByOpus5": [94, null],
  "GPT6Astra(Light)V1-TasksAssignedByOpus5": [94, null],
  "KimiK3Max-TasksAssignedByOpus5": [93.75, null],
  "Hy4Preview(high)V2-TasksAssignedByOpus5": [93, null],
  "KimiK3(Max)V2-TasksAssignedByOpus5": [92, null],
  "Opus5(Low)V1-TasksAssignedByOpus5": [92.5, null],
  "OmenAlpha(Max)V1-TasksAssignedByOpus5": [91.5, null],
  "DeepSeekV4.1Flash1017(Max)V1-TasksAssignedByOpus5": [89.75, null],
  "DeepSeekV4.1Flash0910(Max)V1-TasksAssignedByOpus5": [88.5, null],
  "Hy4Preview(high)V1-TasksAssignedByOpus5": [88, null],
  "Qwen3.8Max(Max)V1-TasksAssignedByOpus5": [87.75, null],
  "Opus4.8Ultra-TasksAssignedByOpus5": [87.25, null],
  "Sonnet5Ultra-TasksAssignedByOpus5": [86.5, null],
  "GPT5.6Sol(xhigh)V1-TasksAssignedByOpus5": [86.75, null],
  "GPT5.6Sol(Max)V1-TasksAssignedByOpus5": [85.25, null],
  "DeepSeekV4Pro0813(Max)V1-TasksAssignedByOpus5": [84.25, null],
  "GPT5.5xHigh-TasksAssignedByOpus5": [84.25, null],
  "GPT5.6TerraUltra-TasksAssignedByOpus5": [83, null],
  "GLM5.3(Max)V1-TasksAssignedByOpus5": [82, null],
  "Grok4.6(xhigh)V1-TasksAssignedByOpus5": [81, null],
  "GLM5.3(Max)V2-TasksAssignedByOpus5": [80, null],
  "MiniMaxM3.1Flash(Max)V1-TasksAssignedByOpus5": [79.25, "L2"],
  "DoubaoSeedEvolving0827(Max)V1-TasksAssignedByOpus5": [77.5, null],
  "MuseSpark1.3Contributor(xhigh)V2-TasksAssignedByOpus5": [77.5, null],
  "GPT5.6LunaMax-TasksAssignedByOpus5": [76.25, null],
  "Gemini3.8Flash(high)V1-TasksAssignedByOpus5": [76, null],
  "MiniMaxM3.1FlashPreview(Max)V1-TasksAssignedByOpus5": [72.75, "L2"],
  "DeepSeekV4Pro0813(Max)V2-TasksAssignedByOpus5": [72.25, "L2"],
  "DeepSeek-V4-Flash-0731-V2-TasksAssignedByOpus5": [71.75, "L2"],
  "Step5Preview(high)V1-TasksAssignedByOpus5": [69.75, "L1"],
  "DeepSeek-V4-Flash-0731-V3-TasksAssignedByOpus5": [70.5, "L2"],
  "Qwen3.8Max-TasksAssignedByOpus5": [65.5, null],
  "Gemini3.8Flash(high)V2-TasksAssignedByOpus5": [66.25, null],
  "Qwen3.8MaxV2-TasksAssignedByOpus5": [62.25, "L2"],
  "DeepSeek-V4-Flash-0731-TasksAssignedByOpus5": [61, "L1"],
  "Gemini3.7Flash(high)V1-TasksAssignedByOpus5": [59.75, null],
  "Qwen3.8Flash(xhigh)V1-TasksAssignedByOpus5": [59.25, null],
  "MuseSpark1.3Contributor(xhigh)V1-TasksAssignedByOpus5": [61.5, "L2"],
  "DeepSeekProMax-TasksAssignedByOpus5": [58, null],
  "GPT5.6Sol(high)V1-TasksAssignedByOpus5": [59.75, "L2"],
  "MiMoXProPreview(Unknown)V1-TasksAssignedByOpus5": [57, null],
  "GLM5.2Max-TasksAssignedByOpus5": [54.5, null],
  "Hy3-TasksAssignedByOpus5": [50.25, null],
  "Gemini3.5Flash-TasksAssignedByOpus5": [51, "L2"],
  "GPT5.6Sol(Medium)V1-TasksAssignedByOpus5": [47.75, null],
  "Gemini3.6Flash-TasksAssignedByOpus5": [45.5, null],
  "GPT5.6Sol(Light)V1-TasksAssignedByOpus5": [41, null],
  "LongCat2.0-TasksAssignedByOpus5": [38.75, null],
  "MiniMaxM3-TasksAssignedByOpus5": [37.5, "L1"],
  "MiniMaxM3(high)V2-TasksAssignedByOpus5": [34, "L1"],
  "Gemini3.1Pro-TasksAssignedByOpus5": [30.5, "L2"],
};
check(JSON.stringify(Object.keys(context.window.SOLAR_V5.samples).sort()) === JSON.stringify(WORKS.filter(w => w.group === 'B').map(w => w.id).sort()), 'Exact V5 coverage');
const EXPECTED_EXACT = { ...ORIGINAL_EXACT, ...Object.fromEntries(
  Object.entries(EXPECTED_SPEC).map(([id, [score]]) => [id, score])) };

// Current scoring-input field oracle. Order:
// reference | featureMap(5) | orbitModel(5) | orbitRuntime(2) | moons | Earth Moon | Halley | other comets |
// correctness(3) | legacy visualBase (not scored) | interaction(5) | fatal | fatalReason.
// This is deliberately independent of the score formula: compensated field drift must still fail.
const EXPECTED_AUDIT_FINGERPRINT = {
  [N28_GOAL]: "0|1|1|1|1|0.4|1|1|1|1|1|1|1|9|1|1|0|5|3.5|4.5|-|1|0.5|1|0.5|0.5|-|-|moonEvidence:890b7ee293e17613a7931188af4c1601a9eb64958208df9bdf2168933409c420",
  [OPUS56_LOW_B]: "0|1|1|1|1|1|1|1|1|1|1|1|1|8|1|1|0|5|4.5|4.5|-|1|1|1|1|1|-|-|moonEvidence:8b30f221d1220f93f2eb1476b87e1e93d26a6f540d6db2d0ed8e24ec6996a5ee",
  [N28_B]: "0|1|1|1|1|1|1|1|1|1|1|0.5|1|8|1|1|0|5|4.5|5|-|1|0.5|1|0.5|1|-|-|moonEvidence:c379a7bc6d4fb52cae744e544671f594d7d33ce6680de18b810fd16c4e60ae85",
  [N28_A2]: "0|1|1|1|1|0.4|1|1|1|1|1|0.5|1|6|1|0|0|5|3|4.5|-|1|1|1|0.5|0.5|-|-|moonEvidence:fe2c9dc1f524d33c90187565d9d14beba2121674d5f7a957635f530dc6807298",
  [N28_A]: "0|1|1|1|1|0.4|1|1|1|1|1|0.5|1|7|1|0|0|5|3|4.5|-|1|0.5|1|0.5|0.5|-|-|moonEvidence:00741c850addc4b117d29c7a2952f8bad88446ee29f5db2bdfd6799bdf20a1ae",
  [NEON_B]: "0|1|1|1|1|1|1|1|1|1|1|1|1|8|1|1|0|5|4.5|5|-|1|1|1|1|1|-|-|moonEvidence:de218277a82b7d440991083593280af77f71c3b779352c714fb9757a2114eaca",
  [CARBON_B]: "0|1|1|1|1|1|1|1|1|1|1|0.5|1|8|1|1|0|5|5|5|-|1|1|1|1|1|-|-|moonEvidence:de218277a82b7d440991083593280af77f71c3b779352c714fb9757a2114eaca",
  [HY41_B]: "0|1|1|1|1|1|1|1|1|1|1|0|1|8|1|1|0|5|4.5|4.5|-|1|0.5|1|0.5|1|-|-|moonEvidence:595cf417cb20a91ed02aa3c8a9b7ce1d98ec049e616d7a860defe1c245a52a28",
  [HY41_A]: "0|1|1|1|1|0.4|1|1|1|1|1|0.5|1|1|1|0|0|2|2.5|3.5|-|1|0.5|1|0.5|0.5|L2|切换天体后深度缓冲残留，行星本体持续缺失。选中旅行者 1 号后切换到线性比例，相机矩阵变成 NaN，切换天体、复位或切回压缩比例均无法恢复。|moonEvidence:38e8b6cc673528177b955028f51e4cc853f29b758c943c42c7b9c0446176aa75",
  [GROK47_V2]: "0|1|1|1|1|0.4|1|1|1|1|1|0.5|1|6|1|0|0|5|4|4.5|-|1|0.5|1|0.5|0.5|-|-|moonEvidence:716b8aa2eec85d493ebb4c1a63bf85e86b140a2cdf68f47d2879ec9721a70394",
  [ASTRA63_PERSISTENT_V2]: "0|1|1|0|0|0.4|1|1|1|1|1|0.5|1|5|1|0|0|5|5|5|-|1|1|1|1|0.5|-|-|moonEvidence:d565112e424ebc66143e354d68bd04ee883dd5d924a630386afa2ce639005b60",
  [ORCHESTRATOR_A]: "0|1|1|1|1|0.4|1|1|1|1|1|0.5|1|14|1|1|1|5|3.5|5|-|1|0.5|1|1|0.5|-|-|moonEvidence:355e3d35126322429a1d2ae4fe387f1a258fda350f7aca259c956ada49dff711",
  [SONNET56_A]: "0|1|1|1|1|1|1|1|1|1|1|1|1|25|1|1|8|5|5|5|-|1|1|1|1|0.5|-|-",
  [OPUS56_A]: "0|1|1|1|1|1|1|1|1|1|1|1|1|22|1|1|8|5|5|5|-|1|1|1|1|0.5|-|-",
  [KIMI32_A]: "0|1|1|1|1|1|1|1|1|1|1|0.5|1|25|1|1|0|4.5|4.5|5|-|1|0.5|1|0.5|1|-|-|moonEvidence:35aa462d3199e122637e30137dc91c54135f8f1ec23f6358560a1d831f101417",
  [KIMI32_B]: "0|1|1|1|1|1|1|1|1|1|1|1|1|8|1|1|0|5|5|4.5|-|1|0.5|1|1|1|-|-|moonEvidence:0c22bc73ec7b4e41bcd5dee2df0803dacb77f5cbc7d58b7c7352ee751a545c7b",
  [HELIUM_A]: "0|1|1|1|1|0.4|1|1|1|1|1|0.5|1|11|1|1|1|5|3|5|-|1|0.5|1|0.5|0.5|-|-|moonEvidence:20cc6014c2595b70857f2d46b7050ab1b3ebc561dd0912a4f486f974b8b86d87",
  [HELIUM_B]: "0|1|1|1|1|1|1|1|1|1|1|1|1|8|1|1|0|5|4.5|5|-|1|1|1|1|1|-|-|moonEvidence:ae15dd094f6c4c35bd98cbc939e5dc5fb955eaf14f941ce1b57118324f6fdc8c",
  [N27_A]: "0|1|1|1|1|0.4|1|1|1|1|1|0.5|1|9|1|0|0|5|4|5|-|1|0.5|1|1|0.5|-|-|moonEvidence:d9b64731e961fd9ceddef86776d40b85c758b06fdf46221dc6c11a87e28fe84a",
  [N27_A2]: "0|0.4|1|1|0|0.4|1|1|1|1|1|1|1|8|1|0|0|5|3|5|-|1|0.5|1|0.5|0.5|-|-|moonEvidence:e100e3f4326d778bcb43bd94609e2b8e462ce7c6f1728a779f4b0de24eedf699",
  [N27_A3]: "0|0.4|1|1|1|1|1|1|1|1|1|0.5|1|8|1|1|0|5|1.5|3.5|-|1|0.5|1|0.5|0.5|-|-|moonEvidence:d6cb9d5a9f0075f0e297ed22e93906b6d1475a6b5e03b38f5486ad65aa23b4b9",
  [N27_B]: "0|1|1|1|1|1|1|1|1|1|1|0.5|1|8|1|1|0|5|3|4.5|-|1|0.5|1|0.5|1|-|-|moonEvidence:2c991a3bcfc89adb397ea8d43e0ad07831a144204192324cc9056b86ce13f690",
  [ASTRA63_LIGHT_A]: "0|0.4|1|0|0|0.4|1|1|1|1|1|0.5|1|0|0|0|0|5|5|5|-|1|1|1|1|0.5|-|-|moonEvidence:4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945",
  [ASTRA63_ULTRA_A]: "0|1|1|0|0.4|0.4|1|1|1|1|1|0.5|1|7|1|0|0|5|5|5|-|1|1|1|1|0.5|-|-",
  [ASTRA63_PERSISTENT_A]: "0|1|1|0|0|0.4|1|1|1|1|1|1|1|1|1|0|0|5|5|5|-|1|1|1|1|1|-|-",
  [ASTRA63_HIGH_A]: "0|1|1|0|0.4|0.4|1|1|1|1|1|0.5|1|1|1|0|0|5|5|5|-|1|1|1|1|0.5|-|-|moonEvidence:17780ddf1ea65960029e055204652a7bf6d45b9ecdc4e6172cc8b6d79238c70f",
  [FLASH1214_A]: "0|1|1|1|1|0.4|1|1|1|1|1|1|1|14|1|0|0|5|5|5|-|1|1|1|1|0.5|-|-|moonEvidence:71582dca5ac3843f43ef93a6ef31668a6109ca0c9f100556db36cd58077c045e",
  [FLASH1214_B]: "0|1|1|1|1|1|1|1|1|1|1|1|1|8|1|1|0|5|4|5|-|1|1|1|1|1|-|-|moonEvidence:e4bd9e6cb29a2c26da2a5be39e95314f80172471d82b7f6d4b1d2eadfe28a997",
  [ASTRA63_LIGHT_ID]: "0|1|1|1|1|1|1|1|1|1|1|1|1|8|1|1|0|5|5|5|-|1|0.5|1|1|1|-|-|moonEvidence:cf8b95bc96fa2e77b45b74365181f38f05382b829a75b13d2248e2e90804d61f",
  [ASTRA63_ID]: "0|1|1|0|0|0.4|1|1|1|1|1|1|1|1|1|0|0|5|5|5|-|1|1|1|1|1|-|-|moonEvidence:b49049f128a17dd6a10e9c7694496b5d5cd315ec04f1cd61ca10fd3a4efc17f0",
  [MINIMAX_M4_ID]: "0|1|1|1|1|0.4|1|1|1|1|1|0.5|1|7|1|0|1|5|3.5|4.5|-|1|1|1|1|1|-|-|moonEvidence:a6673b91e358e38e2bbd6dabba8e00661d5808f19ddddc3a535371cff1a0f6d6",
  "ClaudeOpus5.5(high)V1": "0|1|1|1|1|0.4|1|1|1|1|1|0.5|1|21|1|1|2|5|4|5|-|1|0.5|1|1|1|-|-|moonEvidence:383f3e707e72357e1bcc1a8af558f226c328bcffe98ad09b2f844a65cb01816a",
  "ClaudeSonnet5.5(high)V1": "0|1|1|1|1|0.4|1|1|1|1|1|0.5|1|8|1|1|0|5|4|5|-|1|0.5|1|1|1|-|-|moonEvidence:f25734f2c92c8bb79057030150ad813c10c6919d115f0784380ec952565cc82d",
  "Gemini4Carbon(high)V1": "0|0.4|1|1|1|0.4|1|1|1|1|1|0.5|1|14|1|1|1|5|4|5|-|1|1|1|1|1|-|-|moonEvidence:e65554410c8eca93803f1b5ae796ffe6c2ebe77b9c96648266fe86e7e3896ede",
  "Gemini4Argon(high)V2": "0|0.4|1|1|1|0.4|1|1|1|1|1|1|1|11|1|0|0|5|4|5|-|1|0.5|1|0.5|0.5|-|-|moonEvidence:9c9cb5ff048405032adb68fd6f59903208c36bd5515ef68ec4410b12d38c924c",
  "Gemini4Neon(xhigh)V1": "0|1|1|1|1|0.4|1|1|1|1|0.5|0.5|1|15|1|1|0|5|4.5|5|-|1|1|1|1|0.5|-|-|moonEvidence:eb9e3223ab864d79b82958593d55616023321ccc04b64ac90f0d5cebd175a846",
  "Gemini4Hydrogen(xhigh)V1": "0|1|1|1|1|1|1|1|1|1|0.5|0.5|1|12|1|1|0|5|4.5|5|-|1|1|1|0.5|0.5|-|-|moonEvidence:084f03fc7ebdf67bb71d575b4267c35d5049892e8ede749a320c53156c69e3b6",
  "Gemini4Argon(high)V1": "0|0.4|1|1|0.4|0.4|1|1|1|1|1|0.5|1|14|1|0|0|5|4|5|-|1|0.5|1|1|0.5|-|-|moonEvidence:cee2f7d25fc36b4ce4432e57e604c30e555a6d75e89d5569c89346155d2e90a6",
  "GPT6.2Astra(light)V1-TasksAssignedByOpus5": "0|1|1|1|1|1|1|1|1|1|1|1|1|8|1|1|0|5|5|4.5|-|1|1|1|1|1|-|-|moonEvidence:6083bf83873aa4c76f96e4c0baec4dcf4f0c067fac7ca7bcae3a9a665f860af1",
  "GPT6.2Sol(Max)V1-TasksAssignedByOpus5": "0|1|1|1|1|1|1|1|1|1|1|1|1|8|1|1|0|5|5|5|-|1|1|1|1|1|-|-|moonEvidence:6083bf83873aa4c76f96e4c0baec4dcf4f0c067fac7ca7bcae3a9a665f860af1",
  "GPT6.2Astra(Max)V1": "0|1|1|0|0|0.4|1|1|1|1|1|0.5|1|5|1|0|0|5|5|5|-|1|1|1|1|0.5|-|-|moonEvidence:d6d08bd090205f199036fa1d92a69c06ff096a240cea568420b758cd5c4920fe",
  "GPT6.2Sol(Max)V1": "0|1|0|0|0|0.4|1|1|1|1|1|0.5|1|1|1|0|0|5|5|4.5|-|1|1|1|1|0.5|-|-|moonEvidence:f3a7dad5793269ecc972b6e2e46d5ff3cdfa377ff5e5b157709124933d7091e2",
"Hy4flash(high)V1":"0|0.4|1|1|1|0.4|1|1|1|1|0.5|1|1|8|1|1|0|5|4|4.5|-|1|1|1|1|0.5|-|-|moonEvidence:82482b3e9b39cdb880826947262d79d65474a7863ee78fa3b5cc90b8b49fe0a6",
"Hy4flash(high)V1-TasksAssignedByOpus5":"0|0.4|1|1|1|0.4|1|1|1|1|1|0|1|8|1|1|0|0|4|4.5|-|1|0.5|1|0.5|0.5|L1|默认浮点HDR路径的大气pass产生NaN，六级Bloom扩散并使主视图大片黑区；原字节1440×900与1920×1080均复现。关闭辉光可绕过，GL0/JS0不免除L1；按规则T4未完成且分数不封顶。|moonEvidence:362590cc7a61afe31bc60ece2cf75ccb3bd77db728cea46cf982f1c297b09185",
"Qwen4Max(xhigh)V1":"0|0.4|1|1|1|0.4|1|1|1|1|1|0.5|1|7|1|0|0|5|4.5|5|-|1|0.5|1|1|0.5|-|-|moonEvidence:384a89c698d90d51df5dea931c9628f259412b078e15f0d4501551343ad00844",

  "Fable5.2(Max)V1": "0|1|1|1|1|1|1|1|1|1|1|1|1|26|1|1|6|5|5|5|-|1|1|1|1|1|-|-",
  "Fable5.2(Low)V1-TasksAssignedByOpus5": "0|1|1|1|1|1|1|1|1|1|1|1|1|8|1|1|0|5|5|5|-|1|1|1|1|1|-|-|moonEvidence:04c42ef6d23b254bbbb75fcce2084040180580b548deb74fffb8f66abe68bfee",

  "Hy4(high)V1": "0|0.4|1|1|1|0.4|1|1|1|1|1|1|1|9|1|1|0|5|4|4.5|-|1|0.5|1|0.5|0.5|-|-|moonEvidence:0144fb2527b5da757ed44dc68c5e1a10d34c17dbcb9c1b4c47fd779a3fc2e204",
  "Hy4(high)V1-TasksAssignedByOpus5": "0|1|1|1|1|1|1|1|1|1|1|1|1|8|1|1|0|5|4.5|5|-|1|0.5|1|0.5|1|-|-|moonEvidence:45d9b02008a63f64b7dfd4dcf7325fec894e5ca14518eeb2191867837bc73c09",

  "GPT6.1Terra(Ultra)V1": "0|0.4|0|0|0|0.4|1|1|1|1|1|1|1|0|0|0|0|5|4|4.5|-|1|1|0.5|0|0.5|-|-|moonEvidence:4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945",
  "GPT6.1Terra(Ultra)V2": "0|0.4|0|0|0|0.4|1|1|1|1|1|1|1|0|0|0|0|5|4|4.5|-|1|1|0.5|0|0.5|-|-|moonEvidence:4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945",
  "GPT6.1Terra(Ultra)V1-TasksAssignedByOpus5": "0|1|1|1|1|1|1|1|1|1|1|1|1|8|1|1|0|5|5|5|-|1|0.5|1|0.5|1|-|-|moonEvidence:d0d4e394aa5fa5f75078b29b83300adaa6d3e5bd51f6e6032576fba7ec79d6bf",

  "KimiK3.1Pro(Max)V1": "0|0.4|0|1|1|0.4|1|1|1|1|1|0.5|1|1|1|0|0|5|4.5|5|-|1|0.5|1|1|0.5|-|-|moonEvidence:bca2bec9abde1c1fd54e995a1f8e317cfc9afda3fd24ad2d4026895d027e6675",
  "KimiK3.1Pro(Max)V1-TasksAssignedByOpus5": "0|1|1|1|1|1|1|1|1|1|1|1|1|8|1|1|0|5|4|4.5|-|1|0.5|1|1|1|-|-|moonEvidence:37bbace8bf6d9d87c923495ad470a192c7528d5b8afd498204017b73f8a5711d",

  "MiniMaxM3.1Flash(Max)V1": "0|0.4|1|1|1|0.4|1|1|1|1|1|0|1|18|1|0|1|4|3|4|-|1|0.5|1|1|0.5|-|-|moonEvidence:9521d65a0e16e0a0c1d7ee40a20d14519b4288660aaf57ef139d91d5dfe062d1",
  "MiniMaxM3.1Flash(Max)V2": "0|0.4|1|1|1|0.4|1|1|1|1|1|0.5|1|7|1|1|0|5|4|4|-|1|0.5|1|1|0.5|-|-|moonEvidence:dfbc1e3b179dd3f1695e5bb012277f8c261f46ce52772dd0f6087ac086d5acc5",
  "MiniMaxM3.1Flash(Max)V1-TasksAssignedByOpus5": "0|0.4|1|1|1|1|1|1|1|1|1|0.5|1|8|1|1|0|3|4|4.5|-|1|0.5|1|0.5|1|L2|loop的simMs推进多乘1000，轨道/卫星/带与自转使用相差1000倍的模拟时钟，默认实时档持续过速；运行实测约.9054秒墙钟推进917模拟秒，而名义应.9054秒，偏差由源公式的额外1000确定。|moonEvidence:540e5f405acf2a3f4b1f9dbc23f24a4ff04055756a4f0a879e32d92421da7a98",

"DeepSeekV4.1Flash1017(Max)V2": "0|0.4|1|1|1|0.4|1|1|1|1|1|1|1|7|1|0|0|5|4|5|-|1|0.5|1|0.5|0.5|-|-|moonEvidence:ff6a8f9bf1fbc40399bc5b7ad340ea2fd5930ec253e08aff878905d4a4b2a16e",
"DeepSeekV4.1Flash1017(Max)V2-TasksAssignedByOpus5": "0|0.4|1|1|1|1|1|1|1|1|1|0.5|1|8|1|1|0|5|5|5|-|1|1|1|0.5|1|-|-|moonEvidence:f7a69cd9dc6485a2e382bc280a9a90e49ebd52caab32690a486d5e6803f78d5a",

  "GPT6.1Sol(xhigh)V1-TasksAssignedByOpus5": "0|1|1|1|1|1|1|1|1|1|1|1|1|8|1|1|0|5|5|5|-|1|1|1|1|1|-|-|moonEvidence:880c4e958207e74cfb44e4c616e6b387596a53d673e95c21b926b605d939ac2c",
  "GPT6.1Sol(Ultra·Max)V1-TasksAssignedByOpus5": "0|1|1|1|1|1|1|1|1|1|1|1|1|8|1|1|0|5|5|5|-|1|0.5|1|1|1|-|-|moonEvidence:8c10d2dc850f2c8292ebf2358b9c54f2624316f1f59ac764c9cb3c6626cb23de",
  "Haiku5.5(Ultracode·Max)V1-TasksAssignedByOpus5": "0|1|1|1|1|1|1|1|1|1|1|0.5|1|8|1|1|0|5|5|5|-|1|0.5|1|1|1|-|-|moonEvidence:68b9beeadd6a6a14222155fb9d083c5e0ac7284f4186d01d40c0bfedf61a8919",
  "Haiku5.5(Ultracode·Max)V1": "0|1|1|1|1|0.4|1|1|1|1|1|0.5|1|22|1|1|0|5|4|5|-|1|1|1|1|0.5|-|-|moonEvidence:1e253602d5c29e6a5c736ff58f56791f65852951aaf85100c7f83765118be17f",
  "Haiku5.5(Ultracode)V1": "0|0.4|1|1|1|0.4|1|1|1|1|1|0.5|1|6|1|1|0|5|5|5|-|1|0.5|1|1|0.5|-|-|moonEvidence:cf6f48f97922da05656d78958e74eaba296a75f9cc6e26d37e1e84e12370cc66",
  "Haiku5.5(Ultracode)V1-TasksAssignedByOpus5": "0|1|1|1|1|1|1|1|1|1|1|1|1|8|1|1|0|5|5|5|-|1|0.5|1|1|1|-|-|moonEvidence:c8da8ba8b2267848d15364abe6c5dfc213126f11800ae3c00e17fdc857424a16",
  "GPT6Astra(Light)V1": "0|0.4|0.4|0|0|0.4|1|1|1|1|1|1|1|0|0|0|0|5|5|5|-|1|1|1|1|0.5|-|-|moonEvidence:4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945",
  "GPT6Astra(Medium)V1-TasksAssignedByOpus5": "0|1|1|1|1|1|1|1|1|1|1|1|1|8|1|1|0|5|5|5|-|1|0.5|1|1|1|-|-|moonEvidence:a70a0472c3c5ee98c412065d322c4a00663f61b384b06f0d171b47f590797685",
  "GPT6Luna(Max)V1": "0|0.4|1|0|0|0.4|1|1|1|1|1|1|1|1|1|0|0|5|5|5|-|1|1|0.5|0|0.5|-|-|moonEvidence:1c52923b2bfe84d1feb593974fed9003f57d3268aeeb62232bd34f0558c1337c",
  "GPT6Luna(Max)V1-TasksAssignedByOpus5": "0|1|1|1|1|1|1|1|1|1|1|1|1|8|1|1|0|5|5|4|-|1|1|1|0.5|1|-|-|moonEvidence:8f0f92df3862ce88fb00a44bc802ab9bfb05917d4d20bb02a15786d2ed2f36e3",
  "Sonnet5.5(Max)V1": "0|1|1|1|1|1|1|1|1|1|1|1|1|67|1|1|53|5|4.5|5|-|1|1|1|1|0.5|-|-|moonEvidence:064c2e70f43f44ef43318e7378ebc1f3cd833f26e0d215e50f3a599e626fafb3",
  "Opus5(Max)V1": "0|1|1|1|1|1|1|1|1|1|1|0.5|1|21|1|1|2|5|4|5|-|1|0.5|1|1|0.5|-|-|moonEvidence:6246749fb8e9d0d1ddaad29e46189e314dd125bef64ebd72b7e806a461d906e4",
  "Fable5.1(Max)V1": "0|1|1|1|1|1|1|1|1|1|1|1|1|18|1|1|3|5|5|5|-|1|1|1|1|0.5|-|-|moonEvidence:db68a3a4515eec4e325c4ec1afee8b57a9cf115e8449596140716e6b4b34b645",
  "Qwen3.8Flash(xhigh)V1": "0|0.4|1|1|1|0.4|1|0.5|1|1|0.5|1|1|9|1|0|1|5|4|5|-|1|0.5|1|1|0.5|-|-|moonEvidence:f61b17817c0df81087b6d3fd6ee728c17a0cb35f8e375d8b41fd932d530650cc",
  "Qwen3.8Flash(xhigh)V1-TasksAssignedByOpus5": "0|0.4|1|1|1|1|1|1|1|0|1|0.5|1|8|1|1|0|5|4|4|-|1|0.5|1|1|1|-|-|moonEvidence:e5e97f229f7e1c9758287d5693b821e95a9c0b5e6ed394908ee5254999b07fba",
  "Hy4Preview(high)V1": "0|0.4|1|1|1|0.4|1|1|1|1|1|0.5|1|18|1|1|2|5|4|5|-|1|0.5|1|1|0.5|-|-|moonEvidence:593cd9e5c7c786089b06b85e195fcbbbb305f1765fef49f819f5f4cfb975fa85",
  "Hy4Preview(high)V2": "0|1|1|1|1|0.4|1|1|1|1|1|0.5|1|13|1|1|0|5|4|5|-|1|0.5|1|1|0.5|-|-|moonEvidence:fd350093683f2fb783f73c3e22e5fc05f90a3899124e5a919849fd985b4a860d",
  "Hy4Preview(high)V1-TasksAssignedByOpus5": "0|0.4|1|1|1|1|1|1|1|1|1|1|1|8|1|1|0|5|3.5|5|-|1|0.5|1|1|1|-|-|moonEvidence:59690fd250070fcd44936aff0dd52be78bc145a870b4c7413bbc6cb13cbbd38b",
  "Hy4Preview(high)V2-TasksAssignedByOpus5": "0|1|1|1|1|1|1|1|1|1|1|1|1|8|1|1|0|5|4|5|-|1|0.5|1|1|1|-|-|moonEvidence:0eb010dae3e67afa511ff8e34ca9ba3fb1d65c7725925c49f60c0a760e4023fc",
  "GLM5.3Flash(Max)V2": "0|0.4|1|1|1|0.4|1|1|1|1|1|1|1|9|1|1|0|5|4|5|-|1|0.5|1|1|0.5|-|-|moonEvidence:e843fa9066d1a13c475bd535456ecd670dd6b75a7f8e46ca372818f932e0a60b",
  "GLM5.3Flash(Max)V2-TasksAssignedByOpus5": "0|0.4|1|1|1|1|1|1|1|1|1|0.5|1|8|1|1|0|5|4.5|5|-|1|0.5|1|1|1|-|-|moonEvidence:b03b06e830d5c6cef669b37dc23d1f8868874c0362c0bb4a103c0863f58b8ac9",
  "GLM5.3Flash(Max)V1": "0|0.4|1|1|1|0.4|1|1|1|1|1|1|1|6|1|0|0|5|4|4|-|1|1|1|1|0.5|-|-|moonEvidence:9f34dd81d7baff4a843093116c05a494e6a2bc97b21ddea7cdbcdfc1dafd2a3d",
  "GLM5.3Flash(Max)V1-TasksAssignedByOpus5": "0|0.4|1|1|1|1|1|1|1|1|1|0|1|8|1|0|0|5|4|4|-|1|1|1|1|1|-|-|moonEvidence:3fc1dd2ad3c802f569abe9b788405ff3c8496af746bcde0a4b13780c40dd7385",
  "GPT5.6Sol(Medium)V1": "0|0.4|1|0.4|0|0.4|1|1|1|1|1|1|1|0|0|0|0|5|4|5|-|1|1|1|1|0.5|-|-|moonEvidence:4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945",
  "GPT5.6Sol(Medium)V1-TasksAssignedByOpus5": "0|0.4|1|0.4|0|0.4|1|1|1|1|1|0.5|1|8|1|1|0|5|4|5|-|0.5|0.5|1|0|0.5|-|-|moonEvidence:67280f006fca705739cace957e8e28eb4d3f6b6d1b8e3ad56abf885a5c49585f",
  "GPT5.6Sol(Light)V1": "0|0.4|0|0.4|0|0.4|1|1|0.5|1|0|1|1|1|1|0|0|5|4|5|-|0.5|1|1|0|0.5|-|-|moonEvidence:4fb1db209ab233931e9a597b284dd4c5e474fa8ea98fa9fdda8e96254b298b42",
  "GPT5.6Sol(Light)V1-TasksAssignedByOpus5": "0|0.4|1|0|0|0.4|1|1|1|1|1|0.5|1|8|1|1|0|5|3.5|5|-|1|0.5|1|0|0.5|-|-|moonEvidence:f9c93bb41f0796b89dc3cc5f49642aca2c82d32e066c7a309e29146b0db96b34",
  "DoubaoSeedEvolving0827(Max)V1": "0|0.4|1|1|1|0.4|1|1|1|0.5|1|1|1|8|1|0|0|5|4|4|-|1|0.5|0.5|1|0.5|-|-|moonEvidence:aa5f873ac1093899f0f3143bcbddd1f379600a28860a409cf68de814fce5cb6a",
  "DoubaoSeedEvolving0827(Max)V1-TasksAssignedByOpus5": "0|1|1|1|1|1|1|1|1|1|1|0.5|1|8|1|1|0|5|4|4|-|1|0.5|1|0.5|0.5|-|-|moonEvidence:51a93a347a307f7060923e7f965eb945ab4ffcbd57ebbacf8b50b035c9a06793",
  "GPT5.6Sol(high)V1": "0|0.4|1|1|1|0.4|1|1|1|1|0|1|1|8|1|0|0|5|4|5|-|1|1|1|1|0.5|-|-|moonEvidence:1b51358312f941fa72fc9f8e763d6e15779fa42ad31b82445981a244280cc514",
  "DeepSeek-V4-Flash-0731": "0|0.4|0.4|1|1|0.4|1|1|1|1|0.5|1|1|1|1|0|3|4|3.5|3|-|1|1|0.5|0.5|0.5|-|-|moonEvidence:6378000bd57991608b80f746b2005b62e81d2341b7b142a8b2d8b36ab9119536",
  "DeepSeek_V4_Pro_high-1": "0|0.4|1|1|0.4|0|0.5|0|0|0|0|1|1|1|1|0|0|5|3.5|5|-|1|1|0|0|0|-|-|moonEvidence:02f148730a93c08a42821b2eb3c8affe78b2fe307e2ec01ffffcc3b5c4690cf1",
  "DeepSeek_V4_Pro_high-2": "0|0|1|1|0.4|0.4|0.5|0|0.5|0.5|0|0.5|1|0|0|0|0|5|3.5|5|-|1|0.5|0.5|0.5|0.5|-|-|moonEvidence:4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945",
  "DeepSeek_V4_Pro_high-3": "0|0.4|0.4|0|1|0.4|0.5|0|0.5|0|0|1|1|1|1|0|0|5|3.5|5|-|1|1|1|0|0.5|-|-|moonEvidence:45c6549c9218ca051c7df1b783eb1898b1c1c9f84f47457bfb2347d5e9b2383a",
  "GLM5.2Max": "0|0.4|1|1|1|0.4|0.5|0|0.5|0|0|1|1|1|1|0|0|5|2.5|4.5|-|1|0.5|1|0.5|0.5|-|-|moonEvidence:f4b97749335b432912027f47373c03003472dbb7dd2398b2712fc5b13d0af9b7",
  "GLM5.3(Max)V1": "0|1|1|1|1|0.4|1|1|1|1|1|1|1|15|1|0|0|5|4|5|-|1|0.5|1|1|0.5|-|-|moonEvidence:85776da3d708a26601e31f046eeda0a7989e82675e34a9d569866024a16fc437",
  "GLM5.3(Max)V2": "0|0.4|1|1|1|0.4|1|1|1|1|1|1|1|7|1|1|0|5|4|5|-|1|1|1|1|0.5|-|-|moonEvidence:6d3e31a7e9059d2026607cf3a20b46a541fe1dd3f1b08130e7bf9512639e674f",
  "GLM5.3(Max)V3": "0|0.4|1|1|1|0.4|1|1|1|1|1|1|1|10|1|1|1|5|4|3|-|1|0.5|1|0.5|0.5|-|-|moonEvidence:b214ba2bf98a1dc8637dad0c83c63728f8183ddda2a9258e74c30c9dfb2bebc2",
  "GLM5.3(Max)V1-TasksAssignedByOpus5": "0|0.4|1|1|1|1|1|1|1|1|1|1|1|8|1|1|0|5|3.5|5|-|1|1|0.5|1|1|-|-|moonEvidence:6c9494293e14da1340278fba35b757867da079b35f8db2e15c21e1bb9e1814e7",
  "GLM5.3(Max)V2-TasksAssignedByOpus5": "0|1|1|1|1|1|1|1|1|1|1|0.5|1|8|1|1|0|5|5|4.5|-|1|0.5|1|1|1|-|-|moonEvidence:cf3700ab09c862416fa9848caa1a330207188a1b2ab3f1df7cdebafa0c0e5c0b",
  "GLM_5_1_high-1": "0|0.4|0.4|1|0.4|0|1|0|0.5|0|0|1|1|1|1|0|0|5|3.5|5|-|1|1|1|1|0.5|-|-|moonEvidence:b989a95edefae4ba4e7fd84c8c9c221d11c3abde1270ccb5a55468e93e2e10ba",
  "GPT5.6Sol(Max)V1": "0|0.4|1|1|1|0.4|1|1|1|1|1|0.5|1|10|1|0|0|5|4|5|-|1|0.5|1|1|0.5|-|-|moonEvidence:06f40f9ed91802d80b547f7b53fbcd5be9b7add1e7538c94b50f3ba169458715",
  "GPT5.6SolUltra-WebGL2": "0|0.4|1|1|1|0.4|1|1|1|1|1|1|1|14|1|0|0|5|5|5|-|1|1|1|1|0.5|-|-|moonEvidence:e862f33bd20d6a670b7c44a5e4ee9b6615b7c3a1a2a2a087fc213365cde08824",
  "GPT5.6SolUltra": "0|0.4|1|0|1|0.4|1|1|1|1|1|0.5|1|14|1|0|0|5|5|5|-|1|1|1|1|0.5|-|-|moonEvidence:60cc7b12983cec611d75c82cc84db05889f2027b469775ca36e3d59f797d47cb",
  "GPT5.6Sol(xhigh)V1": "0|0.4|1|0|0|0.4|1|1|1|1|0|0.5|1|13|1|0|0|5|5|5|-|1|1|1|1|0.5|-|-|moonEvidence:164602baffb13ec4c815e15787ad25b7524053add53c8c5d1015ab7b0a338f36",
  "GPT5.6Sol(xhigh)V2": "0|0.4|1|1|1|0.4|1|1|1|1|1|1|1|11|1|0|0|5|4|5|-|1|1|1|1|0.5|-|-|moonEvidence:aa707da7b5c61811782364c45f0339158df58c0b949f3bb7f45969c9fbec61b3",
  "GPT5.6Sol(xhigh)V3": "0|0.4|1|1|1|0.4|1|1|1|1|1|1|1|7|1|0|0|5|4|5|-|1|0.5|1|1|0.5|-|-|moonEvidence:07d487467807d7bb19cb954560d07d337c849a67801dcd5eafac9a086faab0e7",
  "GPT5.6TerraUltra-Three": "0|0.4|1|1|1|0.4|1|1|1|1|1|1|1|1|1|0|0|5|4|5|-|1|1|1|0|0.5|-|-|moonEvidence:4f6f166b68cbc5c22104053bb2a77eacb21039c18b3382ce533d6c0d168bf0dc",
  "GPT_5_5_xhigh": "0|0.4|1|1|0.4|0|1|1|1|1|1|1|1|9|1|1|0|5|4|5|-|0.5|0.5|0.5|0.5|1|-|-|moonEvidence:206d9921e9d21100475a2f8f77a1d9e5edc3281ab809a0b28cb2fdedd0e6424b",
  "Gemini_3_5_flash_high": "0|1|0|0|1|0|1|1|1|0.5|0|0.5|1|10|1|0|0|5|3.5|5|-|1|0.5|0.5|1|0.5|-|-|moonEvidence:ace96c8b9ab801b828f8c818dd1e6697c3703c5a0a2a7faec47bf1ba7b457c0b",
  "Grok4.5": "0|0.4|1|1|1|0.4|1|1|0.5|0.5|0|1|1|5|1|0|1|5|3.5|5|-|1|0.5|0.5|0.5|0.5|-|-|moonEvidence:78e80442f5a95cd3d19105f6f37d28a2874be461b60b8b77e38331db4b7339c3",
  "Grok4.6(xhigh)V1": "0|0.4|1|1|1|0.4|1|1|1|1|0|1|1|12|1|1|0|5|3.5|5|-|1|0.5|0.5|0.5|0.5|-|-|moonEvidence:4c7ac4daded5cd8a135ee0e12b46b9673f396ccd2f4e61787e7ce91d15987006",
  "Hy3": "0|0.4|0|1|1|0.4|0.5|0|0.5|0|0|1|1|1|1|0|0|5|3.5|5|-|1|1|0|0.5|0.5|-|-|moonEvidence:ab402bbc04c7b7febc840f7fa4618b2085ab82dc64dddb51b2d9e30fd21a8d2e",
  "KimiK3Max": "0|0.4|1|1|1|0.4|1|1|1|1|1|0.5|1|7|1|1|0|5|4|5|-|1|0.5|1|1|0.5|-|-|moonEvidence:720615212a17c08c6a1fd4c3e2ce82e6769fee2f9dee7dcaf90c1f70e9365082",
  "KimiK3(Max)V2": "0|0.4|1|1|1|0.4|1|1|1|1|1|1|1|8|1|0|0|5|4|5|-|1|0.5|0.5|1|0.5|-|-|moonEvidence:9b4c00f1d635163fddee6367817c17379bcfbf783fb3cffc4a39f04269f51da1",
  "KimiK3(Max)V3": "0|0.4|1|1|1|0.4|1|1|1|1|1|0.5|1|1|1|1|0|5|3.5|5|-|1|0.5|1|1|0.5|-|-|moonEvidence:bcdb4ab47c60949a17312a3b371624dc470256ffa5c279d6054a906e5713424a",
  "LongCat2.0": "0|0.4|0.4|0|0|0.4|0.5|0|0.5|0|0|0.5|1|1|1|0|3|5|3|5|-|1|1|0|0|0.5|-|-|moonEvidence:f9224dc0e75ddcf0600ebc880fe9f689e668f58d5aa8ff7877825c56f6868a34",
  "Mimo_2_5_Pro_high-1": "0|0.4|1|0|0.4|0.4|0.5|0|0.5|0|0|1|1|1|1|0|0|5|3.5|4.5|-|1|1|0|0|0.5|-|-|moonEvidence:bcc4a03ec61e71ef3919d548f708913c3fa14783cd030d0e8e7d093ebc23c7cb",
  "MiniMax_M3_thinking-1": "0|0.4|0|1|1|0.4|1|1|0.5|0|0|0|1|1|1|0|0|3|4|5|-|1|0.5|0.5|0.5|0.5|L2|正常将速度滑杆设为0.5会永久污染速度/时间/实体为NaN；复位不修复速度。|moonEvidence:9410897bc2727cb423ec7c9488b48e247ae9abd8a2637c77de0d9e0e4267a59e",
  "Opus5Ultra-WebGL2": "1|1|1|1|1|1|1|1|1|1|1|1|1|8|1|1|0|5|5|5|10|1|1|1|1|1|-|-",
  "Opus_4_8_Max": "0|0.4|1|1|1|0.4|1|1|0.5|1|1|1|1|8|1|0|0|5|3.5|5|-|1|1|1|1|0.5|-|-|moonEvidence:2e6582c4dbaa4d66b7b163ede4330f73b38733b76c48ae4225e1b1e2cd5ef393",
  "Qwen3.7Max": "0|0.4|1|1|0.4|0.4|1|1|0.5|0|0|1|1|1|1|0|0|5|3.5|5|-|1|1|0|0|0.5|-|-|moonEvidence:c56f650cb58643893ca925e307e7f130458b5ab9e27dded57236166e68d9fe2c",
  "Qwen3.8MaxV2": "0|0.4|1|0|0|0.4|0.5|0|0.5|0.5|0|1|1|1|1|0|0|5|5|5|-|0.5|1|0|0|0.5|-|-|moonEvidence:d6a0756bf20849ebe1f1e8fb0026d890d5494c5a23eaf02ce24d82dea637c375",
  "Qwen3.8Max-inQoder": "0|0.4|1|1|0.4|0.4|1|1|1|0|0|1|1|1|1|0|0|5|3.5|5|-|1|1|0|0|0.5|-|-|moonEvidence:b843ae1ae425a5c061f82a01007402399dbb58fa411c5fd1d01cffe43431312b",
  "Qwen3.8MaxV1-inQoder": "0|0.4|1|0|0|0.4|1|1|1|0|0|1|1|1|1|0|0|5|4|5|-|1|1|0|0|0.5|-|-|moonEvidence:5dc8a20f439c4dc9bc5c419b3562d47bd7ee1312f549ec45db0644bbf126d02b",
  "Qwen3.8Max(Max)V1": "0|0.4|1|0|0|0.4|1|1|0.5|0|0|1|1|1|1|0|0|5|5|5|-|0.5|1|1|1|0.5|-|-|moonEvidence:cca1abec096dde53b972caee4f03963b6032107b608e3c2bd1283cde9d7c1448",
  "Qwen3.8Max(Max)V2": "0|0.4|1|1|0.4|0|1|1|0.5|0.5|0|1|1|1|1|0|0|5|4.5|5|-|1|0.5|1|1|0.5|-|-|moonEvidence:acab9180ac29ffac966741c3af7449e11c18f4513436dfe0a2bc4f5fe1a3a99b",
  "Qwen3.8Max(Max)V3": "0|0.4|1|1|1|0.4|1|1|0.5|0.5|0|1|1|1|1|0|0|5|4.5|5|-|1|1|1|1|0.5|-|-|moonEvidence:9d0485163a874afc9232e6e14505f8d49d9657c4841928fe719545dd0c63c661",
  "Sonnet5Ultra": "0|0.4|1|1|0|0.4|1|1|1|1|1|0.5|1|6|1|0|0|5|3.5|5|-|1|0.5|1|0.5|0.5|-|-|moonEvidence:24130bc1b8ae8b25323874ee4a71f3cd856405c574f471ac08c3857aee1be8de",
  "Opus5Ultra-TasksAssignedByOpus5": "0|1|1|1|1|1|1|1|1|1|1|1|1|8|1|1|0|5|4|5|-|1|0.5|1|1|0.5|-|-|moonEvidence:475ff0846fca5075073c5fbac2f73547095051f559d1e1cf3e1295c6ff5c6c06",
  "DeepSeek-V4-Flash-0731-TasksAssignedByOpus5": "0|1|1|1|1|1|1|1|1|1|1|0.5|1|8|1|1|0|5|3.5|5|-|0.5|0.5|0.5|1|0.5|-|-|moonEvidence:8e8fcbc76c51d2a9d8494902bbbc0cf770c1abddfc4a024d5f00f6f3f7b33883",
  "DeepSeek-V4-Flash-0731-V2-TasksAssignedByOpus5": "0|0.4|1|1|1|1|1|1|1|1|1|0.5|0|8|1|1|0|2|3.5|5|-|1|0.5|1|0|0.5|L2|frame2428与drive2495各自申请下一帧；drive2497又启动frame，每次drive新增永久RAF链，待执行队列持续增长，核心模拟长程负载无界。|moonEvidence:6d36c1c9f53f553e98100d9cbeaf706416455e4a1386a4af150dfaa78ada02c8",
  "DeepSeek-V4-Flash-0731-V3-TasksAssignedByOpus5": "0|1|1|1|1|1|1|1|1|1|1|0.5|1|8|1|1|0|5|3|5|-|1|0.5|0.5|1|0.5|-|-|moonEvidence:a61dd78b145eaed95dfdae2a2acc9360c4a792bc20816ee41c766b9455f539e0",
  "DeepSeek-V4-Pro-0813-V1": "0|0.4|1|1|1|0.4|1|1|1|0.5|1|0|1|7|1|0|0|5|4.5|4.5|-|1|0.5|1|1|0.5|-|-|moonEvidence:b83d8340e8db81f587b04a28296499aaf0c69c3b7e9c99d1ac0350b867554152",
  "DeepSeekV4Pro0813(Max)V1-TasksAssignedByOpus5": "0|0.4|1|1|1|1|1|1|1|1|1|1|1|8|1|1|0|5|4|5|-|1|0.5|1|1|0.5|-|-|moonEvidence:6995892cba738c968d14f9583cface87ea13da4e8a6db1d0e5cb2f580b185b52",
  "DeepSeekV4Pro0813(Max)V2": "0|0.4|1|1|1|0.4|1|1|1|1|1|0.5|1|5|1|1|1|5|4|5|-|1|1|1|1|0.5|-|-|moonEvidence:ea86ae357e3a81e077deb6237827098c06cf2225bf6f7bda566aee0e23e8ca09",
  "DeepSeekV4Pro0813(Max)V2-TasksAssignedByOpus5": "0|0.4|1|1|1|1|1|1|1|1|1|0.5|1|8|1|1|0|5|4.5|5|-|1|0.5|1|1|0.5|-|-|moonEvidence:fcb2d3256d22691989a74ede2a76f4e35d93d8173f4c1d4e9f114b3b3a81b674",
  "DeepSeekProMax-TasksAssignedByOpus5": "0|0.4|1|1|1|1|1|1|1|1|1|0.5|1|8|1|1|0|5|3.5|5|-|0.5|0.5|1|0|0.5|-|-|moonEvidence:0ce2a5a52c0fdbe987f0b1a502075567f9dec07378ebb754a37b5f4f41dd6568",
  "GLM5.2Max-TasksAssignedByOpus5": "0|0.4|1|1|1|1|1|1|1|1|1|0.5|1|8|1|1|0|5|4|5|-|0.5|0.5|1|0|0.5|-|-|moonEvidence:960ae8a8ff4d221e294690c31a2070c6e39317e27e0756348e48e211f029623d",
  "GPT5.5xHigh-TasksAssignedByOpus5": "0|1|1|1|1|1|1|1|1|1|1|0.5|1|8|1|1|0|5|4|5|-|1|0.5|1|1|0.5|-|-|moonEvidence:d7f22781bc1686c8f126e956040b1e3b07db6e1be3786b3b50e2f6f55bb9332c",
  "GPT5.6Luna(Max)V1": "0|0.4|1|0.4|0|0.4|1|1|0.5|1|0|1|1|1|1|0|0|5|4|5|-|1|1|0.5|1|1|-|-|moonEvidence:1efcaedd414ad944f12ebf58a6f393eebbb473b9bbb5ad21c7c8e1b78a6dced4",
  "GPT5.6Luna(Max)V2": "0|0.4|1|0.4|1|0.4|1|1|0.5|0|0|0.5|1|1|1|0|1|5|4|5|-|1|1|1|0|0.5|-|-|moonEvidence:2ebef5fdde6449e41d5911203a116144df0d9ca97cbb7cd070a1be92c4328782",
  "GPT5.6LunaMax-TasksAssignedByOpus5": "0|0.4|1|1|1|0.4|1|1|1|1|1|1|1|8|1|1|0|5|4|5|-|1|1|1|0|0.5|-|-|moonEvidence:3324a568c0fa14623e9bb7fa1812dfe7c575766666e199378df8a09f6d5232c6",
  "GPT5.6SolUltra-TasksAssignedByOpus5": "0|1|1|1|1|1|1|1|1|1|1|1|1|8|1|1|0|5|4|5|-|1|0.5|1|1|0.5|-|-|moonEvidence:cad94785573c7e8f2357b85a3976e0e6159ced2336f99506bfd0534165996ff1",
  "GPT5.6TerraUltra-TasksAssignedByOpus5": "0|1|0.4|1|1|1|1|1|1|1|1|1|1|8|1|1|0|5|4|5|-|1|0.5|1|1|0.5|-|-|moonEvidence:98776cccf088065a074fa44284e7ecd48c286c5a0f650df713805a0e5b1693a9",
  "GPT5.6Sol(Max)V1-TasksAssignedByOpus5": "0|1|1|1|1|1|1|1|1|1|1|1|1|8|1|1|0|5|4|5|-|1|0.5|1|1|0.5|-|-|moonEvidence:edd7677aa0d00eda75f8d38a1fae29b054c633c46bd09c6c23af35acaa2a2f50",
  "GPT5.6Sol(xhigh)V1-TasksAssignedByOpus5": "0|1|1|1|1|1|1|1|1|1|1|1|1|8|1|1|0|5|3.5|5|-|1|0.5|1|1|0.5|-|-|moonEvidence:6fb77dce2fe6f8f0218fd287672b3f7d646c1eb5eb803c8250fe1208bde16746",
  "GPT5.6Sol(high)V1-TasksAssignedByOpus5": "0|0.4|1|1|1|0.4|1|1|1|1|1|1|1|8|1|1|0|3|4|5|-|0.5|0.5|1|1|0.5|L2|选择月球后 updateInfo 读取不存在的 orbit.a 抛出 TypeError，随后的周期信息更新使 requestAnimationFrame 主循环停止。|moonEvidence:63187f1ee876c32c9302407b55ac7e6123443b96e7197586162e398b448edcf9",
  "Gemini3.1Pro-TasksAssignedByOpus5": "0|1|0|1|1|0|1|1|1|1|1|0|0.5|0|0|0|0|5|4|5|-|1|0.5|1|1|0.5|-|-|moonEvidence:4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945",
  "Gemini3.5Flash-TasksAssignedByOpus5": "0|1|1|0.4|1|0|1|1|1|1|1|0.5|1|8|1|1|0|5|3|4.5|-|1|0.5|1|1|0.5|-|-|moonEvidence:f279337564fca6251dc8877683dc34aa0d22a099fe8dc25158fec7df7bb26295",
  "Gemini3.6Flash(high)V0": "0|0.4|0|1|0.4|0|0.5|0|0|0|0|1|1|1|1|0|0|5|0|5|-|1|0.5|1|0.5|0.5|-|-|moonEvidence:fc5ee20ad5416ebf7f34031eea6aaab2327a0f3b11ffa5801133af1b5f1c8cef",
  "Gemini3.6Flash-TasksAssignedByOpus5": "0|0.4|1|0|1|1|1|1|1|1|1|0.5|1|8|1|1|0|5|3.5|5|-|0.5|0.5|1|1|0.5|-|-|moonEvidence:71449b70f5e7d0a9be15d19429eee94c5d8f7f62a2cfffd4cb6558a27ff3e947",
  "Gemini3.7Flash(high)V1": "0|0.4|1|1|0.4|0.4|1|0|0.5|0.5|0|0.5|1|1|1|0|0|5|4|4|-|1|0.5|1|1|0.5|-|-|moonEvidence:4762c9e54891b6ca974f6eda7fdf33806a7d31d9a347e24ad9487ba77a2e5155",
  "Gemini3.7Flash(high)V1-TasksAssignedByOpus5": "0|1|1|1|1|1|1|1|1|1|1|0.5|1|8|1|1|0|5|3.5|5|-|1|0.5|1|1|0.5|-|-|moonEvidence:3a9586a0d5540ae0998a078aad25d39c44d9d6cc5dadf0f046f8c43725355934",
  "Grok4.6(xhigh)V1-TasksAssignedByOpus5": "0|1|1|1|1|1|1|1|1|1|1|0.5|1|8|1|1|0|5|3.5|5|-|1|0.5|1|1|0.5|-|-|moonEvidence:3cd0f0ccd6131012055880606ac9bded522833b7b2712c8d1f64fc37ef813b1e",
  "Hy3-TasksAssignedByOpus5": "0|0.4|1|1|1|1|1|1|1|1|1|0|1|8|1|1|0|5|3.5|4|-|0.5|0.5|0.5|0|0.5|-|-|moonEvidence:92f54b9cc0576d189639509e6cfcee57272a9a1b31ff6d0764a418bda9bef287",
  "KimiK3Max-TasksAssignedByOpus5": "0|1|1|1|1|1|1|1|1|1|1|1|1|8|1|1|0|5|4|4.5|-|1|0.5|1|1|1|-|-|moonEvidence:95815a544e653d9706c40af962d77e8b69c648abd0510ce078866179fefde513",
  "KimiK3(Max)V2-TasksAssignedByOpus5": "0|1|1|1|1|1|1|1|1|1|1|0.5|1|8|1|1|0|5|4|5|-|1|0.5|1|1|1|-|-|moonEvidence:bea71e1bdea6af38995cb7d3a7ad19bdac0615b56fadb9ac3b87dfc5c086b851",
  "LongCat2.0-TasksAssignedByOpus5": "0|0.4|1|0.4|1|0.4|1|1|1|1|1|0.5|1|8|1|1|0|5|3.5|4|-|0.5|0.5|1|0|0.5|-|-|moonEvidence:fe61f19323d6c2113a27ec6c22f4570d6747565c67f636bf6b3b2f40440654a5",
  "MiniMaxM3-TasksAssignedByOpus5": "0|0.4|1|1|1|0.4|1|1|1|1|1|0|1|8|1|1|0|0|4|5|-|0.5|0.5|0.5|1|0.5|L1|所有非太阳主实体uSunDir从{x,y,z}对象以[0..2]读取，实际上传全NaN；主行星位置为原AU且太阳半径4.6，Earth等内行星位于太阳内部，核心画布物理/照明不可用。|moonEvidence:eff57319fc111ea6dce91cef922fbb843bb8f36031b246d5fa7c59d7a99d2b69",
  "MiniMaxM3(high)V2-TasksAssignedByOpus5": "0|0.4|1|0.4|1|0.4|0.5|1|1|0|1|0.5|0|8|1|1|0|0|3.5|4|-|1|0.5|0.5|0|0.5|L1|postQuad把packed vec3位置按size2读取，final主画布三角形布局错误；逐轴dispR钳掉所有负坐标、阳光方向固定零，核心主视图失败。|moonEvidence:b4f9a8dcb2c1b82292f5d38c1acf44bd75e7eacffba6d795c379117328c65b11",
  "Opus4.8Ultra-TasksAssignedByOpus5": "0|1|1|1|1|1|1|1|1|1|1|1|1|8|1|1|0|5|4.5|5|-|1|1|1|1|0.5|-|-|moonEvidence:03d6c3575f15a4726d837928e555dcffc96618f626551c6993fd157036461166",
  "Qwen3.8Max-TasksAssignedByOpus5": "0|0.4|1|1|1|1|1|1|1|1|0|0|1|8|1|1|0|5|3.5|4.5|-|0.5|0.5|1|1|0.5|-|-|moonEvidence:fda8ff1f9bd2a0cc67357184db276c4298c6e6fd1a8effefdae44f99c0a0882e",
  "Qwen3.8MaxV2-TasksAssignedByOpus5": "0|1|1|1|1|1|1|1|1|1|1|0.5|1|8|1|1|0|3|3.5|5|-|1|0.5|1|1|0.5|L2|空白画布点击1389–1404保留best=-1却调用focusOn(-1)，1304把planetRadii[-1]算入camDistGoal得到NaN，随后相机/VP矩阵失效；实测650ms后dist/goalNaN且VP非finite，RAF仍运行。|moonEvidence:e6e74d2963cc3d92dabad606755e267766c815d333c1686850a5945827041000",
  "Qwen3.8Max(Max)V1-TasksAssignedByOpus5": "0|0.4|1|1|1|1|1|1|1|1|1|0.5|1|8|1|1|0|5|4.5|5|-|1|1|1|1|1|-|-|moonEvidence:46947fb8052bbfe5a5b7bcb3dfbd943ddf9c47e3fab5173daa634fffaf7821f3",
  "Sonnet5Ultra-TasksAssignedByOpus5": "0|1|1|1|1|1|1|1|1|1|1|1|1|8|1|1|0|5|4|5|-|1|0.5|1|1|0.5|-|-|moonEvidence:742190aea181b7d835654a3aaa173fc82a0db000278ecf199ae004d06a6f1dc6",
  "MuseSpark1.3Contributor(xhigh)V1": "0|0.4|1|1|1|0.4|1|1|0.5|1|1|1|1|12|1|1|0|5|3.5|4.5|-|1|0.5|1|1|0.5|-|-|moonEvidence:a852b080716da3043cc89c2d436767a9d747804988c3223d2057ea80a1a154c0",
  "MuseSpark1.3Contributor(xhigh)V1-TasksAssignedByOpus5": "0|0.4|1|1|1|1|1|1|1|1|1|1|1|8|1|1|0|4|4|3.5|-|1|0.5|1|0|0.5|-|-|moonEvidence:ec434fb4af100eb8332d07709d413243de942ac85966a5cf118eb1adf729fb2e",
  "Gemini3.8Flash(high)V1": "0|0.4|1|1|0.4|0.4|1|0|0.5|0|0|1|1|1|1|0|0|5|4|4|-|0.5|0.5|0.5|0.5|0.5|-|-|moonEvidence:17d4cffccab228cb0f063d5475575b59f1032bba267db4059439dfbb4c09c79f",
  "Gemini3.8Flash(high)V1-TasksAssignedByOpus5": "0|1|1|1|1|1|1|1|1|1|1|0.5|1|8|1|1|0|5|4.5|4|-|0.5|0.5|1|1|1|-|-|moonEvidence:12d53f1a7f59801e869bebb22ee927c6cf70be9339f34c6a0ebf8e1777ac93ff",
  "Gemini3.8Flash(high)V2": "0|0.4|1|1|1|0.4|1|0.5|1|1|0.5|1|1|8|1|1|0|5|4|4.5|-|1|0.5|1|0.5|0.5|-|-|moonEvidence:8875ad714e7c568e07ee10b90a68ab689edacf482c3c0d731177e8540f2844d9",
  "Gemini3.8Flash(high)V2-TasksAssignedByOpus5": "0|1|1|0.4|1|1|1|1|1|1|1|1|1|8|1|1|0|5|4|3.5|-|0.5|0.5|1|1|1|-|-|moonEvidence:e53d1d4d3fadbb6b3f82d1112282dd5628c39d41a71b4362a809de86774763af",
  "MuseSpark1.3Contributor(xhigh)V2": "0|0.4|0.4|1|1|0.4|1|1|1|0.5|1|1|1|6|1|1|0|5|3.5|4.5|-|1|0.5|1|1|0.5|-|-|moonEvidence:c10459cfec2789315de472fe9c64c8622ceff80bfa6046b4068c3034bee902da",
  "MuseSpark1.3Contributor(xhigh)V2-TasksAssignedByOpus5": "0|0.4|1|1|1|1|1|1|1|1|1|0.5|1|8|1|1|0|5|4|4|-|0.5|0.5|1|1|1|-|-|moonEvidence:4134c2287d2f9f5e50aec10146284e622154e25b2159971907f870c290f6da52",
  "OmenAlpha(Max)V1": "0|1|1|1|1|0.4|1|1|1|1|1|1|1|7|1|1|0|3|4.5|5|-|1|0.5|1|0.5|0.5|L2|看门狗在900ms阈值后直调自调度frame而不取消既有rAF，叠合同timestamp的dt=0回退0.016，致正常前台启动慢于900ms或1350ms短主线程停顿后永久残留多条rAF链（独立复现2链持续1.953倍速，历史实测4链持续3.721倍速），属持续核心时间正确性故障（L2）。|moonEvidence:5535414d7014b5b04bc72ac1ee26cb18e573f977d83fcd099e93d855d1183bcc",
  "OmenAlpha(Max)V1-TasksAssignedByOpus5": "0|1|1|1|1|1|1|1|1|1|1|1|1|8|1|1|0|5|4|5|-|1|1|1|1|0.5|-|-|moonEvidence:e3763c07a2cdb96a974e72416cdf41eff22c778bc7b9660e49fff4e1db1fc534",
  "GPT6Astra(Light)V1-TasksAssignedByOpus5": "0|1|1|1|1|1|1|1|1|1|1|1|1|8|1|1|0|5|5|5|-|1|0.5|1|1|1|-|-|moonEvidence:423537b684afaefadccdeed77ff221287e2dde0e7d022221e211d998150e20ab",
  "Opus5(Low)V1-TasksAssignedByOpus5": "0|1|1|1|1|1|1|1|1|1|1|0.5|1|8|1|1|0|5|4|5|-|1|0.5|1|1|0.5|-|-|moonEvidence:b8532c7209cbeed433d383806afcf9d632b7879fa5e656a241227fa64a7f3897",
  "GPT6Astra(Ultra)V1": "0|1|1|1|1|0.4|1|1|1|1|1|1|1|7|1|1|3|5|5|5|-|1|1|1|1|0.5|-|-|moonEvidence:792f87626077c1619800111fcf86e19b4ade75e688d3638bdbb6fbcec6b6ced1",
  "GPT6Astra(Max)V1": "0|1|1|1|1|0.4|1|1|1|1|1|1|1|1|1|0|0|5|5|5|-|1|0.5|1|1|0.5|-|-|moonEvidence:233da41ceb951712ba936689c949475b0e5288129be743db64da968a19ba5b6d",
  "GPT6Astra(xhigh)V1": "0|1|1|1|1|0.4|1|1|1|1|1|1|1|1|1|0|0|5|5|5|-|1|0.5|1|1|0.5|-|-|moonEvidence:4ffe27a1d1af969672bab531f32cab45126b8ce9fcee3a9a6c3dad1a9aaee982",
  "DeepSeekV4.1Flash0910(Max)V1": "0|0.4|1|1|1|0.4|1|1|1|1|1|0.5|1|15|1|0|0|5|4|4|-|1|0.5|1|0.5|0.5|-|-|moonEvidence:ab10b2356bf55f268c3069a8dd79397aba90fd7bad9d432648e3efd8771a453f",
  "DeepSeekV4.1Flash0910(Max)V1-TasksAssignedByOpus5": "0|1|1|1|1|1|1|1|1|1|1|0.5|1|8|1|1|0|5|4|5|-|1|0.5|1|1|1|-|-|moonEvidence:37b49cb569133790ba1e0b0ee5969b577d6cbdec682a70e61cb7c103225187ed",
  "MiMoXProPreview(Unknown)V1": "0|0.4|1|1|1|0.4|1|1|1|1|1|1|1|1|1|0|0|5|4|3.5|-|1|1|0.5|0.5|0.5|-|-|moonEvidence:1c8054ff947468977816555cd832cc8e24c3438c2bcc0a708abbb2f30273e040",
  "MiMoXProPreview(Unknown)V1-TasksAssignedByOpus5": "0|0.4|1|1|1|1|1|1|1|1|1|0|1|8|1|1|0|5|4|5|-|1|0.5|1|1|1|-|-|moonEvidence:07a61bc19956a3dda27546644a4bf9a69179093be8adcda8b8ae3d50dcddb355",
  "Step5Preview(high)V1": "0|0.4|1|1|1|0.4|1|1|1|1|1|0.5|1|12|1|1|0|3|3.5|3.5|-|1|1|1|1|0.5|L2|选择卫星后逐帧异常阻断最终绘制，核心观察功能失效。|moonEvidence:e3d0754abbdf02c05887e906aa147f43e23b09ea060aa4753022e839fcdc1fc9",
  "Step5Preview(high)V1-TasksAssignedByOpus5": "0|1|1|1|1|1|1|1|1|1|1|1|1|8|1|1|0|5|3|2|-|1|0.5|1|0|0.5|L2|最终全屏合成buffer的非交错布局与16byte交错步长不一致，clip顶点及UV配对错误，整体核心画面合成失效；仅归integrity2，不重复扣runtime、focus或卫星NaN。|moonEvidence:2390290be82919514b028345e93ab659f1d806accfbedcad6122f6e994c28e6d",
  "MiMo2.6Flash(Unknown)V1": "0|0.4|1|1|0.4|0.4|1|1|1|1|1|1|1|1|1|0|0|5|4|5|-|1|1|1|1|0.5|-|-|moonEvidence:c8c6d57ccc11e466ef0619043e3fa6cd9f9dee58a8decdf10202717a83019b25",
  "MiMo2.6Flash(Unknown)V1-TasksAssignedByOpus5": "0|1|1|1|1|1|1|1|1|1|1|1|1|8|1|1|0|3|4|4|-|0.5|0.5|0.5|1|1|-|-|moonEvidence:7dbf9cec7dcae623c9e624d75da7a1de434bf99ac505f9f30d009783ed3a4fa8",
  "MiMo2.6Pro(Unknown)V1": "0|0.4|1|1|1|0.4|1|1|1|1|1|1|1|6|1|0|0|5|3.5|5|-|0.5|0.5|0.5|1|0.5|-|-|moonEvidence:a80cc13dcb01708ec40e5404b0c25ecfe930842fae7e415f40699853a4efc9e9",
  "MiMo2.6Pro(Unknown)V1-TasksAssignedByOpus5": "0|0.4|1|1|1|1|1|1|1|1|1|1|1|8|1|1|0|5|5|3.5|-|1|0.5|1|1|1|-|-|moonEvidence:a19a4f22f2d2aabc485e5b3afe1550e4006f0aadecc5126c439eacfd9405f9b5",
  "Grok4.7(xhigh)V1": "0|1|1|1|1|0.4|1|1|1|1|1|1|1|13|1|1|1|5|4.5|5|-|1|0.5|1|0.5|0.5|-|-|moonEvidence:c54db812c50006101ef808dad400281ef049296bf3e3e42b671a73bc33c1fd98",
  "Grok4.7(xhigh)V1-TasksAssignedByOpus5": "0|1|1|1|1|1|1|1|1|1|1|1|1|8|1|1|0|5|5|5|-|1|0.5|1|1|1|-|-|moonEvidence:0aa231e6bdc1773287c829ed9ea077ea591c871ed6773fbdf34cafbd6e263c98",
  "Opus5.5(Max)V1": "0|1|1|1|1|1|1|1|1|1|1|1|1|31|1|1|17|5|5|5|-|1|1|1|1|1|-|-",
  "MiniMaxM3.1FlashPreview(Max)V1": "0|1|0.4|1|1|0.4|1|1|1|1|1|0.5|1|20|1|0|0|4|3|3.5|-|1|1|0.5|1|0.5|-|-|moonEvidence:1307a158d92e699dbd5e4cfeb28f9516a133149a73ac45a2c29373f504cecd06",
  "MiniMaxM3.1FlashPreview(Max)V1-TasksAssignedByOpus5": "0|0.4|1|1|1|1|1|1|1|1|1|0.5|1|8|1|1|0|5|4.5|5|-|1|0.5|1|1|1|-|-|moonEvidence:1b3ebc6ef9180e0d33492d2b5d146bc7121ec75d04f1c432914634631e10796d",
  "GPT6.1Sol(Ultra)V1": "0|1|1|1|1|1|1|1|1|1|1|0.5|1|13|1|1|0|5|5|5|-|1|1|1|1|0.5|-|-|moonEvidence:3c459299ebcd18402019a5bf0a588c23e58bf11cc9ffe74685818adb550edaaa",
  "DeepSeekV4.1Flash1017(Max)V1": "0|1|1|1|1|0.4|1|1|1|1|1|0.5|1|15|1|0|0|5|4|5|-|1|0.5|1|0.5|0.5|-|-|moonEvidence:5df1dfa02c456457ce447c936f8ee0622a3fb99f6a1b62162408b9c0ce7e03fd",
  "DeepSeekV4.1Flash1017(Max)V1-TasksAssignedByOpus5": "0|0.4|1|1|1|1|1|1|1|1|1|1|1|8|1|1|0|5|4.5|4.5|-|1|1|1|1|1|-|-|moonEvidence:28b7f8e5bf75378371a6b1e835bcdb82e46ba3b939f233a452a0b75fc0bdc0fe"
};

const auditFingerprint = score => [
  score.reference ? 1 : 0,
  ...['rings', 'belt', 'bloom', 'aces', 'atmo'].map(key => score.featureMap[key]),
  ...['geometry', 'kepler', 'elements', 'orientation', 'epoch'].map(key => score.orbitModel[key]),
  ...['pathFit', 'stability'].map(key => score.orbitRuntime[key]),
  score.moons, score.hasEarthMoon ? 1 : 0, score.halley ? 1 : 0, score.otherComets,
  ...['runtime', 'data', 'integrity'].map(key => score.correctness[key]),
  score.visualBase ?? '-',
  ...['drag', 'zoom', 'focus', 'follow', 'pauseReset'].map(key => score.interaction[key]),
  score.fatal ?? '-', score.fatalReason ?? '-',
].join('|') + (Array.isArray(score.moonEvidence) ? '|moonEvidence:' + digest(score.moonEvidence) : '');

check(Array.isArray(WORKS) && WORKS.length === 198, `WORKS count must be 198, got ${WORKS?.length}`);
check(Object.keys(SCORES).length === 198, `SCORES count must be 198, got ${Object.keys(SCORES).length}`);
check(new Set(WORKS.map(w => w.id)).size === 198, 'WORKS IDs must be unique');
check(new Set(Object.keys(SCORES)).size === 198, 'SCORES IDs must be unique');
const workIds = [...WORKS.map(w => w.id)].sort();
const scoreIds = Object.keys(SCORES).sort();
check(JSON.stringify(workIds) === JSON.stringify(scoreIds), 'WORKS/SCORES IDs have missing or extra entries');
check(JSON.stringify(workIds) === JSON.stringify(Object.keys(CANONICAL_NAMES).sort()), 'Canonical-name ledger does not cover exactly the WORKS IDs');
check(JSON.stringify(workIds) === JSON.stringify(Object.keys(EXPECTED_EXACT).sort()), 'Expected-score ledger does not cover exactly the WORKS IDs');
check(JSON.stringify(workIds) === JSON.stringify(Object.keys(EXPECTED_AUDIT_FINGERPRINT).sort()), 'Audit fingerprint ledger does not cover exactly the WORKS IDs');
check(JSON.stringify(workIds) === JSON.stringify(Object.keys(WORK_CREATION_DATES).sort()), 'Creation-date ledger must cover exactly the WORKS IDs');
for (const work of WORKS) {
  const date = WORK_CREATION_DATES[work.id];
  check(/^\d{6}$/.test(date) && work.model.endsWith(` (${date})`), `${work.id}: model name must end with its YYMMDD filesystem creation date`);
  check(stripCreationDate(work.model) === CANONICAL_NAMES[work.id], `${work.id}: dated model name must preserve its canonical base name`);
}
const renamedUltraIds = {
  Claude: ['Opus5Ultra-TasksAssignedByOpus5', 'Opus5Ultra-WebGL2', 'Opus4.8Ultra-TasksAssignedByOpus5', 'Sonnet5Ultra', 'Sonnet5Ultra-TasksAssignedByOpus5'],
  GPT: [ASTRA63_ULTRA_A, ...TERRA61_IDS, 'GPT5.6SolUltra-TasksAssignedByOpus5', 'GPT5.6SolUltra-WebGL2', 'GPT5.6SolUltra', 'GPT5.6TerraUltra-Three', 'GPT5.6TerraUltra-TasksAssignedByOpus5', 'GPT6Astra(Ultra)V1', 'GPT6.1Sol(Ultra)V1', SOL61_SPEC_ID],
};
const renamedHaikuIds = ['Haiku5.5(Ultracode)V1', 'Haiku5.5(Ultracode)V1-TasksAssignedByOpus5'];
check(WORKS.every(work => !/^(?:Claude |GPT-).*\(Ultra\)/.test(work.model)), 'WORKS must no longer display the standalone Claude/GPT Ultra name');
for (const [family, ids] of Object.entries(renamedUltraIds)) {
  const effort = family === 'Claude' ? '(Ultracode·xhigh)' : '(Ultra·Max)';
  const expectedIds = family === 'Claude' ? [...ids, ...renamedHaikuIds, OPUS56_A] : ids;
  const actualIds = WORKS.filter(work => work.model.startsWith(family === 'Claude' ? 'Claude ' : 'GPT-') && work.model.includes(effort)).map(work => work.id).sort();
  check(JSON.stringify(actualIds) === JSON.stringify([...expectedIds].sort()), family + ': display-only rename must cover exactly ' + expectedIds.length + ' records' + (family === 'Claude' ? ' (five former Ultra, two Haiku and Opus 5.6)' : ''));
  for (const id of expectedIds) {
    const work = WORKS.find(work => work.id === id);
    check(work.file === `models/${id}.html` && work.shot === `assets/shots/${id}.jpg` && Object.hasOwn(SCORES, id), id + ': renamed display must preserve its original source, screenshot, and score key');
  }
}
check(JSON.stringify(WORKS.filter(work => /^Claude Haiku 5\.5 \(Ultracode·xhigh\)/.test(work.model)).map(work => work.id).sort()) === JSON.stringify([...renamedHaikuIds].sort()), 'The two existing Haiku records must use Ultracode·xhigh while preserving their original IDs');
check(WORK_CREATION_DATES['DeepSeekV4Pro0813(Max)V2'] === '260814' && WORK_CREATION_DATES['DeepSeekV4Pro0813(Max)V2-TasksAssignedByOpus5'] === '260814', 'DeepSeek V4 Pro 0813 #2 must use its actual 260814 filesystem creation date');
check(WORKS.filter(w => w.group === 'A').length === 117, 'Group A must contain all 117 one-line entries');
check(WORKS.filter(w => w.group === 'B').length === 81, 'Group B must include all 81 detailed-spec works');
const newlyArchivedIds = ['Opus5(Max)V1', 'MiniMax_M3_thinking-1', 'MiniMaxM3-TasksAssignedByOpus5', 'MiniMaxM3(high)V2-TasksAssignedByOpus5'];
const newlyArchivedDocIds = ['Opus5Ultra-TasksAssignedByOpus5', 'Opus5(Low)V1-TasksAssignedByOpus5', 'Gemini3.1Pro-TasksAssignedByOpus5'];
const restoredIds = new Set(['KimiK3(Max)V3']);
const archiveBaselineIds = [
  ...newlyArchivedIds,
  ...newlyArchivedDocIds,
  "GPT5.6Sol(high)V1",
  "GPT5.6Luna(Max)V1",
  "GPT5.6Luna(Max)V2",
  "GPT5.6LunaMax-TasksAssignedByOpus5",
  "GPT5.6Sol(Max)V1",
  "GPT5.6SolUltra-TasksAssignedByOpus5",
  "GPT5.6Sol(Max)V1-TasksAssignedByOpus5",
  "GPT5.6Sol(xhigh)V1-TasksAssignedByOpus5",
  "GPT5.6Sol(high)V1-TasksAssignedByOpus5",
  "GPT5.6Sol(Medium)V1",
  "GPT5.6Sol(Medium)V1-TasksAssignedByOpus5",
  "GPT5.6Sol(Light)V1",
  "GPT5.6Sol(Light)V1-TasksAssignedByOpus5",
  "GPT5.6SolUltra-WebGL2",
  "GPT5.6Sol(xhigh)V1",
  "GPT5.6Sol(xhigh)V2",
  "GPT5.6Sol(xhigh)V3",
  "GPT5.6TerraUltra-Three",
  "GPT5.6TerraUltra-TasksAssignedByOpus5",
  "Sonnet5Ultra",
  "Sonnet5Ultra-TasksAssignedByOpus5",

  "GPT5.5xHigh-TasksAssignedByOpus5",
  "GPT_5_5_xhigh",
  "Gemini3.6Flash(high)V0",
  "Gemini3.6Flash-TasksAssignedByOpus5",
  "Gemini3.7Flash(high)V1",
  "Gemini3.7Flash(high)V1-TasksAssignedByOpus5",
  "Grok4.6(xhigh)V1",
  "Grok4.6(xhigh)V1-TasksAssignedByOpus5",
  "LongCat2.0-TasksAssignedByOpus5",
  "LongCat2.0",
  "Mimo_2_5_Pro_high-1",
  "Opus_4_8_Max",
  "Opus4.8Ultra-TasksAssignedByOpus5",

  'OmenAlpha(Max)V1',
  'OmenAlpha(Max)V1-TasksAssignedByOpus5',
  'DeepSeek-V4-Flash-0731',
  'DeepSeek-V4-Flash-0731-TasksAssignedByOpus5',
  'DeepSeek-V4-Flash-0731-V2-TasksAssignedByOpus5',
  'DeepSeek-V4-Flash-0731-V3-TasksAssignedByOpus5',

  'Qwen3.8Max-TasksAssignedByOpus5',
  'Qwen3.8MaxV2-TasksAssignedByOpus5',
  'Qwen3.8MaxV2',
  'Qwen3.8Max-inQoder',
  'Qwen3.8MaxV1-inQoder',
  'DeepSeekProMax-TasksAssignedByOpus5',
  'DeepSeek_V4_Pro_high-1',
  'DeepSeek_V4_Pro_high-2',
  'DeepSeek_V4_Pro_high-3',
  'GPT5.6SolUltra',
  'KimiK3(Max)V3',
  'GLM_5_1_high-1',
  'Grok4.5',
  'Hy3',
  'Hy3-TasksAssignedByOpus5',
  'GLM5.2Max',
  'GLM5.2Max-TasksAssignedByOpus5',
  'Qwen3.7Max',
  'Gemini_3_5_flash_high',
  'Gemini3.5Flash-TasksAssignedByOpus5',
].sort();
const retiredDeepSeek0910Ids = new Set(["DeepSeekV4.1Flash0910(Max)V1","DeepSeekV4.1Flash0910(Max)V1-TasksAssignedByOpus5"]);
const RETIRED_AFTER_REVIEW = new Set([
  N27_A, N27_A2, N27_A3, N27_B,
  "Hy4flash(high)V1",
  "Hy4flash(high)V1-TasksAssignedByOpus5",
  "Opus5.5(Max)V1",
  "ClaudeOpus5.5(high)V1",
  "Sonnet5.5(Max)V1",
  "ClaudeSonnet5.5(high)V1",
  "GLM5.3(Max)V1",
  "GLM5.3(Max)V2",
  "GLM5.3(Max)V3",
  "GLM5.3(Max)V1-TasksAssignedByOpus5",
  "GLM5.3(Max)V2-TasksAssignedByOpus5",
  "DeepSeek-V4-Pro-0813-V1",
  "DeepSeekV4Pro0813(Max)V2",
  "DeepSeekV4Pro0813(Max)V1-TasksAssignedByOpus5",
  "DeepSeekV4Pro0813(Max)V2-TasksAssignedByOpus5"
]);
const expectedHiddenIds = [...RETIRED_AFTER_REVIEW, ...archiveBaselineIds.filter(id => !restoredIds.has(id)), ...retiredDeepSeek0910Ids, ...RETIRED_MINIMAX_PREVIEW_IDS, ...RETIRED_HY4_PREVIEW_IDS, ...RETIRED_KIMIK3_IDS, ...RETIRED_SOLAR_261118_IDS, ...MINIMAX_FLASH_IDS, ...RETIRED_ASTRA_IDS, ...RETIRED_SOL61_IDS, ...RETIRED_ARGON_MUSE_MIMO_IDS, ...RETIRED_FLASH1017_IDS].sort();
check(JSON.stringify([...HIDDEN_WORK_IDS].sort()) === JSON.stringify(expectedHiddenIds), 'The offline-work set must include all explicitly retired records');
const visibleWorks = SITE.visibleWorks();
const archivedWorks = SITE.archivedWorks();
const isArchiveV41 = score => score.reviewedAt === '2026-12-23' && score.reviewVersion === 'V4.1-20261223';
// Lock the reviewed evidence alongside the immutable programs and screenshots.
// Archived one-line scores use the December V4.1 review.
const protectedScoreDigests = {
  "Opus5(Max)V1": "d36d6f24042829253f25339092f9fb75d862d26c59099490139107a2cae831b6",
  "Fable5.1(Max)V1": "89e75a15253ce020ee8504dc5ef58c51fad5e242bb6eae40da8625c39e9ed504",
  "Opus5Ultra-WebGL2": "46fcdf5211d9c6477035e0f396dc0af61f3935eda1e5c23a28a446b96ebcde39",
  "Opus5.5(Max)V1": "2b6f32858b8ff4bc3e8bf85d8a9ec93f014911c231d56655acc9368454aff20c"
};
for (const [id, expected] of Object.entries(protectedScoreDigests))
  check(digest(SCORES[id]) === expected, id + ': reviewed scoring evidence must remain untouched');
for (const id of restoredIds) check(archiveBaselineIds.includes(id), id + ': retain the historical restoration ledger before the later explicit retirement');
// Completed source, task-attribution and runtime reviews; each record retains its own review date.
const currentReviewIds = new Set([
  ...[...RECENT_SOLAR_IDS].filter(id => !RETIRED_AFTER_REVIEW.has(id) && !FIRST_RATED_V41.has(id) && !RETIRED_ARGON_MUSE_MIMO_IDS.has(id)),
  "GPT6.2Sol(Max)V1",
  "GPT6.2Sol(Max)V1-TasksAssignedByOpus5",
  ...HY4_IDS,
  "Qwen4Max(xhigh)V1",
  "Fable5.2(Low)V1-TasksAssignedByOpus5",
  "GPT6.1Terra(Ultra)V1",
  "GPT6.1Terra(Ultra)V2",
  "GPT6.1Terra(Ultra)V1-TasksAssignedByOpus5",
  "KimiK3.1Pro(Max)V1",
  "KimiK3.1Pro(Max)V1-TasksAssignedByOpus5",
  "GLM5.3Flash(Max)V2",
  "GLM5.3Flash(Max)V2-TasksAssignedByOpus5",
  "GLM5.3Flash(Max)V1",
  "GLM5.3Flash(Max)V1-TasksAssignedByOpus5",
  "MiMo2.6Flash(Unknown)V1",
  "MiMo2.6Flash(Unknown)V1-TasksAssignedByOpus5",
  "MiMo2.6Pro(Unknown)V1",
  "MiMo2.6Pro(Unknown)V1-TasksAssignedByOpus5",
  "Grok4.7(xhigh)V1",
  "Grok4.7(xhigh)V1-TasksAssignedByOpus5",
  "GPT6Luna(Max)V1",
  "GPT6Luna(Max)V1-TasksAssignedByOpus5",
  "Haiku5.5(Ultracode)V1",
  "Haiku5.5(Ultracode)V1-TasksAssignedByOpus5",
  "Haiku5.5(Ultracode·Max)V1",
  "Haiku5.5(Ultracode·Max)V1-TasksAssignedByOpus5",
]);
const currentSpecReviewIds = new Set([
  OPUS56_LOW_B,
  KIMI32_B,
  HELIUM_B,
  N28_B,
  FLASH1214_B,
  ASTRA63_LIGHT_ID,
  "GPT6.2Sol(Max)V1-TasksAssignedByOpus5",
  "Hy4(high)V1-TasksAssignedByOpus5",
  "Fable5.2(Low)V1-TasksAssignedByOpus5",
  "GPT6.1Terra(Ultra)V1-TasksAssignedByOpus5",
  "KimiK3.1Pro(Max)V1-TasksAssignedByOpus5",
  "GLM5.3Flash(Max)V2-TasksAssignedByOpus5",
  "GLM5.3Flash(Max)V1-TasksAssignedByOpus5",
  "MiMo2.6Flash(Unknown)V1-TasksAssignedByOpus5",
  "MiMo2.6Pro(Unknown)V1-TasksAssignedByOpus5",
  "Grok4.7(xhigh)V1-TasksAssignedByOpus5",
  "GPT6Luna(Max)V1-TasksAssignedByOpus5",
  "Haiku5.5(Ultracode)V1-TasksAssignedByOpus5",
  "Haiku5.5(Ultracode·Max)V1-TasksAssignedByOpus5",
  HY41_B, CARBON_B, NEON_B,
]);
const originalWorks = WORKS.filter(work => !FIRST_RATED_V41.has(work.id) && !RECENT_SOLAR_IDS.has(work.id) && !GPT62_SOLAR_IDS.has(work.id) && !SOLAR261116_IDS.has(work.id) && !FABLE52_IDS.has(work.id) && !HY4_IDS.has(work.id) && !TERRA61_IDS.has(work.id) && !KIMI31_PRO_IDS.has(work.id) && !MINIMAX_FLASH_IDS.has(work.id) && !["DeepSeekV4.1Flash1017(Max)V2","DeepSeekV4.1Flash1017(Max)V2-TasksAssignedByOpus5"].includes(work.id));
const originalAssets = originalWorks.flatMap(work => [work.file, work.shot]).sort()
  .map(path => ({path, sha256: createHash('sha256').update(fs.readFileSync(asset(path))).digest('hex')}));
check(originalAssets.length === 278 && digest(originalAssets) === '65c0d06a691930614fb636b9737294a20a13a6ff8cd2eb9a6c3fc7f481fb1e8a', 'All 278 existing model originals and saved screenshots must remain unchanged');
check(currentReviewIds.size === 41 && currentSpecReviewIds.size === 22 && originalWorks.length === 139, 'Completed review provenance must cover every non-protected current record');
check(JSON.stringify([...currentReviewIds].sort()) === JSON.stringify(visibleWorks.filter(w=>!FIRST_RATED_V41.has(w.id)&&!Object.hasOwn(protectedScoreDigests,w.id)).map(w=>w.id).sort()), 'Current source review must cover exactly all eligible current records, including folded runs');
for (const id of currentSpecReviewIds) check(SITE.isVisibleWork(SITE.byId(id)) && SITE.byId(id).group === 'B', id + ': task-attribution scope must contain only current detailed-spec works');
// The 2026-10-15 independent archive review covers 65 records; the manually scored Opus 5 Max remains protected.
const archiveEvidenceIds = archiveBaselineIds.filter(id => id !== 'KimiK3(Max)V3');
const archivedEvidence = archiveEvidenceIds.map(id => [id,
  Object.fromEntries(Object.entries(SCORES[id]).filter(([key]) => key !== 'note'))])
  .sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0);
check(digest(archivedEvidence) === 'fece539467271d7d1951ebf01638245ffb809d9bf8bac5581e2a402bcb22831b', 'The archive ledger must match the archived V4.1 one-line and V3 detailed reviews');
check(archiveBaselineIds.length === 67 && archiveEvidenceIds.length === 66 && archivedWorks.length === 139 && archivedWorks.filter(w => w.group === 'A').length === 80 && archivedWorks.filter(w => w.group === 'B').length === 59, 'All 139 archived entries must remain available across their prompt formats');
check(archivedWorks.every(work => SITE.personalRecommendationFor(work)?.symbols === '-' && SITE.isArchivedWork(work)), 'Every offline model must use a dash recommendation');
check(SITE.tableDisplayRowCount(archivedWorks.filter(w => w.group === 'A')) === 49 && SITE.tableDisplayRowCount(archivedWorks.filter(w => w.group === 'B')) === 41, 'Both offline tabs preserve numbered reruns and folded counts');
for (const group of ['A','B']) {
  const sol=SITE.tableDisplayRows(archivedWorks.filter(w=>w.group===group),'tier',1,'zh').find(w=>w.tableVariantBase==='GPT-5.6 Sol');
  check(sol?.id === (group==='A'?'GPT5.6SolUltra-WebGL2':'GPT5.6SolUltra-TasksAssignedByOpus5') && sol.tableAlternates.length === (group==='A'?6:5) && stripCreationDate(sol.model) === 'GPT-5.6 Sol (Ultra·Max)', `${group}: archived Sol must retain Ultra·Max as primary and all other efforts/runs`);
}
check(visibleWorks.length === 59, 'Active WORKS count must be 59');
check(visibleWorks.filter(w => w.group === 'A').length === 37, 'Active Group A count must be 37');
check(visibleWorks.filter(w => w.group === 'B').length === 22, 'Active Group B count must be 22');
check(JSON.stringify(WORKS.filter(work => /^(?:Claude Opus 5 \(Max\)|MiniMax M3 \(high\))/.test(stripCreationDate(work.model))).map(work => work.id).sort()) === JSON.stringify([...newlyArchivedIds].sort()), 'Archiving must cover exactly the requested Opus 5 Max and MiniMax M3 high families');
for (const id of [...newlyArchivedIds, ...newlyArchivedDocIds]) {
  const work = SITE.byId(id), recommendation = SITE.personalRecommendationFor(work);
  check(SITE.isArchivedWork(work) && !SITE.isVisibleWork(work) && fs.existsSync(asset(work.file)) && fs.existsSync(asset(work.shot)), id + ': keep the original source and screenshot reachable only in the offline archive');
  check(recommendation?.symbols === '-' && recommendation.count === 0 && recommendation.sortValue === 0 && SITE.recommendationSymbols(recommendation).replace(/<[^>]+>/g, '') === '-', id + ': archived recommendations must render a literal ASCII dash');
}
check(SITE.isVisibleWork(SITE.byId('Opus5Ultra-WebGL2')), 'The one-line benchmark remains current');
check(visibleWorks.every(w => !w.model.includes('Qwen 3.8 Max Preview')), 'No retired Qwen Preview work may remain on visible site surfaces');
check(visibleWorks.every(w => !/^DeepSeek V4 Pro \(Max\)/.test(w.model)), 'No retired DeepSeek V4 Pro work may remain on visible site surfaces');
for (const id of expectedHiddenIds) { const work=SITE.byId(id); check(SITE.isArchivedWork(work) && !SITE.isVisibleWork(work) && fs.existsSync(asset(work.file)) && fs.existsSync(asset(work.shot)), id + ': archive lookup must open the retained original and screenshot without entering active lists'); }
check(PAIR_ORDER.length === 61 && new Set(PAIR_ORDER).size === 61, 'PAIR_ORDER must contain 61 configured keys, including GPT-6.2 Sol');
check(!PAIR_ORDER.includes('qwen38') && !Object.hasOwn(context.window.PAIR_TITLES, 'qwen38'), 'The Preview comparison must be absent from visible pair metadata');
check(!PAIR_ORDER.includes('deepseek') && !Object.hasOwn(context.window.PAIR_TITLES, 'deepseek'), 'The retired DeepSeek V4 Pro comparison must be absent from visible pair metadata');
check(SITE.pairs().length === 19, 'Expected 19 complete active pairs including GPT-6.2 Sol');
check(!SITE.pairs().some(pair => pair.a.pair === 'minimax'), 'The retired MiniMax M3 pair must not appear in current comparisons');
check(!SITE.pairs().some(pair => pair.a.pair === 'opus5'), 'The Opus 5 pair must leave current comparisons when only its detailed-spec side is archived');
const historicalOpusPair = SITE.pairs(WORKS).find(pair => pair.a.pair === 'opus5');
check(historicalOpusPair?.a?.id === 'Opus5Ultra-WebGL2' && historicalOpusPair?.b?.id === 'Opus5Ultra-TasksAssignedByOpus5', 'The complete retained work set must preserve the historical Opus 5 pair across active tabs');
check(typeof SITE.displayPairs === 'function', 'SITE must expose the six largest positive detailed-spec gains');
check(JSON.stringify(SITE.displayPairs().map(pair => pair.a.pair)) === JSON.stringify(["gpt61terra","gpt62sol","gpt63astralight","gpt6luna","mimo26pro","kimik31pro"]), 'Featured comparisons must be the six largest positive detailed-spec score gains');
check(PAIR_ORDER[4] === 'kimik3' && PAIR_ORDER[5] === 'kimik3v2', 'Kimi K3 #1 and #2 must occupy comparison positions 05 and 06');
check(PAIR_ORDER[8] === 'deepseekv4pro0813' && PAIR_ORDER[9] === 'deepseekv4pro0813v2', 'DeepSeek V4 Pro 0813 #1 and #2 must occupy comparison positions 09 and 10');
check(PAIR_ORDER[10] === 'glm53v1' && PAIR_ORDER[11] === 'glm53v2', 'GLM 5.3 #1 and #2 must occupy comparison positions 11 and 12');
check(PAIR_ORDER[13] === 'qwen38max', 'The Qwen 3.8 Max pair must occupy comparison position 14');
check(PAIR_ORDER[14] === 'grok46', 'The Grok 4.6 pair must occupy comparison position 15');
check(PAIR_ORDER[17] === 'gemini36flash', 'Gemini 3.6 Flash must occupy comparison position 18');
check(PAIR_ORDER[19] === 'gemini37flash', 'Gemini 3.7 Flash must occupy comparison position 20 after inserting Kimi K3.1 Pro');
check(PAIR_ORDER[22] === 'doubao' && PAIR_ORDER[23] === 'hy4v1' && PAIR_ORDER[24] === 'hy4v2' && PAIR_ORDER[25] === 'glm53flashv2' && PAIR_ORDER[26] === 'minimax' && PAIR_ORDER[27] === 'qwen38flash', 'Doubao, Hy 4 #1/#2, GLM 5.3 Flash #2, MiniMax, and Qwen 3.8 Flash must occupy the final comparison positions');
check(PAIR_ORDER[28] === 'musespark13' && PAIR_ORDER[29] === 'gemini38flashv1' && PAIR_ORDER[30] === 'gemini38flashv2' && PAIR_ORDER[31] === 'musespark13v2' && PAIR_ORDER[32] === 'omenalpha', 'MuseSpark, Gemini 3.8 Flash, and Omen Alpha must be appended in their declared pair order');
check(PAIR_ORDER[33] === 'deepseekv41flash0910' && context.window.PAIR_TITLES.deepseekv41flash0910 === 'DeepSeek V4.1 Flash 0910 (Max)', 'DeepSeek V4.1 Flash 0910 must retain its historical configured pair');

check(digest(WORKS.filter(w=>HIDDEN_WORK_IDS.includes(w.id)&&!RETIRED_AFTER_REVIEW.has(w.id)&&!RETIRED_FLASH1017_IDS.has(w.id)&&!RETIRED_ARGON_MUSE_MIMO_IDS.has(w.id)&&!RETIRED_SOL61_IDS.has(w.id)&&!RETIRED_ASTRA_IDS.has(w.id)&&!retiredDeepSeek0910Ids.has(w.id)&&!RETIRED_MINIMAX_PREVIEW_IDS.has(w.id)&&!MINIMAX_FLASH_IDS.has(w.id)&&!RETIRED_HY4_PREVIEW_IDS.has(w.id)&&!RETIRED_KIMIK3_IDS.has(w.id)&&!RETIRED_SOLAR_261118_IDS.has(w.id)).map(w=>[w,SCORES[w.id]])) === 'dbfeaf077b4a7594c8e031cfa4e67df2dab28988ab82b7dddee446d6576ab152', 'All66 archived scores, notes and work metadata must remain unchanged');
for(const original of [{"path":"models/DeepSeekV4.1Flash1017(Max)V1.html","sha256":"e473b55e79a0b88690194d5f415496054f986f94bbdacb50822f2ffd7bea67df"},{"path":"assets/shots/DeepSeekV4.1Flash1017(Max)V1.jpg","sha256":"67be1fc09da73f450aa8455613356b662c90676a89a13e1508b1bf9021ce28f4"},{"path":"models/DeepSeekV4.1Flash1017(Max)V1-TasksAssignedByOpus5.html","sha256":"33e684b9d7913f89a173fca336e9f1697fdcaaaf139cd07b637536420837700e"},{"path":"assets/shots/DeepSeekV4.1Flash1017(Max)V1-TasksAssignedByOpus5.jpg","sha256":"fe0917d5bbb98fb75325b4e1abf95ddb631d5499e4a6893574293af9006398b4"}])check(createHash('sha256').update(fs.readFileSync(asset(original.path))).digest('hex')===original.sha256, original.path+': preserve supplied1017 originals and their saved screenshots');
{
 const work=SITE.byId("DeepSeekV4.1Flash1017(Max)V1"),score=SITE.scoreFor(work),recommendation=SITE.personalRecommendationFor(work);
 check(work && SITE.isArchivedWork(work) && work.group==="A" && work.tier===2 && work.pair==='deepseekv41flash1017' && WORK_CREATION_DATES[work.id]==='261017', work.id+': new1017 metadata and filesystem creation date');
 check(work.bytes===823378 && work.lines===3515 && work.tech==="Three.js" && work.msaa && !work.needsFloat && work.net.length===0,work.id+': new1017 supplied source and actual rendering capabilities');
 check(SITE.environmentName(work)==='dsh' && recommendation.symbols==='-' && recommendation.reason==='速度快缓存高；干活慢消耗多。',work.id+': supplied1017 environment and recommendation');
 check(SITE.priceFor(work).date==='2026-10-17' && SITE.priceCell(work).includes('0.3 / 1.2 / 0.006'),work.id+': verified official1017 price');
 check(createHash('sha256').update(fs.readFileSync(asset(work.file))).digest('hex')==="e473b55e79a0b88690194d5f415496054f986f94bbdacb50822f2ffd7bea67df",work.id+': supplied original must remain unchanged');
 check((work.group === 'A' ? isArchiveV41(score) : score.reviewedAt==='2026-10-17' && score.reviewVersion==='V3-20261017') && score.fatal===null,work.id+': completed uncapped review');
}
{
 const work=SITE.byId("DeepSeekV4.1Flash1017(Max)V1-TasksAssignedByOpus5"),score=SITE.scoreFor(work),recommendation=SITE.personalRecommendationFor(work);
 check(work && SITE.isArchivedWork(work) && work.group==="B" && work.tier===2 && work.pair==='deepseekv41flash1017' && WORK_CREATION_DATES[work.id]==='261017', work.id+': new1017 metadata and filesystem creation date');
 check(work.bytes===172460 && work.lines===4345 && work.tech==="WebGL2" && work.msaa && !work.needsFloat && work.net.length===0,work.id+': new1017 supplied source and actual rendering capabilities');
 check(SITE.environmentName(work)==='dsh' && recommendation.symbols==='-' && recommendation.reason==='速度快缓存高；干活慢消耗多。',work.id+': supplied1017 environment and recommendation');
 check(SITE.priceFor(work).date==='2026-10-17' && SITE.priceCell(work).includes('0.3 / 1.2 / 0.006'),work.id+': verified official1017 price');
 check(createHash('sha256').update(fs.readFileSync(asset(work.file))).digest('hex')==="33e684b9d7913f89a173fca336e9f1697fdcaaaf139cd07b637536420837700e",work.id+': supplied original must remain unchanged');
 check(SCORES[work.id].reviewedAt==='2026-10-17' && SCORES[work.id].reviewVersion==='V3-20261017' && score.fatal===null,work.id+': completed uncapped V3 review');
}

// The V2 addition preserves all 139 published scores, source files, screenshots,
// creation dates and measurement-day recommendations from b1222b2.
const preV2Ids = WORKS.filter(work => !FIRST_RATED_V41.has(work.id) && !RECENT_SOLAR_IDS.has(work.id) && !GPT62_SOLAR_IDS.has(work.id) && !SOLAR261116_IDS.has(work.id) && !FABLE52_IDS.has(work.id) && !HY4_IDS.has(work.id) && !TERRA61_IDS.has(work.id) && !KIMI31_PRO_IDS.has(work.id) && !MINIMAX_FLASH_IDS.has(work.id) && !["DeepSeekV4.1Flash1017(Max)V2","DeepSeekV4.1Flash1017(Max)V2-TasksAssignedByOpus5"].includes(work.id)).map(work=>work.id).sort();
check(preV2Ids.length===139 && digest(preV2Ids.map(id=>[id,SCORES[id]]))==='cb43f8b9e2ee236020c2a233cedf16eae91d8e64ca788489753e030b44d96139', 'V2 addition must preserve all139 prior score records, including notes and provenance');
check(digest(preV2Ids.map(id=>SITE.byId(id)))==='e99de2daafbabbd18be726273621cec07e450075603271e5d3aae108278539ca', 'V2 addition may only add#1 to the two V1 display names among old work metadata');
check(digest(preV2Ids.map(id=>[id,WORK_CREATION_DATES[id]]))==='8a2bad264090fde23437ac9fba946e31ddbdcbf2d0ad0ecdad8699e109c57ee6', 'V2 addition must preserve old139 filesystem dates');
const unchangedPreV2RecommendationIds = preV2Ids.filter(id=>!retiredDeepSeek0910Ids.has(id)&&!RETIRED_MINIMAX_PREVIEW_IDS.has(id)&&!RETIRED_HY4_PREVIEW_IDS.has(id)&&!RETIRED_KIMIK3_IDS.has(id));
check(unchangedPreV2RecommendationIds.length===126 && digest(unchangedPreV2RecommendationIds.map(id=>[id,SITE.personalRecommendationFor(SITE.byId(id))]))==="0e300cec0d55bbf86c170758a4d6da96a59c2338efe4f6ee679c5954e4084e3a", 'MiniMax publication must preserve the other126 preV2 recommendations outside authorized archives');
check(PAIR_ORDER[34]==='deepseekv41flash1017' && PAIR_ORDER[35]==='deepseekv41flash1017v2' && context.window.PAIR_TITLES.deepseekv41flash1017==="DeepSeek V4.1 Flash 1017 (Max) #1" && context.window.PAIR_TITLES.deepseekv41flash1017v2==="DeepSeek V4.1 Flash 1017 (Max) #2", 'DeepSeek1017 #1/#2 comparisons must retain declared adjacent pair order and titles');
for(const expected of [
  {
    "id": "DeepSeekV4.1Flash1017(Max)V2",
    "file": "models/DeepSeekV4.1Flash1017(Max)V2.html",
    "shot": "assets/shots/DeepSeekV4.1Flash1017(Max)V2.jpg",
    "group": "A",
    "tier": 2,
    "tech": "Three.js",
    "bytes": 2623050,
    "lines": 3212,
    "needsFloat": false,
    "msaa": false,
    "net": [],
    "jsErrors": 0,
    "date": "261018",
    "sha256": "3f9e9d5386d910dad7b4fcb094b4a8c53ff227e51eb36e8d75f92f4b1ad5623f"
  },
  {
    "id": "DeepSeekV4.1Flash1017(Max)V2-TasksAssignedByOpus5",
    "file": "models/DeepSeekV4.1Flash1017(Max)V2-TasksAssignedByOpus5.html",
    "shot": "assets/shots/DeepSeekV4.1Flash1017(Max)V2-TasksAssignedByOpus5.jpg",
    "group": "B",
    "tier": 2,
    "tech": "WebGL2",
    "bytes": 137886,
    "lines": 3784,
    "needsFloat": false,
    "msaa": true,
    "net": [],
    "jsErrors": 0,
    "date": "261018",
    "sha256": "883e6999ac5ebc2bfba1ce994931de73c2e096db4eaf6e8ce1a99223710c5774"
  }
]){
 const work=SITE.byId(expected.id),score=SITE.scoreFor(work),rec=SITE.personalRecommendationFor(work);
 check(work && SITE.isArchivedWork(work) && work.group===expected.group && work.tier===expected.tier && work.pair==='deepseekv41flash1017v2', expected.id+': V2 metadata and tier');
 for(const key of ['file','shot','tech','bytes','lines','needsFloat','msaa','jsErrors'])check(work[key]===expected[key],expected.id+': V2 supplied '+key);
 check(JSON.stringify(work.net)===JSON.stringify(expected.net) && WORK_CREATION_DATES[work.id]===expected.date && stripCreationDate(work.model)==="DeepSeek V4.1 Flash 1017 (Max) #2",expected.id+': V2 network dependencies, filesystem creation date, and run name');
 check(createHash('sha256').update(fs.readFileSync(asset(work.file))).digest('hex')===expected.sha256 && fs.existsSync(asset(work.shot)),expected.id+': preserve supplied V2 source and save runtime screenshot');
 check(SITE.environmentName(work)==='Zcode' && rec.symbols==='-' && rec.reason==='我给过你机会了',expected.id+': V2 supplied environment and measurement-day recommendation');
 check((work.group === 'A' ? isArchiveV41(score) : SCORES[work.id].reviewedAt==='2026-10-18'&&SCORES[work.id].reviewVersion==='V3-20261018'),expected.id+': V2 completed review');
 check(SITE.priceFor(work).date==='2026-10-17' && SITE.priceCell(work).includes('0.3 / 1.2 / 0.006'),expected.id+': reuse saved1017 price');
}


// Moving0910 to the offline tabs changes only membership and recommendation
// display. Its completed2026-10-17 evidence and all original assets stay intact.
check(digest([...retiredDeepSeek0910Ids].map(id=>[SITE.byId(id),SCORES[id],WORK_CREATION_DATES[id]]))==='ad322783227e6f0108c03a19bee8f3e3cce1f00752540b4b7b0e34c2b56bf327', 'Retired0910 must preserve both work records, complete scores and filesystem dates');
for(const id of retiredDeepSeek0910Ids){
 const work=SITE.byId(id),rec=SITE.personalRecommendationFor(work);
 check(SITE.isArchivedWork(work)&&!SITE.isVisibleWork(work)&&(work.group === 'A' ? isArchiveV41(SCORES[id]) : SCORES[id].reviewedAt==='2026-10-17'&&SCORES[id].reviewVersion==='V3-20261017'),id+': archive existing review provenance by group');
 check(rec?.symbols==='-'&&rec.direction==='legacy'&&rec.count===0&&rec.sortValue===0&&rec.reason==='梁子继续加油啊'&&rec.tooltip==='老模型都不推荐使用',id+': retired recommendation must use the standard gray dash and retain the measurement-day reason');
}
const unchangedRecommendationIds = WORKS.filter(work=>!FIRST_RATED_V41.has(work.id) && !RECENT_SOLAR_IDS.has(work.id) && !GPT62_SOLAR_IDS.has(work.id) && !SOLAR261116_IDS.has(work.id) && !FABLE52_IDS.has(work.id) && !HY4_IDS.has(work.id) && !TERRA61_IDS.has(work.id) && !KIMI31_PRO_IDS.has(work.id) && !MINIMAX_FLASH_IDS.has(work.id)&&!retiredDeepSeek0910Ids.has(work.id)&&!RETIRED_MINIMAX_PREVIEW_IDS.has(work.id)&&!RETIRED_HY4_PREVIEW_IDS.has(work.id)&&!RETIRED_KIMIK3_IDS.has(work.id)).map(work=>work.id).sort();
check(unchangedRecommendationIds.length===128 && digest(unchangedRecommendationIds.map(id=>[id,SITE.personalRecommendationFor(SITE.byId(id))]))==="f653f6ab83bca814ae45176753f74b51e59044fefe79448bdafec033e0d482b8", 'MiniMax publication must preserve all other128 prior recommendations including both1017V2 overrides');
check(digest(WORKS.filter(work=>!FIRST_RATED_V41.has(work.id) && !RECENT_SOLAR_IDS.has(work.id) && !GPT62_SOLAR_IDS.has(work.id) && !SOLAR261116_IDS.has(work.id) && !FABLE52_IDS.has(work.id) && !HY4_IDS.has(work.id) && !TERRA61_IDS.has(work.id) && !KIMI31_PRO_IDS.has(work.id) && !MINIMAX_FLASH_IDS.has(work.id)))==='f039b72853dc566538d0578e63c543823bdc6eb4625fea8f4a4bf44bebd925f9'&&digest(Object.fromEntries(Object.entries(SCORES).filter(([id])=>!FIRST_RATED_V41.has(id) && !RECENT_SOLAR_IDS.has(id) && !GPT62_SOLAR_IDS.has(id) && !SOLAR261116_IDS.has(id) && !FABLE52_IDS.has(id) && !HY4_IDS.has(id) && !TERRA61_IDS.has(id) && !KIMI31_PRO_IDS.has(id) && !MINIMAX_FLASH_IDS.has(id))))==='30a1ba8d1daf394dd01eaff9019a77b11cb4f1b34d27bd20620045ed2ab5ebd3'&&digest(Object.fromEntries(Object.entries(WORK_CREATION_DATES).filter(([id])=>!FIRST_RATED_V41.has(id) && !RECENT_SOLAR_IDS.has(id) && !GPT62_SOLAR_IDS.has(id) && !SOLAR261116_IDS.has(id) && !FABLE52_IDS.has(id) && !HY4_IDS.has(id) && !TERRA61_IDS.has(id) && !KIMI31_PRO_IDS.has(id) && !MINIMAX_FLASH_IDS.has(id))))==='64d27945be98fe25ebfb7fb3eecbb80dee872f7f2d6e03a270aa624a1b74f304', 'MiniMax publication must preserve all141 prior metadata, scores and creation dates');
check(digest(Object.fromEntries(Object.entries(context.window.MODEL_PRICES).filter(([key])=>!RECENT_PRICE_FAMILIES.has(key) && !GPT62_PRICE_FAMILIES.has(key)&&key!=='Hy 4 Flash'&&key!=='Qwen 4 Max'&&key!=='Claude Fable 5.2'&&key!=='Hy 4'&&key!=='GPT-6.1 Terra'&&key!=='Kimi K3.1 Pro'&&key!=='MiniMax M3.1 Flash')))==='8bd609af2699446fdde5b1ab106d871804fd3345c21eb198a45db77750d8fefb'&&digest(context.window.MODEL_CONTEXT_PRICES)==='0265511afa5ff143446f074803e0b96c25048a92e108af8a1ab004341e23bad8', 'MiniMax publication must preserve every prior saved price');
const allOriginalAssets = WORKS.filter(work=>!FIRST_RATED_V41.has(work.id) && !RECENT_SOLAR_IDS.has(work.id) && !GPT62_SOLAR_IDS.has(work.id) && !SOLAR261116_IDS.has(work.id) && !FABLE52_IDS.has(work.id) && !HY4_IDS.has(work.id) && !TERRA61_IDS.has(work.id) && !KIMI31_PRO_IDS.has(work.id) && !MINIMAX_FLASH_IDS.has(work.id)).flatMap(work=>[work.file,work.shot]).sort().map(path=>({path,sha256:createHash('sha256').update(fs.readFileSync(asset(path))).digest('hex')}));
check(allOriginalAssets.length===282&&digest(allOriginalAssets)==='34698bb11b74da1f1154b475ea1f670cac13089328118ce2bd9456ce5ef09748', 'MiniMax publication must preserve all282 prior model originals and saved screenshots');


// Both MiniMax M3.1 Flash releases retain their original evidence in the offline archive.
const miniMaxPreviewIds = [...RETIRED_MINIMAX_PREVIEW_IDS];
check(digest(miniMaxPreviewIds.map(id=>[SITE.byId(id),SCORES[id],WORK_CREATION_DATES[id]]))==="913a4c20853ecf421ed9e0b619412415835ac63efe103d03d5e546e560b6bab2", 'Retired MiniMax Preview originals, metadata, dates and completed scores must remain unchanged');
for(const id of miniMaxPreviewIds){
 const work=SITE.byId(id),rec=SITE.personalRecommendationFor(work);
 check(SITE.isArchivedWork(work)&&!SITE.isVisibleWork(work)&&(work.group === 'A' ? isArchiveV41(SCORES[id]) : SCORES[id].reviewedAt==='2026-10-17'&&SCORES[id].reviewVersion==='V3-20261017'), id+': preserve Preview provenance in the offline archive');
 check(rec.direction==='legacy'&&rec.symbols==='-'&&rec.count===0&&rec.sortValue===0&&rec.reason==='凑什么"Flash"的热闹',id+': retired Preview must retain its reason and use a dash');
}
check(PAIR_ORDER.indexOf('minimax31flashv1')===PAIR_ORDER.indexOf('minimax31flash')+1&&context.window.PAIR_TITLES.minimax31flashv1==='MiniMax M3.1 Flash (Max) #1','MiniMax Flash V1 must follow the retained Preview pair metadata');
check(!SITE.pairs().some(pair=>pair.a.pair==='minimax31flash')&&SITE.pairs(archivedWorks).some(pair=>pair.a.pair==='minimax31flash'),'MiniMax Preview comparison must move to the archive');
const miniMaxFlashPair=SITE.pairs(archivedWorks).find(pair=>pair.a.pair==='minimax31flashv1');
check(!SITE.pairs().some(pair=>pair.a.pair==='minimax31flashv1')
  &&miniMaxFlashPair?.a.id==='MiniMaxM3.1Flash(Max)V1'&&miniMaxFlashPair?.b.id==='MiniMaxM3.1Flash(Max)V1-TasksAssignedByOpus5',
  'MiniMax Flash leaves current comparisons and retains its matching V1 archive pair');

for(const expected of [
  {
    "id": "MiniMaxM3.1Flash(Max)V1",
    "model": "MiniMax M3.1 Flash (Max) #1",
    "group": "A",
    "pair": "minimax31flashv1",
    "environment": "MiniMax Code",
    "tier": 3,
    "expectedExact": 66.23666666666666,
    "path": "models/MiniMaxM3.1Flash(Max)V1.html",
    "bytes": 1735892,
    "lines": 2692,
    "creation": "2026-10-20T10:29:33+0800",
    "tech": "WebGL2",
    "net": [],
    "offline": true,
    "needsFloat": true,
    "msaa": false,
    "jsErrors": 0,
    "glErrors": [
      1281,
      1282
    ],
    "file": "models/MiniMaxM3.1Flash(Max)V1.html",
    "shot": "assets/shots/MiniMaxM3.1Flash(Max)V1.jpg",
    "sha256": "4dbc4c9082901b2e8c2104f0004d8b8998c4a61ef7cf74faff14344dcd352cb1",
    "shotSHA256": "033e7fe03b75bdf93202e7c1bc17b0906df34f9d6e6aac61847d9573acfcc627",
    "scoreDigest": "7308191eb04d6a5e1573b7354570a8fa8c4e0f5b6858b5a0ffbfa95d769e7251"
  },
  {
    "id": "MiniMaxM3.1Flash(Max)V2",
    "model": "MiniMax M3.1 Flash (Max) #2",
    "group": "A",
    "pair": null,
    "environment": "Zcode",
    "tier": 3,
    "expectedExact": 72.30333333333333,
    "path": "models/MiniMaxM3.1Flash(Max)V2.html",
    "bytes": 4784200,
    "lines": 2739,
    "sha256": "ed8bb89891886178511a89d1bbf4847467578a4bca249667c762c4e9ba1100d7",
    "title": "太阳系运动模型 · MiniMax M3.1 Flash",
    "creation": "2026-10-20T10:43:14+0800",
    "shotExists": false,
    "tech": "Three.js",
    "needsFloat": true,
    "msaa": true,
    "net": [],
    "jsErrors": 0,
    "file": "models/MiniMaxM3.1Flash(Max)V2.html",
    "shot": "assets/shots/MiniMaxM3.1Flash(Max)V2.jpg",
    "shotSHA256": "37378876e18ac12305516c2c7ee0a40c0c6948bbfca8af4972d11c1e69b0a569",
    "scoreDigest": "ef31c641fec19657ad0a773086a202cae6f6aa41e90969c72521a35bd60e909a"
  },
  {
    "id": "MiniMaxM3.1Flash(Max)V1-TasksAssignedByOpus5",
    "model": "MiniMax M3.1 Flash (Max)",
    "group": "B",
    "pair": "minimax31flashv1",
    "environment": "MiniMax Code",
    "tier": 4,
    "expectedExact": 76.44333333333333,
    "tech": "WebGL2",
    "needsFloat": false,
    "msaa": true,
    "net": [],
    "jsErrors": 0,
    "issue": "持续1000×核心模拟时钟；低模卫星draw越界GL1282",
    "file": "models/MiniMaxM3.1Flash(Max)V1-TasksAssignedByOpus5.html",
    "shot": "assets/shots/MiniMaxM3.1Flash(Max)V1-TasksAssignedByOpus5.jpg",
    "bytes": 117151,
    "lines": 2603,
    "sha256": "b66bb8c763a78d4fc98648ddaad317f678289a24b2524b0d6309144ca6e175ee",
    "shotSHA256": "2c2e2f310b8bfddf4fd4f2acee0231f45f3fd1cca1733fb6987d2c591d98e013",
    "scoreDigest": "a61e9cb6c21ee6f4223f3ab564a489311869861ba31cc36c1de50302bf4dd6c1"
  }
]){
 const work=SITE.byId(expected.id),score=SITE.scoreFor(work),rec=SITE.personalRecommendationFor(work);
 check(work&&SITE.isArchivedWork(work)&&!SITE.isVisibleWork(work)&&work.group===expected.group&&work.tier===expected.tier&&work.pair===expected.pair,expected.id+': archive placement preserves group, tier and pair');
 for(const key of ['file','shot','tech','bytes','lines','needsFloat','msaa','jsErrors'])check(work[key]===expected[key],expected.id+': supplied MiniMax '+key);
 check(work.net.length===0&&WORK_CREATION_DATES[work.id]==='261020'&&stripCreationDate(work.model)===expected.model,expected.id+': network, actual filesystem date and canonical name');
 check(createHash('sha256').update(fs.readFileSync(asset(work.file))).digest('hex')===expected.sha256&&createHash('sha256').update(fs.readFileSync(asset(work.shot))).digest('hex')===expected.shotSHA256,expected.id+': reuse unchanged supplied source and saved1440x900 screenshot');
 check(SITE.environmentName(work)===expected.environment&&rec.direction==='legacy'&&rec.count===0&&rec.symbols==='-'&&rec.sortValue===0&&rec.reason==='',expected.id+': archived dash, original environment and reason');
 check(digest(SCORES[work.id])===expected.scoreDigest&&(work.group === 'A' ? isArchiveV41(score) : SCORES[work.id].reviewedAt==='2026-10-20'&&SCORES[work.id].reviewVersion==='V3-20261020'),expected.id+': archive without evidence drift');
 close(score.exact,EXPECTED_EXACT[expected.id],expected.id+': evidence score');
 const price=SITE.priceFor(work);
 check(price.input===.15&&price.output===.6&&price.cache===.015&&price.date==='2026-10-20'&&price.source==='https://platform.minimax.io/docs/pricing/overview',expected.id+': verified official Flash API pricing');
 check(SITE.priceCell(work).includes('0.15 / 0.6 / 0.015'),expected.id+': price cell must display the exact new family rates');
 if(work.group==='B')check(work.tier===4&&SITE.workTier(work)===4&&score.fatal==='L2'&&score.fatalCap===null&&score.exact===79.25,expected.id+': fatal task result remains gray Incomplete with uncapped V5 result');
 else check(work.tier===3&&score.fatal===null&&score.exact>score.evidenceBase,expected.id+': archive retains its original metadata and V4.1 bonus');
}


// Kimi K3.1 Pro publication: reuse the completed review and saved screenshots.
const kimi31PreviousWorks = WORKS.filter(work=>!FIRST_RATED_V41.has(work.id) && !RECENT_SOLAR_IDS.has(work.id) && !GPT62_SOLAR_IDS.has(work.id) && !SOLAR261116_IDS.has(work.id) && !FABLE52_IDS.has(work.id) && !HY4_IDS.has(work.id) && !TERRA61_IDS.has(work.id) && !KIMI31_PRO_IDS.has(work.id));
const kimi31PreviousIds = kimi31PreviousWorks.filter(work=>!RETIRED_HY4_PREVIEW_IDS.has(work.id)&&!RETIRED_KIMIK3_IDS.has(work.id)).map(work=>work.id).sort();
check(kimi31PreviousWorks.length===144&&digest(kimi31PreviousWorks)==="8c5768e06b5db79a8e379ac15c301d07cf826a52c3ede3f7a5ea90b8937be4b7"&&digest(Object.fromEntries(Object.entries(SCORES).filter(([id])=>!FIRST_RATED_V41.has(id) && !RECENT_SOLAR_IDS.has(id) && !GPT62_SOLAR_IDS.has(id) && !SOLAR261116_IDS.has(id) && !FABLE52_IDS.has(id) && !HY4_IDS.has(id) && !TERRA61_IDS.has(id) && !KIMI31_PRO_IDS.has(id))))==="3cd14cf7758827e57ace275a7f508e737e01eacd51426ca6e98653533b0eff69"&&digest(Object.fromEntries(Object.entries(WORK_CREATION_DATES).filter(([id])=>!FIRST_RATED_V41.has(id) && !RECENT_SOLAR_IDS.has(id) && !GPT62_SOLAR_IDS.has(id) && !SOLAR261116_IDS.has(id) && !FABLE52_IDS.has(id) && !HY4_IDS.has(id) && !TERRA61_IDS.has(id) && !KIMI31_PRO_IDS.has(id))))==="4c85ae581ce7e9fbe99b7d0b72de8b5a97325b504fd86ec823db33a6eb8bdcdd", 'Kimi K3.1 publication must preserve all144 prior metadata, full scores and dates');
check(digest(kimi31PreviousIds.filter(id=>!MINIMAX_FLASH_IDS.has(id)).map(id=>[id,SITE.personalRecommendationFor(SITE.byId(id))]))==="11de1f9c1e42f72fb89e1111bf3abf2c296c54b614a3f5e5a1dbebc05d7efcf9", 'Preserve132 pre-Kimi recommendations outside authorized archives');
const kimi31PreviousAssets=kimi31PreviousWorks.flatMap(work=>[work.file,work.shot]).sort().map(path=>({path,sha256:createHash('sha256').update(fs.readFileSync(asset(path))).digest('hex')}));
check(kimi31PreviousAssets.length===288&&digest(kimi31PreviousAssets)==="0d1e2a88463a7dcb279f09386ded9462e08ef065aea668024a631f9914eafea4", 'Kimi K3.1 publication must preserve all288 previous originals and screenshots');
check(digest(Object.fromEntries(Object.entries(context.window.MODEL_PRICES).filter(([family])=>!RECENT_PRICE_FAMILIES.has(family) && !GPT62_PRICE_FAMILIES.has(family)&&family!=='Hy 4 Flash'&&family!=='Qwen 4 Max'&&family!=='Claude Fable 5.2'&&family!=='Hy 4'&&family!=='GPT-6.1 Terra'&&family!=='Kimi K3.1 Pro')))==="a71a1e3e629144c47664f22e6971b6e6b24e0b2f51a058f11df3995dac5ed414"&&digest(context.window.MODEL_CONTEXT_PRICES)==="0265511afa5ff143446f074803e0b96c25048a92e108af8a1ab004341e23bad8", 'Kimi K3.1 publication must preserve every previously saved price');
check(PAIR_ORDER[6]==='kimik31pro'&&context.window.PAIR_TITLES.kimik31pro==='Kimi K3.1 Pro (Max)', 'Kimi K3.1 Pro pair must follow Kimi K3 #2 without renaming older pairs');
const kimi31Pair=SITE.pairs().find(pair=>pair.a.pair==='kimik31pro');
check(kimi31Pair?.a.id==="KimiK3.1Pro(Max)V1"&&kimi31Pair?.b.id==="KimiK3.1Pro(Max)V1-TasksAssignedByOpus5", 'Kimi K3.1 Pro comparison must use its matching A/B originals');
for(const expected of [
  {
    "id": "KimiK3.1Pro(Max)V1",
    "group": "A",
    "model": "Kimi K3.1 Pro (Max)",
    "tier": 2,
    "environment": "Zcode",
    "pair": "kimik31pro",
    "expectedExact": 73.20333333333333,
    "tech": "WebGL2",
    "needsFloat": false,
    "msaa": false,
    "net": [],
    "jsErrors": 0,
    "bytes": 82231,
    "lines": 1094,
    "creation": "2026-10-24T11:21:22+0800",
    "file": "models/KimiK3.1Pro(Max)V1.html",
    "shot": "assets/shots/KimiK3.1Pro(Max)V1.jpg",
    "sourceSHA256": "ecaeb6903647ccaecf5a40e31075417c96c39a9cea0c72a60580ad27864050c7",
    "shotSHA256": "79dec8ed94db4f2e512773dd1169d211d76ab87ecbeedd6e02934c8225ed72d7",
    "scoreDigest": "32859bec8e1d286de7112a3e6fed8f05750461d8ff9a5957a9d3a3920b4b4c57"
  },
  {
    "id": "KimiK3.1Pro(Max)V1-TasksAssignedByOpus5",
    "group": "B",
    "model": "Kimi K3.1 Pro (Max)",
    "tier": 1,
    "environment": "Zcode",
    "pair": "kimik31pro",
    "expectedExact": 96.45,
    "tech": "WebGL2",
    "needsFloat": false,
    "msaa": true,
    "net": [],
    "jsErrors": 0,
    "issue": null,
    "file": "models/KimiK3.1Pro(Max)V1-TasksAssignedByOpus5.html",
    "shot": "assets/shots/KimiK3.1Pro(Max)V1-TasksAssignedByOpus5.jpg",
    "bytes": 91118,
    "lines": 307,
    "sourceSHA256": "00df04d144a6bccd4ed105ad3325cff7a091a4d3ba4dd676db76939fed481b8a",
    "shotSHA256": "15a7f66ed54c132fb56d0ee3738fe590d6824b2aa69db493e5e90bfd90e2d318",
    "scoreDigest": "d9c962d737843a60031f559cc7695f2f9eba768ab0e3a693ba6231d316d5ebb0"
  }
]){
 const work=SITE.byId(expected.id),score=SITE.scoreFor(work),rec=SITE.personalRecommendationFor(work);
 check(work&&SITE.isVisibleWork(work)&&!SITE.isArchivedWork(work)&&work.group===expected.group&&work.tier===expected.tier&&work.pair===expected.pair,expected.id+': Kimi K3.1 grouping, tier and pair');
 for(const key of ['file','shot','tech','bytes','lines','needsFloat','msaa','jsErrors'])check(work[key]===expected[key],expected.id+': supplied Kimi K3.1 '+key);
 check(work.net.length===0&&WORK_CREATION_DATES[work.id]==='261024'&&stripCreationDate(work.model)===expected.model,expected.id+': retain actual creation date, canonical name and native offline renderer');
 check(createHash('sha256').update(fs.readFileSync(asset(work.file))).digest('hex')===expected.sourceSHA256&&createHash('sha256').update(fs.readFileSync(asset(work.shot))).digest('hex')===expected.shotSHA256,expected.id+': preserve original and reuse saved1440x900 screenshot');
 check(SITE.environmentName(work)==='Zcode'&&rec.direction==='down'&&rec.count===5&&rec.symbols==='▽▽▽▽▽'&&rec.reason==="钱都拿去给AA充值了吗？卖这么贵你家里知道吗？",expected.id+': supplied Zcode, five red triangles and exact author reason');
 check(digest(SCORES[work.id])===expected.scoreDigest&&SCORES[work.id].reviewedAt==='2026-10-24'&&SCORES[work.id].reviewVersion==='V3-20261024',expected.id+': publish completed scientific review without evidence drift');
 close(score.exact,EXPECTED_EXACT[expected.id],expected.id+': evidence score');
 check(score.fatal===null&&score.total===(work.group==='A'?78.58:95),expected.id+': Kimi scores');
 const price=SITE.priceFor(work);
 check(price.input===2&&price.output===10&&price.cache===.2&&price.source==='https://platform.kimi.ai/'&&price.date==='2026-10-24'&&SITE.priceCell(work).includes('2 / 10 / 0.2'),expected.id+': exact new-family official USD pricing');
 check(SITE.modelLogoFor(work)==='assets/logos/kimi.png',expected.id+': retain Kimi brand logo');
}


// GPT6.1Terra: immutable reviewed inputs, user metadata and previous publication.
const terra61PreviousWorks=WORKS.filter(w=>!FIRST_RATED_V41.has(w.id) && !RECENT_SOLAR_IDS.has(w.id) && !GPT62_SOLAR_IDS.has(w.id) && !SOLAR261116_IDS.has(w.id) && !FABLE52_IDS.has(w.id) && !HY4_IDS.has(w.id) && !TERRA61_IDS.has(w.id));
check(terra61PreviousWorks.length===146&&digest(terra61PreviousWorks)==="ba1f7f035ef93c53b1fd019c4fcc912d8b889bd5d1a005f2a4ad613a7675e8a7"&&digest(Object.fromEntries(Object.entries(SCORES).filter(([id])=>!FIRST_RATED_V41.has(id) && !RECENT_SOLAR_IDS.has(id) && !GPT62_SOLAR_IDS.has(id) && !SOLAR261116_IDS.has(id) && !FABLE52_IDS.has(id) && !HY4_IDS.has(id) && !TERRA61_IDS.has(id))))==="e3e6ee3a9f54f15934afeca41651336b34ee6867a6437f58b8e1b685639bfd17"&&digest(Object.fromEntries(Object.entries(WORK_CREATION_DATES).filter(([id])=>!FIRST_RATED_V41.has(id) && !RECENT_SOLAR_IDS.has(id) && !GPT62_SOLAR_IDS.has(id) && !SOLAR261116_IDS.has(id) && !FABLE52_IDS.has(id) && !HY4_IDS.has(id) && !TERRA61_IDS.has(id))))==="dc55ab1ed9f09ad8649294c1f9dbf26e29d9b448a0d93132d602680f24d2ab60",'Terra publication must preserve146 prior metadata, scores and dates');
check(digest(terra61PreviousWorks.filter(w=>!RETIRED_HY4_PREVIEW_IDS.has(w.id)&&!RETIRED_KIMIK3_IDS.has(w.id)).map(w=>w.id).sort().filter(id=>!MINIMAX_FLASH_IDS.has(id)).map(id=>[id,SITE.personalRecommendationFor(SITE.byId(id))]))==="1e563f9ee49a835200da80121068ea9711f6cd332fcb9fed46a7466522361e91",'Preserve134 pre-Terra recommendations outside authorized archives');
const terra61PreviousAssets=terra61PreviousWorks.flatMap(w=>[w.file,w.shot]).sort().map(path=>({path,sha256:createHash('sha256').update(fs.readFileSync(asset(path))).digest('hex')}));
check(terra61PreviousAssets.length===292&&digest(terra61PreviousAssets)==="69566cfb290a649c8e3b9614d1aeeffeb34fba95da4d57c46713529871e2a9a8",'Terra publication must preserve292 previous original files/screenshots');
check(digest(Object.fromEntries(Object.entries(context.window.MODEL_PRICES).filter(([k])=>!RECENT_PRICE_FAMILIES.has(k) && !GPT62_PRICE_FAMILIES.has(k)&&k!=='Hy 4 Flash'&&k!=='Qwen 4 Max'&&k!=='Claude Fable 5.2'&&k!=='Hy 4'&&k!=='GPT-6.1 Terra')))==="5fda08e4222ca6eda065ea103ddff539412538d68d18367d6926ff04929f20a8"&&digest(context.window.MODEL_CONTEXT_PRICES)==="0265511afa5ff143446f074803e0b96c25048a92e108af8a1ab004341e23bad8",'Terra publication must preserve all previously saved prices');
check(PAIR_ORDER.indexOf('gpt61terra')===PAIR_ORDER.indexOf('hy4')-1&&context.window.PAIR_TITLES.gpt61terra==='GPT-6.1 Terra (Ultra·Max) #1','New Terra pair follows Sol and uses explicit V1 title');
const terra61Pair=SITE.pairs().find(p=>p.a.pair==='gpt61terra');
check(terra61Pair?.a.id==="GPT6.1Terra(Ultra)V1"&&terra61Pair?.b.id==="GPT6.1Terra(Ultra)V1-TasksAssignedByOpus5"&&SITE.byId("GPT6.1Terra(Ultra)V2").pair===null,'Terra pair must compare matching V1 originals only');
for(const expected of [
  {
    "id": "GPT6.1Terra(Ultra)V1",
    "group": "A",
    "model": "GPT-6.1 Terra (Ultra·Max) #1",
    "tier": 2,
    "environment": "Codex",
    "pair": "gpt61terra",
    "expectedExact": 64.12,
    "tech": "Canvas2D",
    "needsFloat": false,
    "msaa": false,
    "net": [],
    "jsErrors": 0,
    "issue": null,
    "bytes": 21382,
    "lines": 49,
    "creation": "2026-10-27T02:37:27.565Z",
    "file": "models/GPT6.1Terra(Ultra)V1.html",
    "shot": "assets/shots/GPT6.1Terra(Ultra)V1.jpg",
    "sourceSHA": "afb5e70f114a6c27100adc51f84967ee5fb9e432f04d1005f704b733dd6da388",
    "shotSHA": "d4d4feb4f61b2508ff523d54296a54d7b915250d3a561a1701b8937dd47866cb",
    "scoreDigest": "11ba551ffae3c929b72ce019924f3b6ced981c62bfe0cdd2f47250dfb541b0d8"
  },
  {
    "id": "GPT6.1Terra(Ultra)V2",
    "group": "A",
    "model": "GPT-6.1 Terra (Ultra·Max) #2",
    "tier": 2,
    "environment": "Codex",
    "pair": null,
    "expectedExact": 64.12,
    "tech": "WebGL",
    "needsFloat": false,
    "msaa": true,
    "net": [],
    "jsErrors": 0,
    "issue": null,
    "bytes": 25979,
    "lines": 75,
    "creation": "2026-10-27T02:46:13.933Z",
    "file": "models/GPT6.1Terra(Ultra)V2.html",
    "shot": "assets/shots/GPT6.1Terra(Ultra)V2.jpg",
    "sourceSHA": "e8df0c7cf068760daf1757d8cda8be214076ce9e778c822f62f3b2bb9f0fc1b0",
    "shotSHA": "81d1a0d30a132df9fb1b065908ee3fc7b29a22d3d29974dec507fac1071f7ed4",
    "scoreDigest": "afa0eaca24c67118279161a2256de99d3cb1f7eb1c5fd18a2bfd8ea464c650ad"
  },
  {
    "id": "GPT6.1Terra(Ultra)V1-TasksAssignedByOpus5",
    "group": "B",
    "model": "GPT-6.1 Terra (Ultra·Max)",
    "tier": 1,
    "environment": "Codex",
    "pair": "gpt61terra",
    "expectedExact": 97.25,
    "tech": "WebGL2",
    "needsFloat": false,
    "msaa": false,
    "net": [],
    "jsErrors": 0,
    "issue": null,
    "bytes": 56306,
    "lines": 184,
    "creation": "2026-10-27T02:42:39.521Z",
    "file": "models/GPT6.1Terra(Ultra)V1-TasksAssignedByOpus5.html",
    "shot": "assets/shots/GPT6.1Terra(Ultra)V1-TasksAssignedByOpus5.jpg",
    "sourceSHA": "daadc88d8a94cb09af506eb0ba4dc0342ef50b274adb08e8642c3f21d4718301",
    "shotSHA": "4f00e66b7877586d8795297950c0b8e20391154a91166a52963749dec48bcabe",
    "scoreDigest": "b0fc540c719a7f75482d33a803f67cdb55a7de54e574d88025b82cda76b53379"
  }
]){
 const w=SITE.byId(expected.id),s=SITE.scoreFor(w),r=SITE.personalRecommendationFor(w);
 check(w&&SITE.isVisibleWork(w)&&!SITE.isArchivedWork(w)&&w.group===expected.group&&w.tier===expected.tier&&w.pair===expected.pair,expected.id+': authorized grouping/tier/pair');
 for(const key of ['file','shot','tech','bytes','lines','needsFloat','msaa','jsErrors'])check(w[key]===expected[key],expected.id+': exact supplied '+key);
 check(w.net.length===0&&WORK_CREATION_DATES[w.id]==='261027'&&stripCreationDate(w.model)===expected.model,expected.id+': exact creation date, canonical name and offline source');
 check(createHash('sha256').update(fs.readFileSync(asset(w.file))).digest('hex')===expected.sourceSHA&&createHash('sha256').update(fs.readFileSync(asset(w.shot))).digest('hex')===expected.shotSHA,expected.id+': preserve original and saved screenshot');
 check(digest(SCORES[w.id])===expected.scoreDigest&&SCORES[w.id].reviewedAt==='2026-10-27'&&SCORES[w.id].reviewVersion==='V3-20261027',expected.id+': reuse completed review without scientific evidence drift');
 close(s.exact,EXPECTED_EXACT[expected.id],expected.id+': evidence score');
 check(SITE.environmentName(w)==='Codex'&&r.direction==='up'&&r.count===3&&r.symbols==='△△△'&&r.reason==='能用',expected.id+': requested environment and three green triangles with literal reason');
 const price=SITE.priceFor(w);check(price.input===2&&price.output===7.5&&price.cache===.1&&price.date==='2026-10-27'&&price.source==='https://developers.openai.com/api/docs/models/gpt-6.1-terra'&&SITE.priceCell(w).includes('2 / 7.5 / 0.1'),expected.id+': official highest-context standard price');
 check(SITE.modelLogoFor(w)==='assets/logos/openai.png',expected.id+': OpenAI brand logo');
}


// Hy4: completed reviews and saved screenshots, with exactly four Preview retirements.
const hy4PreviousWorks=WORKS.filter(w=>!FIRST_RATED_V41.has(w.id) && !RECENT_SOLAR_IDS.has(w.id) && !GPT62_SOLAR_IDS.has(w.id) && !SOLAR261116_IDS.has(w.id) && !FABLE52_IDS.has(w.id) && !HY4_IDS.has(w.id));
check(hy4PreviousWorks.length===149&&digest(hy4PreviousWorks)==="9ac952bf95c8f5278457329a677e94922247cdd8240c3c3ca7e39e940e9e5966"&&digest(Object.fromEntries(Object.entries(SCORES).filter(([id])=>!FIRST_RATED_V41.has(id) && !RECENT_SOLAR_IDS.has(id) && !GPT62_SOLAR_IDS.has(id) && !SOLAR261116_IDS.has(id) && !FABLE52_IDS.has(id) && !HY4_IDS.has(id))))==="2040c0d856e044d20947c7bb7271d081d055d73476dddf44eae0eba0238e20a0"&&digest(Object.fromEntries(Object.entries(WORK_CREATION_DATES).filter(([id])=>!FIRST_RATED_V41.has(id) && !RECENT_SOLAR_IDS.has(id) && !GPT62_SOLAR_IDS.has(id) && !SOLAR261116_IDS.has(id) && !FABLE52_IDS.has(id) && !HY4_IDS.has(id))))==="7e0daea2f7525957f4cc206170a6443bcdf1e1504ac7f6399c1ee29fb93ea637",'Hy4 publication preserves149 previous work records, scientific scores, notes and dates');
const hy4PreviousAssets=hy4PreviousWorks.flatMap(w=>[w.file,w.shot]).sort().map(path=>({path,sha256:createHash('sha256').update(fs.readFileSync(asset(path))).digest('hex')}));
check(hy4PreviousAssets.length===298&&digest(hy4PreviousAssets)==="44e2699eb7cb5677eb319d982554b44e8d75a4359b4b0d4ce91860e427cd9fae",'Hy4 publication preserves all298 previous source files and saved screenshots');
check(digest(["DeepSeek-V4-Flash-0731","DeepSeek-V4-Flash-0731-TasksAssignedByOpus5","DeepSeek-V4-Flash-0731-V2-TasksAssignedByOpus5","DeepSeek-V4-Flash-0731-V3-TasksAssignedByOpus5","DeepSeek-V4-Pro-0813-V1","DeepSeekProMax-TasksAssignedByOpus5","DeepSeekV4.1Flash0910(Max)V1","DeepSeekV4.1Flash0910(Max)V1-TasksAssignedByOpus5","DeepSeekV4.1Flash1017(Max)V1","DeepSeekV4.1Flash1017(Max)V1-TasksAssignedByOpus5","DeepSeekV4.1Flash1017(Max)V2","DeepSeekV4.1Flash1017(Max)V2-TasksAssignedByOpus5","DeepSeekV4Pro0813(Max)V1-TasksAssignedByOpus5","DeepSeekV4Pro0813(Max)V2","DeepSeekV4Pro0813(Max)V2-TasksAssignedByOpus5","DeepSeek_V4_Pro_high-1","DeepSeek_V4_Pro_high-2","DeepSeek_V4_Pro_high-3","DoubaoSeedEvolving0827(Max)V1","DoubaoSeedEvolving0827(Max)V1-TasksAssignedByOpus5","Fable5.1(Max)V1","GLM5.2Max","GLM5.2Max-TasksAssignedByOpus5","GLM5.3(Max)V1","GLM5.3(Max)V1-TasksAssignedByOpus5","GLM5.3(Max)V2","GLM5.3(Max)V2-TasksAssignedByOpus5","GLM5.3(Max)V3","GLM5.3Flash(Max)V1","GLM5.3Flash(Max)V1-TasksAssignedByOpus5","GLM5.3Flash(Max)V2","GLM5.3Flash(Max)V2-TasksAssignedByOpus5","GLM_5_1_high-1","GPT5.5xHigh-TasksAssignedByOpus5","GPT5.6Luna(Max)V1","GPT5.6Luna(Max)V2","GPT5.6LunaMax-TasksAssignedByOpus5","GPT5.6Sol(Light)V1","GPT5.6Sol(Light)V1-TasksAssignedByOpus5","GPT5.6Sol(Max)V1","GPT5.6Sol(Max)V1-TasksAssignedByOpus5","GPT5.6Sol(Medium)V1","GPT5.6Sol(Medium)V1-TasksAssignedByOpus5","GPT5.6Sol(high)V1","GPT5.6Sol(high)V1-TasksAssignedByOpus5","GPT5.6Sol(xhigh)V1","GPT5.6Sol(xhigh)V1-TasksAssignedByOpus5","GPT5.6Sol(xhigh)V2","GPT5.6Sol(xhigh)V3","GPT5.6SolUltra","GPT5.6SolUltra-TasksAssignedByOpus5","GPT5.6SolUltra-WebGL2","GPT5.6TerraUltra-TasksAssignedByOpus5","GPT5.6TerraUltra-Three","GPT6.1Sol(Ultra)V1","GPT6.1Sol(Ultra·Max)V1-TasksAssignedByOpus5","GPT6.1Sol(xhigh)V1-TasksAssignedByOpus5","GPT6.1Terra(Ultra)V1","GPT6.1Terra(Ultra)V1-TasksAssignedByOpus5","GPT6.1Terra(Ultra)V2","GPT6Astra(Light)V1","GPT6Astra(Light)V1-TasksAssignedByOpus5","GPT6Astra(Max)V1","GPT6Astra(Medium)V1-TasksAssignedByOpus5","GPT6Astra(Ultra)V1","GPT6Astra(xhigh)V1","GPT6Luna(Max)V1","GPT6Luna(Max)V1-TasksAssignedByOpus5","GPT_5_5_xhigh","Gemini3.1Pro-TasksAssignedByOpus5","Gemini3.5Flash-TasksAssignedByOpus5","Gemini3.6Flash(high)V0","Gemini3.6Flash-TasksAssignedByOpus5","Gemini3.7Flash(high)V1","Gemini3.7Flash(high)V1-TasksAssignedByOpus5","Gemini3.8Flash(high)V1","Gemini3.8Flash(high)V1-TasksAssignedByOpus5","Gemini3.8Flash(high)V2","Gemini3.8Flash(high)V2-TasksAssignedByOpus5","Gemini_3_5_flash_high","Grok4.5","Grok4.6(xhigh)V1","Grok4.6(xhigh)V1-TasksAssignedByOpus5","Grok4.7(xhigh)V1","Grok4.7(xhigh)V1-TasksAssignedByOpus5","Haiku5.5(Ultracode)V1","Haiku5.5(Ultracode)V1-TasksAssignedByOpus5","Haiku5.5(Ultracode·Max)V1","Haiku5.5(Ultracode·Max)V1-TasksAssignedByOpus5","Hy3","Hy3-TasksAssignedByOpus5","KimiK3(Max)V2","KimiK3(Max)V2-TasksAssignedByOpus5","KimiK3(Max)V3","KimiK3.1Pro(Max)V1","KimiK3.1Pro(Max)V1-TasksAssignedByOpus5","KimiK3Max","KimiK3Max-TasksAssignedByOpus5","LongCat2.0","LongCat2.0-TasksAssignedByOpus5","MiMo2.6Flash(Unknown)V1","MiMo2.6Flash(Unknown)V1-TasksAssignedByOpus5","MiMo2.6Pro(Unknown)V1","MiMo2.6Pro(Unknown)V1-TasksAssignedByOpus5","MiMoXProPreview(Unknown)V1","MiMoXProPreview(Unknown)V1-TasksAssignedByOpus5","Mimo_2_5_Pro_high-1","MiniMaxM3(high)V2-TasksAssignedByOpus5","MiniMaxM3-TasksAssignedByOpus5","MiniMaxM3.1Flash(Max)V1","MiniMaxM3.1Flash(Max)V1-TasksAssignedByOpus5","MiniMaxM3.1Flash(Max)V2","MiniMaxM3.1FlashPreview(Max)V1","MiniMaxM3.1FlashPreview(Max)V1-TasksAssignedByOpus5","MiniMax_M3_thinking-1","MuseSpark1.3Contributor(xhigh)V1","MuseSpark1.3Contributor(xhigh)V1-TasksAssignedByOpus5","MuseSpark1.3Contributor(xhigh)V2","MuseSpark1.3Contributor(xhigh)V2-TasksAssignedByOpus5","OmenAlpha(Max)V1","OmenAlpha(Max)V1-TasksAssignedByOpus5","Opus4.8Ultra-TasksAssignedByOpus5","Opus5(Low)V1-TasksAssignedByOpus5","Opus5(Max)V1","Opus5.5(Max)V1","Opus5Ultra-TasksAssignedByOpus5","Opus5Ultra-WebGL2","Opus_4_8_Max","Qwen3.7Max","Qwen3.8Flash(xhigh)V1","Qwen3.8Flash(xhigh)V1-TasksAssignedByOpus5","Qwen3.8Max(Max)V1","Qwen3.8Max(Max)V1-TasksAssignedByOpus5","Qwen3.8Max(Max)V2","Qwen3.8Max(Max)V3","Qwen3.8Max-TasksAssignedByOpus5","Qwen3.8Max-inQoder","Qwen3.8MaxV1-inQoder","Qwen3.8MaxV2","Qwen3.8MaxV2-TasksAssignedByOpus5","Sonnet5.5(Max)V1","Sonnet5Ultra","Sonnet5Ultra-TasksAssignedByOpus5","Step5Preview(high)V1","Step5Preview(high)V1-TasksAssignedByOpus5"].filter(id=>!RETIRED_KIMIK3_IDS.has(id)).filter(id=>!MINIMAX_FLASH_IDS.has(id)).map(id=>[id,SITE.personalRecommendationFor(SITE.byId(id))]))==="a661a2ed06d10113646e8715405feddfcd6b7dd3e276986683a1f28d0f14ebcf",'Preserve137 pre-Hy4 recommendations outside authorized archives');
check(digest(Object.fromEntries(Object.entries(context.window.MODEL_PRICES).filter(([family])=>!RECENT_PRICE_FAMILIES.has(family) && !GPT62_PRICE_FAMILIES.has(family)&&family!=='Hy 4 Flash'&&family!=='Qwen 4 Max'&&family!=='Claude Fable 5.2'&&family!=='Hy 4')))==="fb76642592e89b4482ab0b9aecbf531f5aaca5ea5c52f54af08dfba0e20ab773"&&digest(context.window.MODEL_CONTEXT_PRICES)==="0265511afa5ff143446f074803e0b96c25048a92e108af8a1ab004341e23bad8",'All previously saved prices remain unchanged');
for(const expected of [{"id":"Hy4Preview(high)V1","reason":"绝版测试。已经降智。"},{"id":"Hy4Preview(high)V2","reason":"绝版测试。已经降智。"},{"id":"Hy4Preview(high)V1-TasksAssignedByOpus5","reason":"绝版测试。已经降智。"},{"id":"Hy4Preview(high)V2-TasksAssignedByOpus5","reason":"绝版测试。已经降智。"}]){const w=SITE.byId(expected.id),r=SITE.personalRecommendationFor(w);check(SITE.isArchivedWork(w)&&!SITE.isVisibleWork(w)&&r.direction==='legacy'&&r.symbols==='-'&&r.count===0&&r.sortValue===0&&r.reason===expected.reason&&r.tooltip==='老模型都不推荐使用',expected.id+': archive Preview, retain author reason and use dash recommendation');}
check(!SITE.pairs().some(p=>['hy4v1','hy4v2'].includes(p.a.pair))&&SITE.pairs(archivedWorks).filter(p=>['hy4v1','hy4v2'].includes(p.a.pair)).length===2,'Only historical Hy4 Preview pairs move to archived comparisons');
check(PAIR_ORDER[49]==='hy4'&&context.window.PAIR_TITLES.hy4==='Hy 4 (high)','New Hy4 pair uses a separate canonical key and title');
const hy4Pair=SITE.pairs().find(p=>p.a.pair==='hy4');check(hy4Pair?.a.id==="Hy4(high)V1"&&hy4Pair?.b.id==="Hy4(high)V1-TasksAssignedByOpus5",'Hy4 comparison pairs exactly the matching new A/B files');
for(const expected of [
  {
    "id": "Hy4(high)V1",
    "group": "A",
    "model": "Hy 4 (high)",
    "tier": 2,
    "environment": "WorkBuddy",
    "pair": "hy4",
    "expectedExact": 76.07,
    "tech": "WebGL2",
    "needsFloat": false,
    "msaa": false,
    "net": [],
    "jsErrors": 0,
    "issue": null,
    "bytes": 90375,
    "lines": 1905,
    "creation": "2026-11-04T08:41:25.624Z",
    "file": "models/Hy4(high)V1.html",
    "shot": "assets/shots/Hy4(high)V1.jpg",
    "sourceSHA": "669ee2cacf7e1a534e7999748c926e81401f77b3a0ff7bf997a154b235a60570",
    "shotSHA": "c594e29f0660193638eb489062aed876c79b6a2f96716a8cef7574e0a816591a",
    "scoreDigest": "36e092be0284d7b791e56564a11a4a57491e1cf2366e77f3ad95c5963af15db3"
  },
  {
    "id": "Hy4(high)V1-TasksAssignedByOpus5",
    "group": "B",
    "model": "Hy 4 (high)",
    "tier": 1,
    "environment": "WorkBuddy",
    "pair": "hy4",
    "expectedExact": 96.48333333333333,
    "tech": "WebGL2",
    "needsFloat": false,
    "msaa": true,
    "net": [],
    "jsErrors": 0,
    "issue": null,
    "bytes": 89825,
    "lines": 1511,
    "creation": "2026-11-04T08:41:20.188Z",
    "file": "models/Hy4(high)V1-TasksAssignedByOpus5.html",
    "shot": "assets/shots/Hy4(high)V1-TasksAssignedByOpus5.jpg",
    "sourceSHA": "b503f73052803c352956e594cfa118a47906c1803f60ce3ff2a2f3a865704344",
    "shotSHA": "9045386fb58e3f4f72676e7e9d371125842bcdfee65cdb7b2cf515ee990e6c7f",
    "scoreDigest": "a15708ffcee82e061c4dfeded0087ca81b7e84f867b054ff4b9363da8e4350b7"
  }
]){
 const w=SITE.byId(expected.id),score=SITE.scoreFor(w),r=SITE.personalRecommendationFor(w);
 check(w&&SITE.isVisibleWork(w)&&w.group===expected.group&&w.tier===expected.tier&&w.pair==='hy4',expected.id+': active group/tier/pair');
 for(const key of ['file','shot','tech','bytes','lines','needsFloat','msaa','jsErrors'])check(w[key]===expected[key],expected.id+': supplied '+key);
 check(WORK_CREATION_DATES[w.id]==='261104'&&stripCreationDate(w.model)===expected.model&&w.net.length===0,expected.id+': canonical name, filesystem date and no external dependencies');
 check(createHash('sha256').update(fs.readFileSync(asset(w.file))).digest('hex')===expected.sourceSHA&&createHash('sha256').update(fs.readFileSync(asset(w.shot))).digest('hex')===expected.shotSHA,expected.id+': unchanged original source and reused screenshot');
 check(digest(SCORES[w.id])===expected.scoreDigest&&SCORES[w.id].reviewedAt==='2026-11-04'&&SCORES[w.id].reviewVersion==='V3-20261104'&&score.fatal===null,expected.id+': completed scientific review is reused unchanged');
 close(score.exact,EXPECTED_EXACT[expected.id],expected.id+': evidence score');
 check(SITE.environmentName(w)==='WorkBuddy'&&r.direction==='up'&&r.count===2&&r.symbols==='△△'&&r.reason==='对付用吧',expected.id+': literal author environment/recommendation/reason');
 const price=SITE.priceFor(w);check(price.input===.834&&price.output===2.501&&price.cache===.042&&price.date==='2026-11-04'&&price.source==='https://www.tencentcloud.com/document/product/1300/78937'&&price.note===null,expected.id+': official standard USD pricing excludes the temporary50percent discount');
 check(SITE.priceCell(w).includes('0.834 / 2.501 / 0.042')&&SITE.modelLogoFor(w)==='assets/logos/hy.png',expected.id+': price cell and existing Hy logo');
}


// Kimi K3 retirement changes membership and dash recommendations only.
const kimik3AllAssets=WORKS.filter(w=>!FIRST_RATED_V41.has(w.id) && !RECENT_SOLAR_IDS.has(w.id) && !GPT62_SOLAR_IDS.has(w.id) && !SOLAR261116_IDS.has(w.id) && !FABLE52_IDS.has(w.id)).flatMap(w=>[w.file,w.shot]).sort().map(path=>({path,sha256:createHash('sha256').update(fs.readFileSync(asset(path))).digest('hex')}));
check(digest(WORKS.filter(w=>!FIRST_RATED_V41.has(w.id) && !RECENT_SOLAR_IDS.has(w.id) && !GPT62_SOLAR_IDS.has(w.id) && !SOLAR261116_IDS.has(w.id) && !FABLE52_IDS.has(w.id)))==="82f7a9d4a40022b1a7b5ad0e9d11fd9819f08175c9daec16adf2580e01060993"&&digest(Object.fromEntries(Object.entries(SCORES).filter(([id])=>!FIRST_RATED_V41.has(id) && !RECENT_SOLAR_IDS.has(id) && !GPT62_SOLAR_IDS.has(id) && !SOLAR261116_IDS.has(id) && !FABLE52_IDS.has(id))))==="74f4a8f617e02d46470edd09c7e0e3b44a1bc30d0028466e825e245c3909bd69"&&digest(Object.fromEntries(Object.entries(WORK_CREATION_DATES).filter(([id])=>!FIRST_RATED_V41.has(id) && !RECENT_SOLAR_IDS.has(id) && !GPT62_SOLAR_IDS.has(id) && !SOLAR261116_IDS.has(id) && !FABLE52_IDS.has(id))))==="bcddc338dcaa22cb65be25d9195bc62854d84f6795c7d8524a928e8cc80d3868",'Kimi K3 retirement preserves all151 work records, complete scientific scores, notes and filesystem dates');
check(kimik3AllAssets.length===302&&digest(kimik3AllAssets)==="709439b731bce10d4c4d238b9ff6552c553f73a2fba45c26cd8e7d741e516795",'Kimi K3 retirement preserves every302 original model/screenshot file');
check(digest(Object.fromEntries(Object.entries(context.window.MODEL_PRICES).filter(([family])=>!RECENT_PRICE_FAMILIES.has(family) && !GPT62_PRICE_FAMILIES.has(family)&&family!=='Hy 4 Flash'&&family!=='Qwen 4 Max'&&family!=='Claude Fable 5.2')))==="315cf9c5fc060758a38fe4835258899b4efd9df95cfa669be8d71b47ef6a21c4"&&digest(context.window.MODEL_CONTEXT_PRICES)==="0265511afa5ff143446f074803e0b96c25048a92e108af8a1ab004341e23bad8"&&digest(PAIR_ORDER.filter(key=>key!=='hy4flash'&&key!=='gpt62sol'&&key!=='deepseekv41flash1214'&&key!=='gpt63astralight'&&key!=='antiyn28'&&key!=='antiyn27'&&key!=='gemini4helium'&&key!=='kimik32flash'&&!['gemini4carbon','gemini4neon','hy41flash'].includes(key)))==="d5f2b1ad51a878eef95845f407890ca2a8b4f7bf4dd071ab4c6a978db1c0f540"&&digest(Object.fromEntries(Object.entries(context.window.PAIR_TITLES).filter(([key])=>key!=='hy4flash'&&key!=='gpt62sol'&&key!=='deepseekv41flash1214'&&key!=='gpt63astralight'&&key!=='antiyn28'&&key!=='antiyn27'&&key!=='gemini4helium'&&key!=='kimik32flash'&&!['gemini4carbon','gemini4neon','hy41flash'].includes(key))))==="7e2216715a18a9eec2fd02d5a4a3a8236ba0f6ff37440b89643ecfa6b2869faf",'Kimi K3 retirement preserves all saved prices and historical pair definitions');
check(digest(["DeepSeek-V4-Flash-0731","DeepSeek-V4-Flash-0731-TasksAssignedByOpus5","DeepSeek-V4-Flash-0731-V2-TasksAssignedByOpus5","DeepSeek-V4-Flash-0731-V3-TasksAssignedByOpus5","DeepSeek-V4-Pro-0813-V1","DeepSeekProMax-TasksAssignedByOpus5","DeepSeekV4.1Flash0910(Max)V1","DeepSeekV4.1Flash0910(Max)V1-TasksAssignedByOpus5","DeepSeekV4.1Flash1017(Max)V1","DeepSeekV4.1Flash1017(Max)V1-TasksAssignedByOpus5","DeepSeekV4.1Flash1017(Max)V2","DeepSeekV4.1Flash1017(Max)V2-TasksAssignedByOpus5","DeepSeekV4Pro0813(Max)V1-TasksAssignedByOpus5","DeepSeekV4Pro0813(Max)V2","DeepSeekV4Pro0813(Max)V2-TasksAssignedByOpus5","DeepSeek_V4_Pro_high-1","DeepSeek_V4_Pro_high-2","DeepSeek_V4_Pro_high-3","DoubaoSeedEvolving0827(Max)V1","DoubaoSeedEvolving0827(Max)V1-TasksAssignedByOpus5","Fable5.1(Max)V1","GLM5.2Max","GLM5.2Max-TasksAssignedByOpus5","GLM5.3(Max)V1","GLM5.3(Max)V1-TasksAssignedByOpus5","GLM5.3(Max)V2","GLM5.3(Max)V2-TasksAssignedByOpus5","GLM5.3(Max)V3","GLM5.3Flash(Max)V1","GLM5.3Flash(Max)V1-TasksAssignedByOpus5","GLM5.3Flash(Max)V2","GLM5.3Flash(Max)V2-TasksAssignedByOpus5","GLM_5_1_high-1","GPT5.5xHigh-TasksAssignedByOpus5","GPT5.6Luna(Max)V1","GPT5.6Luna(Max)V2","GPT5.6LunaMax-TasksAssignedByOpus5","GPT5.6Sol(Light)V1","GPT5.6Sol(Light)V1-TasksAssignedByOpus5","GPT5.6Sol(Max)V1","GPT5.6Sol(Max)V1-TasksAssignedByOpus5","GPT5.6Sol(Medium)V1","GPT5.6Sol(Medium)V1-TasksAssignedByOpus5","GPT5.6Sol(high)V1","GPT5.6Sol(high)V1-TasksAssignedByOpus5","GPT5.6Sol(xhigh)V1","GPT5.6Sol(xhigh)V1-TasksAssignedByOpus5","GPT5.6Sol(xhigh)V2","GPT5.6Sol(xhigh)V3","GPT5.6SolUltra","GPT5.6SolUltra-TasksAssignedByOpus5","GPT5.6SolUltra-WebGL2","GPT5.6TerraUltra-TasksAssignedByOpus5","GPT5.6TerraUltra-Three","GPT6.1Sol(Ultra)V1","GPT6.1Sol(Ultra·Max)V1-TasksAssignedByOpus5","GPT6.1Sol(xhigh)V1-TasksAssignedByOpus5","GPT6.1Terra(Ultra)V1","GPT6.1Terra(Ultra)V1-TasksAssignedByOpus5","GPT6.1Terra(Ultra)V2","GPT6Astra(Light)V1","GPT6Astra(Light)V1-TasksAssignedByOpus5","GPT6Astra(Max)V1","GPT6Astra(Medium)V1-TasksAssignedByOpus5","GPT6Astra(Ultra)V1","GPT6Astra(xhigh)V1","GPT6Luna(Max)V1","GPT6Luna(Max)V1-TasksAssignedByOpus5","GPT_5_5_xhigh","Gemini3.1Pro-TasksAssignedByOpus5","Gemini3.5Flash-TasksAssignedByOpus5","Gemini3.6Flash(high)V0","Gemini3.6Flash-TasksAssignedByOpus5","Gemini3.7Flash(high)V1","Gemini3.7Flash(high)V1-TasksAssignedByOpus5","Gemini3.8Flash(high)V1","Gemini3.8Flash(high)V1-TasksAssignedByOpus5","Gemini3.8Flash(high)V2","Gemini3.8Flash(high)V2-TasksAssignedByOpus5","Gemini_3_5_flash_high","Grok4.5","Grok4.6(xhigh)V1","Grok4.6(xhigh)V1-TasksAssignedByOpus5","Grok4.7(xhigh)V1","Grok4.7(xhigh)V1-TasksAssignedByOpus5","Haiku5.5(Ultracode)V1","Haiku5.5(Ultracode)V1-TasksAssignedByOpus5","Haiku5.5(Ultracode·Max)V1","Haiku5.5(Ultracode·Max)V1-TasksAssignedByOpus5","Hy3","Hy3-TasksAssignedByOpus5","Hy4(high)V1","Hy4(high)V1-TasksAssignedByOpus5","Hy4Preview(high)V1","Hy4Preview(high)V1-TasksAssignedByOpus5","Hy4Preview(high)V2","Hy4Preview(high)V2-TasksAssignedByOpus5","KimiK3.1Pro(Max)V1","KimiK3.1Pro(Max)V1-TasksAssignedByOpus5","LongCat2.0","LongCat2.0-TasksAssignedByOpus5","MiMo2.6Flash(Unknown)V1","MiMo2.6Flash(Unknown)V1-TasksAssignedByOpus5","MiMo2.6Pro(Unknown)V1","MiMo2.6Pro(Unknown)V1-TasksAssignedByOpus5","MiMoXProPreview(Unknown)V1","MiMoXProPreview(Unknown)V1-TasksAssignedByOpus5","Mimo_2_5_Pro_high-1","MiniMaxM3(high)V2-TasksAssignedByOpus5","MiniMaxM3-TasksAssignedByOpus5","MiniMaxM3.1Flash(Max)V1","MiniMaxM3.1Flash(Max)V1-TasksAssignedByOpus5","MiniMaxM3.1Flash(Max)V2","MiniMaxM3.1FlashPreview(Max)V1","MiniMaxM3.1FlashPreview(Max)V1-TasksAssignedByOpus5","MiniMax_M3_thinking-1","MuseSpark1.3Contributor(xhigh)V1","MuseSpark1.3Contributor(xhigh)V1-TasksAssignedByOpus5","MuseSpark1.3Contributor(xhigh)V2","MuseSpark1.3Contributor(xhigh)V2-TasksAssignedByOpus5","OmenAlpha(Max)V1","OmenAlpha(Max)V1-TasksAssignedByOpus5","Opus4.8Ultra-TasksAssignedByOpus5","Opus5(Low)V1-TasksAssignedByOpus5","Opus5(Max)V1","Opus5.5(Max)V1","Opus5Ultra-TasksAssignedByOpus5","Opus5Ultra-WebGL2","Opus_4_8_Max","Qwen3.7Max","Qwen3.8Flash(xhigh)V1","Qwen3.8Flash(xhigh)V1-TasksAssignedByOpus5","Qwen3.8Max(Max)V1","Qwen3.8Max(Max)V1-TasksAssignedByOpus5","Qwen3.8Max(Max)V2","Qwen3.8Max(Max)V3","Qwen3.8Max-TasksAssignedByOpus5","Qwen3.8Max-inQoder","Qwen3.8MaxV1-inQoder","Qwen3.8MaxV2","Qwen3.8MaxV2-TasksAssignedByOpus5","Sonnet5.5(Max)V1","Sonnet5Ultra","Sonnet5Ultra-TasksAssignedByOpus5","Step5Preview(high)V1","Step5Preview(high)V1-TasksAssignedByOpus5"].filter(id=>!MINIMAX_FLASH_IDS.has(id)).map(id=>[id,SITE.personalRecommendationFor(SITE.byId(id))]))==="b6f0778c5801c49a356d54c7c581eb61f6e6bf1027fc2f83b0290c33ed479963",'Preserve the 143 recommendation records outside old K3 with the authorized archive dashes');
for(const id of RETIRED_KIMIK3_IDS){const w=SITE.byId(id),r=SITE.personalRecommendationFor(w);check(SITE.isArchivedWork(w)&&!SITE.isVisibleWork(w)&&r.symbols==='-'&&r.direction==='legacy'&&r.count===0&&r.sortValue===0&&r.reason==='性价比不够'&&r.tooltip==='老模型都不推荐使用',id+': archive all old K3 runs with dash recommendation and original reason');check((w.group === 'A' ? isArchiveV41(SCORES[id]) : SCORES[id].reviewedAt==='2026-10-17'&&SCORES[id].reviewVersion==='V3-20261017'),id+': completed review provenance stays unchanged');}
check(!SITE.pairs().some(p=>['kimik3','kimik3v2'].includes(p.a.pair))&&SITE.pairs(archivedWorks).filter(p=>['kimik3','kimik3v2'].includes(p.a.pair)).length===2,'Both old K3 comparison pairs move to the archive');
for(const id of ["KimiK3.1Pro(Max)V1","KimiK3.1Pro(Max)V1-TasksAssignedByOpus5"])check(SITE.isVisibleWork(SITE.byId(id))&&!SITE.isArchivedWork(SITE.byId(id)),id+': exact K3 scope must retain K3.1 Pro as current');


// Fable5.2: independently reviewed task entry; old model evidence remains frozen above.
{
 const expected={"id":"Fable5.2(Low)V1-TasksAssignedByOpus5","file":"models/Fable5.2(Low)V1-TasksAssignedByOpus5.html","shot":"assets/shots/Fable5.2(Low)V1-TasksAssignedByOpus5.jpg","bytes":76870,"lines":976,"sourceSHA":"06e68070b9e37c732d2642f1a0f9f955936fbb5a2fa25f57fd98841ca7f6ee9b","shotSHA":"729b45febc03b26feca920124f82b57c232d3e2e48c25922636bc5c69079f98d","scoreDigest":"d39be4c374fd32a2e14a5b6bcac73d6715121975b731cbe223696b30c472f98d"},w=SITE.byId(expected.id),score=SITE.scoreFor(w),rec=SITE.personalRecommendationFor(w);
 check(w&&SITE.isVisibleWork(w)&&!SITE.isArchivedWork(w)&&w.group==='B'&&w.tier===1&&w.pair===null&&stripCreationDate(w.model)==='Claude Fable 5.2 (Low)'&&WORK_CREATION_DATES[w.id]==='261110','Fable5.2 is an unpaired current T1 task entry with its filesystem creation date');
 for(const key of ['file','shot','bytes','lines'])check(w[key]===expected[key],'Fable5.2 supplied '+key);
 check(w.tech==='WebGL2'&&w.msaa&&!w.needsFloat&&w.net.length===0&&w.jsErrors===0,'Fable5.2 observed offline renderer metadata');
 check(createHash('sha256').update(fs.readFileSync(asset(w.file))).digest('hex')===expected.sourceSHA&&createHash('sha256').update(fs.readFileSync(asset(w.shot))).digest('hex')===expected.shotSHA,'Preserve the supplied Fable5.2 HTML and its saved screenshot');
 check(digest(SCORES[w.id])===expected.scoreDigest&&SCORES[w.id].reviewedAt==='2026-11-10'&&SCORES[w.id].reviewVersion==='V3-20261110'&&score.total===98.5&&score.evidenceBase===100&&score.fatal===null,'Fable5.2 completed task review retains the original base and V5 total without tier adjustment');
 check(SITE.environmentName(w)==='Claude Code'&&rec.direction==='up'&&rec.count===5&&rec.symbols==='△△△△△'&&rec.reason==='20m·$9.0','Preserve the literal Fable5.2 author recommendation, cost reason and environment');
 const p=SITE.priceFor(w);check(p.input===8&&p.output===40&&p.cache===.2&&p.date==='2026-11-10'&&p.source==="https://platform.claude.com/docs/en/models/fable-5-2/overview"&&p.note===null,'Fable5.2 official standard USD/M pricing');
 check(SITE.modelLogoFor(w)==='assets/logos/anthropic.png'&&SITE.priceCell(w).includes('8 / 40 / 0.2'),'Fable5.2 Anthropic logo and price cell');
}

// Preserve earlier asset and provenance checks as new scores are published.
const ratedPreviousWorks=WORKS.filter(w=>!RECENT_SOLAR_IDS.has(w.id) && !GPT62_SOLAR_IDS.has(w.id) && !SOLAR261116_IDS.has(w.id)&&!FIRST_RATED_V41.has(w.id));
check(ratedPreviousWorks.length===152&&digest(ratedPreviousWorks)==="37270871861c116335c47ebdfa2eea8e0f1e55c0b2a7706b79cfdac15f6ecb3f"&&digest(Object.fromEntries(Object.entries(SCORES).filter(([id])=>!RECENT_SOLAR_IDS.has(id) && !GPT62_SOLAR_IDS.has(id) && !SOLAR261116_IDS.has(id)&&!FIRST_RATED_V41.has(id))))==="7a1e0da853539bb02e9923fd09d144a7d29842727f2724d04d9a91ed352276fd"&&digest(Object.fromEntries(Object.entries(WORK_CREATION_DATES).filter(([id])=>!RECENT_SOLAR_IDS.has(id) && !GPT62_SOLAR_IDS.has(id) && !SOLAR261116_IDS.has(id)&&!FIRST_RATED_V41.has(id))))==="4e318f1b4fb66812d066825a0fa5897f5d4191ad7505473a1a214dcf70d571d4",'Unrated addition preserves all152 prior metadata, scores and dates');
check(SITE.scoreStats().wholeGroup.all.a.n === 37, 'All current one-line entries must contribute to statistics');
{
  const w = SITE.byId(ORCHESTRATOR_A);
  check(w.group === 'A' && w.pair === null && SITE.isVisibleWork(w) && SITE.workTier(w) === 2
    && WORK_CREATION_DATES[w.id] === '261225' && SITE.environmentName(w) === 'Antigravity',
    'Orchestrator Gemini is an independent active one-line entry');
  check(w.tech === 'Three.js' && w.lines === 4492 && w.bytes === 195800 && w.net.includes('cdn.jsdelivr.net')
    && SITE.scoreFor(w).effectiveMoons === 13 && SITE.priceFor(w) === null,
    'Orchestrator Gemini retains its runtime evidence and has no combined token rate');
  for (const [path, hash] of [
    [w.file, '4b285d0ed6414084057d67cda39cd87f4a984b8d0b19ee878666c67018446cdc'],
    [w.shot, 'fb33f530d4c41d51331ecb013cf907577fdfc2367f0ae5811380ebee49267ea7']
  ]) check(createHash('sha256').update(fs.readFileSync(asset(path))).digest('hex') === hash, 'Preserve Orchestrator Gemini asset ' + path);
}
{
  const w = SITE.byId(SONNET56_A), rec = SITE.personalRecommendationFor(w);
  check(w.group === 'A' && SITE.workTier(w) === 0 && w.pair === null && SITE.isVisibleWork(w) && WORK_CREATION_DATES[w.id] === '261224', 'Sonnet 5.6 is an active one-line T0 entry');
  check(w.bytes === 2724857 && w.lines === 39462 && w.tech === 'WebGL2' && SITE.environmentName(w) === 'Claude Code', 'Sonnet 5.6 source metadata');
  check(rec.symbols === '△△△△△' && rec.reason === '', 'Sonnet 5.6 has five recommendations and a blank reason');
  const price = context.window.MODEL_PRICES['Claude Sonnet 5.6'];
  check(price.source === 'https://platform.claude.com/docs/en/models/sonnet-5-6/overview' && price.date === '2026-12-24', 'Sonnet 5.6 official price source and verification date');
  const gallery = SITE.tieredGallery(visibleWorks.filter(work => work.group === 'A'));
  check(gallery.includes(w.shot) && gallery.indexOf(w.shot) < gallery.indexOf(SITE.byId(OPUS56_A).shot), 'Sonnet 5.6 leads the one-line gallery');
  for (const [path, hash] of [
    [w.file, '67e1f6a027f64f6adbfc84c3acb5fbf674e0e4072584d3ba16c1b92ad8b0e964'],
    [w.shot, '8467525abdb4e8b87744c464ed38c08a826f066d1d09a09247c32f49eea0eff2']
  ]) check(createHash('sha256').update(fs.readFileSync(asset(path))).digest('hex') === hash, 'Preserve original Sonnet 5.6 asset ' + path);
}
{
  const w = SITE.byId(OPUS56_A), rec = SITE.personalRecommendationFor(w);
  check(w.group === 'A' && w.tier === 0 && w.rank === -3 && w.pair === null && SITE.isVisibleWork(w) && WORK_CREATION_DATES[w.id] === '261223', 'Opus 5.6 is listed in the active one-line list');
  check(w.bytes === 856360 && w.lines === 4553 && w.tech === 'WebGL2' && w.note === null && SITE.environmentName(w) === 'Claude Code', 'Opus 5.6 source metadata');
  check(rec.symbols === '△△△△△' && rec.reason === '', 'Opus 5.6 has five recommendations and a blank reason');
  const gallery = SITE.tieredGallery(visibleWorks.filter(work => work.group === 'A'));
  check(gallery.includes(w.shot) && gallery.indexOf(w.shot) < gallery.indexOf('assets/shots/Fable5.2(Max)V1.jpg'), 'Opus 5.6 precedes Fable 5.2 in the gallery');
  for (const [path, hash] of [
    [w.file, '60ddfa2594e6da1c6bd9a91addc0525bf2626d048c0e252e8f676d65e606e8e1'],
    [w.shot, '67961aee657fae7011e6c4d1e7ad82ccbee990dffcac08652469388c810c9167']
  ]) check(createHash('sha256').update(fs.readFileSync(asset(path))).digest('hex') === hash, 'Preserve original Opus 5.6 asset ' + path);
}
{const w=SITE.byId("Fable5.2(Max)V1"),rec=SITE.personalRecommendationFor(w);
 check(w&&w.group==='A'&&w.tier===0&&w.rank===-2&&w.pair===null&&SITE.isVisibleWork(w)&&WORK_CREATION_DATES[w.id]==='261110'&&stripCreationDate(w.model)==='Claude Fable 5.2 (Max)','Fable5.2 Max canonical current unpaired T0 metadata');
 check(w.bytes===5644721&&w.lines===5044&&w.tech==='WebGL2'&&w.net.length===0&&w.note===null&&SITE.environmentName(w)==='Claude Code','Fable5.2 Max supplied file and source metadata');
 check(rec.direction==='up'&&rec.count===5&&rec.symbols==='△△△△△'&&rec.reason==='3h21m·$162.90','Fable5.2 Max literal author cost and five recommendations');
 for(const f of [{"path":"models/Fable5.2(Max)V1.html","sha256":"0230b97ca6eaab2e6ef8ea008e8389a240edc8bbca349e7c48253687d6989959"},{"path":"assets/shots/Fable5.2(Max)V1.jpg","sha256":"be33d45dc91628508229caf3110da956574fa5101ae8cb00f711320ae8f4f602"}])check(createHash('sha256').update(fs.readFileSync(asset(f.path))).digest('hex')===f.sha256,'Preserve new supplied source and saved screenshot '+f.path);
 for(const direction of [1,-1]){const rows=SITE.tableDisplayRows(visibleWorks.filter(w=>w.group==='A'),'score',direction,'zh');check(rows.every((r,i)=>!i || (EXPECTED_EXACT[r.id]-EXPECTED_EXACT[rows[i-1].id])*direction>=0),'Scores sort both ways without pinned entries');}
 check(SITE.tieredGallery(visibleWorks.filter(w=>w.group==='A')).indexOf(w.shot)>SITE.tieredGallery(visibleWorks.filter(w=>w.group==='A')).indexOf('assets/shots/Opus5.5(Max)V1.jpg'),'Fable 5.2 follows Opus 5.5 in the gallery');
}


// 2026-11-16 solar additions: frozen originals, reused screenshots and literal author metadata.
const solar261116PreviousWorks=WORKS.filter(w=>!RECENT_SOLAR_IDS.has(w.id) && !GPT62_SOLAR_IDS.has(w.id) && !SOLAR261116_IDS.has(w.id));
check(solar261116PreviousWorks.length===153&&digest(solar261116PreviousWorks)==="053a3f3a0d7e252c5e13471445552fdeadf1b57189e139809698ce7054e3723d"&&digest(Object.fromEntries(Object.entries(SCORES).filter(([id])=>!RECENT_SOLAR_IDS.has(id) && !GPT62_SOLAR_IDS.has(id) && !SOLAR261116_IDS.has(id))))==="2213cbb256a560d4fbae1f6bb1b24310a618908e38887751ed1a9ddab2136f67"&&digest(Object.fromEntries(Object.entries(WORK_CREATION_DATES).filter(([id])=>!RECENT_SOLAR_IDS.has(id) && !GPT62_SOLAR_IDS.has(id) && !SOLAR261116_IDS.has(id))))==="54639e0c5033feff0af363276df3c15a4d11a20272e2ab4698ca648dc0bc0f8f",'Preserve all153 prior metadata, score evidence and filesystem dates');
check(digest(["DeepSeek-V4-Flash-0731","DeepSeek-V4-Flash-0731-TasksAssignedByOpus5","DeepSeek-V4-Flash-0731-V2-TasksAssignedByOpus5","DeepSeek-V4-Flash-0731-V3-TasksAssignedByOpus5","DeepSeek-V4-Pro-0813-V1","DeepSeekProMax-TasksAssignedByOpus5","DeepSeekV4.1Flash0910(Max)V1","DeepSeekV4.1Flash0910(Max)V1-TasksAssignedByOpus5","DeepSeekV4.1Flash1017(Max)V1","DeepSeekV4.1Flash1017(Max)V1-TasksAssignedByOpus5","DeepSeekV4.1Flash1017(Max)V2","DeepSeekV4.1Flash1017(Max)V2-TasksAssignedByOpus5","DeepSeekV4Pro0813(Max)V1-TasksAssignedByOpus5","DeepSeekV4Pro0813(Max)V2","DeepSeekV4Pro0813(Max)V2-TasksAssignedByOpus5","DeepSeek_V4_Pro_high-1","DeepSeek_V4_Pro_high-2","DeepSeek_V4_Pro_high-3","DoubaoSeedEvolving0827(Max)V1","DoubaoSeedEvolving0827(Max)V1-TasksAssignedByOpus5","Fable5.1(Max)V1","Fable5.2(Low)V1-TasksAssignedByOpus5","Fable5.2(Max)V1","GLM5.2Max","GLM5.2Max-TasksAssignedByOpus5","GLM5.3(Max)V1","GLM5.3(Max)V1-TasksAssignedByOpus5","GLM5.3(Max)V2","GLM5.3(Max)V2-TasksAssignedByOpus5","GLM5.3(Max)V3","GLM5.3Flash(Max)V1","GLM5.3Flash(Max)V1-TasksAssignedByOpus5","GLM5.3Flash(Max)V2","GLM5.3Flash(Max)V2-TasksAssignedByOpus5","GLM_5_1_high-1","GPT5.5xHigh-TasksAssignedByOpus5","GPT5.6Luna(Max)V1","GPT5.6Luna(Max)V2","GPT5.6LunaMax-TasksAssignedByOpus5","GPT5.6Sol(Light)V1","GPT5.6Sol(Light)V1-TasksAssignedByOpus5","GPT5.6Sol(Max)V1","GPT5.6Sol(Max)V1-TasksAssignedByOpus5","GPT5.6Sol(Medium)V1","GPT5.6Sol(Medium)V1-TasksAssignedByOpus5","GPT5.6Sol(high)V1","GPT5.6Sol(high)V1-TasksAssignedByOpus5","GPT5.6Sol(xhigh)V1","GPT5.6Sol(xhigh)V1-TasksAssignedByOpus5","GPT5.6Sol(xhigh)V2","GPT5.6Sol(xhigh)V3","GPT5.6SolUltra","GPT5.6SolUltra-TasksAssignedByOpus5","GPT5.6SolUltra-WebGL2","GPT5.6TerraUltra-TasksAssignedByOpus5","GPT5.6TerraUltra-Three","GPT6.1Sol(Ultra)V1","GPT6.1Sol(Ultra·Max)V1-TasksAssignedByOpus5","GPT6.1Sol(xhigh)V1-TasksAssignedByOpus5","GPT6.1Terra(Ultra)V1","GPT6.1Terra(Ultra)V1-TasksAssignedByOpus5","GPT6.1Terra(Ultra)V2","GPT6Astra(Light)V1","GPT6Astra(Light)V1-TasksAssignedByOpus5","GPT6Astra(Max)V1","GPT6Astra(Medium)V1-TasksAssignedByOpus5","GPT6Astra(Ultra)V1","GPT6Astra(xhigh)V1","GPT6Luna(Max)V1","GPT6Luna(Max)V1-TasksAssignedByOpus5","GPT_5_5_xhigh","Gemini3.1Pro-TasksAssignedByOpus5","Gemini3.5Flash-TasksAssignedByOpus5","Gemini3.6Flash(high)V0","Gemini3.6Flash-TasksAssignedByOpus5","Gemini3.7Flash(high)V1","Gemini3.7Flash(high)V1-TasksAssignedByOpus5","Gemini3.8Flash(high)V1","Gemini3.8Flash(high)V1-TasksAssignedByOpus5","Gemini3.8Flash(high)V2","Gemini3.8Flash(high)V2-TasksAssignedByOpus5","Gemini_3_5_flash_high","Grok4.5","Grok4.6(xhigh)V1","Grok4.6(xhigh)V1-TasksAssignedByOpus5","Grok4.7(xhigh)V1","Grok4.7(xhigh)V1-TasksAssignedByOpus5","Haiku5.5(Ultracode)V1","Haiku5.5(Ultracode)V1-TasksAssignedByOpus5","Haiku5.5(Ultracode·Max)V1","Haiku5.5(Ultracode·Max)V1-TasksAssignedByOpus5","Hy3","Hy3-TasksAssignedByOpus5","Hy4(high)V1","Hy4(high)V1-TasksAssignedByOpus5","Hy4Preview(high)V1","Hy4Preview(high)V1-TasksAssignedByOpus5","Hy4Preview(high)V2","Hy4Preview(high)V2-TasksAssignedByOpus5","KimiK3(Max)V2","KimiK3(Max)V2-TasksAssignedByOpus5","KimiK3(Max)V3","KimiK3.1Pro(Max)V1","KimiK3.1Pro(Max)V1-TasksAssignedByOpus5","KimiK3Max","KimiK3Max-TasksAssignedByOpus5","LongCat2.0","LongCat2.0-TasksAssignedByOpus5","MiMo2.6Flash(Unknown)V1","MiMo2.6Flash(Unknown)V1-TasksAssignedByOpus5","MiMo2.6Pro(Unknown)V1","MiMo2.6Pro(Unknown)V1-TasksAssignedByOpus5","MiMoXProPreview(Unknown)V1","MiMoXProPreview(Unknown)V1-TasksAssignedByOpus5","Mimo_2_5_Pro_high-1","MiniMaxM3(high)V2-TasksAssignedByOpus5","MiniMaxM3-TasksAssignedByOpus5","MiniMaxM3.1Flash(Max)V1","MiniMaxM3.1Flash(Max)V1-TasksAssignedByOpus5","MiniMaxM3.1Flash(Max)V2","MiniMaxM3.1FlashPreview(Max)V1","MiniMaxM3.1FlashPreview(Max)V1-TasksAssignedByOpus5","MiniMax_M3_thinking-1","MuseSpark1.3Contributor(xhigh)V1","MuseSpark1.3Contributor(xhigh)V1-TasksAssignedByOpus5","MuseSpark1.3Contributor(xhigh)V2","MuseSpark1.3Contributor(xhigh)V2-TasksAssignedByOpus5","OmenAlpha(Max)V1","OmenAlpha(Max)V1-TasksAssignedByOpus5","Opus4.8Ultra-TasksAssignedByOpus5","Opus5(Low)V1-TasksAssignedByOpus5","Opus5(Max)V1","Opus5.5(Max)V1","Opus5Ultra-TasksAssignedByOpus5","Opus5Ultra-WebGL2","Opus_4_8_Max","Qwen3.7Max","Qwen3.8Flash(xhigh)V1","Qwen3.8Flash(xhigh)V1-TasksAssignedByOpus5","Qwen3.8Max(Max)V1","Qwen3.8Max(Max)V1-TasksAssignedByOpus5","Qwen3.8Max(Max)V2","Qwen3.8Max(Max)V3","Qwen3.8Max-TasksAssignedByOpus5","Qwen3.8Max-inQoder","Qwen3.8MaxV1-inQoder","Qwen3.8MaxV2","Qwen3.8MaxV2-TasksAssignedByOpus5","Sonnet5.5(Max)V1","Sonnet5Ultra","Sonnet5Ultra-TasksAssignedByOpus5","Step5Preview(high)V1","Step5Preview(high)V1-TasksAssignedByOpus5"].filter(id=>!MINIMAX_FLASH_IDS.has(id)).map(id=>[id,SITE.personalRecommendationFor(SITE.byId(id))]))==="571ac95f2a19e05c4ece98c779c1007b5c634ac155281b25ce0c5db6484bac7d",'Preserve the 150 prior author reasons and current archive dashes');
const solar261116PreviousAssets=solar261116PreviousWorks.flatMap(w=>[w.file,w.shot]).sort().map(path=>({path,sha256:createHash('sha256').update(fs.readFileSync(asset(path))).digest('hex')}));
check(solar261116PreviousAssets.length===306&&digest(solar261116PreviousAssets)==="4f7c871a04a85f848f370549392cb7a9ed70700c0d93ceddfdc112db2ef7e084",'Preserve all306 prior source files and reused screenshots');
check(digest(HIDDEN_WORK_IDS.filter(id=>!RETIRED_AFTER_REVIEW.has(id)&&!RETIRED_FLASH1017_IDS.has(id)&&!RETIRED_ARGON_MUSE_MIMO_IDS.has(id)&&!RETIRED_SOL61_IDS.has(id)&&!RETIRED_ASTRA_IDS.has(id)&&!RETIRED_SOLAR_261118_IDS.has(id)&&!MINIMAX_FLASH_IDS.has(id)))==="5a6df8d3d422ac699a684fd3ead2a647057029e3645c3c912ef856a361136ca9"&&digest(PAIR_ORDER.slice(0,50))==="d5f2b1ad51a878eef95845f407890ca2a8b4f7bf4dd071ab4c6a978db1c0f540"&&PAIR_ORDER[50]==='hy4flash'&&context.window.PAIR_TITLES.hy4flash==='Hy 4 Flash (high)','Retain prior offline membership and the Hy4 Flash pair position');
check(digest(Object.fromEntries(Object.entries(context.window.MODEL_PRICES).filter(([family])=>!RECENT_PRICE_FAMILIES.has(family) && !GPT62_PRICE_FAMILIES.has(family)&&!['Hy 4 Flash','Qwen 4 Max'].includes(family))))==="d35e8b36be37981b93be8354293eddb9d6ae29fade5565f7c870a2a761ab7d3d"&&digest(context.window.MODEL_CONTEXT_PRICES)==="0265511afa5ff143446f074803e0b96c25048a92e108af8a1ab004341e23bad8",'Preserve every saved historical price and context band');
for(const expected of [
  {
    "id": "Hy4flash(high)V1",
    "model": "Hy 4 Flash (high)",
    "group": "A",
    "tier": 2,
    "pair": "hy4flash",
    "environment": "WorkBuddy",
    "direction": "down",
    "count": 3,
    "zh": "弱智一个",
    "file": "models/Hy4flash(high)V1.html",
    "shot": "assets/shots/Hy4flash(high)V1.jpg",
    "bytes": 47383,
    "lines": 1056,
    "sourceSHA": "11c06b931e202672363dd52d2a030d7fb7dfaa8fd0206eb3e2a1da1f12a07ea1",
    "shotSHA": "30948fe47ff7181422d19b75e8fe0ffbb969b30845ac3487d4c053475e2ff29e",
    "metadata": {
      "tech": "Three.js",
      "net": [
        "unpkg.com"
      ],
      "msaa": false,
      "needsFloat": true,
      "jsErrors": 0,
      "issue": null
    },
    "scoreDigest": "a54b214e7c79248a0e7e139ddd83602e3f5159f6ea8c38bfc626219fdf359ef3",
    "base": 77.82,
    "exact": 74.82,
    "price": {
      "family": "Hy 4 Flash",
      "input": 0.07,
      "output": 0.281,
      "cache": 0.003,
      "source": "https://www.tencentcloud.com/document/product/1300/78937",
      "sourceKey": "hy",
      "date": "2026-11-16",
      "note": null
    }
  },
  {
    "id": "Hy4flash(high)V1-TasksAssignedByOpus5",
    "model": "Hy 4 Flash (high)",
    "group": "B",
    "tier": 4,
    "pair": "hy4flash",
    "environment": "WorkBuddy",
    "direction": "down",
    "count": 3,
    "zh": "这东西放出来毫无意义",
    "file": "models/Hy4flash(high)V1-TasksAssignedByOpus5.html",
    "shot": "assets/shots/Hy4flash(high)V1-TasksAssignedByOpus5.jpg",
    "bytes": 88944,
    "lines": 1880,
    "sourceSHA": "c8f62930942fe34c956a0f3facfe1fe5e82e6ceabe05baa076966a4a894d4f71",
    "shotSHA": "142b2afd4990b3ffd47a31fe7553889011841a6df0c8485fec9077daf74753d8",
    "metadata": {
      "tech": "WebGL2",
      "net": [],
      "msaa": true,
      "needsFloat": false,
      "jsErrors": 0,
      "issue": "默认浮点HDR路径的大气pass产生NaN，六级Bloom扩散并使主视图大片黑区；原字节1440×900与1920×1080均复现。关闭辉光可绕过，GL0/JS0不免除L1；按规则T4未完成且分数不封顶。"
    },
    "scoreDigest": "69a511ef8a103f90f9d60087d525d5e30a6a1de0299ae1716ced39f1ea3a1023",
    "base": 72.65333333333334,
    "exact": 72.65333333333334,
    "price": {
      "family": "Hy 4 Flash",
      "input": 0.07,
      "output": 0.281,
      "cache": 0.003,
      "source": "https://www.tencentcloud.com/document/product/1300/78937",
      "sourceKey": "hy",
      "date": "2026-11-16",
      "note": null
    }
  },
  {
    "id": "Qwen4Max(xhigh)V1",
    "model": "Qwen 4 Max (xHigh)",
    "group": "A",
    "tier": 2,
    "pair": null,
    "environment": "ZCode",
    "direction": "up",
    "count": 1,
    "zh": "阿里云计费有问题，千万别用",
    "file": "models/Qwen4Max(xhigh)V1.html",
    "shot": "assets/shots/Qwen4Max(xhigh)V1.jpg",
    "bytes": 76544,
    "lines": 1671,
    "sourceSHA": "2c3542707b36ccaad36017e3d023476de3f694f396fe8c5b27a23eba8ee46f30",
    "shotSHA": "7994333dd92d388f8c3017f8ba482a382400bb925499793f8efdb7d46815f583",
    "metadata": {
      "tech": "WebGL2",
      "net": [],
      "msaa": false,
      "needsFloat": false,
      "jsErrors": 0,
      "issue": null
    },
    "scoreDigest": "afd4eff691b94b4bed0445a99fcb46d684ab9e0b2d9528305009e16cf5145e52",
    "base": 82.35333333333334,
    "exact": 79.35333333333334,
    "price": {
      "family": "Qwen 4 Max",
      "input": 1.5,
      "output": 4.5,
      "cache": 0.075,
      "source": "https://www.alibabacloud.com/help/en/model-studio/model-pricing",
      "sourceKey": "qwen",
      "date": "2026-11-16",
      "note": null
    }
  }
]){
 const w=SITE.byId(expected.id),score=SITE.scoreFor(w),rec=SITE.personalRecommendationFor(w);
 const archived = expected.pair === 'hy4flash';
 check(w && SITE.isArchivedWork(w) === archived && w.group === expected.group && w.tier === expected.tier && w.pair === expected.pair, expected.id + ': membership, tier and pair');
 for(const key of ['file','shot','bytes','lines'])check(w[key]===expected[key],expected.id+': frozen file metadata '+key);
 for(const key of ['tech','msaa','needsFloat','jsErrors','issue'])check(w[key]===expected.metadata[key],expected.id+': observed renderer metadata '+key);
 check(digest(w.net)===digest(expected.metadata.net)&&WORK_CREATION_DATES[w.id]==='261116'&&stripCreationDate(w.model)===expected.model,expected.id+': source dependencies and filesystem creation date');
 for(const [path,hash]of[[w.file,expected.sourceSHA],[w.shot,expected.shotSHA]])check(createHash('sha256').update(fs.readFileSync(asset(path))).digest('hex')===hash,expected.id+': original source and existing screenshot '+path);
 check(digest(SCORES[w.id])===expected.scoreDigest&&SCORES[w.id].reviewedAt==='2026-11-16'&&SCORES[w.id].reviewVersion==='V3-20261116',expected.id+': reuse the completed review');
 close(score.evidenceBase,expected.base,expected.id+': independent objective score'); close(score.exact,EXPECTED_EXACT[expected.id],expected.id+': evidence score');
 check(score.fatalCap===null&&score.total===Number(score.exact.toFixed(2)),expected.id+': no tier correction');
 check(SITE.environmentName(w) === expected.environment && rec.reason === expected.zh, expected.id + ': author environment and reason');
 check(archived ? rec.direction === 'legacy' && rec.symbols === '-' && rec.count === 0
   : rec.direction === expected.direction && rec.count === expected.count && rec.symbols === '△'.repeat(expected.count), expected.id + ': recommendation by status');
 const price=SITE.priceFor(w);for(const key of ['input','output','cache','source','date','note'])check(price[key]===expected.price[key],expected.id+': official standard price '+key);
}
const hyFlashPair=SITE.pairs(archivedWorks).find(p=>p.a.pair==='hy4flash');check(hyFlashPair?.a.id==="Hy4flash(high)V1"&&hyFlashPair?.b.id==="Hy4flash(high)V1-TasksAssignedByOpus5",'New pair uses exactly the matching reviewed Hy4 Flash A/B originals');
check(SCORES["Hy4flash(high)V1-TasksAssignedByOpus5"].fatal==='L1'&&SITE.workTier(SITE.byId("Hy4flash(high)V1-TasksAssignedByOpus5"))===4&&SITE.scoreFor(SITE.byId("Hy4flash(high)V1-TasksAssignedByOpus5")).total===62.25,'Fatal Hy4 Flash stays gray Incomplete with its uncapped 62.25');
check(!SCORES["Qwen4Max(xhigh)V1"].halley&&SCORES["Qwen4Max(xhigh)V1"].otherComets===0&&SCORES["Qwen4Max(xhigh)V1"].note.includes('与行星同向'),'Incorrect prograde Halley earns neither Halley credit nor a reclassified extra-comet bonus');

// Retired entries keep their scores and historical pair definitions.
check(digest([...RETIRED_ARGON_MUSE_MIMO_IDS].map(id => [SITE.byId(id), SCORES[id], SITE.personalRecommendationFor(SITE.byId(id)).reason])) === 'a6257caffb2d3f5f5cdd76e6c8afb85904a646e418f6525aa891b74ac8571663',
  'Preserve Argon, MuseSpark 1.3 and MiMo X Pro Preview metadata, scores and reasons');
const retiredSolarFoldRows = {
  A: [
    ['DeepSeekV4.1Flash1017(Max)V1', ['DeepSeekV4.1Flash1017(Max)V2']],
    ['Gemini4Argon(high)V2', ['Gemini4Argon(high)V1']],
    ['MuseSpark1.3Contributor(xhigh)V1', ['MuseSpark1.3Contributor(xhigh)V2']],
    ['MiMoXProPreview(Unknown)V1', []],
    ['GPT6.1Sol(Ultra)V1', []],
    ['GPT6Astra(Ultra)V1', ['GPT6Astra(Max)V1', 'GPT6Astra(xhigh)V1', 'GPT6Astra(Light)V1']],
    ['GPT6.2Astra(Max)V1', []],
    ['Fable5.1(Max)V1', []],
    ['Qwen3.8Flash(xhigh)V1', []],
    ['DoubaoSeedEvolving0827(Max)V1', []],
    ['Qwen3.8Max(Max)V3', ['Qwen3.8Max(Max)V2', 'Qwen3.8Max(Max)V1']],
    ['Gemini3.8Flash(high)V2', ['Gemini3.8Flash(high)V1']],
    ['Step5Preview(high)V1', []],
  ],
  B: [
    ['MuseSpark1.3Contributor(xhigh)V2-TasksAssignedByOpus5', ['MuseSpark1.3Contributor(xhigh)V1-TasksAssignedByOpus5']],
    ['DeepSeekV4.1Flash1017(Max)V2-TasksAssignedByOpus5', ['DeepSeekV4.1Flash1017(Max)V1-TasksAssignedByOpus5']],
    ['MiMoXProPreview(Unknown)V1-TasksAssignedByOpus5', []],
    [SOL61_XHIGH_SPEC_ID, [SOL61_SPEC_ID]],
    ['Qwen3.8Flash(xhigh)V1-TasksAssignedByOpus5', []],
    ['GPT6Astra(Medium)V1-TasksAssignedByOpus5', ['GPT6Astra(Light)V1-TasksAssignedByOpus5']],
    ['GPT6.2Astra(light)V1-TasksAssignedByOpus5', []],
    ['DoubaoSeedEvolving0827(Max)V1-TasksAssignedByOpus5', []],
    ['Qwen3.8Max(Max)V1-TasksAssignedByOpus5', []],
    ['Gemini3.8Flash(high)V1-TasksAssignedByOpus5', ['Gemini3.8Flash(high)V2-TasksAssignedByOpus5']],
    ['Step5Preview(high)V1-TasksAssignedByOpus5', []],
  ],
};
for (const [group, entries] of Object.entries(retiredSolarFoldRows)) {
  const rows = SITE.tableDisplayRows(archivedWorks.filter(work => work.group === group), 'tier', 1, 'zh');
  for (const [id, alternates] of entries) {
    const row = rows.find(work => work.id === id);
    check(row && JSON.stringify((row.tableAlternates || []).map(work => work.id)) === JSON.stringify(alternates),
      id + ': offline table retains the highest exact score and all numbered alternatives');
  }
}
const retiredSolarPairs = ["deepseekv41flash1017","deepseekv41flash1017v2","musespark13","musespark13v2","mimoxpropreview","gpt61sol","gpt6astralight","qwen38max","doubao","qwen38flash","gemini38flashv1","gemini38flashv2","step5preview"];
const archivedSolarPairKeys = new Set(SITE.pairs(archivedWorks).map(pair => pair.a.pair));
check(retiredSolarPairs.every(key => archivedSolarPairKeys.has(key)) &&
  SITE.pairs().every(pair => !retiredSolarPairs.includes(pair.a.pair)),
  'Retired pairs remain in historical pair data and leave the current statistics');

const referenceIds = ['Opus5Ultra-WebGL2'];
check(JSON.stringify(Object.entries(SCORES).filter(([, score]) => score.reference).map(([id]) => id).sort()) === JSON.stringify(referenceIds), 'Only Claude Opus 5 (Ultracode·xhigh) may be flagged as the benchmark');

const fable51 = SITE.byId('Fable5.1(Max)V1');
const fable51Score = SITE.scoreFor(fable51);
const newPairIds = [
  'MuseSpark1.3Contributor(xhigh)V1','MuseSpark1.3Contributor(xhigh)V1-TasksAssignedByOpus5',
  'Gemini3.8Flash(high)V1','Gemini3.8Flash(high)V1-TasksAssignedByOpus5',
  'Gemini3.8Flash(high)V2','Gemini3.8Flash(high)V2-TasksAssignedByOpus5',
];
for (const id of newPairIds) {
  const work = SITE.byId(id);
  check(work && work.tier === 3 && fs.existsSync(asset(work.file)) && fs.existsSync(asset(work.shot)), `${id}: new Tier 3 source and screenshot must exist`);
  check(work.shot.endsWith(`${id}.jpg`) && work.jsErrors === 0, `${id}: screenshot identity and clean runtime result must be recorded`);
}
for (const id of ['MuseSpark1.3Contributor(xhigh)V2','MuseSpark1.3Contributor(xhigh)V2-TasksAssignedByOpus5']) {
  const work = SITE.byId(id);
  check(work && work.tier === 2 && fs.existsSync(asset(work.file)) && fs.existsSync(asset(work.shot)), `${id}: new Tier 2 source and screenshot must exist`);
  check(work.shot.endsWith(`${id}.jpg`) && work.jsErrors === 0, `${id}: screenshot identity and clean runtime result must be recorded`);
}
const museA = SITE.byId('MuseSpark1.3Contributor(xhigh)V1');
const museB = SITE.byId('MuseSpark1.3Contributor(xhigh)V1-TasksAssignedByOpus5');
const muse2A = SITE.byId('MuseSpark1.3Contributor(xhigh)V2');
const muse2B = SITE.byId('MuseSpark1.3Contributor(xhigh)V2-TasksAssignedByOpus5');
check(museA.bytes === 52107 && museA.lines === 970 && museA.tech === 'Three.js' && JSON.stringify(museA.net) === JSON.stringify(['cdn.jsdelivr.net']), 'MuseSpark one-line metadata must match the supplied source');
check(museB.bytes === 98588 && museB.lines === 1971 && museB.tech === 'WebGL2' && !museB.needsFloat && museB.net.length === 0, 'MuseSpark detailed metadata must match the supplied source');
check(SITE.environmentTag(museA) === 'in Zcode' && SITE.environmentTag(museB) === 'in Zcode', 'Both MuseSpark works must use the supplied Zcode environment');
check(muse2A.bytes === 46583 && muse2A.lines === 796 && muse2A.tech === 'Three.js' && JSON.stringify(muse2A.net) === JSON.stringify(['unpkg.com']), 'MuseSpark #2 one-line metadata must match the supplied source');
check(muse2B.bytes === 91860 && muse2B.lines === 1794 && muse2B.tech === 'WebGL2' && !muse2B.needsFloat && muse2B.msaa && muse2B.net.length === 0, 'MuseSpark #2 detailed metadata must match the supplied source');
check(SITE.environmentTag(muse2A) === 'in Pi' && SITE.environmentTag(muse2B) === 'in Pi', 'Both MuseSpark #2 works must use the supplied Pi environment');
check(stripCreationDate(museA.model).endsWith('#1') && stripCreationDate(museB.model).endsWith('#1') && stripCreationDate(muse2A.model).endsWith('#2') && stripCreationDate(muse2B.model).endsWith('#2'), 'MuseSpark repeated runs must be numbered independently in both requirement groups');
const omenA = WORKS.find(work => work.id === 'OmenAlpha(Max)V1');
const omenB = WORKS.find(work => work.id === 'OmenAlpha(Max)V1-TasksAssignedByOpus5');
check(omenA?.tier === 4 && omenB?.tier === 2 && omenA?.pair === 'omenalpha' && omenB?.pair === 'omenalpha', 'Both Omen Alpha works must form one Tier 2 pair');
check(omenA?.bytes === 89376 && omenA?.lines === 1903 && omenA?.tech === 'WebGL2' && !omenA?.needsFloat && !omenA?.msaa && omenA?.net.length === 0, 'Omen Alpha one-line metadata must match the supplied source');
check(omenB?.bytes === 136419 && omenB?.lines === 3254 && omenB?.tech === 'WebGL2' && !omenB?.needsFloat && omenB?.msaa && omenB?.net.length === 0, 'Omen Alpha detailed metadata must match the supplied source');
check(SITE.environmentTag(omenA) === 'in Zcode' && SITE.environmentTag(omenB) === 'in Zcode', 'Both Omen Alpha works must use Zcode');
check((omenA.tags || []).includes('匿名参测') && (omenB.tags || []).includes('匿名参测'), 'Both Omen Alpha works must disclose anonymous participation');
for (const work of [omenA, omenB]) check(fs.existsSync(asset(work.file)) && fs.existsSync(asset(work.shot)) && work.jsErrors === 0, `${work.id}: source, screenshot, and clean runtime result must exist`);
const gpt6Astra = SITE.byId('GPT6Astra(Ultra)V1');
const gpt6AstraScore = SITE.scoreFor(gpt6Astra);
check(gpt6Astra?.group === 'A' && gpt6Astra?.tier === 1 && gpt6Astra?.pair === null && stripCreationDate(gpt6Astra?.model) === 'GPT-6 Astra (Ultra·Max)', 'GPT-6 Astra must be an unpaired Tier 1 one-line work');
check(gpt6Astra?.bytes === 10045652 && gpt6Astra?.lines === 586 && gpt6Astra?.tech === 'WebGL2' && !gpt6Astra?.needsFloat && gpt6Astra?.msaa && gpt6Astra?.net.length === 0, 'GPT-6 Astra metadata must match the supplied source');
check(SITE.environmentTag(gpt6Astra) === 'in Codex' && fs.existsSync(asset(gpt6Astra.file)) && fs.existsSync(asset(gpt6Astra.shot)) && gpt6Astra.jsErrors === 0, 'GPT-6 Astra must expose Codex, its source, screenshot, and clean runtime result');
close(gpt6AstraScore.evidenceBase, 99.06, 'GPT-6 Astra evidence score with three other comets');
check(gpt6AstraScore.otherComets === 3 && gpt6AstraScore.parts.cometBonus === 3 && gpt6AstraScore.total === 102.86 && gpt6AstraScore.independenceMode === 'native', 'GPT-6 Astra must retain its reviewed numeric score and separate three-point other-comet bonus');
for (const [run, oneBytes, oneLines, docBytes, docLines, env] of [[1,67828,1877,148351,3736,'in Antigravity'],[2,64353,1808,170910,4799,'in Zcode']]) {
  const one = SITE.byId(`Gemini3.8Flash(high)V${run}`), doc = SITE.byId(`Gemini3.8Flash(high)V${run}-TasksAssignedByOpus5`);
  check(one.bytes === oneBytes && one.lines === oneLines && one.tech === 'Three.js' && one.net.length > 0, `Gemini 3.8 Flash #${run} one-line metadata must match the source`);
  check(doc.bytes === docBytes && doc.lines === docLines && doc.tech === 'WebGL2' && !doc.needsFloat && doc.net.length === 0, `Gemini 3.8 Flash #${run} detailed metadata must match the source`);
  check(SITE.environmentTag(one) === env && SITE.environmentTag(doc) === env, `Gemini 3.8 Flash #${run} must use ${env}`);
}
check(fable51?.group === 'A' && fable51?.tier === 0 && fable51?.pair === null && stripCreationDate(fable51?.model) === 'Claude Fable 5.1 (Max)', 'Claude Fable 5.1 must be an unpaired Tier 0 one-line work');
check(fable51.bytes === 183910 && fable51.lines === 1769 && fable51.tech === 'WebGL2' && fable51.net.length === 0 && fable51.msaa && !fable51.needsFloat, 'Claude Fable 5.1 metadata must match the current supplied file');
check(SITE.environmentTag(fable51) === 'in Claude Code' && fs.existsSync(new URL(`../${fable51.shot}`, import.meta.url)), 'Claude Fable 5.1 must expose its environment and real screenshot');
close(fable51Score.evidenceBase, 105, 'Claude Fable 5.1 reviewed evidence score');
for (const [part, maximum] of Object.entries({ features: 12, orbit: 30, moons: 12, moonBonus: 3, cometBonus: 3, independence: 7, halley: 3, correctness: 23, interaction: 12 })) {
  close(fable51Score.parts[part], maximum, `Claude Fable 5.1 reviewed ${part} score`);
}
check(fable51Score.total === 108.72 && !fable51Score.reference, 'Archived Fable has no tier bonus');
check(SITE.scoreCell(fable51).includes('108.72') && SITE.scoreTipHtml(fable51, fable51Score).includes('V4.1'), 'Fable 5.1 reviewed score');

for (const fatal of ['L1', 'L2']) {
  SCORES.testFatalTier = { ...SCORES[fable51.id], fatal, fatalReason: 'Fixture: core renderer fails.' };
  const work = { ...fable51, id: 'testFatalTier' }, score = SITE.scoreFor(work);
  check(SITE.workTier(work) === 4 && score.total === 105 && score.fatalCap === null,
    'Every fatal level must retain its evidence score and automatically use Incomplete, without a score cap or Tier 0 bonus');
  close(score.exact, score.evidenceBase, 'Fatal scores must equal the ordinary evidence calculation');
  delete SCORES.testFatalTier;
}
SCORES.testMixedMoons = { ...SCORES[fable51.id], moons: 3, moonQuality: .5, earthMoonValid: false,
  moonEvidence: [{ id: 'moon', quality: 0, reason: 'Wrong reference plane' },
    { id: 'io', quality: 1, reason: 'Valid orbit' }, { id: 'europa', quality: .5, reason: 'Partial orbit' }] };
const mixedMoons = SITE.scoreFor({ ...fable51, id: 'testMixedMoons' });
close(mixedMoons.effectiveMoons, 1.5, 'Per-moon evidence must take precedence over the legacy uniform multiplier');
close(mixedMoons.parts.moons, .25, 'An invalid Earth Moon must receive the separate anchor deduction after effective-moon credit');
close(mixedMoons.parts.moonBonus, 0, 'Invalid and partial moons must not inflate the excess-moon bonus');
delete SCORES.testMixedMoons;


const opusMax = SITE.byId('Opus5(Max)V1');
const opusMaxScore = SITE.scoreFor(opusMax);
check(opusMax?.tier === 1 && opusMax.group === 'A' && opusMax.pair === null && !opusMaxScore.reference, 'Opus 5 (Max) must be an unpaired Tier 1 non-benchmark');
check(opusMax.bytes === 144618 && opusMax.lines === 3116 && opusMax.tech === 'WebGL2' && !opusMax.msaa && !opusMax.needsFloat && opusMax.net.length === 0, 'Opus 5 (Max) metadata must match its supplied original');
check(SITE.environmentTag(opusMax) === 'in Claude Code' && fs.existsSync(new URL('../' + opusMax.shot, import.meta.url)), 'Opus 5 (Max) must use Claude Code and have a screenshot');
close(opusMaxScore.evidenceBase, 99.21666666666667, 'Opus 5 (Max) evidence score with two other comets');
check(opusMaxScore.total === 103.43 && opusMaxScore.parts.cometBonus === 2 && opusMaxScore.fatalCap === null, 'Opus 5 (Max) must show an ordinary 103.43 with its two other-comet points');
for (const [part, maximum] of Object.entries({features:12, orbit:28, moons:12, moonBonus:3, cometBonus:2, independence:7, halley:3, correctness:14 * 23/15, interaction:10.75}))
  close(opusMaxScore.parts[part], maximum, 'Opus 5 (Max) reviewed ' + part);
check(!/97\.98|作者修订|作者人工|原始审查|审查原始|†/.test(SITE.scoreTipHtml(opusMax, opusMaxScore)), 'Opus 5 (Max) tooltip must contain only the current scoring treatment');

// Reviewed GPT-6.2 works retain their original HTML and saved images.
const gpt62SolarFixtures = [
  {id:"GPT6.2Astra(Max)V1", group:"A", tier:2, pair:null, date:"261118", bytes:5314874, lines:1775, tech:"WebGL", msaa:false, total:80,
    sourceSHA:"50178b518303224df5277f856ddbc2b45c240a780362e4ea1eaf9ecf50d39f0f", shotSHA:"bc1b40d050a8bf126e8f6e31007559908c036db81df4fe86c721ea5654ba662d",
    zh:"憋了好久，以为会憋个大招，结果拉了一大坨。不要跟他讨论问题，因为他不会替你多想。", en:"It took forever. I figured it was cooking up something big, and it turned out to be a pile of crap. Don't bounce ideas off it. It won't think things through for you."},
  {id:"GPT6.2Sol(Max)V1", group:"A", tier:2, pair:"gpt62sol", date:"261118", bytes:15451006, lines:2254, tech:"WebGL2", msaa:true, total:71,
    sourceSHA:"99be54868e02c67fe78e476e066c92d6bfac1c8a9c9c53e1e60722787154211b", shotSHA:"630b5b1fde24a5c580fc26c70eb323e54b5f66ee6385721abd79f3963f33f774",
    zh:"这到底是个什么东西啊", en:"What even is this?"},
  {id:"GPT6.2Astra(light)V1-TasksAssignedByOpus5", group:"B", tier:1, pair:null, date:"261119", bytes:37568, lines:88, tech:"WebGL2", msaa:true, total:99,
    sourceSHA:"e8e1609f36e091bc402dfeb4e10b84e5f08240c63ba8201845e72cc4fa69bcea", shotSHA:"d9ed6e4b4755dc729fa14161d301e8185d6497037317774b2f8d37e373984fe2",
    zh:"沦落到只能按规定动作执行了吗？", en:"Is it down to just following the prescribed steps now?"},
  {id:"GPT6.2Sol(Max)V1-TasksAssignedByOpus5", group:"B", tier:1, pair:"gpt62sol", date:"261119", bytes:110496, lines:2508, tech:"WebGL2", msaa:true, total:100,
    sourceSHA:"e049cc1d72c5806fa105c326240269b5227372fab039810b240b27e6618b5608", shotSHA:"32c4fbf04361e1d8ab83e286ce92f2b318c66998946a406d84447352e93ba9f8",
    zh:"沦落到只能按规定动作执行了吗？", en:"Is it down to just following the prescribed steps now?"},
];
for (const expected of gpt62SolarFixtures) {
  const w = SITE.byId(expected.id), score = SITE.scoreFor(w), rec = SITE.personalRecommendationFor(w);
  const archived = RETIRED_ASTRA_IDS.has(w.id);
  check(SITE.isArchivedWork(w) === archived && w.group === expected.group && w.pair === expected.pair && w.tier === expected.tier, w.id + ': GPT-6.2 group, status and tier');
  check(WORK_CREATION_DATES[w.id] === expected.date && SITE.environmentName(w) === 'Codex', w.id + ': creation date and environment');
  for (const key of ['bytes','lines','tech','msaa']) check(w[key] === expected[key], w.id + ': reviewed ' + key);
  for (const [path,sha] of [[w.file,expected.sourceSHA],[w.shot,expected.shotSHA]]) {
    check(createHash('sha256').update(fs.readFileSync(asset(path))).digest('hex') === sha, path + ': preserve the reviewed bytes');
  }
  check(rec.reason === expected.zh && rec.symbols === (archived ? '-' : '▽▽▽▽▽') && SITE.modelLogoFor(w) === 'assets/logos/openai.png', w.id + ': recommendation and logo');
  close(score.exact, EXPECTED_EXACT[w.id], w.id + ': exact score without tier adjustment');
  const price = SITE.priceFor(w);
  check(price.source === 'https://developers.openai.com/api/docs/pricing' && price.date === '2026-11-18', w.id + ': official Standard pricing source');
}

const kimi32Pair = SITE.pairs().find(pair => pair.a.pair === 'kimik32flash');
check(kimi32Pair?.a.id === KIMI32_A && kimi32Pair?.b.id === KIMI32_B && context.window.PAIR_TITLES.kimik32flash === 'Kimi K3.2 Flash (Max)',
  'Kimi K3.2 Flash pairs the two submissions');
for (const [id, total, original, screenshot] of [
  [KIMI32_A, 96, '4ef9a12efcff123642dc8bca759d6d68ff4acb526637b904d204bc6390540228', '2134f97b10511b829899acaeec6e20efed8fb39e49eaebe02514479ade00e66e'],
  [KIMI32_B, 98, '910db575ff0b33e1e89f8226f4a3d32127a7f7f01b87465dd1002b4d133d1b2a', 'c7c374b68c3fdc15eb8c187b86d8376a5bc4ac8752160d22cfe54b1aeaa0257b'],
]) {
  const work = SITE.byId(id), score = SITE.scoreFor(work);
  check(SITE.isVisibleWork(work) && SITE.isDomesticModel(work) && work.tier === 1 && WORK_CREATION_DATES[id] === '261222'
    && SITE.environmentName(work) === 'ZCode' && work.tech === (id === KIMI32_A ? 'Three.js' : 'WebGL2') && !work.net.length, id + ': Kimi K3.2 Flash release metadata');
  close(score.exact, EXPECTED_EXACT[id], id + ': exact score without tier adjustment');
  check(!SITE.priceFor(work) && SITE.priceCell(work).includes('—'), id + ': no published token price');
  for (const [path, hash] of [[work.file, original], [work.shot, screenshot]]) {
    check(createHash('sha256').update(fs.readFileSync(asset(path))).digest('hex') === hash, path + ': preserve reviewed bytes');
  }
}

const n27Pair = SITE.pairs(archivedWorks).find(pair => pair.a.pair === 'antiyn27');
check(n27Pair?.a.id === N27_A && n27Pair?.b.id === N27_B && context.window.PAIR_TITLES.antiyn27 === '安天澜砥 N2.7 (Max)',
  'N2.7 keeps the original V1 pair');
for (const [id, tier, total, original, screenshot] of [
  [N27_A, 2, 75, '52047babe0474653b297968c80311c1678df7a7f3b0076cc795492bdcc01f53c', 'deb47f2240fdd889421e861d4b4472f0e0340f4b8eba9bc579e2a00358ff74ef'],
  [N27_A2, 2, 71, '2cdddb0960d3a0884759f332d4c7e748601e50edfe8433e0880b7196cff4ae92', 'fd89402005d7b0759566000fc818e97fffbc938ae30972acf5a01bdd6bfaac2f'],
  [N27_A3, 2, 70, '8afe1a6b66bc9bd650c49f9bf489b3f1850af90d7179b05071b53f3ef090c9e0', 'aa1ee2f0a100aa05cc476120271a8bfb23ef9a2a28cc6ca28ff6129254a614e1'],
  [N27_B, 1, 91, 'f0dcc6bfdc662356d40b6f7a4915a1323378d80f01f420cfdac1a3acaf20e176', '88473e4ce5cbc3eb9d3e53150deea5ab0310c15d082de8a4b2838fba5efe51f7'],
]) {
  const work = SITE.byId(id), score = SITE.scoreFor(work);
  check(SITE.isArchivedWork(work) && SITE.isDomesticModel(work) && work.tier === tier && WORK_CREATION_DATES[id] === (id === N27_A3 ? '261218' : '261217')
    && SITE.environmentName(work) === (id === N27_A3 ? 'Pi' : 'AVLCode') && work.tech === (id === N27_A2 ? 'WebGL' : 'WebGL2') && !work.net.length, id + ': N2.7 release metadata');
  close(score.exact, EXPECTED_EXACT[id], id + ': exact score without tier adjustment');
  check(!SITE.priceFor(work) && SITE.priceCell(work).includes('—'), id + ': no verified per-token price');
  for (const [path, hash] of [[work.file, original], [work.shot, screenshot]]) {
    check(createHash('sha256').update(fs.readFileSync(asset(path))).digest('hex') === hash, path + ': preserve reviewed bytes');
  }
}

const flash1214Pair = SITE.pairs().find(pair => pair.a.pair === 'deepseekv41flash1214');
check(PAIR_ORDER.at(-9) === 'deepseekv41flash1214' && flash1214Pair?.a.id === FLASH1214_A && flash1214Pair?.b.id === FLASH1214_B,
  'Flash 1214 pairs the new solar submissions');
for (const [id,total,original,shot] of [
  [FLASH1214_A, 96, 'bff13eab64624a59bf7d8cc966665a8bdedfee1b80255b1c1870e7a076a546d9', '6db570a04194edb6cf2328a3a5aa8d0411344c003a5f55f5e65036ca28331c37'],
  [FLASH1214_B, 98, 'c7fdaf932e489fbfa138d97776f56af373ba45c1840db00acd54d694207e66a7', 'bf3cf6eefddcfeb1f096d6e8f18bb68916a8db0f2bcb468a7f7ad4a3901edb00'],
]){
  const work = SITE.byId(id);
  check(SITE.isVisibleWork(work) && work.tier === 1 && SITE.environmentName(work) === 'ZCode' && WORK_CREATION_DATES[id] === '261214', id + ': release metadata');
  check(SITE.scoreFor(work).total === Number(EXPECTED_EXACT[id].toFixed(2)) && SITE.priceFor(work).date === '2026-12-14', id + ': score and reference price');
  for (const [file,sha] of [[work.file,original],[work.shot,shot]]) check(createHash('sha256').update(fs.readFileSync(asset(file))).digest('hex') === sha, file + ': preserve reviewed bytes');
}

const gpt62SolPair = SITE.pairs().find(pair => pair.a.pair === "gpt62sol");
check(gpt62SolPair?.a.id === "GPT6.2Sol(Max)V1" && gpt62SolPair?.b.id === "GPT6.2Sol(Max)V1-TasksAssignedByOpus5"
  && PAIR_ORDER.at(-10) === "gpt62sol" && context.window.PAIR_TITLES.gpt62sol === "GPT-6.2 Sol (Max)", 'GPT-6.2 Sol Max pairs only the matching reasoning level');

for (const [id, date, environment, renderer, lines, bytes, tier, sourceHash, imageHash] of [
  [OPUS56_LOW_B, '261231', 'Claude Code', 'WebGL2', 784, 79929, 1,
    'ac956f5cb033359eb7630b386d498fb00278268b7b5054738c10f1ed49d1c2d3',
    '6ef1ea247779fe5d1eaf5baf2eaf557189de350a9a8fff9198565cde9b4b4d59'],
  [N28_GOAL, '261231', 'AVLCode', 'WebGL2', 2725, 109586, 3,
    'bc36dc448aa8d10a82e52db9579c19e08ab9a70f028ec07dbf1da44d52c4deba',
    'f6cb9b5c50adceeb1c2c7f8588fb10ab770ecd1cb323763d138d50f3c89f3b20'],
  [N28_A, '261231', 'AVLCode', 'WebGL2', 2070, 69892, 3,
    '57771611206b417e09ac917ec2906e22f48876d7b0dab57c8184eabfa2989ad7',
    '26f1c699d81f1979a66c39eb3b34b121feae879650e882bf95b79e5c9168ec30'],
  [N28_A2, '261231', 'AVLCode', 'WebGL2', 2255, 83436, 3,
    '8962421c094e8a175d50bd97f4af053d242f0b0b3ac52f6e20b3717c67392799',
    '7beac6b8754cc077b06465d7ab06328ce41821c42ef1c06d25212b9e69fd587c'],
  [N28_B, '261231', 'AVLCode', 'WebGL2', 3405, 133566, 1,
    '25917ce5d0d2c12d4ef107be9a97827161405d0b5ae66fd610fb513601593447',
    '13f64597d52e65e813bf63319346b638c2a674238f35dc92d4db88ad4c138de8'],
  [ASTRA63_PERSISTENT_V2, '261225', 'Codex', 'Three.js', 5525, 64740565, 1,
    '74a674d2b62c6b7943cf456a01eb151c051182a07eca30a489debba56369ffce',
    'a445357b684152e9ba907219a7deec21240e4b67f2daceb2059718132a7fd53f'],
  [GROK47_V2, '261225', 'Grok Build', 'Three.js', 1808, 77876, 3,
    '9cce658965e720d6198bbf9eae8caee563f4c5dc1c567c3a8b49454103cee5a4',
    '4f2626c2beb9b32d9516d4317c535b56eb96662b26085747ccbfb67203a42e31'],
  [HY41_A, '261226', 'WorkBuddy', 'WebGL2', 2421, 113894, 4,
    'dff46630c43870186b74ed562648ebd803bc8670b641cda2032aebb99a866b40',
    '0c9e98639b1a7ae632da0421af28451f93f03b9640777ee4a7a0d9ee60a7e6c6'],
  [HY41_B, '261226', 'WorkBuddy', 'WebGL2', 2134, 98259, 3,
    '7a837dec54acaece4b2b22a48e903e604f16c136e522df670e56aeb79772e6b4',
    'ade840e8f29b46e9e5ea87ca2e0b3372e6d63ac75e84788e87202c9296fff27d'],
  [CARBON_B, '261225', 'Antigravity', 'WebGL2', 4889, 184138, 1,
    '2632f6d39ceb0c4571e62d2c34cc281a5ec643bdab352f31cb0cbe99d66d0fae',
    'a00addf527c6df3e9949b0c612a5182e2960185cb5bc6ac8fe5c6534c7a10c28'],
  [NEON_B, '261225', 'Antigravity', 'WebGL2', 5078, 187555, 1,
    '9d0c89f051fd9857a9c3bb1f36ee6edc32331896db829c8e15feea3874cbf639',
    'e1c0486df09acb84cbdc0d7937cd3bdfd97736df8c26f8e538aea857b492ad0c'],
]) {
  const work = SITE.byId(id);
  check(SITE.isVisibleWork(work) && WORK_CREATION_DATES[id] === date && SITE.workTier(work) === tier, id + ': active date and tier');
  check(SITE.environmentName(work) === environment && work.tech === renderer && work.lines === lines && work.bytes === bytes,
    id + ': runtime environment and source metadata');
  for (const [file, hash] of [[work.file, sourceHash], [work.shot, imageHash]]) {
    check(createHash('sha256').update(fs.readFileSync(asset(file))).digest('hex') === hash, file + ': preserve original reviewed bytes');
  }
}
for (const [pairKey, id] of [['antiyn28', N28_B], ['hy41flash', HY41_B], ['gemini4carbon', CARBON_B], ['gemini4neon', NEON_B]]) {
  const match = SITE.pairs().find(pair => pair.a.pair === pairKey);
  check(match?.b.id === id && match.a.id + '-TasksAssignedByOpus5' === id, pairKey + ': pair matching submissions');
}
check(SITE.scoreFor(SITE.byId(HY41_A)).fatal === 'L2' && SITE.priceCell(SITE.byId(HY41_A)).includes('0.07 / 0.281 / 0.003'),
  'Hy 4.1 Flash retains the observed fault and the published price');
const astra63 = SITE.byId(ASTRA63_ID);
const astra63Light = SITE.byId(ASTRA63_LIGHT_ID);
const lightScore = SITE.scoreFor(astra63Light);
const astraLightPair = SITE.pairs().find(pair => pair.a.pair === 'gpt63astralight');
check(astraLightPair?.a.id === ASTRA63_LIGHT_A && astraLightPair?.b.id === ASTRA63_LIGHT_ID
  && context.window.PAIR_TITLES.gpt63astralight === 'GPT-6.3 Astra (Light)', 'Only the two Light submissions form the comparison');
for (const [id, tech, bytes, lines, moons] of [
  [ASTRA63_ULTRA_A, 'Three.js', 13010509, 1471, 7],
  [ASTRA63_PERSISTENT_A, 'WebGL2', 11357133, 1906, 1],
]) {
  const work = SITE.byId(id);
  check(SITE.isVisibleWork(work) && work.group === 'A' && work.pair === null && SITE.workTier(work) === 2
    && WORK_CREATION_DATES[id] === '261225' && work.tech === tech && work.bytes === bytes && work.lines === lines
    && SITE.scoreFor(work).effectiveMoons === moons, id + ': one-line review metadata');
  check(SITE.environmentName(work) === SITE.environmentName(astra63)
    && digest(SITE.personalRecommendationFor(work)) === digest(SITE.personalRecommendationFor(astra63))
    && digest(SITE.priceFor(work)) === digest(SITE.priceFor(astra63)), id + ': match Max release settings');
}
for (const [id, tech, total] of [[ASTRA63_HIGH_A, 'Three.js', 76], [ASTRA63_LIGHT_A, 'Canvas2D', 74]]) {
  const work = SITE.byId(id);
  check(SITE.isVisibleWork(work) && work.group === 'A' && work.tier === 1 && SITE.environmentName(work) === 'Codex'
    && work.tech === tech && WORK_CREATION_DATES[id] === '261212' && SITE.scoreFor(work).total === Number(EXPECTED_EXACT[id].toFixed(2))
    && digest(SITE.priceFor(work)) === digest(SITE.priceFor(astra63)), id + ': retain the reviewed score and use Max release settings');
}
check(SITE.isVisibleWork(astra63Light) && astra63Light.group === 'B' && astra63Light.tier === 1 && astra63Light.pair === 'gpt63astralight'
  && WORK_CREATION_DATES[ASTRA63_LIGHT_ID] === '261212' && SITE.environmentName(astra63Light) === 'Codex'
  && astra63Light.tech === 'WebGL2' && astra63Light.msaa && !astra63Light.needsFloat && !astra63Light.net.length,
  'Astra Light is a Tier 1 detailed-spec work, separate from the Max one-line run');
check(lightScore.total === 98.5 && lightScore.sections[5].value === 19 && lightScore.sections[6].value === 14.5
  && lightScore.sections[2].value === 10, 'Astra Light V5 atmosphere and zoom deductions');
check(SITE.isVisibleWork(astra63) && astra63.group === 'A' && astra63.pair === null && astra63.tier === 1,
  'GPT-6.3 Astra belongs to the active one-line group at Tier 1');
check(WORK_CREATION_DATES[ASTRA63_ID] === '261212' && SITE.environmentName(astra63) === 'Codex'
  && astra63.tech === 'WebGL2' && !astra63.net.length && !astra63.needsFloat && !astra63.msaa,
  'GPT-6.3 Astra retains its date, environment and renderer');
const astra63Score = SITE.scoreFor(astra63);
check(astra63Score.total === 90.43 && astra63Score.effectiveMoons === 1,
  'GPT-6.3 Astra retains its reviewed score');
check(SITE.priceFor(astra63).source === 'https://developers.openai.com/api/docs/models/gpt-6.3-astra'
  && SITE.priceFor(astra63).date === '2026-12-12', 'Use the GPT-6.3 Astra long-context price');
for (const [path, sha] of [
  ['models/GPT6.3Astra(Ultra)V1.html', 'd718f370a5ab64e6064b9fde4c91e3dc35142f1c5ba19e08bdf7bfe1bf66b96d'],
  ['assets/shots/GPT6.3Astra(Ultra)V1.jpg', '5933b93a68fd4d20566dfd46584e98e5f5bc6a3d5e3e5a1a66253fea80f57926'],
  ['models/GPT6.3Astra(Persistent)V1.html', 'ee38dd69761a4c0c0f9a1472cc42dba97beb8429ab0be0395b60b8a0c88affd2'],
  ['assets/shots/GPT6.3Astra(Persistent)V1.jpg', '4f5495f56923c023bf0ac1579a68998b9521101c6ca1581df89c6c46d04372ac'],
  ['models/GPT6.3Astra(high)V1.html', '3668982ce11ed1ec07bcd10a5c07b6f2e8dace7ca8808d83a2d3effab0aba87a'],
  ['assets/shots/GPT6.3Astra(high)V1.jpg', '3ea2a6ed9047a5653bd7e7800a903a380bf5064ec0e79654f844d600fe14799e'],
  ['models/GPT6.3Astra(light)V1.html', 'af8b3f1b661531cb368db373ab4dca8a4c59f4aff324992834074e76bca1d378'],
  ['assets/shots/GPT6.3Astra(light)V1.jpg', 'cbd463de82d461a08233e59c79e66dd01601ea3fff3795395d4e7a8f419d6ab2'],
  [astra63Light.file, 'd3f0fc55a79992fc7e9d2e9b58187eba8cb7d5865cb2bdc25b723e2ad6cbeee1'],
  [astra63Light.shot, 'd909a5eb1fc702a4bba813e69d8710f46ee434b5e76d30720cbde142a8900135'],
  [astra63.file, '900aba378ca8a133fcf875ff09eae61614421b12ddeef8f23db1b1048615cbc7'],
  [astra63.shot, '9221c45dc1449f1e0d6162faffce93faceb034a6c798cd414bda1fec891bc51a'],
]) check(createHash('sha256').update(fs.readFileSync(asset(path))).digest('hex') === sha, path + ': preserve reviewed bytes');
const previousAstra = [...RETIRED_ASTRA_IDS].map(id => {
  const work = SITE.byId(id), rec = SITE.personalRecommendationFor(work);
  check(SITE.isArchivedWork(work) && rec.symbols === '-' && rec.sortValue === 0, id + ': archived with a dash');
  return [work, SCORES[id], rec.reason];
});
check(digest(previousAstra) === '67f272267cbd84c12897fe5354486579615f129ff88a02227bb20e01a658f180',
  'Keep all previous Astra records, scores and author reasons');

const minimaxM4Reason = {
  zh: '这是我见过消耗最多的任务，用掉了一整个周额度。其他家最多也就是2个5小时。甚至才用了6000万token，这价格毫无性价比可言，与能力完全不成正比',
  en: 'This is the most quota I’ve ever seen a single task use. It burned through an entire week’s allowance. Other providers have cost me at most two five-hour windows. This one used only 60 million tokens. At this price, the model’s capabilities don’t come close to justifying the cost.',
};
{
  const work = SITE.byId(MINIMAX_M4_ID), score = SITE.scoreFor(work), price = SITE.priceFor(work);
  check(SITE.isVisibleWork(work) && work.group === 'A' && work.tier === 2 && work.pair === null, 'MiniMax M4 is an unpaired active Tier 2 one-line result');
  check(WORK_CREATION_DATES[work.id] === '261204' && SITE.environmentName(work) === 'MiniMax Code', 'MiniMax M4 creation date and environment');
  check(work.tech === 'WebGL2' && work.msaa && !work.needsFloat && !work.net.length && SITE.isDomesticModel(work)
    && SITE.modelLogoFor(work) === 'assets/logos/minimax.png', 'MiniMax M4 native renderer, fallback, origin filter and logo');
  for (const [path, sha] of [[work.file, '8898f9c0306b3d38b95dbe9da9e020ad1a5d0b0c7873c7b9e3c379e7c5e2a9ae'],
    [work.shot, '2917a9e64602faa6ee55e6a781c196a7dbb590a54d9299fbc1de14624a30b188']]) {
    check(createHash('sha256').update(fs.readFileSync(asset(path))).digest('hex') === sha, path + ': preserve reviewed bytes');
  }
  close(score.evidenceBase, 12149 / 150, 'MiniMax M4 original evidence score');
  close(score.exact, EXPECTED_EXACT[MINIMAX_M4_ID], MINIMAX_M4_ID + ': exact score without tier adjustment');
  check(score.effectiveMoons === 1 && score.parts.halley === 0 && score.parts.cometBonus === 1, 'MiniMax M4 confirmed satellite and comet credits');
  check(price.source === 'https://code.minimax.io/tools/minimax-m4' && price.date === '2026-12-04', 'MiniMax M4 official API pricing');
}

const claude55HighRecommendation = {zh:"虽然不如在Claude Code中表现好，但是好用的脑子在哪里都好用", en:"It performs better in Claude Code. A good brain is useful anywhere."};
const claude55HighFixtures = [
  {id:"ClaudeOpus5.5(high)V1", maxId:"Opus5.5(Max)V1", date:"261127", total:97,
    sourceSHA:"7837e57790f5a074296604e84c2979556868c1f11e108ac82812aae3eddfe70f", shotSHA:"4edf2b5aefb1a55facaac25f6dbd4f6d03cb7feb49ce2cda9dbf9d3d4bcdc7d6"},
  {id:"ClaudeSonnet5.5(high)V1", maxId:"Sonnet5.5(Max)V1", date:"261126", total:90,
    sourceSHA:"ed254859c072e8032403efdbfbd77684f1b892ee7fba4fa8104c4e3d36571979", shotSHA:"0b0aca7f32d46fe3f6b7e0e9822c91deb6288f8fd4a5e4d64fd10366a073d59c"},
];
for (const expected of claude55HighFixtures) {
  const work = SITE.byId(expected.id), score = SITE.scoreFor(work);
  check(SITE.isArchivedWork(work) && SITE.workTier(work) === 2 && work.group === 'A' && work.tier === 1 && work.pair === null, work.id + ': archived one-line Tier 2');
  check(WORK_CREATION_DATES[work.id] === expected.date && SITE.environmentName(work) === 'Antigravity', work.id + ': creation date and environment');
  check(work.tech === 'Three.js' && work.msaa && SITE.modelLogoFor(work) === 'assets/logos/anthropic.png', work.id + ': reviewed renderer and logo');
  for (const [path, sha] of [[work.file, expected.sourceSHA], [work.shot, expected.shotSHA]]) {
    check(createHash('sha256').update(fs.readFileSync(asset(path))).digest('hex') === sha, path + ': preserve reviewed bytes');
  }
  close(score.exact, EXPECTED_EXACT[work.id], work.id + ': exact score without tier adjustment');
  check(SITE.priceFor(work) && SITE.priceFor(work) === SITE.priceFor(SITE.byId(expected.maxId)), work.id + ': reuse model family pricing');
}

const heliumPair = SITE.pairs().find(pair => pair.a.pair === 'gemini4helium');
check(heliumPair?.a.id === HELIUM_A && heliumPair?.b.id === HELIUM_B && context.window.PAIR_TITLES.gemini4helium === 'Gemini 4 Helium (xhigh)', 'Helium pairs the two solar submissions');
const gemini4Fixtures = [
  {id:HELIUM_A, group:"A", pair:"gemini4helium", date:"261219", tier:2, total:79, adjustment:-3, tech:"WebGL2", msaa:true, count:3,
    sourceSHA:"3a1d6878e321f6a50747d2be348187a36d368f52adda2a806d65899e0b59779e", shotSHA:"e3e98235e0ed669b4565ea8545069ab91ca70dcfdbc203a8181c0a450cd994ef",
    priceSource:"https://aistudio.google.com/docs/pricing#gemini-helium", priceNote:null, priceDate:"2026-12-19"},
  {id:HELIUM_B, group:"B", pair:"gemini4helium", date:"261219", tier:1, total:99, adjustment:0, tech:"WebGL2", msaa:true, count:3,
    sourceSHA:"14135dedf455ee5625982173da6a049b22042172de805b5a60db57f46eda4a5f", shotSHA:"0801520f25f2b813928df7c16a0487584c717d356ab20953c619d95c0c09e9ae",
    priceSource:"https://aistudio.google.com/docs/pricing#gemini-helium", priceNote:null, priceDate:"2026-12-19"},
  {id:"Gemini4Carbon(high)V1", pair:"gemini4carbon", date:"261124", tier:1, total:96, adjustment:0, tech:"Three.js", msaa:false, count:3,
    sourceSHA:"8b81e6d600a07b8ce6aaddacee0146a7f245d9b06926287be5e2a3accf9942ae", shotSHA:"9fd7840bce7aee948c58f37439e12d0b9788a1b00932d5d0d275fe173b4f1619",
    priceSource:"https://aistudio.google.com/docs/pricing#gemini-4-carbon", priceNote:"gemini4ArgonList", priceDate:"2026-11-25"},
  {id:"Gemini4Argon(high)V2", date:"261123", tier:3, total:80, adjustment:-6, tech:"Three.js", msaa:false, count:2,
    sourceSHA:"b4dabea810ed4556cfb8779977d7f3ef60498e0a2bdd66f0b6123ca89fd80796", shotSHA:"a22603bdf20b1229411030628a67135e18037cbc3a7b3ccdbe45d5cb5101abbb",
    priceSource:"https://aistudio.google.com/docs/pricing#gemini-4-argon", priceNote:"gemini4ArgonList"},
  {id:"Gemini4Neon(xhigh)V1", pair:"gemini4neon", tier:1, total:96, adjustment:0, tech:"WebGL2", msaa:false, count:3,
    sourceSHA:"00c94b7f36d967c091fdb05a1ce61a21670bf2bc1e4dd35b198241c41a1a737a", shotSHA:"e5dcc9028c2066816a99347d6e1849c5ad91e91f6e589a730edc74f928b2c86a",
    priceSource:"https://aistudio.google.com/docs/pricing#gemini-4-neon", priceNote:null},
  {id:"Gemini4Hydrogen(xhigh)V1", tier:2, total:93, adjustment:-3, tech:"WebGL2", msaa:true, count:2,
    sourceSHA:"b8f48d20abb14837d3d15acc00e0faa522961e57636a8c8d9d660505d2667caf", shotSHA:"ae4b5f3d05a8718130c09b505866ae83b31756916d473613e0a73966b7d2a008",
    priceSource:"https://aistudio.google.com/docs/pricing#gemini-4-hydrogen", priceNote:null},
  {id:"Gemini4Argon(high)V1", tier:3, total:68, adjustment:-6, tech:"Three.js", msaa:false, count:2,
    sourceSHA:"3cea4677e293b38dbbd989dcba919a2ee14d68fd829f07a548e4da846d948c1b", shotSHA:"d8bf28e6806de98541db5a15e807e0148dfd58b6bb5cbfe4e00abd5757e3f3ca",
    priceSource:"https://aistudio.google.com/docs/pricing#gemini-4-argon", priceNote:"gemini4ArgonList"},
];
const gemini4Recommendation = {zh:"Antigravity太他妈烂了", en:"Antigravity is fucking awful"};
for (const expected of gemini4Fixtures) {
  const work = SITE.byId(expected.id), score = SITE.scoreFor(work), price = SITE.priceFor(work);
  check(SITE.isArchivedWork(work) === RETIRED_ARGON_MUSE_MIMO_IDS.has(work.id) && work.group === (expected.group ?? 'A') && work.pair === (expected.pair ?? null) && work.tier === expected.tier, work.id + ': Gemini group, pair and tier');
  check(WORK_CREATION_DATES[work.id] === (expected.date ?? '261122') && SITE.environmentName(work) === 'Antigravity', work.id + ': date and environment');
  check(work.tech === expected.tech && work.msaa === expected.msaa && SITE.modelLogoFor(work) === 'assets/logos/gemini.png', work.id + ': reviewed renderer and logo');
  for (const [path, sha] of [[work.file, expected.sourceSHA], [work.shot, expected.shotSHA]]) {
    check(createHash('sha256').update(fs.readFileSync(asset(path))).digest('hex') === sha, path + ': preserve reviewed bytes');
  }
  close(score.exact, EXPECTED_EXACT[work.id], work.id + ': exact score without tier adjustment');
  check(price.source === expected.priceSource && price.date === (expected.priceDate ?? '2026-11-22') && price.note === expected.priceNote, work.id + ': official API price');
}

const expectedPrices = {
  "Gemini 4 Helium": [1.5,7.5,0.075],
  "DeepSeek V4.1 Flash 1214": [0.3, 1.2, 0.006],
  "GPT-6.3 Astra": [16, 60, 0.8],
  "MiniMax M4": [0.8, 3.1, 0.05],
  "Gemini 4 Carbon": [4,20,0.2],
  "Gemini 4 Neon": [3,15,0.15],
  "Gemini 4 Hydrogen": [1.5,7.5,0.075],
  "Gemini 4 Argon": [4,20,0.2],
  "GPT-6.2 Astra": [16,60,0.8],
  "GPT-6.2 Sol": [4,15,0.2],
  "Hy 4.1 Flash": [0.07,0.281,0.003],
"Hy 4 Flash":[0.07,0.281,0.003],
"Qwen 4 Max":[1.5,4.5,0.075],

  "Claude Fable 5.2": [8,40,0.2],

  "Hy 4": [0.834,2.501,0.042],

  "GPT-6.1 Terra": [2, 7.5, 0.1],
  "Kimi K3.1 Pro": [2, 10, 0.2],
  "MiniMax M3.1 Flash": [0.15, 0.6, 0.015],
  "Claude Fable 5.1": [
    10,
    50,
    0.25
  ],
  "Claude Opus 5": [
    5,
    25,
    0.5
  ],
  "Claude Sonnet 5.6": [2, 10, 0.1],
  "Claude Opus 5.6": [4, 20, 0.2],
  "Claude Opus 5.5": [
    4,
    20,
    0.2
  ],
  "Claude Opus 4.8": [
    5,
    25,
    0.5
  ],
  "Claude Sonnet 5": [
    2,
    10,
    0.2
  ],
  "Claude Sonnet 5.5": [
    2,
    10,
    0.2
  ],
  "Claude Haiku 5.5": [
    0.5,
    2.5,
    0.05
  ],
  "GPT-6 Astra": [
    20,
    75,
    2
  ],
  "GPT-5.6 Sol": [
    10,
    45,
    1
  ],
  "GPT-6.1 Sol": [
    4,
    15,
    0.2
  ],
  "GPT-6 Luna": [
    0.2,
    0.75,
    0.02
  ],
  "GPT-5.6 Terra": [
    4,
    18,
    0.4
  ],
  "GPT-5.6 Luna": [
    0.4,
    1.8,
    0.04
  ],
  "GPT-5.5": [
    10,
    45,
    1
  ],
  "Gemini 3.1 Pro": [
    4,
    18,
    0.4
  ],
  "Gemini 3.6 Flash": [
    1.5,
    7.5,
    0.15
  ],
  "Gemini 3.7 Flash": [
    1.5,
    7.5,
    0.15
  ],
  "Gemini 3.8 Flash": [
    1.5,
    7.5,
    0.15
  ],
  "Grok 4.6": [
    4,
    12,
    1
  ],
  "Grok 4.7": [
    4,
    12,
    1
  ],
  "Hy 4 Preview": [
    0.834,
    2.501,
    0.042
  ],
  "Kimi K3": [
    3,
    15,
    0.3
  ],
  "DeepSeek V4 Pro 0813": [
    1.32,
    3.96,
    0.044
  ],
  "DeepSeek V4 Flash 0731": [
    0.44,
    1.32,
    0.014
  ],
  "DeepSeek V4.1 Flash 0910": [
    0.44,
    1.32,
    0.014
  ],
  "Qwen 3.8 Max": [
    2,
    6,
    0.25
  ],
  "Qwen 3.8 Flash": [
    0.15,
    0.47,
    0.016
  ],
  "GLM 5.3": [
    1.4,
    4.4,
    0.26
  ],
  "GLM 5.3 Flash": [
    0.15,
    0.5,
    0.03
  ],
  "Doubao Seed Evolving 0827": [
    0.9,
    4.47,
    0.18
  ],
  "Step 5 Preview": [
    1,
    2.7,
    0.05
  ],
  "MiMo 2.6 Flash": [
    0.14,
    0.28,
    0.0028
  ],
  "MiMo 2.6 Pro": [
    0.435,
    0.87,
    0.0036
  ],
  "LongCat 2.0": [
    0.75,
    2.95,
    0.015
  ],
  "MiMo 2.5 Pro": [
    0.435,
    0.87,
    0.0036
  ],
  "MiniMax M3": [
    1.2,
    4.8,
    0.24
  ],
  "MuseSpark 1.3 Contributor": [
    0.1,
    0.2,
    0.002
  ],
  "DeepSeek V4.1 Flash 1017": [
    0.3,
    1.2,
    0.006
  ]
};
check(context.window.MODEL_PRICE_DATE === '2026-09-03', 'Price snapshot must disclose its saved date');
exactKeys(context.window.MODEL_PRICES, Object.keys(expectedPrices), 'Price families');
for (const [model, values] of Object.entries(expectedPrices)) {
  const actual = context.window.MODEL_PRICES[model];
  ['input','output','cache'].forEach((key,i)=>close(actual[key],values[i],model+' '+key));
}
const opus56Price = context.window.MODEL_PRICES['Claude Opus 5.6'];
check(opus56Price.source === 'https://platform.claude.com/docs/en/models/opus-5-6/overview' && opus56Price.date === '2026-12-22', 'Opus 5.6 official price source and verification date');
const expectedContextPrices = {
  'GPT-6 Luna': { threshold: 272000, short: [.1, .5, .01], long: [.2, .75, .02], source: 'https://developers.openai.com/api/docs/models/gpt-6-luna' },
  'Claude Haiku 5.5': { threshold: 100000, short: [.1, .5, .01], long: [.5, 2.5, .05], source: 'https://platform.claude.com/docs/en/about-claude/pricing' },
};
exactKeys(context.window.MODEL_CONTEXT_PRICES, Object.keys(expectedContextPrices), 'Luna/Haiku context-price families');
for (const [model, expected] of Object.entries(expectedContextPrices)) {
  const saved = context.window.MODEL_CONTEXT_PRICES[model];
  check(saved.threshold === expected.threshold && saved.date === '2026-10-09' && saved.source === expected.source, model + ': context pricing must preserve the official threshold, source, and lookup date');
  for (const inputTokens of [0, 99999, 100000, 100001, 271999, 272000, 272001]) {
    const values = inputTokens > expected.threshold ? expected.long : expected.short;
    const actual = SITE.contextPriceFor(model, inputTokens);
    exactKeys(actual, ['input', 'output', 'cache'], model + ': context-price fields');
    ['input', 'output', 'cache'].forEach((key, i) => close(actual[key], values[i], `${model} ${inputTokens} input tokens ${key}`));
  }
  for (const inputTokens of [-1, NaN, Infinity]) check(SITE.contextPriceFor(model, inputTokens) === null, model + ': invalid input lengths must not select a rate');
  ['input', 'output', 'cache'].forEach((key, i) => close(context.window.MODEL_PRICES[model][key], expected.long[i], model + ': main-table pricing must keep the highest context band'));
}
check(SITE.contextPriceFor('unknown-model', 100000) === null, 'Unknown models must not acquire Luna/Haiku context pricing');
const lunaHaikuRows = SITE.lunaHaikuComparisons();
check(JSON.stringify(lunaHaikuRows.map(row => row.group)) === JSON.stringify(['A', 'B']), 'Luna/Haiku comparison must contain exactly the one-line and detailed-spec rows in order');
for (const [row, expected] of lunaHaikuRows.map(row => [row, row.group === 'A' ? [32.357130993115774,24.456666666666678,7.900464326449096] : [9,1.2833333333333314,0]])) {
  const suffix = row.group === 'B' ? '-TasksAssignedByOpus5' : '';
  check(row.luna.id === 'GPT6Luna(Max)V1' + suffix && row.haiku.id === 'Haiku5.5(Ultracode·Max)V1' + suffix && row.luna.group === row.group && row.haiku.group === row.group, row.group + ': comparison must pair Luna Max and Haiku Ultracode·Max for the same brief');
  const luna = SITE.scoreFor(row.luna), haiku = SITE.scoreFor(row.haiku);
  close(haiku.exact - luna.exact, expected[0], row.group + ': Luna/Haiku exact-score gap');
  close(haiku.evidenceBase - luna.evidenceBase, expected[1], row.group + ': Luna/Haiku base-score gap');
  const extra = s => s.quantity + s.precision + s.capabilities;
  close(extra(haiku) - extra(luna), expected[2], row.group + ': verified extras gap');
  for (const query of ['', 'Luna', 'Haiku']) check(SITE.lunaHaikuMatches(row, query), row.group + ': either model search must retain the comparison');
  check(!SITE.lunaHaikuMatches(row, 'no-such-model'), row.group + ': unrelated model search must not match the comparison');
}
check(visibleWorks.filter(work => !work.id.startsWith('OmenAlpha') && !work.id.startsWith('MiMoXProPreview') && !work.id.startsWith('MiniMaxM3.1FlashPreview') && ![ORCHESTRATOR_A, ...N28_IDS, KIMI32_A, KIMI32_B].includes(work.id)).every(work=>SITE.priceFor(work)), 'Every visible identified work with published pricing must map to a saved price family');
check(!SITE.priceFor(omenA) && !SITE.priceFor(omenB) && SITE.priceCell(omenA).includes('—'), 'Anonymous Omen Alpha pricing must remain undisclosed');
check(SITE.priceFor(gpt6Astra).date === '2026-09-05' && SITE.priceCell(gpt6Astra).includes('20 / 75 / 2') && SITE.priceCell(gpt6Astra).includes('developers.openai.com/api/docs/pricing'), 'GPT-6 Astra must show its official long-context price and source date');
for (const id of ['MiMoXProPreview(Unknown)V1', 'MiMoXProPreview(Unknown)V1-TasksAssignedByOpus5']) {
  const work = SITE.byId(id);
  check(work?.tier === 3 && work.tags[0] === 'in MiMo' && WORK_CREATION_DATES[id] === '260912', id + ': MiMo Preview metadata must match the supplied grouping and birth date');
  check(!SITE.priceFor(work) && SITE.priceCell(work).includes('—'), id + ': preview pricing must remain undisclosed');
}
for (const id of ['Step5Preview(high)V1', 'Step5Preview(high)V1-TasksAssignedByOpus5']) {
  const work = SITE.byId(id);
  check(work?.tier === 4 && SITE.environmentTag(work) === 'in Zcode' && WORK_CREATION_DATES[id] === '260920', id + ': Step metadata must preserve user grouping and filesystem birth date');
  check(SITE.scoreFor(work).fatal === (work.group === 'A' ? 'L2' : 'L1') && SITE.scoreFor(work).fatalCap === null && SITE.workTier(work) === 4, id + ': verified core failures must retain their failure level and use uncapped Incomplete scoring');
  check(SITE.priceFor(work).date === '2026-09-22' && SITE.priceCell(work).includes('1 / 2.7 / 0.05'), id + ': Step must use the verified international price');
}
for (const work of WORKS.filter(work => work.id.startsWith('DeepSeek-V4-Flash-0731'))) {
  check(SITE.isArchivedWork(SITE.byId(work.id)) && fs.existsSync(asset(work.file)) && fs.existsSync(asset(work.shot)), work.id + ': keep the original and screenshot available only in the offline archive');
}
check(!SITE.pairs().some(pair => pair.a.pair === 'deepseekv4flash0731'), 'Retired Flash 0731 pair must not appear on the page');
for (const id of ['MiMo2.6Flash(Unknown)V1', 'MiMo2.6Flash(Unknown)V1-TasksAssignedByOpus5', 'MiMo2.6Pro(Unknown)V1', 'MiMo2.6Pro(Unknown)V1-TasksAssignedByOpus5']) {
  const work = SITE.byId(id);
  check(work?.tier === 2 && SITE.environmentTag(work) === 'in MiMo' && WORK_CREATION_DATES[id] === '260922', id + ': MiMo 2.6 must preserve the supplied grouping and filesystem birth date');
  check(SITE.priceFor(work).date === '2026-09-22' && SITE.priceFor(work).source.includes('mimo.mi.com/docs/en-US/price/pay-as-you-go'), id + ': MiMo 2.6 must use official standard international pricing');
  check(SITE.modelLogoFor(work) === 'assets/logos/mi.png', id + ': MiMo 2.6 must use the Xiaomi logo');
}
for (const [id, birth] of [['Grok4.7(xhigh)V1','260922'], ['Grok4.7(xhigh)V1-TasksAssignedByOpus5','260923']]) {
  const work = SITE.byId(id);
  check(work?.tier === 2 && SITE.environmentTag(work) === 'in Grok Build' && WORK_CREATION_DATES[id] === birth, id + ': Grok 4.7 retains its date and uses Grok Build');
  check(SITE.priceFor(work).date === '2026-09-23' && SITE.priceCell(work).includes('4 / 12 / 1'), id + ': Grok 4.7 must show official high-context pricing');
  check(SITE.modelLogoFor(work) === 'assets/logos/grok.png', id + ': Grok logo must remain correct');
}
for (const [id, tier, birth] of [['MiniMaxM3.1FlashPreview(Max)V1',2,'260928'], ['MiniMaxM3.1FlashPreview(Max)V1-TasksAssignedByOpus5',1,'260930']]) {
  const work = SITE.byId(id);
  check(work?.tier === tier && SITE.environmentTag(work) === 'in MiniMax Code' && WORK_CREATION_DATES[id] === birth, id + ': MiniMax preview grouping, environment, and birth date must match');
  check(!SITE.priceFor(work) && SITE.priceCell(work).includes('—'), id + ': unpublished preview API pricing must remain empty');
}
const sol61 = SITE.byId('GPT6.1Sol(Ultra)V1');
check(digest([...RETIRED_SOL61_IDS].map(id => [SITE.byId(id), SCORES[id], SITE.personalRecommendationFor(SITE.byId(id)).reason])) === 'c5515842d3277270333541d173bf3ba221439182fbad73aeffe80b3f3048d3de',
  'Keep the three GPT-6.1 Sol originals, scores and reasons unchanged');
check(sol61?.tier === 1 && sol61.pair === 'gpt61sol' && SITE.environmentTag(sol61) === 'in Codex' && WORK_CREATION_DATES[sol61.id] === '260930', 'GPT-6.1 Sol one-line must preserve its supplied Codex Tier 1 metadata and historical pair');
check(SITE.priceFor(sol61).date === '2026-09-30' && SITE.priceCell(sol61).includes('4 / 15 / 0.2'), 'GPT-6.1 Sol must show verified long-context pricing');

const sol61Spec = SITE.byId(SOL61_SPEC_ID);
check(sol61Spec?.group === 'B' && sol61Spec.tier === 1 && sol61Spec.pair === 'gpt61sol' && SITE.environmentTag(sol61Spec) === 'in Codex' && WORK_CREATION_DATES[SOL61_SPEC_ID] === '261015', 'GPT-6.1 Sol detailed spec must use its supplied Tier 1, Codex environment, actual creation date, and Sol-only pair');
check(sol61Spec.file === `models/${SOL61_SPEC_ID}.html` && sol61Spec.shot === `assets/shots/${SOL61_SPEC_ID}.jpg` && sol61Spec.bytes === 89619 && sol61Spec.lines === 550 && sol61Spec.tech === 'WebGL2' && !sol61Spec.needsFloat && sol61Spec.msaa && sol61Spec.net.length === 0 && sol61Spec.jsErrors === 0, 'Sol detailed metadata must preserve native WebGL2, optional HDR fallback, and actual offscreen multisample resolve');
const sol61SpecSource = fs.readFileSync(asset(sol61Spec.file));
check(sol61SpecSource.length === 89619 && [...sol61SpecSource].filter(byte => byte === 10).length === 550 && createHash('sha256').update(sol61SpecSource).digest('hex') === '366bf049cfaf07bd4fa3f092ae3d3dddee60546f4697611ef9966c6c571b943a', 'The supplied Sol detailed original must remain byte-for-byte unchanged');
check(fs.existsSync(asset(sol61Spec.shot)) && !SITE.isVisibleWork(sol61Spec) && SITE.isArchivedWork(sol61Spec), 'Sol detailed spec must expose the saved runtime screenshot in the archive');
check(createHash('sha256').update(fs.readFileSync(asset(sol61Spec.shot))).digest('hex') === 'adb9f5aaa8d14068cd3c2cb473327ea7f20387a300d9a40d2b0b8e0262a65da1', 'The verified 1440×900 JPEG runtime screenshot must remain unchanged');
check(SITE.priceFor(sol61Spec).date === '2026-09-30' && SITE.priceCell(sol61Spec).includes('4 / 15 / 0.2'), 'Sol detailed spec must reuse the existing verified Sol pricing');
const sol61Pair = SITE.pairs(archivedWorks).find(pair => pair.a.pair === 'gpt61sol');
check(sol61Pair?.a.id === sol61.id && sol61Pair?.b.id === SOL61_SPEC_ID && PAIR_ORDER.indexOf('gpt61sol') === PAIR_ORDER.indexOf('gpt61terra')-1 && context.window.PAIR_TITLES.gpt61sol === 'GPT-6.1 Sol (Ultra·Max)', 'Sol retains the matching one-line and detailed originals in the archive');
close(SITE.scoreFor(sol61Spec).exact - SITE.scoreFor(sol61).exact, -7.483955182093297, 'Sol detailed-minus-one-line exact difference');
check(!SITE.displayPairs().some(pair => pair.a.pair === 'gpt61sol'), 'Archived Sol must not appear in featured pairs');
check(SCORES[SOL61_SPEC_ID].visualBase === null && SCORES[SOL61_SPEC_ID].moons === 8 && SCORES[SOL61_SPEC_ID].earthMoonValid === true && Array.isArray(SCORES[SOL61_SPEC_ID].moonEvidence) && SCORES[SOL61_SPEC_ID].moonEvidence.length === 8 && SCORES[SOL61_SPEC_ID].moonEvidence.every(moon => moon.quality === 1), 'The new Sol review must retain its eight independently verified moons and no legacy visual input');

const sol61XhighSpec = SITE.byId(SOL61_XHIGH_SPEC_ID);
check(sol61XhighSpec?.group === 'B' && sol61XhighSpec.tier === 1 && sol61XhighSpec.pair === null && SITE.environmentTag(sol61XhighSpec) === 'in Codex' && WORK_CREATION_DATES[SOL61_XHIGH_SPEC_ID] === '261015', 'Sol xHigh must retain Tier 1 Codex detailed-spec work with its actual creation date and no invented one-line pair');
check(sol61XhighSpec.file === `models/${SOL61_XHIGH_SPEC_ID}.html` && sol61XhighSpec.shot === `assets/shots/${SOL61_XHIGH_SPEC_ID}.jpg` && sol61XhighSpec.bytes === 90718 && sol61XhighSpec.lines === 268 && sol61XhighSpec.tech === 'WebGL2' && !sol61XhighSpec.needsFloat && sol61XhighSpec.msaa && sol61XhighSpec.net.length === 0 && sol61XhighSpec.jsErrors === 0, 'Sol xHigh metadata must describe the supplied self-contained native WebGL2 original and optional HDR fallback with actual offscreen MSAA');
const sol61XhighSource = fs.readFileSync(asset(sol61XhighSpec.file));
check(sol61XhighSource.length === 90718 && [...sol61XhighSource].filter(byte => byte === 10).length === 268 && createHash('sha256').update(sol61XhighSource).digest('hex') === 'c955e557e8c9e7788de3389fa36e8c20146d47491607182ca2a26158faac9287', 'The supplied Sol xHigh source must remain byte-for-byte unchanged');
check(fs.existsSync(asset(sol61XhighSpec.shot)) && !SITE.isVisibleWork(sol61XhighSpec) && SITE.isArchivedWork(sol61XhighSpec), 'Sol xHigh must open its saved runtime screenshot from the archived detailed-spec list');
check(createHash('sha256').update(fs.readFileSync(asset(sol61XhighSpec.shot))).digest('hex') === 'b5b9c2cf781defc13760c18246f00092db7651f7c57319fc81d76fa943a0f629', 'The verified 1440×900 Sol xHigh runtime screenshot must remain unchanged');
check(SITE.priceFor(sol61XhighSpec).date === '2026-09-30' && SITE.priceCell(sol61XhighSpec).includes('4 / 15 / 0.2'), 'Sol xHigh must reuse the existing verified Sol pricing');
check(JSON.stringify(SITE.personalRecommendationFor(sol61XhighSpec)) === JSON.stringify(SITE.personalRecommendationFor(sol61Spec)), 'Archived Sol efforts retain the same dash and reason');
check(!SITE.pairs().some(pair => pair.a.id === SOL61_XHIGH_SPEC_ID || pair.b.id === SOL61_XHIGH_SPEC_ID), 'Adding xHigh must not replace the existing Ultra·Max Sol pair or enter paired statistics');
check(SCORES[SOL61_XHIGH_SPEC_ID].visualBase === null && SCORES[SOL61_XHIGH_SPEC_ID].moons === 8 && SCORES[SOL61_XHIGH_SPEC_ID].earthMoonValid === true && SCORES[SOL61_XHIGH_SPEC_ID].moonEvidence.length === 8 && SCORES[SOL61_XHIGH_SPEC_ID].moonEvidence.every(moon => moon.quality === 1 && Number.isFinite(moon.periodDays) && moon.periodDays !== 0), 'Sol xHigh must retain eight individually verified moons, their signed periods, and no visual points');

for (const [id,group,bytes,lines,tech,needsFloat,msaa] of [
  ['Haiku5.5(Ultracode)V1','A',131344,2423,'Three.js',true,false],
  ['Haiku5.5(Ultracode)V1-TasksAssignedByOpus5','B',191908,5160,'WebGL2',false,true],
]) {
  const work=SITE.byId(id);
  check(work?.group===group && work.tier===1 && work.pair==='haiku55' && SITE.environmentTag(work)==='in Claude Code' && WORK_CREATION_DATES[id]==='261008', id+': supplied tier, environment, pairing, and creation date must match');
  check(work.bytes===bytes && work.lines===lines && work.tech===tech && work.needsFloat===needsFloat && work.msaa===msaa && fs.existsSync(asset(work.shot)) && work.jsErrors===0, id+': audited metadata and saved screenshot must match the original');
  check(SITE.priceFor(work).date==='2026-10-08' && SITE.priceCell(work).includes('0.5 / 2.5 / 0.05') && SITE.priceCell(work).includes('100K'), id+': official highest-context rates and threshold must be disclosed');
}
const haikuMax = SITE.byId('Haiku5.5(Ultracode·Max)V1');
check(haikuMax?.group === 'A' && haikuMax.tier === 1 && haikuMax.pair === 'haiku55max' && SITE.environmentTag(haikuMax) === 'in Claude cli' && WORK_CREATION_DATES[haikuMax.id] === '261011', 'Haiku 5.5 Ultracode·Max must retain Tier 1, Claude cli, creation date, and its new Max-only pair');
check(haikuMax.file === 'models/Haiku5.5(Ultracode·Max)V1.html' && haikuMax.shot === 'assets/shots/Haiku5.5(Ultracode·Max)V1.jpg' && haikuMax.bytes === 243482 && haikuMax.lines === 4897 && haikuMax.tech === 'WebGL2' && !haikuMax.needsFloat && haikuMax.msaa && haikuMax.net.length === 0 && haikuMax.jsErrors === 0, 'Haiku 5.5 Ultracode·Max source metadata and renderer capabilities must match the audited original');
check(fs.existsSync(asset(haikuMax.file)) && fs.existsSync(asset(haikuMax.shot)) && SITE.isVisibleWork(haikuMax) && !SITE.isArchivedWork(haikuMax), 'Haiku 5.5 Ultracode·Max original and saved screenshot must be available as a current work');
const haikuMaxSpec = SITE.byId(HAIKU_MAX_SPEC_ID);
check(haikuMaxSpec?.group === 'B' && haikuMaxSpec.tier === 1 && haikuMaxSpec.pair === 'haiku55max' && SITE.environmentTag(haikuMaxSpec) === 'in Claude cli' && WORK_CREATION_DATES[haikuMaxSpec.id] === '261011', 'Haiku 5.5 Ultracode·Max detailed spec must reuse the supplied tier, environment, creation date, and Max-only pair');
check(haikuMaxSpec.file === `models/${HAIKU_MAX_SPEC_ID}.html` && haikuMaxSpec.shot === `assets/shots/${HAIKU_MAX_SPEC_ID}.jpg` && haikuMaxSpec.bytes === 191845 && haikuMaxSpec.lines === 4506 && haikuMaxSpec.tech === 'WebGL2' && !haikuMaxSpec.needsFloat && haikuMaxSpec.msaa && haikuMaxSpec.net.length === 0 && haikuMaxSpec.jsErrors === 0, 'Haiku Ultracode·Max detailed metadata must distinguish 4x offscreen scene MSAA from context antialias:false and preserve the HDR fallback');
const haikuMaxSpecSource = fs.readFileSync(asset(haikuMaxSpec.file));
check(haikuMaxSpecSource.length === 191845 && [...haikuMaxSpecSource].filter(byte => byte === 10).length === 4506 && createHash('sha256').update(haikuMaxSpecSource).digest('hex') === '76c9edf174191632523af63d251cdfbcdb4e81d90cdb57904860b5114de56ebc', 'The new Haiku Ultracode·Max detailed original must remain byte-for-byte unchanged');
check(fs.existsSync(asset(haikuMaxSpec.shot)) && SITE.isVisibleWork(haikuMaxSpec) && !SITE.isArchivedWork(haikuMaxSpec), 'Haiku Ultracode·Max detailed spec must expose its saved runtime screenshot as a current work');
const haikuMaxPair = SITE.pairs().find(pair => pair.a.pair === 'haiku55max');
check(haikuMaxPair?.a.id === haikuMax.id && haikuMaxPair?.b.id === haikuMaxSpec.id && PAIR_ORDER.indexOf('haiku55max') === PAIR_ORDER.indexOf('gpt61sol')-1 && context.window.PAIR_TITLES.haiku55max === 'Claude Haiku 5.5 (Ultracode·Max)', 'Haiku Max must retain its complete pair immediately before Sol without replacing the existing xhigh pair');
close(SITE.scoreFor(haikuMaxSpec).exact - SITE.scoreFor(haikuMax).exact, -15.79560895778907, 'Haiku Max detailed-minus-one-line exact score difference');
check(!SITE.displayPairs().some(pair => pair.a.pair === 'haiku55max'), 'The Haiku Max pair must enter the full pair population without replacing a larger positive featured gain');
check(SITE.lunaHaikuComparisons().every(row => row.haiku.id.startsWith('Haiku5.5(Ultracode·Max)V1')), 'The independent Luna/Haiku comparison must use only the Max works while preserving the xhigh ordinary pair');
check(SITE.priceFor(haikuMax).date === '2026-10-08' && SITE.priceCell(haikuMax).includes('0.5 / 2.5 / 0.05') && SITE.priceCell(haikuMax).includes('100K'), 'Haiku 5.5 Ultracode·Max must reuse the existing verified Haiku pricing without a new price snapshot');
check(SITE.priceFor(haikuMaxSpec).date === '2026-10-08' && SITE.priceCell(haikuMaxSpec).includes('0.5 / 2.5 / 0.05') && SITE.priceCell(haikuMaxSpec).includes('100K'), 'Haiku Max detailed spec must reuse the existing Haiku price family and context threshold');
const sonnet55 = SITE.byId('Sonnet5.5(Max)V1');
check(sonnet55?.group === 'A' && sonnet55.tier === 0 && sonnet55.pair === null && SITE.environmentTag(sonnet55) === 'in Claude Code' && WORK_CREATION_DATES[sonnet55.id] === '260930', 'Sonnet 5.5 must be the supplied unpaired Tier 0 one-line work');
check(sonnet55.bytes === 4957094 && sonnet55.lines === 11211 && sonnet55.tech === 'WebGL2' && sonnet55.needsFloat && !sonnet55.msaa && sonnet55.net.length === 0 && fs.existsSync(asset(sonnet55.shot)), 'Sonnet 5.5 metadata and saved screenshot must match the original');
check(SITE.scoreFor(sonnet55).total === 140.51 && SITE.scoreFor(sonnet55).parts.cometBonus === 3 && !SITE.scoreFor(sonnet55).reference && SITE.priceFor(sonnet55).date === '2026-09-30', 'Sonnet 5.5 must show 140.51 with capped extra-comet credit and dated official prices');
const deepSeek41Priced = SITE.byId('DeepSeekV4.1Flash0910(Max)V1');
check(SITE.priceFor(deepSeek41Priced).date === '2026-09-08' && SITE.priceCell(deepSeek41Priced).includes('0.44 / 1.32 / 0.014') && SITE.priceCell(deepSeek41Priced).includes('api-docs.deepseek.com/quick_start/pricing'), 'DeepSeek V4.1 Flash 0910 must show the official peak-hour Flash price and source date');
check(SITE.priceFor(museA).note === 'openrouter' && SITE.priceCell(museA).includes('0.1 / 0.2 / 0.002'), 'MuseSpark must show the user-provided OpenRouter reference');
for (const key of ['priceInput','priceOutput','priceCache']) for (const direction of [1,-1]) {
  const sorted = SITE.tableRows(visibleWorks, key, direction, 'zh');
  check(sorted.length === visibleWorks.length, 'Price sorting must preserve all rows');
  const priced = sorted.filter(row => row[key] != null);
  for (let i=1;i<priced.length;i++) check((priced[i][key]-priced[i-1][key])*direction >= -1e-9, key+' must sort numerically in both directions');
  const withMissing = SITE.tableRows([...visibleWorks,{...opusMax,id:'missingPrice',model:'Unknown (Max)'}],key,direction,'zh');
  const unpriced = withMissing.slice(priced.length);
  check(unpriced.every(row => row[key] == null) && unpriced.some(row => row.id === 'missingPrice'), 'All missing prices must sort last in either direction');
}
check(SITE.priceCell(opusMax).includes('5 / 25 / 0.5'), 'Price cells must use input/output/cache order');
check(SITE.priceCell(SITE.byId('DoubaoSeedEvolving0827(Max)V1')).includes('≈0.9 / ≈4.47 / ≈0.18'), 'Doubao 0827 prices must remain explicitly approximate');
check(SITE.priceCell(SITE.byId('GPT5.6Sol(Max)V1')).includes('10 / 45 / 1*'), 'Sol must retain its pre-promotion reference marker');
for (const [group, expectedCount] of [['A', 27], ['B', 21]]) {
  const groupWorks = visibleWorks.filter(work => work.group === group);
  const displayRows = SITE.tableDisplayRows(groupWorks, 'tier', 1, 'zh');
  for (const row of displayRows) {
    const name = row.model.replace(/\s+\(\d{6}\)$/, '');
    check(row.testDate === WORK_CREATION_DATES[row.id], `${row.id}: table date must retain the saved filesystem creation date`);
    const cell = SITE.modelCell(row);
    check(cell.includes(`>${name}</span>`) && !cell.includes(`>${row.model}</span>`), `${row.id}: table model link must show the name without its date suffix`);
  }
  for (const direction of [1, -1]) {
    const dated = SITE.tableDisplayRows(groupWorks, 'testDate', direction, 'zh');
    check(dated.every((row, index) => !index || (Number(row.testDate) - Number(dated[index - 1].testDate)) * direction >= 0), `${group}: test dates must sort chronologically in both directions`);
  }
  check(displayRows.length === expectedCount && SITE.tableDisplayRowCount(groupWorks) === expectedCount, `${group}: numbered reruns must collapse to the expected model-row count`);
  for (const row of displayRows.filter(work => work.tableAlternates && work.tableVariantType !== 'effort')) {
      check(row.tableAlternates.every(alternate => SITE.scoreOrder(row, alternate) <= 0), `${group} ${row.tableVariantBase}: primary table row must retain the highest-scoring run`);
  }
  check(!displayRows.some(work => /GPT-5\.6 (Sol|Terra|Luna)|Claude Sonnet 5 \(/.test(work.model)), `${group}: newly archived families must not occur in active table rows`);
  const expectedFolds = {
  "A": [
    {family: ORCHESTRATOR_A, type: null, id: ORCHESTRATOR_A, exact: 98.24395518209325, alternates: []},
    {family: SONNET56_A, type: null, id: SONNET56_A, exact: 164.6775145074994, alternates: []},
    {family: OPUS56_A, type: null, id: OPUS56_A, exact: null, alternates: []},
    {family: '安天澜砥 N2.8 (Max)', type: 'runs', id: N28_GOAL, exact: 80.86181129800677, alternates: [N28_A, N28_A2]},
    {family: '安天澜砥 N2.7 (Max)', type: 'runs', id: N27_A, exact: 80.89514463134, alternates: [N27_A2, N27_A3]},
    {family: 'GPT-6.3 Astra', type: 'effort', id: ASTRA63_PERSISTENT_V2, exact: 107.43074645741302, alternates: [ASTRA63_ID, ASTRA63_ULTRA_A, ASTRA63_PERSISTENT_A, ASTRA63_HIGH_A, ASTRA63_LIGHT_A]},
{"family":"Hy4flash(high)V1","type":null,"id":"Hy4flash(high)V1","exact":74.82,"alternates":[]},
{"family":"Qwen4Max(xhigh)V1","type":null,"id":"Qwen4Max(xhigh)V1","exact":79.35333333333334,"alternates":[]},

    {
      "family": "Fable5.2(Max)V1",
      "type": null,
      "id": "Fable5.2(Max)V1",
      "exact": null,
      "alternates": []
    },
    {
      "family": "Hy4(high)V1",
      "type": null,
      "id": "Hy4(high)V1",
      "exact": 76.07,
      "alternates": []
    },
    {
      "family": "GPT-6.1 Terra (Ultra·Max)",
      "type": "runs",
      "id": "GPT6.1Terra(Ultra)V1",
      "exact": 64.12,
      "alternates": [
        "GPT6.1Terra(Ultra)V2"
      ]
    },
    {
      "family": "KimiK3.1Pro(Max)V1",
      "type": null,
      "id": "KimiK3.1Pro(Max)V1",
      "exact": 73.20333333333333,
      "alternates": []
    },
    {
      "family": "GLM 5.3 Flash (Max)",
      "type": "runs",
      "id": "GLM5.3Flash(Max)V2",
      "exact": 89.08666666666667,
      "alternates": [
        "GLM5.3Flash(Max)V1"
      ]
    },
    {
      "family": "DeepSeek V4 Pro 0813 (Max)",
      "type": "runs",
      "id": "DeepSeekV4Pro0813(Max)V2",
      "exact": 78.08666666666667,
      "alternates": [
        "DeepSeek-V4-Pro-0813-V1"
      ]
    },
    {
      "family": "GLM 5.3 (Max)",
      "type": "runs",
      "id": "GLM5.3(Max)V1",
      "exact": 87.77666666666667,
      "alternates": [
        "GLM5.3(Max)V2",
        "GLM5.3(Max)V3"
      ]
    },
    {
      "family": "Opus5Ultra-WebGL2",
      "type": null,
      "id": "Opus5Ultra-WebGL2",
      "exact": 100,
      "alternates": []
    },
    {
      "family": "MiMo2.6Flash(Unknown)V1",
      "type": null,
      "id": "MiMo2.6Flash(Unknown)V1",
      "exact": 75.64666666666668,
      "alternates": []
    },
    {
      "family": "MiMo2.6Pro(Unknown)V1",
      "type": null,
      "id": "MiMo2.6Pro(Unknown)V1",
      "exact": 69.82,
      "alternates": []
    },
    {
      "family": "Grok 4.7 (xHigh)",
      "type": "runs",
      "id": "Grok4.7(xhigh)V1",
      "exact": 89.25647489654,
      "alternates": [GROK47_V2]
    },
    {
      "family": "Opus5.5(Max)V1",
      "type": null,
      "id": "Opus5.5(Max)V1",
      "exact": 109,
      "alternates": []
    },
    {
      "family": "Sonnet5.5(Max)V1",
      "type": null,
      "id": "Sonnet5.5(Max)V1",
      "exact": 107.23333333333333,
      "alternates": []
    },
    {
      "family": "GPT6Luna(Max)V1",
      "type": null,
      "id": "GPT6Luna(Max)V1",
      "exact": 66.57,
      "alternates": []
    },
    {
      "family": "Haiku5.5(Ultracode)V1",
      "type": null,
      "id": "Haiku5.5(Ultracode)V1",
      "exact": 87.87,
      "alternates": []
    },
    {
      "family": "Haiku5.5(Ultracode·Max)V1",
      "type": null,
      "id": "Haiku5.5(Ultracode·Max)V1",
      "exact": 97.02666666666667,
      "alternates": []
    }
  ],
  "B": [
{"family":"Hy4flash(high)V1-TasksAssignedByOpus5","type":null,"id":"Hy4flash(high)V1-TasksAssignedByOpus5","exact":72.65333333333334,"alternates":[]},

    {
      "family": "Fable5.2(Low)V1-TasksAssignedByOpus5",
      "type": null,
      "id": "Fable5.2(Low)V1-TasksAssignedByOpus5",
      "exact": 100,
      "alternates": []
    },
    {
      "family": "Hy4(high)V1-TasksAssignedByOpus5",
      "type": null,
      "id": "Hy4(high)V1-TasksAssignedByOpus5",
      "exact": 96.48333333333333,
      "alternates": []
    },
    {
      "family": "GPT6.1Terra(Ultra)V1-TasksAssignedByOpus5",
      "type": null,
      "id": "GPT6.1Terra(Ultra)V1-TasksAssignedByOpus5",
      "exact": 97.25,
      "alternates": []
    },
    {
      "family": "KimiK3.1Pro(Max)V1-TasksAssignedByOpus5",
      "type": null,
      "id": "KimiK3.1Pro(Max)V1-TasksAssignedByOpus5",
      "exact": 96.45,
      "alternates": []
    },
    {
      "family": "GLM 5.3 Flash (Max)",
      "type": "runs",
      "id": "GLM5.3Flash(Max)V2-TasksAssignedByOpus5",
      "exact": 88.04333333333334,
      "alternates": [
        "GLM5.3Flash(Max)V1-TasksAssignedByOpus5"
      ]
    },
    {
      "family": "DeepSeek V4 Pro 0813 (Max)",
      "type": "runs",
      "id": "DeepSeekV4Pro0813(Max)V1-TasksAssignedByOpus5",
      "exact": 91.77666666666667,
      "alternates": [
        "DeepSeekV4Pro0813(Max)V2-TasksAssignedByOpus5"
      ]
    },
    {
      "family": "GLM 5.3 (Max)",
      "type": "runs",
      "id": "GLM5.3(Max)V1-TasksAssignedByOpus5",
      "exact": 88.76,
      "alternates": [
        "GLM5.3(Max)V2-TasksAssignedByOpus5"
      ]
    },
    {
      "family": "MiMo2.6Flash(Unknown)V1-TasksAssignedByOpus5",
      "type": null,
      "id": "MiMo2.6Flash(Unknown)V1-TasksAssignedByOpus5",
      "exact": 86.86666666666667,
      "alternates": []
    },
    {
      "family": "MiMo2.6Pro(Unknown)V1-TasksAssignedByOpus5",
      "type": null,
      "id": "MiMo2.6Pro(Unknown)V1-TasksAssignedByOpus5",
      "exact": 92.01,
      "alternates": []
    },
    {
      "family": "Grok4.7(xhigh)V1-TasksAssignedByOpus5",
      "type": null,
      "id": "Grok4.7(xhigh)V1-TasksAssignedByOpus5",
      "exact": 95.75,
      "alternates": []
    },
    {
      "family": "GPT6Luna(Max)V1-TasksAssignedByOpus5",
      "type": null,
      "id": "GPT6Luna(Max)V1-TasksAssignedByOpus5",
      "exact": 92.46666666666667,
      "alternates": []
    },
    {
      "family": "Haiku5.5(Ultracode)V1-TasksAssignedByOpus5",
      "type": null,
      "id": "Haiku5.5(Ultracode)V1-TasksAssignedByOpus5",
      "exact": 97.25,
      "alternates": []
    },
    {
      "family": "Haiku5.5(Ultracode·Max)V1-TasksAssignedByOpus5",
      "type": null,
      "id": "Haiku5.5(Ultracode·Max)V1-TasksAssignedByOpus5",
      "exact": 96.75,
      "alternates": []
    }
  ]
}[group];
  const offlineRows = SITE.tableDisplayRows(archivedWorks.filter(w => w.group === group), 'tier', 1, 'zh');
  for (const expected of expectedFolds) {
    const rows = RETIRED_AFTER_REVIEW.has(expected.id) ? offlineRows : displayRows;
    const row = rows.find(w => w.id === expected.id);
    check(row && JSON.stringify((row.tableAlternates || []).map(w => w.id)) === JSON.stringify(expected.alternates),
      group + ' ' + expected.family + ': folded primary and alternates must follow exact scores');
  }

}

const expectedDocPrimaries = {

  "GLM 5.3 Flash (Max)": "GLM5.3Flash(Max)V2-TasksAssignedByOpus5",
  "DeepSeek V4 Pro 0813 (Max)": "DeepSeekV4Pro0813(Max)V1-TasksAssignedByOpus5",
  "GLM 5.3 (Max)": "GLM5.3(Max)V1-TasksAssignedByOpus5",
};
const currentDocRows = SITE.tableDisplayRows(visibleWorks.filter(work => work.group === 'B'), 'tier', 1, 'zh');
const offlineDocRows = SITE.tableDisplayRows(archivedWorks.filter(w => w.group === 'B'), 'tier', 1, 'zh');
for (const [family, id] of Object.entries(expectedDocPrimaries)) check((RETIRED_AFTER_REVIEW.has(id) ? offlineDocRows : currentDocRows).find(row => row.tableVariantBase === family)?.id === id, family + ': rechecked detailed-spec fold must expose its independently derived highest exact-scoring run');

const recordKeys = ['reference', 'featureMap', 'orbitModel', 'orbitRuntime', 'moons', 'hasEarthMoon', 'halley', 'otherComets', 'correctness', 'visualBase', 'interaction', 'fatal', 'note'];
const optionalRecordKeys = ['fatalReason', 'fatalReasonEn', 'moonQuality', 'earthMoonValid', 'moonEvidence', 'reviewedAt', 'reviewVersion'];
const expectedMoonAdjustments = {
  [N28_GOAL]: {earthMoonValid: false},
  [N28_A2]: {earthMoonValid: false},
  [HY41_B]: {earthMoonValid:false},
  [N27_A]: {earthMoonValid: false},
  [N27_A3]: {earthMoonValid: false},
  [FLASH1214_A]: {earthMoonValid:false},
  "Gemini4Argon(high)V2": {earthMoonValid:false},
"Hy4flash(high)V1":{"earthMoonValid":false},

  "Fable5.2(Low)V1-TasksAssignedByOpus5": {"earthMoonValid":true},

  "Hy4(high)V1": {"earthMoonValid":false},
  "Hy4(high)V1-TasksAssignedByOpus5": {"earthMoonValid":true},

  "GPT6.1Terra(Ultra)V1": {"earthMoonValid":false},
  "GPT6.1Terra(Ultra)V2": {"earthMoonValid":false},
  "GPT6.1Terra(Ultra)V1-TasksAssignedByOpus5": {"earthMoonValid":true},

  "MiniMaxM3.1Flash(Max)V1": {"earthMoonValid":true},
  "MiniMaxM3.1Flash(Max)V2": {"earthMoonValid":true},
  "MiniMaxM3.1Flash(Max)V1-TasksAssignedByOpus5": {"earthMoonValid":false},

"DeepSeekV4.1Flash1017(Max)V2": {
  "earthMoonValid": true
},
"DeepSeekV4.1Flash1017(Max)V2-TasksAssignedByOpus5": {
  "earthMoonValid": true
},

  "GPT6.1Sol(xhigh)V1-TasksAssignedByOpus5": {
    "earthMoonValid": true
  },
  "GPT6.1Sol(Ultra·Max)V1-TasksAssignedByOpus5": {
    "earthMoonValid": true
  },
  "Haiku5.5(Ultracode·Max)V1-TasksAssignedByOpus5": {
    "earthMoonValid": true
  },
  "Haiku5.5(Ultracode·Max)V1": {},
  "Haiku5.5(Ultracode)V1": {},
  "Haiku5.5(Ultracode)V1-TasksAssignedByOpus5": {
    "earthMoonValid": true
  },
  "GPT6Astra(Light)V1": {},
  "GPT6Astra(Medium)V1-TasksAssignedByOpus5": {
    "earthMoonValid": true
  },
  "GPT6Luna(Max)V1": {},
  "GPT6Luna(Max)V1-TasksAssignedByOpus5": {
    "earthMoonValid": true
  },
  "Sonnet5.5(Max)V1": {},
  "Opus5(Max)V1": {},
  "Fable5.1(Max)V1": {},
  "Qwen3.8Flash(xhigh)V1": {
    "earthMoonValid": true
  },
  "Qwen3.8Flash(xhigh)V1-TasksAssignedByOpus5": {
    "earthMoonValid": false
  },
  "Hy4Preview(high)V1": {
    "earthMoonValid": false
  },
  "Hy4Preview(high)V2": {
    "earthMoonValid": false
  },
  "Hy4Preview(high)V1-TasksAssignedByOpus5": {
    "earthMoonValid": true
  },
  "Hy4Preview(high)V2-TasksAssignedByOpus5": {
    "earthMoonValid": true
  },
  "GLM5.3Flash(Max)V2": {
    "earthMoonValid": true
  },
  "GLM5.3Flash(Max)V2-TasksAssignedByOpus5": {
    "earthMoonValid": false
  },
  "GLM5.3Flash(Max)V1": {
    "earthMoonValid": false
  },
  "GLM5.3Flash(Max)V1-TasksAssignedByOpus5": {
    "earthMoonValid": false
  },
  "GPT5.6Sol(Medium)V1": {
    "earthMoonValid": false
  },
  "GPT5.6Sol(Medium)V1-TasksAssignedByOpus5": {
    "earthMoonValid": false
  },
  "GPT5.6Sol(Light)V1": {
    "earthMoonValid": false
  },
  "GPT5.6Sol(Light)V1-TasksAssignedByOpus5": {
    "earthMoonValid": false
  },
  "DoubaoSeedEvolving0827(Max)V1": {
    "earthMoonValid": false
  },
  "DoubaoSeedEvolving0827(Max)V1-TasksAssignedByOpus5": {
    "earthMoonValid": true
  },
  "GPT5.6Sol(high)V1": {
    "earthMoonValid": true
  },
  "DeepSeek-V4-Flash-0731": {
    "earthMoonValid": true
  },
  "DeepSeek_V4_Pro_high-1": {
    "earthMoonValid": false
  },
  "DeepSeek_V4_Pro_high-2": {
    "earthMoonValid": false
  },
  "DeepSeek_V4_Pro_high-3": {
    "earthMoonValid": false
  },
  "GLM5.2Max": {
    "earthMoonValid": false
  },
  "GLM5.3(Max)V1": {
    "earthMoonValid": false
  },
  "GLM5.3(Max)V2": {
    "earthMoonValid": false
  },
  "GLM5.3(Max)V3": {
    "earthMoonValid": false
  },
  "GLM5.3(Max)V1-TasksAssignedByOpus5": {
    "earthMoonValid": true
  },
  "GLM5.3(Max)V2-TasksAssignedByOpus5": {
    "earthMoonValid": true
  },
  "GLM_5_1_high-1": {
    "earthMoonValid": false
  },
  "GPT5.6Sol(Max)V1": {
    "earthMoonValid": true
  },
  "GPT5.6SolUltra-WebGL2": {
    "earthMoonValid": true
  },
  "GPT5.6SolUltra": {
    "earthMoonValid": true
  },
  "GPT5.6Sol(xhigh)V1": {
    "earthMoonValid": true
  },
  "GPT5.6Sol(xhigh)V2": {
    "earthMoonValid": false
  },
  "GPT5.6Sol(xhigh)V3": {
    "earthMoonValid": true
  },
  "GPT5.6TerraUltra-Three": {
    "earthMoonValid": false
  },
  "GPT_5_5_xhigh": {
    "earthMoonValid": false
  },
  "Gemini_3_5_flash_high": {
    "earthMoonValid": true
  },
  "Grok4.5": {
    "earthMoonValid": false
  },
  "Grok4.6(xhigh)V1": {
    "earthMoonValid": true
  },
  "Hy3": {
    "earthMoonValid": false
  },
  "KimiK3Max": {
    "earthMoonValid": false
  },
  "KimiK3(Max)V2": {
    "earthMoonValid": false
  },
  "KimiK3(Max)V3": {
    "earthMoonValid": false
  },
  "LongCat2.0": {
    "earthMoonValid": true
  },
  "Mimo_2_5_Pro_high-1": {
    "earthMoonValid": false
  },
  "MiniMax_M3_thinking-1": {
    "earthMoonValid": false
  },
  "Opus5Ultra-WebGL2": {},
  "Opus_4_8_Max": {
    "earthMoonValid": false
  },
  "Qwen3.7Max": {
    "earthMoonValid": false
  },
  "Qwen3.8MaxV2": {
    "earthMoonValid": true
  },
  "Qwen3.8Max-inQoder": {
    "earthMoonValid": false
  },
  "Qwen3.8MaxV1-inQoder": {
    "earthMoonValid": true
  },
  "Qwen3.8Max(Max)V1": {
    "earthMoonValid": true
  },
  "Qwen3.8Max(Max)V2": {
    "earthMoonValid": false
  },
  "Qwen3.8Max(Max)V3": {
    "earthMoonValid": false
  },
  "Sonnet5Ultra": {
    "earthMoonValid": true
  },
  "Opus5Ultra-TasksAssignedByOpus5": {
    "earthMoonValid": false
  },
  "DeepSeek-V4-Flash-0731-TasksAssignedByOpus5": {
    "earthMoonValid": false
  },
  "DeepSeek-V4-Flash-0731-V2-TasksAssignedByOpus5": {
    "earthMoonValid": false
  },
  "DeepSeek-V4-Flash-0731-V3-TasksAssignedByOpus5": {
    "earthMoonValid": false
  },
  "DeepSeek-V4-Pro-0813-V1": {
    "earthMoonValid": false
  },
  "DeepSeekV4Pro0813(Max)V1-TasksAssignedByOpus5": {
    "earthMoonValid": true
  },
  "DeepSeekV4Pro0813(Max)V2": {
    "earthMoonValid": true
  },
  "DeepSeekV4Pro0813(Max)V2-TasksAssignedByOpus5": {
    "earthMoonValid": true
  },
  "DeepSeekProMax-TasksAssignedByOpus5": {
    "earthMoonValid": false
  },
  "GLM5.2Max-TasksAssignedByOpus5": {
    "earthMoonValid": false
  },
  "GPT5.5xHigh-TasksAssignedByOpus5": {
    "earthMoonValid": false
  },
  "GPT5.6Luna(Max)V1": {
    "earthMoonValid": true
  },
  "GPT5.6Luna(Max)V2": {
    "earthMoonValid": false
  },
  "GPT5.6LunaMax-TasksAssignedByOpus5": {
    "earthMoonValid": false
  },
  "GPT5.6SolUltra-TasksAssignedByOpus5": {
    "earthMoonValid": true
  },
  "GPT5.6TerraUltra-TasksAssignedByOpus5": {
    "earthMoonValid": false
  },
  "GPT5.6Sol(Max)V1-TasksAssignedByOpus5": {
    "earthMoonValid": false
  },
  "GPT5.6Sol(xhigh)V1-TasksAssignedByOpus5": {
    "earthMoonValid": true
  },
  "GPT5.6Sol(high)V1-TasksAssignedByOpus5": {
    "earthMoonValid": false
  },
  "Gemini3.1Pro-TasksAssignedByOpus5": {
    "earthMoonValid": false
  },
  "Gemini3.5Flash-TasksAssignedByOpus5": {
    "earthMoonValid": false
  },
  "Gemini3.6Flash(high)V0": {
    "earthMoonValid": false
  },
  "Gemini3.6Flash-TasksAssignedByOpus5": {
    "earthMoonValid": false
  },
  "Gemini3.7Flash(high)V1": {
    "earthMoonValid": false
  },
  "Gemini3.7Flash(high)V1-TasksAssignedByOpus5": {
    "earthMoonValid": false
  },
  "Grok4.6(xhigh)V1-TasksAssignedByOpus5": {
    "earthMoonValid": false
  },
  "Hy3-TasksAssignedByOpus5": {
    "earthMoonValid": false
  },
  "KimiK3Max-TasksAssignedByOpus5": {
    "earthMoonValid": true
  },
  "KimiK3(Max)V2-TasksAssignedByOpus5": {
    "earthMoonValid": true
  },
  "LongCat2.0-TasksAssignedByOpus5": {
    "earthMoonValid": false
  },
  "MiniMaxM3-TasksAssignedByOpus5": {
    "earthMoonValid": false
  },
  "MiniMaxM3(high)V2-TasksAssignedByOpus5": {
    "earthMoonValid": false
  },
  "Opus4.8Ultra-TasksAssignedByOpus5": {
    "earthMoonValid": false
  },
  "Qwen3.8Max-TasksAssignedByOpus5": {
    "earthMoonValid": false
  },
  "Qwen3.8MaxV2-TasksAssignedByOpus5": {
    "earthMoonValid": false
  },
  "Qwen3.8Max(Max)V1-TasksAssignedByOpus5": {
    "earthMoonValid": true
  },
  "Sonnet5Ultra-TasksAssignedByOpus5": {
    "earthMoonValid": false
  },
  "MuseSpark1.3Contributor(xhigh)V1": {
    "earthMoonValid": true
  },
  "MuseSpark1.3Contributor(xhigh)V1-TasksAssignedByOpus5": {
    "earthMoonValid": true
  },
  "Gemini3.8Flash(high)V1": {
    "earthMoonValid": false
  },
  "Gemini3.8Flash(high)V1-TasksAssignedByOpus5": {
    "earthMoonValid": false
  },
  "Gemini3.8Flash(high)V2": {
    "earthMoonValid": false
  },
  "Gemini3.8Flash(high)V2-TasksAssignedByOpus5": {
    "earthMoonValid": true
  },
  "MuseSpark1.3Contributor(xhigh)V2": {
    "earthMoonValid": false
  },
  "MuseSpark1.3Contributor(xhigh)V2-TasksAssignedByOpus5": {
    "earthMoonValid": true
  },
  "OmenAlpha(Max)V1": {
    "earthMoonValid": false
  },
  "OmenAlpha(Max)V1-TasksAssignedByOpus5": {
    "earthMoonValid": true
  },
  "GPT6Astra(Light)V1-TasksAssignedByOpus5": {
    "earthMoonValid": true
  },
  "Opus5(Low)V1-TasksAssignedByOpus5": {
    "earthMoonValid": false
  },
  "GPT6Astra(Ultra)V1": {
    "earthMoonValid": true
  },
  "GPT6Astra(Max)V1": {
    "earthMoonValid": true
  },
  "GPT6Astra(xhigh)V1": {
    "earthMoonValid": true
  },
  "DeepSeekV4.1Flash0910(Max)V1": {
    "earthMoonValid": true
  },
  "DeepSeekV4.1Flash0910(Max)V1-TasksAssignedByOpus5": {
    "earthMoonValid": false
  },
  "MiMoXProPreview(Unknown)V1": {
    "earthMoonValid": false
  },
  "MiMoXProPreview(Unknown)V1-TasksAssignedByOpus5": {
    "earthMoonValid": true
  },
  "Step5Preview(high)V1": {},
  "Step5Preview(high)V1-TasksAssignedByOpus5": {
    "earthMoonValid": false
  },
  "MiMo2.6Flash(Unknown)V1": {},
  "MiMo2.6Flash(Unknown)V1-TasksAssignedByOpus5": {
    "earthMoonValid": true
  },
  "MiMo2.6Pro(Unknown)V1": {
    "earthMoonValid": false
  },
  "MiMo2.6Pro(Unknown)V1-TasksAssignedByOpus5": {
    "earthMoonValid": true
  },
  "Grok4.7(xhigh)V1": {},
  "Grok4.7(xhigh)V1-TasksAssignedByOpus5": {
    "earthMoonValid": true
  },
  "Opus5.5(Max)V1": {},
  "MiniMaxM3.1FlashPreview(Max)V1": { earthMoonValid: false },
  "MiniMaxM3.1FlashPreview(Max)V1-TasksAssignedByOpus5": {
    "earthMoonValid": true
  },
  "GPT6.1Sol(Ultra)V1": {},
  "DeepSeekV4.1Flash1017(Max)V1": {
    "earthMoonValid": false
  },
  "DeepSeekV4.1Flash1017(Max)V1-TasksAssignedByOpus5": {
    "earthMoonValid": true
  }
};
const expectedOtherComets = {
  [ORCHESTRATOR_A]: 1,
  [SONNET56_A]: 8,
  [OPUS56_A]: 8,
  "Fable5.2(Max)V1": 6,
  [HELIUM_A]: 1,
  [MINIMAX_M4_ID]: 1,
  "ClaudeOpus5.5(high)V1": 2,
  "Gemini4Carbon(high)V1": 1,
  "MiniMaxM3.1Flash(Max)V1": 1,
  "Sonnet5.5(Max)V1": 53,
  "Opus5(Max)V1": 2,
  "Fable5.1(Max)V1": 3,
  "Qwen3.8Flash(xhigh)V1": 1,
  "Hy4Preview(high)V1": 2,
  "DeepSeek-V4-Flash-0731": 3,
  "GLM5.3(Max)V3": 1,
  "Grok4.5": 1,
  "LongCat2.0": 3,
  "DeepSeekV4Pro0813(Max)V2": 1,
  "GPT5.6Luna(Max)V2": 1,
  "GPT6Astra(Ultra)V1": 3,
  "Grok4.7(xhigh)V1": 1,
  "Opus5.5(Max)V1": 17
};
check(Math.max(...Object.values(expectedOtherComets)) === 53, 'Keep verified comet counts above the base cap');
const nested = {
  featureMap: ['rings', 'belt', 'bloom', 'aces', 'atmo'],
  orbitModel: ['geometry', 'kepler', 'elements', 'orientation', 'epoch'],
  orbitRuntime: ['pathFit', 'stability'],
  correctness: ['runtime', 'data', 'integrity'],
  interaction: ['drag', 'zoom', 'focus', 'follow', 'pauseReset'],
};

for (const work of WORKS) {
  const id = work.id;
  const score = SCORES[id];
  check(stripCreationDate(work.model) === CANONICAL_NAMES[id], `${id}: canonical name mismatch: ${work.model}`);

  const actualFingerprint = auditFingerprint(score);
  check(actualFingerprint === EXPECTED_AUDIT_FINGERPRINT[id], `${id}: audit evidence fingerprint mismatch\n  expected ${EXPECTED_AUDIT_FINGERPRINT[id]}\n  actual   ${actualFingerprint}`);
  const presentOptional = optionalRecordKeys.filter(key => Object.hasOwn(score, key));
  const required = [...recordKeys, ...presentOptional];
  exactKeys(score, required, `${id} record`);
  check(typeof score.reference === 'boolean', `${id}: reference must be boolean`);
  const isProtected = Object.hasOwn(protectedScoreDigests, id);
  const inArchiveReview = SITE.isArchivedWork(work) && !RETIRED_AFTER_REVIEW.has(id) && !isProtected;
  const inCurrentReview = (SITE.isVisibleWork(work) || RETIRED_AFTER_REVIEW.has(id)) && !isProtected && !FIRST_RATED_V41.has(id);
  if (SITE.isArchivedWork(work) && !RETIRED_AFTER_REVIEW.has(id) && work.group === 'A') {
    check(isArchiveV41(score) && score.visualBase === null && Array.isArray(score.moonEvidence) && !Object.hasOwn(score, 'moonQuality'), id + ': archived V4.1 provenance and moon evidence');
    check(score.fatal ? !!score.fatalReasonEn : !score.fatalReasonEn, id + ': localized fatal reason');
  } else if (inCurrentReview || inArchiveReview) {
    const reviewDate = id === KIMI32_A || id === KIMI32_B ? '2026-12-22' : id === N27_A3 || id === HELIUM_A || id === HELIUM_B ? '2026-12-19' : id === N27_A2 ? '2026-12-18' : id === N27_A || id === N27_B ? '2026-12-17' : id === FLASH1214_A || id === FLASH1214_B ? '2026-12-14' : [ASTRA63_ID, ASTRA63_LIGHT_ID, ASTRA63_HIGH_A, ASTRA63_LIGHT_A].includes(id) ? '2026-12-12' : id === MINIMAX_M4_ID ? '2026-12-04' : CLAUDE55_HIGH_IDS.has(id) ? '2026-11-27' : id === 'Gemini4Carbon(high)V1' ? '2026-11-24' :
      id === 'Gemini4Argon(high)V2' ? '2026-11-23' : GEMINI4_IDS.has(id) ? '2026-11-22' : GPT62_SPEC_IDS.has(id) ? '2026-11-19' : GPT62_SOLAR_IDS.has(id) ? '2026-11-18' : SOLAR261116_IDS.has(id) ? '2026-11-16' : FABLE52_IDS.has(id) ? '2026-11-10' : HY4_IDS.has(id) ? '2026-11-04' : TERRA61_IDS.has(id) ? '2026-10-27' : KIMI31_PRO_IDS.has(id) ? '2026-10-24' : MINIMAX_FLASH_IDS.has(id) ? '2026-10-20' : retiredDeepSeek0910Ids.has(id) || RETIRED_MINIMAX_PREVIEW_IDS.has(id) || RETIRED_HY4_PREVIEW_IDS.has(id) || RETIRED_KIMIK3_IDS.has(id) || RETIRED_SOLAR_261118_IDS.has(id) || RETIRED_ASTRA_IDS.has(id) || RETIRED_SOL61_IDS.has(id) || RETIRED_ARGON_MUSE_MIMO_IDS.has(id) ? '2026-10-17' : inCurrentReview || RETIRED_FLASH1017_IDS.has(id) ? (["DeepSeekV4.1Flash1017(Max)V2","DeepSeekV4.1Flash1017(Max)V2-TasksAssignedByOpus5"].includes(id) ? '2026-10-18' : '2026-10-17') : '2026-10-15';
    check(score.reviewedAt === reviewDate && score.reviewVersion === 'V3-' + reviewDate.replaceAll('-', ''), `${id}: every reviewed work must retain its own completed V3 provenance`);
    check(score.visualBase === null, `${id}: reviewed works must not retain legacy visual scoring inputs`);
    if (inArchiveReview) check(Array.isArray(score.moonEvidence), `${id}: the archive review requires individual moon evidence`);
    if (Array.isArray(score.moonEvidence)) check(!Object.hasOwn(score, 'moonQuality'), `${id}: per-moon evidence must replace the old global quality multiplier`);
  } else check(!Object.hasOwn(score, 'reviewedAt') && !Object.hasOwn(score, 'reviewVersion'), `${id}: protected records must retain their original review provenance`);
  exactKeys(score.featureMap, nested.featureMap, `${id}.featureMap`);
  exactKeys(score.orbitModel, nested.orbitModel, `${id}.orbitModel`);
  exactKeys(score.orbitRuntime, nested.orbitRuntime, `${id}.orbitRuntime`);
  exactKeys(score.correctness, nested.correctness, `${id}.correctness`);
  exactKeys(score.interaction, nested.interaction, `${id}.interaction`);
  for (const [key, value] of Object.entries(score.featureMap)) allowed(value, [0, .4, 1], `${id}.featureMap.${key}`);
  for (const [key, value] of Object.entries(score.orbitModel)) allowed(value, [0, .5, 1], `${id}.orbitModel.${key}`);
  for (const [key, value] of Object.entries(score.orbitRuntime)) allowed(value, [0, .5, 1], `${id}.orbitRuntime.${key}`);
  for (const [key, value] of Object.entries(score.interaction)) allowed(value, [0, .5, 1], `${id}.interaction.${key}`);
  for (const [key, value] of Object.entries(score.correctness)) finiteRange(value, 0, 5, `${id}.correctness.${key}`);
  check(Number.isInteger(score.moons) && score.moons >= 0, `${id}.moons must be a non-negative integer`);
  check(typeof score.hasEarthMoon === 'boolean', `${id}.hasEarthMoon must be boolean`);
  if (!score.hasEarthMoon) check(score.earthMoonValid !== true, `${id}: a missing Earth Moon cannot be marked valid`);
  if (Object.hasOwn(score, 'moonQuality')) allowed(score.moonQuality, [.5, 1], `${id}.moonQuality`);
  if (Object.hasOwn(score, 'moonEvidence')) {
    check(Array.isArray(score.moonEvidence) && score.moonEvidence.length === score.moons, `${id}: per-moon evidence must cover every rendered moon`);
    check(new Set(score.moonEvidence.map(moon => moon.id)).size === score.moons, `${id}: per-moon evidence IDs must be unique`);
    for (const moon of score.moonEvidence) {
      const details = ["sourceLines","reviewedAt","parent","actualInclinationDeg","expectedInclinationDeg","periodDays","normal","reference","nominalUnitRadiusInclinationDeg","returnDistanceAtOnePeriod","worldNormal","eclipticInclinationDeg","actualEclipticInclinationDeg","actualParentPoleInclinationDeg","actualReferenceAxis","actualDrawnEquatorInclinationDeg","actualIAUPoleInclinationDeg","actualToDrawnNorthDeg","instantAngularPeriodDays","nominalPeriodDays","parentFrameDeterminant","physicalInclinationRangeDeg","unorientedEquatorPlaneAngle","displayDistance","displayRadius","parentBasisDet"].filter(key => Object.hasOwn(moon, key));
      exactKeys(moon, ['id', 'quality', 'reason', ...details], `${id}.moonEvidence`);
      check(typeof moon.id === 'string' && moon.id.length > 0 && typeof moon.reason === 'string' && moon.reason.length > 0, `${id}: each moon must have an identifier and evidence`);
      allowed(moon.quality, [0, .5, 1], `${id}.moonEvidence.${moon.id}.quality`);
      if (Object.hasOwn(moon, 'parent')) check(
        typeof moon.parent === 'string' && moon.parent.length > 0 || Number.isInteger(moon.parent) && moon.parent > 0,
        `${id}.moonEvidence.${moon.id}.parent must identify the parent by name or its positive source body index`);
      for(const key of ['nominalPeriodDays','instantAngularPeriodDays'].filter(key=>Object.hasOwn(moon,key)))check(Number.isFinite(moon[key])&&moon[key]!==0, `${id}.moonEvidence.${moon.id}.${key} must be finite and nonzero`);
      for(const key of ['parentFrameDeterminant','parentBasisDet'].filter(key=>Object.hasOwn(moon,key)))check(Number.isFinite(moon[key])&&Math.abs(moon[key]-1)<(key==='parentBasisDet'?1e-6:1e-9),`${id}.moonEvidence.${moon.id}.${key}: proper-rotation determinant within source precision`);
      for(const key of ['displayDistance','displayRadius'].filter(key=>Object.hasOwn(moon,key)))check(Number.isFinite(moon[key])&&moon[key]>0,`${id}.moonEvidence.${moon.id}.${key} must be finite and positive`);
      if (Object.hasOwn(moon, 'periodDays')) check(Number.isFinite(moon.periodDays) && moon.periodDays !== 0, `${id}.moonEvidence.${moon.id}.periodDays must be a finite nonzero signed period`);
      for (const key of ['actualInclinationDeg', 'expectedInclinationDeg'].filter(key => Object.hasOwn(moon, key))) {
        if (key === 'actualInclinationDeg' && moon[key] === null)
          check(moon.quality === 0, `${id}: an undefined orbital plane cannot earn valid-moon credit`);
        else finiteRange(moon[key], 0, 180, `${id}.moonEvidence.${moon.id}.${key}`);
      }
    }
  }
  if (Object.hasOwn(score, 'earthMoonValid')) check(typeof score.earthMoonValid === 'boolean', `${id}.earthMoonValid must be boolean`);
  const expectedMoonAdjustment = expectedMoonAdjustments[id] || {};
  check((score.moonQuality ?? 1) === (expectedMoonAdjustment.moonQuality ?? 1), `${id}: moon quality evidence drift`);
  check((score.earthMoonValid ?? score.hasEarthMoon) === (expectedMoonAdjustment.earthMoonValid ?? score.hasEarthMoon), `${id}: Earth Moon validity evidence drift`);
  check(typeof score.halley === 'boolean', `${id}.halley must be boolean`);
  check(Number.isInteger(score.otherComets) && score.otherComets >= 0, `${id}.otherComets must be an nonnegative integer`);
  if (work.group === 'B') check(score.otherComets === 0, `${id}: detailed-spec entries must not receive other-comet bonus evidence`);
  check(score.otherComets === (expectedOtherComets[id] || 0), `${id}: other-comet evidence drift`);
  if (score.visualBase !== null) finiteRange(score.visualBase, 0, 10, `${id}.visualBase legacy audit value`);
  allowed(score.fatal, [null, 'L1', 'L2'], `${id}.fatal`);
  check(typeof score.note === 'string' && /[\u3400-\u9fff]/u.test(score.note), `${id}.note must be concise Chinese text`);
  if (score.fatal) check(typeof score.fatalReason === 'string' && score.fatalReason.length > 5, `${id}.fatalReason required`);

  const computed = SITE.scoreFor(work);
  exactKeys(computed.parts, ['features', 'orbit', 'moons', 'moonBonus', 'cometBonus', 'independence', 'halley', 'correctness', 'interaction'], `${id}.computed parts`);
  for (const [key, value] of Object.entries(computed.parts)) check(Number.isFinite(value), `${id}.parts.${key} is not finite`);
  for (const key of ['effectiveMoons', 'evidenceBase', 'quantity', 'precision', 'capabilities', 'exact', 'total']) check(Number.isFinite(computed[key]), `${id}.${key} is not finite`);
  check(!Object.hasOwn(computed.parts, 'visual'), `${id}: legacy visual evidence must not enter scoring`);
  close(computed.evidenceBase, Object.values(computed.parts).reduce((sum, value) => sum + value, 0), `${id}.evidenceBase`);
  const tier = SITE.workTier(work);
  close(computed.parts.cometBonus, Math.min(3, score.otherComets), id + ': base comet credit');
  if (work.group === 'A') {
    close(computed.exact, computed.evidenceBase + computed.quantity + computed.precision + computed.capabilities, id + ': V4.1 score');
  } else {
    const review = context.window.SOLAR_V5.samples[id];
    const [points, fatal] = EXPECTED_SPEC[id];
    close(computed.evidenceBase, ORIGINAL_EXACT[id], id + ': historical matched-pair base');
    check(computed.reviewVersion === 'V5.0' && computed.fatal === fatal && computed.exact === points, id + ': V5.0 result');
    check(computed.sections.length === 8 && review.levels.length === 8, id + ': eight sections');
    check(tier === (fatal ? 4 : points === 100 ? 0 : points >= 95 ? 1 : points >= 85 ? 2 : 3), id + ': V5 tier');
    check(!fatal || (review.zh && review.en), id + ': localized fatal reason');
    const weights = [[2,2,1],[5,5,3,3,4],Array(8).fill(1.25),[2,1,2,2,1,2],[3,3,3,3,3],[3,3,2,1,1,2,1,4,2,1],[2,3,3,2,2,2,1],[2,2,1]];
    let sum = 0;
    for (const [i, group] of weights.entries()) {
      const levels = review.levels[i], section = computed.sections[i];
      check(levels.length === group.length && (i === 2 ? /^[01]+$/ : /^[0-4]+$/).test(levels), id + ': valid levels');
      const value = group.reduce((n, max, j) => n + max * Number(levels[j]) / (i === 2 ? 1 : 4), 0);
      close(section.value, value, id + ': category ' + i);
      sum += value;
    }
    close(computed.exact, sum, id + ': sum of sections');
    check(SITE.specDetail(work).includes(points.toFixed(2)), id + ': detailed-spec work page');
  }
  check(!!computed.sample === (work.group === 'A'), id + ': V4.1 covers exactly the complete one-line set');
  check(computed.fatalCap === null && computed.total >= 0, id + ': no fatal cap');
  if (score.fatal) check(tier === 4, `${id}: every fatal work must automatically use the gray Incomplete tier`);
  close(computed.exact, EXPECTED_EXACT[id], `${id}.exact oracle`);
  check(computed.total === Number(EXPECTED_EXACT[id].toFixed(2)), `${id}.total oracle: expected ${Number(EXPECTED_EXACT[id].toFixed(2))}, got ${computed.total}`);
}

const source = read('assets/scores.js');
// Inspect each actual record/object scope: scientific moon evidence may also
// contain names such as "reference", and must not inflate record-key counts.
const scoresAst = ts.createSourceFile('assets/scores.js', source, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
const scoreAssignments = [];
function collectScoreAssignments(node) {
  if (ts.isBinaryExpression(node) && node.left.getText(scoresAst) === 'window.SCORES' && ts.isObjectLiteralExpression(node.right))
    scoreAssignments.push(node.right);
  ts.forEachChild(node, collectScoreAssignments);
}
collectScoreAssignments(scoresAst);
check(scoreAssignments.length === 1, 'scores.js must contain one explicit SCORES object');
const scoreProperties = scoreAssignments[0].properties;
const sourcePropertyName = property => property.name?.text ?? property.name?.getText(scoresAst);
check(scoreProperties.length === WORKS.length && new Set(scoreProperties.map(sourcePropertyName)).size === WORKS.length,
  'scores.js must declare each work exactly once without duplicate score IDs');
for (const property of scoreProperties) {
  const id = sourcePropertyName(property);
  check(ts.isPropertyAssignment(property) && ts.isObjectLiteralExpression(property.initializer), id + ': score source must be an explicit object');
  const properties = property.initializer.properties, names = properties.map(sourcePropertyName);

  check(names.length === new Set(names).size && recordKeys.every(key => names.filter(name => name === key).length === 1),
    id + ': each required score source key must occur once in its record');
  for (const [group, keys] of Object.entries(nested)) {
    const object = properties.find(value => sourcePropertyName(value) === group)?.initializer;
    check(object && ts.isObjectLiteralExpression(object), id + '.' + group + ': source must be an explicit object');
    const actual = object.properties.map(sourcePropertyName);
    check(actual.length === keys.length && new Set(actual).size === keys.length && keys.every(key => actual.includes(key)),
      id + '.' + group + ': source keys must occur once without duplicate/missing fields');
  }
}
for (const old of ['features', 'orbit', 'offline', 'visual', 'canvas', 'cap', 'hasMoon']) {
  check(!new RegExp(`\\b${old}\\s*:`).test(source), `scores.js still contains old score field ${old}`);
}

const numbered = new Map();
for (const work of WORKS) {
  const match = work.model.match(/^(.*) #(\d+)$/);
  if (!match) continue;
  const key = `${work.group}:${match[1]}`;
  const values = numbered.get(key) || [];
  values.push(Number(match[2]));
  numbered.set(key, values);
}
for (const [key, values] of numbered) {
  values.sort((a, b) => a - b);
  check(values.every((value, index) => value === index + 1), `${key}: attempt numbering is not unique and contiguous: ${values.join(',')}`);
}

const doubaoOneLine = WORKS.find(w => w.id === 'DoubaoSeedEvolving0827(Max)V1');
const doubaoDetailed = WORKS.find(w => w.id === 'DoubaoSeedEvolving0827(Max)V1-TasksAssignedByOpus5');
const astraLightDetailed = WORKS.find(w => w.id === 'GPT6Astra(Light)V1-TasksAssignedByOpus5');
const astraMaxOneLine = WORKS.find(w => w.id === 'GPT6Astra(Max)V1');
const astraXHighOneLine = WORKS.find(w => w.id === 'GPT6Astra(xhigh)V1');
const opusLowDetailed = WORKS.find(w => w.id === 'Opus5(Low)V1-TasksAssignedByOpus5');
const deepSeek41OneLine = WORKS.find(w => w.id === 'DeepSeekV4.1Flash0910(Max)V1');
const deepSeek41Detailed = WORKS.find(w => w.id === 'DeepSeekV4.1Flash0910(Max)V1-TasksAssignedByOpus5');
const solHigh = WORKS.find(w => w.id === 'GPT5.6Sol(high)V1');
const solMaxOneLine = WORKS.find(w => w.id === 'GPT5.6Sol(Max)V1');
const solMaxDetailed = WORKS.find(w => w.id === 'GPT5.6Sol(Max)V1-TasksAssignedByOpus5');
const solXHighDetailed = WORKS.find(w => w.id === 'GPT5.6Sol(xhigh)V1-TasksAssignedByOpus5');
const solHighDetailed = WORKS.find(w => w.id === 'GPT5.6Sol(high)V1-TasksAssignedByOpus5');
const solMediumOneLine = WORKS.find(w => w.id === 'GPT5.6Sol(Medium)V1');
const solMediumDetailed = WORKS.find(w => w.id === 'GPT5.6Sol(Medium)V1-TasksAssignedByOpus5');
const solLightOneLine = WORKS.find(w => w.id === 'GPT5.6Sol(Light)V1');
const solLightDetailed = WORKS.find(w => w.id === 'GPT5.6Sol(Light)V1-TasksAssignedByOpus5');
const lunaMax1 = WORKS.find(w => w.id === 'GPT5.6Luna(Max)V1');
const lunaMax2 = WORKS.find(w => w.id === 'GPT5.6Luna(Max)V2');
const glm53FlashOneLine = WORKS.find(w => w.id === 'GLM5.3Flash(Max)V1');
const glm53FlashDetailed = WORKS.find(w => w.id === 'GLM5.3Flash(Max)V1-TasksAssignedByOpus5');
const hy4OneLine1 = WORKS.find(w => w.id === 'Hy4Preview(high)V1');
const hy4OneLine2 = WORKS.find(w => w.id === 'Hy4Preview(high)V2');
const hy4Detailed1 = WORKS.find(w => w.id === 'Hy4Preview(high)V1-TasksAssignedByOpus5');
const hy4Detailed2 = WORKS.find(w => w.id === 'Hy4Preview(high)V2-TasksAssignedByOpus5');
const glm53Flash2OneLine = WORKS.find(w => w.id === 'GLM5.3Flash(Max)V2');
const glm53Flash2Detailed = WORKS.find(w => w.id === 'GLM5.3Flash(Max)V2-TasksAssignedByOpus5');
check(doubaoOneLine?.group === 'A' && doubaoDetailed?.group === 'B' && doubaoOneLine?.tier === 2 && doubaoDetailed?.tier === 2, 'Both Doubao Seed Evolving 0827 runs must be Tier 2');
check(doubaoOneLine?.pair === 'doubao' && doubaoDetailed?.pair === 'doubao', 'Doubao Seed Evolving 0827 runs must form one explicit pair');
check(JSON.stringify(doubaoOneLine?.tags) === JSON.stringify(['in Zcode']) && JSON.stringify(doubaoDetailed?.tags) === JSON.stringify(['in Zcode']), 'Both Doubao 0827 runs must show in Zcode');
check(doubaoOneLine?.bytes === 56571 && doubaoOneLine?.lines === 1378 && doubaoDetailed?.bytes === 92053 && doubaoDetailed?.lines === 2115, 'Doubao 0827 source metadata must match the supplied files');
check(astraLightDetailed?.group === 'B' && astraLightDetailed?.tier === 1 && astraLightDetailed?.pair === 'gpt6astralight' && JSON.stringify(astraLightDetailed?.tags) === JSON.stringify(['in Codex']), 'GPT-6 Astra Light must remain a Tier 1 detailed-spec Codex run and pair with the added one-line run');
for (const work of [astraMaxOneLine, astraXHighOneLine]) {
  check(work?.group === 'A' && work?.tier === 1 && work?.pair === null && JSON.stringify(work?.tags).startsWith('["in Codex"'), `${work?.id || 'GPT-6 Astra effort'} must be an unpaired Tier 1 one-line Codex run`);
  check(work?.tech === 'Three.js' && work?.needsFloat === true && work?.msaa === true && work?.net.length === 0, `${work?.id || 'GPT-6 Astra effort'} must be offline bundled Three.js with HDR and MSAA`);
  check(WORK_CREATION_DATES[work.id] === '260910' && fs.existsSync(new URL(`../${work.shot}`, import.meta.url)), `${work.id} must use its filesystem creation date and saved screenshot`);
}
check(astraMaxOneLine?.bytes === 9685732 && astraMaxOneLine?.lines === 199, 'GPT-6 Astra Max source metadata must match the supplied file');
check(astraXHighOneLine?.bytes === 10213750 && astraXHighOneLine?.lines === 230, 'GPT-6 Astra xHigh source metadata must match the supplied file');
check(opusLowDetailed?.group === 'B' && opusLowDetailed?.tier === 1 && opusLowDetailed?.pair === null && JSON.stringify(opusLowDetailed?.tags) === JSON.stringify(['in Claude Code']), 'Claude Opus 5 Low must be an unpaired Tier 1 detailed-spec Claude Code run');
check(astraLightDetailed?.bytes === 46568 && astraLightDetailed?.lines === 94 && astraLightDetailed?.msaa === true && opusLowDetailed?.bytes === 85421 && opusLowDetailed?.lines === 1713 && opusLowDetailed?.msaa === true, 'Astra Light and Opus Low source metadata must match the supplied files');
check(deepSeek41OneLine?.group === 'A' && deepSeek41Detailed?.group === 'B' && deepSeek41OneLine?.tier === 3 && deepSeek41Detailed?.tier === 3, 'Both DeepSeek V4.1 Flash 0910 runs must be Tier 3');
check(deepSeek41OneLine?.pair === 'deepseekv41flash0910' && deepSeek41Detailed?.pair === 'deepseekv41flash0910', 'DeepSeek V4.1 Flash 0910 runs must form one explicit pair');
check(JSON.stringify(deepSeek41OneLine?.tags) === JSON.stringify(['in Zcode']) && JSON.stringify(deepSeek41Detailed?.tags) === JSON.stringify(['in Zcode']), 'Both DeepSeek V4.1 Flash 0910 runs must show in Zcode');
check(deepSeek41OneLine?.bytes === 114685 && deepSeek41OneLine?.lines === 3019 && deepSeek41OneLine?.tech === 'WebGL2' && !deepSeek41OneLine?.needsFloat && !deepSeek41OneLine?.msaa && deepSeek41OneLine?.net.length === 0, 'DeepSeek V4.1 Flash 0910 one-line metadata must match the supplied file');
check(deepSeek41Detailed?.bytes === 124162 && deepSeek41Detailed?.lines === 3067 && deepSeek41Detailed?.tech === 'WebGL2' && !deepSeek41Detailed?.needsFloat && deepSeek41Detailed?.msaa && deepSeek41Detailed?.net.length === 0, 'DeepSeek V4.1 Flash 0910 detailed metadata must match the supplied file');
check(WORK_CREATION_DATES[deepSeek41OneLine.id] === '260908' && WORK_CREATION_DATES[deepSeek41Detailed.id] === '260908', 'DeepSeek V4.1 Flash 0910 must use its filesystem creation date');
for (const work of [deepSeek41OneLine, deepSeek41Detailed]) check(fs.existsSync(new URL(`../${work.shot}`, import.meta.url)), `${work.id} screenshot asset must exist`);
check(solHigh?.group === 'A' && solHigh?.tier === 2 && solHigh?.pair === null && JSON.stringify(solHigh?.tags) === JSON.stringify(['in Codex']), 'GPT-5.6 Sol high must be an unpaired Tier 2 in Codex run');
check(solHigh?.bytes === 48544 && solHigh?.lines === 407 && solHigh?.tech === 'WebGL2', 'GPT-5.6 Sol high source metadata must match the supplied file');
check(solMaxOneLine?.group === 'A' && solMaxOneLine?.tier === 1 && solMaxOneLine?.pair === null && SITE.environmentTag(solMaxOneLine) === 'in Codex', 'GPT-5.6 Sol Max replacement must be an unpaired Tier 1 in Codex run');
check(solMaxOneLine?.file === 'models/GPT5.6Sol(Max)V1.html' && solMaxOneLine?.bytes === 102251 && solMaxOneLine?.lines === 2737 && solMaxOneLine?.tech === 'WebGL2' && solMaxOneLine?.msaa === false, 'GPT-5.6 Sol Max replacement metadata must match the supplied file');
for (const work of [doubaoOneLine, doubaoDetailed, astraLightDetailed, opusLowDetailed, solHigh, solMaxOneLine]) check(fs.existsSync(new URL(`../${work.shot}`, import.meta.url)), `${work.id} screenshot asset must exist`);
check(solMaxDetailed?.group === 'B' && solMaxDetailed?.tier === 1 && solMaxDetailed?.pair === null, 'GPT-5.6 Sol Max must be an unpaired Tier 1 detailed-spec run');
check(JSON.stringify(solMaxDetailed?.tags) === JSON.stringify(['in Codex']) && fs.existsSync(new URL(`../${solMaxDetailed.shot}`, import.meta.url)), 'GPT-5.6 Sol Max detailed must show in Codex and have a screenshot');
for (const work of [solXHighDetailed, solHighDetailed]) {
  const expectedTier = work === solHighDetailed ? 4 : 2;
  check(work?.group === 'B' && work?.tier === expectedTier && work?.pair === null, `${work?.id || 'GPT-5.6 Sol detailed'} must retain its reviewed tier and unpaired detailed-spec metadata`);
  check(JSON.stringify(work?.tags) === JSON.stringify(['in Codex']) && fs.existsSync(new URL(`../${work.shot}`, import.meta.url)), `${work?.id || 'GPT-5.6 Sol detailed'} must show in Codex and have a screenshot`);
}
check(solMaxDetailed?.bytes === 86118 && solMaxDetailed?.lines === 1061 && solMaxDetailed?.msaa === true, 'GPT-5.6 Sol Max detailed metadata must match the supplied file');
check(solXHighDetailed?.bytes === 76202 && solXHighDetailed?.lines === 283 && solXHighDetailed?.msaa === true, 'GPT-5.6 Sol xHigh detailed metadata must match the supplied file');
check(solHighDetailed?.bytes === 45296 && solHighDetailed?.lines === 172 && solHighDetailed?.msaa === false, 'GPT-5.6 Sol high detailed metadata must match the supplied file');
const lowerEffortRuns = [solMediumOneLine, solMediumDetailed, solLightOneLine, solLightDetailed];
for (const work of lowerEffortRuns) {
  check(work?.tier === 3 && work?.pair === null && JSON.stringify(work?.tags) === JSON.stringify(['in Codex']), `${work?.id || 'GPT-5.6 Sol lower effort'} must be an unpaired Tier 3 in Codex run`);
  check(work?.tech === 'WebGL2' && work?.net.length === 0 && fs.existsSync(new URL(`../${work.shot}`, import.meta.url)), `${work?.id || 'GPT-5.6 Sol lower effort'} must be offline WebGL2 with a screenshot`);
}
check(solMediumOneLine?.group === 'A' && solMediumOneLine?.bytes === 22057 && solMediumOneLine?.lines === 161 && solMediumOneLine?.msaa === true, 'GPT-5.6 Sol Medium one-line metadata must match the supplied file');
check(solMediumDetailed?.group === 'B' && solMediumDetailed?.bytes === 37827 && solMediumDetailed?.lines === 111 && solMediumDetailed?.msaa === true, 'GPT-5.6 Sol Medium detailed metadata must match the supplied file');
check(solLightOneLine?.group === 'A' && solLightOneLine?.bytes === 20733 && solLightOneLine?.lines === 127 && solLightOneLine?.msaa === true, 'GPT-5.6 Sol Light one-line metadata must match the supplied file');
check(solLightDetailed?.group === 'B' && solLightDetailed?.bytes === 31891 && solLightDetailed?.lines === 79 && solLightDetailed?.msaa === true, 'GPT-5.6 Sol Light detailed metadata must match the supplied file');
for (const work of [lunaMax1, lunaMax2]) {
  check(work?.group === 'A' && work?.tier === 3 && work?.pair === null && JSON.stringify(work?.tags) === JSON.stringify(['in Codex']), `${work?.id || 'GPT-5.6 Luna Max'} must be an unpaired Tier 3 in Codex run`);
  check(fs.existsSync(new URL(`../${work.shot}`, import.meta.url)), `${work?.id || 'GPT-5.6 Luna Max'} screenshot asset must exist`);
}
check(stripCreationDate(lunaMax1?.model) === 'GPT-5.6 Luna (Max) #1' && lunaMax1?.tech === 'WebGL2' && lunaMax1?.bytes === 75455 && lunaMax1?.lines === 1944 && lunaMax1?.net.length === 0, 'GPT-5.6 Luna Max #1 metadata must match the supplied file');
check(stripCreationDate(lunaMax2?.model) === 'GPT-5.6 Luna (Max) #2' && lunaMax2?.tech === 'Three.js' && lunaMax2?.bytes === 64120 && lunaMax2?.lines === 876 && JSON.stringify(lunaMax2?.net) === JSON.stringify(['cdn.jsdelivr.net', 'fonts.googleapis.com']), 'GPT-5.6 Luna Max #2 metadata must match the supplied file and disclose network dependencies');
for (const work of [glm53FlashOneLine, glm53FlashDetailed]) {
  check(work?.tier === 3 && work?.pair === null && work?.tech === 'WebGL2' && work?.net.length === 0, `${work?.id || 'GLM 5.3 Flash'} must be an unpaired offline Tier 3 WebGL2 run`);
  check(JSON.stringify(work?.tags) === JSON.stringify(['in Zcode']) && fs.existsSync(new URL(`../${work.shot}`, import.meta.url)), `${work?.id || 'GLM 5.3 Flash'} must show in Zcode and have a screenshot`);
}
check(glm53FlashOneLine?.group === 'A' && glm53FlashOneLine?.bytes === 75687 && glm53FlashOneLine?.lines === 1738 && glm53FlashOneLine?.msaa === false, 'GLM 5.3 Flash one-line metadata must match the supplied file');
check(glm53FlashDetailed?.group === 'B' && glm53FlashDetailed?.bytes === 113486 && glm53FlashDetailed?.lines === 2699 && glm53FlashDetailed?.msaa === true, 'GLM 5.3 Flash detailed metadata must match the supplied file');
check(SITE.scoreFor(glm53FlashDetailed).fatal === 'L2' && SITE.workTier(glm53FlashDetailed) === 4, 'GLM Flash #1 sustained resize failure is incomplete');
for (const work of [hy4OneLine1, hy4OneLine2, hy4Detailed1, hy4Detailed2]) {
  check(work?.tier === (work.group === 'A' ? 2 : 1) && JSON.stringify(work?.tags) === JSON.stringify(['in WorkBuddy']), `${work?.id || 'Hy 4 Preview'} must be T2 for one-line, T1 for detailed, and show in WorkBuddy`);
  check(fs.existsSync(new URL(`../${work.file}`, import.meta.url)) && fs.existsSync(new URL(`../${work.shot}`, import.meta.url)), `${work?.id || 'Hy 4 Preview'} source and screenshot must exist`);
}
check(hy4OneLine1?.group === 'A' && hy4OneLine1?.pair === 'hy4v1' && hy4OneLine1?.tech === 'Three.js' && hy4OneLine1?.bytes === 99488 && hy4OneLine1?.lines === 2447 && JSON.stringify(hy4OneLine1?.net) === JSON.stringify(['cdn.jsdelivr.net']), 'Hy 4 Preview #1 one-line metadata must match the supplied file');
check(hy4OneLine2?.group === 'A' && hy4OneLine2?.pair === 'hy4v2' && hy4OneLine2?.tech === 'Three.js' && hy4OneLine2?.bytes === 105738 && hy4OneLine2?.lines === 2286 && JSON.stringify(hy4OneLine2?.net) === JSON.stringify(['cdn.jsdelivr.net','unpkg.com','registry.npmmirror.com']), 'Hy 4 Preview #2 one-line metadata must match the renamed V2 file');
check(hy4Detailed1?.group === 'B' && hy4Detailed1?.pair === 'hy4v1' && hy4Detailed1?.tech === 'WebGL2' && hy4Detailed1?.bytes === 126382 && hy4Detailed1?.lines === 2898 && hy4Detailed1?.net.length === 0, 'Hy 4 Preview #1 detailed metadata must match the supplied file');
check(hy4Detailed2?.group === 'B' && hy4Detailed2?.pair === 'hy4v2' && hy4Detailed2?.tech === 'WebGL2' && hy4Detailed2?.bytes === 126917 && hy4Detailed2?.lines === 2864 && hy4Detailed2?.net.length === 0, 'Hy 4 Preview #2 detailed metadata must match the supplied file');
check(!fs.existsSync(new URL('../models/Hy4Preview(high)V3.html', import.meta.url)) && !read('models/Hy4Preview(high)V2.html').includes('HY4 PREVIEW · V3'), 'The former Hy 4 V3 source and visible V3 branding must be removed after renaming it to V2');
check([hy4OneLine1,hy4OneLine2].every(w=>!SITE.scoreFor(w).manualAdjustment), 'Hy4 has no manual adjustments');
close(SITE.scoreFor(hy4OneLine1).evidenceBase, 79.33666666666667, 'Hy 4 #1 re-reviewed evidence including two other comets and directed moon exclusions');
close(SITE.scoreFor(hy4OneLine2).evidenceBase, 78.77666666666667, 'Hy 4 #2 re-reviewed evidence including Moon, path-fit and overview-zoom defects');
check([hy4OneLine1,hy4OneLine2].every(w => SITE.workTier(w) === 3) && SITE.tieredGallery([hy4OneLine1,hy4OneLine2],false).includes('tier tier-3'), 'Reviewed Hy 4 Preview variants receive T3');
for (const work of [glm53Flash2OneLine, glm53Flash2Detailed]) {
  check(work?.tier === 2 && work?.pair === 'glm53flashv2' && JSON.stringify(work?.tags) === JSON.stringify(['in Zcode', '突然聪明了']), `${work?.id || 'GLM 5.3 Flash #2'} must be paired Tier 2 in Zcode with the requested note tag`);
  check(fs.existsSync(new URL(`../${work.file}`, import.meta.url)) && fs.existsSync(new URL(`../${work.shot}`, import.meta.url)), `${work?.id || 'GLM 5.3 Flash #2'} source and screenshot must exist`);
}
check(glm53Flash2OneLine?.group === 'A' && glm53Flash2OneLine?.tech === 'Three.js' && glm53Flash2OneLine?.bytes === 64541 && glm53Flash2OneLine?.lines === 1504 && JSON.stringify(glm53Flash2OneLine?.net) === JSON.stringify(['cdn.jsdelivr.net']), 'GLM 5.3 Flash #2 one-line metadata must match the supplied file');
check(glm53Flash2Detailed?.group === 'B' && glm53Flash2Detailed?.tech === 'WebGL2' && glm53Flash2Detailed?.bytes === 102402 && glm53Flash2Detailed?.lines === 2390 && glm53Flash2Detailed?.net.length === 0, 'GLM 5.3 Flash #2 detailed metadata must match the supplied file');
const doubaoPair = SITE.pairs(archivedWorks).find(pair => pair.a.pair === 'doubao');
check(doubaoPair?.a?.id === doubaoOneLine.id && doubaoPair?.b?.id === doubaoDetailed.id, 'The archived Doubao pair must retain both original runs');
check(SITE.pairs(archivedWorks).find(pair => pair.a.pair === 'hy4v1')?.a?.id === hy4OneLine1.id && SITE.pairs(archivedWorks).find(pair => pair.a.pair === 'hy4v1')?.b?.id === hy4Detailed1.id && SITE.pairs(archivedWorks).find(pair => pair.a.pair === 'hy4v2')?.a?.id === hy4OneLine2.id && SITE.pairs(archivedWorks).find(pair => pair.a.pair === 'hy4v2')?.b?.id === hy4Detailed2.id, 'Both Hy4 Preview pairs remain complete in the archive');
check(SITE.pairs().find(pair => pair.a.pair === 'glm53flashv2')?.a?.id === glm53Flash2OneLine.id && SITE.pairs().find(pair => pair.a.pair === 'glm53flashv2')?.b?.id === glm53Flash2Detailed.id, 'Visible comparison position 22 must be GLM 5.3 Flash #2');

const solXHigh1 = WORKS.find(w => w.id === 'GPT5.6Sol(xhigh)V1');
const solXHigh2 = WORKS.find(w => w.id === 'GPT5.6Sol(xhigh)V2');
const solXHigh3 = WORKS.find(w => w.id === 'GPT5.6Sol(xhigh)V3');
check(solXHigh1?.group === 'A' && solXHigh1?.tier === 3 && solXHigh1?.tech === 'Canvas2D', 'GPT-5.6 Sol xHigh #1 must be a Tier 3 Canvas2D one-line run');
check(solXHigh2?.group === 'A' && solXHigh2?.tier === 2 && solXHigh2?.tech === 'WebGL2', 'GPT-5.6 Sol xHigh #2 must be a Tier 2 WebGL2 one-line run');
check(solXHigh3?.group === 'A' && solXHigh3?.tier === 2 && solXHigh3?.tech === 'WebGL2', 'GPT-5.6 Sol xHigh #3 must be a Tier 2 WebGL2 one-line run');
check(JSON.stringify(solXHigh1?.tags) === JSON.stringify(['in Zcode', '中转站']) && JSON.stringify(solXHigh2?.tags) === JSON.stringify(['in Zcode', '中转站']), 'GPT-5.6 Sol xHigh #1/#2 must show in Zcode plus the relay-service tag');
check(JSON.stringify(solXHigh3?.tags) === JSON.stringify(['in Codex']), 'GPT-5.6 Sol xHigh #3 must show the in Codex tag');
check(solXHigh1?.bytes === 60111 && solXHigh1?.lines === 1107 && solXHigh1?.net.length === 0, 'GPT-5.6 Sol xHigh #1 source metadata must match the supplied file');
check(solXHigh2?.bytes === 40148 && solXHigh2?.lines === 187 && solXHigh2?.net.length === 0, 'GPT-5.6 Sol xHigh #2 source metadata must match the supplied file');
check(solXHigh3?.bytes === 63449 && solXHigh3?.lines === 1688 && solXHigh3?.net.length === 0, 'GPT-5.6 Sol xHigh #3 source metadata must match the supplied file');
for (const work of [solXHigh1, solXHigh2, solXHigh3]) {
  check(fs.existsSync(new URL(`../${work.shot}`, import.meta.url)), `${work.id} screenshot asset must exist`);
}

const grok45 = WORKS.find(w => w.id === 'Grok4.5');
const grok46 = WORKS.find(w => w.id === 'Grok4.6(xhigh)V1');
const grok46Detailed = WORKS.find(w => w.id === 'Grok4.6(xhigh)V1-TasksAssignedByOpus5');
check(grok46?.group === 'A' && grok46Detailed?.group === 'B' && grok46?.tier === 2 && grok46Detailed?.tier === 2, 'Both Grok 4.6 runs must be Tier 2');
check(grok46?.pair === 'grok46' && grok46Detailed?.pair === 'grok46', 'Grok 4.6 runs must form one explicit pair');
check(stripCreationDate(grok46?.model) === 'Grok 4.6 (xHigh)' && stripCreationDate(grok46Detailed?.model) === 'Grok 4.6 (xHigh)', 'Grok 4.6 visible naming must be canonical');
check(grok46?.title === '日心仪 · Helios Orrery' && grok46Detailed?.title === '太阳系实时运动模型', 'Grok 4.6 visible titles must match the audited files');
check(grok46?.bytes === 59361 && grok46?.lines === 1527 && grok46?.tech === 'Three.js' && grok46?.needsFloat === true && grok46?.msaa === false, 'Grok 4.6 one-line source metadata must match the replaced file');
check(JSON.stringify(grok46?.net) === JSON.stringify(['fonts.googleapis.com', 'fonts.gstatic.com', 'cdn.jsdelivr.net']), 'Grok 4.6 one-line network dependencies must match the replaced file');
check(grok46Detailed?.bytes === 88989 && grok46Detailed?.lines === 2134 && grok46Detailed?.tech === 'WebGL2' && grok46Detailed?.needsFloat === false && grok46Detailed?.msaa === true && grok46Detailed?.net.length === 0, 'Grok 4.6 detailed source metadata must match the audited file');
for (const work of [grok45, grok46, grok46Detailed]) {
  check(JSON.stringify(work?.tags) === JSON.stringify(['in build']), `${work?.id || 'Grok'} must show the exact in build tag`);
  check(SITE.environmentTag(work) === 'in build' && SITE.chips(work, null).includes('in build'), `${work?.id || 'Grok'} environment tag must render as in build`);
  check(fs.existsSync(new URL(`../${work.shot}`, import.meta.url)), `${work?.id || 'Grok'} screenshot asset must exist`);
}

const deepSeek2 = WORKS.find(w => w.id === 'DeepSeek-V4-Flash-0731-V2-TasksAssignedByOpus5');
check(deepSeek2?.tier === 4, 'DeepSeek detailed #2 must remain Tier 4');
check(!Object.hasOwn(deepSeek2, 'incomplete'), 'DeepSeek detailed #2 must not duplicate Tier 4 with an inline Incomplete marker');
check(deepSeek2?.pair === null, 'DeepSeek detailed #2 must not replace the existing controlled pair');
const deepSeek3 = WORKS.find(w => w.id === 'DeepSeek-V4-Flash-0731-V3-TasksAssignedByOpus5');
check(deepSeek3?.group === 'B' && deepSeek3?.tier === 3 && deepSeek3?.pair === null, 'DeepSeek detailed #3 must remain an unpaired Tier 3 detailed-spec entry');
check(JSON.stringify(deepSeek3?.tags) === JSON.stringify(['in Claude CLI']), 'DeepSeek detailed #3 must show the exact in Claude CLI tag');
check(deepSeek3?.bytes === 121892 && deepSeek3?.lines === 2992 && deepSeek3?.tech === 'WebGL2' && deepSeek3?.needsFloat === false && deepSeek3?.msaa === true && deepSeek3?.net.length === 0, 'DeepSeek detailed #3 source metadata must match the audited file');
check(SITE.environmentTag(deepSeek3) === 'in Claude CLI' && SITE.chips(deepSeek3, null).includes('in Claude CLI'), 'DeepSeek detailed #3 environment tag must render as in Claude CLI');
check(fs.existsSync(new URL(`../${deepSeek3.shot}`, import.meta.url)), 'DeepSeek detailed #3 screenshot asset must exist');
check(WORKS.find(w => w.id === 'DeepSeek-V4-Flash-0731-TasksAssignedByOpus5')?.pair === 'deepseekv4flash0731', 'DeepSeek detailed #1 must remain the only controlled Flash pair');
const deepSeekPro0813 = WORKS.find(w => w.id === 'DeepSeekV4Pro0813(Max)V1-TasksAssignedByOpus5');
const deepSeekPro0813OneLine = WORKS.find(w => w.id === 'DeepSeek-V4-Pro-0813-V1');
const deepSeekPro0813V2 = WORKS.find(w => w.id === 'DeepSeekV4Pro0813(Max)V2-TasksAssignedByOpus5');
const deepSeekPro0813V2OneLine = WORKS.find(w => w.id === 'DeepSeekV4Pro0813(Max)V2');
check(deepSeekPro0813OneLine?.group === 'A' && deepSeekPro0813OneLine?.tier === 2 && deepSeekPro0813OneLine?.pair === 'deepseekv4pro0813', 'DeepSeek V4 Pro 0813 #1 one-line run must be the paired Tier 2 entry');
check(deepSeekPro0813?.group === 'B' && deepSeekPro0813?.tier === 2 && deepSeekPro0813?.pair === 'deepseekv4pro0813', 'DeepSeek V4 Pro 0813 #1 detailed run must be the paired Tier 2 entry');
check(stripCreationDate(deepSeekPro0813?.model) === 'DeepSeek V4 Pro 0813 (Max) #1' && stripCreationDate(deepSeekPro0813OneLine?.model) === 'DeepSeek V4 Pro 0813 (Max) #1', 'Original DeepSeek V4 Pro 0813 runs must be numbered #1');
check(deepSeekPro0813?.title === '太阳系实时运动模型' && deepSeekPro0813OneLine?.title === '太阳系 · 实时运动模型', 'DeepSeek V4 Pro 0813 #1 visible titles must remain canonical');
for (const work of [deepSeekPro0813, deepSeekPro0813OneLine]) {
  check(JSON.stringify(work?.tags) === JSON.stringify(['in Zcode']), `${work?.id || 'DeepSeek V4 Pro 0813 #1'} must show the exact in Zcode tag`);
  check(SITE.environmentTag(work) === 'in Zcode' && SITE.chips(work, null).includes('in Zcode'), `${work?.id || 'DeepSeek V4 Pro 0813 #1'} environment tag must render as in Zcode`);
  check(fs.existsSync(new URL(`../${work.shot}`, import.meta.url)), `${work?.id || 'DeepSeek V4 Pro 0813 #1'} screenshot asset must exist`);
}
check(deepSeekPro0813?.bytes === 118670 && deepSeekPro0813?.lines === 2590 && deepSeekPro0813?.tech === 'WebGL2' && deepSeekPro0813?.needsFloat === false && deepSeekPro0813?.msaa === true && deepSeekPro0813?.net.length === 0, 'DeepSeek V4 Pro 0813 #1 detailed source metadata must match the audited file');
check(deepSeekPro0813OneLine?.bytes === 50852 && deepSeekPro0813OneLine?.lines === 1235 && deepSeekPro0813OneLine?.tech === 'Three.js' && deepSeekPro0813OneLine?.needsFloat === true && deepSeekPro0813OneLine?.msaa === false, 'DeepSeek V4 Pro 0813 #1 one-line source metadata must match the audited file');
check(JSON.stringify(deepSeekPro0813OneLine?.net) === JSON.stringify(['cdn.jsdelivr.net', 'esm.sh']), 'DeepSeek V4 Pro 0813 #1 one-line network dependencies must match the audited file');
check(deepSeekPro0813V2OneLine?.group === 'A' && deepSeekPro0813V2OneLine?.tier === 2 && deepSeekPro0813V2OneLine?.pair === 'deepseekv4pro0813v2', 'DeepSeek V4 Pro 0813 #2 one-line run must be the paired Tier 2 entry');
check(deepSeekPro0813V2?.group === 'B' && deepSeekPro0813V2?.tier === 2 && deepSeekPro0813V2?.pair === 'deepseekv4pro0813v2', 'DeepSeek V4 Pro 0813 #2 detailed run must be the paired Tier 2 entry');
check(stripCreationDate(deepSeekPro0813V2?.model) === 'DeepSeek V4 Pro 0813 (Max) #2' && stripCreationDate(deepSeekPro0813V2OneLine?.model) === 'DeepSeek V4 Pro 0813 (Max) #2', 'New DeepSeek V4 Pro 0813 runs must be numbered #2');
check(deepSeekPro0813V2OneLine?.bytes === 61829 && deepSeekPro0813V2OneLine?.lines === 1387 && deepSeekPro0813V2OneLine?.tech === 'Three.js' && deepSeekPro0813V2OneLine?.needsFloat === true && deepSeekPro0813V2OneLine?.msaa === false, 'DeepSeek V4 Pro 0813 #2 one-line source metadata must match the audited file');
check(JSON.stringify(deepSeekPro0813V2OneLine?.net) === JSON.stringify(['cdn.jsdelivr.net']), 'DeepSeek V4 Pro 0813 #2 one-line network dependencies must match the audited file');
check(deepSeekPro0813V2?.bytes === 104830 && deepSeekPro0813V2?.lines === 2423 && deepSeekPro0813V2?.tech === 'WebGL2' && deepSeekPro0813V2?.needsFloat === false && deepSeekPro0813V2?.msaa === true && deepSeekPro0813V2?.net.length === 0, 'DeepSeek V4 Pro 0813 #2 detailed source metadata must match the audited file');
for (const work of [deepSeekPro0813V2OneLine, deepSeekPro0813V2]) {
  check(JSON.stringify(work?.tags) === JSON.stringify(['in dsh']), `${work?.id || 'DeepSeek V4 Pro 0813 #2'} must show the exact in dsh tag`);
  check(SITE.environmentTag(work) === 'in dsh' && SITE.chips(work, null).includes('in dsh'), `${work?.id || 'DeepSeek V4 Pro 0813 #2'} environment tag must render as in dsh`);
  check(fs.existsSync(new URL(`../${work.shot}`, import.meta.url)), `${work?.id || 'DeepSeek V4 Pro 0813 #2'} screenshot asset must exist`);
}
const glm53OneLine1 = WORKS.find(w => w.id === 'GLM5.3(Max)V1');
const glm53OneLine2 = WORKS.find(w => w.id === 'GLM5.3(Max)V2');
const glm53OneLine3 = WORKS.find(w => w.id === 'GLM5.3(Max)V3');
const glm53Detailed1 = WORKS.find(w => w.id === 'GLM5.3(Max)V1-TasksAssignedByOpus5');
const glm53Detailed2 = WORKS.find(w => w.id === 'GLM5.3(Max)V2-TasksAssignedByOpus5');
check([glm53OneLine1, glm53OneLine2, glm53OneLine3].every(w => w?.group === 'A' && w?.tier === 2), 'All three GLM 5.3 one-line runs must be Tier 2');
check(glm53Detailed1?.group === 'B' && glm53Detailed2?.group === 'B' && glm53Detailed1?.tier === 3 && glm53Detailed2?.tier === 3, 'Both GLM 5.3 detailed runs must be Tier 3');
check(stripCreationDate(glm53OneLine1?.model) === 'GLM 5.3 (Max) #1' && stripCreationDate(glm53Detailed1?.model) === 'GLM 5.3 (Max) #1', 'GLM 5.3 V1 runs must be numbered #1');
check(stripCreationDate(glm53OneLine2?.model) === 'GLM 5.3 (Max) #2' && stripCreationDate(glm53Detailed2?.model) === 'GLM 5.3 (Max) #2', 'GLM 5.3 V2 runs must be numbered #2');
check(stripCreationDate(glm53OneLine3?.model) === 'GLM 5.3 (Max) #3' && glm53OneLine3?.pair === null, 'GLM 5.3 V3 must be the unpaired one-line #3 run');
check(glm53OneLine1?.pair === 'glm53v1' && glm53Detailed1?.pair === 'glm53v1' && glm53OneLine2?.pair === 'glm53v2' && glm53Detailed2?.pair === 'glm53v2', 'GLM 5.3 versions must form two explicit pairs');
check(glm53OneLine1?.title === '太阳系 · Solar System 3D' && glm53OneLine2?.title === '太阳系运动模型 · Solar System' && glm53OneLine3?.title === '太阳系运动模型 · WebGL2', 'GLM 5.3 one-line titles must stay canonical');
check(glm53Detailed1?.title === '太阳系 · 实时运动模型' && glm53Detailed2?.title === '太阳系实时运动模型 v4', 'GLM 5.3 detailed titles must stay canonical');
check(glm53OneLine1?.bytes === 73580 && glm53OneLine1?.lines === 1700 && glm53OneLine1?.tech === 'Three.js' && glm53OneLine1?.needsFloat === true && glm53OneLine1?.msaa === true, 'GLM 5.3 #1 one-line metadata must match the audited file');
check(glm53OneLine2?.bytes === 75144 && glm53OneLine2?.lines === 1525 && glm53OneLine2?.tech === 'Three.js' && glm53OneLine2?.needsFloat === true && glm53OneLine2?.msaa === true, 'GLM 5.3 #2 one-line metadata must match the audited file');
check(glm53OneLine3?.bytes === 80129 && glm53OneLine3?.lines === 1840 && glm53OneLine3?.tech === 'WebGL2' && glm53OneLine3?.needsFloat === false && glm53OneLine3?.msaa === false && glm53OneLine3?.net.length === 0, 'GLM 5.3 #3 one-line metadata must match the audited file');
check(JSON.stringify(glm53OneLine1?.net) === JSON.stringify(['cdn.jsdelivr.net']) && JSON.stringify(glm53OneLine2?.net) === JSON.stringify(['cdn.jsdelivr.net']), 'Both GLM 5.3 one-line runs must disclose the jsDelivr dependency');
check(glm53Detailed1?.bytes === 105974 && glm53Detailed1?.lines === 2320 && glm53Detailed1?.tech === 'WebGL2' && glm53Detailed1?.needsFloat === false && glm53Detailed1?.msaa === true && glm53Detailed1?.net.length === 0, 'GLM 5.3 #1 detailed metadata must match the audited file');
check(glm53Detailed2?.bytes === 115049 && glm53Detailed2?.lines === 2771 && glm53Detailed2?.tech === 'WebGL2' && glm53Detailed2?.needsFloat === false && glm53Detailed2?.msaa === true && glm53Detailed2?.net.length === 0, 'GLM 5.3 #2 detailed metadata must match the audited file');
for (const work of [glm53OneLine1, glm53OneLine2, glm53OneLine3, glm53Detailed1, glm53Detailed2]) {
  check(JSON.stringify(work?.tags) === JSON.stringify(['in Zcode']), `${work?.id || 'GLM 5.3'} must show the exact in Zcode tag`);
  check(SITE.environmentTag(work) === 'in Zcode' && SITE.chips(work, null).includes('in Zcode'), `${work?.id || 'GLM 5.3'} environment tag must render as in Zcode`);
  check(fs.existsSync(new URL(`../${work.shot}`, import.meta.url)), `${work?.id || 'GLM 5.3'} screenshot asset must exist`);
  check(!SCORES[work.id].reference && !SITE.card(work).includes('is-benchmark'), `${work?.id || 'GLM 5.3'} must remain a scored non-benchmark`);
}
const miniMax2 = WORKS.find(w => w.id === 'MiniMaxM3(high)V2-TasksAssignedByOpus5');
check(miniMax2?.group === 'B' && miniMax2?.tier === 4, 'MiniMax detailed #2 must remain in the Incomplete group');
check(!Object.hasOwn(miniMax2, 'incomplete'), 'MiniMax detailed #2 must not duplicate Tier 4 with an inline Incomplete marker');
check(miniMax2?.pair === null, 'MiniMax detailed #2 must not replace the existing controlled pair');
check(JSON.stringify(miniMax2?.tags) === JSON.stringify(['in ClaudeCLI']), 'MiniMax detailed #2 must show the exact in ClaudeCLI tag');
check(miniMax2?.bytes === 137459 && miniMax2?.lines === 3612 && miniMax2?.tech === 'WebGL2' && miniMax2?.net.length === 0, 'MiniMax detailed #2 source metadata must match the audited file');
check(SITE.chips(miniMax2, null).includes('in ClaudeCLI'), 'MiniMax detailed #2 context tag must render in its chip list');
check(fs.existsSync(new URL(`../${miniMax2.shot}`, import.meta.url)), 'MiniMax detailed #2 screenshot asset must exist');
check(stripCreationDate(WORKS.find(w => w.id === 'MiniMaxM3-TasksAssignedByOpus5')?.model) === 'MiniMax M3 (high) #1', 'Original MiniMax detailed run must be numbered #1');
const miniMaxArchivedPair = SITE.pairs(SITE.archivedWorks()).find(pair => pair.a.pair === 'minimax');
check(miniMaxArchivedPair?.a?.id === 'MiniMax_M3_thinking-1' && miniMaxArchivedPair?.b?.id === 'MiniMaxM3-TasksAssignedByOpus5', 'The original MiniMax M3 controlled pair must remain available in the archive without substituting detailed run #2');

const qwenStable1 = WORKS.find(w => w.id === 'Qwen3.8Max(Max)V1');
const qwenStable2 = WORKS.find(w => w.id === 'Qwen3.8Max(Max)V2');
const qwenStable3 = WORKS.find(w => w.id === 'Qwen3.8Max(Max)V3');
const qwenStableDoc = WORKS.find(w => w.id === 'Qwen3.8Max(Max)V1-TasksAssignedByOpus5');
check(qwenStable1?.group === 'A' && qwenStable1?.tier === 3 && qwenStable1?.tech === 'Canvas2D' && qwenStable1?.pair === 'qwen38max', 'Qwen 3.8 Max #1 must be the paired Tier 3 Canvas2D entry');
check(qwenStable2?.group === 'A' && qwenStable2?.tier === 2 && qwenStable2?.tech === 'Three.js' && qwenStable2?.pair === null, 'Qwen 3.8 Max #2 must be an unpaired Tier 2 Three.js entry');
check(qwenStable3?.group === 'A' && qwenStable3?.tier === 2 && qwenStable3?.tech === 'WebGL2' && qwenStable3?.pair === null, 'Qwen 3.8 Max #3 must be an unpaired Tier 2 WebGL2 entry');
check(qwenStableDoc?.group === 'B' && qwenStableDoc?.tier === 2 && qwenStableDoc?.tech === 'WebGL2' && qwenStableDoc?.pair === 'qwen38max', 'Qwen 3.8 Max detailed entry must be the paired Tier 2 WebGL2 entry');
check(qwenStable1?.bytes === 33139 && qwenStable1?.lines === 703 && qwenStable1?.net.length === 0, 'Qwen 3.8 Max #1 source metadata must match the audited file');
check(qwenStable2?.bytes === 33555 && qwenStable2?.lines === 629 && qwenStable2?.net[0] === 'unpkg.com', 'Qwen 3.8 Max #2 source metadata must match the audited file');
check(qwenStable3?.bytes === 47999 && qwenStable3?.lines === 806 && qwenStable3?.net.length === 0, 'Qwen 3.8 Max #3 source metadata must match the audited file');
check(qwenStableDoc?.bytes === 101683 && qwenStableDoc?.lines === 2096 && qwenStableDoc?.needsFloat === false && qwenStableDoc?.net.length === 0, 'Qwen 3.8 Max detailed source metadata must match the audited file');
for (const work of [qwenStable1, qwenStable2, qwenStable3, qwenStableDoc]) {
  check(work && fs.existsSync(new URL(`../${work.shot}`, import.meta.url)), `${work?.id || 'Qwen stable entry'} screenshot asset must exist`);
}
const qwenFlashOneLine = WORKS.find(w => w.id === 'Qwen3.8Flash(xhigh)V1');
const qwenFlashDetailed = WORKS.find(w => w.id === 'Qwen3.8Flash(xhigh)V1-TasksAssignedByOpus5');
for (const work of [qwenFlashOneLine, qwenFlashDetailed]) {
  check(stripCreationDate(work?.model) === 'Qwen 3.8 Flash (xHigh)' && work?.tier === 3 && work?.pair === 'qwen38flash', `${work?.id || 'Qwen 3.8 Flash'} must use the canonical xHigh name, Tier 3, and its explicit pair`);
  check(JSON.stringify(work?.tags) === JSON.stringify(['in Claude CLI']), `${work?.id || 'Qwen 3.8 Flash'} must show the exact in Claude CLI tag`);
  check(SITE.environmentTag(work) === 'in Claude CLI' && SITE.chips(work, null).includes('in Claude CLI'), `${work?.id || 'Qwen 3.8 Flash'} environment tag must render as in Claude CLI`);
  check(fs.existsSync(new URL(`../${work.shot}`, import.meta.url)), `${work?.id || 'Qwen 3.8 Flash'} screenshot asset must exist`);
}
check(qwenFlashOneLine?.group === 'A' && qwenFlashOneLine?.tech === 'Three.js' && qwenFlashOneLine?.bytes === 47293 && qwenFlashOneLine?.lines === 912 && qwenFlashOneLine?.needsFloat === true && qwenFlashOneLine?.msaa === false && JSON.stringify(qwenFlashOneLine?.net) === JSON.stringify(['cdn.jsdelivr.net']), 'Qwen 3.8 Flash one-line metadata must match the supplied file');
check(qwenFlashDetailed?.group === 'B' && qwenFlashDetailed?.tech === 'WebGL2' && qwenFlashDetailed?.bytes === 97214 && qwenFlashDetailed?.lines === 1826 && qwenFlashDetailed?.needsFloat === false && qwenFlashDetailed?.msaa === true && qwenFlashDetailed?.net.length === 0, 'Qwen 3.8 Flash detailed metadata must match the supplied file');
const qwenFlashPair = SITE.pairs(archivedWorks).find(pair => pair.a.pair === 'qwen38flash');
check(qwenFlashPair?.a?.id === qwenFlashOneLine.id && qwenFlashPair?.b?.id === qwenFlashDetailed.id, 'The archived Qwen 3.8 Flash pair must retain both original runs');
check(context.window.PAIR_TITLES.qwen38flash === 'Qwen 3.8 Flash (xHigh)', 'Qwen 3.8 Flash comparison title must use canonical xHigh casing');
const deepSeek41Pair = SITE.pairs(archivedWorks).find(pair => pair.a.pair === 'deepseekv41flash0910');
check(!SITE.pairs().some(pair=>pair.a.pair==='deepseekv41flash0910'), 'Retired0910 pair must leave current comparisons');
check(deepSeek41Pair?.a?.id === 'DeepSeekV4.1Flash0910(Max)V1' && deepSeek41Pair?.b?.id === 'DeepSeekV4.1Flash0910(Max)V1-TasksAssignedByOpus5', 'The archive must retain the original DeepSeek V4.1 Flash0910 pair');
const kimi1OneLine = WORKS.find(w => w.id === 'KimiK3Max');
const kimi1Detailed = WORKS.find(w => w.id === 'KimiK3Max-TasksAssignedByOpus5');
const kimi2OneLine = WORKS.find(w => w.id === 'KimiK3(Max)V2');
const kimi2Detailed = WORKS.find(w => w.id === 'KimiK3(Max)V2-TasksAssignedByOpus5');
const kimi3OneLine = WORKS.find(w => w.id === 'KimiK3(Max)V3');
check(stripCreationDate(kimi1OneLine?.model) === 'Kimi K3 (Max) #1' && stripCreationDate(kimi1Detailed?.model) === 'Kimi K3 (Max) #1', 'Original Kimi K3 runs must be numbered #1');
check(stripCreationDate(kimi2OneLine?.model) === 'Kimi K3 (Max) #2' && stripCreationDate(kimi2Detailed?.model) === 'Kimi K3 (Max) #2', 'New Kimi K3 runs must be numbered #2');
check(stripCreationDate(kimi3OneLine?.model) === 'Kimi K3 (Max) #3' && kimi3OneLine?.group === 'A' && kimi3OneLine?.tier === 2 && kimi3OneLine?.pair === null, 'Kimi K3 V3 must be the unpaired Tier 2 one-line #3 run');
check(SITE.isArchivedWork(kimi3OneLine) && !SITE.isVisibleWork(kimi3OneLine) && archivedWorks.some(work => work.id === kimi3OneLine.id), 'Kimi K3 #3 follows the new explicit retirement with the other K3 runs');
const archivedKimiRecommendation = SITE.personalRecommendationFor(kimi3OneLine);
check(archivedKimiRecommendation?.direction === 'legacy' && archivedKimiRecommendation.symbols === '-' && archivedKimiRecommendation.count === 0 && archivedKimiRecommendation.reason === '性价比不够', 'Kimi #3 uses the archive dash and retains its original measurement-day reason');
check(kimi2OneLine?.group === 'A' && kimi2Detailed?.group === 'B' && kimi2OneLine?.tier === 2 && kimi2Detailed?.tier === 1, 'Kimi K3 #2 one-line must be Tier 2 while its detailed run remains Tier 1');
check(kimi2OneLine?.pair === 'kimik3v2' && kimi2Detailed?.pair === 'kimik3v2', 'Kimi K3 #2 must form its own comparison pair');
check(kimi2OneLine?.bytes === 71207 && kimi2OneLine?.lines === 1667 && kimi2OneLine?.tech === 'WebGL2' && kimi2OneLine?.needsFloat === false && kimi2OneLine?.msaa === true && kimi2OneLine?.net.length === 0, 'Kimi K3 #2 one-line source metadata must match the audited file');
check(kimi2Detailed?.bytes === 118997 && kimi2Detailed?.lines === 2635 && kimi2Detailed?.tech === 'WebGL2' && kimi2Detailed?.needsFloat === false && kimi2Detailed?.msaa === true && kimi2Detailed?.net.length === 0, 'Kimi K3 #2 detailed source metadata must match the audited file');
check(kimi3OneLine?.bytes === 53289 && kimi3OneLine?.lines === 1247 && kimi3OneLine?.tech === 'Three.js' && kimi3OneLine?.needsFloat === true && kimi3OneLine?.msaa === false, 'Kimi K3 #3 metadata must reflect required half-float composer targets and no scene MSAA');
check(JSON.stringify(kimi3OneLine?.net) === JSON.stringify(['cdn.jsdelivr.net']), 'Kimi K3 #3 must disclose the jsDelivr dependency');
for (const work of [kimi2OneLine, kimi2Detailed]) {
  check(JSON.stringify(work?.tags) === JSON.stringify(['in Claude Cli']), `${work?.id || 'Kimi K3 #2'} must show the exact in Claude Cli tag`);
  check(SITE.environmentTag(work) === 'in Claude Cli' && SITE.chips(work, null).includes('in Claude Cli'), `${work?.id || 'Kimi K3 #2'} environment tag must render as in Claude Cli`);
  check(fs.existsSync(new URL(`../${work.shot}`, import.meta.url)), `${work?.id || 'Kimi K3 #2'} screenshot asset must exist`);
}
check(JSON.stringify(kimi3OneLine?.tags) === JSON.stringify(['in KimiCode']), 'Kimi K3 #3 must show the exact in KimiCode tag');
check(SITE.environmentTag(kimi3OneLine) === 'in KimiCode' && SITE.chips(kimi3OneLine, null).includes('in KimiCode'), 'Kimi K3 #3 environment tag must render as in KimiCode');
check(fs.existsSync(new URL(`../${kimi3OneLine.shot}`, import.meta.url)), 'Kimi K3 #3 screenshot asset must exist');
check(!SCORES[kimi3OneLine.id].reference, 'Kimi K3 #3 must remain a scored non-benchmark');
const kimi2Pair = SITE.pairs(archivedWorks).find(pair => pair.a.pair === 'kimik3v2');
check(kimi2Pair?.a?.id === 'KimiK3(Max)V2' && kimi2Pair?.b?.id === 'KimiK3(Max)V2-TasksAssignedByOpus5', 'Comparison position 06 must pair the two Kimi K3 #2 runs');
const pro0813Pair = SITE.pairs(archivedWorks).find(pair => pair.a.pair === 'deepseekv4pro0813');
check(pro0813Pair?.a?.id === 'DeepSeek-V4-Pro-0813-V1' && pro0813Pair?.b?.id === 'DeepSeekV4Pro0813(Max)V1-TasksAssignedByOpus5', 'Comparison position 08 must pair the two DeepSeek V4 Pro 0813 #1 runs');
const pro0813V2Pair = SITE.pairs(archivedWorks).find(pair => pair.a.pair === 'deepseekv4pro0813v2');
check(pro0813V2Pair?.a?.id === 'DeepSeekV4Pro0813(Max)V2' && pro0813V2Pair?.b?.id === 'DeepSeekV4Pro0813(Max)V2-TasksAssignedByOpus5', 'Comparison position 09 must pair the two DeepSeek V4 Pro 0813 #2 runs');
check(context.window.PAIR_TITLES.deepseekv4pro0813 === 'DeepSeek V4 Pro 0813 (Max) #1' && context.window.PAIR_TITLES.deepseekv4pro0813v2 === 'DeepSeek V4 Pro 0813 (Max) #2', 'DeepSeek V4 Pro 0813 comparison titles must expose #1 and #2');
const glm53Pair1 = SITE.pairs(archivedWorks).find(pair => pair.a.pair === 'glm53v1');
const glm53Pair2 = SITE.pairs(archivedWorks).find(pair => pair.a.pair === 'glm53v2');
check(glm53Pair1?.a?.id === 'GLM5.3(Max)V1' && glm53Pair1?.b?.id === 'GLM5.3(Max)V1-TasksAssignedByOpus5', 'Comparison position 10 must pair the two GLM 5.3 #1 runs');
check(glm53Pair2?.a?.id === 'GLM5.3(Max)V2' && glm53Pair2?.b?.id === 'GLM5.3(Max)V2-TasksAssignedByOpus5', 'Comparison position 11 must pair the two GLM 5.3 #2 runs');
check(context.window.PAIR_TITLES.glm53v1 === 'GLM 5.3 (Max) #1' && context.window.PAIR_TITLES.glm53v2 === 'GLM 5.3 (Max) #2', 'GLM 5.3 comparison titles must expose #1 and #2');
const qwenStablePair = SITE.pairs(archivedWorks).find(pair => pair.a.pair === 'qwen38max');
check(qwenStablePair?.a?.id === 'Qwen3.8Max(Max)V1' && qwenStablePair?.b?.id === 'Qwen3.8Max(Max)V1-TasksAssignedByOpus5', 'The archived Qwen 3.8 Max pair must retain #1 and its matching detailed run');
const grok46Pair = SITE.pairs(SITE.archivedWorks()).find(pair => pair.a.pair === 'grok46');
check(grok46Pair?.a?.id === 'Grok4.6(xhigh)V1' && grok46Pair?.b?.id === 'Grok4.6(xhigh)V1-TasksAssignedByOpus5', 'Comparison position 14 must pair the two Grok 4.6 runs');
check(context.window.PAIR_TITLES.grok46 === 'Grok 4.6 (xHigh)', 'Grok 4.6 comparison title must use canonical xHigh casing');
const gemini36OneLine = WORKS.find(w => w.id === 'Gemini3.6Flash(high)V0');
const gemini36Detailed = WORKS.find(w => w.id === 'Gemini3.6Flash-TasksAssignedByOpus5');
check(gemini36OneLine?.group === 'A' && gemini36OneLine?.tier === 3 && gemini36OneLine?.pair === 'gemini36flash', 'Gemini 3.6 Flash V0 must be the paired Tier 3 one-line entry');
check(gemini36Detailed?.group === 'B' && gemini36Detailed?.tier === 3 && gemini36Detailed?.pair === 'gemini36flash', 'Gemini 3.6 Flash detailed run must remain Tier 3 and join the new pair');
check(gemini36OneLine?.bytes === 40641 && gemini36OneLine?.lines === 1085 && gemini36OneLine?.tech === 'Three.js' && gemini36OneLine?.needsFloat === false && gemini36OneLine?.msaa === false, 'Gemini 3.6 Flash V0 source metadata must match the audited file');
check(JSON.stringify(gemini36OneLine?.net) === JSON.stringify(['fonts.googleapis.com', 'fonts.gstatic.com', 'cdnjs.cloudflare.com', 'cdn.jsdelivr.net']), 'Gemini 3.6 Flash V0 network dependencies must match the audited file');
check(JSON.stringify(gemini36OneLine?.tags) === JSON.stringify(['主动改写为幻想风格']), 'Gemini 3.6 Flash V0 must disclose its deliberate fantasy reframing');
for (const work of [gemini36OneLine, gemini36Detailed]) {
  check(stripCreationDate(work?.model) === 'Gemini 3.6 Flash (high)', `${work?.id || 'Gemini 3.6 Flash'} visible naming must be canonical`);
  check(SITE.environmentTag(work) === 'in Antigravity' && SITE.chips(work, null).includes('in Antigravity'), `${work?.id || 'Gemini 3.6 Flash'} must render the in Antigravity tag`);
  check(fs.existsSync(new URL(`../${work.shot}`, import.meta.url)), `${work?.id || 'Gemini 3.6 Flash'} screenshot asset must exist`);
}
const gemini36Pair = SITE.pairs(SITE.archivedWorks()).find(pair => pair.a.pair === 'gemini36flash');
check(gemini36Pair?.a?.id === 'Gemini3.6Flash(high)V0' && gemini36Pair?.b?.id === 'Gemini3.6Flash-TasksAssignedByOpus5', 'Comparison position 17 must pair the two Gemini 3.6 Flash runs');
const gemini37OneLine = WORKS.find(w => w.id === 'Gemini3.7Flash(high)V1');
const gemini37Detailed = WORKS.find(w => w.id === 'Gemini3.7Flash(high)V1-TasksAssignedByOpus5');
check(gemini37OneLine?.group === 'A' && gemini37OneLine?.tier === 3 && gemini37OneLine?.pair === 'gemini37flash', 'Gemini 3.7 Flash one-line run must be the paired Tier 3 entry');
check(gemini37Detailed?.group === 'B' && gemini37Detailed?.tier === 3 && gemini37Detailed?.pair === 'gemini37flash', 'Gemini 3.7 Flash detailed run must be the paired Tier 3 entry');
check(gemini37OneLine?.bytes === 86959 && gemini37OneLine?.lines === 2410 && gemini37OneLine?.tech === 'Three.js' && gemini37OneLine?.needsFloat === false && gemini37OneLine?.msaa === false, 'Gemini 3.7 Flash one-line source metadata must match the audited file');
check(JSON.stringify(gemini37OneLine?.net) === JSON.stringify(['cdnjs.cloudflare.com', 'cdn.jsdelivr.net', 'fonts.googleapis.com', 'fonts.gstatic.com']), 'Gemini 3.7 Flash one-line network dependencies must match the audited file');
check(gemini37Detailed?.bytes === 156951 && gemini37Detailed?.lines === 3967 && gemini37Detailed?.tech === 'WebGL2' && gemini37Detailed?.needsFloat === false && gemini37Detailed?.msaa === true && gemini37Detailed?.net.length === 0, 'Gemini 3.7 Flash detailed source metadata must match the audited file');
for (const work of [gemini37OneLine, gemini37Detailed]) {
  check(stripCreationDate(work?.model) === 'Gemini 3.7 Flash (high)', `${work?.id || 'Gemini 3.7 Flash'} visible naming must be canonical`);
  check(SITE.environmentTag(work) === 'in Antigravity' && SITE.chips(work, null).includes('in Antigravity'), `${work?.id || 'Gemini 3.7 Flash'} must render the in Antigravity tag`);
  check(fs.existsSync(new URL(`../${work.shot}`, import.meta.url)), `${work?.id || 'Gemini 3.7 Flash'} screenshot asset must exist`);
}
const gemini37Pair = SITE.pairs(SITE.archivedWorks()).find(pair => pair.a.pair === 'gemini37flash');
check(gemini37Pair?.a?.id === 'Gemini3.7Flash(high)V1' && gemini37Pair?.b?.id === 'Gemini3.7Flash(high)V1-TasksAssignedByOpus5', 'Comparison position 19 must pair the two Gemini 3.7 Flash runs');

const expectedEnvironmentTag = work => {
  const explicit = (work.tags || []).find(tag => /^in\s+/i.test(String(tag).trim()));
  if (explicit) return String(explicit).trim();
  if (work.id === 'MiniMaxM3(high)V2-TasksAssignedByOpus5') return 'in ClaudeCLI';
  if (work.id === 'DeepSeek-V4-Flash-0731-V3-TasksAssignedByOpus5') return 'in Claude CLI';
  if (work.model.startsWith('Qwen 3.8 Max')) return 'in Qoder';
  if (work.group === 'A' && (work.id === 'DeepSeek_V4_Pro_high-2' || work.id === 'DeepSeek_V4_Pro_high-3')) return 'in Claude Code';
  if (work.model.startsWith('Claude ')) return 'in Claude Code';
  if (work.model.startsWith('GPT-')) return 'in Codex';
  if (work.model.startsWith('Gemini ')) return 'in Antigravity';
  return 'in Zcode';
};
for (const work of WORKS) {
  const expected = expectedEnvironmentTag(work);
  check(SITE.environmentTag(work) === expected, `${work.id}: environment tag must be ${expected}`);
  check(SITE.environmentName(work) === expected.replace(/^in\s+/i, ''), `${work.id}: table environment must omit the in prefix`);
  check(SITE.chips(work, null).includes(`>${expected}<`), `${work.id}: card chips must include environment tag ${expected}`);
}

const sonnetOneLine = WORKS.find(w => w.id === 'Sonnet5Ultra');
check(sonnetOneLine?.title === '太阳系运动模型 · Claude Sonnet 5 (Ultracode·xhigh)', 'Claude Sonnet 5 visible subtitle must use the canonical model name');
const i18nSource = read('assets/i18n.js');
check(i18nSource.includes("'card.openAria': '{name} 的作品截图'") === false, 'card.openAria must describe opening the full work, not only the screenshot');
check(i18nSource.includes("'card.openAria': '打开 {name} 的完整作品'") && i18nSource.includes("'card.openAria': 'Open the complete {name} work'"), 'Pair screenshot links must have bilingual canonical accessible names');
check(!i18nSource.includes('Real-Time Solar System Model — DeepSeek ProMax'), 'English visible subtitle still uses DeepSeek ProMax');
check(!i18nSource.includes('Solar System Motion Model · Sonnet5Ultra'), 'English visible subtitle still uses Sonnet5Ultra');
check(!i18nSource.includes('above Luna, though still below Sol'), 'English score note still uses bare Luna/Sol names');
check(!source.includes('低于 Sol。'), 'Chinese score note still uses bare Sol name');
const siteSource = read('assets/site.js');
const cssSource = read('assets/site.css');
for (const [tier, color] of Object.entries({ 0: '#ff8000', 1: '#a335ee', 2: '#0070dd', 3: '#1eff00', 4: '#9d9d9d' })) {
  check(cssSource.includes(`--tier${tier}:${color}`), `Tier ${tier} must use the requested World of Warcraft equipment color`);
  check(cssSource.includes(`#tbl [data-tier="${tier}"]`), `Tier ${tier} must color rows and alternate entries through their own tier`);
}
const rowColorRule = cssSource.match(/^#tbl tr\[data-tier\]>td:is\([^\n]+/m)?.[0] || '';
for (const column of [1, 2, 3, 6, 8, 9, 10])
  check(rowColorRule.includes(`:nth-child(${column})`), `The requested table column ${column} must inherit its row's equipment color`);
for (const column of [4, 5, 7])
  check(!rowColorRule.includes(`:nth-child(${column})`), `Score, recommendation and environment column ${column} must retain their independent colors`);
check(cssSource.includes('.table-variant-item[data-tier]') && cssSource.includes('.table-variant-rerun[data-tier]'), 'Folded alternate models and reruns must retain their own equipment colors');
check(!siteSource.includes('manualAdjustment'), 'No manual adjustments');
check(siteSource.includes('* (23 / 15)') && siteSource.includes('Math.log2') && siteSource.includes('Math.log10'), 'Stability, quantity and precision formula');
check(siteSource.includes("* 2.4") && siteSource.includes("geometry: 4, kepler: 6, elements: 5, orientation: 4, epoch: 4"), 'V3 feature and 30-point orbit weights must remain explicit');
check(siteSource.includes("effectiveMoons * 1.5") && siteSource.includes("effectiveMoons - 8") && siteSource.includes("* .75"), 'V3 moon baseline and extra-moon bonus must remain explicit');
check(siteSource.includes("Math.min(3, r.otherComets)") && siteSource.includes("score.parts.cometBonus"), 'V3 other-comet bonus must award one point per non-Halley comet up to three');
check(siteSource.includes("independenceMode === 'native' ? 7 : independenceMode === 'bundled' ? 6 : 5"), 'Runtime independence must use native 7 / bundled Three.js 6 / online 5');
check(!siteSource.includes("w.tech === 'Canvas2D' ? 10") && !siteSource.includes("parts.visual"), 'Canvas2D and legacy visual evidence must not receive score deductions or points');
check(!siteSource.includes('is-high') && !read('assets/site.css').includes('.score-pill.is-high'), 'Solar scores have no green threshold');
check((siteSource.match(/card\.openAria/g) || []).length >= 6, 'Table model links, rerun popovers, pair, model-gap, and reasoning-effort screenshot links must render accessible full-work labels');
check((siteSource.match(/card\.screenshotAlt/g) || []).length >= 4, 'Cards, pair screenshots, and model-gap screenshots must render localized alt text');
check(cssSource.includes('.model-gap-model>div:first-child{min-width:0;flex:1}') && cssSource.includes('grid-template-columns:minmax(0,1fr) 44px minmax(0,1fr) 44px minmax(0,1fr)'), 'Model-gap layout must reserve three equal model columns');
check(cssSource.includes('.model-gap-model>div:first-child>span{') && !cssSource.includes('.model-gap-model span{'), 'Model-gap eyebrow styling must not turn nested Ultra or score spans into block elements');
check(fs.existsSync(new URL('../assets/site-galaxy-bg.jpg', import.meta.url)), 'The generated fixed Milky Way background asset must exist');
check(cssSource.includes('url("site-galaxy-bg.jpg") center center / cover no-repeat') && cssSource.includes('content:"";position:fixed;inset:0;z-index:-2'), 'The Milky Way image must remain a fixed full-viewport background layer');
check(cssSource.includes('--r:0;') && cssSource.includes('html *,html *::before,html *::after{border-radius:0!important}'), 'The shared site chrome must use the requested square-corner treatment');
check(cssSource.includes('.nav-model-search-icon{border-radius:50%!important}'), 'The semantic magnifying-glass icon must stay circular despite square UI chrome');
const zhHome = read('index.html');
const enHome = read('index.en.html');
for (const home of [zhHome, enHome]) {
  check(!/#data|id="data"|id="stats"|statpair|const PAIRS/.test(home), 'The removed quantitative section must have no markup, navigation, or rendering code');
  check(!home.includes('量化对比') && !home.includes('Turning the Differences into Numbers'), 'The quantitative comparison heading must be removed in both languages');
  check(home.includes('class="lh-shortcut" href="#luna-haiku"') && home.includes('id="lunaHaikuRows"') && home.includes('id="lunaHaikuPricing"'), 'Both homes must provide the Luna/Haiku shortcut, comparison rows, and pricing container');
  const comparisonHeading = home.match(/<h3 id="lunaHaikuTitle">([^<]*)<\/h3>/)?.[1] || '';
  check(comparisonHeading.includes('Claude Haiku 5.5 (Ultracode·Max)') && !comparisonHeading.includes('Ultracode·xhigh'), 'Both home comparison headings must explicitly name Haiku Ultracode·Max');
  check(home.indexOf('id="luna-haiku"') > home.indexOf('id="tbl"') && home.indexOf('id="luna-haiku"') < home.indexOf('id="solEffortComparison"'), 'The independent Luna/Haiku comparison must follow the main table');
}
const expectedLunaHaikuKeys = ['A.title', 'B.title', 'A.luna', 'A.haiku', 'B.luna', 'B.haiku', 'baseScore', 'delta', 'deltaParts', 'run', 'priceTitle', 'priceUnit', 'context', 'context.short', 'context.middle', 'context.long', 'priceGap', 'priceGap.short', 'priceGap.middle', 'priceGap.long', 'priceChecked', 'priceNote'].map(key => 'lh.' + key).sort();
for (const lang of ['zh', 'en']) {
  const dictionary = i18nSource.split('    ' + lang + ': {')[1]?.split('\n    }')[0] || '';
  const keys = [...dictionary.matchAll(/'(lh\.[^']+)':/g)].map(match => match[1]).sort();
  check(JSON.stringify(keys) === JSON.stringify(expectedLunaHaikuKeys), lang + ': Luna/Haiku strings must be explicitly translated, without fallback or duplicate keys');
}
function validateLunaHaikuMarkup(site, lang, html, pricing) {
  const comparisonRows = site.lunaHaikuComparisons();
  check(JSON.stringify([...html.matchAll(/data-lh-group="([AB])"/g)].map(match => match[1])) === JSON.stringify(['A', 'B']), lang + ': rendered comparison must retain both brief rows');
  const shots = [...html.matchAll(/<a class="lh-shot" href="([^"]+)"[\s\S]*?<img [^>]*src="([^"]+)"/g)];
  check(shots.length === 4, lang + ': comparison must render exactly four screenshot links');
  comparisonRows.flatMap(row => [row.luna, row.haiku]).forEach((work, index) => {
    const href = `view${lang === 'en' ? '.en' : ''}.html?w=${encodeURIComponent(work.id)}`;
    check(shots[index][1] === href && shots[index][2] === work.shot && fs.existsSync(asset(work.shot)), lang + ': screenshot must link the matching existing work in the same language: ' + work.id);
  });
  check(!html.includes('Haiku5.5(Ultracode)V1') && !html.includes('Ultracode·xhigh'), lang + ': dedicated comparison markup must not retain xhigh labels or assets');
  for (const row of comparisonRows) {
    const block = site.lunaHaikuBlock(row);
    const footer = block.match(/<footer class="lh-delta">([\s\S]*?)<\/footer>/)?.[1] || '';
    const values = row.group === 'A' ? ['+32.36','+24.46','+7.90'] : ['+9.00','V5.0'];
    check(values.every(value => footer.includes(value)), lang + ': comparison must publish the exact, base, and extra gaps for ' + row.group);
    check(block.includes(`href="compare${lang === 'en' ? '.en' : ''}.html?c=luna-haiku&amp;g=${row.group}"`), lang + ': side-by-side link must select the same brief');
  }
  const rateRows = [...pricing.matchAll(/<tr><th scope="row">([^<]*)<\/th><td>([^<]*)<\/td><td>([^<]*)<\/td>/g)];
  const expectedRates = [['$0.10 / $0.50 / $0.01', '$0.10 / $0.50 / $0.01'], ['$0.10 / $0.50 / $0.01', '$0.50 / $2.50 / $0.05'], ['$0.20 / $0.75 / $0.02', '$0.50 / $2.50 / $0.05']];
  check(rateRows.length === 3, lang + ': pricing must render exactly three input bands');
  rateRows.forEach((row, index) => check(row[2] === expectedRates[index][0] && row[3] === expectedRates[index][1], lang + ': rendered rates must match input band ' + index));
  check(pricing.includes('2026-10-09') && Object.values(expectedContextPrices).every(rate => pricing.includes(`href="${rate.source}"`)), lang + ': pricing must disclose its date and both official sources');
  check(!/\blh\.|\{(?:base|adjustment|delta)\}/.test(html + pricing), lang + ': Luna/Haiku rendering must not leak translation keys or placeholders');
}
for (const lang of ['zh', 'en']) {
  const localized = { window: {}, document: { documentElement: { lang }, readyState: 'loading', addEventListener() {} } };
  vm.createContext(localized);
  for (const file of ['assets/data.js', 'assets/scores.js', 'assets/spec-scores.js', 'assets/prices.js', 'assets/i18n.js', 'assets/site.js']) vm.runInContext(read(file), localized, { filename: file });
  const localizedSite = localized.window.SITE;
  const haikuMaxRecommendation = localizedSite.personalRecommendationFor(localizedSite.byId('Haiku5.5(Ultracode·Max)V1'));
  const haikuMaxRecommendationHtml = localizedSite.recommendationSymbols(haikuMaxRecommendation);
  check(haikuMaxRecommendation?.direction === 'up' && haikuMaxRecommendation.count === 5 && haikuMaxRecommendation.reason === '……' && (haikuMaxRecommendationHtml.match(/recommend-symbol-up/g) || []).length === 5 && !haikuMaxRecommendationHtml.includes('recommend-symbol-down'), lang + ': Haiku Ultracode·Max must show five green up-triangles and the literal supplied reason in both languages');
  const work = localizedSite.byId('Fable5.1(Max)V1');
  const tip = localizedSite.scoreTipHtml(work, localizedSite.scoreFor(work));

  check(tip.includes('V4.1') && localizedSite.scoreCell(work).includes('108.72'), lang + ': Fable 5.1 reviewed');
  check(!/98\.97|†|作者|Author|author|原始审查|审查原始/.test(tip), `${lang}: Fable 5.1 must not render superseded score explanations`);
  validateLunaHaikuMarkup(localizedSite, lang, localizedSite.lunaHaikuComparisons().map(localizedSite.lunaHaikuBlock).join(''), localizedSite.lunaHaikuPriceBlock());
}
check(enHome.includes("0:'Tier 0'") && i18nSource.includes("'tier.0': 'Tier 0'") && cssSource.includes('.tier-cell-0') && cssSource.includes('.tier.tier-0 .tier-hd'), 'Tier 0 must have an English table label, localized gallery label, and distinct color');
check(zhHome.includes('<section id="glossary" class="glossary" hidden>') && enHome.includes('<section id="glossary" class="glossary" hidden>'), 'Both glossary sections must stay in source but remain hidden');
check(zhHome.includes('<h2>关键术语说明</h2>') && enHome.includes('<h2>Key Terms</h2>') && cssSource.includes('.glossary[hidden]{display:none!important}'), 'Hidden glossary content must be preserved and explicitly suppressed');
const zhSpec = read('spec.html');

// This Sol detailed-spec review is evaluated against the supplied task. Its
// prescribed pole/rotH combination is not a model-invented data error, and the
// requested pause/Now controls do not imply an additional full-state reset.
const sol61SourceText = sol61SpecSource.toString('utf8');
check(zhSpec.includes('渲染要用下表的值') && zhSpec.includes('直接抄') && [
  ['<td>177.4</td><td>211.2</td><td>−5832.5</td>', '177.4,211.2,-5832.5,177.4'],
  ['<td>97.77</td><td>77.7</td><td>−17.24</td>', '97.77,77.7,-17.24,97.77'],
  ['<td>112.8</td><td>137.4</td><td>−153.29</td>', '112.8,137.4,-153.29,119.6'],
].every(([taskValues, modelValues]) => zhSpec.includes(taskValues) && sol61SourceText.includes(modelValues)), 'Sol alone must retain the pole and signed rotH data explicitly prescribed by task 2.2');
check(zhSpec.includes('每帧 Δphase = clamp(2π·Δt_days / 自转周期_天,  −0.22,  +0.22)') && sol61SourceText.includes('Astro.TAU*dtDays/(b.rotH/24),-.22,.22'), 'Sol signed/clamped spin follows task 3.6/7.11; a contradiction inherited from the task must not be charged as a model data fault');
check(zhSpec.includes('播放/暂停、日期时间（UTC）、速度滑块、「此刻」按钮') && zhSpec.includes('时间可正放/倒放/暂停，可跳回当前时刻') && !/全(?:部)?状态(?:重置|复位)|\breset\b/i.test(zhSpec), 'The supplied Sol task requires pause and Now, without an additional full-state reset requirement');
check(SCORES[SOL61_SPEC_ID].correctness.data === 5 && SCORES[SOL61_SPEC_ID].interaction.pauseReset === 1 && SCORES[SOL61_SPEC_ID].interaction.zoom === .5, 'Only the new Sol review withdraws the task-inherited data/full-reset deductions while retaining the demonstrated zoom usability limitation');

// Exercise the actual home-page handlers in a small DOM substitute (no browser).
for (const lang of ['zh', 'en']) {
  const nodes = new Map();
  function node(dataset = {}, classes = []) {
    const names = new Set(classes);
    return { dataset, attributes: {}, listeners: {}, innerHTML: '', textContent: '', value: '', hidden: false,
      classList: { contains: key => names.has(key), add: (...keys) => keys.forEach(key => names.add(key)), remove: (...keys) => keys.forEach(key => names.delete(key)) },
      setAttribute(key, value) { this.attributes[key] = value; },
      addEventListener(key, listener) { this.listeners[key] = listener; }, focus() {} };
  }
  const headers = ['model','testDate','tier','score','environment','recommendation','tech','lines'].map(key => node({ k: key }));
  const priceHeader = node({}, ['price-head']);
  const buttons = ['priceInput','priceOutput','priceCache'].map(key => node({ priceSort: key }));
  const tabs = [node({tableGroup:'A',tableStatus:'active'}),node({tableGroup:'B',tableStatus:'active'}),node({tableGroup:'A',tableStatus:'offline'}),node({tableGroup:'B',tableStatus:'offline'})];
  const one = selector => { if (!nodes.has(selector)) nodes.set(selector, node()); return nodes.get(selector); };
  const many = selector => selector === '#tbl th' ? [...headers, priceHeader]
    : selector === '#tbl th[data-k]' ? headers : selector === '#tbl [data-price-sort]' ? buttons
    : selector === '[data-table-group]' ? tabs : [];
  const sandbox = { window: {}, document: { documentElement: { lang }, readyState: 'loading',
    addEventListener() {}, querySelector: one, querySelectorAll: many } };
  vm.createContext(sandbox);
  for (const file of ['assets/data.js','assets/scores.js', 'assets/spec-scores.js','assets/prices.js','assets/i18n.js','assets/site.js'])
    vm.runInContext(read(file), sandbox, { filename: file });
  const localSite = sandbox.window.SITE;
  localSite.installScoreTooltip = () => {};
  localSite.installTableVariantPopovers = () => {};
  localSite.renderProbe = () => {};
  const home = lang === 'zh' ? zhHome : enHome;
  const inline = [...home.matchAll(/<script>([\s\S]*?)<\/script>/g)].find(match => match[1].includes('const S=window.SITE'));
  check(Boolean(inline), lang + ': home behavior script must exist');
  vm.runInContext(inline[1], sandbox, { filename: 'home-' + lang });
  const body = () => one('#tbl tbody').innerHTML;
  const countRows = () => (body().match(/<tr data-tier="\d+">/g) || []).length;
  const checkLunaHaikuHome = visible => {
    check(one('#luna-haiku').hidden === !visible && one('.lh-shortcut').hidden === !visible, lang + ': comparison and shortcut must follow the model search');
    const html = one('#lunaHaikuRows').innerHTML, pricing = one('#lunaHaikuPricing').innerHTML;
    if (visible) validateLunaHaikuMarkup(localSite, lang, html, pricing);
    else check(html === '' && pricing === '', lang + ': unrelated searches must clear both hidden comparison containers');
  };
  checkLunaHaikuHome(true);
  check(countRows() === 27 && !body().includes('Claude Opus 5 (Max)') && body().includes('GPT-6.3 Astra (Max)') && !body().includes('DeepSeek V4.1 Flash 0910 (Max)') && body().includes('DeepSeek V4.1 Flash 1214 (Max)') && !body().includes('DeepSeek V4.1 Flash 1017 (Max)') && body().includes('Claude Haiku 5.5 (Ultracode·Max)') && body().includes('Claude cli') && !body().includes('Claude Fable 5 (Max)'), lang + ': table must default to 27 active one-line model rows including DeepSeek 1214 and Haiku Ultracode·Max without Claude Fable 5');
  const defaultRows = body().match(/<tr\b[\s\S]*?<\/tr>/g) || [];
  const firstDefaultRow = defaultRows[0] || '';
  const opusDefaultRow = defaultRows[1] || '';
  const fableDefaultRow = defaultRows[2] || '';
  check(firstDefaultRow.includes(CANONICAL_NAMES[SONNET56_A]) && opusDefaultRow.includes(CANONICAL_NAMES[OPUS56_A]) && fableDefaultRow.includes('Fable5.2(Max)V1') && !body().includes('Fable5.1(Max)V1'), lang + ': three active T0 entries');
  check(firstDefaultRow.includes('164.68') && firstDefaultRow.includes('data-tier="0"') && (firstDefaultRow.match(/recommend-symbol-up/g) || []).length === 5 && firstDefaultRow.includes('score-trigger'), lang + ': Sonnet 5.6 has a numeric score');
  check(opusDefaultRow.includes('143.24') && opusDefaultRow.includes('data-tier="0"') && (opusDefaultRow.match(/recommend-symbol-up/g) || []).length === 5 && opusDefaultRow.includes('score-trigger'), lang + ': Opus 5.6 has a numeric score');
  check([...RETIRED_AFTER_REVIEW].every(id => !body().includes(id)) && body().includes('GLM5.3Flash(Max)V2'), lang + ': keep Flash on the current board');
  check(fableDefaultRow.includes('137.12') && fableDefaultRow.includes('3h21m·$162.90') && fableDefaultRow.includes('data-tier="0"') && (fableDefaultRow.match(/recommend-symbol-up/g)||[]).length===5 && fableDefaultRow.includes('score-trigger'),lang+': rated T0 row preserves author reason and recommendation with score tooltip');
  check(['KimiK3Max','KimiK3(Max)V2','KimiK3(Max)V3'].every(id=>!body().includes(id))&&body().includes('KimiK3.1Pro(Max)V1'),lang+': default current table excludes old K3 and retains K3.1 Pro');
  check(body().includes('table-variants-trigger') && body().includes('table-variants-popover'), lang + ': numbered reruns must collapse behind an accessible model-row popover');
  check([...RETIRED_ASTRA_IDS].every(id => !body().includes(id)), lang + ': previous Astra models leave the default table');
  if (lang === 'zh') check(body().includes('<td class="tier-cell-1">T1'), 'Chinese rendered table must abbreviate Tier 1');
  for (const [index,tab] of tabs.entries()) {
    const group=tab.dataset.tableGroup, offline=tab.dataset.tableStatus==='offline';
    tabs[index].listeners.click();
  const works = localSite.tableScope(sandbox.window.WORKS, group, tab.dataset.tableStatus);
    check(countRows() === localSite.tableDisplayRowCount(works), lang + ': tab must show one primary row per numbered model family in its own group');
    check((body().match(/class="score-trigger score-benchmark"/g) || []).length === (group === 'A' ? 1 : 0), lang + ': show the benchmark once per one-line tab');
    if (offline && group === 'A') check(body().includes(lang === 'zh' ? '109是因为满分只有109' : '109 only because the maximum is 109'), lang + ': retain Opus reason');
    const expectedRows = localSite.tableDisplayRows(works, 'tier', 1, lang);
    const renderedTiers = [...body().matchAll(/<tr data-tier="(\d+)">/g)].map(match => Number(match[1]));
    check(renderedTiers.every(tier => [0,1,2,3,4,9].includes(tier)) && renderedTiers.length === expectedRows.length,
      lang + ': every primary row in each active/offline tab must declare its effective equipment tier');
    for (const work of works.filter(work => sandbox.window.SCORES[work.id].fatal))
      check(localSite.tableRows([work], 'tier', 1, lang)[0].tier === 4, lang + ': fatal models must use Incomplete in every tab and sorting mode');
    check(one('#luna-haiku').hidden === false && (one('#lunaHaikuRows').innerHTML.match(/data-lh-group="[AB]"/g) || []).length === 2, lang + ': all main-table tabs must leave the independent comparison on both briefs');
    check(tabs.every((tab,i)=>tab.attributes['aria-selected'] === String(i===index) && tab.tabIndex === (i===index?0:-1)), lang + ': exactly one of four tabs must expose selected state');
    check(one('#tablePanel').attributes['aria-labelledby'] === 'tableTab'+(offline?'Offline':'')+group, lang + ': panel must be named by the selected tab');
    if (offline) check(!body().includes('recommend-symbol-up') && !body().includes('recommend-symbol-down'), lang + ': offline rows must show dash recommendations even for formerly recommended models');
    if (offline) check([...restoredIds].filter(id=>!RETIRED_KIMIK3_IDS.has(id)).every(id => !body().includes(id)), lang + ': historical restorations stay current unless explicitly retired later');
    for (const button of buttons) {
      for (const direction of [1,-1]) {
        button.onclick();
        check(button.attributes['aria-pressed'] === 'true', lang + ': active price sort must be announced');
        check(priceHeader.attributes['aria-sort'] === (direction === 1 ? 'ascending' : 'descending'), lang + ': price sort direction must be announced');
        const first = localSite.tableDisplayRows(works,button.dataset.priceSort,direction,lang)[0];
        check(body().startsWith('<tr data-tier="' + first.tier + '">\n      <td class="table-model-cell">' + localSite.modelCell(first) + '</td>'), lang + ': sort must reorder only the selected group');
      }
    }
  }
  for (const [from,key,to] of [[1,'Home',0],[0,'End',3],[3,'ArrowRight',0],[0,'ArrowLeft',3]]) {
    let prevented=false;
    tabs[from].listeners.keydown({key,preventDefault(){prevented=true;}});
    check(prevented && tabs[to].attributes['aria-selected'] === 'true', lang + ': tabs must support '+key);
  }
  tabs[0].listeners.click();
  one('#modelSearchInput').value = 'Opus 5';
  one('#modelSearchInput').listeners.input();
  checkLunaHaikuHome(false);
  check(countRows() === 2 && body().includes(CANONICAL_NAMES[OPUS56_A]) && !body().includes('ClaudeOpus5.5(high)V1') && !body().includes('Opus5(Max)V1'), lang + ': active Opus search includes 5.6 and excludes 5.5 high and archived Opus 5 Max');
  check(one('#tableCountA').textContent === '2 / 27' && one('#tableCountB').textContent === '1 / 21', lang + ': both tabs must show filtered and collapsed model-row counts');
  check(buttons[2].attributes['aria-pressed'] === 'true', lang + ': search must retain selected price field');
  tabs[2].listeners.click();
  check(countRows() === 4 && body().includes('Opus5(Max)V1') && !body().includes('recommend-symbol-up') && !body().includes('recommend-symbol-down'), lang + ': Opus 5 Max search must open its retained source only in the offline tab with a dash recommendation');
  tabs[3].listeners.click();
  check(countRows() === 2 && body().includes('Opus5Ultra-TasksAssignedByOpus5') && body().includes('Opus5(Low)V1-TasksAssignedByOpus5') && !body().includes('recommend-symbol-up') && !body().includes('recommend-symbol-down'), lang + ': archived detailed-spec search must retain both Opus originals with dash recommendations');
  tabs[1].listeners.click();
  check(countRows() === 1 && body().includes(OPUS56_LOW_B) && body().includes('>98.25<')
    && body().includes('15m33s·$3.90') && body().includes('Claude Code') && (body().match(/recommend-symbol-up/g) || []).length === 5
    && !body().includes('Opus5Ultra-TasksAssignedByOpus5') && !body().includes('Opus5(Low)V1-TasksAssignedByOpus5'), lang + ': current detailed-spec tab must retain the search without showing either archived Opus work');
  check(buttons[2].attributes['aria-pressed'] === 'true' && buttons[2].dataset.direction === 'desc', lang + ': switching tabs must retain price direction');
  check(!one('#gridA').innerHTML.includes('Opus5(Max)V1') && one('#gridA').innerHTML.includes('Opus5Ultra-WebGL2') && !one('#gridB').innerHTML.includes('Opus5Ultra-TasksAssignedByOpus5') && !one('#gridB').innerHTML.includes('Opus5(Low)V1-TasksAssignedByOpus5'), lang + ': galleries must retain the current one-line benchmark while excluding archived Opus works');
  one('#modelSearchInput').value = 'Omen Alpha';
  one('#modelSearchInput').listeners.input();
  check(countRows() === 0 && one('#modelSearchStatus').innerHTML.includes('2'), lang + ': search must include offline matches without placing them in an active table');
  tabs[2].listeners.click();
  check(countRows() === 1 && body().includes('view'+(lang==='en'?'.en':'')+'.html?w=OmenAlpha(Max)V1'), lang + ': offline one-line tab must open the retained Omen original');
  tabs[3].listeners.click();
  check(countRows() === 1 && body().includes('OmenAlpha(Max)V1-TasksAssignedByOpus5') && one('#tableCountOfflineA').textContent === '1 / 50' && one('#tableCountOfflineB').textContent === '1 / 41', lang + ': offline detailed-spec tab must preserve search and update both archive counts');
  check(!one('#gridA').innerHTML.includes('OmenAlpha') && !one('#gridB').innerHTML.includes('OmenAlpha'), lang + ': archived search matches must stay out of active galleries');
  tabs[1].listeners.click();
  one('#modelSearchInput').value = 'no-such-model';
  one('#modelSearchInput').listeners.input();
  checkLunaHaikuHome(false);
  check(body().includes('colspan="10"'), lang + ': empty state must span all ten columns');
  one('#modelSearchClear').listeners.click();
  checkLunaHaikuHome(true);
  check(countRows() === 21, lang + ': clearing search must preserve the selected detailed-spec tab');
  tabs[0].listeners.click();
  check(countRows() === 27, lang + ': one-line tab must restore its 27 primary model rows');
  for (const query of ['Luna', 'Haiku']) {
    one('#modelSearchInput').value = query;
    one('#modelSearchInput').listeners.input();
    checkLunaHaikuHome(true);
    for (const tab of tabs.slice(0, 2)) {
      tab.listeners.click();
      checkLunaHaikuHome(true);
      if (query === 'Haiku') check(countRows() === 2, lang + ': Haiku search must show both Max and xhigh in each active table while retaining the fixed cross-model comparison');
    }
  }
  tabs[0].listeners.click();
  one('#modelSearchInput').value = 'GPT-6.1 Sol';
  one('#modelSearchInput').listeners.input();
  checkLunaHaikuHome(false);
  for (const [index, id] of [[2, 'GPT6.1Sol(Ultra)V1'], [3, SOL61_XHIGH_SPEC_ID]]) {
    tabs[index].listeners.click();
    check(countRows() === 1 && body().match(/<a class="table-model" href="([^"]+)"/)?.[1] === 'view'+(lang==='en'?'.en':'')+'.html?w='+encodeURIComponent(id) && body().includes('recommend-symbol-legacy') && !body().includes('recommend-symbol-up'), lang + ': archived Sol keeps its highest-scoring primary and dash');
  }
  check(body().includes(encodeURIComponent(SOL61_SPEC_ID)) && body().includes(SOL61_XHIGH_SPEC_ID) && body().includes(lang === 'zh' ? '查看 GPT-6.1 Sol 的另外 1 个推理强度' : 'Show 1 other effort levels for GPT-6.1 Sol'), lang + ': Sol search must expose Ultra·Max inside the xHigh effort popover');
  check([...RETIRED_SOL61_IDS].every(id => !one('#gridA').innerHTML.includes(id) && !one('#gridB').innerHTML.includes(id)),
    lang + ': retired GPT-6.1 Sol must leave both active galleries');
  for (const tab of tabs.slice(0, 2)) { tab.listeners.click(); check(countRows() === 0, lang + ': no GPT-6.1 Sol in active tables'); }
  tabs[0].listeners.click();
  one('#modelSearchInput').value='Kimi K3 (Max)';one('#modelSearchInput').listeners.input();checkLunaHaikuHome(false);
  for(const index of[0,1]){tabs[index].listeners.click();check(countRows()===0,lang+': old K3 leaves both active tabs');}
  for(const [index,primary,allIds]of[[2,'KimiK3Max',['KimiK3Max','KimiK3(Max)V2','KimiK3(Max)V3']],[3,'KimiK3Max-TasksAssignedByOpus5',['KimiK3Max-TasksAssignedByOpus5','KimiK3(Max)V2-TasksAssignedByOpus5']]]){
    tabs[index].listeners.click();const html=body();check(countRows()===1&&allIds.every(id=>html.includes(id))&&html.includes('table-variants-trigger')&&!html.includes('recommend-symbol-up')&&!html.includes('recommend-symbol-down'),lang+': all K3 runs fold in their matching offline tab and use dash recommendations');
    check(html.match(/<a class="table-model" href="([^"]+)"/)?.[1]==='view'+(lang==='en'?'.en':'')+'.html?w='+encodeURIComponent(primary),lang+': archived K3 keeps the highest exact-scoring primary');
  }
  check(!one('#gridA').innerHTML.includes('KimiK3(Max)')&&!one('#gridA').innerHTML.includes('KimiK3Max')&&!one('#gridB').innerHTML.includes('KimiK3(Max)')&&!one('#gridB').innerHTML.includes('KimiK3Max'),lang+': old K3 leaves both active galleries');
  one('#modelSearchInput').value = 'MiniMax M3 (high)';
  one('#modelSearchInput').listeners.input();
  for (const tab of tabs.slice(0, 2)) {
    tab.listeners.click();
    check(countRows() === 0, lang + ': MiniMax M3 high search must not insert archived works into either current tab');
  }
  tabs[2].listeners.click();
  check(countRows() === 1 && body().includes('MiniMax_M3_thinking-1'), lang + ': MiniMax M3 high one-line source must remain searchable in the archive');
  tabs[3].listeners.click();
  check(countRows() === 1 && body().includes('MiniMaxM3-TasksAssignedByOpus5') && body().includes('MiniMaxM3(high)V2-TasksAssignedByOpus5') && !body().includes('recommend-symbol-up') && !body().includes('recommend-symbol-down'), lang + ': both retained MiniMax M3 detailed runs must fold into one offline row with dash recommendations');
  one('#modelSearchClear').listeners.click();
  tabs[0].listeners.click();
  checkLunaHaikuHome(true);


  tabs[0].listeners.click();
  one('#modelSearchInput').value='MiniMax M3.1 Flash (Max)';one('#modelSearchInput').listeners.input();
  for (const tab of tabs.slice(0,2)) {
    tab.listeners.click();
    check(countRows()===0,lang+': retired MiniMax Flash must stay out of both current tabs');
  }
  tabs[2].listeners.click();
  check(countRows()===1&&body().includes('MiniMaxM3.1Flash(Max)V2')&&body().includes('MiniMaxM3.1Flash(Max)V1')
    &&body().includes('>84.15<')&&body().includes('>75.03<')&&body().includes('table-variants-trigger')&&!body().includes('MiniMaxM3.1FlashPreview'),
    lang+': offline one-line MiniMax Flash folds both runs and shows both scores');
  check(body().match(/<a class="table-model" href="([^"]+)"/)?.[1]==='view'+(lang==='en'?'.en':'')+'.html?w=MiniMaxM3.1Flash(Max)V2',lang+': MiniMax V2 ranks ahead of V1');
  check(body().includes('Zcode')&&body().includes('MiniMax Code')&&body().includes('recommend-symbol-legacy')
    &&!body().includes('recommend-symbol-down'),lang+': MiniMax folded archive row keeps its environments and uses a dash');
  tabs[3].listeners.click();
  check(countRows()===1&&body().includes('MiniMaxM3.1Flash(Max)V1-TasksAssignedByOpus5')&&body().includes('<tr data-tier="4">')
    &&body().includes('tier-cell-4')&&body().includes('>79.25<')&&body().includes('MiniMax Code')
    &&body().includes('recommend-symbol-legacy')&&!body().includes('recommend-symbol-down')&&!body().includes('MiniMaxM3.1FlashPreview'),
    lang+': offline detailed-spec result keeps its gray Incomplete status, score and environment');
  one('#modelSearchInput').value='MiniMax M3.1 Flash Preview';one('#modelSearchInput').listeners.input();
  for(const index of [0,1]){tabs[index].listeners.click();check(countRows()===0,lang+': retired MiniMax Preview must not match either current tab');}
  for(const [index,id] of [[2,'MiniMaxM3.1FlashPreview(Max)V1'],[3,'MiniMaxM3.1FlashPreview(Max)V1-TasksAssignedByOpus5']]){tabs[index].listeners.click();check(countRows()===1&&body().includes(id)&&!body().includes('recommend-symbol-up')&&!body().includes('recommend-symbol-down'),lang+': each offline tab must retain its matching Preview original with a dash');}
  check(!one('#gridA').innerHTML.includes('MiniMaxM3.1Flash')&&!one('#gridB').innerHTML.includes('MiniMaxM3.1Flash'),
    lang+': archived MiniMax M3.1 Flash results stay out of both current galleries');
  one('#modelSearchInput').value='';one('#modelSearchInput').listeners.input();tabs[0].listeners.click();


  tabs[0].listeners.click();
  one('#modelSearchInput').value='Kimi K3.1 Pro';one('#modelSearchInput').listeners.input();
  for(const [index,id,tier,total] of [[0,"KimiK3.1Pro(Max)V1",3,78.58],[1,"KimiK3.1Pro(Max)V1-TasksAssignedByOpus5",1,'95.00']]){
    tabs[index].listeners.click();
    const html=body(),reason=lang==='zh'?"钱都拿去给AA充值了吗？卖这么贵你家里知道吗？":"Did all the money go toward topping up AA? Does your family know you charge this much?";
    check(countRows()===1&&html.includes(id)&&html.includes('<tr data-tier="'+tier+'">')&&html.includes('tier-cell-'+tier)&&html.includes('>'+total+'<')&&html.includes('Zcode')&&html.includes('261024')&&html.includes(reason),lang+': Kimi K3.1 must show exact score, tier, date, environment and localized author reason');
    check((html.match(/recommend-symbol-down/g)||[]).length===5&&!html.includes('recommend-symbol-up')&&!html.includes('table-variants-trigger')&&html.match(/<a class="table-model" href="([^"]+)"/)?.[1]==='view'+(lang==='en'?'.en':'')+'.html?w='+encodeURIComponent(id),lang+': Kimi K3.1 must remain a separate new family with five red triangles and the matching source link');
    check(!html.includes('score-pill is-high')&&html.includes('2 / 10 / 0.2')&&html.includes('assets/logos/kimi.png'),lang+': both rows show new-family price and logo');
    check(one(index===0?'#gridA':'#gridB').innerHTML.includes(id),lang+': Kimi K3.1 screenshot must be included in its active gallery');
  }
  for(const index of [2,3]){tabs[index].listeners.click();check(countRows()===0,lang+': Kimi K3.1 must not enter either archive tab');}
  one('#modelSearchInput').value='';one('#modelSearchInput').listeners.input();tabs[0].listeners.click();


  tabs[0].listeners.click();one('#modelSearchInput').value='GPT-6.1 Terra';one('#modelSearchInput').listeners.input();
  check(countRows()===1&&body().includes("GPT6.1Terra(Ultra)V1")&&body().includes("GPT6.1Terra(Ultra)V2")&&body().includes('table-variants-trigger'),lang+': Terra one-line V1/V2 must collapse under one row');
  check(body().match(/<a class="table-model" href="([^"]+)"/)?.[1]==='view'+(lang==='en'?'.en':'')+'.html?w='+encodeURIComponent("GPT6.1Terra(Ultra)V1"),lang+': exact tie keeps first Terra run as primary');
  for(const [index,total,tier,triangleCount]of[[0,68.24,3,3],[1,84.75,3,3]]){
    tabs[index].listeners.click();const html=body(),reason=lang==='zh'?'能用':'Usable';
    check(countRows()===1&&html.includes('<tr data-tier="'+tier+'">')&&html.includes('>'+total+'<')&&html.includes('Codex')&&html.includes(reason)&&html.includes('261027'),lang+': Terra score/tier/date/environment/reason');
    check((html.match(/recommend-symbol-up/g)||[]).length===triangleCount&&!html.includes('recommend-symbol-down')&&!html.includes('score-pill is-high'),lang+': Terra triangle/high-badge mismatch at tab '+index+'; expected '+triangleCount+', actual '+(html.match(/recommend-symbol-up/g)||[]).length+', high='+html.includes('score-pill is-high'));
    check(html.includes('2 / 7.5 / 0.1')&&html.includes('assets/logos/openai.png'),lang+': Terra pricing and OpenAI logo');
  }
  for(const index of[2,3]){tabs[index].listeners.click();check(countRows()===0,lang+': Terra must stay out of offline tabs');}
  check(one('#gridA').innerHTML.includes("GPT6.1Terra(Ultra)V1")&&one('#gridA').innerHTML.includes("GPT6.1Terra(Ultra)V2")&&one('#gridB').innerHTML.includes("GPT6.1Terra(Ultra)V1-TasksAssignedByOpus5"),lang+': all three Terra screenshots must be in current galleries');
  one('#modelSearchInput').value='';one('#modelSearchInput').listeners.input();tabs[0].listeners.click();


  tabs[0].listeners.click();one('#modelSearchInput').value='Hy 4 (high)';one('#modelSearchInput').listeners.input();
  for(const [index,id,total,tier]of[[0,"Hy4(high)V1",79.07,3],[1,"Hy4(high)V1-TasksAssignedByOpus5",'97.50',1]]){
    tabs[index].listeners.click();const html=body(),reason=lang==='zh'?'对付用吧':'It will do';
    check(countRows()===1&&html.includes(id)&&html.includes('<tr data-tier="'+tier+'">')&&html.includes('>'+total+'<')&&html.includes('261104')&&html.includes('WorkBuddy')&&html.includes(reason)&&!html.includes('Hy4Preview'),lang+': new Hy4 exact score/tier/date/environment/author reason');
    check((html.match(/recommend-symbol-up/g)||[]).length===2&&!html.includes('recommend-symbol-down')&&!html.includes('score-pill is-high'),lang+': new Hy4 has exactly two green triangles and a neutral score');
    check(html.includes('0.834 / 2.501 / 0.042')&&html.includes('assets/logos/hy.png'),lang+': new Hy4 standard price and Hy logo');
  }
  for(const index of[2,3]){tabs[index].listeners.click();check(countRows()===0,lang+': new Hy4 cannot enter offline tabs');}
  one('#modelSearchInput').value='Hy 4 Preview';one('#modelSearchInput').listeners.input();
  for(const index of[0,1]){tabs[index].listeners.click();check(countRows()===0,lang+': retired Hy4 Preview cannot enter either current tab');}
  for(const [index,primary,alternate]of[[2,'Hy4Preview(high)V2','Hy4Preview(high)V1'],[3,'Hy4Preview(high)V2-TasksAssignedByOpus5','Hy4Preview(high)V1-TasksAssignedByOpus5']]){
    tabs[index].listeners.click();const html=body();check(countRows()===1&&html.includes(primary)&&html.includes(alternate)&&html.includes('table-variants-trigger')&&!html.includes('recommend-symbol-up')&&!html.includes('recommend-symbol-down'),lang+': old Preview pairs remain folded in their matching offline tab with dash recommendations');
    check(html.match(/<a class="table-model" href="([^"]+)"/)?.[1]==='view'+(lang==='en'?'.en':'')+'.html?w='+encodeURIComponent(primary),lang+': Preview archive primary still follows reviewed exact scores');
  }
  check(!one('#gridA').innerHTML.includes('Hy4Preview')&&!one('#gridB').innerHTML.includes('Hy4Preview'),lang+': Preview leaves current galleries');
  one('#modelSearchInput').value='Hy 4 (high)';one('#modelSearchInput').listeners.input();check(one('#gridA').innerHTML.includes("Hy4(high)V1")&&one('#gridB').innerHTML.includes("Hy4(high)V1-TasksAssignedByOpus5"),lang+': both new saved screenshots appear in current galleries');
  one('#modelSearchInput').value='';one('#modelSearchInput').listeners.input();tabs[0].listeners.click();

  one('#modelSearchInput').value='Fable 5.2 (Max)';one('#modelSearchInput').listeners.input();tabs[0].listeners.click();
  check(countRows()===1&&body().includes('137.12')&&body().includes('3h21m·$162.90')&&body().includes('score-trigger'),lang+': Fable5.2 Max has a numeric score');
  for(const index of[1,2,3]){tabs[index].listeners.click();check(countRows()===0,lang+': Fable5.2 Max belongs only to current one-line tab');}
  one('#modelSearchInput').value='';one('#modelSearchInput').listeners.input();tabs[0].listeners.click();

  one('#modelSearchInput').value='Fable 5.2';one('#modelSearchInput').listeners.input();tabs[1].listeners.click();
  {const html=body();check(countRows()===1&&html.includes("Fable5.2(Low)V1-TasksAssignedByOpus5")&&html.includes('<tr data-tier="1">')&&html.includes('>98.50<')&&html.includes('261110')&&html.includes('Claude Code')&&html.includes('20m·$9.0')&&!html.includes('score-pill is-high')&&html.includes('8 / 40 / 0.2')&&(html.match(/recommend-symbol-up/g)||[]).length===5,lang+': Fable5.2 current task row shows exact literal metadata and all five green triangles');}
  for(const index of[2,3]){tabs[index].listeners.click();check(countRows()===0,lang+': Fable5.2 stays out of archive tabs');} tabs[0].listeners.click();check(countRows()===1&&body().includes('Fable5.2(Max)V1')&&body().includes('137.12'),lang+': Fable5.2 family query includes rated Max in current one-line tab');
  one('#modelSearchInput').value='';one('#modelSearchInput').listeners.input();tabs[0].listeners.click();


  // Both languages retain the author's differing A/B reasons and fatal gray tier.
  for(const [term,tabIndex,id,tier,total,direction,count,zh,en,env,logo,price] of [["Hy 4 Flash (high)",2,"Hy4flash(high)V1",3,77.82,"down",3,"弱智一个","An idiot","WorkBuddy","hy","0.07 / 0.281 / 0.003"],["Hy 4 Flash (high)",3,"Hy4flash(high)V1-TasksAssignedByOpus5",4,62.25,"down",3,"这东西放出来毫无意义","There is no point releasing this","WorkBuddy","hy","0.07 / 0.281 / 0.003"],["Qwen 4 Max (xHigh)",0,"Qwen4Max(xhigh)V1",3,84.73,"up",1,"阿里云计费有问题，千万别用","Alibaba Cloud billing has problems. Do not use it","ZCode","qwen","1.5 / 4.5 / 0.075"]]){
   tabs[tabIndex].listeners.click();one('#modelSearchInput').value=term;one('#modelSearchInput').listeners.input();const html=body();
   check(countRows()===1&&html.includes(id)&&html.includes('<tr data-tier="'+tier+'">')&&html.includes('>'+total+'<')&&html.includes('261116')&&html.includes(env)&&html.includes(lang==='zh'?zh:en),lang+': new solar row preserves requested metadata '+id);
   const archived = tabIndex >= 2;
   check(archived ? html.includes('recommend-symbol-legacy') && !html.includes('recommend-symbol-down')
     : (html.match(new RegExp('recommend-symbol-'+direction,'g'))||[]).length===count && !html.includes('recommend-symbol-down'),
     lang + ': recommendation by status ' + id);
   check(html.includes(price)&&html.includes('assets/logos/'+logo+'.png')&&!html.includes('score-pill is-high'),lang+': official price/logo and ordinary numeric badge '+id);
   for (const index of archived ? [0,1] : [2,3]) { tabs[index].listeners.click(); check(countRows()===0,lang+': entry only in the correct tabs '+id); }
  }
  one('#modelSearchInput').value = 'N2.8';
  one('#modelSearchInput').listeners.input();
  tabs[0].listeners.click();
  check(countRows() === 1 && body().includes('data-score-id="' + N28_GOAL + '"') && body().includes('>80.86<')
    && body().includes('>76.60<') && body().includes('>76.35<') && body().includes('table-variants-trigger')
    && body().includes('AVLCode') && (body().match(/recommend-symbol-up/g) || []).length === 3,
    lang + ': N2.8 GOAL leads both previous one-line runs with the same recommendation');
  one('#modelSearchInput').value = 'Grok 4.7';
  one('#modelSearchInput').listeners.input();
  tabs[0].listeners.click();
  check(countRows() === 1 && body().includes(GROK47_V2) && body().includes('>89.26<') && body().includes('>76.69<')
    && body().includes('Grok Build') && body().includes('table-variants-trigger'), lang + ': Grok 4.7 runs are folded under V1');
  one('#modelSearchInput').value = 'Astra';
  one('#modelSearchInput').listeners.input();
  tabs[0].listeners.click();
  check(countRows() === 1 && body().includes(ASTRA63_PERSISTENT_V2) && body().includes('>107.43<')
    && body().includes(ASTRA63_ID) && body().includes('>90.43<') && body().includes('Codex')
    && body().includes(ASTRA63_ULTRA_A) && body().includes('>89.60<') && body().includes('261225')
    && body().includes(ASTRA63_PERSISTENT_A) && body().includes('>86.78<') && body().includes('261225')
    && body().includes(ASTRA63_HIGH_A) && body().includes('>83.74<') && body().includes(ASTRA63_LIGHT_A) && body().includes('>75.44<')
    && body().includes('261212') && body().includes('16 / 60 / 0.8') && (body().match(/recommend-symbol-up/g) || []).length === 5
    && body().includes(lang === 'zh' ? '做任务没问题，别来设计' : 'It can handle assigned tasks. Keep it away from design.'), lang + ': only GPT-6.3 Astra is current');
  tabs[1].listeners.click();
  check(countRows() === 1 && body().includes(ASTRA63_LIGHT_ID) && body().includes('>98.50<') && body().includes('Codex')
    && body().includes('261212') && body().includes('16 / 60 / 0.8') && (body().match(/recommend-symbol-up/g) || []).length === 5
    && body().includes(lang === 'zh' ? '做任务没问题，别来设计' : 'It can handle assigned tasks. Keep it away from design.'), lang + ': Astra Light is the only active Astra task');
  for (const [index, group] of [[2, 'A'], [3, 'B']]) {
    tabs[index].listeners.click();
    const ids = [...RETIRED_ASTRA_IDS].filter(id => SITE.byId(id).group === group);
    check(countRows() === 2 && ids.every(id => body().includes(encodeURIComponent(id)))
      && (body().match(/recommend-symbol-legacy/g) || []).length === 2 && !body().includes(ASTRA63_ID),
      lang + ': both older Astra generations and their efforts are available offline in group ' + group);
  }
  for (const expected of gpt62SolarFixtures) {
    one('#modelSearchInput').value = stripCreationDate(SITE.byId(expected.id).model);
    one('#modelSearchInput').listeners.input();
    const archived = RETIRED_ASTRA_IDS.has(expected.id);
    const tabIndex = (archived ? 2 : 0) + (expected.group === 'A' ? 0 : 1);
    tabs[tabIndex].listeners.click();
    const html = body();
    check(countRows() === 1 && html.includes('data-tier="' + localSite.workTier(localSite.byId(expected.id)) + '"') && (html.includes('>' + EXPECTED_EXACT[expected.id].toFixed(2) + '<'))
      && html.includes(expected.date) && html.includes('Codex') && html.includes(lang === 'zh' ? expected.zh : expected.en), lang + ': GPT-6.2 visible metadata ' + expected.id);
    check((html.match(/recommend-symbol-down/g)||[]).length === (archived ? 0 : 5) && html.includes('recommend-symbol-legacy') === archived
      && html.includes('view' + (lang === 'en' ? '.en' : '') + '.html?w=' + encodeURIComponent(expected.id) + '"'), lang + ': GPT-6.2 status-specific recommendation and model link');
    if (!archived && expected.group === 'B') check(!html.includes('score-pill is-high'), lang + ': both GPT-6.2 detailed-spec scores use neutral badges');
    for (const tab of tabs.filter((_, i) => i !== tabIndex)) {
      tab.listeners.click();
      check(!body().includes('data-score-id="' + expected.id + '"'), lang + ': GPT-6.2 entry belongs to its matching tab');
    }
  }
  for (const expected of claude55HighFixtures) {
    const work = SITE.byId(expected.id);
    one('#modelSearchInput').value = work.model;
    one('#modelSearchInput').listeners.input();
    tabs[2].listeners.click();
    const html = body();
    check(countRows() === 1 && html.includes('data-tier="2"') && html.includes('>' + EXPECTED_EXACT[expected.id].toFixed(2) + '<')
      && html.includes(expected.date) && html.includes('Antigravity') && html.includes(claude55HighRecommendation[lang]), lang + ': Claude 5.5 high visible metadata ' + expected.id);
    check((html.match(/recommend-symbol-up/g) || []).length === 0 && !html.includes('recommend-symbol-down')
      && html.includes('view' + (lang === 'en' ? '.en' : '') + '.html?w=' + encodeURIComponent(expected.id) + '"'), lang + ': archived recommendation and a localized work link');
    check(!html.includes('score-pill is-high'), lang + ': Claude 5.5 neutral score');
    for (const tab of [tabs[0], tabs[1], tabs[3]]) { tab.listeners.click(); check(countRows() === 0, lang + ': both Claude 5.5 high works belong to the offline one-line tab'); }
  }
  one('#modelSearchInput').value = 'MiniMax M4';
  one('#modelSearchInput').listeners.input();
  tabs[0].listeners.click();
  {
    const html = body();
    check(countRows() === 1 && html.includes('data-tier="3"') && html.includes('>84.37<') && html.includes('261204')
      && html.includes('MiniMax Code') && html.includes('0.8 / 3.1 / 0.05') && html.includes(minimaxM4Reason[lang]), lang + ': MiniMax M4 row and full author review');
    check((html.match(/recommend-symbol-down/g) || []).length === 10 && !html.includes('recommend-symbol-up')
      && html.includes('view' + (lang === 'en' ? '.en' : '') + '.html?w=' + encodeURIComponent(MINIMAX_M4_ID) + '"'), lang + ': MiniMax M4 shows all ten red triangles and the localized viewer');
    for (const tab of tabs.slice(1)) { tab.listeners.click(); check(countRows() === 0, lang + ': MiniMax M4 appears only in the active one-line tab'); }
  }
  one('#modelSearchInput').value = 'Gemini 4 Argon (high)';
  one('#modelSearchInput').listeners.input();
  tabs[2].listeners.click();
  {
    const html = body();
    check(countRows() === 1 && html.includes('Gemini4Argon(high)V2') && html.includes('Gemini4Argon(high)V1')
      && html.includes('table-variants-trigger') && html.includes('>88.71<') && html.includes('>81.52<'),
    lang + ': Argon V2 leads its folded One-line group and both show scores');
  }
  for (const expected of gemini4Fixtures) {
    one('#modelSearchInput').value = stripCreationDate(SITE.byId(expected.id).model);
    one('#modelSearchInput').listeners.input();
    const archived = RETIRED_ARGON_MUSE_MIMO_IDS.has(expected.id);
    const tabIndex = (archived ? 2 : 0) + (expected.group === 'B' ? 1 : 0);
    tabs[tabIndex].listeners.click();
    const html = body();
    check(countRows() === 1 && html.includes('data-tier="' + localSite.workTier(localSite.byId(expected.id)) + '"') && (html.includes('>' + EXPECTED_EXACT[expected.id].toFixed(2) + '<'))
      && html.includes(expected.date ?? '261122') && html.includes('Antigravity') && html.includes(gemini4Recommendation[lang]), lang + ': Gemini 4 visible metadata ' + expected.id);
    check((html.match(/recommend-symbol-up/g) || []).length === (archived ? 0 : expected.count) && html.includes('recommend-symbol-legacy') === archived && !html.includes('recommend-symbol-down')
      && html.includes('view' + (lang === 'en' ? '.en' : '') + '.html?w=' + encodeURIComponent(expected.id) + '"'), lang + ': Gemini 4 recommendation and viewer link');
    check(!html.includes('score-pill is-high'), lang + ': Gemini 4 neutral score');
    for (const [index, tab] of tabs.entries()) {
      if (index === tabIndex) continue;
      tab.listeners.click();
      const matched = expected.pair && SITE.pairs().find(pair => pair.a.pair === expected.pair);
      const counterpart = matched && index < 2 ? (index === 0 ? matched.a : matched.b) : null;
      check(counterpart ? countRows() === 1 && body().includes('data-score-id="' + counterpart.id + '"') : countRows() === 0,
        lang + ': Gemini 4 search must show only the matching version in each tab');
    }
  }
  one('#modelSearchInput').value='';one('#modelSearchInput').listeners.input();tabs[0].listeners.click();

  one('#modelSearchInput').value = 'DeepSeek V4.1 Flash 0910';
  one('#modelSearchInput').listeners.input();
  for(const tab of tabs.slice(0,2)){tab.listeners.click();check(countRows()===0&&!body().includes('DeepSeekV4.1Flash0910'),lang+': retired0910 must not enter either active table');}
  for(const [index,id]of [[2,'DeepSeekV4.1Flash0910(Max)V1'],[3,'DeepSeekV4.1Flash0910(Max)V1-TasksAssignedByOpus5']]){
    tabs[index].listeners.click();
    check(countRows()===1&&body().includes(id)&&!body().includes('recommend-symbol-up')&&!body().includes('recommend-symbol-down'),lang+': each offline tab must retain the correct0910 original with a dash');
  }
  check(!one('#gridA').innerHTML.includes('DeepSeekV4.1Flash0910')&&!one('#gridB').innerHTML.includes('DeepSeekV4.1Flash0910'),lang+': retired0910 must stay out of both current galleries');
  one('#modelSearchClear').listeners.click();
  tabs[0].listeners.click();

  const work = localSite.byId('Opus5(Max)V1');
  const tooltip = localSite.scoreTipHtml(work,localSite.scoreFor(work));
  check(tooltip.includes('V4.1') && localSite.scoreCell(work).includes('103.43'), lang + ': reviewed archived Opus tooltip');

  const selectDomestic = checked => {
    one('#tableOriginDomestic').checked = checked;
    one('#tableOriginFilter').listeners.change();
  };
  selectDomestic(true);
  check(one('#tAll').textContent === '97 / 198', lang + ': filtered count includes the one-line benchmark');
  check(body().includes('class="score-trigger score-benchmark" data-score-id="Opus5Ultra-WebGL2"'),
    lang + ': the one-line benchmark remains visible with its gold badge when filtering by origin');
  const domesticTabs = [
    ['A', 12, 27, KIMI32_A, 'ClaudeOpus5.5(high)V1'],
    ['B', 9, 21, KIMI32_B, 'GPT6.2Sol(Max)V1-TasksAssignedByOpus5'],
    ['OfflineA', 26, 50, 'MiniMaxM3.1Flash(Max)V2', 'OmenAlpha(Max)V1'],
    ['OfflineB', 22, 41, 'MiniMaxM3.1Flash(Max)V1-TasksAssignedByOpus5', 'Opus5Ultra-TasksAssignedByOpus5'],
  ];
  for (const [i, [key, shown, total, domestic, excluded]] of domesticTabs.entries()) {
    tabs[i].listeners.click();
    check(countRows() === shown && one('#tableCount'+key).textContent === shown+' / '+total
      && body().includes(domestic) && !body().includes(excluded), lang + ': correct domestic rows in ' + key);
  }
  selectDomestic(false);
  check(countRows() === 41 && tabs[3].attributes['aria-selected'] === 'true', lang + ': restoring all models keeps the selected tab');
  tabs[0].listeners.click();
  buttons[0].onclick();
  const priceDirection = buttons[0].dataset.direction;
  const search = one('#modelSearchInput');
  search.value = 'Claude';
  search.listeners.input();
  selectDomestic(true);
  check(countRows() === 1 && body().includes('Opus5Ultra-WebGL2') && one('#tAll').textContent === '1 / 198',
    lang + ': the benchmark is the only Claude match in the domestic filter');
  search.value = 'Gemini';
  search.listeners.input();
  check(countRows() === 0 && one('#tAll').textContent === '0 / 198', lang + ': the benchmark still follows the name query');
  search.value = 'Claude';
  search.listeners.input();
  selectDomestic(false);
  check(countRows() > 0 && body().includes(OPUS56_A) && search.value === 'Claude'
    && buttons[0].attributes['aria-pressed'] === 'true' && buttons[0].dataset.direction === priceDirection,
    lang + ': switching origin retains the name query and sorts the results');
}
const compareIframeStyle = cssSource.match(/(?:^|\n)[^{}]*\.split>div>iframe[^{}]*\{([^}]*)\}/)?.[1] || '';
for (const [property, value] of [['position', 'absolute'], ['inset', '0'], ['width', '100%'], ['height', '100%']]) {
  check(new RegExp(`(?:^|;)\\s*${property}\\s*:\\s*${value}(?:;|$)`).test(compareIframeStyle), 'Comparison iframes must fill their side containers: ' + property);
}
// Execute comparison-page routing without loading any model iframe or browser.
function simulateCompare(lang, search) {
  const source = read(lang === 'en' ? 'compare.en.html' : 'compare.html');
  function element(tagName = 'div') {
    return { tagName, className: '', dataset: {}, attributes: {}, listeners: {}, children: [], innerHTML: '', textContent: '',
      setAttribute(key, value) { this.attributes[key] = value; },
      addEventListener(key, listener) { this.listeners[key] = listener; },
      appendChild(child) { child.parent = this; this.children.push(child); },
      remove() { if (this.parent) this.parent.children = this.parent.children.filter(child => child !== this); },
      querySelector(selector) { return this.children.find(child => selector.startsWith('.') && child.className.split(' ').includes(selector.slice(1))) || null; } };
  }
  const nodes = new Map(['#split', '#ttl', '#compareContext', '.back', '.lbl.a', '.lbl.b', '#mode', '#reload'].map(selector => [selector, element()]));
  const split = nodes.get('#split');
  for (let i = 0; i < 2; i++) {
    const cell = element(), gate = element(); gate.className = 'gate'; cell.appendChild(gate); split.appendChild(cell);
  }
  nodes.get('.back').href = source.match(/<a class="back" href="([^"]+)"/)?.[1];
  nodes.get('.lbl.a').textContent = source.match(/<span class="lbl a">([^<]*)/)?.[1];
  nodes.get('.lbl.b').textContent = source.match(/<span class="lbl b">([^<]*)/)?.[1];
  const sandbox = { window: {}, location: { search }, URLSearchParams, addEventListener() {},
    document: { documentElement: { lang }, readyState: 'loading', addEventListener() {},
      querySelector: selector => nodes.get(selector), querySelectorAll: () => [], createElement: element } };
  vm.createContext(sandbox);
  for (const file of ['assets/data.js', 'assets/i18n.js', 'assets/site.js']) vm.runInContext(read(file), sandbox, { filename: file });
  sandbox.window.SITE.detect = () => {};
  sandbox.window.SITE.workRisk = () => null;
  const inline = [...source.matchAll(/<script>([\s\S]*?)<\/script>/g)].find(match => match[1].includes('const S=window.SITE'));
  check(Boolean(inline), lang + ': comparison behavior script must exist');
  let notFound = false;
  try { vm.runInContext(inline[1], sandbox, { filename: 'compare-' + lang }); }
  catch (error) { if (error === 0) notFound = true; else throw error; }
  return { nodes, split, notFound, frames: split.children.flatMap(cell => cell.children.filter(child => child.tagName === 'iframe')) };
}
for (const lang of ['zh', 'en']) {
  const home = 'index' + (lang === 'en' ? '.en' : '') + '.html';
  for (const row of lunaHaikuRows) {
    const actual = simulateCompare(lang, '?c=luna-haiku&g=' + row.group);
    check(!actual.notFound && actual.split.dataset.crossGroup === row.group, lang + ': new comparison route must select group ' + row.group);
    check(JSON.stringify(actual.frames.map(frame => frame.src)) === JSON.stringify([row.luna.file, row.haiku.file]), lang + ': cross-model route must load the matching Luna and Haiku originals');
    check(actual.nodes.get('.back').href === home + '#luna-haiku' && actual.nodes.get('.lbl.a').textContent === 'GPT-6 Luna (Max)' && actual.nodes.get('.lbl.b').textContent === 'Claude Haiku 5.5 (Ultracode·Max)', lang + ': cross-model route must expose Max model labels and its own return anchor');
    const brief = lang === 'zh' ? (row.group === 'A' ? '同一句话任务' : '同一份详细文档') : (row.group === 'A' ? 'Same one-line prompt' : 'Same detailed specification');
    check(actual.nodes.get('#compareContext').textContent === brief && actual.frames.every(frame => frame.attributes.title.includes(lang === 'zh' ? (row.group === 'A' ? '一句话' : '详细文档') : (row.group === 'A' ? 'one-line prompt' : 'detailed specification'))), lang + ': both cross-model iframe titles must identify the selected brief');
  }
  for (const pairName of ['hy4', 'hy41flash', 'gemini4carbon', 'gemini4neon', 'gpt6luna', 'haiku55', 'haiku55max', 'gpt61sol', 'gpt62sol', 'gpt63astralight', 'antiyn27', 'antiyn28', 'gemini4helium', 'kimik32flash', 'deepseekv41flash1017', 'deepseekv41flash1017v2', 'deepseekv41flash1214', 'musespark13', 'musespark13v2', 'mimoxpropreview']) {
    const actual = simulateCompare(lang, '?p=' + pairName), pair = SITE.pairs(WORKS).find(pair => pair.a.pair === pairName);
    check(!actual.notFound && !actual.split.dataset.crossGroup && JSON.stringify(actual.frames.map(frame => frame.src)) === JSON.stringify([pair.a.file, pair.b.file]), lang + ': legacy pair route must retain one-line versus detailed-spec originals');
    check(actual.nodes.get('.back').href === home + '#pairs' && actual.nodes.get('.lbl.a').textContent === (lang === 'zh' ? '一句话提示' : 'One-line prompt') && actual.nodes.get('.lbl.b').textContent === (lang === 'zh' ? '详细文档' : 'Detailed specification'), lang + ': legacy pair route must preserve its original labels and return anchor');
  }
  for (const search of ['?c=luna-haiku&g=C&p=gpt6luna', '?c=unknown&g=A&p=haiku55']) {
    const actual = simulateCompare(lang, search);
    check(actual.notFound && actual.frames.length === 0 && actual.split.innerHTML.includes(lang === 'zh' ? '找不到这组对照' : 'Comparison not found'), lang + ': invalid cross-model routes must show an empty state without falling back to a legacy pair');
  }
}
const enSpec = read('spec.en.html');
const visibleNamingSurface = [
  read('assets/data.js'), read('assets/scores.js'), siteSource, i18nSource, zhHome, enHome, zhSpec, enSpec,
  read('view.html'), read('view.en.html'), read('compare.html'), read('compare.en.html'),
].join('\n');
check(!/\((?:max|MAX)\)/.test(visibleNamingSurface), 'Visible reasoning strength must use the exact casing (Max), never (max) or (MAX)');
check(!/(?:Claude |GPT-)[^'"`\n<>]*\(Ultra\)/.test(visibleNamingSurface), 'Visible model names must use Ultracode·xhigh for Claude and Ultra·Max for GPT while old asset IDs remain unchanged');
check(!/Claude Haiku 5\.5 \(Ultracode\)/.test(visibleNamingSurface), 'Visible Haiku names must use Ultracode·xhigh while old Ultracode asset IDs remain unchanged');
const retiredClaudeUltraSurface = visibleNamingSurface + '\n' + cssSource;
for (const stale of ['CLAUDE_ULTRA_RE', 'installClaudeUltra', 'highlightClaudeUltra', 'claude-ultra-effort', 'claude-ultra-tip', 'dynamic workflows']) {
  check(!retiredClaudeUltraSurface.includes(stale), 'The retired Claude Ultra highlight/tooltip implementation and explanation must be removed: ' + stale);
}
check(typeof SITE.modelMatches === 'function', 'SITE.modelMatches must expose the shared model-name search predicate');
check(typeof SITE.personalRecommendationFor === 'function' && typeof SITE.recommendationSymbols === 'function', 'SITE must expose the personal recommendation lookup and colored-symbol renderer');
check(typeof SITE.modelLogoFor === 'function' && typeof SITE.modelCell === 'function', 'SITE must expose shared model-logo rendering');
const expectedModelLogos = {
  [CANONICAL_NAMES[ORCHESTRATOR_A]]: 'gemini',
  '安天澜砥 N2.8 (Max)': 'avlcode',
  '安天澜砥 N2.7 (Max)': 'avlcode',
  'Claude Haiku 5.5 (Ultracode·Max)': 'anthropic',
  'Claude Opus 5 (Ultracode·xhigh)': 'anthropic',
  'GPT-5.6 Sol (Max)': 'openai', 'Gemini 3.7 Flash (high)': 'gemini',
  'Kimi K3 (Max)': 'kimi', 'DeepSeek V4 Pro 0813 (Max)': 'deepseek',
  'Qwen 3.8 Max (Max)': 'qwen', 'GLM 5.3 (Max)': 'glm', 'Hy 4 Preview (high)': 'hy',
  'Grok 4.6 (xHigh)': 'grok', 'Grok 4.7 (xHigh)': 'grok', 'Doubao Seed Evolving 0827 (Max)': 'doubao',
  'LongCat 2.0 (high)': 'longcat', 'MiniMax M3 (high)': 'minimax',
  'MiMo 2.5 Pro (high)': 'mi',
  'Step 5 Preview (high)': 'stepfun',
  'MuseSpark 1.3 Contributor (xHigh)': 'meta',
  'GPT-6 Astra (Ultra·Max)': 'openai',
};
for (const [model, logo] of Object.entries(expectedModelLogos)) {
  const work = { model };
  const path = `assets/logos/${logo}.png`;
  check(SITE.modelLogoFor(work) === path, `${model}: wrong company logo mapping`);
  check(fs.existsSync(asset(path)) && fs.statSync(asset(path)).size > 100, `${model}: normalized company logo is missing`);
  const cell = SITE.modelCell(work);
  check(cell.includes(`src="${path}"`) && cell.includes(`>${model}</span>`), `${model}: table cell must combine logo and model name`);
}
check(SITE.modelLogoFor({ model: 'MiMo 2.5 Pro (high)' }) === 'assets/logos/mi.png', 'MiMo must use the supplied Xiaomi logo');
const expectedRecommendations = {
  "Claude Sonnet 5.6 (Ultracode·Max)": ["up",5,""],
  [HY41_A]: ['down', 3, '弱智一个'],
  [HY41_B]: ['down', 3, '这东西放出来毫无意义'],
  [CARBON_B]: ['up', 3, 'Antigravity太他妈烂了'],
  [NEON_B]: ['up', 3, 'Antigravity太他妈烂了'],
  [ORCHESTRATOR_A]: ["down", 3, "白白浪费了Carbon的token"],
  "Claude Opus 5.6 (Low)": ["up", 5, "15m33s·$3.90"],
  "Claude Opus 5.6 (Ultracode·xhigh)": ["up",5,""],
  "Kimi K3.2 Flash (Max)": ["up", 4, ""],
  '安天澜砥 N2.8 (Max)': ['up', 3, '这个模型有别的用处…'],
  '安天澜砥 N2.7 (Max)': ['up', 3, '这个模型有别的用处…'],
  [ASTRA63_LIGHT_A]: ['up', 5, '做任务没问题，别来设计'],
  'GPT-6.3 Astra (Ultra·Max)': ['up', 5, '做任务没问题，别来设计'],
  'GPT-6.3 Astra (Persistent)': ['up', 5, '做任务没问题，别来设计'],
  [ASTRA63_HIGH_A]: ['up', 5, '做任务没问题，别来设计'],
  'DeepSeek V4.1 Flash 1214 (Max)': ['up', 4, '速度快缓存高；干活慢消耗多'],
  [ASTRA63_ID]: ['up', 5, '做任务没问题，别来设计'],
  [ASTRA63_LIGHT_ID]: ['up', 5, '做任务没问题，别来设计'],
  [MINIMAX_M4_ID]: ['down', 10, minimaxM4Reason.zh],
  ...Object.fromEntries(claude55HighFixtures.map(work => [work.id, ['up', 5, claude55HighRecommendation.zh]])),
  ...Object.fromEntries(gemini4Fixtures.map(work => [work.id, ['up', work.count, gemini4Recommendation.zh]])),
  ...Object.fromEntries(gpt62SolarFixtures.map(work => [work.id, ['down', 5, work.zh]])),
"Hy4flash(high)V1":["down",3,"弱智一个"],
"Hy4flash(high)V1-TasksAssignedByOpus5":["down",3,"这东西放出来毫无意义"],
"Qwen4Max(xhigh)V1":["up",1,"阿里云计费有问题，千万别用"],

  "Claude Fable 5.2 (Max)": ["up",5,"3h21m·$162.90"],
  "Claude Fable 5.2 (Low)": ["up",5,"20m·$9.0"],

  "Hy 4 (high)": ["up",2,"对付用吧"],

  "GPT-6.1 Terra (Ultra·Max)": ["up",3,"能用"],
  "Kimi K3.1 Pro (Max)": ["down",5,"钱都拿去给AA充值了吗？卖这么贵你家里知道吗？"],
  "MiniMax M3.1 Flash (Max)": ["down", 1, ""],
"DeepSeekV4.1Flash1017(Max)V2": [
  "up",
  3,
  "我给过你机会了"
],
"DeepSeekV4.1Flash1017(Max)V2-TasksAssignedByOpus5": [
  "up",
  3,
  "我给过你机会了"
],

  "Claude Haiku 5.5 (Ultracode·Max)": [
    "up",
    5,
    "……"
  ],
  "Claude Haiku 5.5 (Ultracode·xhigh)": [
    "up",
    5,
    "这价格，有问题都是我的问题"
  ],
  "GPT-6 Astra (Medium)": [
    "up",
    3,
    "质量不错，但还是用不起"
  ],
  "GPT-6 Luna (Max)": [
    "up",
    3,
    "便宜是真便宜，仅能完成任务"
  ],
  "Claude Sonnet 5.5 (Max)": [
    "up",
    5,
    "马甲脱了！你到底是谁？"
  ],
  "Claude Opus 5 (Max)": [
    "up",
    5,
    "天下第一(天↑)"
  ],
  "Claude Opus 5.5 (Max)": [
    "up",
    5,
    "109是因为满分只有109"
  ],
  "Claude Fable 5.1 (Max)": [
    "down",
    3,
    "在座的各位都是垃圾"
  ],
  "Claude Opus 5 (Ultracode·xhigh)": [
    "up",
    5,
    "又快、又稳、又贵"
  ],
  "Hy 4 Preview (high)": [
    "down",
    5,
    "绝版测试。已经降智。"
  ],
  "GPT-5.6 Sol (Ultra·Max)": [
    "up",
    4,
    "甩手掌柜"
  ],
  "GPT-5.6 Terra (Ultra·Max)": [
    "up",
    2,
    "感谢那个男人"
  ],
  "GPT-5.6 Luna (Max)": [
    "down",
    1,
    "别浪费token"
  ],
  "Kimi K3 (Max)": [
    "up",
    1,
    "性价比不够"
  ],
  "DeepSeek V4 Pro 0813 (Max)": [
    "down",
    1,
    "梁子要加油啊"
  ],
  "DeepSeek V4 Flash 0731 (Max)": [
    "down",
    3,
    "看看GLM Flash？"
  ],
  "DeepSeek V4.1 Flash 0910 (Max)": [
    "down",
    3,
    "梁子继续加油啊"
  ],
  "Qwen 3.8 Max (Max)": [
    "down",
    1,
    "纯属骗钱"
  ],
  "Qwen 3.8 Flash (xHigh)": [
    "down",
    4,
    "一个任务花了¥20！"
  ],
  "Gemini 3.7 Flash (high)": [
    "up",
    1,
    "你就说快不快吧"
  ],
  "GLM 5.3 Flash (Max)": [
    "up",
    2,
    "真便宜啊"
  ],
  "GLM 5.3 (Max)": [
    "down",
    1,
    "理解在线干活拉胯"
  ],
  "GPT-5.6 Sol (Max)": [
    "up",
    2,
    "好好学学Ultra"
  ],
  "GPT-5.6 Sol (xHigh)": [
    "up",
    1,
    "知道你要干啥吧？"
  ],
  "GPT-5.6 Sol (high)": [
    "down",
    1,
    "你想干啥？"
  ],
  "GPT-5.6 Sol (Medium)": [
    "down",
    2,
    "你想干啥？？"
  ],
  "GPT-5.6 Sol (Light)": [
    "down",
    3,
    "你想干啥？？？"
  ],
  "GPT-5.5 (xHigh)": [
    "down",
    5,
    "你不喜欢Sol？"
  ],
  "LongCat 2.0 (high)": [
    "down",
    3,
    "我外卖到哪了？"
  ],
  "MiniMax M3 (high)": [
    "down",
    3,
    "你还是老实的做视频吧"
  ],
  "MiniMax M3.1 Flash Preview (Max)": [
    "up",
    2,
    "凑什么\"Flash\"的热闹"
  ],
  "GPT-6.1 Sol (Ultra·Max)": [
    "up",
    5,
    "这水平难道不是应该有的吗？"
  ],
  "GPT-6.1 Sol (xHigh)": [
    "up",
    5,
    "这水平难道不是应该有的吗？"
  ],
  "Grok 4.6 (xHigh)": [
    "up",
    1,
    "平庸的中等生"
  ],
  "Grok 4.7 (xHigh)": [
    "up",
    1,
    "平庸的中等生"
  ],
  "Claude Sonnet 5 (Ultracode·xhigh)": [
    "up",
    1,
    "感觉不值得"
  ],
  "Claude Opus 4.8 (Ultracode·xhigh)": [
    "down",
    5,
    "你不喜欢Opus5？"
  ],
  "MiMo 2.5 Pro (high)": [
    "down",
    1,
    "小爱同学…"
  ],
  "MiMo X Pro Preview (Unknown)": [
    "down",
    3,
    "这是反向升级？"
  ],
  "MiMo 2.6 Flash (Unknown)": [
    "up",
    2,
    "也就是那么回事"
  ],
  "MiMo 2.6 Pro (Unknown)": [
    "up",
    2,
    "也就是那么回事"
  ],
  "Step 5 Preview (high)": [
    "down",
    4,
    "慢的离谱，蠢的吓人"
  ],
  "Gemini 3.6 Flash (high)": [
    "down",
    1,
    "你就说快不快吧"
  ],
  "Doubao Seed Evolving 0827 (Max)": [
    "up",
    3,
    "豆包怎么了？现在挺好的"
  ],
  "Gemini 3.1 Pro (high)": [
    "down",
    3,
    "昔日荣光"
  ],
  "Claude Opus 4.8 (Max)": [
    "down",
    5,
    "你不喜欢Opus5？"
  ],
  "MuseSpark 1.3 Contributor (xHigh)": [
    "up",
    1,
    "四舍五入约等于不要钱"
  ],
  "Gemini 3.8 Flash (high)": [
    "up",
    1,
    "更新了版本号错误的问题"
  ],
  "Omen Alpha (Max)": [
    "up",
    1,
    "看起来好像很厉害？"
  ],
  "GPT-6 Astra (Light)": [
    "up",
    3,
    "质量不错，但还是用不起"
  ],
  "Claude Opus 5 (Low)": [
    "up",
    2,
    "不努力完全不是一个东西"
  ],
  "GPT-6 Astra (Ultra·Max)": [
    "mixed",
    5,
    "任何订阅都能用/太费太贵",
    "△△△▽▽",
    1
  ],
  "DeepSeek V4.1 Flash 1017 (Max)": [
    "up",
    3,
    "速度快缓存高；干活慢消耗多。"
  ]
};
const legacyFamilies = new Set([
  'Claude Opus 5', 'Claude Opus 4.8', 'Claude Sonnet 5',
  'GPT-5.6 Sol', 'GPT-5.6 Terra', 'GPT-5.5', 'GPT-5.6 Luna', 'LongCat 2.0', 'MiMo 2.5 Pro',
]);
for (const work of visibleWorks) {
  const modelKey = stripCreationDate(work.model).replace(/ #\d+$/, '');
  const expected = expectedRecommendations[work.id] || expectedRecommendations[modelKey];
  const recommendation = SITE.personalRecommendationFor(work);
  if (legacyFamilies.has(modelKey.replace(/\s+\([^()]*\)$/, ''))) {
    const html = SITE.recommendationSymbols(recommendation);
    check(recommendation?.direction === 'legacy' && recommendation.symbols === '-' && recommendation.count === 0 && recommendation.sortValue === 0, `${work.id}: every effort of a retired family must replace triangles with a dash`);
    check(recommendation.reason === (expected?.[2] || '—') && html.includes('title="老模型都不推荐使用"') && html.replace(/<[^>]+>/g, '') === '-', `${work.id}: retired recommendations must retain their reason and show the requested hover explanation`);
    continue;
  }
  if (!expected) {
    check(recommendation === null, `${work.id}: unlisted model must not receive a personal recommendation`);
    continue;
  }
  check(recommendation.direction === expected[0] && recommendation.count === expected[1] && recommendation.reason === expected[2], `${work.id}: personal recommendation mismatch`);
  check(recommendation.symbols === (expected[3] || (expected[0] === 'up' ? '△' : '▽').repeat(expected[1])) && recommendation.sortValue === (expected[4] ?? (expected[0] === 'up' ? expected[1] : -expected[1])), `${work.id}: recommendation symbols or sort value mismatch`);
}
for (const id of [...Object.values(renamedUltraIds).flat(), ...renamedHaikuIds]) {
  const work = SITE.byId(id), key = stripCreationDate(work.model).replace(/ #\d+$/, '');
  const expected = expectedRecommendations[key], recommendation = SITE.personalRecommendationFor(work);
  check(expected && recommendation?.reason === expected[2], id + ': display-only rename must retain the recommendation reason, including archived works');
  if (SITE.isArchivedWork(work)) check(recommendation.symbols === '-' && recommendation.count === 0 && recommendation.sortValue === 0, id + ': renamed archived works must keep dash recommendations');
}
const astraRecommendationHtml = SITE.recommendationSymbols(SITE.personalRecommendationFor(gpt6Astra));
check(astraRecommendationHtml.includes('recommend-symbol-legacy') && astraRecommendationHtml.replace(/<[^>]+>/g, '') === '-', 'Archived GPT-6 Astra renders the legacy dash');
const searchKimi3 = WORKS.find(w => w.id === 'KimiK3(Max)V3');
check(SITE.modelMatches(searchKimi3, 'kimi k3 max #3'), 'Model search must ignore case, spaces, and display punctuation');
check(SITE.modelMatches(searchKimi3, 'KIMI'), 'Model search must support model-family queries');
check(!SITE.modelMatches(searchKimi3, 'GLM 5.3'), 'Model search must not match unrelated models');
check(SITE.modelMatches(searchKimi3, ''), 'An empty model query must restore every work');
check(typeof SITE.modelGapComparisons === 'function' && typeof SITE.modelGapBlock === 'function' && typeof SITE.modelGapMatches === 'function', 'SITE must expose the curated cross-model comparison API');
const modelGaps = SITE.modelGapComparisons();
check(modelGaps.length === 0, 'Hidden historical model-gap API must omit comparisons with retired Hy4 Preview sides');
const modelGapHtml = modelGaps.map(SITE.modelGapBlock).join('');
check(modelGapHtml === '', 'Retained historical model-gap definitions must render no archived entries');
for(const id of ['Opus5Ultra-WebGL2','Hy4Preview(high)V2','DoubaoSeedEvolving0827(Max)V1','Opus5Ultra-TasksAssignedByOpus5','Hy4Preview(high)V2-TasksAssignedByOpus5','DoubaoSeedEvolving0827(Max)V1-TasksAssignedByOpus5'])check(siteSource.includes(id),id+': hidden historical comparison source must be retained');
check(typeof SITE.effortComparisonWorks === 'function' && typeof SITE.effortDocumentWorks === 'function' && typeof SITE.effortComparisonBlock === 'function' && typeof SITE.effortComparisonMatches === 'function', 'SITE must expose both six-way reasoning-effort comparison APIs');
check(SITE.effortComparisonWorks().length === 0 && SITE.effortDocumentWorks().length === 0 && !SITE.effortComparisonMatches([], ''), 'Archived Sol effort comparisons must stay off the active page');
check(typeof SITE.pairCollection === 'function', 'SITE must expose the collapsible same-model comparison renderer');
const featuredPairs = SITE.displayPairs();
const collapsedPairs = SITE.pairCollection(featuredPairs, false);
check(!collapsedPairs.includes('pair-archive') && (collapsedPairs.match(/class="pair"/g) || []).length === 6, 'All six featured same-model comparisons must render at the same level without a special first card');
check(!read('assets/site.css').includes('.pairs#pairList>.pair:first-child'), 'The first featured comparison must not span both columns');
check((collapsedPairs.match(/pair-score-gain/g) || []).length === 6 && collapsedPairs.includes('pair.scoreGain'), 'All six featured comparisons must disclose the directional detailed-spec score gain');
const collapsedGallery = SITE.tieredGallery(visibleWorks.filter(work => work.group === 'A'), false);
check(collapsedGallery.includes('tier-archive') && !collapsedGallery.includes('<details class="tier-archive" open'), 'Entry previews must keep Tier 0 and Tier 1 visible by default');
check(collapsedGallery.indexOf('tier tier-0') < collapsedGallery.indexOf('tier tier-1') && collapsedGallery.indexOf('tier tier-1') < collapsedGallery.indexOf('<details class="tier-archive"'), 'Tier 0 must precede Tier 1 outside the collapsed archive');
check(SITE.tieredGallery(visibleWorks.filter(work => work.group === 'A'), true).includes('<details class="tier-archive" open'), 'Active model search must expand the remaining preview tiers');
for (const [page, language] of [[zhHome, 'Chinese'], [enHome, 'English']]) {
  check(page.includes('id="modelSearchInput"') && page.includes('id="modelSearchClear"') && page.includes('id="modelSearchStatus"'), `${language} home must include the global model-search controls`);
  check(page.includes('role="search"') && page.includes('aria-live="polite"'), `${language} model search must expose search and live-status semantics`);
  check(page.includes('S.modelMatches') && page.includes('model-search-empty'), `${language} home must filter all rendered work surfaces and show an empty state`);
  const navStart = page.indexOf('<nav class="nav">');
  const navEnd = page.indexOf('</nav>', navStart);
  const searchStart = page.indexOf('id="modelSearch"');
  const heroStart = page.indexOf('<header class="hero">');
  const heroEnd = page.indexOf('</header>', heroStart);
  check(searchStart > navStart && searchStart < navEnd, `${language} model search must live inside the sticky navigation`);
  check(!(searchStart > heroStart && searchStart < heroEnd), `${language} hero must no longer contain the model search`);
  const rulesStart = page.indexOf('class="score-rules"');
  check(!page.includes('effort-caveat') && !page.includes('ULTRA ≠ MAX'), `${language} must remove the Ultra notice box`);
  const modelGapStart = page.indexOf('id="modelGapComparisons"');
  const tableStart = page.indexOf('class="tablewrap"');
  const testNoteStart = page.indexOf('class="table-test-note"');
  check(testNoteStart > rulesStart && testNoteStart < tableStart, `${language} detailed-spec testing note must sit between the score rules and the table`);
  check(modelGapStart > rulesStart && modelGapStart < tableStart && page.includes('id="modelGapList"'), `${language} model-gap section must sit between the score rules and the table`);
  check(page.includes('S.modelGapComparisons') && page.includes('S.modelGapMatches'), `${language} model-gap section must participate in global search filtering`);
  check(page.indexOf('<section id="table"') < page.indexOf('<section id="pairs"'), `${language} total table must appear before the same-model comparison`);
  const effortStart = page.indexOf('id="solEffortComparison"');
  check(effortStart > tableStart && effortStart < page.indexOf('<section id="pairs"') && page.includes('id="solEffortList"') && page.includes('id="solEffortDocumentList"') && (page.match(/class="effort-run-scroll"/g) || []).length === 2, `${language} both six-way reasoning-effort comparisons must sit below the table and remain in single-row scroll frames`);
  check(page.includes('S.effortComparisonWorks') && page.includes('S.effortDocumentWorks') && page.includes('S.effortComparisonMatches') && page.includes('S.effortComparisonBlock'), `${language} both six-way reasoning-effort comparisons must participate in global search filtering`);
}
check(zhHome.includes('Claude Opus 5 (Ultracode·xhigh) ｜ Hy 4 Preview (high) ｜ Doubao Seed Evolving 0827 (Max)') && enHome.includes('Claude Opus 5 (Ultracode·xhigh) ｜ Hy 4 Preview (high) ｜ Doubao Seed Evolving 0827 (Max)'), 'Both languages must title the curated comparison with the three requested models');
for (const page of [zhHome, enHome]) check(page.includes('<details class="model-gap-section" id="modelGapComparisons" aria-labelledby="modelGapTitle" hidden>') && page.includes('<summary class="model-gap-section-head">') && !page.includes("set('#modelGapComparisons'"), 'The retained model-gap comparison must stay hidden from the page and must not be restored by search');
check(zhHome.includes('固定展示两种需求下的 #2 测试') && enHome.includes('shows its #2 run in each prompt format'), 'Both retained curated comparison introductions must disclose the fixed Hy 4 #2 samples without an obsolete higher-score claim');
check(zhHome.includes('同一个 GPT-5.6 Sol，六档推理强度') && enHome.includes('One GPT-5.6 Sol across six reasoning levels'), 'Both languages must title the six-way reasoning-effort comparison');
check(!zhHome.includes('不能用来证明的：模型能力排序') && !zhHome.includes('Claude Fable 5 (Max) 仍没有文档版') && !zhHome.includes('思考档位说明：'), 'Chinese method section must remove the three requested explanatory paragraphs');
check(!enHome.includes('What it cannot demonstrate: an overall ranking of model capability') && !enHome.includes('Claude Fable 5 (Max) still has no specification-based version') && !enHome.includes('Reasoning-level note:'), 'English method section must remove the corresponding three explanatory paragraphs');
check(enHome.includes("works.length===1?'entry':'entries'") && enHome.includes("pairs.length===1?'comparison':'comparisons'"), 'English live search status must use singular nouns for one result');
check(zhHome.includes('<th data-k="model">模型</th><th data-k="testDate">测评日</th><th data-k="tier">梯队</th><th data-k="score" class="n">得分</th>\n      <th data-k="recommendation">推荐(测评日)</th><th>理由</th><th data-k="environment">环境</th><th data-k="tech">渲染</th><th data-k="lines">行数(大小)</th>'), 'Chinese table must use the requested Model, Test Date, Tier, Score, Pick at Test Date, Reason, Environment, Renderer, Lines/Size order');
check(enHome.includes('<th data-k="model">Model</th><th data-k="testDate">Test Date</th><th data-k="tier">Tier</th><th data-k="score" class="n">Score</th>\n      <th data-k="recommendation">Pick (Test Date)</th><th>Reason</th><th data-k="environment">Environment</th><th data-k="tech">Renderer</th><th data-k="lines">Lines (Size)</th>'), 'English table must mirror the requested column order');
for (const page of [zhHome, enHome]) {
  check(!page.includes('data-k="nfeat"') && !page.includes('data-k="weight"'), 'Total table must remove Feature Count and Weight columns');
  check(!page.includes('w.nfeat') && !page.includes("w.weight==='heavy'"), 'Table row renderer must not emit removed Feature Count or Weight cells');
  check(page.includes('S.tableDisplayRows(tableScope(') && page.includes('S.recommendationSymbols(w.personal)'), 'Table rows must collapse numbered reruns while rendering colored family-level personal recommendations');
  check(page.includes('S.modelCell(w)') && page.includes('S.codeSizeCell(w)') && !page.includes('>运行 →</a>') && !page.includes('>Run →</a>'), 'Model names must open entries and replace the old Action column');
  check(page.includes('S.recommendationSymbols(w.personal)') && !page.includes("w.personal.direction==='up'?'👍':'👎'"), 'Recommendation cells must use the normalized colored triangle renderer instead of thumb emoji');
}

check(zhHome.includes("0:'T0',1:'T1',2:'T2',3:'T3'"), 'Chinese table must use T0–T3 while preserving other tier labels');
for (const page of [zhHome,enHome]) {
  const table = page.slice(page.indexOf('<table id="tbl">'),page.indexOf('</table>',page.indexOf('<table id="tbl">'))+8);
  check(!/data-k="(?:bytes|group)"/.test(table) && table.includes('data-k="lines"'), 'Lines and size must share one sortable column while Brief stays hidden');
  check((page.match(/role="tab"/g)||[]).length === 4 && page.includes('role="tablist"') && page.includes('role="tabpanel"'), 'Both pages must expose four active/offline prompt-format tabs and their table panel');
  check((table.match(/<th[ >]/g)||[]).length === 10, 'Revised table must have ten columns');
  check(table.indexOf('data-k="lines"') < table.indexOf('data-price-sort') && table.indexOf('data-k="environment"') < table.indexOf('data-price-sort'), 'Price must be the final column');
  check(table.includes(') $/M</th>'), 'Both price headings must visibly include the dollar symbol');
  check((table.match(/data-price-sort=/g)||[]).length === 3, 'Each price component must be independently sortable');
  check(page.includes('colspan="10"') && page.includes('S.esc(w.testDate') && page.includes('S.priceCell(w)') && page.includes('assets/prices.js'), 'Rows, date column, empty state and price script must be synchronized');
  check(page.includes('button.dataset.priceSort') && page.includes('tbl(searchTableWorks())'), 'Price sorting must preserve active model search');
  check(page.includes('2026-09-03') && page.includes('2026-09-05') && page.includes('$20 / $75 / $2') && page.includes('$0.90 / $4.47 / $0.18') && page.includes('OpenRouter'), 'Price notes must disclose the general date, Astra price/date, Doubao estimate, and OpenRouter exception');
  for (const match of page.matchAll(/<script>([\s\S]*?)<\/script>/g)) new vm.Script(match[1]);
}

check(zhHome.includes('其余暂时留空') && enHome.includes('all others remain blank for now'), 'Both table introductions must explain the intentionally partial recommendation list');
check(siteSource.includes('Fast, reliable, and expensive') && siteSource.includes('Understanding is online; execution falls flat'), 'Personal recommendation reasons must include English translations');
check(cssSource.includes('--good:#84dfa0') && cssSource.includes('.table-personal-rec .recommend-symbol-up{color:var(--good)!important}') && cssSource.includes('.table-personal-rec .recommend-symbol-down{color:var(--bad)!important}'), 'Every recommendation triangle must use a defined and enforced positive or negative color');
check(!zhHome.includes('唯一的变量就是需求形式') && !enHome.includes('only variable between the two groups'), 'Home copy must not claim all 21 pairs differ only by brief format');
check(zhHome.includes('文档版提升最大的 6 组') && zhHome.includes('详细文档</span> − <span style="color:var(--A)">一句话') && enHome.includes('The 6 Largest Detailed-Spec Gains') && enHome.includes('detailed specification</span> − <span style="color:var(--A)">one-line prompt'), 'Both pair introductions must explain the directional top-six selection');
check(zhHome.includes('不能单凭筛选后的六组证明因果') && enHome.includes('not causal proof on their own'), 'Both pair introductions must disclose the selected-case evidence limit');
check(!zhHome.includes('14 组严格对照') && !enHome.includes('14 strict pairs'), 'Paired statistics must not be described as uniformly strict controls');
check([zhHome,enHome].every(s => s.includes('V4.1') && s.includes('log₂(1 + S/5)') && s.includes('DE442s')), 'Publish both V4.1 rubrics');
check(zhHome.includes('基础 100 分') && zhHome.includes('共同基础分上限为 106') && zhHome.includes('哈雷彗星仍单独计 3 分'), 'Chinese scoring rules must explain the 100+3+3 structure and separate Halley score');
check(enHome.includes('100 points plus up to 3') && enHome.includes('the shared base is capped at 106') && enHome.includes('Halley’s Comet remains a separate 3-point item'), 'English scoring rules must explain the 100+3+3 structure and separate Halley score');
for(const [page,label]of[[zhHome,'回到首页 cognitiveboundary.cc'],[enHome,'Back to homepage: cognitiveboundary.cc']])check(page.includes('<a href="https://cognitiveboundary.cc/">'+label+'</a>')&&page.includes('mailto:4833675@gmail.com')&&(page.match(/class="footer-egg"/g)||[]).length===2,'Footer adds the parent homepage while retaining email and both pendulum links');
check(zhHome.includes('id="aAll">37') && enHome.includes('id="aAll">37') && zhHome.includes('id="bAll">22') && enHome.includes('id="bAll">22') && zhHome.includes('id="tAll">198') && enHome.includes('id="tAll">198'), 'Both home pages must publish 37/22 active counts and 198 retained entries before JavaScript runs');
check(zhHome.includes('一句话组 37 件和文档组 22 件') && enHome.includes('prefer the 19 paired results over treating the 37 rated one-line and 22 rated detailed-spec works'), 'Both full summaries must use the current paired and group counts');
check(zhHome.includes('19 组同模型') && enHome.includes('19 same-model') && ["50.94 / 70","62.24 / 70","31.50 / 36","33.56 / 36"].every(value => zhHome.includes(value) && enHome.includes(value)), 'Both home pages must publish all four independently calculated V3 17-pair statistics');
check(zhHome.includes('照题面实现和正确修正均认可') && enHome.includes('faithful and corrected implementations count') && [zhHome,enHome].every(s=>s.includes('V5.0') && s.includes('2061') && s.includes('spec-scores.js')), 'Both languages publish the task-compliance rule and Halley exception');
check(!zhHome.includes('没有显示稳定提升') && !zhHome.includes('没有显示出稳定提升') && !enHome.includes('no stable lift'), 'The revised sample summaries must not retain a stale claim that execution failed to improve after the corrected task-attribution review');
check(zhHome.includes('标杆按相同公式计分') && enHome.includes('benchmark uses the same formula'), 'Benchmark competes in both locales');
check(zhHome.includes('仅 Claude Opus 5 (Ultracode·xhigh) 经单独确认标为') && enHome.includes('Only Claude Opus 5 (Ultracode·xhigh) has been separately designated') && i18nSource.includes("'benchmark.recommend': '含标杆 · 重点推荐'") && i18nSource.includes("'benchmark.recommend': 'Includes benchmarks · Recommended'"), 'Both languages must present Claude Opus 5 (Ultracode·xhigh) as the only benchmark');
check(zhHome.includes('悬停可查看证据评分与分项') && enHome.includes('hover to view the Evidence Score and breakdown'), 'Both home pages must explain that benchmark scores are available on hover');
check(zhHome.includes('130 分及以上') && enHome.includes('T0 starts at 130') && !zhHome.includes('96，显示为绿色') && !enHome.includes('turn green at 96'), 'Localized tier rules and neutral scores');
for (const work of WORKS) {
  const id = work.id;
  const score = SITE.scoreFor(work);
  const cell = SITE.scoreCell(work);
  const visibleText = cell.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  const tip = SITE.scoreTipHtml(work, score);
  const badgeClasses = cell.match(/class="([^"]*)"/)?.[1] || '';
  const tipHeadClasses = tip.match(/class="score-tip-head([^"]*)"/)?.[1] || '';
  if (work.group === 'B') check(tip.includes('V5.0') && tip.includes('score-tip-grid'), id + ': reviewed spec breakdown');
  check(visibleText.endsWith(score.exact.toFixed(2)), id + ': numeric badge with two decimals');
  const hasHigh = classes => /(?:^|\s)is-high(?:\s|$)/.test(classes);
  check(!hasHigh(badgeClasses) && !hasHigh(tipHeadClasses), id + ': neutral badge and tooltip');
  check(badgeClasses.includes('score-benchmark') === score.reference && tipHeadClasses.includes('is-reference') === score.reference, `${id}: only benchmark scores must retain the gold badge and tooltip classes`);
  if (!score.reference) continue;
  check(work.group === 'A' && SITE.isVisibleWork(work) && !SITE.isArchivedWork(work) && score.reference, `${id}: the one-line benchmark must remain current and retain reference status`);
  check(createHash('sha256').update(fs.readFileSync(asset(work.file))).digest('hex') === 'acaf9c08619c82288e53206bec6ec539c09a57cdfff7d3f10627938e1d82ba7c', `${id}: the original benchmark source must remain unchanged`);
  check(cell.includes('⚑') && cell.includes('<button') && cell.includes('score-trigger') && cell.includes('data-score-id'), `${id}: benchmark score cell must remain a gold flag button with a tooltip trigger`);
  check(visibleText.includes('102.12'), `${id}: benchmark score cell must render the numeric score directly`);
  check(tip.includes(`${score.total}`) && tip.includes('score-tip-grid') && tip.includes('is-reference'), `${id}: benchmark tooltip must expose its score and breakdown`);
}
for (const [points, tier] of [[84.99,3],[85,2],[93,2],[94.99,2],[95,1],[98,1],[99.99,1],[100,0]])
  check(SITE.specTier(points) === tier, 'V5.0 threshold ' + points);
for (const [points, tier] of [[85,3], [85.001,2], [EXPECTED_EXACT['Opus5Ultra-WebGL2'] + .001,1], [129.999,1], [130,0]]) {
  check(SITE.oneLineTier(points) === tier, 'One-line threshold at ' + points);
}
for (const id of ['GPT5.6SolUltra-WebGL2']) {
  const work = SITE.byId(id);
  const score = SITE.scoreFor(work);
  const cell = SITE.scoreCell(work);
  check(!SCORES[id].reference && cell.includes('96.16') && !cell.includes('⚑'), id + ': retired former benchmark score');
}
const kimi2ScoreCell = SITE.scoreCell(SITE.byId('KimiK3(Max)V2'));
check(kimi2ScoreCell.includes('80.46'), 'Archived Kimi is scored');
check(i18nSource.includes("'score.referenceAria': '{name}，标杆，证据评分 {score} 分，查看分项得分'") && i18nSource.includes("'score.referenceAria': '{name}, benchmark, Evidence Score {score}. View score breakdown.'"), 'Benchmark tooltip triggers must expose their scores to assistive technology in both languages');
check(!siteSource.includes("pair.featuredScoreNote', { a:"), 'Featured comparison must not expose the benchmark score');
check(zhSpec.includes('Claude Opus 5 (Ultracode·xhigh)') && enSpec.includes('Claude Opus 5 (Ultracode·xhigh)'), 'Specification author must be labeled Claude Opus 5 (Ultracode·xhigh) in both languages');
check(!zhSpec.includes('Claude Opus 5 (Max)') && !enSpec.includes('Claude Opus 5 (Max)'), 'Specification author must not be mislabeled as Claude Opus 5 (Max)');
for (const stale of ['Flash 用时', 'Pro 仅用', 'Flash 折算', 'Flash 执行', 'Flash Token', 'Flash 最终', 'Flash/Pro']) {
  check(!zhHome.includes(stale), `Chinese static copy still uses bare model shorthand: ${stale}`);
}
for (const stale of ['Flash took', 'Pro took', 'Flash effective', 'Flash elapsed', 'Flash token', 'Flash final', 'Flash/Pro']) {
  check(!enHome.includes(stale), `English static copy still uses bare model shorthand: ${stale}`);
}
for (const page of [zhHome, enHome]) check(!page.includes('DeepSeek V4 Pro (Max)'), 'Static home copy must not mention the retired DeepSeek V4 Pro name');
check((zhHome.match(/class="cost-token-case cost-plan-case"/g) || []).length === 1 && (enHome.match(/class="cost-token-case cost-plan-case"/g) || []).length === 1, 'Both languages must include exactly one GLM Coding Lite vs Claude Pro allowance case');
check(zhHome.includes('整整一周额度') && zhHome.includes('一个 5 小时额度内') && zhHome.includes('¥118') && zhHome.includes('$20'), 'Chinese cost case must preserve the supplied plan prices and allowance record');
check(enHome.includes('the full weekly allowance') && enHome.includes('within one five-hour window') && enHome.includes('¥118') && enHome.includes('$20'), 'English cost case must preserve the supplied plan prices and allowance record');
for (const page of [zhHome, enHome]) {
  check(page.includes('view' + (page === enHome ? '.en' : '') + '.html?w=GLM5.3Flash(Max)V1-TasksAssignedByOpus5') && page.includes('view' + (page === enHome ? '.en' : '') + '.html?w=Opus5Ultra-TasksAssignedByOpus5'), 'The new allowance case must link both detailed-spec works');
  check(!page.includes('同一份文档，少用 Token 也未必更省') && !page.includes('Less Token use does not necessarily mean lower cost'), 'The removed DeepSeek Flash/Pro cost case must stay absent');
}
for (const sourceText of [read('assets/data.js'), read('assets/scores.js'), i18nSource, siteSource, zhHome, enHome]) check(!sourceText.includes('Fable5Max') && !sourceText.includes('Fable_5_Max') && !sourceText.includes('Claude Fable 5 (Max)'), 'Retired Claude Fable 5 references must be removed while Claude Fable 5.1 remains');

const stats = SITE.scoreStats();
close(stats.maxima.coverage + stats.maxima.execution, 106, 'Score maxima');
check(stats.maxima.coverage === 70 && stats.maxima.execution === 36 && stats.maxima.total === 106, 'Max definition must be 70 coverage + 36 execution = 106, including both three-point bonuses');
check(stats.maxima.final === null, 'One-line scores are uncapped');
check(stats.pairedSummary.n === 19, 'Paired statistics must use 19 active pairs');
close(stats.pairedSummary.coverage.a, 50.93894736842106, 'Paired a coverage mean');
close(stats.pairedSummary.coverage.b, 62.24315789473684, 'Paired b coverage mean');
check(JSON.stringify(stats.pairedSummary.coverage.outcomes) === JSON.stringify({"improve": 16, "tie": 1, "decline": 2}), 'coverage paired outcomes must match the independent evidence');
close(stats.pairedSummary.execution.a, 31.499122807017546, 'Paired a execution mean');
close(stats.pairedSummary.execution.b, 33.5561403508772, 'Paired b execution mean');
check(JSON.stringify(stats.pairedSummary.execution.outcomes) === JSON.stringify({"improve": 15, "tie": 0, "decline": 4}), 'execution paired outcomes must match the independent evidence');
close(stats.pairedSummary.exact.a, 86.58580606982184, 'Paired a exact mean');
close(stats.pairedSummary.exact.b, 91.8157894736842, 'Paired b exact mean');
check(JSON.stringify(stats.pairedSummary.exact.outcomes) === JSON.stringify({"improve": 13, "tie": 0, "decline": 6}), 'exact paired outcomes must match the independent evidence');

const EXPECTED_WHOLE_GROUP = {
  "all": {
    "a": [
      37,
      51.89918918918917,
      32.3382882882883,
      92.0312126410252
    ],
    "b": [
      22,
      61.87181818181818,
      33.68030303030304,
      91.36363636363636
    ]
  },
  "withoutReferences": {
    "a": [
      36,
      51.563055555555536,
      32.23657407407408,
      91.75101082647943
    ],
    "b": [
      22,
      61.87181818181818,
      33.68030303030304,
      91.36363636363636
    ]
  },
  "withoutTier4": {
    "a": [
      36,
      52.03361111111109,
      32.63888888888889,
      92.55484156276174
    ],
    "b": [
      20,
      62.330999999999996,
      34.108333333333334,
      93.4625
    ]
  },
  "withoutReferencesOrTier4": {
    "a": [
      35,
      51.69171428571427,
      32.54285714285715,
      92.2815948084214
    ],
    "b": [
      20,
      62.330999999999996,
      34.108333333333334,
      93.4625
    ]
  }
};

for (const [label, groups] of Object.entries(EXPECTED_WHOLE_GROUP)) {
  for (const side of ['a', 'b']) {
    const [n, coverage, execution, exact] = groups[side];
    check(stats.wholeGroup[label][side].n === n, `${label}.${side}.n must be ${n}`);
    close(stats.wholeGroup[label][side].coverage, coverage, `${label}.${side}.coverage`);
    close(stats.wholeGroup[label][side].execution, execution, `${label}.${side}.execution`);
    close(stats.wholeGroup[label][side].exact, exact, `${label}.${side}.exact`);
  }
}

// Tiers are a property of the full, folded board, independent of filters.
for (const [group, quotas, archived] of [['A', [3,6,8,9,1]], ['B', [1,12,3,4,1]], ['B', [0,5,10,18,8], true], ['A', [2,4,9,32,3], true]]) {
  const entries = SITE.tableScope(WORKS, group, archived ? 'offline' : 'active');
  const rows = SITE.tableDisplayRows(entries, 'tier', 1, 'zh');
  const tiers = quotas.flatMap((count, tier) => Array(count).fill(tier));
  check(JSON.stringify(rows.map(w => w.tier)) === JSON.stringify(tiers), group + ': tier quotas');
  for (const [i, row] of rows.entries()) {
    if (i && row.tier !== 4) check(EXPECTED_EXACT[rows[i-1].id] >= EXPECTED_EXACT[row.id], group + ': exact order across tiers');
    check(SITE.tableRows([row], 'tier', 1, 'zh')[0].tier === tiers[i], row.id + ': stable tier');
  }
  if (group === 'A') {
    const reference = 'Opus5Ultra-WebGL2';
    check(rows.filter(w => w.id === reference && w.tier === 2).length === 1, 'Benchmark appears once at T2');
    for (const w of entries) {
      const exact = EXPECTED_EXACT[w.id];
      const tier = SCORES[w.id].fatal ? 4 : exact >= 130 ? 0 : exact > EXPECTED_EXACT[reference] ? 1 : exact > 85 ? 2 : 3;
      check(SITE.workTier(w) === tier, w.id + ': score threshold includes folded runs');
    }
  }
}
const rubric = context.window.SOLAR_V41;
check(rubric.zh.length === 25 && rubric.en.length === 25 && rubric.groups.length === 15, 'Localized capability catalog');
check(rubric.groups.flat().sort((a,b)=>a-b).every((k,i)=>k===i+1) && rubric.groups.flat().length === 25, 'Unique capability groups');
const archiveA = archivedWorks.filter(w => w.group === 'A');
check(archiveA.length === 80 && archiveA.filter(w => rubric.samples[w.id].error === null).length === 21, 'Archived one-line review coverage');
for (const [id, sample] of Object.entries(rubric.samples)) {
  if (sample.error === null) {
    const work = SITE.byId(id), score = SITE.scoreFor(work);
    check(SITE.isArchivedWork(work) && work.group === 'A' && score.precision === 0 && SITE.scoreTipHtml(work, score).includes('score.unsupported'), id + ': unavailable ephemeris gives no precision bonus');
  } else check(Number.isFinite(sample.error) && sample.error >= 0, id + ': relative position error');
  for (const [key, level] of Object.entries(sample.levels))
    check(rubric.groups.flat().includes(Number(key)) && [1,3,5].includes(level), id + ': verified capability levels');
}

const rows = visibleWorks.map(work => {
  const score = SITE.scoreFor(work);
  const coverage = score.parts.features + score.parts.orbit + score.parts.moons + score.parts.moonBonus + score.parts.cometBonus + score.parts.independence + score.parts.halley;
  const execution = score.parts.correctness + score.parts.interaction;
  return { group: work.group, tier: SITE.workTier(work), id: work.id, final: score.total, exact: score.exact.toFixed(2), coverage: coverage.toFixed(2), execution: execution.toFixed(2), fatal: score.fatal || '—', reference: score.reference ? 'yes' : '' };
}).sort((a, b) => a.group.localeCompare(b.group) || b.final - a.final || a.id.localeCompare(b.id));

console.log('\nEvidence Score V4.1 / V5.0 — final score table');
console.table(rows);
const p = stats.pairedSummary;
console.log(`Paired means (n=${p.n}): coverage A ${p.coverage.a.toFixed(4)} /70, B ${p.coverage.b.toFixed(4)} /70, delta ${(p.coverage.b - p.coverage.a).toFixed(4)}`);
console.log(`Paired means (n=${p.n}): execution A ${p.execution.a.toFixed(4)} /36, B ${p.execution.b.toFixed(4)} /36, delta ${(p.execution.b - p.execution.a).toFixed(4)}`);
console.log(`Outcomes: final ${p.exact.outcomes.improve}/${p.exact.outcomes.tie}/${p.exact.outcomes.decline} improve/tie/decline; coverage ${p.coverage.outcomes.improve}/${p.coverage.outcomes.tie}/${p.coverage.outcomes.decline}; execution ${p.execution.outcomes.improve}/${p.execution.outcomes.tie}/${p.execution.outcomes.decline}`);
console.log(`Mean exact score: A ${p.exact.a.toFixed(4)}, B ${p.exact.b.toFixed(4)}, delta ${(p.exact.b - p.exact.a).toFixed(4)}`);
console.log('\nWhole-group sensitivity (coverage / execution / exact)');
for (const [label, groups] of Object.entries(stats.wholeGroup)) {
  const format = group => `n=${group.n} ${group.coverage.toFixed(2)} / ${group.execution.toFixed(2)} / ${group.exact.toFixed(2)}`;
  console.log(`${label}: A ${format(groups.a)}; B ${format(groups.b)}`);
}
console.log('Sensitivity identifiers: references = ' + referenceIds.join(', '));
console.log('Sensitivity identifiers: Tier 4 = ' + visibleWorks.filter(w => SITE.workTier(w) === 4).map(w => w.id).join(', '));
console.log(`\nScore validation passed: ${WORKS.length} score records, ${visibleWorks.length} visible works, V4.1 / V5.0, canonical metadata, Tier 0, pairs, sensitivity, evidence max=106, uncapped one-line totals.`);
