/* myblog MUJI — js/main.js
   文章数据在 data/posts.json；双击本地打开（file://）时 fetch 会失败，
   此时用下面内嵌的 FALLBACK_POSTS 兜底，页面照常显示。 */
var FALLBACK_POSTS = [{"id": 1, "title": "为什么我喜欢本地直传，不想让文件绕一圈云端", "category": "build", "date": "2026-05-28", "excerpt": "手机里的文件传到电脑，明明就在同一个屋里，却要先上传到很远的服务器再下载回来。我折腾了一个本地直传的小工具，就是为了省掉这一圈。", "tags": ["本地传输", "效率", "自建工具"], "content": "<p>事情很小：手机里存了些照片和文件，想传到电脑上备份。试了几种常见办法，要么要登录账号，要么先上传再下载，明明两台设备就在同一个屋里，文件却要先去很远的地方绕一圈。</p>\n<h2>我想要的其实很简单</h2>\n<p>不注册、不装一堆东西、不压缩画质，手机和电脑连上同一个网络，扫一下或者输一串短码，文件直接从手机到电脑硬盘。就这四件事，多一件我都嫌烦。</p>\n<h2>做完之后的感受</h2>\n<p>自己动手把这个小工具做出来之后，最大的感受不是速度有多快，而是<strong>踏实</strong>：文件走哪条路，我自己清楚；传完就是传完，不用担心它在谁的服务器上还留了一份。</p>\n<blockquote>工具好不好用，不看功能有多少，看它有没有把该省的步骤都省掉。</blockquote>\n<p>后来家里人传文件也开始用它。能被真正用起来，而不是躺在文件夹里吃灰，这大概就是做小工具最开心的事。</p>"}, {"id": 2, "title": "从只会让 AI 写代码，到想把基础补回来", "category": "learn", "date": "2026-05-22", "excerpt": "让 AI 写代码很快，但一出问题就抓瞎。我决定慢下来，从计算机和网络最基础的地方重新学一遍。", "tags": ["编程", "基础", "自学"], "content": "<p>有一段时间，我写代码的方式是：把需求说清楚，让 AI 生成，跑起来，能用就收工。速度确实快，直到某次程序出了一个不大不小的问题，我盯着报错看了半天，连该从哪查都不知道。</p>\n<h2>问题不在工具，在我</h2>\n<p>AI 写得再顺，理解的那部分不能外包。变量为什么这样传、请求为什么会超时、文件为什么读不到——这些问题绕不开基础。工具能替我打字，替不了我判断。</p>\n<h2>我给自己定的笨办法</h2>\n<ul>\n<li>每天留一小段时间，只学基础，不赶进度</li>\n<li>学到一个概念，就动手写个最小的例子验证</li>\n<li>遇到报错先自己查二十分钟，再去问</li>\n</ul>\n<blockquote>学得慢不可怕，可怕的是一直站在别人的理解上盖楼。</blockquote>\n<p>现在进度谈不上快，但再遇到问题时，心里多少有点谱了。这种踏实感，是直接拿到现成代码给不了的。</p>"}, {"id": 3, "title": "把日子过慢一点：我的周末通常这样安排", "category": "life", "date": "2026-05-18", "excerpt": "不赶行程，不打卡。睡到自然醒，做顿简单的饭，出门走走，回来折腾点自己的小项目——这就是我最喜欢的周末。", "tags": ["周末", "生活节奏", "随想"], "content": "<p>以前总觉得周末要安排得满满当当才算没浪费，后来发现，塞太满的周末过完比上班还累。现在我的周末基本没什么计划，只留几件固定想做的事。</p>\n<h2>上午属于睡觉和早饭</h2>\n<p>睡到自然醒，慢慢做一顿简单的早饭，边吃边想今天有没有特别想做的事。没有也行，发会儿呆也是安排。</p>\n<h2>下午出门走走，或者动手做点东西</h2>\n<p>天气好就出门散步，不定目的地，走到哪算哪。天气不好就窝在家里，继续捣鼓那些做到一半的小项目，或者给鱼缸换换水、擦擦缸壁。</p>\n<blockquote>休息不是把时间填满，是把节奏放下来。</blockquote>\n<p>这样的周末看起来什么都没干成，但每次过完，人都像充过电一样。我慢慢接受了：不是每个周末都要有成果，安安静静过完，也很好。</p>"}, {"id": 4, "title": "几十块钱的小车项目，快乐不在贵", "category": "build", "date": "2026-05-12", "excerpt": "一块开发板、一个小舵机、两个电机，拼出一辆能用手机控制的小车。零件都不贵，但焊第一根线时的紧张和跑起来那一刻的开心，很贵。", "tags": ["DIY", "硬件", "动手"], "content": "<p>一直想试试把软件和硬件连起来，于是挑了个最入门的项目：做一辆能遥控的小车。开发板、舵机、电机、轮子、电池，零零散散加起来也就几十块钱。</p>\n<h2>最难的不是写代码，是焊线</h2>\n<p>代码部分有现成的思路可以参考，真正上手才发现，焊线才是考验。手抖、虚焊、线接反，轮子第一次通电时只往一个方向转，我对着接线图查了半天，才发现是两根线接反了。</p>\n<h2>跑起来那一刻</h2>\n<p>手机连上小车自己开的热点，打开控制页面，按下前进——它真的动了。虽然转向有点飘，走线也不直，但那种「我写的东西在现实里动起来了」的感觉，和在屏幕上看到输出完全不一样。</p>\n<blockquote>便宜的零件也能带来很实在的成就感，前提是你真的动手把它做完。</blockquote>\n<p>下一步想给它加个简单的避障。慢慢来，反正快乐不在贵，在折腾的过程里。</p>"}, {"id": 5, "title": "网络这件事，我是从一次次连不上开始懂的", "category": "learn", "date": "2026-05-08", "excerpt": "以前网络出问题只会重启。现在我学会了先分清是设备、局域网还是外面的问题——排障的思路，其实就是学网络最快的路。", "tags": ["网络", "排障", "经验"], "content": "<p>说来惭愧，我对网络的理解，基本都是被「连不上」逼出来的。某个应用突然打不开、某个服务一直转圈，每一次折腾半天修好，都能顺带搞懂一点新东西。</p>\n<h2>先分层，再动手</h2>\n<p>现在遇到问题，我不再上来就改设置，而是先问三句：是只有这台设备不行，还是全家都不行？是只有一个应用不行，还是全都 不行？换个网络环境，还行不行？</p>\n<ul>\n<li>只有一台设备不行，多半是这台设备自己的设置</li>\n<li>只有一个应用不行，多半和它走的线路有关</li>\n<li>换个环境就好了，说明问题不在应用本身</li>\n</ul>\n<h2>一次只改一处</h2>\n<p>这是我吃过亏才学会的：排障时一次只改一个设置，改完就测。一次改三处，就算好了，你也不知道是哪一处起的作用，下次还会再栽一遍。</p>\n<blockquote>排障的本质不是运气，是缩小范围。</blockquote>\n<p>把每次折腾的结论记下来，慢慢就攒出了一套自己的排查顺序。这大概就是「从用网络到懂一点网络」的开始。</p>"}, {"id": 6, "title": "养一缸水，学会等", "category": "life", "date": "2026-04-30", "excerpt": "鱼缸教会我的事：水要慢慢养，藻要慢慢清，很多事急不得。每天看几分钟游来游去，心就静下来了。", "tags": ["鱼缸", "耐心", "日常"], "content": "<p>家里有一口不大的鱼缸，几条小鱼，一些帮着清理残渣的小家伙。养的时间不长，却意外地成了我每天最放松的几分钟。</p>\n<h2>新手最容易犯的错：太勤快</h2>\n<p>刚开始总想动手：今天换点水，明天洗洗过滤，后天觉得藻多了又想彻底清理。后来才明白，鱼缸是个小生态，最怕折腾。水质稳定，比什么都重要。</p>\n<h2>绿藻来了，我没再慌</h2>\n<p>缸壁长绿藻那阵子，我差点把整缸翻掉。查了才知道，适量的藻说明光照和营养有点过剩，减一点光、少喂一点、让小家伙们慢慢啃，比下药和大换水都管用。果然，几周后自己就平衡了。</p>\n<blockquote>有些问题不是解决掉的，是等它自己平衡过来的。</blockquote>\n<p>现在每天喂食的时候看它们一会儿，什么都不想。这口缸没教我什么大道理，只提醒我一件小事：慢，不等于没在变好。</p>"}, {"id": 7, "title": "我的文件整理原则：找得到，比存得多重要", "category": "build", "date": "2026-04-22", "excerpt": "硬盘里存了多少东西不重要，重要的是要用的时候能不能在半分钟内找到。分享我现在用的笨办法：少分层、好命名、定期清。", "tags": ["文件管理", "整理", "效率"], "content": "<p>以前我的文件是这样的：桌面一层、下载文件夹一层、各种「新建文件夹」和「最终版2」。存的时候随手一放，找的时候翻天覆地。</p>\n<h2>现在只守三条规矩</h2>\n<ul>\n<li><strong>层级不超过三层</strong>：再深，找的时候一定会烦</li>\n<li><strong>名字带上日期和主题</strong>：比如「2026-04 学习笔记」，一眼知道是什么</li>\n<li><strong>临时文件单独放</strong>：定期整个清掉，不心疼</li>\n</ul>\n<h2>工具只解决一半问题</h2>\n<p>搜索工具再强，也救不了乱命名。真正让效率变高的，不是换了什么软件，而是存文件那一瞬间多花了三秒钟想一想：以后我会用什么词找它？</p>\n<blockquote>整理的核心不是收纳，是给未来的自己留路标。</blockquote>\n<p>这套办法谈不上高级，但坚持下来之后，我再没出现过「我明明存过，怎么找不到了」的情况。</p>"}, {"id": 8, "title": "学一样东西，我现在只问三个问题", "category": "learn", "date": "2026-04-15", "excerpt": "它解决什么问题？我能不能先做出一个最小版本？卡住了我去哪查？想清楚这三件事，再难的东西都能先上路。", "tags": ["学习方法", "自学", "复盘"], "content": "<p>以前学新东西，我的习惯是先找一套完整教程，从第一页老老实实看到最后。结果常常是看到第三章就搁置了，合上书，什么都没留下。</p>\n<h2>现在先问三个问题</h2>\n<ol>\n<li><strong>它解决什么问题？</strong>不知道用途的概念，背下来也会很快忘</li>\n<li><strong>最小版本是什么样？</strong>先做出一个能跑的最小例子，再往上加</li>\n<li><strong>卡住了去哪查？</strong>提前知道该翻文档还是搜报错，能省很多焦虑</li>\n</ol>\n<h2>学完要留个痕迹</h2>\n<p>每次学完，我会用自己的话把关键点写下来，哪怕只有三行。写不出来的地方，就是没真懂的地方——这个检验方法，比做十道选择题都准。</p>\n<blockquote>自学的分水岭，不在于看了多少，而在于能不能用自己的话讲出来。</blockquote>\n<p>这个博客里的学习笔记，大多就是这样攒下来的。写给别人看是顺便，主要是写给下次卡住的自己。</p>"}, {"id": 9, "title": "少刷一点手机，多留一点空白", "category": "life", "date": "2026-04-08", "excerpt": "有段时间每天盯着屏幕十几个小时，眼睛累，脑子更累。试着给自己留一些不刷手机的时间后，发现无聊原来没那么可怕。", "tags": ["手机", "注意力", "日常"], "content": "<p>有一次无意中看了一眼屏幕使用时间，被那个数字吓了一跳。一天里那么多个小时，不知不觉就滑过去了，滑完却想不起来到底看了些什么。</p>\n<h2>我没有戒手机，只是换了几个习惯</h2>\n<ul>\n<li>吃饭时手机扣着放，不边吃边刷</li>\n<li>睡前最后一小时，把手机放到够不着的地方</li>\n<li>想刷的时候先问自己：我是想看什么，还是只是手闲</li>\n</ul>\n<h2>空白时间里冒出来的东西</h2>\n<p>神奇的是，不刷手机的那些时间并没有想象中难熬。发呆的时候，反而会想起一些搁置很久的点子：想做的小工具、想学的东西、想写下来的事。这个博客的好几篇文章，都是在那种空白里想出来的。</p>\n<blockquote>注意力放在哪，日子就长成什么样。</blockquote>\n<p>我做不到完全自律，偶尔还是会刷过头。但至少现在，我知道那种被推着走的感觉长什么样，也能在发现的时候停下来。</p>"}, {"id": 10, "title": "我给自己做的小工具，都是为了省一步", "category": "build", "date": "2026-04-01", "excerpt": "本地传文件、整理下载文件夹、把常用操作合成一个按钮……这些小工具没一个能拿出去卖，但每一个都真实地省了我的时间。", "tags": ["自建工具", "效率", "动手"], "content": "<p>盘点了一下，我给自己做的小工具都有一个共同点：都小得不像话。没有一个功能超过三项，但每一个都对应着一个我反复遇到的麻烦。</p>\n<h2>判断值不值得做的标准</h2>\n<p>很简单：一件烦心事，如果每周都要手动重复三遍以上，就值得花点时间把它自动化。哪怕工具本身要写半天——因为它会在之后的每一次使用里慢慢把时间赚回来。</p>\n<h2>做小工具的意外收获</h2>\n<p>工具本身省的时间其实有限，更大的收获在过程里：为了做本地传文件的工具，我搞懂了局域网和端口；为了自动整理文件，我把脚本的基础补上了。</p>\n<blockquote>需求是最好的老师，自己给自己布置的作业，做起来最有劲。</blockquote>\n<p>所以我一直觉得，学编程最好的练习不是刷题，而是盯着自己的生活看：还有哪一步，是在白白重复？</p>"}, {"id": 11, "title": "把博客当成给自己的备忘录", "category": "learn", "date": "2026-03-25", "excerpt": "这个小站没什么流量，我也不太在意。它最大的用处，是在我下次遇到同样问题的时候，能搜到自己写过的答案。", "tags": ["博客", "写作", "复盘"], "content": "<p>说实话，这个博客写了这么久，看的人一直不多。但我还是在写，因为它对我最实际的用处，从来不是被多少人看到。</p>\n<h2>写下来，才发现自己没真懂</h2>\n<p>很多东西当时觉得「差不多明白了」，一动笔就卡住：这一步为什么这样？那个结论的前提是什么？写作是最诚实的检验，它不接受含糊。</p>\n<h2>未来的自己是第一读者</h2>\n<p>排障的步骤、踩过的坑、试错的结论，我都尽量写清楚背景再存下来。几个月后再遇到同样的问题，翻出自己写的记录，三分钟解决——这种时刻，写博客的回报就到账了。</p>\n<blockquote>记录不是为了纪念，是为了下次不用从头再来。</blockquote>\n<p>当然，如果偶尔有人路过，看完觉得有点用，那就算是额外的惊喜了。</p>"}, {"id": 12, "title": "写在重新开始之前：这个小站想记些什么", "category": "life", "date": "2026-03-18", "excerpt": "重新整理这个小站的时候想了想，它到底要记什么。答案很朴素：记我做过的东西、学到的东西，和普通日子里的小事。", "tags": ["重新开始", "随想", "写作"], "content": "<p>这是这个小站的第一篇文章。动手写之前，我先问了自己一个问题：这里到底要记些什么？</p>\n<h2>三类东西</h2>\n<ul>\n<li><strong>折腾记录</strong>：做过的、改过的、踩过坑的，记过程也记结论</li>\n<li><strong>学习笔记</strong>：把学到的东西用自己的话重说一遍</li>\n<li><strong>日常随想</strong>：普通日子里的小观察，不必有什么大道理</li>\n</ul>\n<h2>不给自己定 KPI</h2>\n<p>不追求日更，不追求篇篇都有用。想写就写，写完就放着。这个小站的节奏，就跟我过日子一样：慢一点，但别停。</p>\n<blockquote>开始不需要理由，先写下第一篇，后面的自然会来。</blockquote>\n<p>就从这里开始吧。</p>"}];
var CAT_LABELS = { build: "折腾记录", learn: "学习笔记", life: "日常随想" };
var PHRASES = [
  "一个喜欢动手折腾的人，慢慢学，慢慢记。",
  "不追热点，只记对自己有用的东西。",
  "能本地解决的，就不绕远路。",
  "基础不牢的时候，就回去补。",
  "日子不用很满，留一点空白。",
  "写下来，是为了下次不用重新想。"
];

function plainText(html){
  var d = document.createElement("div"); d.innerHTML = html; return d.textContent || "";
}
function readMinutes(post){
  var n = plainText(post.content).replace(/\s/g,"").length;
  return Math.max(1, Math.ceil(n / 350));
}
function esc(s){
  return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
}


function initWithPosts(posts) {
  var POSTS = posts;
POSTS.sort(function(a,b){ return a.date < b.date ? 1 : -1; });

function plainText(html){
  var d = document.createElement("div"); d.innerHTML = html; return d.textContent || "";
}
function readMinutes(post){
  var n = plainText(post.content).replace(/\s/g,"").length;
  return Math.max(1, Math.ceil(n / 350));
}
function esc(s){
  return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
}

/* date line */
(function(){
  var d = new Date();
  function p(n){ return (n<10?"0":"")+n; }
  document.getElementById("todayLine").textContent = d.getFullYear()+"."+p(d.getMonth()+1)+"."+p(d.getDate());
  document.getElementById("year").textContent = d.getFullYear();
})();

/* typewriter */
(function(){
  var el = document.getElementById("typewriter");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches){ el.textContent = PHRASES[0]; return; }
  var pi=0, ci=0, del=false;
  function loop(){
    var cur = PHRASES[pi];
    ci += del ? -1 : 1;
    el.textContent = cur.substring(0, ci);
    var wait = del ? 30 : 75;
    if (!del && ci === cur.length){ wait = 2400; del = true; }
    else if (del && ci === 0){ del = false; pi = (pi+1)%PHRASES.length; wait = 450; }
    setTimeout(loop, wait);
  }
  loop();
})();

/* featured hang tag */
var featured = POSTS[0];
(function(){
  var el = document.getElementById("featuredTag");
  el.innerHTML =
    '<div class="hangtag-main">' +
      '<div class="hangtag-date">' + esc(featured.date.replace(/-/g,".")) + '</div>' +
      '<h3 class="hangtag-title">' + esc(featured.title) + '</h3>' +
      '<p class="hangtag-excerpt">' + esc(featured.excerpt) + '</p>' +
      '<div class="hangtag-tags">' + featured.tags.map(function(t){return "#"+esc(t);}).join("　") + '</div>' +
    '</div>' +
    '<div class="hangtag-stub"><div><div class="stub-label">阅读约</div>' +
    '<span class="price-num">' + readMinutes(featured) + '</span><span class="price-unit">分钟</span></div></div>';
  el.addEventListener("click", function(){ openPost(featured.id); });
  el.addEventListener("keydown", function(e){ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); openPost(featured.id); } });
})();

/* dimension ticks : one per post, height from text length */
(function(){
  var box = document.getElementById("dimTicks");
  var lens = POSTS.map(function(p){ return plainText(p.content).length; });
  var max = Math.max.apply(null, lens), min = Math.min.apply(null, lens);
  var html = "";
  POSTS.slice().reverse().forEach(function(p, i){
    var L = lens[POSTS.length-1-i];
    var h = 14 + Math.round(28 * (L-min) / Math.max(1,(max-min)));
    html += '<span class="dim-tick" style="height:'+h+'px;animation-delay:'+(i*45)+'ms"></span>';
  });
  box.innerHTML = html;
})();

/* barcode bars */
function drawBarcode(id, seed){
  var el = document.getElementById(id); if(!el) return;
  var widths = [2,1,3,1,1,2,1,4,1,1,2,3,1,2,1,1,3,2,1,1,2,1,4,1,2,1,1,3,1,2];
  var html = "", x = seed;
  for (var i=0;i<widths.length;i++){
    x = (x*7+3) % 5;
    html += '<i style="width:'+widths[i]+'px;margin-right:'+(1+x%3)+'px"></i>';
  }
  el.innerHTML = html;
}
drawBarcode("barcode1", 3);
drawBarcode("barcode2", 8);

/* kraft fibers */
(function(){
  var box = document.getElementById("kraftFibers");
  var html = "";
  for (var i=0;i<26;i++){
    var dark = i < 19;
    var w = 6 + (i*7)%10, top = (i*37)%96, left = (i*53)%97, rot = (i*29)%50-25;
    html += '<span class="fiber" style="width:'+w+'px;top:'+top+'%;left:'+left+'%;transform:rotate('+rot+'deg);background:'+(dark?'rgba(58,57,54,0.10)':'rgba(255,255,255,0.05)')+'"></span>';
  }
  box.innerHTML = html;
})();

/* ---------- list rendering / filter / search ---------- */
var state = { cat: "all", tag: null, q: "" };

function filteredPosts(){
  return POSTS.filter(function(p){
    if (state.cat !== "all" && p.category !== state.cat) return false;
    if (state.tag && p.tags.indexOf(state.tag) === -1) return false;
    if (state.q){
      var q = state.q.toLowerCase();
      var hay = (p.title + " " + p.excerpt + " " + p.tags.join(" ") + " " + plainText(p.content)).toLowerCase();
      if (hay.indexOf(q) === -1) return false;
    }
    return true;
  });
}

function renderTable(){
  var list = filteredPosts();
  var box = document.getElementById("postTable");
  document.getElementById("resultCount").textContent = "共 " + list.length + " 篇";
  if (!list.length){
    box.innerHTML = '<p class="empty-note">没有找到符合条件的文章。换个关键词，或清除筛选再看看。</p>';
    return;
  }
  box.innerHTML = list.map(function(p, idx){
    var no = POSTS.indexOf(p) + 1;
    var tags = p.tags.map(function(t){
      return '<button type="button" class="tag-btn" data-tag="'+esc(t)+'">#'+esc(t)+'</button>';
    }).join("");
    return '<div class="post-row" style="animation-delay:'+(idx*55)+'ms" data-id="'+p.id+'" role="button" tabindex="0">' +
      '<span class="post-no">'+(no<10?"0":"")+no+'</span>' +
      '<span><span class="post-title">'+esc(p.title)+'</span>' +
      '<span class="post-excerpt">'+esc(p.excerpt)+'</span>' +
      '<span class="post-tags">'+tags+'</span></span>' +
      '<span class="post-side"><span class="post-date">'+esc(p.date.replace(/-/g,"."))+'</span>' +
      '<span class="post-cat">'+esc(CAT_LABELS[p.category]||p.category)+'</span></span></div>';
  }).join("");
}
document.getElementById("postTable").addEventListener("click", function(e){
  var tagBtn = e.target.closest(".tag-btn");
  if (tagBtn){ e.stopPropagation(); setTag(tagBtn.getAttribute("data-tag")); return; }
  var row = e.target.closest(".post-row");
  if (row) openPost(parseInt(row.getAttribute("data-id"),10));
});
document.getElementById("postTable").addEventListener("keydown", function(e){
  if (e.key !== "Enter") return;
  var row = e.target.closest(".post-row");
  if (row && !e.target.closest(".tag-btn")) openPost(parseInt(row.getAttribute("data-id"),10));
});

function setCat(cat){
  state.cat = cat;
  var btns = document.querySelectorAll("#filterRow .filter-btn");
  for (var i=0;i<btns.length;i++){
    btns[i].setAttribute("aria-pressed", btns[i].getAttribute("data-cat")===cat ? "true" : "false");
  }
  renderTable();
}
document.getElementById("filterRow").addEventListener("click", function(e){
  var b = e.target.closest(".filter-btn"); if(b) setCat(b.getAttribute("data-cat"));
});
document.getElementById("catTable").addEventListener("click", function(e){
  var b = e.target.closest(".mini-row"); if(!b) return;
  setCat(b.getAttribute("data-cat"));
  document.getElementById("filterRow").scrollIntoView({behavior:"smooth", block:"start"});
});

function setTag(tag){
  state.tag = tag;
  var line = document.getElementById("activeTagLine");
  if (tag){
    document.getElementById("activeTagName").textContent = "#" + tag;
    line.classList.add("show");
  } else line.classList.remove("show");
  renderTable();
}
document.getElementById("clearTagBtn").addEventListener("click", function(){ setTag(null); });

var searchInput = document.getElementById("searchInput");
searchInput.addEventListener("input", function(){ state.q = searchInput.value.trim(); renderTable(); });
document.addEventListener("keydown", function(e){
  if ((e.ctrlKey||e.metaKey) && e.key.toLowerCase()==="k"){ e.preventDefault(); searchInput.focus(); searchInput.scrollIntoView({behavior:"smooth",block:"center"}); }
  if (e.key === "Escape") closePost();
});

/* tag cloud */
(function(){
  var counts = {};
  POSTS.forEach(function(p){ p.tags.forEach(function(t){ counts[t]=(counts[t]||0)+1; }); });
  var tags = Object.keys(counts).sort(function(a,b){ return counts[b]-counts[a] || a.localeCompare(b,"zh"); });
  document.getElementById("tagCloud").innerHTML = tags.map(function(t){
    return '<button type="button" class="tag-btn" data-tag="'+esc(t)+'">#'+esc(t)+' ('+counts[t]+')</button>';
  }).join("");
  document.getElementById("tagCloud").addEventListener("click", function(e){
    var b = e.target.closest(".tag-btn"); if(!b) return;
    setTag(b.getAttribute("data-tag"));
    document.getElementById("filterRow").scrollIntoView({behavior:"smooth", block:"start"});
  });
})();

/* ---------- article view ---------- */
var currentId = null;
function openPost(id){
  var idx = -1;
  for (var i=0;i<POSTS.length;i++) if (POSTS[i].id===id) idx=i;
  if (idx<0) return;
  var p = POSTS[idx]; currentId = id;
  document.getElementById("artTitle").textContent = p.title;
  document.getElementById("artCat").textContent = CAT_LABELS[p.category] || p.category;
  document.getElementById("artDate").textContent = p.date.replace(/-/g,".");
  document.getElementById("artTags").innerHTML = p.tags.map(function(t){
    return '<button type="button" class="tag-btn" data-tag="'+esc(t)+'">#'+esc(t)+'</button>';
  }).join("");
  document.getElementById("artBody").innerHTML = p.content;
  document.getElementById("artMinutes").textContent = readMinutes(p);
  var prev = POSTS[idx-1], next = POSTS[idx+1];
  var prevBtn = document.getElementById("prevBtn"), nextBtn = document.getElementById("nextBtn");
  prevBtn.disabled = !prev; nextBtn.disabled = !next;
  document.getElementById("prevTitle").textContent = prev ? prev.title : "没有了";
  document.getElementById("nextTitle").textContent = next ? next.title : "没有了";
  prevBtn.onclick = prev ? function(){ openPost(prev.id); } : null;
  nextBtn.onclick = next ? function(){ openPost(next.id); } : null;
  var v = document.getElementById("articleView");
  v.classList.add("open"); v.scrollTop = 0;
  var barEl = document.getElementById("readProgressBar"); if (barEl) barEl.style.width = "0%";
  document.body.style.overflow = "hidden";
}
function closePost(){
  var v = document.getElementById("articleView");
  if (!v.classList.contains("open")) return;
  v.classList.remove("open");
  document.body.style.overflow = "";
}
document.getElementById("backBtn").addEventListener("click", closePost);
document.getElementById("artTags").addEventListener("click", function(e){
  var b = e.target.closest(".tag-btn"); if(!b) return;
  closePost(); setTag(b.getAttribute("data-tag"));
  document.getElementById("filterRow").scrollIntoView({behavior:"smooth", block:"start"});
});

renderTable();

/* ---------- scroll reveal : quiet fade-up on enter ---------- */
(function(){
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var targets = [];
  function add(sel, delayCls){
    var nodes = document.querySelectorAll(sel);
    for (var i=0;i<nodes.length;i++){ nodes[i].classList.add("reveal"); if(delayCls) nodes[i].classList.add(delayCls); targets.push(nodes[i]); }
  }
  add(".sec-head");
  add(".dimension");
  add("#about");
  add(".horizon");
  if (reduce || !("IntersectionObserver" in window)){
    targets.forEach(function(el){ el.classList.add("is-visible"); });
    var hz = document.querySelector(".horizon"); if(hz) hz.classList.add("is-visible");
    return;
  }
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if (en.isIntersecting){ en.target.classList.add("is-visible"); io.unobserve(en.target); }
    });
  }, { threshold: 0.01, rootMargin: "0px 0px 320px 0px" });
  targets.forEach(function(el){ io.observe(el); });
})();

/* ---------- article reading progress ---------- */
(function(){
  var view = document.getElementById("articleView");
  var bar = document.getElementById("readProgressBar");
  if (!view || !bar) return;
  view.addEventListener("scroll", function(){
    var max = view.scrollHeight - view.clientHeight;
    var pct = max > 0 ? Math.min(100, Math.max(0, view.scrollTop / max * 100)) : 0;
    bar.style.width = pct + "%";
  }, { passive: true });
})();

/* subtle parallax on kraft fibers — moves 6px max, paper stays calm */
(function(){
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var kraft = document.getElementById("about");
  var fibers = document.getElementById("kraftFibers");
  if (!kraft || !fibers) return;
  var ticking = false;
  window.addEventListener("scroll", function(){
    if (ticking) return; ticking = true;
    requestAnimationFrame(function(){
      var r = kraft.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0){
        var p = (window.innerHeight - r.top) / (window.innerHeight + r.height);
        fibers.style.transform = "translateY(" + ((p - 0.5) * 8).toFixed(1) + "px)";
      }
      ticking = false;
    });
  }, { passive: true });
})();

}

fetch('data/posts.json')
  .then(function (r) { return r.ok ? r.json() : Promise.reject(new Error('HTTP ' + r.status)); })
  .then(function (data) {
    if (Array.isArray(data) && data.length) initWithPosts(data);
    else initWithPosts(FALLBACK_POSTS);
  })
  .catch(function () { initWithPosts(FALLBACK_POSTS); });
