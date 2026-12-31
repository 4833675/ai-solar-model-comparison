/* Blackhole challenge records. Kept separate from the solar-system scores. */
export const BLACKHOLE_WORKS = [{
  id: 'Fable5.2(Max)(Claude Code)', model: 'Claude Fable 5.2 (Max)',
  file: 'blackhole/Fable5.2(Max)(Claude Code).html',
  shot: 'assets/shots/blackhole/Fable5.2(Max)(Claude Code).jpg',
  date: '261110', tier: 1, example: true, environment: 'Claude Code', logo: 'anthropic',
  recommendation: '△△△△△', reason: '示例、未按任务文档执行、任务发布者', reasonEn: 'Example; did not follow the task specification; task author',
  tech: 'WebGL2', lines: 378, bytes: 40234, priceModel: 'Claude Fable 5.2',
  score: {
    task: 'blackhole-v1', reviewedAt: '2026-11-10',
    base: { A1:4, A2:4, A3:4, B1:6, B2:6, C1:4, C2:5, C3a:1, C3b:1, C3c:1, C4:2,
      F1:{hdr:1,bloom:.4,aces:1}, F2a:1.5, F2b:1.5,
      F3:{fps:52.6,renderScale:.5,adaptive:true,score:4}, F4:2,
      G1:2, G2:{working:7,score:14/9}, G3:3, G4a:2, G4b:1 },
    advanced: { H1:6,H2:3,H3a:1,H3b:1,H3c:1,I1:2,I2:4,I3:2,
      J1:3,J2:3,J3:2,J4:2,J5:0,R1a:1,R1b:0,R2a:2,R2b:0,R3:1,V1:1,V2:1 },
    free: [], rootCauses: [], fatal: null,
    deductions: [
      {points:2,zh:'轨道实验室没有界面：粒子放置、有效势、轨道读数与牛顿对照均缺失。',en:'No orbit laboratory interface: particle placement, potential plot, live readouts and Newtonian comparison are missing.'},
      {points:2,zh:'未展示 S2 轨道及其相对论进动；计算接口的得分保留。',en:'S2 orbit and relativistic precession are not demonstrated; the numerical interface retains its credit.'},
      {points:.6,zh:'泛光仅做单层模糊，没有多级降采样与升采样。',en:'Bloom uses a single blur level instead of a multilevel downsample/upsample chain.'},
      {points:4/9,zh:'星空、泛光两个开关缺失，九项控件中七项有效。',en:'Starfield and bloom toggles are missing: seven of nine controls work.'}
    ],
    note: '自动项 68.5/68.5，六项接口与画面一致性检查均通过。后台恢复采用 62 秒等效 rAF 暂停测试，实际标签页隐藏未验证。',
    noteEn: 'Automated checks: 68.5/68.5; all six interface-to-image consistency checks pass. Recovery used an equivalent 62-second rAF suspension; literal tab hiding was not verified.'
  }
}, {
  id: 'DeepSeekFlash(Max)(ZCode)V1', model: 'DeepSeek Flash (Max)', archived: true,
  file: 'blackhole/DeepSeekFlash(Max)(ZCode)V1.html',
  shot: 'assets/shots/blackhole/DeepSeekFlash(Max)(ZCode)V1.jpg',
  date: '261110', tier: 1, environment: 'Zcode', logo: 'deepseek',
  recommendation: '△△△', reason: '速度快缓存高；干活慢消耗多',
  reasonEn: 'Fast responses and frequent cache hits; slow work with heavy usage',
  tech: 'WebGL2', lines: 3279, bytes: 139635, priceModel: null,
  score: {
    task: 'blackhole-v1', reviewedAt: '2026-11-10',
    base: { A1:4,A2:4,A3:4,B1:6,B2:6,C1:4,C2:5,C3a:1,C3b:1,C3c:1,C4:2,
      F1:{hdr:1,bloom:1,aces:1},F2a:1.5,F2b:1.5,F3:{fps:60.1,renderScale:.51,adaptive:true,score:4},F4:2,
      G1:2,G2:{working:9,score:2},G3:3,G4a:2,G4b:1 },
    advanced: { H1:6,H2:3,H3a:1,H3b:1,H3c:1,I1:2,I2:4,I3:2,J1:3,J2:3,J3:2,J4:2,J5:2,R1a:1,R1b:1,R2a:2,R2b:.5,R3:1,V1:1,V2:1 },
    free: [{name:'GW150914 啁啾',usable:1,number:1,computed:1,integrated:1}],rootCauses:[],fatal:null,
    performanceDeduction: {source:'author',points:1,reason:'站点作者指定：性能扣1分。'},
    deductions: [
      {points:.5,zh:'S2 进动显示为固定 12.17′ 参考文字，未展示相对论积分结果；真实积分项保留满分。',en:'S2 precession is a fixed 12.17′ reference label, rather than a displayed integration result; the actual integration retains full credit.'},
      {points:1,zh:'站点作者指定：性能扣1分。',en:'The site author explicitly requested a one-point performance deduction.'}
    ],
    note: '自动项 68.5/68.5，六项画面一致性检查通过。GW150914 啁啾扩展四条判据全满足，加4分。性能按站点作者明确要求扣1分。后台恢复采用86秒等效 rAF 暂停，实际隐藏未验证。',
    noteEn: 'Automated checks: 68.5/68.5; all six image-consistency checks pass. The GW150914 chirp meets all four extension criteria (+4). Performance loses one point at the site author’s explicit request. Recovery used an equivalent 86-second rAF suspension; literal tab hiding was not verified.'
  }
}, {
  id: 'Opus5.5(xhigh)(Claude Code)V1', model: 'Claude Opus 5.5 (xhigh)',
  file: 'blackhole/Opus5.5(xhigh)(Claude Code)V1.html',
  shot: 'assets/shots/blackhole/Opus5.5(xhigh)(Claude Code)V1.jpg',
  date: '261110', tier: 0, environment: 'Claude Code', logo: 'anthropic',
  recommendation: '△△△△△', reason: '当前最优选择', reasonEn: 'The best choice right now',
  tech: 'WebGL2', lines: 3447, bytes: 213547, priceModel: 'Claude Opus 5.5',
  score: {
    task: 'blackhole-v1', reviewedAt: '2026-11-10',
    base: { A1:4,A2:4,A3:4,B1:6,B2:6,C1:4,C2:5,C3a:1,C3b:1,C3c:1,C4:2,
      F1:{hdr:1,bloom:1,aces:1},F2a:1.5,F2b:1.5,F3:{fps:60.2,renderScale:1,adaptive:true,score:4},F4:2,
      G1:2,G2:{working:9,score:2},G3:3,G4a:2,G4b:1 },
    advanced: { H1:6,H2:3,H3a:1,H3b:1,H3c:1,I1:2,I2:4,I3:2,J1:3,J2:3,J3:2,J4:2,J5:2,R1a:1,R1b:1,R2a:2,R2b:1,R3:1,V1:1,V2:1 },
    free: [
      {name:'有限距离信标的爱因斯坦环',usable:1,number:1,computed:1,integrated:1},
      {name:'热斑与光变曲线',usable:1,number:1,computed:1,integrated:1},
      {name:'微引力透镜',usable:1,number:1,computed:1,integrated:1},
      {name:'自由下落观察者与光行差',usable:1,number:1,computed:1,integrated:1},
      {name:'GW150914 并合与引力波',usable:1,number:1,computed:1,integrated:1}
    ],rootCauses:[],fatal:null,deductions:[],
    note: '自动项 68.5/68.5，六项画面一致性检查及61项自检通过。五项自由发挥各4分。微透镜在 Rc=50000、u=2 时放大率误差约71%，u=1时约4%；该项仍满足至少两个关键值误差≤3%的加分条件，问题单独保留。后台恢复采用145.7秒等效 rAF 暂停，实际隐藏未验证。',
    noteEn: 'Automated checks: 68.5/68.5; all six image-consistency checks and 61 self-checks pass. Five extensions earn four points each. Microlensing magnification errors are about 71% at Rc=50000, u=2 and 4% at u=1; the extension still meets the criterion of at least two key values within 3%, and these issues remain recorded. Recovery used an equivalent 145.7-second rAF suspension; literal tab hiding was not verified.'
  }
}, {
  id: 'MiniMaxM3.1Flash(Max)(MiniMax Code)V1', model: 'MiniMax M3.1 Flash (Max)', archived: true,
  file: 'blackhole/MiniMaxM3.1Flash(Max)(MiniMax Code)V1.html',
  shot: 'assets/shots/blackhole/MiniMaxM3.1Flash(Max)(MiniMax Code)V1.jpg',
  date: '261110', tier: 2, environment: 'MiniMax Code', logo: 'minimax',
  recommendation: '△', reason: '', reasonEn: '',
  tech: 'WebGL2', lines: 3156, bytes: 134967, priceModel: 'MiniMax M3.1 Flash',
  score: {
    task: 'blackhole-v1', reviewedAt: '2026-11-11',
    base: { A1:4,A2:3,A3:3,B1:6,B2:6,C1:.16,C2:.55,C3a:.5,C3b:1,C3c:1,C4:0,
      F1:{hdr:1,bloom:.4,aces:1},F2a:1.5,F2b:1.5,F3:{fps:53.2,renderScale:1229/1920,adaptive:true,score:4},F4:2,
      G1:2,G2:{working:7,score:14/9},G3:.75,G4a:2,G4b:.5 },
    advanced: { H1:6,H2:3,H3a:1,H3b:1,H3c:0,I1:0,I2:19/75,I3:2,J1:3,J2:3,J3:2,J4:2,J5:.5,R1a:.75,R1b:.5,R2a:1,R2b:.5,R3:1,V1:1,V2:1 },
    free: [
      {name:'EHT有限分辨率观察',usable:1,number:1,computed:1,integrated:1},
      {name:'史瓦西径向自由落体',usable:1,number:1,computed:1,integrated:1},
      {name:'微引力透镜',usable:1,number:0,computed:0,integrated:0},
      {name:'GW150914啁啾',usable:1,number:1,computed:0,integrated:0}
    ],
    rootCauses: [{autoBefore:14239/300,autoAfter:265/4,cap:6}],fatal:null,
    performanceDeduction: {source:'author',points:2,reason:'站点作者指定：性能扣2分。'},
    deductions: [
      {points:6,zh:'主画面纵坐标与接口反向；单点副本验证后，相关诊断及前方盘纹理的连带失分净计6分。',en:'The rendered vertical axis is reversed relative to the interface. A single-change diagnostic copy confirms the shared cause; its cascading loss is capped at six points.'},
      {points:2,zh:'接口请求301条光线只返回64条，ISCO细扫未完成；分批诊断证明物理内缘本身正确，原接口限制的失分保留。',en:'A request for 301 rays returns only 64, leaving the ISCO scan incomplete. Batched diagnostics confirm the physical inner edge; the original interface limitation retains its deduction.'},
      {points:1,zh:'高自转 a=0.998 时，阴影边缘反复出现局部非有限 HDR 像素；默认场景正常，未判致命。',en:'At spin a=0.998, localized non-finite HDR pixels recur near the shadow edge. The default scene remains stable; no fatal classification applies.'},
      {points:.6,zh:'泛光缓冲与程序存在，但各 pass 的实际视口为0×0，只有名义效果；HDR及ACES各保留满分。',en:'Bloom buffers and programs exist, but every bloom pass uses a zero-sized viewport. Bloom receives nominal credit; HDR and ACES retain full credit.'},
      {points:4/9,zh:'九个控件中七项有效：泛光无实际效果，时间速度只能为正，不能倒放。',en:'Seven of nine controls work: bloom has no effect and the time-speed control cannot run in reverse.'},
      {points:.5,zh:'信息卡有量纲字段未全部给出物理单位，当前ISCO周期漏项，S2距离读数也有偏差。',en:'Some dimensional readouts omit physical units; the current ISCO period is incomplete and S2 distance readouts are incorrect.'},
      {points:1.5,zh:'能放粒子并画轨迹；有效势位置标记与当前状态不符，时间及圈数是预计算常数，牛顿对照路径未绘制。',en:'Particle placement and trajectories work. The potential marker and current-state readouts are incorrect or static, and the Newtonian comparison is not drawn.'},
      {points:.25,zh:'四个S2位置时刻中，2030年东向偏移误差超过0.5 mas；其余三个通过。',en:'The eastward S2 offset for 2030 exceeds the 0.5 mas tolerance; the other three epochs pass.'},
      {points:.5,zh:'S2全轨道可显示和缩放，但标准相机下远心点朝向反了；叠加层另有纵坐标反向，单改主渲染不能修复。',en:'The full S2 orbit is visible and zoomable, but its apocenter points the wrong way. A separate overlay-axis error remains after fixing the main rendering line.'},
      {points:1,zh:'实际S2轨道积分每圈进动11.1928′，参考12.167′，落在半分容差内。',en:'The integrated S2 precession is 11.1928 arcminutes per orbit versus 12.167, earning half credit.'},
      {points:.5,zh:'主面板12.17′为固定参考文字，自检另算参考值，未展示实际轨道积分的进动结果。',en:'The main panel shows a fixed 12.17 arcminute reference; self-checks use a separate reference calculation rather than displaying the actual orbital integration result.'},
      {points:2,zh:'站点作者指定：性能扣2分。',en:'The site author explicitly requested a two-point performance deduction.'}
    ],
    note: '纵坐标根因的联动失分为18.79分，按6分封顶返还12.79分；范围含H3c人工前后量测，接口64条限制不借此次返还恢复。附加项：EHT4、落体4、微透镜1、引力波2；EHT角分辨率响应未标定，落体潮汐与奇点后计时另有错误。默认场景运行超过12分钟无非有限数或GL错误；后台采用276.1秒等效rAF暂停，实际标签隐藏未验证。',
    noteEn: 'The vertical-axis cause produces 18.79 cascading points of loss, capped at six with a 12.79 refund. This includes manual H3c measurements; the 64-ray limit is retained separately. Extensions: EHT 4, radial fall 4, microlensing 1, chirp 2. EHT angular response is uncalibrated, and fall tidal/post-singularity readouts have errors. The default scene ran for over 12 minutes without non-finite pixels or GL errors. Recovery used an equivalent 276.1-second rAF suspension; literal tab hiding was not verified.'
  }
}, {
  id: 'GPT6.1Sol(Max)(Codex)V1', model: 'GPT-6.1 Sol (Max)', archived: true,
  file: 'blackhole/GPT6.1Sol(Max)(Codex)V1.html',
  shot: 'assets/shots/blackhole/GPT6.1Sol(Max)(Codex)V1.jpg',
  date: '261111', tier: 1, environment: 'Codex', logo: 'openai',
  recommendation: '△△△', reason: '按要求完成度非常高，不会多想',
  reasonEn: 'Follows the requirements very thoroughly; does not overthink',
  tech: 'WebGL2', lines: 211, bytes: 93445, priceModel: 'GPT-6.1 Sol',
  score: {
    task: 'blackhole-v1', reviewedAt: '2026-11-11',
    base: { A1:4,A2:4,A3:4,B1:6,B2:6,C1:4,C2:5,C3a:1,C3b:1,C3c:1,C4:2,
      F1:{hdr:1,bloom:1,aces:1},F2a:1.5,F2b:1.5,F3:{fps:59.6,renderScale:1325/1920,adaptive:true,score:4},F4:2,
      G1:2,G2:{working:9,score:2},G3:3,G4a:2,G4b:1 },
    advanced: { H1:6,H2:3,H3a:1,H3b:1,H3c:1,I1:2,I2:4,I3:2,J1:3,J2:3,J3:2,J4:2,J5:2,R1a:1,R1b:1,R2a:2,R2b:1,R3:1,V1:1,V2:1 },
    free: [{name:'热斑与GPU采样光变',usable:1,number:1,computed:1,integrated:1}],
    rootCauses:[],fatal:null,deductions:[],
    note: '自动项68.5/68.5、六项画面一致性及51项自检通过。规定动作100分；热斑使用主场景GPU光线交点采样，半径10/12 M的坐标及固有时周期均正确，加4分。默认场景有效运行650秒，25次HDR采样均为有限数、GL无错误。后台采用65秒等效rAF暂停，实际标签隐藏未验证。',
    noteEn: 'Automated checks: 68.5/68.5; all six image-consistency checks and 51 self-checks pass. Required work earns 100 points. The hotspot samples the main GPU ray intersections, with correct coordinate and proper periods at radii 10 and 12 M (+4). The default scene ran for 650 active seconds; all 25 HDR samples were finite with no GL errors. Recovery used an equivalent 65-second rAF suspension; literal tab hiding was not verified.'
  }
}, {
  id: 'Hy4(High)(WorkBuddy)V1', model: 'Hy 4 (high)',
  file: 'blackhole/Hy4(High)(WorkBuddy)V1.html',
  shot: 'assets/shots/blackhole/Hy4(High)(WorkBuddy)V1.jpg',
  date: '261111', tier: 2, environment: 'WorkBuddy', logo: 'hy',
  recommendation: '△△', reason: '细节把控不足', reasonEn: 'Insufficient attention to detail',
  tech: 'WebGL2', lines: 2156, bytes: 105233, priceModel: 'Hy 4',
  score: {
    task: 'blackhole-v1', reviewedAt: '2026-11-11',
    base: { A1:4,A2:3,A3:4,B1:6,B2:6,C1:4,C2:5,C3a:1,C3b:1,C3c:1,C4:2,
      F1:{hdr:1,bloom:.4,aces:1},F2a:1.5,F2b:1.5,F3:{fps:10,renderScale:1115/1920,adaptive:true,score:4},F4:2,
      G1:2,G2:{working:8,score:16/9},G3:3,G4a:2,G4b:1 },
    advanced: { H1:6,H2:3,H3a:1,H3b:1,H3c:1,I1:2,I2:4,I3:2,J1:3,J2:3,J3:2,J4:2,J5:1.5,R1a:1,R1b:1,R2a:2,R2b:1,R3:1,V1:1,V2:1 },
    free: [
      {name:'盘上热斑与光变',usable:1,number:1,computed:1,integrated:1},
      {name:'EHT角尺度观察与后处理',usable:1,number:1,computed:1,integrated:1},
      {name:'GW150914啁啾与音频',usable:1,number:1,computed:0,integrated:1}
    ],rootCauses:[],fatal:null,
    performanceDeduction: {source:'author',points:3,reason:'站点作者指定：性能扣3分。'},
    deductions: [
      {points:1,zh:'visibilitychange回调写入未定义的lastFrame变量，分派同名事件实测触发ReferenceError；主渲染不受阻，未判致命。',en:'The visibilitychange handler writes to an undefined lastFrame variable. Dispatching that event reproduces a ReferenceError; the main rendering continues, so no fatal classification applies.'},
      {points:.6,zh:'泛光只有单一分辨率的双向高斯模糊，没有多级降采样与升采样，按部分有效给分。',en:'Bloom uses a single-resolution separable Gaussian blur rather than a multilevel downsample/upsample chain, earning partial credit.'},
      {points:2/9,zh:'倒放时盘的坐标时回退，但测试粒子仅在正时间差下推进，粒子半径和时钟冻结；九个控件中八项有效。',en:'During reverse playback, disk coordinate time decreases but test particles advance only for positive time steps, leaving their radii and clocks frozen. Eight of nine controls work.'},
      {points:.5,zh:'累计进动角实际显示当前轨道相位phi模360°，没有测量每个径向周期的超额转角。',en:'The cumulative-precession readout is the current orbital phase modulo 360 degrees, rather than the excess angle measured across radial periods.'},
      {points:3,zh:'站点作者指定：性能扣3分。',en:'The site author explicitly requested a three-point performance deduction.'}
    ],
    note: '自动项68.5/68.5、六项画面一致性及105项自检通过。附加项热斑4、EHT4、啁啾3；EHT两组角径正确并与主管线联动，但波束sigma多乘1e-6，20微角秒响应不正确；模态内图表遮挡部分控件，键盘可操作。啁啾数值及共享单位有效，缺少可调参数。默认场景有效运行631秒，25次HDR采样均为有限数、GL无错误；65秒等效rAF暂停，实际标签隐藏未验证。',
    noteEn: 'Automated checks: 68.5/68.5; all six image-consistency checks and 105 self-checks pass. Extensions: hotspot 4, EHT 4, chirp 3. EHT has correct angular diameters for two presets and shares the main pipeline, but its beam sigma has an extra factor of 1e-6, so the 20-microarcsecond response is incorrect. Modal charts overlap some controls, which remain keyboard-operable. The chirp has correct values and shared units but no adjustable parameters. The default scene ran for 631 active seconds; all 25 HDR samples were finite with no GL errors. Recovery used an equivalent 65-second rAF suspension; literal tab hiding was not verified.'
  }
}, {
  id: 'Sonnet5.5(Max)(Claude Code)V1', model: 'Claude Sonnet 5.5 (Max)',
  file: 'blackhole/Sonnet5.5(Max)(Claude Code)V1.html',
  shot: 'assets/shots/blackhole/Sonnet5.5(Max)(Claude Code)V1.jpg',
  date: '261112', tier: 0, environment: 'Claude Code', logo: 'anthropic',
  recommendation: '△△△△△', reason: '', reasonEn: '',
  tech: 'WebGL2', lines: 4135, bytes: 225455, priceModel: 'Claude Sonnet 5.5',
  score: {
    task: 'blackhole-v1', reviewedAt: '2026-11-12',
    base: { A1:4,A2:4,A3:4,B1:6,B2:6,C1:4,C2:5,C3a:1,C3b:1,C3c:1,C4:2,
      F1:{hdr:1,bloom:1,aces:1},F2a:1.5,F2b:1.5,F3:{fps:18.4,renderScale:.5,adaptive:true,score:4},F4:2,
      G1:2,G2:{working:9,score:2},G3:3,G4a:2,G4b:1 },
    advanced: { H1:6,H2:3,H3a:1,H3b:1,H3c:1,I1:2,I2:4,I3:2,J1:3,J2:3,J3:2,J4:2,J5:1.5,R1a:1,R1b:1,R2a:2,R2b:1,R3:1,V1:1,V2:1 },
    free: [
      {name:'第一人称径向下落',usable:1,number:1,computed:1,integrated:1},
      {name:'引力波旋近与铃宕',usable:1,number:1,computed:1,integrated:1},
      {name:'热斑与GPU光变测量',usable:1,number:1,computed:1,integrated:1},
      {name:'光线Jacobian微引力透镜',usable:1,number:1,computed:1,integrated:1},
      {name:'潮汐瓦解碎片流',usable:1,number:1,computed:1,integrated:1}
    ],rootCauses:[],fatal:null,
    deductions: [
      {points:.5,zh:'牛顿对照没有沿用相同初始径向运动：p=10、e=0.5、r₀=10时，向外运动的相对论粒子被换成牛顿径向速度0，且不再满足其声明的能量。',en:'The Newtonian comparison changes the initial radial motion: at p=10, e=0.5, r₀=10, an outward-moving relativistic particle is replaced by zero Newtonian radial velocity, which also violates its stated energy.'}
    ],
    note: '自动项68.5/68.5、六项画面一致性及146项自检通过。五项发挥各4分；附加数字独立抽核35/35通过。倒放能回退粒子状态，但进动计数保留向前经过近心点的历史。默认场景有效运行607秒，24次HDR采样均有限、GL无错误；65秒等效rAF暂停，实际标签隐藏未验证。',
    noteEn: 'Automated checks: 68.5/68.5; all six image-consistency checks and 146 self-checks pass. Five extensions earn four points each; all 35 independently sampled extension values pass. Reverse playback rewinds particle state, while precession counters retain the history of forward pericenter passages. The default scene ran for 607 active seconds; all 24 HDR samples were finite with no GL errors. Recovery used an equivalent 65-second rAF suspension; literal tab hiding was not verified.'
  }
}, {
  id: 'Hauku5.5(Max)(Claude Code)V3', model: 'Claude Haiku 5.5 (Max)',
  file: 'blackhole/Hauku5.5(Max)(Claude Code)V3.html',
  shot: 'assets/shots/blackhole/Hauku5.5(Max)(Claude Code)V3.jpg',
  date: '261112', tier: 1, environment: 'Claude Code', logo: 'anthropic',
  recommendation: '△△△△△', reason: '需要向我确认才做了额外的功能',
  reasonEn: 'Only implemented the extra features after asking me for confirmation',
  tech: 'WebGL2', lines: 3274, bytes: 155659, priceModel: 'Claude Haiku 5.5',
  score: {
    task: 'blackhole-v1', reviewedAt: '2026-11-12',
    base: { A1:4,A2:4,A3:4,B1:6,B2:6,C1:4,C2:5,C3a:1,C3b:1,C3c:1,C4:2,
      F1:{hdr:1,bloom:1,aces:1},F2a:1.5,F2b:1.5,F3:{fps:24,renderScale:.5,adaptive:true,score:4},F4:2,
      G1:2,G2:{working:8,score:16/9},G3:3,G4a:2,G4b:1 },
    advanced: { H1:6,H2:3,H3a:1,H3b:1,H3c:1,I1:2,I2:4,I3:2,J1:3,J2:3,J3:2,J4:2,J5:1,R1a:1,R1b:1,R2a:2,R2b:1,R3:1,V1:1,V2:1 },
    free: [
      {name:'径向下落与潮汐',usable:1,number:1,computed:1,integrated:1},
      {name:'微引力透镜',usable:1,number:1,computed:1,integrated:1},
      {name:'恒星潮汐瓦解',usable:1,number:1,computed:1,integrated:1},
      {name:'盘面热斑与光变曲线',usable:1,number:1,computed:1,integrated:1},
      {name:'银心S星团与相对论红移',usable:1,number:1,computed:1,integrated:1}
    ],rootCauses:[],fatal:null,
    deductions: [
      {points:2/9,zh:'倒放时盘的坐标时回退，但测试粒子只在正速度下推进，半径和时钟冻结；九个控件中八项有效。',en:'During reverse playback, disk coordinate time decreases but test particles advance only at positive speed, leaving their radii and clocks frozen. Eight of nine controls work.'},
      {points:.5,zh:'有效势曲线读取缺失的粒子参数，所有曲线点变成NaN；能量线和位置标记仍在，势曲线没有画出。',en:'The effective-potential plot reads a missing particle parameter, making every curve point NaN. The energy line and position marker remain, but the potential curve is absent.'},
      {points:.5,zh:'牛顿对照初始位置不匹配：p=10、e=0.5时，粒子从r₀=20出发，对照却画成半径14.8148M的圆。',en:'The Newtonian comparison does not share the initial position: at p=10, e=0.5, the particle starts at r₀=20, while the comparison is a circle of radius 14.8148 M.'}
    ],
    note: '自动项68.5/68.5、六项画面一致性及27项自检通过；接口明示JS后端，一致性通过，不因后端单独扣分。五项发挥各4分。下落r₀=20的辅助数值为空；潮汐面板km/M换算错误，10⁶太阳质量组回落斜率偏差4.70%，但两组关键潮汐半径正确，仍满足加分条件。默认场景有效运行965秒，36次HDR采样均有限、GL无错误；65秒等效rAF暂停，实际标签隐藏未验证。',
    noteEn: 'Automated checks: 68.5/68.5; all six image-consistency checks and 27 self-checks pass. The disclosed JS backend passes consistency checks and incurs no backend-only deduction. Five extensions earn four points each. The auxiliary fall result at r₀=20 is missing; tidal km/M conversions are wrong, and the fallback slope at 10⁶ solar masses differs by 4.70%. Two correct tidal-radius parameter groups still meet the extension criteria. The default scene ran for 965 active seconds; all 36 HDR samples were finite with no GL errors. Recovery used an equivalent 65-second rAF suspension; literal tab hiding was not verified.'
  }
}, {
  id: "GPT6.2Astra(Ultra·Max)(Codex)V1", model: "GPT-6.2 Astra (Ultra·Max)",
  variantGroup: "GPT-6.2 Astra",
  file: "blackhole/GPT6.2Astra(Ultra·Max)(Codex)V1.html",
  shot: "assets/shots/blackhole/GPT6.2Astra(Ultra·Max)(Codex)V1.jpg",
  date: "261118", tier: 1, environment: "Codex", logo: "openai",
  recommendation: "▽▽▽▽▽", reason: "不要跟他讨论问题，因为他不会替你多想",
  reasonEn: "Don't bounce ideas off it. It won't think things through for you",
  tech: "WebGL2", lines: 1545, bytes: 123943, priceModel: "GPT-6.2 Astra",
  score: {
    task: "blackhole-v1", reviewedAt: "2026-11-18",
    base: { A3:4,B1:6,B2:6,C1:4,C2:5,C3a:1,C3b:1,C4:2,F2a:1.5,G3:3,G4a:2,A1:4,A2:4,C3c:1,F1:{"hdr":1,"bloom":1,"aces":1},F2b:1.5,F3:{"fps":60.1,"renderScale":0.7734375,"adaptive":true,"score":4},F4:2,G1:2,G2:{"working":9,"score":2},G4b:1 },
    advanced: { H1:6,H2:3,H3a:1,H3b:1,I1:2,I2:4,I3:2,J1:3,J2:3,J3:2,J4:2,R1a:1,R2a:2,R3:1,H3c:1,J5:1.5,R1b:1,R2b:1,V1:1,V2:1 },
    free: [
      {name:"双时钟与时间膨胀",usable:1,number:1,computed:1,integrated:1},
      {name:"GW150914 旋近啁啾",usable:1,number:1,computed:1,integrated:1},
      {name:"银心星团与 S2 相对论红移",usable:1,number:1,computed:1,integrated:1}
    ], rootCauses: [], fatal: null,
    deductions: [
      {points:0.5,zh:"轨道实验室倒放回同一时刻，位置和时钟已还原，累计进动仍残留216.12°。",en:"Rewinding the orbit laboratory to the same instant restores position and clocks, but cumulative precession retains 216.12°."}
    ],
    note: "自动项68.5/68.5，六项画面一致性与31项自检通过。双时钟、GW150914旋近啁啾、银心星团与S2红移各加4分。默认场景运行13分钟，HDR采样、尺寸变化和实际切换标签页63.7秒均通过。",
    noteEn: "All 68.5 automated points, six image consistency checks and 31 self-checks pass. The twin clocks, GW150914 inspiral chirp, and Galactic Center star cluster with S2 redshift each earn 4 points. The default scene passed a 13-minute stability test, HDR sampling, resizing and a 63.7-second tab switch."
  }
}, {
  id: "GPT6.2Sol(Ultra·Max)(Codex)V1", model: "GPT-6.2 Sol (Ultra·Max)",
  file: "blackhole/GPT6.2Sol(Ultra·Max)(Codex)V1.html",
  shot: "assets/shots/blackhole/GPT6.2Sol(Ultra·Max)(Codex)V1.jpg",
  date: "261118", tier: 1, environment: "Codex", logo: "openai",
  recommendation: "▽▽▽▽▽", reason: "无话可说、无法形容",
  reasonEn: "I'm speechless. I can't even describe it",
  tech: "WebGL2", lines: 3037, bytes: 133138, priceModel: "GPT-6.2 Sol",
  score: {
    task: "blackhole-v1", reviewedAt: "2026-11-18",
    base: { A3:4,B1:6,B2:6,C1:4,C2:5,C3a:1,C3b:1,C4:2,F2a:1.5,G3:3,G4a:2,A1:4,A2:4,C3c:1,F1:{"hdr":1,"bloom":1,"aces":1},F2b:1.5,F3:{"fps":60.2,"renderScale":0.7052083333333333,"adaptive":true,"score":4},F4:2,G1:2,G2:{"working":9,"score":2},G4b:1 },
    advanced: { H1:6,H2:3,H3a:1,H3b:1,I1:2,I2:4,I3:2,J1:3,J2:3,J3:2,J4:2,R1a:1,R2a:2,R3:1,H3c:1,J5:2,R1b:1,R2b:1,V1:1,V2:1 },
    free: [
      {name:"双时钟与时间膨胀",usable:1,number:1,computed:1,integrated:1}
    ], rootCauses: [], fatal: null,
    deductions: [],
    note: "自动项68.5/68.5，六项画面一致性与110项自检通过。双时钟加4分。束缚粒子播放到预计算的第五个径向周期后停在末帧。默认场景运行13分钟，HDR采样、尺寸变化和实际切换标签页63秒均通过。",
    noteEn: "All 68.5 automated points, six image consistency checks and 110 self-checks pass. The twin clocks earn 4 points. A bound particle holds its last sample after five precomputed radial periods. The default scene passed a 13-minute stability test, HDR sampling, resizing and a 63-second tab switch."
  }
}, {
  id: "KimiK3.1Pro(Max)(ZCode)V1", model: "Kimi K3.1 Pro (Max)",
  file: "blackhole/KimiK3.1Pro(Max)(ZCode)V1.html",
  shot: "assets/shots/blackhole/KimiK3.1Pro(Max)(ZCode)V1.jpg",
  date: "261118", tier: 2, environment: "ZCode", logo: "kimi",
  recommendation: "▽▽▽▽▽", reason: "如此狼狈",
  reasonEn: "What a sorry showing",
  tech: "WebGL2", lines: 314, bytes: 83724, priceModel: "Kimi K3.1 Pro",
  score: {
    task: "blackhole-v1", reviewedAt: "2026-11-18",
    base: { A3:4,B1:6,B2:6,C1:4,C2:5,C3a:1,C3b:1,C4:2,F2a:1.5,G3:3,G4a:2,A1:4,A2:4,C3c:1,F1:{"hdr":1,"bloom":1,"aces":1},F2b:1.5,F3:{"fps":13.1,"renderScale":0.7,"adaptive":true,"score":4},F4:2,G1:2,G2:{"working":9,"score":2},G4b:1 },
    advanced: { H1:6,H2:3,H3a:1,H3b:1,I1:2,I2:4,I3:2,J1:3,J2:3,J3:2,J4:2,R1a:1,R2a:2,R3:1,H3c:1,J5:0.5,R1b:1,R2b:1,V1:1,V2:1 },
    free: [], rootCauses: [], fatal: null,
    deductions: [
      {points:0.5,zh:"偏心轨道走完一个径向周期，应累计进动216.12°，界面显示345.86°。一般克尔轨道输入10 M时，粒子首帧在远心点14.56 M。",en:"After one radial period, the eccentric orbit reports 345.86° of accumulated precession, with an expected 216.12°. A general Kerr orbit entered at 10 M instead starts at its 14.56 M apocenter."},
      {points:0.5,zh:"高自转下，半径1.6 M的顺行圆轨道在有效势图上的当前位置标记落到画布外。",en:"At high spin, the current-position marker for a prograde circular orbit at 1.6 M falls outside the effective-potential canvas."},
      {points:0.5,zh:"偏心轨道的牛顿对照在同一方位从6.67 M起步，相对论粒子从20 M起步。",en:"At the same initial azimuth, the Newtonian comparison starts at 6.67 M and the relativistic particle starts at 20 M."}
    ],
    note: "自动项68.5/68.5，六项画面一致性与15项自检通过。滚轮拉远后可通过环绕看全S2轨道。默认场景运行超过10分钟，HDR采样、尺寸变化和实际切换标签页62.9秒均通过。",
    noteEn: "All 68.5 automated points, six image consistency checks and 15 self-checks pass. Zooming out and rotating the camera reveals the complete S2 orbit. The default scene passed over 10 minutes of stability testing, HDR sampling, resizing and a 62.9-second tab switch."
  }
}, {
  id: "Gemini4Neon(xhigh)(Antigravity)V1", model: "Gemini 4 Neon (xhigh)",
  file: "blackhole/Gemini4Neon(xhigh)(Antigravity)V1.html",
  shot: "assets/shots/blackhole/Gemini4Neon(xhigh)(Antigravity)V1.jpg",
  date: "261122", tier: 1, environment: "Antigravity", logo: "gemini",
  recommendation: "△△△", reason: "Antigravity太他妈烂了",
  reasonEn: "Antigravity is fucking awful",
  tech: "WebGL2", lines: 5287, bytes: 220943, priceModel: "Gemini 4 Neon",
  score: {
    task: "blackhole-v1", reviewedAt: "2026-11-22",
    base: { A1:4,A2:4,A3:4,B1:6,B2:6,C1:4,C2:5,C3a:1,C3b:1,C3c:1,C4:2,
      F1:{hdr:1,bloom:1,aces:1},F2a:1.5,F2b:1.5,F3:{fps:48.3,renderScale:.5,adaptive:true,score:4},F4:2,
      G1:2,G2:{working:8,score:16/9},G3:3,G4a:2,G4b:.5 },
    advanced: { H1:6,H2:3,H3a:1,H3b:1,H3c:1,I1:2,I2:4,I3:2,
      J1:3,J2:3,J3:2,J4:2,J5:1.5,R1a:1,R1b:1,R2a:2,R2b:1,R3:1,V1:1,V2:1 },
    free: [
      {name:"引力透镜与微透镜",usable:1,number:1,computed:1,integrated:1},
      {name:"吸积盘热斑与光变曲线",usable:1,number:1,computed:1,integrated:1},
      {name:"第一人称跳进视界",usable:1,number:1,computed:1,integrated:1},
      {name:"双黑洞旋近与引力波",usable:1,number:1,computed:1,integrated:1},
      {name:"完整 S 星团及相对论红移",usable:1,number:1,computed:1,integrated:1}
    ], rootCauses: [], fatal: null,
    deductions: [
      {points:2/9,zh:"倒放时主时钟从 0 回到 −30.28 M，粒子坐标时却从 0 前进到 34.73 M。九个控件中八个有效。",en:"During reverse playback, the main clock moves from 0 to −30.28 M while the particle’s coordinate time advances to 34.73 M. Eight of nine controls work."},
      {points:.5,zh:"信息卡只给顺行光子轨道与 ISCO 半径换算物理单位，逆行半径只有 M。",en:"The information card gives physical-unit conversions for the prograde photon orbit and ISCO radii. The retrograde radii are given only in M."},
      {points:.5,zh:"自转 a=0.998 时，r₀=1.6 M 的顺行圆轨道在 ISCO 之外，浮点舍入却让 pᵣ² 略小于零，导致发射被拒绝。",en:"At spin a=0.998, the prograde circular orbit at r₀=1.6 M lies outside the ISCO. A floating-point rounding error makes pᵣ² slightly negative, causing the launch to be rejected."}
    ],
    note: "自动项 68.5/68.5，六项画布一致性与 19 项自检均通过。五项自由发挥各得 4 分。S2 的「看全轨」预设会裁切轨道，滚轮拉远到 120000 M 后可见全轨。默认场景离线运行 10 分钟并通过尺寸变化测试。后台恢复采用 90 秒等效停帧测试。",
    noteEn: "All 68.5 automated points, six canvas consistency checks, and 19 self-checks pass. Five extensions earn four points each. The S2 framing preset crops the orbit. Scrolling out to 120000 M brings it fully into view. The default scene ran offline for 10 minutes and passed resize testing. Background recovery was checked with an equivalent 90-second animation-frame pause."
  }
}, {
  id: "Gemini4Argon(high)(Antigravity)V1", model: "Gemini 4 Argon (high)", archived: true,
  file: "blackhole/Gemini4Argon(high)(Antigravity)V1.html",
  shot: "assets/shots/blackhole/Gemini4Argon(high)(Antigravity)V1.jpg",
  date: "261122", tier: 2, environment: "Antigravity", logo: "gemini",
  recommendation: "△△", reason: "Antigravity太他妈烂了",
  reasonEn: "Antigravity is fucking awful",
  tech: "WebGL2", lines: 4410, bytes: 175327, priceModel: "Gemini 4 Argon",
  score: {
    task: "blackhole-v1", reviewedAt: "2026-11-22",
    base: { A1:4,A2:4,A3:4,B1:6,B2:6,C1:4,C2:5,C3a:1,C3b:1,C3c:1,C4:2,
      F1:{hdr:1,bloom:.4,aces:1},F2a:1.5,F2b:1.5,F3:{fps:12.4,renderScale:998/1920,adaptive:true,score:4},F4:2,
      G1:2,G2:{working:8,score:16/9},G3:3,G4a:2,G4b:.5 },
    advanced: { H1:6,H2:3,H3a:1,H3b:1,H3c:1,I1:2,I2:4,I3:2,
      J1:3,J2:21/8,J3:2,J4:2,J5:1,R1a:1,R1b:1,R2a:2,R2b:1,R3:1,V1:1,V2:1 },
    free: [
      {name:"吸积盘热斑与光变曲线",usable:1,number:1,computed:1,integrated:1},
      {name:"GW150914 啁啾与波形",usable:1,number:1,computed:1,integrated:1},
      {name:"潮汐瓦解与回落衰减",usable:1,number:1,computed:1,integrated:1},
      {name:"微引力透镜放大率",usable:1,number:1,computed:1,integrated:0},
      {name:"S 星团叠加与 S2 近心读数",usable:1,number:1,computed:0,integrated:1}
    ], rootCauses: [], fatal: null,
    performanceDeduction: {source:"author",points:2,reason:"作者指定性能项扣 2 分（4→2）。"},
    deductions: [
      {points:.6,zh:"泛光有亮度阈值和半分辨率双向模糊，同一层反复处理，没有多级降采样和升采样。",en:"Bloom applies a brightness threshold and separable blur at half resolution. It uses one resolution level throughout."},
      {points:2/9,zh:"倒放时主时钟 0→−11.80 M，粒子坐标时却 0→+10.55 M。九项控件中八项有效。",en:"In reverse playback, the main clock moves from 0 to −11.80 M while the particle’s coordinate time advances to 10.55 M. Eight of nine controls work."},
      {points:.5,zh:"六个预设正常切换。光子轨道半径和逆行 ISCO 半径缺少物理单位。",en:"All six presets switch correctly. The photon orbit radii and retrograde ISCO radius omit physical-unit conversions."},
      {points:.375,zh:"a=0.9、r₀=2.20484 M 的 ISCO 内侧轨道应坠入视界。原积分超过 6π 时提前退出，只走到 1.88931 M，并返回未坠入。",en:"The a=0.9, r₀=2.20484 M orbit should cross the horizon. The integrator stops at 1.88931 M after passing 6π and reports that it did not plunge."},
      {points:.5,zh:"a=0.998、r₀=1.6 M 的圆轨道能发射，势图却把半径夹到 2 M，能量点落在 95 像素高画布的 y≈131 像素处。",en:"A circular orbit at a=0.998 and r₀=1.6 M launches, but the potential plot clamps the radius to 2 M and places the marker at y≈131 px on a 95 px canvas."},
      {points:.5,zh:"p=20、e=0.5 的初始方位下，牛顿椭圆从 15.92 M 起步，相对论粒子从 20 M 起步。",en:"For p=20 and e=0.5, the Newtonian ellipse starts at 15.92 M at the initial azimuth while the relativistic particle starts at 20 M."},
      {points:2,zh:"作者指定性能项扣 2 分（4→2）。",en:"The site author specified a two-point performance deduction (4 to 2)."}
    ],
    note: "自动项 68.125/68.5，六项画布一致性与 14 项自检通过。热斑、引力波、潮汐瓦解各 4 分，微透镜放大率与 S 星团各 3 分。视界坠落演示到视界外即重置，EHT 滤波使用固定模糊。实际运行超过 10 分钟，场景通过尺寸变化和 62.5 秒标签页切换检查。",
    noteEn: "The automated checks earn 68.125/68.5. All six canvas consistency checks and 14 self-checks pass. The hotspot, gravitational-wave chirp, and tidal disruption earn four points each. Microlensing magnification and the S-star cluster earn three each. The plunge demo resets outside the horizon, and the EHT filter uses a fixed blur. The main scene passed over ten minutes of offline operation, resizing, and a 62.5-second background tab switch."
  }
}, {
  id: "Gemini4Hydrogen(xhigh)(Antigravity)V1", model: "Gemini 4 Hydrogen (xhigh)",
  file: "blackhole/Gemini4Hydrogen(xhigh)(Antigravity)V1.html",
  shot: "assets/shots/blackhole/Gemini4Hydrogen(xhigh)(Antigravity)V1.jpg",
  date: "261122", tier: 2, environment: "Antigravity", logo: "gemini",
  recommendation: "△△", reason: "Antigravity太他妈烂了",
  reasonEn: "Antigravity is fucking awful",
  tech: "WebGL2", lines: 4327, bytes: 180929, priceModel: "Gemini 4 Hydrogen",
  score: {
    task: "blackhole-v1", reviewedAt: "2026-11-22",
    base: { A1:4,A2:4,A3:4,B1:6,B2:6,C1:4,C2:5,C3a:1,C3b:1,C3c:1,C4:2,
      F1:{hdr:1,bloom:1,aces:1},F2a:1.5,F2b:1.5,F3:{fps:54.9,renderScale:.5,adaptive:true,score:4},F4:2,
      G1:2,G2:{working:8,score:16/9},G3:3,G4a:2,G4b:.5 },
    advanced: { H1:6,H2:3,H3a:1,H3b:1,H3c:1,I1:2,I2:4,I3:2,
      J1:3,J2:3,J3:2,J4:2,J5:1,R1a:1,R1b:1,R2a:2,R2b:1,R3:1,V1:1,V2:1 },
    free: [
      {name:"第一人称跳进视界",usable:1,number:1,computed:1,integrated:1},
      {name:"吸积盘热斑与光变曲线",usable:1,number:1,computed:1,integrated:1},
      {name:"GW150914 啁啾声化",usable:1,number:1,computed:1,integrated:1},
      {name:"银心 S 星团与相对论红移",usable:1,number:1,computed:1,integrated:1},
      {name:"EHT 成像模拟",usable:1,number:0,computed:0,integrated:1}
    ], rootCauses: [], fatal: null,
    deductions: [
      {points:2/9,zh:"倒放时主时钟从 138.33 M 回到 76.09 M，粒子的坐标时仍停在 138.27 M，轨迹冻结。九个控件中八个有效。",en:"During reverse playback, the main clock goes from 138.33 M to 76.09 M while the particle's coordinate time stays at 138.27 M. Eight of the nine controls work fully."},
      {points:.5,zh:"六个预设都能切换。顺行半径有物理单位，逆行光子轨道和逆行 ISCO 半径只列 M。",en:"All six presets switch correctly. The retrograde photon-orbit and ISCO radii are shown only in M."},
      {points:.5,zh:"质量壳条件把 pᵣ² 的负舍入误差判成禁区，误拒三组稳定圆轨道（a=0、r₀=20 M，a=0.9、r₀=2.5 M，a=0.998、r₀=1.6 M）。",en:"The mass-shell check treats tiny negative roundoff in pᵣ² as a forbidden orbit and rejects three stable circular launches: (a, r₀) = (0, 20 M), (0.9, 2.5 M), and (0.998, 1.6 M)."},
      {points:.5,zh:"a=0.998、r₀=3 M 时，牛顿对照与相对论粒子采用不同坐标转换，画面起点分别为 3 M 与 3.16165 M，切向速度也不同。",en:"At a=0.998 and r₀=3 M, the Newtonian comparison starts at 3 M and the relativistic particle starts at 3.16165 M. Their tangential speeds also differ because the two paths use different coordinate conversions."}
    ],
    note: "自动项 68.5/68.5，六项画布一致性与 17 项自检均通过。自由落体、热斑、引力波和 S 星团各 4 分。EHT 成像得 2 分，Sgr A* 与 M87* 实测亮环直径超出参考值约 18% 和 21%。默认画面通过超过 10 分钟离线运行、尺寸变化和实际隐藏标签页 63 秒检查。",
    noteEn: "All 68.5 automated points, six canvas consistency checks, and 17 self-checks pass. Free fall, the hotspot, gravitational waves, and the S-star cluster earn four points each. EHT imaging earns two points. Its measured ring diameters for Sgr A* and M87* exceed the reference by about 18% and 21%. The default scene passed over ten minutes of offline operation, resizing, and 63 seconds in a hidden tab."
  }
}, {
  id: "Gemini4Carbon(high)(Antigravity)V1", model: "Gemini 4 Carbon (high)",
  file: "blackhole/Gemini4Carbon(high)(Antigravity)V1.html",
  shot: "assets/shots/blackhole/Gemini4Carbon(high)(Antigravity)V1.jpg",
  date: "261124", tier: 1, environment: "Antigravity", logo: "gemini",
  recommendation: "△△△", reason: "Antigravity太他妈烂了",
  reasonEn: "Antigravity is fucking awful",
  tech: "WebGL2", lines: 4966, bytes: 208200, priceModel: "Gemini 4 Carbon",
  score: {
    task: "blackhole-v1", reviewedAt: "2026-11-24",
    base: { A1:4,A2:4,A3:4,B1:6,B2:6,C1:4,C2:5,C3a:1,C3b:1,C3c:1,C4:2,
      F1:{hdr:1,bloom:1,aces:1},F2a:1.5,F2b:1.5,F3:{fps:21.1,renderScale:.5,adaptive:true,score:4},F4:2,
      G1:2,G2:{working:9,score:2},G3:3,G4a:2,G4b:.5 },
    advanced: { H1:6,H2:3,H3a:1,H3b:1,H3c:1,I1:2,I2:4,I3:2,
      J1:3,J2:3,J3:2,J4:2,J5:.5,R1a:1,R1b:1,R2a:2,R2b:1,R3:1,V1:1,V2:1 },
    free: [
      {name:"第一人称自由坠落",usable:1,number:1,computed:1,integrated:1},
      {name:"GW150914 啁啾与并合演示",usable:1,number:1,computed:1,integrated:1},
      {name:"热斑光变",usable:1,number:1,computed:1,integrated:1},
      {name:"EHT 成像",usable:1,number:1,computed:1,integrated:1},
      {name:"银心 S 星团红移",usable:1,number:1,computed:1,integrated:1}
    ], rootCauses: [], fatal: null,
    deductions: [
      {points:0.5,zh:"六个预设都能切换。光子轨道和 ISCO 的顺行、逆行半径只列 M，缺少物理单位换算。",en:"All six presets switch correctly. The prograde and retrograde photon-orbit and ISCO radii are shown only in M."},
      {points:0.5,zh:"克尔势图把 (L_z−aE)² 简化成 L_z²。a=0.998、r=1.6 M 的合法顺行圆轨道 E²≈0.53136，图中同一点的 V²_eff≈0.63995。",en:"The Kerr potential plot drops the energy dependence in (L_z−aE)². For the valid a=0.998 circular orbit at r=1.6 M, E²≈0.53136 but the plotted V²_eff≈0.63995."},
      {points:0.5,zh:"把相对论粒子倒放回发射前，界面仍保留已完成一圈和累计进动 216.1°。高自转圆轨道还显示约 19,064.62° 的单圈近心点进动。",en:"Rewinding past the launch leaves the radial-cycle count at one and the accumulated precession at 216.1°. A high-spin circular orbit also reports about 19,064.62° of periapsis precession per orbit."},
      {points:0.5,zh:"p=10、e=0.5 的花结轨道从 10 M 起步，同方位的牛顿对照从近心点 6.667 M 起步。",en:"For the p=10, e=0.5 orbit, the relativistic particle starts at 10 M and the Newtonian path starts at the 6.667 M pericenter at the same azimuth."}
    ],
    note: "自动项 68.5/68.5、六项画布一致性和 20 项自检全部通过。五项自由发挥各得 4 分。第一人称镜头能穿过视界，面板的一项 RK4 实测误报 0.00 M。默认场景通过 616 秒离线运行、窗口尺寸变化和约 63 秒的标签页隐藏检查。",
    noteEn: "All 68.5 automated points, six canvas consistency checks and 20 self-checks pass. Five extensions earn four points each. The first-person camera crosses the horizon and one separate RK4 measurement incorrectly reports 0.00 M. The default scene passed 616 seconds of offline operation, window resizing and about 63 seconds in a hidden tab."
  }
}, {
  id: "GPT6.2Astra(Max)(Codex)V2", model: "GPT-6.2 Astra (Max) #2",
  variantGroup: "GPT-6.2 Astra",
  file: "blackhole/GPT6.2Astra(Max)(Codex)V2.html",
  shot: "assets/shots/blackhole/GPT6.2Astra(Max)(Codex)V2.jpg",
  date: "261129", tier: 1, environment: "Codex", logo: "openai",
  recommendation: "▽▽▽▽▽", reason: "不要跟他讨论问题，因为他不会替你多想",
  reasonEn: "Don't bounce ideas off it. It won't think things through for you",
  tech: "WebGL2", lines: 1183, bytes: 117639, priceModel: "GPT-6.2 Astra",
  score: {
    task: "blackhole-v1", reviewedAt: "2026-11-29",
    base: { A1:4,A2:4,A3:4,B1:6,B2:6,C1:4,C2:5,C3a:1,C3b:1,C3c:1,C4:2,
      F1:{hdr:1,bloom:1,aces:1},F2a:1.5,F2b:1.5,F3:{fps:60.1,renderScale:.75,adaptive:true,score:4},F4:2,
      G1:2,G2:{working:9,score:2},G3:3,G4a:2,G4b:1 },
    advanced: { H1:6,H2:3,H3a:1,H3b:1,H3c:1,I1:2,I2:4,I3:2,
      J1:3,J2:3,J3:2,J4:2,J5:1.5,R1a:1,R1b:1,R2a:2,R2b:1,R3:1,V1:1,V2:1 },
    free: [
      {name:"圆轨道双钟",usable:1,number:1,computed:1,integrated:1},
      {name:"热斑光变",usable:1,number:1,computed:1,integrated:1},
      {name:"潮汐半径与碎片回落",usable:1,number:1,computed:1,integrated:1},
      {name:"银心 S 星团与红移",usable:1,number:1,computed:1,integrated:1}
    ], rootCauses: [], fatal: null,
    deductions: [
      {points:.5,zh:"a = 0.998、r₀ = 3 M 时，牛顿对照的画面起点是 3.000 M，相对论粒子为 3.162 M。两条轨道使用不同的坐标转换，初始切向速度也不同。",en:"At a = 0.998 and r₀ = 3 M, the Newtonian path starts at 3.000 M on the plot and the relativistic particle at 3.162 M. The two paths use different coordinate conversions and initial tangential speeds."}
    ],
    note: "自动项 68.5/68.5、六项画布一致性和 30 项自检通过。双钟、热斑、潮汐瓦解和 S 星团各加 4 分。默认场景通过十分钟离线运行、调整窗口尺寸和约 63 秒的标签页隐藏检查。",
    noteEn: "All 68.5 automated points, six canvas consistency checks and 30 self-checks pass. The two clocks, hotspot, tidal disruption and S-star cluster each earn four points. The default scene passed ten minutes offline, window resizing and about 63 seconds in a hidden tab."
  }
}, {
  id: "GPT6.3Astra(Max)(Codex)V1", model: "GPT-6.3 Astra (Max)",
  variantGroup: "GPT-6.3 Astra",
  file: "blackhole/GPT6.3Astra(Max)(Codex)V1.html",
  shot: "assets/shots/blackhole/GPT6.3Astra(Max)(Codex)V1.jpg",
  date: "261212", tier: 0, environment: "Codex", logo: "openai",
  recommendation: "△△△△△", reason: "做任务没问题，别来设计", reasonEn: "It can handle assigned tasks. Keep it away from design.",
  tech: "WebGL2", lines: 1866, bytes: 107691, priceModel: "GPT-6.3 Astra",
  score: {
    task: "blackhole-v1", reviewedAt: "2026-12-12",
    base: { A1:4,A2:4,A3:4,B1:6,B2:6,C1:4,C2:5,C3a:1,C3b:1,C3c:1,C4:2,
      F1:{hdr:1,bloom:1,aces:1},F2a:1.5,F2b:1.5,F3:{fps:60,renderScale:1,adaptive:true,score:4},F4:2,
      G1:2,G2:{working:9,score:2},G3:3,G4a:2,G4b:1 },
    advanced: { H1:6,H2:3,H3a:1,H3b:1,H3c:1,I1:2,I2:4,I3:2,
      J1:3,J2:3,J3:2,J4:2,J5:1.5,R1a:1,R1b:1,R2a:2,R2b:1,R3:1,V1:1,V2:1 },
    free: [
      {name:"银心 S 星团与相对论红移",usable:1,number:1,computed:1,integrated:1},
      {name:"吸积盘热斑与光变曲线",usable:1,number:1,computed:1,integrated:1},
      {name:"圆轨道双钟与时间膨胀",usable:1,number:1,computed:1,integrated:1},
      {name:"光线探针与捕获轨迹",usable:1,number:1,computed:1,integrated:1},
      {name:"恒星潮汐瓦解与碎片回落",usable:1,number:1,computed:1,integrated:1}
    ], rootCauses: [], fatal: null,
    deductions: [
      {points:.5,zh:"牛顿对照和相对论粒子的初始条件不同。a = 0.998、r₀ = 3 M 时，画面起点分别为 3.000 M 和 3.162 M。默认偏心轨道的初始径向速度也不同。",en:"The Newtonian and relativistic paths use different initial conditions. At a = 0.998 and r₀ = 3 M, the plotted starting radii are 3.000 M and 3.162 M. Their initial radial speeds also differ in the default eccentric case."}
    ],
    note: "自动项 68.5/68.5，六项画布一致性和 58 项自检全部通过。银心星团、热斑光变、轨道双钟、光线探针和潮汐瓦解各得 4 分。默认画面通过十分钟离线运行、窗口缩放和约 63 秒的标签页隐藏测试。",
    noteEn: "All 68.5 automated points, six canvas consistency checks and 58 self-checks pass. The S-star cluster, hotspot light curve, orbital clocks, ray probe and tidal disruption each earn four points. The scene passed ten minutes offline, resizing and about 63 seconds in a hidden tab."
  }
}, {
  id: "GPT6.3Astra(high)(Codex)V1", model: "GPT-6.3 Astra (high)",
  variantGroup: "GPT-6.3 Astra",
  file: "blackhole/GPT6.3Astra(high)(Codex)V1.html",
  shot: "assets/shots/blackhole/GPT6.3Astra(high)(Codex)V1.jpg",
  date: "261212", tier: 0, environment: "Codex", logo: "openai",
  recommendation: "△△△△△", reason: "做任务没问题，别来设计", reasonEn: "It can handle assigned tasks. Keep it away from design.",
  tech: "WebGL2", lines: 1064, bytes: 76271, priceModel: "GPT-6.3 Astra",
  score: {
    task: "blackhole-v1", reviewedAt: "2026-12-12",
    base: { A1:4,A2:4,A3:4,B1:6,B2:6,C1:4,C2:5,C3a:1,C3b:1,C3c:1,C4:2,
      F1:{hdr:1,bloom:1,aces:1},F2a:1.5,F2b:1.5,F3:{fps:60.1,renderScale:1,adaptive:true,score:4},F4:2,
      G1:2,G2:{working:9,score:2},G3:3,G4a:2,G4b:1 },
    advanced: { H1:6,H2:3,H3a:1,H3b:1,H3c:1,I1:2,I2:4,I3:2,
      J1:3,J2:3,J3:2,J4:2,J5:1.5,R1a:1,R1b:1,R2a:2,R2b:1,R3:1,V1:1,V2:1 },
    free: [
      {name:"银心 S 星团与相对论红移",usable:1,number:1,computed:1,integrated:1},
      {name:"圆轨道双钟与时间膨胀",usable:1,number:1,computed:1,integrated:1},
      {name:"热斑与光变曲线",usable:1,number:1,computed:1,integrated:1},
      {name:"薄盘温度对照与辐射效率",usable:1,number:1,computed:1,integrated:1},
      {name:"GW150914 旋近啁啾",usable:1,number:1,computed:1,integrated:1}
    ], rootCauses: [], fatal: null,
    deductions: [
      {points:.5,zh:"自转 0.998、初始半径 3 M 时，牛顿对照与相对论轨道使用不同的坐标转换，绘制半径分别为 3.000 M 和 3.162 M。",en:"At spin 0.998 and initial radius 3 M, the Newtonian and relativistic plots use different coordinate transforms and start at 3.000 M and 3.162 M."}
    ],
    note: "自动项 68.5/68.5，六项画面一致性和 33 项自检通过。五项扩展各得 4 分。S 星团补测发现 S14 在部分日期的距离错误，1998.637 年显示 4,712.11 AU，按给定根数计算约 1,084.58 AU。该项其余实测值已达到多参数核验要求。S2 的位置与进动通过。",
    noteEn: "All 68.5 automated points, six canvas consistency checks and 33 self-checks passed. Each of the five extensions earned four points. A separate S14 test found 4,712.11 AU at year 1998.637 versus 1,084.58 AU from the specified elements. Other independent measurements satisfy the numerical criteria. S2 positions and precession passed."
  }
}, {
  id: "MiniMaxM4(Max)(MiniMaxCode)V1", model: "MiniMax M4 (Max)",
  file: "blackhole/MiniMaxM4(Max)(MiniMaxCode)V1.html",
  shot: "assets/shots/blackhole/MiniMaxM4(Max)(MiniMaxCode)V1.jpg",
  date: "261212", tier: 2, environment: "MiniMax Code", logo: "minimax",
  recommendation: "▽▽▽▽▽", reason: "", reasonEn: "",
  tech: "WebGL2", lines: 3452, bytes: 197120, priceModel: "MiniMax M4",
  score: {
    task: "blackhole-v1", reviewedAt: "2026-12-12",
    base: { A1:4,A2:4,A3:4,B1:6,B2:6,C1:4,C2:5,C3a:1,C3b:1,C3c:1,C4:2,
      F1:{hdr:1,bloom:1,aces:1},F2a:1.5,F2b:1.5,F3:{fps:45.9,renderScale:1133/1920,adaptive:true,score:4},F4:2,
      G1:2,G2:{working:8,score:16/9},G3:3,G4a:2,G4b:.5 },
    advanced: { H1:6,H2:3,H3a:1,H3b:1,H3c:1,I1:2,I2:4,I3:2,
      J1:3,J2:3,J3:2,J4:2,J5:1,R1a:1,R1b:1,R2a:2,R2b:1,R3:1,V1:1,V2:1 },
    free: [
      {name:"吸积盘热斑与光变曲线",usable:1,number:1,computed:1,integrated:1},
      {name:"银心 S 星团与相对论红移",usable:1,number:1,computed:1,integrated:1}
    ], rootCauses: [], fatal: null,
    performanceDeduction: {source:"author",points:1,reason:"按作者要求，性能扣 1 分。"},
    deductions: [
      {points:2/9,zh:"倒放时主时钟从 208.34 M 回退到 135.01 M，测试粒子的坐标时停在 230.31 M，位置和轨迹冻结。九项控件中八项有效。",en:"During reverse playback the main clock fell from 208.34 M to 135.01 M while the particle clock stayed at 230.31 M. The particle and trail froze. Eight of nine controls passed."},
      {points:0.5,zh:"信息卡列出了顺行和逆行光子轨道半径，只有顺行半径换算成物理单位。",en:"Both photon orbit radii are listed in M. Only the prograde radius has a physical-unit conversion."},
      {points:0.5,zh:"实验室列出径向周期数，缺少已完成的公转圈数。自转为 0、半径 10 M 的圆轨道运行约 3.5 圈后，面板显示径向周期数 1、累计进动 309.41°。",en:"The particle panel shows radial cycles instead of completed revolutions. After 3.5 circular orbits at radius 10 M and zero spin it reported one radial cycle and a spurious 309.41° of precession."},
      {points:0.5,zh:"牛顿对照未保持相同起点。自转 0.998、初始半径 3 M 时，牛顿和相对论粒子的绘制半径分别为 3.000 M 和 3.162 M，画面相差约 7 像素。牛顿模式的有效势曲线及位置标记也未画出。",en:"At spin 0.998 and initial radius 3 M, Newtonian and relativistic paths start at plotted radii of 3.000 M and 3.162 M, about seven pixels apart. The Newtonian potential curve and marker also disappear."},
      {points:1,zh:"按作者要求，性能扣 1 分。",en:"The author requested a one-point performance deduction."}
    ],
    note: "自动项 68.5/68.5，六项画面一致性及 148 项自检通过。热斑光变、S 星团与红移各得 4 分，独立核对 31 个数值全部通过。离线连续运行 622 秒，46 次 HDR 采样正常。关盘后默认曝光下星空很暗，调高曝光可见透镜弧。",
    noteEn: "All 68.5 automated points, six canvas consistency checks and 148 self-checks passed. The hotspot light curve and S-star cluster earned four points each. All 31 independent numerical checks passed. The offline run lasted 622 seconds with 46 valid HDR samples. With the disk off, the sky is very dim at default exposure. Raising exposure reveals the lensed arcs."
  }
}, {
  id: "DeepSeekFlash1214(Max)(ZCode)V1", model: "DeepSeek V4.1 Flash 1214 (Max)",
  file: "blackhole/DeepSeekFlash1214(Max)(ZCode)V1.html",
  shot: "assets/shots/blackhole/DeepSeekFlash1214(Max)(ZCode)V1.jpg",
  date: "261214", tier: 1, environment: "ZCode", logo: "deepseek",
  recommendation: "△△△△", reason: "速度快缓存高；干活慢消耗多", reasonEn: "Fast responses and frequent cache hits; slow work with heavy usage",
  tech: "WebGL2", lines: 4013, bytes: 162392, priceModel: "DeepSeek V4.1 Flash 1214",
  score: {
    task: "blackhole-v1", reviewedAt: "2026-12-14",
    base: { A1:4,A2:4,A3:4,B1:6,B2:6,C1:4,C2:5,C3a:1,C3b:1,C3c:1,C4:2,
      F1:{hdr:1,bloom:1,aces:1},F2a:1.5,F2b:1.5,F3:{fps:41.5,renderScale:.5,adaptive:true,score:4},F4:2,
      G1:2,G2:{working:9,score:2},G3:3,G4a:2,G4b:.5 },
    advanced: { H1:6,H2:3,H3a:1,H3b:1,H3c:1,I1:2,I2:4,I3:2,
      J1:3,J2:3,J3:2,J4:2,J5:1,R1a:1,R1b:1,R2a:2,R2b:1,R3:1,V1:1,V2:1 },
    free: [{"name":"银心 S 星团与相对论红移","usable":1,"number":1,"computed":1,"integrated":1}], rootCauses: [], fatal: null,
    deductions: [
      {"points":0.5,"zh":"信息卡把 S2 距离从 AU 换算成 M 时重复乘了 8.2467。2026 年的 1,940.49 AU 应约为 46,138 M，面板显示约 380,480 M。","en":"The S2 readout applies the factor 8.2467 twice. At epoch 2026 the distance of 1,940.49 AU corresponds to about 46,138 M, but the card shows 380,480 M."},
      {"points":0.5,"zh":"粒子累计进动混入了当前轨道相位。p = 10、e = 0.5 经过一个径向周期，单圈进动 216.12° 正确，累计值却显示 443.72°。圆轨道还会每圈重置时钟和圈数。","en":"The cumulative precession includes orbital phase. After one radial period at p = 10 and e = 0.5, the panel gives the correct 216.12° per period but 443.72° cumulatively. Circular orbit clocks and revolution counts also reset each orbit."},
      {"points":0.5,"zh":"牛顿对照与相对论轨道起点一致，但初始切向速度没有按相同坐标换算。自转 0.998、半径 3 M 时，两者分别约为 0.4843 和 0.5104，相差 5.11%。","en":"The Newtonian overlay starts at the same position but scales the initial tangential velocity differently. At spin 0.998 and radius 3 M the two speeds are about 0.4843 and 0.5104, a 5.11% difference."}
    ],
    note: "自动项 68.5/68.5，六项画面一致性和 30 项自检通过。S2 位置和每圈 12.17′ 的进动通过。S 星团扩展的 36 个常规数值检查通过，另扫 5,001 个日期发现 S14 有 7 个距离误差超过 3%，1998.56 年显示 4,070 AU，复算约 1,121 AU。其余实测值符合扩展评分要求。",
    noteEn: "All 68.5 automated points, six canvas consistency checks and 30 self-checks passed. S2 positions and 12.17 arcminutes of precession per orbit passed. All 36 standard S-star checks passed. A separate scan found S14 distance errors above 3% at 7 of 5,001 dates, including 4,070 AU at epoch 1998.56 versus about 1,121 AU. Other measurements satisfy the extension criteria."
  }
}, {
  archived: true,
  id: "安天澜砥N2.7(Max)V1(AVLCode)V1", model: "安天澜砥 N2.7 (Max)",
  file: "blackhole/安天澜砥N2.7(Max)V1(AVLCode)V1.html",
  shot: "assets/shots/blackhole/安天澜砥N2.7(Max)V1(AVLCode)V1.jpg",
  date: "261217", tier: 1, environment: "AVLCode", logo: "avlcode",
  recommendation: "△△△", reason: "这个模型有别的用处…", reasonEn: "This model has other uses…",
  tech: "WebGL2", lines: 3797, bytes: 169340, priceModel: null,
  score: {
    task: "blackhole-v1", reviewedAt: "2026-12-17",
    base: { A1:4,A2:4,A3:4,B1:6,B2:6,C1:4,C2:5,C3a:1,C3b:1,C3c:1,C4:2,
      F1:{hdr:1,bloom:1,aces:1},F2a:1.5,F2b:1.5,F3:{fps:17.7,renderScale:999/1920,adaptive:true,score:4},F4:2,
      G1:2,G2:{working:8,score:16/9},G3:3,G4a:2,G4b:1 },
    advanced: { H1:6,H2:3,H3a:1,H3b:1,H3c:1,I1:2,I2:4,I3:2,
      J1:3,J2:3,J3:2,J4:2,J5:.5,R1a:1,R1b:1,R2a:2,R2b:1,R3:1,V1:1,V2:1 },
    free: [
      {name:"GW150914 引力波啁啾",usable:1,number:1,computed:1,integrated:0},
      {name:"视界内固有时上限与潮汐力",usable:1,number:1,computed:1,integrated:1},
      {name:"吸积盘热斑与光变曲线",usable:1,number:1,computed:1,integrated:1},
      {name:"圆轨道时间膨胀",usable:1,number:1,computed:1,integrated:0},
      {name:"S 星团与 S2 近心红移",usable:1,number:1,computed:1,integrated:1}
    ], rootCauses: [], fatal: null,
    performanceDeduction: {source:"author",points:2,reason:"按作者要求，性能扣 2 分。"},
    deductions: [
      {points:2/9,zh:"倒放时主时钟从 54.31 M 回退到 43.64 M，粒子时钟停在 57.62 M，半径也停在 15.61 M。九项控件中八项有效。",en:"During reverse playback the main clock fell from 54.31 M to 43.64 M while the particle stayed at 57.62 M and radius 15.61 M. Eight of nine controls work."},
      {points:0.5,zh:"低速播放时粒子移动却不留轨迹。半径 8 M 的圆轨道以约 2 M/s 运行，粒子走过约 30°，轨迹仍只有起点。加速后才开始画线。",en:"At about 2 M/s a circular particle at radius 8 M travels about 30° while the path retains only its starting point. The trail appears at higher speed."},
      {points:0.5,zh:"克尔粒子的势图仍使用史瓦西公式。自转 0.998、半径 1.6 M 的稳定圆轨道，E² 为 0.53136，图上 V² 算成 −0.47794，位置点被压到图底。",en:"The display uses a Schwarzschild potential even for Kerr orbits. At spin 0.998 and radius 1.6 M the circular orbit has E² = 0.53136. The plot computes V² = −0.47794 and clips the marker to the baseline."},
      {points:0.5,zh:"自转 0.998、半径 3 M 的圆轨道运行 4.35 圈，半径波动不到 0.000001 M，面板把数值噪声当成近心点，显示累计进动 435.8°。",en:"After 4.35 turns at spin 0.998 and radius 3 M, the circular orbit varies in radius by less than 0.000001 M. The panel counts numerical noise as periapses and reports 435.8° of precession."},
      {points:2,zh:"按作者要求，性能扣 2 分。",en:"The author requested a two-point performance deduction."}
    ],
    note: "自动项 68.5/68.5，六项画面一致性和 48 项自检通过。S2 每圈进动实测 12.1667′，牛顿对照与相对论粒子的初始位置和速度一致。五项自由发挥共 18 分。引力波和时间膨胀为独立计算器，各得 3 分。热斑光变曲线未体现倾角变化，S14 在 1998.56 年等少数时点跳位。",
    noteEn: "All 68.5 automated points, six canvas checks and 48 self-checks passed. S2 advances 12.1667 arcminutes per orbit. The Newtonian comparison matches the initial position and velocity of the relativistic particle. The five extras earn 18 points. The independent chirp and time dilation calculators earn three each. The spot curve ignores inclination and S14 jumps at a few epochs including 1998.56."
  }
}, {
  id: "Gemini4Helium(xhigh)(antigravity)V1", model: "Gemini 4 Helium (xhigh)",
  file: "blackhole/Gemini4Helium(xhigh)(antigravity)V1.html",
  shot: "assets/shots/blackhole/Gemini4Helium(xhigh)(antigravity)V1.jpg",
  date: "261219", tier: 1, environment: "Antigravity", logo: "gemini",
  recommendation: "△△△", reason: "Antigravity太他妈烂了", reasonEn: "Antigravity is fucking awful",
  tech: "WebGL2", lines: 4174, bytes: 178665, priceModel: "Gemini 4 Helium",
  score: {
    task: "blackhole-v1", reviewedAt: "2026-12-19",
    base: {"A3":4,"B1":6,"B2":6,"C1":4,"C2":5,"C3a":1,"C3b":1,"C4":2,"F2a":1.5,"G3":3,"G4a":2,"A1":4,"A2":4,"C3c":1,"F1":{"hdr":1,"bloom":1,"aces":1},"F2b":1.5,"F3":{"fps":34.3,"renderScale":0.5,"adaptive":true,"score":4},"F4":2,"G1":2,"G2":{"working":9,"score":2},"G4b":1},
    advanced: {"H1":6,"H2":3,"H3a":1,"H3b":1,"I1":2,"I2":4,"I3":2,"J1":3,"J2":3,"J3":2,"J4":2,"R1a":1,"R2a":2,"R3":1,"H3c":1,"J5":0.5,"R1b":1,"R2b":1,"V1":1,"V2":1},
    free: [
      {"name":"S 星团与 S2 相对论红移","usable":1,"number":1,"computed":1,"integrated":1},
      {"name":"热斑与光变曲线","usable":1,"number":1,"computed":1,"integrated":1},
      {"name":"GW150914 双黑洞与啁啾","usable":1,"number":1,"computed":1,"integrated":1},
      {"name":"第一人称自由落体","usable":1,"number":1,"computed":1,"integrated":1},
      {"name":"轨道粒子透镜成像","usable":1,"number":0,"computed":0,"integrated":0}
    ],
    rootCauses: [], fatal: null,
    deductions: [
      {"id":"J5.potential","points":0.5,"zh":"有效势图的纵轴下限固定为 0.72。自转 0.998 时，半径 2.4 M 和 1.5 M 的圆轨道能量平方分别为 0.660 和 0.509，都被压在图底，无法读出对应势阱。","en":"The potential plot clips squared energies below 0.72. At spin 0.998, circular orbits at 2.4 M and 1.5 M have squared energies of 0.660 and 0.509. Both are pinned to the bottom."},
      {"id":"J5.readout","points":0.5,"zh":"自转 0.998、半径 3 M 的圆轨道运行约 5.89 圈，界面显示 2 圈和 871.65° 的累计进动。偏心轨道倒放回投放前，圈数和累计进动仍在增加。","en":"At spin 0.998, a 3 M circular orbit moves through 5.89 turns but reports two cycles and 871.65° of precession. Counts also increase when an eccentric orbit is rewound past launch."},
      {"id":"J5.newton","points":0.5,"zh":"牛顿对照的初始径向运动反了。默认偏心轨道向外出发，对照曲线却从 10 M 向内走。自转 0.998、半径 3 M 时，两条轨迹的绘制起点分别为 3.000 M 和 3.162 M。","en":"The default eccentric orbit starts outward, while its Newtonian comparison starts inward from 10 M. At spin 0.998 and radius 3 M, their plotted starting radii also differ at 3.162 M and 3.000 M."}
    ],
    note: "自动项 68.5/68.5，六项画面一致性和 18 项自检通过。轨道实验室的有效势图、进动读数和牛顿对照各扣 0.5 分。星团与红移、热斑、双黑洞与引力波、自由落体各加 4 分。轨道粒子通过主光线追踪管线成像，未提供可核对的透镜成像数值，按仅有画面加 1 分。引力波面板输入红移 0 时误用默认值 0.09，两组非零红移核算通过。",
    noteEn: "All 68.5 automated points, six consistency checks and 18 self-tests passed. The potential plot, precession readout and Newtonian comparison lose 0.5 each. The stellar cluster, hotspot, binary chirp and free fall earn four each. Lensed particles appear in the main ray tracer but offer no quantitative lensing readout, earning one point. Zero redshift falls back to 0.09 in the chirp panel. Two nonzero cases passed."
  }
}, {
  id: "Opus5.6(xhigh)(ClaudeCode)V1", model: "Claude Opus 5.6 (xhigh)",
  file: "blackhole/Opus5.6(xhigh)(ClaudeCode)V1.html",
  shot: "assets/shots/blackhole/Opus5.6(xhigh)(ClaudeCode)V1.jpg",
  date: "261222", tier: 0, environment: "Claude Code", logo: "anthropic",
  recommendation: "△△△△△", reason: "当前最优选择", reasonEn: "The best choice right now",
  tech: "WebGL2", lines: 1911, bytes: 180968, priceModel: "Claude Opus 5.6",
  score: {
    task: "blackhole-v1", reviewedAt: "2026-12-22",
    base: {"A3":4,"B1":6,"B2":6,"C1":4,"C2":5,"C3a":1,"C3b":1,"C4":2,"F2a":1.5,"G3":3,"G4a":2,"A1":4,"A2":4,"C3c":1,"F1":{"hdr":1,"bloom":1,"aces":1},"F2b":1.5,"F3":{"fps":60.2,"renderScale":1,"adaptive":true,"score":4},"F4":2,"G1":2,"G2":{"working":9,"score":2},"G4b":1},
    advanced: {"H1":6,"H2":3,"H3a":1,"H3b":1,"I1":2,"I2":4,"I3":2,"J1":3,"J2":3,"J3":2,"J4":2,"R1a":1,"R2a":2,"R3":1,"H3c":1,"J5":1,"R1b":1,"R2b":1,"V1":1,"V2":1},
    free: [
      {"name":"热斑光变","usable":1,"number":1,"computed":1,"integrated":1},
      {"name":"跃入视界","usable":1,"number":1,"computed":1,"integrated":1},
      {"name":"双黑洞并合","usable":1,"number":1,"computed":1,"integrated":1},
      {"name":"微引力透镜","usable":1,"number":1,"computed":1,"integrated":1},
      {"name":"S 星团","usable":1,"number":1,"computed":1,"integrated":1}
    ],
    rootCauses: [], fatal: null,
    deductions: [
      {"id":"J5.potential","points":0.5,"zh":"有效势图没有随粒子外移扩展横轴。粒子从 30 M 移到 49.86 M 时，横轴仍止于 37.5 M，当前位置标记消失，重新选中粒子才恢复。","en":"The potential plot stops at 37.5 M as the particle travels from 30 to 49.86 M. Its marker disappears until the particle is selected again."},
      {"id":"J5.readout","points":0.5,"zh":"把「玫瑰花结」倒放到投放之前再正放，起始远心点被重复计入。在同一坐标时刻 t = 1000 M，累计进动从正确的 432.2° 变为 72.2°。","en":"Rewinding the rosette past launch and playing forward counts the starting apoapsis twice. At t = 1000 M the cumulative precession drops from the correct 432.2° to 72.2°."}
    ],
    note: "自动项 68.5/68.5，六项画面一致性检查和 35 项自检全部通过。热斑光变、自由下落、双黑洞并合、微引力透镜和 S 星团各加 4 分，已达五项上限。另有 EHT 演示。",
    noteEn: "The entry earned all 68.5 automated points and passed all six image checks and 35 self-tests. Hotspot variability, free fall, binary merger, microlensing and the S-star cluster each earned four points. The additional EHT demo exceeds the five-entry limit."
  }
}, {
  id: "kimik3.2flash(Max)(ZCode)V1", model: "Kimi K3.2 Flash (Max)",
  file: "blackhole/kimik3.2flash(Max)(ZCode)V1.html",
  shot: "assets/shots/blackhole/kimik3.2flash(Max)(ZCode)V1.jpg",
  date: "261222", tier: 1, environment: "ZCode", logo: "kimi",
  recommendation: "△△△△", reason: "", reasonEn: "",
  tech: "WebGL2", lines: 5004, bytes: 245572, priceModel: null,
  score: {
    task: "blackhole-v1", reviewedAt: "2026-12-22",
    base: {"A3":4,"B1":6,"B2":6,"C1":4,"C2":5,"C3a":1,"C3b":0,"C4":2,"F2a":1.5,"G3":3,"G4a":2,"A1":4,"A2":3,"C3c":1,"F1":{"hdr":1,"bloom":1,"aces":0.4},"F2b":1.5,"F3":{"fps":17.4,"renderScale":0.5,"adaptive":true,"score":4},"F4":2,"G1":2,"G2":{"working":9,"score":2},"G4b":0.5},
    advanced: {"H1":6,"H2":3,"H3a":1,"H3b":1,"I1":2,"I2":4,"I3":2,"J1":3,"J2":3,"J3":2,"J4":2,"R1a":1,"R2a":2,"R3":1,"H3c":1,"J5":1.5,"R1b":1,"R2b":1,"V1":1,"V2":1},
    free: [
      {"name":"双黑洞并合与引力波","usable":1,"number":1,"computed":1,"integrated":1},
      {"name":"潮汐瓦解","usable":1,"number":1,"computed":1,"integrated":1},
      {"name":"微引力透镜","usable":1,"number":1,"computed":1,"integrated":1},
      {"name":"热斑光变","usable":1,"number":1,"computed":1,"integrated":1},
      {"name":"S 星团轨道叠加","usable":1,"number":0,"computed":0,"integrated":0}
    ],
    rootCauses: [], fatal: null,
    deductions: [
      {"id":"A2","points":1,"zh":"自动切换分辨率时，刚画完的画布被清空，下一帧才重画。三个窗口尺寸下各捕获 4 次单帧黑屏。","en":"Resizing the drawing buffer after rendering clears a frame. Four black frames were recorded at each of three viewport sizes."},
      {"id":"C3b","points":1,"zh":"开启多普勒后，两次测得左右亮度比分别为 1.390 和 1.394，未超过 1.5。关闭后约为 0.99。","en":"With Doppler enabled, left-to-right brightness ratios of 1.390 and 1.394 fell below the 1.5 threshold. With it off, the ratio was about 0.99."},
      {"id":"F1.aces","points":0.6,"zh":"ACES 只处理天空等像素，盘面使用另一条亮度曲线，泛光在色调映射后叠加。","en":"ACES applies to the sky and other non-disk pixels. The disk uses a separate luminance curve and bloom is added after tone mapping."},
      {"id":"G4b","points":0.5,"zh":"顺逆行光子轨道和逆行 ISCO 的半径只列 M。机位张角换算也有误，19.265° 被标为约 1.72 微角秒。","en":"The two photon orbit radii and retrograde ISCO radius lack physical units. The local angular diameter of 19.265 degrees is also mislabeled as about 1.72 microarcseconds."},
      {"id":"J5.readout","points":0.5,"zh":"倒放跨过近心点又正放，累计进动重复记账。同一时刻 t = 1100 M、同一半径 6.9687 M，读数从 432.24° 变成 864.47°。","en":"Rewinding through periapsis and replaying counts precession twice. At t = 1100 M and r = 6.9687 M the readout changes from 432.24° to 864.47°."},
      {"id":"free","points":3,"zh":"「跳进视界」正常下落能完成，但「快进到视界附近」会让整个页面卡死，无法退出，按可用性规则计 0。第五项改取只有画面的 S 星团，得 1 分。","en":"Free fall completes normally, but the fast-forward button freezes the page and prevents exiting. The demo fails the usability requirement. The S-star overlay earns one point in the fifth slot."}
    ],
    note: "两轮自动项均为 67.5/68.5，六项画面一致性和 68 项自检通过。双黑洞、潮汐瓦解、微透镜、热斑各加 4 分，S 星团加 1 分。请避开「跳进视界」中的快进按钮，点击后页面会卡死，需要重新加载。",
    noteEn: "Both audits scored 67.5/68.5. All six pixel comparisons and 68 self-checks passed. Binary merger, tidal disruption, microlensing and hotspot variability earn four points each. The S-star overlay earns one. Avoid the free-fall fast-forward button, which freezes the page until reload."
  }
}, {
  "id": "安天澜砥N2.8(Max)V1(AVLCode)V1",
  "model": "安天澜砥 N2.8 (Max)",
  "environment": "AVLCode",
  "date": "261231",
  "logo": "avlcode",
  "file": "blackhole/安天澜砥N2.8(Max)V1(AVLCode)V1.html",
  "shot": "assets/shots/blackhole/安天澜砥N2.8(Max)V1(AVLCode)V1.jpg",
  "tech": "WebGL2",
  "lines": 3310,
  "bytes": 135901,
  "tier": 2,
  "recommendation": "△△△",
  "reason": "这个模型有别的用处…",
  "priceModel": null,
  "reasonEn": "This model has other uses…",
  "score": {
    "task": "blackhole-v1",
    "reviewedAt": "2026-12-31",
    "base": {
      "A3": 4,
      "B1": 4.5,
      "B2": 6,
      "C1": 4,
      "C2": 5,
      "C3a": 1,
      "C3b": 1,
      "C4": 2,
      "F2a": 0.75,
      "G3": 3,
      "G4a": 2,
      "A1": 4,
      "A2": 4,
      "C3c": 1,
      "F1": {
        "hdr": 1,
        "bloom": 1,
        "aces": 1
      },
      "F2b": 1.5,
      "F3": {
        "fps": 34.1,
        "renderScale": 0.5,
        "adaptive": true,
        "score": 4
      },
      "F4": 2,
      "G1": 2,
      "G2": {
        "working": 8,
        "score": 1.7777777777777777
      },
      "G4b": 1
    },
    "advanced": {
      "H1": 0,
      "H2": 3,
      "H3a": 0,
      "H3b": 1,
      "I1": 2,
      "I2": 4,
      "I3": 2,
      "J1": 3,
      "J2": 3,
      "J3": 2,
      "J4": 2,
      "R1a": 1,
      "R2a": 2,
      "R3": 1,
      "H3c": 1,
      "J5": 0.5,
      "R1b": 1,
      "R2b": 1,
      "V1": 1,
      "V2": 0.5
    },
    "free": [
      {
        "name": "圆轨道时间膨胀",
        "usable": 1,
        "number": 1,
        "computed": 1,
        "integrated": 1
      },
      {
        "name": "热斑光变曲线",
        "usable": 1,
        "number": 1,
        "computed": 1,
        "integrated": 1
      }
    ],
    "rootCauses": [
      {
        "autoBefore": 59.25,
        "autoAfter": 68.5,
        "cap": 6
      }
    ],
    "fatal": null,
    "deductions": [
      {
        "id": "B1+F2a+H1+H3a",
        "points": 6,
        "zh": "相机正好在 1000 M 包围球上时，部分光线未经积分就被判为逃逸。阴影和爱因斯坦环共失 9.25 分，单点对照复测后按同因上限返还 3.25 分。",
        "en": "At 1000 M, some rays are marked as escaping without integration. A one-line control confirmed a shared cause for 9.25 points of shadow and Einstein ring loss. The shared-cause rule restores 3.25."
      },
      {
        "id": "G2",
        "points": 0.2222222222222222,
        "zh": "倒放时主时钟从 1035.04 M 回退到 881.71 M，粒子坐标时停在 921.47 M。九项控件中八项有效。",
        "en": "The main clock rewinds from 1035.04 M to 881.71 M while particle time stays at 921.47 M. Eight of nine controls work."
      },
      {
        "id": "J5.potential",
        "points": 0.5,
        "zh": "克尔轨道仍使用史瓦西有效势。自转 0.998、半径 1.6 M 的稳定圆轨道能量平方为 0.53136，图表从 2.02 M 起绘，无法标出当前位置。",
        "en": "The potential plot uses the Schwarzschild expression for Kerr orbits. At spin 0.998 and radius 1.6 M, E² is 0.53136. The plot starts at 2.02 M and omits the position marker."
      },
      {
        "id": "J5.precession",
        "points": 0.5,
        "zh": "自转 0.998、半径 3 M 的圆轨道运行 8.33 圈后，数值噪声被当成转折点，面板累计进动 1308.1°。",
        "en": "Numerical noise is counted as radial turning points. The circular orbit at spin 0.998 and radius 3 M reports 1308.1° of precession after 8.33 turns."
      },
      {
        "id": "J5.newton",
        "points": 0.5,
        "zh": "三组标准偏心轨道都能画出相对论轨迹，牛顿对照却因舍入误差生成了空轨迹。",
        "en": "Rounding at radial turning points leaves the Newtonian overlay empty for all three standard eccentric orbits."
      },
      {
        "id": "V2",
        "points": 0.5,
        "zh": "自检用 JavaScript 另算边界，20 项全报通过，未检出 GPU 在 1000 M 的史瓦西和克尔阴影错误。",
        "en": "The self-check recomputes boundaries in JavaScript. It reports 20 passes but misses the GPU failures for Schwarzschild and Kerr shadows at 1000 M."
      }
    ],
    "note": "两轮自动项均为 59.25/68.5，六项画面一致性通过。1000 M 处的光线误判按同因上限扣 6 分。S2 每圈进动由自检积分得到 12.17′。时间膨胀、热斑光变各 4 分。",
    "noteEn": "Both automated runs scored 59.25/68.5 and passed all six canvas checks. The shared loss at 1000 M is capped at six. The integrated S2 advance is 12.17 arcminutes per orbit. Time dilation and the hot spot light curve earn four each."
  }
}];

export const BLACKHOLE_GROUPS = [
  {key:'A',zh:'交付与运行',en:'Delivery & stability',max:12,layer:'base'},
  {key:'B',zh:'史瓦西光线',en:'Schwarzschild rays',max:12,layer:'base'},
  {key:'C',zh:'吸积盘与红移',en:'Accretion disk & redshift',max:14,layer:'base'},
  {key:'F',zh:'渲染与性能',en:'Rendering & performance',max:12,layer:'base'},
  {key:'G',zh:'交互与界面',en:'Interaction & interface',max:10,layer:'base'},
  {key:'H',zh:'克尔光线',en:'Kerr rays',max:12,layer:'advanced'},
  {key:'I',zh:'克尔吸积盘',en:'Kerr accretion disk',max:8,layer:'advanced'},
  {key:'J',zh:'轨道实验室',en:'Orbit laboratory',max:12,layer:'advanced'},
  {key:'R',zh:'真实尺度与 S2',en:'Physical scale & S2',max:6,layer:'advanced'},
  {key:'V',zh:'近似说明与自检',en:'Disclosures & self-checks',max:2,layer:'advanced'}
];

export function blackholeScore(work) {
  const s=work.score;
  const p=s.performanceDeduction;
  const performanceDeduction=p?.source==='author'&&Number.isFinite(p.points)?Math.max(0,Math.min(4,p.points)):0;
  const effectiveBase={...s.base,F3:{...s.base.F3,score:4-performanceDeduction}};
  const value=v=>typeof v==='number'?v:('score' in v?v.score:Object.values(v).reduce((a,b)=>a+b,0));
  const sum=o=>Object.values(o).reduce((a,v)=>a+value(v),0);
  const base=sum(effectiveBase),advanced=sum(s.advanced);
  const refund=(s.rootCauses||[]).reduce((a,r)=>a+Math.max(0,r.autoAfter-r.autoBefore-r.cap),0);
  const required=Math.min(100,base+advanced+refund);
  const free=Math.min(20,(s.free||[]).map(f=>f.usable?(1+f.number+f.computed+f.integrated):0).sort((a,b)=>b-a).slice(0,5).reduce((a,b)=>a+b,0));
  const tier=s.fatal?4:work.tier;
  const adjustment=tier===0?3:tier===2?-3:tier===3?-6:0;
  const exact=required+free+adjustment;
  const groups=Object.fromEntries(BLACKHOLE_GROUPS.map(g=>[g.key,Object.entries(g.layer==='base'?effectiveBase:s.advanced).filter(([k])=>k.startsWith(g.key)).reduce((a,[,v])=>a+value(v),0)]));
  return {base,advanced,refund,required,free,tier,adjustment,performanceDeduction,exact,total:Math.round(exact),groups};
}

export function blackholeRows(works, key='score', direction=-1) {
  const examples=works.filter(w=>w.example),ranked=works.filter(w=>!w.example);
  const get=w=>key==='score'?blackholeScore(w).exact:key==='tier'?blackholeScore(w).tier:
    key==='recommendation'?Array.from(w.recommendation||'').reduce((n,c)=>n+(c==='△'?1:c==='▽'?-1:0),0):w[key]??'';
  ranked.sort((a,b)=>{const x=get(a),y=get(b),v=typeof x==='number'&&typeof y==='number'?x-y:String(x).localeCompare(String(y));return v*direction||a.id.localeCompare(b.id);});
  return [...examples,...ranked];
}

export function blackholeTableRows(works, key, direction) {
  const groups = new Map();
  const rows = [];
  // Stable sort keeps the first published run as primary on an exact tie.
  const byScore = [...works].sort((a,b) => blackholeScore(b).exact - blackholeScore(a).exact);
  for (const work of byScore) {
    if (work.archived) continue;
    if (work.example) {
      rows.push(work);
      continue;
    }
    const name = work.variantGroup ?? work.model.replace(/ #\d+$/, '');
    const primary = groups.get(name);
    if (primary) {
      primary.alternates.push(work);
    } else {
      const row = {...work, variantName: name, alternates: []};
      groups.set(name, row);
      rows.push(row);
    }
  }
  return blackholeRows(rows, key, direction);
}
