const categoryInfo = [
  {
    id: "AIGC",
    color: "#2b9c9a",
    copy: {
      zh: {
        label: "AIGC",
        summary: "AI辅助视觉创作与展览大屏影像。"
      },
      en: {
        label: "AIGC",
        summary: "AI-assisted visual work and exhibition screen films."
      }
    }
  },
  {
    id: "剪辑包装",
    color: "#c84d3f",
    copy: {
      zh: {
        label: "剪辑包装",
        summary: "企业宣传片、专题片、展会快剪与片头包装。"
      },
      en: {
        label: "Editing / Packaging",
        summary: "Corporate films, documentaries, expo edits and motion packages."
      }
    }
  },
  {
    id: "动画",
    color: "#19745d",
    copy: {
      zh: {
        label: "动画",
        summary: "三维动画、MG动效、IP角色与工业流程演示。"
      },
      en: {
        label: "Animation",
        summary: "3D animation, motion graphics, IP characters and industrial process films."
      }
    }
  },
  {
    id: "展实拍",
    color: "#2f6ea6",
    copy: {
      zh: {
        label: "展实拍",
        summary: "展厅展项落地拍摄、现场记录与项目实拍。"
      },
      en: {
        label: "Exhibition Footage",
        summary: "On-site exhibition shoots, project records and installation documentation."
      }
    }
  },
  {
    id: "漫游",
    color: "#b8851e",
    copy: {
      zh: {
        label: "漫游",
        summary: "展厅、展台、园区与空间方案漫游。"
      },
      en: {
        label: "Spatial Walkthrough",
        summary: "Walkthrough films for showrooms, booths, campuses and spatial proposals."
      }
    }
  },
  {
    id: "建模",
    color: "#7b6b3e",
    copy: {
      zh: {
        label: "建模",
        summary: "三维建模、雕塑、概念图与材质渲染。"
      },
      en: {
        label: "3D / Modeling",
        summary: "3D modeling, sculpture studies, concept images and material rendering."
      }
    }
  },
  {
    id: "学生时期",
    color: "#7256a2",
    copy: {
      zh: {
        label: "学生时期",
        summary: "早期视觉训练与阶段性创作。"
      },
      en: {
        label: "Student Works",
        summary: "Early visual studies and formative creative experiments."
      }
    }
  }
];

const siteConfig = {
  assetBaseUrl: (window.MARS_ASSET_BASE_URL || "").replace(/\/$/, ""),
  languageStorageKey: "marsxpo-language"
};

const uiCopy = {
  zh: {
    htmlLang: "zh-CN",
    meta: {
      title: "Mars鹏作品集 | Motion Portfolio",
      description: "影像、动画、展厅展项、空间漫游与三维视觉作品集。"
    },
    brand: { aria: "回到顶部" },
    nav: {
      aria: "页面导航",
      works: "作品",
      resume: "简历",
      skills: "能力",
      archive: "归档"
    },
    language: { aria: "语言切换" },
    hero: {
      eyebrow: "Motion Design / Film / Exhibition",
      titleName: "Mars鹏",
      titlePortfolio: "作品集",
      copy: "从品牌影像、三维动画到展厅数字内容，把复杂项目做成可观看、可理解、能落地的视觉叙事。",
      actionWorks: "查看作品",
      actionResume: "查看简历",
      actionArchive: "全部归档",
      railAria: "精选作品"
    },
    featured: {
      eyebrow: "Featured",
      title: "Selected Motion Work",
      copy: "先用代表项目建立气质：企业叙事、IP动画、展台空间与科技展示。"
    },
    profile: {
      eyebrow: "Profile / Resume",
      titleLine1: "从创意概念，",
      titleLine2: "到成片交付。",
      lead: "马鹏，数字视觉内容制作与展陈影像负责人。熟悉视频策划、拍摄剪辑、AE视觉包装、三维资产、IP形象与AIGC辅助创作，统筹展厅交互软件制作并参与主创，持有 CAAC 无人机执照并有 6 年航拍经验，能够从前期方案、中期制作到后期维护推进项目落地。",
      tagsAria: "核心能力",
      statsAria: "履历亮点",
      stat1: {
        kicker: "2020 - 至今",
        title: "数字部主管",
        copy: "统筹展厅数字内容、交互软件制作、企业宣传片、空间漫游与上屏视频制作，并参与核心创意。"
      },
      stat2: {
        kicker: "20+ / Year",
        title: "项目交付",
        copy: "每年完成二十余个大小项目，覆盖大型展厅、临展与品牌影像。"
      },
      stat3: {
        kicker: "Awards",
        title: "国际设计奖项",
        copy: "参与主创项目获得 London Design Awards、IDA、GPDP 等设计奖项。"
      },
      stat4: {
        kicker: "CAAC / 6 Years",
        title: "无人机航拍",
        copy: "持有 CAAC 无人机执照，具备 6 年航拍经验，可支持空间、建筑与项目现场影像采集。"
      }
    },
    resume: {
      experienceLabel: "Experience",
      capabilityLabel: "Capabilities",
      educationLabel: "联系方式 / 学历 / 工具",
      softwareLabel: "使用软件",
      outputLabel: "产出类型",
      exp1: {
        time: "2020.04 - 至今",
        title: "上海意通展览展示有限公司 / 数字部主管",
        copy: "负责方案阶段影像表现、预算与排期，统筹脚本、拍摄剪辑、AE 包装、三维内容、展厅交互软件制作、客户沟通及展厅数字内容维护，并参与核心内容主创。",
        software: "After Effects / Premiere Pro / Maya / C4D / Blender / D5 / Photoshop / Illustrator / Midjourney / Stable Diffusion / ChatGPT",
        output: "企业宣传片、专题片、故事片、展厅上屏视频、展厅交互软件、裸眼 3D 大屏动画、空间漫游、IP 形象、3D 表情包与 3D 打印模型。"
      },
      exp2: {
        time: "2018.06 - 2019.09",
        title: "电子科技大学文化艺术教育中心 / CMI 项目组长",
        copy: "负责新媒体交互创作、创意构思、美术方向、团队协作与现场技术支持，项目涵盖投影、互动装置与发布会现场视觉。",
        software: "After Effects / Premiere Pro / Maya / Photoshop / Illustrator / 投影与互动设备调试",
        output: "新媒体交互作品、投影作品、互动装置、发布会现场视觉、节目录制技术支持与分享材料。"
      },
      exp3: {
        time: "2017.04 - 2018.06",
        title: "成都意空间美术设计有限公司 / 设计制作",
        copy: "参与三维建模、视频动画与竞标表现，并完成活动视觉、论坛物料与现场布展设计。",
        software: "Maya / After Effects / Premiere Pro / Photoshop / Illustrator / SketchUp / 3ds Max",
        output: "三维模型、视频动画、竞标方案表现、VI 设计、论坛物料、条幅道旗与年会布展视觉。"
      },
      cap1: {
        title: "视频后期与成片",
        copy: "脚本梳理、拍摄落地、剪辑节奏、字幕包装、多版本输出。"
      },
      cap2: {
        title: "展陈与交互软件",
        copy: "展厅媒体、裸眼3D大屏、空间漫游、互动展示与展厅交互软件制作；负责统筹安排，并参与主创。"
      },
      cap3: {
        title: "三维视觉与IP",
        copy: "三维建模、角色形象、简单绑定、3D打印与动效资产。"
      },
      cap4: {
        title: "AIGC 工作流",
        copy: "使用 Midjourney、Stable Diffusion、ChatGPT 辅助概念、脚本、分镜与视觉探索。"
      },
      cap5: {
        title: "无人机航拍",
        copy: "持有 CAAC 无人机执照，6 年航拍经验，可配合项目完成空间、建筑、展陈与城市现场影像采集。"
      },
      cap6: {
        title: "AI 建模 + 3D 打印",
        copy: "3D 打印爱好者，实践 AI 建模、模型修整、切片验证与 3D 打印落地流程。"
      },
      contactLabel: "Contact",
      contactTitle: "联系方式",
      contactAria: "联系方式",
      contactPhoneLabel: "电话",
      contactEmailLabel: "邮箱",
      contactLocationLabel: "城市",
      contactLocation: "成都 / 可配合项目出差",
      educationTime: "2014 - 2018 / 本科",
      educationTitle: "电子科技大学成都学院 / 影视技术（动画）",
      educationCopy: "2018 年毕业。校园阶段参与电子科技大学本部 60 周年校庆视觉、新媒体交互、AR 作品与三维动画创作，获得四川省大学生艺术展演大赛三等奖、校二等奖学金等。",
      caseLabel: "Case Archive",
      caseTitle: "UP Team CMI 案例展示",
      caseCopy: "大学时期参与电子科技大学大学生文化艺术教育中心 UP Team CMI 团队，部分新媒体交互与舞台视觉案例收录于团队公众号。",
      caseScan: "扫码查看早期案例",
      caseQrAlt: "UP Team CMI 微信公众号二维码",
      toolsAria: "软件与工具",
      footnote: "更多项目细节与 PDF 版简历可按需提供。"
    },
    categories: {
      eyebrow: "Categories",
      title: "Creative Fields",
      copy: "按真实交付方式整理，从短片剪辑到三维视觉，从现场展陈到空间漫游。"
    },
    works: {
      eyebrow: "Archive",
      title: "按分类浏览",
      copy: "按作品类别分组浏览，保留项目气质，弱化素材文件名与版本痕迹。",
      searchLabel: "Search",
      searchPlaceholder: "输入片名、类别或关键词",
      filterAria: "作品分类筛选",
      empty: "没有找到匹配作品。"
    },
    footer: { label: "Mars XPO / Motion Portfolio" },
    modal: {
      closeAria: "关闭预览",
      prev: "上一件",
      next: "下一件"
    },
    player: {
      controls: "视频播放控制",
      play: "播放",
      pause: "暂停",
      mute: "静音",
      unmute: "取消静音",
      seek: "播放进度",
      volume: "音量",
      fullscreen: "全屏",
      exitFullscreen: "退出全屏"
    },
    metrics: {
      works: "作品",
      videos: "视频",
      images: "图像/GIF",
      categories: "分类"
    },
    filters: { all: "全部" },
    errors: {
      video: "视频暂时无法加载。",
      image: "图片暂时无法加载。"
    }
  },
  en: {
    htmlLang: "en",
    meta: {
      title: "Mars Portfolio | Motion Design",
      description: "A portfolio of film, animation, exhibition media, spatial walkthroughs and 3D visual work."
    },
    brand: { aria: "Back to top" },
    nav: {
      aria: "Page navigation",
      works: "Works",
      resume: "Resume",
      skills: "Skills",
      archive: "Archive"
    },
    language: { aria: "Language switcher" },
    hero: {
      eyebrow: "Motion Design / Film / Exhibition",
      titleName: "Mars",
      titlePortfolio: "Portfolio",
      copy: "I work on brand films, 3D animation and exhibition media, with a focus on clear storytelling and thoughtful production.",
      actionWorks: "View Works",
      actionResume: "View Resume",
      actionArchive: "Full Archive",
      railAria: "Featured works"
    },
    featured: {
      eyebrow: "Featured",
      title: "Selected Motion Work",
      copy: "A first read of the portfolio through brand narratives, IP animation, exhibition spaces and technology showcases."
    },
    profile: {
      eyebrow: "Profile / Resume",
      titleLine1: "From first idea,",
      titleLine2: "to final delivery.",
      lead: "I'm Mars, and I work in digital visual content and exhibition media. My experience includes planning, filming, editing, motion graphics, 3D visuals and AI-assisted creative work. I coordinate the production of interactive software for exhibitions and help shape the core creative work alongside the team. I hold a CAAC drone license and have six years of aerial filming experience. I enjoy working with others to bring ideas through production and support them after delivery.",
      tagsAria: "Core capabilities",
      statsAria: "Resume highlights",
      stat1: {
        kicker: "2020 - Now",
        title: "Digital Dept. Lead",
        copy: "I coordinate exhibition media, interactive software, corporate films and spatial walkthroughs, while contributing to the creative work with the team."
      },
      stat2: {
        kicker: "20+ / Year",
        title: "Projects Delivered",
        copy: "I work with the team to deliver over twenty projects a year across showrooms, temporary exhibitions and brand films."
      },
      stat3: {
        kicker: "Awards",
        title: "Design Recognition",
        copy: "Projects I've contributed to have received recognition from London Design Awards, IDA and GPDP."
      },
      stat4: {
        kicker: "CAAC / 6 Years",
        title: "Aerial Filming",
        copy: "I hold a CAAC drone license and have six years of aerial filming experience, documenting spaces, architecture and project sites."
      }
    },
    resume: {
      experienceLabel: "Experience",
      capabilityLabel: "Capabilities",
      educationLabel: "Contact / Education / Tools",
      softwareLabel: "Software",
      outputLabel: "Output",
      exp1: {
        time: "2020.04 - Now",
        title: "Shanghai Yitong Exhibition Display / Digital Dept. Lead",
        copy: "I plan visual content, budgets and schedules, and coordinate filming, editing, motion graphics, 3D content and exhibition interactive software. I also contribute to the core creative work and stay involved in client communication and ongoing maintenance.",
        software: "After Effects / Premiere Pro / Maya / C4D / Blender / D5 / Photoshop / Illustrator / Midjourney / Stable Diffusion / ChatGPT",
        output: "Corporate films, documentaries, story films, exhibition screen content, exhibition interactive software, glasses-free 3D screen animation, spatial walkthroughs, IP visuals, 3D sticker sets and 3D-print models."
      },
      exp2: {
        time: "2018.06 - 2019.09",
        title: "UESTC Culture & Art Education Center / CMI Project Lead",
        copy: "I led the CMI project team, working with colleagues on concepts, art direction and on-site technical support for projection, interactive installations and launch-event visuals.",
        software: "After Effects / Premiere Pro / Maya / Photoshop / Illustrator / projection and interactive hardware setup",
        output: "New-media interactive works, projection pieces, interactive installations, launch-event visuals, recording support and presentation materials."
      },
      exp3: {
        time: "2017.04 - 2018.06",
        title: "Chengdu Yikongjian Art Design / Design Production",
        copy: "I contributed to 3D modeling, animation and proposal visuals, and helped with event identities, forum materials and on-site installation design.",
        software: "Maya / After Effects / Premiere Pro / Photoshop / Illustrator / SketchUp / 3ds Max",
        output: "3D models, video animation, bidding visuals, VI design, forum materials, banners, flags and annual-meeting installation visuals."
      },
      cap1: {
        title: "Editing & Finishing",
        copy: "I work on scripts, filming, editing, subtitles and motion graphics, and prepare films for different formats."
      },
      cap2: {
        title: "Exhibition Interactive Media",
        copy: "I coordinate the production of exhibition interactive software and contribute to its core creative work. I also work on showroom media, glasses-free 3D screens, spatial walkthroughs and interactive displays."
      },
      cap3: {
        title: "3D Visuals & IP",
        copy: "I create 3D models and character visuals, with experience in basic rigging, 3D printing and assets for animation."
      },
      cap4: {
        title: "AIGC Workflow",
        copy: "I use Midjourney, Stable Diffusion and ChatGPT to explore concepts, scripts, storyboards and visual directions."
      },
      cap5: {
        title: "Drone Aerial Filming",
        copy: "I hold a CAAC drone license and have six years of experience filming spaces, architecture, exhibitions and urban projects from the air."
      },
      cap6: {
        title: "AI Modeling + 3D Print",
        copy: "I enjoy 3D printing and exploring the process from AI-assisted modeling and model cleanup to slicing and printing."
      },
      contactLabel: "Contact",
      contactTitle: "Contact",
      contactAria: "Contact details",
      contactPhoneLabel: "Phone",
      contactEmailLabel: "Email",
      contactLocationLabel: "Location",
      contactLocation: "Chengdu / Available for project travel",
      educationTime: "2014 - 2018 / Bachelor's Degree",
      educationTitle: "Chengdu College of UESTC / Film & Television Technology (Animation)",
      educationCopy: "I graduated in 2018. During university, I contributed to visuals for the UESTC main campus's 60th anniversary and worked on new-media interaction, AR and 3D animation. My student achievements include a prize at a Sichuan college art showcase and a university scholarship.",
      caseLabel: "Case Archive",
      caseTitle: "UP Team CMI Case Archive",
      caseCopy: "During university, I was part of UP Team CMI at the UESTC Student Culture & Art Education Center. Some of the new-media interaction and stage-visual projects we worked on are collected on the team's WeChat account.",
      caseScan: "Scan to view early cases",
      caseQrAlt: "UP Team CMI WeChat QR code",
      toolsAria: "Software and tools",
      footnote: "More project details and the PDF resume are available on request."
    },
    categories: {
      eyebrow: "Categories",
      title: "Creative Fields",
      copy: "Organized by real production routes, from edits and 3D visuals to on-site exhibition footage and spatial walkthroughs."
    },
    works: {
      eyebrow: "Archive",
      title: "Works by Category",
      copy: "Browse the portfolio by production field, with clean project titles instead of source-file names.",
      searchLabel: "Search",
      searchPlaceholder: "Search title, category or keyword",
      filterAria: "Work category filters",
      empty: "No matching works found."
    },
    footer: { label: "Mars XPO / Motion Portfolio" },
    modal: {
      closeAria: "Close preview",
      prev: "Previous",
      next: "Next"
    },
    player: {
      controls: "Video controls",
      play: "Play",
      pause: "Pause",
      mute: "Mute",
      unmute: "Unmute",
      seek: "Playback position",
      volume: "Volume",
      fullscreen: "Fullscreen",
      exitFullscreen: "Exit fullscreen"
    },
    metrics: {
      works: "Works",
      videos: "Videos",
      images: "Images/GIF",
      categories: "Fields"
    },
    filters: { all: "All" },
    errors: {
      video: "This video is temporarily unavailable.",
      image: "This image is temporarily unavailable."
    }
  }
};

const rawWorks = [
  {
    id: "aigc-masteel-hefei-screen",
    title: "马钢合肥展裸眼大屏",
    category: "AIGC",
    src: "../作品选集_预览/AIGC/马钢合肥展裸眼大屏.mp4",
    poster: "./assets/aigc-masteel-hefei-screen.jpg",
    mediaFit: "contain",
    note: "合肥展裸眼大屏影像与AI辅助视觉创作",
    tags: ["AIGC", "马钢", "合肥展", "裸眼3D", "大屏"]
  },
  {
    id: "clip-oylj-2024",
    title: "欧冶链金宣传片",
    category: "剪辑包装",
    src: "../作品选集_预览/剪辑包装/241010欧冶链金宣传片.mp4",
    note: "企业品牌影像与工业视觉包装",
    tags: ["宣传片", "企业", "工业"]
  },
  {
    id: "clip-pv-2024",
    title: "24光伏展宝钢",
    category: "剪辑包装",
    src: "../作品选集_预览/剪辑包装/24光伏展宝钢0617M.mp4",
    note: "展会传播视频与现场节奏剪辑",
    tags: ["展会", "快剪", "宝钢"]
  },
  {
    id: "clip-innovate-magang",
    title: "创新马钢最终字幕版",
    category: "剪辑包装",
    src: "../作品选集_预览/剪辑包装/创新马钢最终字幕版.mp4",
    note: "专题片叙事与字幕成片",
    tags: ["专题片", "字幕", "马钢"]
  },
  {
    id: "clip-geothermal",
    title: "北京快剪地热宝钢展台",
    category: "剪辑包装",
    src: "../作品选集_预览/剪辑包装/北京快剪地热宝钢展台.mp4",
    note: "展台活动快剪",
    tags: ["展台", "快剪", "活动"]
  },
  {
    id: "clip-baodi",
    title: "宝地启园",
    category: "剪辑包装",
    src: "../作品选集_预览/剪辑包装/宝地启园0329.mp4",
    note: "园区项目影像包装",
    tags: ["园区", "项目", "包装"]
  },
  {
    id: "clip-smart-magang",
    title: "智慧马钢最终版",
    category: "剪辑包装",
    src: "../作品选集_预览/剪辑包装/智慧马钢最终版.mp4",
    note: "智慧制造专题成片",
    tags: ["智慧制造", "专题片", "马钢"]
  },
  {
    id: "clip-train",
    title: "火车铁轨有字幕",
    category: "剪辑包装",
    src: "../作品选集_预览/剪辑包装/火车铁轨有字幕.mp4",
    note: "交通与工业场景叙事",
    tags: ["交通", "工业", "字幕"]
  },
  {
    id: "clip-annual-chain",
    title: "链金2023年度大事记",
    category: "剪辑包装",
    src: "../作品选集_预览/剪辑包装/链金2023年度大事记.mp4",
    note: "年度事件梳理与纪实包装",
    tags: ["年度", "大事记", "企业"]
  },
  {
    id: "clip-chain-v5",
    title: "链金第五稿",
    category: "剪辑包装",
    src: "../作品选集_预览/剪辑包装/链金第五稿_0103.mp4",
    note: "品牌片迭代版本",
    tags: ["品牌片", "版本", "链金"]
  },
  {
    id: "clip-leiyunshang",
    title: "雷允上年会宣传片",
    category: "剪辑包装",
    src: "../作品选集_预览/剪辑包装/雷允上年会宣传片无水印_2501010.mp4",
    note: "年会宣传与节庆氛围包装",
    tags: ["年会", "宣传片", "无水印"]
  },
  {
    id: "clip-magang-plan",
    title: "马钢十四五规划",
    category: "剪辑包装",
    src: "../作品选集_预览/剪辑包装/马钢十四五规划0809改.mp4",
    note: "规划专题片与企业叙事",
    tags: ["规划", "专题片", "马钢"]
  },

  {
    id: "ani-210411",
    title: "动画短片 210411",
    category: "动画",
    src: "../作品选集_预览/动画/2104112045530227.mp4",
    note: "阶段性动画成片",
    tags: ["动画", "短片"]
  },
  {
    id: "ani-finance",
    title: "宝钢财务",
    category: "动画",
    src: "../作品选集_预览/动画/宝钢财务.mp4",
    note: "企业服务动画表达",
    tags: ["企业", "动画", "宝钢"]
  },
  {
    id: "ani-xintegang",
    title: "新特钢沙盘剪辑合成",
    category: "动画",
    src: "../作品选集_预览/动画/新特钢沙盘剪辑合成1226.mp4",
    note: "沙盘展示视频合成",
    tags: ["沙盘", "合成", "三维"]
  },
  {
    id: "ani-niubao",
    title: "牛小宝亮相片",
    category: "动画",
    src: "../作品选集_预览/动画/牛小宝亮相片1222字幕版.mp4",
    note: "IP角色出场动画与字幕包装",
    tags: ["IP", "角色", "字幕"]
  },
  {
    id: "ani-car-body",
    title: "白车身与机械臂",
    category: "动画",
    src: "../作品选集_预览/动画/白车身+机械臂播放文件+火花.mp4",
    note: "工业制造流程动画",
    tags: ["汽车", "机械臂", "工业"]
  },
  {
    id: "ani-luohe",
    title: "罗河小子表情包",
    category: "动画",
    src: "../作品选集_预览/动画/罗河小子表情包.mp4",
    note: "角色表情与短动效",
    tags: ["角色", "表情包", "IP"]
  },
  {
    id: "ani-car-particle",
    title: "车身粒子",
    category: "动画",
    src: "../作品选集_预览/动画/车身粒子.mp4",
    note: "粒子视觉与车身动效",
    tags: ["粒子", "汽车", "视觉"]
  },
  {
    id: "ani-car-0417",
    title: "车车0417",
    category: "动画",
    src: "../作品选集_预览/动画/车车0417.mp4",
    note: "车辆主题动画片段",
    tags: ["汽车", "动画"]
  },
  {
    id: "ani-scroll",
    title: "长卷0103",
    category: "动画",
    src: "../作品选集_预览/动画/长卷0103.mp4",
    note: "长卷式视觉叙事",
    tags: ["长卷", "动画", "叙事"]
  },
  {
    id: "ani-space",
    title: "飞机与太空舱",
    category: "动画",
    src: "../作品选集_预览/动画/飞机&太空舱.mp4",
    note: "飞行与空间主题动画",
    tags: ["飞机", "太空", "三维"]
  },
  {
    id: "gif-application",
    title: "一体化应用",
    category: "动画",
    src: "../作品选集/动画/宝钢动图/02一体化应用600.gif",
    note: "产品应用动图",
    tags: ["动图", "应用", "宝钢"]
  },
  {
    id: "gif-solution",
    title: "解决方案动图",
    category: "动画",
    src: "../作品选集/动画/宝钢动图/03解决方案_1.gif",
    note: "解决方案视觉表达",
    tags: ["动图", "方案"]
  },
  {
    id: "gif-bin-meta",
    title: "B-in Meta",
    category: "动画",
    src: "../作品选集/动画/宝钢动图/04b-in meta1000.gif",
    note: "平台概念动效",
    tags: ["动图", "平台", "概念"]
  },
  {
    id: "gif-delivery",
    title: "精准配送",
    category: "动画",
    src: "../作品选集/动画/宝钢动图/05精准配送.gif",
    note: "服务流程动效",
    tags: ["动图", "配送", "流程"]
  },
  {
    id: "gif-vave",
    title: "VAVE",
    category: "动画",
    src: "../作品选集/动画/宝钢动图/06VAVE600.gif",
    note: "价值工程动图",
    tags: ["动图", "VAVE"]
  },
  {
    id: "gif-new-car",
    title: "新车发布",
    category: "动画",
    src: "../作品选集/动画/宝钢动图/07新车发布600.gif",
    note: "发布会传播动图",
    tags: ["动图", "发布", "汽车"]
  },
  {
    id: "gif-recycle",
    title: "可循环",
    category: "动画",
    src: "../作品选集/动画/宝钢动图/08可循环-2.gif",
    note: "低碳循环主题动效",
    tags: ["动图", "低碳", "循环"]
  },
  {
    id: "gif-buy-car",
    title: "购车流程",
    category: "动画",
    src: "../作品选集/动画/宝钢动图/08购车-1000.gif",
    note: "用户流程动图",
    tags: ["动图", "购车", "流程"]
  },
  {
    id: "gif-mobile",
    title: "移动端",
    category: "动画",
    src: "../作品选集/动画/宝钢动图/09移动端1000.gif",
    note: "移动体验动效",
    tags: ["动图", "移动端"]
  },
  {
    id: "gif-exhibition",
    title: "展览动图",
    category: "动画",
    src: "../作品选集/动画/宝钢动图/10展览600.gif",
    note: "展览传播动图",
    tags: ["动图", "展览"]
  },
  {
    id: "gif-bcb",
    title: "BCB讲座",
    category: "动画",
    src: "../作品选集/动画/宝钢动图/bcb讲座.gif",
    note: "讲座活动动效",
    tags: ["动图", "讲座"]
  },
  {
    id: "gif-ctb",
    title: "CTB电池包",
    category: "动画",
    src: "../作品选集/动画/宝钢动图/CTB电池包.gif",
    note: "汽车电池结构动效",
    tags: ["动图", "电池", "汽车"]
  },
  {
    id: "gif-ppm",
    title: "PPM",
    category: "动画",
    src: "../作品选集/动画/宝钢动图/PPM.gif",
    note: "指标视觉动效",
    tags: ["动图", "指标"]
  },
  {
    id: "gif-sunroof",
    title: "一体天幕",
    category: "动画",
    src: "../作品选集/动画/宝钢动图/一体天幕.gif",
    note: "汽车结构主题动图",
    tags: ["动图", "汽车", "结构"]
  },
  {
    id: "gif-low-carbon-car",
    title: "低碳汽车板",
    category: "动画",
    src: "../作品选集/动画/宝钢动图/低碳汽车板.gif",
    note: "低碳材料传播动图",
    tags: ["动图", "低碳", "材料"]
  },
  {
    id: "gif-lifecycle",
    title: "全生命周期 ICD",
    category: "动画",
    src: "../作品选集/动画/宝钢动图/全生命周期icd.gif",
    note: "生命周期流程动图",
    tags: ["动图", "生命周期"]
  },
  {
    id: "gif-netzero-center",
    title: "净零碳加工中心",
    category: "动画",
    src: "../作品选集/动画/宝钢动图/净零碳加工中心 (2).gif",
    note: "低碳加工场景动图",
    tags: ["动图", "净零碳"]
  },
  {
    id: "gif-hydrogen",
    title: "氢基竖炉流程",
    category: "动画",
    src: "../作品选集/动画/宝钢动图/宝钢氢基竖炉流程净零碳路径_1.gif",
    note: "流程科普动图",
    tags: ["动图", "流程", "低碳"]
  },
  {
    id: "gif-clean-transport",
    title: "清洁运输模式",
    category: "动画",
    src: "../作品选集/动画/宝钢动图/支持清洁运输模式_1.gif",
    note: "运输模式动效",
    tags: ["动图", "运输", "低碳"]
  },
  {
    id: "gif-future-car",
    title: "未来车型低碳节能安全",
    category: "动画",
    src: "../作品选集/动画/宝钢动图/支持用户未来车型实现低碳节能安全_1.gif",
    note: "汽车材料价值动图",
    tags: ["动图", "汽车", "低碳"]
  },
  {
    id: "gif-digital-coil",
    title: "数字钢卷",
    category: "动画",
    src: "../作品选集/动画/宝钢动图/数字钢卷_1.gif",
    note: "数字化钢卷动图",
    tags: ["动图", "数字化"]
  },
  {
    id: "gif-digitalization",
    title: "数智化",
    category: "动画",
    src: "../作品选集/动画/宝钢动图/数智化.gif",
    note: "数智化主题动效",
    tags: ["动图", "数智化"]
  },
  {
    id: "gif-laser",
    title: "激光拼焊",
    category: "动画",
    src: "../作品选集/动画/宝钢动图/激光拼焊_2.gif",
    note: "制造工艺动图",
    tags: ["动图", "激光", "工艺"]
  },

  {
    id: "show-media1",
    title: "媒体1",
    category: "展实拍",
    src: "../作品选集_预览/展实拍/媒体1.mp4",
    note: "展厅现场影像记录",
    tags: ["实拍", "展厅"]
  },
  {
    id: "show-guanshan",
    title: "官山一镜到底",
    category: "展实拍",
    src: "../作品选集_预览/展实拍/官山 一镜到底.mp4",
    note: "空间实拍与连续动线",
    tags: ["实拍", "一镜到底", "空间"]
  },
  {
    id: "show-auto-expo",
    title: "意通数字力量 燃动宝钢上海车展",
    category: "展实拍",
    src: "../作品选集_预览/展实拍/意通数字力量 燃动宝钢上海车展.mp4",
    note: "车展现场实拍剪辑",
    tags: ["实拍", "车展", "宝钢"]
  },
  {
    id: "show-baosteel-silicon-hall",
    title: "宝钢硅钢展厅",
    category: "展实拍",
    src: "../作品选集_预览/展实拍/宝钢硅钢展厅.mp4",
    note: "宝钢硅钢展厅现场实拍与展陈影像",
    tags: ["实拍", "展厅", "宝钢", "硅钢"]
  },
  {
    id: "show-oylj-party",
    title: "欧冶链金 带党建",
    category: "展实拍",
    src: "../作品选集_预览/展实拍/欧冶链金_带党建.mp4",
    note: "展陈内容现场记录",
    tags: ["实拍", "党建", "展陈"]
  },
  {
    id: "show-magang-tour",
    title: "马钢展示馆漫游截选",
    category: "展实拍",
    src: "../作品选集_预览/展实拍/马钢展示馆漫游截选.mp4",
    note: "展示馆项目片段",
    tags: ["实拍", "展示馆", "马钢"]
  },
  {
    id: "show-magang-rd",
    title: "马钢研发中心科技展示馆",
    category: "展实拍",
    src: "../作品选集_预览/展实拍/马钢研发中心科技展示馆.mp4",
    note: "科技展示馆实拍成片",
    tags: ["实拍", "科技馆", "马钢"]
  },

  {
    id: "roam-guizhou",
    title: "贵州勘设股份漫游",
    category: "漫游",
    src: "../作品选集_预览/漫游/g_贵州勘设股份漫游解说合成1013B.mp4",
    note: "企业空间漫游与解说合成",
    tags: ["漫游", "空间", "解说"]
  },
  {
    id: "roam-shanghai-auto",
    title: "上海车展宝钢 DEMO",
    category: "漫游",
    src: "../作品选集_预览/漫游/上海车展宝钢DEMO0410_加音乐.mp4",
    note: "展台方案漫游与音乐合成",
    tags: ["漫游", "车展", "宝钢"]
  },
  {
    id: "roam-cscec",
    title: "中建四局漫游",
    category: "漫游",
    src: "../作品选集_预览/漫游/中建四局漫游_1115.mp4",
    note: "建筑空间方案漫游",
    tags: ["漫游", "建筑"]
  },
  {
    id: "roam-manufacturing",
    title: "制造业大会",
    category: "漫游",
    src: "../作品选集_预览/漫游/制造业大会_0823_2.mp4",
    note: "大会展陈方案预演",
    tags: ["漫游", "展陈", "大会"]
  },
  {
    id: "roam-industry",
    title: "工博会",
    category: "漫游",
    src: "../作品选集_预览/漫游/工博会.mp4",
    note: "展会空间演示",
    tags: ["漫游", "工博会"]
  },
  {
    id: "roam-industry-3d",
    title: "工博会裸眼3D音乐",
    category: "漫游",
    src: "../作品选集_预览/漫游/工博会裸眼3D音乐.mp4",
    note: "裸眼3D视觉与音乐包装",
    tags: ["漫游", "裸眼3D", "音乐"]
  },
  {
    id: "roam-quzhou-school",
    title: "衢州中学漫游",
    category: "漫游",
    src: "../作品选集_预览/漫游/衢州中学11 29.mp4",
    note: "校园空间方案漫游",
    tags: ["漫游", "校园"]
  },
  {
    id: "roam-chenzhi",
    title: "辰致科技上海车展投标视频",
    category: "漫游",
    src: "../作品选集_预览/漫游/辰致科技上海车展投标视频_0307.mp4",
    note: "投标方案视频与展台预览",
    tags: ["漫游", "投标", "车展"]
  },
  {
    id: "roam-tonggu",
    title: "铜鼓生态研学提案视频",
    category: "漫游",
    src: "../作品选集_预览/漫游/铜鼓生态研学提案视频_0727.mp4",
    note: "研学空间提案漫游",
    tags: ["漫游", "生态", "研学"]
  },

  {
    id: "model-portrait-bust-views",
    title: "人物半身像 · 三视图",
    category: "建模",
    src: "../作品选集/建模/人物半身像-三视图.png",
    mediaFit: "contain",
    note: "人物半身雕塑的正面、侧面与背面展示",
    tags: ["人物", "雕塑", "建模", "三视图"]
  },
  {
    id: "model-portrait-bust-finished",
    title: "人物半身像 · 实物展示",
    category: "建模",
    src: "../作品选集/建模/人物半身像-实物展示.jpg",
    mediaFit: "contain",
    note: "人物雕塑成品与玻璃罩陈列实拍",
    tags: ["人物", "雕塑", "建模", "实物"]
  },
  {
    id: "model-blindbox-01",
    title: "角色概念 01",
    category: "建模",
    src: "../作品选集/建模/00184-2009272588-(masterpiece, top quality, best quality, official art, beautiful and aesthetic_1.2),Cute,Blind box,Best quality,solo,A Cyan cart.png",
    note: "角色与盲盒风格概念图",
    tags: ["建模", "角色", "概念"]
  },
  {
    id: "model-blindbox-02",
    title: "角色概念 02",
    category: "建模",
    src: "../作品选集/建模/00188-3815218810-(masterpiece, top quality, best quality, official art, beautiful and aesthetic_1.2),Cute,Blind box,Best quality,solo,A Cyan cart.png",
    note: "角色与盲盒风格概念图",
    tags: ["建模", "角色", "概念"]
  },
  {
    id: "model-fountain",
    title: "来自世界的风喷泉彩虹",
    category: "建模",
    src: "../作品选集_预览/建模/5.1、来自世界的风喷泉彩虹06.08.mp4",
    note: "公共艺术与空间视觉视频",
    tags: ["建模", "公共艺术", "视频"]
  },
  {
    id: "model-visual-01",
    title: "三维视觉稿",
    category: "建模",
    src: "../作品选集/建模/65c0d06efa8503ba261a211dbc48bbb.png",
    note: "三维画面与氛围视觉",
    tags: ["建模", "视觉稿"]
  },
  {
    id: "model-concept-01",
    title: "概念图 01",
    category: "建模",
    src: "../作品选集/建模/b993a3e38729512f5dd7b5b8f5edb88.jpg",
    note: "视觉概念与场景设计",
    tags: ["概念", "场景"]
  },
  {
    id: "model-concept-02",
    title: "概念图 02",
    category: "建模",
    src: "../作品选集/建模/e6e17ec0bb13ecc84a3de45a2f337e2.jpg",
    note: "视觉概念与场景设计",
    tags: ["概念", "场景"]
  },
  {
    id: "model-tongluren",
    title: "同路人",
    category: "建模",
    src: "../作品选集/建模/同路人.jpg",
    note: "主题视觉作品",
    tags: ["视觉", "建模"]
  },
  {
    id: "model-baosteel-ip",
    title: "宝钢 IP",
    category: "建模",
    src: "../作品选集/建模/宝钢ip.gif",
    note: "IP形象动图",
    tags: ["IP", "动图", "宝钢"]
  },
  {
    id: "model-deer",
    title: "小鹿",
    category: "建模",
    src: "../作品选集/建模/小鹿.gif",
    note: "角色动图与形象练习",
    tags: ["角色", "动图"]
  },
  {
    id: "model-wechat-photo",
    title: "早期建模图",
    category: "建模",
    src: "../作品选集/建模/微信图片_20210115095506.jpg",
    note: "阶段性建模图像",
    tags: ["建模", "图像"]
  },
  {
    id: "model-wechat-shot",
    title: "展示截图",
    category: "建模",
    src: "../作品选集/建模/微信截图_20231205174811.png",
    note: "项目过程截图",
    tags: ["截图", "展示"]
  },
  {
    id: "model-sculpture-02",
    title: "雕塑 02",
    category: "建模",
    src: "../作品选集/建模/雕塑 (2).jpg",
    note: "雕塑项目图像",
    tags: ["雕塑", "建模"]
  },
  {
    id: "model-sculpture-03",
    title: "雕塑 03",
    category: "建模",
    src: "../作品选集/建模/雕塑 (3).jpg",
    note: "雕塑项目图像",
    tags: ["雕塑", "建模"]
  },
  {
    id: "model-sculpture",
    title: "雕塑",
    category: "建模",
    src: "../作品选集/建模/雕塑.jpg",
    note: "雕塑项目图像",
    tags: ["雕塑", "建模"]
  },
  {
    id: "steel-34",
    title: "钢铁材质渲染 01",
    category: "建模",
    src: "../作品选集/建模/钢铁/untitled.34.png",
    note: "材质与工业表面渲染",
    tags: ["钢铁", "材质", "渲染"]
  },
  {
    id: "steel-35",
    title: "钢铁材质渲染 02",
    category: "建模",
    src: "../作品选集/建模/钢铁/untitled.35.png",
    note: "材质与工业表面渲染",
    tags: ["钢铁", "材质", "渲染"]
  },
  {
    id: "steel-36",
    title: "钢铁材质渲染 03",
    category: "建模",
    src: "../作品选集/建模/钢铁/untitled.36.png",
    note: "材质与工业表面渲染",
    tags: ["钢铁", "材质", "渲染"]
  },
  {
    id: "steel-37",
    title: "钢铁材质渲染 04",
    category: "建模",
    src: "../作品选集/建模/钢铁/untitled.37.png",
    note: "材质与工业表面渲染",
    tags: ["钢铁", "材质", "渲染"]
  },
  {
    id: "steel-38",
    title: "钢铁材质渲染 05",
    category: "建模",
    src: "../作品选集/建模/钢铁/untitled.38.png",
    note: "材质与工业表面渲染",
    tags: ["钢铁", "材质", "渲染"]
  },
  {
    id: "steel-39",
    title: "钢铁材质渲染 06",
    category: "建模",
    src: "../作品选集/建模/钢铁/untitled.39.png",
    note: "材质与工业表面渲染",
    tags: ["钢铁", "材质", "渲染"]
  },
  {
    id: "steel-40",
    title: "钢铁材质渲染 07",
    category: "建模",
    src: "../作品选集/建模/钢铁/untitled.40.png",
    note: "材质与工业表面渲染",
    tags: ["钢铁", "材质", "渲染"]
  },
  {
    id: "steel-41",
    title: "钢铁材质渲染 08",
    category: "建模",
    src: "../作品选集/建模/钢铁/untitled.41.png",
    note: "材质与工业表面渲染",
    tags: ["钢铁", "材质", "渲染"]
  },
  {
    id: "steel-42",
    title: "钢铁材质渲染 09",
    category: "建模",
    src: "../作品选集/建模/钢铁/untitled.42.png",
    note: "材质与工业表面渲染",
    tags: ["钢铁", "材质", "渲染"]
  },
  {
    id: "steel-43",
    title: "钢铁材质渲染 10",
    category: "建模",
    src: "../作品选集/建模/钢铁/untitled.43.png",
    note: "材质与工业表面渲染",
    tags: ["钢铁", "材质", "渲染"]
  },

  {
    id: "student-01",
    title: "学生时期作品 01",
    category: "学生时期",
    src: "../作品选集/学生时期/2a2a64425dea7cfabd943a0de80b51b.jpg",
    note: "早期视觉作品",
    tags: ["学生时期", "视觉"]
  },
  {
    id: "student-02",
    title: "学生时期作品 02",
    category: "学生时期",
    src: "../作品选集/学生时期/5cb81e90a31fd2042b757ea680741bc.jpg",
    note: "早期视觉作品",
    tags: ["学生时期", "视觉"]
  },
  {
    id: "student-03",
    title: "学生时期作品 03",
    category: "学生时期",
    src: "../作品选集/学生时期/9d4241ac7de5eb8fc6e0135371792ae.jpg",
    note: "早期视觉作品",
    tags: ["学生时期", "视觉"]
  }
];

const workCopy = {
  zh: {
    "clip-pv-2024": {
      title: "宝钢光伏展影像",
      note: "展会传播视频与现场节奏剪辑"
    },
    "clip-innovate-magang": {
      title: "创新马钢专题片",
      note: "企业专题叙事与字幕包装"
    },
    "clip-train": {
      title: "铁路工业影像",
      note: "交通与工业场景叙事"
    },
    "clip-annual-chain": {
      title: "链金年度大事记",
      note: "年度事件梳理与纪实包装"
    },
    "clip-chain-v5": {
      title: "链金品牌片",
      note: "企业品牌影像与视觉包装"
    },
    "ani-210411": {
      title: "动画短片",
      note: "角色与场景动画成片"
    },
    "ani-xintegang": {
      title: "新特钢沙盘展示",
      note: "沙盘展示视频与三维合成"
    },
    "ani-niubao": {
      title: "牛小宝亮相动画",
      note: "IP角色出场动画与字幕包装"
    },
    "ani-car-body": {
      title: "白车身机械臂动画",
      note: "工业制造流程动画"
    },
    "ani-car-0417": {
      title: "车辆动画片段",
      note: "车辆主题动画表达"
    },
    "ani-scroll": {
      title: "长卷视觉叙事",
      note: "长卷式视觉叙事"
    },
    "show-media1": {
      title: "展厅现场影像",
      note: "展厅现场影像记录"
    },
    "show-oylj-party": {
      title: "欧冶链金展陈记录",
      note: "展陈内容现场记录"
    },
    "show-magang-tour": {
      title: "马钢展示馆漫游",
      note: "展示馆项目影像片段"
    },
    "roam-shanghai-auto": {
      title: "宝钢上海车展漫游",
      note: "展台方案漫游与音乐包装"
    },
    "roam-manufacturing": {
      title: "制造业大会展陈漫游",
      note: "大会展陈方案预演"
    },
    "roam-industry-3d": {
      title: "工博会裸眼3D漫游",
      note: "裸眼3D视觉与音乐包装"
    },
    "roam-quzhou-school": {
      title: "衢州中学校园漫游",
      note: "校园空间方案漫游"
    },
    "roam-chenzhi": {
      title: "辰致科技车展提案",
      note: "投标方案视频与展台预览"
    },
    "roam-tonggu": {
      title: "铜鼓生态研学提案",
      note: "研学空间提案漫游"
    },
    "model-blindbox-01": {
      title: "角色盲盒概念 A",
      note: "角色与盲盒风格概念图"
    },
    "model-blindbox-02": {
      title: "角色盲盒概念 B",
      note: "角色与盲盒风格概念图"
    },
    "model-visual-01": {
      title: "三维视觉概念",
      note: "三维画面与氛围视觉"
    },
    "model-concept-01": {
      title: "场景概念图 A",
      note: "视觉概念与场景设计"
    },
    "model-concept-02": {
      title: "场景概念图 B",
      note: "视觉概念与场景设计"
    },
    "model-wechat-shot": {
      title: "项目展示截图",
      note: "项目过程与展示画面"
    },
    "model-sculpture-02": {
      title: "雕塑造型研究 A",
      note: "雕塑项目图像"
    },
    "model-sculpture-03": {
      title: "雕塑造型研究 B",
      note: "雕塑项目图像"
    },
    "model-sculpture": {
      title: "雕塑造型研究 C",
      note: "雕塑项目图像"
    },
    "student-01": {
      title: "校园视觉练习 A",
      note: "早期视觉作品"
    },
    "student-02": {
      title: "校园视觉练习 B",
      note: "早期视觉作品"
    },
    "student-03": {
      title: "校园视觉练习 C",
      note: "早期视觉作品"
    }
  },
  en: {
    "aigc-masteel-hefei-screen": {
      title: "MaSteel Hefei Expo 3D Screen",
      note: "AI-assisted visuals for a glasses-free 3D exhibition screen."
    },
    "clip-oylj-2024": {
      title: "Ouyeel Chain Gold Promo Film",
      note: "Corporate brand film with industrial visual packaging."
    },
    "clip-pv-2024": {
      title: "Baosteel PV Expo Film",
      note: "Expo communication video with event-paced editing."
    },
    "clip-innovate-magang": {
      title: "Innovating MaSteel Documentary",
      note: "Documentary storytelling with subtitle-ready finishing."
    },
    "clip-geothermal": {
      title: "Baosteel Geothermal Booth Quick Edit",
      note: "Fast-paced edit for booth activity and event moments."
    },
    "clip-baodi": {
      title: "Baodi Qiyuan Park Film",
      note: "Project film packaging for a campus and park narrative."
    },
    "clip-smart-magang": {
      title: "Smart MaSteel Documentary",
      note: "Finished documentary focused on smart manufacturing."
    },
    "clip-train": {
      title: "Railway Industrial Film",
      note: "Traffic and industrial scene storytelling with subtitles."
    },
    "clip-annual-chain": {
      title: "Chain Gold 2023 Year in Review",
      note: "Annual milestone film with documentary-style packaging."
    },
    "clip-chain-v5": {
      title: "Chain Gold Brand Film V5",
      note: "Iterated version of a corporate brand film."
    },
    "clip-leiyunshang": {
      title: "Leiyunshang Annual Meeting Promo",
      note: "Festive annual-meeting promotion and event atmosphere."
    },
    "clip-magang-plan": {
      title: "MaSteel 14th Five-Year Plan",
      note: "Planning documentary with corporate narrative structure."
    },
    "ani-210411": {
      title: "Animation Short 210411",
      note: "A staged animation short and production milestone."
    },
    "ani-finance": {
      title: "Baosteel Finance",
      note: "Animated communication for corporate service content."
    },
    "ani-xintegang": {
      title: "Special Steel Sand Table Composite",
      note: "Composite video for a digital sand-table presentation."
    },
    "ani-niubao": {
      title: "Niuxiaobao Reveal Film",
      note: "IP character reveal animation with subtitle packaging."
    },
    "ani-car-body": {
      title: "Body-in-White and Robotic Arm",
      note: "Industrial manufacturing process animation."
    },
    "ani-luohe": {
      title: "Luohe Kid Expression Pack",
      note: "Character expression and short-form motion design."
    },
    "ani-car-particle": {
      title: "Car Body Particles",
      note: "Particle-based vehicle visual and body motion study."
    },
    "ani-car-0417": {
      title: "Car Animation 0417",
      note: "Vehicle-themed animation segment."
    },
    "ani-scroll": {
      title: "Long Scroll 0103",
      note: "Visual storytelling using a long-scroll composition."
    },
    "ani-space": {
      title: "Aircraft & Space Capsule",
      note: "Flight and space-themed animation sequence."
    },
    "gif-application": {
      title: "Integrated Application",
      note: "Animated product application visual."
    },
    "gif-solution": {
      title: "Solution Motion Graphic",
      note: "Visual explanation for a solution framework."
    },
    "gif-bin-meta": {
      title: "B-in Meta",
      note: "Motion concept for a platform idea."
    },
    "gif-delivery": {
      title: "Precision Delivery",
      note: "Animated service-process visualization."
    },
    "gif-vave": {
      title: "VAVE",
      note: "Animated value-engineering communication."
    },
    "gif-new-car": {
      title: "New Car Launch",
      note: "Motion graphic for a launch communication scenario."
    },
    "gif-recycle": {
      title: "Circular Reuse",
      note: "Low-carbon circularity themed motion visual."
    },
    "gif-buy-car": {
      title: "Car Purchase Flow",
      note: "Animated user journey and purchase process."
    },
    "gif-mobile": {
      title: "Mobile Experience",
      note: "Motion visual for a mobile experience."
    },
    "gif-exhibition": {
      title: "Exhibition Motion Graphic",
      note: "Animated visual for exhibition communication."
    },
    "gif-bcb": {
      title: "BCB Lecture",
      note: "Motion asset for a lecture and event scenario."
    },
    "gif-ctb": {
      title: "CTB Battery Pack",
      note: "Animated explanation of an automotive battery structure."
    },
    "gif-ppm": {
      title: "PPM",
      note: "Metric-focused motion visualization."
    },
    "gif-sunroof": {
      title: "Integrated Panoramic Roof",
      note: "Automotive structure motion visual."
    },
    "gif-low-carbon-car": {
      title: "Low-Carbon Automotive Sheet",
      note: "Animated communication for low-carbon materials."
    },
    "gif-lifecycle": {
      title: "Full Lifecycle ICD",
      note: "Animated lifecycle-process visualization."
    },
    "gif-netzero-center": {
      title: "Net-Zero Carbon Processing Center",
      note: "Low-carbon processing scene in motion."
    },
    "gif-hydrogen": {
      title: "Hydrogen-Based Shaft Furnace Flow",
      note: "Process explanation for a net-zero carbon pathway."
    },
    "gif-clean-transport": {
      title: "Clean Transport Mode",
      note: "Motion visual for clean transportation."
    },
    "gif-future-car": {
      title: "Future Vehicle Low-Carbon Safety",
      note: "Automotive material value proposition in motion."
    },
    "gif-digital-coil": {
      title: "Digital Steel Coil",
      note: "Digitalized steel-coil motion graphic."
    },
    "gif-digitalization": {
      title: "Digital Intelligence",
      note: "Motion visual for digital and intelligent operations."
    },
    "gif-laser": {
      title: "Laser Tailor Welding",
      note: "Animated manufacturing-process visual."
    },
    "show-media1": {
      title: "Exhibition Media 01",
      note: "On-site exhibition image record."
    },
    "show-guanshan": {
      title: "Guanshan One-Shot Tour",
      note: "Spatial footage with a continuous movement route."
    },
    "show-auto-expo": {
      title: "Yitong Digital Power at Auto Shanghai",
      note: "On-site auto show footage and edit."
    },
    "show-baosteel-silicon-hall": {
      title: "Baosteel Silicon Steel Exhibition Hall",
      note: "On-site exhibition footage for the Baosteel Silicon Steel Hall."
    },
    "show-oylj-party": {
      title: "Ouyeel Chain Gold Exhibition Record",
      note: "On-site record of exhibition and party-building content."
    },
    "show-magang-tour": {
      title: "MaSteel Exhibition Hall Walkthrough Cut",
      note: "Selected segment from an exhibition hall project."
    },
    "show-magang-rd": {
      title: "MaSteel R&D Center Technology Hall",
      note: "Finished on-site film for a technology showroom."
    },
    "roam-guizhou": {
      title: "Guizhou Survey & Design Walkthrough",
      note: "Corporate spatial walkthrough with narration composite."
    },
    "roam-shanghai-auto": {
      title: "Baosteel Auto Shanghai Demo",
      note: "Booth proposal walkthrough with music finishing."
    },
    "roam-cscec": {
      title: "CSCEC Fourth Bureau Walkthrough",
      note: "Architectural space proposal walkthrough."
    },
    "roam-manufacturing": {
      title: "Manufacturing Conference Walkthrough",
      note: "Previsualization for a conference exhibition plan."
    },
    "roam-industry": {
      title: "Industry Expo",
      note: "Spatial demonstration for an exhibition project."
    },
    "roam-industry-3d": {
      title: "Industry Expo Glasses-Free 3D",
      note: "Glasses-free 3D visual and music package."
    },
    "roam-quzhou-school": {
      title: "Quzhou Middle School Walkthrough",
      note: "Campus spatial proposal walkthrough."
    },
    "roam-chenzhi": {
      title: "Chenzhi Technology Auto Shanghai Bid Film",
      note: "Bid proposal video and booth previsualization."
    },
    "roam-tonggu": {
      title: "Tonggu Eco Study Proposal Film",
      note: "Ecological study-trip spatial proposal walkthrough."
    },
    "model-blindbox-01": {
      title: "Character Concept 01",
      note: "Character and blind-box style concept image."
    },
    "model-blindbox-02": {
      title: "Character Concept 02",
      note: "Character and blind-box style concept image."
    },
    "model-fountain": {
      title: "World Wind Fountain Rainbow",
      note: "Public art and spatial visual video."
    },
    "model-visual-01": {
      title: "3D Visual Draft",
      note: "3D scene image and atmosphere visual."
    },
    "model-concept-01": {
      title: "Concept Image 01",
      note: "Visual concept and scene design."
    },
    "model-concept-02": {
      title: "Concept Image 02",
      note: "Visual concept and scene design."
    },
    "model-tongluren": {
      title: "Fellow Traveler",
      note: "Thematic visual work."
    },
    "model-baosteel-ip": {
      title: "Baosteel IP",
      note: "IP character motion graphic."
    },
    "model-deer": {
      title: "Little Deer",
      note: "Character motion and visual practice."
    },
    "model-wechat-photo": {
      title: "Early Modeling Image",
      note: "Staged 3D modeling image."
    },
    "model-wechat-shot": {
      title: "Presentation Screenshot",
      note: "Process screenshot from a project."
    },
    "model-portrait-bust-views": {
      title: "Portrait Bust: Three Views",
      note: "Front, side and back views of a portrait bust."
    },
    "model-portrait-bust-finished": {
      title: "Portrait Bust: Finished Piece",
      note: "The finished portrait sculpture displayed under a glass dome."
    },
    "model-sculpture-02": {
      title: "Sculpture 02",
      note: "Sculpture project image."
    },
    "model-sculpture-03": {
      title: "Sculpture 03",
      note: "Sculpture project image."
    },
    "model-sculpture": {
      title: "Sculpture",
      note: "Sculpture project image."
    },
    "steel-34": {
      title: "Steel Material Render 01",
      note: "Material and industrial surface rendering."
    },
    "steel-35": {
      title: "Steel Material Render 02",
      note: "Material and industrial surface rendering."
    },
    "steel-36": {
      title: "Steel Material Render 03",
      note: "Material and industrial surface rendering."
    },
    "steel-37": {
      title: "Steel Material Render 04",
      note: "Material and industrial surface rendering."
    },
    "steel-38": {
      title: "Steel Material Render 05",
      note: "Material and industrial surface rendering."
    },
    "steel-39": {
      title: "Steel Material Render 06",
      note: "Material and industrial surface rendering."
    },
    "steel-40": {
      title: "Steel Material Render 07",
      note: "Material and industrial surface rendering."
    },
    "steel-41": {
      title: "Steel Material Render 08",
      note: "Material and industrial surface rendering."
    },
    "steel-42": {
      title: "Steel Material Render 09",
      note: "Material and industrial surface rendering."
    },
    "steel-43": {
      title: "Steel Material Render 10",
      note: "Material and industrial surface rendering."
    },
    "student-01": {
      title: "Student Work 01",
      note: "Early visual work."
    },
    "student-02": {
      title: "Student Work 02",
      note: "Early visual work."
    },
    "student-03": {
      title: "Student Work 03",
      note: "Early visual work."
    }
  }
};

const works = rawWorks.map((item) => ({
  ...item,
  kind: getKind(item.src),
  ext: getExtension(item.src)
}));

const heroWorkId = "show-baosteel-silicon-hall";

const featuredIds = [
  "aigc-masteel-hefei-screen",
  heroWorkId,
  "clip-oylj-2024",
  "roam-shanghai-auto",
  "ani-niubao",
  "model-sculpture"
];

const categoryLookup = new Map(categoryInfo.map((category) => [category.id, category]));
let currentLanguage = getInitialLanguage();
let activeCategory = "all";
let searchTerm = "";
let currentList = [...works];
let currentIndex = 0;
let disposePlayer = null;
let refreshPlayer = null;

const dom = {
  heroVideo: document.getElementById("heroVideo"),
  heroRail: document.getElementById("heroRail"),
  metrics: document.getElementById("metrics"),
  featuredGrid: document.getElementById("featuredGrid"),
  categoryStrip: document.getElementById("categoryStrip"),
  filterBar: document.getElementById("filterBar"),
  workGrid: document.getElementById("workGrid"),
  emptyState: document.getElementById("emptyState"),
  searchInput: document.getElementById("searchInput"),
  modal: document.getElementById("previewModal"),
  modalMedia: document.getElementById("modalMedia"),
  modalTitle: document.getElementById("modalTitle"),
  modalCategory: document.getElementById("modalCategory"),
  modalMeta: document.getElementById("modalMeta"),
  closeModal: document.getElementById("closeModal"),
  prevWork: document.getElementById("prevWork"),
  nextWork: document.getElementById("nextWork"),
  langButtons: document.querySelectorAll("[data-lang-option]")
};

const previewObserver =
  "IntersectionObserver" in window
    ? new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              hydrateVideo(entry.target);
              previewObserver.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "360px" }
      )
    : null;

function getExtension(src) {
  const clean = src.split("?")[0].split("#")[0];
  return clean.slice(clean.lastIndexOf(".") + 1).toLowerCase();
}

function getKind(src) {
  const ext = getExtension(src);
  if (["mp4", "mov", "m4v"].includes(ext)) return "video";
  if (ext === "gif") return "gif";
  return "image";
}

function assetUrl(path) {
  const cleanPath = path.replace(/^(\.\.\/)+/, "");
  const encodedPath = cleanPath
    .split("/")
    .map((segment) => (segment === ".." ? segment : encodeURIComponent(segment)))
    .join("/");

  if (siteConfig.assetBaseUrl) {
    return `${siteConfig.assetBaseUrl}/${encodedPath}`;
  }

  const isInsideLocalSiteFolder = decodeURIComponent(window.location.pathname).includes("/作品集网页/");
  return `${isInsideLocalSiteFolder ? "../" : "./"}${encodedPath}`;
}

function getCategory(item) {
  return categoryLookup.get(item.category) || categoryInfo[0];
}

function normalizeLanguage(language) {
  return language === "en" ? "en" : "zh";
}

function getInitialLanguage() {
  const requestedLanguage = new URLSearchParams(window.location.search).get("lang");
  if (requestedLanguage === "en" || requestedLanguage === "zh") return requestedLanguage;
  try {
    const savedLanguage = window.localStorage.getItem(siteConfig.languageStorageKey);
    if (savedLanguage) return normalizeLanguage(savedLanguage);
  } catch (error) {
    return "zh";
  }
  return "zh";
}

function lookupCopy(language, key) {
  return key.split(".").reduce((value, part) => value && value[part], uiCopy[language]);
}

function t(key) {
  return lookupCopy(currentLanguage, key) ?? lookupCopy("zh", key) ?? key;
}

function applyStaticCopy() {
  document.documentElement.lang = t("htmlLang");
  document.title = t("meta.title");

  const description = document.querySelector('meta[name="description"]');
  const ogTitle = document.querySelector('meta[property="og:title"]');
  const ogDescription = document.querySelector('meta[property="og:description"]');
  description?.setAttribute("content", t("meta.description"));
  ogTitle?.setAttribute("content", t("meta.title"));
  ogDescription?.setAttribute("content", t("meta.description"));

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    node.setAttribute("placeholder", t(node.dataset.i18nPlaceholder));
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((node) => {
    node.setAttribute("aria-label", t(node.dataset.i18nAriaLabel));
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((node) => {
    node.setAttribute("alt", t(node.dataset.i18nAlt));
  });

  dom.langButtons.forEach((button) => {
    const isActive = button.dataset.langOption === currentLanguage;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

function setLanguage(language) {
  const nextLanguage = normalizeLanguage(language);
  try {
    const pageUrl = new URL(window.location.href);
    pageUrl.searchParams.set("lang", nextLanguage);
    window.history.replaceState(window.history.state, "", pageUrl);
  } catch (error) {
    // Language switching remains available when history updates are blocked.
  }
  if (nextLanguage === currentLanguage) {
    applyStaticCopy();
    refreshOpenModal();
    return;
  }

  currentLanguage = nextLanguage;
  try {
    window.localStorage.setItem(siteConfig.languageStorageKey, currentLanguage);
  } catch (error) {
    // Private browsing or locked storage should not block the switch.
  }

  applyStaticCopy();
  renderAll();
  refreshOpenModal();
}

function getCategoryCopy(categoryOrId) {
  const category = typeof categoryOrId === "string" ? categoryLookup.get(categoryOrId) : categoryOrId;
  return category?.copy?.[currentLanguage] || category?.copy?.zh || { label: String(categoryOrId), summary: "" };
}

function getCategoryLabel(categoryOrId) {
  return getCategoryCopy(categoryOrId).label;
}

function getCategorySummary(categoryOrId) {
  return getCategoryCopy(categoryOrId).summary;
}

function cleanDisplayTitle(title) {
  const cleaned = title
    .replace(/\b(?:demo|draft|final|version|cut)\b/gi, "")
    .replace(/\bv\d+\b/gi, "")
    .replace(/\b\d{4,14}[a-z]?\b/gi, "")
    .replace(/^\d{2}(?=[\u4e00-\u9fa5])/g, "")
    .replace(/最终字幕版|最终版|字幕版|播放文件|无水印|截选|带党建|有字幕|第[一二三四五六七八九十百]+稿|加音乐|剪辑合成/g, "")
    .replace(/[_-]+/g, " ")
    .replace(/\s{2,}/g, " ")
    .trim();
  return cleaned || title;
}

function getWorkCopy(item) {
  const localized = workCopy[currentLanguage]?.[item.id] || {};
  const baseTitle = localized.title || item.title;
  return {
    title: cleanDisplayTitle(baseTitle),
    note: localized.note || item.note,
    tags: localized.tags || item.tags
  };
}

function getSearchText(item) {
  const category = getCategory(item);
  const zhCopy = workCopy.zh?.[item.id] || {};
  const enCopy = workCopy.en?.[item.id] || {};
  return [
    item.title,
    item.note,
    zhCopy.title,
    zhCopy.note,
    item.category,
    category.copy.zh.label,
    category.copy.zh.summary,
    category.copy.en.label,
    category.copy.en.summary,
    enCopy.title,
    enCopy.note,
    ...item.tags
  ].join(" ");
}

function renderAll() {
  renderMetrics();
  renderHero();
  renderFeatured();
  renderCategories();
  renderFilters();
  renderWorks();
}

function refreshOpenModal() {
  if (!dom.modal.classList.contains("is-open")) return;

  const item = works.find((work) => work.id === dom.modal.dataset.id);
  if (!item) return;

  const itemCopy = getWorkCopy(item);
  dom.modalTitle.textContent = itemCopy.title;
  dom.modalCategory.textContent = `${getCategoryLabel(item.category)} / ${getKindLabel(item)}`;
  dom.modalMeta.textContent = itemCopy.note;

  const image = dom.modalMedia.querySelector("img.protected-media");
  if (image) image.alt = itemCopy.title;
  refreshPlayer?.();
}

function getKindLabel(item) {
  if (item.kind === "video") return item.ext.toUpperCase();
  if (item.kind === "gif") return "GIF";
  return item.ext.toUpperCase();
}

function hexToRgb(hex) {
  const value = hex.replace("#", "");
  const bigint = parseInt(value, 16);
  return {
    r: (bigint >> 16) & 255,
    g: (bigint >> 8) & 255,
    b: bigint & 255
  };
}

function rgba(hex, alpha) {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function hydrateVideo(video) {
  if (!video || video.src) return;
  video.src = video.dataset.src;
  video.load();
}

function applyMediaGuards(media) {
  media.draggable = false;
  media.classList.add("protected-media");
  if (media.dataset.guarded) return;
  media.dataset.guarded = "true";
  media.addEventListener("contextmenu", (event) => event.preventDefault());
  media.addEventListener("dragstart", (event) => event.preventDefault());
}

function applyVideoGuards(video) {
  applyMediaGuards(video);
  video.controls = false;
  video.controlsList = "nodownload noplaybackrate";
  video.disablePictureInPicture = true;
  video.disableRemotePlayback = true;
}

function observeVideo(video) {
  if (previewObserver) {
    previewObserver.observe(video);
  } else {
    hydrateVideo(video);
  }
}

function createMediaShell(item) {
  const shell = document.createElement("div");
  shell.className = "media-shell";
  const category = getCategory(item);
  shell.style.background = `linear-gradient(135deg, ${rgba(category.color, 0.32)}, rgba(17, 21, 23, 0.9))`;

  if (item.kind === "video") {
    const placeholder = document.createElement("span");
    placeholder.className = "media-placeholder";
    placeholder.textContent = getKindLabel(item);

    const video = document.createElement("video");
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = "metadata";
    if (item.poster) video.poster = item.poster;
    if (item.mediaFit) video.style.objectFit = item.mediaFit;
    applyVideoGuards(video);
    video.dataset.src = assetUrl(item.src);
    video.addEventListener("loadeddata", () => {
      placeholder.style.opacity = "0";
    });
    video.addEventListener("error", () => {
      placeholder.textContent = "VIDEO";
    });

    shell.append(placeholder, video);
    observeVideo(video);
    return shell;
  }

  const image = document.createElement("img");
  applyMediaGuards(image);
  image.loading = "lazy";
  image.decoding = "async";
  image.src = assetUrl(item.src);
  image.alt = getWorkCopy(item).title;
  if (item.mediaFit) image.style.objectFit = item.mediaFit;
  image.addEventListener("error", () => {
    image.remove();
    const placeholder = document.createElement("span");
    placeholder.className = "media-placeholder";
    placeholder.textContent = getKindLabel(item);
    shell.append(placeholder);
  });
  shell.append(image);
  return shell;
}

function addPreviewPlayback(card) {
  const video = card.querySelector("video");
  if (!video) return;

  const play = () => {
    hydrateVideo(video);
    video.play().catch(() => {});
  };

  const pause = () => {
    video.pause();
    try {
      video.currentTime = 0;
    } catch (error) {
      return;
    }
  };

  card.addEventListener("pointerenter", play);
  card.addEventListener("focus", play);
  card.addEventListener("pointerleave", pause);
  card.addEventListener("blur", pause);
}

function createCard(item, variant = "work") {
  const card = document.createElement("button");
  card.type = "button";
  card.className = variant === "feature" ? "feature-card" : "work-card";
  card.dataset.id = item.id;
  card.style.setProperty("--accent", getCategory(item).color);
  const itemCopy = getWorkCopy(item);

  const media = createMediaShell(item);
  const copy = document.createElement("div");
  copy.className = "card-copy";

  const kicker = document.createElement("span");
  kicker.className = "card-kicker";
  kicker.textContent = `${getCategoryLabel(item.category)} / ${getKindLabel(item)}`;

  const title = document.createElement("h3");
  title.textContent = itemCopy.title;

  const note = document.createElement("p");
  note.textContent = itemCopy.note;

  copy.append(kicker, title, note);
  card.append(media, copy);
  card.addEventListener("click", () => openModal(item.id));
  addPreviewPlayback(card);
  return card;
}

function renderMetrics() {
  const videoCount = works.filter((item) => item.kind === "video").length;
  const imageCount = works.length - videoCount;
  dom.metrics.replaceChildren(
    metricNode(t("metrics.works"), works.length),
    metricNode(t("metrics.videos"), videoCount),
    metricNode(t("metrics.images"), imageCount),
    metricNode(t("metrics.categories"), categoryInfo.length)
  );
}

function metricNode(label, value) {
  const group = document.createElement("div");
  const dt = document.createElement("dt");
  const dd = document.createElement("dd");
  dt.textContent = label;
  dd.textContent = value;
  group.append(dt, dd);
  return group;
}

function renderHero() {
  const hero = works.find((item) => item.id === heroWorkId) || works[0];
  applyVideoGuards(dom.heroVideo);
  dom.heroVideo.src = assetUrl(hero.src);
  dom.heroVideo.play().catch(() => {});

  const railItems = featuredIds
    .map((id) => works.find((item) => item.id === id))
    .filter(Boolean)
    .filter((item) => item.id !== hero.id)
    .slice(0, 3);

  dom.heroRail.replaceChildren(
    ...railItems.map((item) => {
      const itemCopy = getWorkCopy(item);
      const button = document.createElement("button");
      button.className = "rail-item";
      button.type = "button";

      const thumb = document.createElement("div");
      thumb.className = "rail-thumb";
      thumb.append(createMediaShell(item));

      const body = document.createElement("div");
      const title = document.createElement("p");
      title.className = "rail-title";
      title.textContent = itemCopy.title;
      const meta = document.createElement("p");
      meta.className = "rail-meta";
      meta.textContent = `${getCategoryLabel(item.category)} / ${getKindLabel(item)}`;
      body.append(title, meta);

      button.append(thumb, body);
      button.addEventListener("click", () => openModal(item.id));
      addPreviewPlayback(button);
      return button;
    })
  );
}

function renderFeatured() {
  const featured = featuredIds.map((id) => works.find((item) => item.id === id)).filter(Boolean);
  dom.featuredGrid.replaceChildren(...featured.map((item) => createCard(item, "feature")));
}

function renderCategories() {
  dom.categoryStrip.replaceChildren(
    ...categoryInfo.map((category) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "category-tile";
      button.style.setProperty("--accent", category.color);

      const title = document.createElement("h3");
      title.textContent = getCategoryLabel(category);
      const summary = document.createElement("p");
      summary.textContent = getCategorySummary(category);

      button.append(title, summary);
      button.addEventListener("click", () => {
        activeCategory = category.id;
        renderFilters();
        renderWorks();
        document.getElementById("works").scrollIntoView({ behavior: "smooth", block: "start" });
      });
      return button;
    })
  );
}

function renderFilters() {
  const filters = [
    { id: "all", label: t("filters.all") },
    ...categoryInfo.map((item) => ({ id: item.id, label: getCategoryLabel(item) }))
  ];
  dom.filterBar.replaceChildren(
    ...filters.map((filter) => {
      const count = filter.id === "all" ? works.length : works.filter((item) => item.category === filter.id).length;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "filter-button";
      button.role = "tab";
      button.setAttribute("aria-selected", String(activeCategory === filter.id));
      button.textContent = `${filter.label} ${count}`;
      button.addEventListener("click", () => {
        activeCategory = filter.id;
        renderFilters();
        renderWorks();
      });
      return button;
    })
  );
}

function renderWorks() {
  const normalizedSearch = searchTerm.trim().toLowerCase();
  currentList = works.filter((item) => {
    const categoryMatch = activeCategory === "all" || item.category === activeCategory;
    if (!categoryMatch) return false;
    if (!normalizedSearch) return true;
    return getSearchText(item).toLowerCase().includes(normalizedSearch);
  });

  const categoryGroups = categoryInfo
    .map((category) => ({
      category,
      items: currentList.filter((item) => item.category === category.id)
    }))
    .filter((group) => group.items.length > 0);

  dom.workGrid.replaceChildren(...categoryGroups.map((group) => createWorkGroup(group.category, group.items)));
  dom.emptyState.hidden = currentList.length > 0;
}

function createWorkGroup(category, items) {
  const group = document.createElement("section");
  group.className = "work-group";
  group.style.setProperty("--accent", category.color);

  const head = document.createElement("div");
  head.className = "work-group-head";

  const copy = document.createElement("div");
  const kicker = document.createElement("p");
  kicker.className = "work-group-kicker";
  const categoryIndex = categoryInfo.findIndex((item) => item.id === category.id) + 1;
  kicker.textContent = `${String(categoryIndex).padStart(2, "0")} / ${currentLanguage === "en" ? "Category" : "分类"}`;

  const title = document.createElement("h3");
  title.textContent = getCategoryLabel(category);

  const summary = document.createElement("p");
  summary.textContent = getCategorySummary(category);

  copy.append(kicker, title, summary);

  const count = document.createElement("span");
  count.className = "work-group-count";
  count.textContent = currentLanguage === "en" ? `${items.length} works` : `${items.length} 件作品`;

  head.append(copy, count);

  const grid = document.createElement("div");
  grid.className = "work-grid";
  grid.replaceChildren(...items.map((item) => createCard(item, "work")));

  group.append(head, grid);
  return group;
}

function openModal(id) {
  const item = works.find((work) => work.id === id);
  if (!item) return;

  const indexInCurrentList = currentList.findIndex((work) => work.id === id);
  currentIndex = indexInCurrentList >= 0 ? indexInCurrentList : works.findIndex((work) => work.id === id);
  const itemCopy = getWorkCopy(item);

  dom.modal.dataset.id = item.id;
  dom.modalTitle.textContent = itemCopy.title;
  dom.modalCategory.textContent = `${getCategoryLabel(item.category)} / ${getKindLabel(item)}`;
  dom.modalMeta.textContent = itemCopy.note;
  clearModalMedia();
  dom.modalMedia.replaceChildren(createModalMedia(item));
  dom.modal.classList.add("is-open");
  dom.modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function createModalMedia(item) {
  if (item.kind === "video") {
    return createVideoPlayer(item);
  }

  const image = document.createElement("img");
  applyMediaGuards(image);
  image.src = assetUrl(item.src);
  image.alt = getWorkCopy(item).title;
  image.addEventListener("error", () => {
    dom.modalMedia.replaceChildren(errorBox(t("errors.image")));
  });
  return image;
}

function formatPlaybackTime(seconds) {
  const total = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0;
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const clock = `${hours ? String(minutes).padStart(2, "0") : minutes}:${String(total % 60).padStart(2, "0")}`;
  return hours ? `${hours}:${clock}` : clock;
}

function createVideoPlayer(item) {
  const player = document.createElement("div");
  player.className = "video-player";
  const video = document.createElement("video");
  video.playsInline = true;
  video.preload = "metadata";
  video.tabIndex = 0;
  applyVideoGuards(video);

  const controls = document.createElement("div");
  controls.className = "player-controls";
  controls.setAttribute("role", "group");

  const iconButton = (className) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `player-button ${className}`;
    const icon = document.createElement("img");
    icon.alt = "";
    icon.setAttribute("aria-hidden", "true");
    icon.draggable = false;
    button.append(icon);
    return button;
  };
  const setButton = (button, icon, key) => {
    const iconImage = button.querySelector("img");
    if (iconImage.dataset.icon !== icon) {
      iconImage.src = `./assets/player-icons/${icon}.svg`;
      iconImage.dataset.icon = icon;
    }
    button.title = t(key);
    button.setAttribute("aria-label", t(key));
  };

  const playButton = iconButton("player-play");
  const muteButton = iconButton("player-mute");
  const fullscreenButton = iconButton("player-fullscreen");
  const seek = document.createElement("input");
  seek.type = "range";
  seek.className = "player-seek";
  seek.min = "0";
  seek.max = "0";
  seek.step = "0.1";
  seek.value = "0";
  seek.disabled = true;
  const time = document.createElement("span");
  time.className = "player-time";
  const volume = document.createElement("input");
  volume.type = "range";
  volume.className = "player-volume";
  volume.min = "0";
  volume.max = "1";
  volume.step = "0.05";
  volume.value = "1";
  controls.append(playButton, seek, time, muteButton, volume, fullscreenButton);
  player.append(video, controls);

  const isFullscreen = () => document.fullscreenElement === player || player.classList.contains("is-expanded");
  const updateControls = () => {
    const muted = video.muted || video.volume === 0;
    setButton(playButton, video.paused ? "play" : "pause", video.paused ? "player.play" : "player.pause");
    setButton(muteButton, muted ? "volume-x" : "volume-2", muted ? "player.unmute" : "player.mute");
    setButton(fullscreenButton, isFullscreen() ? "minimize" : "maximize", isFullscreen() ? "player.exitFullscreen" : "player.fullscreen");
    muteButton.setAttribute("aria-pressed", String(muted));
    fullscreenButton.setAttribute("aria-pressed", String(isFullscreen()));
    controls.setAttribute("aria-label", t("player.controls"));
    video.setAttribute("aria-label", getWorkCopy(item).title);
    seek.setAttribute("aria-label", t("player.seek"));
    volume.setAttribute("aria-label", t("player.volume"));
    volume.value = String(muted ? 0 : video.volume);
  };
  const updateTime = () => {
    const duration = Number.isFinite(video.duration) ? video.duration : 0;
    seek.disabled = duration <= 0;
    seek.max = String(duration);
    seek.value = String(video.currentTime);
    time.textContent = `${formatPlaybackTime(video.currentTime)} / ${formatPlaybackTime(duration)}`;
    seek.setAttribute("aria-valuetext", time.textContent);
  };
  const togglePlayback = () => {
    if (video.paused) video.play().catch(updateControls);
    else video.pause();
  };
  const toggleFullscreen = async () => {
    if (document.fullscreenElement === player) {
      await document.exitFullscreen().catch(() => {});
    } else if (player.classList.contains("is-expanded")) {
      player.classList.remove("is-expanded");
    } else if (document.fullscreenEnabled && player.requestFullscreen) {
      try {
        await player.requestFullscreen();
      } catch {
        player.classList.add("is-expanded");
      }
    } else {
      // Keep our controls when native element fullscreen is unavailable.
      player.classList.add("is-expanded");
    }
    updateControls();
  };

  playButton.addEventListener("click", togglePlayback);
  video.addEventListener("click", togglePlayback);
  video.addEventListener("keydown", (event) => {
    if (event.key === " " || event.key === "Enter") {
      event.preventDefault();
      togglePlayback();
    }
  });
  muteButton.addEventListener("click", () => {
    if (video.muted || video.volume === 0) {
      video.muted = false;
      if (video.volume === 0) video.volume = 1;
    } else video.muted = true;
  });
  volume.addEventListener("input", () => {
    video.volume = Number(volume.value);
    video.muted = video.volume === 0;
  });
  seek.addEventListener("input", () => {
    if (!seek.disabled) video.currentTime = Number(seek.value);
    updateTime();
  });
  fullscreenButton.addEventListener("click", toggleFullscreen);
  ["play", "pause", "ended", "volumechange"].forEach((event) => video.addEventListener(event, updateControls));
  ["loadedmetadata", "durationchange", "timeupdate"].forEach((event) => video.addEventListener(event, updateTime));
  document.addEventListener("fullscreenchange", updateControls);
  disposePlayer = () => document.removeEventListener("fullscreenchange", updateControls);
  refreshPlayer = updateControls;
  video.addEventListener("error", () => {
    if (!dom.modalMedia.contains(player)) return;
    clearModalMedia();
    dom.modalMedia.replaceChildren(errorBox(t("errors.video")));
  });
  video.src = assetUrl(item.src);
  updateControls();
  updateTime();
  video.play().catch(updateControls);
  return player;
}

function clearModalMedia() {
  disposePlayer?.();
  disposePlayer = null;
  refreshPlayer = null;
  dom.modalMedia.querySelectorAll("video").forEach((video) => {
    video.pause();
    video.removeAttribute("src");
    video.load();
  });
  dom.modalMedia.replaceChildren();
}

function errorBox(message) {
  const box = document.createElement("div");
  box.className = "empty-state";
  box.textContent = message;
  return box;
}

function closeModal() {
  dom.modal.classList.remove("is-open");
  dom.modal.setAttribute("aria-hidden", "true");
  clearModalMedia();
  document.body.classList.remove("modal-open");
}

function moveModal(direction) {
  const list = currentList.length ? currentList : works;
  currentIndex = (currentIndex + direction + list.length) % list.length;
  openModal(list[currentIndex].id);
}

dom.searchInput.addEventListener("input", (event) => {
  searchTerm = event.target.value;
  renderWorks();
});

dom.langButtons.forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.langOption));
});

dom.closeModal.addEventListener("click", closeModal);
dom.modal.addEventListener("click", (event) => {
  if (event.target.matches("[data-close]")) closeModal();
});
dom.prevWork.addEventListener("click", () => moveModal(-1));
dom.nextWork.addEventListener("click", () => moveModal(1));

document.addEventListener("keydown", (event) => {
  if (!dom.modal.classList.contains("is-open")) return;
  if (event.key === "Escape") {
    const expandedPlayer = dom.modalMedia.querySelector(".is-expanded");
    if (expandedPlayer) {
      expandedPlayer.classList.remove("is-expanded");
      refreshPlayer?.();
    } else if (!document.fullscreenElement) closeModal();
    return;
  }
  if (event.target.closest(".video-player, input, textarea, select")) return;
  if (event.key === "ArrowLeft") moveModal(-1);
  if (event.key === "ArrowRight") moveModal(1);
});

applyStaticCopy();
renderAll();
