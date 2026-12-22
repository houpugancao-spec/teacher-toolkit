/* ============================================================
   课程通用引擎 —— 读取 window.LESSON 渲染整课
   每课的 html 只需定义 LESSON 数据，其余全自动
   ============================================================ */
(function(){
  "use strict";
  const SUPABASE_URL = "https://xzexcfqrftllicoqaizs.supabase.co";
  const SUPABASE_KEY = "sb_publishable_ly64tG2XPMv8N-34Np5qkQ_2d8rNRU5";
  const L = window.LESSON, CAT = window.CATALOG;
  const SELF_SRC = (document.currentScript && document.currentScript.src) || "";  // 抓住自己路径（body 重写前）
  const esc = s => (s==null?"":String(s));
  const WORDS = window.WORDS || {};
  // 自动划线的词：长词优先；标了 manual:true 的词不自动划线，只在课文里用 [[词]] 手动标
  const wkeys = Object.keys(WORDS).filter(w=>!WORDS[w].manual).sort((a,b)=>b.length-a.length);

  // ---- 计算满分 ----
  let score = 0, maxScore = 0;
  const detail = [];   // 每道选择题的对错明细，用于老师看板的题目分析
  L.sections.forEach(s=>{
    if(s.type==="listen"||s.type==="quiz") maxScore += (s.questions||[]).length;
    if(s.type==="match") maxScore += (s.words||[]).length;
  });

  // ---- 在 catalog 里定位本节所属的「课」，取同课的上一节/下一节 ----
  // 补到二十：作文·话题基础词句有 15 节，原来只到十二会显示「第undefined节」
  const CN=["一","二","三","四","五","六","七","八","九","十","十一","十二",
            "十三","十四","十五","十六","十七","十八","十九","二十"];
  let course=null, gradeName="", gradeIdx=-1, catId=null, skillName=null;
  // 授课 lecture[] + 练习 practice{技能:[]} + 作业/测验/其它：凡在 catalog 里带 sections[] 的
  // 条目都能有上一节/下一节。没写 sections 的条目照旧（空数组→不匹配→行为不变）。
  // 每个 pool 带上它来自哪个分类（面包屑要用）；匹配逻辑与改造前一致
  (CAT?CAT.grades:[]).forEach((g,gi)=>{
    const pools=[{cat:"lecture",skill:null,list:g.lecture||[]}];
    const pr=g.practice||{}; Object.keys(pr).forEach(sk=>pools.push({cat:"practice",skill:sk,list:pr[sk]||[]}));
    // 年级可自定义一级目录（Y11 的 听力/口语/作文/复习材料）；没定义就还是原来那三类
    (g.categories||CAT.categories||[]).forEach(c=>{
      if(c.id!=="lecture"&&c.id!=="practice") pools.push({cat:c.id,skill:null,list:g[c.id]||[]}); });
    pools.forEach(p=>(p.list||[]).forEach(co=>{
      if((co.sections||[]).some(s=>s.id===L.id)){
        course=co; gradeName=g.name; gradeIdx=gi; catId=p.cat; skillName=p.skill;
      }
    }));
  });
  // 授课里的「学期」条目（2026-11-23，10 年级 T1）：学期 › 周 › 分组（听力 / 阅读加写作 / 口语 / 本周大纲字）› 页。
  // 一周里各组的 sections 摊平成一串，当作「一门课」算上一页/下一页和目录；旧课没有 weeks，走不到这里，行为不变。
  let term=null, week=null;
  (CAT?CAT.grades:[]).forEach((g,gi)=>(g.lecture||[]).forEach(co=>(co.weeks||[]).forEach(wk=>{
    const flat=[];
    (wk.groups||[]).forEach(gr=>(gr.sections||[]).forEach(s=>flat.push(Object.assign({grp:gr.name,grpIco:gr.ico||""},s))));
    if(flat.some(s=>s.id===L.id)){
      term=co; week=Object.assign({},wk,{sections:flat}); course=week;
      gradeName=g.name; gradeIdx=gi; catId="lecture"; skillName=null;
    }
  })));
  // 单元带 arabic:true（如大纲必备汉字 37 节）序号用阿拉伯数字：第23节；其余照旧用 一二三
  const NUM = n => (course&&course.arabic) ? String(n) : (CN[n-1]||String(n));
  const secs = course?(course.sections||[]):[];
  const si = secs.findIndex(s=>s.id===L.id);
  const curN = si>=0?secs[si].n:(L.n||1);
  // 学期周页：上一页/下一页跳过还没上线的（敬请期待）；旧课 navSecs 就是 secs，结果与改造前相同
  const navSecs = term ? secs.filter(s=>s.ready!==false) : secs;
  const ni = navSecs.findIndex(s=>s.id===L.id);
  const prev = ni>0 ? navSecs[ni-1] : null;
  const next = ni>=0 && ni<navSecs.length-1 ? navSecs[ni+1] : null;
  // 每页的小标签：旧课「第三节」；学期周页用所属分组「🎧 听力」
  const secTag = sc => term ? ((sc.grpIco?sc.grpIco+" ":"")+esc(sc.grp)) : `第${NUM(sc.n)}节`;
  const curTag = (term && si>=0) ? secTag(secs[si]) : `第${NUM(curN)}节`;
  // 练习类条目没有 no（第九课/第十课那种编号），filter 掉避免显示 "undefined 标题"
  const courseLabel = term ? `${term.no} · ${week.no} ${week.title}`
                    : course ? [course.no,course.title].filter(Boolean).join(" ") : (L.unitTitle||"");
  const rel = u => "../../" + u;                 // 课页在 units/<u>/，根目录退两级
  const navLink = (le,label)=> le && le.ready!==false
      ? `<a href="${rel(le.url)}">${label}</a>`
      : `<a class="disabled">${label}</a>`;

  // ---- 各区块渲染 ----
  let sn = 0;
  function section(s){
    if(s.type==="hook") return hook(s);
    sn++;
    const head = `<h2><span class="n">${sn}</span>${esc(s.title)}</h2>`+
                 (s.sub?`<p class="sub">${esc(s.sub)}</p>`:"");
    return head + ({
      listen:listen, vocab:vocab, match:match, culture:culture, speak:speak, quiz:quiz,
      reading:reading, sectionnav:sectionnav, zika:zika
    }[s.type]||(()=> ""))(s);
  }
  // 把文本里出现的重点词自动包成可点的下划线；长词优先，非贪婪扫描避免嵌套
  function wd(w){ return `<u class="wd" data-w="${esc(w)}">${esc(w)}</u>`; }
  function linkify(text){
    let out="", i=0;
    while(i<text.length){
      // 手动标注 [[词]]：只标这一处（用于 manual 词，如“是[[知]]也”）
      if(text.startsWith("[[",i)){
        const end=text.indexOf("]]",i+2);
        if(end>=0){ out+=wd(text.slice(i+2,end)); i=end+2; continue; }
      }
      let hit=null;
      for(let k=0;k<wkeys.length;k++){ if(text.startsWith(wkeys[k],i)){ hit=wkeys[k]; break; } }
      if(hit){ out+=wd(hit); i+=hit.length; }
      else { const ch=text[i]; out += ch==="<"?"&lt;":(ch===">"?"&gt;":(ch==="&"?"&amp;":ch)); i++; }
    }
    return out;
  }
  // 课文 / 文字稿：可选「全文朗读」+ 段落（对话段带角色名）+ 自动划线重点词
  function reading(s){
    const fig = s.img ? `<img class="rd-img" src="${esc(s.img)}" alt="" loading="lazy">` : "";
    const audio = s.audio ? `<div class="listen-tip">🔊 ${esc(s.audioLabel||"全文朗读 · Listen to the whole text")}</div><audio controls controlsList="nodownload noplaybackrate" preload="metadata" oncontextmenu="return false" src="${esc(s.audio)}"></audio>` : "";
    const paras = (s.paras||[]).map(p=>{
      const role = (p&&p.role)!=null ? p.role : null;
      const t = typeof p==="string" ? p : (p.t||"");
      // k（2026-12-09，博客等格式）：c=居中 n=不缩进 meta=小字灰色不缩进；t2=同一行靠右的字（博客名 … 日期）
      const k = (p&&p.k) ? " rd-"+p.k : "";
      const t2 = (p&&p.t2) ? `<span class="rd-r">${linkify(p.t2)}</span>` : "";
      return role!=null
        ? `<p class="dl"><b class="who">${esc(role)}：</b>${linkify(t)}</p>`
        : `<p class="rd-p${k}${t2?" rd-row":""}">${t2?`<span>${linkify(t)}</span>`+t2:linkify(t)}</p>`;
    }).join("");
    const txt = `<div class="rd-body">${paras}</div><div class="hint">👆 有下划线的词可以点，看解释、听读音 · Tap underlined words</div>`;
    // fold:true（2026-11-23，10 年级听力）：原文默认收起，学生听录音时自己选看不看；没设的旧区块不变
    const foldTxt = s.fold ? `<details class="rd-fold"><summary><span class="o">📄 看原文 · Show the transcript</span><span class="c">🙈 收起原文 · Hide the transcript</span></summary>${txt}</details>` : txt;
    return `<div class="card reading">${fig}${audio}${foldTxt}</div>`;
  }
  // 分节导航（总览页用）
  function sectionnav(s){
    const items=(s.items||[]).map((it,i)=>{
      const inner=`<span class="sn">第${NUM(i+1)}节</span><span class="st">${esc(it.title)}</span>`+
                  (it.ready===false?`<span class="soonbadge">敬请期待</span>`:`<span class="go">▶</span>`);
      return it.ready===false
        ? `<div class="secitem soon">${inner}</div>`
        : `<a class="secitem" href="${esc(it.url)}">${inner}</a>`;
    }).join("");
    return `<div class="card"><div class="secnav">${items}</div></div>`;
  }
  function mcq(qs, prefix){
    return qs.map((q,i)=>{
      const opts = q.options.map(o=>`<button class="opt">${esc(o)}</button>`).join("");
      const label = `${prefix||""} ${i+1}`.trim();
      return `<div class="q" data-a="${q.answer}" data-label="${esc(label)}"><div class="ask">${esc(q.ask)}${q.py?` <span class="py">${esc(q.py)}</span>`:""}</div>${opts}<div class="fb"></div></div>`;
    }).join("");
  }
  function hook(s){
    const opts = s.options.map(o=>`<button data-c="${o.correct?1:0}">${o.html||esc(o.t)}</button>`).join("");
    return `<h2><span class="n">?</span>${esc(s.title||"猜一猜 Guess")}</h2>`+
      (s.sub?`<p class="sub">${esc(s.sub)}</p>`:"")+
      `<div class="card"><div class="choose">${opts}</div><div class="reveal">${s.reveal}</div></div>`;
  }
  function listen(s){
    return `<div class="card"><div class="listen-tip">🔊 可以反复听 · You can replay it</div>`+
      `<audio controls controlsList="nodownload noplaybackrate" preload="metadata" oncontextmenu="return false" src="${esc(s.audio)}"></audio>${mcq(s.questions, s.title)}</div>`;
  }
  function vocab(s){
    const c = s.words.map(v=>{
      const au = v.audio || (WORDS[v.hz] && WORDS[v.hz].audio) || "";
      const py = v.py || (WORDS[v.hz] && WORDS[v.hz].py) || "";
      const en = v.en || (WORDS[v.hz] && WORDS[v.hz].en) || "";
      const zh = v.zh || (WORDS[v.hz] && WORDS[v.hz].zh) || "";   // 中文释义（有才显示，向后兼容旧卡）
      const spk = au ? `<span class="spk" data-au="${esc(au)}">🔊</span>` : "";
      // enFront（2026-10-10，大作文常用词）：英文挪到正面拼音下，背面只放一个中文例句；不设此开关的旧卡不变
      // exEn（2026-10-12，交换生第4节）：例句下面加一行整句英文；没有 exEn 的卡不变
      const back = s.enFront ? `<div class="bk-zh ex${v.exEn?" w-en":""}">${esc(zh)}</div>`+
                               (v.exEn?`<div class="ex-en">${esc(v.exEn)}</div>`:"") :
                   `<div class="emo">${esc(v.emo||"")}</div>`+
                   (zh?`<div class="bk-zh">${esc(zh)}</div>`:"")+
                   `<div class="bk-en">${esc(en)}</div>`;
      const enF = s.enFront ? `<div class="en-f">${esc(en)}</div>` : "";
      // 长词缩字号（2026-10-05）：按最长一行的字数分档 l5/l6/l8，4 字以内不加类、样式不变；
      // 带逗号的俗语在逗号后换行（读万卷书，／不如行万里路）；拼音长了也缩小
      const lines = String(v.hz).split(/(?<=[，,])/);
      const n = Math.max(...lines.map(t=>t.replace(/[，,。！？、\s]/g,"").length));
      const lc = n>=7 ? " l8" : n===6 ? " l6" : n===5 ? " l5" : "";
      const hzHtml = lines.map(esc).join("<br>");
      const pyc = py.length>22 ? " long" : "";
      return `<button class="flip${s.enFront?" ef":""}${s.enFront&&v.exEn?" ee":""}"><div class="inner"><div class="side front">${spk}<div class="hz${lc}">${hzHtml}</div><div class="py${pyc}">${esc(py)}</div>${enF}</div><div class="side back">${back}</div></div></button>`;
    }).join("");
    return `<div class="card"><div class="grid${s.enFront?" ef-grid":""}">${c}</div><div class="hint">👆 点卡片${s.enFront?"看例句":"翻面"}，点 🔊 听读音 · tap to flip, 🔊 to listen</div></div>`;
  }
  // 字卡（大纲必备汉字）：正面 🔊+字+拼音+英文；背面 三个常用词 + 成语／俗语／名言，或一段例句／简介。
  // 没有背面内容的卡（姓氏、地名）只有正面，不翻面。
  function zika(s){
    const c = (s.cards||[]).map(v=>{
      const spk = v.audio ? `<span class="spk" data-au="${esc(v.audio)}">🔊</span>` : "";
      const front = `${spk}<div class="hz${v.hz.length>1?" l"+Math.min(v.hz.length,4):""}">${esc(v.hz)}</div><div class="py">${esc(v.py||"")}</div>`+
                    (v.en?`<div class="zk-en">${esc(v.en)}</div>`:"");
      const words = (v.words||[]).map(w=>
        `<li><span class="zk-w">${esc(w[0])}</span> <span class="zk-wpy">${esc(w[1]||"")}</span><span class="zk-wen">${esc(w[2]||"")}</span></li>`).join("");
      const say = v.say ? `<div class="zk-say"><div class="zk-sz">${esc(v.say[0])}</div>`+
                          (v.say[1]?`<div class="zk-spy">${esc(v.say[1])}</div>`:"")+
                          (v.say[2]?`<div class="zk-sen">${esc(v.say[2])}</div>`:"")+`</div>` : "";
      const back = (words?`<ul class="zk-words">${words}</ul>`:"") + say +
                   (v.back?`<div class="zk-back${/[一-鿿]/.test(v.back)?" zh":""}">${esc(v.back)}</div>`:"");
      if(!back) return `<div class="flip zk nf"><div class="inner"><div class="side front">${front}</div></div></div>`;
      return `<button class="flip zk"><div class="inner"><div class="side front">${front}</div><div class="side back">${back}</div></div></button>`;
    }).join("");
    return `<div class="card"><div class="grid zk-grid">${c}</div><div class="hint">👆 点卡片翻面，点 🔊 听读音 · tap to flip, 🔊 to listen</div></div>`;
  }
  function match(s){
    return `<div class="card"><div class="match"><div class="col" data-side="L"></div><div class="col" data-side="R"></div></div><div class="fb mfb" style="text-align:center;margin-top:10px"></div></div>`;
  }
  function culture(s){
    const f = s.facts.map(x=>`<div class="fact"><span class="k">${esc(x.k)}</span><div>${x.html}</div></div>`).join("");
    return `<div class="card"><div class="facts">${f}</div></div>`;
  }
  function speak(s){
    const b = (s.bank||[]).map(x=>`<span>${esc(x)}</span>`).join("");
    return `<div class="card"><div class="frame">${s.frame}</div><div class="bank">${b}</div>${s.eg?`<p class="eg">${s.eg}</p>`:""}</div>`;
  }
  function quiz(s){ return `<div class="card">${mcq(s.questions, s.title)}</div>`; }

  // ---- 组装页面 ----
  const isOverview = (L.kind==="overview");   // 课文总览页：无计分、无提交
  const scored = maxScore>0 && !isOverview;   // 有可评分题才显示计分/提交
  document.title = isOverview ? `${courseLabel} · ${L.title}` : `${courseLabel} ${curTag.replace(/^\S+ /,"")} · ${L.title}`;
  const brandSmall = isOverview
    ? esc(L.title) + (L.subtitle?" · "+esc(L.subtitle):"")
    : term ? `${curTag} · ${esc(L.title)}`
    : `第${NUM(curN)}节 · ${esc(L.title)} ${L.subtitle?"· "+esc(L.subtitle):""}`;
  const scoreBox = scored ? `<div class="score">⭐ <span id="score">0</span>/${maxScore}</div>` : "";
  // 面包屑：主页 › 年级 › 分类，每一级都可点，不再跳级回主页。
  // 靠 index.html 的 hash 路由定位（#g=1&cat=review）。
  // 定位不到（老课页、或 catalog 里没登记）就退回改造前的样子，不会坏。
  const catLabel = (()=>{
    if(!CAT||gradeIdx<0||!catId) return "";
    const g=CAT.grades[gradeIdx]||{};
    const list=(g.categories||CAT.categories||[]);
    const c=list.find(x=>x.id===catId);
    return c ? ((c.ico?c.ico+" ":"")+c.name) : "";
  })();
  // 最后一格 = 本节的【直接上级】，不跳级：
  //   授课课页 → 所属课（第九课 孔子）　练习页 → 所属技能（口语）　其它 → 所属分类（复习材料）
  // 再往上的层级，主页自己的面包屑会接着给，不必全堵在这条小导航里。
  const upHash = (()=>{
    if(gradeIdx<0) return "";
    let h="#g="+gradeIdx;
    if(catId) h+="&cat="+encodeURIComponent(catId);
    if(skillName) h+="&skill="+encodeURIComponent(skillName);
    if(term) return h+"&course="+encodeURIComponent(term.id)+"&unit="+encodeURIComponent(week.id);
    if(catId==="practice" && course && course.overview) h+="&unit="+encodeURIComponent(course.id);   // 孔子/诸葛亮在 练习 › 阅读
    if(catId==="lecture" && course && course.id) h+="&course="+encodeURIComponent(course.id);
    return h;
  })();
  // 学期周页：小导航是 主页 › 年级 › T1 › WK1（多给学期一级，免得学生要回主页重新点）
  const termLink = term ? `<a href="../../index.html#g=${gradeIdx}&cat=lecture&course=${encodeURIComponent(term.id)}">${esc(term.no)}</a>` : "";
  const upLabel = term ? `${week.no} ${week.title}`
    : (course && (catId==="lecture" || (catId==="practice" && course.overview)))
      ? [course.no,course.title].filter(Boolean).join(" ")
      : (skillName || catLabel);
  // 「☰ 目录」：只有在 catalog 里查得到同单元兄弟节（secs>1）且不是总览页时才出现。
  // 查不到的课页 secs 为空 → 两个常量都是空串 → 页面与改造前一模一样。
  const hasToc = !isOverview && secs.length > 1;
  const tocBtn = hasToc ? `<a id="tocBtn" href="javascript:void(0)">☰ 目录</a>` : "";
  const tocPanel = hasToc ? `<div class="toc" id="tocPanel" hidden>` + secs.map(sc=>{
      const label = `${secTag(sc)} ${esc(sc.title)}`;
      if(sc.ready===false) return `<span class="soon">${label}</span>`;
      return sc.id===L.id ? `<a class="cur" href="${rel(sc.url)}">${label}</a>`
                          : `<a href="${rel(sc.url)}">${label}</a>`;
    }).join("") + `</div>` : "";

  const navRow = (gradeIdx>=0
      ? `<a href="../../index.html">🏠 主页</a>`+
        `<a href="../../index.html#g=${gradeIdx}">${esc(gradeName)}</a>`+ termLink +
        (upLabel ? `<a href="../../index.html${upHash}">${esc(upLabel)}</a>` : "")
      : `<a href="../../index.html">🏠 主页</a><a href="../../index.html">🔍 目录/搜索</a>`)+
    (isOverview ? "" : `${tocBtn}${navLink(prev,term?"◀ 上一页":"◀ 上一节")}${navLink(next,term?"下一页 ▶":"下一节 ▶")}`);
  const idcard = scored ? `<div class="card idcard" id="idcard"></div>` : "";
  const submitBox = scored ? `<div class="card" style="text-align:center">
      <div style="font-weight:600;margin-bottom:10px">做完了？把成绩交给老师 👇<br><small style="color:#6b7686;font-weight:400">Finished? Send your score to the teacher</small></div>
      <button id="submitBtn" class="submit-btn">提交成绩 Submit</button>
      <div id="submitFb" class="fb" style="margin-top:12px"></div>
    </div>
    <div class="done-box" id="done"><div class="star">🎉⭐</div><div>太棒了！你完成了这一课！</div><div class="n"><span id="finalScore">0</span> / ${maxScore}</div></div>` : "";
  const body = `
  <div class="topbar">
    <div class="row">
      <div class="brand">${esc(courseLabel)}<small>${brandSmall}</small></div>
      ${scoreBox}
    </div>
    <div class="navbtns">${navRow}</div>
    ${tocPanel}
  </div>
  <div class="wrap">
    ${isOverview ? "" : `<div class="seclabel"><span class="sn">${curTag}</span>${esc(L.title)}</div>`}
    ${L.banner ? `<a class="demo-banner" href="${esc(L.banner.href)}">${esc(L.banner.text)}${L.banner.en?`<small>${esc(L.banner.en)}</small>`:""}</a>` : ""}
    ${idcard}
    ${L.sections.map(section).join("")}
    ${submitBox}
    <p class="foot">${esc(gradeName)} · ${esc(courseLabel)}${isOverview?"":" · "+curTag}<br>学生自测练习</p>
  </div>`;
  document.body.innerHTML = body;

  // 目录下拉：展开／收起 + 点外面关 + Esc 关。
  // 面板是浮层（css 里 position:absolute），不占文档流，所以不会把正文顶下去。
  // 没有目录按钮的课页（secs 查不到）这段直接跳过。
  (function(){
    const btn = document.getElementById("tocBtn"), panel = document.getElementById("tocPanel");
    if(!btn || !panel) return;
    const setOpen = open => {
      panel.hidden = !open;
      btn.textContent = open ? "✕ 收起" : "☰ 目录";
      if(open) { const cur = panel.querySelector("a.cur"); if(cur) cur.scrollIntoView({block:"nearest"}); }
    };
    btn.addEventListener("click", e => { e.stopPropagation(); setOpen(panel.hidden); });
    // 点面板以外的任何地方就收起（点面板里的链接是跳转，不拦）
    document.addEventListener("click", e => {
      if(panel.hidden) return;
      if(!panel.contains(e.target) && e.target !== btn) setOpen(false);
    });
    document.addEventListener("keydown", e => { if(e.key === "Escape" && !panel.hidden) setOpen(false); });
  })();

  // ===== 学生身份：本地记住（花名册下拉；「其它」→自由填，老师/访客用）=====
  const ID_KEY = "vce_identity";
  const loadId  = () => { try { return JSON.parse(localStorage.getItem(ID_KEY) || "null"); } catch(e){ return null; } };
  const saveId  = (cls, seat) => localStorage.setItem(ID_KEY, JSON.stringify({ cls: cls, seat: String(seat) }));
  const clearId = () => localStorage.removeItem(ID_KEY);
  const _selCss  = "padding:9px 12px;border:1.5px solid var(--line);border-radius:10px;font-size:15px;font-family:inherit;background:#fff";
  const _linkCss = "background:none;border:none;color:var(--blue-d);font-size:13px;cursor:pointer;text-decoration:underline;font-family:inherit";

  function renderId(mode){
    const box = document.getElementById("idcard"); if(!box) return;
    const id = loadId();
    if(id && id.cls && id.seat){                       // 已记住 → 收起成一行
      // 2026-10-05：学校公用电脑会记住上一个学生，「换人」做成醒目按钮 + 一句提醒，免得成绩记到别人名下
      box.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
        <div style="font-weight:600">📇 你是 <span style="color:var(--blue-d)">${esc(id.cls)} · ${esc(String(id.seat))}号</span></div>
        <button id="idChange" style="background:#fff4e5;border:1.5px solid #f0a33a;color:#9a5a00;border-radius:16px;padding:5px 12px;font-size:13px;font-weight:600;cursor:pointer;font-family:inherit">不是你？点这里换人 Not you?</button></div>
        <div style="font-size:12.5px;color:var(--muted);margin-top:4px">用学校或别人的电脑，先看看上面是不是你的班级和座号 · On a shared computer, check this is you</div>`;
      document.getElementById("idChange").onclick = () => { clearId(); ensureRoster(() => renderId("pick")); };
      return;
    }
    const roster  = (window.REPORT_CONFIG || {}).roster || {};
    const classes = Object.keys(roster);
    if(mode === "free" || !classes.length){            // 自由填（老师/访客/花名册没加载出来的兜底）
      box.innerHTML = `<div style="font-weight:600;margin-bottom:8px">填一下（老师用，<u>不要写名字</u>）</div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">
          <input id="classCode" placeholder="班级/身份（例 WH、老师）" style="${_selCss}">
          <input id="seatNo" placeholder="座号 seat（例 7）" style="${_selCss}">
          ${classes.length ? `<button id="idBack" style="${_linkCss}">↩ 从班级列表选</button>` : ""}
        </div>`;
      const bk = document.getElementById("idBack"); if(bk) bk.onclick = () => renderId("pick");
      return;
    }
    // 下拉：从花名册选（含「其它」逃生口）
    box.innerHTML = `<div style="font-weight:600;margin-bottom:8px">第一次：选一下你的班级和座号（以后自动记住，不用再选）</div>
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <select id="classCode" style="${_selCss}"><option value="">班级 class</option>${classes.map(c=>`<option value="${esc(c)}">${esc(c)}</option>`).join("")}<option value="__other__">其它 Other…</option></select>
        <select id="seatNo" style="${_selCss}"><option value="">座号 seat</option></select>
      </div>`;
    const cs = document.getElementById("classCode"), ss = document.getElementById("seatNo");
    cs.onchange = () => {
      if(cs.value === "__other__"){ renderId("free"); return; }
      const seats = roster[cs.value] || [];
      ss.innerHTML = `<option value="">座号 seat</option>` + seats.map(s=>`<option value="${s}">${s}</option>`).join("");
    };
  }

  function getIdentity(){
    const stored = loadId();
    if(stored && stored.cls && stored.seat) return { cls: stored.cls, seat: String(stored.seat) };
    const cEl = document.getElementById("classCode"), sEl = document.getElementById("seatNo");
    const cls = cEl ? String(cEl.value).trim() : "", seat = sEl ? String(sEl.value).trim() : "";
    if(cls && cls !== "__other__" && seat){ saveId(cls, seat); return { cls, seat }; }
    return null;
  }

  // 按需加载花名册（report-config.js），加载好再回调；离线取不到就走自由填兜底
  function ensureRoster(cb){
    if((window.REPORT_CONFIG || {}).roster){ cb(); return; }
    const box = document.getElementById("idcard"); if(box) box.innerHTML = `<div style="color:var(--muted)">加载中… Loading</div>`;
    const base = SELF_SRC ? SELF_SRC.replace(/lesson\.js.*$/, "") : "../../assets/";
    const s = document.createElement("script");
    s.src = base + "report-config.js";
    s.onload = cb; s.onerror = () => renderId("free");
    document.head.appendChild(s);
  }
  (function initId(){
    if(!scored) return;
    if(loadId()){ renderId("pick"); return; }        // 已记住 → 直接显示「你是…」，不必加载花名册
    ensureRoster(() => renderId("pick"));            // 首次 → 确保花名册再显示下拉
  })();

  // ---- 计分 ----
  const scoreEl = document.getElementById("score");
  function addPoint(){ if(!scored) return; score++; if(scoreEl) scoreEl.textContent=score; if(score>=maxScore) showDone(); }
  function showDone(){ const d=document.getElementById("done"); if(!d) return; d.classList.add("show"); const fs=document.getElementById("finalScore"); if(fs) fs.textContent=score; }

  // ---- MCQ ----
  document.querySelectorAll(".q").forEach(q=>{
    const ans=+q.dataset.a, opts=[...q.querySelectorAll(".opt")], fb=q.querySelector(".fb"), label=q.dataset.label||"";
    opts.forEach((o,i)=>o.addEventListener("click",()=>{
      if(q.dataset.done)return; q.dataset.done=1; opts.forEach(x=>x.disabled=true);
      const ok=(i===ans); detail.push({q:label,ok:ok});
      if(ok){o.classList.add("correct");fb.textContent="✓ 对了！ Correct";fb.className="fb g";addPoint();}
      else{o.classList.add("wrong");opts[ans].classList.add("correct");fb.textContent="✗ 正确答案已标出 See the green one";fb.className="fb b";}
    }));
  });

  // ---- Hook ----
  document.querySelectorAll(".choose").forEach(box=>{
    const rev = box.parentElement.querySelector(".reveal");
    box.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{
      box.querySelectorAll("button").forEach(x=>x.disabled=true);
      rev.classList.add("show");
      if(b.dataset.c==="1"){b.style.borderColor="#1a7f4b";b.style.background="#e6f6ec";}
    }));
  });

  // ---- Flashcards ----
  document.querySelectorAll(".flip").forEach(f=>f.addEventListener("click",()=>f.classList.toggle("on")));

  // ---- Match（每个 match 区块独立）----
  const shuffle=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
  L.sections.filter(s=>s.type==="match").forEach((s,mi)=>{
    const box=document.querySelectorAll(".match")[mi];
    const L2=box.querySelector('[data-side="L"]'), R=box.querySelector('[data-side="R"]');
    const fb=box.parentElement.querySelector(".mfb"); const total=s.words.length;
    shuffle(s.words).forEach(v=>{const c=document.createElement("button");c.className="chip";c.textContent=v.hz;c.dataset.id=v.hz;L2.appendChild(c);});
    shuffle(s.words).forEach(v=>{const c=document.createElement("button");c.className="chip";c.textContent=v.en;c.dataset.id=v.hz;R.appendChild(c);});
    let selL=null,selR=null,done=0;
    function pick(side,el){
      if(el.classList.contains("done"))return;
      if(side==="L"){selL&&selL.classList.remove("sel");selL=el;}else{selR&&selR.classList.remove("sel");selR=el;}
      el.classList.add("sel");
      if(selL&&selR){
        if(selL.dataset.id===selR.dataset.id){
          [selL,selR].forEach(x=>{x.classList.add("done");x.classList.remove("sel");}); selL=selR=null; done++; addPoint();
          fb.textContent=done===total?"全部配对成功！ All matched! 🎉":`配对成功 ${done}/${total} ✓`; fb.className="fb g";
        }else{
          const a=selL,b=selR; a.classList.add("miss");b.classList.add("miss");
          fb.textContent="再试一次 Try again"; fb.className="fb b";
          setTimeout(()=>{a.classList.remove("miss","sel");b.classList.remove("miss","sel");},400); selL=selR=null;
        }
      }
    }
    [...L2.children].forEach(c=>c.onclick=()=>pick("L",c));
    [...R.children].forEach(c=>c.onclick=()=>pick("R",c));
  });

  // ---- 单个音频播放器（划线词弹卡 / 生词卡 🔊 共用）----
  const _player = new Audio();
  function playAudio(src){ if(!src) return; try{ _player.pause(); _player.src=src; _player.currentTime=0; _player.play().catch(function(){}); }catch(e){} }

  // ---- 划线词弹卡 ----
  (function(){
    if(!Object.keys(WORDS).length) return;
    const pop=document.createElement("div"); pop.className="wpop";
    pop.innerHTML=`<div class="wpop-box"><button class="wpop-x" aria-label="close">×</button><div class="wpop-hz"></div><div class="wpop-py"></div><img class="wpop-img" alt="" style="display:none"><div class="wpop-zh"></div><div class="wpop-en"></div><div class="wpop-note" style="display:none"></div><button class="wpop-au">🔊 读一遍 Listen</button></div>`;
    document.body.appendChild(pop);
    const $hz=pop.querySelector(".wpop-hz"),$py=pop.querySelector(".wpop-py"),$zh=pop.querySelector(".wpop-zh"),$en=pop.querySelector(".wpop-en"),$au=pop.querySelector(".wpop-au"),$img=pop.querySelector(".wpop-img"),$note=pop.querySelector(".wpop-note");
    let curAu="";
    function open(w){ const d=WORDS[w]||{}; $hz.textContent=w; $py.textContent=d.py||""; $zh.textContent=d.zh||""; $en.textContent=d.en||"";
      if(d.img){ $img.src=d.img; $img.style.display=""; } else { $img.style.display="none"; $img.removeAttribute("src"); }
      if(d.note){ $note.innerHTML=d.note; $note.style.display=""; } else { $note.style.display="none"; $note.innerHTML=""; }
      curAu=d.audio||""; $au.style.display=curAu?"":"none"; pop.querySelector(".wpop-box").scrollTop=0; pop.classList.add("show"); if(curAu) playAudio(curAu); }
    function close(){ pop.classList.remove("show"); }
    document.addEventListener("click",function(e){
      const w=e.target.closest(".wd"); if(w){ open(w.dataset.w); return; }
      if(e.target.closest(".wpop-x")||e.target===pop) close();
    });
    $au.addEventListener("click",function(){ playAudio(curAu); });
    document.addEventListener("keydown",function(e){ if(e.key==="Escape") close(); });
  })();

  // ---- 生词卡 🔊（阻止冒泡，避免触发翻面）----
  document.querySelectorAll(".spk").forEach(function(b){ b.addEventListener("click",function(e){ e.stopPropagation(); playAudio(b.dataset.au); }); });

  // ---- 提交成绩 ----
  const _submitBtn = document.getElementById("submitBtn");
  if(_submitBtn) _submitBtn.addEventListener("click",async()=>{
    const fb=document.getElementById("submitFb");
    const who=getIdentity();
    if(!who){fb.textContent="请先在最上面选/填班级和座号 Please set class & seat first";fb.className="fb b";window.scrollTo({top:0,behavior:"smooth"});return;}
    renderId("pick");   // 已存身份 → 顶部收起成「你是 …」一行
    const btn=_submitBtn;btn.disabled=true;fb.textContent="提交中… Submitting…";fb.className="fb";
    const payload={lesson:L.id,category:(L.category||"授课"),class_code:who.cls,seat_no:who.seat,score:score,max_score:maxScore,details:detail};
    try{
      const res=await postResult(payload);
      if(res.ok){fb.textContent="✓ 已提交！得分 "+score+"/"+maxScore+"　Submitted!";fb.className="fb g";btn.textContent="已提交 ✓";}
      else{const t=await res.text();fb.textContent="提交失败 Failed ("+res.status+")："+t.slice(0,140);fb.className="fb b";btn.disabled=false;}
    }catch(e){
      queueResult(payload);
      fb.textContent="📴 离线已保存，联网后自动补交 Saved offline — will submit when back online";fb.className="fb g";btn.textContent="已保存 ✓";
    }
  });

  // 受保护课页（加载了 auth.js、已登录）用本人的登录凭证交：数据库自动在成绩上记「是哪个账号」，
  // 账号 12 月 15 日清除时成绩跟着删（2026-11-23）。公开课页没有 VCEAuth → 照旧匿名交，不记账号。
  async function postResult(p){
    let tok = SUPABASE_KEY;
    try { const A = window.VCEAuth; if(A && A.isLoggedIn()){ const t = await A.getAccessToken(); if(t) tok = t; } } catch(e){}
    return fetch(SUPABASE_URL+"/rest/v1/kongzi_results",{
      method:"POST",
      headers:{"apikey":SUPABASE_KEY,"Authorization":"Bearer "+tok,"Content-Type":"application/json","Prefer":"return=minimal"},
      body:JSON.stringify(p)
    });
  }
  function queueResult(p){const q=JSON.parse(localStorage.getItem("pendingResults")||"[]");q.push(p);localStorage.setItem("pendingResults",JSON.stringify(q));}
  async function flushQueue(){
    let q=JSON.parse(localStorage.getItem("pendingResults")||"[]"); if(!q.length)return;
    const rest=[];
    for(const p of q){ try{ const r=await postResult(p); if(!r.ok) rest.push(p); }catch(e){ rest.push(p); } }
    localStorage.setItem("pendingResults",JSON.stringify(rest));
  }

  // 离线补交 + 注册 Service Worker（离线缓存）
  flushQueue();
  window.addEventListener("online", flushQueue);
  if("serviceWorker" in navigator){ var _hadCtrl=!!navigator.serviceWorker.controller; navigator.serviceWorker.register("../../sw.js").catch(function(){}); var _reloaded=false; navigator.serviceWorker.addEventListener("controllerchange",function(){ if(_reloaded||!_hadCtrl)return; _reloaded=true; location.reload(); }); }
})();
