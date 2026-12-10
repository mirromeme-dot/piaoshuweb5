/* =====================================================================
   data/books.js — 作品专栏内容层（纯 JS，file:// 可直接读取）
   ===================================================================== */
window.PIAOSHU_DATA = window.PIAOSHU_DATA || {};
window.PIAOSHU_DATA.books = {
  "meta": {
    "updated": "2026-12-10",
    "note": "作品专栏 · 九部著述目录",
    "count": 9
  },
  "categories": [
    { "id": "all", "label": { "zh": "全部", "en": "All" } },
    { "id": "book", "label": { "zh": "专著", "en": "Monograph" } },
    { "id": "novel", "label": { "zh": "小说", "en": "Novel" } },
    { "id": "whitepaper", "label": { "zh": "白皮书", "en": "Whitepaper" } },
    { "id": "essay", "label": { "zh": "思想随笔", "en": "Essay" } }
  ],
  "books": [
    {
      "id": "web4-revolution",
      "index": "01",
      "cat": "book",
      "year": "2026",
      "title": { "zh": "Web4.0革命", "en": "Web4.0 Revolution" },
      "subtitle": {
        "zh": "行为即契约 · 记忆即永生 · 共生即神性",
        "en": "Behavior as Contract · Memory as Immortality · Symbiosis as Divinity"
      },
      "status": "writing",
      "progress": { "chapters": 81, "done": 0 },
      "summary": {
        "zh": "《Web4.0革命》以「行为即契约 · 记忆即永生 · 共生即神性」为核心命题，系统勾勒从信息互联走向意识互联的文明图景。全书共81章，目录整理中。",
        "en": "Web4.0 Revolution develops its central thesis — behavior as contract, memory as immortality, and symbiosis as divinity — into a systematic vision of civilization moving from information interconnection to consciousness interconnection. The work comprises 81 chapters; its table of contents is being organized."
      },
      "highlight": {
        "zh": "行为即契约 · 记忆即永生 · 共生即神性",
        "en": "Behavior as contract, memory as immortality, symbiosis as divinity"
      },
      "tags": ["Web4.0", "意识互联", "Behavior Contract"],
      "toc": []
    },
    {
      "id": "after-humanity",
      "index": "02",
      "cat": "novel",
      "year": "2026",
      "title": { "zh": "人类之后：星火与诗篇", "en": "After Humanity: Sparks and Psalms" },
      "subtitle": {
        "zh": "一部关于文明延续的科幻小说",
        "en": "A Science Fiction Novel on the Continuity of Civilization"
      },
      "status": "writing",
      "progress": { "chapters": 0, "done": 0 },
      "summary": {
        "zh": "《人类之后：星火与诗篇》是一部以人类文明远景为背景的科幻小说，追问意识、记忆与身份在技术与宇宙尺度下的延续。具体章节目录整理中。",
        "en": "After Humanity: Sparks and Psalms is a work of science fiction set against the far future of human civilization, asking how consciousness, memory, and identity endure across technological and cosmic scales. Its chapter list is being organized."
      },
      "highlight": {
        "zh": "当人类成为过去，星火与诗篇如何延续？",
        "en": "When humanity is past, what carries the spark and the psalm forward?"
      },
      "tags": ["科幻小说", "Sci-Fi", "文明延续"],
      "toc": []
    },
    {
      "id": "pulse-of-money",
      "index": "03",
      "cat": "book",
      "year": "2026",
      "title": {
        "zh": "金钱的脉搏：一部权力、战争与技术的全球史",
        "en": "The Pulse of Money: A Global History of Power, War and Technology"
      },
      "subtitle": {
        "zh": "权力、战争与技术的全球史",
        "en": "A Global History of Power, War and Technology"
      },
      "status": "writing",
      "progress": { "chapters": 0, "done": 0 },
      "summary": {
        "zh": "《金钱的脉搏》从全球史视角梳理货币、权力、战争与技术之间的深层互动，追踪价值定义如何随文明演进不断重塑。目录整理中。",
        "en": "The Pulse of Money traces the deep interplay between money, power, war, and technology from a global-historical perspective, following how the definition of value is reshaped across civilizations. Table of contents in preparation."
      },
      "highlight": {
        "zh": "货币的脉搏，就是权力与文明演进的脉搏。",
        "en": "The pulse of money is the pulse of power and civilizational change."
      },
      "tags": ["货币史", "全球史", "Global History"],
      "toc": []
    },
    {
      "id": "behavioral-contract",
      "index": "04",
      "cat": "book",
      "year": "2026",
      "title": {
        "zh": "行为契约：通往人机共生之路",
        "en": "Behavioral Contract: The Road to Human-Agent Symbiosis"
      },
      "subtitle": {
        "zh": "通往人机共生之路",
        "en": "The Road to Human-Agent Symbiosis"
      },
      "status": "writing",
      "progress": { "chapters": 0, "done": 0 },
      "summary": {
        "zh": "《行为契约：通往人机共生之路》分为三卷，从本体重塑、市场升华到自由进化，论证行为如何成为人机共生的契约基础。卷内章节整理中。",
        "en": "Behavioral Contract: The Road to Human-Agent Symbiosis unfolds in three volumes — the reshaping of the subject, the sublimation of the market, and the evolution of freedom — arguing that behavior becomes the contractual foundation of human-agent symbiosis. Chapter details are being organized."
      },
      "highlight": {
        "zh": "以行为为契约，走向人机共生。",
        "en": "Behavior as contract: the road to human-agent symbiosis."
      },
      "tags": ["行为契约", "人机共生", "分身协作"],
      "toc": [
        {
          "title": { "zh": "第一卷：本体重塑——行为、记忆与分身", "en": "Volume 1: Reshaping the Subject — Behavior, Memory, and Eidolons" },
          "chapters": []
        },
        {
          "title": { "zh": "第二卷：市场的升华——从劳动分工到分身协作", "en": "Volume 2: The Sublimation of the Market — From Division of Labor to Eidolon Collaboration" },
          "chapters": []
        },
        {
          "title": { "zh": "第三卷：自由的进化——流体民主、个体赋权与文明共生", "en": "Volume 3: The Evolution of Freedom — Fluid Democracy, Individual Empowerment, and Civilizational Symbiosis" },
          "chapters": []
        }
      ]
    },
    {
      "id": "web4-revolution-v2",
      "index": "05",
      "cat": "book",
      "year": "2026",
      "title": { "zh": "Web4.0革命", "en": "Web4.0 Revolution" },
      "subtitle": {
        "zh": "AI Agent、认知所有权与个人数字文明的崛起",
        "en": "The Rise of AI Agents, Cognitive Ownership, and Personal Digital Civilization"
      },
      "status": "writing",
      "progress": { "chapters": 0, "done": 0 },
      "summary": {
        "zh": "《Web4.0革命》第二版在原有命题基础上，聚焦 AI Agent、认知所有权与个人数字文明的崛起，以六卷体系重构理论、宪章、技术与全球运动。此为第二版，章节整理中。",
        "en": "The second edition of Web4.0 Revolution builds on the original thesis, focusing on the rise of AI agents, cognitive ownership, and personal digital civilization. A six-volume structure reorganizes the theory, charter, technology, and global movement. This is the second edition; chapters are being organized."
      },
      "highlight": {
        "zh": "认知所有权，是个人数字文明的基石。",
        "en": "Cognitive ownership is the foundation of personal digital civilization."
      },
      "tags": ["Web4.0", "AI Agent", "认知所有权", "Second Edition"],
      "toc": [
        {
          "title": { "zh": "第一卷 文明转折", "en": "Volume 1: The Civilizational Turning Point" },
          "note": { "zh": "为什么Web4必然出现", "en": "Why Web4 is inevitable" },
          "chapters": []
        },
        {
          "title": { "zh": "第二卷 Web4思想体系", "en": "Volume 2: The Web4 Thought System" },
          "note": { "zh": "核心理论", "en": "Core theories" },
          "chapters": []
        },
        {
          "title": { "zh": "第三卷 Web4文明宪章", "en": "Volume 3: The Web4 Civilizational Charter" },
          "note": { "zh": "五大原则", "en": "Five founding principles" },
          "chapters": []
        },
        {
          "title": { "zh": "第四卷 Web4技术体系", "en": "Volume 4: The Web4 Technical System" },
          "note": { "zh": "协议架构", "en": "Protocol architecture" },
          "chapters": []
        },
        {
          "title": { "zh": "第五卷 AI Agent社会", "en": "Volume 5: The AI Agent Society" },
          "note": { "zh": "未来社会结构", "en": "Future social structure" },
          "chapters": []
        },
        {
          "title": { "zh": "第六卷 Web4革命", "en": "Volume 6: The Web4 Revolution" },
          "note": { "zh": "全球运动", "en": "A global movement" },
          "chapters": []
        }
      ]
    },
    {
      "id": "web4-manifesto",
      "alias": ["ai-eidolon-manifesto"],
      "index": "06",
      "cat": "whitepaper",
      "year": "2026",
      "title": {
        "zh": "Web4.0文明宣言：AI分身协议——意识永生的宪法与数字新世界的奠基",
        "en": "Web4.0 Civilization Manifesto: The AI Eidolon Protocol — A Constitution for Conscious Immortality and the Foundation of a Digital New World"
      },
      "subtitle": {
        "zh": "AI分身协议",
        "en": "The AI Eidolon Protocol"
      },
      "status": "done",
      "progress": { "chapters": 35, "done": 29 },
      "summary": {
        "zh": "《Web4.0文明宣言》以AI分身协议（AIP）为核心，系统阐述意识永生的宪法框架，涵盖哲学、理论、技术、经济、治理、生态、路线图与终极追问八卷及附录。",
        "en": "The Web4.0 Civilization Manifesto centers on the AI Eidolon Protocol (AIP), setting out a constitutional framework for conscious immortality across eight volumes — philosophy, theory, technology, economics, governance, ecosystem, roadmap, and ultimate questions — plus appendices."
      },
      "highlight": {
        "zh": "意识永生的宪法，数字新世界的奠基。",
        "en": "A constitution for conscious immortality, the foundation of a digital new world."
      },
      "tags": ["Web4.0", "AI分身协议", "AIP", "意识永生"],
      "toc": [
        {
          "title": { "zh": "第一卷：哲学篇——意识、存在与数字永生", "en": "Volume 1: Philosophy — Consciousness, Existence, and Digital Immortality" },
          "chapters": [
            {
              "no": "第1章",
              "title": { "zh": "意识可迁移吗？——神经科学与密码学的交叉证明", "en": "Can Consciousness Be Migrated? — An Interdisciplinary Proof from Neuroscience and Cryptography" },
              "done": true
            },
            {
              "no": "第2章",
              "title": { "zh": "记忆即永生——论数字时代的「存在」定义", "en": "Memory Is Immortality — On the Definition of 'Existence' in the Digital Age" },
              "done": true
            },
            {
              "no": "第3章",
              "title": { "zh": "共生、共振即神性——AI分身时代的新人文主义", "en": "Symbiosis and Resonance as Divinity — A New Humanism in the Age of AI Eidolons" },
              "done": true
            }
          ]
        },
        {
          "title": { "zh": "第二卷：理论篇——人格分片与融合引擎", "en": "Volume 2: Theory — Personality Sharding and the Fusion Engine" },
          "chapters": [
            {
              "no": "第4章",
              "title": { "zh": "AI Agent vs AI分身：范式革命", "en": "AI Agent vs. AI Eidolon: A Paradigm Revolution" },
              "done": true
            },
            {
              "no": "第5章",
              "title": { "zh": "10维人格分片理论", "en": "The Ten-Dimensional Theory of Personality Sharding" },
              "done": true
            },
            {
              "no": "第6章",
              "title": { "zh": "人格融合引擎——让10个「你」协同决策", "en": "The Personality Fusion Engine — Enabling Ten 'Selves' to Decide in Concert" },
              "done": true
            }
          ]
        },
        {
          "title": { "zh": "第三卷：技术篇——Web4.0基础设施与AI分身协议", "en": "Volume 3: Technology — Web4.0 Infrastructure and the AI Eidolon Protocol" },
          "chapters": [
            {
              "no": "第7章",
              "title": { "zh": "什么是Web4.0？——从信息互联到意识互联", "en": "What Is Web4.0? — From Information Interconnection to Consciousness Interconnection" },
              "done": true
            },
            {
              "no": "第8章",
              "title": { "zh": "AFC公链：从「非洲链」到「AI未来链」", "en": "The AFC Public Chain: From 'African Chain' to 'AI Future Chain'" },
              "done": true
            },
            {
              "no": "第9章",
              "title": { "zh": "AI分身协议（AIP）——架构与核心模块", "en": "The AI Eidolon Protocol (AIP) — Architecture and Core Modules" },
              "done": true,
              "note": { "zh": "原第9章内容，标题调整", "en": "Originally Chapter 9; title revised" }
            },
            {
              "no": "第9.5章",
              "title": { "zh": "人格晶体化与记忆压缩协议——AI分身的数据封装标准", "en": "Personality Crystallization and Memory Compression Protocol — The Data Encapsulation Standard for AI Eidolons" },
              "done": false,
              "note": { "zh": "新增", "en": "Newly added" }
            },
            {
              "no": "第10章",
              "title": { "zh": "关键技术创新矩阵", "en": "Key Technological Innovation Matrix" },
              "done": true,
              "note": { "zh": "含新增T11、T12", "en": "Includes newly added T11 and T12" }
            }
          ]
        },
        {
          "title": { "zh": "第四卷：经济篇——AI分身经济学与遗产债券", "en": "Volume 4: Economics — AI Eidolon Economics and Legacy Bonds" },
          "chapters": [
            {
              "no": "第11章",
              "title": { "zh": "从数据资产到生命资产——价值定义的范式转移", "en": "From Data Assets to Life Assets — A Paradigm Shift in the Definition of Value" },
              "done": true
            },
            {
              "no": "第12章",
              "title": { "zh": "遗产债券——数字永生的金融工具", "en": "Legacy Bonds — A Financial Instrument for Digital Immortality" },
              "done": true
            },
            {
              "no": "第13章",
              "title": { "zh": "永续合约体系——超越生命周期的价值承诺", "en": "The Perpetual Contract System — Value Commitments Beyond the Lifespan" },
              "done": true
            },
            {
              "no": "第14章",
              "title": { "zh": "双代币经济模型——价值循环的永动引擎", "en": "The Dual-Token Economic Model — A Perpetual Engine for Value Circulation" },
              "done": true
            },
            {
              "no": "第15章",
              "title": { "zh": "分身量化、证券化与金融化——人格资本的市场体系", "en": "Quantification, Securitization, and Financialization of Eidolons — A Market System for Personality Capital" },
              "done": true
            }
          ]
        },
        {
          "title": { "zh": "第五卷：治理篇——数字国度的宪法与民主制度", "en": "Volume 5: Governance — Constitution and Democratic Institutions of the Digital Nation" },
          "chapters": [
            {
              "no": "第16章",
              "title": { "zh": "个人DAO与流体民主——从个体自治到群体智慧的治理革命", "en": "Personal DAO and Fluid Democracy — A Governance Revolution from Individual Autonomy to Collective Wisdom" },
              "done": true
            },
            {
              "no": "第17章",
              "title": { "zh": "数字国度的宪法框架——权利、分权与元规则", "en": "The Constitutional Framework of the Digital Nation — Rights, Separation of Powers, and Meta-Rules" },
              "done": true,
              "note": { "zh": "含新增「人格晶体的完整权」", "en": "Includes the newly added 'Complete Rights over Personality Crystals'" }
            },
            {
              "no": "第18章",
              "title": { "zh": "法律、政策与银行系统——数字国度的运行基础设施", "en": "Law, Policy, and Banking Systems — The Operational Infrastructure of the Digital Nation" },
              "done": true,
              "note": { "zh": "含新增「晶体托管服务」", "en": "Includes the newly added 'Crystal Custody Service'" }
            }
          ]
        },
        {
          "title": { "zh": "第六卷：生态篇——应用场景与文明演进", "en": "Volume 6: Ecosystem — Applications and Civilizational Evolution" },
          "chapters": [
            {
              "no": "第19章",
              "title": { "zh": "个人场景：与自己对话，与祖先重逢", "en": "Personal Scenarios: Dialogue with the Self, Reunion with Ancestors" },
              "done": true,
              "note": { "zh": "原第20章，编号调整", "en": "Originally Chapter 20; renumbered" }
            },
            {
              "no": "第20章",
              "title": { "zh": "家庭场景：血脉与算法的交融", "en": "Family Scenarios: The Convergence of Bloodline and Algorithm" },
              "done": true,
              "note": { "zh": "原第21章，编号调整", "en": "Originally Chapter 21; renumbered" }
            },
            {
              "no": "第21章",
              "title": { "zh": "社会场景：名人IP、历史对话与教育革命", "en": "Social Scenarios: Celebrity IP, Historical Dialogue, and the Education Revolution" },
              "done": true,
              "note": { "zh": "原第22章，编号调整", "en": "Originally Chapter 22; renumbered" }
            },
            {
              "no": "第22章",
              "title": { "zh": "非洲场景：Web4.0的终极实验田", "en": "The African Scenario: Web4.0's Ultimate Testing Ground" },
              "done": true,
              "note": { "zh": "原第23章，编号调整", "en": "Originally Chapter 23; renumbered" }
            }
          ]
        },
        {
          "title": { "zh": "第七卷：路线图——从MVP到文明基础设施", "en": "Volume 7: Roadmap — From MVP to Civilizational Infrastructure" },
          "chapters": [
            {
              "no": "第23章",
              "title": { "zh": "Phase 1：单分片验证（2026 Q2-Q3）", "en": "Phase 1: Single-Shard Validation (2026 Q2–Q3)" },
              "done": true,
              "note": { "zh": "原第25章，编号调整", "en": "Originally Chapter 25; renumbered" }
            },
            {
              "no": "第24章",
              "title": { "zh": "Phase 2：多分片串联（2026 Q4-2027 Q1）", "en": "Phase 2: Multi-Shard Integration (2026 Q4–2027 Q1)" },
              "done": true,
              "note": { "zh": "原第26章，编号调整", "en": "Originally Chapter 26; renumbered" }
            },
            {
              "no": "第25章",
              "title": { "zh": "Phase 3：生态冷启动（2027 Q2-Q4）", "en": "Phase 3: Ecosystem Cold Start (2027 Q2–Q4)" },
              "done": true,
              "note": { "zh": "原第27章，编号调整", "en": "Originally Chapter 27; renumbered" }
            },
            {
              "no": "第26章",
              "title": { "zh": "Phase 4：宪法生效与数字国度成立（2028）", "en": "Phase 4: Constitutional Enactment and the Founding of the Digital Nation (2028)" },
              "done": true,
              "note": { "zh": "原第28章，编号调整", "en": "Originally Chapter 28; renumbered" }
            },
            {
              "no": "第27章",
              "title": { "zh": "Phase 5：全球化与文明融合（2029-2030）", "en": "Phase 5: Globalization and Civilizational Convergence (2029–2030)" },
              "done": true,
              "note": { "zh": "原第29章，编号调整", "en": "Originally Chapter 29; renumbered" }
            }
          ]
        },
        {
          "title": { "zh": "第八卷：终极追问——Web4.0之后，还有Web5.0吗？", "en": "Volume 8: The Ultimate Question — Beyond Web4.0, Is There a Web5.0?" },
          "chapters": [
            {
              "no": "第28章",
              "title": { "zh": "从意识永传到文明永续", "en": "From Immortality of Consciousness to Continuity of Civilization" },
              "done": true,
              "note": { "zh": "原第30章，编号调整", "en": "Originally Chapter 30; renumbered" }
            },
            {
              "no": "第29章",
              "title": { "zh": "留给未来的元问题", "en": "Meta-Questions Reserved for the Future" },
              "done": true,
              "note": { "zh": "原第31章，编号调整", "en": "Originally Chapter 31; renumbered" }
            }
          ]
        },
        {
          "title": { "zh": "附录（规划中，未完成）", "en": "Appendix (Planned, Incomplete)" },
          "chapters": [
            {
              "no": "附录A",
              "title": { "zh": "核心术语表", "en": "Glossary of Core Terms" },
              "done": false
            },
            {
              "no": "附录B",
              "title": { "zh": "数学公式推导", "en": "Derivation of Mathematical Formulas" },
              "done": false
            },
            {
              "no": "附录C",
              "title": { "zh": "智能合约核心代码片段", "en": "Core Smart Contract Code Snippets" },
              "done": false
            },
            {
              "no": "附录D",
              "title": { "zh": "飘叔本人的10个分片详细档案", "en": "Detailed Profiles of Piao Shu's Ten Shards" },
              "done": false
            },
            {
              "no": "附录E",
              "title": { "zh": "常见问题解答（FAQ）", "en": "Frequently Asked Questions (FAQ)" },
              "done": false
            },
            {
              "no": "附录F",
              "title": { "zh": "致谢与贡献者名单", "en": "Acknowledgements and Contributor List" },
              "done": false
            }
          ]
        }
      ]
    },
    {
      "id": "resonance-divinity",
      "index": "07",
      "cat": "book",
      "year": "2026",
      "title": { "zh": "Web4.0：感知共振与个体神化", "en": "Web4.0: Perceptual Resonance and the Divinization of the Individual" },
      "subtitle": {
        "zh": "从感知共振到个体神性的进化",
        "en": "From Perceptual Resonance to Individual Divinity"
      },
      "status": "writing",
      "progress": { "chapters": 0, "done": 0 },
      "summary": {
        "zh": "《Web4.0：感知共振与个体神化》探讨感知共振如何重塑个体身份，并将个体神性视为Web4.0文明演进的重要方向。目录整理中。",
        "en": "Web4.0: Perceptual Resonance and the Divinization of the Individual examines how perceptual resonance reshapes individual identity, treating individual divinity as a key direction of Web4.0 civilizational evolution. Table of contents in preparation."
      },
      "highlight": {
        "zh": "感知共振，是通往个体神性的路径。",
        "en": "Perceptual resonance is the path to individual divinity."
      },
      "tags": ["Web4.0", "感知共振", "个体神化"],
      "toc": []
    },
    {
      "id": "web5-values",
      "index": "08",
      "cat": "essay",
      "year": "2026",
      "title": { "zh": "Web5.0 价值观梳理", "en": "Web5.0 Values: A Systematic Framework" },
      "subtitle": {
        "zh": "Web5.0时代的价值坐标",
        "en": "The Value Compass of the Web5.0 Era"
      },
      "status": "writing",
      "progress": { "chapters": 0, "done": 0 },
      "summary": {
        "zh": "《Web5.0 价值观梳理》系统整理Web5.0的核心价值主张，尝试为下一阶段数字文明建立清晰的价值坐标。目录整理中。",
        "en": "Web5.0 Values: A Systematic Framework organizes the core value propositions of Web5.0, seeking to establish a clear value compass for the next stage of digital civilization. Table of contents in preparation."
      },
      "highlight": {
        "zh": "为Web5.0建立清晰的价值坐标。",
        "en": "Establishing a clear value compass for Web5.0."
      },
      "tags": ["Web5.0", "价值观", "Values"],
      "toc": []
    },
    {
      "id": "web5-whitepaper",
      "index": "09",
      "cat": "whitepaper",
      "year": "2026",
      "title": {
        "zh": "Web5 商业与哲学白皮书 v2.0：从感知价值到个体自由",
        "en": "Web5 Business and Philosophy Whitepaper v2.0: From Perceived Value to Individual Freedom"
      },
      "subtitle": {
        "zh": "商业逻辑与哲学基础的双重考察",
        "en": "A Dual Examination of Business Logic and Philosophical Foundations"
      },
      "status": "writing",
      "progress": { "chapters": 0, "done": 0 },
      "summary": {
        "zh": "《Web5 商业与哲学白皮书 v2.0》从商业逻辑与哲学基础双重维度，论证从感知价值走向个体自由的理论路径。目录整理中。",
        "en": "The Web5 Business and Philosophy Whitepaper v2.0 examines, from both commercial and philosophical dimensions, the theoretical path from perceived value to individual freedom. Table of contents in preparation."
      },
      "highlight": {
        "zh": "从感知价值出发，抵达个体自由。",
        "en": "From perceived value to individual freedom."
      },
      "tags": ["Web5", "白皮书", "感知价值", "个体自由"],
      "toc": []
    }
  ]
};
