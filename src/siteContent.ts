// 编辑这个文件来填写你的个人信息
// Edit this file to replace the placeholder profile with your own information.

export const siteContent = {
  profile: {
    name: "你的名字",  // 你的姓名，例如 "张三" 或 "San Zhang"
    title: "AI Researcher building reliable agent systems",  // 一句话介绍你的研究方向
    subtitle:
      "I study LLM agents, multi-agent coordination, and robust decision making. This homepage is designed to feel like a product launch page while staying useful as an academic profile.",  // 更详细的研究兴趣描述（2-3句话）
    location: "Shanghai, China",  // 你的所在地
    affiliation: "School / Lab / Company",  // 你的学校/实验室/公司
    email: "your.name@university.edu",  // 你的邮箱
    status: "Open to collaboration on agent research, evaluation, and deployment.",  // 当前状态，比如"正在找工作"、"开放合作"等
    tagline: "Selected research, projects, and notes in one polished home."  // 页面副标题
  },
  links: {
    github: "https://github.com/your-github-name",  // 你的 GitHub 主页
    scholar: "https://scholar.google.com",  // 你的 Google Scholar 主页
    cv: "#",  // 你的 CV 链接，如果把 CV 放在 public/cv.pdf，这里改成 "/cv.pdf"
    email: "mailto:your.name@university.edu"  // 你的邮箱（保持 mailto: 前缀）
  },
  stats: [
    // 这三个数字会显示在首页的统计卡片里，可以改成你自己的数据
    { value: "12+", label: "papers and preprints" },  // 论文数量
    { value: "3", label: "active research tracks" },  // 研究方向数量
    { value: "24/7", label: "curiosity about agent systems" }  // 可以是任何有趣的统计
  ],
  focusAreas: [
    // 你的三个主要研究方向，会显示为三个卡片
    {
      title: "LLM Agent Systems",  // 研究方向1的标题
      description:
        "Designing agent loops, tool use, memory, and planning strategies that scale from demos to production."  // 简短描述
    },
    {
      title: "Multi-Agent Coordination",  // 研究方向2
      description:
        "Studying communication protocols, role assignment, and failure modes in collaborative agent settings."
    },
    {
      title: "Evaluation and Safety",  // 研究方向3
      description:
        "Building benchmarks and diagnostics for reliability, robustness, and human trust in agent behavior."
    }
  ],
  publications: [
    // 你的论文列表，每篇论文一个对象
    {
      title: "Project / Paper Title One",  // 论文标题
      venue: "Conference or Journal 2026",  // 发表会议/期刊和年份，例如 "NeurIPS 2025" 或 "ArXiv 2024"
      summary:
        "A concise one-line statement about the contribution, result, or system behavior that matters.",  // 一句话总结论文贡献
      tags: ["Agents", "Evaluation", "RLHF"],  // 论文关键词标签
      href: "#"  // 论文链接，可以是 arXiv、PDF、或项目页面
    },
    {
      title: "Project / Paper Title Two",
      venue: "ArXiv Preprint 2025",
      summary:
        "Describe the method, benchmark, or finding in a way that is instantly scannable for visitors.",
      tags: ["Multi-Agent", "Planning", "Robustness"],
      href: "#"
    },
    {
      title: "Project / Paper Title Three",
      venue: "Workshop 2025",
      summary:
        "Use this area for featured work that you want recruiters, collaborators, or professors to see first.",
      tags: ["Systems", "Tool Use", "Alignment"],
      href: "#"
    }
    // 可以继续添加更多论文，复制上面的格式即可
  ],
  projects: [
    // 你的项目列表，可以是开源项目、研究工具等
    {
      name: "AgentLab",  // 项目名称
      description:
        "A modular research environment for prototyping and comparing agent workflows, tools, and memory policies.",  // 项目描述
      outcome: "Faster iteration across task suites and ablation studies.",  // 项目成果/影响
      href: "#"  // 项目链接，可以是 GitHub 仓库或项目主页
    },
    {
      name: "Paper-to-System",
      description:
        "A pipeline turning research notes into interactive demos, polished visual summaries, and implementation checklists.",
      outcome: "Bridges research communication and product intuition.",
      href: "#"
    }
    // 可以继续添加更多项目
  ],
  timeline: [
    // 你的学术/职业时间线，按时间倒序排列（最新的在最上面）
    {
      period: "2026 - Now",  // 时间段
      title: "Researching reliable LLM agents",  // 这个阶段的标题
      body:
        "Current focus on coordination protocols, long-horizon task execution, and evaluation for real deployment settings."  // 详细描述
    },
    {
      period: "2024 - 2025",
      title: "Built academic and product-facing AI prototypes",
      body:
        "Worked across research engineering, frontend experience, and experiments that connect papers to working systems."
    },
    {
      period: "Earlier",
      title: "Foundations",
      body:
        "Mathematics, machine learning, systems building, and a habit of turning ideas into demos quickly."
    }
    // 可以继续添加更多时间节点
  ]
} as const;
