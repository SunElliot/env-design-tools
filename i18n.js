/* EnvTools EN/中文 language switch.
   Walks static text nodes and swaps any whose English text is in DICT.
   Units/abbreviations (krad, MTBF, µm…) are intentionally left as symbols.
   Long SEO articles and dynamically-generated results use t()/en-only/zh-only. */
(function(){
  const DICT = {
    // ---- page titles (h1) ----
    "☢️ Total Ionizing Dose (TID) Calculator":"☢️ 辐射总剂量（TID）计算器",
    "⚡ Single Event Upset (SEU) Rate Estimator":"⚡ 单粒子翻转（SEU）速率估算器",
    "🌬️ Atomic Oxygen Fluence & Erosion Calculator":"🌬️ 原子氧注量与剥蚀计算器",
    "☄️ Debris & Meteoroid Impact Probability":"☄️ 碎片与微流星撞击概率",
    "🧩 Spacecraft Reliability & Redundancy Calculator":"🧩 卫星可靠性与冗余计算器",
    "📚 Space Environments & Part Classes":"📚 空间环境与器件等级速查",
    // ---- subtitles ----
    "Annual & mission dose behind Al shielding by orbit · radiation design margin · part-class verdict":"分轨道铝屏蔽后年/任务剂量 · 辐射设计余量 · 器件等级判别",
    "Upsets per day from memory size, orbit & device class · MTBU · EDAC sizing notes":"由存储容量、轨道与器件等级求每日翻转数 · 平均翻转间隔 · EDAC 设计提示",
    "Ram-surface AO fluence vs altitude · material erosion depth over the mission":"迎风面原子氧注量 vs 高度 · 任务期材料剥蚀深度",
    "Poisson impact probability per particle size class · area × time × altitude":"分尺寸段泊松撞击概率 · 面积 × 时间 × 高度",
    "Series chain with per-unit MTBF & redundancy scheme · system reliability at mission time":"逐单机 MTBF 与冗余方案的串联链 · 任务时刻系统可靠度",
    "Radiation belts & SAA · typical doses by orbit · part classes · solar cycle · reliability rules":"辐射带与南大西洋异常区 · 分轨道典型剂量 · 器件等级 · 太阳活动周期 · 可靠性法则",
    // ---- section titles ----
    "Inputs":"输入","Results":"结果","📖 How to use":"📖 使用说明",
    "Results (ram-facing surface)":"结果（迎风面）","Impact Probability over the Mission":"任务期撞击概率",
    "Series Units":"串联单机","Mission":"任务",
    "Radiation Environment by Orbit":"分轨道辐射环境","Part Radiation Classes":"器件辐射等级",
    "Solar Cycle & Other Environments":"太阳活动周期与其他环境","Reliability Rules of Thumb":"可靠性经验法则",
    // ---- article headings ----
    "Dose vs shielding":"剂量与屏蔽",
    "SEU rates and mitigation":"SEU 速率与对策",
    "AO erosion model":"原子氧剥蚀模型",
    "Impact probability model":"撞击概率模型",
    "Reliability mathematics":"可靠性数学",
    // ---- input labels ----
    "Orbit class":"轨道类型","Aluminum shield thickness":"铝屏蔽厚度","Mission life":"任务寿命",
    "Radiation design margin":"辐射设计余量","Part capability":"器件能力",
    "Memory size":"存储容量","Device sensitivity":"器件敏感度","Custom sensitivity factor":"自定义敏感度系数",
    "Scrub / readback interval":"刷新/回读周期",
    "Orbit altitude":"轨道高度","Material":"材料","Erosion yield":"剥蚀率","Material thickness":"材料厚度",
    "Exposed cross-section":"暴露截面积","Altitude band":"高度段",
    "Mission time":"任务时间","Reliability requirement":"可靠度指标",
    // ---- table headers ----
    "Unit":"单机","MTBF (yr)":"MTBF（年）","Scheme":"冗余方案",
    // ---- select options ----
    "LEO 500 km / 51.6°":"LEO 500 km / 51.6°","SSO 800 km (polar)":"太阳同步 800 km（极轨）",
    "MEO 20 000 km (GPS-like)":"MEO 20 000 km（类 GPS）","GEO 35 786 km":"GEO 35 786 km",
    "COTS commercial (~5 krad)":"商用 COTS（约 5 krad）","Rad-tolerant (~30 krad)":"辐射耐受（约 30 krad）",
    "Rad-hard (100 krad)":"抗辐照（100 krad）","Rad-hard (300 krad)":"抗辐照（300 krad）",
    "LEO low-inclination":"低倾角 LEO","LEO polar / SSO":"极轨 / 太阳同步","MEO":"MEO","GEO":"GEO",
    "Commercial SRAM/SDRAM (×1)":"商用 SRAM/SDRAM（×1）","Modern FLASH / DDR (×0.3)":"现代 FLASH/DDR（×0.3）",
    "Rad-hard / SOI (×0.01)":"抗辐照 / SOI（×0.01）","Custom factor (below)":"自定义系数（下方）",
    "Kapton (3.0×10⁻²⁴ cm³/atom)":"聚酰亚胺（3.0×10⁻²⁴ cm³/原子）","Silver (10.5×10⁻²⁴)":"银（10.5×10⁻²⁴）",
    "Mylar (3.4×10⁻²⁴)":"聚酯膜（3.4×10⁻²⁴）","Epoxy/CFRP resin (2.5×10⁻²⁴)":"环氧/碳纤维树脂（2.5×10⁻²⁴）",
    "FEP Teflon (0.05×10⁻²⁴)":"FEP 特氟龙（0.05×10⁻²⁴）","Custom (set below)":"自定义（在下方填写）",
    "≈400 km":"≈400 km","≈600 km":"≈600 km","≈800 km (peak)":"≈800 km（峰值）","≈1000 km":"≈1000 km",
    "Single":"单机","Duplex hot":"热双机","Duplex cold":"冷双机","2-of-3 voting":"三取二表决",
    // ---- hints ----
    "sets the dose-depth curve":"决定剂量-深度曲线","mm equivalent, box walls + structure":"mm 等效，机壳+结构",
    "years":"年","×, ECSS default 2":"倍，ECSS 默认 2","TID rating of the weakest part":"最弱器件的 TID 指标",
    "Mbit total sensitive bits":"Mbit，敏感比特总量","sets the per-bit rate":"决定单比特速率",
    "relative to typical commercial SRAM/SDRAM":"相对典型商用 SRAM/SDRAM","× the baseline rate":"基准速率的倍数",
    "hours — for the double-bit note":"小时——用于双错提示",
    "km, 200–1000":"km，200–1000","sets the erosion yield":"决定剥蚀率","×10⁻²⁴ cm³/atom":"×10⁻²⁴ cm³/原子",
    "µm — for the survival check":"µm——用于存活校核",
    "m², average total":"m²，平均总值","debris density peaks near 800 km":"碎片密度在约 800 km 达峰",
    "e.g. 0.85 at EOL (0 = none)":"如寿命末期 0.85（0 = 不校核）",
    // ---- result metric labels ----
    "Annual dose":"年剂量","Mission dose":"任务剂量","Design dose (× RDM)":"设计剂量（×余量）",
    "Part capability":"器件能力","Capability margin":"能力余量",
    "Per-bit rate used":"所用单比特速率","System upset rate":"系统翻转率",
    "Mean time between upsets":"平均翻转间隔","Upsets per scrub interval":"每刷新周期翻转数",
    "AO number density":"原子氧数密度","Ram flux":"迎风通量","Fluence per year":"年注量",
    "Mission fluence":"任务注量","Erosion rate":"剥蚀速率","Mission erosion depth":"任务剥蚀深度",
    "System reliability R(t)":"系统可靠度 R(t)","System failure probability":"系统失效概率",
    "Weakest link":"最薄弱环节","Units in chain":"链中单机数",
    // ---- preset buttons ----
    "LEO 500 km, 3 mm, 5 yr":"LEO 500 km·3 mm·5 年","SSO 800 km, 7 yr":"太阳同步 800 km·7 年",
    "MEO/GPS, 12 yr":"MEO/GPS·12 年","GEO, 15 yr":"GEO·15 年",
    "OBC 256 Mbit SDRAM, SSO":"星务 256 Mbit·太阳同步","Mass memory 64 Gbit, LEO":"大容量存储 64 Gbit·LEO",
    "GEO controller, rad-hard":"GEO 控制器·抗辐照",
    "ISS-like 400 km, kapton":"类空间站 400 km·聚酰亚胺","VLEO 300 km, 3 yr":"超低轨 300 km·3 年",
    "SSO 700 km, silver":"太阳同步 700 km·银",
    "Smallsat 10 m², 800 km":"小卫星 10 m²·800 km","CubeSat 0.3 m², 500 km":"立方星 0.3 m²·500 km",
    "Large sat 100 m², 400 km":"大卫星 100 m²·400 km",
    "Smallsat, selective redundancy":"小卫星·关键冗余","Single-string CubeSat":"单串立方星",
    "Fully redundant GEO":"全冗余 GEO","Clear table":"清空表格",
    // ---- gallery home ----
    "Space Environment & Reliability Tools":"空间环境与可靠性工具",
    "Free browser-based calculators for radiation, environment effects and reliability — no signup, nothing uploaded.":"面向辐射、环境效应与可靠性设计的免费在线计算器 — 免注册，数据不上传。",
    "Categories":"分类","All tools":"全部工具","← All tools":"← 全部工具",
    "Radiation":"辐射","Environment":"环境","Reliability":"可靠性","Reference":"参考",
    "Total Dose (TID)":"总剂量（TID）","Single Event Upsets":"单粒子翻转","Atomic Oxygen":"原子氧",
    "Debris & Meteoroids":"碎片与微流星","Reliability & Redundancy":"可靠性与冗余",
    "Environments & Part Classes":"环境与器件等级",
    "No tools match your search.":"没有匹配的工具。",
    // ---- gallery card descriptions ----
    "Mission dose behind Al shielding by orbit, radiation design margin, part-class verdict.":"分轨道铝屏蔽后任务剂量，辐射设计余量与器件等级判别。",
    "Upsets per day from memory size and orbit class, MTBU and EDAC scrubbing check.":"由存储容量与轨道求每日翻转数、平均间隔与 EDAC 刷新校核。",
    "Ram fluence vs altitude and erosion depth of kapton, silver, teflon over the mission.":"迎风注量 vs 高度，聚酰亚胺/银/特氟龙的任务期剥蚀深度。",
    "Poisson impact probability per particle size class from area, years and altitude.":"由面积、年限与高度求分尺寸段泊松撞击概率。",
    "Series chain with MTBF and hot/cold/2-of-3 schemes — system R(t) and weakest link.":"MTBF 串联链 + 热/冷/三取二方案——系统 R(t) 与最薄弱环节。",
    "Belts & SAA, typical doses by orbit, part radiation classes, solar cycle, standards.":"辐射带与 SAA、分轨道典型剂量、器件等级、太阳周期与标准。",
    // ---- footers ----
    "EnvTools · Free space environment & reliability calculators · radiation / AO / debris / MTBF · runs entirely in your browser.":"EnvTools · 免费空间环境与可靠性计算器 · 辐射 / 原子氧 / 碎片 / MTBF · 完全在浏览器中运行。",
    "Free TID estimator · dose vs shielding by orbit · nothing leaves your browser.":"免费总剂量估算器 · 分轨道剂量-屏蔽曲线 · 数据不上传。",
    "Free SEU rate estimator · memory upsets by orbit · nothing leaves your browser.":"免费单粒子翻转估算器 · 分轨道存储翻转率 · 数据不上传。",
    "Free atomic oxygen calculator · fluence & erosion · nothing leaves your browser.":"免费原子氧计算器 · 注量与剥蚀 · 数据不上传。",
    "Free debris impact probability estimator · Poisson by size class · nothing leaves your browser.":"免费碎片撞击概率估算器 · 分尺寸泊松统计 · 数据不上传。",
    "Free spacecraft reliability calculator · series chain with redundancy · nothing leaves your browser.":"免费卫星可靠性计算器 · 含冗余的串联链 · 数据不上传。",
    "Space environment & reliability quick reference · belts, classes, rules · nothing leaves your browser.":"空间环境与可靠性速查 · 辐射带、器件等级、法则 · 数据不上传。"
  };

  let nodes = [];
  function capture(){
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(n){
        if(!n.nodeValue || !n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        const p = n.parentNode;
        const tag = p && p.nodeName;
        if(tag === 'SCRIPT' || tag === 'STYLE' || tag === 'TEXTAREA') return NodeFilter.FILTER_REJECT;
        if(p && p.closest && p.closest('.topnav')) return NodeFilter.FILTER_REJECT; // keep nav as-is
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    let n; while((n = w.nextNode())) nodes.push({ node:n, en:n.nodeValue });
  }
  // dynamic-content helpers used by each calculator's JS
  window.SATLANG = 'en';
  window.t = function(en, zh){ return (window.SATLANG === 'zh' && zh != null) ? zh : en; };
  const langCbs = [];
  window.onLang = function(cb){ langCbs.push(cb); };

  function applyLang(lang){
    window.SATLANG = (lang === 'zh') ? 'zh' : 'en';
    nodes.forEach(({node,en})=>{
      const key = en.trim();
      node.nodeValue = (lang === 'zh' && DICT[key]) ? en.replace(key, DICT[key]) : en;
    });
    document.querySelectorAll('[data-en]').forEach(el=>{
      const html = (lang === 'zh' && el.dataset.zh != null) ? el.dataset.zh : el.dataset.en;
      if(html != null) el.innerHTML = html;
    });
    document.querySelectorAll('[data-ph-en]').forEach(el=>{
      el.placeholder = (lang === 'zh' && el.dataset.phZh != null) ? el.dataset.phZh : el.dataset.phEn;
    });
    document.documentElement.lang = (lang === 'zh' ? 'zh-CN' : 'en');
    document.body.classList.toggle('lang-zh', lang === 'zh');
    document.body.classList.toggle('lang-en', lang !== 'zh');
    if(bEn && bZh){ bEn.classList.toggle('active', lang !== 'zh'); bZh.classList.toggle('active', lang === 'zh'); }
    try{ localStorage.setItem('envtools_lang', lang); }catch(e){}
    langCbs.forEach(cb=>{ try{ cb(lang); }catch(e){} });
  }
  let bEn, bZh;
  function initToggle(){
    const nav = document.querySelector('.topnav'); if(!nav) return;
    const box = document.createElement('div'); box.className = 'langtoggle';
    bEn = document.createElement('button'); bEn.type='button'; bEn.textContent='EN';
    bZh = document.createElement('button'); bZh.type='button'; bZh.textContent='中文';
    bEn.onclick = ()=>applyLang('en'); bZh.onclick = ()=>applyLang('zh');
    box.appendChild(bEn); box.appendChild(bZh); nav.appendChild(box);
  }
  document.addEventListener('DOMContentLoaded', function(){
    capture(); initToggle();
    let saved = 'en';
    const urlLang = new URLSearchParams(location.search).get('lang');
    if(urlLang === 'zh' || urlLang === 'en') saved = urlLang;
    else { try{ saved = localStorage.getItem('envtools_lang') || 'en'; }catch(e){} }
    applyLang(saved);
  });
})();
