/**
 * Academic Homepage Configuration — Chao Tang (唐超)
 * Edit this file directly on GitHub.com to update profile info, links,
 * publications, peer review service, news, honors, and education.
 */
window.SITE_DATA = {
  profile: {
    name: "Chao Tang",
    nativeName: "唐超",
    initials: "CT",
    role: "Ph.D. Candidate",
    affiliation: "School of Environment and Spatial Informatics",
    university: "China University of Mining and Technology (CUMT)",
    location: "Xuzhou, Jiangsu, China",
    avatar: "avatar.jpg",
    githubUsername: "chaotang1999",
    links: {
      email: "tangchao@cumt.edu.cn",
      github: "https://github.com/chaotang1999",
      googleScholar: "", // e.g. "https://scholar.google.com/citations?user=XXXX"
      orcid: "",         // e.g. "https://orcid.org/0000-0000-0000-0000"
      researchGate: "",  // e.g. "https://www.researchgate.net/profile/Chao-Tang"
      cv: ""             // e.g. "Chao_Tang_CV.pdf"
    },
    advisors: [
      {
        name: "Prof. Huaizhan Li",
        nativeName: "李怀展",
        url: "https://cesi.cumt.edu.cn/info/1577/9779.htm"
      },
      {
        name: "Prof. Guangli Guo",
        nativeName: "郭广礼",
        url: "https://cesi.cumt.edu.cn/info/1115/7683.htm"
      }
    ],
    bio: [
      "I am a Ph.D. candidate at the School of Environment and Spatial Informatics, China University of Mining and Technology (CUMT), supervised by Prof. Huaizhan Li and Prof. Guangli Guo. My research addresses mining-induced damage control, underground space safety, and green low-carbon energy development—integrating scientific machine learning, Physics-Informed Neural Networks (PINNs), and AI-driven remote sensing into geo-engineering and Underground Coal Gasification (UCG) with supercritical CO₂ sequestration.",
      "I have published 11 peer-reviewed journal papers—including 7 first-author SCI papers (2 in CAS Q1 TOP journals and 2 in CAS Q2 TOP journals) and 4 EI papers as second/corresponding author—and hold 1 granted Chinese invention patent. In 2025, I was selected for the CAST Young Talent Support Project (Doctoral Student Program), appointed Academic Secretary of the Chinese Society for Geodesy, Photogrammetry and Cartography (CSGPC), and invited to serve as a peer reviewer for leading international journals including Journal of Rock Mechanics and Geotechnical Engineering, Fuel, Journal of Field Robotics, and Energy Conversion and Management: X."
    ],
    stats: [
      { value: "11", label: "Journal Papers" },
      { value: "7", label: "1st-Author SCI (4 TOP)" },
      { value: "4", label: "EI Journals" },
      { value: "4", label: "Top Journals Reviewed" },
      { value: "1", label: "Granted Patent" }
    ]
  },

  researchInterests: [
    {
      num: "01",
      image: "research-subsidence.jpg",
      title: "Intelligent Surface Subsidence Prediction",
      subtitle: "地表沉陷智能预测",
      description:
        "Mechanism-guided and intelligent modeling of mining-induced ground deformation, residual subsidence over strip/UCG goafs, and surface infrastructure protection."
    },
    {
      num: "02",
      image: "research-pinn.jpg",
      title: "PINN-Based Simulation & Modeling",
      subtitle: "基于 PINN 的仿真建模方法研究",
      description:
        "Embedding coupled thermo-mechanical governing equations and rock mechanics constraints into Physics-Informed Neural Networks for fast, reliable subsurface design."
    },
    {
      num: "03",
      image: "research-rs.jpg",
      title: "AI Remote Sensing Data Processing",
      subtitle: "人工智能遥感数据处理",
      description:
        "Deep learning and spatio-temporal signal processing for multi-source Earth observation and wide-area ground deformation monitoring."
    },
    {
      num: "04",
      image: "research-co2.jpg",
      title: "AI for Geo- & Low-Carbon Engineering",
      subtitle: "AI 在工程领域应用",
      description:
        "Intelligent engineering methods for underground space stability, underground coal gasification (UCG), and supercritical CO₂ geological sequestration in mining goafs."
    }
  ],

  news: [
    {
      date: "2026",
      tag: "Award",
      text: "Won the <strong>Grand Prize (特等奖)</strong> for Outstanding Graduate Presentation at the 2026 Smart City and Disaster Reduction Conference."
    },
    {
      date: "2026",
      tag: "Paper",
      text: "Two first-author SCI papers published in <em>Journal of CO₂ Utilization</em> and <em>Sustainable Energy Technologies and Assessments</em> on CO₂ sequestration in UCG cavities and coal mining goafs."
    },
    {
      date: "2025",
      tag: "Honor",
      text: "Selected for the <strong>CAST Young Talent Support Project — Doctoral Student Program</strong> (中国科协青年人才托举工程博士生专项计划)."
    },
    {
      date: "2025",
      tag: "Service",
      text: "Appointed <strong>Academic Secretary</strong> of the Chinese Society for Geodesy, Photogrammetry and Cartography (中国测绘学会学术秘书); invited reviewer for <em>JRMGE</em>, <em>Fuel</em>, <em>Journal of Field Robotics</em>, and <em>ECM:X</em>."
    },
    {
      date: "2025",
      tag: "Award",
      text: "Awarded <strong>Second Prize (二等奖)</strong> for Outstanding Graduate Presentation at the 2025 Annual Conference on Mine and Underground Surveying."
    },
    {
      date: "2025.08",
      tag: "Paper",
      text: "First-author paper on PINN-based UCG coal pillar design published in <em>Engineering Applications of Artificial Intelligence</em> (CAS Q1 TOP)."
    },
    {
      date: "2024.12",
      tag: "Paper",
      text: "First-author paper on thermo-mechanically coupled gasification coal pillar stability published in <em>Science of The Total Environment</em> (CAS Q1 TOP)."
    },
    {
      date: "2024.09",
      tag: "Milestone",
      text: "Began Ph.D. studies at the School of Environment and Spatial Informatics, China University of Mining and Technology (CUMT)."
    },
    {
      date: "2024.06",
      tag: "Award",
      text: "Honored with the <strong>CUMT Outstanding Academic Master's Thesis</strong> award (2023–2024 Academic Year)."
    }
  ],

  publications: [
    {
      id: "tang2026jcou",
      title:
        "Research and application of a new quantitative model for CO2 sequestration in voids created by underground coal gasification",
      authors: ["Chao Tang", "Huaizhan Li", "Guangli Guo", "Ruiheng Li", "et al."],
      venue: "Journal of CO2 Utilization",
      year: 2026,
      details: "2026",
      index: "SCI",
      role: "first-sci",
      badges: [
        { text: "1st Author", type: "role" },
        { text: "SCI · CAS Q2 TOP", type: "q2" }
      ],
      topics: ["co2", "ucg"],
      doi: "",
      summary:
        "Proposes and validates a quantitative modeling framework for assessing CO₂ storage capacity in voids formed by underground coal gasification.",
      bibtex: `@article{tang2026quantitative_co2_ucg,
  title   = {Research and application of a new quantitative model for CO2 sequestration in voids created by underground coal gasification},
  author  = {Tang, Chao and Li, Huaizhan and Guo, Guangli and Li, Ruiheng},
  journal = {Journal of CO2 Utilization},
  year    = {2026}
}`
    },
    {
      id: "tang2026seta_diffusion",
      title:
        "Supercritical Carbon Dioxide Storage Diffusion Effects and Control Methods in Coal Mining Goafs",
      authors: ["Chao Tang", "Huaizhan Li", "Guangli Guo", "Zhongming Zhang", "et al."],
      venue: "Sustainable Energy Technologies and Assessments",
      year: 2026,
      details: "Vol. 94, 105424, 2026",
      index: "SCI",
      role: "first-sci",
      badges: [
        { text: "1st Author", type: "role" },
        { text: "SCI · CAS Q2 TOP", type: "q2" }
      ],
      topics: ["co2", "subsidence"],
      doi: "10.1016/j.seta.2026.105424",
      summary:
        "Investigates the diffusion behavior of supercritical CO₂ stored in coal mining goafs and develops engineering control strategies to ensure long-term sealing safety.",
      bibtex: `@article{tang2026supercritical_goafs,
  title   = {Supercritical Carbon Dioxide Storage Diffusion Effects and Control Methods in Coal Mining Goafs},
  author  = {Tang, Chao and Li, Huaizhan and Guo, Guangli and Zhang, Zhongming},
  journal = {Sustainable Energy Technologies and Assessments},
  volume  = {94},
  pages   = {105424},
  year    = {2026},
  doi     = {10.1016/j.seta.2026.105424}
}`
    },
    {
      id: "tang2025eaai_pinn",
      title:
        "A new paradigm for safe and accurate design of underground coal gasification coal pillars based on physics-informed neural networks",
      authors: [
        "Chao Tang",
        "Huaizhan Li",
        "Guangli Guo",
        "Jingchun Cao",
        "Jianfeng Zha",
        "Ruiheng Li"
      ],
      venue: "Engineering Applications of Artificial Intelligence",
      year: 2025,
      details: "Vol. 160, 111957, Aug. 2025",
      index: "SCI",
      role: "first-sci",
      badges: [
        { text: "1st Author", type: "role" },
        { text: "SCI · CAS Q1 TOP", type: "q1" }
      ],
      topics: ["pinn", "ucg", "subsidence"],
      doi: "10.1016/j.engappai.2025.111957",
      summary:
        "Introduces a PINN-based thermo-mechanical framework for safe, high-accuracy design of isolated UCG coal pillars, validated against field engineering data.",
      bibtex: `@article{tang2025pinn_ucg_pillars,
  title   = {A new paradigm for safe and accurate design of underground coal gasification coal pillars based on physics-informed neural networks},
  author  = {Tang, Chao and Li, Huaizhan and Guo, Guangli and Cao, Jingchun and Zha, Jianfeng and Li, Ruiheng},
  journal = {Engineering Applications of Artificial Intelligence},
  volume  = {160},
  pages   = {111957},
  year    = {2025},
  doi     = {10.1016/j.engappai.2025.111957}
}`
    },
    {
      id: "tang_seta_carbon_neutrality",
      title:
        "Effect of Deep Underground Coal Gasification Coupling with CO₂ Sequestration on Achieving Carbon Neutrality in the Coal Sector: A Case Study of China",
      authors: ["Chao Tang", "Huaizhan Li", "Guangli Guo", "et al."],
      venue: "Sustainable Energy Technologies and Assessments",
      year: 2025,
      details: "Sustainable Energy Technologies and Assessments",
      index: "SCI",
      role: "first-sci",
      badges: [
        { text: "1st Author", type: "role" },
        { text: "SCI", type: "sci" }
      ],
      topics: ["co2", "ucg"],
      doi: "",
      summary:
        "Evaluates the carbon-neutrality potential of coupling deep underground coal gasification with geological CO₂ sequestration across China's coal sector.",
      bibtex: `@article{tang_deep_ucg_carbon_neutrality,
  title   = {Effect of Deep Underground Coal Gasification Coupling with CO2 Sequestration on Achieving Carbon Neutrality in the Coal Sector: A Case Study of China},
  author  = {Tang, Chao and Li, Huaizhan and Guo, Guangli},
  journal = {Sustainable Energy Technologies and Assessments},
  year    = {2025}
}`
    },
    {
      id: "tang2024stoten",
      title:
        "Stability evaluation method of gasification coal pillar under thermal coupling condition for prevention of environment secondary pollution",
      authors: [
        "Chao Tang",
        "Huaizhan Li",
        "Guangli Guo",
        "Wengang Huang",
        "Yanpeng Chen",
        "Jianyong Huang",
        "Lu Tang",
        "Yafei Yuan",
        "Jingchao Sun"
      ],
      venue: "Science of The Total Environment",
      year: 2024,
      details: "Vol. 954, 176265, Dec. 2024",
      index: "SCI",
      role: "first-sci",
      badges: [
        { text: "1st Author", type: "role" },
        { text: "SCI · CAS Q1 TOP", type: "q1" }
      ],
      topics: ["ucg", "subsidence"],
      doi: "10.1016/j.scitotenv.2024.176265",
      summary:
        "Establishes a thermo-mechanically coupled stability evaluation method for UCG coal pillars to mitigate overburden failure and secondary environmental hazards.",
      bibtex: `@article{tang2024stability_stoten,
  title   = {Stability evaluation method of gasification coal pillar under thermal coupling condition for prevention of environment secondary pollution},
  author  = {Tang, Chao and Li, Huaizhan and Guo, Guangli and Huang, Wengang and Chen, Yanpeng and Huang, Jianyong and Tang, Lu and Yuan, Yafei and Sun, Jingchao},
  journal = {Science of The Total Environment},
  volume  = {954},
  pages   = {176265},
  year    = {2024},
  doi     = {10.1016/j.scitotenv.2024.176265}
}`
    },
    {
      id: "tang2023ees",
      title:
        "Prediction method of surface residual subsidence for land resource reuse after low-carbon underground coal gasification",
      authors: ["Chao Tang", "Huaizhan Li", "Guangli Guo", "et al."],
      venue: "Environmental Earth Sciences",
      year: 2023,
      details: "Vol. 82, 490, Oct. 2023",
      index: "SCI",
      role: "first-sci",
      badges: [
        { text: "1st Author", type: "role" },
        { text: "SCI", type: "sci" }
      ],
      topics: ["subsidence", "ucg"],
      doi: "10.1007/s12665-023-11177-7",
      summary:
        "Develops a surface residual subsidence prediction model for post-UCG sites to support safe surface land reclamation and resource reuse.",
      bibtex: `@article{tang2023residual_subsidence_ucg,
  title   = {Prediction method of surface residual subsidence for land resource reuse after low-carbon underground coal gasification},
  author  = {Tang, Chao and Li, Huaizhan and Guo, Guangli},
  journal = {Environmental Earth Sciences},
  volume  = {82},
  pages   = {490},
  year    = {2023},
  doi     = {10.1007/s12665-023-11177-7}
}`
    },
    {
      id: "tang2023eee_viaduct",
      title:
        "Prediction Method of Residual Subsidence of Strip Goaf Located in Suburb for Safely Constructing Viaduct",
      authors: ["Chao Tang", "Huaizhan Li", "Guangli Guo", "Yaqiang Gong", "et al."],
      venue: "Energy Exploration & Exploitation",
      year: 2023,
      details: "Vol. 42, Issue 1, pp. 65–81, Online Sep. 2023",
      index: "SCI",
      role: "first-sci",
      badges: [
        { text: "1st Author", type: "role" },
        { text: "SCI", type: "sci" }
      ],
      topics: ["subsidence"],
      doi: "10.1177/01445987231201723",
      summary:
        "Proposes a residual subsidence prediction approach tailored to suburban strip mining goafs to guarantee structural safety of overlying viaduct construction.",
      bibtex: `@article{tang2023strip_goaf_viaduct,
  title   = {Prediction Method of Residual Subsidence of Strip Goaf Located in Suburb for Safely Constructing Viaduct},
  author  = {Tang, Chao and Li, Huaizhan and Guo, Guangli and Gong, Yaqiang},
  journal = {Energy Exploration \\& Exploitation},
  volume  = {42},
  number  = {1},
  pages   = {65--81},
  year    = {2023},
  doi     = {10.1177/01445987231201723}
}`
    },
    {
      id: "li2025jcumt_shale",
      title:
        "Effect of Supercritical CO₂ on Mechanical Properties of Burnt Shale Caprock in Underground Coal Gasification Cavities",
      nativeTitle: "超临界CO₂对气化燃空区盖层烧变页岩力学性质影响规律研究",
      authors: ["Huaizhan Li", "Chao Tang", "Guangli Guo", "et al."],
      venue: "Journal of China University of Mining & Technology (中国矿业大学学报)",
      year: 2025,
      details: "Mar. 2025 (In Chinese with English abstract)",
      index: "EI",
      role: "ei",
      badges: [
        { text: "2nd / Corr. Author", type: "role-secondary" },
        { text: "EI", type: "ei" }
      ],
      topics: ["co2", "ucg"],
      doi: "",
      summary:
        "Experimentally characterizes how supercritical CO₂ exposure alters the mechanical integrity of burnt shale caprock above underground coal gasification cavities.",
      bibtex: `@article{li2025burnt_shale_co2,
  title   = {Effect of Supercritical CO2 on Mechanical Properties of Burnt Shale Caprock in Underground Coal Gasification Cavities},
  author  = {Li, Huaizhan and Tang, Chao and Guo, Guangli},
  journal = {Journal of China University of Mining \\& Technology},
  year    = {2025}
}`
    },
    {
      id: "li2025jccs_coal",
      title:
        "Experimental Study on the Mechanical Property Evolution of Burnt Long-Flame Coal under Supercritical CO₂ Immersion",
      nativeTitle: "超临界二氧化碳浸泡作用下烧变长焰煤力学性质演化规律试验研究",
      authors: ["Huaizhan Li", "Chao Tang", "Guangli Guo", "et al."],
      venue: "Journal of China Coal Society (煤炭学报)",
      year: 2025,
      details: "2025 (In Chinese with English abstract)",
      index: "EI",
      role: "ei",
      badges: [
        { text: "2nd / Corr. Author", type: "role-secondary" },
        { text: "EI", type: "ei" }
      ],
      topics: ["co2", "ucg"],
      doi: "",
      summary:
        "Investigates the mechanical degradation and evolution mechanisms of thermally altered long-flame coal under supercritical CO₂ immersion.",
      bibtex: `@article{li2025burnt_coal_co2,
  title   = {Experimental Study on the Mechanical Property Evolution of Burnt Long-Flame Coal under Supercritical CO2 Immersion},
  author  = {Li, Huaizhan and Tang, Chao and Guo, Guangli},
  journal = {Journal of China Coal Society},
  year    = {2025}
}`
    },
    {
      id: "li2023jmse_stability",
      title:
        "Foundation Stability Evaluation of Underground Coal Gasification Sites and Preliminary Exploration of Supercritical CO₂ Sequestration in Gasification Cavities",
      nativeTitle: "地下气化场地地基稳定性评价及燃空区封存超临界二氧化碳初探",
      authors: ["Huaizhan Li", "Chao Tang", "Guangli Guo", "et al."],
      venue: "Journal of Mining & Safety Engineering (采矿与安全工程学报)",
      year: 2023,
      details: "2023 (In Chinese with English abstract)",
      index: "EI",
      role: "ei",
      badges: [
        { text: "2nd / Corr. Author", type: "role-secondary" },
        { text: "EI", type: "ei" }
      ],
      topics: ["co2", "ucg", "subsidence"],
      doi: "",
      summary:
        "Evaluates site foundation stability above UCG cavities and outlines a technical pathway for repurposing cavities for supercritical CO₂ geological storage.",
      bibtex: `@article{li2023ucg_foundation_co2,
  title   = {Foundation Stability Evaluation of Underground Coal Gasification Sites and Preliminary Exploration of Supercritical CO2 Sequestration in Gasification Cavities},
  author  = {Li, Huaizhan and Tang, Chao and Guo, Guangli},
  journal = {Journal of Mining \\& Safety Engineering},
  year    = {2023}
}`
    },
    {
      id: "li2023cst_subsidence",
      title:
        "Prediction Method of Surface Subsidence Induced by Underground Coal Gasification under Thermal-Mechanical Coupling",
      nativeTitle: "热力耦合作用下煤炭地下气化地表沉陷预测方法",
      authors: ["Huaizhan Li", "Chao Tang", "Guangli Guo", "et al."],
      venue: "Coal Science and Technology (煤炭科学技术)",
      year: 2023,
      details: "Vol. 51, No. 10, 2023 (In Chinese with English abstract)",
      index: "EI",
      role: "ei",
      badges: [
        { text: "2nd / Corr. Author", type: "role-secondary" },
        { text: "EI", type: "ei" }
      ],
      topics: ["subsidence", "ucg"],
      doi: "",
      summary:
        "Establishes a coupled thermo-mechanical surface subsidence prediction methodology accounting for high-temperature rock weakening during UCG.",
      bibtex: `@article{li2023thermal_ucg_subsidence,
  title   = {Prediction Method of Surface Subsidence Induced by Underground Coal Gasification under Thermal-Mechanical Coupling},
  author  = {Li, Huaizhan and Tang, Chao and Guo, Guangli},
  journal = {Coal Science and Technology},
  volume  = {51},
  number  = {10},
  year    = {2023}
}`
    }
  ],

  patents: [
    {
      title:
        "A Calculation Method for Surface Residual Deformation Induced by Underground Coal Gasification",
      nativeTitle: "一种煤炭地下气化地表残余变形计算方法",
      status: "Granted Chinese Invention Patent"
    }
  ],

  reviewerJournals: [
    {
      name: "Journal of Rock Mechanics and Geotechnical Engineering",
      abbr: "JRMGE",
      note: "CAS Q1 TOP · Geotechnical & Rock Mechanics"
    },
    {
      name: "Fuel",
      abbr: "Fuel",
      note: "CAS Q1 TOP · Energy & Fuels"
    },
    {
      name: "Journal of Field Robotics",
      abbr: "JFR",
      note: "Top Robotics & Field Automation Journal"
    },
    {
      name: "Energy Conversion and Management: X",
      abbr: "ECM:X",
      note: "Elsevier · Energy Systems & Conversion"
    }
  ],

  serviceAndFellowships: [
    {
      period: "2025",
      title: "CAST Young Talent Support Project — Doctoral Student Program",
      nativeTitle: "中国科协青年人才托举工程博士生专项计划",
      org: "China Association for Science and Technology (CAST)"
    },
    {
      period: "2025 – Present",
      title: "Academic Secretary",
      nativeTitle: "学术秘书",
      org: "Chinese Society for Geodesy, Photogrammetry and Cartography (中国测绘学会)"
    }
  ],

  awards: [
    {
      year: "2026",
      title: "Grand Prize (特等奖), Outstanding Graduate Presentation",
      detail: "2026 Smart City and Disaster Reduction Conference Graduate Forum (2026智慧城市与减灾会议研究生论坛)"
    },
    {
      year: "2025",
      title: "Second Prize (二等奖), Outstanding Graduate Presentation",
      detail: "2025 Annual Academic Conference on Mine and Underground Surveying Graduate Forum (矿山与地下测量2025学术年会研究生论坛)"
    },
    {
      year: "2024",
      title: "Outstanding Academic Master's Thesis (优秀学术学位硕士学位论文)",
      detail: "China University of Mining and Technology, 2023–2024 Academic Year"
    },
    {
      year: "Award",
      title: "Second Prize (二等奖), China Graduate \"Dual Carbon\" Innovation and Creativity Competition",
      detail: "中国研究生“双碳”创新与创意大赛二等奖"
    }
  ],

  education: [
    {
      period: "2024.09 – Present",
      degree: "Ph.D. Candidate",
      school: "China University of Mining and Technology (CUMT)",
      department: "School of Environment and Spatial Informatics (环境与测绘学院)",
      detail:
        "Supervised by Prof. Huaizhan Li & Prof. Guangli Guo. Research on intelligent surface subsidence prediction, PINN-based thermo-mechanical simulation, and low-carbon underground space safety."
    },
    {
      period: "2021.09 – 2024.06",
      degree: "M.S. (Master of Engineering)",
      school: "China University of Mining and Technology (CUMT)",
      department: "School of Environment and Spatial Informatics (环境与测绘学院)",
      detail: "Honored with the 2023–2024 CUMT Outstanding Academic Master's Thesis award."
    },
    {
      period: "2017.09 – 2021.06",
      degree: "B.Eng. (Bachelor of Engineering)",
      school: "Shandong Jianzhu University (SDJZU)",
      department: "School of Surveying and Geo-Informatics (测绘地理信息学院)",
      detail: "Undergraduate foundation in surveying, geodesy, and spatial information engineering."
    }
  ]
};
