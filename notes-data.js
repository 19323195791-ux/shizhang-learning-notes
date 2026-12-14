window.SITE_CONFIG = {
  ownerName: "学习者",
  siteName: "拾章",
};

window.LEARNING_RECORDS = [
  {
    lesson: 1,
    noteId: "ai-intro",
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
    noteId: "codex-deepseek-website",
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
    noteId: "github-practice",
    course: "人工智能应用课",
    status: "已完成",
    title: "学习 GitHub",
    summary: "认识代码托管与版本管理的基本流程，理解仓库、提交和 GitHub Pages 如何协作完成发布。",
    gain: "完成仓库创建、文件上传和 Pages 部署，知道网站代码如何从本地走向公开访问。",
    points: ["仓库与提交", "版本管理", "GitHub Pages"],
    color: "blue",
    icon: "GH",
  },
  {
    lesson: 4,
    noteId: "personal-skill-creation",
    course: "人工智能应用课",
    status: "已完成",
    title: "创建个人 Skill：把一次任务变成可复用工作流",
    summary: "从一次水果品种调研中提炼规则、资源、校验脚本和发布流程，制作能够反复调用的个人 Codex Skill。",
    gain: "学会了把有效做法写进 SKILL.md，用参考资料和脚本分担复杂度，完成自动校验，并通过 Git 仓库保存和分享。",
    points: ["Skill 结构与边界", "引用与质量校验", "Git 版本与 GitHub 同步"],
    color: "gold",
    icon: "SK",
  },
];

window.NOTES = [
  {
    id: "ai-intro",
    title: "初认识人工智能：从能力边界开始理解 AI",
    summary: "建立人工智能、机器学习、深度学习与生成式 AI 的基本框架，学会判断一个任务是否适合交给 AI。",
    category: "人工智能",
    tags: ["人工智能", "生成式AI", "基础概念"],
    date: "2026-12-05",
    updated: "2026-12-07",
    readTime: 10,
    progress: 100,
    featured: true,
    icon: "AI",
    accent: "coral",
    body: `
      <p class="lead">学习人工智能应用，第一步不是立刻记住更多工具名称，而是建立一张概念地图：AI 能处理什么，它如何给出结果，以及哪些结果仍然必须由人判断。</p>

      <h2 id="what-is-ai">人工智能不是一个单一工具</h2>
      <p><strong>人工智能</strong>是一个很大的领域，目标是让机器表现出类似人类智能的能力。机器学习是实现人工智能的一类方法，它通过数据学习规律；深度学习又是机器学习中的一类方法，使用多层神经网络处理复杂模式；生成式 AI 则侧重于根据已有模式生成文字、图片、代码等内容。</p>
      <div class="article-note-grid">
        <div><strong>人工智能</strong><span>研究机器的智能行为与应用</span></div>
        <div><strong>机器学习</strong><span>从数据中学习规律并完成预测</span></div>
        <div><strong>生成式 AI</strong><span>生成文字、图片、代码等新内容</span></div>
        <div><strong>大语言模型</strong><span>理解与生成自然语言的重要模型类型</span></div>
      </div>
      <p>这些概念是包含关系，而不是彼此替代。理解层级关系以后，看到“AI 工具”“大模型”“机器学习平台”等词时，就不会把它们混成同一个东西。</p>

      <h2 id="how-it-works">它如何生成一个回答</h2>
      <p>大语言模型会根据输入的上下文，预测接下来最可能出现的词元组合。它并不是像人一样查到一个固定答案，而是基于训练中形成的统计规律，生成一段看起来连贯、符合语境的内容。</p>
      <p>这也解释了两个常见现象：回答可能非常流畅，却不一定真实；同一个问题换一种表达，可能得到不同结果。因此，<strong>表达清晰</strong>和<strong>结果核验</strong>是使用 AI 的两项基本能力。</p>

      <h2 id="capabilities">AI 擅长什么</h2>
      <ul>
        <li>快速整理、改写和概括信息。</li>
        <li>根据示例生成初稿、代码或多种方案。</li>
        <li>识别文本和图片中的常见模式。</li>
        <li>帮助拆解任务、检查遗漏和提供反馈。</li>
      </ul>
      <p>这些能力共同指向一件事：AI 非常适合处理“有明确输入、允许迭代、结果可以被检查”的任务。</p>

      <h2 id="boundaries">必须知道的能力边界</h2>
      <p>AI 可能生成看似合理但并不存在的事实，这类内容通常被称为“幻觉”。它也可能受到训练数据中的偏见影响，在专业医疗、法律、财务或安全决策中不能直接替代人的责任。</p>
      <div class="article-callout">
        <span>我的判断原则</span>
        <p>越是结果重要、事实密集或涉及隐私的任务，越需要来源核验、人工判断和更严格的权限控制。</p>
      </div>

      <h2 id="application-method">应用 AI 的四步方法</h2>
      <p>第一，说明真正要解决的问题；第二，提供必要背景和约束；第三，要求 AI 给出过程或依据；第四，对结果进行测试和核验。把 AI 当作可以反复讨论的协作者，而不是一次提问就交出最终答案的机器。</p>
      <pre><code>目标：为学习笔记网站设计首页
背景：使用者是学生，需要在手机上阅读
约束：第一屏要看到课程记录和继续学习入口
输出：先给结构方案，再解释设计理由</code></pre>

      <h2 id="my-takeaway">本节课的收获</h2>
      <blockquote>人工智能的价值不在于替我们思考，而在于放大我们的思考速度；最终判断仍然属于使用者。</blockquote>
      <p>以后再接触一个新的 AI 工具，我会先问三个问题：它解决什么问题？输入需要什么？输出如何验证？这三问比单纯收藏工具更重要。</p>
    `,
  },
  {
    id: "codex-deepseek-website",
    title: "用 Codex 接入 DeepSeek，完成一个网站程序的开发闭环",
    summary: "从需求拆解、页面搭建到模型接入和调试，整理 AI 协作编程完成网站程序的完整流程。",
    category: "编程实践",
    tags: ["Codex", "DeepSeek", "网站开发"],
    date: "2026-12-06",
    updated: "2026-12-07",
    readTime: 14,
    progress: 100,
    featured: true,
    icon: "⌘",
    accent: "green",
    body: `
      <p class="lead">这一节课的重点不是让 AI 一次写出“完美代码”，而是学会把开发任务拆成可以描述、可以生成、也可以验证的小步骤。</p>

      <h2 id="roles">先分清 Codex 与 DeepSeek 的角色</h2>
      <p>Codex 是帮助阅读、修改和调试代码的 AI 编程协作者；DeepSeek 提供可调用的模型能力。前者参与开发过程，后者可以作为网站功能的一部分，为最终用户生成回答或处理内容。</p>
      <div class="article-note-grid">
        <div><strong>Codex</strong><span>理解项目、编写代码、定位错误</span></div>
        <div><strong>DeepSeek API</strong><span>为网站提供模型推理能力</span></div>
      </div>

      <h2 id="requirement">第一步：把想法写成开发需求</h2>
      <p>模糊地说“帮我做一个网站”，AI 很难知道真正目标。有效的需求至少说明页面用途、目标用户、主要功能、视觉方向和技术限制。</p>
      <pre><code>做一个学习笔记网站：
1. 首页展示课程进度和最近笔记
2. 笔记支持分类、标签和搜索
3. 手机端可以正常阅读
4. 整体风格安静、像纸质学习手册
5. 使用纯 HTML、CSS 和 JavaScript</code></pre>
      <p>需求越具体，生成结果越容易检查。验收标准也应该提前说出来，例如“搜索能在输入后即时过滤笔记”。</p>

      <h2 id="build">第二步：让 Codex 分模块实现</h2>
      <p>一个可维护的网站通常不是一个巨大的文件。更合理的结构是让 HTML 描述页面、CSS 控制视觉、JavaScript 管理数据和交互，再把笔记内容放进独立的数据文件。</p>
      <div class="article-callout">
        <span>协作技巧</span>
        <p>每次只让 Codex 修改一个明确问题，并在修改后立即运行检查。小步迭代比一次提出十几个需求更容易定位错误。</p>
      </div>

      <h2 id="deepseek">第三步：安全地接入 DeepSeek</h2>
      <p>模型接口需要 API Key。API Key 相当于服务凭证，不能直接写在浏览器端 JavaScript 中，否则任何访问者都可能从页面请求中看到并盗用。</p>
      <pre><code>用户输入
  ↓
网站前端
  ↓
自己的后端接口
  ↓（密钥保存在服务器环境变量）
DeepSeek API
  ↓
生成结果返回页面</code></pre>
      <p>因此真实项目至少需要一层后端代理。静态网站适合展示页面和学习成果；涉及模型密钥时，应增加云函数、Serverless API 或独立后端服务。</p>

      <h2 id="debug">第四步：调试与验收</h2>
      <p>代码能显示不等于功能正确。我会逐项检查：按钮能否点击、搜索是否过滤、手机是否溢出、错误请求是否提示、刷新后数据是否仍然存在。发现问题时，把浏览器报错、触发步骤和预期结果一起交给 Codex。</p>
      <ul>
        <li>先复现问题，再修改代码。</li>
        <li>一次只改一个原因，避免多个变化互相干扰。</li>
        <li>修改后重新测试正常路径和异常路径。</li>
        <li>不要在截图、日志或公开代码中出现真实密钥。</li>
      </ul>

      <h2 id="delivery">第五步：形成可交付作品</h2>
      <p>真正完成的网站需要具备清晰结构和说明文档，并能被其他人打开。写 README、整理文件、检查移动端和准备部署，都是开发闭环的一部分，而不是“上线前顺手做的事”。</p>

      <h2 id="my-takeaway">本节课的收获</h2>
      <blockquote>AI 编程的上限不取决于提示词有多长，而取决于我们能否把问题描述清楚，并认真验证生成结果。</blockquote>
      <p>我学会了把网站拆成页面、样式、数据、交互和部署几个层次。Codex 可以加速实现，但需求判断、安全意识和最终验收仍由开发者负责。</p>
    `,
  },
  {
    id: "github-practice",
    title: "学习 GitHub：把网站代码变成可管理的公开作品",
    summary: "理解仓库、提交、分支和 Pages 的作用，完成从本地文件到线上网站的发布流程。",
    category: "发布部署",
    tags: ["GitHub", "版本管理", "GitHub Pages"],
    date: "2026-12-07",
    updated: "2026-12-07",
    readTime: 11,
    progress: 100,
    featured: true,
    icon: "GH",
    accent: "blue",
    body: `
      <p class="lead">GitHub 不只是存放代码的地方。它记录文件如何变化，让协作者理解每次修改，也可以直接把我们做好的静态网站发布到互联网。</p>

      <h2 id="repository">仓库是项目的家</h2>
      <p><strong>Repository</strong> 通常简称仓库，包含项目文件以及这些文件的历史记录。一个学习笔记网站可以有 HTML 页面、样式文件、交互脚本、笔记数据和说明文档。</p>
      <p>仓库可以是公开的，也可以是私有的。公开仓库适合展示作品、接收反馈和参与开源协作；包含账号信息、密钥或个人隐私的项目必须使用私有仓库。</p>

      <h2 id="commit">提交记录一次有意义的修改</h2>
      <p><strong>Commit</strong> 是一次版本快照。每完成一个独立变化，就应该提交一次，并用清楚的说明告诉未来的自己或协作者：这次改了什么，以及为什么改。</p>
      <div class="article-note-grid">
        <div><strong>不好的提交</strong><span>update、修改一下、最终版</span></div>
        <div><strong>清楚的提交</strong><span>add three course records</span></div>
      </div>
      <p>清晰的提交历史能帮助我们比较版本，也能在出现问题时定位是哪次修改造成影响。</p>

      <h2 id="branch">分支让修改彼此隔离</h2>
      <p>分支可以理解为一条平行的工作路线。主分支保存相对稳定的版本，新功能可以放到单独分支开发，确认后再合并。小项目即使不常用多分支，也应该理解分支的作用。</p>
      <pre><code>main       稳定版本
  └─ feature/course-notes
             新课程笔记
             检查完成
             ↳ 合并回 main</code></pre>

      <h2 id="pages">用 GitHub Pages 发布网站</h2>
      <p>GitHub Pages 可以把仓库中的静态文件构建成公开网站。对纯 HTML、CSS 和 JavaScript 项目来说，不需要单独购买服务器。</p>
      <ul>
        <li>准备一个可以独立打开的 <code>index.html</code>。</li>
        <li>把资源路径写成相对路径，确保部署在子目录时也能加载。</li>
        <li>在仓库设置中启用 Pages，并选择发布分支和目录。</li>
        <li>等待构建完成后，访问 Pages 地址检查页面和资源。</li>
      </ul>
      <div class="article-callout">
        <span>部署检查</span>
        <p>不要只看首页是否出现。还要检查样式、脚本、图片、手机布局和站内跳转是否都能正常访问。</p>
      </div>

      <h2 id="workflow">我的发布流程</h2>
      <p>先确认本地文件完整，再创建仓库并上传；随后配置 Pages，等待构建，最后用公开地址重新测试。以后修改课程内容时，更新对应文件并生成新的提交即可。</p>
      <pre><code>整理文件
  → 创建仓库
  → 提交代码
  → 启用 GitHub Pages
  → 等待构建
  → 验证线上页面</code></pre>

      <h2 id="my-takeaway">本节课的收获</h2>
      <blockquote>能把作品发布出去，才算真正走完从想法到交付的整个过程。</blockquote>
      <p>通过 GitHub，我不只是保存了网站文件，还拥有了一条可以回看、可以继续修改、可以分享给他人的成长记录。</p>
    `,
  },
  {
    id: "personal-skill-creation",
    title: "创建个人 Skill：把一次任务沉淀成可复用的 Codex 工作流",
    summary: "以“水果调研skill”为例，理解 SKILL.md、参考资料、脚本、资源文件、质量校验与 GitHub 发布的完整流程。",
    category: "技能创作",
    tags: ["Skill", "Codex", "个人技能", "工作流", "质量校验"],
    date: "2026-12-14",
    updated: "2026-12-14",
    readTime: 16,
    progress: 100,
    featured: true,
    icon: "SK",
    accent: "gold",
    body: `
      <p class="lead">个人 Skill 不是把一句话提示词写得更长，而是把一次成功任务中真正有效的方法、限制、资料和检查步骤保存下来，让下一次同类任务能够稳定复用。</p>

      <h2 id="what-is-skill">Skill 不是训练模型，而是给执行过程写说明书</h2>
      <p>根据 OpenAI 官方 Codex Skills 文档，Skill 是放在技能目录中的一组可复用说明和可选资源。它帮助 Codex 在遇到特定任务时读取正确的流程、约束、参考资料和脚本，而不是修改模型本身。<a href="https://developers.openai.com/codex/skills/" target="_blank" rel="noreferrer">OpenAI Docs · Codex Skills</a></p>
      <p>本次制作的水果调研 Skill 把“选品种、查资料、区分事实与判断、生成六部分报告、校验交付文件”这套做法保存下来。技术名称必须使用小写字母、数字和连字符，因此为 <code>fruit-variety-research</code>；界面展示名称可以是“水果调研skill”。</p>

      <h2 id="anatomy">一个完整的个人 Skill 长什么样</h2>
      <p>Skill 文件夹只有 <code>SKILL.md</code> 是必需的。其他目录只在任务确实需要时才创建，避免为了“看起来完整”加入无用内容。</p>
      <pre><code>fruit-variety-research/
├─ SKILL.md                必需：用途、适用边界、核心流程
├─ agents/
│  └─ openai.yaml          可选：展示名称、简介、默认调用提示
├─ references/
│  └─ source-policy.md     可选：较长、按需读取的详细规则
├─ scripts/
│  └─ validate_report.py   可选：可重复执行的质量检查
└─ assets/
   └─ example-report.pdf   可选：输出模板或完整示例</code></pre>
      <div class="article-note-grid">
        <div><strong>SKILL.md</strong><span>每次使用都会读取的主入口</span></div>
        <div><strong>references</strong><span>只在需要详细依据时读取</span></div>
        <div><strong>scripts</strong><span>把确定性检查交给代码</span></div>
        <div><strong>assets</strong><span>模板、图片、示例等产物资源</span></div>
      </div>

      <h2 id="extract">第一步：从一次成功任务中提炼真正的规则</h2>
      <p>我先回看水果调研报告为什么有效，再从中提取下一次也能使用的做法，而不是把瑞雪苹果的具体资料全部复制进去。具体事实属于报告内容，方法才属于 Skill。</p>
      <ul>
        <li><strong>明确固定结构：</strong>正文只能有品种部分、主要产地、口感特点、种植特点、市场情况、资料来源六部分。</li>
        <li><strong>明确读者：</strong>面向普通读者，先讲结论，再解释专业术语。</li>
        <li><strong>明确证据等级：</strong>政府、高校、科研机构和标准优先；行业平台与消费测评只做补充。</li>
        <li><strong>明确标注规则：</strong>重要事实必须带编号来源；推算值、单次样品和分析判断必须单独说明。</li>
        <li><strong>明确市场口径：</strong>地头价、批发价、零售价和礼盒单果价不能混在一起，也不能用少量链接推出“全国均价”。</li>
      </ul>
      <div class="article-callout">
        <span>关键判断</span>
        <p>Skill 应该保存“遇到同类问题时怎样做决定”，而不是保存只对一次任务有用的答案。</p>
      </div>

      <h2 id="write-skill">第二步：写好 SKILL.md 的入口说明</h2>
      <p>文件开头用 YAML 写明名称和描述。名称要稳定、简短、可识别；描述既要说明能做什么，也要写清什么时候不应触发，减少技能被错误调用。</p>
      <pre><code>---
name: fruit-variety-research
description: 调研一个水果品种并生成六部分、带来源标注的普通读者报告
---

# 水果品种调研

## 目标
把品种、产地、口感、种植和市场整理成可以回查的报告。

## 固定六部分
1. 品种部分
2. 主要产地
3. 口感特点
4. 种植特点
5. 市场情况
6. 资料来源</code></pre>
      <p>主文件只保留每次都需要知道的目标、边界和流程。又长又细的模板、检索词和案例放到 <code>references/</code>，需要时再读，这叫渐进式披露。</p>

      <h2 id="resources">第三步：让不同资源承担不同工作</h2>
      <p>这次 Skill 把三类资源分开：<code>references/source-policy.md</code> 保存证据分级、检索词、事实台账和六部分页面蓝图；<code>scripts/validate_report.py</code> 检查六个标题、引用编号与来源链接；<code>assets/</code> 保存符合要求的六部分示例报告。</p>
      <p>判断是否应该写脚本时，可以问：这项检查是否重复、规则是否确定、人工是否容易漏掉？如果答案是肯定的，就适合写成脚本。像“文字是否真诚自然”不适合机械判断，仍要人工阅读。</p>

      <h2 id="metadata">第四步：配置界面信息与调用策略</h2>
      <p><code>agents/openai.yaml</code> 负责界面展示，不负责核心业务规则。这次设置展示名称为“水果调研skill”，并让 Codex 可以在匹配任务中自动发现和调用它。</p>
      <pre><code>interface:
  display_name: "水果调研skill"
  short_description: "六部分水果品种调研与来源核验"
  default_prompt: "使用 $fruit-variety-research 调研一个水果品种。"

policy:
  allow_implicit_invocation: true</code></pre>
      <p>只有用户明确希望“必须手动点名才能使用”时，才把自动调用设为 false。敏感资料或外部写入并不等于要改成仅手动调用，真正的授权边界应在执行写操作前处理。</p>

      <h2 id="validate">第五步：做两层质量校验</h2>
      <p>第一层用官方 <code>quick_validate.py</code> 检查 Skill 格式；第二层用自己写的 <code>validate_report.py</code> 检查产出。前者回答“这个 Skill 能不能被识别”，后者回答“生成的报告是否遵守了固定要求”。</p>
      <pre><code>结构校验
  ├─ 六个一级标题齐全且顺序正确
  ├─ 引用编号数量达到最低要求
  ├─ 资料来源包含可点击 URL
  └─ 写明检索日期和证据口径

反向测试
  └─ 用旧的十一部分报告运行检查，应当明确失败</code></pre>
      <p>验证通过只代表结构正确，不代表事实已经正确。数字原意、发布机构、年份、样本和地域仍要逐项人工复核。脚本是门禁，不是事实核验的替代品。</p>

      <h2 id="github">第六步：版本管理与 GitHub 同步</h2>
      <p>Skill 制作完成后，我把目录初始化为 Git 仓库，忽略 Python 缓存，提交说明写成 <code>feat: add fruit variety research skill</code>，再创建公开仓库。这样别人看到的不只是 ZIP 压缩包，而是一条可回看、可继续修改的记录。</p>
      <p>本次成品已发布到 <a href="https://github.com/19323195791-ux/fruit-variety-research" target="_blank" rel="noreferrer">fruit-variety-research GitHub 仓库</a>，并附有六部分示例报告。</p>
      <div class="article-note-grid">
        <div><strong>本地检查</strong><span>文件、脚本、示例和忽略规则齐全</span></div>
        <div><strong>提交记录</strong><span>说明本次 Skill 的能力与用途</span></div>
        <div><strong>远程核验</strong><span>文件数量与 Git blob SHA 逐一比对</span></div>
        <div><strong>安全清理</strong><span>删除临时访问令牌，不在仓库保存密钥</span></div>
      </div>
      <p>如果网络或 Git 客户端异常，也可以使用 GitHub 官方 Git Data API 创建相同的文件树和提交。但技术上“上传成功”不等于内容一致，必须再次读取远程文件并比对哈希。</p>

      <h2 id="checklist">我的 Skill 制作清单</h2>
      <ol>
        <li>确认这是会重复发生的任务，写下真正要交付的结果。</li>
        <li>写清适用范围、排除场景、读者、来源和判断标准。</li>
        <li>只保留能改变执行决策的规则，具体案例不要写进通用入口。</li>
        <li>把长资料放进 references，把确定检查放进 scripts，把模板放进 assets。</li>
        <li>配置中英文名称和调用策略，运行官方校验。</li>
        <li>用真实任务生成一次成品，再做反向测试和人工复核。</li>
        <li>提交到 Git 仓库，核对远程内容，最后清理令牌等敏感信息。</li>
      </ol>

      <h2 id="my-takeaway">本节课的收获</h2>
      <blockquote>好的 Skill 不只是保存答案，而是把“怎样稳定得到好答案”变成本领。</blockquote>
      <p>我学会了把一次任务拆成主说明、参考资料、检查脚本和示例资产，也理解了自动调用、权限、版本管理和远程核验之间的关系。以后遇到重复工作，我会先问：哪些规则可以复用？哪些结果需要校验？这份经验能不能写成一个别人也能使用的 Skill？</p>
    `,
  },
];
