window.SITE_CONFIG = {
  ownerName: "学习者",
  siteName: "拾章",
};

window.LEARNING_RECORDS = [
  {
    lesson: 1,
    course: "人工智能应用课",
    status: "已完成",
    title: "初认识人工智能",
    summary: "从基本概念出发，认识人工智能能做什么、如何工作，以及它在真实任务中的能力和边界。",
    gain: "先理解问题，再选择 AI 工具；把人工智能看作协作伙伴，而不是替自己思考的答案机器。",
    points: ["人工智能基本概念", "常见应用场景", "能力与使用边界"],
    color: "coral",
    icon: "AI",
  },
  {
    lesson: 2,
    course: "人工智能应用课",
    status: "已完成",
    title: "利用 Codex 接入 DeepSeek，辅助编写网站程序",
    summary: "把需求拆解、模型能力与代码实现连接起来，体验 AI 辅助完成网站程序从想法到页面的过程。",
    gain: "学会把目标描述成清晰任务，通过 Codex 修改代码、接入 DeepSeek，并逐步检查运行结果。",
    points: ["需求拆解", "Codex 协作编程", "DeepSeek 接入"],
    color: "green",
    icon: "⌘",
  },
  {
    lesson: 3,
    course: "人工智能应用课",
    status: "已完成",
    title: "学习 GitHub",
    summary: "认识代码托管与版本管理的基本流程，理解仓库、提交和 GitHub Pages 如何协作完成发布。",
    gain: "完成仓库创建、文件上传和 Pages 部署，知道网站代码如何从本地走向公开访问。",
    points: ["仓库与提交", "版本管理", "GitHub Pages"],
    color: "blue",
    icon: "GH",
  },
];

window.NOTES = [
  {
    id: "js-event-loop",
    title: "把 JavaScript 事件循环讲给未来的自己",
    summary: "从调用栈、宏任务和微任务出发，理解浏览器为什么这样安排代码的执行顺序。",
    category: "前端",
    tags: ["JavaScript", "异步", "浏览器"],
    date: "2026-12-06",
    updated: "2026-12-06",
    readTime: 12,
    progress: 72,
    featured: true,
    icon: "⌁",
    accent: "coral",
    body: `
      <p class="lead">理解事件循环，不是背下“先微任务后宏任务”这句话，而是回答一个问题：浏览器只有一个主线程，它如何让页面看起来同时在处理很多事？</p>
      <h2 id="mental-model">先建立一个心智模型</h2>
      <p>JavaScript 的执行环境像一张工作台。工作台上一次只能处理一件事，这张工作台就是<strong>调用栈</strong>。当同步代码全部执行完，调用栈变空，运行时才会从旁边的事件队列里取下一件事。</p>
      <div class="article-callout">
        <span>一句话版本</span>
        <p>事件循环就是运行时不断检查“调用栈是否为空”，再按规则把任务放上工作台的过程。</p>
      </div>
      <h2 id="tasks-and-microtasks">宏任务与微任务</h2>
      <p>宏任务包括 script、定时器回调、事件回调和网络回调。每个宏任务执行结束后，运行时会先清空微任务队列，然后才考虑下一个宏任务。</p>
      <pre><code>console.log("A");

setTimeout(() => console.log("B"), 0);

Promise.resolve().then(() => console.log("C"));

console.log("D");</code></pre>
      <p>输出顺序是 A、D、C、B。同步代码最先执行；Promise 回调进入微任务队列；计时器回调进入宏任务队列。</p>
      <h2 id="rendering">渲染发生在什么时候</h2>
      <p>浏览器通常会在一个宏任务及其微任务清空之后，才有机会更新样式、计算布局并绘制页面。因此，一个不会结束的微任务会阻止渲染，一个耗时很长的同步任务也会让页面“卡住”。</p>
      <div class="article-note-grid">
        <div><strong>宏任务</strong><span>定时器、DOM 事件、网络回调</span></div>
        <div><strong>微任务</strong><span>Promise.then、queueMicrotask、MutationObserver</span></div>
      </div>
      <h2 id="practice">用一道题检查理解</h2>
      <p>不要急着运行代码。先标出同步代码、微任务与宏任务，再写出事件循环每一轮做了什么。能解释执行顺序，比记住答案重要。</p>
      <blockquote>学习运行机制的价值，是让我们在遇到真实性能问题时，知道应该观察哪个环节。</blockquote>
      <h2 id="summary">我的小结</h2>
      <p>事件循环的核心规则可以整理为：执行同步代码 → 清空微任务 → 必要时渲染 → 取出下一个宏任务。以后看到异步代码，我会先画出这三层结构，而不是直接猜输出顺序。</p>
    `,
  },
  {
    id: "css-grid",
    title: "CSS Grid：用网格重新理解布局",
    summary: "从轨道、网格线与区域命名入手，整理一份可以直接用于项目的响应式布局清单。",
    category: "前端",
    tags: ["CSS", "布局", "响应式"],
    date: "2026-12-05",
    updated: "2026-12-05",
    readTime: 9,
    progress: 100,
    featured: true,
    icon: "▦",
    accent: "green",
    body: `
      <p class="lead">Flexbox 擅长处理一维排列，Grid 则把二维关系直接写进布局。真正掌握 Grid 的关键，是同时理解轨道和网格线。</p>
      <h2 id="tracks">轨道定义空间的骨架</h2>
      <p><code>grid-template-columns</code> 和 <code>grid-template-rows</code> 负责定义行列轨道。固定列适合明确的桌面布局，而 <code>minmax()</code> 与 <code>repeat()</code> 可以在不同屏幕宽度之间保持内容弹性。</p>
      <pre><code>.notes {
  display: grid;
  grid-template-columns:
    repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.25rem;
}</code></pre>
      <h2 id="areas">网格区域表达能力</h2>
      <p>当页面结构稳定时，<code>grid-template-areas</code> 能把布局关系直接画在 CSS 中。它不只是少写几行定位，更重要的是让后来的维护者一眼看懂空间结构。</p>
      <div class="article-callout"><span>实践建议</span><p>先在纸上画结构，再决定 Grid 和 Flex 的分工，不要为了“用上 Grid”而使用它。</p></div>
      <h2 id="responsive">响应式不是另写一套</h2>
      <p>优先使用 <code>auto-fit</code>、<code>minmax</code> 和内容驱动的最小宽度，让布局自己适应空间。媒体查询只处理真正需要改变信息结构的地方。</p>
      <blockquote>好的布局不是每个宽度都写一遍，而是让内容在约束中自然找到位置。</blockquote>
    `,
  },
  {
    id: "database-index",
    title: "从 B+ 树到索引：数据库为什么能这么快",
    summary: "用页、树高和顺序扫描三个视角，理解数据库索引真正解决的问题。",
    category: "后端",
    tags: ["数据库", "MySQL", "数据结构"],
    date: "2026-12-03",
    updated: "2026-12-04",
    readTime: 15,
    progress: 45,
    featured: true,
    icon: "⌘",
    accent: "blue",
    body: `
      <p class="lead">索引的价值并不是把数据“放得更整齐”，而是减少查找过程中需要访问的数据页数量。</p>
      <h2 id="page">磁盘按页读取</h2>
      <p>数据库从磁盘读取数据时，通常以页为单位。一次查找的成本，更多取决于读取了多少页，而不是比较了多少个值。树形索引通过分层缩小范围，让每次读取都更接近目标。</p>
      <h2 id="b-plus-tree">B+ 树适合做什么</h2>
      <p>B+ 树的非叶子节点只保存键和子节点指针，能在有限空间里放下更多分支；叶子节点按键有序连接，方便范围查询。它的设计目标与数据库读页模式高度一致。</p>
      <div class="article-callout"><span>延伸思考</span><p>为什么 MySQL 的 InnoDB 选择 B+ 树，而不是更“教科书式”的二叉搜索树？</p></div>
      <h2 id="tradeoffs">索引也有成本</h2>
      <p>联合索引要遵守最左前缀原则，索引列越多，写入维护成本越高。覆盖索引可以减少回表，但会占用更多空间。设计索引必须回到真实查询。</p>
      <blockquote>索引设计从慢查询开始，不从“能给哪些列加索引”开始。</blockquote>
    `,
  },
  {
    id: "dynamic-programming",
    title: "动态规划：从暴力搜索到状态转移",
    summary: "不背模板，用“重叠子问题”和“状态定义”重新梳理动态规划的思路。",
    category: "算法",
    tags: ["算法", "动态规划", "面试"],
    date: "2026-11-29",
    updated: "2026-12-02",
    readTime: 18,
    progress: 32,
    featured: false,
    icon: "∴",
    accent: "gold",
    body: `
      <p class="lead">动态规划最难的部分不是写递推式，而是判断问题是否存在可复用的子结构，并准确描述状态。</p>
      <h2 id="overlap">从重复计算开始</h2>
      <p>暴力搜索会重复计算相同的子问题。动态规划先接受这种重复，再加入一张记录表，让每个状态只被计算一次。</p>
      <h2 id="state">状态是一句完整的话</h2>
      <p>不要只写 <code>dp[i]</code>。试着用自然语言说明它：<strong>dp[i] 表示处理到第 i 个位置时，能够得到的最大收益</strong>。状态含义越准确，转移方程越容易推导。</p>
      <pre><code>dp[i] = max(
  dp[i - 1],
  dp[i - 2] + value[i]
)</code></pre>
      <h2 id="checklist">我的解题清单</h2>
      <p>先写暴力递归，再找重复状态；明确初始值与边界；判断计算顺序；最后考虑是否压缩空间。</p>
      <blockquote>动态规划不是一种“套路”，而是一种把重复劳动变成记忆的能力。</blockquote>
    `,
  },
  {
    id: "https-journey",
    title: "一次 HTTPS 请求的完整旅程",
    summary: "从 DNS、TCP、TLS 到响应返回，把散落的网络知识串成一条完整路径。",
    category: "计算机基础",
    tags: ["网络", "HTTPS", "TLS"],
    date: "2026-11-26",
    updated: "2026-11-30",
    readTime: 14,
    progress: 100,
    featured: false,
    icon: "↝",
    accent: "purple",
    body: `
      <p class="lead">理解一次网页请求，最好的方式不是背协议分层，而是跟着一个数据包走完全程。</p>
      <h2 id="dns">第一站：找到 IP</h2>
      <p>浏览器先检查本地缓存，再通过递归解析器逐级查询 DNS。最终拿到的 IP 地址才是后续建立连接的目的地。</p>
      <h2 id="tcp-tls">第二站：建立可信连接</h2>
      <p>TCP 三次握手确认双方能够收发数据。随后 TLS 握手验证服务器身份、协商密钥，并把之后的通信内容加密。</p>
      <div class="article-callout"><span>容易混淆</span><p>HTTP 是应用层协议，HTTPS 不是另一种应用层协议，而是在 HTTP 与传输层之间增加了 TLS 保护。</p></div>
      <h2 id="http">第三站：发送与响应</h2>
      <p>浏览器发送请求行、请求头和请求体。服务器处理请求后返回状态码、响应头和响应体。浏览器再解析 HTML，继续请求 CSS、JavaScript 和图片。</p>
      <blockquote>网络知识不是协议清单，而是一条从域名到像素的传递链。</blockquote>
    `,
  },
  {
    id: "react-state",
    title: "React 状态管理：先理解问题，再选择工具",
    summary: "区分本地状态、共享状态和服务器状态，避免把 Redux 当成所有问题的答案。",
    category: "前端",
    tags: ["React", "状态管理", "工程化"],
    date: "2026-11-22",
    updated: "2026-11-27",
    readTime: 11,
    progress: 58,
    featured: false,
    icon: "◈",
    accent: "coral",
    body: `
      <p class="lead">状态管理工具不是在管理“数据”，而是在管理数据变化时，哪些组件需要更新。</p>
      <h2 id="kinds">先区分状态类型</h2>
      <p>组件内部交互适合本地状态；跨组件且变化频繁的 UI 信息适合共享状态；来自接口、需要缓存和同步的数据属于服务器状态。三类问题需要不同的工具。</p>
      <h2 id="choose">选择工具的边界</h2>
      <p>状态只在父子组件之间流动时，不必引入全局状态库。先让数据靠近使用它的组件，再观察是否有真正无法承受的跨层传递。</p>
      <div class="article-callout"><span>判断标准</span><p>是否真的有多个互不相邻的组件需要同一份数据？这份状态是否需要在页面切换后继续保留？</p></div>
      <blockquote>工具解决复杂度，也会带来复杂度。先确认问题值得被解决。</blockquote>
    `,
  },
  {
    id: "second-brain",
    title: "如何搭建自己的第二大脑",
    summary: "从收集、加工到连接，总结一套不会让自己变成“资料囤积者”的笔记方法。",
    category: "成长",
    tags: ["学习方法", "知识管理", "复盘"],
    date: "2026-11-18",
    updated: "2026-11-24",
    readTime: 8,
    progress: 100,
    featured: false,
    icon: "✳",
    accent: "green",
    body: `
      <p class="lead">第二大脑不是收藏夹的另一个名字。它的核心任务是帮助我们形成判断，而不是囤积更多信息。</p>
      <h2 id="capture">收集必须足够轻</h2>
      <p>灵感出现时，先记录一句能唤起记忆的话和来源。不要在最需要思考的时候整理格式，也不要假装“保存了”就等于“学会了”。</p>
      <h2 id="process">加工比收藏重要</h2>
      <p>定期把材料转写成自己的语言：它回答了什么？和已知知识有什么联系？我准备在哪个真实场景使用它？无法回答的材料可以放心删掉。</p>
      <h2 id="connect">让笔记彼此相遇</h2>
      <p>标签和链接不是为了分类全部世界，而是为了在需要时重新发现联系。每周回看一次旧笔记，比不断寻找新工具更有价值。</p>
      <blockquote>知识只有经过表达和连接，才会真正变成自己的。</blockquote>
    `,
  },
  {
    id: "typescript-extends",
    title: "TypeScript 类型体操：从 extends 开始",
    summary: "通过条件类型、分发行为和 infer，拆解最常见的 TypeScript 类型编程技巧。",
    category: "前端",
    tags: ["TypeScript", "类型系统", "进阶"],
    date: "2026-11-12",
    updated: "2026-11-21",
    readTime: 16,
    progress: 20,
    featured: false,
    icon: "TS",
    accent: "blue",
    body: `
      <p class="lead">在 TypeScript 中，<code>extends</code> 不只表示继承。放在条件类型里，它更像一次“这个类型能否赋值给对方”的提问。</p>
      <h2 id="conditional">条件类型</h2>
      <p><code>T extends U ? X : Y</code> 会根据类型兼容性返回不同分支。它让类型系统具备了根据输入计算输出的能力。</p>
      <pre><code>type IsString&lt;T&gt; =
  T extends string ? true : false;</code></pre>
      <h2 id="infer">用 infer 捕获结构</h2>
      <p><code>infer</code> 可以在类型结构匹配成功时，将其中一部分声明成变量。常见于提取函数返回值、数组元素和 Promise 内部类型。</p>
      <div class="article-callout"><span>提醒</span><p>类型体操适合理解工具类型的实现，但业务代码首要目标是清晰。复杂类型应当封装在边界处，并配上测试。</p></div>
      <blockquote>让类型承担重复校验，而不是让阅读代码的人承担猜谜游戏。</blockquote>
    `,
  },
];
