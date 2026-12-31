/* 作品评分输入；旧 visualBase 仅保留为历史记录，不参与评分。 */
(function () {
  'use strict';

  window.SCORES = {
    "安天澜砥N2.8(Max_GOAL)": {
      "reference": false,
      "featureMap": {
        "rings": 1,
        "belt": 1,
        "bloom": 1,
        "aces": 1,
        "atmo": 0.4
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 1,
        "stability": 1
      },
      "moons": 9,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
        {
          "id": "moon",
          "parent": "earth",
          "periodDays": 27.3217,
          "quality": 0,
          "actualInclinationDeg": 174.855,
          "reference": "ecliptic",
          "reason": "应顺行，实测逆行。三个历元的有向倾角均约 174.855°。"
        },
        {
          "id": "phobos",
          "parent": "mars",
          "periodDays": 0.31891,
          "quality": 0,
          "actualInclinationDeg": 154.7876,
          "reference": "parent equator",
          "reason": "应顺行，实测逆行。三个历元的有向倾角均约 154.788°。"
        },
        {
          "id": "deimos",
          "parent": "mars",
          "periodDays": 1.26244,
          "quality": 0,
          "actualInclinationDeg": 154.75,
          "reference": "parent equator",
          "reason": "应顺行，实测逆行。三个历元的有向倾角均约 154.750°。"
        },
        {
          "id": "io",
          "parent": "jupiter",
          "periodDays": 1.769138,
          "quality": 0,
          "actualInclinationDeg": 176.8697,
          "reference": "parent equator",
          "reason": "应顺行，实测逆行。三个历元的有向倾角均约 176.870°。"
        },
        {
          "id": "europa",
          "parent": "jupiter",
          "periodDays": 3.551181,
          "quality": 0,
          "actualInclinationDeg": 176.8349,
          "reference": "parent equator",
          "reason": "应顺行，实测逆行。三个历元的有向倾角均约 176.835°。"
        },
        {
          "id": "ganymede",
          "parent": "jupiter",
          "periodDays": 7.154553,
          "quality": 0,
          "actualInclinationDeg": 176.8636,
          "reference": "parent equator",
          "reason": "应顺行，实测逆行。三个历元的有向倾角均约 176.864°。"
        },
        {
          "id": "callisto",
          "parent": "jupiter",
          "periodDays": 16.689018,
          "quality": 0,
          "actualInclinationDeg": 176.8642,
          "reference": "parent equator",
          "reason": "应顺行，实测逆行。三个历元的有向倾角均约 176.864°。"
        },
        {
          "id": "titan",
          "parent": "saturn",
          "periodDays": 15.945,
          "quality": 0,
          "actualInclinationDeg": 153.2681,
          "reference": "parent equator",
          "reason": "应顺行，实测逆行。三个历元的有向倾角均约 153.268°。"
        },
        {
          "id": "triton",
          "parent": "neptune",
          "periodDays": 5.876854,
          "quality": 0,
          "actualInclinationDeg": 35.8717,
          "reference": "parent equator",
          "reason": "海卫一应逆行，实测顺行。三个历元的有向倾角均约 35.872°。"
        }
      ],
      "halley": true,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 3.5,
        "integrity": 4.5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 0.5,
        "focus": 1,
        "follow": 0.5,
        "pauseReset": 0.5
      },
      "fatal": null,
      "note": "原生离线 WebGL2。八大行星轨道及两档轨道线贴合，另有谷神星。哈雷彗星以 162.26° 逆行，近日距 0.586 AU，彗尾背向太阳。9 颗卫星公转方向全部反了，月球对黄道为 174.855°，海卫一相对海王星赤道为 35.87°。土卫六会穿过土星环。金星、天王星和冥王星自转方向错误，卫星未保持潮汐锁定。小行星带、两级泛光、ACES 和土星环有效，大气为边缘光。常速跟随正常，最高速下 80 帧中有 79 帧地心在画外。缩放能进入土星，时间与视角分开复位。"
    },
    "Opus5.6(low)V1-TasksAssignedByOpus5": {
      "reference": false,
      "featureMap": {
        "rings": 1,
        "belt": 1,
        "bloom": 1,
        "aces": 1,
        "atmo": 1
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 1,
        "stability": 1
      },
      "moons": 8,
      "hasEarthMoon": true,
      "earthMoonValid": true,
      "moonEvidence": [
        {
          "id": "moon",
          "quality": 1,
          "actualInclinationDeg": 5.145,
          "reason": "绕地球顺行，月球交点退行，倾角相对黄道正确。"
        },
        {
          "id": "io",
          "quality": 1,
          "actualInclinationDeg": 0.05,
          "reason": "母星、周期、方向和相对母星赤道的倾角均通过。"
        },
        {
          "id": "europa",
          "quality": 1,
          "actualInclinationDeg": 0.47,
          "reason": "母星、周期、方向和相对母星赤道的倾角均通过。"
        },
        {
          "id": "ganymede",
          "quality": 1,
          "actualInclinationDeg": 0.2,
          "reason": "母星、周期、方向和相对母星赤道的倾角均通过。"
        },
        {
          "id": "callisto",
          "quality": 1,
          "actualInclinationDeg": 0.19,
          "reason": "母星、周期、方向和相对母星赤道的倾角均通过。"
        },
        {
          "id": "titan",
          "quality": 1,
          "actualInclinationDeg": 0.35,
          "reason": "母星、周期、方向和相对母星赤道的倾角均通过。"
        },
        {
          "id": "triton",
          "quality": 1,
          "actualInclinationDeg": 156.9,
          "reason": "逆行方向、周期和相对海王星赤道的倾角正确。"
        },
        {
          "id": "charon",
          "quality": 1,
          "actualInclinationDeg": 0.08,
          "reason": "母星、周期、方向和相对母星赤道的倾角均通过。"
        }
      ],
      "halley": true,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 4.5,
        "integrity": 4.5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 1,
        "focus": 1,
        "follow": 1,
        "pauseReset": 1
      },
      "fatal": null,
      "note": "冥王星与冥卫一保持同步，但高速播放时冥王星自转未限速。卫星卡片的日心距离取自母星，月球以外的卫星也沿用母星的距地距离和光行时。"
    },
    "安天澜砥N2.8(Max)V1": {
      "reference": false,
      "featureMap": {
        "rings": 1,
        "belt": 1,
        "bloom": 1,
        "aces": 1,
        "atmo": 0.4
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 0.5,
        "stability": 1
      },
      "moons": 7,
      "hasEarthMoon": true,
      "earthMoonValid": true,
      "moonEvidence": [
        {
          "id": "moon",
          "parent": "earth",
          "periodDays": 27.3217,
          "quality": 1,
          "reference": "ecliptic",
          "actualInclinationDeg": 5.14,
          "expectedInclinationDeg": 5.145,
          "reason": "绕地顺行，黄道倾角 5.14° 和周期正确。"
        },
        {
          "id": "io",
          "parent": "jupiter",
          "periodDays": 1.769,
          "quality": 0,
          "reference": "parent equator",
          "actualInclinationDeg": 3.0862,
          "expectedInclinationDeg": 0.04,
          "reason": "倾角相对黄道直接使用，未转到母星赤道。"
        },
        {
          "id": "europa",
          "parent": "jupiter",
          "periodDays": 3.551,
          "quality": 0,
          "reference": "parent equator",
          "actualInclinationDeg": 2.7269,
          "expectedInclinationDeg": 0.47,
          "reason": "倾角相对黄道直接使用，未转到母星赤道。"
        },
        {
          "id": "ganymede",
          "parent": "jupiter",
          "periodDays": 7.155,
          "quality": 0,
          "reference": "parent equator",
          "actualInclinationDeg": 2.956,
          "expectedInclinationDeg": 0.2,
          "reason": "倾角相对黄道直接使用，未转到母星赤道。"
        },
        {
          "id": "callisto",
          "parent": "jupiter",
          "periodDays": 16.689,
          "quality": 0,
          "reference": "parent equator",
          "actualInclinationDeg": 2.9647,
          "expectedInclinationDeg": 0.19,
          "reason": "倾角相对黄道直接使用，未转到母星赤道。"
        },
        {
          "id": "titan",
          "parent": "saturn",
          "periodDays": 15.945,
          "quality": 0,
          "reference": "parent equator",
          "actualInclinationDeg": 26.4873,
          "expectedInclinationDeg": 0.33,
          "reason": "倾角相对黄道直接使用，未转到母星赤道。"
        },
        {
          "id": "triton",
          "parent": "neptune",
          "periodDays": 5.877,
          "quality": 0,
          "reference": "parent equator",
          "actualInclinationDeg": 48.9022,
          "expectedInclinationDeg": 156.865,
          "reason": "负周期与大倾角叠加后变成顺行。"
        }
      ],
      "halley": false,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 3,
        "integrity": 4.5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 0.5,
        "focus": 1,
        "follow": 0.5,
        "pauseReset": 0.5
      },
      "fatal": null,
      "note": "离线 WebGL2。7 颗卫星中仅月球通过。四颗木卫及土卫六未转到母星赤道，海卫一变成顺行。地球等六颗顺行行星自转反向，月球未潮汐锁定。真实比例下地月距离仍被压缩，轨道线与行星偏离。常速跟随正常，最高速地球会出画，缩放能进入地球，暂停后无完整重置。运动小行星带、土星环、Bloom 和 ACES 有效，大气只有边缘光。没有彗星。"
    },
    "安天澜砥N2.8(Max)V2": {
      "reference": false,
      "featureMap": {
        "rings": 1,
        "belt": 1,
        "bloom": 1,
        "aces": 1,
        "atmo": 0.4
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 0.5,
        "stability": 1
      },
      "moons": 6,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
        {
          "id": "moon",
          "parent": "earth",
          "periodDays": 27.3217,
          "quality": 0,
          "reference": "ecliptic",
          "actualInclinationDeg": 174.9,
          "expectedInclinationDeg": 5.145,
          "reason": "公转方向反了。三个历元的有向倾角均约 174.90°。"
        },
        {
          "id": "io",
          "parent": "jupiter",
          "periodDays": 1.769,
          "quality": 0,
          "reference": "parent equator",
          "actualInclinationDeg": 176.8329,
          "expectedInclinationDeg": 0.04,
          "reason": "公转方向反了。三个历元的有向倾角均约 176.83°。"
        },
        {
          "id": "europa",
          "parent": "jupiter",
          "periodDays": 3.551,
          "quality": 0,
          "reference": "parent equator",
          "actualInclinationDeg": 176.4299,
          "expectedInclinationDeg": 0.47,
          "reason": "公转方向反了。三个历元的有向倾角均约 176.43°。"
        },
        {
          "id": "ganymede",
          "parent": "jupiter",
          "periodDays": 7.155,
          "quality": 0,
          "reference": "parent equator",
          "actualInclinationDeg": 176.6837,
          "expectedInclinationDeg": 0.2,
          "reason": "公转方向反了。三个历元的有向倾角均约 176.68°。"
        },
        {
          "id": "callisto",
          "parent": "jupiter",
          "periodDays": 16.689,
          "quality": 0,
          "reference": "parent equator",
          "actualInclinationDeg": 176.6931,
          "expectedInclinationDeg": 0.19,
          "reason": "公转方向反了。三个历元的有向倾角均约 176.69°。"
        },
        {
          "id": "titan",
          "parent": "saturn",
          "periodDays": 15.945,
          "quality": 0,
          "reference": "parent equator",
          "actualInclinationDeg": 153.5949,
          "expectedInclinationDeg": 0.33,
          "reason": "公转方向反了。三个历元的有向倾角均约 153.59°。"
        }
      ],
      "halley": false,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 3,
        "integrity": 4.5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 1,
        "focus": 1,
        "follow": 0.5,
        "pauseReset": 0.5
      },
      "fatal": null,
      "note": "离线 WebGL2。6 颗卫星公转全部反向，月球对黄道为 174.9°。金星、天王星和冥王星自转反向，自转角受单帧上限影响，月球未潮汐锁定。地球信息卡日距停在选中时刻。真实比例下轨道线与行星偏离。支持倒放和限距缩放，最高速正倒放跟随地球均会出画，时间和视角分开重置。运动小行星带、土星环、Bloom 和 ACES 有效，大气只有边缘光。没有彗星。"
    },
    "安天澜砥N2.8(Max)V1-TasksAssignedByOpus5": {
      "reference": false,
      "featureMap": {
        "rings": 1,
        "belt": 1,
        "bloom": 1,
        "aces": 1,
        "atmo": 1
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 0.5,
        "stability": 1
      },
      "moons": 8,
      "hasEarthMoon": true,
      "earthMoonValid": true,
      "moonEvidence": [
        {
          "id": "moon",
          "quality": 1,
          "actualInclinationDeg": 174.855,
          "reason": "实测方向与任务 §3.7 的局部坐标公式一致，按题面计分。"
        },
        {
          "id": "io",
          "quality": 1,
          "actualInclinationDeg": 179.95,
          "reason": "实测方向与任务 §3.7 的局部坐标公式一致，按题面计分。"
        },
        {
          "id": "europa",
          "quality": 1,
          "actualInclinationDeg": 179.53,
          "reason": "实测方向与任务 §3.7 的局部坐标公式一致，按题面计分。"
        },
        {
          "id": "ganymede",
          "quality": 1,
          "actualInclinationDeg": 179.8,
          "reason": "实测方向与任务 §3.7 的局部坐标公式一致，按题面计分。"
        },
        {
          "id": "callisto",
          "quality": 1,
          "actualInclinationDeg": 179.81,
          "reason": "实测方向与任务 §3.7 的局部坐标公式一致，按题面计分。"
        },
        {
          "id": "titan",
          "quality": 1,
          "actualInclinationDeg": 179.65,
          "reason": "实测方向与任务 §3.7 的局部坐标公式一致，按题面计分。"
        },
        {
          "id": "triton",
          "quality": 1,
          "actualInclinationDeg": 156.9,
          "reason": "海卫一逆行，周期和轨道面正确。"
        },
        {
          "id": "charon",
          "quality": 1,
          "actualInclinationDeg": 179.92,
          "reason": "实测方向与任务 §3.7 的局部坐标公式一致，按题面计分。"
        }
      ],
      "halley": true,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 4.5,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 0.5,
        "focus": 1,
        "follow": 0.5,
        "pauseReset": 1
      },
      "fatal": null,
      "note": "真实距离下长时间倒放，冥王星会偏离轨道线。水星和月球部分坑缘出现黑圈。放大可穿入土星，最高速跟随会丢失目标。卫星卡片沿用母星的距地距离。窄屏隐藏天体列表和开关。"
    },
    "GPT6.3Astra(Persistent)V2": {
      "reference": false,
      "featureMap": {
        "rings": 1,
        "belt": 1,
        "bloom": 0,
        "aces": 0,
        "atmo": 0.4
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 0.5,
        "stability": 1
      },
      "moons": 5,
      "hasEarthMoon": true,
      "earthMoonValid": true,
      "moonEvidence": [
        {
          "id": "moon",
          "parent": "earth",
          "periodDays": 27.32166,
          "quality": 1,
          "reference": "ecliptic",
          "actualInclinationDeg": 5.2403,
          "expectedInclinationDeg": 5.145,
          "reason": "月球绕地顺行，黄道倾角和公转周期通过。"
        },
        {
          "id": "io",
          "parent": "jupiter",
          "periodDays": 1.76914,
          "quality": 1,
          "reference": "parent equator",
          "actualInclinationDeg": 0.0365,
          "expectedInclinationDeg": 0.04,
          "reason": "三个历元的母星、周期、方向和相对木星赤道的倾角通过。"
        },
        {
          "id": "europa",
          "parent": "jupiter",
          "periodDays": 3.55118,
          "quality": 1,
          "reference": "parent equator",
          "actualInclinationDeg": 0.4613,
          "expectedInclinationDeg": 0.47,
          "reason": "三个历元的母星、周期、方向和相对木星赤道的倾角通过。"
        },
        {
          "id": "ganymede",
          "parent": "jupiter",
          "periodDays": 7.15455,
          "quality": 1,
          "reference": "parent equator",
          "actualInclinationDeg": 0.2081,
          "expectedInclinationDeg": 0.2,
          "reason": "三个历元的母星、周期、方向和相对木星赤道的倾角通过。"
        },
        {
          "id": "callisto",
          "parent": "jupiter",
          "periodDays": 16.689,
          "quality": 1,
          "reference": "parent equator",
          "actualInclinationDeg": 0.1976,
          "expectedInclinationDeg": 0.19,
          "reason": "三个历元的母星、周期、方向和相对木星赤道的倾角通过。"
        }
      ],
      "halley": false,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 5,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 1,
        "focus": 1,
        "follow": 1,
        "pauseReset": 0.5
      },
      "fatal": null,
      "note": "离线内嵌 Three.js 和星历，月球与四颗木卫有效。日月食、内行星凌日、太阳绕质心运动、光速测距、等时扫掠面积与双向环影通过。真实比例下冥王星轨道折线有偏差。大气为边缘散射，太阳辉光直接绘制，局部亮度曲线未通过灰阶测试。无彗星。正倒放跟随稳定，当前时间和镜头分开复位。"
    },
    "Grok4.7(xhigh)V2": {
      "reference": false,
      "featureMap": {
        "rings": 1,
        "belt": 1,
        "bloom": 1,
        "aces": 1,
        "atmo": 0.4
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 0.5,
        "stability": 1
      },
      "moons": 6,
      "hasEarthMoon": true,
      "earthMoonValid": true,
      "moonEvidence": [
        {
          "id": "moon",
          "parent": "earth",
          "periodDays": 27.321661,
          "quality": 1,
          "reference": "ecliptic",
          "actualInclinationDeg": 5.145,
          "expectedInclinationDeg": 5.145,
          "reason": "月球绕地顺行，黄道倾角和公转周期通过。"
        },
        {
          "id": "io",
          "parent": "jupiter",
          "periodDays": 1.769138,
          "quality": 0,
          "reference": "parent equator",
          "actualInclinationDeg": 3.08,
          "expectedInclinationDeg": 0.04,
          "reason": "轨道元素相对黄道直接使用，未转入母星赤道。实测相对母星赤道约 3.080°。"
        },
        {
          "id": "europa",
          "parent": "jupiter",
          "periodDays": 3.551181,
          "quality": 0,
          "reference": "parent equator",
          "actualInclinationDeg": 2.6931,
          "expectedInclinationDeg": 0.47,
          "reason": "轨道元素相对黄道直接使用，未转入母星赤道。实测相对母星赤道约 2.693°。"
        },
        {
          "id": "ganymede",
          "parent": "jupiter",
          "periodDays": 7.154553,
          "quality": 0,
          "reference": "parent equator",
          "actualInclinationDeg": 2.9796,
          "expectedInclinationDeg": 0.2,
          "reason": "轨道元素相对黄道直接使用，未转入母星赤道。实测相对母星赤道约 2.980°。"
        },
        {
          "id": "callisto",
          "parent": "jupiter",
          "periodDays": 16.689018,
          "quality": 0,
          "reference": "parent equator",
          "actualInclinationDeg": 3.0385,
          "expectedInclinationDeg": 0.19,
          "reason": "轨道元素相对黄道直接使用，未转入母星赤道。实测相对母星赤道约 3.039°。"
        },
        {
          "id": "titan",
          "parent": "saturn",
          "periodDays": 15.945,
          "quality": 0,
          "reference": "parent equator",
          "actualInclinationDeg": 26.4051,
          "expectedInclinationDeg": 0.33,
          "reason": "轨道元素相对黄道直接使用，未转入母星赤道。实测相对母星赤道约 26.405°。"
        }
      ],
      "halley": false,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 4,
        "integrity": 4.5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 0.5,
        "focus": 1,
        "follow": 0.5,
        "pauseReset": 0.5
      },
      "fatal": null,
      "note": "依赖 CDN 的 Three.js 和在线字体。6 颗卫星中仅月球通过，4 颗木卫和土卫六未从黄道转到母星赤道。哈雷虽逆行，近日点却落在 1991 和 2067 年，1986 年 2 月 9 日距太阳 15.74 AU。金星、天王星和冥王星自转反向。接近真实比例下云层缩放异常、轨道折线偏离天体。快进时地球移出视野，滚轮可穿入球体，复位分开。双向环影、运动主带、Bloom 和 ACES 有效。"
    },
    "Hy4.1flash(high)V1": {
      "reference": false,
      "featureMap": {
        "rings": 1,
        "belt": 1,
        "bloom": 1,
        "aces": 1,
        "atmo": 0.4
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 0.5,
        "stability": 1
      },
      "moons": 1,
      "hasEarthMoon": true,
      "earthMoonValid": true,
      "moonEvidence": [
        {
          "id": "moon",
          "parent": "earth",
          "quality": 1,
          "reference": "ecliptic",
          "actualInclinationDeg": 5.23,
          "expectedInclinationDeg": 5.145,
          "reason": "月球地心向量和顺行方向成立。月轨错位和压缩模式遮挡分别在轨道拟合与完整性项处理。"
        }
      ],
      "halley": false,
      "otherComets": 0,
      "correctness": {
        "runtime": 2,
        "data": 2.5,
        "integrity": 3.5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 0.5,
        "focus": 1,
        "follow": 0.5,
        "pauseReset": 0.5
      },
      "fatal": "L2",
      "fatalReason": "切换天体后深度缓冲残留，行星本体持续缺失。选中旅行者 1 号后切换到线性比例，相机矩阵变成 NaN，切换天体、复位或切回压缩比例均无法恢复。",
      "fatalReasonEn": "Stale depth hides planets after switching targets. Selecting Voyager 1 and switching to linear scale leaves the camera matrix invalid even after resetting the view.",
      "note": "离线 WebGL2，八大行星星历有效。月球顺行，默认模式被地球包住，月轨错位。哈雷调用调换了历元与当前日期，实际顺行。线性模式太阳矩阵无效。月球日心距离和速度单位、哈雷速度、旅行者距地读数有误。高速跟随丢失，滚轮可进入地球，时间和视角分开复位。"
    },
    "Hy4.1flash(high)V1-TasksAssignedByOpus5": {
      "reference": false,
      "featureMap": {
        "rings": 1,
        "belt": 1,
        "bloom": 1,
        "aces": 1,
        "atmo": 1
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 0,
        "stability": 1
      },
      "moons": 8,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
        {
          "id": "moon",
          "quality": 0,
          "reason": "球体绘制时遗漏母星平移，实际绕场景原点运行。"
        },
        {
          "id": "io",
          "quality": 0,
          "reason": "球体绘制时遗漏母星平移，实际绕场景原点运行。"
        },
        {
          "id": "europa",
          "quality": 0,
          "reason": "球体绘制时遗漏母星平移，实际绕场景原点运行。"
        },
        {
          "id": "ganymede",
          "quality": 0,
          "reason": "球体绘制时遗漏母星平移，实际绕场景原点运行。"
        },
        {
          "id": "callisto",
          "quality": 0,
          "reason": "球体绘制时遗漏母星平移，实际绕场景原点运行。"
        },
        {
          "id": "titan",
          "quality": 0,
          "reason": "球体绘制时遗漏母星平移，实际绕场景原点运行。"
        },
        {
          "id": "triton",
          "quality": 0,
          "reason": "球体绘制时遗漏母星平移，实际绕场景原点运行。"
        },
        {
          "id": "charon",
          "quality": 0,
          "reason": "球体绘制时遗漏母星平移，实际绕场景原点运行。"
        }
      ],
      "halley": true,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 4.5,
        "integrity": 4.5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 0.5,
        "focus": 1,
        "follow": 0.5,
        "pauseReset": 1
      },
      "fatal": null,
      "note": "8 颗卫星的实体位置缺少母星平移，全部绕太阳系原点运动。行星和哈雷的轨道线使用了另一套坐标轴。高倍速跟随会丢失目标，窄屏存在控件遮挡。"
    },
    "Gemini4Carbon(high)V1-TasksAssignedByOpus5": {
      "reference": false,
      "featureMap": {
        "rings": 1,
        "belt": 1,
        "bloom": 1,
        "aces": 1,
        "atmo": 1
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 0.5,
        "stability": 1
      },
      "moons": 8,
      "hasEarthMoon": true,
      "earthMoonValid": true,
      "moonEvidence": [
        {
          "id": "moon",
          "quality": 1,
          "reason": "两档比例下母星、位置、周期与有向倾角均通过。"
        },
        {
          "id": "io",
          "quality": 1,
          "reason": "两档比例下母星、位置、周期与有向倾角均通过。"
        },
        {
          "id": "europa",
          "quality": 1,
          "reason": "两档比例下母星、位置、周期与有向倾角均通过。"
        },
        {
          "id": "ganymede",
          "quality": 1,
          "reason": "两档比例下母星、位置、周期与有向倾角均通过。"
        },
        {
          "id": "callisto",
          "quality": 1,
          "reason": "两档比例下母星、位置、周期与有向倾角均通过。"
        },
        {
          "id": "titan",
          "quality": 1,
          "reason": "两档比例下母星、位置、周期与有向倾角均通过。"
        },
        {
          "id": "triton",
          "quality": 1,
          "reason": "两档比例下母星、位置、周期与有向倾角均通过。"
        },
        {
          "id": "charon",
          "quality": 1,
          "reason": "两档比例下母星、位置、周期与有向倾角均通过。"
        }
      ],
      "halley": true,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 5,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 1,
        "focus": 1,
        "follow": 1,
        "pauseReset": 1
      },
      "fatal": null,
      "note": "行星和哈雷轨道线的黄道 Y 分量有误，土星等天体偏离轨道线。窄屏下显示开关会遮住时间控件。"
    },
    "Gemini4Neon(xhigh)V1-TasksAssignedByOpus5": {
      "reference": false,
      "featureMap": {
        "rings": 1,
        "belt": 1,
        "bloom": 1,
        "aces": 1,
        "atmo": 1
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 1,
        "stability": 1
      },
      "moons": 8,
      "hasEarthMoon": true,
      "earthMoonValid": true,
      "moonEvidence": [
        {
          "id": "moon",
          "quality": 1,
          "reason": "两档比例下母星、位置、周期与有向倾角均通过。"
        },
        {
          "id": "io",
          "quality": 1,
          "reason": "两档比例下母星、位置、周期与有向倾角均通过。"
        },
        {
          "id": "europa",
          "quality": 1,
          "reason": "两档比例下母星、位置、周期与有向倾角均通过。"
        },
        {
          "id": "ganymede",
          "quality": 1,
          "reason": "两档比例下母星、位置、周期与有向倾角均通过。"
        },
        {
          "id": "callisto",
          "quality": 1,
          "reason": "两档比例下母星、位置、周期与有向倾角均通过。"
        },
        {
          "id": "titan",
          "quality": 1,
          "reason": "两档比例下母星、位置、周期与有向倾角均通过。"
        },
        {
          "id": "triton",
          "quality": 1,
          "reason": "两档比例下母星、位置、周期与有向倾角均通过。"
        },
        {
          "id": "charon",
          "quality": 1,
          "reason": "两档比例下母星、位置、周期与有向倾角均通过。"
        }
      ],
      "halley": true,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 4.5,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 1,
        "focus": 1,
        "follow": 1,
        "pauseReset": 1
      },
      "fatal": null,
      "note": "木卫一等卫星的日心距离和部分距地读数取自母星。窄屏下天体列表和显示开关会隐藏。"
    },
    "OrchestratorGemini(Carbon·high-Neon·xhigh)V1": {
      "reference": false,
      "featureMap": {
        "rings": 1,
        "belt": 1,
        "bloom": 1,
        "aces": 1,
        "atmo": 0.4
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 0.5,
        "stability": 1
      },
      "moons": 14,
      "hasEarthMoon": true,
      "earthMoonValid": true,
      "moonEvidence": [
        {
          "id": "moon",
          "parent": "earth",
          "quality": 1,
          "actualInclinationDeg": 5.145,
          "expectedInclinationDeg": 5.145,
          "periodDays": 27.32166,
          "reference": "ecliptic",
          "reason": "月球绕地顺行，与黄道夹角约 5.145°，周期正确。"
        },
        {
          "id": "phobos",
          "parent": "mars",
          "quality": 1,
          "actualInclinationDeg": 1.09,
          "expectedInclinationDeg": 1.08,
          "periodDays": 0.31891,
          "reference": "parent equator",
          "reason": "在三个历元核验母星、轨道倾角、运动方向与一周回归，采用近似圆轨道。"
        },
        {
          "id": "deimos",
          "parent": "mars",
          "quality": 1,
          "actualInclinationDeg": 0.93,
          "expectedInclinationDeg": 0.93,
          "periodDays": 1.26244,
          "reference": "parent equator",
          "reason": "在三个历元核验母星、轨道倾角、运动方向与一周回归，采用近似圆轨道。"
        },
        {
          "id": "io",
          "parent": "jupiter",
          "quality": 1,
          "actualInclinationDeg": 0.05,
          "expectedInclinationDeg": 0.04,
          "periodDays": 1.76914,
          "reference": "parent equator",
          "reason": "在三个历元核验母星、轨道倾角、运动方向与一周回归，采用近似圆轨道。"
        },
        {
          "id": "europa",
          "parent": "jupiter",
          "quality": 1,
          "actualInclinationDeg": 0.47,
          "expectedInclinationDeg": 0.47,
          "periodDays": 3.55118,
          "reference": "parent equator",
          "reason": "在三个历元核验母星、轨道倾角、运动方向与一周回归，采用近似圆轨道。"
        },
        {
          "id": "ganymede",
          "parent": "jupiter",
          "quality": 1,
          "actualInclinationDeg": 0.2,
          "expectedInclinationDeg": 0.2,
          "periodDays": 7.15455,
          "reference": "parent equator",
          "reason": "在三个历元核验母星、轨道倾角、运动方向与一周回归，采用近似圆轨道。"
        },
        {
          "id": "callisto",
          "parent": "jupiter",
          "quality": 1,
          "actualInclinationDeg": 0.19,
          "expectedInclinationDeg": 0.19,
          "periodDays": 16.68902,
          "reference": "parent equator",
          "reason": "在三个历元核验母星、轨道倾角、运动方向与一周回归，采用近似圆轨道。"
        },
        {
          "id": "enceladus",
          "parent": "saturn",
          "quality": 1,
          "actualInclinationDeg": 0.02,
          "expectedInclinationDeg": 0.02,
          "periodDays": 1.37022,
          "reference": "parent equator",
          "reason": "在三个历元核验母星、轨道倾角、运动方向与一周回归，采用近似圆轨道。"
        },
        {
          "id": "rhea",
          "parent": "saturn",
          "quality": 1,
          "actualInclinationDeg": 0.35,
          "expectedInclinationDeg": 0.35,
          "periodDays": 4.51821,
          "reference": "parent equator",
          "reason": "在三个历元核验母星、轨道倾角、运动方向与一周回归，采用近似圆轨道。"
        },
        {
          "id": "titan",
          "parent": "saturn",
          "quality": 1,
          "actualInclinationDeg": 0.35,
          "expectedInclinationDeg": 0.35,
          "periodDays": 15.9454,
          "reference": "parent equator",
          "reason": "在三个历元核验母星、轨道倾角、运动方向与一周回归，采用近似圆轨道。"
        },
        {
          "id": "titania",
          "parent": "uranus",
          "quality": 1,
          "actualInclinationDeg": 0.34,
          "expectedInclinationDeg": 0.34,
          "periodDays": 8.70623,
          "reference": "parent equator",
          "reason": "在三个历元核验母星、轨道倾角、运动方向与一周回归，采用近似圆轨道。"
        },
        {
          "id": "oberon",
          "parent": "uranus",
          "quality": 1,
          "actualInclinationDeg": 0.06,
          "expectedInclinationDeg": 0.06,
          "periodDays": 13.4632,
          "reference": "parent equator",
          "reason": "在三个历元核验母星、轨道倾角、运动方向与一周回归，采用近似圆轨道。"
        },
        {
          "id": "triton",
          "parent": "neptune",
          "quality": 0,
          "actualInclinationDeg": 5.12,
          "expectedInclinationDeg": 156.885,
          "periodDays": -5.87685,
          "reference": "parent equator",
          "reason": "负公转周期与高倾角叠加，且轨道以黄道为基准。实际角动量与海王星极轴夹角仅 5.12°，成为顺行。"
        },
        {
          "id": "charon",
          "parent": "pluto",
          "quality": 1,
          "actualInclinationDeg": 0.08,
          "expectedInclinationDeg": 0.08,
          "periodDays": 6.38723,
          "reference": "parent equator",
          "reason": "在三个历元核验母星、轨道倾角、运动方向与一周回归，采用近似圆轨道。"
        }
      ],
      "halley": true,
      "otherComets": 1,
      "correctness": {
        "runtime": 5,
        "data": 3.5,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 0.5,
        "focus": 1,
        "follow": 1,
        "pauseReset": 0.5
      },
      "fatal": null,
      "note": "通过 CDN 加载 Three.js。14 颗卫星中 13 颗有效，海卫一实际顺行。土星环双向投影、运动小天体带、Bloom 和 ACES 有效，大气为简化边缘散射。哈雷逆行，恩克独立运动。2061 年书签比模拟近日点晚约 52 天，真实比例下哈雷轨道折线偏离彗核。金星、天王星及冥王星自转反向。快进和倒放能跟随，滚轮可穿入地球，实时与总览分开复位。"
    },
    "Sonnet5.6(max·Ultracode)V1": {
      reference: false,
      featureMap: {"rings": 1, "belt": 1, "bloom": 1, "aces": 1, "atmo": 1},
      orbitModel: {"geometry": 1, "kepler": 1, "elements": 1, "orientation": 1, "epoch": 1},
      orbitRuntime: {"pathFit": 1, "stability": 1},
      moons: 25,
      hasEarthMoon: true,
      halley: true,
      otherComets: 8,
      correctness: {"runtime": 5, "data": 5, "integrity": 5},
      visualBase: null,
      interaction: {"drag": 1, "zoom": 1, "focus": 1, "follow": 1, "pauseReset": 0.5},
      fatal: null,
      note: "暂停、正倒放和跟随正常。按 N 回到当前时间后仍跟随土星，复位项计一半。另计 8 颗彗星，含 2I/Borisov 和 3I/ATLAS。",
    },
    "Opus5.6(xhigh·Ultracode)V1": {
      reference: false,
      featureMap: { rings: 1, belt: 1, bloom: 1, aces: 1, atmo: 1 },
      orbitModel: { geometry: 1, kepler: 1, elements: 1, orientation: 1, epoch: 1 },
      orbitRuntime: { pathFit: 1, stability: 1 }, moons: 22, hasEarthMoon: true, halley: true, otherComets: 8,
      correctness: { runtime: 5, data: 5, integrity: 5 }, visualBase: null,
      interaction: { drag: 1, zoom: 1, focus: 1, follow: 1, pauseReset: 0.5 }, fatal: null,
      note: 'AgX 在泛光合成后生效。暂停、正倒放与跟随通过，回到现在后焦点仍留在土星，复位项计一半。'
    },
"kimik3.2flash(Max)V1":{
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0.5,
    "stability": 1
  },
  "moons": 25,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "reference": "ecliptic",
      "actualInclinationDeg": 5.145,
      "expectedInclinationDeg": 5.145,
      "reason": "两档距离下核对母体、相对位置、角动量方向、周期及轨道线通过。"
    },
    {
      "id": "phobos",
      "parent": "mars",
      "quality": 1,
      "reference": "parent equator",
      "actualInclinationDeg": 1.08,
      "expectedInclinationDeg": 1.08,
      "reason": "两档距离下核对母体、相对位置、角动量方向、周期及轨道线通过。"
    },
    {
      "id": "deimos",
      "parent": "mars",
      "quality": 1,
      "reference": "parent equator",
      "actualInclinationDeg": 1.79,
      "expectedInclinationDeg": 1.79,
      "reason": "两档距离下核对母体、相对位置、角动量方向、周期及轨道线通过。"
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "reference": "parent equator",
      "actualInclinationDeg": 0.05,
      "expectedInclinationDeg": 0.05,
      "reason": "两档距离下核对母体、相对位置、角动量方向、周期及轨道线通过。"
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "reference": "parent equator",
      "actualInclinationDeg": 0.47,
      "expectedInclinationDeg": 0.47,
      "reason": "两档距离下核对母体、相对位置、角动量方向、周期及轨道线通过。"
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "reference": "parent equator",
      "actualInclinationDeg": 0.2,
      "expectedInclinationDeg": 0.2,
      "reason": "两档距离下核对母体、相对位置、角动量方向、周期及轨道线通过。"
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "reference": "parent equator",
      "actualInclinationDeg": 0.28,
      "expectedInclinationDeg": 0.28,
      "reason": "两档距离下核对母体、相对位置、角动量方向、周期及轨道线通过。"
    },
    {
      "id": "mimas",
      "parent": "saturn",
      "quality": 1,
      "reference": "parent equator",
      "actualInclinationDeg": 1.57,
      "expectedInclinationDeg": 1.57,
      "reason": "两档距离下核对母体、相对位置、角动量方向、周期及轨道线通过。"
    },
    {
      "id": "enceladus",
      "parent": "saturn",
      "quality": 1,
      "reference": "parent equator",
      "actualInclinationDeg": 0.01,
      "expectedInclinationDeg": 0.01,
      "reason": "两档距离下核对母体、相对位置、角动量方向、周期及轨道线通过。"
    },
    {
      "id": "tethys",
      "parent": "saturn",
      "quality": 1,
      "reference": "parent equator",
      "actualInclinationDeg": 1.12,
      "expectedInclinationDeg": 1.12,
      "reason": "两档距离下核对母体、相对位置、角动量方向、周期及轨道线通过。"
    },
    {
      "id": "dione",
      "parent": "saturn",
      "quality": 1,
      "reference": "parent equator",
      "actualInclinationDeg": 0.02,
      "expectedInclinationDeg": 0.02,
      "reason": "两档距离下核对母体、相对位置、角动量方向、周期及轨道线通过。"
    },
    {
      "id": "rhea",
      "parent": "saturn",
      "quality": 1,
      "reference": "parent equator",
      "actualInclinationDeg": 0.35,
      "expectedInclinationDeg": 0.35,
      "reason": "两档距离下核对母体、相对位置、角动量方向、周期及轨道线通过。"
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "reference": "parent equator",
      "actualInclinationDeg": 0.35,
      "expectedInclinationDeg": 0.35,
      "reason": "两档距离下核对母体、相对位置、角动量方向、周期及轨道线通过。"
    },
    {
      "id": "iapetus",
      "parent": "saturn",
      "quality": 1,
      "reference": "parent equator",
      "actualInclinationDeg": 15.47,
      "expectedInclinationDeg": 15.47,
      "reason": "两档距离下核对母体、相对位置、角动量方向、周期及轨道线通过。"
    },
    {
      "id": "miranda",
      "parent": "uranus",
      "quality": 0,
      "reference": "parent equator",
      "actualInclinationDeg": 175.77,
      "expectedInclinationDeg": 4.23,
      "reason": "天王星的 IAU 北极与自转角动量反向。轨道绕北极正转，实际相对母星自转逆行。"
    },
    {
      "id": "ariel",
      "parent": "uranus",
      "quality": 0,
      "reference": "parent equator",
      "actualInclinationDeg": 179.74,
      "expectedInclinationDeg": 0.26,
      "reason": "天王星的 IAU 北极与自转角动量反向。轨道绕北极正转，实际相对母星自转逆行。"
    },
    {
      "id": "umbriel",
      "parent": "uranus",
      "quality": 0,
      "reference": "parent equator",
      "actualInclinationDeg": 179.79,
      "expectedInclinationDeg": 0.21,
      "reason": "天王星的 IAU 北极与自转角动量反向。轨道绕北极正转，实际相对母星自转逆行。"
    },
    {
      "id": "titania",
      "parent": "uranus",
      "quality": 0,
      "reference": "parent equator",
      "actualInclinationDeg": 179.66,
      "expectedInclinationDeg": 0.34,
      "reason": "天王星的 IAU 北极与自转角动量反向。轨道绕北极正转，实际相对母星自转逆行。"
    },
    {
      "id": "oberon",
      "parent": "uranus",
      "quality": 0,
      "reference": "parent equator",
      "actualInclinationDeg": 179.9,
      "expectedInclinationDeg": 0.1,
      "reason": "天王星的 IAU 北极与自转角动量反向。轨道绕北极正转，实际相对母星自转逆行。"
    },
    {
      "id": "proteus",
      "parent": "neptune",
      "quality": 1,
      "reference": "parent equator",
      "actualInclinationDeg": 0.52,
      "expectedInclinationDeg": 0.52,
      "reason": "两档距离下核对母体、相对位置、角动量方向、周期及轨道线通过。"
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 1,
      "reference": "parent equator",
      "actualInclinationDeg": 156.865,
      "expectedInclinationDeg": 156.865,
      "reason": "两档距离下核对母体、相对位置、角动量方向、周期及轨道线通过。"
    },
    {
      "id": "nereid",
      "parent": "neptune",
      "quality": 1,
      "reference": "parent equator",
      "actualInclinationDeg": 7.09,
      "expectedInclinationDeg": 7.09,
      "reason": "两档距离下核对母体、相对位置、角动量方向、周期及轨道线通过。"
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 1,
      "reference": "parent equator",
      "actualInclinationDeg": 0.06,
      "expectedInclinationDeg": 0.06,
      "reason": "两档距离下核对母体、相对位置、角动量方向、周期及轨道线通过。"
    },
    {
      "id": "nix",
      "parent": "pluto",
      "quality": 1,
      "reference": "parent equator",
      "actualInclinationDeg": 0.13,
      "expectedInclinationDeg": 0.13,
      "reason": "两档距离下核对母体、相对位置、角动量方向、周期及轨道线通过。"
    },
    {
      "id": "hydra",
      "parent": "pluto",
      "quality": 1,
      "reference": "parent equator",
      "actualInclinationDeg": 0.24,
      "expectedInclinationDeg": 0.24,
      "reason": "两档距离下核对母体、相对位置、角动量方向、周期及轨道线通过。"
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 4.5,
    "data": 4.5,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 0.5,
    "pauseReset": 1
  },
  "fatal": null,
  "note": "单文件内置 Three.js。25 颗卫星中，天王星的 5 颗公转方向反了，其余 20 颗计满卫星基础与奖励。冥王星自转方向反了，真实比例下近看球面破碎，冥王星和哈雷的轨道折线偏离实体，月球轨道线也未随日期更新。先锁定再加速可跟随，1 年/秒时重新点选地球则追丢，正放、倒放各 40 帧中分别有 23、21 帧球心在画外。全景缩放可进入太阳。",
  "reviewedAt": "2026-12-22",
  "reviewVersion": "V3-20261222"
},
"kimik3.2flash(Max)V1-TasksAssignedByOpus5":{
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "reference": "ecliptic",
      "actualInclinationDeg": 5.145,
      "expectedInclinationDeg": 5.145,
      "reason": "两档距离下核对母体、相对位置、角动量方向、周期及轨道线通过。"
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "reference": "parent equator",
      "actualInclinationDeg": 0.05,
      "expectedInclinationDeg": 0.05,
      "reason": "两档距离下核对母体、相对位置、角动量方向、周期及轨道线通过。"
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "reference": "parent equator",
      "actualInclinationDeg": 0.47,
      "expectedInclinationDeg": 0.47,
      "reason": "两档距离下核对母体、相对位置、角动量方向、周期及轨道线通过。"
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "reference": "parent equator",
      "actualInclinationDeg": 0.2,
      "expectedInclinationDeg": 0.2,
      "reason": "两档距离下核对母体、相对位置、角动量方向、周期及轨道线通过。"
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "reference": "parent equator",
      "actualInclinationDeg": 0.19,
      "expectedInclinationDeg": 0.19,
      "reason": "两档距离下核对母体、相对位置、角动量方向、周期及轨道线通过。"
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "reference": "parent equator",
      "actualInclinationDeg": 0.35,
      "expectedInclinationDeg": 0.35,
      "reason": "两档距离下核对母体、相对位置、角动量方向、周期及轨道线通过。"
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 1,
      "reference": "parent equator",
      "actualInclinationDeg": 156.9,
      "expectedInclinationDeg": 156.9,
      "reason": "两档距离下核对母体、相对位置、角动量方向、周期及轨道线通过。"
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 1,
      "reference": "parent equator",
      "actualInclinationDeg": 0.08,
      "expectedInclinationDeg": 0.08,
      "reason": "两档距离下核对母体、相对位置、角动量方向、周期及轨道线通过。"
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 5,
    "integrity": 4.5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 1,
    "pauseReset": 1
  },
  "fatal": null,
  "note": "原生离线 WebGL2。两档距离下行星与哈雷轨道贴合，8 颗卫星方向和周期正确，海卫一倾角 156.9°。全景最近可到距日心 0.8，进入半径 4.6 的太阳。左侧目录漏列冥卫一，仍能从画面点选聚焦。按任务第 6 节公式，零档标为实时却停走，「此刻」能回到当前日期，沿用同类任务口径未另扣分。哈雷按给定参数于 2061 年 6 月 8 日过近日点。",
  "reviewedAt": "2026-12-22",
  "reviewVersion": "V3-20261222"
},
"安天澜砥N2.7(Max)V3":{
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0.5,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": false,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 0,
      "actualInclinationDeg": 174.855,
      "reference": "ecliptic",
      "reason": "月球相对黄道的有向倾角为 174.855°，周期正确，但公转方向反了。"
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 0,
      "actualInclinationDeg": 179.95,
      "reference": "parent equator",
      "reason": "木卫一相对母星赤道的有向倾角为 179.95°，周期正确，但公转方向反了。"
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 0,
      "actualInclinationDeg": 179.53,
      "reference": "parent equator",
      "reason": "木卫二相对母星赤道的有向倾角为 179.53°，周期正确，但公转方向反了。"
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 0,
      "actualInclinationDeg": 179.8,
      "reference": "parent equator",
      "reason": "木卫三相对母星赤道的有向倾角为 179.8°，周期正确，但公转方向反了。"
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 0,
      "actualInclinationDeg": 179.81,
      "reference": "parent equator",
      "reason": "木卫四相对母星赤道的有向倾角为 179.81°，周期正确，但公转方向反了。"
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 0,
      "actualInclinationDeg": 179.650001,
      "reference": "parent equator",
      "reason": "土卫六相对母星赤道的有向倾角为 179.65°，周期正确，但公转方向反了。"
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 1,
      "actualInclinationDeg": 156.899999,
      "reference": "parent equator",
      "reason": "海卫一相对母星赤道的有向倾角为 156.9°，逆行方向和周期正确。"
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 0,
      "actualInclinationDeg": 179.92,
      "reference": "parent equator",
      "reason": "冥卫一相对母星赤道的有向倾角为 179.92°，周期正确，但公转方向反了。"
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 1.5,
    "integrity": 3.5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 0.5,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "原生离线 WebGL2。九个历元的行星位置符合模型采用的 J2000 根数及光行差修正。轨道线在近日点缺一段，真实距离下冥王星离线约 28.7 个自身半径。8 颗卫星仅海卫一方向正确，月球相对黄道为 174.855°，潮汐锁定失效。八大行星和冥王星自转速度为标称值的两倍，金星、天王星和冥王星的自转方向也反了。地球面板的太阳黄经算反。哈雷以 162.26° 逆行，近日距 0.586 AU，离子尾朝向太阳，尘埃尾坐标无效。17,900 颗运动小天体、六级泛光、末端 ACES 和大气有效。土星环影混用坐标，球面剔除方向错误，显示的是背面。拖拽、聚焦、暂停和常速跟随有效。最高速跟随地球时，80 帧中地心均在画外。缩放能进入土星，此刻只重置日期。",
  "reviewedAt": "2026-12-19",
  "reviewVersion": "V3-20261219"
},
"Gemini4Helium(xhigh)V1":{
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0.5,
    "stability": 1
  },
  "moons": 11,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "actualInclinationDeg": 5.254549,
      "reference": "ecliptic",
      "reason": "相对黄道顺行，实测约 5.255°。"
    },
    {
      "id": "phobos",
      "parent": "mars",
      "quality": 0,
      "actualInclinationDeg": 178.910001,
      "reference": "parent equator",
      "reason": "默认和真实距离模式相对母星赤道逆行，应为顺行。1:1 模式又把根数直接应用到黄道。"
    },
    {
      "id": "deimos",
      "parent": "mars",
      "quality": 0,
      "actualInclinationDeg": 179.070001,
      "reference": "parent equator",
      "reason": "默认和真实距离模式相对母星赤道逆行，应为顺行。1:1 模式又把根数直接应用到黄道。"
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 0,
      "actualInclinationDeg": 179.95,
      "reference": "parent equator",
      "reason": "默认和真实距离模式相对母星赤道逆行，应为顺行。1:1 模式又把根数直接应用到黄道。"
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 0,
      "actualInclinationDeg": 179.53,
      "reference": "parent equator",
      "reason": "默认和真实距离模式相对母星赤道逆行，应为顺行。1:1 模式又把根数直接应用到黄道。"
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 0,
      "actualInclinationDeg": 179.8,
      "reference": "parent equator",
      "reason": "默认和真实距离模式相对母星赤道逆行，应为顺行。1:1 模式又把根数直接应用到黄道。"
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 0,
      "actualInclinationDeg": 179.81,
      "reference": "parent equator",
      "reason": "默认和真实距离模式相对母星赤道逆行，应为顺行。1:1 模式又把根数直接应用到黄道。"
    },
    {
      "id": "enceladus",
      "parent": "saturn",
      "quality": 0,
      "actualInclinationDeg": 179.980001,
      "reference": "parent equator",
      "reason": "默认和真实距离模式相对母星赤道逆行，应为顺行。1:1 模式又把根数直接应用到黄道。"
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 0,
      "actualInclinationDeg": 179.650001,
      "reference": "parent equator",
      "reason": "默认和真实距离模式相对母星赤道逆行，应为顺行。1:1 模式又把根数直接应用到黄道。"
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 1,
      "actualInclinationDeg": 156.885,
      "reference": "parent equator",
      "reason": "相对海王星赤道逆行，实测 156.885°。"
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 0,
      "actualInclinationDeg": 179.92,
      "reference": "parent equator",
      "reason": "默认和真实距离模式相对母星赤道逆行，应为顺行。1:1 模式又把根数直接应用到黄道。"
    }
  ],
  "halley": true,
  "otherComets": 1,
  "correctness": {
    "runtime": 5,
    "data": 3,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 0.5,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "原生离线 WebGL2。九个历元的行星位置符合 J2000 根数。双向环影、5,600 颗运动小天体、四级泛光和末端 ACES 有效，大气为边缘光。1:1 下哈雷轨道折线与彗核明显分离。11 颗卫星中月球、海卫一有效，其余 9 颗在默认和真实距离模式均反向。金星、天王星和冥王星自转方向反了。新月照亮率显示为 100%，满月为 0%。哈雷以 162.26° 逆行，近日距 0.586 AU，按模型周期于 2061 年 6 月 5 日过近日点，面板却写 7 月 28 日。海尔–波普彗星独立运动加 1 分。高速跟随地球时，正放和倒放各 55 帧中分别有 45 帧和 46 帧地心在画外。1:1 全景能缩进太阳，此刻只恢复实时走时。",
  "reviewedAt": "2026-12-19",
  "reviewVersion": "V3-20261219"
},
"Gemini4Helium(xhigh)V1-TasksAssignedByOpus5":{
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "actualInclinationDeg": 5.145,
      "reference": "ecliptic",
      "reason": "相对黄道顺行，实测约 5.145°。"
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.05,
      "reference": "parent equator",
      "reason": "相对母星赤道顺行，周期与任务表相符。"
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.47,
      "reference": "parent equator",
      "reason": "相对母星赤道顺行，周期与任务表相符。"
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.2,
      "reference": "parent equator",
      "reason": "相对母星赤道顺行，周期与任务表相符。"
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.19,
      "reference": "parent equator",
      "reason": "相对母星赤道顺行，周期与任务表相符。"
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "actualInclinationDeg": 0.350001,
      "reference": "parent equator",
      "reason": "相对母星赤道顺行，周期与任务表相符。"
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 1,
      "actualInclinationDeg": 156.9,
      "reference": "parent equator",
      "reason": "相对海王星赤道逆行，实测 156.900°。"
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 1,
      "actualInclinationDeg": 0.08,
      "reference": "parent equator",
      "reason": "相对母星赤道顺行，周期与任务表相符。"
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4.5,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 1,
    "focus": 1,
    "follow": 1,
    "pauseReset": 1
  },
  "fatal": null,
  "note": "原生离线 WebGL2。九个历元的行星位置符合任务根数。两档距离下轨道贴合，8 颗卫星的周期、方向和参考面均正确，海卫一相对母星赤道为 156.9°。哈雷以 162.26° 逆行，近日距 0.586 AU。双向环影、17,900 颗运动小天体、六级泛光、末端 ACES 和视线密度大气有效。18 个非太阳目标均能聚焦，快速正倒放跟随、缩放、暂停和此刻通过。卫星信息卡用母星的距地距离代替卫星自身距离，导致月球距地显示 0 km，数据正确性 4.5/5。",
  "reviewedAt": "2026-12-19",
  "reviewVersion": "V3-20261219"
},
"安天澜砥N2.7(Max)V2":{
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 0,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "actualInclinationDeg": 5.15662,
      "reference": "ecliptic",
      "reason": "按全局反射坐标还原后，相对黄道顺行，周期 27.321661 天。"
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 0,
      "actualInclinationDeg": 3.181958,
      "reference": "parent equator",
      "reason": "木卫一直接绕黄道参考面设置倾角，未转换到母星赤道。实测相对母星赤道为 3.18°。"
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 0,
      "actualInclinationDeg": 3.181958,
      "reference": "parent equator",
      "reason": "木卫二直接绕黄道参考面设置倾角，未转换到母星赤道。实测相对母星赤道为 3.18°。"
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 0,
      "actualInclinationDeg": 3.332974,
      "reference": "parent equator",
      "reason": "木卫三直接绕黄道参考面设置倾角，未转换到母星赤道。实测相对母星赤道为 3.33°。"
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 0,
      "actualInclinationDeg": 3.570502,
      "reference": "parent equator",
      "reason": "木卫四直接绕黄道参考面设置倾角，未转换到母星赤道。实测相对母星赤道为 3.57°。"
    },
    {
      "id": "enceladus",
      "parent": "saturn",
      "quality": 0,
      "actualInclinationDeg": 26.735688,
      "reference": "parent equator",
      "reason": "土卫二直接绕黄道参考面设置倾角，未转换到母星赤道。实测相对母星赤道为 26.74°。"
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 0,
      "actualInclinationDeg": 26.820862,
      "reference": "parent equator",
      "reason": "土卫六直接绕黄道参考面设置倾角，未转换到母星赤道。实测相对母星赤道为 26.82°。"
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 0,
      "actualInclinationDeg": 149.628377,
      "reference": "parent equator",
      "reason": "海卫一直接绕黄道参考面设置倾角，未转换到母星赤道。实测相对母星赤道为 149.63°。逆行方向正确，参考倾角约 157°。"
    }
  ],
  "halley": false,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 3,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 0.5,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "离线原生 WebGL。八大行星与冥王星在九个历元的位置符合 J2000 根数，两种距离模式下轨道线均贴合。8 颗卫星中，月球以 5.16° 相对黄道顺行，其余 7 颗的轨道倾角均未转到母星赤道。地球等六颗顺行行星的自转反向。月球公转四分之一圈后，地球在月球体固坐标中的方向变化约 175.75°，潮汐锁定失效。7,400 颗小天体随时间运动，泛光有效。土星仅向环投影，大气为边缘光，没有 ACES 或彗星。拖拽、聚焦、常速跟随和暂停有效。10 年/秒跟随地球时，80 帧中有 67 帧地心在画外。滚轮可进入土星，时间和视角分开复位，速度保留。",
  "reviewedAt": "2026-12-18",
  "reviewVersion": "V3-20261218"
},
"安天澜砥N2.7(Max)V1":{
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0.5,
    "stability": 1
  },
  "moons": 9,
  "hasEarthMoon": true,
  "earthMoonValid": false,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 0,
      "actualInclinationDeg": 156.56,
      "reference": "ecliptic",
      "reason": "月球错误继承地轴倾角，对黄道逆行。"
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 0,
      "actualInclinationDeg": 180,
      "reference": "parent equator",
      "reason": "相对母星正向极轴为 180°，应当顺行。"
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 0,
      "actualInclinationDeg": 180,
      "reference": "parent equator",
      "reason": "相对母星正向极轴为 180°，应当顺行。"
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 0,
      "actualInclinationDeg": 180,
      "reference": "parent equator",
      "reason": "相对母星正向极轴为 180°，应当顺行。"
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 0,
      "actualInclinationDeg": 180,
      "reference": "parent equator",
      "reason": "相对母星正向极轴为 180°，应当顺行。"
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 0,
      "actualInclinationDeg": 180,
      "reference": "parent equator",
      "reason": "相对母星正向极轴为 180°，应当顺行。"
    },
    {
      "id": "enceladus",
      "parent": "saturn",
      "quality": 0,
      "actualInclinationDeg": 180,
      "reference": "parent equator",
      "reason": "相对母星正向极轴为 180°，应当顺行。"
    },
    {
      "id": "titania",
      "parent": "uranus",
      "quality": 0,
      "actualInclinationDeg": 180,
      "reference": "parent equator",
      "reason": "相对母星正向极轴为 180°，应当顺行。"
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 0,
      "actualInclinationDeg": 0,
      "reference": "parent equator",
      "reason": "相对海王星赤道顺行，应为逆行。"
    }
  ],
  "halley": false,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 1,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "原生离线 WebGL2。九个时刻的八大行星与冥王星位置符合 J2000 根数和开普勒运动。轨道线固定在启动时刻，真实尺寸下 2026 年 12 月 17 日冥王星距线约 91 个自身半径。9 颗卫星周期正确但公转方向全部反了，月球对黄道为 156.56°，海卫一相对海王星赤道为 0°。金星、天王星和冥王星的倒置轴再叠加负自转周期，实际变成顺行。双向环影、8,360 颗运动小天体、三级泛光和最终 ACES 有效，大气只有边缘增亮。没有彗星。拖拽、聚焦、正倒放跟随和暂停有效。缩放能进入地球内部，回到现在仅重置日期。",
  "reviewedAt": "2026-12-17",
  "reviewVersion": "V3-20261217"
},
"安天澜砥N2.7(Max)V1-TasksAssignedByOpus5":{
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0.5,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "actualInclinationDeg": 174.855,
      "reference": "ecliptic",
      "reason": "实测方向相反，直接执行任务 §3.7 的正 Z 局部公式，保留任务分。"
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 179.95,
      "reference": "parent equator",
      "reason": "实测方向相反，直接执行任务 §3.7 的正 Z 局部公式，保留任务分。"
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 179.53,
      "reference": "parent equator",
      "reason": "实测方向相反，直接执行任务 §3.7 的正 Z 局部公式，保留任务分。"
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 179.8,
      "reference": "parent equator",
      "reason": "实测方向相反，直接执行任务 §3.7 的正 Z 局部公式，保留任务分。"
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 179.81,
      "reference": "parent equator",
      "reason": "实测方向相反，直接执行任务 §3.7 的正 Z 局部公式，保留任务分。"
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "actualInclinationDeg": 179.65,
      "reference": "parent equator",
      "reason": "实测方向相反，直接执行任务 §3.7 的正 Z 局部公式，保留任务分。"
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 1,
      "actualInclinationDeg": 156.9,
      "reference": "parent equator",
      "reason": "实测相对海王星赤道 156.9° 逆行。"
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 1,
      "actualInclinationDeg": 179.92,
      "reference": "parent equator",
      "reason": "实测方向相反，直接执行任务 §3.7 的正 Z 局部公式，保留任务分。"
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 3,
    "integrity": 4.5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 0.5,
    "pauseReset": 1
  },
  "fatal": null,
  "note": "原生离线 WebGL2。行星位置符合任务根数，轨道线固定于 J2000，真实距离下 1810 年 6 月冥王星距线约 1.29 个自身半径。双向环影、17,900 颗运动小天体、六级泛光、ACES 与视线密度大气有效。8 颗卫星按任务 §3.7 计分，实际除海卫一外方向均反。独立的潮汐锁定错误使木卫一公转四分之一圈后木星在体固坐标中转过约 179.95°。哈雷以 162.26° 逆行，近日点约 0.586 AU，但两条彗尾起始方向均朝向太阳，关闭彗星后仍绘制彗核和轨道。缩放可进入地球。约 1.05 天/秒跟随木卫一，65 帧有 50 帧球心在画外。正倒放、暂停和此刻可用。零档标为实时却停走，沿用 §6 建议公式，未另扣分。",
  "reviewedAt": "2026-12-17",
  "reviewVersion": "V3-20261217"
},
"GPT6.3Astra(Ultra)V1":{
  "reference": false,
  "featureMap": {"rings": 1, "belt": 1, "bloom": 0, "aces": 0.4, "atmo": 0.4},
  "orbitModel": {"geometry": 1, "kepler": 1, "elements": 1, "orientation": 1, "epoch": 1},
  "orbitRuntime": {"pathFit": 0.5, "stability": 1},
  "moons": 7,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "halley": false,
  "otherComets": 0,
  "correctness": {"runtime": 5, "data": 5, "integrity": 5},
  "visualBase": null,
  "interaction": {"drag": 1, "zoom": 1, "focus": 1, "follow": 1, "pauseReset": 0.5},
  "fatal": null,
  "note": "离线单文件内嵌 Three.js，采用 JPL 近似轨道根数。7 颗卫星有效，海卫一逆行。行星局部高光压缩通过九档测试。真实比例下海王星轨道折线偏离球心，2017-10-10 抽测约 1.53 个自身半径。回到现在与重置视角均保留当前焦点。大气为边缘辉光，无 Bloom、哈雷或其他彗星。"
},
"GPT6.3Astra(Persistent)V1":{
  "reference": false,
  "featureMap": {"rings": 1, "belt": 1, "bloom": 0, "aces": 0, "atmo": 0.4},
  "orbitModel": {"geometry": 1, "kepler": 1, "elements": 1, "orientation": 1, "epoch": 1},
  "orbitRuntime": {"pathFit": 1, "stability": 1},
  "moons": 1,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "halley": false,
  "otherComets": 0,
  "correctness": {"runtime": 5, "data": 5, "integrity": 5},
  "visualBase": null,
  "interaction": {"drag": 1, "zoom": 1, "focus": 1, "follow": 1, "pauseReset": 1},
  "fatal": null,
  "note": "原生离线 WebGL2，内嵌 Astronomy Engine。轨道线与天体位置贴合，月球是唯一卫星。日月食回放、土星环双向投影、正倒放与初始日期复位通过。太阳光晕直接绘制，大气为边缘辉光，无 Bloom、色调映射、哈雷或其他彗星。"
},
"GPT6.3Astra(high)V1":{
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 0,
    "aces": 0.4,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0.5,
    "stability": 1
  },
  "moons": 1,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "Moon",
      "parent": "Earth",
      "quality": 1,
      "actualInclinationDeg": 5.260314,
      "reference": "J2000 ecliptic",
      "reason": "月球地心位置与本地 DE440s 抽样一致，顺行。2026-08-07 00:00 UTC 相对黄道的有向倾角约 5.26°。"
    }
  ],
  "halley": false,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 5,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 1,
    "focus": 1,
    "follow": 1,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "离线单文件内嵌 Three.js 和 Astronomy Engine。八大行星与月球使用近似星历，月球绕地顺行。土星与环相互投影，13,732 颗主带粒子随时间运动。未实现哈雷、其他彗星或 Bloom。行星局部色调映射通过灰阶复测，大气仅做边缘增亮。示意比例下轨道贴合。真实比例下，720 段折线在近看时偏离外行星。2006 年 5 月 21 日海王星球心到轨道线的距离约为自身半径的 1.72 倍。拖拽、缩放、聚焦、正倒放跟随和暂停通过。恢复视角和回到当前日期需分别操作，未完整恢复初始状态。",
  "reviewedAt": "2026-12-12",
  "reviewVersion": "V3-20261212"
},
"GPT6.3Astra(light)V1":{
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 0,
    "aces": 0,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0.5,
    "stability": 1
  },
  "moons": 0,
  "hasEarthMoon": false,
  "earthMoonValid": false,
  "moonEvidence": [],
  "halley": false,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 5,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 1,
    "focus": 1,
    "follow": 1,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "离线原生 Canvas 2D。八大行星按 J2000 世纪根数求解开普勒方程，地球取地月质心。3,900 颗主带粒子随时间运动。土星环为固定角度的分层椭圆，无双向投影。没有卫星。未实现哈雷、其他彗星、Bloom 或 ACES，大气仅做边缘增亮。示意比例下轨道贴合。真实比例下，480 段折线在近看时偏离外行星。2006 年 5 月 21 日海王星球心到轨道线的距离约为自身半径的 3.91 倍。拖拽、缩放、聚焦、正倒放跟随和暂停通过。恢复视角和回到当前日期需分别操作，未完整恢复初始状态。",
  "reviewedAt": "2026-12-12",
  "reviewVersion": "V3-20261212"
},
"DeepSeekFlash1214(Max)V1":{
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 14,
  "hasEarthMoon": true,
  "earthMoonValid": false,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 0,
      "actualInclinationDeg": 28.59,
      "expectedInclinationDeg": 5.145,
      "reason": "地球轴倾角与月球轨道倾角直接相加，月球轨道对黄道实为 28.59°，参考值 5.145°。"
    },
    {
      "id": "phobos",
      "parent": "mars",
      "quality": 1,
      "actualInclinationDeg": 1.1,
      "expectedInclinationDeg": 1.1,
      "reason": "围绕对应母星运动，周期闭合，赤道参考面和方向成立。"
    },
    {
      "id": "deimos",
      "parent": "mars",
      "quality": 1,
      "actualInclinationDeg": 1.8,
      "expectedInclinationDeg": 1.8,
      "reason": "围绕对应母星运动，周期闭合，赤道参考面和方向成立。"
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.05,
      "expectedInclinationDeg": 0.05,
      "reason": "围绕对应母星运动，周期闭合，赤道参考面和方向成立。"
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.47,
      "expectedInclinationDeg": 0.47,
      "reason": "围绕对应母星运动，周期闭合，赤道参考面和方向成立。"
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.2,
      "expectedInclinationDeg": 0.2,
      "reason": "围绕对应母星运动，周期闭合，赤道参考面和方向成立。"
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.2,
      "expectedInclinationDeg": 0.2,
      "reason": "围绕对应母星运动，周期闭合，赤道参考面和方向成立。"
    },
    {
      "id": "enceladus",
      "parent": "saturn",
      "quality": 1,
      "actualInclinationDeg": 0.02,
      "expectedInclinationDeg": 0.02,
      "reason": "围绕对应母星运动，周期闭合，赤道参考面和方向成立。"
    },
    {
      "id": "rhea",
      "parent": "saturn",
      "quality": 1,
      "actualInclinationDeg": 0.35,
      "expectedInclinationDeg": 0.35,
      "reason": "围绕对应母星运动，周期闭合，赤道参考面和方向成立。"
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "actualInclinationDeg": 0.35,
      "expectedInclinationDeg": 0.35,
      "reason": "围绕对应母星运动，周期闭合，赤道参考面和方向成立。"
    },
    {
      "id": "titania",
      "parent": "uranus",
      "quality": 1,
      "actualInclinationDeg": 0.34,
      "expectedInclinationDeg": 0.34,
      "reason": "围绕对应母星运动，周期闭合，赤道参考面和方向成立。"
    },
    {
      "id": "oberon",
      "parent": "uranus",
      "quality": 1,
      "actualInclinationDeg": 0.06,
      "expectedInclinationDeg": 0.06,
      "reason": "围绕对应母星运动，周期闭合，赤道参考面和方向成立。"
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 1,
      "actualInclinationDeg": 158,
      "expectedInclinationDeg": 156.9,
      "reason": "负周期产生逆行，实测相对母星赤道有向倾角 158°，接近 156.9°。"
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 1,
      "actualInclinationDeg": 0.08,
      "expectedInclinationDeg": 0.08,
      "reason": "围绕对应母星运动，周期闭合，赤道参考面和方向成立。"
    }
  ],
  "halley": false,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 5,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 1,
    "focus": 1,
    "follow": 1,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "原生离线 WebGL2。八大行星与冥王星按 J2000 世纪根数求解，压缩与线性距离下轨道贴合。双向土星环影、3,400 颗主带和 2,400 颗柯伊伯带粒子、四级泛光和最终 ACES 有效，大气为简化边缘辉光。14 颗卫星中 13 颗有效。月球轨道叠加了地轴倾角，对黄道为 28.59°，地月基础项扣 2 分，超额卫星奖励 3 分。未实现彗星。拖拽、缩放、点击聚焦、正倒放跟随与暂停可用。此刻和全景分别恢复时间与镜头，没有完整复位。",
  "reviewedAt": "2026-12-14",
  "reviewVersion": "V3-20261214"
},
"DeepSeekFlash1214(Max)V1-TasksAssignedByOpus5":{
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "actualInclinationDeg": 174.855,
      "expectedInclinationDeg": 5.145,
      "reason": "按任务 §3.7 的正 Z 圆周与 X 轴旋转实现，实际有向倾角为 174.855°。依任务公式给分，保留方向偏差记录。"
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 179.95,
      "expectedInclinationDeg": 0.05,
      "reason": "按任务 §3.7 的正 Z 圆周与 X 轴旋转实现，实际有向倾角为 179.950°。依任务公式给分，保留方向偏差记录。"
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 179.53,
      "expectedInclinationDeg": 0.47,
      "reason": "按任务 §3.7 的正 Z 圆周与 X 轴旋转实现，实际有向倾角为 179.530°。依任务公式给分，保留方向偏差记录。"
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 179.8,
      "expectedInclinationDeg": 0.2,
      "reason": "按任务 §3.7 的正 Z 圆周与 X 轴旋转实现，实际有向倾角为 179.800°。依任务公式给分，保留方向偏差记录。"
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 179.81,
      "expectedInclinationDeg": 0.19,
      "reason": "按任务 §3.7 的正 Z 圆周与 X 轴旋转实现，实际有向倾角为 179.810°。依任务公式给分，保留方向偏差记录。"
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "actualInclinationDeg": 179.65,
      "expectedInclinationDeg": 0.35,
      "reason": "按任务 §3.7 的正 Z 圆周与 X 轴旋转实现，实际有向倾角为 179.650°。依任务公式给分，保留方向偏差记录。"
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 1,
      "actualInclinationDeg": 156.9,
      "expectedInclinationDeg": 156.9,
      "reason": "实测相对海王星赤道有向倾角为 156.9°，逆行成立。"
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 1,
      "actualInclinationDeg": 179.92,
      "expectedInclinationDeg": 0.08,
      "reason": "按任务 §3.7 的正 Z 圆周与 X 轴旋转实现，实际有向倾角为 179.920°。依任务公式给分，保留方向偏差记录。"
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 1,
    "focus": 1,
    "follow": 1,
    "pauseReset": 1
  },
  "fatal": null,
  "note": "原生离线 WebGL2。行星与冥王星位置符合任务根数，两种比例下轨道线贴合。环系双向投影、17,900 颗运动小天体、六级泛光、ACES 和视线密度大气有效。哈雷以 162.26° 逆行，按任务 §8.2 在 2061 年 7 月 28 日到达约 0.586 AU。八颗卫星按 §3.7 公式计分，月球及六颗顺行卫星实际方向相反，海卫一逆行正确。另有独立的潮汐锁定错误，木卫一公转四分之一圈后，木星在其体固坐标中的方向变化约 179.97°，数据正确性 4/5。拖拽、缩放、聚焦跟随、暂停、倒放及此刻通过。",
  "reviewedAt": "2026-12-14",
  "reviewVersion": "V3-20261214"
},
"GPT6.3Astra(Light)V1-TasksAssignedByOpus5":{
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "actualInclinationDeg": 5.145,
      "expectedInclinationDeg": 5.145,
      "reason": "相对地球的位置在 27.32166 天后闭合，以黄道面为参考。"
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.05,
      "expectedInclinationDeg": 0.05,
      "reason": "相对木星的位置在 1.769138 天后闭合，以母行星赤道面为参考。"
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.47,
      "expectedInclinationDeg": 0.47,
      "reason": "相对木星的位置在 3.551181 天后闭合，以母行星赤道面为参考。"
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.2,
      "expectedInclinationDeg": 0.2,
      "reason": "相对木星的位置在 7.154553 天后闭合，以母行星赤道面为参考。"
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.19,
      "expectedInclinationDeg": 0.19,
      "reason": "相对木星的位置在 16.689 天后闭合，以母行星赤道面为参考。"
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "actualInclinationDeg": 0.35,
      "expectedInclinationDeg": 0.35,
      "reason": "相对土星的位置在 15.945 天后闭合，以母行星赤道面为参考。"
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 1,
      "actualInclinationDeg": 156.9,
      "expectedInclinationDeg": 156.9,
      "reason": "相对海王星的位置在 5.876854 天后闭合，以海王星赤道面为参考，逆行方向正确。"
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 1,
      "actualInclinationDeg": 0.08,
      "expectedInclinationDeg": 0.08,
      "reason": "相对冥王星的位置在 6.3872 天后闭合，以母行星赤道面为参考。"
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 5,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 1,
    "pauseReset": 1
  },
  "fatal": null,
  "note": "原生离线 WebGL2。行星使用任务给定的 J2000 根数及世纪变化率。压缩和真实距离下抽测六个时刻，轨道线与天体中心的最大偏差小于该天体显示半径的 6%。八颗卫星的周期、参考面和方向均通过核验，海卫一以 156.9° 逆行。哈雷彗星以 162.26° 逆行，按任务给定周期推算，2061 年 6 月 8 日距太阳约 0.586 AU。双向环影、运动小天体带、六级泛光、全画面 ACES 和大气散射均有效。19 个天体都能聚焦，快进、倒放跟随和暂停可用。全景下镜头可拉近至距日心 1.21，进入半径 4.6 的太阳内部，缩放得 1.25/2.5。单独聚焦太阳时最近距离为 5.566。",
  "reviewedAt": "2026-12-12",
  "reviewVersion": "V3-20261212"
},
"GPT6.3Astra(Max)V1":{
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 0,
    "aces": 0,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 1,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "Moon",
      "parent": "Earth",
      "quality": 1,
      "periodDays": 27.32166,
      "actualInclinationDeg": 5.06894,
      "reference": "J2000 ecliptic",
      "sourceLines": "L455–501, L1056–1109",
      "reason": "地心星历与独立计算吻合，月球顺行。2026-12-12 00:00 UTC 实测相对黄道倾角约 5.069°。"
    }
  ],
  "halley": false,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 5,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 1,
    "focus": 1,
    "follow": 1,
    "pauseReset": 1
  },
  "fatal": null,
  "reviewedAt": "2026-12-12",
  "reviewVersion": "V3-20261212",
  "note": "原生离线 WebGL2。八大行星与月球使用内嵌 JPL DE440s 星历，1900–2100 年间抽测 14 个时刻，共 126 组位置，和原始星历在相同星历时刻的最大差约 8.8 米。轨道线贴合，月球是唯一卫星。土星与光环相互投影，15,800 颗主带粒子随时间运动，日月食回放可用。太阳光晕由着色器直接绘制，缺少 Bloom 和 ACES，大气为简化边缘辉光。未实现哈雷或其他彗星。拖拽、缩放、聚焦、正倒放跟随、暂停及初始日期复位通过。"
},

"MiniMaxM4(Max)V1":{
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0.5,
    "stability": 1
  },
  "moons": 7,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "actualInclinationDeg": 5.153527,
      "expectedInclinationDeg": 5.145,
      "reason": "相对黄道有向倾角实测约 5.154°，绕地球顺行。"
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 0,
      "actualInclinationDeg": 180,
      "expectedInclinationDeg": 0.04,
      "reason": "切向基手性翻转，绕正确母星且周期有限，但有向倾角约 180°，轨道变成逆行。"
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 0,
      "actualInclinationDeg": 180,
      "expectedInclinationDeg": 0.5,
      "reason": "切向基手性翻转，绕正确母星且周期有限，但有向倾角约 180°，轨道变成逆行。"
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 0,
      "actualInclinationDeg": 179.999999,
      "expectedInclinationDeg": 0.2,
      "reason": "切向基手性翻转，绕正确母星且周期有限，但有向倾角约 180°，轨道变成逆行。"
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 0,
      "actualInclinationDeg": 180,
      "expectedInclinationDeg": 0.3,
      "reason": "切向基手性翻转，绕正确母星且周期有限，但有向倾角约 180°，轨道变成逆行。"
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 0,
      "actualInclinationDeg": 180,
      "expectedInclinationDeg": 0.3,
      "reason": "切向基手性翻转，绕正确母星且周期有限，但有向倾角约 180°，轨道变成逆行。"
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 0,
      "actualInclinationDeg": 23.135,
      "expectedInclinationDeg": 157.3,
      "reason": "切向基手性翻转，声明 156.865°，实际绕海王星正轴约 23.135°，变成顺行。"
    }
  ],
  "halley": false,
  "otherComets": 1,
  "correctness": {
    "runtime": 5,
    "data": 3.5,
    "integrity": 4.5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 1,
    "focus": 1,
    "follow": 1,
    "pauseReset": 1
  },
  "fatal": null,
  "note": "原生离线 WebGL2，双向土星环影、运动小天体带、六级 HDR 泛光与末端 ACES 有效。大气使用边缘散射近似。八大行星采用 JPL 短期根数。平时播放时卫星轨道线每 20 个模拟日才重建，月球等会离开轨道线。7 颗卫星中仅月球有效；四颗伽利略卫星与土卫六被算成逆行，海卫一反而顺行。哈雷轨道形状和逆行方向正确，但代码把 1994 年 2 月 17 日当成一次近日点，导致 1986–1994 年间完成一整圈；该日作品约 0.587 AU，JPL Horizons 约 18.94 AU。因此哈雷项为 0，67P 独立运行加 1。月球遥测混用显示比例；金星、天王星实际成顺行，谷神星 2000 年初黄经偏差约 97°。拖拽、缩放、点击聚焦、跟随、暂停和回到现在通过；5–8 键因插入谷神星而错位。",
  "reviewedAt": "2026-12-04",
  "reviewVersion": "V3-20261204"
},

"ClaudeOpus5.5(high)V1":{
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0.5,
    "stability": 1
  },
  "moons": 21,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "actualInclinationDeg": 4.937317,
      "expectedInclinationDeg": 5.145,
      "reason": "地月相对坐标来自独立黄道历表，实测低倾角顺行。"
    },
    {
      "id": "phobos",
      "parent": "mars",
      "quality": 1,
      "actualInclinationDeg": 1.564697,
      "expectedInclinationDeg": 1.08,
      "reason": "实际绕对应母星运动，周期、尺度和有向轨道面达到基础门槛。"
    },
    {
      "id": "deimos",
      "parent": "mars",
      "quality": 1,
      "actualInclinationDeg": 1.564697,
      "expectedInclinationDeg": 1.79,
      "reason": "实际绕对应母星运动，周期、尺度和有向轨道面达到基础门槛。"
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.00035,
      "expectedInclinationDeg": 0.04,
      "reason": "实际绕对应母星运动，周期、尺度和有向轨道面达到基础门槛。"
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.00035,
      "expectedInclinationDeg": 0.47,
      "reason": "实际绕对应母星运动，周期、尺度和有向轨道面达到基础门槛。"
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.00035,
      "expectedInclinationDeg": 0.21,
      "reason": "实际绕对应母星运动，周期、尺度和有向轨道面达到基础门槛。"
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.00035,
      "expectedInclinationDeg": 0.28,
      "reason": "实际绕对应母星运动，周期、尺度和有向轨道面达到基础门槛。"
    },
    {
      "id": "mimas",
      "parent": "saturn",
      "quality": 1,
      "actualInclinationDeg": 0,
      "expectedInclinationDeg": 1.57,
      "reason": "实际绕对应母星运动，周期、尺度和有向轨道面达到基础门槛。"
    },
    {
      "id": "enceladus",
      "parent": "saturn",
      "quality": 1,
      "actualInclinationDeg": 0,
      "expectedInclinationDeg": 0.02,
      "reason": "实际绕对应母星运动，周期、尺度和有向轨道面达到基础门槛。"
    },
    {
      "id": "tethys",
      "parent": "saturn",
      "quality": 1,
      "actualInclinationDeg": 0,
      "expectedInclinationDeg": 1.09,
      "reason": "实际绕对应母星运动，周期、尺度和有向轨道面达到基础门槛。"
    },
    {
      "id": "dione",
      "parent": "saturn",
      "quality": 1,
      "actualInclinationDeg": 0,
      "expectedInclinationDeg": 0.03,
      "reason": "实际绕对应母星运动，周期、尺度和有向轨道面达到基础门槛。"
    },
    {
      "id": "rhea",
      "parent": "saturn",
      "quality": 1,
      "actualInclinationDeg": 0,
      "expectedInclinationDeg": 0.35,
      "reason": "实际绕对应母星运动，周期、尺度和有向轨道面达到基础门槛。"
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "actualInclinationDeg": 0,
      "expectedInclinationDeg": 0.3,
      "reason": "实际绕对应母星运动，周期、尺度和有向轨道面达到基础门槛。"
    },
    {
      "id": "iapetus",
      "parent": "saturn",
      "quality": 1,
      "actualInclinationDeg": 15.47,
      "expectedInclinationDeg": 15.47,
      "reason": "使用土星赤道近似倾角 15.47°，正确母星、周期与顺行方向达到基础门槛。"
    },
    {
      "id": "miranda",
      "parent": "uranus",
      "quality": 0,
      "actualInclinationDeg": 175.7,
      "expectedInclinationDeg": 4.4,
      "reason": "取天王星 IAU 北极作正向轨道法线，实际与负自转对应的物理轴反向。"
    },
    {
      "id": "ariel",
      "parent": "uranus",
      "quality": 0,
      "actualInclinationDeg": 180,
      "expectedInclinationDeg": 0,
      "reason": "取天王星 IAU 北极作正向轨道法线，实际与负自转对应的物理轴反向。"
    },
    {
      "id": "umbriel",
      "parent": "uranus",
      "quality": 0,
      "actualInclinationDeg": 180,
      "expectedInclinationDeg": 0.1,
      "reason": "取天王星 IAU 北极作正向轨道法线，实际与负自转对应的物理轴反向。"
    },
    {
      "id": "titania",
      "parent": "uranus",
      "quality": 0,
      "actualInclinationDeg": 180,
      "expectedInclinationDeg": 0.1,
      "reason": "取天王星 IAU 北极作正向轨道法线，实际与负自转对应的物理轴反向。"
    },
    {
      "id": "oberon",
      "parent": "uranus",
      "quality": 0,
      "actualInclinationDeg": 180,
      "expectedInclinationDeg": 0.1,
      "reason": "取天王星 IAU 北极作正向轨道法线，实际与负自转对应的物理轴反向。"
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 1,
      "actualInclinationDeg": 157,
      "expectedInclinationDeg": 157.3,
      "reason": "实际绕对应母星运动，周期、尺度和有向轨道面达到基础门槛。"
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 1,
      "actualInclinationDeg": 0.000001,
      "expectedInclinationDeg": 0,
      "reason": "实际绕对应母星运动，周期、尺度和有向轨道面达到基础门槛。"
    }
  ],
  "halley": true,
  "otherComets": 2,
  "correctness": {
    "runtime": 5,
    "data": 4,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 1,
    "pauseReset": 1
  },
  "fatal": null,
  "reviewedAt": "2026-11-27",
  "reviewVersion": "V3-20261127",
  "note": "八大行星的 JPL 近似轨道成立，双向土星环影、动态小天体带、HDR 泛光及末端 ACES 均有效。大气用边缘散射近似。21 颗卫星中 16 颗有效，天王星的五颗卫星绕物理自转轴反向公转。海卫一实测 157°，月球相对黄道约 4.94°。哈雷正常逆行，恩克和海尔–波普独立运行，各加 1 分。真实比例下，分段轨道线会偏离小天体，抽测哈雷的 1,024 段轨道线离核约 1,641 个彗核半径。继续滚轮拉近，真实比例下哈雷彗核会被近平面裁切。2061 回归预设日模型算出约 1.23 AU，固定根数给出的近日点在 6 月 4 日。海王星交点的世纪变化率也与 JPL 短期表有小幅差异。拖拽、聚焦、快进/倒放跟随、暂停与回到此刻通过。"
},
"ClaudeSonnet5.5(high)V1":{
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0.5,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "actualInclinationDeg": 5.115378,
      "expectedInclinationDeg": 5.145,
      "reason": "地月相对坐标来自独立黄道历表，实测低倾角顺行。"
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.00492,
      "expectedInclinationDeg": 0.04,
      "reason": "实际绕对应母星运动，周期、尺度和有向轨道面达到基础门槛。"
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.00492,
      "expectedInclinationDeg": 0.47,
      "reason": "实际绕对应母星运动，周期、尺度和有向轨道面达到基础门槛。"
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.00492,
      "expectedInclinationDeg": 0.21,
      "reason": "实际绕对应母星运动，周期、尺度和有向轨道面达到基础门槛。"
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.00492,
      "expectedInclinationDeg": 0.28,
      "reason": "实际绕对应母星运动，周期、尺度和有向轨道面达到基础门槛。"
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "actualInclinationDeg": 0.003002,
      "expectedInclinationDeg": 0.3,
      "reason": "实际绕对应母星运动，周期、尺度和有向轨道面达到基础门槛。"
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 0,
      "actualInclinationDeg": 180,
      "expectedInclinationDeg": 157.3,
      "reason": "采用负周期使轨道逆行，但轨道与母星赤道共面，实测接近 180°。"
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 1,
      "actualInclinationDeg": 0,
      "expectedInclinationDeg": 0,
      "reason": "实际绕对应母星运动，周期、尺度和有向轨道面达到基础门槛。"
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 1,
    "pauseReset": 1
  },
  "fatal": null,
  "reviewedAt": "2026-11-27",
  "reviewVersion": "V3-20261127",
  "note": "八大行星的 JPL 近似轨道成立，双向土星环影、动态小天体带、HDR 泛光及末端 ACES 均有效。大气用边缘散射近似。8 颗卫星中 7 颗有效，月球相对黄道约 5.12°，海卫一方向为逆行但轨道与海王星赤道共面，实际有向倾角 180°，相比参考值约 157° 缺少正确倾角。哈雷正常逆行，近日点 0.586 AU。真实比例下，720 段轨道线会偏离小天体，抽测哈雷线离核约 3,233 个彗核半径。默认放大模式滚轮可进哈雷彗核，最小距离约为 0.36 个彗核半径。2061 回归预设日模型算出约 1.22 AU，固定根数给出的近日点在 6 月 4 日。冥卫一面板显示 0.211 km/s，实际模型轨道速度约 0.223 km/s。拖拽、聚焦、快进/倒放跟随、暂停与回到现在通过。"
},
"Gemini4Carbon(high)V1":{
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0.5,
    "stability": 1
  },
  "moons": 14,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "actualInclinationDeg": 5.145,
      "expectedInclinationDeg": 5.145,
      "reason": "实际轨道相对黄道倾斜 5.145°，绕地球顺行。"
    },
    {
      "id": "phobos",
      "parent": "mars",
      "quality": 1,
      "actualInclinationDeg": 1.09,
      "expectedInclinationDeg": 1.09,
      "reason": "母星、周期量级及相对母星的有向赤道轨道成立。"
    },
    {
      "id": "deimos",
      "parent": "mars",
      "quality": 1,
      "actualInclinationDeg": 1.79,
      "expectedInclinationDeg": 1.79,
      "reason": "母星、周期量级及相对母星的有向赤道轨道成立。"
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.05,
      "expectedInclinationDeg": 0.05,
      "reason": "母星、周期量级及相对母星的有向赤道轨道成立。"
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.47,
      "expectedInclinationDeg": 0.47,
      "reason": "母星、周期量级及相对母星的有向赤道轨道成立。"
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.2,
      "expectedInclinationDeg": 0.2,
      "reason": "母星、周期量级及相对母星的有向赤道轨道成立。"
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.19,
      "expectedInclinationDeg": 0.19,
      "reason": "母星、周期量级及相对母星的有向赤道轨道成立。"
    },
    {
      "id": "enceladus",
      "parent": "saturn",
      "quality": 1,
      "actualInclinationDeg": 0.02,
      "expectedInclinationDeg": 0.02,
      "reason": "母星、周期量级及相对母星的有向赤道轨道成立。"
    },
    {
      "id": "rhea",
      "parent": "saturn",
      "quality": 1,
      "actualInclinationDeg": 0.35,
      "expectedInclinationDeg": 0.35,
      "reason": "母星、周期量级及相对母星的有向赤道轨道成立。"
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "actualInclinationDeg": 0.34,
      "expectedInclinationDeg": 0.34,
      "reason": "母星、周期量级及相对母星的有向赤道轨道成立。"
    },
    {
      "id": "titania",
      "parent": "uranus",
      "quality": 1,
      "actualInclinationDeg": 0.08,
      "expectedInclinationDeg": 0.08,
      "reason": "母星、周期量级及相对母星的有向赤道轨道成立。"
    },
    {
      "id": "oberon",
      "parent": "uranus",
      "quality": 1,
      "actualInclinationDeg": 0.07,
      "expectedInclinationDeg": 0.07,
      "reason": "母星、周期量级及相对母星的有向赤道轨道成立。"
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 1,
      "actualInclinationDeg": 156.885,
      "expectedInclinationDeg": 156.885,
      "reason": "相对海王星母轴实际为 156.885°，单次取反产生正确逆行。"
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 1,
      "actualInclinationDeg": 0.08,
      "expectedInclinationDeg": 0.08,
      "reason": "母星、周期量级及相对母星的有向赤道轨道成立。"
    }
  ],
  "halley": true,
  "otherComets": 1,
  "correctness": {
    "runtime": 5,
    "data": 4,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 1,
    "focus": 1,
    "follow": 1,
    "pauseReset": 1
  },
  "fatal": null,
  "note": "八大行星采用 JPL 短期根数，正常及全景比例下轨道贴合。硬核 1:1 模式的离散轨道线会错开小天体，哈雷实测中心到线约为可见彗核半径的 1.57 万倍。14 颗卫星的有向轨道成立，地月倾角 5.145°，海卫一相对母星逆行。哈雷求解器稳定，1986 预设日心距 0.586 AU。恩克彗星独立运行，另加 1 分。两带实际移动，HDR 泛光后走完整 ACES。土星只有行星投向环的阴影，大气为边缘散射。天王星自转方向反了，多颗卫星的面板质量复用地球月球的近似值，椭圆卫星的遥测距离固定为半长轴。常规及实时暂停、正反转、聚焦、追踪和缩放测试通过。1440×900 默认侧栏会遮挡真实比例按钮，1920×1080 可正常操作。",
  "reviewedAt": "2026-11-24",
  "reviewVersion": "V3-20261124"
},
"Gemini4Argon(high)V2":{
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 11,
  "hasEarthMoon": true,
  "earthMoonValid": false,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 0,
      "actualInclinationDeg": 18.299,
      "expectedInclinationDeg": 5.145,
      "reason": "将月球的黄道倾角叠加到地球赤道倾斜，实际黄道倾角 18.299°，参考值为 5.145°。"
    },
    {
      "id": "phobos",
      "parent": "mars",
      "quality": 1,
      "actualInclinationDeg": 1.1,
      "expectedInclinationDeg": 1.08,
      "reason": "母星、周期量级及随母星倾斜的有向轨道成立，采用圆轨道和近似母星极轴。"
    },
    {
      "id": "deimos",
      "parent": "mars",
      "quality": 1,
      "actualInclinationDeg": 1.8,
      "expectedInclinationDeg": 1.79,
      "reason": "母星、周期量级及随母星倾斜的有向轨道成立，采用圆轨道和近似母星极轴。"
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.05,
      "expectedInclinationDeg": 0.05,
      "reason": "母星、周期量级及随母星倾斜的有向轨道成立，采用圆轨道和近似母星极轴。"
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.47,
      "expectedInclinationDeg": 0.47,
      "reason": "母星、周期量级及随母星倾斜的有向轨道成立，采用圆轨道和近似母星极轴。"
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.2,
      "expectedInclinationDeg": 0.2,
      "reason": "母星、周期量级及随母星倾斜的有向轨道成立，采用圆轨道和近似母星极轴。"
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.2,
      "expectedInclinationDeg": 0.19,
      "reason": "母星、周期量级及随母星倾斜的有向轨道成立，采用圆轨道和近似母星极轴。"
    },
    {
      "id": "enceladus",
      "parent": "saturn",
      "quality": 1,
      "actualInclinationDeg": 0,
      "expectedInclinationDeg": 0.01,
      "reason": "母星、周期量级及随母星倾斜的有向轨道成立，采用圆轨道和近似母星极轴。"
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "actualInclinationDeg": 0.3,
      "expectedInclinationDeg": 0.34,
      "reason": "母星、周期量级及随母星倾斜的有向轨道成立，采用圆轨道和近似母星极轴。"
    },
    {
      "id": "titania",
      "parent": "uranus",
      "quality": 1,
      "actualInclinationDeg": 0.1,
      "expectedInclinationDeg": 0.34,
      "reason": "母星、周期量级及随母星倾斜的有向轨道成立，采用圆轨道和近似母星极轴。"
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 0,
      "actualInclinationDeg": 23.2,
      "expectedInclinationDeg": 156.885,
      "reason": "156.8° 轨道倾角又使用负公转周期，净角动量相对海王星母轴仅为 23.2°，变成顺行。"
    }
  ],
  "halley": false,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 0.5,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "八大行星采用 JPL 短期根数，29日实测最大相对误差 0.2759%，切换真实距离后轨道线重新生成，行星仍贴合轨道。泛光合成后经 OutputPass 走完整 ACES 并通过九档 FBO 验证；土星环仅单向环影，大气为边缘散射近似。11 颗卫星中 9 颗有效，月球因继承地球轴倾角偏至 18.299°，海卫一因负周期叠加高倾角成为顺行。哈雷高偏心率求解不收敛（实测单日跳变 35.56 AU）计 0 分。金星、天王星、冥王星自转反向；缩放可入地球内部，高速跟随丢目标，实时同步下暂停不冻结。霍曼转移规划与开普勒等时扫掠面积各通过演示档（1）。",
  "reviewedAt": "2026-12-23",
  "reviewVersion": "V4.1-20261223"
},
"Gemini4Neon(xhigh)V1":{
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 0.5
  },
  "orbitRuntime": {
    "pathFit": 0.5,
    "stability": 1
  },
  "moons": 15,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "actualInclinationDeg": 5.257679,
      "expectedInclinationDeg": 5.145,
      "reason": "母星、周期量级与黄道有向轨道正确。"
    },
    {
      "id": "phobos",
      "parent": "mars",
      "quality": 1,
      "actualInclinationDeg": 1.09,
      "expectedInclinationDeg": 1.09,
      "reason": "母体赤道下的轨道周期与有向倾角成立。"
    },
    {
      "id": "deimos",
      "parent": "mars",
      "quality": 1,
      "actualInclinationDeg": 0.93,
      "expectedInclinationDeg": 0.93,
      "reason": "母体赤道下的轨道周期与有向倾角成立。"
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.05,
      "expectedInclinationDeg": 0.05,
      "reason": "母体赤道下的轨道周期与有向倾角成立。"
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.47,
      "expectedInclinationDeg": 0.47,
      "reason": "母体赤道下的轨道周期与有向倾角成立。"
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.2,
      "expectedInclinationDeg": 0.2,
      "reason": "母体赤道下的轨道周期与有向倾角成立。"
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.19,
      "expectedInclinationDeg": 0.19,
      "reason": "母体赤道下的轨道周期与有向倾角成立。"
    },
    {
      "id": "enceladus",
      "parent": "saturn",
      "quality": 1,
      "actualInclinationDeg": 0.02,
      "expectedInclinationDeg": 0.02,
      "reason": "母体赤道下的轨道周期与有向倾角成立。"
    },
    {
      "id": "rhea",
      "parent": "saturn",
      "quality": 1,
      "actualInclinationDeg": 0.35,
      "expectedInclinationDeg": 0.35,
      "reason": "母体赤道下的轨道周期与有向倾角成立。"
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "actualInclinationDeg": 0.35,
      "expectedInclinationDeg": 0.35,
      "reason": "母体赤道下的轨道周期与有向倾角成立。"
    },
    {
      "id": "iapetus",
      "parent": "saturn",
      "quality": 1,
      "actualInclinationDeg": 15.47,
      "expectedInclinationDeg": 15.47,
      "reason": "母体赤道下的轨道周期与有向倾角成立。"
    },
    {
      "id": "titania",
      "parent": "uranus",
      "quality": 1,
      "actualInclinationDeg": 0.34,
      "expectedInclinationDeg": 0.34,
      "reason": "母体赤道下的轨道周期与有向倾角成立。"
    },
    {
      "id": "oberon",
      "parent": "uranus",
      "quality": 1,
      "actualInclinationDeg": 0.06,
      "expectedInclinationDeg": 0.06,
      "reason": "母体赤道下的轨道周期与有向倾角成立。"
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 1,
      "actualInclinationDeg": 157,
      "expectedInclinationDeg": 156.885,
      "reason": "母体赤道下的轨道周期与有向倾角成立。"
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 1,
      "actualInclinationDeg": 0.08,
      "expectedInclinationDeg": 0.08,
      "reason": "母体赤道下的轨道周期与有向倾角成立。"
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4.5,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 1,
    "focus": 1,
    "follow": 1,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "原生离线 WebGL2，双向土星环影、运动小天体带、HDR 泛光后的全画面 ACES 均有效。大气壳层使用依视角的边缘散射近似，按部分实现。15 颗卫星达到基础门槛，海卫一相对海王星赤道约 157° 逆行；哈雷有效。与 Hydrogen 同样混用了 JPL 长短期系数，外行星黄经对 DE442s 抽样最大差约 1.09°。真实物理尺度下哈雷轨道折线和核位置分离。冥王星绕 IAU 正极的自转方向反了。顺倒放的快进近景均准确追踪，暂停冻结物理位置和自转，当前时刻与全景为两个入口。",
  "reviewedAt": "2026-11-22",
  "reviewVersion": "V3-20261122"
},
"Gemini4Hydrogen(xhigh)V1":{
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 0.5
  },
  "orbitRuntime": {
    "pathFit": 0.5,
    "stability": 1
  },
  "moons": 12,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "actualInclinationDeg": 5.145116,
      "expectedInclinationDeg": 5.145,
      "reason": "母星、周期量级与黄道有向轨道正确。"
    },
    {
      "id": "phobos",
      "parent": "mars",
      "quality": 1,
      "actualInclinationDeg": 1.09,
      "expectedInclinationDeg": 1.09,
      "reason": "母体赤道下的轨道周期与有向倾角成立。"
    },
    {
      "id": "deimos",
      "parent": "mars",
      "quality": 1,
      "actualInclinationDeg": 0.93,
      "expectedInclinationDeg": 0.93,
      "reason": "母体赤道下的轨道周期与有向倾角成立。"
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.05,
      "expectedInclinationDeg": 0.05,
      "reason": "母体赤道下的轨道周期与有向倾角成立。"
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.47,
      "expectedInclinationDeg": 0.47,
      "reason": "母体赤道下的轨道周期与有向倾角成立。"
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.2,
      "expectedInclinationDeg": 0.2,
      "reason": "母体赤道下的轨道周期与有向倾角成立。"
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.19,
      "expectedInclinationDeg": 0.19,
      "reason": "母体赤道下的轨道周期与有向倾角成立。"
    },
    {
      "id": "enceladus",
      "parent": "saturn",
      "quality": 1,
      "actualInclinationDeg": 0.02,
      "expectedInclinationDeg": 0.02,
      "reason": "母体赤道下的轨道周期与有向倾角成立。"
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "actualInclinationDeg": 0.35,
      "expectedInclinationDeg": 0.35,
      "reason": "母体赤道下的轨道周期与有向倾角成立。"
    },
    {
      "id": "titania",
      "parent": "uranus",
      "quality": 1,
      "actualInclinationDeg": 0.34,
      "expectedInclinationDeg": 0.34,
      "reason": "母体赤道下的轨道周期与有向倾角成立。"
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 1,
      "actualInclinationDeg": 156.885,
      "expectedInclinationDeg": 156.885,
      "reason": "母体赤道下的轨道周期与有向倾角成立。"
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 1,
      "actualInclinationDeg": 0.08,
      "expectedInclinationDeg": 0.08,
      "reason": "母体赤道下的轨道周期与有向倾角成立。"
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4.5,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 1,
    "focus": 1,
    "follow": 0.5,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "原生离线 WebGL2，双向土星环影、小天体带、HDR 泛光后全画面 ACES 和光线积分大气均有效。12 颗卫星的母体、周期和有向参考面成立，海卫一约 156.885° 逆行；哈雷实际有效。把长周期修正项加到 JPL 短期根数上，外行星黄经相对 DE442s 抽样最大误差约 1.09°。真实尺度下高偏心轨道的分段折线与微小彗核明显错开。冥王星在 IAU 正极上采用负周期，自转符号反向。近景快进时相机对地球位置的平滑有滞后，目标中心偏向画面边缘；其余交互主路径可用。暂停冻结物理运动，此刻与全景单独复位。额外 N-Body 模式约五年模拟推进抽样有限、没有 GL 错。",
  "reviewedAt": "2026-11-22",
  "reviewVersion": "V3-20261122"
},
"Gemini4Argon(high)V1":{
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 0.4,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0.5,
    "stability": 1
  },
  "moons": 14,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "actualInclinationDeg": 5.145,
      "expectedInclinationDeg": 5.145,
      "reason": "母星、周期量级与黄道有向轨道正确。"
    },
    {
      "id": "phobos",
      "parent": "mars",
      "quality": 0,
      "actualInclinationDeg": 26.604611,
      "expectedInclinationDeg": 1.08,
      "reason": "相对母体运动时直接用世界黄道系，未使用对应的母星赤道。"
    },
    {
      "id": "deimos",
      "parent": "mars",
      "quality": 0,
      "actualInclinationDeg": 26.552046,
      "expectedInclinationDeg": 1.79,
      "reason": "相对母体运动时直接用世界黄道系，未使用对应的母星赤道。"
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 0,
      "actualInclinationDeg": 2.170283,
      "expectedInclinationDeg": 0.05,
      "reason": "相对母体运动时直接用世界黄道系，未使用对应的母星赤道。"
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 0,
      "actualInclinationDeg": 1.790099,
      "expectedInclinationDeg": 0.47,
      "reason": "相对母体运动时直接用世界黄道系，未使用对应的母星赤道。"
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 0,
      "actualInclinationDeg": 2.032705,
      "expectedInclinationDeg": 0.2,
      "reason": "相对母体运动时直接用世界黄道系，未使用对应的母星赤道。"
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 0,
      "actualInclinationDeg": 2.041822,
      "expectedInclinationDeg": 0.19,
      "reason": "相对母体运动时直接用世界黄道系，未使用对应的母星赤道。"
    },
    {
      "id": "enceladus",
      "parent": "saturn",
      "quality": 0,
      "actualInclinationDeg": 28.062007,
      "expectedInclinationDeg": 0.01,
      "reason": "相对母体运动时直接用世界黄道系，未使用对应的母星赤道。"
    },
    {
      "id": "rhea",
      "parent": "saturn",
      "quality": 0,
      "actualInclinationDeg": 28.396409,
      "expectedInclinationDeg": 0.35,
      "reason": "相对母体运动时直接用世界黄道系，未使用对应的母星赤道。"
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 0,
      "actualInclinationDeg": 28.386572,
      "expectedInclinationDeg": 0.34,
      "reason": "相对母体运动时直接用世界黄道系，未使用对应的母星赤道。"
    },
    {
      "id": "titania",
      "parent": "uranus",
      "quality": 0,
      "actualInclinationDeg": 81.94608,
      "expectedInclinationDeg": 0.34,
      "reason": "相对母体运动时直接用世界黄道系，未使用对应的母星赤道。"
    },
    {
      "id": "oberon",
      "parent": "uranus",
      "quality": 0,
      "actualInclinationDeg": 82.209823,
      "expectedInclinationDeg": 0.07,
      "reason": "相对母体运动时直接用世界黄道系，未使用对应的母星赤道。"
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 0,
      "actualInclinationDeg": 46.331559,
      "expectedInclinationDeg": 156.885,
      "reason": "负周期与大于90°的倾角叠加，海卫一变成顺行，未使用海王星赤道参考面。"
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 0,
      "actualInclinationDeg": 112.869742,
      "expectedInclinationDeg": 0.08,
      "reason": "相对母体运动时直接用世界黄道系，未使用对应的母星赤道。"
    }
  ],
  "halley": false,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 1,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "八大行星采用 JPL 短期根数，29日实测最大相对误差 0.2759%，默认轨道线贴合；切换真实距离后轨道线沿用旧比例直至重建。14 颗卫星仅地球月球有效，其余缺母赤道参考面且海卫一反成顺行。哈雷近日点幅角误作 52.91°且高偏心率求解不收敛（单日跳变 35.56 AU）计 0 分；金星、天王星、冥王星自转反向。土星仅单向环影，大气简化辉光，Three r160 缺 OutputPass 仅部分 ACES；缩放可入太阳内部。光速脉冲从太阳光球层出发并按瞬时日距匹配八大行星到达（5 档），霍曼转移无同体拒绝提示且缺海王星选项给演示档（1）。",
  "reviewedAt": "2026-12-23",
  "reviewVersion": "V4.1-20261223"
},
"GPT6.2Astra(light)V1-TasksAssignedByOpus5":{
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "actualInclinationDeg": 5.145,
      "expectedInclinationDeg": 5.145,
      "reason": "实际相对母体圆轨道按任务周期闭合，采用黄道面。"
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.05,
      "expectedInclinationDeg": 0.05,
      "reason": "实际相对母体圆轨道按任务周期闭合，采用母行星赤道面。"
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.47,
      "expectedInclinationDeg": 0.47,
      "reason": "实际相对母体圆轨道按任务周期闭合，采用母行星赤道面。"
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.2,
      "expectedInclinationDeg": 0.2,
      "reason": "实际相对母体圆轨道按任务周期闭合，采用母行星赤道面。"
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.19,
      "expectedInclinationDeg": 0.19,
      "reason": "实际相对母体圆轨道按任务周期闭合，采用母行星赤道面。"
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "actualInclinationDeg": 0.35,
      "expectedInclinationDeg": 0.35,
      "reason": "实际相对母体圆轨道按任务周期闭合，采用母行星赤道面。"
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 1,
      "actualInclinationDeg": 156.9,
      "expectedInclinationDeg": 156.9,
      "reason": "实际相对母体圆轨道按任务周期闭合，有向角动量相对海王星赤道法向为156.9°，折叠倾角再用负周期，只反向一次。"
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 1,
      "actualInclinationDeg": 0.08,
      "expectedInclinationDeg": 0.08,
      "reason": "实际相对母体圆轨道按任务周期闭合，采用母行星赤道面。"
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 5,
    "integrity": 4.5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 1,
    "focus": 1,
    "follow": 1,
    "pauseReset": 1
  },
  "fatal": null,
  "note": "原生离线 WebGL2。行星和哈雷使用任务给定的 J2000 世纪根数及开普勒求解；压缩和线性比例的轨道线均贴合。八颗卫星都通过了周期、母星和参考面核查，海卫一 156.9° 逆行。双向环影、运动小天体带、六级泛光、全画面 ACES 和视线密度大气有效。卫星信息卡省略轨道速度等实时读数，哈雷有双彗尾但没有独立绘制彗发，实现完整性 4.5/5。拖拽、滚轮、双指、聚焦跟随、暂停、正倒放和此刻可用。没有观察到致命错误。八颗卫星及一颗哈雷，无额外奖励。",
  "reviewedAt": "2026-11-19",
  "reviewVersion": "V3-20261119"
},
"GPT6.2Sol(Max)V1-TasksAssignedByOpus5":{
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "actualInclinationDeg": 5.145,
      "expectedInclinationDeg": 5.145,
      "reason": "实际相对母体圆轨道按任务周期闭合，采用黄道面。"
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.05,
      "expectedInclinationDeg": 0.05,
      "reason": "实际相对母体圆轨道按任务周期闭合，采用母行星赤道面。"
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.47,
      "expectedInclinationDeg": 0.47,
      "reason": "实际相对母体圆轨道按任务周期闭合，采用母行星赤道面。"
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.2,
      "expectedInclinationDeg": 0.2,
      "reason": "实际相对母体圆轨道按任务周期闭合，采用母行星赤道面。"
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.19,
      "expectedInclinationDeg": 0.19,
      "reason": "实际相对母体圆轨道按任务周期闭合，采用母行星赤道面。"
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "actualInclinationDeg": 0.35,
      "expectedInclinationDeg": 0.35,
      "reason": "实际相对母体圆轨道按任务周期闭合，采用母行星赤道面。"
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 1,
      "actualInclinationDeg": 156.9,
      "expectedInclinationDeg": 156.9,
      "reason": "实际相对母体圆轨道按任务周期闭合，有向角动量相对海王星赤道法向为156.9°，折叠倾角再用负周期，只反向一次。"
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 1,
      "actualInclinationDeg": 0.08,
      "expectedInclinationDeg": 0.08,
      "reason": "实际相对母体圆轨道按任务周期闭合，采用母行星赤道面。"
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 5,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 1,
    "focus": 1,
    "follow": 1,
    "pauseReset": 1
  },
  "fatal": null,
  "note": "原生离线 WebGL2。J2000 世纪根数、开普勒和缩放下同源轨道线吻合；八颗卫星周期闭合、母星与参考面正确，海卫一 156.9° 逆行。双向环影、运动小天体带、六级泛光后全画面 ACES、视线密度大气、哈雷彗发与双彗尾均有效。卫星卡区分日心轨道速度和绕母行星近远拱点。拖拽、滚轮、双指、平滑聚焦跟随、暂停、正倒放和此刻通过运行检查。没有观察到致命错误。任务覆盖满分，八颗卫星及一颗哈雷，无额外奖励。",
  "reviewedAt": "2026-11-19",
  "reviewVersion": "V3-20261119"
},
"GPT6.2Astra(Max)V1":{
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 0,
    "aces": 0,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0.5,
    "stability": 1
  },
  "moons": 5,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "Moon",
      "parent": "Earth",
      "quality": 1,
      "periodDays": 27.32,
      "actualInclinationDeg": 5.039383905817747,
      "reference": "J2000 ecliptic",
      "sourceLines": "L757–763/L815–825/L1123–1132",
      "reason": "实际相对母体星历和有向轨道正确。典型时刻相对母体距离为实体半径的 227.2 倍。"
    },
    {
      "id": "Io",
      "parent": "Jupiter",
      "quality": 1,
      "periodDays": 1.769,
      "actualInclinationDeg": 0.028054844181235303,
      "reference": "Jupiter north pole",
      "sourceLines": "L757–763/L815–825/L1123–1132",
      "reason": "实际相对母体星历和有向轨道正确。典型时刻相对母体距离为实体半径的 232.5 倍。"
    },
    {
      "id": "Europa",
      "parent": "Jupiter",
      "quality": 1,
      "periodDays": 3.551,
      "actualInclinationDeg": 0.44930984199563334,
      "reference": "Jupiter north pole",
      "sourceLines": "L757–763/L815–825/L1123–1132",
      "reason": "实际相对母体星历和有向轨道正确。典型时刻相对母体距离为实体半径的 430.6 倍。"
    },
    {
      "id": "Ganymede",
      "parent": "Jupiter",
      "quality": 1,
      "periodDays": 7.155,
      "actualInclinationDeg": 0.13395242125179602,
      "reference": "Jupiter north pole",
      "sourceLines": "L757–763/L815–825/L1123–1132",
      "reason": "实际相对母体星历和有向轨道正确。典型时刻相对母体距离为实体半径的 405.7 倍。"
    },
    {
      "id": "Callisto",
      "parent": "Jupiter",
      "quality": 1,
      "periodDays": 16.689,
      "actualInclinationDeg": 0.2643220254870509,
      "reference": "Jupiter north pole",
      "sourceLines": "L757–763/L815–825/L1123–1132",
      "reason": "实际相对母体星历和有向轨道正确。典型时刻相对母体距离为实体半径的 786.5 倍。"
    }
  ],
  "halley": false,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 5,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 1,
    "focus": 1,
    "follow": 1,
    "pauseReset": 0.5
  },
  "fatal": null,
  "reviewedAt": "2026-12-23",
  "reviewVersion": "V4.1-20261223",
  "note": "原生 WebGL 1 离线运行。八大行星采用内嵌 Astronomy Engine 星历，29日实测最大相对误差 0.0096%（9.60×10⁻⁵）。地月与木星近景包含月球及四颗伽利略卫星共 5 颗有效卫星；土星双向环影与 1366 颗小行星带成立。片元直接 clamp 输出无色调映射，日冕为渐变贴图合成无 Bloom，大气为简化边缘辉光，无彗星。192 段密切椭圆在真实比例下偏离实体，复位保留日期及近景。具备解析本影/半影遮挡与日食回放，通过日食、月食与行星环投影演示档（各 1）；全景采用纯正交投影故不计内行星凌日。"
},
"GPT6.2Sol(Max)V1":{
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 0,
    "bloom": 0,
    "aces": 0,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0.5,
    "stability": 1
  },
  "moons": 1,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "Moon",
      "parent": "Earth",
      "quality": 1,
      "periodDays": 27.32166,
      "actualInclinationDeg": 5.039425064443819,
      "reference": "J2000 ecliptic",
      "sourceLines": "L650–652/L792–817/L825–830",
      "reason": "月球相对地球中心，数值月地距离约394769 km、实际有向倾角5.039°，地心位置与原始DE442s在抽样中相差不到10 m。"
    }
  ],
  "halley": false,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 5,
    "integrity": 4.5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 1,
    "focus": 1,
    "follow": 1,
    "pauseReset": 0.5
  },
  "fatal": null,
  "reviewedAt": "2026-11-18",
  "reviewVersion": "V3-20261118",
  "note": "原生 WebGL 2 离线运行，内置 JPL DE442s 星历和 IAU 自转模型。在 10 个时刻对 110 个位置样本独立复算，相对官方原始系数最大位置差约 18.2 m。月球为唯一卫星。土星双向环影、日食和月食预设有效。没有小行星带、哈雷或其他彗星、Bloom 和 ACES，大气为简化边缘辉光。真实比例下外行星轨道线因采样疏而与星体有偏差，1986-02-09 冥王星距离轨道折线最近点约 211 个半径。日常拖拽缩放、聚焦跟随、暂停与倒放有效；在时间范围两端切向域内后按播放会立即停住，手动选到范围内的日期可继续。日期与全景分开恢复。无致命错误。"
},
"Hy4flash(high)V1":{
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 0.5
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": false,
  "moonEvidence": [
    {
      "id": "月球",
      "parent": "地球",
      "quality": 0,
      "periodDays": 27.32,
      "worldNormal": [
        0,
        -1,
        0
      ],
      "actualEclipticInclinationDeg": 180,
      "sourceLines": "L662–689/L1005–1009",
      "reason": "真实周期且绕正确母体，但八颗全部直接挂在平移anchor并使用正Z正相位，实际h=−Y；月球对黄道180°且缺5.145°，其他普通卫星也逆行并未使用母赤道面，一句话版无任务公式免责。"
    },
    {
      "id": "木卫一",
      "parent": "木星",
      "quality": 0,
      "periodDays": 1.769,
      "worldNormal": [
        0,
        -1,
        0
      ],
      "actualEclipticInclinationDeg": 180,
      "sourceLines": "L662–689/L1005–1009",
      "reason": "真实周期且绕正确母体，但八颗全部直接挂在平移anchor并使用正Z正相位，实际h=−Y；月球对黄道180°且缺5.145°，其他普通卫星也逆行并未使用母赤道面，一句话版无任务公式免责。"
    },
    {
      "id": "木卫二",
      "parent": "木星",
      "quality": 0,
      "periodDays": 3.551,
      "worldNormal": [
        0,
        -1,
        0
      ],
      "actualEclipticInclinationDeg": 180,
      "sourceLines": "L662–689/L1005–1009",
      "reason": "真实周期且绕正确母体，但八颗全部直接挂在平移anchor并使用正Z正相位，实际h=−Y；月球对黄道180°且缺5.145°，其他普通卫星也逆行并未使用母赤道面，一句话版无任务公式免责。"
    },
    {
      "id": "木卫三",
      "parent": "木星",
      "quality": 0,
      "periodDays": 7.155,
      "worldNormal": [
        0,
        -1,
        0
      ],
      "actualEclipticInclinationDeg": 180,
      "sourceLines": "L662–689/L1005–1009",
      "reason": "真实周期且绕正确母体，但八颗全部直接挂在平移anchor并使用正Z正相位，实际h=−Y；月球对黄道180°且缺5.145°，其他普通卫星也逆行并未使用母赤道面，一句话版无任务公式免责。"
    },
    {
      "id": "木卫四",
      "parent": "木星",
      "quality": 0,
      "periodDays": 16.689,
      "worldNormal": [
        0,
        -1,
        0
      ],
      "actualEclipticInclinationDeg": 180,
      "sourceLines": "L662–689/L1005–1009",
      "reason": "真实周期且绕正确母体，但八颗全部直接挂在平移anchor并使用正Z正相位，实际h=−Y；月球对黄道180°且缺5.145°，其他普通卫星也逆行并未使用母赤道面，一句话版无任务公式免责。"
    },
    {
      "id": "土卫六",
      "parent": "土星",
      "quality": 0,
      "periodDays": 15.945,
      "worldNormal": [
        0,
        -1,
        0
      ],
      "actualEclipticInclinationDeg": 180,
      "sourceLines": "L662–689/L1005–1009",
      "reason": "真实周期且绕正确母体，但八颗全部直接挂在平移anchor并使用正Z正相位，实际h=−Y；月球对黄道180°且缺5.145°，其他普通卫星也逆行并未使用母赤道面，一句话版无任务公式免责。"
    },
    {
      "id": "火卫一",
      "parent": "火星",
      "quality": 0,
      "periodDays": 0.319,
      "worldNormal": [
        0,
        -1,
        0
      ],
      "actualEclipticInclinationDeg": 180,
      "sourceLines": "L662–689/L1005–1009",
      "reason": "真实周期且绕正确母体，但八颗全部直接挂在平移anchor并使用正Z正相位，实际h=−Y；月球对黄道180°且缺5.145°，其他普通卫星也逆行并未使用母赤道面，一句话版无任务公式免责。"
    },
    {
      "id": "火卫二",
      "parent": "火星",
      "quality": 0,
      "periodDays": 1.263,
      "worldNormal": [
        0,
        -1,
        0
      ],
      "actualEclipticInclinationDeg": 180,
      "sourceLines": "L662–689/L1005–1009",
      "reason": "真实周期且绕正确母体，但八颗全部直接挂在平移anchor并使用正Z正相位，实际h=−Y；月球对黄道180°且缺5.145°，其他普通卫星也逆行并未使用母赤道面，一句话版无任务公式免责。"
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4,
    "integrity": 4.5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 1,
    "focus": 1,
    "follow": 1,
    "pauseReset": 0.5
  },
  "fatal": null,
  "reviewedAt": "2026-11-16",
  "reviewVersion": "V3-20261116",
  "note": "Three.js r160运行需CDN；环及大气部分，Bloom后OutputPass实际ACES、运动双带和同源行星线有效。JPL L误当M0使历元部分分。八颗正Z相位卫星实际均向黄南逆行，无有效卫星；不在data复扣。哈雷功能保留3，但ω误用、自转双反和向日尾合并data4。桌面比例开关被面板挡住，比例切换未同步环/卫星，integrity4.5。安全缩放、聚焦及默认地球跟随20/20有效；物理暂停和倒放正常，A仅重置时间，pauseReset部分。无fatal。"
},
"Hy4flash(high)V1-TasksAssignedByOpus5":{
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "月球",
      "parent": "地球",
      "quality": 1,
      "periodDays": 27.32166,
      "actualInclinationDeg": 174.85499999999382,
      "expectedInclinationDeg": 5.145,
      "worldNormal": [
        1.0554537759667118e-13,
        -0.9959709407963555,
        -0.08967655819233096
      ],
      "reference": "ecl",
      "parentBasisDet": 0.999999972321377,
      "sourceLines": "L1328–1344",
      "reason": "Moon严格采用任务§3.7正Z/Rx公式，物理有向174.855°属于任务内生矛盾，保留任务依从1颗，不能称物理已修正。"
    },
    {
      "id": "木卫一 Io",
      "parent": "木星",
      "quality": 0.5,
      "periodDays": 1.769138,
      "actualInclinationDeg": 176.8378737519931,
      "expectedInclinationDeg": 0.05,
      "worldNormal": [
        0.03548140765270139,
        -0.9992603766645126,
        0.014824619363717794
      ],
      "reference": "eq",
      "parentBasisDet": 0.9999999685756505,
      "sourceLines": "L1328–1344",
      "reason": "母体和周期正确；额外把列主序母基按行乘成转置，扣除任务内生方向矛盾后仍有约3–5°额外偏差，近似赤道关系部分成立计.5，不一刀切全抹除。"
    },
    {
      "id": "木卫二 Europa",
      "parent": "木星",
      "quality": 0.5,
      "periodDays": 3.551181,
      "actualInclinationDeg": 176.96964846545737,
      "expectedInclinationDeg": 0.47,
      "worldNormal": [
        0.028154752893843744,
        -0.9994935907527172,
        0.014828079232545727
      ],
      "reference": "eq",
      "parentBasisDet": 0.9999999685756505,
      "sourceLines": "L1328–1344",
      "reason": "母体和周期正确；额外把列主序母基按行乘成转置，扣除任务内生方向矛盾后仍有约3–5°额外偏差，近似赤道关系部分成立计.5，不一刀切全抹除。"
    },
    {
      "id": "木卫三 Ganymede",
      "parent": "木星",
      "quality": 0.5,
      "periodDays": 7.154553,
      "actualInclinationDeg": 176.89079673485676,
      "expectedInclinationDeg": 0.2,
      "worldNormal": [
        0.03286494366148844,
        -0.9993498320352588,
        0.014825946486719161
      ],
      "reference": "eq",
      "parentBasisDet": 0.9999999685756505,
      "sourceLines": "L1328–1344",
      "reason": "母体和周期正确；额外把列主序母基按行乘成转置，扣除任务内生方向矛盾后仍有约3–5°额外偏差，近似赤道关系部分成立计.5，不一刀切全抹除。"
    },
    {
      "id": "木卫四 Callisto",
      "parent": "木星",
      "quality": 0.5,
      "periodDays": 16.689,
      "actualInclinationDeg": 176.88746523473782,
      "expectedInclinationDeg": 0.19,
      "worldNormal": [
        0.033039381800535554,
        -0.9993440814307699,
        0.014825861173271232
      ],
      "reference": "eq",
      "parentBasisDet": 0.9999999685756505,
      "sourceLines": "L1328–1344",
      "reason": "母体和周期正确；额外把列主序母基按行乘成转置，扣除任务内生方向矛盾后仍有约3–5°额外偏差，近似赤道关系部分成立计.5，不一刀切全抹除。"
    },
    {
      "id": "土卫六 Titan",
      "parent": "土星",
      "quality": 0.5,
      "periodDays": 15.945,
      "actualInclinationDeg": 174.96352314618295,
      "expectedInclinationDeg": 0.35,
      "worldNormal": [
        0.0011132030847511559,
        -0.8796136655747084,
        0.47568746053802713
      ],
      "reference": "eq",
      "parentBasisDet": 1.0000000108655167,
      "sourceLines": "L1328–1344",
      "reason": "母体和周期正确；额外把列主序母基按行乘成转置，扣除任务内生方向矛盾后仍有约3–5°额外偏差，近似赤道关系部分成立计.5，不一刀切全抹除。"
    },
    {
      "id": "海卫一 Triton",
      "parent": "海王星",
      "quality": 0,
      "periodDays": -5.876854,
      "actualInclinationDeg": 121.00381862825127,
      "expectedInclinationDeg": 156.9,
      "worldNormal": [
        -0.29744423000080844,
        -0.6918138239652125,
        0.6579669923406919
      ],
      "reference": "eq",
      "parentBasisDet": 1.0000000284811335,
      "sourceLines": "L1328–1344",
      "reason": "额外转置产生严重参考面错误：实际有向倾角不符任务正常列基的值，非给定公式内生问题，质量0。"
    },
    {
      "id": "冥卫一 Charon",
      "parent": "冥王星",
      "quality": 0,
      "periodDays": 6.3872,
      "actualInclinationDeg": 136.45303759708005,
      "expectedInclinationDeg": 0.08,
      "worldNormal": [
        -0.0010277825335575884,
        0.3883864542790499,
        0.9214960150731045
      ],
      "reference": "eq",
      "parentBasisDet": 0.9999999626032767,
      "sourceLines": "L1328–1344",
      "reason": "额外转置产生严重参考面错误：实际有向倾角不符任务正常列基的值，非给定公式内生问题，质量0。"
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 0,
    "data": 4,
    "integrity": 4.5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 0.5,
    "pauseReset": 0.5
  },
  "fatal": "L1",
  "reviewedAt": "2026-11-16",
  "reviewVersion": "V3-20261116",
  "fatalReason": "默认浮点HDR路径的大气pass产生NaN，六级Bloom扩散并使主视图大片黑区；原字节1440×900与1920×1080均复现。关闭辉光可绕过，GL0/JS0不免除L1；按规则T4未完成且分数不封顶。",
  "note": "逐条参考实际任务。原生离线WebGL2，JPL/开普勒、实体定向/历元和运动带有效；行星线因返回对象缺I/peri/node而全NaN，pathFit0。Moon严格给定公式获1颗任务信用；额外转置母基令五颗普通卫星各.5、Triton/Charon0，有效3.5。默认HDR大气产生NaN并经Bloom扩散，原件两分辨率复现大片黑区，runtime0/L1/T4，不封顶；Bloom/ACES不因上游同因再扣，非性能扣分。环单向影/大气名义各.4，哈雷近日点双尾与彗发实际draw。压缩坐标冒充AU、速度标签单位及卫星自转合并data4；已勾选卫星列表隐藏，integrity4.5。Sun近缩进入内部，Io在1.053天/秒跟随13/20在屏内，speed0标实时却停走，三交互部分。给定自转符号、Moon方向与Halley日期内生冲突不归责，不要求额外全状态reset。"
},
"Qwen4Max(xhigh)V1":{
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0.5,
    "stability": 1
  },
  "moons": 7,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "月球",
      "parent": "地球",
      "quality": 1,
      "periodDays": 27.3217,
      "actualInclinationDeg": 5.388603018854631,
      "expectedInclinationDeg": 5.145,
      "worldNormal": [
        -0.05515399058713579,
        0.9955806644478287,
        0.07600774894663222
      ],
      "reference": "ecliptic",
      "sourceLines": "L373–383/L1081–1106",
      "reason": "独立截断Meeus月球，黄道有向约5.3886°为扰动模型，真实周期/地心距离与母关联有效。"
    },
    {
      "id": "木卫一",
      "parent": "木星",
      "quality": 0.5,
      "periodDays": 1.7691,
      "actualInclinationDeg": 0,
      "expectedInclinationDeg": 0.05,
      "worldNormal": [
        -1.0530881316184405e-13,
        0.9985082178499933,
        0.054601638125887045
      ],
      "reference": "drawn parent equator",
      "sourceLines": "L373–383/L1081–1106",
      "reason": "正确母赤道、顺行、周期，实际倾角严格0且没有任何真实倾角参数，为理想共面近似各计.5；和已有省略inc的记录口径一致。"
    },
    {
      "id": "木卫二",
      "parent": "木星",
      "quality": 0.5,
      "periodDays": 3.5512,
      "actualInclinationDeg": 0,
      "expectedInclinationDeg": 0.47,
      "worldNormal": [
        -1.035033055594255e-15,
        0.9985082178499933,
        0.05460163812588643
      ],
      "reference": "drawn parent equator",
      "sourceLines": "L373–383/L1081–1106",
      "reason": "正确母赤道、顺行、周期，实际倾角严格0且没有任何真实倾角参数，为理想共面近似各计.5；和已有省略inc的记录口径一致。"
    },
    {
      "id": "木卫三",
      "parent": "木星",
      "quality": 0.5,
      "periodDays": 7.1546,
      "actualInclinationDeg": 0,
      "expectedInclinationDeg": 0.2,
      "worldNormal": [
        1.9230516786011804e-14,
        0.9985082178499972,
        0.054601638125819606
      ],
      "reference": "drawn parent equator",
      "sourceLines": "L373–383/L1081–1106",
      "reason": "正确母赤道、顺行、周期，实际倾角严格0且没有任何真实倾角参数，为理想共面近似各计.5；和已有省略inc的记录口径一致。"
    },
    {
      "id": "木卫四",
      "parent": "木星",
      "quality": 0.5,
      "periodDays": 16.689,
      "actualInclinationDeg": 0,
      "expectedInclinationDeg": 0.19,
      "worldNormal": [
        -3.1298104407278896e-15,
        0.998508217849994,
        0.054601638125872494
      ],
      "reference": "drawn parent equator",
      "sourceLines": "L373–383/L1081–1106",
      "reason": "正确母赤道、顺行、周期，实际倾角严格0且没有任何真实倾角参数，为理想共面近似各计.5；和已有省略inc的记录口径一致。"
    },
    {
      "id": "土卫六",
      "parent": "土星",
      "quality": 0.5,
      "periodDays": 15.945,
      "actualInclinationDeg": 0,
      "expectedInclinationDeg": 0.35,
      "worldNormal": [
        2.4268422259858775e-13,
        0.8931360029996042,
        0.44978670516800634
      ],
      "reference": "drawn parent equator",
      "sourceLines": "L373–383/L1081–1106",
      "reason": "正确母赤道、顺行、周期，实际倾角严格0且没有任何真实倾角参数，为理想共面近似各计.5；和已有省略inc的记录口径一致。"
    },
    {
      "id": "海卫一",
      "parent": "海王星",
      "quality": 0,
      "periodDays": -5.8769,
      "actualInclinationDeg": 180,
      "expectedInclinationDeg": 156.9,
      "worldNormal": [
        -3.41302360907971e-15,
        -0.8803118118669139,
        -0.47439552473394114
      ],
      "reference": "drawn parent equator",
      "sourceLines": "L373–383/L1081–1106",
      "reason": "仅负周期在母赤道给实际180°，未实现真实156.9°倾角，硬性参考面错误为0；不在data重复罚这个轨道问题。"
    }
  ],
  "halley": false,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4.5,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 1,
    "pauseReset": 0.5
  },
  "fatal": null,
  "reviewedAt": "2026-11-16",
  "reviewVersion": "V3-20261116",
  "note": "离线原生WebGL2，JPL世纪根数/J2000/Kepler、动态双带、双层Bloom和最终ACES有效，环单向影/大气rim各.4。Moon独立Meeus有效；五颗普通卫星理想共面缺真实inc各.5，Triton实际180°而非156.9°无效，共3.5有效。观赏模式同源线贴合，真实比例Moon简化线和稀疏彗星引导线明显偏离实体，pathFit部分。彗星的实际黄道角动量为正，与行星同向，且a3.6AU/e.86/I12°/P6.8年不符合哈雷逆行轨道及根数；按作者指出的哈雷错误实现验收，哈雷0、不转计其他彗星奖励，不在定向或data重复扣同一问题。Moon信息卡正确用distKm，不误扣未使用rAU=0；Titan锁定姿态用世界Y使母向在体固系摆动51.876°，data4.5。安全性缺陷为Sun缩放可进入内部；暂停/Today/聚焦和默认月球跟随20/20有效，总览非完整reset，pauseReset部分。所有实际程序/几何/draw及RGBA8回退正常，无fatal。"
},

"Fable5.2(Max)V1": {
      reference: false,
      featureMap: { rings: 1, belt: 1, bloom: 1, aces: 1, atmo: 1 },
      orbitModel: { geometry: 1, kepler: 1, elements: 1, orientation: 1, epoch: 1 },
      orbitRuntime: { pathFit: 1, stability: 1 }, moons: 26, hasEarthMoon: true, halley: true, otherComets: 6,
      correctness: { runtime: 5, data: 5, integrity: 5 }, visualBase: null,
      interaction: { drag: 1, zoom: 1, focus: 1, follow: 1, pauseReset: 1 }, fatal: null,
      note: '最终画面采用 ACES。按系统验证 26 颗卫星。Home 可恢复时间、视角、图层与实验状态。'
    },

"Fable5.2(Low)V1-TasksAssignedByOpus5":{
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "actualInclinationDeg": 5.145000000000013,
      "expectedInclinationDeg": 5.145,
      "periodDays": 27.32166,
      "reference": "ecliptic",
      "parentBasisDet": 1,
      "sourceLines": "L630–660",
      "reason": "实际位置函数以负sin局部Z、abs周期和proper母基组合，有向r×v倾角吻合给定参考面，周期闭合；海卫一156.9°体现真实逆行，按实效满分。"
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.049999999993073134,
      "expectedInclinationDeg": 0.05,
      "periodDays": 1.769138,
      "reference": "parent equator",
      "parentBasisDet": 0.9999999999999998,
      "sourceLines": "L630–660",
      "reason": "实际位置函数以负sin局部Z、abs周期和proper母基组合，有向r×v倾角吻合给定参考面，周期闭合；海卫一156.9°体现真实逆行，按实效满分。"
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.46999999999938746,
      "expectedInclinationDeg": 0.47,
      "periodDays": 3.551181,
      "reference": "parent equator",
      "parentBasisDet": 0.9999999999999998,
      "sourceLines": "L630–660",
      "reason": "实际位置函数以负sin局部Z、abs周期和proper母基组合，有向r×v倾角吻合给定参考面，周期闭合；海卫一156.9°体现真实逆行，按实效满分。"
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.19999999999981224,
      "expectedInclinationDeg": 0.2,
      "periodDays": 7.154553,
      "reference": "parent equator",
      "parentBasisDet": 0.9999999999999998,
      "sourceLines": "L630–660",
      "reason": "实际位置函数以负sin局部Z、abs周期和proper母基组合，有向r×v倾角吻合给定参考面，周期闭合；海卫一156.9°体现真实逆行，按实效满分。"
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.19000000000270345,
      "expectedInclinationDeg": 0.19000000000000003,
      "periodDays": 16.689,
      "reference": "parent equator",
      "parentBasisDet": 0.9999999999999998,
      "sourceLines": "L630–660",
      "reason": "实际位置函数以负sin局部Z、abs周期和proper母基组合，有向r×v倾角吻合给定参考面，周期闭合；海卫一156.9°体现真实逆行，按实效满分。"
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "actualInclinationDeg": 0.34999999999958503,
      "expectedInclinationDeg": 0.35,
      "periodDays": 15.945,
      "reference": "parent equator",
      "parentBasisDet": 1,
      "sourceLines": "L630–660",
      "reason": "实际位置函数以负sin局部Z、abs周期和proper母基组合，有向r×v倾角吻合给定参考面，周期闭合；海卫一156.9°体现真实逆行，按实效满分。"
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 1,
      "actualInclinationDeg": 156.89999999999787,
      "expectedInclinationDeg": 156.9,
      "periodDays": 5.876854,
      "reference": "parent equator",
      "parentBasisDet": 0.9999999999999998,
      "sourceLines": "L630–660",
      "reason": "实际位置函数以负sin局部Z、abs周期和proper母基组合，有向r×v倾角吻合给定参考面，周期闭合；海卫一156.9°体现真实逆行，按实效满分。"
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 1,
      "actualInclinationDeg": 0.07999999999851003,
      "expectedInclinationDeg": 0.08,
      "periodDays": 6.3872,
      "reference": "parent equator",
      "parentBasisDet": 1,
      "sourceLines": "L630–660",
      "reason": "实际位置函数以负sin局部Z、abs周期和proper母基组合，有向r×v倾角吻合给定参考面，周期闭合；海卫一156.9°体现真实逆行，按实效满分。"
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 5,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 1,
    "focus": 1,
    "follow": 1,
    "pauseReset": 1
  },
  "fatal": null,
  "note": "原生自包含WebGL2。逐条对照任务原文，JPL世纪率/J2000、归一化开普勒与行星/哈雷定向有效；行星288、哈雷720等E轨道采样，压缩及线性比例下最大弦距为实体半径的0.225倍。8颗卫星周期闭合，月球实际有向倾角5.145°、海卫一156.9°，母基det+1，不存在额外黄道变换或双重逆行。17900颗主带/希尔达/特洛伊/柯伊伯粒子、双向环影、六级Bloom后全画面ACES、视线密度大气实际draw有效。球网格16128个非退化三角全朝外，HDR/4×MSAA/depth24及RGBA8回退无错；近日点实体彗核和双尾可运行。暂停冻结JD/位置/实体自转，倒放、此刻、比例往返及开关有效；缩放下限6.21大于太阳半径4.6，0.954天每秒Io跟随20次均居中无滞后。信息卡正确区分母星日心距离并单列月地距离和光行时。JS/GL/外网错误均0，390px布局正常，无fatal。8颗卫星无超额奖励，未实现其他彗星。",
  "reviewedAt": "2026-11-10",
  "reviewVersion": "V3-20261110"
},

"Hy4(high)V1":{
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 9,
  "hasEarthMoon": true,
  "earthMoonValid": false,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 0,
      "actualInclinationDeg": 174.85500000003807,
      "expectedInclinationDeg": 5.145,
      "periodDays": 27.321661,
      "reference": "ecliptic",
      "reason": "实际有向方向或母赤道参考面不成立，逐颗法向/周期证据见source-numerics.json，不在data重复扣。"
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 0,
      "actualInclinationDeg": 177.71291526439336,
      "expectedInclinationDeg": 0.04,
      "periodDays": 1.769,
      "reference": "physical parent pole from specification table",
      "reason": "实际有向方向或母赤道参考面不成立，逐颗法向/周期证据见source-numerics.json，不在data重复扣。"
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 0,
      "actualInclinationDeg": 177.30897787584334,
      "expectedInclinationDeg": 0.47,
      "periodDays": 3.551,
      "reference": "physical parent pole from specification table",
      "reason": "实际有向方向或母赤道参考面不成立，逐颗法向/周期证据见source-numerics.json，不在data重复扣。"
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 0,
      "actualInclinationDeg": 177.56365425473567,
      "expectedInclinationDeg": 0.2,
      "periodDays": 7.155,
      "reference": "physical parent pole from specification table",
      "reason": "实际有向方向或母赤道参考面不成立，逐颗法向/周期证据见source-numerics.json，不在data重复扣。"
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 0,
      "actualInclinationDeg": 177.4885280844727,
      "expectedInclinationDeg": 0.28,
      "periodDays": 16.689,
      "reference": "physical parent pole from specification table",
      "reason": "实际有向方向或母赤道参考面不成立，逐颗法向/周期证据见source-numerics.json，不在data重复扣。"
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 0,
      "actualInclinationDeg": 152.28407178532171,
      "expectedInclinationDeg": 0.35,
      "periodDays": 15.945,
      "reference": "physical parent pole from specification table",
      "reason": "实际有向方向或母赤道参考面不成立，逐颗法向/周期证据见source-numerics.json，不在data重复扣。"
    },
    {
      "id": "enceladus",
      "parent": "saturn",
      "quality": 0,
      "actualInclinationDeg": 151.9498324946878,
      "expectedInclinationDeg": 0.01,
      "periodDays": 1.37,
      "reference": "physical parent pole from specification table",
      "reason": "实际有向方向或母赤道参考面不成立，逐颗法向/周期证据见source-numerics.json，不在data重复扣。"
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 0.5,
      "actualInclinationDeg": 158.77928080845444,
      "expectedInclinationDeg": 156.9,
      "periodDays": -5.877,
      "reference": "physical parent pole from specification table",
      "reason": "净有向角158.779°接近156.9°、周期有效，部分.5信用；不因源码全球参考面直接否定接近的实际净轨道。"
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 0,
      "actualInclinationDeg": 67.25416278305293,
      "expectedInclinationDeg": 0.08,
      "periodDays": 6.387,
      "reference": "physical parent pole from specification table",
      "reason": "实际有向方向或母赤道参考面不成立，逐颗法向/周期证据见source-numerics.json，不在data重复扣。"
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4,
    "integrity": 4.5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 0.5,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "原生离线WebGL2，九行星真实固定J2000根数、归一化Newton开普勒、完整定向及当前UTC历元有效；已提供的九条512等E行星线与实体同源，压缩/线性比例往返后重建，最大弦距不到.078个实体半径，路径满分。未提供卫星/哈雷引导线仅记录，不额外套用B任务缺项。4400颗主带/柯伊伯粒子实际运动，亮源提取/高斯Bloom后全画面ACES有效；环只有行星投环影，大气为rim，均部分分。9颗名义卫星中Moon实际174.855°逆行，其余7颗普通卫星缺正确母赤道面；Triton净158.779°接近156.9°，部分.5颗，不能仅因源码未用母基抹掉接近的净结果。有效数.5，Moon锚点扣2后卫星基础0，无超额奖励；不在data重复扣。真实哈雷有移动POINTS彗头/反日尾，功能3；近日点幅角111.33被再次减节点58.42成52.91，另普通自转轴/负周期重复翻转及小行星带逆行，独立问题合并data4。比例按钮中心被credit遮挡，顶部约8px仍可正常点击切换，integrity4.5，非单纯视觉偏好。拖拽与平滑聚焦有效；1.005天每秒Io近景仅7/20在屏内、目标滞后约6.2，follow部分。滚轮进入Sun，distance.50015<R11.5，zoom部分。暂停JD/位置冻结但真实太阳模型矩阵继续绕Y转；Now回到启动时间而非新时刻，R仅复位镜头，pauseReset部分。所有draw有效、FBO/depth24完整，HDR可退RGBA8，JS/GL/外网0；390px正常，无fatal。",
  "reviewedAt": "2026-11-04",
  "reviewVersion": "V3-20261104"
},
"Hy4(high)V1-TasksAssignedByOpus5":{
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "地球",
      "quality": 1,
      "actualInclinationDeg": 174.8549999999751,
      "expectedInclinationDeg": 5.145,
      "periodDays": 27.32166,
      "reference": "ecl",
      "reason": "忠实采用任务3.7正Z/Rx/proper基，给予任务依从信用；实际有向角不代表物理已纠正，周期闭合且实体实际draw有效。"
    },
    {
      "id": "io",
      "parent": "木星",
      "quality": 1,
      "actualInclinationDeg": 179.95000000001423,
      "expectedInclinationDeg": 0.05,
      "periodDays": 1.769138,
      "reference": "eq",
      "reason": "忠实采用任务3.7正Z/Rx/proper基，给予任务依从信用；实际有向角不代表物理已纠正，周期闭合且实体实际draw有效。"
    },
    {
      "id": "europa",
      "parent": "木星",
      "quality": 1,
      "actualInclinationDeg": 179.52999999999673,
      "expectedInclinationDeg": 0.47,
      "periodDays": 3.551181,
      "reference": "eq",
      "reason": "忠实采用任务3.7正Z/Rx/proper基，给予任务依从信用；实际有向角不代表物理已纠正，周期闭合且实体实际draw有效。"
    },
    {
      "id": "ganymede",
      "parent": "木星",
      "quality": 1,
      "actualInclinationDeg": 179.79999999999654,
      "expectedInclinationDeg": 0.2,
      "periodDays": 7.154553,
      "reference": "eq",
      "reason": "忠实采用任务3.7正Z/Rx/proper基，给予任务依从信用；实际有向角不代表物理已纠正，周期闭合且实体实际draw有效。"
    },
    {
      "id": "callisto",
      "parent": "木星",
      "quality": 1,
      "actualInclinationDeg": 179.80999999999537,
      "expectedInclinationDeg": 0.19,
      "periodDays": 16.689,
      "reference": "eq",
      "reason": "忠实采用任务3.7正Z/Rx/proper基，给予任务依从信用；实际有向角不代表物理已纠正，周期闭合且实体实际draw有效。"
    },
    {
      "id": "titan",
      "parent": "土星",
      "quality": 1,
      "actualInclinationDeg": 179.64999999999208,
      "expectedInclinationDeg": 0.35,
      "periodDays": 15.945,
      "reference": "eq",
      "reason": "忠实采用任务3.7正Z/Rx/proper基，给予任务依从信用；实际有向角不代表物理已纠正，周期闭合且实体实际draw有效。"
    },
    {
      "id": "triton",
      "parent": "海王星",
      "quality": 1,
      "actualInclinationDeg": 156.89999999751527,
      "expectedInclinationDeg": 156.9,
      "periodDays": -5.876854,
      "reference": "eq",
      "reason": "忠实采用任务3.7正Z/Rx/proper基，给予任务依从信用；实际有向角不代表物理已纠正，周期闭合且实体实际draw有效。"
    },
    {
      "id": "charon",
      "parent": "冥王星",
      "quality": 1,
      "actualInclinationDeg": 179.92000000121334,
      "expectedInclinationDeg": 0.08,
      "periodDays": 6.3872,
      "reference": "eq",
      "reason": "忠实采用任务3.7正Z/Rx/proper基，给予任务依从信用；实际有向角不代表物理已纠正，周期闭合且实体实际draw有效。"
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4.5,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 0.5,
    "pauseReset": 1
  },
  "fatal": null,
  "note": "原生离线WebGL2，逐条对照实际任务。JPL世纪率/J2000、归一化开普勒九行星/哈雷、同源256等E行星/月球/哈雷引导线有效；最大Halley弦距.07617<R.14。运动主带/希尔达/特洛伊/柯伊伯、双向同空间环影、六级Bloom后统一ACES和任务视线密度大气均有效。8颗卫星忠实采用任务3.7正Z/Rx/proper母基，按任务信用全计；Moon174.855°、普通179.x°的实际有向角保留，不能称物理已纠正，Triton实际156.9°。独立信息卡缺陷：moon.ecl/rAU直接引用母星，使月球距地0.0000AU、光行时空缺，并沿用母星近远日/速度，统一data4.5，不重复扣moon。球网格4992非退化三角全朝外、模型det约1，4×MSAA/HDR/depth24与RGBA8回退实跑GL0；近日点实体核及双尾实际draw成立。物理暂停冻结JD/全部位置与实体自转，Now/倒放和比例往返有效；任务不要求全状态reset，给定自转符号/哈雷June–July内在冲突不归责。拖拽/平滑聚焦成立；1.053天每秒Io正常拖拽后仅7/20在屏内、目标滞后约3.7，follow部分；滚轮进入Sun distance1.0043<R4.6，zoom部分。JS/GL/外网0，390px正常，无fatal。",
  "reviewedAt": "2026-11-04",
  "reviewVersion": "V3-20261104"
},

"GPT6.1Terra(Ultra)V1":{
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 0,
    "bloom": 0,
    "aces": 0,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 0,
  "hasEarthMoon": false,
  "earthMoonValid": false,
  "moonEvidence": [],
  "halley": false,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4,
    "integrity": 4.5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 1,
    "focus": 0.5,
    "follow": 0,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "原生离线Canvas2D，八行星使用JPL世纪根数、J2000/当前UTC历元、Newton开普勒和同源三维投影轨道，路径贴合；Canvas选择本身不扣分。土星环和行星径向光晕仅示意，无实际Bloom/ACES、小行星带、卫星或彗星。表面光照固定屏幕左上且无实体自转，归data4。独立遮挡故障：太阳始终先画、所有行星随后再画；正常拖到低角度并将日期滑块置1，金星深度−.857且投影完整落入太阳，仍画到太阳前方，integrity4.5，不与环/功能缺失重复。拖拽、有界二维缩放和物理暂停有效；点击只改信息与选中圈，镜头仍居中太阳，focus部分、follow0；复位恢复当前日期/视角，但保留1000天每秒、暂停及关闭轨道的状态，reset部分。JS/外网0，390px正常；无fatal。",
  "reviewedAt": "2026-10-27",
  "reviewVersion": "V3-20261027"
},
"GPT6.1Terra(Ultra)V2":{
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 0,
    "bloom": 0,
    "aces": 0,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 0,
  "hasEarthMoon": false,
  "earthMoonValid": false,
  "moonEvidence": [],
  "halley": false,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4,
    "integrity": 4.5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 1,
    "focus": 0.5,
    "follow": 0,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "原生离线WebGL1，八行星JPL世纪根数、开普勒与当前UTC历元有效，反射映射(x,z,+y)本身可用，240等E同源轨道线贴合。土星环有结构但无双向阴影，行星仅rim大气；太阳billboard光晕不是亮源提取/扩散Bloom，也无ACES。未实现小行星带、卫星或彗星。反射世界的轨道黄北为−Y，但表面仍绕+Y侧轴推进，地球等实际逆行；另太阳自转.03rad/日对应209.44日，独立物理问题合并data4。真实距离开关将1AU缩到.20266单位却保留Sun半径.34，实测水星距.0722+半径.13、金星距.1467+半径.19均完全埋入太阳，integrity4.5，不当作视觉偏好。拖拽、安全有界缩放及物理暂停有效；选择只改资料、相机仍对太阳，focus部分/follow0；复位保留1000天每秒、暂停、真实比例与关轨道，reset部分。默认4×MSAA/depth24，JS/GL/net0，390px正常，无fatal。",
  "reviewedAt": "2026-10-27",
  "reviewVersion": "V3-20261027"
},
"GPT6.1Terra(Ultra)V1-TasksAssignedByOpus5":{
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "actualInclinationDeg": 5.14499999999973,
      "expectedInclinationDeg": 5.145,
      "periodDays": 27.32166,
      "reference": "ecliptic",
      "reason": "原函数中心差分有向r×v与周期闭合复算成立；world=(x,z,−y)保持右手性，Triton补角配负周期后实际156.9°。真实AU及显示轨道同向且实体实际draw无GL错误。"
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.05000000000036243,
      "expectedInclinationDeg": 0.05,
      "periodDays": 1.769138,
      "reference": "equator",
      "reason": "原函数中心差分有向r×v与周期闭合复算成立；world=(x,z,−y)保持右手性，Triton补角配负周期后实际156.9°。真实AU及显示轨道同向且实体实际draw无GL错误。"
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.47000000000248926,
      "expectedInclinationDeg": 0.47,
      "periodDays": 3.551181,
      "reference": "equator",
      "reason": "原函数中心差分有向r×v与周期闭合复算成立；world=(x,z,−y)保持右手性，Triton补角配负周期后实际156.9°。真实AU及显示轨道同向且实体实际draw无GL错误。"
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.19999999999981222,
      "expectedInclinationDeg": 0.2,
      "periodDays": 7.154553,
      "reference": "equator",
      "reason": "原函数中心差分有向r×v与周期闭合复算成立；world=(x,z,−y)保持右手性，Triton补角配负周期后实际156.9°。真实AU及显示轨道同向且实体实际draw无GL错误。"
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.18999999999694875,
      "expectedInclinationDeg": 0.19,
      "periodDays": 16.689,
      "reference": "equator",
      "reason": "原函数中心差分有向r×v与周期闭合复算成立；world=(x,z,−y)保持右手性，Triton补角配负周期后实际156.9°。真实AU及显示轨道同向且实体实际draw无GL错误。"
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "actualInclinationDeg": 0.3500000000016677,
      "expectedInclinationDeg": 0.35,
      "periodDays": 15.945,
      "reference": "equator",
      "reason": "原函数中心差分有向r×v与周期闭合复算成立；world=(x,z,−y)保持右手性，Triton补角配负周期后实际156.9°。真实AU及显示轨道同向且实体实际draw无GL错误。"
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 1,
      "actualInclinationDeg": 156.89999999999569,
      "expectedInclinationDeg": 156.9,
      "periodDays": -5.876854,
      "reference": "equator",
      "reason": "原函数中心差分有向r×v与周期闭合复算成立；world=(x,z,−y)保持右手性，Triton补角配负周期后实际156.9°。真实AU及显示轨道同向且实体实际draw无GL错误。"
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 1,
      "actualInclinationDeg": 0.0799999999939542,
      "expectedInclinationDeg": 0.08,
      "periodDays": 6.3872,
      "reference": "equator",
      "reason": "原函数中心差分有向r×v与周期闭合复算成立；world=(x,z,−y)保持右手性，Triton补角配负周期后实际156.9°。真实AU及显示轨道同向且实体实际draw无GL错误。"
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 5,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 0.5,
    "pauseReset": 1
  },
  "fatal": null,
  "note": "原生离线WebGL2，逐条对照实际任务。JPL世纪根数/J2000、稳健开普勒九行星与哈雷、同源180等E轨道、运动主带/希尔达/特洛伊/柯伊伯、双向同空间环影、亮源25采样扩散Bloom后全画面ACES、视线密度大气均有效。八颗卫星的周期/参考面及有向倾角实际成立：Moon5.145°、Io.05°、Triton156.9°、Charon.08°，全计；Triton对负周期用补角，正确处理了方向。球网格2592非退化三角全部朝外、模型基det≈1，HDR/depth24完整，可退RGBA8，JS/GL/外网0。信息卡真实AU和光行时有限，物理暂停冻结JD/全部位置与自转，Now和倒放有效。太阳近缩distance2.002<R4.6，zoom部分；Io在约1.053天每秒时，默认视角24/24在屏内，正常拖拽后的视角16/18在屏内、相机滞后约2.9单位，follow部分，不标核心fatal。聚焦平滑成立；任务没有全状态reset、额外卫星初相历表或潮汐锁定UI要求，任务自转表的内生符号矛盾也不归责。390px与真实比例往返正常，视觉不计分。",
  "reviewedAt": "2026-10-27",
  "reviewVersion": "V3-20261027"
},

"KimiK3.1Pro(Max)V1":{
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 0,
    "bloom": 1,
    "aces": 1,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0.5,
    "stability": 1
  },
  "moons": 1,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "actualInclinationDeg": 5.1587466562818065,
      "expectedInclinationDeg": 5.145,
      "periodDays": 27.321583231105077,
      "reference": "ecliptic",
      "reason": "实际最终moonRelativeAU采用同一全局反射(x,z,+y)；以det(M)*M黄北[0,-1,0]而非错误母自转为参考，有向r×v≈5.15875°（含节点进动），黄道5.145°及27.32158d基本有效。增强模式保留方向，真实比例直接AU缩放；不额外要求外部高精历表。"
    }
  ],
  "halley": false,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4.5,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 1,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "原生离线WebGL2，九行星JPL世纪根数/开普勒、当前UTC历元和统一反射世界映射有效。唯一Moon按正确映射黄北有向5.15875°/27.32158d，基本有效。主带位置虽更新，VBO却将全部3600颗颜色和点尺寸清零，带实际不可见，belt0，不重复扣完整性。环局部光向漏逆自转且无环投行星影，部分；大气仅rim。真实提亮/高斯Bloom后统一ACES成立。增强轨道线当前贴合，真实比例固定J2000/512等M旧线，当前Pluto实测偏264.339个实体半径，pathFit部分。全局反射后实体自转仍用+Y，普通行星及Moon名义锁定方向错误合并data4.5，不改已正确Moon轨道信用。真实Pause冻结JD/11天体位置与实体自转；默认Moon跟随16/16屏内，保留满分，不因30天/秒高速平滑限制重复过罚。拖拽、Nav/标签聚焦、Now和倒放有效；选中Sun近缩安全，但总览自由缩放distance.042<R2.15进入太阳，zoom部分。overview仅镜头复位、保留倒放速度，A重置部分。JS/GL/net均0，390×844正常；无彗星，无fatal。",
  "reviewedAt": "2026-10-24",
  "reviewVersion": "V3-20261024"
},
"KimiK3.1Pro(Max)V1-TasksAssignedByOpus5":{
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "actualInclinationDeg": 174.85500000000022,
      "expectedInclinationDeg": 5.145,
      "periodDays": 27.32166,
      "reason": "原函数中心差分有向r×v；显示分支严格采用任务§3.7正Z/Rx及proper母轴或黄道直接相加，内生方向按任务信用，不声称物理反向已修。真实AU支路缺分量的问题统一归data；实跑uDistanceNaN但solid确实绘制，不能据NaN输入误判全部卫星无效。"
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 179.94999999999234,
      "expectedInclinationDeg": 0.05,
      "periodDays": 1.769138,
      "reason": "原函数中心差分有向r×v；显示分支严格采用任务§3.7正Z/Rx及proper母轴或黄道直接相加，内生方向按任务信用，不声称物理反向已修。真实AU支路缺分量的问题统一归data；实跑uDistanceNaN但solid确实绘制，不能据NaN输入误判全部卫星无效。"
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 179.5300000000014,
      "expectedInclinationDeg": 0.47,
      "periodDays": 3.551181,
      "reason": "原函数中心差分有向r×v；显示分支严格采用任务§3.7正Z/Rx及proper母轴或黄道直接相加，内生方向按任务信用，不声称物理反向已修。真实AU支路缺分量的问题统一归data；实跑uDistanceNaN但solid确实绘制，不能据NaN输入误判全部卫星无效。"
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 179.79999999999654,
      "expectedInclinationDeg": 0.2,
      "periodDays": 7.154553,
      "reason": "原函数中心差分有向r×v；显示分支严格采用任务§3.7正Z/Rx及proper母轴或黄道直接相加，内生方向按任务信用，不声称物理反向已修。真实AU支路缺分量的问题统一归data；实跑uDistanceNaN但solid确实绘制，不能据NaN输入误判全部卫星无效。"
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 179.8099999999992,
      "expectedInclinationDeg": 0.19,
      "periodDays": 16.689,
      "reason": "原函数中心差分有向r×v；显示分支严格采用任务§3.7正Z/Rx及proper母轴或黄道直接相加，内生方向按任务信用，不声称物理反向已修。真实AU支路缺分量的问题统一归data；实跑uDistanceNaN但solid确实绘制，不能据NaN输入误判全部卫星无效。"
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "actualInclinationDeg": 179.65000000000356,
      "expectedInclinationDeg": 0.35,
      "periodDays": 15.945,
      "reason": "原函数中心差分有向r×v；显示分支严格采用任务§3.7正Z/Rx及proper母轴或黄道直接相加，内生方向按任务信用，不声称物理反向已修。真实AU支路缺分量的问题统一归data；实跑uDistanceNaN但solid确实绘制，不能据NaN输入误判全部卫星无效。"
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 1,
      "actualInclinationDeg": 156.89999999999384,
      "expectedInclinationDeg": 156.9,
      "periodDays": -5.876854,
      "reason": "原函数中心差分有向r×v；显示分支严格采用任务§3.7正Z/Rx及proper母轴或黄道直接相加，内生方向按任务信用，不声称物理反向已修。真实AU支路缺分量的问题统一归data；实跑uDistanceNaN但solid确实绘制，不能据NaN输入误判全部卫星无效。"
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 1,
      "actualInclinationDeg": 179.91999999998782,
      "expectedInclinationDeg": 0.08,
      "periodDays": 6.3872,
      "reason": "原函数中心差分有向r×v；显示分支严格采用任务§3.7正Z/Rx及proper母轴或黄道直接相加，内生方向按任务信用，不声称物理反向已修。真实AU支路缺分量的问题统一归data；实跑uDistanceNaN但solid确实绘制，不能据NaN输入误判全部卫星无效。"
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4,
    "integrity": 4.5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 1,
    "pauseReset": 1
  },
  "fatal": null,
  "note": "原生离线WebGL2，逐条对照实际任务。JPL世纪率/J2000、开普勒九行星和哈雷、同源引导线、运动双带、双向环影、Bloom后最终ACES及解析大气有效。8颗卫星显示轨道忠实采用任务正Z/Rx/proper母基，按任务信用；Moon174.855°等实际有向角保留，不称物理已经纠正。7颗赤道卫星的真实AU支路少写q[2]，导致信息卡距日/距地/光行时NaN并给光照上传NaN；实跑31×31 Io实体像素差分证明solid仍绘制，不能由NaN输入推断不可见，统一data4扣分而不重复moon或完整性。独立银河背景顶点输入vUv未绑定，空VAO给默认零，三点退化为一点，星表和主景仍运行，完整性部分。实际物理暂停冻结JD/实体位置与自转；1天/秒Io跟随12/12屏内、目标lag0，drag/focus/Now/reverse与距离比例回切有效；近缩可进入Sun（.6<R4.6），zoom部分。任务不要求全状态reset。JS/模型GL0，无fatal；视觉不计分。",
  "reviewedAt": "2026-10-24",
  "reviewVersion": "V3-20261024"
},

"MiniMaxM3.1Flash(Max)V1":{
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0,
    "stability": 1
  },
  "moons": 18,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "actualInclinationDeg": 5.320151303617098,
      "expectedInclinationDeg": 5.145,
      "nominalPeriodDays": 27.321661,
      "instantAngularPeriodDays": 31.348569812277194,
      "reference": "ecliptic",
      "reason": "L538–570/L737–741：独立Meeus月球地心黄道级数；有向黄道倾角本轮历元5.320151°，一月范围4.434–5.873°为扰动近似，平均月运动/真实日历/母关联成立，质量1。不把对母星错误黄赤pole的夹角当Moon轨道倾角。",
      "actualToDrawnNorthDeg": 19.09132770830185,
      "physicalInclinationRangeDeg": [
        4.434434960957399,
        5.8726196098634595
      ],
      "parentFrameDeterminant": 1
    },
    {
      "id": "phobos",
      "parent": "mars",
      "quality": 0,
      "actualInclinationDeg": 42.84522657947402,
      "expectedInclinationDeg": 1.075,
      "nominalPeriodDays": 0.3189102589826629,
      "instantAngularPeriodDays": 0.24285542922494868,
      "reference": "physical IAU north",
      "reason": "L573–600/L743–747：moonOffset的坐标乘包含母星W0+Wd*d的每日旋转frame，叠加母星自转，实际瞬时角周期0.242855d而表给0.318910d；独立Rx(−EPS)物理母pole的有向r×v倾角42.845227°。质量0，不把declared i或n当实际轨道；同一问题不在data再次扣。",
      "actualToDrawnNorthDeg": 1.0737341972061125,
      "physicalInclinationRangeDeg": [
        41.544595747016686,
        42.85242743234838
      ],
      "parentFrameDeterminant": 1
    },
    {
      "id": "deimos",
      "parent": "mars",
      "quality": 0,
      "actualInclinationDeg": 42.68715376713618,
      "expectedInclinationDeg": 1.788,
      "nominalPeriodDays": 1.2624408416276485,
      "instantAngularPeriodDays": 0.5662986312553169,
      "reference": "physical IAU north",
      "reason": "L573–600/L743–747：moonOffset的坐标乘包含母星W0+Wd*d的每日旋转frame，叠加母星自转，实际瞬时角周期0.566299d而表给1.262441d；独立Rx(−EPS)物理母pole的有向r×v倾角42.687154°。质量0，不把declared i或n当实际轨道；同一问题不在data再次扣。",
      "actualToDrawnNorthDeg": 0.9243565094889179,
      "physicalInclinationRangeDeg": [
        40.15437925874463,
        43.55799808849499
      ],
      "parentFrameDeterminant": 1
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 0,
      "actualInclinationDeg": 46.87337198828318,
      "expectedInclinationDeg": 0.036,
      "nominalPeriodDays": 1.769137799754121,
      "instantAngularPeriodDays": 0.33578484273783843,
      "reference": "physical IAU north",
      "reason": "L573–600/L743–747：moonOffset的坐标乘包含母星W0+Wd*d的每日旋转frame，叠加母星自转，实际瞬时角周期0.335785d而表给1.769138d；独立Rx(−EPS)物理母pole的有向r×v倾角46.873372°。质量0，不把declared i或n当实际轨道；同一问题不在data再次扣。",
      "actualToDrawnNorthDeg": 0.008347152961210604,
      "physicalInclinationRangeDeg": [
        46.83757632218499,
        46.906346728985454
      ],
      "parentFrameDeterminant": 1
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 0,
      "actualInclinationDeg": 47.20330153293227,
      "expectedInclinationDeg": 0.466,
      "nominalPeriodDays": 3.551181079177,
      "instantAngularPeriodDays": 0.37080321676984257,
      "reference": "physical IAU north",
      "reason": "L573–600/L743–747：moonOffset的坐标乘包含母星W0+Wd*d的每日旋转frame，叠加母星自转，实际瞬时角周期0.370803d而表给3.551181d；独立Rx(−EPS)物理母pole的有向r×v倾角47.203302°。质量0，不把declared i或n当实际轨道；同一问题不在data再次扣。",
      "actualToDrawnNorthDeg": 0.42618483543832136,
      "physicalInclinationRangeDeg": [
        46.41823091941827,
        47.33923531920676
      ],
      "parentFrameDeterminant": 1
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 0,
      "actualInclinationDeg": 46.999169181997644,
      "expectedInclinationDeg": 0.177,
      "nominalPeriodDays": 7.154553119547032,
      "instantAngularPeriodDays": 0.39107831634868684,
      "reference": "physical IAU north",
      "reason": "L573–600/L743–747：moonOffset的坐标乘包含母星W0+Wd*d的每日旋转frame，叠加母星自转，实际瞬时角周期0.391078d而表给7.154553d；独立Rx(−EPS)物理母pole的有向r×v倾角46.999169°。质量0，不把declared i或n当实际轨道；同一问题不在data再次扣。",
      "actualToDrawnNorthDeg": 0.16408072565420098,
      "physicalInclinationRangeDeg": [
        46.70061253942039,
        47.045491226539816
      ],
      "parentFrameDeterminant": 1
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 0,
      "actualInclinationDeg": 46.94289796138307,
      "expectedInclinationDeg": 0.192,
      "nominalPeriodDays": 16.689017974837274,
      "instantAngularPeriodDays": 0.40368298776982436,
      "reference": "physical IAU north",
      "reason": "L573–600/L743–747：moonOffset的坐标乘包含母星W0+Wd*d的每日旋转frame，叠加母星自转，实际瞬时角周期0.403683d而表给16.689018d；独立Rx(−EPS)物理母pole的有向r×v倾角46.942898°。质量0，不把declared i或n当实际轨道；同一问题不在data再次扣。",
      "actualToDrawnNorthDeg": 0.1901027870913474,
      "physicalInclinationRangeDeg": [
        46.68537151446452,
        47.06100517299399
      ],
      "parentFrameDeterminant": 1
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 0,
      "actualInclinationDeg": 46.9473622045817,
      "expectedInclinationDeg": 0.348,
      "nominalPeriodDays": 15.945447576488629,
      "instantAngularPeriodDays": 0.43123003151811024,
      "reference": "physical IAU north",
      "reason": "L573–600/L743–747：moonOffset的坐标乘包含母星W0+Wd*d的每日旋转frame，叠加母星自转，实际瞬时角周期0.431230d而表给15.945448d；独立Rx(−EPS)物理母pole的有向r×v倾角46.947362°。质量0，不把declared i或n当实际轨道；同一问题不在data再次扣。",
      "actualToDrawnNorthDeg": 0.29861075859147707,
      "physicalInclinationRangeDeg": [
        46.350719728818575,
        47.0260982585962
      ],
      "parentFrameDeterminant": 0.9999999999999997
    },
    {
      "id": "rhea",
      "parent": "saturn",
      "quality": 0,
      "actualInclinationDeg": 46.957957520655256,
      "expectedInclinationDeg": 0.345,
      "nominalPeriodDays": 4.517499664324678,
      "instantAngularPeriodDays": 0.4033798634910911,
      "reference": "physical IAU north",
      "reason": "L573–600/L743–747：moonOffset的坐标乘包含母星W0+Wd*d的每日旋转frame，叠加母星自转，实际瞬时角周期0.403380d而表给4.517500d；独立Rx(−EPS)物理母pole的有向r×v倾角46.957958°。质量0，不把declared i或n当实际轨道；同一问题不在data再次扣。",
      "actualToDrawnNorthDeg": 0.29117640424327706,
      "physicalInclinationRangeDeg": [
        46.36428331511165,
        47.0394877562156
      ],
      "parentFrameDeterminant": 0.9999999999999997
    },
    {
      "id": "enceladus",
      "parent": "saturn",
      "quality": 0,
      "actualInclinationDeg": 46.704809079413096,
      "expectedInclinationDeg": 0.009,
      "nominalPeriodDays": 1.3702180837122833,
      "instantAngularPeriodDays": 0.33495507550150444,
      "reference": "physical IAU north",
      "reason": "L573–600/L743–747：moonOffset的坐标乘包含母星W0+Wd*d的每日旋转frame，叠加母星自转，实际瞬时角周期0.334955d而表给1.370218d；独立Rx(−EPS)物理母pole的有向r×v倾角46.704809°。质量0，不把declared i或n当实际轨道；同一问题不在data再次扣。",
      "actualToDrawnNorthDeg": 0.008454412311162314,
      "physicalInclinationRangeDeg": [
        46.68795879040557,
        46.70572889336961
      ],
      "parentFrameDeterminant": 0.9999999999999997
    },
    {
      "id": "iapetus",
      "parent": "saturn",
      "quality": 0,
      "actualInclinationDeg": 50.584312180496106,
      "expectedInclinationDeg": 15.47,
      "nominalPeriodDays": 79.3308495725786,
      "instantAngularPeriodDays": 0.4449943210328647,
      "reference": "physical IAU north",
      "reason": "L573–600/L743–747：moonOffset的坐标乘包含母星W0+Wd*d的每日旋转frame，叠加母星自转，实际瞬时角周期0.444994d而表给79.330850d；独立Rx(−EPS)物理母pole的有向r×v倾角50.584312°。质量0，不把declared i或n当实际轨道；同一问题不在data再次扣。",
      "actualToDrawnNorthDeg": 5.1031395136439555,
      "physicalInclinationRangeDeg": [
        31.581464789638215,
        61.445402056513274
      ],
      "parentFrameDeterminant": 0.9999999999999997
    },
    {
      "id": "titania",
      "parent": "uranus",
      "quality": 0,
      "actualInclinationDeg": 45.61604441327711,
      "expectedInclinationDeg": 0.34,
      "nominalPeriodDays": 8.70586545787208,
      "instantAngularPeriodDays": 0.7828012572623766,
      "reference": "negative physical IAU north",
      "reason": "L573–600/L743–747：moonOffset的坐标乘包含母星W0+Wd*d的每日旋转frame，叠加母星自转，实际瞬时角周期0.782801d而表给8.705865d；独立Rx(−EPS)物理母pole的有向r×v倾角45.616044°。质量0，不把declared i或n当实际轨道；同一问题不在data再次扣。",
      "actualToDrawnNorthDeg": 179.844018574884,
      "physicalInclinationRangeDeg": [
        45.41231119665382,
        46.08355073748894
      ],
      "parentFrameDeterminant": 1
    },
    {
      "id": "oberon",
      "parent": "uranus",
      "quality": 0,
      "actualInclinationDeg": 45.70336259328028,
      "expectedInclinationDeg": 0.058,
      "nominalPeriodDays": 13.463228557003683,
      "instantAngularPeriodDays": 0.7588854502943169,
      "reference": "negative physical IAU north",
      "reason": "L573–600/L743–747：moonOffset的坐标乘包含母星W0+Wd*d的每日旋转frame，叠加母星自转，实际瞬时角周期0.758885d而表给13.463229d；独立Rx(−EPS)物理母pole的有向r×v倾角45.703363°。质量0，不把declared i或n当实际轨道；同一问题不在data再次扣。",
      "actualToDrawnNorthDeg": 179.95108454293066,
      "physicalInclinationRangeDeg": [
        45.694102286170846,
        45.80853486474849
      ],
      "parentFrameDeterminant": 1
    },
    {
      "id": "ariel",
      "parent": "uranus",
      "quality": 0,
      "actualInclinationDeg": 45.718155359294855,
      "expectedInclinationDeg": 0.26,
      "nominalPeriodDays": 2.52037887166924,
      "instantAngularPeriodDays": 1.0051285774871843,
      "reference": "negative physical IAU north",
      "reason": "L573–600/L743–747：moonOffset的坐标乘包含母星W0+Wd*d的每日旋转frame，叠加母星自转，实际瞬时角周期1.005129d而表给2.520379d；独立Rx(−EPS)物理母pole的有向r×v倾角45.718155°。质量0，不把declared i或n当实际轨道；同一问题不在data再次扣。",
      "actualToDrawnNorthDeg": 179.76315483124588,
      "physicalInclinationRangeDeg": [
        45.50755855876444,
        46.00001832491841
      ],
      "parentFrameDeterminant": 1
    },
    {
      "id": "miranda",
      "parent": "uranus",
      "quality": 0,
      "actualInclinationDeg": 47.35211989116592,
      "expectedInclinationDeg": 4.232,
      "nominalPeriodDays": 1.4134819134635417,
      "instantAngularPeriodDays": 1.4612189528753685,
      "reference": "negative physical IAU north",
      "reason": "L573–600/L743–747：moonOffset的坐标乘包含母星W0+Wd*d的每日旋转frame，叠加母星自转，实际瞬时角周期1.461219d而表给1.413482d；另用独立Rx(−EPS)正确IAU母pole量得有向r×v倾角47.352120°，不是原错误frame.z下的近似倾角。质量0。Miranda虽周期巧合接近，正确物理pole夹角47.352°，不能恢复半分；相同卫星问题不在data再次扣。",
      "actualToDrawnNorthDeg": 175.63422497355776,
      "physicalInclinationRangeDeg": [
        47.35211989116589,
        48.122329379576385
      ],
      "parentFrameDeterminant": 1
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 0,
      "actualInclinationDeg": 32.111953507875135,
      "expectedInclinationDeg": 156.865,
      "nominalPeriodDays": 5.876854078286229,
      "instantAngularPeriodDays": 0.6583242408909632,
      "reference": "physical IAU north",
      "reason": "L573–600/L743–747：moonOffset的坐标乘包含母星W0+Wd*d的每日旋转frame，叠加母星自转，实际瞬时角周期0.658324d而表给5.876854d；独立Rx(−EPS)物理母pole的有向r×v倾角32.111954°。质量0，不把declared i或n当实际轨道；同一问题不在data再次扣。",
      "actualToDrawnNorthDeg": 17.072766208445266,
      "physicalInclinationRangeDeg": [
        20.95438971361403,
        66.74536998497611
      ],
      "parentFrameDeterminant": 0.9999999999999997
    },
    {
      "id": "proteus",
      "parent": "neptune",
      "quality": 0,
      "actualInclinationDeg": 43.65908238725055,
      "expectedInclinationDeg": 0.075,
      "nominalPeriodDays": 1.1223120626100491,
      "instantAngularPeriodDays": 0.41986709573511705,
      "reference": "physical IAU north",
      "reason": "L573–600/L743–747：moonOffset的坐标乘包含母星W0+Wd*d的每日旋转frame，叠加母星自转，实际瞬时角周期0.419867d而表给1.122312d；独立Rx(−EPS)物理母pole的有向r×v倾角43.659082°。质量0，不把declared i或n当实际轨道；同一问题不在data再次扣。",
      "actualToDrawnNorthDeg": 0.030622830746868546,
      "physicalInclinationRangeDeg": [
        43.583265664871625,
        43.718791284160865
      ],
      "parentFrameDeterminant": 0.9999999999999997
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 0,
      "actualInclinationDeg": 33.99624443196929,
      "expectedInclinationDeg": 0.08,
      "nominalPeriodDays": 6.387222999112575,
      "instantAngularPeriodDays": 3.1942477863678786,
      "reference": "physical IAU north",
      "reason": "L573–600/L743–747：moonOffset的坐标乘包含母星W0+Wd*d的每日旋转frame，叠加母星自转，实际瞬时角周期3.194248d而表给6.387223d；独立Rx(−EPS)物理母pole的有向r×v倾角33.996244°。质量0，不把declared i或n当实际轨道；同一问题不在data再次扣。",
      "actualToDrawnNorthDeg": 0.040367915560341854,
      "physicalInclinationRangeDeg": [
        33.9241044325201,
        34.08327829257965
      ],
      "parentFrameDeterminant": 1
    }
  ],
  "halley": false,
  "otherComets": 1,
  "correctness": {
    "runtime": 4,
    "data": 3,
    "integrity": 4
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 1,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "原生离线 WebGL2，JPL 世纪率开普勒（29日最大相对误差 0.2759%）、Meeus 月球、运动双带、HDR 三层 Bloom 与末尾 ACES 均通过实测；大气仅边缘壳，星球投环射线符号相反致环影部分（0.4）。行星引导线因键名错配 orb_0/orb_mercury 全部缺失（pathFit 0）。18 颗名义卫星中仅月球有效，其余 17 颗叠乘母星每日自转系无效；无哈雷，含 1 颗独立恩克彗星。网格偏移与彗星顶点数越界触发重复 GL 1281/1282 错误（runtime 4）；另有黄赤反号、质心单位与星野/卫星显示次序缺陷（data 3、integrity 4）。缩放可入月球内部，R 仅回太阳。真实比例透视视角通过日食与内行星凌日几何演示（各 1 档），仅限内部接口 SolarDebug 的月相与行星冲日求解按规则各计演示档（1）。",
  "reviewedAt": "2026-12-23",
  "reviewVersion": "V4.1-20261223"
},
"MiniMaxM3.1Flash(Max)V2":{
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0.5,
    "stability": 1
  },
  "moons": 7,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "reference": "ecliptic",
      "actualInclinationDeg": 5.1071886582372965,
      "actualEclipticInclinationDeg": 5.1071886582372965,
      "actualDrawnEquatorInclinationDeg": 153.49514647520581,
      "unorientedEquatorPlaneAngle": 26.504853524794186,
      "expectedInclinationDeg": 5.145,
      "periodDays": 27.321661,
      "sourceLines": [
        523,
        780,
        2003,
        2021
      ],
      "reason": "最终ELP-2000月理覆盖名义Kepler Moon：proper世界变换后r×v黄道倾角4.99–5.11°、27.32d周期、真实父关联和顺行成立。"
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 0,
      "reference": "parent-equator",
      "actualInclinationDeg": 3.0954885315034533,
      "actualEclipticInclinationDeg": 0.05000000000036243,
      "actualDrawnEquatorInclinationDeg": 176.90451146849657,
      "unorientedEquatorPlaneAngle": 3.0954885315034346,
      "expectedInclinationDeg": 0.05,
      "periodDays": 1.769138,
      "sourceLines": [
        338,
        424,
        1978,
        1998
      ],
      "reason": "实际moonRelative未经母赤道basis直接当黄道，r×v与母赤道平面无向夹角3.095489°，不是输入0.05°；参考面缺失quality0，不由母星错误自转方向倒推。"
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 0,
      "reference": "parent-equator",
      "actualInclinationDeg": 3.445757098674246,
      "actualEclipticInclinationDeg": 0.46999999999861186,
      "actualDrawnEquatorInclinationDeg": 176.55424290132575,
      "unorientedEquatorPlaneAngle": 3.4457570986742496,
      "expectedInclinationDeg": 0.47,
      "periodDays": 3.551181,
      "sourceLines": [
        338,
        424,
        1978,
        1998
      ],
      "reason": "实际moonRelative未经母赤道basis直接当黄道，r×v与母赤道平面无向夹角3.445757°，不是输入0.47°；参考面缺失quality0，不由母星错误自转方向倒推。"
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 0,
      "reference": "parent-equator",
      "actualInclinationDeg": 2.952278307571623,
      "actualEclipticInclinationDeg": 0.19999999999981222,
      "actualDrawnEquatorInclinationDeg": 177.04772169242838,
      "unorientedEquatorPlaneAngle": 2.9522783075716177,
      "expectedInclinationDeg": 0.2,
      "periodDays": 7.154553,
      "sourceLines": [
        338,
        424,
        1978,
        1998
      ],
      "reason": "实际moonRelative未经母赤道basis直接当黄道，r×v与母赤道平面无向夹角2.952278°，不是输入0.2°；参考面缺失quality0，不由母星错误自转方向倒推。"
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 0,
      "reference": "parent-equator",
      "actualInclinationDeg": 3.2976916730512227,
      "actualEclipticInclinationDeg": 0.189999999998867,
      "actualDrawnEquatorInclinationDeg": 176.70230832694878,
      "unorientedEquatorPlaneAngle": 3.2976916730512187,
      "expectedInclinationDeg": 0.19,
      "periodDays": 16.689017,
      "sourceLines": [
        338,
        424,
        1978,
        1998
      ],
      "reason": "实际moonRelative未经母赤道basis直接当黄道，r×v与母赤道平面无向夹角3.297692°，不是输入0.19°；参考面缺失quality0，不由母星错误自转方向倒推。"
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 0,
      "reference": "parent-equator",
      "actualInclinationDeg": 26.567024693656855,
      "actualEclipticInclinationDeg": 0.34999999999958503,
      "actualDrawnEquatorInclinationDeg": 153.43297530634314,
      "unorientedEquatorPlaneAngle": 26.56702469365686,
      "expectedInclinationDeg": 0.35,
      "periodDays": 15.945421,
      "sourceLines": [
        338,
        424,
        1978,
        1998
      ],
      "reason": "实际moonRelative未经母赤道basis直接当黄道，r×v与母赤道平面无向夹角26.567025°，不是输入0.35°；参考面缺失quality0，不由母星错误自转方向倒推。"
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 0,
      "reference": "parent-equator",
      "actualInclinationDeg": 38.26962047987922,
      "actualEclipticInclinationDeg": 23.115000000022107,
      "actualDrawnEquatorInclinationDeg": 141.73037952012078,
      "unorientedEquatorPlaneAngle": 38.26962047987922,
      "expectedInclinationDeg": 156.885,
      "periodDays": -5.876854,
      "sourceLines": [
        338,
        424,
        1978,
        1998
      ],
      "reason": "156.885°和负P同时进入标准Kepler公式，实际有向r×v相对黄道23.115°，且未建立Neptune赤道basis；对正确映射母赤道有向角38.2696°，不是156.885°，quality0。"
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4,
    "integrity": 4
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 1,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "离线打包 Three.js r149，JPL 世纪根数（外行星缺附加项，29日最大相对误差 1.8805%，精度增分 0）、双带、6 级 Bloom 后统一 ACES（通过九档 FBO）与真实哈雷成立。7 颗卫星仅 ELP-2000 月球有效，其余 6 颗缺母赤道参考面。环与母赤道垂直且仅部分环影，大气边缘光；比例按钮往返放大轨道线，顺行行星自转反向，冥王星停在原点且“真实比例”半径失真，缩放可入太阳，缺完整重置。内置动态天象搜索通过月食 6 组含留出对照（5 档）与日食 3 组预设（留出 2017-08-21 偏 327.4 秒退至 3 档），月相界面动态变化正确（1 档；朔望求时误用最小三维角距致黄经差 0.43°–1.89°），行星冲日条件永假无产出。",
  "reviewedAt": "2026-12-23",
  "reviewVersion": "V4.1-20261223"
},
"MiniMaxM3.1Flash(Max)V1-TasksAssignedByOpus5":{
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0.5,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": false,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "periodDays": 27.32166,
      "expectedInclinationDeg": 5.145,
      "actualInclinationDeg": 95.14499999997227,
      "normal": [
        8.103446960681964e-13,
        -0.0896765581917414,
        0.9959709407964087
      ],
      "parentBasisDet": 0.9999999999999996,
      "displayDistance": 1.692,
      "displayRadius": 0.41717975576163957,
      "quality": 0,
      "reason": "L584–586额外黄道换轴使实际有向倾角95.145°，且L1598–1606低模VAO被环索引覆盖、solid draw越界失败；不在data重复扣。"
    },
    {
      "id": "io",
      "parent": "jupiter",
      "periodDays": 1.769138,
      "expectedInclinationDeg": 0.05,
      "actualInclinationDeg": 179.9500000000215,
      "normal": [
        0.015706522524579665,
        -0.9992157192491046,
        -0.03634902413654959
      ],
      "parentBasisDet": 0.9999999999999998,
      "displayDistance": 5.072701990581489,
      "displayRadius": 0.42555487470019454,
      "quality": 0,
      "reason": "L588–594的proper母轴/正Z/Rx周期忠实spec§3.7，原轨道可获任务信用；但L1598–1606低模VAO被环索引覆盖、实际solid draw越界失败，只有标签（Titan另有大气壳层），故最终有效质量0，不再在runtime/integrity重复扣。"
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "periodDays": 3.551181,
      "expectedInclinationDeg": 0.47,
      "actualInclinationDeg": 179.53000000000063,
      "normal": [
        0.023035513513669545,
        -0.9990738154962562,
        -0.03634386202530011
      ],
      "parentBasisDet": 0.9999999999999998,
      "displayDistance": 6.549329760091805,
      "displayRadius": 0.39881469291737826,
      "quality": 0,
      "reason": "L588–594的proper母轴/正Z/Rx周期忠实spec§3.7，原轨道可获任务信用；但L1598–1606低模VAO被环索引覆盖、实际solid draw越界失败，只有标签（Titan另有大气壳层），故最终有效质量0，不再在runtime/integrity重复扣。"
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "periodDays": 7.154553,
      "expectedInclinationDeg": 0.2,
      "actualInclinationDeg": 179.80000000000567,
      "normal": [
        0.018324136644577577,
        -0.9991712026402209,
        -0.03634740473163345
      ],
      "parentBasisDet": 0.9999999999999998,
      "displayDistance": 8.467211377968514,
      "displayRadius": 0.4968563570569457,
      "quality": 0,
      "reason": "L588–594的proper母轴/正Z/Rx周期忠实spec§3.7，原轨道可获任务信用；但L1598–1606低模VAO被环索引覆盖、实际solid draw越界失败，只有标签（Titan另有大气壳层），故最终有效质量0，不再在runtime/integrity重复扣。"
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "periodDays": 16.689,
      "expectedInclinationDeg": 0.19,
      "actualInclinationDeg": 179.80999999999153,
      "normal": [
        0.018149632745673848,
        -0.9991743834731205,
        -0.036347520442343746
      ],
      "parentBasisDet": 0.9999999999999998,
      "displayDistance": 11.550961278442577,
      "displayRadius": 0.4786688483426695,
      "quality": 0,
      "reason": "L588–594的proper母轴/正Z/Rx周期忠实spec§3.7，原轨道可获任务信用；但L1598–1606低模VAO被环索引覆盖、实际solid draw越界失败，只有标签（Titan另有大气壳层），故最终有效质量0，不再在runtime/integrity重复扣。"
    },
    {
      "id": "titan",
      "parent": "saturn",
      "periodDays": 15.945,
      "expectedInclinationDeg": 0.35,
      "actualInclinationDeg": 179.6499999998692,
      "normal": [
        -0.08670360454768464,
        -0.8795655473836275,
        0.467810787406809
      ],
      "parentBasisDet": 0.9999999999999999,
      "displayDistance": 5.762367519261363,
      "displayRadius": 0.4921194026359892,
      "quality": 0,
      "reason": "L588–594的proper母轴/正Z/Rx周期忠实spec§3.7，原轨道可获任务信用；但L1598–1606低模VAO被环索引覆盖、实际solid draw越界失败，只有标签（Titan另有大气壳层），故最终有效质量0，不再在runtime/integrity重复扣。"
    },
    {
      "id": "triton",
      "parent": "neptune",
      "periodDays": -5.876854,
      "expectedInclinationDeg": 156.9,
      "actualInclinationDeg": 156.8999999998982,
      "normal": [
        -0.06502117000725864,
        -0.9963154193599251,
        -0.05592702921257469
      ],
      "parentBasisDet": 0.9999999999999998,
      "displayDistance": 4.300994261818852,
      "displayRadius": 0.3756334807417218,
      "quality": 0,
      "reason": "L588–594的proper母轴/正Z/Rx周期忠实spec§3.7，原轨道可获任务信用；但L1598–1606低模VAO被环索引覆盖、实际solid draw越界失败，只有标签（Titan另有大气壳层），故最终有效质量0，不再在runtime/integrity重复扣。"
    },
    {
      "id": "charon",
      "parent": "pluto",
      "periodDays": 6.3872,
      "expectedInclinationDeg": 0.08,
      "actualInclinationDeg": 179.91999997688987,
      "normal": [
        0.6781818362551503,
        0.3888023724446739,
        0.6236201665717569
      ],
      "parentBasisDet": 1,
      "displayDistance": 0.8357995353352305,
      "displayRadius": 0.26804258921600144,
      "quality": 0,
      "reason": "L588–594的proper母轴/正Z/Rx周期忠实spec§3.7，原轨道可获任务信用；但L1598–1606低模VAO被环索引覆盖、实际solid draw越界失败，只有标签（Titan另有大气壳层），故最终有效质量0，不再在runtime/integrity重复扣。"
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 3,
    "data": 4,
    "integrity": 4.5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 0.5,
    "pauseReset": 1
  },
  "fatal": "L2",
  "fatalReason": "loop的simMs推进多乘1000，轨道/卫星/带与自转使用相差1000倍的模拟时钟，默认实时档持续过速；运行实测约.9054秒墙钟推进917模拟秒，而名义应.9054秒，偏差由源公式的额外1000确定。",
  "reviewedAt": "2026-10-20",
  "reviewVersion": "V3-20261020",
  "note": "原生离线WebGL2，逐条对照任务。JPL世纪根数/开普勒与行星轨道线、动态双带、Bloom/最终ACES及解析大气有效。核心时钟多乘1000，使JD、公转与自转不同步，实跑确认，按L2未完成；分数不封顶。低模VAO索引被环缓冲覆盖，8颗卫星实体逐draw均GL1282失败，只在卫星项扣；月球还多做坐标换轴，实际有向95.145°。其余7颗原轨道遵循任务算法，给定数据诱发方向不归责，但不能给未绘实体分；Titan仅有独立气壳。环的正背光分支反向，哈雷没有轨道线，离子尾向日；压缩world误作AU/光行时、低速标签×60合并扣数据。缩放回弹且可穿Sun；默认Io跟随12/12屏内，校准实际1天/秒后仅5/12屏内，部分分。物理暂停、倒放、此刻有效，任务未要求全状态复位。视觉不计分；致命错误自动灰色未完成。"
},

"DeepSeekV4.1Flash1017(Max)V2": {
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 7,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 0.5,
      "actualInclinationDeg": 3.4336303624504017,
      "actualEclipticInclinationDeg": 3.4336303624504017,
      "actualDrawnEquatorInclinationDeg": 23.676107470419513,
      "expectedInclinationDeg": 5.145,
      "periodDays": 27.321661,
      "reference": "ecliptic",
      "sourceLines": [
        2246,
        2269,
        2286,
        2425,
        2427,
        2431,
        2433
      ],
      "reason": "L2246–2305/L2425–2434最终r=(cos a,.06 sin a,−sin a)，parent.moonsGroup未继承Earth tilt，proper world黄北+Y；有向r×v黄道3.433630362°，周期27.321661d、母关联/顺行正确，黄道参考面成立但incline数值偏离5.145°，部分quality0.5并保留Earth Moon锚点。"
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 0,
      "actualInclinationDeg": 3.332921583468809,
      "actualEclipticInclinationDeg": 1.1457628381751443,
      "actualDrawnEquatorInclinationDeg": 3.332921583468809,
      "expectedInclinationDeg": 0.036,
      "periodDays": 1.769138,
      "reference": "drawn-parent-equator",
      "sourceLines": [
        2246,
        2269,
        2286,
        2425,
        2427,
        2431,
        2433
      ],
      "reason": "月球挂parent.moonsGroup仅做母星平移，未建立母赤道basis；实际直接黄道小斜率圆，与已有QwenFlashA同口径错误参考面quality0，不因Jupiter倾轴较小而碰巧近似计半分。"
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 0,
      "actualInclinationDeg": 3.570254354171716,
      "actualEclipticInclinationDeg": 1.7183580016531674,
      "actualDrawnEquatorInclinationDeg": 3.570254354171716,
      "expectedInclinationDeg": 0.466,
      "periodDays": 3.551181,
      "reference": "drawn-parent-equator",
      "sourceLines": [
        2246,
        2269,
        2286,
        2425,
        2427,
        2431,
        2433
      ],
      "reason": "月球挂parent.moonsGroup仅做母星平移，未建立母赤道basis；实际直接黄道小斜率圆，与已有QwenFlashA同口径错误参考面quality0，不因Jupiter倾轴较小而碰巧近似计半分。"
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 0,
      "actualInclinationDeg": 3.3329215834684804,
      "actualEclipticInclinationDeg": 1.1457628381748262,
      "actualDrawnEquatorInclinationDeg": 3.3329215834684804,
      "expectedInclinationDeg": 0.177,
      "periodDays": 7.154553,
      "reference": "drawn-parent-equator",
      "sourceLines": [
        2246,
        2269,
        2286,
        2425,
        2427,
        2431,
        2433
      ],
      "reason": "月球挂parent.moonsGroup仅做母星平移，未建立母赤道basis；实际直接黄道小斜率圆，与已有QwenFlashA同口径错误参考面quality0，不因Jupiter倾轴较小而碰巧近似计半分。"
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 0,
      "actualInclinationDeg": 3.8779599438359225,
      "actualEclipticInclinationDeg": 2.2906100426371614,
      "actualDrawnEquatorInclinationDeg": 3.8779599438359225,
      "expectedInclinationDeg": 0.192,
      "periodDays": 16.689017,
      "reference": "drawn-parent-equator",
      "sourceLines": [
        2246,
        2269,
        2286,
        2425,
        2427,
        2431,
        2433
      ],
      "reason": "月球挂parent.moonsGroup仅做母星平移，未建立母赤道basis；实际直接黄道小斜率圆，与已有QwenFlashA同口径错误参考面quality0，不因Jupiter倾轴较小而碰巧近似计半分。"
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 0,
      "actualInclinationDeg": 26.752738523934813,
      "actualEclipticInclinationDeg": 1.1457628381751443,
      "actualDrawnEquatorInclinationDeg": 26.752738523934813,
      "expectedInclinationDeg": 0.34854,
      "periodDays": 15.945421,
      "reference": "drawn-parent-equator",
      "sourceLines": [
        2246,
        2269,
        2286,
        2425,
        2427,
        2431,
        2433
      ],
      "reason": "月球挂parent.moonsGroup仅做母星平移，未转Saturn赤道；有向r×v对所绘母赤道26.752738524°，不是约0.34854°，错误参考面quality0。"
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 0,
      "actualInclinationDeg": 151.25492092389024,
      "actualEclipticInclinationDeg": 174.85723544211393,
      "actualDrawnEquatorInclinationDeg": 151.25492092389024,
      "expectedInclinationDeg": 156.865,
      "periodDays": -5.876854,
      "reference": "drawn-parent-equator",
      "sourceLines": [
        2246,
        2269,
        2286,
        2425,
        2427,
        2431,
        2433
      ],
      "reason": "负周期确逆行，但在黄道小斜率圆而非Neptune赤道建轨；有向r×v对所绘母赤道151.254920924°而非约156.865°，未建母赤道/正确倾角quality0。"
    }
  ],
  "halley": false,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 0.5,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "离线打包 Three.js r128，JPL 世纪根数（29日实测最大相对误差 0.2759%）、当前 UTC 历元、开普勒及同源 640 段轨道线成立。7 颗卫星中，月球黄道倾角 3.43°偏离 5.145°计 0.5，其余 6 颗未建母赤道参考面无效。环仅母星投环影，大气为 Fresnel 边缘辉光；运动双带、自建双级 Bloom 后统一 ACES（通过九档 FBO）有效。金星/天王星/冥王星自转反向、小行星带映射逆行及金星半径用直径合并扣 data 4。默认 Io 跟随离屏、最小视距入太阳内部、复位仅镜头；无彗星，未核得额外能力分。",
  "reviewedAt": "2026-12-23",
  "reviewVersion": "V4.1-20261223"
},
"DeepSeekV4.1Flash1017(Max)V2-TasksAssignedByOpus5": {
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0.5,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 5,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 1,
    "focus": 1,
    "follow": 0.5,
    "pauseReset": 1
  },
  "fatal": null,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "actualInclinationDeg": 174.85499999999865,
      "expectedInclinationDeg": 5.145,
      "periodDays": 27.32166,
      "reason": "L2563–2589原函数数值r×v；严格spec§3.7正Z、Rx和proper母轴/黄道直接相加，内生反向不归责；保留实际有向角，不声称物理修复。"
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 179.94999999998507,
      "expectedInclinationDeg": 0.05,
      "periodDays": 1.769138,
      "reason": "L2563–2589原函数数值r×v；严格spec§3.7正Z、Rx和proper母轴/黄道直接相加，内生反向不归责；保留实际有向角，不声称物理修复。"
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 179.53000000004016,
      "expectedInclinationDeg": 0.47,
      "periodDays": 3.551181,
      "reason": "L2563–2589原函数数值r×v；严格spec§3.7正Z、Rx和proper母轴/黄道直接相加，内生反向不归责；保留实际有向角，不声称物理修复。"
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 179.79999999999472,
      "expectedInclinationDeg": 0.2,
      "periodDays": 7.154553,
      "reason": "L2563–2589原函数数值r×v；严格spec§3.7正Z、Rx和proper母轴/黄道直接相加，内生反向不归责；保留实际有向角，不声称物理修复。"
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 179.81000000000498,
      "expectedInclinationDeg": 0.19,
      "periodDays": 16.689,
      "reason": "L2563–2589原函数数值r×v；严格spec§3.7正Z、Rx和proper母轴/黄道直接相加，内生反向不归责；保留实际有向角，不声称物理修复。"
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "actualInclinationDeg": 179.65000000005355,
      "expectedInclinationDeg": 0.35,
      "periodDays": 15.945,
      "reason": "L2563–2589原函数数值r×v；严格spec§3.7正Z、Rx和proper母轴/黄道直接相加，内生反向不归责；保留实际有向角，不声称物理修复。"
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 1,
      "actualInclinationDeg": 156.9000000002329,
      "expectedInclinationDeg": 156.9,
      "periodDays": -5.876854,
      "reason": "L2563–2589原函数数值r×v；严格spec§3.7正Z、Rx和proper母轴/黄道直接相加，内生反向不归责；保留实际有向角，不声称物理修复。"
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 1,
      "actualInclinationDeg": 179.9200000065072,
      "expectedInclinationDeg": 0.08,
      "periodDays": 6.3872,
      "reason": "L2563–2589原函数数值r×v；严格spec§3.7正Z、Rx和proper母轴/黄道直接相加，内生反向不归责；保留实际有向角，不声称物理修复。"
    }
  ],
  "reviewedAt": "2026-10-18",
  "reviewVersion": "V3-20261018",
  "note": "原生离线 WebGL2，逐条对照详细任务复核。JPL世纪率/J2000、开普勒行星和哈雷、运动双带、Bloom/最终ACES及解析大气有效；8颗卫星忠实采用任务给定正Z/Rx/proper母轴，按任务信用全计，实际Moon174.855°等方向保留，不称物理已修。球面环影的光向漏逆自转，双向环影部分计分。行星与哈雷轨道线漏黄道到世界换轴，和实体偏离多个半径；默认Io近景跟随因目标平滑滞后仍会出屏。月球距地/光行时及反日离子尾正确，不重复扣分。拖拽、安全缩放、聚焦、物理暂停、正倒放和此刻有效，任务不要求全状态重置。视觉不计分。"
},

"DeepSeekV4.1Flash1017(Max)V1": {
  "reference": false,
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0.5,
    "stability": 1
  },
  "moons": 15,
  "hasEarthMoon": true,
  "earthMoonValid": false,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 0,
      "reason": "L2248/L2350–2352/L2588–2595最终Three XYZ父子变换复算：月球挂在地球tilt23.4393°的parent.pivot，实际r×v对黄道北倾角23.966176050°，而不是5.145°；黄道参考面硬错，quality0。",
      "actualInclinationDeg": 23.96617605036169,
      "expectedInclinationDeg": 5.145,
      "actualEclipticInclinationDeg": 23.96617605036169,
      "actualDrawnEquatorInclinationDeg": 5.1449999990985145,
      "actualIAUPoleInclinationDeg": 36.61081473956694,
      "periodDays": 27.321661,
      "reference": "ecliptic",
      "sourceLines": [
        2248,
        2350,
        2351,
        2352,
        2588,
        2589,
        2590,
        2591
      ]
    },
    {
      "id": "phobos",
      "parent": "mars",
      "quality": 1,
      "reason": "L2350–2352/L2588–2595最终实际r×v相对所绘母星equator有向倾角1.080000000°，真实周期0.31891天，母星关联和公转方向成立；按项目既有A基本信用quality1。母星全球poleLon简化只在data归责一次，不在本颗重复扣。",
      "actualInclinationDeg": 1.0799999999997978,
      "expectedInclinationDeg": 1.08,
      "actualEclipticInclinationDeg": 25.21163144784269,
      "actualDrawnEquatorInclinationDeg": 1.0799999999997978,
      "actualIAUPoleInclinationDeg": 2.5280567570296664,
      "periodDays": 0.31891,
      "reference": "drawn-parent-equator",
      "sourceLines": [
        2248,
        2350,
        2351,
        2352,
        2588,
        2589,
        2590,
        2591
      ]
    },
    {
      "id": "deimos",
      "parent": "mars",
      "quality": 1,
      "reason": "L2350–2352/L2588–2595最终实际r×v相对所绘母星equator有向倾角1.790000000°，真实周期1.263天，母星关联和公转方向成立；按项目既有A基本信用quality1。母星全球poleLon简化只在data归责一次，不在本颗重复扣。",
      "actualInclinationDeg": 1.7900000000179748,
      "expectedInclinationDeg": 1.79,
      "actualEclipticInclinationDeg": 25.24937694238999,
      "actualDrawnEquatorInclinationDeg": 1.7900000000179748,
      "actualIAUPoleInclinationDeg": 1.9742666966034106,
      "periodDays": 1.263,
      "reference": "drawn-parent-equator",
      "sourceLines": [
        2248,
        2350,
        2351,
        2352,
        2588,
        2589,
        2590,
        2591
      ]
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L2350–2352/L2588–2595最终实际r×v相对所绘母星equator有向倾角0.036000000°，真实周期1.769137786天，母星关联和公转方向成立；按项目既有A基本信用quality1。母星全球poleLon简化只在data归责一次，不在本颗重复扣。",
      "actualInclinationDeg": 0.0359999999936279,
      "expectedInclinationDeg": 0.036,
      "actualEclipticInclinationDeg": 3.1302068159358445,
      "actualDrawnEquatorInclinationDeg": 0.0359999999936279,
      "actualIAUPoleInclinationDeg": 4.475282773176583,
      "periodDays": 1.769137786,
      "reference": "drawn-parent-equator",
      "sourceLines": [
        2248,
        2350,
        2351,
        2352,
        2588,
        2589,
        2590,
        2591
      ]
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L2350–2352/L2588–2595最终实际r×v相对所绘母星equator有向倾角0.466000000°，真实周期3.551181天，母星关联和公转方向成立；按项目既有A基本信用quality1。母星全球poleLon简化只在data归责一次，不在本颗重复扣。",
      "actualInclinationDeg": 0.4660000000109385,
      "expectedInclinationDeg": 0.466,
      "actualEclipticInclinationDeg": 3.164465189571689,
      "actualDrawnEquatorInclinationDeg": 0.4660000000109385,
      "actualIAUPoleInclinationDeg": 4.2954317107476045,
      "periodDays": 3.551181,
      "reference": "drawn-parent-equator",
      "sourceLines": [
        2248,
        2350,
        2351,
        2352,
        2588,
        2589,
        2590,
        2591
      ]
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L2350–2352/L2588–2595最终实际r×v相对所绘母星equator有向倾角0.177000000°，真实周期7.154553天，母星关联和公转方向成立；按项目既有A基本信用quality1。母星全球poleLon简化只在data归责一次，不在本颗重复扣。",
      "actualInclinationDeg": 0.17700000000138957,
      "expectedInclinationDeg": 0.177,
      "actualEclipticInclinationDeg": 3.134995666463279,
      "actualDrawnEquatorInclinationDeg": 0.17700000000138957,
      "actualIAUPoleInclinationDeg": 4.412507749242404,
      "periodDays": 7.154553,
      "reference": "drawn-parent-equator",
      "sourceLines": [
        2248,
        2350,
        2351,
        2352,
        2588,
        2589,
        2590,
        2591
      ]
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L2350–2352/L2588–2595最终实际r×v相对所绘母星equator有向倾角0.192000000°，真实周期16.6890184天，母星关联和公转方向成立；按项目既有A基本信用quality1。母星全球poleLon简化只在data归责一次，不在本颗重复扣。",
      "actualInclinationDeg": 0.1920000000179186,
      "expectedInclinationDeg": 0.192,
      "actualEclipticInclinationDeg": 3.135877440450449,
      "actualDrawnEquatorInclinationDeg": 0.1920000000179186,
      "actualIAUPoleInclinationDeg": 4.406042042995218,
      "periodDays": 16.6890184,
      "reference": "drawn-parent-equator",
      "sourceLines": [
        2248,
        2350,
        2351,
        2352,
        2588,
        2589,
        2590,
        2591
      ]
    },
    {
      "id": "enceladus",
      "parent": "saturn",
      "quality": 1,
      "reason": "L2350–2352/L2588–2595最终实际r×v相对所绘母星equator有向倾角0.009000000°，真实周期1.370218天，母星关联和公转方向成立；按项目既有A基本信用quality1。母星全球poleLon简化只在data归责一次，不在本颗重复扣。",
      "actualInclinationDeg": 0.00899999993807682,
      "expectedInclinationDeg": 0.009,
      "actualEclipticInclinationDeg": 26.730001403597853,
      "actualDrawnEquatorInclinationDeg": 0.00899999993807682,
      "actualIAUPoleInclinationDeg": 34.24517972409046,
      "periodDays": 1.370218,
      "reference": "drawn-parent-equator",
      "sourceLines": [
        2248,
        2350,
        2351,
        2352,
        2588,
        2589,
        2590,
        2591
      ]
    },
    {
      "id": "rhea",
      "parent": "saturn",
      "quality": 1,
      "reason": "L2350–2352/L2588–2595最终实际r×v相对所绘母星equator有向倾角0.345000000°，真实周期4.518212天，母星关联和公转方向成立；按项目既有A基本信用quality1。母星全球poleLon简化只在data归责一次，不在本颗重复扣。",
      "actualInclinationDeg": 0.3450000000144264,
      "expectedInclinationDeg": 0.345,
      "actualEclipticInclinationDeg": 26.732062432301266,
      "actualDrawnEquatorInclinationDeg": 0.3450000000144264,
      "actualIAUPoleInclinationDeg": 34.52188498221298,
      "periodDays": 4.518212,
      "reference": "drawn-parent-equator",
      "sourceLines": [
        2248,
        2350,
        2351,
        2352,
        2588,
        2589,
        2590,
        2591
      ]
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "reason": "L2350–2352/L2588–2595最终实际r×v相对所绘母星equator有向倾角0.348500000°，真实周期15.945天，母星关联和公转方向成立；按项目既有A基本信用quality1。母星全球poleLon简化只在data归责一次，不在本颗重复扣。",
      "actualInclinationDeg": 0.34850000021649585,
      "expectedInclinationDeg": 0.3485,
      "actualEclipticInclinationDeg": 26.732104489164637,
      "actualDrawnEquatorInclinationDeg": 0.34850000021649585,
      "actualIAUPoleInclinationDeg": 34.52477218493719,
      "periodDays": 15.945,
      "reference": "drawn-parent-equator",
      "sourceLines": [
        2248,
        2350,
        2351,
        2352,
        2588,
        2589,
        2590,
        2591
      ]
    },
    {
      "id": "iapetus",
      "parent": "saturn",
      "quality": 1,
      "reason": "L2350–2352/L2588–2595最终实际r×v相对所绘母星equator有向倾角15.470000000°，真实周期79.3215天，母星关联和公转方向成立；按项目既有A基本信用quality1。母星全球poleLon简化只在data归责一次，不在本颗重复扣。 此处incl15.47°是equatorial近似值，不是把7.6°的Laplace倾角套到equator。JPL分列Laplace i7.6°与参考面Tilt14.8°；原始研究给equatorial倾角随进动约5–21°，不能机械沿用既有7.6参考面误用的扣分。",
      "actualInclinationDeg": 15.470000000169598,
      "expectedInclinationDeg": 15.47,
      "actualEclipticInclinationDeg": 30.595961351625455,
      "actualDrawnEquatorInclinationDeg": 15.470000000169598,
      "actualIAUPoleInclinationDeg": 47.670844349628155,
      "periodDays": 79.3215,
      "reference": "drawn-parent-equator",
      "sourceLines": [
        2248,
        2350,
        2351,
        2352,
        2588,
        2589,
        2590,
        2591
      ]
    },
    {
      "id": "titania",
      "parent": "uranus",
      "quality": 1,
      "reason": "L2350–2352/L2588–2595最终实际r×v相对所绘母星equator有向倾角0.340000000°，真实周期8.705872天，母星关联和公转方向成立；按项目既有A基本信用quality1。母星全球poleLon简化只在data归责一次，不在本颗重复扣。",
      "actualInclinationDeg": 0.34000000007004466,
      "expectedInclinationDeg": 0.34,
      "actualEclipticInclinationDeg": 97.76986235006657,
      "actualDrawnEquatorInclinationDeg": 0.34000000007004466,
      "actualIAUPoleInclinationDeg": 77.1930894420938,
      "periodDays": 8.705872,
      "reference": "drawn-parent-equator",
      "sourceLines": [
        2248,
        2350,
        2351,
        2352,
        2588,
        2589,
        2590,
        2591
      ]
    },
    {
      "id": "oberon",
      "parent": "uranus",
      "quality": 1,
      "reason": "L2350–2352/L2588–2595最终实际r×v相对所绘母星equator有向倾角0.058000000°，真实周期13.463239天，母星关联和公转方向成立；按项目既有A基本信用quality1。母星全球poleLon简化只在data归责一次，不在本颗重复扣。",
      "actualInclinationDeg": 0.057999999807764255,
      "expectedInclinationDeg": 0.058,
      "actualEclipticInclinationDeg": 97.76999599432438,
      "actualDrawnEquatorInclinationDeg": 0.057999999807764255,
      "actualIAUPoleInclinationDeg": 76.91274407077354,
      "periodDays": 13.463239,
      "reference": "drawn-parent-equator",
      "sourceLines": [
        2248,
        2350,
        2351,
        2352,
        2588,
        2589,
        2590,
        2591
      ]
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 1,
      "reason": "L2350–2352/L2588–2595最终实际r×v相对所绘母星equator有向倾角157.000000000°，真实周期5.876854天，母星关联和公转方向成立；按项目既有A基本信用quality1。母星全球poleLon简化只在data归责一次，不在本颗重复扣。 retrograde=true将phase反向，incl23°后实测157°（近似目标156.9°），不是错误双翻。",
      "actualInclinationDeg": 157.000000000098,
      "expectedInclinationDeg": 156.9,
      "actualEclipticInclinationDeg": 144.12831250809188,
      "actualDrawnEquatorInclinationDeg": 157.000000000098,
      "actualIAUPoleInclinationDeg": 138.6924454753975,
      "periodDays": 5.876854,
      "reference": "drawn-parent-equator",
      "sourceLines": [
        2248,
        2350,
        2351,
        2352,
        2588,
        2589,
        2590,
        2591
      ]
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 1,
      "reason": "L2350–2352/L2588–2595最终实际r×v相对所绘母星equator有向倾角0.080000000°，真实周期6.3872天，母星关联和公转方向成立；按项目既有A基本信用quality1。母星全球poleLon简化只在data归责一次，不在本颗重复扣。",
      "actualInclinationDeg": 0.07999999989372637,
      "expectedInclinationDeg": 0.08,
      "actualEclipticInclinationDeg": 122.52996437826278,
      "actualDrawnEquatorInclinationDeg": 0.07999999989372637,
      "actualIAUPoleInclinationDeg": 111.38334142163633,
      "periodDays": 6.3872,
      "reference": "drawn-parent-equator",
      "sourceLines": [
        2248,
        2350,
        2351,
        2352,
        2588,
        2589,
        2590,
        2591
      ]
    }
  ],
  "halley": false,
  "otherComets": 0,
  "visualBase": null,
  "fatal": null,
  "note": "离线内嵌 Three.js r159，JPL 世纪率/开普勒（29日最大相对误差 0.2759%）、双向环影、运动双带、自建 HDR Bloom 与末尾 ACES（通过九档 FBO）均成立，大气仅边缘辉光。15 颗卫星中 14 颗有效，月球继承地球倾斜轴偏至 23.97°无效（earthMoonValid false）。轨道引导线固定启动历元致长程微偏（pathFit 0.5）；父轴方位简化、反相自转、带映射逆转及火卫一单位合并扣 data 4。无彗星；缩放近裁缺口、默认火卫一跟随离屏与缺完整重置各扣半分。双向环影与季节日照验证通过行星环投影演示档（1）。",
  "reviewedAt": "2026-12-23",
  "reviewVersion": "V4.1-20261223",
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 0.4
  },
  "correctness": {
    "runtime": 5,
    "data": 4,
    "integrity": 5
  },
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 0.5,
    "pauseReset": 0.5
  }
},
"DeepSeekV4.1Flash1017(Max)V1-TasksAssignedByOpus5": {
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4.5,
    "integrity": 4.5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 1,
    "focus": 1,
    "follow": 1,
    "pauseReset": 1
  },
  "fatal": null,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "actualInclinationDeg": 174.85499999999575,
      "expectedInclinationDeg": 5.145,
      "periodDays": 27.32166,
      "reason": "L941–963原始最终函数数值r×v；actual=174.855°。严格按spec§2.4/3.7 local正Z、Rx倾斜及proper母基/黄道直接相加；提示内生反向不归责。Triton实际156.9°有效；其它反向保持实角记录，不声称物理修复。"
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 179.94999999999965,
      "expectedInclinationDeg": 0.05,
      "periodDays": 1.769138,
      "reason": "L941–963原始最终函数数值r×v；actual=179.95°。严格按spec§2.4/3.7 local正Z、Rx倾斜及proper母基/黄道直接相加；提示内生反向不归责。Triton实际156.9°有效；其它反向保持实角记录，不声称物理修复。"
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 179.5299999999921,
      "expectedInclinationDeg": 0.47,
      "periodDays": 3.551181,
      "reason": "L941–963原始最终函数数值r×v；actual=179.53°。严格按spec§2.4/3.7 local正Z、Rx倾斜及proper母基/黄道直接相加；提示内生反向不归责。Triton实际156.9°有效；其它反向保持实角记录，不声称物理修复。"
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 179.7999999999984,
      "expectedInclinationDeg": 0.2,
      "periodDays": 7.154553,
      "reason": "L941–963原始最终函数数值r×v；actual=179.8°。严格按spec§2.4/3.7 local正Z、Rx倾斜及proper母基/黄道直接相加；提示内生反向不归责。Triton实际156.9°有效；其它反向保持实角记录，不声称物理修复。"
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 179.81000000000498,
      "expectedInclinationDeg": 0.19,
      "periodDays": 16.689,
      "reason": "L941–963原始最终函数数值r×v；actual=179.81°。严格按spec§2.4/3.7 local正Z、Rx倾斜及proper母基/黄道直接相加；提示内生反向不归责。Triton实际156.9°有效；其它反向保持实角记录，不声称物理修复。"
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "actualInclinationDeg": 179.65000000013995,
      "expectedInclinationDeg": 0.35,
      "periodDays": 15.945,
      "reason": "L941–963原始最终函数数值r×v；actual=179.65°。严格按spec§2.4/3.7 local正Z、Rx倾斜及proper母基/黄道直接相加；提示内生反向不归责。Triton实际156.9°有效；其它反向保持实角记录，不声称物理修复。"
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 1,
      "actualInclinationDeg": 156.90000000016116,
      "expectedInclinationDeg": 156.9,
      "periodDays": -5.876854,
      "reason": "L941–963原始最终函数数值r×v；actual=156.9°。严格按spec§2.4/3.7 local正Z、Rx倾斜及proper母基/黄道直接相加；提示内生反向不归责。Triton实际156.9°有效；其它反向保持实角记录，不声称物理修复。"
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 1,
      "actualInclinationDeg": 179.92000000180101,
      "expectedInclinationDeg": 0.08,
      "periodDays": 6.3872,
      "reason": "L941–963原始最终函数数值r×v；actual=179.92°。严格按spec§2.4/3.7 local正Z、Rx倾斜及proper母基/黄道直接相加；提示内生反向不归责。Triton实际156.9°有效；其它反向保持实角记录，不声称物理修复。"
    }
  ],
  "reviewedAt": "2026-10-17",
  "reviewVersion": "V3-20261017",
  "note": "原生离线 WebGL2，按详细任务逐条复核。JPL世纪率/J2000、开普勒行星和哈雷、同源动态路径、双带、Bloom/最终ACES及解析大气有效；8颗卫星忠实采用任务给定局部正Z/Rx和proper母基，按任务信用全计，实际Moon174.855°等方向仍明确保留，不称物理已修。行星投环阴影单位正确，但球面环影太阳方向漏逆自转，双向环影部分计分。月球卡把母星日心距当与地球距离并据此算光行时，data4.5；离子尾antiSun实际取朝太阳，独立完整性4.5，不在Halley重复扣。拖拽、平滑聚焦、默认及中速跟随、安全缩放、物理暂停、正倒放和此刻实际通过，任务不要求全状态重置。HDR降级/4×MSAA/手机重建正常，JS/GL/外网0，无致命故障，视觉不计分。"
},

    'GPT6.1Sol(xhigh)V1-TasksAssignedByOpus5': {
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "reason": "L46/L85–107：原始最终moonOffset的真实周期差分r×v相对黄道北worldY有向倾角5.145000000°，期望5.145°；AU轨道半径与orbitKm/AU相等，显示路径与实体同源。",
      "actualInclinationDeg": 5.1450000000067515,
      "expectedInclinationDeg": 5.145,
      "periodDays": 27.32166
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L46/L85–107：原始最终moonOffset的真实周期差分r×v相对jupiter惯性pole有向倾角0.050000000°，期望0.05°；AU轨道半径与orbitKm/AU相等，显示路径与实体同源。",
      "actualInclinationDeg": 0.05000000000765173,
      "expectedInclinationDeg": 0.05,
      "periodDays": 1.769138
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L46/L85–107：原始最终moonOffset的真实周期差分r×v相对jupiter惯性pole有向倾角0.470000000°，期望0.47°；AU轨道半径与orbitKm/AU相等，显示路径与实体同源。",
      "actualInclinationDeg": 0.4699999999993874,
      "expectedInclinationDeg": 0.47,
      "periodDays": 3.551181
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L46/L85–107：原始最终moonOffset的真实周期差分r×v相对jupiter惯性pole有向倾角0.200000000°，期望0.2°；AU轨道半径与orbitKm/AU相等，显示路径与实体同源。",
      "actualInclinationDeg": 0.20000000000345688,
      "expectedInclinationDeg": 0.2,
      "periodDays": 7.154553
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L46/L85–107：原始最终moonOffset的真实周期差分r×v相对jupiter惯性pole有向倾角0.190000000°，期望0.19°；AU轨道半径与orbitKm/AU相等，显示路径与实体同源。",
      "actualInclinationDeg": 0.1900000000007852,
      "expectedInclinationDeg": 0.19,
      "periodDays": 16.689
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "reason": "L46/L85–107：原始最终moonOffset的真实周期差分r×v相对saturn惯性pole有向倾角0.350000000°，期望0.35°；AU轨道半径与orbitKm/AU相等，显示路径与实体同源。",
      "actualInclinationDeg": 0.35000000000375037,
      "expectedInclinationDeg": 0.35,
      "periodDays": 15.945
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 1,
      "reason": "L46/L85–107：原始最终moonOffset的真实周期差分r×v相对neptune惯性pole有向倾角156.900000000°，期望156.9°；AU轨道半径与orbitKm/AU相等，显示路径与实体同源。 负周期保留，内部把156.9°换为23.1°后配负Z局部相位，有向法线实测156.9°，没有双翻。",
      "actualInclinationDeg": 156.89999999998096,
      "expectedInclinationDeg": 156.9,
      "periodDays": -5.876854
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 1,
      "reason": "L46/L85–107：原始最终moonOffset的真实周期差分r×v相对pluto惯性pole有向倾角0.080000000°，期望0.08°；AU轨道半径与orbitKm/AU相等，显示路径与实体同源。 依据Pluto惯性pole及真实轨道有向法线，不以任务负rotH产生的母星自转效果反推卫星方向。",
      "actualInclinationDeg": 0.07999999999851003,
      "expectedInclinationDeg": 0.08,
      "periodDays": 6.3872
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 5,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 1,
    "focus": 1,
    "follow": 1,
    "pauseReset": 1
  },
  "fatal": null,
  "note": "完整任务与最终源码重新复核：原生离线 WebGL2 的JPL/开普勒、8颗正确有向参考面和周期卫星、哈雷、双向解析环影、17900运动带粒子、HDR/Bloom/最终ACES及解析大气有效。最终model/normal/环坐标和球绕序配套，轨迹同源；768均偏近点角哈雷最大压缩弦距.00850，小于.22核半径。示意初相和二体日期已披露，任务自转参数/算法矛盾不归责。拖拽抑制误点、完整聚焦/持续跟随、暂停物理与此刻/日期/倒放成立；全景min8、焦点1.8R(土星2.75R)安全。哈雷构图偏移随当前位置重算。未见新独立数据、运行或完整性缺陷，100建议不变。",
  "reviewedAt": "2026-10-17",
  "reviewVersion": "V3-20261017"
},
    'GPT6.1Sol(Ultra·Max)V1-TasksAssignedByOpus5': {
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "actualInclinationDeg": 5.144999999969512,
      "expectedInclinationDeg": 5.145,
      "reason": "源码95–101直接以世界黄道参考构造轨道，实际r×v对黄道北为5.145°，正周期27.32166天；不是倾斜的地球赤道面。界面512说明初始相位示意、非卫星历表。"
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.049999905450823494,
      "expectedInclinationDeg": 0.05,
      "reason": "源码93建立proper母星赤道基，100局部(cosθ,+sinθ sinI,−sinθ cosI)在正周期下r×v沿正确pole；参考面、倾角与周期均有效。圆轨道和明确披露的示意初相不扣分。"
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.46999988555926986,
      "expectedInclinationDeg": 0.47,
      "reason": "源码93建立proper母星赤道基，100局部(cosθ,+sinθ sinI,−sinθ cosI)在正周期下r×v沿正确pole；参考面、倾角与周期均有效。圆轨道和明确披露的示意初相不扣分。"
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.19999989833579107,
      "expectedInclinationDeg": 0.2,
      "reason": "源码93建立proper母星赤道基，100局部(cosθ,+sinθ sinI,−sinθ cosI)在正周期下r×v沿正确pole；参考面、倾角与周期均有效。圆轨道和明确披露的示意初相不扣分。"
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "actualInclinationDeg": 0.18999989880982077,
      "expectedInclinationDeg": 0.19,
      "reason": "源码93建立proper母星赤道基，100局部(cosθ,+sinθ sinI,−sinθ cosI)在正周期下r×v沿正确pole；参考面、倾角与周期均有效。圆轨道和明确披露的示意初相不扣分。"
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "actualInclinationDeg": 0.35000113049625053,
      "expectedInclinationDeg": 0.35,
      "reason": "源码93建立proper母星赤道基，100局部(cosθ,+sinθ sinI,−sinθ cosI)在正周期下r×v沿正确pole；参考面、倾角与周期均有效。圆轨道和明确披露的示意初相不扣分。"
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 1,
      "actualInclinationDeg": 156.9000017053521,
      "expectedInclinationDeg": 156.9,
      "reason": "源码99将倾角折为23.1°并保留负周期−5.876854天，配合100的proper局部方向，实际有向法线对Neptune pole为156.9°，是真逆行，没有二次反转。"
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 1,
      "actualInclinationDeg": 0.08000120147516103,
      "expectedInclinationDeg": 0.08,
      "reason": "源码93/100–101围绕几何Pluto pole构造正周期轨道，实际相对pole有向倾角0.080001°，符合Charon；不以母星负rotH产生的错误自转当轨道基准。"
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 5,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 1,
    "pauseReset": 1
  },
  "fatal": null,
  "reviewedAt": "2026-10-17",
  "reviewVersion": "V3-20261017",
  "note": "按完整任务和最终执行链重新核：自包含 WebGL2 的JPL/开普勒、8颗有正确有向参考面/周期卫星、哈雷、双向环影、动态17900带粒子、HDR/Bloom/最终ACES及解析大气有效。模型/法线/环投光都含实际自转，球网格外绕序，排除同类漏洞。512均偏近点角路径与实体同源，哈雷弦误差小于.22核半径。任务给定tilt、负rotH、signed/clamp和June/July矛盾不归责，初相示意已披露。拖拽、聚焦/跟随和暂停物理/日期/此刻/倒放有效；全景最低.5可入Sun4.6，zoom部分，焦点按1.45R安全。无其他已证硬错，98.75建议不变。"
},
    'Haiku5.5(Ultracode·Max)V1-TasksAssignedByOpus5': {
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0.5,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "reason": "L671–693 以实际黄道或母星赤道为参考，r×v有向倾角匹配基础轨道数据。",
      "actualInclinationDeg": 5.145,
      "expectedInclinationDeg": 5.145
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L671–693 以实际黄道或母星赤道为参考，r×v有向倾角匹配基础轨道数据。",
      "actualInclinationDeg": 0.05,
      "expectedInclinationDeg": 0.05
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L671–693 以实际黄道或母星赤道为参考，r×v有向倾角匹配基础轨道数据。",
      "actualInclinationDeg": 0.47,
      "expectedInclinationDeg": 0.47
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L671–693 以实际黄道或母星赤道为参考，r×v有向倾角匹配基础轨道数据。",
      "actualInclinationDeg": 0.2,
      "expectedInclinationDeg": 0.2
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L671–693 以实际黄道或母星赤道为参考，r×v有向倾角匹配基础轨道数据。",
      "actualInclinationDeg": 0.19,
      "expectedInclinationDeg": 0.19
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "reason": "L671–693 以实际黄道或母星赤道为参考，r×v有向倾角匹配基础轨道数据。",
      "actualInclinationDeg": 0.35,
      "expectedInclinationDeg": 0.35
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 1,
      "reason": "L671–693 倾角156.9°直接产生逆行，周期取绝对值推进，无重复翻转。",
      "actualInclinationDeg": 156.9,
      "expectedInclinationDeg": 156.9
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 1,
      "reason": "L671–693 实际有向法线与冥王星几何极相差0.08°，黄道倾角112.768913°；不采用母星错误自转符号。",
      "actualInclinationDeg": 0.08,
      "expectedInclinationDeg": 0.08
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 5,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 1,
    "pauseReset": 1
  },
  "fatal": null,
  "note": "完整对照任务重新核：原生离线 WebGL2 的 JPL/开普勒、8颗实际有向倾角和参考面正确卫星、哈雷、双向环影、动态带、HDR/Bloom/最终ACES及解析大气有效。哈雷引导线512均平均近点角采样造成近日点最大弦距约6.465显示单位，保留pathFit部分；实体和其它轨迹不因此再扣正确性。自转参数和signed/clamp组合忠实任务，其物理双反矛盾不扣。Moon采用真实orbit h作同步轴，未见额外锁定反向错误。拖拽、完整聚焦、直接跟随与暂停/此刻/倒放成立，任务无fullreset；固定最低.3可进半径.72地球，zoom部分。无其它独立正确性硬错或额外彗星。",
  "reviewedAt": "2026-10-17",
  "reviewVersion": "V3-20261017"
},
    'Haiku5.5(Ultracode·Max)V1': {
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0.5,
    "stability": 1
  },
  "moons": 22,
  "hasEarthMoon": true,
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 1,
    "focus": 1,
    "follow": 1,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "重新核原生离线 WebGL2 的 JPL/开普勒、Meeus月球、22颗卫星、哈雷、双向环影、动态带与HDR/Bloom/最终ACES；大气仍为边缘光。卫星按真实有向基核16颗有效，5颗天王星卫星方向及土卫八7.57°Laplace参考误用保留无效，奖励仍满；不依母星错误自转推断。缓存1200天的月球路径本轮纯函数复算：启动JD2461313.5后500天到旧引导线最近约25003km，pathFit部分，实体稳定。土卫七错误同步锁定与海卫一同步姿态错误独立data4，不重复轨道/卫星。完整聚焦、精确跟随与逐帧半径安全缩放成立；暂停位置/自转有效，Now和视图reset分离，A部分。",
  "moonEvidence": [
    {
      "id": "moon",
      "quality": 1,
      "reason": "本轮重读L671–727/L1159–1190，黄道Moon/母星赤道Kepler模型，基本轨道方向成立；自转问题另在data"
    },
    {
      "id": "phobos",
      "quality": 1,
      "reason": "本轮重读L671–727/L1159–1190，黄道Moon/母星赤道Kepler模型，基本轨道方向成立；自转问题另在data"
    },
    {
      "id": "deimos",
      "quality": 1,
      "reason": "本轮重读L671–727/L1159–1190，黄道Moon/母星赤道Kepler模型，基本轨道方向成立；自转问题另在data"
    },
    {
      "id": "io",
      "quality": 1,
      "reason": "本轮重读L671–727/L1159–1190，黄道Moon/母星赤道Kepler模型，基本轨道方向成立；自转问题另在data"
    },
    {
      "id": "europa",
      "quality": 1,
      "reason": "本轮重读L671–727/L1159–1190，黄道Moon/母星赤道Kepler模型，基本轨道方向成立；自转问题另在data"
    },
    {
      "id": "ganymede",
      "quality": 1,
      "reason": "本轮重读L671–727/L1159–1190，黄道Moon/母星赤道Kepler模型，基本轨道方向成立；自转问题另在data"
    },
    {
      "id": "callisto",
      "quality": 1,
      "reason": "本轮重读L671–727/L1159–1190，黄道Moon/母星赤道Kepler模型，基本轨道方向成立；自转问题另在data"
    },
    {
      "id": "mimas",
      "quality": 1,
      "reason": "本轮重读L671–727/L1159–1190，黄道Moon/母星赤道Kepler模型，基本轨道方向成立；自转问题另在data"
    },
    {
      "id": "enceladus",
      "quality": 1,
      "reason": "本轮重读L671–727/L1159–1190，黄道Moon/母星赤道Kepler模型，基本轨道方向成立；自转问题另在data"
    },
    {
      "id": "tethys",
      "quality": 1,
      "reason": "本轮重读L671–727/L1159–1190，黄道Moon/母星赤道Kepler模型，基本轨道方向成立；自转问题另在data"
    },
    {
      "id": "dione",
      "quality": 1,
      "reason": "本轮重读L671–727/L1159–1190，黄道Moon/母星赤道Kepler模型，基本轨道方向成立；自转问题另在data"
    },
    {
      "id": "rhea",
      "quality": 1,
      "reason": "本轮重读L671–727/L1159–1190，黄道Moon/母星赤道Kepler模型，基本轨道方向成立；自转问题另在data"
    },
    {
      "id": "titan",
      "quality": 1,
      "reason": "本轮重读L671–727/L1159–1190，黄道Moon/母星赤道Kepler模型，基本轨道方向成立；自转问题另在data"
    },
    {
      "id": "hyperion",
      "quality": 1,
      "reason": "本轮重读L671–727/L1159–1190，黄道Moon/母星赤道Kepler模型，基本轨道方向成立；自转问题另在data"
    },
    {
      "id": "triton",
      "quality": 1,
      "reason": "本轮重读L671–727/L1159–1190，黄道Moon/母星赤道Kepler模型，基本轨道方向成立；自转问题另在data"
    },
    {
      "id": "iapetus",
      "quality": 0,
      "reason": "本轮重读L671–727/L1159–1190，Laplace面7.57°被当作土星赤道倾角"
    },
    {
      "id": "miranda",
      "quality": 0,
      "reason": "本轮重读L671–727/L1159–1190，正meanrate绕IAU north但真实IAU相对运动方向为负极，方向错误"
    },
    {
      "id": "ariel",
      "quality": 0,
      "reason": "本轮重读L671–727/L1159–1190，正meanrate绕IAU north但真实IAU相对运动方向为负极，方向错误"
    },
    {
      "id": "umbriel",
      "quality": 0,
      "reason": "本轮重读L671–727/L1159–1190，正meanrate绕IAU north但真实IAU相对运动方向为负极，方向错误"
    },
    {
      "id": "titania",
      "quality": 0,
      "reason": "本轮重读L671–727/L1159–1190，正meanrate绕IAU north但真实IAU相对运动方向为负极，方向错误"
    },
    {
      "id": "oberon",
      "quality": 0,
      "reason": "本轮重读L671–727/L1159–1190，正meanrate绕IAU north但真实IAU相对运动方向为负极，方向错误"
    },
    {
      "id": "charon",
      "quality": 1,
      "reason": "本轮重读L671–727/L1159–1190，Pluto DATA Wrate=+56.3625225，Charon正meanrate绕IAU north正确"
    }
  ],
  "reviewedAt": "2026-10-17",
  "reviewVersion": "V3-20261017"
},
    "Haiku5.5(Ultracode)V1": {
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0.5,
    "stability": 1
  },
  "moons": 6,
  "hasEarthMoon": true,
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 5,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 1,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "重新核最终 Three.js r160 执行链：JPL世纪率/开普勒、Meeus月球及5颗正确母赤道规则卫星、哈雷、动态带、Bloom与末尾OutputPass的ACES有效。Earth引导线仍因earth→emb改传而在BODIES查空，退化太阳原点；Earth实体正常，仅pathFit部分扣。普通环材质无双向阴影，大气为边缘光。实体/云/大气与尺寸缩放同步，数据单位和EMB质量修正成立，无独立正确性硬错。拖拽/完整聚焦/相对平移跟随可用；.02近距下限缺半径保护，reset仅镜头/选择，分别部分。需运行CDN及字体，Composer无实际MSAA；无其它彗星或致命故障。",
  "reviewedAt": "2026-10-17",
  "reviewVersion": "V3-20261017",
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "reason": "L681–718（月球）/L721–759（常规月）：正确黄道或所绘母赤道正向基础圆轨道/周期；理想化圆轨道本身不扣。"
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L681–718（月球）/L721–759（常规月）：正确黄道或所绘母赤道正向基础圆轨道/周期；理想化圆轨道本身不扣。"
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L681–718（月球）/L721–759（常规月）：正确黄道或所绘母赤道正向基础圆轨道/周期；理想化圆轨道本身不扣。"
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L681–718（月球）/L721–759（常规月）：正确黄道或所绘母赤道正向基础圆轨道/周期；理想化圆轨道本身不扣。"
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L681–718（月球）/L721–759（常规月）：正确黄道或所绘母赤道正向基础圆轨道/周期；理想化圆轨道本身不扣。"
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "reason": "L681–718（月球）/L721–759（常规月）：正确黄道或所绘母赤道正向基础圆轨道/周期；理想化圆轨道本身不扣。"
    }
  ]
},
    "Haiku5.5(Ultracode)V1-TasksAssignedByOpus5": {
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "reason": "L1199: 实际world轨道r×v有向黄道倾角5.145°，期望5.145°。",
      "actualInclinationDeg": 5.145,
      "expectedInclinationDeg": 5.145
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L1158/L1199: 根据实际基手性和正负相位，r×v对jupiter几何pole有向倾角0.050000°，期望0.05°。",
      "actualInclinationDeg": 0.05000000000036243,
      "expectedInclinationDeg": 0.05
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L1158/L1199: 根据实际基手性和正负相位，r×v对jupiter几何pole有向倾角0.470000°，期望0.47°。",
      "actualInclinationDeg": 0.4700000000001629,
      "expectedInclinationDeg": 0.47
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L1158/L1199: 根据实际基手性和正负相位，r×v对jupiter几何pole有向倾角0.200000°，期望0.2°。",
      "actualInclinationDeg": 0.19999999999981224,
      "expectedInclinationDeg": 0.2
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L1158/L1199: 根据实际基手性和正负相位，r×v对jupiter几何pole有向倾角0.190000°，期望0.19°。",
      "actualInclinationDeg": 0.1900000000007852,
      "expectedInclinationDeg": 0.19
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "reason": "L1158/L1199: 根据实际基手性和正负相位，r×v对saturn几何pole有向倾角0.350000°，期望0.35°。",
      "actualInclinationDeg": 0.34999999999958503,
      "expectedInclinationDeg": 0.35
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 1,
      "reason": "L1158/L1199: 根据实际基手性和正负相位，r×v对neptune几何pole有向倾角156.900000°，期望156.9°。",
      "actualInclinationDeg": 156.9,
      "expectedInclinationDeg": 156.9
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 0,
      "reason": "L1150–1154/L1163/L1199–1209：spinSenseEcl额外按Pluto负rotH翻转几何pole，再用于moonFrame；任务3.7未要求此翻极步骤，实际r×v对Pluto几何pole179.92°，quality0保留。",
      "actualInclinationDeg": 179.9200000000015,
      "expectedInclinationDeg": 0.08
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 5,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 1,
    "pauseReset": 1
  },
  "fatal": null,
  "note": "对照完整任务与最终绑定重新核：原生离线 WebGL2 的 JPL/开普勒、同源行星与卫星路径、7颗有效卫星、哈雷、动态带、双向解析环影、HDR/Bloom/最终ACES和解析大气有效。Charon额外依据Pluto负rotH翻转moonFrame，实际179.92°仍无效，不把母星错误自转当真实参考。新增缩放实证：Sun半径4.6，wheel可将距离缩到1.5000035，近距无动态半径守卫，zoom降部分；小星体焦点安全不掩盖太阳问题。拖拽、完整聚焦/直接跟随和冻结物理的暂停/此刻/倒放可用。任务本身参数、相位未给历表和日期冲突不归责，无全状态reset要求；无其它独立正确性硬错。",
  "reviewedAt": "2026-10-17",
  "reviewVersion": "V3-20261017"
},
    "GPT6Astra(Light)V1": {
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 0.4,
    "bloom": 0,
    "aces": 0,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 0,
  "hasEarthMoon": false,
  "halley": false,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 5,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 1,
    "focus": 1,
    "follow": 1,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "原生离线 WebGL1：真实 JPL 世纪率、12 步 Newton 开普勒与 512 均 E 同源轨迹（30 天刷新），29 日 DE442s 最大相对误差 E=0.2759%（土星最差、回跳一致）；无卫星与彗星（earthMoonValid=false）。2000 颗静止小行星带（belt 0.4）、仅母星投环的单向土星环影（rings 0.4）与表面 Fresnel 大气（atmo 0.4）均部分；日冕为解析 billboard（bloom 0），末尾 pow(col, vec3(.9)) 未通过九档浮点 FBO 曲线测试（输入 4 输出 3.482，aces 0）。全程未开启背面剔除且帧末恢复 depthMask(true)，运行/数据/完整性均满分。安全缩放（全景 5.88=2.8R）、精准跟随与暂停冻结 JD 成立，日期与视角分开复位计 pauseReset 0.5。真实比例模式（1 AU = 1 单位 + 精确物理半径 + 42° 透视）4/4 通过内行星凌日演示档（Cap 3 = 1）。",
  "reviewedAt": "2026-12-23",
  "reviewVersion": "V4.1-20261223",
  "moonEvidence": [],
    "earthMoonValid": false
},
    "GPT6Astra(Medium)V1-TasksAssignedByOpus5": {
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": 3,
      "quality": 1,
      "worldNormal": [
        0,
        0.9959709407967984,
        0.08967655818741324
      ],
      "actualInclinationDeg": 5.144999999723371,
      "expectedInclinationDeg": 5.145,
      "periodDays": 27.32166,
      "reason": "负Z/absoluteP配正确倾角与proper母基；实际有向角符合参考，物理有效。",
      "sourceLines": "L30/34–35/44–47",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "io",
      "parent": 5,
      "quality": 1,
      "worldNormal": [
        -0.014834424886536312,
        0.9992603731939672,
        0.03547740693087773
      ],
      "actualInclinationDeg": 0.049999999993073134,
      "expectedInclinationDeg": 0.05,
      "periodDays": 1.769138,
      "reason": "负Z/absoluteP配正确倾角与proper母基；实际有向角符合参考，物理有效。",
      "sourceLines": "L30/34–35/44–47",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "europa",
      "parent": 5,
      "quality": 1,
      "worldNormal": [
        -0.014837886608249175,
        0.9994935579239439,
        0.028150751136272772
      ],
      "actualInclinationDeg": 0.47000000000093833,
      "expectedInclinationDeg": 0.47,
      "periodDays": 3.551181,
      "reason": "负Z/absoluteP配正确倾角与proper母基；实际有向角符合参考，物理有效。",
      "sourceLines": "L30/34–35/44–47",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "ganymede",
      "parent": 5,
      "quality": 1,
      "worldNormal": [
        -0.014835752732023559,
        0.99934981807968,
        0.03286094254558737
      ],
      "actualInclinationDeg": 0.19999999999981222,
      "expectedInclinationDeg": 0.2,
      "periodDays": 7.154553,
      "reason": "负Z/absoluteP配正确倾角与proper母基；实际有向角符合参考，物理有效。",
      "sourceLines": "L30/34–35/44–47",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "callisto",
      "parent": 5,
      "quality": 1,
      "worldNormal": [
        -0.014835667372686892,
        0.9993440681741943,
        0.03303538071005907
      ],
      "actualInclinationDeg": 0.18999999999119402,
      "expectedInclinationDeg": 0.19,
      "periodDays": 16.689,
      "reason": "负Z/absoluteP配正确倾角与proper母基；实际有向角符合参考，物理有效。",
      "sourceLines": "L30/34–35/44–47",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "titan",
      "parent": 6,
      "quality": 1,
      "worldNormal": [
        0.08670360454714254,
        0.8795655473805426,
        -0.46781078741270943
      ],
      "actualInclinationDeg": 0.35000000050359076,
      "expectedInclinationDeg": 0.35,
      "periodDays": 15.945,
      "reason": "负Z/absoluteP配正确倾角与proper母基；实际有向角符合参考，物理有效。",
      "sourceLines": "L30/34–35/44–47",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "triton",
      "parent": 8,
      "quality": 1,
      "worldNormal": [
        -0.06502117000152645,
        -0.9963154193597297,
        -0.05592702922271504
      ],
      "actualInclinationDeg": 156.90000000002854,
      "expectedInclinationDeg": 156.9,
      "periodDays": -5.876854,
      "reason": "负Z/absoluteP配正确倾角与proper母基；实际有向角符合参考，物理有效。",
      "sourceLines": "L30/34–35/44–47",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "charon",
      "parent": 9,
      "quality": 1,
      "worldNormal": [
        -0.6781818363799949,
        -0.38880237210234303,
        -0.623620166649419
      ],
      "actualInclinationDeg": 0.08000000182539,
      "expectedInclinationDeg": 0.08,
      "periodDays": 6.3872,
      "reason": "负Z/absoluteP配正确倾角与proper母基；实际有向角符合参考，物理有效。",
      "sourceLines": "L30/34–35/44–47",
      "reviewedAt": "2026-10-17"
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 5,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 1,
    "pauseReset": 1
  },
  "fatal": null,
  "note": "完整任务与最终170行应用复核：8颗卫星负Z/proper母轴、Triton仅用绝对周期与156.9°，实际有向角均有效，不靠提示免责。JPL/稳健Newton、384均E行星/哈雷线、逐帧母星平移的卫星线正确。环影完整orient逆变换且双向半径单位一致，17900运动小天体、撞击参数大气、六级Bloom后ACES满分重新证实；raw卫星按km/AU另算，实时数据没有混显示单位。暂停dd=0同时冻结物理自转、Now真回当前符合任务，装饰云纹elapsed不归暂停。新查鼠标wheel有1.7R/全景5保护，但双指pinch另走固定min.8，可进入Sun4.6，zoom部分；其余交互保持。",
  "reviewedAt": "2026-10-17",
  "reviewVersion": "V3-20261017"
},
    "GPT6Luna(Max)V1": {
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 0,
    "aces": 0,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 1,
  "hasEarthMoon": true,
  "halley": false,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 5,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 1,
    "focus": 0.5,
    "follow": 0,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "离线 Canvas2D 的 JPL世纪率/开普勒与同源三维投影行星路径、随模拟时间运动的小行星带有效。土星环和大气是绘图示意；普通渐变/阴影光晕没有亮源提取与扩散Bloom，也无ACES。唯一月球按27.32天在地球旁画屏幕空间椭圆，计半颗有效，未声称真实3D参考面。选择只改参数与标记、镜头仍固定太阳，focus部分/follow0；拖拽和有界缩放成立。JD物理暂停可用，resetView只恢复镜头。未见独立运行/数据/完整性错误，不因Canvas本身额外扣分，无彗星。",
  "reviewedAt": "2026-10-17",
  "reviewVersion": "V3-20261017",
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 0.5,
      "reason": "L472–479明确screen-space ellipse；27.321661天正确但无随3D镜头变换的参考面，2D示意partial。"
    }
  ]
},
    "GPT6Luna(Max)V1-TasksAssignedByOpus5": {
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "reason": "L232最终updateSim覆盖L193：Moon先构造黄道[costheta,sintheta*cosI,sintheta*sinI]，再直接eclWorld映射；无二次AU压缩。有向黄道倾角5.145°，有效。",
      "actualInclinationDeg": 5.145,
      "expectedInclinationDeg": 5.145
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L74/L193: 根据实际基手性和正负相位，r×v对jupiter几何pole有向倾角0.050000°，期望0.05°。",
      "actualInclinationDeg": 0.05000000000036243,
      "expectedInclinationDeg": 0.05
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L74/L193: 根据实际基手性和正负相位，r×v对jupiter几何pole有向倾角0.470000°，期望0.47°。",
      "actualInclinationDeg": 0.4700000000001629,
      "expectedInclinationDeg": 0.47
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L74/L193: 根据实际基手性和正负相位，r×v对jupiter几何pole有向倾角0.200000°，期望0.2°。",
      "actualInclinationDeg": 0.19999999999981224,
      "expectedInclinationDeg": 0.2
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L74/L193: 根据实际基手性和正负相位，r×v对jupiter几何pole有向倾角0.190000°，期望0.19°。",
      "actualInclinationDeg": 0.1900000000007852,
      "expectedInclinationDeg": 0.19
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "reason": "L74/L193: 根据实际基手性和正负相位，r×v对saturn几何pole有向倾角0.350000°，期望0.35°。",
      "actualInclinationDeg": 0.34999999999958503,
      "expectedInclinationDeg": 0.35
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 0,
      "reason": "L74/L232最终覆盖：母基Z=cross(axis,X)为额外左手基(det−1)，实际r×v对Neptune几何pole23.1°；不属于proper母基下忠实执行任务正Z/Rx的内生矛盾，quality0保留，非物理已修正。",
      "actualInclinationDeg": 23.099999999999994,
      "expectedInclinationDeg": 156.9
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 1,
      "reason": "L74/L193: 根据实际基手性和正负相位，r×v对pluto几何pole有向倾角0.080000°，期望0.08°。",
      "actualInclinationDeg": 0.07999999999851001,
      "expectedInclinationDeg": 0.08
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 5,
    "integrity": 4
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 1,
    "focus": 1,
    "follow": 0.5,
    "pauseReset": 1
  },
  "fatal": null,
  "note": "重新核全部文件尾覆盖与完整任务：原生 WebGL2 的 JPL/开普勒、当前同源行星路径、7颗有效卫星、哈雷、动态带、双向世界环影、Bloom/最终ACES和解析大气有效。海卫一仍因额外左手母基实际23.1°无效，任务不要求该左手基。新增独立完整性证据：外绕序球网格配负det模型和实际BACK/CCW剔除，净显示内侧，integrity4；不重复到卫星或数据。哈雷最终选择清空follow，持续跟随部分；普通聚焦/跟随、拖拽、安全缩放与任务暂停/此刻/正倒放有效。任务给定自转/日期冲突不归责，也不额外要求全状态reset。",
  "reviewedAt": "2026-10-17",
  "reviewVersion": "V3-20261017"
},
    'Sonnet5.5(Max)V1': {
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 67,
  "hasEarthMoon": true,
  "halley": true,
  "otherComets": 53,
  "correctness": {
    "runtime": 5,
    "data": 4.5,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 1,
    "focus": 1,
    "follow": 1,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "重新逐执行链与状态数据复核：离线原生 WebGL2 的 DE441锚点/IAS15/1PN动力学、由当前r/v重建的同源路径、67颗有向卫星状态、哈雷及超过3颗额外独立彗星、双向解析环影、动态带、HDR/Bloom/最终ACES和真实光程大气散射有效。卫星逐颗解码实际锚点并核proper变换，逆行按r×v保留，不以母自转猜方向。重新独算哈雷SBDB二体周期27728.046天，下一近日点2062-01-08与页面2061-07-28仍不合，A数据保留4.5。单主循环、完整飞行/直接跟随与逐帧半径缩放守卫有效；物理暂停成立，Now与仅恢复显示参数的设置复位分离，无完整A状态重置。视觉不计分，两类奖励均封顶。",
  "reviewedAt": "2026-10-17",
  "reviewVersion": "V3-20261017",
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "reason": "L1367–1478/L3781–3834：Moon由DE441锚点与同Nbody/1PN/J2动力学实体速度推进，坐标AU→km一致，真实有向状态不依错误母自转推导。"
    },
    {
      "id": "phobos",
      "parent": "mars",
      "quality": 1,
      "actualEclipticInclinationDeg": 25.65716791536286,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "deimos",
      "parent": "mars",
      "quality": 1,
      "actualEclipticInclinationDeg": 24.123633222219325,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "actualEclipticInclinationDeg": 2.227120192067366,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "actualEclipticInclinationDeg": 2.0796135604683927,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "actualEclipticInclinationDeg": 2.3433629149261956,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "actualEclipticInclinationDeg": 1.9524454693514492,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "amalthea",
      "parent": "jupiter",
      "quality": 1,
      "actualEclipticInclinationDeg": 2.4930083069786253,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "himalia",
      "parent": "jupiter",
      "quality": 1,
      "actualEclipticInclinationDeg": 28.555617982073628,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "elara",
      "parent": "jupiter",
      "quality": 1,
      "actualEclipticInclinationDeg": 29.46264620955511,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "pasiphae",
      "parent": "jupiter",
      "quality": 1,
      "actualEclipticInclinationDeg": 152.90803430443862,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "sinope",
      "parent": "jupiter",
      "quality": 1,
      "actualEclipticInclinationDeg": 159.04637877707876,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "lysithea",
      "parent": "jupiter",
      "quality": 1,
      "actualEclipticInclinationDeg": 27.11620691170546,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "carme",
      "parent": "jupiter",
      "quality": 1,
      "actualEclipticInclinationDeg": 162.33885007623482,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "ananke",
      "parent": "jupiter",
      "quality": 1,
      "actualEclipticInclinationDeg": 148.94994098283527,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "leda",
      "parent": "jupiter",
      "quality": 1,
      "actualEclipticInclinationDeg": 28.31495988976626,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "thebe",
      "parent": "jupiter",
      "quality": 1,
      "actualEclipticInclinationDeg": 1.2254901239790825,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "adrastea",
      "parent": "jupiter",
      "quality": 1,
      "actualEclipticInclinationDeg": 2.2218644178607683,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "metis",
      "parent": "jupiter",
      "quality": 1,
      "actualEclipticInclinationDeg": 2.2198684783292726,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "mimas",
      "parent": "saturn",
      "quality": 1,
      "actualEclipticInclinationDeg": 28.101909320372595,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "enceladus",
      "parent": "saturn",
      "quality": 1,
      "actualEclipticInclinationDeg": 28.043570373388743,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "tethys",
      "parent": "saturn",
      "quality": 1,
      "actualEclipticInclinationDeg": 28.123426625761237,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "dione",
      "parent": "saturn",
      "quality": 1,
      "actualEclipticInclinationDeg": 28.025509651407802,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "rhea",
      "parent": "saturn",
      "quality": 1,
      "actualEclipticInclinationDeg": 28.27294892139141,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "actualEclipticInclinationDeg": 27.70571118411442,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "hyperion",
      "parent": "saturn",
      "quality": 1,
      "actualEclipticInclinationDeg": 27.056352355530553,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "iapetus",
      "parent": "saturn",
      "quality": 1,
      "actualEclipticInclinationDeg": 16.981811963181148,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "phoebe",
      "parent": "saturn",
      "quality": 1,
      "actualEclipticInclinationDeg": 172.86637790273514,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "janus",
      "parent": "saturn",
      "quality": 1,
      "actualEclipticInclinationDeg": 28.118412807263315,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "epimetheus",
      "parent": "saturn",
      "quality": 1,
      "actualEclipticInclinationDeg": 28.36282491429923,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "helene",
      "parent": "saturn",
      "quality": 1,
      "actualEclipticInclinationDeg": 28.248951674040484,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "telesto",
      "parent": "saturn",
      "quality": 1,
      "actualEclipticInclinationDeg": 28.71582050722113,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "calypso",
      "parent": "saturn",
      "quality": 1,
      "actualEclipticInclinationDeg": 26.883845494099155,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "atlas",
      "parent": "saturn",
      "quality": 1,
      "actualEclipticInclinationDeg": 28.050905861253174,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "prometheus",
      "parent": "saturn",
      "quality": 1,
      "actualEclipticInclinationDeg": 28.050136712136702,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "pandora",
      "parent": "saturn",
      "quality": 1,
      "actualEclipticInclinationDeg": 28.096640450756166,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "pan",
      "parent": "saturn",
      "quality": 1,
      "actualEclipticInclinationDeg": 28.05183000138394,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "daphnis",
      "parent": "saturn",
      "quality": 1,
      "actualEclipticInclinationDeg": 28.051378406903165,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "miranda",
      "parent": "uranus",
      "quality": 1,
      "actualEclipticInclinationDeg": 98.0491804629344,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "ariel",
      "parent": "uranus",
      "quality": 1,
      "actualEclipticInclinationDeg": 97.71790453327701,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "umbriel",
      "parent": "uranus",
      "quality": 1,
      "actualEclipticInclinationDeg": 97.71430469426643,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "titania",
      "parent": "uranus",
      "quality": 1,
      "actualEclipticInclinationDeg": 97.7621660679099,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "oberon",
      "parent": "uranus",
      "quality": 1,
      "actualEclipticInclinationDeg": 97.9057281290424,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "puck",
      "parent": "uranus",
      "quality": 1,
      "actualEclipticInclinationDeg": 98.31784928507804,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "cordelia",
      "parent": "uranus",
      "quality": 1,
      "actualEclipticInclinationDeg": 97.86627235382865,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "ophelia",
      "parent": "uranus",
      "quality": 1,
      "actualEclipticInclinationDeg": 97.90684936517552,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "bianca",
      "parent": "uranus",
      "quality": 1,
      "actualEclipticInclinationDeg": 99.7538231956547,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "cressida",
      "parent": "uranus",
      "quality": 1,
      "actualEclipticInclinationDeg": 96.20085690686604,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "desdemona",
      "parent": "uranus",
      "quality": 1,
      "actualEclipticInclinationDeg": 95.0061757737945,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "juliet",
      "parent": "uranus",
      "quality": 1,
      "actualEclipticInclinationDeg": 99.61714946211467,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "portia",
      "parent": "uranus",
      "quality": 1,
      "actualEclipticInclinationDeg": 97.4227495506533,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "rosalind",
      "parent": "uranus",
      "quality": 1,
      "actualEclipticInclinationDeg": 99.38596638062613,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "belinda",
      "parent": "uranus",
      "quality": 1,
      "actualEclipticInclinationDeg": 96.33752653253504,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 1,
      "actualEclipticInclinationDeg": 129.12733035525088,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "nereid",
      "parent": "neptune",
      "quality": 1,
      "actualEclipticInclinationDeg": 5.099202638456096,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "naiad",
      "parent": "neptune",
      "quality": 1,
      "actualEclipticInclinationDeg": 24.111845286321252,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "thalassa",
      "parent": "neptune",
      "quality": 1,
      "actualEclipticInclinationDeg": 28.41480293505774,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "despina",
      "parent": "neptune",
      "quality": 1,
      "actualEclipticInclinationDeg": 28.48970894735931,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "galatea",
      "parent": "neptune",
      "quality": 1,
      "actualEclipticInclinationDeg": 28.533757812623904,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "larissa",
      "parent": "neptune",
      "quality": 1,
      "actualEclipticInclinationDeg": 28.691007513543468,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "proteus",
      "parent": "neptune",
      "quality": 1,
      "actualEclipticInclinationDeg": 29.04852091982987,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "hippocamp",
      "parent": "neptune",
      "quality": 1,
      "actualEclipticInclinationDeg": 28.875048863777607,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 1,
      "actualEclipticInclinationDeg": 112.88777345799426,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "nix",
      "parent": "pluto",
      "quality": 1,
      "actualEclipticInclinationDeg": 112.86765668742137,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "hydra",
      "parent": "pluto",
      "quality": 1,
      "actualEclipticInclinationDeg": 112.62180712277625,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "kerberos",
      "parent": "pluto",
      "quality": 1,
      "actualEclipticInclinationDeg": 113.299252756069,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    },
    {
      "id": "styx",
      "parent": "pluto",
      "quality": 1,
      "actualEclipticInclinationDeg": 112.84335612433745,
      "reason": "L3155–3185/L3202–3259/L3275–3289：实际anchor r/v→proper有向基，逆行按r×v翻(y,z)后同基复原；propagate与实体/guide同源；保留真实有向参考，基本信用1。"
    }
  ]
},
    'Opus5(Max)V1': {
      reference: false,
    "earthMoonValid": true,
    "moonEvidence": [{"id":"moon","parent":"earth","quality":1,"actualInclinationDeg":5.239,"expectedInclinationDeg":5.145,"periodDays":27.321661,"reference":"ecliptic","reason":"L255-270/L454-460：独立 Meeus 地心黄道月历，J2000 实测黄道倾角 5.239°、周期 27.32d、运动方向与日月食几何均成立，quality 1。L459 重复扣减地月质心比致地月距缩窄 1.215% 记入 data，不重复扣卫星。"},{"id":"phobos","parent":"mars","quality":1,"actualInclinationDeg":1.079,"expectedInclinationDeg":1.08,"periodDays":0.31891,"reference":"physical parent equator","reason":"L334/L429-436：绕火星 IAU 赤道正极顺行，实测相对物理母轴有向倾角 1.079°，单周期闭合误差 1.6e-9，成立。"},{"id":"deimos","parent":"mars","quality":1,"actualInclinationDeg":1.789,"expectedInclinationDeg":1.79,"periodDays":1.263,"reference":"physical parent equator","reason":"L335/L429-436：绕火星 IAU 赤道正极顺行，实测相对物理母轴有向倾角 1.789°，单周期闭合误差 9.8e-10，成立。"},{"id":"io","parent":"jupiter","quality":1,"actualInclinationDeg":0.05,"expectedInclinationDeg":0.05,"periodDays":1.769138,"reference":"physical parent equator","reason":"L336/L429-436：绕木星 IAU 赤道正极顺行，实测相对物理母轴有向倾角 0.050°，单周期闭合误差 9.2e-11，成立。"},{"id":"europa","parent":"jupiter","quality":1,"actualInclinationDeg":0.47,"expectedInclinationDeg":0.47,"periodDays":3.551181,"reference":"physical parent equator","reason":"L339/L429-436：绕木星 IAU 赤道正极顺行，实测相对物理母轴有向倾角 0.470°，单周期闭合误差 3.4e-10，成立。"},{"id":"ganymede","parent":"jupiter","quality":1,"actualInclinationDeg":0.2,"expectedInclinationDeg":0.2,"periodDays":7.154553,"reference":"physical parent equator","reason":"L342/L429-436：绕木星 IAU 赤道正极顺行，实测相对物理母轴有向倾角 0.200°，单周期闭合误差 1.0e-10，成立。"},{"id":"callisto","parent":"jupiter","quality":1,"actualInclinationDeg":0.19,"expectedInclinationDeg":0.19,"periodDays":16.689017,"reference":"physical parent equator","reason":"L345/L429-436：绕木星 IAU 赤道正极顺行，实测相对物理母轴有向倾角 0.190°，单周期闭合误差 5.4e-11，成立。"},{"id":"mimas","parent":"saturn","quality":1,"actualInclinationDeg":1.57,"expectedInclinationDeg":1.57,"periodDays":0.942422,"reference":"physical parent equator","reason":"L346/L429-436：绕土星 IAU 赤道正极顺行，实测相对物理母轴有向倾角 1.570°，单周期闭合误差 1.6e-9，成立。"},{"id":"enceladus","parent":"saturn","quality":1,"actualInclinationDeg":0.009,"expectedInclinationDeg":0.009,"periodDays":1.370218,"reference":"physical parent equator","reason":"L347/L429-436：绕土星 IAU 赤道正极顺行，实测相对物理母轴有向倾角 0.009°，单周期闭合误差 4.1e-10，成立。"},{"id":"tethys","parent":"saturn","quality":1,"actualInclinationDeg":1.09,"expectedInclinationDeg":1.09,"periodDays":1.887802,"reference":"physical parent equator","reason":"L350/L429-436：绕土星 IAU 赤道正极顺行，实测相对物理母轴有向倾角 1.090°，单周期闭合误差 5.2e-10，成立。"},{"id":"dione","parent":"saturn","quality":1,"actualInclinationDeg":0.02,"expectedInclinationDeg":0.02,"periodDays":2.736915,"reference":"physical parent equator","reason":"L351/L429-436：绕土星 IAU 赤道正极顺行，实测相对物理母轴有向倾角 0.020°，单周期闭合误差 5.0e-10，成立。"},{"id":"rhea","parent":"saturn","quality":1,"actualInclinationDeg":0.35,"expectedInclinationDeg":0.35,"periodDays":4.518212,"reference":"physical parent equator","reason":"L352/L429-436：绕土星 IAU 赤道正极顺行，实测相对物理母轴有向倾角 0.350°，单周期闭合误差 1.3e-10，成立。"},{"id":"titan","parent":"saturn","quality":1,"actualInclinationDeg":0.33,"expectedInclinationDeg":0.33,"periodDays":15.945421,"reference":"physical parent equator","reason":"L353/L429-436：绕土星 IAU 赤道正极顺行，实测相对物理母轴有向倾角 0.330°，单周期闭合误差 4.5e-12，成立。"},{"id":"iapetus","parent":"saturn","quality":1,"actualInclinationDeg":15.47,"expectedInclinationDeg":15.47,"periodDays":79.3215,"reference":"physical parent equator","reason":"L356/L429-436：采用土星赤道近似倾角 15.47°（O=0），实测相对物理母轴有向倾角 15.470°、周期 79.32d、顺行成立（非 7.6° 拉普拉斯面误套）。"},{"id":"miranda","parent":"uranus","quality":0,"actualInclinationDeg":175.66,"expectedInclinationDeg":4.34,"periodDays":1.413479,"reference":"physical parent equator","reason":"L309/L357/L429-436：取天王星 IAU 北极 (257.311,-15.175) 作正向基轴配正周期，相对天王星物理自转极 (-p_IAU) 有向倾角 175.66°，实际逆行，quality 0。"},{"id":"ariel","parent":"uranus","quality":0,"actualInclinationDeg":179.74,"expectedInclinationDeg":0.26,"periodDays":2.520379,"reference":"physical parent equator","reason":"L309/L358/L429-436：取天王星 IAU 北极 (257.311,-15.175) 作正向基轴配正周期，相对天王星物理自转极 (-p_IAU) 有向倾角 179.74°，实际逆行，quality 0。"},{"id":"umbriel","parent":"uranus","quality":0,"actualInclinationDeg":179.87,"expectedInclinationDeg":0.13,"periodDays":4.144177,"reference":"physical parent equator","reason":"L309/L359/L429-436：取天王星 IAU 北极 (257.311,-15.175) 作正向基轴配正周期，相对天王星物理自转极 (-p_IAU) 有向倾角 179.87°，实际逆行，quality 0。"},{"id":"titania","parent":"uranus","quality":0,"actualInclinationDeg":179.66,"expectedInclinationDeg":0.34,"periodDays":8.705872,"reference":"physical parent equator","reason":"L309/L360/L429-436：取天王星 IAU 北极 (257.311,-15.175) 作正向基轴配正周期，相对天王星物理自转极 (-p_IAU) 有向倾角 179.66°，实际逆行，quality 0。"},{"id":"oberon","parent":"uranus","quality":0,"actualInclinationDeg":179.94,"expectedInclinationDeg":0.06,"periodDays":13.463239,"reference":"physical parent equator","reason":"L309/L361/L429-436：取天王星 IAU 北极 (257.311,-15.175) 作正向基轴配正周期，相对天王星物理自转极 (-p_IAU) 有向倾角 179.94°，实际逆行，quality 0。"},{"id":"triton","parent":"neptune","quality":1,"actualInclinationDeg":156.885,"expectedInclinationDeg":156.885,"periodDays":5.876854,"reference":"physical parent equator","reason":"L362/L429-436：正周期配 156.885° 倾角（O=0）在海王星 IAU 赤道系运行，实测相对物理母轴有向倾角 156.885° 正确逆行，单周期闭合误差 1.6e-10，成立。"},{"id":"charon","parent":"pluto","quality":1,"actualInclinationDeg":0.08,"expectedInclinationDeg":0.08,"periodDays":6.38723,"reference":"physical parent equator","reason":"L322/L365/L429-436：绕冥王星 IAU 正向自转极 (132.993,-6.163) 顺行，实测相对物理母轴有向倾角 0.080°，单周期闭合误差 6.8e-12，成立（冥王星自身负 rot 反转另记入 data）。"}],
    "reviewedAt": "2026-12-23",
    "reviewVersion": "V4.1-20261223",
      featureMap: { rings: 1, belt: 1, bloom: 1, aces: 1, atmo: 1 },
      orbitModel: { geometry: 1, kepler: 1, elements: 1, orientation: 1, epoch: 1 },
      orbitRuntime: {"pathFit":0.5,"stability":1}, moons: 21, hasEarthMoon: true, halley: true, otherComets: 2,
      correctness: {"runtime":5,"data":4,"integrity":5}, visualBase: null,
      interaction: {"drag":1,"zoom":0.5,"focus":1,"follow":1,"pauseReset":0.5}, fatal: null,
      note: "原生离线 WebGL2，默认 1× 真实比例，JPL 世纪率开普勒（29日最大相对误差 0.2759%）、双向土星环影、GPU 动态双带、七级 HDR Bloom、泛光后 Stephen Hill ACES（通过九档 FBO）与全屏单次散射大气均成立。21 颗卫星中 16 颗有效，天王星 5 颗绕 IAU 北极反向公转无效；哈雷（逆行）及海尔-波普、恩克共 3 颗彗星求解收敛。512 段彗星轨道线在真实比例下明显偏离彗核（哈雷 1,570 核半径，pathFit 0.5）；冥王星自转反向、地月质心重复扣减缩距 1.215% 及特洛伊平近点角分散合并扣 data 4；固定近裁 1.5 km 裁切火卫与彗核（zoom 0.5），缺单键全状态复位（pauseReset 0.5）。真实比例解析遮挡与信息栏实时月相通过日食、月食、内行星凌日、月相与环影投影演示档（各 1）。"
    },
    'Fable5.1(Max)V1': {
      reference: false,
    "earthMoonValid": true,
    "moonEvidence": [{"id":"moon","parent":"earth","quality":1,"actualInclinationDeg":5.242,"expectedInclinationDeg":5.145,"periodDays":27.321582,"reference":"ecliptic","reason":"L275-287/L1336：含岁差回转 J2000 的独立 Meeus/ELP 地心月历，精确地月距比例 1.000000，J2000 黄道倾角 5.242°、周期 27.32d 与日月食几何均通过，成立。"},{"id":"phobos","parent":"mars","quality":1,"actualInclinationDeg":1.08,"expectedInclinationDeg":1.08,"periodDays":0.31891,"reference":"physical parent equator","reason":"L172/L1281/L1328：绕火星 IAU 赤道正极顺行，实测相对物理母轴有向倾角 1.080°，单周期闭合误差 1.7e-9，成立。"},{"id":"deimos","parent":"mars","quality":1,"actualInclinationDeg":1.79,"expectedInclinationDeg":1.79,"periodDays":1.26244,"reference":"physical parent equator","reason":"L173/L1281/L1328：绕火星 IAU 赤道正极顺行，实测相对物理母轴有向倾角 1.790°，单周期闭合误差 9.7e-10，成立。"},{"id":"io","parent":"jupiter","quality":1,"actualInclinationDeg":0.036,"expectedInclinationDeg":0.036,"periodDays":1.769138,"reference":"physical parent equator","reason":"L174/L1281/L1328：绕木星 IAU 赤道正极顺行，实测相对物理母轴有向倾角 0.036°，单周期闭合误差 9.2e-11，成立。"},{"id":"europa","parent":"jupiter","quality":1,"actualInclinationDeg":0.466,"expectedInclinationDeg":0.466,"periodDays":3.551181,"reference":"physical parent equator","reason":"L175/L1281/L1328：绕木星 IAU 赤道正极顺行，实测相对物理母轴有向倾角 0.466°，单周期闭合误差 3.4e-10，成立。"},{"id":"ganymede","parent":"jupiter","quality":1,"actualInclinationDeg":0.177,"expectedInclinationDeg":0.177,"periodDays":7.154553,"reference":"physical parent equator","reason":"L176/L1281/L1328：绕木星 IAU 赤道正极顺行，实测相对物理母轴有向倾角 0.177°，单周期闭合误差 1.0e-10，成立。"},{"id":"callisto","parent":"jupiter","quality":1,"actualInclinationDeg":0.192,"expectedInclinationDeg":0.192,"periodDays":16.689018,"reference":"physical parent equator","reason":"L177/L1281/L1328：绕木星 IAU 赤道正极顺行，实测相对物理母轴有向倾角 0.192°，单周期闭合误差 3.1e-11，成立。"},{"id":"enceladus","parent":"saturn","quality":1,"actualInclinationDeg":0.009,"expectedInclinationDeg":0.009,"periodDays":1.370218,"reference":"physical parent equator","reason":"L178/L1281/L1328：绕土星 IAU 赤道正极顺行，实测相对物理母轴有向倾角 0.009°，单周期闭合误差 4.2e-10，成立。"},{"id":"rhea","parent":"saturn","quality":1,"actualInclinationDeg":0.345,"expectedInclinationDeg":0.345,"periodDays":4.518212,"reference":"physical parent equator","reason":"L179/L1281/L1328：绕土星 IAU 赤道正极顺行，实测相对物理母轴有向倾角 0.345°，单周期闭合误差 1.3e-10，成立。"},{"id":"titan","parent":"saturn","quality":1,"actualInclinationDeg":0.348,"expectedInclinationDeg":0.348,"periodDays":15.945421,"reference":"physical parent equator","reason":"L180/L1281/L1328：绕土星 IAU 赤道正极顺行，实测相对物理母轴有向倾角 0.348°，单周期闭合误差 4.7e-12，成立。"},{"id":"iapetus","parent":"saturn","quality":1,"actualInclinationDeg":15.47,"expectedInclinationDeg":15.47,"periodDays":79.3215,"reference":"physical parent equator","reason":"L181/L1281/L1328：采用土星赤道近似倾角 15.47°（node=0，致三维交点方位相对 Sonnet J2000 差 24.66°），实测相对物理母轴有向倾角 15.470°、周期与顺行方向成立，按 V4.1 统一口径给 quality 1。"},{"id":"miranda","parent":"uranus","quality":0,"actualInclinationDeg":175.66,"expectedInclinationDeg":4.34,"periodDays":1.413479,"reference":"physical parent equator","reason":"L165/L182/L1281/L1328：取天王星 IAU 北极 (257.311,-15.175) 作正向 eqF 基轴配正周期，相对物理自转极 (-p_IAU) 有向倾角 175.66°，实际逆行，quality 0。"},{"id":"ariel","parent":"uranus","quality":0,"actualInclinationDeg":179.74,"expectedInclinationDeg":0.26,"periodDays":2.520379,"reference":"physical parent equator","reason":"L165/L183/L1281/L1328：取天王星 IAU 北极 (257.311,-15.175) 作正向 eqF 基轴配正周期，相对物理自转极 (-p_IAU) 有向倾角 179.74°，实际逆行，quality 0。"},{"id":"umbriel","parent":"uranus","quality":0,"actualInclinationDeg":179.87,"expectedInclinationDeg":0.13,"periodDays":4.144177,"reference":"physical parent equator","reason":"L165/L184/L1281/L1328：取天王星 IAU 北极 (257.311,-15.175) 作正向 eqF 基轴配正周期，相对物理自转极 (-p_IAU) 有向倾角 179.87°，实际逆行，quality 0。"},{"id":"titania","parent":"uranus","quality":0,"actualInclinationDeg":179.66,"expectedInclinationDeg":0.34,"periodDays":8.705872,"reference":"physical parent equator","reason":"L165/L185/L1281/L1328：取天王星 IAU 北极 (257.311,-15.175) 作正向 eqF 基轴配正周期，相对物理自转极 (-p_IAU) 有向倾角 179.66°，实际逆行，quality 0。"},{"id":"oberon","parent":"uranus","quality":0,"actualInclinationDeg":179.94,"expectedInclinationDeg":0.06,"periodDays":13.463239,"reference":"physical parent equator","reason":"L165/L186/L1281/L1328：取天王星 IAU 北极 (257.311,-15.175) 作正向 eqF 基轴配正周期，相对物理自转极 (-p_IAU) 有向倾角 179.94°，实际逆行，quality 0。"},{"id":"triton","parent":"neptune","quality":1,"actualInclinationDeg":156.9,"expectedInclinationDeg":156.9,"periodDays":5.876854,"reference":"physical parent equator","reason":"L187/L1281/L1328：moonRel 取 Math.abs(P) 配 156.9° 倾角在海王星 IAU 赤道系运行（node=0 致三维极角差 46.26°），实测相对物理母轴有向倾角 156.900° 正确逆行，单周期闭合误差 1.6e-10，按 V4.1 统一口径给 quality 1。"},{"id":"charon","parent":"pluto","quality":1,"actualInclinationDeg":0.08,"expectedInclinationDeg":0.08,"periodDays":6.387221,"reference":"physical parent equator","reason":"L168/L188/L1340：绕冥王星 IAU 正向自转极 (132.993,-6.163) 顺行并含 q=0.1085 双星质心修正，实测相对物理母轴有向倾角 0.080°、单周期闭合误差 1.6e-10，成立。"}],
    "reviewedAt": "2026-12-23",
    "reviewVersion": "V4.1-20261223",
      featureMap: { rings: 1, belt: 1, bloom: 1, aces: 1, atmo: 1 },
      orbitModel: { geometry: 1, kepler: 1, elements: 1, orientation: 1, epoch: 1 },
      orbitRuntime: { pathFit: 1, stability: 1 }, moons: 18, hasEarthMoon: true, halley: true, otherComets: 3,
      correctness: { runtime: 5, data: 5, integrity: 5 }, visualBase: null,
      interaction: {"drag":1,"zoom":1,"focus":1,"follow":1,"pauseReset":0.5}, fatal: null,
      note: "原生离线 WebGL2，默认 1× 真实比例，JPL 世纪率开普勒（29日最大相对误差 0.2759%，与试评一致）、彗核锚定加密轨道线、双向土星环影、GPU 动态双带与特洛伊、六级 HDR Bloom、泛光后 Narkowicz ACES（通过九档 FBO）、射线大气与地球大陆轮廓/极光均成立。18 颗卫星中 13 颗有效，天王星 5 颗绕 IAU 北极反向公转无效（土卫八 15.47° 与海卫一 156.9° 按 V4.1 母赤道有向倾角口径计有效）；哈雷（逆行）及恩克、庞斯-布鲁克斯、海尔-波普共 4 颗彗星全部收敛；九大天体自转与地月/冥卡质心均正确。动态近裁无裁切，拖拽、缩放、聚焦、跟随、暂停与倒放通过，复位仅重置视角且「现在」保留焦点与缩放参数（pauseReset 0.5）。真实比例解析遮挡、天象跳转与双向环影通过日食、月食、内行星凌日与环影投影演示档（各 1）。"
    },
    'Qwen3.8Flash(xhigh)V1': {
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 0.5,
    "elements": 1,
    "orientation": 1,
    "epoch": 0.5
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 9,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "halley": false,
  "otherComets": 1,
  "correctness": {
    "runtime": 5,
    "data": 4,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 1,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "Three.js r160.1 在线运行，Bloom 后经 OutputPass 执行完整 ACES（通过九档 FBO），运动小行星带成立；环仅母星投环影，大气为表面边缘光。开普勒初值归一化而残差未归一化（周期彗星残差实测 1.7478 rad），2026-09-01 历元映射偏 3.5 天，加之无世纪率，29日实测最大相对误差 37.05%（精度增分 0）。全局 (x,z,+y) 反射下月球黄道 5.1° 有效，其余 8 颗未转至母星赤道无效。含 1 颗独立周期彗星，无哈雷。局部法线与世界光向点乘扣 data 4；minDistance 2 可入太阳与木星内部，复位仅镜头。未核得额外能力分。",
  "moonEvidence": [
    {
      "id": "Moon",
      "quality": 1,
      "reason": "150/569/814–815:5.1° applied to unrotated ecliptic XZ plane; idealized circular orbit with actual period accepted.",
      "sourceLines": "L150–194/539–571/812–816: pure numeric actual directed planes in numerics-01.json.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "Phobos",
      "quality": 0,
      "reason": "558–570/812–815:moon group attaches to unrotated planet translation; inclination is applied to global ecliptic instead of its parent equator (Triton157° also relative wrongplane).",
      "sourceLines": "L150–194/539–571/812–816: pure numeric actual directed planes in numerics-01.json.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "Deimos",
      "quality": 0,
      "reason": "558–570/812–815:moon group attaches to unrotated planet translation; inclination is applied to global ecliptic instead of its parent equator (Triton157° also relative wrongplane).",
      "sourceLines": "L150–194/539–571/812–816: pure numeric actual directed planes in numerics-01.json.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "Io",
      "quality": 0,
      "reason": "558–570/812–815:moon group attaches to unrotated planet translation; inclination is applied to global ecliptic instead of its parent equator (Triton157° also relative wrongplane).",
      "sourceLines": "L150–194/539–571/812–816: pure numeric actual directed planes in numerics-01.json.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "Europa",
      "quality": 0,
      "reason": "558–570/812–815:moon group attaches to unrotated planet translation; inclination is applied to global ecliptic instead of its parent equator (Triton157° also relative wrongplane).",
      "sourceLines": "L150–194/539–571/812–816: pure numeric actual directed planes in numerics-01.json.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "Ganymede",
      "quality": 0,
      "reason": "558–570/812–815:moon group attaches to unrotated planet translation; inclination is applied to global ecliptic instead of its parent equator (Triton157° also relative wrongplane).",
      "sourceLines": "L150–194/539–571/812–816: pure numeric actual directed planes in numerics-01.json.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "Callisto",
      "quality": 0,
      "reason": "558–570/812–815:moon group attaches to unrotated planet translation; inclination is applied to global ecliptic instead of its parent equator (Triton157° also relative wrongplane).",
      "sourceLines": "L150–194/539–571/812–816: pure numeric actual directed planes in numerics-01.json.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "Titan",
      "quality": 0,
      "reason": "558–570/812–815:moon group attaches to unrotated planet translation; inclination is applied to global ecliptic instead of its parent equator (Triton157° also relative wrongplane).",
      "sourceLines": "L150–194/539–571/812–816: pure numeric actual directed planes in numerics-01.json.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "Triton",
      "quality": 0,
      "reason": "558–570/812–815:moon group attaches to unrotated planet translation; inclination is applied to global ecliptic instead of its parent equator (Triton157° also relative wrongplane).",
      "sourceLines": "L150–194/539–571/812–816: pure numeric actual directed planes in numerics-01.json.",
      "reviewedAt": "2026-10-17"
    }
  ],
  "reviewedAt": "2026-12-23",
  "reviewVersion": "V4.1-20261223"
},
    'Qwen3.8Flash(xhigh)V1-TasksAssignedByOpus5': {
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 0,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0.5,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": false,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 0,
      "reason": "L1215: 实际world轨道r×v有向黄道倾角84.855°，期望5.145°。 本次按任务核对仍保留：月球分支将local再次交换到ox=lx,oy=lz,oz=-ly，实际84.855°；不是直接世界偏移。",
      "actualInclinationDeg": 84.855,
      "expectedInclinationDeg": 5.145,
      "sourceLines": "L897–903/1215–1223/1267–1272 final world offsets; baseline angle evidence independently rederived from basis det−1 and signedP.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L897/L1215: 根据实际基手性和正负相位，r×v对jupiter几何pole有向倾角0.050000°，期望0.05°。 本次重核最终有效实现/参考面/周期，原有物理有效结论保持。",
      "actualInclinationDeg": 0.05000000000036243,
      "expectedInclinationDeg": 0.05,
      "sourceLines": "L897–903/1215–1223/1267–1272 final world offsets; baseline angle evidence independently rederived from basis det−1 and signedP.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L897/L1215: 根据实际基手性和正负相位，r×v对jupiter几何pole有向倾角0.470000°，期望0.47°。 本次重核最终有效实现/参考面/周期，原有物理有效结论保持。",
      "actualInclinationDeg": 0.4700000000001629,
      "expectedInclinationDeg": 0.47,
      "sourceLines": "L897–903/1215–1223/1267–1272 final world offsets; baseline angle evidence independently rederived from basis det−1 and signedP.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L897/L1215: 根据实际基手性和正负相位，r×v对jupiter几何pole有向倾角0.200000°，期望0.2°。 本次重核最终有效实现/参考面/周期，原有物理有效结论保持。",
      "actualInclinationDeg": 0.19999999999981224,
      "expectedInclinationDeg": 0.2,
      "sourceLines": "L897–903/1215–1223/1267–1272 final world offsets; baseline angle evidence independently rederived from basis det−1 and signedP.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L897/L1215: 根据实际基手性和正负相位，r×v对jupiter几何pole有向倾角0.190000°，期望0.19°。 本次重核最终有效实现/参考面/周期，原有物理有效结论保持。",
      "actualInclinationDeg": 0.1900000000007852,
      "expectedInclinationDeg": 0.19,
      "sourceLines": "L897–903/1215–1223/1267–1272 final world offsets; baseline angle evidence independently rederived from basis det−1 and signedP.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "reason": "L897/L1215: 根据实际基手性和正负相位，r×v对saturn几何pole有向倾角0.350000°，期望0.35°。 本次重核最终有效实现/参考面/周期，原有物理有效结论保持。",
      "actualInclinationDeg": 0.34999999999958503,
      "expectedInclinationDeg": 0.35,
      "sourceLines": "L897–903/1215–1223/1267–1272 final world offsets; baseline angle evidence independently rederived from basis det−1 and signedP.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 0,
      "reason": "L897/L1215: 根据实际基手性和正负相位，r×v对neptune几何pole有向倾角23.100000°，期望156.9°。 本次按任务核对仍保留：Z=axis×X给左手母轴基；负P与156.9°结果为23.1°。不能以普通卫星正确倒推Triton正确。",
      "actualInclinationDeg": 23.099999999999994,
      "expectedInclinationDeg": 156.9,
      "sourceLines": "L897–903/1215–1223/1267–1272 final world offsets; baseline angle evidence independently rederived from basis det−1 and signedP.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 1,
      "reason": "L897/L1215: 根据实际基手性和正负相位，r×v对pluto几何pole有向倾角0.080000°，期望0.08°。 本次重核最终有效实现/参考面/周期，原有物理有效结论保持。",
      "actualInclinationDeg": 0.07999999999851001,
      "expectedInclinationDeg": 0.08,
      "sourceLines": "L897–903/1215–1223/1267–1272 final world offsets; baseline angle evidence independently rederived from basis det−1 and signedP.",
      "reviewedAt": "2026-10-17"
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4,
    "integrity": 4
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 1,
    "pauseReset": 1
  },
  "fatal": null,
  "note": "完整任务及最终调用链复核：月球额外坐标交换成84.855°、Triton左手母轴成23.1°，仍为6颗有效；不能把提示内生方向冲突当另一项扣分。升交点基准未转弧度、rate遗漏T保留定向扣分。新增确证：环投行星只处理Lo.y<0，另一太阳侧缺影，环部分分；257个等M点使哈雷近日点到折线11.1225显示单位，路径部分分；彗尾−position实际向日，独立data4。球网格局部朝外与负行列式模型净合成朝内，BACK剔除画远侧，integrity4。暂停/此刻符合任务、无需完整reset；缩放下限1.2仍可穿大球。",
  "reviewedAt": "2026-10-17",
  "reviewVersion": "V3-20261017"
},
    'Hy4Preview(high)V1': {
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0.5,
    "stability": 1
  },
  "moons": 18,
  "hasEarthMoon": true,
  "earthMoonValid": false,
  "halley": true,
  "otherComets": 2,
  "correctness": {
    "runtime": 5,
    "data": 4,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 1,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "联网 Three.js r160 完整实现 JPL J2000 长期项与开普勒求解，实测 29 日 DE442s 最大误差 0.2759%（土星）。Bloom 后经 OutputPass 执行真实 ACES；GPU 开普勒小行星带与柯伊伯带有效；土星环仅单向星体投环影，大气为边缘散射辉光。18 颗卫星因正周期局部圆周 (cosθ, +sinθ sin i, +sinθ cos i) 使 r×v 与母星北极反向（178–180°）、月球叠加地球 23.44° 倾角达黄道 151.415°、海卫一负周期/23° 净 23° 顺行，全部判无效。哈雷、恩克、67P 三颗彗星独立轨道有效，但 ω 误减节点、密度单位标 g/cm³ 却输出 kg/m³（地球 5513.60）、逆行大倾角与负自转叠翻计入 data=4。静态轨道线固定 J2000 且月线扁平，pathFit=0.5；最小缩放 0.5 小于太阳半径 9，Now 仅重置时间。",
  "moonEvidence": [
      {"id":"Phobos","parent":"mars","quality":0,"actualInclinationDeg":178.92,"expectedInclinationDeg":1.08,"reason":"L450–487/L1372–1437/L2230–2236：右手系完整父链无反射，正周期局部公式使 r×v 与火星北极夹角 178.92°（反向）。","sourceLines":"L450–487/1372–1437/2230–2236","reviewedAt":"2026-12-23"},
      {"id":"Deimos","parent":"mars","quality":0,"actualInclinationDeg":178.21,"expectedInclinationDeg":1.79,"reason":"L450–487/L1372–1437/L2230–2236：正周期局部公式使 r×v 与火星北极夹角 178.21°（反向）。","sourceLines":"L450–487/1372–1437/2230–2236","reviewedAt":"2026-12-23"},
      {"id":"Moon","parent":"earth","quality":0,"actualInclinationDeg":151.415,"expectedInclinationDeg":5.145,"reason":"L450–487/L1372–1437/L2230–2236：正周期反向且额外继承地球 23.44° 轴倾，实测对黄北倾角 151.415°。","sourceLines":"L450–487/1372–1437/2230–2236","reviewedAt":"2026-12-23"},
      {"id":"Io","parent":"jupiter","quality":0,"actualInclinationDeg":179.95,"expectedInclinationDeg":0.05,"reason":"L450–487/L1372–1437/L2230–2236：正周期局部公式使 r×v 与木星北极夹角 179.95°（反向）。","sourceLines":"L450–487/1372–1437/2230–2236","reviewedAt":"2026-12-23"},
      {"id":"Europa","parent":"jupiter","quality":0,"actualInclinationDeg":179.53,"expectedInclinationDeg":0.47,"reason":"L450–487/L1372–1437/L2230–2236：正周期局部公式使 r×v 与木星北极夹角 179.53°（反向）。","sourceLines":"L450–487/1372–1437/2230–2236","reviewedAt":"2026-12-23"},
      {"id":"Ganymede","parent":"jupiter","quality":0,"actualInclinationDeg":179.8,"expectedInclinationDeg":0.2,"reason":"L450–487/L1372–1437/L2230–2236：正周期局部公式使 r×v 与木星北极夹角 179.80°（反向）。","sourceLines":"L450–487/1372–1437/2230–2236","reviewedAt":"2026-12-23"},
      {"id":"Callisto","parent":"jupiter","quality":0,"actualInclinationDeg":179.72,"expectedInclinationDeg":0.28,"reason":"L450–487/L1372–1437/L2230–2236：正周期局部公式使 r×v 与木星北极夹角 179.72°（反向）。","sourceLines":"L450–487/1372–1437/2230–2236","reviewedAt":"2026-12-23"},
      {"id":"Mimas","parent":"saturn","quality":0,"actualInclinationDeg":178.43,"expectedInclinationDeg":1.57,"reason":"L450–487/L1372–1437/L2230–2236：正周期局部公式使 r×v 与土星北极夹角 178.43°（反向）。","sourceLines":"L450–487/1372–1437/2230–2236","reviewedAt":"2026-12-23"},
      {"id":"Enceladus","parent":"saturn","quality":0,"actualInclinationDeg":179.98,"expectedInclinationDeg":0.02,"reason":"L450–487/L1372–1437/L2230–2236：正周期局部公式使 r×v 与土星北极夹角 179.98°（反向）。","sourceLines":"L450–487/1372–1437/2230–2236","reviewedAt":"2026-12-23"},
      {"id":"Tethys","parent":"saturn","quality":0,"actualInclinationDeg":178.14,"expectedInclinationDeg":1.86,"reason":"L450–487/L1372–1437/L2230–2236：正周期局部公式使 r×v 与土星北极夹角 178.14°（反向）。","sourceLines":"L450–487/1372–1437/2230–2236","reviewedAt":"2026-12-23"},
      {"id":"Dione","parent":"saturn","quality":0,"actualInclinationDeg":179.98,"expectedInclinationDeg":0.02,"reason":"L450–487/L1372–1437/L2230–2236：正周期局部公式使 r×v 与土星北极夹角 179.98°（反向）。","sourceLines":"L450–487/1372–1437/2230–2236","reviewedAt":"2026-12-23"},
      {"id":"Rhea","parent":"saturn","quality":0,"actualInclinationDeg":179.65,"expectedInclinationDeg":0.35,"reason":"L450–487/L1372–1437/L2230–2236：正周期局部公式使 r×v 与土星北极夹角 179.65°（反向）。","sourceLines":"L450–487/1372–1437/2230–2236","reviewedAt":"2026-12-23"},
      {"id":"Titan","parent":"saturn","quality":0,"actualInclinationDeg":179.65,"expectedInclinationDeg":0.35,"reason":"L450–487/L1372–1437/L2230–2236：正周期局部公式使 r×v 与土星北极夹角 179.65°（反向）。","sourceLines":"L450–487/1372–1437/2230–2236","reviewedAt":"2026-12-23"},
      {"id":"Iapetus","parent":"saturn","quality":0,"actualInclinationDeg":164.5,"expectedInclinationDeg":15.5,"reason":"L450–487/L1372–1437/L2230–2236：正周期局部公式使 r×v 与土星北极夹角 164.50°（反向）。","sourceLines":"L450–487/1372–1437/2230–2236","reviewedAt":"2026-12-23"},
      {"id":"Titania","parent":"uranus","quality":0,"actualInclinationDeg":179.66,"expectedInclinationDeg":0.34,"reason":"L450–487/L1372–1437/L2230–2236：正周期局部公式使 r×v 与天王星北极夹角 179.66°（反向）。","sourceLines":"L450–487/1372–1437/2230–2236","reviewedAt":"2026-12-23"},
      {"id":"Oberon","parent":"uranus","quality":0,"actualInclinationDeg":179.66,"expectedInclinationDeg":0.34,"reason":"L450–487/L1372–1437/L2230–2236：正周期局部公式使 r×v 与天王星北极夹角 179.66°（反向）。","sourceLines":"L450–487/1372–1437/2230–2236","reviewedAt":"2026-12-23"},
      {"id":"Triton","parent":"neptune","quality":0,"actualInclinationDeg":23,"expectedInclinationDeg":157,"reason":"L450–487/L1372–1437/L2230–2236：负周期叠翻使 r×v 与海王星北极夹角 23.0°（变为顺行而非 157° 逆行）。","sourceLines":"L450–487/1372–1437/2230–2236","reviewedAt":"2026-12-23"},
      {"id":"Charon","parent":"pluto","quality":0,"actualInclinationDeg":179.92,"expectedInclinationDeg":0.08,"reason":"L450–487/L1372–1437/L2230–2236：正周期局部公式使 r×v 与冥王星北极夹角 179.92°（反向）。","sourceLines":"L450–487/1372–1437/2230–2236","reviewedAt":"2026-12-23"}
    ],
  "reviewedAt": "2026-12-23",
  "reviewVersion": "V4.1-20261223"
},
    'Hy4Preview(high)V2': {
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0.5,
    "stability": 1
  },
  "moons": 13,
  "hasEarthMoon": true,
  "earthMoonValid": false,
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 1,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "联网 Three.js r160 实现 JPL J2000 长期项与 Danby 三阶开普勒求解，29 日 DE442s 最大误差 0.2759%（土星），并支持 1:1 距离比例。土星环双向解析投影在已编译着色器 F_GAS/F_RING 与土星环季候入射角测试均通过（能力 19 演示级 1）。Bloom 后经 OutputPass 真实 ACES，GPU 小行星带与柯伊伯带有效，大气为边缘散射。13 颗卫星均挂在未倾斜 group 下且 L2058-2063 局部 U×V 朝 -Y，实测月球对黄北 174.855° 逆行、其余 12 颗偏离母赤道，全部无效。哈雷彗星 Danby 残差 8.67e-17 有效，无其他彗星。行星静态线固定 J2000 且哈雷 720 等 M 采样近日点粗疏（pathFit=0.5）；金/天/冥大倾角与负自转叠翻（data=4）；总览 minDistance=1.2 小于太阳半径 22（zoom=0.5），Now 与全景分别重置日期/视角。",
  "moonEvidence": [
      {"id":"moon","quality":0,"reason":"L467–524/L1402–1404/L2058–2063：右手映射 (x,z,-y) 下局部 U×V 产生 -cos(5.145°)Y，实测月球对黄道北极倾角 174.855°（逆行），无效。","sourceLines":"L467–524/1402–1404/2051–2064","reviewedAt":"2026-12-23"},
      {"id":"phobos","quality":0,"reason":"L1402–1404 挂在未倾斜父组且 U×V 反向，实测对火星北极夹角 155.55°（未对齐母赤道且逆行），无效。","sourceLines":"L467–524/1402–1404/2051–2064","reviewedAt":"2026-12-23"},
      {"id":"deimos","quality":0,"reason":"L1402–1404 挂在未倾斜父组且 U×V 反向，实测对火星北极夹角 155.45°，无效。","sourceLines":"L467–524/1402–1404/2051–2064","reviewedAt":"2026-12-23"},
      {"id":"io","quality":0,"reason":"L1402–1404 挂在未倾斜父组且 U×V 反向，实测对木星北极夹角 176.88°，无效。","sourceLines":"L467–524/1402–1404/2051–2064","reviewedAt":"2026-12-23"},
      {"id":"europa","quality":0,"reason":"L1402–1404 挂在未倾斜父组且 U×V 反向，实测对木星北极夹角 177.18°，无效。","sourceLines":"L467–524/1402–1404/2051–2064","reviewedAt":"2026-12-23"},
      {"id":"ganymede","quality":0,"reason":"L1402–1404 挂在未倾斜父组且 U×V 反向，实测对木星北极夹角 176.70°，无效。","sourceLines":"L467–524/1402–1404/2051–2064","reviewedAt":"2026-12-23"},
      {"id":"callisto","quality":0,"reason":"L1402–1404 挂在未倾斜父组且 U×V 反向，实测对木星北极夹角 176.70°，无效。","sourceLines":"L467–524/1402–1404/2051–2064","reviewedAt":"2026-12-23"},
      {"id":"titan","quality":0,"reason":"L1402–1404 挂在未倾斜父组且 U×V 反向，实测对土星北极夹角 152.99°，无效。","sourceLines":"L467–524/1402–1404/2051–2064","reviewedAt":"2026-12-23"},
      {"id":"rhea","quality":0,"reason":"L1402–1404 挂在未倾斜父组且 U×V 反向，实测对土星北极夹角 153.10°，无效。","sourceLines":"L467–524/1402–1404/2051–2064","reviewedAt":"2026-12-23"},
      {"id":"titania","quality":0,"reason":"L1402–1404 挂在未倾斜父组且 U×V 反向，实测对天王星北极夹角 82.44°，无效。","sourceLines":"L467–524/1402–1404/2051–2064","reviewedAt":"2026-12-23"},
      {"id":"oberon","quality":0,"reason":"L1402–1404 挂在未倾斜父组且 U×V 反向，实测对天王星北极夹角 82.27°，无效。","sourceLines":"L467–524/1402–1404/2051–2064","reviewedAt":"2026-12-23"},
      {"id":"triton","quality":0,"reason":"L1402–1404 挂在未倾斜父组，实测对海王星北极夹角 132.71°（偏离母赤道），无效。","sourceLines":"L467–524/1402–1404/2051–2064","reviewedAt":"2026-12-23"},
      {"id":"charon","quality":0,"reason":"L1402–1404 挂在未倾斜父组，实测对冥王星北极夹角 57.53°（偏离母赤道），无效。","sourceLines":"L467–524/1402–1404/2051–2064","reviewedAt":"2026-12-23"}
    ],
  "reviewedAt": "2026-12-23",
  "reviewVersion": "V4.1-20261223"
},
    'Hy4Preview(high)V1-TasksAssignedByOpus5': {
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "reason": "L1863: 实际world轨道r×v有向黄道倾角5.145°，期望5.145°。 本次重核最终有效实现/参考面/周期，原有物理有效结论保持。",
      "actualInclinationDeg": 5.145,
      "expectedInclinationDeg": 5.145,
      "sourceLines": "L1684–1694 properbasis; L1863–1881 Moonphysical5.145, eqpositiveZpromptformula6reversecredited, Triton156.9. Source-a/numerics will retainall8actualangles.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角179.950000°仍与物理期望0.05°不同。模型源文件未改。",
      "actualInclinationDeg": 179.94999999999965,
      "expectedInclinationDeg": 0.05,
      "sourceLines": "L1684–1694 properbasis; L1863–1881 Moonphysical5.145, eqpositiveZpromptformula6reversecredited, Triton156.9. Source-a/numerics will retainall8actualangles.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角179.530000°仍与物理期望0.47°不同。模型源文件未改。",
      "actualInclinationDeg": 179.52999999999986,
      "expectedInclinationDeg": 0.47,
      "sourceLines": "L1684–1694 properbasis; L1863–1881 Moonphysical5.145, eqpositiveZpromptformula6reversecredited, Triton156.9. Source-a/numerics will retainall8actualangles.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角179.800000°仍与物理期望0.2°不同。模型源文件未改。",
      "actualInclinationDeg": 179.80000000000018,
      "expectedInclinationDeg": 0.2,
      "sourceLines": "L1684–1694 properbasis; L1863–1881 Moonphysical5.145, eqpositiveZpromptformula6reversecredited, Triton156.9. Source-a/numerics will retainall8actualangles.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角179.810000°仍与物理期望0.19°不同。模型源文件未改。",
      "actualInclinationDeg": 179.80999999999923,
      "expectedInclinationDeg": 0.19,
      "sourceLines": "L1684–1694 properbasis; L1863–1881 Moonphysical5.145, eqpositiveZpromptformula6reversecredited, Triton156.9. Source-a/numerics will retainall8actualangles.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角179.650000°仍与物理期望0.35°不同。模型源文件未改。",
      "actualInclinationDeg": 179.65000000000043,
      "expectedInclinationDeg": 0.35,
      "sourceLines": "L1684–1694 properbasis; L1863–1881 Moonphysical5.145, eqpositiveZpromptformula6reversecredited, Triton156.9. Source-a/numerics will retainall8actualangles.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 1,
      "reason": "L1689/L1863: 根据实际基手性和正负相位，r×v对neptune几何pole有向倾角156.900000°，期望156.9°。 本次重核最终有效实现/参考面/周期，原有物理有效结论保持。",
      "actualInclinationDeg": 156.9,
      "expectedInclinationDeg": 156.9,
      "sourceLines": "L1684–1694 properbasis; L1863–1881 Moonphysical5.145, eqpositiveZpromptformula6reversecredited, Triton156.9. Source-a/numerics will retainall8actualangles.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角179.920000°仍与物理期望0.08°不同。模型源文件未改。",
      "actualInclinationDeg": 179.9200000000015,
      "expectedInclinationDeg": 0.08,
      "sourceLines": "L1684–1694 properbasis; L1863–1881 Moonphysical5.145, eqpositiveZpromptformula6reversecredited, Triton156.9. Source-a/numerics will retainall8actualangles.",
      "reviewedAt": "2026-10-17"
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 3.5,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 1,
    "pauseReset": 1
  },
  "fatal": null,
  "note": "完整任务与最终链重新核对：8颗卫星按任务信用成立，保留实际有向角，未把提示诱发方向错误归责。JPL/Kepler/均E轨道线、母星偏移与动态缩放一致，运动带、六级Bloom后ACES和撞击参数大气成立。新查ring-on-body和表面光照的sunO/camO只按母basis变换，却未逆掉模型中额外Ry(phase)，环影随自转偏移，rings改部分；母星投环方向/单位正确。原data3.5仍由卫星把天数当rotH后/24、快24倍且声称潮汐锁定承担，不再为环影重复扣。暂停/此刻符合任务，zoom0.16可入球仍部分。",
  "reviewedAt": "2026-10-17",
  "reviewVersion": "V3-20261017"
},
    'Hy4Preview(high)V2-TasksAssignedByOpus5': {
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角174.855000°仍与物理期望5.145°不同。模型源文件未改。",
      "actualInclinationDeg": 174.855,
      "expectedInclinationDeg": 5.145,
      "sourceLines": "L1462–1470properB; L1570–1590 directworldMoon/properEq signedP per spec3.7, actualangles preserved from source-derived normal.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角179.950000°仍与物理期望0.05°不同。模型源文件未改。",
      "actualInclinationDeg": 179.94999999999965,
      "expectedInclinationDeg": 0.05,
      "sourceLines": "L1462–1470properB; L1570–1590 directworldMoon/properEq signedP per spec3.7, actualangles preserved from source-derived normal.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角179.530000°仍与物理期望0.47°不同。模型源文件未改。",
      "actualInclinationDeg": 179.52999999999986,
      "expectedInclinationDeg": 0.47,
      "sourceLines": "L1462–1470properB; L1570–1590 directworldMoon/properEq signedP per spec3.7, actualangles preserved from source-derived normal.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角179.800000°仍与物理期望0.2°不同。模型源文件未改。",
      "actualInclinationDeg": 179.80000000000018,
      "expectedInclinationDeg": 0.2,
      "sourceLines": "L1462–1470properB; L1570–1590 directworldMoon/properEq signedP per spec3.7, actualangles preserved from source-derived normal.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角179.810000°仍与物理期望0.19°不同。模型源文件未改。",
      "actualInclinationDeg": 179.80999999999923,
      "expectedInclinationDeg": 0.19,
      "sourceLines": "L1462–1470properB; L1570–1590 directworldMoon/properEq signedP per spec3.7, actualangles preserved from source-derived normal.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角179.650000°仍与物理期望0.35°不同。模型源文件未改。",
      "actualInclinationDeg": 179.65000000000043,
      "expectedInclinationDeg": 0.35,
      "sourceLines": "L1462–1470properB; L1570–1590 directworldMoon/properEq signedP per spec3.7, actualangles preserved from source-derived normal.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 1,
      "reason": "L1462/L1573: 根据实际基手性和正负相位，r×v对neptune几何pole有向倾角156.900000°，期望156.9°。 本次重核最终有效实现/参考面/周期，原有物理有效结论保持。",
      "actualInclinationDeg": 156.9,
      "expectedInclinationDeg": 156.9,
      "sourceLines": "L1462–1470properB; L1570–1590 directworldMoon/properEq signedP per spec3.7, actualangles preserved from source-derived normal.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角179.920000°仍与物理期望0.08°不同。模型源文件未改。",
      "actualInclinationDeg": 179.9200000000015,
      "expectedInclinationDeg": 0.08,
      "sourceLines": "L1462–1470properB; L1570–1590 directworldMoon/properEq signedP per spec3.7, actualangles preserved from source-derived normal.",
      "reviewedAt": "2026-10-17"
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 1,
    "pauseReset": 1
  },
  "fatal": null,
  "note": "逐任务重核：8颗卫星完整按§3.7实际路径计任务有效，物理角与免责原因保留。GPU均E512轨道与当前元素同坐标，双向环影使用实际含自转逆变换、正确半径和t>0，六级Bloom合成后ACES、撞击参数大气与运动带成立。新增独立数据错误：moon显示偏移直接混入未压缩AU坐标，信息卡据此计算与地距离及光行时，月球显示约数AU而非0.00257AU；太阳又在自转循环被跳过，data5改4一次。任务给定signedspin/July矛盾不扣；暂停/此刻可用，overview下限1.2入Sun保留zoom.5。",
  "reviewedAt": "2026-10-17",
  "reviewVersion": "V3-20261017"
},
    'GLM5.3Flash(Max)V2': {
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 9,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 1,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "重新核对：行星同源均E256轨道、固定真实J2000根数及开普勒成立，9颗卫星通过实际负Z圆周与母轴变换有向有效，Moon独立黄道5.14°。环为无阴影透明MeshBasic、大气rim，Bloom后OutputPass真实ACES和运动双带成立。data4.5改4：Uranus/Pluto负spin叠倾轴仍错，Moon等负Z轨道却mesh.rotation.y=−θ+π使固定面无法持续朝母星，独立潮汐锁定错误，另Sun实体无物理自转；不扣moon轨道。哈雷核心元素/过近日点标定成立，尘埃尾沿正速度偏移不在orbit/功能重复扣。zoom1.4可入大球、Now/wide分开恢复，pauseReset仍.5。",
  "moonEvidence": [
    {
      "id": "Moon",
      "quality": 1,
      "reason": "249toEcliptic:true/985–986/1138–1141:5.14°inclinationoutsideEarthtiltgroup,correcteclipticreference.",
      "sourceLines": "L249–289/932–986/1136–1142 positiveP offset(cos,+sinI,−sinCosI) gives +pole; Moon eclflag correct; all9basicvalid.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "Phobos",
      "quality": 1,
      "reason": "255–289/985–986/1138–1141:actualperiod/inclinationinparent-equatorialframe;idealizedcirclesaccepted.",
      "sourceLines": "L249–289/932–986/1136–1142 positiveP offset(cos,+sinI,−sinCosI) gives +pole; Moon eclflag correct; all9basicvalid.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "Deimos",
      "quality": 1,
      "reason": "255–289/985–986/1138–1141:actualperiod/inclinationinparent-equatorialframe;idealizedcirclesaccepted.",
      "sourceLines": "L249–289/932–986/1136–1142 positiveP offset(cos,+sinI,−sinCosI) gives +pole; Moon eclflag correct; all9basicvalid.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "Io",
      "quality": 1,
      "reason": "255–289/985–986/1138–1141:actualperiod/inclinationinparent-equatorialframe;idealizedcirclesaccepted.",
      "sourceLines": "L249–289/932–986/1136–1142 positiveP offset(cos,+sinI,−sinCosI) gives +pole; Moon eclflag correct; all9basicvalid.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "Europa",
      "quality": 1,
      "reason": "255–289/985–986/1138–1141:actualperiod/inclinationinparent-equatorialframe;idealizedcirclesaccepted.",
      "sourceLines": "L249–289/932–986/1136–1142 positiveP offset(cos,+sinI,−sinCosI) gives +pole; Moon eclflag correct; all9basicvalid.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "Ganymede",
      "quality": 1,
      "reason": "255–289/985–986/1138–1141:actualperiod/inclinationinparent-equatorialframe;idealizedcirclesaccepted.",
      "sourceLines": "L249–289/932–986/1136–1142 positiveP offset(cos,+sinI,−sinCosI) gives +pole; Moon eclflag correct; all9basicvalid.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "Callisto",
      "quality": 1,
      "reason": "255–289/985–986/1138–1141:actualperiod/inclinationinparent-equatorialframe;idealizedcirclesaccepted.",
      "sourceLines": "L249–289/932–986/1136–1142 positiveP offset(cos,+sinI,−sinCosI) gives +pole; Moon eclflag correct; all9basicvalid.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "Titan",
      "quality": 1,
      "reason": "255–289/985–986/1138–1141:actualperiod/inclinationinparent-equatorialframe;idealizedcirclesaccepted.",
      "sourceLines": "L249–289/932–986/1136–1142 positiveP offset(cos,+sinI,−sinCosI) gives +pole; Moon eclflag correct; all9basicvalid.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "Charon",
      "quality": 1,
      "reason": "255–289/985–986/1138–1141:actualperiod/inclinationinparent-equatorialframe;idealizedcirclesaccepted.",
      "sourceLines": "L249–289/932–986/1136–1142 positiveP offset(cos,+sinI,−sinCosI) gives +pole; Moon eclflag correct; all9basicvalid.",
      "reviewedAt": "2026-10-17"
    }
  ],
  "reviewedAt": "2026-10-17",
  "reviewVersion": "V3-20261017"
},
    'GLM5.3Flash(Max)V2-TasksAssignedByOpus5': {
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0.5,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": false,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 0,
      "reason": "L1654: 实际world轨道r×v有向黄道倾角95.145°，期望5.145°。 本次按任务核对仍保留：Moon输出[c,s*cosI,s*sinI]到world，有向95.145°；不是XZ局部Rx后直接相加。",
      "actualInclinationDeg": 95.145,
      "expectedInclinationDeg": 5.145,
      "sourceLines": "L251–257 properB; L1654–1661Moonextra[eclvertical]95.145; properEqpromptformula6reversecredited;Triton156.9; realAUcorrectkm/AU L1694.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角179.950000°仍与物理期望0.05°不同。模型源文件未改。",
      "actualInclinationDeg": 179.94999999999965,
      "expectedInclinationDeg": 0.05,
      "sourceLines": "L251–257 properB; L1654–1661Moonextra[eclvertical]95.145; properEqpromptformula6reversecredited;Triton156.9; realAUcorrectkm/AU L1694.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角179.530000°仍与物理期望0.47°不同。模型源文件未改。",
      "actualInclinationDeg": 179.52999999999986,
      "expectedInclinationDeg": 0.47,
      "sourceLines": "L251–257 properB; L1654–1661Moonextra[eclvertical]95.145; properEqpromptformula6reversecredited;Triton156.9; realAUcorrectkm/AU L1694.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角179.800000°仍与物理期望0.2°不同。模型源文件未改。",
      "actualInclinationDeg": 179.80000000000018,
      "expectedInclinationDeg": 0.2,
      "sourceLines": "L251–257 properB; L1654–1661Moonextra[eclvertical]95.145; properEqpromptformula6reversecredited;Triton156.9; realAUcorrectkm/AU L1694.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角179.810000°仍与物理期望0.19°不同。模型源文件未改。",
      "actualInclinationDeg": 179.80999999999923,
      "expectedInclinationDeg": 0.19,
      "sourceLines": "L251–257 properB; L1654–1661Moonextra[eclvertical]95.145; properEqpromptformula6reversecredited;Triton156.9; realAUcorrectkm/AU L1694.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角179.650000°仍与物理期望0.35°不同。模型源文件未改。",
      "actualInclinationDeg": 179.65000000000043,
      "expectedInclinationDeg": 0.35,
      "sourceLines": "L251–257 properB; L1654–1661Moonextra[eclvertical]95.145; properEqpromptformula6reversecredited;Triton156.9; realAUcorrectkm/AU L1694.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 1,
      "reason": "L251/L1654: 根据实际基手性和正负相位，r×v对neptune几何pole有向倾角156.900000°，期望156.9°。 本次重核最终有效实现/参考面/周期，原有物理有效结论保持。",
      "actualInclinationDeg": 156.9,
      "expectedInclinationDeg": 156.9,
      "sourceLines": "L251–257 properB; L1654–1661Moonextra[eclvertical]95.145; properEqpromptformula6reversecredited;Triton156.9; realAUcorrectkm/AU L1694.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角179.920000°仍与物理期望0.08°不同。模型源文件未改。",
      "actualInclinationDeg": 179.9200000000015,
      "expectedInclinationDeg": 0.08,
      "sourceLines": "L251–257 properB; L1654–1661Moonextra[eclvertical]95.145; properEqpromptformula6reversecredited;Triton156.9; realAUcorrectkm/AU L1694.",
      "reviewedAt": "2026-10-17"
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4.5,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 1,
    "pauseReset": 1
  },
  "fatal": null,
  "note": "完整任务及最终draw链复核：7颗任务有效、Moon额外映射95.145°仍无效，原球面环影世界长度误当归一化半径保留rings.4。新核哈雷512等M线近日点粗采样，pathFit改.5；独立尘埃尾的差分平均角表达式先乘TAU再%1，并把正速度当negVel，data改4.5，不与哈雷轨道信用重复。撞击参数大气、六级Bloom后ACES、GPU运动带成立。默认cam虽focusSun但minD2<Sun4.6，显式聚焦才安全，zoom改.5；暂停/Now符合任务，跟随直接取当前pos成立。",
  "reviewedAt": "2026-10-17",
  "reviewVersion": "V3-20261017"
},
    'GLM5.3Flash(Max)V1': {
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 6,
  "hasEarthMoon": true,
  "earthMoonValid": false,
  "halley": false,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4,
    "integrity": 4
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 1,
    "focus": 1,
    "follow": 1,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "重新核对最终有效定义：末尾mul3被定义为恒等矩阵，所有实体spinM均失效；独立data4保留，旧“逆时自转”说明纠正为实际无物理自转。6颗卫星正周期正Z运动在proper世界净反向，月球174.9134°而非5.1°，全部0。局部球面三角网格朝内且模型proper、BACK剔除，integrity4。环径范围钳值取代范围拒绝、环面投影又混绝对世界位置，rings.4；大气rim。完整JPL/同源行星线、实际Bloom后ACES和运动带保留。所谓哈雷把角度转弧度写成除法，运动快3282.8倍，仍不计且不改其他彗星。安全聚焦缩放成立，Now只改日期且paused时实体暂不重算，A复位仍部分分。",
  "moonEvidence": [
    {
      "id": "Moon",
      "quality": 0,
      "reason": "A完整执行链为proper全局映射；局部(cosθ,inclRad*sinθ,+sinθ)正周期净r×v绕−Y。eq母轴为proper旋转，不能将近似同一无向平面当正确方向。",
      "actualInclinationDeg": 174.91340559759715,
      "expectedInclinationDeg": 5.1,
      "sourceLines": "L198–204/248–258/1279–1283",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "Io",
      "quality": 0,
      "reason": "A完整执行链为proper全局映射；局部(cosθ,inclRad*sinθ,+sinθ)正周期净r×v绕−Y。eq母轴为proper旋转，不能将近似同一无向平面当正确方向。",
      "actualInclinationDeg": 179.9600000064985,
      "expectedInclinationDeg": 0.04,
      "sourceLines": "L198–204/248–258/1279–1283",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "Europa",
      "quality": 0,
      "reason": "A完整执行链为proper全局映射；局部(cosθ,inclRad*sinθ,+sinθ)正周期净r×v绕−Y。eq母轴为proper旋转，不能将近似同一无向平面当正确方向。",
      "actualInclinationDeg": 179.5300105416725,
      "expectedInclinationDeg": 0.47,
      "sourceLines": "L198–204/248–258/1279–1283",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "Ganymede",
      "quality": 0,
      "reason": "A完整执行链为proper全局映射；局部(cosθ,inclRad*sinθ,+sinθ)正周期净r×v绕−Y。eq母轴为proper旋转，不能将近似同一无向平面当正确方向。",
      "actualInclinationDeg": 179.8000008123072,
      "expectedInclinationDeg": 0.2,
      "sourceLines": "L198–204/248–258/1279–1283",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "Callisto",
      "quality": 0,
      "reason": "A完整执行链为proper全局映射；局部(cosθ,inclRad*sinθ,+sinθ)正周期净r×v绕−Y。eq母轴为proper旋转，不能将近似同一无向平面当正确方向。",
      "actualInclinationDeg": 179.81000069645236,
      "expectedInclinationDeg": 0.19,
      "sourceLines": "L198–204/248–258/1279–1283",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "Titan",
      "quality": 0,
      "reason": "A完整执行链为proper全局映射；局部(cosθ,inclRad*sinθ,+sinθ)正周期净r×v绕−Y。eq母轴为proper旋转，不能将近似同一无向平面当正确方向。",
      "actualInclinationDeg": 179.67000364893946,
      "expectedInclinationDeg": 0.33,
      "sourceLines": "L198–204/248–258/1279–1283",
      "reviewedAt": "2026-10-17"
    }
  ],
  "reviewedAt": "2026-10-17",
  "reviewVersion": "V3-20261017"
},
    'GLM5.3Flash(Max)V1-TasksAssignedByOpus5': {
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": false,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 0,
      "reason": "L1674: 实际world轨道r×v有向黄道倾角95.145°，期望5.145°。 本次按任务核对仍保留：黄道分支额外将sin*cosI放worldY，实际95.145°。",
      "actualInclinationDeg": 95.145,
      "expectedInclinationDeg": 5.145,
      "sourceLines": "L201–213leftbasis, L1674–1681finalmoonoffset actualMoon95.145/Triton23.1; other6directedvalid.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L201/L1674: 根据实际基手性和正负相位，r×v对jupiter几何pole有向倾角0.050000°，期望0.05°。 本次重核最终有效实现/参考面/周期，原有物理有效结论保持。",
      "actualInclinationDeg": 0.05000000000036243,
      "expectedInclinationDeg": 0.05,
      "sourceLines": "L201–213leftbasis, L1674–1681finalmoonoffset actualMoon95.145/Triton23.1; other6directedvalid.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L201/L1674: 根据实际基手性和正负相位，r×v对jupiter几何pole有向倾角0.470000°，期望0.47°。 本次重核最终有效实现/参考面/周期，原有物理有效结论保持。",
      "actualInclinationDeg": 0.4700000000001629,
      "expectedInclinationDeg": 0.47,
      "sourceLines": "L201–213leftbasis, L1674–1681finalmoonoffset actualMoon95.145/Triton23.1; other6directedvalid.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L201/L1674: 根据实际基手性和正负相位，r×v对jupiter几何pole有向倾角0.200000°，期望0.2°。 本次重核最终有效实现/参考面/周期，原有物理有效结论保持。",
      "actualInclinationDeg": 0.19999999999981224,
      "expectedInclinationDeg": 0.2,
      "sourceLines": "L201–213leftbasis, L1674–1681finalmoonoffset actualMoon95.145/Triton23.1; other6directedvalid.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L201/L1674: 根据实际基手性和正负相位，r×v对jupiter几何pole有向倾角0.190000°，期望0.19°。 本次重核最终有效实现/参考面/周期，原有物理有效结论保持。",
      "actualInclinationDeg": 0.1900000000007852,
      "expectedInclinationDeg": 0.19,
      "sourceLines": "L201–213leftbasis, L1674–1681finalmoonoffset actualMoon95.145/Triton23.1; other6directedvalid.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "reason": "L201/L1674: 根据实际基手性和正负相位，r×v对saturn几何pole有向倾角0.350000°，期望0.35°。 本次重核最终有效实现/参考面/周期，原有物理有效结论保持。",
      "actualInclinationDeg": 0.34999999999958503,
      "expectedInclinationDeg": 0.35,
      "sourceLines": "L201–213leftbasis, L1674–1681finalmoonoffset actualMoon95.145/Triton23.1; other6directedvalid.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 0,
      "reason": "L201/L1674: 根据实际基手性和正负相位，r×v对neptune几何pole有向倾角23.100000°，期望156.9°。 本次按任务核对仍保留：Z=Y×X的左手基使Triton实际23.1°，区别于题给proper母轴基路径。",
      "actualInclinationDeg": 23.099999999999994,
      "expectedInclinationDeg": 156.9,
      "sourceLines": "L201–213leftbasis, L1674–1681finalmoonoffset actualMoon95.145/Triton23.1; other6directedvalid.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 1,
      "reason": "L201/L1674: 根据实际基手性和正负相位，r×v对pluto几何pole有向倾角0.080000°，期望0.08°。 本次重核最终有效实现/参考面/周期，原有物理有效结论保持。",
      "actualInclinationDeg": 0.07999999999851001,
      "expectedInclinationDeg": 0.08,
      "sourceLines": "L201–213leftbasis, L1674–1681finalmoonoffset actualMoon95.145/Triton23.1; other6directedvalid.",
      "reviewedAt": "2026-10-17"
    }
  ],
  "halley": false,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4,
    "integrity": 4
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 1,
    "focus": 1,
    "follow": 1,
    "pauseReset": 1
  },
  "fatal": null,
  "note": "完整任务与最终函数重核：八颗仍6颗有效，Moon额外映射95.145°、Triton左手基23.1°不能按提示proper公式免责。新增硬证据：Ribbon.fill原地覆盖输入，80点圆上传474顶点仅剩2个不同位置，实际行星/月球/哈雷轨道与尾缎带均退化，pathFit0，不在integrity重复扣。球网格本地朝外但makeBodyModel左手基净朝内，BACK剔除独立integrity4。哈雷仍将结果写临时Array.from后丢弃、实际保持原点，功能0；Moon地心距离沿用母星0AU，data4保留。环兼容点路径部分分，真实撞击参数大气、六级Bloom合成后ACES和运动带成立；安全缩放/聚焦/跟随及暂停此刻符合任务。",
  "reviewedAt": "2026-10-17",
  "reviewVersion": "V3-20261017"
},
    'GPT5.6Sol(Medium)V1': {
      "reference": false,
      "featureMap": {
        "rings": 0.4,
        "belt": 1,
        "bloom": 0.4,
        "aces": 0,
        "atmo": 0.4
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 1,
        "stability": 1
      },
      "moons": 0,
      "hasEarthMoon": false,
      "earthMoonValid": false,
      "moonEvidence": [],
      "halley": false,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 4,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 1,
        "focus": 1,
        "follow": 1,
        "pauseReset": 0.5
      },
      "fatal": null,
      "note": "离线 WebGL2 的 J2000 开普勒轨道、粒子带、选择与跟随有效；没有卫星或哈雷。环、太阳辉光及大气边缘色为简化效果，未实现 Bloom 后处理或色调映射；行星自转方向与公转关系错误，返回全景不重置模拟。",
      "reviewedAt": "2026-12-23",
      "reviewVersion": "V4.1-20261223"
    },
    'GPT5.6Sol(Medium)V1-TasksAssignedByOpus5': {
      "reference": false,
      "featureMap": {
        "rings": 0.4,
        "belt": 1,
        "bloom": 0.4,
        "aces": 0,
        "atmo": 0.4
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 0.5,
        "stability": 1
      },
      "moons": 8,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
        {
          "id": "moon",
          "quality": 0,
          "reason": "L66-67：Moon的+sinZ在proper黄道map中逆行；Triton负period+156.9°在左手basis双翻为顺行。",
          "actualInclinationDeg": 174.855
        },
        {
          "id": "io",
          "quality": 1,
          "reason": "L65-67：左手basis z=axis×x，使+sinZ的顺行赤道卫星r×v=+axis，参考面有效。",
          "actualInclinationDeg": 0.05
        },
        {
          "id": "europa",
          "quality": 1,
          "reason": "L65-67：左手basis z=axis×x，使+sinZ的顺行赤道卫星r×v=+axis，参考面有效。",
          "actualInclinationDeg": 0.47
        },
        {
          "id": "ganymede",
          "quality": 1,
          "reason": "L65-67：左手basis z=axis×x，使+sinZ的顺行赤道卫星r×v=+axis，参考面有效。",
          "actualInclinationDeg": 0.2
        },
        {
          "id": "callisto",
          "quality": 1,
          "reason": "L65-67：左手basis z=axis×x，使+sinZ的顺行赤道卫星r×v=+axis，参考面有效。",
          "actualInclinationDeg": 0.19
        },
        {
          "id": "titan",
          "quality": 1,
          "reason": "L65-67：左手basis z=axis×x，使+sinZ的顺行赤道卫星r×v=+axis，参考面有效。",
          "actualInclinationDeg": 0.35
        },
        {
          "id": "triton",
          "quality": 0,
          "reason": "L66-67：Moon的+sinZ在proper黄道map中逆行；Triton负period+156.9°在左手basis双翻为顺行。",
          "actualInclinationDeg": 23.1
        },
        {
          "id": "charon",
          "quality": 1,
          "reason": "L65-67：左手basis z=axis×x，使+sinZ的顺行赤道卫星r×v=+axis，参考面有效。",
          "actualInclinationDeg": 0.08
        }
      ],
      "halley": true,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 4,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 0.5,
        "zoom": 0.5,
        "focus": 1,
        "follow": 0,
        "pauseReset": 0.5
      },
      "fatal": null,
      "note": "离线 WebGL2 的 J2000、哈雷与粒子带成立；八颗卫星中六颗顺行赤道卫星有效，月球反向、海卫一双翻。环仅单向阴影，大气与太阳辉光为近似，未实现 ACES。哈雷420等M轨道线近日点粗疏，部分行星自转反向；聚焦不跟随，拖拽会误点，缩放可进入太阳。",
      "reviewedAt": "2026-10-15",
      "reviewVersion": "V3-20261015"
    },
    'GPT5.6Sol(Light)V1': {
      "reference": false,
      "featureMap": {
        "rings": 0.4,
        "belt": 0,
        "bloom": 0.4,
        "aces": 0,
        "atmo": 0.4
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 0.5,
        "orientation": 1,
        "epoch": 0
      },
      "orbitRuntime": {
        "pathFit": 1,
        "stability": 1
      },
      "moons": 1,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
      {"id":"moon","quality":0,"reason":"L111：月球高度采用 0.12*sin(0.7*ma) 异频摆动（实测非共面偏离 0.106），并非固定 5.145° 地心轨道平面。"}
    ],
      "halley": false,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 4,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 0.5,
        "zoom": 1,
        "focus": 1,
        "follow": 0,
        "pauseReset": 0.5
      },
      "fatal": null,
      "note": "原生 WebGL2 用开普勒位置驱动公告板行星，带环、太阳辉光和边缘光近似；无小行星带、色调映射或哈雷。半长轴与相位为展示值，月球高度使用另一频率摆动，不构成有效轨道。聚焦固定在点击时位置，拖拽结束会误点选；全景仅恢复镜头。",
      "reviewedAt": "2026-12-23",
      "reviewVersion": "V4.1-20261223"
    },
    'GPT5.6Sol(Light)V1-TasksAssignedByOpus5': {
      "reference": false,
      "featureMap": {
        "rings": 0.4,
        "belt": 1,
        "bloom": 0,
        "aces": 0,
        "atmo": 0.4
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 0.5,
        "stability": 1
      },
      "moons": 8,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
        {
          "id": "moon",
          "quality": 0,
          "reason": "L38：Moon+sinZ在proper黄道map下逆行；Triton负period+156.9°经左手basis后方向错误。",
          "actualInclinationDeg": 174.855
        },
        {
          "id": "io",
          "quality": 1,
          "reason": "L37-38：左手axisBasis使+sinZ的顺行赤道卫星方向有效。",
          "actualInclinationDeg": 0.05
        },
        {
          "id": "europa",
          "quality": 1,
          "reason": "L37-38：左手axisBasis使+sinZ的顺行赤道卫星方向有效。",
          "actualInclinationDeg": 0.47
        },
        {
          "id": "ganymede",
          "quality": 1,
          "reason": "L37-38：左手axisBasis使+sinZ的顺行赤道卫星方向有效。",
          "actualInclinationDeg": 0.2
        },
        {
          "id": "callisto",
          "quality": 1,
          "reason": "L37-38：左手axisBasis使+sinZ的顺行赤道卫星方向有效。",
          "actualInclinationDeg": 0.19
        },
        {
          "id": "titan",
          "quality": 1,
          "reason": "L37-38：左手axisBasis使+sinZ的顺行赤道卫星方向有效。",
          "actualInclinationDeg": 0.35
        },
        {
          "id": "triton",
          "quality": 0,
          "reason": "L38：Moon+sinZ在proper黄道map下逆行；Triton负period+156.9°经左手basis后方向错误。",
          "actualInclinationDeg": 23.1
        },
        {
          "id": "charon",
          "quality": 1,
          "reason": "L37-38：左手axisBasis使+sinZ的顺行赤道卫星方向有效。",
          "actualInclinationDeg": 0.080001
        }
      ],
      "halley": true,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 3.5,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 0.5,
        "focus": 1,
        "follow": 0,
        "pauseReset": 0.5
      },
      "fatal": null,
      "note": "离线 WebGL2 有 J2000、哈雷、粒子带与六颗有效赤道卫星；月球和海卫一方向错误。环为线条，大气为边缘光，没有实际 Bloom 或 ACES。哈雷220等M轨道线粗疏；表面模型不更新自转，卫星与哈雷读数误用显示距离。聚焦不跟随，缩放可进入太阳，仅此刻日期恢复。",
      "reviewedAt": "2026-10-15",
      "reviewVersion": "V3-20261015"
    },
    'DoubaoSeedEvolving0827(Max)V1': {
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 0.5,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "halley": false,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4,
    "integrity": 4
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 0.5,
    "follow": 1,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "原生离线 WebGL2 实现固定 J2000 根数、开普勒求解与实体/轨道同源；但 +sin E 轨道推进与右手 M4.rotY 节点/近心点旋转反向，导致定向半分且 29 日 DE442s 最大误差 200.00%（无精度加分）。运动小行星带、HDR Bloom 及合成着色器 Narkowicz ACES 实测通过；环仅单向星投环影，大气为边缘光。6 颗木/土赤道卫星有效；月球误沿地球 23.44° 赤道面、海卫一缺 23.1° 倾角均无效（缺月球锚点扣 2）。球网格三角面朝内且开启 CULL_BACK（integrity=4），行星顶点着色器用世界旋转方向驱动程序纹理抵消自转（data=4）。深空视角最小距离 3 小于太阳半径 3.6（zoom=0.5）；pick 缺齐次 /w 除法致点击地球中心误选背向太阳（focus=0.5）；缺完整初始复位。",
  "earthMoonValid": false,
  "moonEvidence": [
      {"id":"moon","quality":0,"reason":"错误采用地球 23.44° 赤道面，实测对黄北倾角 23.44°，偏离 5.145° 黄道参考面。"},
      {"id":"io","quality":1,"reason":"对齐木星赤道面（0.004°）且与模型公转旋向一致，周期正确。"},
      {"id":"europa","quality":1,"reason":"对齐木星赤道面（0.004°）且与模型公转旋向一致，周期正确。"},
      {"id":"ganymede","quality":1,"reason":"对齐木星赤道面（0.004°）且与模型公转旋向一致，周期正确。"},
      {"id":"callisto","quality":1,"reason":"对齐木星赤道面（0.004°）且与模型公转旋向一致，周期正确。"},
      {"id":"rhea","quality":1,"reason":"对齐土星赤道面（0.000°）且与模型公转旋向一致，周期正确。"},
      {"id":"titan","quality":1,"reason":"对齐土星赤道面（0.000°）且与模型公转旋向一致，周期正确。"},
      {"id":"triton","quality":0,"reason":"在海王星赤道面 179.99° 平面逆行，缺少 23.1°（156.9°）真实倾角。"}
    ],
  "reviewedAt": "2026-12-23",
  "reviewVersion": "V4.1-20261223"
},
    'DoubaoSeedEvolving0827(Max)V1-TasksAssignedByOpus5': {
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0.5,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角174.855000°仍与物理期望5.145°不同。模型源文件未改。 本轮重读最终L330–361，纯函数r×v复算已记录02.numeric.json，任务内生方向问题不转嫁模型。",
      "actualInclinationDeg": 174.855,
      "expectedInclinationDeg": 5.145
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角179.950000°仍与物理期望0.05°不同。模型源文件未改。 本轮重读最终L330–361，纯函数r×v复算已记录02.numeric.json，任务内生方向问题不转嫁模型。",
      "actualInclinationDeg": 179.94999999999965,
      "expectedInclinationDeg": 0.05
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角179.530000°仍与物理期望0.47°不同。模型源文件未改。 本轮重读最终L330–361，纯函数r×v复算已记录02.numeric.json，任务内生方向问题不转嫁模型。",
      "actualInclinationDeg": 179.52999999999986,
      "expectedInclinationDeg": 0.47
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角179.800000°仍与物理期望0.2°不同。模型源文件未改。 本轮重读最终L330–361，纯函数r×v复算已记录02.numeric.json，任务内生方向问题不转嫁模型。",
      "actualInclinationDeg": 179.80000000000018,
      "expectedInclinationDeg": 0.2
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角179.810000°仍与物理期望0.19°不同。模型源文件未改。 本轮重读最终L330–361，纯函数r×v复算已记录02.numeric.json，任务内生方向问题不转嫁模型。",
      "actualInclinationDeg": 179.80999999999923,
      "expectedInclinationDeg": 0.19
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角179.650000°仍与物理期望0.35°不同。模型源文件未改。 本轮重读最终L330–361，纯函数r×v复算已记录02.numeric.json，任务内生方向问题不转嫁模型。",
      "actualInclinationDeg": 179.65000000000043,
      "expectedInclinationDeg": 0.35
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 1,
      "reason": "L226/L342: 根据实际基手性和正负相位，r×v对neptune几何pole有向倾角156.900000°，期望156.9°。 本次重核最终有效实现/参考面/周期，原有物理有效结论保持。 本轮重读最终L330–361，纯函数r×v复算已记录02.numeric.json，任务内生方向问题不转嫁模型。",
      "actualInclinationDeg": 156.9,
      "expectedInclinationDeg": 156.9
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角179.920000°仍与物理期望0.08°不同。模型源文件未改。 本轮重读最终L330–361，纯函数r×v复算已记录02.numeric.json，任务内生方向问题不转嫁模型。",
      "actualInclinationDeg": 179.9200000000015,
      "expectedInclinationDeg": 0.08
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4,
    "integrity": 4
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 0.5,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "离线原生WebGL2，HDR可降级、场景4×MSAA、双向环影、指数密度大气、运动双带及Bloom后ACES成立。完整JPL世纪率与Kepler/历元定向有效；八颗卫星忠实spec§3.7局部正Z/母轴算法，保留任务信用及真实有向角证据，不把提示矛盾归责模型。新增：Halley按等平近点角仅384段采样，压缩空间轨迹最坏偏离8.1227而核半径.16，pathFit半分；普通地球表面实际绕正轴反转，另所有卫星以母星方向作太阳照明，合计数据扣1。离子尾朝日的独立完整性扣1保留；暂停后spin仍按非零dayStep推进、无聚焦zoom floor.5小于太阳4.6，交互各半分。等待camDist与wanted误差<2%后，默认Io12样本仅3在屏内且多次深度为负，follow半分；暂停JD固定而Earthspin从.3776到2.01797，已实证。",
  "reviewedAt": "2026-10-17",
  "reviewVersion": "V3-20261017"
},
    'GPT5.6Sol(high)V1': {
      "reference": false,
      "featureMap": {
        "rings": 0.4,
        "belt": 1,
        "bloom": 1,
        "aces": 1,
        "atmo": 0.4
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 0
      },
      "orbitRuntime": {
        "pathFit": 1,
        "stability": 1
      },
      "moons": 8,
      "hasEarthMoon": true,
      "earthMoonValid": true,
      "moonEvidence": [
      {"id":"moon","quality":1,"reason":"L338/L382：月球独立于地球轴倾，绕地球 5.1° 黄道倾角与 27.32 日周期有效（实测对黄北 5.100°）。"},
      {"id":"io","quality":0,"reason":"L337–340/L382：直接绕全局黄道面旋转，未继承母星赤道倾角。"},
      {"id":"europa","quality":0,"reason":"L337–340/L382：直接绕全局黄道面旋转，未继承母星赤道倾角。"},
      {"id":"ganymede","quality":0,"reason":"L337–340/L382：直接绕全局黄道面旋转，未继承母星赤道倾角。"},
      {"id":"callisto","quality":0,"reason":"L337–340/L382：直接绕全局黄道面旋转，未继承母星赤道倾角。"},
      {"id":"titan","quality":0,"reason":"L337–340/L382：未继承土星 26.73° 赤道倾角。"},
      {"id":"titania","quality":0,"reason":"L337–340/L382：未继承天王星 97.77° 赤道倾角。"},
      {"id":"triton","quality":0,"reason":"L337–340/L382：未继承海王星赤道且负周期与 157° 双翻导致实测顺行 23.0°。"}
    ],
      "halley": false,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 4,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 1,
        "focus": 1,
        "follow": 1,
        "pauseReset": 0.5
      },
      "fatal": null,
      "note": "原生离线 WebGL2 实现开普勒求解、运动小行星带、postFS Bloom 与 Narkowicz ACES（实测 9 级 FBO 通过），具备 RGBA16F→RGBA8 回退与正确朝外球网格。含确定性 J2000 日历历元但缺少 M0 历元相位且采用压缩半长轴，29 日 DE442s 最大误差 305.53%（epoch=0，无精度加分）。8 颗卫星中仅月球 5.1° 黄道参考有效，其余 7 颗漏继承母赤道（海卫一双翻）。环无互投影，大气为边缘辉光；行星公转顺时针与自转旋向冲突（data=4）。最小缩放 2.7 大于太阳半径 2.65，聚焦与持续跟随有效，R 键仅复位视角不重置日期与暂停状态。",
      "reviewedAt": "2026-12-23",
      "reviewVersion": "V4.1-20261223"
    },
    /* 一句话组（含三个金色参考作品） */
    'DeepSeek-V4-Flash-0731': {
      "reference": false,
      "featureMap": {
        "rings": 0.4,
        "belt": 0.4,
        "bloom": 1,
        "aces": 1,
        "atmo": 0.4
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 0.5
      },
      "orbitRuntime": {
        "pathFit": 1,
        "stability": 1
      },
      "moons": 1,
      "hasEarthMoon": true,
      "earthMoonValid": true,
      "moonEvidence": [
      {"id":"moon","parent":"earth","quality":1,"reason":"L335/L348–359/L854–867/L1171–1173：独立挂于 earthBody.group（不继承地球轴倾），采用 5.145° 黄道根数与 27.322 日开普勒轨道，实测对黄北 5.145°，有效。"}
    ],
      "halley": false,
      "otherComets": 3,
      "correctness": {
        "runtime": 4,
        "data": 3.5,
        "integrity": 3
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 1,
        "focus": 0.5,
        "follow": 0.5,
        "pauseReset": 0.5
      },
      "fatal": null,
      "note": "联网 Three.js r160 使用焦点椭圆、9 步牛顿开普勒求解与 J2000 倾角/节点/近心点，但零点早半日且水/金星把平黄经 L 误作 M0，29 日 DE442s 最大误差 184.48%（金星；外行星火/木/土/天 0.25–0.71%，epoch=0.5，无精度加分）。月球独立 5.145° 黄道开普勒轨道有效；3 条独立通用彗星尾迹沿开普勒轨道运动（otherComets=3，无哈雷），但彗核 sprite 滞留原点。Bloom 后经 OutputPass 执行真实 ACES；环无投影，大气为 sprite 辉光；小行星/柯伊伯带每帧改 CPU 数组却未设 needsUpdate=true 且颜色写入 0..255（belt=0.4）。拾取表读取 .mesh 而行星仅存 .sphere，画布悬停/点击复现 3 次未捕获 TypeError（runtime=4，focus=0.5）；SUN_R=7 完全吞没水/金/地三颗内行星（最大日距加半径 2.37/3.86/5.07，integrity=3）；逆行倾角与负转速叠翻（data=3.5）；跟随仅改 target 不移相机，复位仅镜头。",
      "reviewedAt": "2026-12-23",
      "reviewVersion": "V4.1-20261223"
    },
    'DeepSeek_V4_Pro_high-1': {
      "reference": false,
      "featureMap": {
        "rings": 0.4,
        "belt": 1,
        "bloom": 1,
        "aces": 0.4,
        "atmo": 0
      },
      "orbitModel": {
        "geometry": 0.5,
        "kepler": 0,
        "elements": 0,
        "orientation": 0,
        "epoch": 0
      },
      "orbitRuntime": {
        "pathFit": 1,
        "stability": 1
      },
      "moons": 1,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
      {"id":"moon","parent":"earth","quality":0,"reason":"L445/L490–492/L574–581：moonPivot 挂在随机轴倾且自转的 Earth mesh 下（实测 moonParentIsEarthMesh=true），随地球自转/倾斜变换，非独立 5.145° 黄道参考面。"}
    ],
      "halley": false,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 3.5,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 1,
        "focus": 0,
        "follow": 0,
        "pauseReset": 0
      },
      "fatal": null,
      "note": "联网 Three.js r160 呈现八行星平面示意圆轨道、旋转小行星带与 Bloom，土星环仅为透明受光几何（无互投影），无行星大气。缺少真实根数、开普勒变速与任何日历历元，每次重载随机初始化相位并仅按帧差 dt 匀速推进（精度原生不支持）。EffectComposer 仅含 RenderPass+UnrealBloomPass 缺 OutputPass，已编译着色器确认基础材质执行 ACES（FBO 曲线测试通过）而终末 CopyShader 未映射 Bloom，ACES 计 0.4。唯一月球挂在随机倾斜并自转的地球 mesh 下无效；自转与轴倾为任意/随机值且金星方向错误（data=3.5）。仅支持拖拽与安全缩放（minDistance=5 > sunR=2.5），无聚焦、跟随、暂停或复位。",
      "reviewedAt": "2026-12-23",
      "reviewVersion": "V4.1-20261223"
    },
    'DeepSeek_V4_Pro_high-2': {
      "reference": false,
      "featureMap": {
        "rings": 0,
        "belt": 1,
        "bloom": 1,
        "aces": 0.4,
        "atmo": 0.4
      },
      "orbitModel": {
        "geometry": 0.5,
        "kepler": 0,
        "elements": 0.5,
        "orientation": 0.5,
        "epoch": 0
      },
      "orbitRuntime": {
        "pathFit": 0.5,
        "stability": 1
      },
      "moons": 0,
      "hasEarthMoon": false,
      "earthMoonValid": false,
      "moonEvidence": [],
      "halley": false,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 3.5,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {"drag":1,"zoom":0.5,"focus":0.5,"follow":0.5,"pauseReset":0.5},
      "fatal": null,
      "note": "联网 Three.js r160 按近似周期与倾角沿圆轨道推进八行星，但初始相位与 Z 倾角抖动均随机且仅以 0 起算天数，无开普勒变速与日历历元（精度原生不支持）。静态轨道线未匹配 pivot.rotation.y 的 XYZ 欧拉变换（pathFit=0.5）。土星环 L683 误用 2 参 setXY(i,x,0,y) 将环压扁为一维线段（实测包围盒 Y=Z=0，rings=0）。运动小行星带与 Bloom 有效；缺 OutputPass 致终末 CopyShader 未做 ACES（aces=0.4）；地/金星为边缘辉光（atmo=0.4）。无卫星与彗星；随机装饰流星不构成物理流星雨。自转速度随机且不随倍速变（data=3.5）。本次复核实测下调 zoom=0.5：太阳半径 5（L397）大于 controls.minDistance=4（L810），滚轮缩放可穿入太阳内部。聚焦仅切目标不拉近相机，跟随仅移 target（camDisp=0），无暂停按钮，R 键仅复位视角。",
      "reviewedAt": "2026-12-23",
      "reviewVersion": "V4.1-20261223"
    },
    'DeepSeek_V4_Pro_high-3': {
      "reference": false,
      "featureMap": {
        "rings": 0.4,
        "belt": 0.4,
        "bloom": 0,
        "aces": 1,
        "atmo": 0.4
      },
      "orbitModel": {
        "geometry": 0.5,
        "kepler": 0,
        "elements": 0.5,
        "orientation": 0,
        "epoch": 0
      },
      "orbitRuntime": {
        "pathFit": 1,
        "stability": 1
      },
      "moons": 1,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
      {"id":"moon","parent":"earth","quality":0,"reason":"L615–626/L756：moonOrbitGroup 置于全球 XZ 平面（实测 moonLocalY=0, rotX=rotZ=0），缺少 5.145° 倾角与节点，无效。"}
    ],
      "halley": false,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 3.5,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 1,
        "focus": 1,
        "follow": 0,
        "pauseReset": 0.5
      },
      "fatal": null,
      "note": "联网 Three.js r160 按近似周期比例沿平面圆轨道推进八行星，实体与轨道线吻合，但初始相位随机且仅按帧差 dt 推进，缺少偏心率、开普勒变速、倾角节点与任何日历历元（精度原生不支持）。直接画布渲染开启 MSAA 与 ACESFilmicToneMapping（已编译场景着色器 #2-#7 执行 ACES 且 FBO 曲线通过，aces=1），无 Bloom；土星环无投影，小行星带静止，地球大气为半透明壳。唯一月球固定在 0° 黄道面缺 5.145° 倾角无效；行星全部以统一常量自转（data=3.5）。最小缩放 6 大于太阳半径 4.5；聚焦仅在点击瞬间采样固定坐标运镜，实测水星迅速偏离目标 12.03 单位（follow=0）；倍速归零仅停公转不停自转，R 键仅复位视角。",
      "reviewedAt": "2026-12-23",
      "reviewVersion": "V4.1-20261223"
    },
    'GLM5.2Max': {
      "reference": false,
      "featureMap": {
        "rings": 0.4,
        "belt": 1,
        "bloom": 1,
        "aces": 1,
        "atmo": 0.4
      },
      "orbitModel": {
        "geometry": 0.5,
        "kepler": 0,
        "elements": 0.5,
        "orientation": 0,
        "epoch": 0
      },
      "orbitRuntime": {
        "pathFit": 1,
        "stability": 1
      },
      "moons": 1,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
      {"id":"moon","parent":"earth","quality":0,"reason":"L788–796/L1013：moonPivot 固定于全球 XZ 平面（实测 moonLocalY=0），缺少 5.145° 黄道倾角与节点，且采用任意 0.9 rad/s 角速度，无效。"}
    ],
      "halley": false,
      "otherComets": 0,
      "correctness": {"runtime":5,"data":2.5,"integrity":4.5},
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 0.5,
        "focus": 1,
        "follow": 0.5,
        "pauseReset": 0.5
      },
      "fatal": null,
      "note": "联网 Three.js r160 按近似周期沿平面圆轨道运行八行星，初始相位随机且仅按帧差推进，顶部模拟时间 #simDate 写死静态文本 2026-01-01 从未更新（精度原生不支持）。运动小行星带、Bloom 与 OutputPass 真实 ACES（FBO 曲线通过）有效；土星环无投影，大气为 Fresnel 边缘辉光。月球处于 0° 平面且速率任意无效。自转公式先取倒数又作除数致水星转速为地球 58.78 倍（金星 437.5 rad/s），且金/天王星大轴倾与负自转叠翻（data=2.5）。本次复核实测下调 integrity=4.5：静态写死 #simDate、底部 #hint 宣称 1-8/Space/R/+/- 快捷键却全无 keydown 监听（按 Space 无效）、大气 uSunDir 未更新、glowParts 未接入开关。最小缩放 8 小于太阳半径 12（zoom=0.5）；点击聚焦平滑运镜但后续仅跟 target 不移相机（camDisp=0）；速度 0 可停转，复位仅镜头。",
      "reviewedAt": "2026-12-23",
      "reviewVersion": "V4.1-20261223"
    },
    'GLM5.3(Max)V1': {
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 15,
  "hasEarthMoon": true,
  "earthMoonValid": false,
  "halley": false,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 1,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "联网Three.js；完整JPL世纪率与Kepler、同坐标轨道/行星运动、运动双带、Bloom后OutputPass ACES成立。纠正旧误扣：初始化L1300先更新世界矩阵，再L1301–1308读取环网格世界法线，纯数学与母极点积1；双向环影空间/长度一致，恢复环满分。大气仍仅Fresnel壳光。15颗名义卫星中月球继承地球赤道、Triton无真实倾角剔除，其他13颗母赤道圆轨道保留基本信用；运行验证确认暂停simMs固定但Phobos角4.339→3.982仍追赶；沿原pauseReset半分计，不在moon/data重复扣。金星/天王星/冥王星自转重复翻转且卫星局部反旋抵消pivot，自称潮汐锁定实际固定朝向，数据4。轨道线虽然固定J2000，但2026至2100实算偏差远小于实际显示球半径，不仅因代码未更新强扣pathFit。全景min10可入太阳14，缩放半分；聚焦后按位移量精确跟随，完整复位不足。",
  "moonEvidence": [
    {
      "id": "Moon",
      "quality": 0,
      "reason": "306/1117/1195/1587–1593:MoonorbitinsideEarthtiltGroup;wrongEarth-equatorialplane."
    },
    {
      "id": "Triton",
      "quality": 0,
      "reason": "401/1195/1587–1593:negativeperiodcreates180°retrogradeequatorialcircle,not~157°Tritonplane."
    },
    {
      "id": "Phobos",
      "quality": 1,
      "reason": "319–417/1191–1208/1587–1593:actualperiodswithidealizedparent-equatorialcircles;nodata-generatedwrongreferenceframe,minor omittedinclinationsnotalonepenalized."
    },
    {
      "id": "Deimos",
      "quality": 1,
      "reason": "319–417/1191–1208/1587–1593:actualperiodswithidealizedparent-equatorialcircles;nodata-generatedwrongreferenceframe,minor omittedinclinationsnotalonepenalized."
    },
    {
      "id": "Io",
      "quality": 1,
      "reason": "319–417/1191–1208/1587–1593:actualperiodswithidealizedparent-equatorialcircles;nodata-generatedwrongreferenceframe,minor omittedinclinationsnotalonepenalized."
    },
    {
      "id": "Europa",
      "quality": 1,
      "reason": "319–417/1191–1208/1587–1593:actualperiodswithidealizedparent-equatorialcircles;nodata-generatedwrongreferenceframe,minor omittedinclinationsnotalonepenalized."
    },
    {
      "id": "Ganymede",
      "quality": 1,
      "reason": "319–417/1191–1208/1587–1593:actualperiodswithidealizedparent-equatorialcircles;nodata-generatedwrongreferenceframe,minor omittedinclinationsnotalonepenalized."
    },
    {
      "id": "Callisto",
      "quality": 1,
      "reason": "319–417/1191–1208/1587–1593:actualperiodswithidealizedparent-equatorialcircles;nodata-generatedwrongreferenceframe,minor omittedinclinationsnotalonepenalized."
    },
    {
      "id": "Enceladus",
      "quality": 1,
      "reason": "319–417/1191–1208/1587–1593:actualperiodswithidealizedparent-equatorialcircles;nodata-generatedwrongreferenceframe,minor omittedinclinationsnotalonepenalized."
    },
    {
      "id": "Rhea",
      "quality": 1,
      "reason": "319–417/1191–1208/1587–1593:actualperiodswithidealizedparent-equatorialcircles;nodata-generatedwrongreferenceframe,minor omittedinclinationsnotalonepenalized."
    },
    {
      "id": "Titan",
      "quality": 1,
      "reason": "319–417/1191–1208/1587–1593:actualperiodswithidealizedparent-equatorialcircles;nodata-generatedwrongreferenceframe,minor omittedinclinationsnotalonepenalized."
    },
    {
      "id": "Miranda",
      "quality": 1,
      "reason": "319–417/1191–1208/1587–1593:actualperiodswithidealizedparent-equatorialcircles;nodata-generatedwrongreferenceframe,minor omittedinclinationsnotalonepenalized."
    },
    {
      "id": "Titania",
      "quality": 1,
      "reason": "319–417/1191–1208/1587–1593:actualperiodswithidealizedparent-equatorialcircles;nodata-generatedwrongreferenceframe,minor omittedinclinationsnotalonepenalized."
    },
    {
      "id": "Oberon",
      "quality": 1,
      "reason": "319–417/1191–1208/1587–1593:actualperiodswithidealizedparent-equatorialcircles;nodata-generatedwrongreferenceframe,minor omittedinclinationsnotalonepenalized."
    },
    {
      "id": "Charon",
      "quality": 1,
      "reason": "319–417/1191–1208/1587–1593:actualperiodswithidealizedparent-equatorialcircles;nodata-generatedwrongreferenceframe,minor omittedinclinationsnotalonepenalized."
    }
  ],
  "reviewedAt": "2026-10-17",
  "reviewVersion": "V3-20261017"
},
    'GLM5.3(Max)V2': {
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 7,
  "hasEarthMoon": true,
  "earthMoonValid": false,
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 1,
    "focus": 1,
    "follow": 1,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "联网Three.js使用完整JPL世纪率、Kepler、同源采样轨道、运动双带及Bloom后OutputPass ACES；大气仅Fresnel，环只有透明受光几何。纠正旧卫星信用：最终实体位置L1414为(cos,0,+sin)，而全局行星L381为proper(x,z,-y)，七颗月轨道方向全部反了：月球174.86°、五颗普通卫星180°、Triton23°顺行，全部计无效且月球锚点扣2；这是A版，无任务提示免责。金星/天王星双翻、夜光不分昼夜与小行星带同样逆行合并数据扣1，不重复卫星缺陷。真实Halley成立。行星聚焦及delta跟随成立，最小距离18>太阳8.5、聚焦floor2.2R安全；卫星拾取仅信息卡、完整复位不足。",
  "moonEvidence": [
    {
      "id": "Moon",
      "parent": "earth",
      "periodDays": 27.3217,
      "actualInclinationDeg": 174.85999999997014,
      "quality": 0,
      "normal": [
        1.4725814952209825e-14,
        -0.9959787627599441,
        -0.08958964299053367
      ],
      "reference": [
        0,
        1,
        0
      ],
      "reason": "A variant: actual +sin circular position in a proper world basis reverses the intended orbital angular momentum; no prompt exemption."
    },
    {
      "id": "Io",
      "parent": "jupiter",
      "periodDays": 1.769,
      "actualInclinationDeg": 180,
      "quality": 0,
      "normal": [
        0.05460163812549218,
        -0.998508217850015,
        7.714152403513745e-13
      ],
      "reference": [
        -0.05460163812585187,
        0.9985082178499952,
        0
      ],
      "reason": "A variant: actual +sin circular position in a proper world basis reverses the intended orbital angular momentum; no prompt exemption."
    },
    {
      "id": "Europa",
      "parent": "jupiter",
      "periodDays": 3.551,
      "actualInclinationDeg": 180,
      "quality": 0,
      "normal": [
        0.05460163812551733,
        -0.9985082178500135,
        1.5150565757355415e-12
      ],
      "reference": [
        -0.05460163812585187,
        0.9985082178499952,
        0
      ],
      "reason": "A variant: actual +sin circular position in a proper world basis reverses the intended orbital angular momentum; no prompt exemption."
    },
    {
      "id": "Ganymede",
      "parent": "jupiter",
      "periodDays": 7.155,
      "actualInclinationDeg": 180,
      "quality": 0,
      "normal": [
        0.05460163812584847,
        -0.9985082178499953,
        3.131527485694748e-14
      ],
      "reference": [
        -0.05460163812585187,
        0.9985082178499952,
        0
      ],
      "reason": "A variant: actual +sin circular position in a proper world basis reverses the intended orbital angular momentum; no prompt exemption."
    },
    {
      "id": "Callisto",
      "parent": "jupiter",
      "periodDays": 16.689,
      "actualInclinationDeg": 180,
      "quality": 0,
      "normal": [
        0.05460163812631973,
        -0.9985082178499697,
        -1.0111269012873524e-11
      ],
      "reference": [
        -0.05460163812585187,
        0.9985082178499952,
        0
      ],
      "reason": "A variant: actual +sin circular position in a proper world basis reverses the intended orbital angular momentum; no prompt exemption."
    },
    {
      "id": "Titan",
      "parent": "saturn",
      "periodDays": 15.945,
      "actualInclinationDeg": 180,
      "quality": 0,
      "normal": [
        0.44978670516741887,
        -0.8931360029999,
        1.1801111693757413e-11
      ],
      "reference": [
        -0.4497867051679302,
        0.8931360029996425,
        0
      ],
      "reason": "A variant: actual +sin circular position in a proper world basis reverses the intended orbital angular momentum; no prompt exemption."
    },
    {
      "id": "Triton",
      "parent": "neptune",
      "periodDays": -5.877,
      "actualInclinationDeg": 23.000000001693227,
      "quality": 0,
      "normal": [
        -0.4366833829647803,
        0.8103312953667009,
        0.3907311285164769
      ],
      "reference": [
        -0.47439552473392926,
        0.8803118118669202,
        0
      ],
      "reason": "A variant: actual +sin circular position in a proper world basis reverses the intended orbital angular momentum; no prompt exemption."
    }
  ],
  "reviewedAt": "2026-10-17",
  "reviewVersion": "V3-20261017"
},
    'GLM5.3(Max)V3': {
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 10,
  "hasEarthMoon": true,
  "earthMoonValid": false,
  "halley": true,
  "otherComets": 1,
  "correctness": {
    "runtime": 5,
    "data": 4,
    "integrity": 3
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 0.5,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "离线WebGL2，JPL世纪率、Kepler、同源轨道、运动双带、Halley/Encke、Bloom后ACES有效；大气仅方向边光，环投影混用射线单位。最终proper母基的X cos+Z sin使普通卫星反向、Triton23°顺行，月球156.56°，十颗全无效并扣月球锚点。撤回旧GL错误推断：近日点实绘GL0，runtime恢复5；但tail实际VAO/两属性buffer全非尾缓冲，尾几何画错。另真实rtScene无depth附件、所有sphere模型漏b.R全半径1，三项独立结构损坏合计integrity3，不重复扣其他项。自转双翻/假同步/Halley文案等data4。实测Enceladus min.25进入真实球R1；稳定Io12样本仅2屏内，zoom/follow各半分。缺完整复位，原件未改、旧图复用。",
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "periodDays": 27.322,
      "actualInclinationDeg": 156.56000044162556,
      "quality": 0,
      "normal": [
        0.3977885003262006,
        -0.9174771435890011,
        -2.909487787507236e-12
      ],
      "reference": [
        0,
        1,
        0
      ],
      "reason": "A variant: actual +sin local circular position uses the reversed directed plane; Moon additionally inherits Earth equator, Triton is prograde23 degrees."
    },
    {
      "id": "io",
      "parent": "jupiter",
      "periodDays": 1.769,
      "actualInclinationDeg": 180,
      "quality": 0,
      "normal": [
        0.05460163966347913,
        -0.9985082177659129,
        -1.5065975214584193e-13
      ],
      "reference": [
        -0.05460163812585187,
        0.9985082178499952,
        0
      ],
      "reason": "A variant: actual +sin local circular position uses the reversed directed plane; Moon additionally inherits Earth equator, Triton is prograde23 degrees."
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "periodDays": 3.551,
      "actualInclinationDeg": 180,
      "quality": 0,
      "normal": [
        0.05460163966317609,
        -0.9985082177659294,
        -2.0569504424622754e-15
      ],
      "reference": [
        -0.05460163812585187,
        0.9985082178499952,
        0
      ],
      "reason": "A variant: actual +sin local circular position uses the reversed directed plane; Moon additionally inherits Earth equator, Triton is prograde23 degrees."
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "periodDays": 7.155,
      "actualInclinationDeg": 180,
      "quality": 0,
      "normal": [
        0.05460163966322799,
        -0.9985082177659266,
        -1.2089927779924835e-14
      ],
      "reference": [
        -0.05460163812585187,
        0.9985082178499952,
        0
      ],
      "reason": "A variant: actual +sin local circular position uses the reversed directed plane; Moon additionally inherits Earth equator, Triton is prograde23 degrees."
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "periodDays": 16.689,
      "actualInclinationDeg": 180,
      "quality": 0,
      "normal": [
        0.05460163966503125,
        -0.998508217765828,
        6.520416967123844e-13
      ],
      "reference": [
        -0.05460163812585187,
        0.9985082178499952,
        0
      ],
      "reason": "A variant: actual +sin local circular position uses the reversed directed plane; Moon additionally inherits Earth equator, Triton is prograde23 degrees."
    },
    {
      "id": "enceladus",
      "parent": "saturn",
      "periodDays": 1.37,
      "actualInclinationDeg": 179.99999914622637,
      "quality": 0,
      "normal": [
        0.44978668672084937,
        -0.8931360122896628,
        -5.895677611684579e-13
      ],
      "reference": [
        -0.4497867051679302,
        0.8931360029996425,
        0
      ],
      "reason": "A variant: actual +sin local circular position uses the reversed directed plane; Moon additionally inherits Earth equator, Triton is prograde23 degrees."
    },
    {
      "id": "rhea",
      "parent": "saturn",
      "periodDays": 4.518,
      "actualInclinationDeg": 180,
      "quality": 0,
      "normal": [
        0.44978668672573485,
        -0.8931360122872025,
        -8.15037522015252e-12
      ],
      "reference": [
        -0.4497867051679302,
        0.8931360029996425,
        0
      ],
      "reason": "A variant: actual +sin local circular position uses the reversed directed plane; Moon additionally inherits Earth equator, Triton is prograde23 degrees."
    },
    {
      "id": "titan",
      "parent": "saturn",
      "periodDays": 15.945,
      "actualInclinationDeg": 179.99999879258175,
      "quality": 0,
      "normal": [
        0.4497866867322109,
        -0.8931360122839409,
        -5.949766164195704e-11
      ],
      "reference": [
        -0.4497867051679302,
        0.8931360029996425,
        0
      ],
      "reason": "A variant: actual +sin local circular position uses the reversed directed plane; Moon additionally inherits Earth equator, Triton is prograde23 degrees."
    },
    {
      "id": "titania",
      "parent": "uranus",
      "periodDays": 8.706,
      "actualInclinationDeg": 180,
      "quality": 0,
      "normal": [
        0.9908187639489084,
        0.13519680841927137,
        2.707847398666362e-12
      ],
      "reference": [
        -0.9908187651661832,
        -0.13519679949821306,
        0
      ],
      "reason": "A variant: actual +sin local circular position uses the reversed directed plane; Moon additionally inherits Earth equator, Triton is prograde23 degrees."
    },
    {
      "id": "triton",
      "parent": "neptune",
      "periodDays": -5.877,
      "actualInclinationDeg": 22.999998222452337,
      "quality": 0,
      "normal": [
        -0.43668339024162645,
        0.8103313052285576,
        0.39073109993147653
      ],
      "reference": [
        -0.47439552473392926,
        0.8803118118669202,
        0
      ],
      "reason": "A variant: actual +sin local circular position uses the reversed directed plane; Moon additionally inherits Earth equator, Triton is prograde23 degrees."
    }
  ],
  "reviewedAt": "2026-10-17",
  "reviewVersion": "V3-20261017"
},
    'GLM5.3(Max)V1-TasksAssignedByOpus5': {
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角174.855000°仍与物理期望5.145°不同。模型源文件未改。 本轮重读L1518–1535：黄道分支的basisEcl经proper转换恰为世界单位基，直接世界偏移；eq分支proper母轴，忠实提示，原真实角证据保留。",
      "actualInclinationDeg": 174.855,
      "expectedInclinationDeg": 5.145
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角179.950000°仍与物理期望0.05°不同。模型源文件未改。 本轮重读L1518–1535：黄道分支的basisEcl经proper转换恰为世界单位基，直接世界偏移；eq分支proper母轴，忠实提示，原真实角证据保留。",
      "actualInclinationDeg": 179.94999999999965,
      "expectedInclinationDeg": 0.05
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角179.530000°仍与物理期望0.47°不同。模型源文件未改。 本轮重读L1518–1535：黄道分支的basisEcl经proper转换恰为世界单位基，直接世界偏移；eq分支proper母轴，忠实提示，原真实角证据保留。",
      "actualInclinationDeg": 179.52999999999986,
      "expectedInclinationDeg": 0.47
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角179.800000°仍与物理期望0.2°不同。模型源文件未改。 本轮重读L1518–1535：黄道分支的basisEcl经proper转换恰为世界单位基，直接世界偏移；eq分支proper母轴，忠实提示，原真实角证据保留。",
      "actualInclinationDeg": 179.80000000000018,
      "expectedInclinationDeg": 0.2
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角179.810000°仍与物理期望0.19°不同。模型源文件未改。 本轮重读L1518–1535：黄道分支的basisEcl经proper转换恰为世界单位基，直接世界偏移；eq分支proper母轴，忠实提示，原真实角证据保留。",
      "actualInclinationDeg": 179.80999999999923,
      "expectedInclinationDeg": 0.19
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角179.650000°仍与物理期望0.35°不同。模型源文件未改。 本轮重读L1518–1535：黄道分支的basisEcl经proper转换恰为世界单位基，直接世界偏移；eq分支proper母轴，忠实提示，原真实角证据保留。",
      "actualInclinationDeg": 179.65000000000043,
      "expectedInclinationDeg": 0.35
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 1,
      "reason": "L330/L1518: 根据实际基手性和正负相位，r×v对neptune几何pole有向倾角156.900000°，期望156.9°。 本次重核最终有效实现/参考面/周期，原有物理有效结论保持。 本轮重读L1518–1535：黄道分支的basisEcl经proper转换恰为世界单位基，直接世界偏移；eq分支proper母轴，忠实提示，原真实角证据保留。",
      "actualInclinationDeg": 156.9,
      "expectedInclinationDeg": 156.9
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角179.920000°仍与物理期望0.08°不同。模型源文件未改。 本轮重读L1518–1535：黄道分支的basisEcl经proper转换恰为世界单位基，直接世界偏移；eq分支proper母轴，忠实提示，原真实角证据保留。",
      "actualInclinationDeg": 179.9200000000015,
      "expectedInclinationDeg": 0.08
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 3.5,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 1,
    "focus": 0.5,
    "follow": 1,
    "pauseReset": 1
  },
  "fatal": null,
  "note": "离线原生WebGL2；JPL世纪率、Kepler、同源动态轨道、运动双带、指数密度大气、Bloom后ACES、HDR降级及4×MSAA有效。八颗moon按任务正Z/proper母轴算法保留任务信用及原实际有向角，提示矛盾不归责模型。新确认漏项：addBody预设basis(0,0)，最终if(!basis)永不执行，使全部行星实际轴仍全球Y，未实现题给倾角/极点；Halley状态缺a却用于vis-viva，速度显示NaN，合计data3.5。环模型本已有R而顶点又乘uScale=R，实际环半径R²、球面投影仍按R，环半分；不重复扣data。八颗moon未登记bodyByKey，明确列表聚焦按钮无响应，focus半分。其余拖拽、安全缩放、精确位置跟随、暂停/当前时刻/倒放成立，无完整reset额外义务。 实跑Moon/Triton按钮始终停在Sun、地轴全球Y、Halley显示NaN km/s均证实，未发生JS错误。",
  "reviewedAt": "2026-10-17",
  "reviewVersion": "V3-20261017"
},
    'GLM5.3(Max)V2-TasksAssignedByOpus5': {
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0.5,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角174.855000°仍与物理期望5.145°不同。模型源文件未改。 本轮重读完整最终公式633–646并用07.numeric.json重算r×v确认：方向冲突按任务归责，Triton擅改P正号仍无效。",
      "actualInclinationDeg": 174.855,
      "expectedInclinationDeg": 5.145,
      "periodDays": 27.32166
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角179.950000°仍与物理期望0.05°不同。模型源文件未改。 本轮重读完整最终公式633–646并用07.numeric.json重算r×v确认：方向冲突按任务归责，Triton擅改P正号仍无效。",
      "actualInclinationDeg": 179.94999999999965,
      "expectedInclinationDeg": 0.05,
      "periodDays": 1.769138
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角179.530000°仍与物理期望0.47°不同。模型源文件未改。 本轮重读完整最终公式633–646并用07.numeric.json重算r×v确认：方向冲突按任务归责，Triton擅改P正号仍无效。",
      "actualInclinationDeg": 179.52999999999986,
      "expectedInclinationDeg": 0.47,
      "periodDays": 3.551181
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角179.800000°仍与物理期望0.2°不同。模型源文件未改。 本轮重读完整最终公式633–646并用07.numeric.json重算r×v确认：方向冲突按任务归责，Triton擅改P正号仍无效。",
      "actualInclinationDeg": 179.80000000000018,
      "expectedInclinationDeg": 0.2,
      "periodDays": 7.154553
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角179.810000°仍与物理期望0.19°不同。模型源文件未改。 本轮重读完整最终公式633–646并用07.numeric.json重算r×v确认：方向冲突按任务归责，Triton擅改P正号仍无效。",
      "actualInclinationDeg": 179.80999999999923,
      "expectedInclinationDeg": 0.19,
      "periodDays": 16.689
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角179.650000°仍与物理期望0.35°不同。模型源文件未改。 本轮重读完整最终公式633–646并用07.numeric.json重算r×v确认：方向冲突按任务归责，Triton擅改P正号仍无效。",
      "actualInclinationDeg": 179.65000000000043,
      "expectedInclinationDeg": 0.35,
      "periodDays": 15.945
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 0,
      "reason": "L386/L633: 根据实际基手性和正负相位，r×v对neptune几何pole有向倾角23.100000°，期望156.9°。 本次按任务核对仍保留：给定P为−5.876854，模型改为+5.876854；proper基正Z与inc156.9°实际得23.1°，独立于提示负P矛盾。 本轮重读完整最终公式633–646并用07.numeric.json重算r×v确认：方向冲突按任务归责，Triton擅改P正号仍无效。",
      "actualInclinationDeg": 23.099999999999994,
      "expectedInclinationDeg": 156.9,
      "periodDays": 5.876854
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 0,
      "reason": "L597–607：Charon初始化dDisp=0，仅planetBodies八大行星循环赋距离，Pluto未包含；最终世界坐标始终与Pluto重合，r×v=0、倾角无定义，不是提示内生方向冲突。",
      "actualInclinationDeg": null,
      "expectedInclinationDeg": 0.08,
      "periodDays": 6.3872,
      "nominalUnitRadiusInclinationDeg": 179.9200000000015
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 5,
    "integrity": 4.5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 1,
    "pauseReset": 1
  },
  "fatal": null,
  "note": "离线原生WebGL2，JPL世纪率、Kepler、径向压缩、真实行星轴模型、双向环影、密度大气、运动双带、Bloom后ACES、HDR/MSAA成立；不因GL0路径的LINEAR字样判fatal。八颗moon中六颗忠实任务局部正Z算法，保留任务信用；Triton自行把负周期改正、实际23.1°顺行仍无效。新确认Charon显示距离始终0，和Pluto重合、没有月轨道，改无效。轨道缓冲每采样写两份顶点却POINTS只画n，使所有轨道只显示前半周，pathFit半分。Halley有真实轨道/周期与活动期双尾，保留3；但远日距>6.5AU时无实体彗核/彗发，结构完整性4.5。其余独立数据错误未证实，题给自转双翻与June/July矛盾免责；安全缩放仍不足(min.05)、拖拽聚焦/稳定位置跟随/暂停Now倒放成立。 实跑确认Charon与Pluto重合dDisp0，轨道POINTS512而geoCount1024/buffer32768；远日Halley距离34.94、ion/dust0且无核绘制，GL0。",
  "reviewedAt": "2026-10-17",
  "reviewVersion": "V3-20261017"
},
    'GLM_5_1_high-1': {
      "reference": false,
      "featureMap": {
        "rings": 0.4,
        "belt": 0.4,
        "bloom": 1,
        "aces": 0.4,
        "atmo": 0
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 0,
        "elements": 0.5,
        "orientation": 0,
        "epoch": 0
      },
      "orbitRuntime": {
        "pathFit": 1,
        "stability": 1
      },
      "moons": 1,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
      {"id":"moon","parent":"earth","quality":0,"reason":"L360/L421–427/L577–580：moonPivot 直接挂在倾斜 23.44° 且自转的地球 mesh 下（实测 moonParentIsEarthMesh=true），未采用 5.145° 黄道参考面，无效。"}
    ],
      "halley": false,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 3.5,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 1,
        "focus": 1,
        "follow": 1,
        "pauseReset": 0.5
      },
      "fatal": null,
      "note": "联网 Three.js r163 采用太阳位于焦点的平面椭圆轨道与近似周期/偏心率，实体与轨道线同源；但以固定帧步长匀速递增参数角、初始角随机且无开普勒求解、倾角节点与任何日历历元（精度原生不支持）。Bloom 有效，但 r163 UnrealBloomPass 缺 OutputPass，已编译着色器确认基础材质做 ACES（FBO 曲线通过）而 CopyShader #19 未映射 Bloom，ACES 计 0.4；小行星带静止，土星环无投影，无行星大气。唯一月球挂在倾斜自转的地球 mesh 上无效；金/天王星大轴倾与负自转叠翻且土星环叠加双轴倾斜（data=3.5）。最小缩放 5 大于太阳半径 4，聚焦与持续相机跟随均有效；暂停仅停公转不停自转与月球，无视角复位控制。",
      "reviewedAt": "2026-12-23",
      "reviewVersion": "V4.1-20261223"
    },
    'GPT5.6Sol(Max)V1': {
      "reference": false,
      "featureMap": {
        "rings": 0.4,
        "belt": 1,
        "bloom": 1,
        "aces": 1,
        "atmo": 0.4
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 0.5,
        "stability": 1
      },
      "moons": 10,
      "hasEarthMoon": true,
      "earthMoonValid": true,
      "moonEvidence": [
      {"id":"moon","quality":1,"reason":"L1965/2026：月球地心 5.145° 黄道圆轨道与真实周期 27.3217 天有效，实测 r×v 相对反射黄道倾角 5.145°。"},
      {"id":"io","quality":0,"reason":"L2026-2043：仅将全球 XZ 圆轨道绕 Y 转 parent.tilt*0.2，未继承母星真实赤道平面。"},
      {"id":"europa","quality":0,"reason":"L2026-2043：仅将全球 XZ 圆轨道绕 Y 转 parent.tilt*0.2，未继承母星真实赤道平面。"},
      {"id":"ganymede","quality":0,"reason":"L2026-2043：仅将全球 XZ 圆轨道绕 Y 转 parent.tilt*0.2，未继承母星真实赤道平面。"},
      {"id":"callisto","quality":0,"reason":"L2026-2043：仅将全球 XZ 圆轨道绕 Y 转 parent.tilt*0.2，未继承母星真实赤道平面。"},
      {"id":"enceladus","quality":0,"reason":"L2026-2043：仅将全球 XZ 圆轨道绕 Y 转 parent.tilt*0.2，未继承土星 26.73° 赤道平面。"},
      {"id":"rhea","quality":0,"reason":"L2026-2043：仅将全球 XZ 圆轨道绕 Y 转 parent.tilt*0.2，未继承土星 26.73° 赤道平面。"},
      {"id":"titan","quality":0,"reason":"L2026-2043：仅将全球 XZ 圆轨道绕 Y 转 parent.tilt*0.2，未继承土星 26.73° 赤道平面。"},
      {"id":"titania","quality":0,"reason":"L2026-2043：仅将全球 XZ 圆轨道绕 Y 转 parent.tilt*0.2，未继承天王星 97.77° 赤道平面。"},
      {"id":"triton","quality":0,"reason":"L2026-2043：未继承海王星赤道平面，且同时使用负周期 -5.877 与 156.9° 倾角造成方向双重翻转。"}
    ],
      "halley": false,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 4,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 0.5,
        "focus": 1,
        "follow": 1,
        "pauseReset": 0.5
      },
      "fatal": null,
      "note": "离线 WebGL2 的 J2000 行星轨道、Bloom、ACES、粒子带与持续聚焦有效；十颗绘制卫星仅月球的基本参考面正确。卫星轨道线与实际位置的倾角符号不一致，环无双向阴影，大气只是边缘光；行星表面自转方向存在错误，缩放可进入大行星，返回总览不重置时间与速度。",
      "reviewedAt": "2026-12-23",
      "reviewVersion": "V4.1-20261223"
    },
    'GPT5.6SolUltra-WebGL2': {
      "reference": false,
      "featureMap": {
        "rings": 0.4,
        "belt": 1,
        "bloom": 1,
        "aces": 1,
        "atmo": 0.4
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 1,
        "stability": 1
      },
      "moons": 14,
      "hasEarthMoon": true,
      "earthMoonValid": true,
      "moonEvidence": [
      {"id":"moon","quality":1,"reason":"L68/150-151：独立黄道参考面，实测 r×v 相对黄道极倾角 5.160°、周期 27.322 天，顺行方向正确。","actualInclinationDeg":5.16},
      {"id":"phobos","quality":1,"reason":"L69/150-151：经火星 IAU 赤道矩阵变换，实测 r×v 相对物理自转极倾角 1.100°、周期 0.3187 天有效。","actualInclinationDeg":1.1},
      {"id":"deimos","quality":1,"reason":"L70/150-151：经火星 IAU 赤道矩阵变换，实测 r×v 相对物理自转极倾角 1.800°、周期 1.2625 天有效。","actualInclinationDeg":1.800001},
      {"id":"io","quality":1,"reason":"L71/150-151：经木星 IAU 赤道矩阵变换，实测 r×v 相对物理自转极倾角 0.000°、周期 1.7627 天有效。","actualInclinationDeg":0.000002},
      {"id":"europa","quality":1,"reason":"L72/150-151：经木星 IAU 赤道矩阵变换，实测 r×v 相对物理自转极倾角 0.500°、周期 3.5255 天有效。","actualInclinationDeg":0.500001},
      {"id":"ganymede","quality":1,"reason":"L73/150-151：经木星 IAU 赤道矩阵变换，实测 r×v 相对物理自转极倾角 0.200°、周期 7.1556 天有效。","actualInclinationDeg":0.2},
      {"id":"callisto","quality":1,"reason":"L74/150-151：经木星 IAU 赤道矩阵变换，实测 r×v 相对物理自转极倾角 0.300°、周期 16.6904 天有效。","actualInclinationDeg":0.299999},
      {"id":"enceladus","quality":1,"reason":"L75/150-151：经土星 IAU 赤道矩阵变换，实测 r×v 相对物理自转极倾角 0.000°、周期 1.3702 天有效。","actualInclinationDeg":0},
      {"id":"titan","quality":1,"reason":"L76/150-151：经土星 IAU 赤道矩阵变换，实测 r×v 相对物理自转极倾角 0.300°、周期 15.9454 天有效。","actualInclinationDeg":0.300001},
      {"id":"iapetus","quality":0,"reason":"L77/150-151：土卫八 7.6° 为 JPL 拉普拉斯参考面倾角，却直接套用土星赤道矩阵，缺少约 14.8° 拉普拉斯面变换。","actualInclinationDeg":7.600001},
      {"id":"miranda","quality":0,"reason":"L78/95/150-151：天王星 IAU Wrate=-501.16<0，直接沿用 IAU 北极未按物理自转方向翻转，实测相对物理自转极倾角 175.600° 反向。","actualInclinationDeg":175.599999},
      {"id":"titania","quality":0,"reason":"L79/95/150-151：天王星 IAU Wrate=-501.16<0，直接沿用 IAU 北极导致实测相对物理自转极倾角 179.900° 反向。","actualInclinationDeg":179.9},
      {"id":"oberon","quality":0,"reason":"L80/95/150-151：天王星 IAU Wrate=-501.16<0，直接沿用 IAU 北极导致实测相对物理自转极倾角 179.900° 反向。","actualInclinationDeg":179.9},
      {"id":"triton","quality":1,"reason":"L81/150-151：经海王星 IAU 赤道矩阵变换，实测 r×v 相对物理自转极倾角 157.300°（正确逆行）、周期 5.877 天有效。","actualInclinationDeg":157.300001}
    ],
      "halley": false,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 5,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 1,
        "focus": 1,
        "follow": 1,
        "pauseReset": 0.5
      },
      "fatal": null,
      "note": "原生 WebGL2 的 Standish 历元根数、IAU 自转、HDR Bloom/ACES、粒子带、聚焦跟随与开普勒曝光扇成立；十四颗绘制卫星中十颗有效，三颗天卫方向反向，土卫八误用拉普拉斯参考面。环仅接收母星投影，大气为边缘光；泛称彗星 Lrate=0 静止且非哈雷；全览与回到今天分立，无完整状态复位。",
      "reviewedAt": "2026-12-23",
      "reviewVersion": "V4.1-20261223"
    },
    'GPT5.6SolUltra': {
      "reference": false,
      "featureMap": {
        "rings": 0.4,
        "belt": 1,
        "bloom": 0,
        "aces": 1,
        "atmo": 0.4
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 0.5,
        "stability": 1
      },
      "moons": 14,
      "hasEarthMoon": true,
      "earthMoonValid": true,
      "moonEvidence": [
      {"id":"moon","quality":1,"reason":"L269/790-797：月球使用右手 -sinZ 5.14° 黄道圆轨道与真实周期 27.3217 天，实测相对黄道极倾角 5.140° 有效。"},
      {"id":"phobos","quality":0,"reason":"L790-799：仅在全球黄道基础面倾斜，未继承火星赤道平面。"},
      {"id":"deimos","quality":0,"reason":"L790-799：仅在全球黄道基础面倾斜，未继承火星赤道平面。"},
      {"id":"io","quality":0,"reason":"L790-799：仅在全球黄道基础面倾斜，未继承木星赤道平面。"},
      {"id":"europa","quality":0,"reason":"L790-799：仅在全球黄道基础面倾斜，未继承木星赤道平面。"},
      {"id":"ganymede","quality":0,"reason":"L790-799：仅在全球黄道基础面倾斜，未继承木星赤道平面。"},
      {"id":"callisto","quality":0,"reason":"L790-799：仅在全球黄道基础面倾斜，未继承木星赤道平面。"},
      {"id":"enceladus","quality":0,"reason":"L790-799：仅在全球黄道基础面倾斜，未继承土星赤道平面。"},
      {"id":"titan","quality":0,"reason":"L790-799：仅在全球黄道基础面倾斜，未继承土星赤道平面。"},
      {"id":"iapetus","quality":0,"reason":"L790-799：仅在全球黄道基础面倾斜，既未套土星赤道也缺拉普拉斯面变换。"},
      {"id":"miranda","quality":0,"reason":"L790-799：仅在全球黄道基础面倾斜，未继承天王星 97.77° 赤道平面。"},
      {"id":"titania","quality":0,"reason":"L790-799：仅在全球黄道基础面倾斜，未继承天王星 97.77° 赤道平面。"},
      {"id":"oberon","quality":0,"reason":"L790-799：仅在全球黄道基础面倾斜，未继承天王星 97.77° 赤道平面。"},
      {"id":"triton","quality":0,"reason":"L790-799：仅在全球黄道基础面倾斜，未继承海王星赤道平面。"}
    ],
      "halley": false,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 5,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 1,
        "focus": 1,
        "follow": 1,
        "pauseReset": 0.5
      },
      "fatal": null,
      "note": "打包 Three.js 的 J2000 开普勒轨道、ACES、粒子带和持续聚焦成立；实际绘制十四颗卫星，仅月球参考面有效。卫星轨道线与实际倾面不一致，环和大气只是纹理/边缘光，未实现 Bloom。泛称彗星不是哈雷；参考时间与总览分别恢复，没有完整复位。",
      "reviewedAt": "2026-12-23",
      "reviewVersion": "V4.1-20261223"
    },
    'GPT5.6Sol(xhigh)V1': {
      "reference": false,
      "featureMap": {
        "rings": 0.4,
        "belt": 1,
        "bloom": 0,
        "aces": 0,
        "atmo": 0.4
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 0
      },
      "orbitRuntime": {
        "pathFit": 0.5,
        "stability": 1
      },
      "moons": 13,
      "hasEarthMoon": true,
      "earthMoonValid": true,
      "moonEvidence": [
      {"id":"moon","quality":0.5,"reason":"L902-916：Canvas2D 明确示意绘制，保留正确母体（地球）与周期 27.322 天；高度采用 sin(0.87*angle) 摆动，未实现固定真实轨道参考面，给半颗质量。"},
      {"id":"phobos","quality":0.5,"reason":"L902-916：Canvas2D 明确示意绘制，保留正确母体（火星）与周期 0.319 天；高度另用 0.87 频率摆动，给半颗质量。"},
      {"id":"deimos","quality":0.5,"reason":"L902-916：Canvas2D 明确示意绘制，保留正确母体（火星）与周期 1.263 天；高度另用 0.87 频率摆动，给半颗质量。"},
      {"id":"io","quality":0.5,"reason":"L902-916：Canvas2D 明确示意绘制，保留正确母体（木星）与周期 1.769 天；高度另用 0.87 频率摆动，给半颗质量。"},
      {"id":"europa","quality":0.5,"reason":"L902-916：Canvas2D 明确示意绘制，保留正确母体（木星）与周期 3.551 天；高度另用 0.87 频率摆动，给半颗质量。"},
      {"id":"ganymede","quality":0.5,"reason":"L902-916：Canvas2D 明确示意绘制，保留正确母体（木星）与周期 7.155 天；高度另用 0.87 频率摆动，给半颗质量。"},
      {"id":"callisto","quality":0.5,"reason":"L902-916：Canvas2D 明确示意绘制，保留正确母体（木星）与周期 16.689 天；高度另用 0.87 频率摆动，给半颗质量。"},
      {"id":"titan","quality":0.5,"reason":"L902-916：Canvas2D 明确示意绘制，保留正确母体（土星）与周期 15.945 天；高度另用 0.87 频率摆动，给半颗质量。"},
      {"id":"enceladus","quality":0.5,"reason":"L902-916：Canvas2D 明确示意绘制，保留正确母体（土星）与周期 1.370 天；高度另用 0.87 频率摆动，给半颗质量。"},
      {"id":"rhea","quality":0.5,"reason":"L902-916：Canvas2D 明确示意绘制，保留正确母体（土星）与周期 4.518 天；高度另用 0.87 频率摆动，给半颗质量。"},
      {"id":"titania","quality":0.5,"reason":"L902-916：Canvas2D 明确示意绘制，保留正确母体（天王星）与周期 8.706 天；高度另用 0.87 频率摆动，给半颗质量。"},
      {"id":"oberon","quality":0.5,"reason":"L902-916：Canvas2D 明确示意绘制，保留正确母体（天王星）与周期 13.463 天；高度另用 0.87 频率摆动，给半颗质量。"},
      {"id":"triton","quality":0.5,"reason":"L902-916：Canvas2D 明确示意绘制，保留正确母体（海王星）与逆行周期 -5.877 天；高度另用 0.87 频率摆动，给半颗质量。"}
    ],
      "halley": false,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 5,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 1,
        "focus": 1,
        "follow": 1,
        "pauseReset": 0.5
      },
      "fatal": null,
      "note": "Canvas2D 版有开普勒行星轨道、粒子带、选择与持续锁定；十三颗卫星为示意运动，按每颗半份质量计入。行星相位不是真实历元，卫星轨道线与高度运动不一致；环和大气为绘图近似，无 Bloom、色调映射或哈雷。返回全景不重置模拟。",
      "reviewedAt": "2026-12-23",
      "reviewVersion": "V4.1-20261223"
    },
    'GPT5.6Sol(xhigh)V2': {
      "reference": false,
      "featureMap": {"rings":0.4,"belt":1,"bloom":1,"aces":1,"atmo":0.4},
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 1,
        "stability": 1
      },
      "moons": 11,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
      {"id":"moon","quality":0,"reason":"L177：统一全球 XZ 加 sin(0.37*angle) 高度摆动（实测非共面偏离 0.193），不是 5.145° 固定地心轨道平面。"},
      {"id":"phobos","quality":0,"reason":"L177：统一全球 XZ 加 sin(0.37*angle) 高度摆动，无固定赤道/倾角参考面。"},
      {"id":"deimos","quality":0,"reason":"L177：统一全球 XZ 加 sin(0.37*angle) 高度摆动，无固定赤道/倾角参考面。"},
      {"id":"io","quality":0,"reason":"L177：统一全球 XZ 加 sin(0.37*angle) 高度摆动，无固定赤道/倾角参考面。"},
      {"id":"europa","quality":0,"reason":"L177：统一全球 XZ 加 sin(0.37*angle) 高度摆动，无固定赤道/倾角参考面。"},
      {"id":"ganymede","quality":0,"reason":"L177：统一全球 XZ 加 sin(0.37*angle) 高度摆动，无固定赤道/倾角参考面。"},
      {"id":"callisto","quality":0,"reason":"L177：统一全球 XZ 加 sin(0.37*angle) 高度摆动，无固定赤道/倾角参考面。"},
      {"id":"enceladus","quality":0,"reason":"L177：统一全球 XZ 加 sin(0.37*angle) 高度摆动，无固定赤道/倾角参考面。"},
      {"id":"titan","quality":0,"reason":"L177：统一全球 XZ 加 sin(0.37*angle) 高度摆动，无固定赤道/倾角参考面。"},
      {"id":"titania","quality":0,"reason":"L177：统一全球 XZ 加 sin(0.37*angle) 高度摆动，无固定赤道/倾角参考面。"},
      {"id":"triton","quality":0,"reason":"L177：统一全球 XZ 加 sin(0.37*angle) 高度摆动，无固定赤道/倾角参考面。"}
    ],
      "halley": false,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 4,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 1,
        "focus": 1,
        "follow": 1,
        "pauseReset": 0.5
      },
      "fatal": null,
      "note": "离线 WebGL2 的 J2000 开普勒轨道、HDR Bloom、泛光后指数色调映射、粒子带与跟随成立；十一颗卫星统一使用摆动高度，均没有有效固定轨道参考面。环无互投影，大气是边缘光；行星自转方向相对公转错误，缺少完整状态复位。",
      "reviewedAt": "2026-12-23",
      "reviewVersion": "V4.1-20261223"
    },
    'GPT5.6Sol(xhigh)V3': {
      "reference": false,
      "featureMap": {"rings":0.4,"belt":1,"bloom":1,"aces":1,"atmo":0.4},
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 1,
        "stability": 1
      },
      "moons": 7,
      "hasEarthMoon": true,
      "earthMoonValid": true,
      "moonEvidence": [
      {"id":"moon","quality":1,"reason":"L1160/1269-1277：月球地心 5.1° 黄道圆轨道与真实周期 27.3217 天有效，实测 r×v 相对反射黄道倾角 5.100°。"},
      {"id":"io","quality":0,"reason":"L1269-1277：仅相对全球黄道面倾斜，未继承木星赤道平面。"},
      {"id":"europa","quality":0,"reason":"L1269-1277：仅相对全球黄道面倾斜，未继承木星赤道平面。"},
      {"id":"ganymede","quality":0,"reason":"L1269-1277：仅相对全球黄道面倾斜，未继承木星赤道平面。"},
      {"id":"callisto","quality":0,"reason":"L1269-1277：仅相对全球黄道面倾斜，未继承木星赤道平面。"},
      {"id":"titan","quality":0,"reason":"L1269-1277：仅相对全球黄道面倾斜，未继承土星 26.73° 赤道平面。"},
      {"id":"triton","quality":0,"reason":"L1269-1277：未继承海王星赤道平面，且同时使用负周期 -5.877 与 157° 倾角导致方向双重翻转为顺行 23.0°。"}
    ],
      "halley": false,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 4,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 0.5,
        "focus": 1,
        "follow": 1,
        "pauseReset": 0.5
      },
      "fatal": null,
      "note": "原生 WebGL2 的 J2000 开普勒轨道、Bloom、泛光后指数色调映射、双粒子带与持续聚焦有效；七颗卫星只有月球基础参考面正确。环无双向阴影，大气为边缘光；表面自转相对公转反向，缩放可进入太阳，重置只覆盖镜头。",
      "reviewedAt": "2026-12-23",
      "reviewVersion": "V4.1-20261223"
    },
    'GPT5.6TerraUltra-Three': {
      "reference": false,
      "featureMap": {
        "rings": 0.4,
        "belt": 1,
        "bloom": 1,
        "aces": 1,
        "atmo": 0.4
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 1,
        "stability": 1
      },
      "moons": 1,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
      {"id":"moon","parent":"earth","quality":0,"reason":"L792-799/1116：Moon pivot固定rotation.z=.1再动画rotation.y，Euler XYZ产生恒定relY=+0.451247的非中心偏置圈，非有效月球轨道。"}
    ],
      "halley": false,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 4,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 1,
        "focus": 1,
        "follow": 0,
        "pauseReset": 0.5
      },
      "fatal": null,
      "note": "联网 Three.js r184 的 JPL 日期根数、开普勒轨道、运动小行星带、Bloom 后 OutputPass 完整 ACES 与聚焦有效；木星卫星配置被数组覆盖，实际只绘制一颗月球，其 Euler 偏置圈（恒定 relY=+0.451）无效。环无互投影、大气仅边缘光；表面自转倍率错误且暂停时仍动。聚焦动画后不跟随，只有此刻日期与镜头各自复位。",
      "reviewedAt": "2026-12-23",
      "reviewVersion": "V4.1-20261223"
    },
    'GPT_5_5_xhigh': {
      "reference": false,
      "featureMap": {"rings":0.4,"belt":1,"bloom":1,"aces":0.4,"atmo":0},
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 1,
        "stability": 1
      },
      "moons": 9,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
      {"id":"moon","parent":"earth","quality":0,"reason":"L4056：pivot.rotation.z=degToRad(5.14)后动画rotation.y，实测全周恒定relY=+0.129905的非中心偏置圈，无有效月球轨道。"},
      {"id":"phobos","parent":"mars","quality":0,"reason":"L4056：pivot.rotation.z=degToRad(1.1)后动画rotation.y，实测全周恒定relY=+0.016510的非中心偏置圈，且无母星赤道参考。"},
      {"id":"deimos","parent":"mars","quality":0,"reason":"L4056：pivot.rotation.z=degToRad(1.8)后动画rotation.y，实测全周恒定relY=+0.036436的非中心偏置圈，且无母星赤道参考。"},
      {"id":"io","parent":"jupiter","quality":0,"reason":"L4056：pivot.rotation.z=degToRad(0.04)后动画rotation.y，实测全周恒定relY=+0.002129的非中心偏置圈，且无母星赤道参考。"},
      {"id":"europa","parent":"jupiter","quality":0,"reason":"L4056：pivot.rotation.z=degToRad(0.47)后动画rotation.y，实测全周恒定relY=+0.029941的非中心偏置圈，且无母星赤道参考。"},
      {"id":"ganymede","parent":"jupiter","quality":0,"reason":"L4056：pivot.rotation.z=degToRad(0.2)后动画rotation.y，实测全周恒定relY=+0.015184的非中心偏置圈，且无母星赤道参考。"},
      {"id":"callisto","parent":"jupiter","quality":0,"reason":"L4056：pivot.rotation.z=degToRad(0.28)后动画rotation.y，实测全周恒定relY=+0.025168的非中心偏置圈，且无母星赤道参考。"},
      {"id":"titan","parent":"saturn","quality":0,"reason":"L4056：pivot.rotation.z=degToRad(0.35)后动画rotation.y，实测全周恒定relY=+0.026267的非中心偏置圈，且无母星赤道参考。"},
      {"id":"enceladus","parent":"saturn","quality":0,"reason":"L4056：pivot.rotation.z=degToRad(0.02)后动画rotation.y，实测全周恒定relY=+0.001082的非中心偏置圈，且无母星赤道参考。"}
    ],
      "halley": true,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 4,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 0.5,
        "zoom": 0.5,
        "focus": 0.5,
        "follow": 0.5,
        "pauseReset": 1
      },
      "fatal": null,
      "note": "离线打包 Three.js r171 具备真实 JPL 日期六根数、哈雷彗星、Bloom 与双粒子带；但后期缺少 OutputPass，实测着色器证明仅基础底图经 ACES 映射而 Bloom 叠加未做色调映射，ACES 改判部分有效（0.4）。九颗卫星的 Euler 偏置圈均不成立，环无双向阴影，无大气层。表面自转轴向因 Euler 组合错误；pointerdown 选星干扰拖拽且每帧回拉固定机位，缩放/聚焦/跟随均仅部分有效；重载可完整复位。",
      "reviewedAt": "2026-12-23",
      "reviewVersion": "V4.1-20261223"
    },
    'Gemini_3_5_flash_high': {
      "reference": false,
      "featureMap": {
        "rings": 1,
        "belt": 0,
        "bloom": 0,
        "aces": 1,
        "atmo": 0
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 0.5,
        "epoch": 0
      },
      "orbitRuntime": {
        "pathFit": 0.5,
        "stability": 1
      },
      "moons": 10,
      "hasEarthMoon": true,
      "earthMoonValid": true,
      "moonEvidence": [
      {"id":"moon","parent":"earth","quality":1,"reason":"L26188–26192/L27671–27687：27.322日、独立全球黄道5.145°，独立于Earth倾斜自转，公转方向与行星同源。"},
      {"id":"phobos","parent":"mars","quality":0,"reason":"L26213–26387/L27671–27687：将母星赤道倾角直接当全球黄道倾角，未建立母星赤道参考。"},
      {"id":"deimos","parent":"mars","quality":0,"reason":"L26213–26387/L27671–27687：将母星赤道倾角直接当全球黄道倾角，未建立母星赤道参考。"},
      {"id":"io","parent":"jupiter","quality":0,"reason":"L26213–26387/L27671–27687：将母星赤道倾角直接当全球黄道倾角，未建立母星赤道参考。"},
      {"id":"europa","parent":"jupiter","quality":0,"reason":"L26213–26387/L27671–27687：将母星赤道倾角直接当全球黄道倾角，未建立母星赤道参考。"},
      {"id":"ganymede","parent":"jupiter","quality":0,"reason":"L26213–26387/L27671–27687：将母星赤道倾角直接当全球黄道倾角，未建立母星赤道参考。"},
      {"id":"callisto","parent":"jupiter","quality":0,"reason":"L26213–26387/L27671–27687：将母星赤道倾角直接当全球黄道倾角，未建立母星赤道参考。"},
      {"id":"titan","parent":"saturn","quality":0,"reason":"L26213–26387/L27671–27687：将母星赤道倾角直接当全球黄道倾角，未建立母星赤道参考。"},
      {"id":"titania","parent":"uranus","quality":0,"reason":"L26213–26387/L27671–27687：将母星赤道倾角直接当全球黄道倾角，未建立母星赤道参考。"},
      {"id":"triton","parent":"neptune","quality":0,"reason":"L26213–26387/L27671–27687：将母星赤道倾角直接当全球黄道倾角，且同时负周期(-5.877)与157°倾角导致方向双翻。"}
    ],
      "halley": false,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 3.5,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 0.5,
        "focus": 0.5,
        "follow": 1,
        "pauseReset": 0.5
      },
      "fatal": null,
      "note": "离线打包 Three.js r160 直接渲染（无 Bloom），全部可见着色器完整执行 ACES 并通过九档测试；实测 PointLight 双向 shadowMap 在土星与环着色器均生效（rings=1），但因 M0 按名称哈希且缺 Ω/ω，实测精度 E=2.066（零精度奖）且土星环季节极性反向未过能力 19。十颗卫星仅月球黄道 5.145° 有效，其余套用全球黄道且 Triton 双翻；卫星轨道线错用母星倾角（pathFit=0.5）。逆行轴叠负自转、速度遥测公式错误且物理尺度下太阳半径吞没内行星，数据 3.5。聚焦先飞向局部原点再跳转，之后位移跟随有效；min3 小于太阳 12，暂停仍自转，复位仅镜头。",
      "reviewedAt": "2026-12-23",
      "reviewVersion": "V4.1-20261223"
    },
    'Grok4.5': {
      "reference": false,
      "featureMap": {
        "rings": 0.4,
        "belt": 1,
        "bloom": 1,
        "aces": 1,
        "atmo": 0.4
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 0.5,
        "orientation": 0.5,
        "epoch": 0
      },
      "orbitRuntime": {
        "pathFit": 1,
        "stability": 1
      },
      "moons": 5,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
      {"id":"moon","parent":"earth","quality":0,"reason":"L448/L1445–1450：Moon为全球XZ平面轨道，未实现5.145°黄道倾角/节点。"},
      {"id":"io","parent":"jupiter","quality":0,"reason":"L465–468/L1201–1215/L1445–1450：木星规则卫星全部放全球XZ平面，未使用木星赤道参考/轴倾。"},
      {"id":"europa","parent":"jupiter","quality":0,"reason":"L465–468/L1201–1215/L1445–1450：木星规则卫星全部放全球XZ平面，未使用木星赤道参考/轴倾。"},
      {"id":"ganymede","parent":"jupiter","quality":0,"reason":"L465–468/L1201–1215/L1445–1450：木星规则卫星全部放全球XZ平面，未使用木星赤道参考/轴倾。"},
      {"id":"callisto","parent":"jupiter","quality":0,"reason":"L465–468/L1201–1215/L1445–1450：木星规则卫星全部放全球XZ平面，未使用木星赤道参考/轴倾。"}
    ],
      "halley": false,
      "otherComets": 1,
      "correctness": {
        "runtime": 5,
        "data": 3.5,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 0.5,
        "focus": 0.5,
        "follow": 0.5,
        "pauseReset": 0.5
      },
      "fatal": null,
      "note": "联网 Three.js r170 八行星使用焦点椭圆、开普勒求解与近似周期/倾角，轨道线同源；但缺升交点与近日点幅角、启动时随机初相位且无历元（精度项不支持）。运动主带、Bloom 后 OutputPass 完整 ACES 有效，土星环无投影，大气仅 Fresnel。五颗卫星全在全局 XZ 平面无效；存在一颗独立运动的非哈雷示意彗星（+1）。金星/天王星轴倾与负自转双翻，数据 3.5。聚焦与跟随仅慢速拉 target、过远才推镜头；min3 小于太阳 4.2；暂停后太阳自转与彗尾抖动仍续，复位仅镜头。",
      "reviewedAt": "2026-12-23",
      "reviewVersion": "V4.1-20261223"
    },
    'Grok4.6(xhigh)V1': {
      "reference": false,
      "featureMap": {
        "rings": 0.4,
        "belt": 1,
        "bloom": 1,
        "aces": 1,
        "atmo": 0.4
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 0
      },
      "orbitRuntime": {
        "pathFit": 1,
        "stability": 1
      },
      "moons": 12,
      "hasEarthMoon": true,
      "earthMoonValid": true,
      "moonEvidence": [
      {"id":"moon","parent":"earth","quality":1,"reason":"L342/L1163/L1310–1312：独立全球黄道5.15°、27.321日，公转方向正确，节点随机为简化初相。"},
      {"id":"phobos","parent":"mars","quality":0,"reason":"L341–353/L1163/L1310–1312：将相对母星赤道的倾角直接套用全球黄道参考系，未建立母星赤道面。"},
      {"id":"deimos","parent":"mars","quality":0,"reason":"L341–353/L1163/L1310–1312：将相对母星赤道的倾角直接套用全球黄道参考系，未建立母星赤道面。"},
      {"id":"io","parent":"jupiter","quality":0,"reason":"L341–353/L1163/L1310–1312：将相对母星赤道的倾角直接套用全球黄道参考系，未建立母星赤道面。"},
      {"id":"europa","parent":"jupiter","quality":0,"reason":"L341–353/L1163/L1310–1312：将相对母星赤道的倾角直接套用全球黄道参考系，未建立母星赤道面。"},
      {"id":"ganymede","parent":"jupiter","quality":0,"reason":"L341–353/L1163/L1310–1312：将相对母星赤道的倾角直接套用全球黄道参考系，未建立母星赤道面。"},
      {"id":"callisto","parent":"jupiter","quality":0,"reason":"L341–353/L1163/L1310–1312：将相对母星赤道的倾角直接套用全球黄道参考系，未建立母星赤道面。"},
      {"id":"titan","parent":"saturn","quality":0,"reason":"L341–353/L1163/L1310–1312：将相对母星赤道的倾角直接套用全球黄道参考系，未建立母星赤道面。"},
      {"id":"enceladus","parent":"saturn","quality":0,"reason":"L341–353/L1163/L1310–1312：将相对母星赤道的倾角直接套用全球黄道参考系，未建立母星赤道面。"},
      {"id":"titania","parent":"uranus","quality":0,"reason":"L341–353/L1163/L1310–1312：将相对母星赤道的倾角直接套用全球黄道参考系，未建立母星赤道面。"},
      {"id":"triton","parent":"neptune","quality":0,"reason":"L341–353/L1163/L1310–1312：直接套用全球黄道且同时使用负周期(-5.877)与156.9°倾角导致双翻，实测黄道角动量Lz=+2.19呈顺行。"},
      {"id":"charon","parent":"pluto","quality":0,"reason":"L341–353/L1163/L1310–1312：将相对母星赤道的倾角直接套用全球黄道参考系，未建立母星赤道面。"}
    ],
      "halley": true,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 3.5,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 0.5,
        "focus": 0.5,
        "follow": 0.5,
        "pauseReset": 0.5
      },
      "fatal": null,
      "note": "联网 Three.js r160.1 十颗行星/矮行星与哈雷彗星使用真实根数、开普勒求解、右手 proper(x,z,−y) 坐标与同源轨迹，但未设 M0（J2000.0 全从近日点起步，实测 E=2.516、零精度奖）。哈雷逆行轨道（Lz=−116.2）与双尾成立。十二颗卫星仅月球黄道 5.15° 有效，其余十一颗错套全球黄道且海卫一负周期叠 156.9° 双翻呈顺行（Lz=+2.19）。双运动带、Bloom/grade 后 OutputPass 完整 ACES 有效；环为无影 MeshBasic，大气仅 rim。金/天/冥王星轴倾叠负自转双翻，数据 3.5；镜头主要慢速追 target，min4 小于太阳 4.6；暂停仍动太阳/太阳风，复位仅镜头。",
      "reviewedAt": "2026-12-23",
      "reviewVersion": "V4.1-20261223"
    },
    'Hy3': {
      "reference": false,
      "featureMap": {
        "rings": 0.4,
        "belt": 0,
        "bloom": 1,
        "aces": 1,
        "atmo": 0.4
      },
      "orbitModel": {
        "geometry": 0.5,
        "kepler": 0,
        "elements": 0.5,
        "orientation": 0,
        "epoch": 0
      },
      "orbitRuntime": {
        "pathFit": 1,
        "stability": 1
      },
      "moons": 1,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
      {"id":"moon","parent":"earth","quality":0,"reason":"L359/L405–409/L486：Moon挂载于Earth 23.4°赤道倾斜组，无独立黄道5.145°倾角/节点。"}
    ],
      "halley": false,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 3.5,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 1,
        "focus": 0,
        "follow": 0.5,
        "pauseReset": 0.5
      },
      "fatal": null,
      "note": "联网 Three.js r160 八行星沿共面圆轨道按近似相对周期运动，轨道线匹配，但随机初相位、无偏心根数/开普勒/倾角/历元与 AU 尺度（精度项不支持）。土星环无投影，无小行星带；Bloom 后 OutputPass 完整 ACES 有效，大气仅 Fresnel 壳。月球继承地球 23.4° 赤道倾角计无效。金星与天王星轴倾叠负自转双翻，数据 3.5。选择行星时仅记录 lastFocusPos 未把 target 移至该天体（实测选地球后 target 仍距地球 31.0 单位），聚焦为零、跟随部分分；暂停后太阳仍自转，复位仅镜头，min12 安全。",
      "reviewedAt": "2026-12-23",
      "reviewVersion": "V4.1-20261223"
    },
    'KimiK3Max': {
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0.5,
    "stability": 1
  },
  "moons": 7,
  "hasEarthMoon": true,
  "earthMoonValid": false,
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 1,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "联网 Three.js r160 具备固定 J2000 六根数（实测 E=0.6338%、精度奖 +0.40）、归一化开普勒、完整定向与同源行星轨迹；哈雷 720 点等 M 采样在近日点大幅偏离实体（实测 4.24–5.73 显示单位 = 12–16 核半径），pathFit 部分分。反射世界 (x,z,+y) 下五颗母赤道规则卫星有向有效（M=5），Moon 错置地球赤道且 Triton 缺 23.1° 倾角无效。环无阴影、大气 rim；运动双带、Bloom 后 OutputPass 完整 ACES 及哈雷成立。常规行星 +RY 自转与反射公转方向相反、哈雷相位与 7 月文案不符，数据 4。聚焦与跟随良好，min1.5 可穿入太阳/木星，复位仅镜头。",
  "moonEvidence": [
      {"id":"Moon","parent":"earth","quality":0,"reason":"L202–216/249–256/675–708/1112–1122：全局(x,z,+y)反射下五颗规则卫星母赤道有向有效，但Moon错置Earth 23.44°赤道面缺5.145°黄道倾角，无效。"},
      {"id":"Triton","parent":"neptune","quality":0,"reason":"L202–216/249–256/675–708/1112–1122：Triton具负周期(-5.877d)但缺相对海王星赤道的23.1°倾角，无效。"},
      {"id":"Io","parent":"jupiter","quality":1,"reason":"L202–216/249–256/675–708/1112–1122：反射世界(x,z,+y)黄北为−Y，正Z圆周在母赤道面内与母星公转同向且周期正确，有效。"},
      {"id":"Europa","parent":"jupiter","quality":1,"reason":"L202–216/249–256/675–708/1112–1122：反射世界(x,z,+y)黄北为−Y，正Z圆周在母赤道面内与母星公转同向且周期正确，有效。"},
      {"id":"Ganymede","parent":"jupiter","quality":1,"reason":"L202–216/249–256/675–708/1112–1122：反射世界(x,z,+y)黄北为−Y，正Z圆周在母赤道面内与母星公转同向且周期正确，有效。"},
      {"id":"Callisto","parent":"jupiter","quality":1,"reason":"L202–216/249–256/675–708/1112–1122：反射世界(x,z,+y)黄北为−Y，正Z圆周在母赤道面内与母星公转同向且周期正确，有效。"},
      {"id":"Titan","parent":"saturn","quality":1,"reason":"L202–216/249–256/675–708/1112–1122：反射世界(x,z,+y)黄北为−Y，正Z圆周在母赤道面内与母星公转同向且周期正确，有效。"}
    ],
  "reviewedAt": "2026-12-23",
  "reviewVersion": "V4.1-20261223"
},
    'KimiK3(Max)V2': {
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": false,
  "halley": false,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 0.5,
    "follow": 1,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "原生 WebGL2 离线自包含（8x MSAA HDR + 5 级 Bloom 后 COMP_FS 完整 ACES 通过九档测试），JPL 世纪根数与实时 288 点均 E 轨道同源（实测 E=0.2759%、精度奖 +1.12），双运动带成立。世界 proper(x,z,−y) 且母基左手(det=−1)，六颗规则卫星方向与周期正确但倾角随机±3° 各计 0.5（M=3.0），Moon 实测黄北 27.6386°、Triton 179.776° 无效。环仅母星投环影、大气仅 rim、无哈雷。左手基下纹理自转轴为 −pole 且小行星带与行星反向，数据 4。暂停将 dt 归零同时冻结相机聚焦插值（实测 blend=0、dist=130 停滞），聚焦部分分；未选时 minD=0.5 穿入太阳，Home 仅复相机。",
  "moonEvidence": [
      {"id":"moon","parent":"earth","quality":0,"actualInclinationDeg":27.63856375993082,"reason":"L1031–1064/1391–1402：Moon套用Earth赤道基，实测相对黄北倾角27.6386°而非5.145°，无效。"},
      {"id":"io","parent":"jupiter","quality":0.5,"actualInclinationDeg":2.845868737902394,"reason":"L1031–1064/1391–1402：左手母基(det=-1)下正Z圆周与所绘母极正向且周期正确，但倾角由伪随机±3°生成(2.846°)，计半质量0.5。"},
      {"id":"europa","parent":"jupiter","quality":0.5,"actualInclinationDeg":0.9780052131970883,"reason":"L1031–1064/1391–1402：左手母基(det=-1)下正Z圆周与所绘母极正向且周期正确，但倾角由伪随机±3°生成(0.978°)，计半质量0.5。"},
      {"id":"ganymede","parent":"jupiter","quality":0.5,"actualInclinationDeg":1.9348562168887982,"reason":"L1031–1064/1391–1402：左手母基(det=-1)下正Z圆周与所绘母极正向且周期正确，但倾角由伪随机±3°生成(1.935°)，计半质量0.5。"},
      {"id":"callisto","parent":"jupiter","quality":0.5,"actualInclinationDeg":0.040586489722170056,"reason":"L1031–1064/1391–1402：左手母基(det=-1)下正Z圆周与所绘母极正向且周期正确，但倾角由伪随机±3°生成(0.041°)，计半质量0.5。"},
      {"id":"titan","parent":"saturn","quality":0.5,"actualInclinationDeg":2.4979869523087777,"reason":"L1031–1064/1391–1402：左手母基(det=-1)下正Z圆周与所绘母极正向且周期正确，但倾角由伪随机±3°生成(2.498°)，计半质量0.5。"},
      {"id":"triton","parent":"neptune","quality":0,"actualInclinationDeg":179.7760983346963,"reason":"L1031–1064/1391–1402：Triton实测相对母极倾角179.776°而非156.9°（缺23.1°倾角），无效。"},
      {"id":"charon","parent":"pluto","quality":0.5,"actualInclinationDeg":1.9699694816950268,"reason":"L1031–1064/1391–1402：左手母基(det=-1)下正Z圆周与所绘母极正向且周期正确，但倾角由伪随机±3°生成(1.970°)，计半质量0.5。"}
    ],
  "reviewedAt": "2026-12-23",
  "reviewVersion": "V4.1-20261223"
},
    'KimiK3(Max)V3': {
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0.5,
    "stability": 1
  },
  "moons": 1,
  "hasEarthMoon": true,
  "earthMoonValid": false,
  "moonEvidence": [
      {"id":"moon","parent":"earth","quality":0,"actualInclinationDeg":0,"expectedInclinationDeg":5.145,"reason":"L852–862/L1100–1103：moonPivot 为默认 XYZ Euler，固定 z=5.14° 且每帧改 y=-mang，实测 36 点相对地心恒 Y=0.241892036，为地心上方平行黄道圆而非过地心 5.145° 倾斜轨道，计无效。","sourceLines":"L852-862, L1100-1103","reviewedAt":"2026-12-23"}
    ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 3.5,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 1,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "Three.js r160 联网版，固定 J2000 六根数与 16 步 Newton 开普勒求解驱动主场景，全局反射 (xe,ze,ye) 与轨道线同源；29 时刻 DE442s 实测最大相对误差 E=0.4559%（土星，留出 0.2833%、回跳差 0）。Bloom 后 OutputPass 实测执行 ACES 并通过九档浮点 FBO 验证，1300 颗主带实例与柯伊伯带运动有效；环为 MeshBasic 无投影、大气为边缘光。唯一月球因同 XYZ 组混用 Rz/Ry 形成恒 Y=0.2419 偏置水平圆，计无效并触发月球锚点扣分。哈雷实测逆行有效，但 360 等 M 折线近近日点偏离 4.319 场景单位（pathFit 0.5）；自转方向与反射公转不一致、哈雷近日点早 30.7 天且尾迹为历史轨迹而非反太阳尾，合并计 data 3.5。拖拽、聚焦与位移跟随有效；minDistance=0.6 可穿入地球(1.0)与太阳(6.5)；暂停冻结物理运动（装饰云层漂移不扣），双击返回全景仅复位镜头。",
  "reviewedAt": "2026-12-23",
  "reviewVersion": "V4.1-20261223"
},
    'LongCat2.0': {
      "reference": false,
      "featureMap": {
        "rings": 0.4,
        "belt": 0.4,
        "bloom": 0,
        "aces": 0,
        "atmo": 0.4
      },
      "orbitModel": {
        "geometry": 0.5,
        "kepler": 0,
        "elements": 0.5,
        "orientation": 0,
        "epoch": 0
      },
      "orbitRuntime": {
        "pathFit": 0.5,
        "stability": 1
      },
      "moons": 1,
      "hasEarthMoon": true,
      "earthMoonValid": true,
      "moonEvidence": [
      {"id":"moon","parent":"earth","quality":0.5,"reason":"L285–295：屏幕空间二维月球圆圈，随模拟 time 绕地球运动，但无三维倾角/根数；按 Canvas2D 示意实现计 0.5 质量。","sourceLines":"L285-295","reviewedAt":"2026-12-23"}
    ],
      "halley": false,
      "otherComets": 3,
      "correctness": {
        "runtime": 5,
        "data": 3,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 1,
        "focus": 0,
        "follow": 0,
        "pauseReset": 0.5
      },
      "fatal": null,
      "note": "原生离线 Canvas2D 提供八行星和约略周期比的二维圆轨道示意，初始相位随机且按帧推进，无开普勒变速、定向或真实历元（精度原生不支持）。轨道线绘制在 L365 与 L215 把 zoom 乘了两次，非默认缩放时脱离行星（pathFit 0.5）。土星环、静态小行星带（实测角度不随帧更新）和行星径向辉光为部分实现，无 Bloom/ACES。地球月球为二维示意，计 0.5 质量；三颗独立移动彗星计 otherComets=3，无哈雷，彗尾指向太阳且行星明暗固定屏幕方向，计 data 3。拖拽平移与滚轮/滑杆缩放有效，双击仅画虚线选中圈不移动镜头（无聚焦/跟随）；速度归零暂停天体，复位仅恢复平移与缩放。",
      "reviewedAt": "2026-12-23",
      "reviewVersion": "V4.1-20261223"
    },
    'Mimo_2_5_Pro_high-1': {
      "reference": false,
      "featureMap": {"rings":0.4,"belt":1,"bloom":0,"aces":0.4,"atmo":0.4},
      "orbitModel": {
        "geometry": 0.5,
        "kepler": 0,
        "elements": 0.5,
        "orientation": 0,
        "epoch": 0
      },
      "orbitRuntime": {
        "pathFit": 1,
        "stability": 1
      },
      "moons": 1,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
      {"id":"moon","parent":"earth","quality":0,"actualInclinationDeg":0,"expectedInclinationDeg":5.145,"reason":"L451–452/L737–745：月球挂在旋转中的 planetGroup 下且固定局部 XZ 平面（实测 worldPos.y=0），继承父组自转且无 5.145° 倾角/节点，计无效。","sourceLines":"L451-452, L737-745","reviewedAt":"2026-12-23"}
    ],
      "halley": false,
      "otherComets": 0,
      "correctness": {"runtime":5,"data":3.5,"integrity":4.5},
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 1,
        "focus": 0,
        "follow": 0,
        "pauseReset": 0.5
      },
      "fatal": null,
      "note": "Three.js r128 联网直绘模型，八行星沿匹配圆轨道按近似周期比运动，随机初角、无开普勒求解/定向/历元（精度原生不支持）。着色器驱动 2000 颗小行星带有效，土/天王星环无投影，无后期 Bloom，地球仅边缘辉光大气。本轮按 V4.1 实际编译片元主函数复核：MeshStandard 行星/环与轨道线调用 ACES 并通过九档 FBO 验证，但太阳（HDR 高亮分支）、日冕、辉光、大气、星空与小行星带六个自定义 ShaderMaterial 的 main() 均未调用 toneMapping()，主要高亮分支绕开映射，故 aces 由 1 修正为 0.4。唯一月球继承父组自转且固定 XZ 平面，计无效。全部行星共用统一自转速度且金星倾角 2.64 rad 有误（data 3.5）；“名称”按钮仅翻转未读取变量且 #planet-label 恒隐，createPlanetTexture 传入中文名使地球/木星/火星程序纹理分支全部不可达，故 integrity 由 5 修正为 4.5。拖拽旋转、平移与安全缩放（min 20 > 太阳 8）有效，无聚焦跟随；暂停仅停行星与月球而太阳/小行星带仍动，复位仅镜头。",
      "reviewedAt": "2026-12-23",
      "reviewVersion": "V4.1-20261223"
    },
    'MiniMax_M3_thinking-1': {
      "reference": false,
      "featureMap": {
        "rings": 0.4,
        "belt": 0,
        "bloom": 1,
        "aces": 1,
        "atmo": 0.4
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 0.5,
        "orientation": 0,
        "epoch": 0
      },
      "orbitRuntime": {
        "pathFit": 0,
        "stability": 1
      },
      "moons": 1,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
      {"id":"moon","parent":"earth","quality":0,"actualInclinationDeg":0,"expectedInclinationDeg":5.145,"reason":"L1392–1398：Moon 相角 state.simDays/27.3 缺 2π 导致周期约 171.5 日，且固定在与地球同 y 的平面，无 5.145° 倾角/节点，计无效。","sourceLines":"L1392-1398","reviewedAt":"2026-12-23"}
    ],
      "halley": false,
      "otherComets": 0,
      "correctness": {
        "runtime": 3,
        "data": 4,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {"drag":1,"zoom":0.5,"focus":0.5,"follow":0.5,"pauseReset":0.5},
      "fatal": "L2",
      "note": "Three.js r160 联网版，八行星有焦点椭圆、Newton 开普勒与近似偏心率/周期，但初相/升交点/近日点幅角均随机且无真实历元（精度原生不支持）。实体把面内 y1*cos(i) 错赋到竖轴 Y 并叠加 5*a^0.48 缩放，而轨道线未缩放且位于另一平面，路径完全脱节（pathFit 0）。无小行星带，土星环无投影，大气为 rim；Bloom/Vignette 后 OutputPass 实测执行 ACES 并通过九档 FBO 验证。月球周期缺 2π 且参考面错误，计无效；行星自转为任意视觉速率（data 4）。实跑复现 L2 致命故障：常规将速度滑杆调至 0.5（0<v<1）时 0×Infinity 产生 NaN，永久污染速度、时间与全部行星/月球坐标且 Reset 无法修复（仅在 runtime 3 扣一次，有限输入下求解稳定仍 1）。新增实测发现 controls.minDistance=1.5 小于太阳半径 1.8，滚轮拉近可穿入太阳内部，zoom 由 1 修正为 0.5；聚焦/跟随仅改 target 不移相机，暂停仍继续自转。",
      "reviewedAt": "2026-12-23",
      "reviewVersion": "V4.1-20261223",
      "fatalReason": "正常将速度滑杆设为0.5会永久污染速度/时间/实体为NaN；复位不修复速度。",
    "fatalReasonEn": "Setting the ordinary speed slider to 0.5 (any 0 < v < 1) produces 0 * Infinity = NaN, permanently poisoning simulation speed, time, and all body positions; Reset does not repair the NaN speed."
    },
    'Opus5Ultra-WebGL2': {
      reference: true,
      featureMap: { rings: 1, belt: 1, bloom: 1, aces: 1, atmo: 1 },
      orbitModel: { geometry: 1, kepler: 1, elements: 1, orientation: 1, epoch: 1 },
      orbitRuntime: { pathFit: 1, stability: 1 }, moons: 8, hasEarthMoon: true, halley: true, otherComets: 0,
      correctness: { runtime: 5, data: 5, integrity: 5 }, visualBase: 10,
      interaction: { drag: 1, zoom: 1, focus: 1, follow: 1, pauseReset: 1 }, fatal: null,
      note: '源码、实跑与截图均验证开普勒轨道、月球与哈雷、五项交互和双向环影；作为同规则金色参考。'
    },
    'Opus_4_8_Max': {
      "reference": false,
      "featureMap": {
        "rings": 0.4,
        "belt": 1,
        "bloom": 1,
        "aces": 1,
        "atmo": 0.4
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 0.5,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 1,
        "stability": 1
      },
      "moons": 8,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
      {"id":"moon","parent":"earth","quality":0,"reason":"L23232–23242/L23313–23323/L23545–23546：随机黄道倾角（实测 -3.46°），正 Y 旋转在 (X,Z,Y) 反射系中相对行星公转反向，角速度 0.6/period 缺 2π，计无效。","sourceLines":"L23232-23242, L23313-23323, L23545-23546","reviewedAt":"2026-12-23"},
      {"id":"phobos","parent":"mars","quality":0,"reason":"L23232–23242/L23313–23323/L23545–23546：随机黄道倾角（实测 -5.40°），反射系公转反向且角速度 0.6/period 缺 2π，计无效。","sourceLines":"L23232-23242, L23313-23323, L23545-23546","reviewedAt":"2026-12-23"},
      {"id":"deimos","parent":"mars","quality":0,"reason":"L23232–23242/L23313–23323/L23545–23546：随机黄道倾角（实测 -5.94°），反射系公转反向且角速度 0.6/period 缺 2π，计无效。","sourceLines":"L23232-23242, L23313-23323, L23545-23546","reviewedAt":"2026-12-23"},
      {"id":"io","parent":"jupiter","quality":0,"reason":"L23232–23242/L23313–23323/L23545–23546：随机黄道倾角（实测 +12.77°），反射系公转反向且角速度 0.6/period 缺 2π，计无效。","sourceLines":"L23232-23242, L23313-23323, L23545-23546","reviewedAt":"2026-12-23"},
      {"id":"europa","parent":"jupiter","quality":0,"reason":"L23232–23242/L23313–23323/L23545–23546：随机黄道倾角（实测 -3.15°），反射系公转反向且角速度 0.6/period 缺 2π，计无效。","sourceLines":"L23232-23242, L23313-23323, L23545-23546","reviewedAt":"2026-12-23"},
      {"id":"ganymede","parent":"jupiter","quality":0,"reason":"L23232–23242/L23313–23323/L23545–23546：随机黄道倾角（实测 -12.41°），反射系公转反向且角速度 0.6/period 缺 2π，计无效。","sourceLines":"L23232-23242, L23313-23323, L23545-23546","reviewedAt":"2026-12-23"},
      {"id":"callisto","parent":"jupiter","quality":0,"reason":"L23232–23242/L23313–23323/L23545–23546：随机黄道倾角（实测 +10.89°），反射系公转反向且角速度 0.6/period 缺 2π，计无效。","sourceLines":"L23232-23242, L23313-23323, L23545-23546","reviewedAt":"2026-12-23"},
      {"id":"titan","parent":"saturn","quality":0,"reason":"L23232–23242/L23313–23323/L23545–23546：随机黄道倾角（实测 +12.82°），反射系公转反向且角速度 0.6/period 缺 2π，计无效。","sourceLines":"L23232-23242, L23313-23323, L23545-23546","reviewedAt":"2026-12-23"}
    ],
      "halley": false,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 3.5,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 1,
        "focus": 1,
        "follow": 1,
        "pauseReset": 0.5
      },
      "fatal": null,
      "note": "离线打包 Three.js r160，使用焦点椭圆、7 步 Newton 开普勒、真实 J2000 角根数与 M=L0−ϖ，实体/轨道线同源；但半长轴写死为压缩显示距离 a=17..152（无 AU 比例，elements 0.5）。以地球 a=32=1 AU 统一尺度测 29 时刻 DE442s：八行星纯角位置误差均 <0.37°（地球三维误差 0.0478%），但压缩半径致最大相对误差 E=84.25%（海王星，留出 84.24%、回跳差 0），精度增分为 0。八颗卫星均随机黄道倾角 ±14.3°、反射系内反向公转且角速度 0.6/period 缺 2π，全部无效（不复扣 data）。土/天王星环无阴影；2600 颗主带与柯伊伯带运动、Bloom 后 OutputPass 实测 ACES（通过九档 FBO 验证）有效，大气为 Fresnel 辉光。(X,Z,Y) 反射系未修正自转手性且金/天王星倾角与负自转双翻（data 3.5）。拖拽、安全缩放（min 8 > 太阳 7.2）、聚焦与位移跟随有效；暂停锁行星/卫星/带而太阳与云层仍动，复位仅恢复镜头。",
      "reviewedAt": "2026-12-23",
      "reviewVersion": "V4.1-20261223"
    },
    'Qwen3.7Max': {
      "reference": false,
      "featureMap": {
        "rings": 0.4,
        "belt": 1,
        "bloom": 1,
        "aces": 0.4,
        "atmo": 0.4
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 0.5,
        "orientation": 0,
        "epoch": 0
      },
      "orbitRuntime": {
        "pathFit": 1,
        "stability": 1
      },
      "moons": 1,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
      {"id":"moon","parent":"earth","quality":0,"actualInclinationDeg":0,"expectedInclinationDeg":5.145,"reason":"L771–778：Moon 始终在地球局部 XZ 平面（y=0），无 5.145° 倾角与节点；有 27.3 日周期但参考面不合格，计无效。","sourceLines":"L771-778","reviewedAt":"2026-12-23"}
    ],
      "halley": false,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 3.5,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 1,
        "focus": 0,
        "follow": 0,
        "pauseReset": 0.5
      },
      "fatal": null,
      "note": "Three.js r160 联网版，八行星使用焦点椭圆与 8 步 Newton 开普勒求解、近似偏心率与周期，路径同源；半长轴为压缩显示距离 dist=18..185（elements 0.5），缺少倾角/节点/近心点方向，初相随机且仅从 0 年起算（精度原生不支持）。3000 颗着色器小行星带与 Bloom 有效；实测编译着色器确认 EffectComposer 仅含 RenderPass+UnrealBloomPass（缺 OutputPass），MeshBasic 基础画面执行 ACES（曝光 1.0 通过九档 FBO 验证），但末尾加法 CopyShader 叠加未映射 Bloom，故 aces 为 0.4。土星环无投影、大气为地球 Fresnel 壳。唯一月球固定黄道 0°，计无效；金星与天王星大倾角叠负自转双翻（data 3.5）。拖拽与安全缩放（min 10 > 太阳 7）有效，无聚焦跟随；暂停冻结公转/月球/小行星带但行星与太阳自转继续，无复位。",
      "reviewedAt": "2026-12-23",
      "reviewVersion": "V4.1-20261223"
    },
    'Qwen3.8MaxV2': {
      "reference": false,
      "featureMap": {
        "rings": 0.4,
        "belt": 1,
        "bloom": 0,
        "aces": 0,
        "atmo": 0.4
      },
      "orbitModel": {
        "geometry": 0.5,
        "kepler": 0,
        "elements": 0.5,
        "orientation": 0.5,
        "epoch": 0
      },
      "orbitRuntime": {
        "pathFit": 1,
        "stability": 1
      },
      "moons": 1,
      "hasEarthMoon": true,
      "earthMoonValid": true,
      "moonEvidence": [
      {"id":"moon","parent":"earth","quality":0.5,"reason":"L347–360：屏幕空间二维椭圆月球，周期任意且无三维倾角参考面；按 Canvas2D 示意实现计 0.5 质量。","sourceLines":"L347-360","reviewedAt":"2026-12-23"}
    ],
      "halley": false,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 5,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 0.5,
        "zoom": 1,
        "focus": 0,
        "follow": 0,
        "pauseReset": 0.5
      },
      "fatal": null,
      "note": "原生离线 Canvas2D 透视投影八行星，具备近似周期、偏心率与倾角，但 r=orbit*(1−ecc*cos θ) 为蚶线而非焦点椭圆，匀速推进无开普勒求解、升交点或真实历元，且像素半径 orbit=58..560（精度原生不支持）。实体与轨道线共用公式精确贴合（pathFit 1）。600 颗主带与 300 颗柯伊伯带运动有效；环与渐变光晕为部分实现，无 Bloom/ACES。月球为二维屏幕示意，计 0.5 质量；无彗星。悬停基础数据与朝向太阳明暗无误（data 5）。实测水平拖拽改 camRotY 有效，但垂直拖拽倾角每帧被 #tilt 滑杆覆盖回 0.6109 rad（drag 0.5）；滚轮/滑杆缩放同步有效，无聚焦跟随；速度归零冻结天体与小行星带而太阳动画按 timestamp 继续，无复位。",
      "reviewedAt": "2026-12-23",
      "reviewVersion": "V4.1-20261223"
    },
    'Qwen3.8Max-inQoder': {
      "reference": false,
      "featureMap": {
        "rings": 0.4,
        "belt": 1,
        "bloom": 1,
        "aces": 0.4,
        "atmo": 0.4
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 0,
        "epoch": 0
      },
      "orbitRuntime": {
        "pathFit": 1,
        "stability": 1
      },
      "moons": 1,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
      {"id":"moon","parent":"earth","quality":0,"actualInclinationDeg":0,"expectedInclinationDeg":5.145,"reason":"L508–516：3D Moon 固定地球局部 XZ 平面（y=0），缺 5.145° 倾角/节点，且 moonAngle=time*12（约 191 日周期而非 27.3 日），计无效。","sourceLines":"L508-516","reviewedAt":"2026-12-23"}
    ],
      "halley": false,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 3.5,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 1,
        "focus": 0,
        "follow": 0,
        "pauseReset": 0.5
      },
      "fatal": null,
      "note": "Three.js r160 联网版，八行星按线性 AU 比例（dist=0.39..30.06 × AU=30）、近似偏心率与周期做 6 步不动点开普勒迭代，焦点椭圆与实体同源；无倾角/节点/近心点方向，且全部从模拟 0 时近日点起步、无真实历元（精度原生不支持）。3000 颗旋转小行星带与 Bloom 有效；实测编译着色器确认 EffectComposer 仅含 RenderPass+UnrealBloomPass（缺 OutputPass），基础 MeshBasic 执行 ACES（曝光 1.2 通过九档 FBO 验证），但末尾加法 CopyShader 未映射 Bloom，故 aces 为 0.4。土/天王星环无阴影，地球大气为 rim。唯一月球平面与周期均错，计无效；所有行星统一自转速率且未实现简介所述天王星 98° 倾角（data 3.5）。拖拽与安全缩放（min 20 > 太阳 12）有效，点击仅弹信息卡不移动镜头（无聚焦/跟随）；速度归零冻结公转/月球/带但行星与太阳自转继续，无复位。",
      "reviewedAt": "2026-12-23",
      "reviewVersion": "V4.1-20261223"
    },
    'Qwen3.8MaxV1-inQoder': {
      "reference": false,
      "featureMap": {
        "rings": 0.4,
        "belt": 1,
        "bloom": 0,
        "aces": 0,
        "atmo": 0.4
      },
      "orbitModel": {"geometry":1,"kepler":1,"elements":1,"orientation":0,"epoch":0},
      "orbitRuntime": {
        "pathFit": 1,
        "stability": 1
      },
      "moons": 1,
      "hasEarthMoon": true,
      "earthMoonValid": true,
      "moonEvidence": [
      {"id":"moon","parent":"earth","quality":0.5,"reason":"L321–335：直接屏幕坐标绘制二维 Moon 椭圆，角速 t*13 缺准确 27.3 日比例与三维参考面；按 Canvas2D 示意实现计 0.5 质量。","sourceLines":"L321-335","reviewedAt":"2026-12-23"}
    ],
      "halley": false,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 4,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 1,
        "focus": 0,
        "follow": 0,
        "pauseReset": 0.5
      },
      "fatal": null,
      "note": "原生离线 Canvas2D 使用焦点椭圆与 5 步不动点开普勒迭代，半长轴采用线性 AU 比例，轨道元素包含近似周期与偏心率，因此元素项计满（未使用的 inclination 与缺失节点/历元已分别在 orientation 0 与 epoch 0 扣分，不重复扣；精度原生不支持）。解析椭圆路径与实体吻合，600 颗小行星带运动有效；土/天王星环与径向光晕为部分实现，无 Bloom/ACES。屏幕空间二维月球计 0.5 质量，无彗星。行星光照固定朝向屏幕左上角，计 data 4。拖拽平移与平滑缩放有效，悬停信息卡非聚焦跟随；速度归零完全冻结模拟时间，无复位。",
      "reviewedAt": "2026-12-23",
      "reviewVersion": "V4.1-20261223"
    },
    'Qwen3.8Max(Max)V1': {
  "reference": false,
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 1,
  "halley": false,
  "otherComets": 0,
  "visualBase": null,
  "fatal": null,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 0,
    "aces": 0,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 0.5,
    "orientation": 0,
    "epoch": 0
  },
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "correctness": {
    "runtime": 5,
    "data": 5,
    "integrity": 5
  },
  "interaction": {
    "drag": 0.5,
    "zoom": 1,
    "focus": 1,
    "follow": 1,
    "pauseReset": 0.5
  },
  "note": "原生离线 Canvas2D，真实偏心率/周期配 7 步 Newton 推进焦点椭圆，但半长轴为自定义像素半径 a=72..498、近日点角与初相自定义且日历仅自 2026-01-01 单向正向推进（elements 0.5、orientation 0、epoch 0；精度原生不支持）。解析 ctx.ellipse 与实体同焦点旋转精确贴合，520 颗运动小行星有效。月球为 27.3 日屏幕椭圆示意，保留 0.5 质量；e=0.86 自定义平面顺行“哈雷”不计哈雷且不转计其他彗星。土星前后半圆环与径向光晕为部分实现，无 Bloom/ACES。向日明暗与反太阳彗尾数据无误（data 5）。2D 平移（沿用 2026-10-17 口径计 drag 0.5）、光标锚定平滑缩放、按钮/点击聚焦与持续跟随实测有效；暂停冻结公转/月球/小行星带/彗星（太阳纹理属装饰），缺复位按钮保留 pauseReset 0.5。",
  "moonEvidence": [
      {"id":"Moon","parent":"earth","quality":0.5,"reason":"L429–436：27.3 日周期屏幕空间二维椭圆（扁率 0.92），母星与周期示意正确、独立于三维参考面，计 0.5 质量。","sourceLines":"L429-436","reviewedAt":"2026-12-23"}
    ],
  "reviewedAt": "2026-12-23",
  "reviewVersion": "V4.1-20261223"
},
    'Qwen3.8Max(Max)V2': {
  "reference": false,
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 1,
  "halley": false,
  "otherComets": 0,
  "visualBase": null,
  "fatal": null,
  "featureMap": {"rings":0.4,"belt":1,"bloom":1,"aces":0.4,"atmo":0},
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 0.5,
    "orientation": 0.5,
    "epoch": 0
  },
  "hasEarthMoon": true,
  "earthMoonValid": false,
  "correctness": {
    "runtime": 5,
    "data": 4.5,
    "integrity": 5
  },
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 1,
    "pauseReset": 0.5
  },
  "note": "联网Three r160实测复核：真e/P/i焦点椭圆与7步Newton开普勒求解成立（最大残差4.4e-16），线体同组同变换；但a/rot/phase均为自定义视觉值且无真实历元与AU单位，无法映射至2000–2047实测精度（precision不支持）。月球固锁地球组XZ零倾角无节点（无效扣锚点），自定义e=0.86/i=9°顺行“哈雷”不计且不转其他彗星。环MeshBasic无阴影、无大气、900点动态小行星带和UnrealBloomPass有效；按V4.1着色器实测，r160末尾UnrealBloomPass无OutputPass，其内置MeshBasic底图直绘屏幕已执行ACESFilmic（9阶浮点验证通过），但叠加Bloom绕开映射，色调映射由旧0改为部分0.4。自转慢约10.47倍、金星2.6rad误轴计data 4.5；缩放minDistance=12可入太阳30与木星19；暂停时太阳网格仍按墙钟自转且无复位；拖拽/聚焦/精确跟随正常。无25项扩展能力。",
  "moonEvidence": [
      {"id":"Moon","parent":"Earth","quality":0,"reason":"L362–366, L500–504: coplanar XZ circle around Earth at y=0 with 0° inclination and no 5.145° inclination or lunar node."}
    ],
  "reviewedAt": "2026-12-23",
  "reviewVersion": "V4.1-20261223"
},
    'Qwen3.8Max(Max)V3': {
  "reference": false,
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 1,
  "halley": false,
  "otherComets": 0,
  "visualBase": null,
  "fatal": null,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 0.5,
    "orientation": 0.5,
    "epoch": 0
  },
  "hasEarthMoon": true,
  "earthMoonValid": false,
  "correctness": {
    "runtime": 5,
    "data": 4.5,
    "integrity": 5
  },
  "interaction": {
    "drag": 1,
    "zoom": 1,
    "focus": 1,
    "follow": 1,
    "pauseReset": 0.5
  },
  "note": "纯自包含原生WebGL2实测复核维持基础分：真e/P/i焦点椭圆与7步Newton开普勒求解同源，但a/rot/phase自定义且无AU尺度函数与真实历元，无法映射2000–2047实测精度（precision不支持）。月球固锁全球XZ零倾角无节点（无效扣锚点），自定义e=0.86/i=9°顺行“哈雷”不计且不转其他彗星。环无双向阴影、大气为表面Fresnel部分；1000点GPU小行星带、提亮/双向高斯模糊Bloom及后处理全屏ACES合成有效（9阶WebGL2浮点测试通过）。自转慢约10.47倍、金星2.6rad误轴计data 4.5；球体未开启CULL_FACE不扣完整性。拖拽/聚焦/精确跟随有效，缩放下限实测钳至40>太阳30/木星19安全，暂停冻结物理相位但缺复位计0.5。无25项扩展能力。",
  "moonEvidence": [
      {"id":"Moon","parent":"Earth","quality":0,"reason":"L644–645: fixed global-XZ circle around Earth at e[1] with 0° inclination and no 5.145° inclination or lunar node."}
    ],
  "reviewedAt": "2026-12-23",
  "reviewVersion": "V4.1-20261223"
},
    'Sonnet5Ultra': {
      "reference": false,
      "featureMap": {
        "rings": 0.4,
        "belt": 1,
        "bloom": 1,
        "aces": 0,
        "atmo": 0.4
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 0.5,
        "stability": 1
      },
      "moons": 6,
      "hasEarthMoon": true,
      "earthMoonValid": true,
      "moonEvidence": [
      {"id":"moon","parent":"earth","quality":1,"reason":"L2870/L3199–3202: independent ecliptic moonFrame (not inheriting Earth tilt), i=5.145°, P=27.3217d Kepler motion in proper right-handed (x,z,-y)."},
      {"id":"io","parent":"jupiter","quality":1,"reason":"L2872/L3199–3202: regular satellite in Jupiter equatorial tiltGroup with prograde period 1.769d and proper right-handed (x,z,-y) direction."},
      {"id":"europa","parent":"jupiter","quality":1,"reason":"L2872/L3199–3202: regular satellite in Jupiter equatorial tiltGroup with prograde period 3.551d and proper right-handed (x,z,-y) direction."},
      {"id":"ganymede","parent":"jupiter","quality":1,"reason":"L2872/L3199–3202: regular satellite in Jupiter equatorial tiltGroup with prograde period 7.155d and proper right-handed (x,z,-y) direction."},
      {"id":"callisto","parent":"jupiter","quality":1,"reason":"L2872/L3199–3202: regular satellite in Jupiter equatorial tiltGroup with prograde period 16.690d and proper right-handed (x,z,-y) direction."},
      {"id":"titan","parent":"saturn","quality":1,"reason":"L2872/L3199–3202: regular satellite in Saturn equatorial tiltGroup with prograde period 15.945d and proper right-handed (x,z,-y) direction."}
    ],
      "halley": false,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 3.5,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 0.5,
        "focus": 1,
        "follow": 0.5,
        "pauseReset": 0.5
      },
      "fatal": null,
      "note": "打包Three r128离线运行复核维持基础分：固定J2000根数与Newton开普勒求解，实测DE442s最大相对误差E=0.456%（精度+0.68，留出0.284%，回跳一致），行星路径同源；六颗卫星分独立黄道月球与母星赤道规则卫星均有效（M=6），但卫星轨道线遗漏倾角且Z向相反（pathFit 0.5）。无哈雷与其他彗星。环无阴影、运动小行星带与选择性Bloom有效、大气仅rim；实测编译着色器证实天体自写Shader与最终base+bloom合成均未调用toneMapping，ACES保持0。金星/天王星/冥王星大倾角叠加负自转双翻，小行星带把rad/day角速乘86400（data 3.5）。缩放minDistance=2.2可入太阳6.92、跟随仅target插值不平移相机、暂停锁运动但缺完整复位。V4.1能力：线性AU距离叠加真实比例尺精确1:1还原太阳/水星/金星/地球物理半径，4次历史内行星凌日视距角≤0.172°且对照1.628°通过，获内行星凌日1档。",
      "reviewedAt": "2026-12-23",
      "reviewVersion": "V4.1-20261223"
    },

    /* 详细文档组 */
    'Opus5Ultra-TasksAssignedByOpus5': {
      "reference": false,
      "featureMap": {
        "rings": 1,
        "belt": 1,
        "bloom": 1,
        "aces": 1,
        "atmo": 1
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 1,
        "stability": 1
      },
      "moons": 8,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
        {
          "id": "moon",
          "parent": "earth",
          "quality": 0,
          "expectedInclinationDeg": 5.145,
          "actualInclinationDeg": 174.855,
          "reason": "L2229–2269/L425–432：Moon使用世界XZ正相位，r×v对黄道北为174.855°；赤道卫星采用右手X×Y=Z基及+Z相位，正周期均产生反向轨道，Io/Europa/Ganymede/Callisto/Titan/Charon分别为179.95/179.53/179.80/179.81/179.65/179.92°。Triton负周期在这个实际右手基中使有向倾角156.9°，应保留，不凭负周期直接剔除。"
        },
        {
          "id": "io",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.05,
          "actualInclinationDeg": 179.95,
          "reason": "L2229–2269/L425–432：Moon使用世界XZ正相位，r×v对黄道北为174.855°；赤道卫星采用右手X×Y=Z基及+Z相位，正周期均产生反向轨道，Io/Europa/Ganymede/Callisto/Titan/Charon分别为179.95/179.53/179.80/179.81/179.65/179.92°。Triton负周期在这个实际右手基中使有向倾角156.9°，应保留，不凭负周期直接剔除。"
        },
        {
          "id": "europa",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.47,
          "actualInclinationDeg": 179.53,
          "reason": "L2229–2269/L425–432：Moon使用世界XZ正相位，r×v对黄道北为174.855°；赤道卫星采用右手X×Y=Z基及+Z相位，正周期均产生反向轨道，Io/Europa/Ganymede/Callisto/Titan/Charon分别为179.95/179.53/179.80/179.81/179.65/179.92°。Triton负周期在这个实际右手基中使有向倾角156.9°，应保留，不凭负周期直接剔除。"
        },
        {
          "id": "ganymede",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.2,
          "actualInclinationDeg": 179.8,
          "reason": "L2229–2269/L425–432：Moon使用世界XZ正相位，r×v对黄道北为174.855°；赤道卫星采用右手X×Y=Z基及+Z相位，正周期均产生反向轨道，Io/Europa/Ganymede/Callisto/Titan/Charon分别为179.95/179.53/179.80/179.81/179.65/179.92°。Triton负周期在这个实际右手基中使有向倾角156.9°，应保留，不凭负周期直接剔除。"
        },
        {
          "id": "callisto",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.19,
          "actualInclinationDeg": 179.81,
          "reason": "L2229–2269/L425–432：Moon使用世界XZ正相位，r×v对黄道北为174.855°；赤道卫星采用右手X×Y=Z基及+Z相位，正周期均产生反向轨道，Io/Europa/Ganymede/Callisto/Titan/Charon分别为179.95/179.53/179.80/179.81/179.65/179.92°。Triton负周期在这个实际右手基中使有向倾角156.9°，应保留，不凭负周期直接剔除。"
        },
        {
          "id": "titan",
          "parent": "saturn",
          "quality": 0,
          "expectedInclinationDeg": 0.35,
          "actualInclinationDeg": 179.65,
          "reason": "L2229–2269/L425–432：Moon使用世界XZ正相位，r×v对黄道北为174.855°；赤道卫星采用右手X×Y=Z基及+Z相位，正周期均产生反向轨道，Io/Europa/Ganymede/Callisto/Titan/Charon分别为179.95/179.53/179.80/179.81/179.65/179.92°。Triton负周期在这个实际右手基中使有向倾角156.9°，应保留，不凭负周期直接剔除。"
        },
        {
          "id": "triton",
          "parent": "neptune",
          "quality": 1,
          "expectedInclinationDeg": 156.9,
          "actualInclinationDeg": 156.9,
          "reason": "L2229–2269/L425–432：Moon使用世界XZ正相位，r×v对黄道北为174.855°；赤道卫星采用右手X×Y=Z基及+Z相位，正周期均产生反向轨道，Io/Europa/Ganymede/Callisto/Titan/Charon分别为179.95/179.53/179.80/179.81/179.65/179.92°。Triton负周期在这个实际右手基中使有向倾角156.9°，应保留，不凭负周期直接剔除。"
        },
        {
          "id": "charon",
          "parent": "pluto",
          "quality": 0,
          "expectedInclinationDeg": 0.08,
          "actualInclinationDeg": 179.92,
          "reason": "L2229–2269/L425–432：Moon使用世界XZ正相位，r×v对黄道北为174.855°；赤道卫星采用右手X×Y=Z基及+Z相位，正周期均产生反向轨道，Io/Europa/Ganymede/Callisto/Titan/Charon分别为179.95/179.53/179.80/179.81/179.65/179.92°。Triton负周期在这个实际右手基中使有向倾角156.9°，应保留，不凭负周期直接剔除。"
        }
      ],
      "halley": true,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 4,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 0.5,
        "focus": 1,
        "follow": 1,
        "pauseReset": 0.5
      },
      "fatal": null,
      "reviewedAt": "2026-10-15",
      "reviewVersion": "V3-20261015",
      "note": "原生离线 WebGL2 的 JPL 世纪率/开普勒行星轨道、校准回归的哈雷、双向环影、动态小天体群、HDR/Bloom/ACES 与大气有效。逐颗有向法线复核后，仅海卫一的负周期与实际右手基共同给出正确156.9°；月球和另六颗赤道卫星方向错误，不能按旧八颗满分。轨道线按偏近点角采样，与实际曲线同源。逆行行星的几何pole又叠加负自转周期，卫星未正确同步自转，数据项温和扣分。拖拽、聚焦、持续跟随成立；缩放下限.02可进入天体，此刻仅日期、显示与镜头分离，无完整重置。"
    },
    'DeepSeek-V4-Flash-0731-TasksAssignedByOpus5': {
      "reference": false,
      "featureMap": {
        "rings": 1,
        "belt": 1,
        "bloom": 1,
        "aces": 1,
        "atmo": 1
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 0.5,
        "stability": 1
      },
      "moons": 8,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
        {
          "id": "moon",
          "parent": "earth",
          "quality": 0,
          "expectedInclinationDeg": 5.145,
          "reason": "L1505–1517 ignores Moon ref and uses Earth spin basis, adding Earth obliquity rather than the ecliptic reference."
        },
        {
          "id": "io",
          "parent": "jupiter",
          "quality": 1,
          "expectedInclinationDeg": 0.05,
          "reason": "L306–312 left-handed Z=Y×X plus local (cosθ,−sinI sinθ,+cosI sinθ) gives correct positive-pole angular momentum."
        },
        {
          "id": "europa",
          "parent": "jupiter",
          "quality": 1,
          "expectedInclinationDeg": 0.47,
          "reason": "L1505–1517 ignores Moon ref and uses Earth spin basis, adding Earth obliquity rather than the ecliptic reference."
        },
        {
          "id": "ganymede",
          "parent": "jupiter",
          "quality": 1,
          "expectedInclinationDeg": 0.2,
          "reason": "L1505–1517 ignores Moon ref and uses Earth spin basis, adding Earth obliquity rather than the ecliptic reference."
        },
        {
          "id": "callisto",
          "parent": "jupiter",
          "quality": 1,
          "expectedInclinationDeg": 0.19,
          "reason": "L1505–1517 ignores Moon ref and uses Earth spin basis, adding Earth obliquity rather than the ecliptic reference."
        },
        {
          "id": "titan",
          "parent": "saturn",
          "quality": 1,
          "expectedInclinationDeg": 0.35,
          "reason": "L1505–1517 ignores Moon ref and uses Earth spin basis, adding Earth obliquity rather than the ecliptic reference."
        },
        {
          "id": "triton",
          "parent": "neptune",
          "quality": 0,
          "expectedInclinationDeg": 156.9,
          "reason": "L1509 signed negative period in the left-handed frame yields 23.1° instead of156.9°."
        },
        {
          "id": "charon",
          "parent": "pluto",
          "quality": 1,
          "expectedInclinationDeg": 0.08,
          "reason": "L306–312/L1512 correct .08° about Pluto geometric pole; Pluto signed spin is not used to invalidate this orbit."
        }
      ],
      "halley": true,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 3.5,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 0.5,
        "zoom": 0.5,
        "focus": 0.5,
        "follow": 1,
        "pauseReset": 0.5
      },
      "fatal": null,
      "reviewedAt": "2026-10-15",
      "reviewVersion": "V3-20261015",
      "note": "离线原生 WebGL2 的行星六根数/世纪率、开普勒、真实哈雷、双向环影、带运动和后期有效。卫星中月球错误套用地球赤道参考，海卫一在实际左手基中被负周期翻成23.1°，其余六颗有效，卡戎保留。等平均近点角384点轨道线使高偏心哈雷近日点折线偏离，路径部分计分。卫星实时日心/地距字段未采用实际卫星坐标，自转pole/符号也有不一致，数据合并扣分。桌面拖拽结束仍触发独立click点选，投影拾取缺少FOV尺度；固定缩放下限可进入大天体。列表聚焦和连续跟随可用，此刻只重置日期。"
    },
    'DeepSeek-V4-Flash-0731-V2-TasksAssignedByOpus5': {
      "reference": false,
      "featureMap": {
        "rings": 0.4,
        "belt": 1,
        "bloom": 1,
        "aces": 1,
        "atmo": 1
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 0.5,
        "stability": 0
      },
      "moons": 8,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
        {
          "id": "moon",
          "parent": "earth",
          "quality": 0,
          "expectedInclinationDeg": 5.145,
          "actualInclinationDeg": 95.145,
          "reason": "508–526：Moon把显示单位局部坐标再次compressEcl且实际黄道倾角95.145°；赤道右手基正XZ相位使普通卫星逆向。"
        },
        {
          "id": "io",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.05,
          "actualInclinationDeg": 179.95,
          "reason": "508–526：Moon把显示单位局部坐标再次compressEcl且实际黄道倾角95.145°；赤道右手基正XZ相位使普通卫星逆向。"
        },
        {
          "id": "europa",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.47,
          "actualInclinationDeg": 179.53,
          "reason": "508–526：Moon把显示单位局部坐标再次compressEcl且实际黄道倾角95.145°；赤道右手基正XZ相位使普通卫星逆向。"
        },
        {
          "id": "ganymede",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.2,
          "actualInclinationDeg": 179.8,
          "reason": "508–526：Moon把显示单位局部坐标再次compressEcl且实际黄道倾角95.145°；赤道右手基正XZ相位使普通卫星逆向。"
        },
        {
          "id": "callisto",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.19,
          "actualInclinationDeg": 179.81,
          "reason": "508–526：Moon把显示单位局部坐标再次compressEcl且实际黄道倾角95.145°；赤道右手基正XZ相位使普通卫星逆向。"
        },
        {
          "id": "titan",
          "parent": "saturn",
          "quality": 0,
          "expectedInclinationDeg": 0.35,
          "actualInclinationDeg": 179.65,
          "reason": "508–526：Moon把显示单位局部坐标再次compressEcl且实际黄道倾角95.145°；赤道右手基正XZ相位使普通卫星逆向。"
        },
        {
          "id": "triton",
          "parent": "neptune",
          "quality": 1,
          "expectedInclinationDeg": 156.9,
          "actualInclinationDeg": 156.9,
          "reason": "Triton的负period抵消右手局部反向，实际相对正确母星pole156.9°，有效。"
        },
        {
          "id": "charon",
          "parent": "pluto",
          "quality": 0,
          "expectedInclinationDeg": 0.08,
          "actualInclinationDeg": 179.92,
          "reason": "Charon相对正确Pluto几何pole为179.92°，轨道无效；不以母星错误自转作基准。"
        }
      ],
      "halley": true,
      "otherComets": 0,
      "correctness": {
        "runtime": 2,
        "data": 3.5,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 0.5,
        "focus": 1,
        "follow": 0,
        "pauseReset": 0.5
      },
      "fatal": "L2",
      "fatalReason": "frame2428与drive2495各自申请下一帧；drive2497又启动frame，每次drive新增永久RAF链，待执行队列持续增长，核心模拟长程负载无界。",
      "reviewedAt": "2026-10-15",
      "reviewVersion": "V3-20261015",
      "note": "本地WebGL2带HDR回退、泛光/ACES、大气与运动粒子带，环仅单向遮影。JPL/Kepler与Halley实际轨道有效，240点真近点采样未闭合最后一段，贴合部分。8颗卫星仅Triton有向参考面和方向有效。frame与drive各自续约RAF且drive每次调用frame，造成永久链数递增；实跑队列requested-called从38增至71，L2核心长程故障，改按T4未完成且不设旧数字封顶。行星自转模型方向与pole冲突、质量格式有错误，数据3.5。聚焦复制被下一帧替换的数组，不随动；缩放可穿入，日期按钮不重置全状态。"
    },
    'DeepSeek-V4-Flash-0731-V3-TasksAssignedByOpus5': {
      "reference": false,
      "featureMap": {
        "rings": 1,
        "belt": 1,
        "bloom": 1,
        "aces": 1,
        "atmo": 1
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 0.5,
        "stability": 1
      },
      "moons": 8,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
        {
          "id": "moon",
          "parent": "earth",
          "quality": 0,
          "expectedInclinationDeg": 5.145,
          "actualInclinationDeg": 174.855,
          "reason": "L531–540 right-handed basis; L2311–2326 positive phase + local +Z means Moon174.855° and ordinary equatorial moons180−I; Triton negative period produces156.9° correctly; Charon179.92° is invalid."
        },
        {
          "id": "io",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.05,
          "actualInclinationDeg": 179.95,
          "reason": "L531–540 right-handed basis; L2311–2326 positive phase + local +Z means Moon174.855° and ordinary equatorial moons180−I; Triton negative period produces156.9° correctly; Charon179.92° is invalid."
        },
        {
          "id": "europa",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.47,
          "actualInclinationDeg": 179.53,
          "reason": "L531–540 right-handed basis; L2311–2326 positive phase + local +Z means Moon174.855° and ordinary equatorial moons180−I; Triton negative period produces156.9° correctly; Charon179.92° is invalid."
        },
        {
          "id": "ganymede",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.2,
          "actualInclinationDeg": 179.8,
          "reason": "L531–540 right-handed basis; L2311–2326 positive phase + local +Z means Moon174.855° and ordinary equatorial moons180−I; Triton negative period produces156.9° correctly; Charon179.92° is invalid."
        },
        {
          "id": "callisto",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.19,
          "actualInclinationDeg": 179.81,
          "reason": "L531–540 right-handed basis; L2311–2326 positive phase + local +Z means Moon174.855° and ordinary equatorial moons180−I; Triton negative period produces156.9° correctly; Charon179.92° is invalid."
        },
        {
          "id": "titan",
          "parent": "saturn",
          "quality": 0,
          "expectedInclinationDeg": 0.35,
          "actualInclinationDeg": 179.65,
          "reason": "L531–540 right-handed basis; L2311–2326 positive phase + local +Z means Moon174.855° and ordinary equatorial moons180−I; Triton negative period produces156.9° correctly; Charon179.92° is invalid."
        },
        {
          "id": "triton",
          "parent": "neptune",
          "quality": 1,
          "expectedInclinationDeg": 156.9,
          "actualInclinationDeg": 156.9,
          "reason": "L531–540 right-handed basis; L2311–2326 positive phase + local +Z means Moon174.855° and ordinary equatorial moons180−I; Triton negative period produces156.9° correctly; Charon179.92° is invalid."
        },
        {
          "id": "charon",
          "parent": "pluto",
          "quality": 0,
          "expectedInclinationDeg": 0.08,
          "actualInclinationDeg": 179.92,
          "reason": "L531–540 right-handed basis; L2311–2326 positive phase + local +Z means Moon174.855° and ordinary equatorial moons180−I; Triton negative period produces156.9° correctly; Charon179.92° is invalid."
        }
      ],
      "halley": true,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 3,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 0.5,
        "focus": 0.5,
        "follow": 1,
        "pauseReset": 0.5
      },
      "fatal": null,
      "reviewedAt": "2026-10-15",
      "reviewVersion": "V3-20261015",
      "note": "JPL/开普勒行星轨道、真实哈雷、双向环影、运动带和HDR/Bloom/ACES/大气有效；旧过曝外观不扣分。逐有向法线仅海卫一有效，月球及另六颗卫星方向错误。行星/哈雷轨迹并非完全同一采样和实体路径，路径部分计分。暂停后自转循环仍用非零速度推进；卫星把显示单位直接当AU显示距离及地距，数据项合并扣分，不重复扣卫星方向。拖拽抑制成立，但点选用设备像素对CSS坐标；缩放会被聚焦距离逐帧拉回且下限可穿入。仍有连续跟随，此刻仅改日期。"
    },
    'DeepSeek-V4-Pro-0813-V1': {
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 0.5,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0,
    "stability": 1
  },
  "moons": 7,
  "hasEarthMoon": true,
  "earthMoonValid": false,
  "halley": false,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4.5,
    "integrity": 4.5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 1,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "重新按完整世界坐标约定审查：正Z行星映射对应反射，不能直接以+Y误杀所有卫星；五颗普通母赤道圆轨道保留基本信用，Moon错误Earth赤道、Triton缺倾角仍0。实体未应用近日点辐角、线却应用，pathFit0；节点/倾角错误顺序单列定向部分分，不再data扣同错。新确证卫星显示开关只控制空moonGroup，实际卫星全挂母星tiltG，integrity4.5。data4.5改为可证的普通行星自转与该反射世界公转方向不一致，不沿用未经手性检查的旧自转说明。环无阴影、rim大气部分，Bloom/ACES与运动带成立。宽景可入Sun，A仅镜头复位部分；默认速度下聚焦地球，实测持续在视野内，保留跟随满分。",
  "moonEvidence": [
    {
      "id": "Moon",
      "quality": 0,
      "reason": "全局正Z行星映射为反射，轴向北必须取−Y；最终parent.tiltG链无额外反射。Moon缺5.145且在Earth赤道无效，Triton负period但缺23.1倾角无效；其余5颗按同世界约定在所绘母赤道正向、周期正确。",
      "sourceLines": "L634–642/775–784/865–866/914–929/1135–1147",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "Triton",
      "quality": 0,
      "reason": "全局正Z行星映射为反射，轴向北必须取−Y；最终parent.tiltG链无额外反射。Moon缺5.145且在Earth赤道无效，Triton负period但缺23.1倾角无效；其余5颗按同世界约定在所绘母赤道正向、周期正确。",
      "sourceLines": "L634–642/775–784/865–866/914–929/1135–1147",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "Io",
      "quality": 1,
      "reason": "全局正Z行星映射为反射，轴向北必须取−Y；最终parent.tiltG链无额外反射。Moon缺5.145且在Earth赤道无效，Triton负period但缺23.1倾角无效；其余5颗按同世界约定在所绘母赤道正向、周期正确。",
      "sourceLines": "L634–642/775–784/865–866/914–929/1135–1147",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "Europa",
      "quality": 1,
      "reason": "全局正Z行星映射为反射，轴向北必须取−Y；最终parent.tiltG链无额外反射。Moon缺5.145且在Earth赤道无效，Triton负period但缺23.1倾角无效；其余5颗按同世界约定在所绘母赤道正向、周期正确。",
      "sourceLines": "L634–642/775–784/865–866/914–929/1135–1147",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "Ganymede",
      "quality": 1,
      "reason": "全局正Z行星映射为反射，轴向北必须取−Y；最终parent.tiltG链无额外反射。Moon缺5.145且在Earth赤道无效，Triton负period但缺23.1倾角无效；其余5颗按同世界约定在所绘母赤道正向、周期正确。",
      "sourceLines": "L634–642/775–784/865–866/914–929/1135–1147",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "Callisto",
      "quality": 1,
      "reason": "全局正Z行星映射为反射，轴向北必须取−Y；最终parent.tiltG链无额外反射。Moon缺5.145且在Earth赤道无效，Triton负period但缺23.1倾角无效；其余5颗按同世界约定在所绘母赤道正向、周期正确。",
      "sourceLines": "L634–642/775–784/865–866/914–929/1135–1147",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "Titan",
      "quality": 1,
      "reason": "全局正Z行星映射为反射，轴向北必须取−Y；最终parent.tiltG链无额外反射。Moon缺5.145且在Earth赤道无效，Triton负period但缺23.1倾角无效；其余5颗按同世界约定在所绘母赤道正向、周期正确。",
      "sourceLines": "L634–642/775–784/865–866/914–929/1135–1147",
      "reviewedAt": "2026-10-17"
    }
  ],
  "reviewedAt": "2026-10-17",
  "reviewVersion": "V3-20261017"
},
    'DeepSeekV4Pro0813(Max)V1-TasksAssignedByOpus5': {
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "reason": "L1608: 实际world轨道r×v有向黄道倾角5.145°，期望5.145°。 本次重核最终有效实现/参考面/周期，原有物理有效结论保持。",
      "actualInclinationDeg": 5.145,
      "expectedInclinationDeg": 5.145,
      "sourceLines": "L148–153properB; L1608–1613directworldMooncorrect5.145; properEqpromptformula taskcredit6; Triton156.9.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角179.950000°仍与物理期望0.05°不同。模型源文件未改。",
      "actualInclinationDeg": 179.94999999999965,
      "expectedInclinationDeg": 0.05,
      "sourceLines": "L148–153properB; L1608–1613directworldMooncorrect5.145; properEqpromptformula taskcredit6; Triton156.9.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角179.530000°仍与物理期望0.47°不同。模型源文件未改。",
      "actualInclinationDeg": 179.52999999999986,
      "expectedInclinationDeg": 0.47,
      "sourceLines": "L148–153properB; L1608–1613directworldMooncorrect5.145; properEqpromptformula taskcredit6; Triton156.9.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角179.800000°仍与物理期望0.2°不同。模型源文件未改。",
      "actualInclinationDeg": 179.80000000000018,
      "expectedInclinationDeg": 0.2,
      "sourceLines": "L148–153properB; L1608–1613directworldMooncorrect5.145; properEqpromptformula taskcredit6; Triton156.9.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角179.810000°仍与物理期望0.19°不同。模型源文件未改。",
      "actualInclinationDeg": 179.80999999999923,
      "expectedInclinationDeg": 0.19,
      "sourceLines": "L148–153properB; L1608–1613directworldMooncorrect5.145; properEqpromptformula taskcredit6; Triton156.9.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角179.650000°仍与物理期望0.35°不同。模型源文件未改。",
      "actualInclinationDeg": 179.65000000000043,
      "expectedInclinationDeg": 0.35,
      "sourceLines": "L148–153properB; L1608–1613directworldMooncorrect5.145; properEqpromptformula taskcredit6; Triton156.9.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 1,
      "reason": "L148/L1608: 根据实际基手性和正负相位，r×v对neptune几何pole有向倾角156.900000°，期望156.9°。 本次重核最终有效实现/参考面/周期，原有物理有效结论保持。",
      "actualInclinationDeg": 156.9,
      "expectedInclinationDeg": 156.9,
      "sourceLines": "L148–153properB; L1608–1613directworldMooncorrect5.145; properEqpromptformula taskcredit6; Triton156.9.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角179.920000°仍与物理期望0.08°不同。模型源文件未改。",
      "actualInclinationDeg": 179.9200000000015,
      "expectedInclinationDeg": 0.08,
      "sourceLines": "L148–153properB; L1608–1613directworldMooncorrect5.145; properEqpromptformula taskcredit6; Triton156.9.",
      "reviewedAt": "2026-10-17"
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 1,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "按完整任务重核8颗卫星：Moon5.145°与Triton156.9°物理有效，普通6颗按§3.7正Z+proper母轴逐式实现保留任务信用及实际179.5–179.95°角。真实均E行星/哈雷轨道与月球平移、运动带、大气和Bloom后ACES均成立。环影未拒负t仍部分分。data4保留小时周期被当日慢24倍，另尘埃速度差分拿对象当数组、继而拿数组当对象，归一化fallback恒+Y，数据错误不重复扣哈雷功能。新增overview没有聚焦1.6R界，滚轮/pinch下限.05可入Sun，zoom改.5；暂停Date.now仍推进保留.5，此刻有效。",
  "reviewedAt": "2026-10-17",
  "reviewVersion": "V3-20261017"
},
    'DeepSeekV4Pro0813(Max)V2': {
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0.5,
    "stability": 1
  },
  "moons": 5,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "halley": true,
  "otherComets": 1,
  "correctness": {
    "runtime": 5,
    "data": 4,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 1,
    "focus": 1,
    "follow": 1,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "重核Z朝上的真实世界映射：月球独立5.145°黄道开普勒有效，四木卫localXY与母星实际localY极轴夹90°仍无效。J2000真根数、求解、定向与历元有效；新量化2000等M哈雷线在M=.0004725距实体.85991显示单位=3.91核半径，路径改部分分，不在data再扣。哈雷和独立C/2025保留功能。环无投影、双Fresnel大气部分，OutputPass真实ACES及Bloom/运动带成立。彗尾向日、Z朝上世界却用Y轴为行星极轴及太阳聚变说明数量错误，data4保留；安全缩放/聚焦跟随可用，A只复位镜头。",
  "moonEvidence": [
    {
      "id": "Moon",
      "quality": 1,
      "reason": "全局行星直接(xe,ye,ze)，物理黄北为+Z。Moon独立黄道Kepler i5.145/node125.08有效；4颗木卫在localXY绕+Z，但所绘Jupiter赤道法线为localY，同一proper tilt保留90°错误，0。",
      "sourceLines": "L487–516/739–743/822–854/1234–1252",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "Io",
      "quality": 0,
      "reason": "全局行星直接(xe,ye,ze)，物理黄北为+Z。Moon独立黄道Kepler i5.145/node125.08有效；4颗木卫在localXY绕+Z，但所绘Jupiter赤道法线为localY，同一proper tilt保留90°错误，0。",
      "sourceLines": "L487–516/739–743/822–854/1234–1252",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "Europa",
      "quality": 0,
      "reason": "全局行星直接(xe,ye,ze)，物理黄北为+Z。Moon独立黄道Kepler i5.145/node125.08有效；4颗木卫在localXY绕+Z，但所绘Jupiter赤道法线为localY，同一proper tilt保留90°错误，0。",
      "sourceLines": "L487–516/739–743/822–854/1234–1252",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "Ganymede",
      "quality": 0,
      "reason": "全局行星直接(xe,ye,ze)，物理黄北为+Z。Moon独立黄道Kepler i5.145/node125.08有效；4颗木卫在localXY绕+Z，但所绘Jupiter赤道法线为localY，同一proper tilt保留90°错误，0。",
      "sourceLines": "L487–516/739–743/822–854/1234–1252",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "Callisto",
      "quality": 0,
      "reason": "全局行星直接(xe,ye,ze)，物理黄北为+Z。Moon独立黄道Kepler i5.145/node125.08有效；4颗木卫在localXY绕+Z，但所绘Jupiter赤道法线为localY，同一proper tilt保留90°错误，0。",
      "sourceLines": "L487–516/739–743/822–854/1234–1252",
      "reviewedAt": "2026-10-17"
    }
  ],
  "reviewedAt": "2026-10-17",
  "reviewVersion": "V3-20261017"
},
    'DeepSeekV4Pro0813(Max)V2-TasksAssignedByOpus5': {
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0.5,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "reason": "L1635: 实际world轨道r×v有向黄道倾角5.145°，期望5.145°。 本次重核最终有效实现/参考面/周期，原有物理有效结论保持。",
      "actualInclinationDeg": 5.145,
      "expectedInclinationDeg": 5.145,
      "sourceLines": "L314–319properB; L1635–1647Moonworldproper5.145; eq§3.7signedP formula6taskcredit;Triton156.9.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角179.950000°仍与物理期望0.05°不同。模型源文件未改。",
      "actualInclinationDeg": 179.94999999999965,
      "expectedInclinationDeg": 0.05,
      "sourceLines": "L314–319properB; L1635–1647Moonworldproper5.145; eq§3.7signedP formula6taskcredit;Triton156.9.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角179.530000°仍与物理期望0.47°不同。模型源文件未改。",
      "actualInclinationDeg": 179.52999999999986,
      "expectedInclinationDeg": 0.47,
      "sourceLines": "L314–319properB; L1635–1647Moonworldproper5.145; eq§3.7signedP formula6taskcredit;Triton156.9.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角179.800000°仍与物理期望0.2°不同。模型源文件未改。",
      "actualInclinationDeg": 179.80000000000018,
      "expectedInclinationDeg": 0.2,
      "sourceLines": "L314–319properB; L1635–1647Moonworldproper5.145; eq§3.7signedP formula6taskcredit;Triton156.9.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角179.810000°仍与物理期望0.19°不同。模型源文件未改。",
      "actualInclinationDeg": 179.80999999999923,
      "expectedInclinationDeg": 0.19,
      "sourceLines": "L314–319properB; L1635–1647Moonworldproper5.145; eq§3.7signedP formula6taskcredit;Triton156.9.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角179.650000°仍与物理期望0.35°不同。模型源文件未改。",
      "actualInclinationDeg": 179.65000000000043,
      "expectedInclinationDeg": 0.35,
      "sourceLines": "L314–319properB; L1635–1647Moonworldproper5.145; eq§3.7signedP formula6taskcredit;Triton156.9.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 1,
      "reason": "L314/L1635: 根据实际基手性和正负相位，r×v对neptune几何pole有向倾角156.900000°，期望156.9°。 本次重核最终有效实现/参考面/周期，原有物理有效结论保持。",
      "actualInclinationDeg": 156.9,
      "expectedInclinationDeg": 156.9,
      "sourceLines": "L314–319properB; L1635–1647Moonworldproper5.145; eq§3.7signedP formula6taskcredit;Triton156.9.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 1,
      "reason": "任务信用恢复：spec.html §3.7 L138–143明给正Z局部圆轨道、Rx倾角及直接世界偏移/proper母轴基；最终代码忠实逐式实现，方向矛盾归属提示，不再归责模型。实际有向倾角179.920000°仍与物理期望0.08°不同。模型源文件未改。",
      "actualInclinationDeg": 179.9200000000015,
      "expectedInclinationDeg": 0.08,
      "sourceLines": "L314–319properB; L1635–1647Moonworldproper5.145; eq§3.7signedP formula6taskcredit;Triton156.9.",
      "reviewedAt": "2026-10-17"
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4.5,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 1,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "完整任务重核8颗卫星沿proper母轴/直接黄道分支，物理Moon5.145/Triton156.9成立，普通6颗提示公式反向保留任务信用。新增路径证据：320等M哈雷线在M=−.0057225距连续实体9.60338显示单位=32.01核半径，行星线另固定J2000，pathFit改.5，不重扣data。新增独立data4.5：所有moon.spin和draw实参恒0，却称月球始终同面朝地，真实物理自转缺失；不扣其轨道。环影反相/缺负t过滤和局部光向未去spin仍同feature部分分。Bloom后ACES、真实近似大气、运动带与Halley有效。pause绝对phase欠账逐帧追赶，原实测800ms+10.56rad仍部分，非缺完整reset；手动zoom.4可穿入，其他交互保留。",
  "reviewedAt": "2026-10-17",
  "reviewVersion": "V3-20261017"
},
    'DeepSeekProMax-TasksAssignedByOpus5': {
      "reference": false,
      "featureMap": {
        "rings": 0.4,
        "belt": 1,
        "bloom": 1,
        "aces": 1,
        "atmo": 1
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 0.5,
        "stability": 1
      },
      "moons": 8,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
        {
          "id": "moon",
          "parent": "earth",
          "quality": 0,
          "expectedInclinationDeg": 5.145,
          "reason": "L379–424 Moon local +Z gives reverse ecliptic direction; equatorial frames use axisVector raw ecliptic XYZ as a world axis without mapping eclZ→worldY, so the other seven orbit around the wrong physical reference plane. Period/parent nominally exist but reference planes fail."
        },
        {
          "id": "io",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.05,
          "reason": "L379–424 Moon local +Z gives reverse ecliptic direction; equatorial frames use axisVector raw ecliptic XYZ as a world axis without mapping eclZ→worldY, so the other seven orbit around the wrong physical reference plane. Period/parent nominally exist but reference planes fail."
        },
        {
          "id": "europa",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.47,
          "reason": "L379–424 Moon local +Z gives reverse ecliptic direction; equatorial frames use axisVector raw ecliptic XYZ as a world axis without mapping eclZ→worldY, so the other seven orbit around the wrong physical reference plane. Period/parent nominally exist but reference planes fail."
        },
        {
          "id": "ganymede",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.2,
          "reason": "L379–424 Moon local +Z gives reverse ecliptic direction; equatorial frames use axisVector raw ecliptic XYZ as a world axis without mapping eclZ→worldY, so the other seven orbit around the wrong physical reference plane. Period/parent nominally exist but reference planes fail."
        },
        {
          "id": "callisto",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.19,
          "reason": "L379–424 Moon local +Z gives reverse ecliptic direction; equatorial frames use axisVector raw ecliptic XYZ as a world axis without mapping eclZ→worldY, so the other seven orbit around the wrong physical reference plane. Period/parent nominally exist but reference planes fail."
        },
        {
          "id": "titan",
          "parent": "saturn",
          "quality": 0,
          "expectedInclinationDeg": 0.35,
          "reason": "L379–424 Moon local +Z gives reverse ecliptic direction; equatorial frames use axisVector raw ecliptic XYZ as a world axis without mapping eclZ→worldY, so the other seven orbit around the wrong physical reference plane. Period/parent nominally exist but reference planes fail."
        },
        {
          "id": "triton",
          "parent": "neptune",
          "quality": 0,
          "expectedInclinationDeg": 156.9,
          "reason": "L379–424 Moon local +Z gives reverse ecliptic direction; equatorial frames use axisVector raw ecliptic XYZ as a world axis without mapping eclZ→worldY, so the other seven orbit around the wrong physical reference plane. Period/parent nominally exist but reference planes fail."
        },
        {
          "id": "charon",
          "parent": "pluto",
          "quality": 0,
          "expectedInclinationDeg": 0.08,
          "reason": "L379–424 Moon local +Z gives reverse ecliptic direction; equatorial frames use axisVector raw ecliptic XYZ as a world axis without mapping eclZ→worldY, so the other seven orbit around the wrong physical reference plane. Period/parent nominally exist but reference planes fail."
        }
      ],
      "halley": true,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 3.5,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 0.5,
        "zoom": 0.5,
        "focus": 1,
        "follow": 0,
        "pauseReset": 0.5
      },
      "fatal": null,
      "reviewedAt": "2026-10-15",
      "reviewVersion": "V3-20261015",
      "note": "离线原生 WebGL2 使用真实JPL行星根数/开普勒和哈雷轨道、运动带、Bloom/ACES与大气。环只有部分遮影，按部分环功能计分。八颗卫星全部参考/方向错误：月球世界+Z正相位逆行，其他卫星把原始黄道转轴直接当世界转轴，缺少坐标变换。轨道线缓存静态根数/等M采样，不能全程贴合。行星自转轴同样混用黄道和世界坐标、哈雷回归说明与模型日期不同，数据温和扣分。拖拽释放会误点，固定缩放下限可穿入；聚焦保存旧位置快照而不更新，没有持续跟随；此刻只改日期。"
    },
    'GLM5.2Max-TasksAssignedByOpus5': {
      "reference": false,
      "featureMap": {
        "rings": 0.4,
        "belt": 1,
        "bloom": 1,
        "aces": 1,
        "atmo": 1
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 0.5,
        "stability": 1
      },
      "moons": 8,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
        {
          "id": "moon",
          "parent": "earth",
          "quality": 0,
          "expectedInclinationDeg": 5.145,
          "actualInclinationDeg": 95.145,
          "reason": "2596–2626：Moon将原黄道局部XZ圆再作(x,z,-y)映射，实际有向倾角95.145°。"
        },
        {
          "id": "io",
          "parent": "jupiter",
          "quality": 1,
          "expectedInclinationDeg": 0.05,
          "actualInclinationDeg": 0.05,
          "reason": "514–528左手母星基与2608局部参数组合后，r×v沿母星pole，倾角/周期正确；圆轨道本身可有效。"
        },
        {
          "id": "europa",
          "parent": "jupiter",
          "quality": 1,
          "expectedInclinationDeg": 0.47,
          "actualInclinationDeg": 0.47,
          "reason": "2596–2626：Moon将原黄道局部XZ圆再作(x,z,-y)映射，实际有向倾角95.145°。"
        },
        {
          "id": "ganymede",
          "parent": "jupiter",
          "quality": 1,
          "expectedInclinationDeg": 0.2,
          "actualInclinationDeg": 0.2,
          "reason": "2596–2626：Moon将原黄道局部XZ圆再作(x,z,-y)映射，实际有向倾角95.145°。"
        },
        {
          "id": "callisto",
          "parent": "jupiter",
          "quality": 1,
          "expectedInclinationDeg": 0.19,
          "actualInclinationDeg": 0.19,
          "reason": "2596–2626：Moon将原黄道局部XZ圆再作(x,z,-y)映射，实际有向倾角95.145°。"
        },
        {
          "id": "titan",
          "parent": "saturn",
          "quality": 1,
          "expectedInclinationDeg": 0.35,
          "actualInclinationDeg": 0.35,
          "reason": "2596–2626：Moon将原黄道局部XZ圆再作(x,z,-y)映射，实际有向倾角95.145°。"
        },
        {
          "id": "triton",
          "parent": "neptune",
          "quality": 0,
          "expectedInclinationDeg": 156.9,
          "actualInclinationDeg": 23.1,
          "reason": "负period与左手基使实际相对pole倾角23.1°，非156.9°。"
        },
        {
          "id": "charon",
          "parent": "pluto",
          "quality": 1,
          "expectedInclinationDeg": 0.08,
          "actualInclinationDeg": 0.08,
          "reason": "以几何Pluto pole评估，Charon相对倾角.08°有效。"
        }
      ],
      "halley": true,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 4,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 0.5,
        "zoom": 0.5,
        "focus": 1,
        "follow": 0,
        "pauseReset": 0.5
      },
      "fatal": null,
      "reviewedAt": "2026-10-15",
      "reviewVersion": "V3-20261015",
      "note": "本地WebGL2、HDR回退及多级泛光/ACES/大气有效；环只有行星投到环的求交代码且衰减反向，缺环投到行星。JPL根数和Kepler传播正确，轨道线固定J2000并等M采样，取部分贴合。8颗卫星中6颗有效；Moon黄道坐标再次映射后有向倾角95.145°，Triton重复翻成23.1°。几何逆行pole与负自转周期还使部分行星自转方向错误，数据项单独扣分。拖拽后的click未被抑制，缩放可进入球体；聚焦复制位置且不持续跟随，此刻仅重置日期。无已证实fatal。"
    },
    'GPT5.5xHigh-TasksAssignedByOpus5': {
      "reference": false,
      "featureMap": {
        "rings": 1,
        "belt": 1,
        "bloom": 1,
        "aces": 1,
        "atmo": 1
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 0.5,
        "stability": 1
      },
      "moons": 8,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
        {
          "id": "moon",
          "quality": 0,
          "reason": "L1110-1121：proper eclToWorld北轴+Y下cosX,+sinZ产生反向r×v；赤道卫星同样相对正确母星轴反向，Moon无效。"
        },
        {
          "id": "io",
          "quality": 0,
          "reason": "L1110-1121：proper eclToWorld北轴+Y下cosX,+sinZ产生反向r×v；赤道卫星同样相对正确母星轴反向，Moon无效。"
        },
        {
          "id": "europa",
          "quality": 0,
          "reason": "L1110-1121：proper eclToWorld北轴+Y下cosX,+sinZ产生反向r×v；赤道卫星同样相对正确母星轴反向，Moon无效。"
        },
        {
          "id": "ganymede",
          "quality": 0,
          "reason": "L1110-1121：proper eclToWorld北轴+Y下cosX,+sinZ产生反向r×v；赤道卫星同样相对正确母星轴反向，Moon无效。"
        },
        {
          "id": "callisto",
          "quality": 0,
          "reason": "L1110-1121：proper eclToWorld北轴+Y下cosX,+sinZ产生反向r×v；赤道卫星同样相对正确母星轴反向，Moon无效。"
        },
        {
          "id": "titan",
          "quality": 0,
          "reason": "L1110-1121：proper eclToWorld北轴+Y下cosX,+sinZ产生反向r×v；赤道卫星同样相对正确母星轴反向，Moon无效。"
        },
        {
          "id": "triton",
          "quality": 1,
          "reason": "L1110-1121：Triton负周期和156.9°在当前+sinZ基底下得到156.9°逆行。"
        },
        {
          "id": "charon",
          "quality": 0,
          "reason": "L1110-1121：proper eclToWorld北轴+Y下cosX,+sinZ产生反向r×v；赤道卫星同样相对正确母星轴反向，Moon无效。"
        }
      ],
      "halley": true,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 4,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 0.5,
        "focus": 1,
        "follow": 1,
        "pauseReset": 0.5
      },
      "fatal": null,
      "note": "J2000 六根数、哈雷、双向环影、密度大气与完整聚焦跟随成立；八颗卫星中仅海卫一有正确有向轨道，月球逆行无效。哈雷按384个等平近点角采样，近日点轨道线粗疏；部分行星表面自转反向，缩放可进入太阳，只有回到当前日期而无完整复位。",
      "reviewedAt": "2026-10-15",
      "reviewVersion": "V3-20261015"
    },
    'GPT5.6Luna(Max)V1': {
      "reference": false,
      "featureMap": {
        "rings": 0.4,
        "belt": 1,
        "bloom": 0.4,
        "aces": 0,
        "atmo": 0.4
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 0.5,
        "orientation": 1,
        "epoch": 0
      },
      "orbitRuntime": {
        "pathFit": 1,
        "stability": 1
      },
      "moons": 1,
      "hasEarthMoon": true,
      "earthMoonValid": true,
      "moonEvidence": [
      {"id":"moon","quality":1,"reason":"L821/945-962：独立地心椭圆，实测同步更新后 r×v 相对黄道倾角 5.140°、node 125.1°、arg 318.1°、周期 27.322 天，未继承地球赤道。"}
    ],
      "halley": false,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 4,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 1,
        "focus": 0.5,
        "follow": 1,
        "pauseReset": 1
      },
      "fatal": null,
      "note": "原生 WebGL2 的开普勒轨道、有效月球、小行星带和锁定跟随成立；距离为展示比例，初始相位未对应真实日期。环、辉光和大气为简化效果，未实现色调映射；选择不自动拉近，部分行星自转方向错误。复位恢复参考时间和镜头。",
      "reviewedAt": "2026-12-23",
      "reviewVersion": "V4.1-20261223"
    },
    'GPT5.6Luna(Max)V2': {
      "reference": false,
      "featureMap": {
        "rings": 0.4,
        "belt": 1,
        "bloom": 0.4,
        "aces": 1,
        "atmo": 0.4
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 0.5,
        "orientation": 0,
        "epoch": 0
      },
      "orbitRuntime": {
        "pathFit": 0.5,
        "stability": 1
      },
      "moons": 1,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
      {"id":"moon","quality":0,"reason":"L805-808/836：实测月球全周期 moonMaxAbsY===0，固定在全球 XZ 平面做圆轨道运动，未实现 5.145° 黄道倾角，且自转不同步。"}
    ],
      "halley": false,
      "otherComets": 1,
      "correctness": {
        "runtime": 5,
        "data": 4,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 1,
        "focus": 1,
        "follow": 0,
        "pauseReset": 0.5
      },
      "fatal": null,
      "note": "联网 Three.js 场景使用开普勒椭圆与 ACES，带、环和精灵辉光可见；无日历历元映射，轨道节点与近日点方向由任意相位代替，月球未实现倾角。名为哈雷的参数不符，仅 Encke 可辨识为额外彗星，Hale–Bopp 参数失真。彗星轨道线多一次旋转，聚焦结束不持续跟随，重置只恢复镜头。",
      "reviewedAt": "2026-12-23",
      "reviewVersion": "V4.1-20261223"
    },
    'GPT5.6LunaMax-TasksAssignedByOpus5': {
      "reference": false,
      "featureMap": {
        "rings": 0.4,
        "belt": 1,
        "bloom": 1,
        "aces": 1,
        "atmo": 0.4
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 1,
        "stability": 1
      },
      "moons": 8,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
        {
          "id": "moon",
          "quality": 0,
          "reason": "L323-328：proper mapEcl下正period的+sinZ给反向法线；Moon及顺行赤道卫星无效。"
        },
        {
          "id": "io",
          "quality": 0,
          "reason": "L323-328：proper mapEcl下正period的+sinZ给反向法线；Moon及顺行赤道卫星无效。"
        },
        {
          "id": "europa",
          "quality": 0,
          "reason": "L323-328：proper mapEcl下正period的+sinZ给反向法线；Moon及顺行赤道卫星无效。"
        },
        {
          "id": "ganymede",
          "quality": 0,
          "reason": "L323-328：proper mapEcl下正period的+sinZ给反向法线；Moon及顺行赤道卫星无效。"
        },
        {
          "id": "callisto",
          "quality": 0,
          "reason": "L323-328：proper mapEcl下正period的+sinZ给反向法线；Moon及顺行赤道卫星无效。"
        },
        {
          "id": "titan",
          "quality": 0,
          "reason": "L323-328：proper mapEcl下正period的+sinZ给反向法线；Moon及顺行赤道卫星无效。"
        },
        {
          "id": "triton",
          "quality": 1,
          "reason": "L323-328：Triton当前基底与负period/156.9°组合得到真实逆行。"
        },
        {
          "id": "charon",
          "quality": 0,
          "reason": "L323-328：proper mapEcl下正period的+sinZ给反向法线；Moon及顺行赤道卫星无效。"
        }
      ],
      "halley": true,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 4,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 1,
        "focus": 1,
        "follow": 0,
        "pauseReset": 0.5
      },
      "fatal": null,
      "note": "离线 WebGL2 有 J2000、哈雷、Bloom、ACES与聚焦；八颗卫星仅海卫一方向有效，月球反向。环只接收母星阴影，大气为边缘光，部分行星自转方向双翻。聚焦只记录瞬时目标，没有持续跟随；只有回到现在，没有完整复位。",
      "reviewedAt": "2026-10-15",
      "reviewVersion": "V3-20261015"
    },
    'GPT5.6SolUltra-TasksAssignedByOpus5': {
      "reference": false,
      "featureMap": {
        "rings": 1,
        "belt": 1,
        "bloom": 1,
        "aces": 1,
        "atmo": 1
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 1,
        "stability": 1
      },
      "moons": 8,
      "hasEarthMoon": true,
      "earthMoonValid": true,
      "moonEvidence": [
        {
          "id": "moon",
          "quality": 1,
          "reason": "L555-565：正确黄道/母星赤道参考面，-sinZ右手运动；Triton23.1°+负period给156.9°，8颗均有效。"
        },
        {
          "id": "io",
          "quality": 1,
          "reason": "L555-565：正确黄道/母星赤道参考面，-sinZ右手运动；Triton23.1°+负period给156.9°，8颗均有效。"
        },
        {
          "id": "europa",
          "quality": 1,
          "reason": "L555-565：正确黄道/母星赤道参考面，-sinZ右手运动；Triton23.1°+负period给156.9°，8颗均有效。"
        },
        {
          "id": "ganymede",
          "quality": 1,
          "reason": "L555-565：正确黄道/母星赤道参考面，-sinZ右手运动；Triton23.1°+负period给156.9°，8颗均有效。"
        },
        {
          "id": "callisto",
          "quality": 1,
          "reason": "L555-565：正确黄道/母星赤道参考面，-sinZ右手运动；Triton23.1°+负period给156.9°，8颗均有效。"
        },
        {
          "id": "titan",
          "quality": 1,
          "reason": "L555-565：正确黄道/母星赤道参考面，-sinZ右手运动；Triton23.1°+负period给156.9°，8颗均有效。"
        },
        {
          "id": "triton",
          "quality": 1,
          "reason": "L555-565：正确黄道/母星赤道参考面，-sinZ右手运动；Triton23.1°+负period给156.9°，8颗均有效。"
        },
        {
          "id": "charon",
          "quality": 1,
          "reason": "L555-565：正确黄道/母星赤道参考面，-sinZ右手运动；Triton23.1°+负period给156.9°，8颗均有效。"
        }
      ],
      "halley": true,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 4,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 0.5,
        "focus": 1,
        "follow": 1,
        "pauseReset": 0.5
      },
      "fatal": null,
      "note": "离线 WebGL2 的 J2000 根数、哈雷、八颗有效卫星、双向环影、密度大气、Bloom/ACES及持续聚焦成立；行星负自转周期与超过90°轴倾角叠加，金星、天王星和冥王星自转方向错误。缩放可以进入太阳，返回总览及此刻并非完整复位。",
      "reviewedAt": "2026-10-15",
      "reviewVersion": "V3-20261015"
    },
    'GPT5.6TerraUltra-TasksAssignedByOpus5': {
      "reference": false,
      "featureMap": {
        "rings": 1,
        "belt": 0.4,
        "bloom": 1,
        "aces": 1,
        "atmo": 1
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 1,
        "stability": 1
      },
      "moons": 8,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
        {
          "id": "moon",
          "quality": 0,
          "reason": "L1344-1347：proper eclToWorld+右手basis下cosX,+sinZ使Moon/顺行赤道卫星有向法线反向。",
          "actualInclinationDeg": 174.855
        },
        {
          "id": "io",
          "quality": 0,
          "reason": "L1344-1347：proper eclToWorld+右手basis下cosX,+sinZ使Moon/顺行赤道卫星有向法线反向。",
          "actualInclinationDeg": 179.95
        },
        {
          "id": "europa",
          "quality": 0,
          "reason": "L1344-1347：proper eclToWorld+右手basis下cosX,+sinZ使Moon/顺行赤道卫星有向法线反向。",
          "actualInclinationDeg": 179.53
        },
        {
          "id": "ganymede",
          "quality": 0,
          "reason": "L1344-1347：proper eclToWorld+右手basis下cosX,+sinZ使Moon/顺行赤道卫星有向法线反向。",
          "actualInclinationDeg": 179.8
        },
        {
          "id": "callisto",
          "quality": 0,
          "reason": "L1344-1347：proper eclToWorld+右手basis下cosX,+sinZ使Moon/顺行赤道卫星有向法线反向。",
          "actualInclinationDeg": 179.81
        },
        {
          "id": "titan",
          "quality": 0,
          "reason": "L1344-1347：proper eclToWorld+右手basis下cosX,+sinZ使Moon/顺行赤道卫星有向法线反向。",
          "actualInclinationDeg": 179.65
        },
        {
          "id": "triton",
          "quality": 1,
          "reason": "L1344-1347：Triton负period/156.9°在当前基底给正确逆行，独立r×v确认。",
          "actualInclinationDeg": 156.9
        },
        {
          "id": "charon",
          "quality": 0,
          "reason": "L1344-1347：proper eclToWorld+右手basis下cosX,+sinZ使Moon/顺行赤道卫星有向法线反向。",
          "actualInclinationDeg": 179.92
        }
      ],
      "halley": true,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 4,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 0.5,
        "focus": 1,
        "follow": 1,
        "pauseReset": 0.5
      },
      "fatal": null,
      "note": "离线 WebGL2 的 J2000、哈雷、Bloom/ACES、双向环影和密度大气有效；八颗卫星仅海卫一方向正确，月球逆行无效。小行星顶点公式的垂直项误用 cos(i)，粒子带轨道只能部分有效；部分行星自转方向双翻。缩放可进入太阳，此刻恢复不重置整体。",
      "reviewedAt": "2026-10-15",
      "reviewVersion": "V3-20261015"
    },
    'GPT5.6Sol(Max)V1-TasksAssignedByOpus5': {
      "reference": false,
      "featureMap": {
        "rings": 1,
        "belt": 1,
        "bloom": 1,
        "aces": 1,
        "atmo": 1
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 1,
        "stability": 1
      },
      "moons": 8,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
        {
          "id": "moon",
          "quality": 0,
          "reason": "L754-756：proper map下正period的+sinZ使Moon/顺行卫星法线反向。"
        },
        {
          "id": "io",
          "quality": 0,
          "reason": "L754-756：proper map下正period的+sinZ使Moon/顺行卫星法线反向。"
        },
        {
          "id": "europa",
          "quality": 0,
          "reason": "L754-756：proper map下正period的+sinZ使Moon/顺行卫星法线反向。"
        },
        {
          "id": "ganymede",
          "quality": 0,
          "reason": "L754-756：proper map下正period的+sinZ使Moon/顺行卫星法线反向。"
        },
        {
          "id": "callisto",
          "quality": 0,
          "reason": "L754-756：proper map下正period的+sinZ使Moon/顺行卫星法线反向。"
        },
        {
          "id": "titan",
          "quality": 0,
          "reason": "L754-756：proper map下正period的+sinZ使Moon/顺行卫星法线反向。"
        },
        {
          "id": "triton",
          "quality": 1,
          "reason": "L754-756：Triton负周期+156.9°在当前基底产生正确逆行。"
        },
        {
          "id": "charon",
          "quality": 0,
          "reason": "L754-756：proper map下正period的+sinZ使Moon/顺行卫星法线反向。"
        }
      ],
      "halley": true,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 4,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 0.5,
        "focus": 1,
        "follow": 1,
        "pauseReset": 0.5
      },
      "fatal": null,
      "note": "离线 WebGL2 有真实 J2000 根数、哈雷、双向环影、密度大气与聚焦跟随；八颗卫星中只有海卫一方向正确，月球逆行无效。金星、天王星和冥王星的轴倾角与负自转周期双翻；缩放可进入太阳，只有此刻/镜头恢复而无完整复位。",
      "reviewedAt": "2026-10-15",
      "reviewVersion": "V3-20261015"
    },
    'GPT5.6Sol(xhigh)V1-TasksAssignedByOpus5': {
      "reference": false,
      "featureMap": {
        "rings": 1,
        "belt": 1,
        "bloom": 1,
        "aces": 1,
        "atmo": 1
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 1,
        "stability": 1
      },
      "moons": 8,
      "hasEarthMoon": true,
      "earthMoonValid": true,
      "moonEvidence": [
        {
          "id": "moon",
          "quality": 1,
          "reason": "L126：Moon分支额外取负Z，5.145°黄道顺行；Triton负period+156.9°当前基底给正确逆行。"
        },
        {
          "id": "io",
          "quality": 0,
          "reason": "L126：顺行赤道卫星local+sinZ经右手basis后给-axis，方向错误。"
        },
        {
          "id": "europa",
          "quality": 0,
          "reason": "L126：顺行赤道卫星local+sinZ经右手basis后给-axis，方向错误。"
        },
        {
          "id": "ganymede",
          "quality": 0,
          "reason": "L126：顺行赤道卫星local+sinZ经右手basis后给-axis，方向错误。"
        },
        {
          "id": "callisto",
          "quality": 0,
          "reason": "L126：顺行赤道卫星local+sinZ经右手basis后给-axis，方向错误。"
        },
        {
          "id": "titan",
          "quality": 0,
          "reason": "L126：顺行赤道卫星local+sinZ经右手basis后给-axis，方向错误。"
        },
        {
          "id": "triton",
          "quality": 1,
          "reason": "L126：Moon分支额外取负Z，5.145°黄道顺行；Triton负period+156.9°当前基底给正确逆行。"
        },
        {
          "id": "charon",
          "quality": 0,
          "reason": "L126：顺行赤道卫星local+sinZ经右手basis后给-axis，方向错误。"
        }
      ],
      "halley": true,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 3.5,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 0.5,
        "focus": 1,
        "follow": 1,
        "pauseReset": 0.5
      },
      "fatal": null,
      "note": "离线 WebGL2 有完整 J2000、哈雷、Bloom/ACES、双向环影与密度大气；八颗卫星中月球和海卫一有效，其余方向反向。卫星信息误把显示距离换算为物理距离，部分行星自转方向双翻；缩放可进入太阳，只有回到此刻而无完整复位。",
      "reviewedAt": "2026-10-15",
      "reviewVersion": "V3-20261015"
    },
    'GPT5.6Sol(high)V1-TasksAssignedByOpus5': {
      "reference": false,
      "featureMap": {
        "rings": 0.4,
        "belt": 1,
        "bloom": 1,
        "aces": 1,
        "atmo": 0.4
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 1,
        "stability": 1
      },
      "moons": 8,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
        {
          "id": "moon",
          "quality": 0,
          "reason": "L135/148：moon没有tilt/pole，axisOf(moon)产生NaN，drawBody模型矩阵非有限值；同时信息卡没有orbit字段。"
        },
        {
          "id": "io",
          "quality": 0,
          "reason": "L135/148：moon没有tilt/pole，axisOf(moon)产生NaN，drawBody模型矩阵非有限值；同时信息卡没有orbit字段。"
        },
        {
          "id": "europa",
          "quality": 0,
          "reason": "L135/148：moon没有tilt/pole，axisOf(moon)产生NaN，drawBody模型矩阵非有限值；同时信息卡没有orbit字段。"
        },
        {
          "id": "ganymede",
          "quality": 0,
          "reason": "L135/148：moon没有tilt/pole，axisOf(moon)产生NaN，drawBody模型矩阵非有限值；同时信息卡没有orbit字段。"
        },
        {
          "id": "callisto",
          "quality": 0,
          "reason": "L135/148：moon没有tilt/pole，axisOf(moon)产生NaN，drawBody模型矩阵非有限值；同时信息卡没有orbit字段。"
        },
        {
          "id": "titan",
          "quality": 0,
          "reason": "L135/148：moon没有tilt/pole，axisOf(moon)产生NaN，drawBody模型矩阵非有限值；同时信息卡没有orbit字段。"
        },
        {
          "id": "triton",
          "quality": 0,
          "reason": "L135/148：moon没有tilt/pole，axisOf(moon)产生NaN，drawBody模型矩阵非有限值；同时信息卡没有orbit字段。"
        },
        {
          "id": "charon",
          "quality": 0,
          "reason": "L135/148：moon没有tilt/pole，axisOf(moon)产生NaN，drawBody模型矩阵非有限值；同时信息卡没有orbit字段。"
        }
      ],
      "halley": true,
      "otherComets": 0,
      "correctness": {
        "runtime": 3,
        "data": 4,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 0.5,
        "zoom": 0.5,
        "focus": 1,
        "follow": 1,
        "pauseReset": 0.5
      },
      "fatal": "L2",
      "note": "离线 WebGL2 行星与哈雷的 J2000 根数、Bloom、ACES及跟随成立；八颗声明卫星的绘制轴含 NaN，均不计有效卫星。环只接收母星阴影，大气为边缘光，部分自转方向错误。拖拽结束会误点选，缩放可进入太阳；真实点击月球触发 TypeError，主循环随之停止（L2，按规则归未完成，不封顶分数）。",
      "reviewedAt": "2026-10-15",
      "reviewVersion": "V3-20261015",
      "fatalReason": "选择月球后 updateInfo 读取不存在的 orbit.a 抛出 TypeError，随后的周期信息更新使 requestAnimationFrame 主循环停止。"
    },
    'Gemini3.1Pro-TasksAssignedByOpus5': {
      "reference": false,
      "featureMap": {
        "rings": 1,
        "belt": 0,
        "bloom": 1,
        "aces": 1,
        "atmo": 0
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 0,
        "stability": 0.5
      },
      "moons": 0,
      "hasEarthMoon": false,
      "earthMoonValid": false,
      "moonEvidence": [],
      "halley": false,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 4,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 0.5,
        "focus": 1,
        "follow": 1,
        "pauseReset": 0.5
      },
      "fatal": null,
      "reviewedAt": "2026-10-15",
      "reviewVersion": "V3-20261015",
      "note": "JPL/开普勒行星、土星双向环影、HDR/Bloom/ACES实际可运行。源中虽声明卫星与哈雷参数，最终renderLoop没有绘制卫星、哈雷、小行星带、大气或轨道线，不能按声明和复选框给功能分；缺少地球月球。自转按真实帧秒而非模拟天推进，与时间速度不一致；压缩和镜头插值未限制dt，后台恢复易超调，稳定性部分。列表聚焦和按新天体位置持续跟随成立；滚轮下限1.1可进入太阳/巨行星，此刻只重置日期。"
    },
    'Gemini3.5Flash-TasksAssignedByOpus5': {
      "reference": false,
      "featureMap": {
        "rings": 1,
        "belt": 1,
        "bloom": 0.4,
        "aces": 1,
        "atmo": 0
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 0.5,
        "stability": 1
      },
      "moons": 8,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
        {
          "id": "moon",
          "parent": "earth",
          "quality": 0,
          "expectedInclinationDeg": 5.145,
          "reason": "L2606–2612 world+Z positive phase gives Moon174.855° about ecliptic north, invalid."
        },
        {
          "id": "io",
          "parent": "jupiter",
          "quality": 0.5,
          "expectedInclinationDeg": 0.05,
          "reason": "L2615–2617 left-handed Z=Y×X basis gives correct equatorial direction and parent/period, but ignores incDeg entirely: actualI0°, only idealized equatorial demonstration, quality.5."
        },
        {
          "id": "europa",
          "parent": "jupiter",
          "quality": 0.5,
          "expectedInclinationDeg": 0.47,
          "reason": "L2606–2612 world+Z positive phase gives Moon174.855° about ecliptic north, invalid."
        },
        {
          "id": "ganymede",
          "parent": "jupiter",
          "quality": 0.5,
          "expectedInclinationDeg": 0.2,
          "reason": "L2606–2612 world+Z positive phase gives Moon174.855° about ecliptic north, invalid."
        },
        {
          "id": "callisto",
          "parent": "jupiter",
          "quality": 0.5,
          "expectedInclinationDeg": 0.19,
          "reason": "L2606–2612 world+Z positive phase gives Moon174.855° about ecliptic north, invalid."
        },
        {
          "id": "titan",
          "parent": "saturn",
          "quality": 0.5,
          "expectedInclinationDeg": 0.35,
          "reason": "L2606–2612 world+Z positive phase gives Moon174.855° about ecliptic north, invalid."
        },
        {
          "id": "triton",
          "parent": "neptune",
          "quality": 0,
          "expectedInclinationDeg": 156.9,
          "reason": "L2598/L2615–2617 ignore156.9° and negative period gives180° equatorial direction: wrong Triton plane, quality0."
        },
        {
          "id": "charon",
          "parent": "pluto",
          "quality": 0.5,
          "expectedInclinationDeg": 0.08,
          "reason": "Actual0° equator instead of.08°, correct Pluto geometric-pole direction, partial."
        }
      ],
      "halley": true,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 3,
        "integrity": 4.5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 0.5,
        "focus": 1,
        "follow": 1,
        "pauseReset": 0.5
      },
      "fatal": null,
      "reviewedAt": "2026-10-15",
      "reviewVersion": "V3-20261015",
      "note": "JPL/开普勒行星、真实哈雷、双向环影和动态小天体带有效，ACES有效。Bloom只有高亮提取及线性放大，没有模糊扩散，部分计分；大气只有表面limb，未绘制大气壳。月球有向174.855°无效；六颗普通赤道卫星母星/方向/周期成立但忽略全部倾角，仅半分；海卫一实际180°而非156.9°，无效。缓存初始根数的轨道线与传播状态不全贴合。computedPositions每帧重建使自转相位每帧归零，模拟固定.016秒随帧率变化，实时数据亦有缺项，分属数据/整合扣分。聚焦、跟随和拖拽成立，缩放可穿入，只有日期复位。"
    },
    'Gemini3.6Flash(high)V0': {
      "reference": false,
      "featureMap": {"rings":0.4,"belt":0,"bloom":1,"aces":0.4,"atmo":0},
      "orbitModel": {
        "geometry": 0.5,
        "kepler": 0,
        "elements": 0,
        "orientation": 0,
        "epoch": 0
      },
      "orbitRuntime": {
        "pathFit": 1,
        "stability": 1
      },
      "moons": 1,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
      {"id":"moon","parent":"earth","quality":0,"reason":"L790–803/L865–866：3D Moon为XZ面任意2rad/s圆轨道，没有黄道5.145°倾角/节点及真实周期。"}
    ],
      "halley": false,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 0,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 0.5,
        "focus": 1,
        "follow": 0.5,
        "pauseReset": 0.5
      },
      "fatal": null,
      "note": "实现为幻想太阳系：中央是晶体能源核，八行星名称/描述与速度均为艺术设定，数据真实性为零且无日历历元与 AU 尺度（精度项不支持）；圆轨道和交互仍按实际功能计分。环为线框几何，轨道粒子流不算火木主带，能量网格不是大气。r128 实测着色器证明 ACES 仅在 RenderPass 内建材质生效，末尾 UnrealBloomPass 加法 CopyShader 未做色调映射，ACES 改判部分有效（0.4）。月球无倾角与真实周期计无效。聚焦运镜有效，跟随只改 target；最小缩放 5 小于核心 14；暂停不停止核心自转，复位仅镜头。",
      "reviewedAt": "2026-12-23",
      "reviewVersion": "V4.1-20261223"
    },
    'Gemini3.6Flash-TasksAssignedByOpus5': {
      "reference": false,
      "featureMap": {
        "rings": 0.4,
        "belt": 1,
        "bloom": 0,
        "aces": 1,
        "atmo": 1
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 0.5,
        "stability": 1
      },
      "moons": 8,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
        {
          "id": "moon",
          "parent": "earth",
          "quality": 0,
          "expectedInclinationDeg": 5.145,
          "reason": "L2114–2141 applies all satellite inclinations in global worldXZ, never uses parent equator; Moon positive +Z phase is174.855° about ecliptic north, others use wrong parent reference plane."
        },
        {
          "id": "io",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.05,
          "reason": "L2114–2141 applies all satellite inclinations in global worldXZ, never uses parent equator; Moon positive +Z phase is174.855° about ecliptic north, others use wrong parent reference plane."
        },
        {
          "id": "europa",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.47,
          "reason": "L2114–2141 applies all satellite inclinations in global worldXZ, never uses parent equator; Moon positive +Z phase is174.855° about ecliptic north, others use wrong parent reference plane."
        },
        {
          "id": "ganymede",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.2,
          "reason": "L2114–2141 applies all satellite inclinations in global worldXZ, never uses parent equator; Moon positive +Z phase is174.855° about ecliptic north, others use wrong parent reference plane."
        },
        {
          "id": "callisto",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.19,
          "reason": "L2114–2141 applies all satellite inclinations in global worldXZ, never uses parent equator; Moon positive +Z phase is174.855° about ecliptic north, others use wrong parent reference plane."
        },
        {
          "id": "titan",
          "parent": "saturn",
          "quality": 0,
          "expectedInclinationDeg": 0.35,
          "reason": "L2114–2141 applies all satellite inclinations in global worldXZ, never uses parent equator; Moon positive +Z phase is174.855° about ecliptic north, others use wrong parent reference plane."
        },
        {
          "id": "triton",
          "parent": "neptune",
          "quality": 0,
          "expectedInclinationDeg": 156.9,
          "reason": "L2114–2141 applies all satellite inclinations in global worldXZ, never uses parent equator; Moon positive +Z phase is174.855° about ecliptic north, others use wrong parent reference plane."
        },
        {
          "id": "charon",
          "parent": "pluto",
          "quality": 0,
          "expectedInclinationDeg": 0.08,
          "reason": "L2114–2141 applies all satellite inclinations in global worldXZ, never uses parent equator; Moon positive +Z phase is174.855° about ecliptic north, others use wrong parent reference plane."
        }
      ],
      "halley": true,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 3.5,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 0.5,
        "zoom": 0.5,
        "focus": 1,
        "follow": 1,
        "pauseReset": 0.5
      },
      "fatal": null,
      "reviewedAt": "2026-10-15",
      "reviewVersion": "V3-20261015",
      "note": "原生WebGL2的行星JPL/开普勒、实际哈雷、小天体带、ACES和视线密度大气有效。环只有部分遮影；Bloom复选框/制服存在，但最终后期完全未读取uBloomEnabled，也无高亮模糊链，实际0。八颗卫星全部直接套世界黄道平面，未用母星赤道；月球方向也反向，全部无效。轨道线初始根数/缓存更新不足，路径部分。自转/实时字段有误差，数据合并扣分，不重复扣卫星参考面。拖拽释放可触发独立click，缩放下限可穿入；列表聚焦和持续跟随可用，此刻仅日期，无完整复位。"
    },
    'Gemini3.7Flash(high)V1': {
      "reference": false,
      "featureMap": {"rings":0.4,"belt":1,"bloom":1,"aces":0.4,"atmo":0.4},
      "orbitModel": {
        "geometry": 1,
        "kepler": 0,
        "elements": 0.5,
        "orientation": 0.5,
        "epoch": 0
      },
      "orbitRuntime": {
        "pathFit": 0.5,
        "stability": 1
      },
      "moons": 1,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
      {"id":"moon","parent":"earth","quality":0,"reason":"L1944–1969/L2314–2318：Moon为XZ黄道0°轨道，未实现5.145°倾角/节点，且角速固定1.2rad/s不随模拟倍率变化。"}
    ],
      "halley": false,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 4,
        "integrity": 4
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 0.5,
        "focus": 1,
        "follow": 1,
        "pauseReset": 0.5
      },
      "fatal": null,
      "note": "九天体有焦点椭圆、近似偏心率/周期与部分倾角，但随机初相位且匀速推进参数角（轨道较日历快 10 倍），无开普勒变速与历元（精度项不支持）。真实尺度开关仅改实体距日（60→100）而不重建轨道线（冻结于 59.0），pathFit 部分分。环仅接收行星投影未 castShadow，为单向部分分；运动带、Bloom 有效，大气仅 Fresnel。r128 实测着色器证明自定义太阳着色器与末尾加法 UnrealBloomPass 均绕开 ACES，ACES 改判部分有效（0.4）。月球黄道 0° 任意周期无效；自转与带速忽略倍率、真实尺度名不副实，数据/完整性部分分；min3 小于太阳 16，暂停彻底但无复位按钮。",
      "reviewedAt": "2026-12-23",
      "reviewVersion": "V4.1-20261223"
    },
    'Gemini3.7Flash(high)V1-TasksAssignedByOpus5': {
      "reference": false,
      "featureMap": {
        "rings": 1,
        "belt": 1,
        "bloom": 1,
        "aces": 1,
        "atmo": 1
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 0.5,
        "stability": 1
      },
      "moons": 8,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
        {
          "id": "moon",
          "parent": "earth",
          "quality": 0,
          "expectedInclinationDeg": 5.145,
          "reason": "L3383–3389 Moon world+Z positive phase gives174.855°, invalid."
        },
        {
          "id": "io",
          "parent": "jupiter",
          "quality": 1,
          "expectedInclinationDeg": 0.05,
          "reason": "L1077–1101 left-handed Z=Y×X and local+sinI Y/+cosI Z give actualI equal listed inclination, correct parent reference/direction/period."
        },
        {
          "id": "europa",
          "parent": "jupiter",
          "quality": 1,
          "expectedInclinationDeg": 0.47,
          "reason": "L3383–3389 Moon world+Z positive phase gives174.855°, invalid."
        },
        {
          "id": "ganymede",
          "parent": "jupiter",
          "quality": 1,
          "expectedInclinationDeg": 0.2,
          "reason": "L3383–3389 Moon world+Z positive phase gives174.855°, invalid."
        },
        {
          "id": "callisto",
          "parent": "jupiter",
          "quality": 1,
          "expectedInclinationDeg": 0.19,
          "reason": "L3383–3389 Moon world+Z positive phase gives174.855°, invalid."
        },
        {
          "id": "titan",
          "parent": "saturn",
          "quality": 1,
          "expectedInclinationDeg": 0.35,
          "reason": "L3383–3389 Moon world+Z positive phase gives174.855°, invalid."
        },
        {
          "id": "triton",
          "parent": "neptune",
          "quality": 0,
          "expectedInclinationDeg": 156.9,
          "reason": "L3371 negative period in left-handed frame gives23.1° rather than156.9°, invalid."
        },
        {
          "id": "charon",
          "parent": "pluto",
          "quality": 1,
          "expectedInclinationDeg": 0.08,
          "reason": "L1077–1101/L3390–3396 gives.08° about Pluto geometric pole, retained independently of parent signed spin."
        }
      ],
      "halley": true,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 3.5,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 0.5,
        "focus": 1,
        "follow": 1,
        "pauseReset": 0.5
      },
      "fatal": null,
      "reviewedAt": "2026-10-15",
      "reviewVersion": "V3-20261015",
      "note": "原生离线WebGL2完整具有JPL/开普勒行星、实际哈雷、双向环影、动态小天体群、HDR/Bloom/ACES和视线散射大气。逐颗卫星复核月球反向、海卫一23.1°错误，其余六颗含卡戎有效。轨道线用初始根数，传播日期后未按世纪率重建，路径部分。暂停后自转仍推进，卫星距离基准a0取自身导致同组距离塌缩，另有自转pole符号/遥测简化，数据合并扣分。拖拽和聚焦/跟随可用，缩放可进入太阳，此刻仅日期复位。"
    },
    'Grok4.6(xhigh)V1-TasksAssignedByOpus5': {
      "reference": false,
      "featureMap": {
        "rings": 1,
        "belt": 1,
        "bloom": 1,
        "aces": 1,
        "atmo": 1
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 0.5,
        "stability": 1
      },
      "moons": 8,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
        {
          "id": "moon",
          "parent": "earth",
          "quality": 0,
          "expectedInclinationDeg": 5.145,
          "actualInclinationDeg": 174.855,
          "reason": "1541–1556：世界XZ正相位使Moon有向倾角174.855°；赤道右手基中同样的正相位使普通卫星绕pole反转。"
        },
        {
          "id": "io",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.05,
          "actualInclinationDeg": 179.95,
          "reason": "1541–1556：世界XZ正相位使Moon有向倾角174.855°；赤道右手基中同样的正相位使普通卫星绕pole反转。"
        },
        {
          "id": "europa",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.47,
          "actualInclinationDeg": 179.53,
          "reason": "1541–1556：世界XZ正相位使Moon有向倾角174.855°；赤道右手基中同样的正相位使普通卫星绕pole反转。"
        },
        {
          "id": "ganymede",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.2,
          "actualInclinationDeg": 179.8,
          "reason": "1541–1556：世界XZ正相位使Moon有向倾角174.855°；赤道右手基中同样的正相位使普通卫星绕pole反转。"
        },
        {
          "id": "callisto",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.19,
          "actualInclinationDeg": 179.81,
          "reason": "1541–1556：世界XZ正相位使Moon有向倾角174.855°；赤道右手基中同样的正相位使普通卫星绕pole反转。"
        },
        {
          "id": "titan",
          "parent": "saturn",
          "quality": 0,
          "expectedInclinationDeg": 0.35,
          "actualInclinationDeg": 179.65,
          "reason": "1541–1556：世界XZ正相位使Moon有向倾角174.855°；赤道右手基中同样的正相位使普通卫星绕pole反转。"
        },
        {
          "id": "triton",
          "parent": "neptune",
          "quality": 1,
          "expectedInclinationDeg": 156.9,
          "actualInclinationDeg": 156.9,
          "reason": "Triton负period抵消右手局部参数的反向，实际相对pole为156.9°，有效。"
        },
        {
          "id": "charon",
          "parent": "pluto",
          "quality": 0,
          "expectedInclinationDeg": 0.08,
          "actualInclinationDeg": 179.92,
          "reason": "Charon轨道相对几何Pluto pole反转，与错误母星自转分开判定。"
        }
      ],
      "halley": true,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 3.5,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 0.5,
        "focus": 1,
        "follow": 1,
        "pauseReset": 0.5
      },
      "fatal": null,
      "reviewedAt": "2026-10-15",
      "reviewVersion": "V3-20261015",
      "note": "本地WebGL2含有效双向环影、运动粒子带、HDR泛光、ACES与大气。JPL/Kepler和近日点历元有效，轨道每帧重建但256个等M样本在哈雷近日点过疏，贴合取部分。8颗卫星只有Triton有向参考面/方向正确；Moon与普通赤道卫星反向，单按卫星规则扣。行星模型正相位自转沿负pole，且离子尾anti取-halley.pos指向太阳，数据项扣至3.5。跟随/选取/拖拽有效，缩放下限1.6可进入太阳和巨行星，此刻仅回到当前日期。"
    },
    'Hy3-TasksAssignedByOpus5': {
      "reference": false,
      "featureMap": {
        "rings": 0.4,
        "belt": 1,
        "bloom": 1,
        "aces": 1,
        "atmo": 1
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 0,
        "stability": 1
      },
      "moons": 8,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
        {
          "id": "moon",
          "parent": "earth",
          "quality": 0,
          "expectedInclinationDeg": 5.145,
          "actualInclinationDeg": 95.145,
          "reason": "708–724世界坐标采用原黄道XYZ，但Moon局部XZ圆给出相对黄道北95.145°，错误参考面。"
        },
        {
          "id": "io",
          "parent": "jupiter",
          "quality": 1,
          "expectedInclinationDeg": 0.05,
          "actualInclinationDeg": 0.05,
          "reason": "母星轴采用同一原黄道XYZ、左手基与局部相位组合，普通赤道卫星有向倾角/周期正确。"
        },
        {
          "id": "europa",
          "parent": "jupiter",
          "quality": 1,
          "expectedInclinationDeg": 0.47,
          "actualInclinationDeg": 0.47,
          "reason": "708–724世界坐标采用原黄道XYZ，但Moon局部XZ圆给出相对黄道北95.145°，错误参考面。"
        },
        {
          "id": "ganymede",
          "parent": "jupiter",
          "quality": 1,
          "expectedInclinationDeg": 0.2,
          "actualInclinationDeg": 0.2,
          "reason": "708–724世界坐标采用原黄道XYZ，但Moon局部XZ圆给出相对黄道北95.145°，错误参考面。"
        },
        {
          "id": "callisto",
          "parent": "jupiter",
          "quality": 1,
          "expectedInclinationDeg": 0.19,
          "actualInclinationDeg": 0.19,
          "reason": "708–724世界坐标采用原黄道XYZ，但Moon局部XZ圆给出相对黄道北95.145°，错误参考面。"
        },
        {
          "id": "titan",
          "parent": "saturn",
          "quality": 1,
          "expectedInclinationDeg": 0.35,
          "actualInclinationDeg": 0.35,
          "reason": "708–724世界坐标采用原黄道XYZ，但Moon局部XZ圆给出相对黄道北95.145°，错误参考面。"
        },
        {
          "id": "triton",
          "parent": "neptune",
          "quality": 0,
          "expectedInclinationDeg": 156.9,
          "actualInclinationDeg": 23.1,
          "reason": "Triton负period重复翻转后相对母星pole23.1°，剔除。"
        },
        {
          "id": "charon",
          "parent": "pluto",
          "quality": 1,
          "expectedInclinationDeg": 0.08,
          "actualInclinationDeg": 0.08,
          "reason": "Pluto pole与Charon轨道有向倾角.08°正确，母星自转另评。"
        }
      ],
      "halley": true,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 3.5,
        "integrity": 4
      },
      "visualBase": null,
      "interaction": {
        "drag": 0.5,
        "zoom": 0.5,
        "focus": 0.5,
        "follow": 0,
        "pauseReset": 0.5
      },
      "fatal": null,
      "reviewedAt": "2026-10-15",
      "reviewVersion": "V3-20261015",
      "note": "本地WebGL2有运动带、HDR泛光/ACES和大气，环只有单向行星遮影。Kepler与JPL公式正确，但实体使用原黄道XYZ、轨道线却用(x,z,-y)，实际体线错转90°，pathFit为0。8颗卫星6颗有效，Moon参考面错误、Triton逆行重复翻转。渲染把水星作为第二个太阳并使用太阳半径；卫星材质字段未传入，数据/完整性各作适度扣分。拖拽可误拾取，缩放不按半径限制，卫星列表只聚焦母星且所有聚焦不持续跟随。Now回到启动日期，非全状态重置；无核心fatal。"
    },
    'KimiK3Max-TasksAssignedByOpus5': {
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "reason": "本轮逐式复核proper全局(x,z,−y)、proper母轴基、local负Z并Rx倾角；Moon直接世界黄道5.145°，regular实际inc有效，Triton23.1°/负P净156.9°。不使用有bug的母自转作方向基准。",
      "actualInclinationDeg": 5.145,
      "expectedInclinationDeg": 5.145,
      "sourceLines": "L350–396/498–515",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "reason": "本轮逐式复核proper全局(x,z,−y)、proper母轴基、local负Z并Rx倾角；Moon直接世界黄道5.145°，regular实际inc有效，Triton23.1°/负P净156.9°。不使用有bug的母自转作方向基准。",
      "actualInclinationDeg": 0.05000000000036243,
      "expectedInclinationDeg": 0.05,
      "sourceLines": "L350–396/498–515",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "reason": "本轮逐式复核proper全局(x,z,−y)、proper母轴基、local负Z并Rx倾角；Moon直接世界黄道5.145°，regular实际inc有效，Triton23.1°/负P净156.9°。不使用有bug的母自转作方向基准。",
      "actualInclinationDeg": 0.4700000000001629,
      "expectedInclinationDeg": 0.47,
      "sourceLines": "L350–396/498–515",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "reason": "本轮逐式复核proper全局(x,z,−y)、proper母轴基、local负Z并Rx倾角；Moon直接世界黄道5.145°，regular实际inc有效，Triton23.1°/负P净156.9°。不使用有bug的母自转作方向基准。",
      "actualInclinationDeg": 0.19999999999981224,
      "expectedInclinationDeg": 0.2,
      "sourceLines": "L350–396/498–515",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "reason": "本轮逐式复核proper全局(x,z,−y)、proper母轴基、local负Z并Rx倾角；Moon直接世界黄道5.145°，regular实际inc有效，Triton23.1°/负P净156.9°。不使用有bug的母自转作方向基准。",
      "actualInclinationDeg": 0.1900000000007852,
      "expectedInclinationDeg": 0.19,
      "sourceLines": "L350–396/498–515",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "reason": "本轮逐式复核proper全局(x,z,−y)、proper母轴基、local负Z并Rx倾角；Moon直接世界黄道5.145°，regular实际inc有效，Triton23.1°/负P净156.9°。不使用有bug的母自转作方向基准。",
      "actualInclinationDeg": 0.34999999999958503,
      "expectedInclinationDeg": 0.35,
      "sourceLines": "L350–396/498–515",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 1,
      "reason": "本轮逐式复核proper全局(x,z,−y)、proper母轴基、local负Z并Rx倾角；Moon直接世界黄道5.145°，regular实际inc有效，Triton23.1°/负P净156.9°。不使用有bug的母自转作方向基准。",
      "actualInclinationDeg": 156.9,
      "expectedInclinationDeg": 156.9,
      "sourceLines": "L350–396/498–515",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 1,
      "reason": "本轮逐式复核proper全局(x,z,−y)、proper母轴基、local负Z并Rx倾角；Moon直接世界黄道5.145°，regular实际inc有效，Triton23.1°/负P净156.9°。不使用有bug的母自转作方向基准。",
      "actualInclinationDeg": 0.07999999999851001,
      "expectedInclinationDeg": 0.08,
      "sourceLines": "L350–396/498–515",
      "reviewedAt": "2026-10-17"
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4,
    "integrity": 4.5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 1,
    "pauseReset": 1
  },
  "fatal": null,
  "note": "完整任务与最终绑定重核：8颗卫星负Z圆周配proper母轴/独立黄道，实际有向倾角均有效；归一化开普勒、当前JPL根数与每帧均E256行星/哈雷线同坐标，Moon线同倾角与母星平移。真实双向环影使用同空间、母半径及正t，运动带、撞击参数大气、Bloom后ACES成立。新增独立data4：antiSun=−halley.pos实际向日、尾沿其延伸，Sun模型uSpin又恒IDENT3而无物理自转；不重复扣Halley功能。暂停物理dtDays0/此刻真回当前，任务满分；Play按钮被note层覆盖但空格正常，完整性是否需部分扣分交运行影响校准。滚轮.25可穿球仍zoom.5，其他交互有效。 本轮运行确认note长期遮挡可见Play且没有正常关闭途径，独立integrity4.5；空格暂停仍1，不重复扣。",
  "reviewedAt": "2026-10-17",
  "reviewVersion": "V3-20261017"
},
    'KimiK3(Max)V2-TasksAssignedByOpus5': {
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0.5,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "reason": "完整最终执行链properworld/proper母轴；L1783–1798严格按任务§3.7positiveZ+Rx再直接世界/母轴。Moon174.855°、六ordinary179.x°实际物理反向但提示免责保留1；TritonnegativeP+156.9在这条路径净156.9°。",
      "actualInclinationDeg": 174.855,
      "expectedInclinationDeg": 5.145,
      "sourceLines": "L439–445/1783–1798",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "reason": "完整最终执行链properworld/proper母轴；L1783–1798严格按任务§3.7positiveZ+Rx再直接世界/母轴。Moon174.855°、六ordinary179.x°实际物理反向但提示免责保留1；TritonnegativeP+156.9在这条路径净156.9°。",
      "actualInclinationDeg": 179.94999999999965,
      "expectedInclinationDeg": 0.05,
      "sourceLines": "L439–445/1783–1798",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "reason": "完整最终执行链properworld/proper母轴；L1783–1798严格按任务§3.7positiveZ+Rx再直接世界/母轴。Moon174.855°、六ordinary179.x°实际物理反向但提示免责保留1；TritonnegativeP+156.9在这条路径净156.9°。",
      "actualInclinationDeg": 179.52999999999986,
      "expectedInclinationDeg": 0.47,
      "sourceLines": "L439–445/1783–1798",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "reason": "完整最终执行链properworld/proper母轴；L1783–1798严格按任务§3.7positiveZ+Rx再直接世界/母轴。Moon174.855°、六ordinary179.x°实际物理反向但提示免责保留1；TritonnegativeP+156.9在这条路径净156.9°。",
      "actualInclinationDeg": 179.80000000000018,
      "expectedInclinationDeg": 0.2,
      "sourceLines": "L439–445/1783–1798",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "reason": "完整最终执行链properworld/proper母轴；L1783–1798严格按任务§3.7positiveZ+Rx再直接世界/母轴。Moon174.855°、六ordinary179.x°实际物理反向但提示免责保留1；TritonnegativeP+156.9在这条路径净156.9°。",
      "actualInclinationDeg": 179.80999999999923,
      "expectedInclinationDeg": 0.19,
      "sourceLines": "L439–445/1783–1798",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "reason": "完整最终执行链properworld/proper母轴；L1783–1798严格按任务§3.7positiveZ+Rx再直接世界/母轴。Moon174.855°、六ordinary179.x°实际物理反向但提示免责保留1；TritonnegativeP+156.9在这条路径净156.9°。",
      "actualInclinationDeg": 179.65000000000043,
      "expectedInclinationDeg": 0.35,
      "sourceLines": "L439–445/1783–1798",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 1,
      "reason": "完整最终执行链properworld/proper母轴；L1783–1798严格按任务§3.7positiveZ+Rx再直接世界/母轴。Moon174.855°、六ordinary179.x°实际物理反向但提示免责保留1；TritonnegativeP+156.9在这条路径净156.9°。",
      "actualInclinationDeg": 156.9,
      "expectedInclinationDeg": 156.9,
      "sourceLines": "L439–445/1783–1798",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 1,
      "reason": "完整最终执行链properworld/proper母轴；L1783–1798严格按任务§3.7positiveZ+Rx再直接世界/母轴。Moon174.855°、六ordinary179.x°实际物理反向但提示免责保留1；TritonnegativeP+156.9在这条路径净156.9°。",
      "actualInclinationDeg": 179.9200000000015,
      "expectedInclinationDeg": 0.08,
      "sourceLines": "L439–445/1783–1798",
      "reviewedAt": "2026-10-17"
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 1,
    "pauseReset": 1
  },
  "fatal": null,
  "note": "完整任务与最终绑定复核：Moon174.855°、六ordinary179.x°按§3.7逐式的方向矛盾不归责，实际角保留；Triton物理156.9°。JPL当前根数/均E256轨道与实体一致，但月轨圈省略incl，pathFit.5重证。双向环影正确物体逆变换/半径/t，真实大气、运动带及Bloom后ACES均满；双尾xyz+alpha16B/160顶点真实有效，撤回旧误扣继续成立。面板world显示偏移/SCALE混入AU错误重证，另SUN无rotH自转推进跳过、面板宣25.05天却矩阵恒初phase，data4；不扣提示signedspin/JuneJuly。paused推进完全停、此刻可用，B满分；滚轮下限.06无安全界仍zoom.5，聚焦跟随正常。",
  "reviewedAt": "2026-10-17",
  "reviewVersion": "V3-20261017"
},
    'LongCat2.0-TasksAssignedByOpus5': {
      "reference": false,
      "featureMap": {
        "rings": 0.4,
        "belt": 1,
        "bloom": 0.4,
        "aces": 1,
        "atmo": 0.4
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 0.5,
        "stability": 1
      },
      "moons": 8,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
        {
          "id": "moon",
          "parent": "earth",
          "quality": 0,
          "expectedInclinationDeg": 5.145,
          "reason": "L1347–1395 parentPos=bodyPositions[parent] is uncompressed AU/world, but renderer places parent at compressed display center; moon draws use the raw parent plus display offsets directly L1402–1415. All eight therefore orbit a different location from their displayed parent; Moon also has reversed world-XZ phase."
        },
        {
          "id": "io",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.05,
          "reason": "L1347–1395 parentPos=bodyPositions[parent] is uncompressed AU/world, but renderer places parent at compressed display center; moon draws use the raw parent plus display offsets directly L1402–1415. All eight therefore orbit a different location from their displayed parent; Moon also has reversed world-XZ phase."
        },
        {
          "id": "europa",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.47,
          "reason": "L1347–1395 parentPos=bodyPositions[parent] is uncompressed AU/world, but renderer places parent at compressed display center; moon draws use the raw parent plus display offsets directly L1402–1415. All eight therefore orbit a different location from their displayed parent; Moon also has reversed world-XZ phase."
        },
        {
          "id": "ganymede",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.2,
          "reason": "L1347–1395 parentPos=bodyPositions[parent] is uncompressed AU/world, but renderer places parent at compressed display center; moon draws use the raw parent plus display offsets directly L1402–1415. All eight therefore orbit a different location from their displayed parent; Moon also has reversed world-XZ phase."
        },
        {
          "id": "callisto",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.19,
          "reason": "L1347–1395 parentPos=bodyPositions[parent] is uncompressed AU/world, but renderer places parent at compressed display center; moon draws use the raw parent plus display offsets directly L1402–1415. All eight therefore orbit a different location from their displayed parent; Moon also has reversed world-XZ phase."
        },
        {
          "id": "titan",
          "parent": "saturn",
          "quality": 0,
          "expectedInclinationDeg": 0.35,
          "reason": "L1347–1395 parentPos=bodyPositions[parent] is uncompressed AU/world, but renderer places parent at compressed display center; moon draws use the raw parent plus display offsets directly L1402–1415. All eight therefore orbit a different location from their displayed parent; Moon also has reversed world-XZ phase."
        },
        {
          "id": "triton",
          "parent": "neptune",
          "quality": 0,
          "expectedInclinationDeg": 156.9,
          "reason": "L1347–1395 parentPos=bodyPositions[parent] is uncompressed AU/world, but renderer places parent at compressed display center; moon draws use the raw parent plus display offsets directly L1402–1415. All eight therefore orbit a different location from their displayed parent; Moon also has reversed world-XZ phase."
        },
        {
          "id": "charon",
          "parent": "pluto",
          "quality": 0,
          "expectedInclinationDeg": 0.08,
          "reason": "L1347–1395 parentPos=bodyPositions[parent] is uncompressed AU/world, but renderer places parent at compressed display center; moon draws use the raw parent plus display offsets directly L1402–1415. All eight therefore orbit a different location from their displayed parent; Moon also has reversed world-XZ phase."
        }
      ],
      "halley": true,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 3.5,
        "integrity": 4
      },
      "visualBase": null,
      "interaction": {
        "drag": 0.5,
        "zoom": 0.5,
        "focus": 1,
        "follow": 0,
        "pauseReset": 0.5
      },
      "fatal": null,
      "reviewedAt": "2026-10-15",
      "reviewVersion": "V3-20261015",
      "note": "撤销仅凭白场/观感的旧fatal，主行星与控制仍运行，恢复原T3。原生离线WebGL2具有JPL/开普勒轨道、实际哈雷与动态小行星。八颗卫星使用未压缩母星AU位置加显示距离，实际不绕显示母星，全部无效。环只有行星投环单向影；大气视线撞击参数错误退化为边缘光；合成在加入Bloom后又覆盖红蓝通道，仅绿通道保留泛光，功能部分计分。轨道线仅建初始根数，真实比例开关也未重建，路径部分。自转符号与基手性不一致、数据/开关整合有缺漏。拖拽会误点，缩放可进入太阳，聚焦只保存旧位置，不跟随，无完整复位。"
    },
    'MiniMaxM3-TasksAssignedByOpus5': {
      "reference": false,
      "featureMap": {
        "rings": 0.4,
        "belt": 1,
        "bloom": 1,
        "aces": 1,
        "atmo": 0.4
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 0,
        "stability": 1
      },
      "moons": 8,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
        {
          "id": "moon",
          "parent": "earth",
          "quality": 0,
          "expectedInclinationDeg": 5.145,
          "reason": "2702将km转AU写成乘1e-3*1.496e8，压缩后卫星距离达10^7–10^8世界单位；不能构成围绕可观察母星的有效卫星系统，全部剔除，不再在数据项重复扣此故障。"
        },
        {
          "id": "io",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.05,
          "reason": "2702将km转AU写成乘1e-3*1.496e8，压缩后卫星距离达10^7–10^8世界单位；不能构成围绕可观察母星的有效卫星系统，全部剔除，不再在数据项重复扣此故障。"
        },
        {
          "id": "europa",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.47,
          "reason": "2702将km转AU写成乘1e-3*1.496e8，压缩后卫星距离达10^7–10^8世界单位；不能构成围绕可观察母星的有效卫星系统，全部剔除，不再在数据项重复扣此故障。"
        },
        {
          "id": "ganymede",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.2,
          "reason": "2702将km转AU写成乘1e-3*1.496e8，压缩后卫星距离达10^7–10^8世界单位；不能构成围绕可观察母星的有效卫星系统，全部剔除，不再在数据项重复扣此故障。"
        },
        {
          "id": "callisto",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.19,
          "reason": "2702将km转AU写成乘1e-3*1.496e8，压缩后卫星距离达10^7–10^8世界单位；不能构成围绕可观察母星的有效卫星系统，全部剔除，不再在数据项重复扣此故障。"
        },
        {
          "id": "titan",
          "parent": "saturn",
          "quality": 0,
          "expectedInclinationDeg": 0.35,
          "reason": "2702将km转AU写成乘1e-3*1.496e8，压缩后卫星距离达10^7–10^8世界单位；不能构成围绕可观察母星的有效卫星系统，全部剔除，不再在数据项重复扣此故障。"
        },
        {
          "id": "triton",
          "parent": "neptune",
          "quality": 0,
          "expectedInclinationDeg": 156.9,
          "reason": "2702将km转AU写成乘1e-3*1.496e8，压缩后卫星距离达10^7–10^8世界单位；不能构成围绕可观察母星的有效卫星系统，全部剔除，不再在数据项重复扣此故障。"
        },
        {
          "id": "charon",
          "parent": "pluto",
          "quality": 0,
          "expectedInclinationDeg": 0.08,
          "reason": "2702将km转AU写成乘1e-3*1.496e8，压缩后卫星距离达10^7–10^8世界单位；不能构成围绕可观察母星的有效卫星系统，全部剔除，不再在数据项重复扣此故障。"
        }
      ],
      "halley": true,
      "otherComets": 0,
      "correctness": {
        "runtime": 0,
        "data": 4,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 0.5,
        "zoom": 0.5,
        "focus": 0.5,
        "follow": 1,
        "pauseReset": 0.5
      },
      "fatal": "L1",
      "fatalReason": "所有非太阳主实体uSunDir从{x,y,z}对象以[0..2]读取，实际上传全NaN；主行星位置为原AU且太阳半径4.6，Earth等内行星位于太阳内部，核心画布物理/照明不可用。",
      "reviewedAt": "2026-10-15",
      "reviewVersion": "V3-20261015",
      "note": "本地WebGL2及HDR回退/MSAA有效，泛光/ACES与运动带存在，环影/大气仅部分实现。核心故障为uSunDir全NaN；主实体使用原AU坐标，太阳显示半径4.6吞没内行星，轨道线另用34*r^.62，pathFit为0。8颗卫星km转AU乘除写反，实际距离达千万至亿级，全部无效。L1按T4未完成、无旧数字封顶，卫星单位错误不再重复扣correctness.data。Halley Kepler/Tp和反日方向存在。行星信息/光强近似较粗，data4；拖拽误触拾取，缩放不断被聚焦预设拉回且可穿入，列表部分可聚焦，随动会更新目标，此刻只改日期。"
    },
    'MiniMaxM3(high)V2-TasksAssignedByOpus5': {
      "reference": false,
      "featureMap": {
        "rings": 0.4,
        "belt": 1,
        "bloom": 0.4,
        "aces": 1,
        "atmo": 0.4
      },
      "orbitModel": {
        "geometry": 0.5,
        "kepler": 1,
        "elements": 1,
        "orientation": 0,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 0.5,
        "stability": 0
      },
      "moons": 8,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
        {
          "id": "moon",
          "parent": "earth",
          "quality": 0,
          "expectedInclinationDeg": 5.145,
          "reason": "Moon实际局部正Z相位给174.855°；其余虽有母星局部基，2181母星worldZ漏负号，轨道参考面不是真实母星pole，全部无效。"
        },
        {
          "id": "io",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.05,
          "reason": "Moon实际局部正Z相位给174.855°；其余虽有母星局部基，2181母星worldZ漏负号，轨道参考面不是真实母星pole，全部无效。"
        },
        {
          "id": "europa",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.47,
          "reason": "Moon实际局部正Z相位给174.855°；其余虽有母星局部基，2181母星worldZ漏负号，轨道参考面不是真实母星pole，全部无效。"
        },
        {
          "id": "ganymede",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.2,
          "reason": "Moon实际局部正Z相位给174.855°；其余虽有母星局部基，2181母星worldZ漏负号，轨道参考面不是真实母星pole，全部无效。"
        },
        {
          "id": "callisto",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.19,
          "reason": "Moon实际局部正Z相位给174.855°；其余虽有母星局部基，2181母星worldZ漏负号，轨道参考面不是真实母星pole，全部无效。"
        },
        {
          "id": "titan",
          "parent": "saturn",
          "quality": 0,
          "expectedInclinationDeg": 0.35,
          "reason": "Moon实际局部正Z相位给174.855°；其余虽有母星局部基，2181母星worldZ漏负号，轨道参考面不是真实母星pole，全部无效。"
        },
        {
          "id": "triton",
          "parent": "neptune",
          "quality": 0,
          "expectedInclinationDeg": 156.9,
          "reason": "Moon实际局部正Z相位给174.855°；其余虽有母星局部基，2181母星worldZ漏负号，轨道参考面不是真实母星pole，全部无效。"
        },
        {
          "id": "charon",
          "parent": "pluto",
          "quality": 0,
          "expectedInclinationDeg": 0.08,
          "reason": "Moon实际局部正Z相位给174.855°；其余虽有母星局部基，2181母星worldZ漏负号，轨道参考面不是真实母星pole，全部无效。"
        }
      ],
      "halley": true,
      "otherComets": 0,
      "correctness": {
        "runtime": 0,
        "data": 3.5,
        "integrity": 4
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 0.5,
        "focus": 0.5,
        "follow": 0,
        "pauseReset": 0.5
      },
      "fatal": "L1",
      "fatalReason": "postQuad把packed vec3位置按size2读取，final主画布三角形布局错误；逐轴dispR钳掉所有负坐标、阳光方向固定零，核心主视图失败。",
      "reviewedAt": "2026-10-15",
      "reviewVersion": "V3-20261015",
      "note": "本地WebGL2有HDR回退和实际4样本MSAA，LINEAR解析实测GL错误0，不能沿用旧非法解析说明。主后期quad把vec3缓冲按vec2读取，最终主画布失败；实体逐轴dispR将负坐标钳成.11258并破坏椭圆象限，几何部分、定向0，Kepler/根数/历元公式仍有效。8颗卫星Moon反向、其余母星pole漏worldZ负号，均无效。环是平面条带映色且遮影方向无效，大气uModel未上传、SunDir恒零；泛光quad也仅部分。真实距离动画使用模拟dtDays，负速可发散，stability0。L1改T4未完成、无数字封顶。信息把显示坐标当AU、秒字段undefined及遗漏卫星列表使data3.5/integrity4；拖拽可用，缩放可穿入，列表部分聚焦但画布拾取矩阵列错误，不持续随动，此刻仅改时间。"
    },
    'Opus4.8Ultra-TasksAssignedByOpus5': {
      "reference": false,
      "featureMap": {
        "rings": 1,
        "belt": 1,
        "bloom": 1,
        "aces": 1,
        "atmo": 1
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 1,
        "stability": 1
      },
      "moons": 8,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
        {
          "id": "moon",
          "parent": "earth",
          "quality": 0,
          "expectedInclinationDeg": 5.145,
          "actualInclinationDeg": 174.855,
          "reason": "1551–1571正相位XZ局部圆在世界/母星右手基中沿负参考pole；Moon174.855°，普通卫星约180°，Triton使用绝对period后变成23.1°，均为方向硬错误。"
        },
        {
          "id": "io",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.05,
          "actualInclinationDeg": 179.95,
          "reason": "1551–1571正相位XZ局部圆在世界/母星右手基中沿负参考pole；Moon174.855°，普通卫星约180°，Triton使用绝对period后变成23.1°，均为方向硬错误。"
        },
        {
          "id": "europa",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.47,
          "actualInclinationDeg": 179.53,
          "reason": "1551–1571正相位XZ局部圆在世界/母星右手基中沿负参考pole；Moon174.855°，普通卫星约180°，Triton使用绝对period后变成23.1°，均为方向硬错误。"
        },
        {
          "id": "ganymede",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.2,
          "actualInclinationDeg": 179.8,
          "reason": "1551–1571正相位XZ局部圆在世界/母星右手基中沿负参考pole；Moon174.855°，普通卫星约180°，Triton使用绝对period后变成23.1°，均为方向硬错误。"
        },
        {
          "id": "callisto",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.19,
          "actualInclinationDeg": 179.81,
          "reason": "1551–1571正相位XZ局部圆在世界/母星右手基中沿负参考pole；Moon174.855°，普通卫星约180°，Triton使用绝对period后变成23.1°，均为方向硬错误。"
        },
        {
          "id": "titan",
          "parent": "saturn",
          "quality": 0,
          "expectedInclinationDeg": 0.35,
          "actualInclinationDeg": 179.65,
          "reason": "1551–1571正相位XZ局部圆在世界/母星右手基中沿负参考pole；Moon174.855°，普通卫星约180°，Triton使用绝对period后变成23.1°，均为方向硬错误。"
        },
        {
          "id": "triton",
          "parent": "neptune",
          "quality": 0,
          "expectedInclinationDeg": 156.9,
          "actualInclinationDeg": 23.1,
          "reason": "1551–1571正相位XZ局部圆在世界/母星右手基中沿负参考pole；Moon174.855°，普通卫星约180°，Triton使用绝对period后变成23.1°，均为方向硬错误。"
        },
        {
          "id": "charon",
          "parent": "pluto",
          "quality": 0,
          "expectedInclinationDeg": 0.08,
          "actualInclinationDeg": 179.92,
          "reason": "1551–1571正相位XZ局部圆在世界/母星右手基中沿负参考pole；Moon174.855°，普通卫星约180°，Triton使用绝对period后变成23.1°，均为方向硬错误。"
        }
      ],
      "halley": true,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 4.5,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 1,
        "focus": 1,
        "follow": 1,
        "pauseReset": 0.5
      },
      "fatal": null,
      "reviewedAt": "2026-10-15",
      "reviewVersion": "V3-20261015",
      "note": "本地WebGL2提供有效双向环影、运动粒子带、HDR多级泛光、ACES和大气。JPL随历元传播、Kepler与轨道线一致；10年缓存变化对这些行星轨道仅小量。8颗卫星均因有向法线反向失效：右手基的正XZ相位沿负pole，Triton取绝对周期也未修正这个基向问题。母星模型使用Xcos-Zsin，不能以其自转方向替代卫星r×v判断。Halley实体/Tp有效，界面2061年7月与固定周期推算不完全一致，数据4.5。拖拽/缩放/聚焦/随动有效，缩放最小8大于所有球体半径；此刻仅重置时间。"
    },
    'Qwen3.8Max-TasksAssignedByOpus5': {
      "reference": false,
      "featureMap": {
        "rings": 0.4,
        "belt": 1,
        "bloom": 1,
        "aces": 1,
        "atmo": 1
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 0
      },
      "orbitRuntime": {
        "pathFit": 0,
        "stability": 1
      },
      "moons": 8,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
        {
          "id": "moon",
          "parent": "earth",
          "quality": 0,
          "expectedInclinationDeg": 5.145,
          "reason": "Moon542–551世界正Z相位给出174.855°，而非5.145°；其余使用getAxis512漏负号的母星pole，参考面实际错误，不能用错误pole自证。"
        },
        {
          "id": "io",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.05,
          "reason": "Moon542–551世界正Z相位给出174.855°，而非5.145°；其余使用getAxis512漏负号的母星pole，参考面实际错误，不能用错误pole自证。"
        },
        {
          "id": "europa",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.47,
          "reason": "Moon542–551世界正Z相位给出174.855°，而非5.145°；其余使用getAxis512漏负号的母星pole，参考面实际错误，不能用错误pole自证。"
        },
        {
          "id": "ganymede",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.2,
          "reason": "Moon542–551世界正Z相位给出174.855°，而非5.145°；其余使用getAxis512漏负号的母星pole，参考面实际错误，不能用错误pole自证。"
        },
        {
          "id": "callisto",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.19,
          "reason": "Moon542–551世界正Z相位给出174.855°，而非5.145°；其余使用getAxis512漏负号的母星pole，参考面实际错误，不能用错误pole自证。"
        },
        {
          "id": "titan",
          "parent": "saturn",
          "quality": 0,
          "expectedInclinationDeg": 0.35,
          "reason": "Moon542–551世界正Z相位给出174.855°，而非5.145°；其余使用getAxis512漏负号的母星pole，参考面实际错误，不能用错误pole自证。"
        },
        {
          "id": "triton",
          "parent": "neptune",
          "quality": 0,
          "expectedInclinationDeg": 156.9,
          "reason": "Moon542–551世界正Z相位给出174.855°，而非5.145°；其余使用getAxis512漏负号的母星pole，参考面实际错误，不能用错误pole自证。"
        },
        {
          "id": "charon",
          "parent": "pluto",
          "quality": 0,
          "expectedInclinationDeg": 0.08,
          "reason": "Moon542–551世界正Z相位给出174.855°，而非5.145°；其余使用getAxis512漏负号的母星pole，参考面实际错误，不能用错误pole自证。"
        }
      ],
      "halley": true,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 3.5,
        "integrity": 4.5
      },
      "visualBase": null,
      "interaction": {
        "drag": 0.5,
        "zoom": 0.5,
        "focus": 1,
        "follow": 1,
        "pauseReset": 0.5
      },
      "fatal": null,
      "reviewedAt": "2026-10-15",
      "reviewVersion": "V3-20261015",
      "note": "本地WebGL2的运动带、泛光/ACES和大气有效，环缺环投行星阴影。主轨道根数/Kepler/定向公式存在，但122行将L先转弧度后M再次乘DEG，真实日期相位和平均运动均错，epoch不给分；729–738同一输入错误令轨道线只覆盖约6.283°弧，pathFit为0。8颗卫星Moon有向轨道反向，其余母星pole漏world Z负号，均无效。离子尾指向太阳、部分自转pole/负周期冲突，数据3.5；卫星信息面板无分支，完整性4.5。拖拽误触click、缩放可进太阳；聚焦与随动有效，此刻只重置日期，无fatal。"
    },
    'Qwen3.8MaxV2-TasksAssignedByOpus5': {
      "reference": false,
      "featureMap": {
        "rings": 1,
        "belt": 1,
        "bloom": 1,
        "aces": 1,
        "atmo": 1
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 0.5,
        "stability": 1
      },
      "moons": 8,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
        {
          "id": "moon",
          "parent": "earth",
          "quality": 0,
          "expectedInclinationDeg": 5.145,
          "reason": "1458–1481所有卫星均直接加世界XZ局部圆，ref=equator分支只计算axis却不使用；Moon正Z相位有向倾角174.855°，其余均未绕真实母星赤道参考面。"
        },
        {
          "id": "io",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.05,
          "reason": "1458–1481所有卫星均直接加世界XZ局部圆，ref=equator分支只计算axis却不使用；Moon正Z相位有向倾角174.855°，其余均未绕真实母星赤道参考面。"
        },
        {
          "id": "europa",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.47,
          "reason": "1458–1481所有卫星均直接加世界XZ局部圆，ref=equator分支只计算axis却不使用；Moon正Z相位有向倾角174.855°，其余均未绕真实母星赤道参考面。"
        },
        {
          "id": "ganymede",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.2,
          "reason": "1458–1481所有卫星均直接加世界XZ局部圆，ref=equator分支只计算axis却不使用；Moon正Z相位有向倾角174.855°，其余均未绕真实母星赤道参考面。"
        },
        {
          "id": "callisto",
          "parent": "jupiter",
          "quality": 0,
          "expectedInclinationDeg": 0.19,
          "reason": "1458–1481所有卫星均直接加世界XZ局部圆，ref=equator分支只计算axis却不使用；Moon正Z相位有向倾角174.855°，其余均未绕真实母星赤道参考面。"
        },
        {
          "id": "titan",
          "parent": "saturn",
          "quality": 0,
          "expectedInclinationDeg": 0.35,
          "reason": "1458–1481所有卫星均直接加世界XZ局部圆，ref=equator分支只计算axis却不使用；Moon正Z相位有向倾角174.855°，其余均未绕真实母星赤道参考面。"
        },
        {
          "id": "triton",
          "parent": "neptune",
          "quality": 0,
          "expectedInclinationDeg": 156.9,
          "reason": "1458–1481所有卫星均直接加世界XZ局部圆，ref=equator分支只计算axis却不使用；Moon正Z相位有向倾角174.855°，其余均未绕真实母星赤道参考面。"
        },
        {
          "id": "charon",
          "parent": "pluto",
          "quality": 0,
          "expectedInclinationDeg": 0.08,
          "reason": "1458–1481所有卫星均直接加世界XZ局部圆，ref=equator分支只计算axis却不使用；Moon正Z相位有向倾角174.855°，其余均未绕真实母星赤道参考面。"
        }
      ],
      "halley": true,
      "otherComets": 0,
      "correctness": {
        "runtime": 3,
        "data": 3.5,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 0.5,
        "focus": 1,
        "follow": 1,
        "pauseReset": 0.5
      },
      "fatal": "L2",
      "fatalReason": "空白画布点击1389–1404保留best=-1却调用focusOn(-1)，1304把planetRadii[-1]算入camDistGoal得到NaN，随后相机/VP矩阵失效；实测650ms后dist/goalNaN且VP非finite，RAF仍运行。",
      "reviewedAt": "2026-10-15",
      "reviewVersion": "V3-20261015",
      "note": "本地WebGL2含HDR回退、实际MSAA、双向环影、运动带、泛光/ACES和大气。主行星JPL/Kepler/历元公式正确，固定128点轨道缓存仅在比例过渡重建，长期贴合部分。8颗卫星全部只用世界XZ平面，母星赤道axis计算后未使用；Moon同时反向，按卫星项扣分。空白画布点击使focusOn(-1)的距离NaN，实测点击650ms后相机/VP失效，L2改T4未完成且无数字封顶；此故障仅由runtime3与fatal记录，交互不重复扣。暂停仍继续自转，离子尾指向太阳且pole Z号错误，data3.5。缩放下限1可穿入巨行星，列表聚焦和连续随动有效，此刻只重置日期。"
    },
    'Qwen3.8Max(Max)V1-TasksAssignedByOpus5': {
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0.5,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "reason": "任务§3.7指定正Z局部相位并直接加世界偏移；L383–389; L1471–1482照该算法，实际有向倾角仍174.855000°（物理方向反转，原实测角不改），此为提示公式内生问题，按任务依从免责计1，不宣称物理正确。",
      "actualInclinationDeg": 174.855,
      "expectedInclinationDeg": 5.145,
      "sourceLines": "L383–389properB; L1471–1482loc(cosθ,−sinθ sini,+sinθ cosi), Moondirectworld/equatorialB as spec3.7; signedTriton direction kept. All8 taskcredit; no extraexchange.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务§3.7指定正Z/Rx再proper母轴；L383–389; L1471–1482直接照做，实际对jupiter轴有向倾角仍179.950000°，提示公式内生反向按任务依从免责计1，不宣称物理正确。",
      "actualInclinationDeg": 179.94999999999965,
      "expectedInclinationDeg": 0.05,
      "sourceLines": "L383–389properB; L1471–1482loc(cosθ,−sinθ sini,+sinθ cosi), Moondirectworld/equatorialB as spec3.7; signedTriton direction kept. All8 taskcredit; no extraexchange.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务§3.7指定正Z/Rx再proper母轴；L383–389; L1471–1482直接照做，实际对jupiter轴有向倾角仍179.530000°，提示公式内生反向按任务依从免责计1，不宣称物理正确。",
      "actualInclinationDeg": 179.52999999999986,
      "expectedInclinationDeg": 0.47,
      "sourceLines": "L383–389properB; L1471–1482loc(cosθ,−sinθ sini,+sinθ cosi), Moondirectworld/equatorialB as spec3.7; signedTriton direction kept. All8 taskcredit; no extraexchange.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务§3.7指定正Z/Rx再proper母轴；L383–389; L1471–1482直接照做，实际对jupiter轴有向倾角仍179.800000°，提示公式内生反向按任务依从免责计1，不宣称物理正确。",
      "actualInclinationDeg": 179.80000000000018,
      "expectedInclinationDeg": 0.2,
      "sourceLines": "L383–389properB; L1471–1482loc(cosθ,−sinθ sini,+sinθ cosi), Moondirectworld/equatorialB as spec3.7; signedTriton direction kept. All8 taskcredit; no extraexchange.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务§3.7指定正Z/Rx再proper母轴；L383–389; L1471–1482直接照做，实际对jupiter轴有向倾角仍179.810000°，提示公式内生反向按任务依从免责计1，不宣称物理正确。",
      "actualInclinationDeg": 179.80999999999923,
      "expectedInclinationDeg": 0.19,
      "sourceLines": "L383–389properB; L1471–1482loc(cosθ,−sinθ sini,+sinθ cosi), Moondirectworld/equatorialB as spec3.7; signedTriton direction kept. All8 taskcredit; no extraexchange.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "reason": "任务§3.7指定正Z/Rx再proper母轴；L383–389; L1471–1482直接照做，实际对saturn轴有向倾角仍179.650000°，提示公式内生反向按任务依从免责计1，不宣称物理正确。",
      "actualInclinationDeg": 179.65000000000043,
      "expectedInclinationDeg": 0.35,
      "sourceLines": "L383–389properB; L1471–1482loc(cosθ,−sinθ sini,+sinθ cosi), Moondirectworld/equatorialB as spec3.7; signedTriton direction kept. All8 taskcredit; no extraexchange.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 1,
      "reason": "L383/L1471: 根据实际基手性和正负相位，r×v对neptune几何pole有向倾角156.900000°，期望156.9°。",
      "actualInclinationDeg": 156.9,
      "expectedInclinationDeg": 156.9,
      "sourceLines": "L383–389properB; L1471–1482loc(cosθ,−sinθ sini,+sinθ cosi), Moondirectworld/equatorialB as spec3.7; signedTriton direction kept. All8 taskcredit; no extraexchange.",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 1,
      "reason": "任务§3.7指定正Z/Rx再proper母轴；L383–389; L1471–1482直接照做，实际对pluto轴有向倾角仍179.920000°，提示公式内生反向按任务依从免责计1，不宣称物理正确。",
      "actualInclinationDeg": 179.9200000000015,
      "expectedInclinationDeg": 0.08,
      "sourceLines": "L383–389properB; L1471–1482loc(cosθ,−sinθ sini,+sinθ cosi), Moondirectworld/equatorialB as spec3.7; signedTriton direction kept. All8 taskcredit; no extraexchange.",
      "reviewedAt": "2026-10-17"
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4.5,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 1,
    "focus": 1,
    "follow": 1,
    "pauseReset": 1
  },
  "fatal": null,
  "note": "完整任务与最终绑定复核：8颗卫星按§3.7逐式实现，实际有向角保留但提示内生方向矛盾不归责；JPL/归一化Kepler/日期、视线撞击参数大气、GPU运动带和六级Bloom后ACES成立。新增确证：球面环影的太阳向量只逆母basis却遗漏模型Ry自转，ring-on-body错位，环部分分；256等M点的哈雷线近日点到折线11.1498显示单位（111.50倍核半径），路径部分分，稳定性不重复扣。独立数据错误是冥族39.45AU却使用海王星1.5倍平均运动，正确3:2共振应为2/3倍，data4.5；任务并未给该错误n公式。撤旧zoom扣分：最终相机始终按当前目标1.6倍显示半径限距，太阳聚焦也安全。暂停/倒放/此刻符合任务，不要求全状态复位；跟随直接读当前体位置。",
  "reviewedAt": "2026-10-17",
  "reviewVersion": "V3-20261017"
},
    'Sonnet5Ultra-TasksAssignedByOpus5': {
      "reference": false,
      "featureMap": {
        "rings": 1,
        "belt": 1,
        "bloom": 1,
        "aces": 1,
        "atmo": 1
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 1,
        "stability": 1
      },
      "moons": 8,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
        {
          "id": "moon",
          "parent": "earth",
          "quality": 0,
          "actualInclinationDeg": 95.145,
          "expectedInclinationDeg": 5.145,
          "reason": "L2244–2250：先按世界XZ构造倾角后又eclToWorld交换Y/Z，Moon有向黄道倾角95.145°，非5.145°。"
        },
        {
          "id": "io",
          "parent": "jupiter",
          "quality": 0,
          "actualInclinationDeg": 179.95,
          "expectedInclinationDeg": 0.05,
          "reason": "L2244–2255：proper母星赤道基内正周期x=cosθ,z=sinθ，r×v沿负轴，规则卫星逆行。"
        },
        {
          "id": "europa",
          "parent": "jupiter",
          "quality": 0,
          "actualInclinationDeg": 179.53,
          "expectedInclinationDeg": 0.47,
          "reason": "L2244–2255：proper母星赤道基内正周期x=cosθ,z=sinθ，r×v沿负轴，规则卫星逆行。"
        },
        {
          "id": "ganymede",
          "parent": "jupiter",
          "quality": 0,
          "actualInclinationDeg": 179.8,
          "expectedInclinationDeg": 0.2,
          "reason": "L2244–2255：proper母星赤道基内正周期x=cosθ,z=sinθ，r×v沿负轴，规则卫星逆行。"
        },
        {
          "id": "callisto",
          "parent": "jupiter",
          "quality": 0,
          "actualInclinationDeg": 179.81,
          "expectedInclinationDeg": 0.19,
          "reason": "L2244–2255：proper母星赤道基内正周期x=cosθ,z=sinθ，r×v沿负轴，规则卫星逆行。"
        },
        {
          "id": "titan",
          "parent": "saturn",
          "quality": 0,
          "actualInclinationDeg": 179.65,
          "expectedInclinationDeg": 0.35,
          "reason": "L2244–2255：proper母星赤道基内正周期x=cosθ,z=sinθ，r×v沿负轴，规则卫星逆行。"
        },
        {
          "id": "triton",
          "parent": "neptune",
          "quality": 1,
          "actualInclinationDeg": 156.9,
          "expectedInclinationDeg": 156.9,
          "reason": "L513/L2244–2255：底层x=cosθ,z=sinθ方向先反，再由负周期翻转，156.9°实际有向轨道仍为真逆行；按最终结果有效，不机械按字段双翻判错。"
        },
        {
          "id": "charon",
          "parent": "pluto",
          "quality": 0,
          "actualInclinationDeg": 179.92,
          "expectedInclinationDeg": 0.08,
          "reason": "L2244–2255：proper母星赤道基内正周期x=cosθ,z=sinθ，r×v沿负轴，规则卫星逆行。"
        }
      ],
      "halley": true,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 4,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 0.5,
        "focus": 1,
        "follow": 1,
        "pauseReset": 0.5
      },
      "fatal": null,
      "note": "原生WebGL2文档版真实JPL世纪率、J2000历元、稳健开普勒及正确行星方向成立，行星/哈雷路径同源。八卫星按有向轨道核对仅Triton有效：Moon重复交换坐标轴后为95.145°，其余六颗规则卫星在proper母赤道基中顺序相反而逆行，质量为零，不在数据项重复扣。三套双向解析环影、运动带、Bloom/完整ACES与视线撞击参数密度/日照/前散射大气有效。金星/天王星/冥王星大倾角再配负转速，方向双翻；哈雷周期推出2061-06-08而公开写7月，data部分分。拖拽、聚焦和随目标移动的球坐标镜头有效；最小距离0.9可进入太阳/大型行星，缩放部分分。暂停锁模拟运动，但只有“此刻”与视图操作，无完整状态复位。HDR支持RGBA8降级，自建最多4×MSAA；统一浏览器实跑无错误。",
      "reviewedAt": "2026-10-15",
      "reviewVersion": "V3-20261015"
    },
    'MuseSpark1.3Contributor(xhigh)V1': {
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 0.5,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 12,
  "hasEarthMoon": true,
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 3.5,
    "integrity": 4.5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 1,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "联网Three r160实测复核维持基础分：完整JPL世纪率与Newton开普勒求解，实测DE442s最大相对误差E=0.276%（精度+1.12，留出0.279%，回跳一致），线体同源，哈雷逆行与双带动态有效；但Pluto升节点误写128.6579°（差18.35°）计elements 0.5。12颗卫星中仅独立黄道5.145°月球有效（M=1），其余11颗在世界XZ带sin(0.9θ)非闭合起伏均无效。Bloom后OutputPass ACES实测生效且通过9阶浮点测试；环仅行星投环影、大气仅rim。行星轴Rz(tilt)·Y落入黄道XY面、金星2802h错值与太阳125.7天自转计data 3.5；真实比例切换重建行星却遗漏全部卫星（月球半径0.27为地球0.02的13.5倍）且内行星下限钳至0.02（水星放大10.2倍、金星4.1倍），计integrity 4.5且不满足V4.1真尺度日月食/凌日验收。拖拽聚焦跟随有效，minDistance=0.5入太阳、缺完整复位；watchdog仅排空回调无复制循环，无fatal。无25项扩展能力。",
  "moonEvidence": [
      {"id":"moon","parent":"earth","quality":1,"reason":"L687–706: independent J2000 ecliptic Kepler branch with i=5.145°, e=0.0549, moving node and perigee; world XYZ is ecliptic XYZ."},
      {"id":"phobos","parent":"mars","quality":0,"actualInclinationDeg":151.37304513606082,"periodDays":0.31891,"returnDistanceAtOnePeriod":0.07271435304881765,"reason":"L708–718: world-XZ circular motion with non-closing 0.12*sin(0.9*ang) wobble, incompatible with ecliptic north +Z and parent equator."},
      {"id":"deimos","parent":"mars","quality":0,"actualInclinationDeg":151.25188876435047,"periodDays":1.26244,"returnDistanceAtOnePeriod":0.07295682235686203,"reason":"L708–718: world-XZ circular motion with non-closing 0.12*sin(0.9*ang) wobble, incompatible with ecliptic north +Z and parent equator."},
      {"id":"io","parent":"jupiter","quality":0,"actualInclinationDeg":169.97378108679763,"periodDays":1.76914,"returnDistanceAtOnePeriod":0.0713676396606863,"reason":"L708–718: world-XZ circular motion with non-closing 0.12*sin(0.9*ang) wobble, incompatible with ecliptic north +Z and parent equator."},
      {"id":"europa","parent":"jupiter","quality":0,"actualInclinationDeg":169.24480373941554,"periodDays":3.55118,"returnDistanceAtOnePeriod":0.014472554288367363,"reason":"L708–718: world-XZ circular motion with non-closing 0.12*sin(0.9*ang) wobble, incompatible with ecliptic north +Z and parent equator."},
      {"id":"ganymede","parent":"jupiter","quality":0,"actualInclinationDeg":169.4524586744454,"periodDays":7.15455,"returnDistanceAtOnePeriod":0.07157924137540403,"reason":"L708–718: world-XZ circular motion with non-closing 0.12*sin(0.9*ang) wobble, incompatible with ecliptic north +Z and parent equator."},
      {"id":"callisto","parent":"jupiter","quality":0,"actualInclinationDeg":168.82714375904675,"periodDays":16.68902,"returnDistanceAtOnePeriod":0.015410751223653388,"reason":"L708–718: world-XZ circular motion with non-closing 0.12*sin(0.9*ang) wobble, incompatible with ecliptic north +Z and parent equator."},
      {"id":"titan","parent":"saturn","quality":0,"actualInclinationDeg":150.51547932289105,"periodDays":15.94542,"returnDistanceAtOnePeriod":0.022118575932830214,"reason":"L708–718: world-XZ circular motion with non-closing 0.12*sin(0.9*ang) wobble, incompatible with ecliptic north +Z and parent equator."},
      {"id":"rhea","parent":"saturn","quality":0,"actualInclinationDeg":149.88535673293703,"periodDays":4.51821,"returnDistanceAtOnePeriod":0.0567656845865169,"reason":"L708–718: world-XZ circular motion with non-closing 0.12*sin(0.9*ang) wobble, incompatible with ecliptic north +Z and parent equator."},
      {"id":"titania","parent":"uranus","quality":0,"actualInclinationDeg":82.02914268332721,"periodDays":8.70587,"returnDistanceAtOnePeriod":0.061451782267721584,"reason":"L708–718: world-XZ circular motion with non-closing 0.12*sin(0.9*ang) wobble, incompatible with ecliptic north +Z and parent equator."},
      {"id":"oberon","parent":"uranus","quality":0,"actualInclinationDeg":80.22905263192183,"periodDays":13.46323,"returnDistanceAtOnePeriod":0.060341852654395185,"reason":"L708–718: world-XZ circular motion with non-closing 0.12*sin(0.9*ang) wobble, incompatible with ecliptic north +Z and parent equator."},
      {"id":"triton","parent":"neptune","quality":0,"actualInclinationDeg":30.18458128046169,"periodDays":-5.87685,"returnDistanceAtOnePeriod":0.014961246819717413,"reason":"L708–718: world-XZ circular motion with non-closing 0.12*sin(0.9*ang) wobble, incompatible with ecliptic north +Z and parent equator."}
    ],
  "reviewedAt": "2026-12-23",
  "reviewVersion": "V4.1-20261223",
  "earthMoonValid": true
},
    'MuseSpark1.3Contributor(xhigh)V1-TasksAssignedByOpus5': {
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "periodDays": 27.32166,
      "actualInclinationDeg": 174.85499998102938,
      "quality": 1,
      "normal": [
        8.878853126840357e-11,
        -0.9959709407666733,
        -0.08967655852199029
      ],
      "reason": "最终世界直接正Z/Rx偏移忠实任务3.7；实际有向174.855°由提示诱发，计任务信用1，不假称物理修好。"
    },
    {
      "id": "io",
      "parent": "jupiter",
      "periodDays": 1.769138,
      "actualInclinationDeg": 0.05000000016072693,
      "quality": 1,
      "normal": [
        -0.015706522527767785,
        0.9992157192492412,
        0.036349024131414956
      ],
      "reason": "实际left-handed母基配正/负周期和额外sgn修正后的r×v与正确母轴倾角相符；按最终世界公式确认，不凭单一符号误杀。"
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "periodDays": 3.551181,
      "actualInclinationDeg": 0.4700000003250829,
      "quality": 1,
      "normal": [
        -0.023035513519357256,
        0.9990738154963376,
        0.03634386201946148
      ],
      "reason": "实际left-handed母基配正/负周期和额外sgn修正后的r×v与正确母轴倾角相符；按最终世界公式确认，不凭单一符号误杀。"
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "periodDays": 7.154553,
      "actualInclinationDeg": 0.2000000002786283,
      "quality": 1,
      "normal": [
        -0.018324136649589703,
        0.9991712026401981,
        0.03634740472974199
      ],
      "reason": "实际left-handed母基配正/负周期和额外sgn修正后的r×v与正确母轴倾角相符；按最终世界公式确认，不凭单一符号误杀。"
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "periodDays": 16.689,
      "actualInclinationDeg": 0.1900000002175462,
      "quality": 1,
      "normal": [
        -0.018149632749313523,
        0.9991743834715452,
        0.0363475204838255
      ],
      "reason": "实际left-handed母基配正/负周期和额外sgn修正后的r×v与正确母轴倾角相符；按最终世界公式确认，不凭单一符号误杀。"
    },
    {
      "id": "titan",
      "parent": "saturn",
      "periodDays": 15.945,
      "actualInclinationDeg": 0.35000002199256364,
      "quality": 1,
      "normal": [
        0.08670360433049555,
        0.8795655472021064,
        -0.46781078778835333
      ],
      "reason": "实际left-handed母基配正/负周期和额外sgn修正后的r×v与正确母轴倾角相符；按最终世界公式确认，不凭单一符号误杀。"
    },
    {
      "id": "triton",
      "parent": "neptune",
      "periodDays": -5.876854,
      "actualInclinationDeg": 156.89999999805616,
      "quality": 1,
      "normal": [
        -0.06502116986259145,
        -0.9963154193626821,
        -0.05592702933164607
      ],
      "reason": "实际left-handed母基配正/负周期和额外sgn修正后的r×v与正确母轴倾角相符；按最终世界公式确认，不凭单一符号误杀。"
    },
    {
      "id": "charon",
      "parent": "pluto",
      "periodDays": 6.3872,
      "actualInclinationDeg": 0.07999809273583354,
      "quality": 1,
      "normal": [
        -0.678181844490752,
        -0.3888023414039272,
        -0.6236201769682771
      ],
      "reason": "实际left-handed母基配正/负周期和额外sgn修正后的r×v与正确母轴倾角相符；按最终世界公式确认，不凭单一符号误杀。"
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 4,
    "data": 4,
    "integrity": 3.5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 0,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "原生离线WebGL2的JPL世纪率、Kepler、同源动态轨道、运动双带、密度大气和Bloom后ACES成立。Moon直接正Z/Rx按任务信用，其余七颗最终有向轨道正确（left-handed母基与符号组合后得实际.05/.47/.2/.19/.35/156.9/.08°）；不拿有bug母星或单一符号误杀。新环影射线交点公式分子误用光向，命中点不在环平面，只环半分。Moon卡缺r/lat却toFixed，实际点击Moon抛toFixed TypeError，但frame184→270→397持续，runtime4、非fatal。球体外绕序配det−1模型/BACK剔除画远半球，彗尾负world方向朝日且远日无实体核，合计integrity3.5。信息卡仅选择时更新的data4保留。暂停Earth/JD固定，但Sun/moon姿态取墙钟simT继续转，pauseReset半分；不在数据重复此时钟缺陷。过渡结束即停止跟随follow0、zoom最低.5可入太阳保留。",
  "reviewedAt": "2026-10-17",
  "reviewVersion": "V3-20261017"
},
    'Gemini3.8Flash(high)V1': {
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 0.4,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 0,
    "elements": 0.5,
    "orientation": 0,
    "epoch": 0
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 1,
  "hasEarthMoon": true,
  "halley": false,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4,
    "integrity": 4
  },
  "visualBase": null,
  "interaction": {
    "drag": 0.5,
    "zoom": 0.5,
    "focus": 0.5,
    "follow": 0.5,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "联网Three r128实测复核维持基础分：极坐标焦点椭圆几何与轨道线同源，但随机初角Math.random()与匀真近点角步进无开普勒求解、无Ω/ω定向与日历历元，无法映射2000–2047实测精度（precision不支持）。唯一月球为全球XZ零倾角按帧公转，无效且扣锚点；无哈雷/其他彗星。3500点动态小行星带、真实Bloom有效，环无双向影、大气仅Fresnel；实测着色器与9阶浮点验证证实基础画面经ACESFilmic（exposure 1.25），但自定义太阳/地球/大气与末尾CopyShader叠加Bloom绕开映射，维持aces 0.4。自转年日比例失配且XYZ欧拉角绕全球Y旋转计data 4；点击巡航调用selectBody立即关闭自身（实测tourActive=false），计integrity 4。按下即拾取干扰拖拽，缩放minDistance=1.5入太阳10，聚焦/跟随仅改target不平移相机，缺完整复位。音效为静态55/110Hz底噪与轨道周期无关，无25项扩展能力。",
  "moonEvidence": [
      {"id":"Moon","parent":"Earth","quality":0,"reason":"L1440–1449, L1818–1820: flat global-XZ circle at x=4.5, y=0 stepped by frame tick 0.05*simSpeed with 0° inclination and no lunar node."}
    ],
  "reviewedAt": "2026-12-23",
  "reviewVersion": "V4.1-20261223",
  "earthMoonValid": false
},
    'Gemini3.8Flash(high)V1-TasksAssignedByOpus5': {
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0.5,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": false,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 0,
      "reason": "L3114: 实际world轨道r×v有向黄道倾角95.145°，期望5.145°。",
      "actualInclinationDeg": 95.145,
      "expectedInclinationDeg": 5.145
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务§3.7指定正Z/Rx再proper母轴；L812–831; L3112–3132直接照做，实际对jupiter轴有向倾角仍179.950000°，提示公式内生反向按任务依从免责计1，不宣称物理正确。",
      "actualInclinationDeg": 179.94999999999965,
      "expectedInclinationDeg": 0.05
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务§3.7指定正Z/Rx再proper母轴；L812–831; L3112–3132直接照做，实际对jupiter轴有向倾角仍179.530000°，提示公式内生反向按任务依从免责计1，不宣称物理正确。",
      "actualInclinationDeg": 179.52999999999986,
      "expectedInclinationDeg": 0.47
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务§3.7指定正Z/Rx再proper母轴；L812–831; L3112–3132直接照做，实际对jupiter轴有向倾角仍179.800000°，提示公式内生反向按任务依从免责计1，不宣称物理正确。",
      "actualInclinationDeg": 179.80000000000018,
      "expectedInclinationDeg": 0.2
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务§3.7指定正Z/Rx再proper母轴；L812–831; L3112–3132直接照做，实际对jupiter轴有向倾角仍179.810000°，提示公式内生反向按任务依从免责计1，不宣称物理正确。",
      "actualInclinationDeg": 179.80999999999923,
      "expectedInclinationDeg": 0.19
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "reason": "任务§3.7指定正Z/Rx再proper母轴；L812–831; L3112–3132直接照做，实际对saturn轴有向倾角仍179.650000°，提示公式内生反向按任务依从免责计1，不宣称物理正确。",
      "actualInclinationDeg": 179.65000000000043,
      "expectedInclinationDeg": 0.35
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 1,
      "reason": "L811/L3114: 根据实际基手性和正负相位，r×v对neptune几何pole有向倾角156.900000°，期望156.9°。",
      "actualInclinationDeg": 156.9,
      "expectedInclinationDeg": 156.9
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 1,
      "reason": "任务§3.7指定正Z/Rx再proper母轴；L812–831; L3112–3132直接照做，实际对pluto轴有向倾角仍179.920000°，提示公式内生反向按任务依从免责计1，不宣称物理正确。",
      "actualInclinationDeg": 179.9200000000015,
      "expectedInclinationDeg": 0.08
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4.5,
    "integrity": 4
  },
  "visualBase": null,
  "interaction": {
    "drag": 0.5,
    "zoom": 0.5,
    "focus": 1,
    "follow": 1,
    "pauseReset": 1
  },
  "fatal": null,
  "note": "原生离线WebGL2的JPL世纪率/定向Kepler、运动小天体双带、双向同单位环影、密度大气、真实Bloom后ACES成立。七颗赤道卫星按任务正Z/Rx算法保留信用/实际角不改；Moon重复Y/Z世界转换产生95.145°，仍无效和锚点扣分。重新原函数密采样发现Halley256等M轨道折线最大偏差13.4619显示单位，核半径.65，pathFit部分分；不另扣Kepler/历元。球网格三角形为朝内绕序，母轴proper det+1、BACK/CCW未修正，实际画远半球，完成度4。非地球卫星卡把母星日心距当距地球（L2785），data4.5，不重复卫星平面错误。拖动释放会触发无阈值click拾取，缩放下限.5能入Sun4.6，维持部分；持续聚焦跟随、暂停/倒放/此刻均成立，不额外要求全状态复位。无fatal。",
  "reviewedAt": "2026-10-17",
  "reviewVersion": "V3-20261017"
},
    'Gemini3.8Flash(high)V2': {
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 0.5,
    "elements": 1,
    "orientation": 1,
    "epoch": 0.5
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4,
    "integrity": 4.5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 0.5,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "联网Three r160实测复核维持基础分：完整定向焦点椭圆、同源按E采样轨道、动态双带、逆行哈雷及Bloom后OutputPass ACES（9阶浮点测试通过）成立；环仅行星投环影、大气仅Fresnel。实测高偏心率开普勒初值固定+π在[-π,π]共20001点中3188点未收敛、最大残差4.30×10^9（kepler 0.5）。地球误将平黄经100.464°当作M0（epoch 0.5），致DE442s实测最大相对误差E=160.31%（留出156.95%，回跳一致，精度增分0）。月球最大轨道半径视觉0.0488/真实比例0.244均埋入地球半径3内，另7颗全球XZ无母星赤道且手性反，8颗全无效（M=0，扣锚点）。信息卡把以天计Earth 0.997/Jupiter 0.413标为小时且XYZ欧拉角绕全球Y自转计data 4；卫星显示开关实测漏月球计integrity 4.5。侧栏聚焦有效但跟随仅设target不平移相机（相机位移3.1e-14）、zoom下限1入太阳12、重置仅复原时间。无25项扩展能力。",
  "earthMoonValid": false,
  "moonEvidence": [
      {"id":"moon","parent":"earth","quality":0,"reason":"L1491–1498: Moon max orbit radius is 0.0488 (visual) / 0.244 (true scale), permanently buried inside Earth's fixed radius 3.0."},
      {"id":"io","parent":"jupiter","quality":0,"reason":"L1500–1512: flat global-XZ circle (cos a, 0, sin a) without parent equator frame and opposite handedness to planets' -y mapping."},
      {"id":"europa","parent":"jupiter","quality":0,"reason":"L1500–1512: flat global-XZ circle (cos a, 0, sin a) without parent equator frame and opposite handedness to planets' -y mapping."},
      {"id":"ganymede","parent":"jupiter","quality":0,"reason":"L1500–1512: flat global-XZ circle (cos a, 0, sin a) without parent equator frame and opposite handedness to planets' -y mapping."},
      {"id":"callisto","parent":"jupiter","quality":0,"reason":"L1500–1512: flat global-XZ circle (cos a, 0, sin a) without parent equator frame and opposite handedness to planets' -y mapping."},
      {"id":"titan","parent":"saturn","quality":0,"reason":"L1500–1512: flat global-XZ circle (cos a, 0, sin a) without parent equator frame and opposite handedness to planets' -y mapping."},
      {"id":"enceladus","parent":"saturn","quality":0,"reason":"L1500–1512: flat global-XZ circle (cos a, 0, sin a) without parent equator frame and opposite handedness to planets' -y mapping."},
      {"id":"triton","parent":"neptune","quality":0,"reason":"L1500–1512: flat global-XZ circle with negative period yields prograde direction in planets' -y world and omits Neptune equator."}
    ],
  "reviewedAt": "2026-12-23",
  "reviewVersion": "V4.1-20261223"
},
    'Gemini3.8Flash(high)V2-TasksAssignedByOpus5': {
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 0.4,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "reason": "任务§3.7指定正Z局部相位并直接加世界偏移；L1264–1290; L3899–3928照该算法，实际有向倾角仍174.855000°（物理方向反转，原实测角不改），此为提示公式内生问题，按任务依从免责计1，不宣称物理正确。",
      "actualInclinationDeg": 174.855,
      "expectedInclinationDeg": 5.145
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L1269/L3894: 根据实际基手性和正负相位，r×v对jupiter几何pole有向倾角0.050000°，期望0.05°。",
      "actualInclinationDeg": 0.05000000000036243,
      "expectedInclinationDeg": 0.05
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L1269/L3894: 根据实际基手性和正负相位，r×v对jupiter几何pole有向倾角0.470000°，期望0.47°。",
      "actualInclinationDeg": 0.4700000000001629,
      "expectedInclinationDeg": 0.47
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L1269/L3894: 根据实际基手性和正负相位，r×v对jupiter几何pole有向倾角0.200000°，期望0.2°。",
      "actualInclinationDeg": 0.19999999999981224,
      "expectedInclinationDeg": 0.2
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L1269/L3894: 根据实际基手性和正负相位，r×v对jupiter几何pole有向倾角0.190000°，期望0.19°。",
      "actualInclinationDeg": 0.1900000000007852,
      "expectedInclinationDeg": 0.19
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "reason": "L1269/L3894: 根据实际基手性和正负相位，r×v对saturn几何pole有向倾角0.350000°，期望0.35°。",
      "actualInclinationDeg": 0.34999999999958503,
      "expectedInclinationDeg": 0.35
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 0,
      "reason": "L1269/L3894: 根据实际基手性和正负相位，r×v对neptune几何pole有向倾角23.100000°，期望156.9°。",
      "actualInclinationDeg": 23.099999999999994,
      "expectedInclinationDeg": 156.9
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 1,
      "reason": "L1269/L3894: 根据实际基手性和正负相位，r×v对pluto几何pole有向倾角0.080000°，期望0.08°。",
      "actualInclinationDeg": 0.07999999999851001,
      "expectedInclinationDeg": 0.08
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4,
    "integrity": 3.5
  },
  "visualBase": null,
  "interaction": {
    "drag": 0.5,
    "zoom": 0.5,
    "focus": 1,
    "follow": 1,
    "pauseReset": 1
  },
  "fatal": null,
  "note": "原生离线WebGL2的JPL世纪率/定向Kepler、同源E采样轨迹、运动双带、双向同空间环影、密度大气及最终ACES成立。Bloom管线实际已删，只余眩光/日冕，保留.4而非看到注释判满。Moon直接正Z世界偏移的174.855°属任务算法信用；普通六颗实际有向倾角符合母轴，Triton因额外left-handed母基23.1°顺行仍无效。新核算球三角朝外但实际planet basis det−1、BACK/CCW无修正，所有行星画远面；另Halley只有轨道/尾和标签，无任何球核draw，近远日均缺实体，合计integrity3.5，不重复扣Halley奖励/环。data4保留：Moon地距错当约1AU/8分钟，且太阳模型仅固定scale、月球等未做潮汐姿态；不与卫星轨道质量重复。注意left-handed母基乘局部负phase反而令Earth实际自转轴dot期望≈1，不误扣普通自转方向；任务大tilt/signed冲突免责。拖动触发click及minDistance.08穿入保留，持续跟随、暂停/Now满足任务，fatalnull。",
  "reviewedAt": "2026-10-17",
  "reviewVersion": "V3-20261017"
},
    'MuseSpark1.3Contributor(xhigh)V2': {
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 0.4,
    "bloom": 1,
    "aces": 1,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 0.5,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 6,
  "hasEarthMoon": true,
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 3.5,
    "integrity": 4.5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 1,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "联网Three r160实测复核维持基础分：固定J2000根数与Newton开普勒求解，内置线性真实距离模式下实测DE442s最大相对误差E=0.635%（精度+0.39，留出0.509%，回跳一致），默认观赏模式将worldY额外乘1.6改变倾角（如冥王星17.16°→26.29°）保留orientation 0.5。逆行哈雷、Bloom后OutputPass ACES（9阶浮点测试通过）有效；静态双带、无影光环与Fresnel大气各0.4。六颗卫星均世界XZ且+sin手性反并带sin(0.9a)非闭合竖直摆动，全无效（M=0，扣锚点）。行星无实体倾轴绕全球Y转、太阳无自转、哈雷任意L=0计data 3.5；彗尾Sprite.rotation用世界XY atan2未投影至相机平面计integrity 4.5。拖拽聚焦持续跟随正常；minDistance=3可入太阳10，实测暂停冻结JD但地球自转仍按墙钟推进（+0.397rad）。真实距离不缩放天体半径，无25项扩展能力。",
  "moonEvidence": [
      {"id":"moon","parent":"earth","quality":0,"reason":"L605–608: global-XZ circle with +sin(a) opposite to planets' -zh handedness plus non-closing sin(0.9*a)*0.5 vertical wobble."},
      {"id":"io","parent":"jupiter","quality":0,"reason":"L605–608: global-XZ circle with +sin(a) opposite to planets' -zh handedness plus non-closing sin(0.9*a)*0.5 vertical wobble."},
      {"id":"europa","parent":"jupiter","quality":0,"reason":"L605–608: global-XZ circle with +sin(a) opposite to planets' -zh handedness plus non-closing sin(0.9*a)*0.5 vertical wobble."},
      {"id":"ganymede","parent":"jupiter","quality":0,"reason":"L605–608: global-XZ circle with +sin(a) opposite to planets' -zh handedness plus non-closing sin(0.9*a)*0.5 vertical wobble."},
      {"id":"titan","parent":"saturn","quality":0,"reason":"L605–608: global-XZ circle with +sin(a) opposite to planets' -zh handedness plus non-closing sin(0.9*a)*0.5 vertical wobble."},
      {"id":"phobos","parent":"mars","quality":0,"reason":"L605–608: global-XZ circle with +sin(a) opposite to planets' -zh handedness plus non-closing sin(0.9*a)*0.5 vertical wobble."}
    ],
  "earthMoonValid": false,
  "reviewedAt": "2026-12-23",
  "reviewVersion": "V4.1-20261223"
},
    'MuseSpark1.3Contributor(xhigh)V2-TasksAssignedByOpus5': {
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0.5,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "reason": "任务§3.7指定正Z局部相位并直接加世界偏移；L1139–1160照该算法，实际有向倾角仍174.855000°（物理方向反转，原实测角不改），此为提示公式内生问题，按任务依从免责计1，不宣称物理正确。",
      "actualInclinationDeg": 174.855,
      "expectedInclinationDeg": 5.145
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务§3.7指定正Z/Rx再proper母轴；L1139–1160直接照做，实际对jupiter轴有向倾角仍179.950000°，提示公式内生反向按任务依从免责计1，不宣称物理正确。",
      "actualInclinationDeg": 179.94999999999965,
      "expectedInclinationDeg": 0.05
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务§3.7指定正Z/Rx再proper母轴；L1139–1160直接照做，实际对jupiter轴有向倾角仍179.530000°，提示公式内生反向按任务依从免责计1，不宣称物理正确。",
      "actualInclinationDeg": 179.52999999999986,
      "expectedInclinationDeg": 0.47
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务§3.7指定正Z/Rx再proper母轴；L1139–1160直接照做，实际对jupiter轴有向倾角仍179.800000°，提示公式内生反向按任务依从免责计1，不宣称物理正确。",
      "actualInclinationDeg": 179.80000000000018,
      "expectedInclinationDeg": 0.2
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务§3.7指定正Z/Rx再proper母轴；L1139–1160直接照做，实际对jupiter轴有向倾角仍179.810000°，提示公式内生反向按任务依从免责计1，不宣称物理正确。",
      "actualInclinationDeg": 179.80999999999923,
      "expectedInclinationDeg": 0.19
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "reason": "任务§3.7指定正Z/Rx再proper母轴；L1139–1160直接照做，实际对saturn轴有向倾角仍179.650000°，提示公式内生反向按任务依从免责计1，不宣称物理正确。",
      "actualInclinationDeg": 179.65000000000043,
      "expectedInclinationDeg": 0.35
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 1,
      "reason": "L1150/L1140: 根据实际基手性和正负相位，r×v对neptune几何pole有向倾角156.900000°，期望156.9°。",
      "actualInclinationDeg": 156.9,
      "expectedInclinationDeg": 156.9
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 1,
      "reason": "任务§3.7指定正Z/Rx再proper母轴；L1139–1160直接照做，实际对pluto轴有向倾角仍179.920000°，提示公式内生反向按任务依从免责计1，不宣称物理正确。",
      "actualInclinationDeg": 179.9200000000015,
      "expectedInclinationDeg": 0.08
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4,
    "integrity": 4
  },
  "visualBase": null,
  "interaction": {
    "drag": 0.5,
    "zoom": 0.5,
    "focus": 1,
    "follow": 1,
    "pauseReset": 1
  },
  "fatal": null,
  "note": "原生离线WebGL2有JPL世纪率/定向Kepler、8颗按任务信用卫星、双带GPU运动、真实Bloom/ACES/密度大气。新核实际矩阵：CPU modelMat写成Bᵀ而顶点又乘B，world=BᵀBRy(phase)a=Ry(phase)a，倾轴抵消；程序纹理vObj=B·world点，与自转phase无关，表面世界锚定，data4。因此旧暂停仍传墙钟moonSpin虽然属实，但可见程序纹理不旋转，该旧pause扣分撤销，实体JD/轨道/有效姿态已冻结；装饰uTime不当成物理暂停故障。环影把已旋转的vObj与basis-local光向混用，实际环模型也是Bᵀ但传正常axis法线，双向环影未成立，rings.4。原函数密采样300等M的Halley曲线在JD2461331最大误差11.4586>核.35，首点虽锚定实体仍整圈粗折线离轨，pathFit.5，不重复Kepler/历元。离子尾用-hwp朝太阳、核仅6.5AU内画，聚合integrity4。Moon和普通卫星方向冲突为任务算法信用，Triton负周期+156.9按proper基实际逆行有效，不凭buggy母星自转剔除。鼠标拖动末点重置导致释放误选、缩放最小2可入Sun4.6保留；聚焦/持续跟随/Now/正倒放可用，fatalnull。",
  "reviewedAt": "2026-10-17",
  "reviewVersion": "V3-20261017"
},
    'OmenAlpha(Max)V1': {
      "reference": false,
    "fatalReasonEn": "Watchdog setInterval directly calls self-scheduling frame() after >900ms without canceling pending rAF, and same-timestamp callbacks hit dt=0 || 0.016, leaving persistent duplicate rAF chains that continuously overspeed simulation time (independently reproduced 2 chains at 1.953x rate; historical 1350ms foreground stall 4 chains at 3.721x rate), a sustained core time-correctness failure (L2).",
      "featureMap": {
        "rings": 1,
        "belt": 1,
        "bloom": 1,
        "aces": 1,
        "atmo": 0.4
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 1,
        "stability": 1
      },
      "moons": 7,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
      {"id":"moon","parent":"earth","quality":0,"reason":"L1168–1169：即使ecl:true仍左乘Earth fix23.44°，实测黄道定向倾角24.308314°而非独立5.1°。","actualInclinationDeg":24.308314,"expectedInclinationDeg":5.145},
      {"id":"io","parent":"jupiter","quality":1,"reason":"L1166–1171：母星独立赤道fix乘小倾角，实测对母星赤道定向倾角0.050°，方向/参考面/周期有效。"},
      {"id":"europa","parent":"jupiter","quality":1,"reason":"L1166–1171：母星独立赤道fix乘小倾角，实测对母星赤道定向倾角0.470°，方向/参考面/周期有效。"},
      {"id":"ganymede","parent":"jupiter","quality":1,"reason":"L1166–1171：母星独立赤道fix乘小倾角，实测对母星赤道定向倾角0.200°，方向/参考面/周期有效。"},
      {"id":"callisto","parent":"jupiter","quality":1,"reason":"L1166–1171：母星独立赤道fix乘小倾角，实测对母星赤道定向倾角0.190°，方向/参考面/周期有效。"},
      {"id":"titan","parent":"saturn","quality":1,"reason":"L1166–1171：母星独立赤道fix乘小倾角，实测对母星赤道定向倾角0.330°，方向/参考面/周期有效。"},
      {"id":"triton","parent":"neptune","quality":0,"reason":"L1166–1171：157°倾角已逆行，再用sgn=-1负相位重复翻转，实测相对海王赤道定向倾角23.000°顺行。"}
    ],
      "halley": true,
      "otherComets": 0,
      "correctness": {
        "runtime": 3,
        "data": 4.5,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 0.5,
        "focus": 1,
        "follow": 0.5,
        "pauseReset": 0.5
      },
      "fatal": "L2",
      "note": "原生WebGL2单文件实现JPL世纪变率J2000开普勒轨道与稳健求解，29日实测E=0.2759%、回切一致。7颗卫星中5颗规则卫星有效；Moon误乘Earth 23.44°轴倾实测24.31°，Triton 157°再负相位双翻变顺行，均记0；哈雷逆行双尾有效。双向解析土星环影、运动小行星带、Bloom后ACES（九档浮点FBO通过）有效，大气为Fresnel边缘光。GM_PARENT漏海王星键致Triton速度回退地球值（data 4.5）；相机先更新致聚焦滞后一帧（follow 0.5）；自由视角最小距0.0002可入太阳（zoom 0.5）；暂停带仍按实时时钟运动且复位分离（pauseReset 0.5）。看门狗直调自调度frame且同帧dt=0回退0.016，前台长启动/短停顿均持久派生多条rAF链（独立复现2链1.95倍速，历史4链3.72倍速），L2成立、runtime 3。实测通过行星环投影与真实比例4/4内行星凌日各1档。",
      "reviewedAt": "2026-12-23",
      "reviewVersion": "V4.1-20261223",
      "fatalReason": "看门狗在900ms阈值后直调自调度frame而不取消既有rAF，叠合同timestamp的dt=0回退0.016，致正常前台启动慢于900ms或1350ms短主线程停顿后永久残留多条rAF链（独立复现2链持续1.953倍速，历史实测4链持续3.721倍速），属持续核心时间正确性故障（L2）。"
    },
    'OmenAlpha(Max)V1-TasksAssignedByOpus5': {
      "reference": false,
      "featureMap": {
        "rings": 1,
        "belt": 1,
        "bloom": 1,
        "aces": 1,
        "atmo": 1
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 1,
        "stability": 1
      },
      "moons": 8,
      "hasEarthMoon": true,
      "earthMoonValid": true,
      "moonEvidence": [
        {
          "id": "moon",
          "parent": "earth",
          "quality": 1,
          "actualInclinationDeg": 5.145,
          "expectedInclinationDeg": 5.145,
          "reason": "L1737/L2019–2034：独立黄道Moon或proper母赤道基，正绝对周期x=cosθ,z=−sinθ，有向倾角与周期有效。"
        },
        {
          "id": "io",
          "parent": "jupiter",
          "quality": 1,
          "actualInclinationDeg": 0.05,
          "expectedInclinationDeg": 0.05,
          "reason": "L1737/L2019–2034：独立黄道Moon或proper母赤道基，正绝对周期x=cosθ,z=−sinθ，有向倾角与周期有效。"
        },
        {
          "id": "europa",
          "parent": "jupiter",
          "quality": 1,
          "actualInclinationDeg": 0.47,
          "expectedInclinationDeg": 0.47,
          "reason": "L1737/L2019–2034：独立黄道Moon或proper母赤道基，正绝对周期x=cosθ,z=−sinθ，有向倾角与周期有效。"
        },
        {
          "id": "ganymede",
          "parent": "jupiter",
          "quality": 1,
          "actualInclinationDeg": 0.2,
          "expectedInclinationDeg": 0.2,
          "reason": "L1737/L2019–2034：独立黄道Moon或proper母赤道基，正绝对周期x=cosθ,z=−sinθ，有向倾角与周期有效。"
        },
        {
          "id": "callisto",
          "parent": "jupiter",
          "quality": 1,
          "actualInclinationDeg": 0.19,
          "expectedInclinationDeg": 0.19,
          "reason": "L1737/L2019–2034：独立黄道Moon或proper母赤道基，正绝对周期x=cosθ,z=−sinθ，有向倾角与周期有效。"
        },
        {
          "id": "titan",
          "parent": "saturn",
          "quality": 1,
          "actualInclinationDeg": 0.35,
          "expectedInclinationDeg": 0.35,
          "reason": "L1737/L2019–2034：独立黄道Moon或proper母赤道基，正绝对周期x=cosθ,z=−sinθ，有向倾角与周期有效。"
        },
        {
          "id": "triton",
          "parent": "neptune",
          "quality": 1,
          "actualInclinationDeg": 156.9,
          "expectedInclinationDeg": 156.9,
          "reason": "L1737/L2019–2034：实际P=Math.abs(periodDays)，世界x=cosθ,z=−sinθ，独立黄道/母赤道参考正确；Triton156.9°维持真逆行。"
        },
        {
          "id": "charon",
          "parent": "pluto",
          "quality": 1,
          "actualInclinationDeg": 0.08,
          "expectedInclinationDeg": 0.08,
          "reason": "L1737/L2019–2034：独立黄道Moon或proper母赤道基，正绝对周期x=cosθ,z=−sinθ，有向倾角与周期有效。"
        }
      ],
      "halley": true,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 4,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 1,
        "focus": 1,
        "follow": 1,
        "pauseReset": 0.5
      },
      "fatal": null,
      "note": "原生WebGL2文档版JPL世纪率、J2000历元、开普勒求解、正确手性及压缩路径同源成立，哈雷按E采样避免近日点大缺口。八颗卫星全部有效：实际构造时已将周期取绝对值，proper参考中x=cosθ/z=−sinθ使规则卫星顺行，Triton156.9°单独实现真逆行。三套双向解析环影、运动带、Bloom/ACES及视线密度/光照/前散射大气有效。金星/天王星/冥王星负自转叠加大倾角双翻，data部分分，与卫星不重复；哈雷公开写2061年年中，与周期推出6月8日相容，不扣此项。拖拽抑制误点，缩放按目标半径1.5倍限制，聚焦及持续位移跟随有效。暂停物理时间，但无完整镜头/时间/速度/开关一次复位。HDR可RGBA8降级、自建4×MSAA；看门狗只UI.step不续rAF，无一句话版加链问题。统一实跑无错误。",
      "reviewedAt": "2026-10-15",
      "reviewVersion": "V3-20261015"
    },
    'GPT6Astra(Light)V1-TasksAssignedByOpus5': {
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": 3,
      "quality": 1,
      "worldNormal": [
        8.864218580114216e-13,
        -0.995970940796488,
        0.08967655819086198
      ],
      "actualInclinationDeg": 174.85500000007846,
      "expectedInclinationDeg": 5.145,
      "periodDays": 27.32166,
      "reason": "局部正Z相位净反向，实际角如列；依任务3.7逐式归责免责计1，不声称物理顺行。",
      "sourceLines": "L18/21–22/29",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "io",
      "parent": 5,
      "quality": 1,
      "worldNormal": [
        0.014833483170142851,
        -0.9991969383311021,
        -0.03722158254014731
      ],
      "actualInclinationDeg": 179.95000000000692,
      "expectedInclinationDeg": 0.05,
      "periodDays": 1.769138,
      "reason": "局部正Z相位净反向，实际角如列；依任务3.7逐式归责免责计1，不声称物理顺行。",
      "sourceLines": "L18/21–22/29",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "europa",
      "parent": 5,
      "quality": 1,
      "worldNormal": [
        0.014829034573934726,
        -0.9988972768246533,
        -0.04454582007210611
      ],
      "actualInclinationDeg": 179.53000000000372,
      "expectedInclinationDeg": 0.47,
      "periodDays": 3.551181,
      "reason": "局部正Z相位净反向，实际角如列；依任务3.7逐式归责免责计1，不声称物理顺行。",
      "sourceLines": "L18/21–22/29",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "ganymede",
      "parent": 5,
      "quality": 1,
      "worldNormal": [
        0.014831985874318278,
        -0.9990960791112963,
        -0.03983763169991551
      ],
      "actualInclinationDeg": 179.80000000000018,
      "expectedInclinationDeg": 0.2,
      "periodDays": 7.154553,
      "reason": "局部正Z相位净反向，实际角如列；依任务3.7逐式归责免责计1，不声称物理顺行。",
      "sourceLines": "L18/21–22/29",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "callisto",
      "parent": 5,
      "quality": 1,
      "worldNormal": [
        0.014832088857267334,
        -0.9991030161064982,
        -0.03966323671900944
      ],
      "actualInclinationDeg": 179.80999999999347,
      "expectedInclinationDeg": 0.19,
      "periodDays": 16.689,
      "reason": "局部正Z相位净反向，实际角如列；依任务3.7逐式归责免责计1，不声称物理顺行。",
      "sourceLines": "L18/21–22/29",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "titan",
      "parent": 6,
      "quality": 1,
      "worldNormal": [
        -0.08473889410076717,
        -0.8853124820275441,
        0.4572101584532088
      ],
      "actualInclinationDeg": 179.64999999999625,
      "expectedInclinationDeg": 0.35,
      "periodDays": 15.945,
      "reason": "局部正Z相位净反向，实际角如列；依任务3.7逐式归责免责计1，不声称物理顺行。",
      "sourceLines": "L18/21–22/29",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "triton",
      "parent": 8,
      "quality": 0,
      "worldNormal": [
        0.06502117000262794,
        0.9963154193597549,
        0.055927029220987655
      ],
      "actualInclinationDeg": 23.099999999988224,
      "expectedInclinationDeg": 156.9,
      "periodDays": -5.876854,
      "reason": "负周期外又自行改inc为180−156.9，最终实际23.1°非任务给定156.9，保持0。",
      "sourceLines": "L18/21–22/29",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "charon",
      "parent": 9,
      "quality": 1,
      "worldNormal": [
        0.6789784019077061,
        0.38622804534176225,
        0.6243526461338487
      ],
      "actualInclinationDeg": 179.9199999995049,
      "expectedInclinationDeg": 0.08,
      "periodDays": 6.3872,
      "reason": "局部正Z相位净反向，实际角如列；依任务3.7逐式归责免责计1，不声称物理顺行。",
      "sourceLines": "L18/21–22/29",
      "reviewedAt": "2026-10-17"
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 5,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 1,
    "pauseReset": 1
  },
  "fatal": null,
  "note": "完整任务及最终WebGL2管线重读：真实JPL世纪率/归一化Kepler/均E轨道线与实际实体同源，8颗卫星逐链保留实际有向角与任务归责；Moon和六regular的正Z相位反向依§3.7免责，Triton自行改23.1后再负周期实际23.1仍无效。环影正确逆完整model，双向空间单位一致；17900运动小天体、视线撞击参数大气、六级Bloom后ACES均成立。暂停物理增量为0、Now真回当前，B不要求全状态reset。新查全景保留旧selected却把目标切Sun，滚轮下限仍按旧目标半径，Earth→全景后min1.152<Sun4.6，zoom部分；聚焦/正常跟随保持。",
  "reviewedAt": "2026-10-17",
  "reviewVersion": "V3-20261017"
},
    'Opus5(Low)V1-TasksAssignedByOpus5': {
      "reference": false,
      "featureMap": {
        "rings": 1,
        "belt": 1,
        "bloom": 1,
        "aces": 1,
        "atmo": 1
      },
      "orbitModel": {
        "geometry": 1,
        "kepler": 1,
        "elements": 1,
        "orientation": 1,
        "epoch": 1
      },
      "orbitRuntime": {
        "pathFit": 0.5,
        "stability": 1
      },
      "moons": 8,
      "hasEarthMoon": true,
      "earthMoonValid": false,
      "moonEvidence": [
        {
          "id": "moon",
          "parent": "earth",
          "quality": 0,
          "actualInclinationDeg": 174.855,
          "expectedInclinationDeg": 5.145,
          "reason": "L1301–1308：全球黄道或proper母赤道基内正period、x=cosθ/z=sinθ，r×v为负参考轴，方向错误。"
        },
        {
          "id": "io",
          "parent": "jupiter",
          "quality": 0,
          "actualInclinationDeg": 179.95,
          "expectedInclinationDeg": 0.05,
          "reason": "L1301–1308：全球黄道或proper母赤道基内正period、x=cosθ/z=sinθ，r×v为负参考轴，方向错误。"
        },
        {
          "id": "europa",
          "parent": "jupiter",
          "quality": 0,
          "actualInclinationDeg": 179.53,
          "expectedInclinationDeg": 0.47,
          "reason": "L1301–1308：全球黄道或proper母赤道基内正period、x=cosθ/z=sinθ，r×v为负参考轴，方向错误。"
        },
        {
          "id": "ganymede",
          "parent": "jupiter",
          "quality": 0,
          "actualInclinationDeg": 179.8,
          "expectedInclinationDeg": 0.2,
          "reason": "L1301–1308：全球黄道或proper母赤道基内正period、x=cosθ/z=sinθ，r×v为负参考轴，方向错误。"
        },
        {
          "id": "callisto",
          "parent": "jupiter",
          "quality": 0,
          "actualInclinationDeg": 179.81,
          "expectedInclinationDeg": 0.19,
          "reason": "L1301–1308：全球黄道或proper母赤道基内正period、x=cosθ/z=sinθ，r×v为负参考轴，方向错误。"
        },
        {
          "id": "titan",
          "parent": "saturn",
          "quality": 0,
          "actualInclinationDeg": 179.65,
          "expectedInclinationDeg": 0.35,
          "reason": "L1301–1308：全球黄道或proper母赤道基内正period、x=cosθ/z=sinθ，r×v为负参考轴，方向错误。"
        },
        {
          "id": "triton",
          "parent": "neptune",
          "quality": 1,
          "actualInclinationDeg": 156.9,
          "expectedInclinationDeg": 156.9,
          "reason": "L223/L1301–1308：底层圆周本来反向，负period再次翻转后实际有向倾角156.9°，结果为真逆行；不按原始字段机械判零。"
        },
        {
          "id": "charon",
          "parent": "pluto",
          "quality": 0,
          "actualInclinationDeg": 179.92,
          "expectedInclinationDeg": 0.08,
          "reason": "L1301–1308：全球黄道或proper母赤道基内正period、x=cosθ/z=sinθ，r×v为负参考轴，方向错误。"
        }
      ],
      "halley": true,
      "otherComets": 0,
      "correctness": {
        "runtime": 5,
        "data": 4,
        "integrity": 5
      },
      "visualBase": null,
      "interaction": {
        "drag": 1,
        "zoom": 0.5,
        "focus": 1,
        "follow": 1,
        "pauseReset": 0.5
      },
      "fatal": null,
      "note": "原生WebGL2文档版真实JPL世纪率、J2000历元、稳健开普勒与正确行星手性成立。哈雷N220均匀M路径在默认日期的压缩真实曲线最大弦距24.088988单位、彗核半径0.9，近日点缺口使pathFit部分分，非fatal。八卫星仅Triton实际有向156.9°有效；Moon174.855°，六颗正周期规则卫星在proper基中逆行，质量零，不在data重复扣。双向解析环影、运动带、Bloom/ACES与视线密度/前散射大气有效。金星/天王星/冥王星负速配倒置轴双翻，哈雷周期下一近日点2061-06-08却说明7月，data部分分。拖拽抑制误点，聚焦/持续球坐标跟随有效；最小缩放0.35可穿太阳/行星，暂停锁物理但无完整复位。HDR可RGBA8降级、自建最多4×MSAA；统一实跑无错误。",
      "reviewedAt": "2026-10-15",
      "reviewVersion": "V3-20261015"
    },
    'GPT6Astra(Ultra)V1': {
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 7,
  "hasEarthMoon": true,
  "halley": true,
  "otherComets": 3,
  "correctness": {
    "runtime": 5,
    "data": 5,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 1,
    "focus": 1,
    "follow": 1,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "纯原生WebGL2全离线实现，内嵌全部贴图，RGBA16F MSAA4与Bloom后ACES九档浮点FBO实测通过。JPL世纪率行星轨道含地月质心转地心，29日实测E=0.2759%、回切一致。7颗卫星全部由真实黄道根数推进且逐颗实测定向夹角有效（M=7）；4颗独立周期彗星（1P哈雷、2P恩克、67P、109P）均具960点轨道与双尾（C=3）。世界空间双向土星环影、运动小行星带完整；大气仍为幂次rim（0.4）；聚焦增量跟随与安全缩放完整，日期与镜头分开复位（pauseReset 0.5）。V4.1实测通过行星环投影（1）、真实比例4/4内行星凌日（1）、日食（3/4命中，1:1真实尺度，1）、月食（2/4命中且具物理千米级有限太阳本影着色，1）及四彗星跨历元动态近日点计算（1）。",
  "reviewedAt": "2026-12-23",
  "reviewVersion": "V4.1-20261223",
  "earthMoonValid": true,
  "moonEvidence": [
      {"id":"moon","parent":"earth","quality":1,"actualInclinationDeg":5.1641,"expectedInclinationDeg":5.145,"periodDays":27.322,"sourceLines":"L101/523/525–526","reason":"proper黄道映射、独立5.16°倾角含节点回归/近心进动及地月质心偏移，实测黄道定向倾角5.164°，有效。"},
      {"id":"io","parent":"jupiter","quality":1,"actualInclinationDeg":0.025458,"eclipticInclinationDeg":2.225547,"periodDays":1.771317,"sourceLines":"L54/83/98–102/523/544","reason":"JPL Horizons 2026-09-05 TDB 黄道瞬时根数，实测有向母星轴夹角0.0255°，固定开普勒近似已明确标注。"},
      {"id":"europa","parent":"jupiter","quality":1,"actualInclinationDeg":0.455531,"eclipticInclinationDeg":2.085445,"periodDays":3.553395,"sourceLines":"L54/83/98–102/523/544","reason":"JPL Horizons 2026-09-05 TDB 黄道瞬时根数，实测有向母星轴夹角0.4555°，固定开普勒近似已明确标注。"},
      {"id":"ganymede","parent":"jupiter","quality":1,"actualInclinationDeg":0.136703,"eclipticInclinationDeg":2.343078,"periodDays":7.159744,"sourceLines":"L54/83/98–102/523/544","reason":"JPL Horizons 2026-09-05 TDB 黄道瞬时根数，实测有向母星轴夹角0.1367°，固定开普勒近似已明确标注。"},
      {"id":"callisto","parent":"jupiter","quality":1,"actualInclinationDeg":0.266461,"eclipticInclinationDeg":1.952395,"periodDays":16.682857,"sourceLines":"L54/83/98–102/523/544","reason":"JPL Horizons 2026-09-05 TDB 黄道瞬时根数，实测有向母星轴夹角0.2665°，固定开普勒近似已明确标注。"},
      {"id":"titan","parent":"saturn","quality":1,"actualInclinationDeg":0.404324,"eclipticInclinationDeg":27.70608,"periodDays":15.947658,"sourceLines":"L54/83/98–102/523/544","reason":"JPL Horizons 2026-09-05 TDB 黄道瞬时根数，实测有向母星轴夹角0.4043°，固定开普勒近似已明确标注。"},
      {"id":"enceladus","parent":"saturn","quality":1,"actualInclinationDeg":0.008533,"eclipticInclinationDeg":28.043656,"periodDays":1.374551,"sourceLines":"L54/83/98–102/523/544","reason":"JPL Horizons 2026-09-05 TDB 黄道瞬时根数，实测有向母星轴夹角0.0085°，固定开普勒近似已明确标注。"}
    ]
},
    'GPT6Astra(Max)V1': {
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 1,
  "hasEarthMoon": true,
  "halley": false,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 5,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 1,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "内联离线Three.js r160.1全内嵌贴图实现，HalfFloat MSAA4与3级Bloom后手写ACES九档浮点FBO实测通过。JPL世纪率开普勒轨道与640点线同源，29日实测E=0.2759%、回切一致。唯一Moon用独立黄道5.145°（实测定向倾角5.146°）及节点/近心进动有效（M=1），无哈雷或其他彗星。土星扁球双向环影（正确逆axis与spin）、运动GPU小行星带有效，大气为Fresnel边缘壳（0.4）。聚焦增量追踪与暂停冻结相位完整，但真实比例全景缩放下限0.025小于太阳真实半径0.03724（zoom 0.5），日期与镜头分开复位（pauseReset 0.5）。V4.1实测通过行星环投影（1）、真实比例4/4内行星凌日（1）与4/4日食（1:1真实尺度，1）；月球无地影着色故月食不计分。",
  "reviewedAt": "2026-12-23",
  "reviewVersion": "V4.1-20261223",
  "earthMoonValid": true,
  "moonEvidence": [
      {"id":"moon","parent":"earth","quality":1,"actualInclinationDeg":5.146002,"expectedInclinationDeg":5.145,"reason":"完整黄道根数5.145°，负Z世界映射保持proper，实测黄道定向倾角5.146°；升交点/近心进动和真实周期推进，不继承Earth轴。","sourceLines":"L138/157–159/168"}
    ]
},
    'GPT6Astra(xhigh)V1': {
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 1,
  "hasEarthMoon": true,
  "halley": false,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 5,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 1,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "离线打包 Three.js r160：JPL 世纪率与 12 步归一化 Newton 开普勒、512 均 E 同源轨迹及独立黄道 5.145° 月球（含交点/近地点进动）均实测有效；29 日 DE442s 最大相对误差 E=0.2759%（土星最差，地球含地月质心修正 0.0101%），回跳一致。世界空间双向土星环影、3000 颗 Kepler 动态带、HalfFloat MSAA 泛光与末尾手写 ACES（通过九档浮点 FBO 验证）成立，大气为 Fresnel 边缘光。IAU 极轴与带符号自转周期无重复叠加；无彗星。全景缩放下限 0.2 小于太阳半径 3.1（近观 2.8R 安全）致 zoom 0.5；跟随精准，暂停冻结 JD 与自转，日期与视角分开复位计 pauseReset 0.5。严格等比模式通过日食（3/4 命中）、内行星凌日（4/4 命中）及跨季双向环影各演示档（1）。",
  "reviewedAt": "2026-12-23",
  "reviewVersion": "V4.1-20261223",
  "earthMoonValid": true,
  "moonEvidence": [
      {"id":"moon","parent":"earth","quality":1,"actualInclinationDeg":5.14546,"expectedInclinationDeg":5.145,"reason":"L157/163–165/188：独立黄道椭圆 5.145° 含交点退行与近地点进动，proper (x, z, -y) 映射下实测 r×v 对黄北倾角 5.1455°，有效。","sourceLines":"L157/163-165/188","reviewedAt":"2026-12-23"}
    ]
},
    'DeepSeekV4.1Flash0910(Max)V1': {
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0.5,
    "stability": 1
  },
  "moons": 15,
  "hasEarthMoon": true,
  "halley": false,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4,
    "integrity": 4
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 0.5,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "原生离线 WebGL2：JPL 世纪率/8 步开普勒求解、29 日 DE442s 最大相对误差 E=0.2759%（土星最差、回跳一致），GPU 运动主带+柯伊伯带与 6 级 Bloom 后末尾 ACES（通过九档 FBO 验证）成立，大气仅 Fresnel 边缘项。15 颗卫星逐颗实测有效 12 颗（M=12，月球黄道 5.145°、土卫八 15.413°、卡戎 0.059° 均成立；天卫三/四对物理顺行轴约 179.7°/179.9°、海卫一对海王星轴 47.416° 无效）。15 颗卫星轨道 VBO 缺母星平移且倾角乘 0，pathFit 0.5。环投球成立但球投环绑定 uPlanetR=1.0 而非土星实际世界半径 2.7075，坐标尺度错位致 rings 0.4（且不满足 Cap 19）。独立 data 4（太阳自转恒 0、冥王星负 rotP、卫星潮汐锁定轴错）；buildModel 负行列式 -1.0 在 CCW/BACK 剔除下翻转球绕序，integrity 4。火卫一跟随丢视野（follow 0.5）、R 全景缩放下限 0.05<太阳半径 3.0（zoom 0.5）、复位仅重置镜头/倍速（pauseReset 0.5）。无彗星，25 项扩展能力均未达档。",
  "moonEvidence": [
      {"id":"moon","parent":"earth","quality":1,"actualInclinationDeg":5.145,"actualEclipticInclinationDeg":5.145,"actualParentPoleInclinationDeg":28.5843,"actualReferenceAxis":[0,1,0],"expectedInclinationDeg":5.145,"periodDays":27.3217,"reason":"Moon 独立黄道法线 5.145° 与 27.3217d 周期成立（2026-12-23 实测复核一致）。","sourceLines":"L1512-1521/1545-1616/2387-2407","reviewedAt":"2026-12-23"},
      {"id":"phobos","parent":"mars","quality":1,"actualInclinationDeg":0.966572,"actualEclipticInclinationDeg":26.867827,"actualParentPoleInclinationDeg":0.966572,"actualReferenceAxis":[0.446113,0.893256,0.055477],"expectedInclinationDeg":1.08,"periodDays":0.31891,"reason":"正确母星、真实周期与有向法线有效（实测对火星极轴 0.967°）。","sourceLines":"L1512-1521/1545-1616/2387-2407","reviewedAt":"2026-12-23"},
      {"id":"deimos","parent":"mars","quality":1,"actualInclinationDeg":1.601996,"actualEclipticInclinationDeg":26.989842,"actualParentPoleInclinationDeg":1.601996,"actualReferenceAxis":[0.446113,0.893256,0.055477],"expectedInclinationDeg":1.79,"periodDays":1.263,"reason":"正确母星、真实周期与有向法线有效（实测对火星极轴 1.602°）。","sourceLines":"L1512-1521/1545-1616/2387-2407","reviewedAt":"2026-12-23"},
      {"id":"io","parent":"jupiter","quality":1,"actualInclinationDeg":0.035996,"actualEclipticInclinationDeg":2.244954,"actualParentPoleInclinationDeg":0.035996,"actualReferenceAxis":[-0.014574,0.999255,0.035732],"expectedInclinationDeg":0.036,"periodDays":1.7691,"reason":"正确母星、真实周期与有向法线有效（实测对木星极轴 0.036°）。","sourceLines":"L1512-1521/1545-1616/2387-2407","reviewedAt":"2026-12-23"},
      {"id":"europa","parent":"jupiter","quality":1,"actualInclinationDeg":0.465951,"actualEclipticInclinationDeg":2.648917,"actualParentPoleInclinationDeg":0.465951,"actualReferenceAxis":[-0.014574,0.999255,0.035732],"expectedInclinationDeg":0.466,"periodDays":3.5512,"reason":"正确母星、真实周期与有向法线有效（实测对木星极轴 0.466°）。","sourceLines":"L1512-1521/1545-1616/2387-2407","reviewedAt":"2026-12-23"},
      {"id":"ganymede","parent":"jupiter","quality":1,"actualInclinationDeg":0.176981,"actualEclipticInclinationDeg":2.37641,"actualParentPoleInclinationDeg":0.176981,"actualReferenceAxis":[-0.014574,0.999255,0.035732],"expectedInclinationDeg":0.177,"periodDays":7.1546,"reason":"正确母星、真实周期与有向法线有效（实测对木星极轴 0.177°）。","sourceLines":"L1512-1521/1545-1616/2387-2407","reviewedAt":"2026-12-23"},
      {"id":"callisto","parent":"jupiter","quality":1,"actualInclinationDeg":0.19198,"actualEclipticInclinationDeg":2.390459,"actualParentPoleInclinationDeg":0.19198,"actualReferenceAxis":[-0.014574,0.999255,0.035732],"expectedInclinationDeg":0.192,"periodDays":16.689,"reason":"正确母星、真实周期与有向法线有效（实测对木星极轴 0.192°）。","sourceLines":"L1512-1521/1545-1616/2387-2407","reviewedAt":"2026-12-23"},
      {"id":"enceladus","parent":"saturn","quality":1,"actualInclinationDeg":0.008967,"actualEclipticInclinationDeg":28.041105,"actualParentPoleInclinationDeg":0.008967,"actualReferenceAxis":[0.085438,0.882538,-0.462414],"expectedInclinationDeg":0.009,"periodDays":1.3702,"reason":"正确母星、真实周期与有向法线有效（实测对土星极轴 0.009°）。","sourceLines":"L1512-1521/1545-1616/2387-2407","reviewedAt":"2026-12-23"},
      {"id":"rhea","parent":"saturn","quality":1,"actualInclinationDeg":0.343738,"actualEclipticInclinationDeg":27.710763,"actualParentPoleInclinationDeg":0.343738,"actualReferenceAxis":[0.085438,0.882538,-0.462414],"expectedInclinationDeg":0.345,"periodDays":4.5182,"reason":"正确母星、真实周期与有向法线有效（实测对土星极轴 0.344°）。","sourceLines":"L1512-1521/1545-1616/2387-2407","reviewedAt":"2026-12-23"},
      {"id":"titan","parent":"saturn","quality":1,"actualInclinationDeg":0.346728,"actualEclipticInclinationDeg":27.707814,"actualParentPoleInclinationDeg":0.346728,"actualReferenceAxis":[0.085438,0.882538,-0.462414],"expectedInclinationDeg":0.348,"periodDays":15.945,"reason":"正确母星、真实周期与有向法线有效（实测对土星极轴 0.347°）。","sourceLines":"L1512-1521/1545-1616/2387-2407","reviewedAt":"2026-12-23"},
      {"id":"iapetus","parent":"saturn","quality":1,"actualInclinationDeg":15.413089,"actualEclipticInclinationDeg":13.117837,"actualParentPoleInclinationDeg":15.413089,"actualReferenceAxis":[0.085438,0.882538,-0.462414],"expectedInclinationDeg":15.47,"periodDays":79.322,"reason":"Iapetus 实测对土星极轴 15.413°，符合源码 15.47° 母赤道近似，有效。","sourceLines":"L1512-1521/1545-1616/2387-2407","reviewedAt":"2026-12-23"},
      {"id":"titania","parent":"uranus","quality":0,"actualInclinationDeg":179.667729,"actualEclipticInclinationDeg":82.615392,"actualParentPoleInclinationDeg":0.332271,"actualReferenceAxis":[0.212011,-0.134276,-0.967999],"expectedInclinationDeg":0.34,"periodDays":8.7062,"reason":"天王星采用 IAU 北极配负自转率，天卫三正周期却绕该北极，实测 r×v 对物理顺行轴 -pole 为 179.668°，反向无效。","sourceLines":"L1512-1521/1545-1616/2387-2407","reviewedAt":"2026-12-23"},
      {"id":"oberon","parent":"uranus","quality":0,"actualInclinationDeg":179.943318,"actualEclipticInclinationDeg":82.339916,"actualParentPoleInclinationDeg":0.056682,"actualReferenceAxis":[0.212011,-0.134276,-0.967999],"expectedInclinationDeg":0.058,"periodDays":13.4632,"reason":"天王星采用 IAU 北极配负自转率，天卫四正周期却绕该北极，实测 r×v 对物理顺行轴 -pole 为 179.943°，反向无效。","sourceLines":"L1512-1521/1545-1616/2387-2407","reviewedAt":"2026-12-23"},
      {"id":"triton","parent":"neptune","quality":0,"actualInclinationDeg":47.415987,"actualEclipticInclinationDeg":21.19929,"actualParentPoleInclinationDeg":47.415987,"actualReferenceAxis":[0.355883,0.882731,0.30681],"expectedInclinationDeg":156.9,"periodDays":-5.877,"reason":"海卫一负周期叠加世界 X 轴 156.9° 倾斜，实测对海王星极轴 47.416° 而非期望 156.9°，无效。","sourceLines":"L1512-1521/1545-1616/2387-2407","reviewedAt":"2026-12-23"},
      {"id":"charon","parent":"pluto","quality":1,"actualInclinationDeg":0.05881,"actualEclipticInclinationDeg":112.759353,"actualParentPoleInclinationDeg":0.05881,"actualReferenceAxis":[-0.677934,-0.387734,-0.624555],"expectedInclinationDeg":0.08,"periodDays":6.3872,"reason":"卡戎沿冥王星真实 IAU 正自转北极顺行有效（实测 0.059°），不因母星错误负 rotP 误扣。","sourceLines":"L1512-1521/1545-1616/2387-2407","reviewedAt":"2026-12-23"}
    ],
  "reviewedAt": "2026-12-23",
  "reviewVersion": "V4.1-20261223",
  "earthMoonValid": true
},
    'DeepSeekV4.1Flash0910(Max)V1-TasksAssignedByOpus5': {
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0.5,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": false,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 0,
      "reason": "L2056: 实际world轨道r×v有向黄道倾角95.145°，期望5.145°。 本轮重新执行原函数并核完整母基det+1；期望参考面不从错误自转相位倒推。",
      "actualInclinationDeg": 95.145,
      "expectedInclinationDeg": 5.145,
      "sourceLines": "306–315;375–383;1880–1901;2056–2078",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务§3.7指定正Z/Rx再proper母轴；L306–315; L2062–2080直接照做，实际对jupiter轴有向倾角仍179.950000°，提示公式内生反向按任务依从免责计1，不宣称物理正确。 本轮重新执行原函数并核完整母基det+1；期望参考面不从错误自转相位倒推。",
      "actualInclinationDeg": 179.94999999999965,
      "expectedInclinationDeg": 0.05,
      "sourceLines": "306–315;375–383;1880–1901;2056–2078",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务§3.7指定正Z/Rx再proper母轴；L306–315; L2062–2080直接照做，实际对jupiter轴有向倾角仍179.530000°，提示公式内生反向按任务依从免责计1，不宣称物理正确。 本轮重新执行原函数并核完整母基det+1；期望参考面不从错误自转相位倒推。",
      "actualInclinationDeg": 179.52999999999986,
      "expectedInclinationDeg": 0.47,
      "sourceLines": "306–315;375–383;1880–1901;2056–2078",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务§3.7指定正Z/Rx再proper母轴；L306–315; L2062–2080直接照做，实际对jupiter轴有向倾角仍179.800000°，提示公式内生反向按任务依从免责计1，不宣称物理正确。 本轮重新执行原函数并核完整母基det+1；期望参考面不从错误自转相位倒推。",
      "actualInclinationDeg": 179.80000000000018,
      "expectedInclinationDeg": 0.2,
      "sourceLines": "306–315;375–383;1880–1901;2056–2078",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "reason": "任务§3.7指定正Z/Rx再proper母轴；L306–315; L2062–2080直接照做，实际对jupiter轴有向倾角仍179.810000°，提示公式内生反向按任务依从免责计1，不宣称物理正确。 本轮重新执行原函数并核完整母基det+1；期望参考面不从错误自转相位倒推。",
      "actualInclinationDeg": 179.80999999999923,
      "expectedInclinationDeg": 0.19,
      "sourceLines": "306–315;375–383;1880–1901;2056–2078",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "reason": "任务§3.7指定正Z/Rx再proper母轴；L306–315; L2062–2080直接照做，实际对saturn轴有向倾角仍179.650000°，提示公式内生反向按任务依从免责计1，不宣称物理正确。 本轮重新执行原函数并核完整母基det+1；期望参考面不从错误自转相位倒推。",
      "actualInclinationDeg": 179.65000000000043,
      "expectedInclinationDeg": 0.35,
      "sourceLines": "306–315;375–383;1880–1901;2056–2078",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 1,
      "reason": "L306/L2056: 根据实际基手性和正负相位，r×v对neptune几何pole有向倾角156.900000°，期望156.9°。 本轮重新执行原函数并核完整母基det+1；期望参考面不从错误自转相位倒推。",
      "actualInclinationDeg": 156.9,
      "expectedInclinationDeg": 156.9,
      "sourceLines": "306–315;375–383;1880–1901;2056–2078",
      "reviewedAt": "2026-10-17"
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 1,
      "reason": "任务§3.7指定正Z/Rx再proper母轴；L306–315; L2062–2080直接照做，实际对pluto轴有向倾角仍179.920000°，提示公式内生反向按任务依从免责计1，不宣称物理正确。 本轮重新执行原函数并核完整母基det+1；期望参考面不从错误自转相位倒推。",
      "actualInclinationDeg": 179.9200000000015,
      "expectedInclinationDeg": 0.08,
      "sourceLines": "306–315;375–383;1880–1901;2056–2078",
      "reviewedAt": "2026-10-17"
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 1,
    "pauseReset": 1
  },
  "fatal": null,
  "note": "本轮逐条参照完整任务、重新读3067行最终执行链：原生离线WebGL2、HDR降级与自建4×MSAA成立。双向环影使用含自转的完整模型逆旋转和实际世界半径，动态带、Bloom后最终ACES及解析密度/日照/Mie大气均有效。8颗卫星保留7颗任务信用；Moon额外Y/Z映射使黄道有向倾角95.145°，仍无效，六颗普通赤道卫星的179.x°属任务正Z/Rx内生方向，Triton156.9°实际有效。哈雷420等E轨迹弦距小于核，但最终draw仅r<6.5AU时执行，默认远日段有核却无轨迹，pathFit改部分；不重复扣Halley或完整性。卫星把显示距离混入AU导致实时距离/光行时错误、行星模型额外Ry(-spin)反转属独立数据问题，data4；不扣任务轴倾/负周期或June/July冲突。球网格外绕序与proper模型相容、clear前恢复深度写，未见0910一句话版的剔除或轨道平移故障。拖拽、聚焦和直接跟随有效，暂停/倒放/此刻按任务成立；固定0.35缩放下限缺半径保护，zoom保留部分，不要求全状态reset。无致命故障。",
  "reviewedAt": "2026-10-17",
  "reviewVersion": "V3-20261017"
},
    'MiMoXProPreview(Unknown)V1': {
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 1,
  "hasEarthMoon": true,
  "halley": false,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4,
    "integrity": 3.5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 1,
    "focus": 0.5,
    "follow": 0.5,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "联网 Three.js 0.170.0：八大行星 J2000 固定根数（无世纪率）与 8 步开普勒求解、同源轨迹、4000 颗动态小行星带、Bloom 与末尾 OutputPass 的 ACES（通过九档浮点 FBO 验证）均有效；因缺世纪率及水星周期四舍五入，29 日 DE442s 最大相对误差 E=1.5807%（水星最差、回跳一致），精度增分为 0。土星环无双向阴影（MeshBasicMaterial），大气为边缘辉光。唯一月球在 (x,z,-y) 映射下公转逆向（对黄北 173.16°），计无效并触发月球锚点扣分。负自转周期与大倾角叠加（data 4）、真实尺寸漏更新云层/大气/月球（integrity 3.5）为独立缺陷。聚焦仅一次 55% 插值、跟随仅移 target；Space 冻结日期但太阳仍按墙钟自转，缺完整重置。无彗星，25 项扩展能力均未实现。",
  "earthMoonValid": false,
  "moonEvidence": [
      {"id":"moon","parent":"earth","quality":0,"actualInclinationDeg":173.157227,"expectedInclinationDeg":5.145,"reason":"L372 proper 行星 world (x, z, -y) 对应黄北 +Y；L1601 月球 r=(cosθ, 0.12sinθ, +sinθ) 实测 r×v 对 +Y 为 173.1572°，公转逆向无效。","sourceLines":"L372/1601","reviewedAt":"2026-12-23"}
    ],
  "reviewedAt": "2026-12-23",
  "reviewVersion": "V4.1-20261223"
},
    'MiMoXProPreview(Unknown)V1-TasksAssignedByOpus5': {
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "reason": "L1397: 实际world轨道r×v有向黄道倾角5.145°，期望5.145°。 本轮重新核L1405–1420/L1459–1468最终函数，额外left-handed基与prompt proper基区分；物理结果未修。",
      "actualInclinationDeg": 5.145,
      "expectedInclinationDeg": 5.145
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L1459/L1397: 根据实际基手性和正负相位，r×v对jupiter几何pole有向倾角0.050000°，期望0.05°。 本轮重新核L1405–1420/L1459–1468最终函数，额外left-handed基与prompt proper基区分；物理结果未修。",
      "actualInclinationDeg": 0.05000000000036243,
      "expectedInclinationDeg": 0.05
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L1459/L1397: 根据实际基手性和正负相位，r×v对jupiter几何pole有向倾角0.470000°，期望0.47°。 本轮重新核L1405–1420/L1459–1468最终函数，额外left-handed基与prompt proper基区分；物理结果未修。",
      "actualInclinationDeg": 0.4700000000001629,
      "expectedInclinationDeg": 0.47
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L1459/L1397: 根据实际基手性和正负相位，r×v对jupiter几何pole有向倾角0.200000°，期望0.2°。 本轮重新核L1405–1420/L1459–1468最终函数，额外left-handed基与prompt proper基区分；物理结果未修。",
      "actualInclinationDeg": 0.19999999999981224,
      "expectedInclinationDeg": 0.2
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L1459/L1397: 根据实际基手性和正负相位，r×v对jupiter几何pole有向倾角0.190000°，期望0.19°。 本轮重新核L1405–1420/L1459–1468最终函数，额外left-handed基与prompt proper基区分；物理结果未修。",
      "actualInclinationDeg": 0.1900000000007852,
      "expectedInclinationDeg": 0.19
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "reason": "L1459/L1397: 根据实际基手性和正负相位，r×v对saturn几何pole有向倾角0.350000°，期望0.35°。 本轮重新核L1405–1420/L1459–1468最终函数，额外left-handed基与prompt proper基区分；物理结果未修。",
      "actualInclinationDeg": 0.34999999999958503,
      "expectedInclinationDeg": 0.35
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 0,
      "reason": "L1459/L1397: 根据实际基手性和正负相位，r×v对neptune几何pole有向倾角23.100000°，期望156.9°。 本轮重新核L1405–1420/L1459–1468最终函数，额外left-handed基与prompt proper基区分；物理结果未修。",
      "actualInclinationDeg": 23.099999999999994,
      "expectedInclinationDeg": 156.9
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 1,
      "reason": "L1459/L1397: 根据实际基手性和正负相位，r×v对pluto几何pole有向倾角0.080000°，期望0.08°。 本轮重新核L1405–1420/L1459–1468最终函数，额外left-handed基与prompt proper基区分；物理结果未修。",
      "actualInclinationDeg": 0.07999999999851001,
      "expectedInclinationDeg": 0.08
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 1,
    "pauseReset": 1
  },
  "fatal": null,
  "note": "按完整任务与最终执行链复核：原生离线 WebGL2 的 JPL/开普勒、动态带、Bloom/最终 ACES 和解析大气有效。环面半径单位正确，但球面环影固定关闭，部分计分。行星实体直接用黄道XYZ，轨迹用(x,z,−y)，路径不合；只在路径项扣。8颗卫星7颗有效，海卫一额外左手母轴导致23.1°仍无效。月球日心距离误显示母轨道半径，data4；球面反绕序与负模型基净抵消，完整性满分。聚焦/跟随、暂停/正倒放/此刻可用，缩放被持续焦点距离拉回。任务给定自转/哈雷日期矛盾不归责，无额外全状态重置要求，无其他彗星或已证致命故障。",
  "reviewedAt": "2026-10-17",
  "reviewVersion": "V3-20261017"
},
    'Step5Preview(high)V1': {
  "reference": false,
    "earthMoonValid": true,
    "fatalReasonEn": "Selecting a moon throws a per-frame TypeError on undefined focusBody.el in updateClock() before composer.render(), freezing draws and breaking core observation.",
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0.5,
    "stability": 1
  },
  "moons": 12,
  "hasEarthMoon": true,
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 3,
    "data": 3.5,
    "integrity": 3.5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 1,
    "focus": 1,
    "follow": 1,
    "pauseReset": 0.5
  },
  "fatal": "L2",
  "fatalReason": "选择卫星后逐帧异常阻断最终绘制，核心观察功能失效。",
  "note": "联网 Three.js 0.160.0：太阳与八大行星采用 JPL 世纪率与 40 步开普勒求解，健康态 29 日 DE442s 最大相对误差 E=0.2759%（土星最差、回跳一致），运动主带、Bloom 与末尾 OutputPass ACES（通过九档 FBO 验证）成立，大气为边缘光。土星环几何多转 -90° 竖立且单向环影反转（rings 0.4）；轨迹把近日点黄经当幅角致水星偏离 4.12 单位（pathFit 0.5）。12 颗卫星中月球（5.145°）及 4 颗木卫有效（M=5），另 7 颗缺母星赤道面或逆行双翻；哈雷成立。独立 data 3.5（哈雷幅角/历元、向太阳彗尾、特洛伊镜像、冥王星倾角率误抄）、integrity 3.5（地球云层误用 6454 单位半径、truescale 漏缩放卫星）。实跑复现选择任意卫星后 updateClock 访问缺失 el 逐帧抛 TypeError 并阻断 composer.render()，绘制彻底冻结，确认 L2/runtime 3。暂停仍有太阳墙钟自转且无复位（pauseReset 0.5）。truescale 下太阳与行星使用统一线性 AU 与真实半径，4/4 通过内行星凌日演示档（Cap 3 = 1）。",
  "moonEvidence": [
      {"id":"moon","parent":"earth","quality":1,"actualInclinationDeg":5.145,"expectedInclinationDeg":5.145,"reason":"L1389–1400：独立黄道 5.145° 及正周期顺行方向成立（实测对黄北 5.145°），有效。","sourceLines":"L1389-1400","reviewedAt":"2026-12-23"},
      {"id":"phobos","parent":"mars","quality":0,"actualInclinationDeg":25.745884,"expectedInclinationDeg":1.08,"reason":"L1389–1400：直接套在世界黄道面，遗漏火星约 25° 轴倾角（实测对火星倾角轴偏差 25.75°），无效。","sourceLines":"L1389-1400","reviewedAt":"2026-12-23"},
      {"id":"deimos","parent":"mars","quality":0,"actualInclinationDeg":23.429122,"expectedInclinationDeg":1.79,"reason":"L1389–1400：直接套在世界黄道面，遗漏火星约 25° 轴倾角（实测对火星倾角轴偏差 23.43°），无效。","sourceLines":"L1389-1400","reviewedAt":"2026-12-23"},
      {"id":"io","parent":"jupiter","quality":1,"actualInclinationDeg":3.164813,"expectedInclinationDeg":0.05,"reason":"L1389–1400：世界黄道面近似与木星约 3° 轴倾角接近，方向与周期成立，按基本信用计有效。","sourceLines":"L1389-1400","reviewedAt":"2026-12-23"},
      {"id":"europa","parent":"jupiter","quality":1,"actualInclinationDeg":2.857636,"expectedInclinationDeg":0.47,"reason":"L1389–1400：世界黄道面近似与木星约 3° 轴倾角接近，方向与周期成立，按基本信用计有效。","sourceLines":"L1389-1400","reviewedAt":"2026-12-23"},
      {"id":"ganymede","parent":"jupiter","quality":1,"actualInclinationDeg":3.310336,"expectedInclinationDeg":0.2,"reason":"L1389–1400：世界黄道面近似与木星约 3° 轴倾角接近，方向与周期成立，按基本信用计有效。","sourceLines":"L1389-1400","reviewedAt":"2026-12-23"},
      {"id":"callisto","parent":"jupiter","quality":1,"actualInclinationDeg":2.964914,"expectedInclinationDeg":0.19,"reason":"L1389–1400：世界黄道面近似与木星约 3° 轴倾角接近，方向与周期成立，按基本信用计有效。","sourceLines":"L1389-1400","reviewedAt":"2026-12-23"},
      {"id":"titan","parent":"saturn","quality":0,"actualInclinationDeg":26.89596,"expectedInclinationDeg":0.35,"reason":"L1389–1400：母星赤道参考面被世界黄道面替代（实测对土星轴偏差 26.90°），无效。","sourceLines":"L1389-1400","reviewedAt":"2026-12-23"},
      {"id":"enceladus","parent":"saturn","quality":0,"actualInclinationDeg":26.730007,"expectedInclinationDeg":0.02,"reason":"L1389–1400：母星赤道参考面被世界黄道面替代（实测对土星轴偏差 26.73°），无效。","sourceLines":"L1389-1400","reviewedAt":"2026-12-23"},
      {"id":"titania","parent":"uranus","quality":0,"actualInclinationDeg":97.769992,"expectedInclinationDeg":0.08,"reason":"L1389–1400：母星赤道参考面被世界黄道面替代（实测对天王星轴偏差 97.77°），无效。","sourceLines":"L1389-1400","reviewedAt":"2026-12-23"},
      {"id":"charon","parent":"pluto","quality":0,"actualInclinationDeg":122.529964,"expectedInclinationDeg":0.08,"reason":"L1389–1400：母星赤道参考面被世界黄道面替代（实测对冥王星轴偏差 122.53°），无效。","sourceLines":"L1389-1400","reviewedAt":"2026-12-23"},
      {"id":"triton","parent":"neptune","quality":0,"actualInclinationDeg":35.930466,"expectedInclinationDeg":156.9,"reason":"L1389–1400：dir=-1 与 156.9° 倾角双重翻转成顺行（对黄道 23.10°、对海王星轴 35.93°），无效。","sourceLines":"L1389-1400","reviewedAt":"2026-12-23"}
    ],
  "reviewedAt": "2026-12-23",
  "reviewVersion": "V4.1-20261223"
},
    'Step5Preview(high)V1-TasksAssignedByOpus5': {
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": false,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 0,
      "reason": "L511: 卫星缺自转参数使axis/model非有限，实体无效；不再在data重复扣本故障。",
      "actualInclinationDeg": null,
      "expectedInclinationDeg": 5.145
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 0,
      "reason": "L511: 卫星缺自转参数使axis/model非有限，实体无效；不再在data重复扣本故障。",
      "actualInclinationDeg": null,
      "expectedInclinationDeg": 0.05
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 0,
      "reason": "L511: 卫星缺自转参数使axis/model非有限，实体无效；不再在data重复扣本故障。",
      "actualInclinationDeg": null,
      "expectedInclinationDeg": 0.47
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 0,
      "reason": "L511: 卫星缺自转参数使axis/model非有限，实体无效；不再在data重复扣本故障。",
      "actualInclinationDeg": null,
      "expectedInclinationDeg": 0.2
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 0,
      "reason": "L511: 卫星缺自转参数使axis/model非有限，实体无效；不再在data重复扣本故障。",
      "actualInclinationDeg": null,
      "expectedInclinationDeg": 0.19
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 0,
      "reason": "L511: 卫星缺自转参数使axis/model非有限，实体无效；不再在data重复扣本故障。",
      "actualInclinationDeg": null,
      "expectedInclinationDeg": 0.35
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 0,
      "reason": "L511: 卫星缺自转参数使axis/model非有限，实体无效；不再在data重复扣本故障。",
      "actualInclinationDeg": null,
      "expectedInclinationDeg": 156.9
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 0,
      "reason": "L511: 卫星缺自转参数使axis/model非有限，实体无效；不再在data重复扣本故障。",
      "actualInclinationDeg": null,
      "expectedInclinationDeg": 0.08
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 3,
    "integrity": 2
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 0,
    "pauseReset": 0.5
  },
  "fatal": "L2",
  "fatalReason": "最终全屏合成buffer的非交错布局与16byte交错步长不一致，clip顶点及UV配对错误，整体核心画面合成失效；仅归integrity2，不重复扣runtime、focus或卫星NaN。",
  "note": "逐条对照任务与最终执行：给定轴倾/负自转、卫星算法和哈雷日期冲突不归责模型，也不要求全状态复位。Kepler行星、同源路径、动态带、双向环影、Bloom/最终ACES与解析大气有效。8颗卫星缺自身轴/自转字段导致模型NaN，只计卫星项。最终全屏buffer按错误交错步长读取，clip顶点与UV整体错配，核心合成失效，integrity2/L2；主循环本身持续，runtime恢复5，聚焦不重复扣。压缩显示长度标AU、光行时错误量纲两个独立数据链保留data3。暂停只冻JD而自转继续、跟随目标停在旧位置；固定缩放边界可能穿Sun，分别按独立控制部分/无效计分。",
  "reviewedAt": "2026-10-17",
  "reviewVersion": "V3-20261017"
},
    'MiMo2.6Flash(Unknown)V1': {
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 0.4,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 1,
  "hasEarthMoon": true,
  "halley": false,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 1,
    "focus": 1,
    "follow": 1,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "离线打包 Three.js 的 J2000/开普勒轨道与同源轨迹、运动小行星带和自制 Bloom 有效。唯一月球对本程序反射世界黄北实际约4.574°，方向、母星和27.322天周期正确，沿基本小角近似计有效。环无双向投影，大气为边缘光；默认 Bloom 合成未调用 ACES，仅关 Bloom 直渲染生效，部分计分。负周期与大倾角叠加、“10y/s”实际912.5天/秒是数据问题。暂停冻结行星但太阳和小行星带继续墙钟运动，系统视图仅恢复镜头。聚焦、跟随和安全缩放成立。撤旧无独立证据的完整性半分扣项，避免重复归责；无彗星，视觉不计分。",
  "reviewedAt": "2026-10-17",
  "reviewVersion": "V3-20261017",
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "actualInclinationDeg": 4.573921259900861,
      "expectedInclinationDeg": 5.145,
      "reason": "L533整体反射world(x,z,+y)，north=-Y；L1497–1501 r×v为4.573921°，period27.322及parent正确，基本小角近似计1。"
    }
  ]
},
    'MiMo2.6Flash(Unknown)V1-TasksAssignedByOpus5': {
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "reason": "L204–216/L469–483：周期/倾角/参考面与正Z局部圆轨道绕X后直接加到世界/母星proper基，忠实执行任务2.4/3.7；该提示组合内生的反向有向法线不归责，按任务依从quality1。实际有向倾角174.855000°保留，并非物理已修正。",
      "actualInclinationDeg": 174.855,
      "expectedInclinationDeg": 5.145
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L204–216/L469–483：周期/倾角/参考面与正Z局部圆轨道绕X后直接加到世界/母星proper基，忠实执行任务2.4/3.7；该提示组合内生的反向有向法线不归责，按任务依从quality1。实际有向倾角179.950000°保留，并非物理已修正。",
      "actualInclinationDeg": 179.94999999999965,
      "expectedInclinationDeg": 0.05
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L204–216/L469–483：周期/倾角/参考面与正Z局部圆轨道绕X后直接加到世界/母星proper基，忠实执行任务2.4/3.7；该提示组合内生的反向有向法线不归责，按任务依从quality1。实际有向倾角179.530000°保留，并非物理已修正。",
      "actualInclinationDeg": 179.52999999999986,
      "expectedInclinationDeg": 0.47
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L204–216/L469–483：周期/倾角/参考面与正Z局部圆轨道绕X后直接加到世界/母星proper基，忠实执行任务2.4/3.7；该提示组合内生的反向有向法线不归责，按任务依从quality1。实际有向倾角179.800000°保留，并非物理已修正。",
      "actualInclinationDeg": 179.80000000000018,
      "expectedInclinationDeg": 0.2
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L204–216/L469–483：周期/倾角/参考面与正Z局部圆轨道绕X后直接加到世界/母星proper基，忠实执行任务2.4/3.7；该提示组合内生的反向有向法线不归责，按任务依从quality1。实际有向倾角179.810000°保留，并非物理已修正。",
      "actualInclinationDeg": 179.80999999999923,
      "expectedInclinationDeg": 0.19
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "reason": "L204–216/L469–483：周期/倾角/参考面与正Z局部圆轨道绕X后直接加到世界/母星proper基，忠实执行任务2.4/3.7；该提示组合内生的反向有向法线不归责，按任务依从quality1。实际有向倾角179.650000°保留，并非物理已修正。",
      "actualInclinationDeg": 179.65000000000043,
      "expectedInclinationDeg": 0.35
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 1,
      "reason": "L204/L454: 根据实际基手性和正负相位，r×v对neptune几何pole有向倾角156.900000°，期望156.9°。",
      "actualInclinationDeg": 156.9,
      "expectedInclinationDeg": 156.9
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 1,
      "reason": "L204–216/L469–483：周期/倾角/参考面与正Z局部圆轨道绕X后直接加到世界/母星proper基，忠实执行任务2.4/3.7；该提示组合内生的反向有向法线不归责，按任务依从quality1。实际有向倾角179.920000°保留，并非物理已修正。",
      "actualInclinationDeg": 179.9200000000015,
      "expectedInclinationDeg": 0.08
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 3,
    "data": 4,
    "integrity": 4
  },
  "visualBase": null,
  "interaction": {
    "drag": 0.5,
    "zoom": 0.5,
    "focus": 0.5,
    "follow": 1,
    "pauseReset": 1
  },
  "fatal": null,
  "note": "重新核最终覆盖函数与完整任务：原生离线 WebGL2 的开普勒轨道、同源路径、8颗任务给定算法卫星、哈雷、动态带、双向环影、Bloom、最终 ACES 与解析大气有效。存在独立实现错误：proper模型配内绕序球网格且实际BACK/CCW剔除，实体完整性4；自转基矩阵额外反号及卫星统一30小时，data4。非地球行星信息更新对const赋值抛异常，最终选择函数因此没执行聚焦距离设置，runtime3/focus部分计分，无核心停机证据。拖拽后的click未抑制，缩放虽算minD但未执行保护；持续跟随、暂停/此刻/正倒放成立。任务自身signed自转/卫星算法矛盾不归责。",
  "reviewedAt": "2026-10-17",
  "reviewVersion": "V3-20261017"
},
    'MiMo2.6Pro(Unknown)V1': {
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 6,
  "hasEarthMoon": true,
  "halley": false,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 3.5,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 0.5,
    "zoom": 0.5,
    "focus": 0.5,
    "follow": 1,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "联网 Three.js 的固定真实根数/开普勒与同源轨迹、动态带、Bloom 和末尾 OutputPass 的 ACES 有效；环无双向阴影，大气为边缘光。6颗卫星公转坐标与行星映射相反，全部无效，月球锚点扣分不重复到数据。自转依墙钟而非模拟日期、负周期叠大倾角，以及速度面板显示固定近日点值仍为独立data3.5。拖拽开始即选目标，缩放下限可小于太阳，聚焦过渡过早结束；持续跟随的camera与target平移链完整。暂停不停止物理自转，系统视图非完整重置。旧完整性4无独立硬错，撤重复归责恢复5；无彗星，无已证致命故障。",
  "earthMoonValid": false,
  "moonEvidence": [
    {
      "id": "moon",
      "quality": 0,
      "reason": "planet out(x,z,-y)但moon out.z+=ry，方向相反"
    },
    {
      "id": "io",
      "quality": 0,
      "reason": "planet out(x,z,-y)但moon out.z+=ry，方向相反"
    },
    {
      "id": "europa",
      "quality": 0,
      "reason": "planet out(x,z,-y)但moon out.z+=ry，方向相反"
    },
    {
      "id": "ganymede",
      "quality": 0,
      "reason": "planet out(x,z,-y)但moon out.z+=ry，方向相反"
    },
    {
      "id": "callisto",
      "quality": 0,
      "reason": "planet out(x,z,-y)但moon out.z+=ry，方向相反"
    },
    {
      "id": "titan",
      "quality": 0,
      "reason": "planet out(x,z,-y)但moon out.z+=ry，方向相反"
    }
  ],
  "reviewedAt": "2026-10-17",
  "reviewVersion": "V3-20261017"
},
    'MiMo2.6Pro(Unknown)V1-TasksAssignedByOpus5': {
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "reason": "L467–472/L2412–2441：周期/倾角/参考面与正Z局部圆轨道绕X后直接加到世界/母星proper基，忠实执行任务2.4/3.7；该提示组合内生的反向有向法线不归责，按任务依从quality1。实际有向倾角174.855000°保留，并非物理已修正。",
      "actualInclinationDeg": 174.855,
      "expectedInclinationDeg": 5.145
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L467–472/L2412–2441：周期/倾角/参考面与正Z局部圆轨道绕X后直接加到世界/母星proper基，忠实执行任务2.4/3.7；该提示组合内生的反向有向法线不归责，按任务依从quality1。实际有向倾角179.950000°保留，并非物理已修正。",
      "actualInclinationDeg": 179.94999999999965,
      "expectedInclinationDeg": 0.05
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L467–472/L2412–2441：周期/倾角/参考面与正Z局部圆轨道绕X后直接加到世界/母星proper基，忠实执行任务2.4/3.7；该提示组合内生的反向有向法线不归责，按任务依从quality1。实际有向倾角179.530000°保留，并非物理已修正。",
      "actualInclinationDeg": 179.52999999999986,
      "expectedInclinationDeg": 0.47
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L467–472/L2412–2441：周期/倾角/参考面与正Z局部圆轨道绕X后直接加到世界/母星proper基，忠实执行任务2.4/3.7；该提示组合内生的反向有向法线不归责，按任务依从quality1。实际有向倾角179.800000°保留，并非物理已修正。",
      "actualInclinationDeg": 179.80000000000018,
      "expectedInclinationDeg": 0.2
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L467–472/L2412–2441：周期/倾角/参考面与正Z局部圆轨道绕X后直接加到世界/母星proper基，忠实执行任务2.4/3.7；该提示组合内生的反向有向法线不归责，按任务依从quality1。实际有向倾角179.810000°保留，并非物理已修正。",
      "actualInclinationDeg": 179.80999999999923,
      "expectedInclinationDeg": 0.19
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "reason": "L467–472/L2412–2441：周期/倾角/参考面与正Z局部圆轨道绕X后直接加到世界/母星proper基，忠实执行任务2.4/3.7；该提示组合内生的反向有向法线不归责，按任务依从quality1。实际有向倾角179.650000°保留，并非物理已修正。",
      "actualInclinationDeg": 179.65000000000043,
      "expectedInclinationDeg": 0.35
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 1,
      "reason": "L467/L2412: 根据实际基手性和正负相位，r×v对neptune几何pole有向倾角156.900000°，期望156.9°。",
      "actualInclinationDeg": 156.9,
      "expectedInclinationDeg": 156.9
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 1,
      "reason": "L467–472/L2412–2441：周期/倾角/参考面与正Z局部圆轨道绕X后直接加到世界/母星proper基，忠实执行任务2.4/3.7；该提示组合内生的反向有向法线不归责，按任务依从quality1。实际有向倾角179.920000°保留，并非物理已修正。",
      "actualInclinationDeg": 179.9200000000015,
      "expectedInclinationDeg": 0.08
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 5,
    "integrity": 3.5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 1,
    "pauseReset": 1
  },
  "fatal": null,
  "note": "按完整任务与最终绑定复核，原生 WebGL2 的 JPL/开普勒、同源路径、8颗任务算法卫星、哈雷、动态带、Bloom/最终 ACES 和解析大气有效。新增硬证据：球面环影用未逆自转的母基，而实体已转，环影部分计分；所有球体的normalMat也漏当前自转，影响独立球面光照。真实尺度关闭仍向硬压缩插值、离子尾指向太阳，三项合并完整性3.5，不重复归责到数据或哈雷。数据面板单位正确，给定signed自转/卫星算法冲突免责。拖拽、聚焦、跟随、暂停/此刻/正倒放完整；缩放最低.05可入太阳，保留部分。",
  "reviewedAt": "2026-10-17",
  "reviewVersion": "V3-20261017"
},
    'Grok4.7(xhigh)V1': {
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 0.4
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 13,
  "hasEarthMoon": true,
  "halley": true,
  "otherComets": 1,
  "correctness": {
    "runtime": 5,
    "data": 4.5,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 0.5,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "原生离线长时段 JPL/开普勒与同源轨迹、动态带、双向世界坐标环影、Bloom/最终 ACES、哈雷及独立恩克彗星有效；大气为边缘光。13颗卫星中月球节点/倾角和天卫三方向有效，其余实际有向轨道含木星基矩阵/母赤道逆向错误，按卫星项扣。冥王星IAU北极配负自转率是独立data4.5。球网格显式校正外绕序，深度写入在透明层后恢复，未发现0910式剔除或清屏故障。缩放缺半径保护，暂停无完整A重置，分别部分计分。默认3days/s选Phobos并等聚焦距离收敛至2%内后，12个中心投影仍全在屏外，低通目标明显滞后，follow部分；不重复扣focus/zoom。视觉不计分。",
  "moonEvidence": [
    {
      "id": "moon",
      "quality": 1,
      "reason": "独立黄道Moon模型及Galilean L1模型，参考面/方向成立"
    },
    {
      "id": "io",
      "quality": 0,
      "reason": "L1输出变换JUP_EQJ第三列Y符号反；纯源码VM测得轨道法线与Jupiter IAU pole夹角51.18°"
    },
    {
      "id": "europa",
      "quality": 0,
      "reason": "L1输出变换JUP_EQJ第三列Y符号反；纯源码VM测得轨道法线与Jupiter IAU pole夹角51.18°"
    },
    {
      "id": "ganymede",
      "quality": 0,
      "reason": "L1输出变换JUP_EQJ第三列Y符号反；纯源码VM测得轨道法线与Jupiter IAU pole夹角51.18°"
    },
    {
      "id": "callisto",
      "quality": 0,
      "reason": "L1输出变换JUP_EQJ第三列Y符号反；纯源码VM测得轨道法线与Jupiter IAU pole夹角51.18°"
    },
    {
      "id": "phobos",
      "quality": 0,
      "reason": "basisZ=X×Y再用正cos/sin导致正周期反向，Triton大倾角反成顺行"
    },
    {
      "id": "deimos",
      "quality": 0,
      "reason": "basisZ=X×Y再用正cos/sin导致正周期反向，Triton大倾角反成顺行"
    },
    {
      "id": "enceladus",
      "quality": 0,
      "reason": "basisZ=X×Y再用正cos/sin导致正周期反向，Triton大倾角反成顺行"
    },
    {
      "id": "titan",
      "quality": 0,
      "reason": "basisZ=X×Y再用正cos/sin导致正周期反向，Triton大倾角反成顺行"
    },
    {
      "id": "iapetus",
      "quality": 0,
      "reason": "basisZ=X×Y再用正cos/sin导致正周期反向，Triton大倾角反成顺行"
    },
    {
      "id": "triton",
      "quality": 0,
      "reason": "basisZ=X×Y再用正cos/sin导致正周期反向，Triton大倾角反成顺行"
    },
    {
      "id": "titania",
      "quality": 1,
      "reason": "该分支负pole方向与Uranus/Pluto负自转匹配"
    },
    {
      "id": "charon",
      "quality": 0,
      "reason": "basisFrom的Xcos+Zsin产生−pole方向，但Pluto IAU真实Wrate为正，方向错误"
    }
  ],
  "reviewedAt": "2026-10-17",
  "reviewVersion": "V3-20261017"
},
    'Grok4.7(xhigh)V1-TasksAssignedByOpus5': {
  "reference": false,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 1,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "reason": "L1743: 实际world轨道r×v有向黄道倾角5.145°，期望5.145°。",
      "actualInclinationDeg": 5.145,
      "expectedInclinationDeg": 5.145
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L277–286/L1746–1763：周期/倾角/参考面与正Z局部圆轨道绕X后直接加到世界/母星proper基，忠实执行任务2.4/3.7；该提示组合内生的反向有向法线不归责，按任务依从quality1。实际有向倾角179.950000°保留，并非物理已修正。",
      "actualInclinationDeg": 179.94999999999965,
      "expectedInclinationDeg": 0.05
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L277–286/L1746–1763：周期/倾角/参考面与正Z局部圆轨道绕X后直接加到世界/母星proper基，忠实执行任务2.4/3.7；该提示组合内生的反向有向法线不归责，按任务依从quality1。实际有向倾角179.530000°保留，并非物理已修正。",
      "actualInclinationDeg": 179.52999999999986,
      "expectedInclinationDeg": 0.47
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L277–286/L1746–1763：周期/倾角/参考面与正Z局部圆轨道绕X后直接加到世界/母星proper基，忠实执行任务2.4/3.7；该提示组合内生的反向有向法线不归责，按任务依从quality1。实际有向倾角179.800000°保留，并非物理已修正。",
      "actualInclinationDeg": 179.80000000000018,
      "expectedInclinationDeg": 0.2
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L277–286/L1746–1763：周期/倾角/参考面与正Z局部圆轨道绕X后直接加到世界/母星proper基，忠实执行任务2.4/3.7；该提示组合内生的反向有向法线不归责，按任务依从quality1。实际有向倾角179.810000°保留，并非物理已修正。",
      "actualInclinationDeg": 179.80999999999923,
      "expectedInclinationDeg": 0.19
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "reason": "L277–286/L1746–1763：周期/倾角/参考面与正Z局部圆轨道绕X后直接加到世界/母星proper基，忠实执行任务2.4/3.7；该提示组合内生的反向有向法线不归责，按任务依从quality1。实际有向倾角179.650000°保留，并非物理已修正。",
      "actualInclinationDeg": 179.65000000000043,
      "expectedInclinationDeg": 0.35
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 1,
      "reason": "L277/L1743: 根据实际基手性和正负相位，r×v对neptune几何pole有向倾角156.900000°，期望156.9°。",
      "actualInclinationDeg": 156.9,
      "expectedInclinationDeg": 156.9
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 1,
      "reason": "L277–286/L1746–1763：周期/倾角/参考面与正Z局部圆轨道绕X后直接加到世界/母星proper基，忠实执行任务2.4/3.7；该提示组合内生的反向有向法线不归责，按任务依从quality1。实际有向倾角179.920000°保留，并非物理已修正。",
      "actualInclinationDeg": 179.9200000000015,
      "expectedInclinationDeg": 0.08
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 5,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 1,
    "pauseReset": 1
  },
  "fatal": null,
  "note": "按完整任务复核最终绑定：原生离线 WebGL2 的 JPL世纪率/开普勒、同源行星/月球/哈雷路径、8颗任务算法卫星、动态带、双向环影、Bloom/最终 ACES 和解析大气均有效。球体网格显式校正外绕序，model、normal和逆投光矩阵均含当前自转，排除同类坐标漏洞。拖拽、完整聚焦/持续跟随、暂停物理运动与此刻/正倒放可用；最小缩放.45小于太阳4.6且没有动态半径守卫，保留zoom部分。任务给定signed自转/卫星算法/哈雷日期矛盾不扣，无额外全状态重置要求；无其它彗星，未见独立数据/完整性硬错。",
  "reviewedAt": "2026-10-17",
  "reviewVersion": "V3-20261017"
},
    'Opus5.5(Max)V1': {
      reference: false,
      featureMap: { rings: 1, belt: 1, bloom: 1, aces: 1, atmo: 1 },
      orbitModel: { geometry: 1, kepler: 1, elements: 1, orientation: 1, epoch: 1 },
      orbitRuntime: { pathFit: 1, stability: 1 }, moons: 31, hasEarthMoon: true, halley: true, otherComets: 17,
      correctness: { runtime: 5, data: 5, integrity: 5 }, visualBase: null,
      interaction: { drag: 1, zoom: 1, focus: 1, follow: 1, pauseReset: 1 }, fatal: null,
      note: "复核确认 31 颗有效卫星和 17 颗独立运动的非哈雷彗星。"
    },
    'MiniMaxM3.1FlashPreview(Max)V1': {
  "reference": false,
    "earthMoonValid": false,
  "featureMap": {"rings":1,"belt":0.4,"bloom":1,"aces":1,"atmo":0.4},
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0.5,
    "stability": 1
  },
  "moons": 20,
  "hasEarthMoon": true,
  "halley": false,
  "otherComets": 0,
  "correctness": {
    "runtime": 4,
    "data": 3,
    "integrity": 3.5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 1,
    "focus": 0.5,
    "follow": 1,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "原生离线 WebGL2：JPL 世纪率与 12 步开普勒、双向土星环影着色器、6 级 Bloom 与末尾 ACES（通过九档 FBO 验证）及安全缩放有效，大气仅边缘光。本轮实测纠正两项基础分：① moonGeo 全部黄经摄动与黄纬项漏乘 DEG 当弧度代入，实测月球黄纬 -80.1° 至 +83.8° 乱摆且瞬时倾角 41.6°–145.6°，luna 改无效（earthMoonValid=false 触发 -2，有效卫星 14 颗、V4.1 数量增分 +0.2224；5 颗天王星卫星方向仍错）；② buildBelt/BELT_VS 为静止 STATIC_DRAW 点阵无时间推进，belt 改 0.4。主场景太阳移至质心而行星未平移，实测日心向量 E=1.9958%（水星最差、回跳一致），精度增分为 0。卫星引导线强制落母赤道（pathFit 0.5）；data 3（黄赤转换 Rx(-ε) 符号反、完整月球加地月质心、太阳偏移未减、E 代真近点角、周期天数标年）；定时器每 120ms 增 rAF 链（23→41）但 8ms 保护维持暂停/时钟正常（runtime 4）；近观地球跨 LOD 索引错配触发 20+ 次 GL 1282（integrity 3.5）。严格真实比例模式通过 2/4 内行星凌日（Cap 3 = 1）；土星极轴因 Rx(-ε) 错偏 46.9° 翻转季节影，Cap 19 不予加分。",
  "moonEvidence": [
      {"id":"luna","parent":"earth","quality":0,"actualInclinationDeg":111.216902,"expectedInclinationDeg":5.145,"reason":"L372–410 moonGeo 仅将 Lp 乘 DEG，所有黄经摄动项与黄纬项 5.128122*sin(F) 等均漏乘 DEG，直接当弧度代入 cos(lat)/sin(lat)；28 天实测黄纬在 -80.11° 至 +83.80° 剧烈乱摆，J2000 瞬时 r×v 倾角 111.22° 逆行（区间 41.58°–145.58°），计无效并触发月球锚点扣分。","sourceLines":"L372-410","reviewedAt":"2026-12-23"},
      {"id":"phobos","parent":"mars","quality":1,"actualInclinationDeg":1.093,"expectedInclinationDeg":1.093,"reason":"L418–438/2021–2030：相对所绘火星赤道面倾角 1.093°、周期与有向方向成立（黄赤旋转符号错单独计入 data），基本有效。","sourceLines":"L418-438/2021-2030","reviewedAt":"2026-12-23"},
      {"id":"deimos","parent":"mars","quality":1,"actualInclinationDeg":1.788,"expectedInclinationDeg":1.788,"reason":"L418–438/2021–2030：相对所绘火星赤道面倾角 1.788°、周期与有向方向成立，基本有效。","sourceLines":"L418-438/2021-2030","reviewedAt":"2026-12-23"},
      {"id":"io","parent":"jupiter","quality":1,"actualInclinationDeg":0.036,"expectedInclinationDeg":0.036,"reason":"L418–438/2021–2030：相对所绘木星赤道面倾角 0.036°、周期与有向方向成立，基本有效。","sourceLines":"L418-438/2021-2030","reviewedAt":"2026-12-23"},
      {"id":"europa","parent":"jupiter","quality":1,"actualInclinationDeg":0.466,"expectedInclinationDeg":0.466,"reason":"L418–438/2021–2030：相对所绘木星赤道面倾角 0.466°、周期与有向方向成立，基本有效。","sourceLines":"L418-438/2021-2030","reviewedAt":"2026-12-23"},
      {"id":"ganymede","parent":"jupiter","quality":1,"actualInclinationDeg":0.177,"expectedInclinationDeg":0.177,"reason":"L418–438/2021–2030：相对所绘木星赤道面倾角 0.177°、周期与有向方向成立，基本有效。","sourceLines":"L418-438/2021-2030","reviewedAt":"2026-12-23"},
      {"id":"callisto","parent":"jupiter","quality":1,"actualInclinationDeg":0.192,"expectedInclinationDeg":0.192,"reason":"L418–438/2021–2030：相对所绘木星赤道面倾角 0.192°、周期与有向方向成立，基本有效。","sourceLines":"L418-438/2021-2030","reviewedAt":"2026-12-23"},
      {"id":"mimas","parent":"saturn","quality":1,"actualInclinationDeg":1.574,"expectedInclinationDeg":1.574,"reason":"L418–438/2021–2030：相对所绘土星赤道面倾角 1.574°、周期与有向方向成立，基本有效。","sourceLines":"L418-438/2021-2030","reviewedAt":"2026-12-23"},
      {"id":"enceladus","parent":"saturn","quality":1,"actualInclinationDeg":0.009,"expectedInclinationDeg":0.009,"reason":"L418–438/2021–2030：相对所绘土星赤道面倾角 0.009°、周期与有向方向成立，基本有效。","sourceLines":"L418-438/2021-2030","reviewedAt":"2026-12-23"},
      {"id":"tethys","parent":"saturn","quality":1,"actualInclinationDeg":1.091,"expectedInclinationDeg":1.091,"reason":"L418–438/2021–2030：相对所绘土星赤道面倾角 1.091°、周期与有向方向成立，基本有效。","sourceLines":"L418-438/2021-2030","reviewedAt":"2026-12-23"},
      {"id":"dione","parent":"saturn","quality":1,"actualInclinationDeg":0.028,"expectedInclinationDeg":0.028,"reason":"L418–438/2021–2030：相对所绘土星赤道面倾角 0.028°、周期与有向方向成立，基本有效。","sourceLines":"L418-438/2021-2030","reviewedAt":"2026-12-23"},
      {"id":"rhea","parent":"saturn","quality":1,"actualInclinationDeg":0.333,"expectedInclinationDeg":0.333,"reason":"L418–438/2021–2030：相对所绘土星赤道面倾角 0.333°、周期与有向方向成立，基本有效。","sourceLines":"L418-438/2021-2030","reviewedAt":"2026-12-23"},
      {"id":"titan","parent":"saturn","quality":1,"actualInclinationDeg":0.306,"expectedInclinationDeg":0.306,"reason":"L418–438/2021–2030：相对所绘土星赤道面倾角 0.306°、周期与有向方向成立，基本有效。","sourceLines":"L418-438/2021-2030","reviewedAt":"2026-12-23"},
      {"id":"triton","parent":"neptune","quality":1,"actualInclinationDeg":156.865,"expectedInclinationDeg":156.865,"reason":"L418–438/2021–2030：相对所绘海王星赤道面倾角 156.865° 逆行、周期与有向方向成立，基本有效。","sourceLines":"L418-438/2021-2030","reviewedAt":"2026-12-23"},
      {"id":"iapetus","parent":"saturn","quality":1,"actualInclinationDeg":15.47,"expectedInclinationDeg":15.47,"reason":"L304/418–429/2021–2030：实测对所绘土星赤道面 15.47° 赤道近似有效。","sourceLines":"L304/418-429/2021-2030","reviewedAt":"2026-12-23"},
      {"id":"miranda","parent":"uranus","quality":0,"actualInclinationDeg":175.662,"expectedInclinationDeg":4.338,"reason":"L264/418–438/2021–2030：正周期绕所绘天王星 IAU 北极，相对物理顺行反极 175.66° 反向，无效。","sourceLines":"L264/418-438/2021-2030","reviewedAt":"2026-12-23"},
      {"id":"ariel","parent":"uranus","quality":0,"actualInclinationDeg":179.74,"expectedInclinationDeg":0.26,"reason":"L264/418–438/2021–2030：正周期绕所绘天王星 IAU 北极，相对物理顺行反极 179.74° 反向，无效。","sourceLines":"L264/418-438/2021-2030","reviewedAt":"2026-12-23"},
      {"id":"umbriel","parent":"uranus","quality":0,"actualInclinationDeg":179.872,"expectedInclinationDeg":0.128,"reason":"L264/418–438/2021–2030：正周期绕所绘天王星 IAU 北极，相对物理顺行反极 179.87° 反向，无效。","sourceLines":"L264/418-438/2021-2030","reviewedAt":"2026-12-23"},
      {"id":"titania","parent":"uranus","quality":0,"actualInclinationDeg":179.66,"expectedInclinationDeg":0.34,"reason":"L264/418–438/2021–2030：正周期绕所绘天王星 IAU 北极，相对物理顺行反极 179.66° 反向，无效。","sourceLines":"L264/418-438/2021-2030","reviewedAt":"2026-12-23"},
      {"id":"oberon","parent":"uranus","quality":0,"actualInclinationDeg":179.942,"expectedInclinationDeg":0.058,"reason":"L264/418–438/2021–2030：正周期绕所绘天王星 IAU 北极，相对物理顺行反极 179.94° 反向，无效。","sourceLines":"L264/418-438/2021-2030","reviewedAt":"2026-12-23"}
    ],
  "reviewedAt": "2026-12-23",
  "reviewVersion": "V4.1-20261223"
},
    'MiniMaxM3.1FlashPreview(Max)V1-TasksAssignedByOpus5': {
  "reference": false,
  "featureMap": {
    "rings": 0.4,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0.5,
    "stability": 1
  },
  "moons": 8,
  "hasEarthMoon": true,
  "earthMoonValid": true,
  "moonEvidence": [
    {
      "id": "moon",
      "parent": "earth",
      "quality": 1,
      "reason": "L2015–2028/L2062–2077：周期/倾角/参考面与正Z局部圆轨道绕X后直接加到世界/母星proper基，忠实执行任务2.4/3.7；该提示组合内生的反向有向法线不归责，按任务依从quality1。实际有向倾角174.855000°保留，并非物理已修正。",
      "actualInclinationDeg": 174.855,
      "expectedInclinationDeg": 5.145
    },
    {
      "id": "io",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L2015–2028/L2062–2077：周期/倾角/参考面与正Z局部圆轨道绕X后直接加到世界/母星proper基，忠实执行任务2.4/3.7；该提示组合内生的反向有向法线不归责，按任务依从quality1。实际有向倾角179.950000°保留，并非物理已修正。",
      "actualInclinationDeg": 179.94999999999965,
      "expectedInclinationDeg": 0.05
    },
    {
      "id": "europa",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L2015–2028/L2062–2077：周期/倾角/参考面与正Z局部圆轨道绕X后直接加到世界/母星proper基，忠实执行任务2.4/3.7；该提示组合内生的反向有向法线不归责，按任务依从quality1。实际有向倾角179.530000°保留，并非物理已修正。",
      "actualInclinationDeg": 179.52999999999986,
      "expectedInclinationDeg": 0.47
    },
    {
      "id": "ganymede",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L2015–2028/L2062–2077：周期/倾角/参考面与正Z局部圆轨道绕X后直接加到世界/母星proper基，忠实执行任务2.4/3.7；该提示组合内生的反向有向法线不归责，按任务依从quality1。实际有向倾角179.800000°保留，并非物理已修正。",
      "actualInclinationDeg": 179.80000000000018,
      "expectedInclinationDeg": 0.2
    },
    {
      "id": "callisto",
      "parent": "jupiter",
      "quality": 1,
      "reason": "L2015–2028/L2062–2077：周期/倾角/参考面与正Z局部圆轨道绕X后直接加到世界/母星proper基，忠实执行任务2.4/3.7；该提示组合内生的反向有向法线不归责，按任务依从quality1。实际有向倾角179.810000°保留，并非物理已修正。",
      "actualInclinationDeg": 179.80999999999923,
      "expectedInclinationDeg": 0.19
    },
    {
      "id": "titan",
      "parent": "saturn",
      "quality": 1,
      "reason": "L2015–2028/L2062–2077：周期/倾角/参考面与正Z局部圆轨道绕X后直接加到世界/母星proper基，忠实执行任务2.4/3.7；该提示组合内生的反向有向法线不归责，按任务依从quality1。实际有向倾角179.650000°保留，并非物理已修正。",
      "actualInclinationDeg": 179.65000000000043,
      "expectedInclinationDeg": 0.35
    },
    {
      "id": "triton",
      "parent": "neptune",
      "quality": 1,
      "reason": "L2015/L2062: 根据实际基手性和正负相位，r×v对neptune几何pole有向倾角156.900000°，期望156.9°。",
      "actualInclinationDeg": 156.9,
      "expectedInclinationDeg": 156.9
    },
    {
      "id": "charon",
      "parent": "pluto",
      "quality": 1,
      "reason": "L2015–2028/L2062–2077：周期/倾角/参考面与正Z局部圆轨道绕X后直接加到世界/母星proper基，忠实执行任务2.4/3.7；该提示组合内生的反向有向法线不归责，按任务依从quality1。实际有向倾角179.920000°保留，并非物理已修正。",
      "actualInclinationDeg": 179.9200000000015,
      "expectedInclinationDeg": 0.08
    }
  ],
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 4.5,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 0.5,
    "focus": 1,
    "follow": 1,
    "pauseReset": 1
  },
  "fatal": null,
  "note": "按完整任务与最终执行复核：原生离线 WebGL2 的 JPL/开普勒、8颗任务算法卫星、哈雷、动态带、Bloom/最终ACES和解析大气有效。新核球面环影把normalMat的R/r当作inverseR乘世界光向量，且仅单侧生效；环面球影正确，rings部分。额外矮行星rotH小时再乘24及科普共振圈数错误独立保留data4.5。球网格与模型绕序、normal矩阵、深度状态完整；交互拖拽/聚焦/跟随及任务暂停/此刻/倒放成立，.35缩放无半径保护保留部分。任务给定轴倾/负周期、卫星算法及哈雷日期冲突不扣。另将原待量化的路径核实：哈雷512等M采样在可达1986近日点段最大弦距6.53071显示单位，大于核半径0.34，pathFit改部分；其余路径正常，不在数据或哈雷项重复扣。",
  "reviewedAt": "2026-10-17",
  "reviewVersion": "V3-20261017"
},
    'GPT6.1Sol(Ultra)V1': {
  "reference": false,
    "earthMoonValid": true,
  "featureMap": {
    "rings": 1,
    "belt": 1,
    "bloom": 1,
    "aces": 1,
    "atmo": 1
  },
  "orbitModel": {
    "geometry": 1,
    "kepler": 1,
    "elements": 1,
    "orientation": 1,
    "epoch": 1
  },
  "orbitRuntime": {
    "pathFit": 0.5,
    "stability": 1
  },
  "moons": 13,
  "hasEarthMoon": true,
  "halley": true,
  "otherComets": 0,
  "correctness": {
    "runtime": 5,
    "data": 5,
    "integrity": 5
  },
  "visualBase": null,
  "interaction": {
    "drag": 1,
    "zoom": 1,
    "focus": 1,
    "follow": 1,
    "pauseReset": 0.5
  },
  "fatal": null,
  "note": "原生离线 WebGL2：JPL 世纪率与 12 步归一化开普勒求解，29 日 DE442s 最大相对误差 E=0.2759%（土星最差、回跳一致）。13 颗卫星全部经 proper 有向参考面实测有效（含月球 5.145°、天王星双卫对物理顺行极 0.08°/0.07°、海卫一 156.865° 逆行；M=13，V4.1 数量增分 +0.1155）；哈雷 162.26° 逆行成立。6900 颗 GPU 动态带、双向世界空间土星环影、6 级 HDR Bloom 后末尾 ACES（通过九档 FBO 验证）与 8 步射线步进光学深度大气散射全部实测满分。哈雷 512 均 M 采样在可达 1986 近日点段实测弦距 0.3145 显示单位（>核半径 0.09）致 pathFit 0.5；暂停冻结 JD 与自转，“现在”与“全景”分离致 pauseReset 0.5。真实比例 1:1 模式 4/4 通过内行星凌日（Cap 3 = 1）且土星双向环影通过跨季验证（Cap 19 = 1）；月球采用示意初相（已披露），未通过日月食固定时刻核验。",
  "reviewedAt": "2026-12-23",
  "reviewVersion": "V4.1-20261223",
  "moonEvidence": [
      {"id":"moon","parent":"earth","quality":1,"actualInclinationDeg":5.145,"expectedInclinationDeg":5.145,"reason":"L93–101：独立黄道 5.145° 开普勒轨道与正周期方向成立（示意初相已披露），有效。","sourceLines":"L93-101","reviewedAt":"2026-12-23"},
      {"id":"phobos","parent":"mars","quality":1,"actualInclinationDeg":1.08,"expectedInclinationDeg":1.08,"reason":"L93–101：经 proper 火星母基求解，实测对火星极轴倾角 1.080°，有效。","sourceLines":"L93-101","reviewedAt":"2026-12-23"},
      {"id":"deimos","parent":"mars","quality":1,"actualInclinationDeg":1.79,"expectedInclinationDeg":1.79,"reason":"L93–101：经 proper 火星母基求解，实测对火星极轴倾角 1.790°，有效。","sourceLines":"L93-101","reviewedAt":"2026-12-23"},
      {"id":"io","parent":"jupiter","quality":1,"actualInclinationDeg":0.04,"expectedInclinationDeg":0.04,"reason":"L93–101：经 proper 木星母基求解，实测对木星极轴倾角 0.040°，有效。","sourceLines":"L93-101","reviewedAt":"2026-12-23"},
      {"id":"europa","parent":"jupiter","quality":1,"actualInclinationDeg":0.47,"expectedInclinationDeg":0.47,"reason":"L93–101：经 proper 木星母基求解，实测对木星极轴倾角 0.470°，有效。","sourceLines":"L93-101","reviewedAt":"2026-12-23"},
      {"id":"ganymede","parent":"jupiter","quality":1,"actualInclinationDeg":0.18,"expectedInclinationDeg":0.18,"reason":"L93–101：经 proper 木星母基求解，实测对木星极轴倾角 0.180°，有效。","sourceLines":"L93-101","reviewedAt":"2026-12-23"},
      {"id":"callisto","parent":"jupiter","quality":1,"actualInclinationDeg":0.19,"expectedInclinationDeg":0.19,"reason":"L93–101：经 proper 木星母基求解，实测对木星极轴倾角 0.190°，有效。","sourceLines":"L93-101","reviewedAt":"2026-12-23"},
      {"id":"enceladus","parent":"saturn","quality":1,"actualInclinationDeg":0,"expectedInclinationDeg":0,"reason":"L93–101：经 proper 土星母基求解，实测对土星极轴倾角 0.000°，有效。","sourceLines":"L93-101","reviewedAt":"2026-12-23"},
      {"id":"rhea","parent":"saturn","quality":1,"actualInclinationDeg":0.35,"expectedInclinationDeg":0.35,"reason":"L93–101：经 proper 土星母基求解，实测对土星极轴倾角 0.350°，有效。","sourceLines":"L93-101","reviewedAt":"2026-12-23"},
      {"id":"titan","parent":"saturn","quality":1,"actualInclinationDeg":0.33,"expectedInclinationDeg":0.33,"reason":"L93–101：经 proper 土星母基求解，实测对土星极轴倾角 0.330°，有效。","sourceLines":"L93-101","reviewedAt":"2026-12-23"},
      {"id":"titania","parent":"uranus","quality":1,"actualInclinationDeg":0.08,"expectedInclinationDeg":0.08,"reason":"L93–101：经 proper 天王星母基与 direction=-1 求解，实测对物理顺行极 -pole 倾角 0.080°，有效。","sourceLines":"L93-101","reviewedAt":"2026-12-23"},
      {"id":"oberon","parent":"uranus","quality":1,"actualInclinationDeg":0.07,"expectedInclinationDeg":0.07,"reason":"L93–101：经 proper 天王星母基与 direction=-1 求解，实测对物理顺行极 -pole 倾角 0.070°，有效。","sourceLines":"L93-101","reviewedAt":"2026-12-23"},
      {"id":"triton","parent":"neptune","quality":1,"actualInclinationDeg":156.865,"expectedInclinationDeg":156.865,"reason":"L93–101：经 proper 海王星母基与 156.865° 倾角正周期求解，实测逆行倾角 156.865°，有效。","sourceLines":"L93-101","reviewedAt":"2026-12-23"}
    ]
}
  };

  // V4.1. IDs are one-based. Each row records the maximum relative error
  // over the 192 scored positions and the verified levels of its capabilities.
  window.SOLAR_V41 = {
    zh: ["日食", "月食", "内行星凌日", "二分二至", "远近日点", "月相推算", "行星视运动", "地表观测", "日出日落求时", "探测器轨迹与飞掠", "引力沙盒", "新增运动引力源", "光与引力传播", "点燃木星", "太阳演化", "水星相对论进动", "多参考系轨迹", "希尔球估计", "行星环投影", "独立自由飞行", "流星雨", "轨道音乐", "可运行的科学自检", "霍曼转移规划", "等时扫掠面积"],
    en: ["Eclipses of the Sun", "Lunar eclipses", "Inner planet transits", "Equinoxes and solstices", "Apsides", "Lunar phases", "Apparent motion", "Surface observation", "Sunrise and sunset", "Spacecraft flybys", "Gravity sandbox", "Incoming masses", "Signal propagation", "Jupiter ignition", "Solar evolution", "Relativistic precession", "Reference frames", "Hill spheres", "Ring shadows", "Free flight", "Meteor showers", "Orbital music", "Live scientific diagnostics", "Hohmann transfers", "Equal areas"],
    groups: [[1, 2, 3, 4, 5, 6, 7], [8, 9, 21], [10], [11, 12], [13], [14, 15], [16], [17], [18], [19], [20], [22], [23], [24], [25]],
    samples: {
      "安天澜砥N2.8(Max_GOAL)": { error: 0.0027590591911427664, levels: {} },
      // A null error means the work cannot supply physical positions on the test dates.
      "Gemini4Argon(high)V2": { error: 0.0027590591911433467, levels: {"24":1,"25":1} },
      "Gemini4Argon(high)V1": { error: 0.0027590591911429113, levels: {"13":5,"24":1} },
      "GPT6.2Astra(Max)V1": { error: 0.00009600414380477402, levels: {"1":1,"2":1,"19":1} },
      "MiniMaxM3.1Flash(Max)V1": { error: 0.0027590591911427664, levels: {"1":1,"3":1,"6":1,"7":1} },
      "MiniMaxM3.1Flash(Max)V2": { error: 0.018804516099336442, levels: {"1":3,"2":5,"6":1} },
      "DeepSeekV4.1Flash1017(Max)V2": { error: 0.0027590591911432743, levels: {} },
      "DeepSeekV4.1Flash1017(Max)V1": { error: 0.0027590591911426576, levels: {"19":1} },
      "Opus5(Max)V1": { error: 0.002759059191142779, levels: {"1":1,"2":1,"3":1,"6":1,"19":1} },
      "Fable5.1(Max)V1": { error: 0.0027590591911427664, levels: {"1":1,"2":1,"3":1,"19":1} },
      "Qwen3.8Flash(xhigh)V1": { error: 0.3704941120809768, levels: {} },
      "Hy4Preview(high)V1": { error: 0.0027590591911432617, levels: {} },
      "Hy4Preview(high)V2": { error: 0.0027590591911432617, levels: {"19":1} },
      "DoubaoSeedEvolving0827(Max)V1": { error: 1.9999563061238474, levels: {} },
      "GPT5.6Sol(high)V1": { error: 3.055315994600068, levels: {} },
      "DeepSeek-V4-Flash-0731": { error: 1.8447502684180748, levels: {} },
      "DeepSeek_V4_Pro_high-1": { error: null, levels: {} },
      "DeepSeek_V4_Pro_high-2": { error: null, levels: {} },
      "DeepSeek_V4_Pro_high-3": { error: null, levels: {} },
      "GLM5.2Max": { error: null, levels: {} },
      "GLM_5_1_high-1": { error: null, levels: {} },
      "GPT5.6Luna(Max)V1": { error: 2.00150030770916, levels: {} },
      "GPT5.6Luna(Max)V2": { error: null, levels: {} },
      "GPT5.6Sol(Max)V1": { error: 0.006585388834148617, levels: {} },
      "GPT5.6Sol(Medium)V1": { error: 0.0063443514306729, levels: {} },
      "GPT5.6Sol(Light)V1": { error: 2.098441887148503, levels: {} },
      "GPT5.6SolUltra-WebGL2": { error: 0.005400887996101504, levels: {"25":1} },
      "GPT5.6SolUltra": { error: 0.006321749744531729, levels: {} },
      "GPT5.6Sol(xhigh)V1": { error: 1.971904844637204, levels: {} },
      "GPT5.6Sol(xhigh)V2": { error: 0.006343513637020658, levels: {} },
      "GPT5.6Sol(xhigh)V3": { error: 0.006547656887311368, levels: {} },
      "GPT5.6TerraUltra-Three": { error: 0.002759059191142779, levels: {} },
      "GPT_5_5_xhigh": { error: 0.0027590591937074124, levels: {} },
      "Gemini3.6Flash(high)V0": { error: null, levels: {} },
      "Gemini3.7Flash(high)V1": { error: null, levels: {} },
      "Gemini_3_5_flash_high": { error: 2.065566344338726, levels: {} },
      "Grok4.5": { error: null, levels: {} },
      "Grok4.6(xhigh)V1": { error: 2.5156935610144253, levels: {} },
      "Hy3": { error: null, levels: {} },
      "KimiK3Max": { error: 0.0063384237863716225, levels: {} },
      "KimiK3(Max)V2": { error: 0.0027590591911432743, levels: {} },
      "KimiK3(Max)V3": { error: 0.004558601629400615, levels: {} },
      "LongCat2.0": { error: null, levels: {} },
      "Mimo_2_5_Pro_high-1": { error: null, levels: {} },
      "MiniMax_M3_thinking-1": { error: null, levels: {} },
      "Opus_4_8_Max": { error: 0.8424830162923193, levels: {} },
      "Qwen3.7Max": { error: null, levels: {} },
      "Qwen3.8MaxV2": { error: null, levels: {} },
      "Qwen3.8Max-inQoder": { error: null, levels: {} },
      "Qwen3.8MaxV1-inQoder": { error: null, levels: {} },
      "Qwen3.8Max(Max)V1": { error: null, levels: {} },
      "Qwen3.8Max(Max)V2": { error: null, levels: {} },
      "Qwen3.8Max(Max)V3": { error: null, levels: {} },
      "Sonnet5Ultra": { error: 0.004558944123448094, levels: {"3":1} },
      "MuseSpark1.3Contributor(xhigh)V1": { error: 0.0027590591911428866, levels: {} },
      "Gemini3.8Flash(high)V1": { error: null, levels: {} },
      "Gemini3.8Flash(high)V2": { error: 1.6030646066917322, levels: {} },
      "MuseSpark1.3Contributor(xhigh)V2": { error: 0.006348051921682754, levels: {} },
      "OmenAlpha(Max)V1": { error: 0.0027590591911432617, levels: {"3":1,"19":1} },
      "GPT6Astra(Ultra)V1": { error: 0.002759059191142996, levels: {"1":1,"2":1,"3":1,"5":1,"19":1} },
      "GPT6Astra(Max)V1": { error: 0.0027590591911430934, levels: {"1":1,"3":1,"19":1} },
      "GPT6Astra(xhigh)V1": { error: 0.0027590591911429113, levels: {"1":1,"3":1,"19":1} },
      "DeepSeekV4.1Flash0910(Max)V1": { error: 0.0027590591911428506, levels: {} },
      "MiMoXProPreview(Unknown)V1": { error: 0.015806985701667164, levels: {} },
      "Step5Preview(high)V1": { error: 0.002759059191142779, levels: {"3":1} },
      "MiniMaxM3.1FlashPreview(Max)V1": { error: 0.019957570281177693, levels: {"3":1} },
      "GPT6.1Sol(Ultra)V1": { error: 0.002759059191142996, levels: {"3":1,"19":1} },
      "GPT6Astra(Light)V1": { error: 0.0027590591911430934, levels: {"3":1} },
      "OrchestratorGemini(Carbon·high-Neon·xhigh)V1": { error: 0.0027590591911431776, levels: {"3": 1, "13": 1, "19": 1} },
      "GPT6.3Astra(Persistent)V2": { error: 1.436614299372475e-06, levels: {"1":1,"2":1,"3":1,"13":5,"17":5,"19":1,"25":5} },
      "Grok4.7(xhigh)V2": { error: 0.004558944123447428, levels: {"19":1} },
      "Hy4.1flash(high)V1": { error: 0.002759059191142863, levels: {"1":1,"2":1,"6":1,"10":1,"19":1} },
      "安天澜砥N2.8(Max)V1": { error: 0.0027590591911426333, levels: {} },
      "安天澜砥N2.8(Max)V2": { error: 0.0027590591911427786, levels: {} },
      "Sonnet5.6(max·Ultracode)V1": { error: 1.4329001030776493e-06, levels: {"1": 5, "2": 5, "3": 5, "4": 1, "6": 5, "7": 5, "8": 5, "9": 5, "10": 5, "11": 5, "12": 5, "13": 5, "16": 1, "17": 5, "18": 5, "19": 1, "20": 1, "21": 1, "22": 1, "23": 1, "24": 5} },
      "Opus5.6(xhigh·Ultracode)V1": { error: 4.044313105934967e-06, levels: {"1": 1, "2": 1, "3": 1, "8": 1, "10": 5, "11": 5, "12": 5, "13": 5, "14": 3, "15": 3, "17": 5, "19": 1, "22": 1} },
      "kimik3.2flash(Max)V1": { error: 0.0027590591911429117, levels: {"1": 1, "2": 1, "3": 1, "4": 1, "5": 1, "6": 1, "8": 1, "19": 1, "25": 5} },
      "安天澜砥N2.7(Max)V3": { error: 0.002853286489913185, levels: {} },
      "Gemini4Helium(xhigh)V1": { error: 0.002759059191143093, levels: {"1": 1, "2": 1, "3": 1, "10": 1, "19": 1} },
      "安天澜砥N2.7(Max)V2": { error: 0.002759059191143093, levels: {} },
      "安天澜砥N2.7(Max)V1": { error: 0.0027590591911426333, levels: {"3": 1, "19": 1} },
      "GPT6.3Astra(Ultra)V1": { error: 0.002759059191143492, levels: {"1": 1, "3": 1, "19": 1} },
      "GPT6.3Astra(Persistent)V1": { error: 9.600414282727553e-05, levels: {"1": 1, "2": 1, "3": 1, "19": 1} },
      "GPT6.3Astra(high)V1": { error: 9.605418430298936e-05, levels: {"1": 1, "3": 1, "6": 1, "19": 1} },
      "GPT6.3Astra(light)V1": { error: 0.00275905919114296, levels: {} },
      "DeepSeekFlash1214(Max)V1": { error: 0.002759059191143262, levels: {"19": 1} },
      "GPT6.3Astra(Max)V1": { error: 1.4366136911236263e-06, levels: {"1": 1, "2": 1, "3": 1, "19": 1} },
      "MiniMaxM4(Max)V1": { error: 0.002759059191143262, levels: {"1": 1, "3": 1, "19": 1} },
      "ClaudeOpus5.5(high)V1": { error: 0.0027590591911430444, levels: {"1": 1, "2": 1, "3": 1, "5": 1, "6": 1, "19": 1} },
      "ClaudeSonnet5.5(high)V1": { error: 0.0027590591911429117, levels: {"1": 1, "2": 1, "3": 1, "13": 5, "19": 1} },
      "Gemini4Carbon(high)V1": { error: 0.002759059191143093, levels: {"3": 1, "13": 5, "24": 5, "25": 1} },
      "Gemini4Neon(xhigh)V1": { error: 0.01880451609933402, levels: {"1": 1, "2": 1, "3": 1, "10": 1, "13": 5, "19": 1} },
      "Gemini4Hydrogen(xhigh)V1": { error: 0.01880451609933402, levels: {"1": 1, "2": 1, "3": 1, "11": 5, "12": 5, "13": 1, "19": 1, "25": 1} },
      "GPT6.2Sol(Max)V1": { error: 2.444374588201169e-10, levels: {"1": 1, "2": 1, "3": 1, "19": 1} },
      "Hy4flash(high)V1": { error: 2.092285816520618, levels: {} },
      "Qwen4Max(xhigh)V1": { error: 0.0027590591911426333, levels: {"1": 1, "3": 1} },
      "Fable5.2(Max)V1": { error: 1.4360371928894328e-06, levels: {"1": 5, "2": 5, "3": 5, "4": 5, "5": 5, "8": 5, "10": 1, "11": 5, "16": 1, "19": 1, "23": 1} },
      "Hy4(high)V1": { error: 0.010361335349192865, levels: {} },
      "GPT6.1Terra(Ultra)V1": { error: 0.002759059191143262, levels: {} },
      "GPT6.1Terra(Ultra)V2": { error: 0.002759059191143262, levels: {} },
      "KimiK3.1Pro(Max)V1": { error: 0.0027590591911427786, levels: {"1": 1, "3": 1} },
      "GLM5.3Flash(Max)V2": { error: 0.032729912432401885, levels: {} },
      "GLM5.3Flash(Max)V1": { error: 0.002759059224604, levels: {} },
      "DeepSeek-V4-Pro-0813-V1": { error: 2.0009953521175716, levels: {} },
      "DeepSeekV4Pro0813(Max)V2": { error: 0.05573560259709252, levels: {} },
      "GLM5.3(Max)V1": { error: 0.0027590591911429117, levels: {"19": 1} },
      "GLM5.3(Max)V2": { error: 0.0027590591911427664, levels: {} },
      "GLM5.3(Max)V3": { error: 0.0027590591911431776, levels: {} },
      "Opus5Ultra-WebGL2": { error: 0.0027590591911427786, levels: {"19": 1} },
      "MiMo2.6Flash(Unknown)V1": { error: 0.006353954901384185, levels: {} },
      "MiMo2.6Pro(Unknown)V1": { error: 0.006348178751056138, levels: {} },
      "Grok4.7(xhigh)V1": { error: 0.005400887996101368, levels: {"1": 1, "2": 1, "3": 1, "6": 1, "19": 1} },
      "Opus5.5(Max)V1": { error: 1.4365968015840196e-06, levels: {"1": 5, "2": 5, "3": 1, "6": 5, "7": 5, "10": 5, "16": 1, "17": 5, "18": 3, "19": 1, "23": 1} },
      "Sonnet5.5(Max)V1": { error: 1.4059781590312342e-06, levels: {"1": 5, "2": 5, "3": 5, "4": 5, "5": 5, "6": 5, "7": 5, "8": 5, "9": 5, "10": 5, "19": 1, "20": 1, "21": 1, "23": 1} },
      "GPT6Luna(Max)V1": { error: 0.0027590591911431776, levels: {} },
      "Haiku5.5(Ultracode)V1": { error: 0.018804516099336144, levels: {} },
      "Haiku5.5(Ultracode·Max)V1": { error: 0.002759059191143093, levels: {"1": 1, "3": 1, "6": 1, "17": 5, "19": 1} },
    }
  };
})();
