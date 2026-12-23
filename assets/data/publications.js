/**
 * Publications data for Shenghao Ye (https://scholar.google.com/citations?user=2LPNm8QAAAAJ)
 *
 *   - lead     : First-Author (4) & Co-First-Author (3) papers shown together under Selected Publications
 *   - coauthor : Other Co-Authored papers (11) shown in a compact scrollable window
 *
 * Each lead paper includes a `figure` path under `./assets/img/papers/`.
 * Once AAAI 2027 papers are public, simply replace `crotab.svg` / `commitment.svg`
 * with your paper overview PNGs and add `links` / `bibtex`.
 */

window.PUBLICATIONS = {
  lead: [
    {
      id: "ye2027crotab",
      role: "first",
      roleLabel: "First Author",
      figure: "./assets/img/papers/crotab.png",
      zoomable: true,
      title: "CroTab: Cross-Rendering Self-Distillation for Robust Table Reasoning",
      venue: "AAAI 2027",
      highlight: "Oral",
      status: "(Accepted, preprint forthcoming)",
      links: {}
    },
    {
      id: "ye2027commitment",
      role: "cofirst",
      roleLabel: "Co-First Author",
      figure: "./assets/img/papers/commitment.png",
      zoomable: true,
      title: "Commitment on Cue: Locating and Mitigating Cue-Induced Bias in Reasoning Models",
      venue: "AAAI 2027",
      status: "(Accepted, preprint forthcoming)",
      links: {}
    },
    {
      id: "ye2026rubric",
      role: "first",
      roleLabel: "First Author",
      figure: "./assets/img/papers/roro.png",
      zoomable: true,
      title: "Rubric-Guided Process Reward for Stepwise Model Routing",
      venue: "EMNLP 2026",
      links: {
        Paper: "https://aclanthology.org/2026.emnlp-main.1222/",
        PDF: "https://aclanthology.org/2026.emnlp-main.1222.pdf",
        arXiv: "https://arxiv.org/abs/2605.29310"
      },
      bibtex: `@inproceedings{ye-etal-2026-rubric,
  title     = "Rubric-Guided Process Reward for Stepwise Model Routing",
  author    = "Ye, Shenghao and Guo, Yu and Li, Zhengheng and Huang, Qiang and Chen, Shuangwu and Luo, Wang and Qian, Rui and Zhang, Jie and Zhang, Tao and Jin, Dong and Tan, Xiaobin and Zheng, Quan and Yang, Jian",
  booktitle = "Proceedings of the 2026 Conference on Empirical Methods in Natural Language Processing",
  month     = oct,
  year      = "2026",
  address   = "Budapest, Hungary",
  publisher = "Association for Computational Linguistics",
  url       = "https://aclanthology.org/2026.emnlp-main.1222/",
  doi       = "10.18653/2026.emnlp-main.1222",
  pages     = "27892--27910"
}`
    },
    {
      id: "ye2026rethinking",
      role: "first",
      roleLabel: "First Author",
      figure: "./assets/img/papers/ecotab.png",
      zoomable: true,
      title: "Rethinking Stepwise Model Routing: A Cost-Efficient Table Reasoning Perspective",
      venue: "EMNLP 2026",
      links: {
        Paper: "https://aclanthology.org/2026.emnlp-main.1232/",
        PDF: "https://aclanthology.org/2026.emnlp-main.1232.pdf",
        arXiv: "https://arxiv.org/abs/2605.29319"
      },
      bibtex: `@inproceedings{ye-etal-2026-rethinking,
  title     = "Rethinking Stepwise Model Routing: A Cost-Efficient Table Reasoning Perspective",
  author    = "Ye, Shenghao and Wang, Yuxiang and Guo, Yu and Zhang, Tao and Chen, Shuangwu and Wen, Zijian and Zhu, Qihui and Zhang, Mengjie and Jin, Dong and Luo, Wang and Yang, Jian",
  booktitle = "Proceedings of the 2026 Conference on Empirical Methods in Natural Language Processing",
  month     = oct,
  year      = "2026",
  address   = "Budapest, Hungary",
  publisher = "Association for Computational Linguistics",
  url       = "https://aclanthology.org/2026.emnlp-main.1232/",
  doi       = "10.18653/2026.emnlp-main.1232",
  pages     = "28102--28120"
}`
    },
    {
      id: "yu2026format",
      role: "cofirst",
      roleLabel: "Co-First Author",
      figure: "./assets/img/papers/fade.png",
      zoomable: true,
      title: "Format as Nuisance: Intervention-Inspired Cross-Format Distillation for Knowledge Conflicts",
      venue: "EMNLP 2026",
      award: "Outstanding Paper Award",
      links: {
        Paper: "https://aclanthology.org/2026.emnlp-main.2028/",
        PDF: "https://aclanthology.org/2026.emnlp-main.2028.pdf",
        Code: "https://github.com/Kaia91/FaDe"
      },
      bibtex: `@inproceedings{yu-etal-2026-format,
  title     = "Format as Nuisance: Intervention-Inspired Cross-Format Distillation for Knowledge Conflicts",
  author    = "Yu, Yue and Luo, Wang and Ye, Shenghao and Bao, Zepeng and Liu, Jiacheng and Li, Yongqi and Tang, Wenxin and Qian, Tieyun",
  booktitle = "Proceedings of the 2026 Conference on Empirical Methods in Natural Language Processing",
  month     = oct,
  year      = "2026",
  address   = "Budapest, Hungary",
  publisher = "Association for Computational Linguistics",
  url       = "https://aclanthology.org/2026.emnlp-main.2028/",
  doi       = "10.18653/2026.emnlp-main.2028",
  pages     = "46190--46211"
}`
    },
    {
      id: "ye2026tableqa",
      role: "first",
      roleLabel: "First Author",
      figure: "./assets/img/papers/enotab.png",
      zoomable: true,
      title: "When TableQA Meets Noise: A Dual Denoising Framework for Complex Questions and Large-Scale Tables",
      venue: "ACL 2026",
      links: {
        Paper: "https://aclanthology.org/2026.acl-long.1102/",
        PDF: "https://aclanthology.org/2026.acl-long.1102.pdf",
        arXiv: "https://arxiv.org/abs/2509.17680"
      },
      bibtex: `@inproceedings{ye-etal-2026-tableqa,
  title     = "When {T}able{QA} Meets Noise: A Dual Denoising Framework for Complex Questions and Large-scale Tables",
  author    = "Ye, Shenghao and Guo, Yu and Jin, Dong and Wang, Yuxiang and Shen, Yikai and Hou, Yunpeng and Chen, Shuangwu and Yang, Jian and Jiang, Xiaofeng",
  booktitle = "Proceedings of the 64th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers)",
  month     = jul,
  year      = "2026",
  address   = "San Diego, California, United States",
  publisher = "Association for Computational Linguistics",
  url       = "https://aclanthology.org/2026.acl-long.1102/",
  doi       = "10.18653/v1/2026.acl-long.1102",
  pages     = "24022--24045"
}`
    },
    {
      id: "guo2026tablepruning",
      role: "cofirst",
      roleLabel: "Co-First Author",
      figure: "./assets/img/papers/tabtrim.png",
      zoomable: true,
      title: "Rethinking Table Pruning in TableQA: From Sequential Revisions to Gold Trajectory-Supervised Parallel Search",
      venue: "ACL 2026",
      highlight: "Oral",
      links: {
        Paper: "https://aclanthology.org/2026.acl-long.591/",
        PDF: "https://aclanthology.org/2026.acl-long.591.pdf",
        arXiv: "https://arxiv.org/abs/2601.03851"
      },
      bibtex: `@inproceedings{guo-etal-2026-rethinking-table,
  title     = "Rethinking Table Pruning in {T}able{QA}: From Sequential Revisions to Gold Trajectory-Supervised Parallel Search",
  author    = "Guo, Yu and Ye, Shenghao and Chen, Shuangwu and Wen, Zijian and Zhang, Tao and Bai, Qirui and Jin, Dong and Hou, Yunpeng and He, Huasen and Yang, Jian and Tan, Xiaobin",
  booktitle = "Proceedings of the 64th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers)",
  month     = jul,
  year      = "2026",
  address   = "San Diego, California, United States",
  publisher = "Association for Computational Linguistics",
  url       = "https://aclanthology.org/2026.acl-long.591/",
  doi       = "10.18653/v1/2026.acl-long.591",
  pages     = "12960--12976"
}`
    }
  ],

  coauthor: [
    {
      id: "wen2026speccache",
      roleLabel: "Co-Author",
      title: "SpecCache: Speculative KV Cache Reuse for Efficient RAG Serving",
      venue: "ACL, 2026",
      links: {
        Paper: "https://aclanthology.org/2026.acl-long.859/"
      }
    },
    {
      id: "zhu2026visa",
      roleLabel: "Co-Author",
      title: "VISA: Video Skeleton-Aware Efficient Frame Selection for Long Video Understanding",
      venue: "EMNLP, 2026",
      links: {
        Paper: "https://aclanthology.org/2026.emnlp-main.1142/"
      }
    },
    {
      id: "zhang2026gstep",
      roleLabel: "Co-Author",
      title: "GSTEP: Global Spatio-Temporal Density-Driven Visual Token Pruning for Efficient Video Large Language Models",
      venue: "ACM MM, 2026",
      links: {
        arXiv: "https://arxiv.org/abs/2608.03083"
      }
    },
    {
      id: "luo2026compose",
      roleLabel: "Co-Author",
      title: "Compose, Route, Complete: Text-Routed Vision Prototypes for Multimodal Point Cloud Completion",
      venue: "ACM MM, 2026",
      links: {
        Scholar: "https://scholar.google.com/citations?view_op=view_citation&user=2LPNm8QAAAAJ&citation_for_view=2LPNm8QAAAAJ:Se3iqnhoufwC"
      }
    },
    {
      id: "guo2025sqlforge",
      roleLabel: "Co-Author",
      title: "SQLForge: Synthesizing Reliable and Diverse Data to Enhance Text-to-SQL Reasoning in LLMs",
      venue: "ACL Findings, 2025",
      links: {
        Paper: "https://aclanthology.org/2025.findings-acl.443/",
        arXiv: "https://arxiv.org/abs/2505.13725"
      }
    },
    {
      id: "chen2026electhinker",
      roleLabel: "Co-Author",
      title: "ElecThinker: A Three-Stage Framework to Enhance Electronic Diagram Reasoning in Multimodal LLMs",
      venue: "IEEE ISCAS, 2026",
      links: {
        DBLP: "https://dblp.org/rec/conf/iscas/ChenBJLCCYL26"
      }
    },
    {
      id: "li2026structure",
      roleLabel: "Co-Author",
      title: "Structure Matters More: Efficient Domain Adaptation for SLMs via QA-Based Data Reconstruction",
      venue: "AIGC (Proc. SPIE), 2026",
      links: {
        Paper: "https://doi.org/10.1117/12.3109069"
      }
    },
    {
      id: "chen2026numerical",
      roleLabel: "Co-Author",
      title: "Reducing Numerical Risk while Avoiding Over-Refusal: A Preference Optimization Framework for Automotive Sales Assistants",
      venue: "ACMLC, 2026",
      links: {
        Scholar: "https://scholar.google.com/citations?view_op=view_citation&user=2LPNm8QAAAAJ&citation_for_view=2LPNm8QAAAAJ:eQOLeE2rZwMC"
      }
    },
    {
      id: "chen2026hardsecbench",
      roleLabel: "Co-Author",
      title: "HardSecBench: Benchmarking the Security Awareness of LLMs for Hardware Code Generation",
      venue: "arXiv, 2026",
      links: {
        arXiv: "https://arxiv.org/abs/2601.13864",
        Code: "https://github.com/chenqirui2002/HardSecBench"
      }
    },
    {
      id: "wang2026beyond",
      roleLabel: "Co-Author",
      title: "Beyond Linearization: Attributed Table Graphs for Table Reasoning",
      venue: "arXiv, 2026",
      links: {
        arXiv: "https://arxiv.org/abs/2601.08444",
        Code: "https://github.com/yxw-11/TabGR"
      }
    },
    {
      id: "huang2026tacd",
      roleLabel: "Co-Author",
      title: "TACD: Distilling Efficient Text-to-Motion Models via Terminal Amplification Control",
      venue: "arXiv, 2026",
      links: {
        arXiv: "https://arxiv.org/abs/2610.02867"
      }
    }
  ]
};
