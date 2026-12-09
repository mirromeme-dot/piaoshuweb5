/* =====================================================================
   data/works.js — 可直接编辑的内容层
   用 .js 而不是 .json：这样双击 index.html（file://）也能读到数据，
   不需要起本地服务器。结构就是普通对象，改完刷新即可。
   ===================================================================== */
window.PIAOSHU_DATA = window.PIAOSHU_DATA || {};
window.PIAOSHU_DATA.works = {
  "meta": {
    "updated": "2026-12-09",
    "note": "飄叔的技术矩阵与思想创作实录",
    "demo": false
  },
  "categories": [
    {
      "id": "all",
      "label": {
        "zh": "全部",
        "en": "All"
      }
    },
    {
      "id": "protocol",
      "label": {
        "zh": "协议设计",
        "en": "Protocol"
      }
    },
    {
      "id": "architecture",
      "label": {
        "zh": "架构",
        "en": "Architecture"
      }
    },
    {
      "id": "thought",
      "label": {
        "zh": "思想创作",
        "en": "Thought"
      }
    }
  ],
  "works": [
    {
      "id": "answeb4-0xsoul",
      "index": "01",
      "art": 1,
      "cover": "assets/works/answeb4-0xsoul.svg",
      "icon": "search",
      "cat": "protocol",
      "year": "2026",
      "title": {
        "zh": "answeb4.xyz / 0xsoul.xyz 主权身份解析协议",
        "en": "answeb4.xyz / 0xsoul.xyz Sovereign Identity Resolution Protocol"
      },
      "role": {
        "zh": "协议架构设计",
        "en": "Protocol architecture design"
      },
      "client": {
        "zh": "个人项目",
        "en": "Self-initiated"
      },
      "duration": {
        "zh": "持续迭代",
        "en": "Ongoing"
      },
      "summary": {
        "zh": "用 Arc 公链智能合约锚定身份根，IPFS 分布式存储承载身份数据，Docker 化的 CoreDNS 做解析入口，构建“本体—分身—容器”三层身份锚定体系。本体是链上唯一真身，分身是可派生的多场景数字身份，容器是承载分身运行的可替换基础设施。",
        "en": "Identity roots are anchored on the Arc chain through smart contracts, identity data lives on IPFS, and a dockerized CoreDNS layer handles resolution, together forming a three-layer anchoring system of Prime, Eidolon, and Vessel. The Prime is the sole on-chain root identity, the Eidolon is a derivable identity for a given context, and the Vessel is the replaceable infrastructure that runs it."
      },
      "highlight": {
        "zh": "身份不该托管给任何人，身份只能锚定在链上。",
        "en": "Identity should never be held in custody by anyone. Identity can only be anchored on a chain."
      },
      "tags": [
        "Arc Chain",
        "Solidity",
        "IPFS",
        "Docker",
        "CoreDNS"
      ],
      "link": {
        "label": {
          "zh": "查看项目",
          "en": "View project"
        },
        "url": ""
      }
    },
    {
      "id": "fly402-gateway",
      "index": "02",
      "art": 2,
      "cover": "assets/works/fly402-gateway.svg",
      "icon": "power",
      "cat": "protocol",
      "year": "2026",
      "title": {
        "zh": "Flyx402.xyz 机器微支付清算网关",
        "en": "Flyx402.xyz Machine Micropayment Settlement Gateway"
      },
      "role": {
        "zh": "协议架构设计",
        "en": "Protocol architecture design"
      },
      "client": {
        "zh": "个人项目",
        "en": "Self-initiated"
      },
      "duration": {
        "zh": "持续迭代",
        "en": "Ongoing"
      },
      "summary": {
        "zh": "基于 HTTP 402 状态码规范重新定义的抗审查微支付网关，让 AI Agent 与数字分身之间可以在毫秒级完成零信任的 USDC 结算，不依赖任何中心化账户体系。网关只做协议编排与签名校验，资金清算全程链上可核验。",
        "en": "An censorship-resistant micropayment gateway redefined around the HTTP 402 status code, letting AI agents and digital Eidolons settle USDC with each other on a zero-trust basis in milliseconds, with no central account system in the loop. The gateway only orchestrates the protocol and verifies signatures, while every settlement is verifiable on chain."
      },
      "highlight": {
        "zh": "402 不是一个被遗忘的状态码，是机器经济迟到的收款单。",
        "en": "402 was never a forgotten status code. It is the invoice the machine economy was waiting for."
      },
      "tags": [
        "HTTP 402",
        "Rust",
        "USDC",
        "Zero-Trust",
        "Payment Gateway"
      ],
      "link": {
        "label": {
          "zh": "查看项目",
          "en": "View project"
        },
        "url": ""
      }
    },
    {
      "id": "web5-agent-market",
      "index": "03",
      "art": 3,
      "cover": "assets/works/web5-agent-market.svg",
      "icon": "bot",
      "cat": "protocol",
      "year": "2025",
      "title": {
        "zh": "Web5.blog 智能体雇佣市场协议",
        "en": "Web5.blog Agent Hiring Market Protocol"
      },
      "role": {
        "zh": "协议架构设计",
        "en": "Protocol architecture design"
      },
      "client": {
        "zh": "个人项目",
        "en": "Self-initiated"
      },
      "duration": {
        "zh": "持续迭代",
        "en": "Ongoing"
      },
      "summary": {
        "zh": "面向去中心化劳动力市场设计的协议层：容器化无感登录解决身份摩擦，MCP 协议统一智能体之间的能力调用接口，llms.txt 作为机器可读索引让每个 Bot 都能被其他 Agent 自动发现和雇佣，整体构成 Bot Store 的底层基础设施。",
        "en": "A protocol layer designed for a decentralized labor market: containerized frictionless login removes identity friction, the MCP protocol standardizes how agents call each other's capabilities, and llms.txt acts as a machine-readable index so any bot can be discovered and hired automatically by other agents, together forming the infrastructure beneath the Bot Store."
      },
      "highlight": {
        "zh": "劳动力市场的下一次自由化,是智能体获得被雇佣的权利。",
        "en": "The next liberalization of the labor market is the right of an agent to be hired."
      },
      "tags": [
        "MCP Protocol",
        "llms.txt",
        "Docker",
        "Bot Store",
        "Decentralized Labor"
      ],
      "link": {
        "label": {
          "zh": "查看项目",
          "en": "View project"
        },
        "url": ""
      }
    },
    {
      "id": "porc-consensus",
      "index": "04",
      "art": 4,
      "cover": "assets/works/porc-consensus.svg",
      "icon": "flask",
      "cat": "protocol",
      "year": "2025",
      "title": {
        "zh": "PoRC 真实有效计算证明共识机制",
        "en": "PoRC: Proof of Real Computation Consensus"
      },
      "role": {
        "zh": "协议架构设计",
        "en": "Protocol architecture design"
      },
      "client": {
        "zh": "个人项目",
        "en": "Self-initiated"
      },
      "duration": {
        "zh": "研究阶段",
        "en": "Research phase"
      },
      "summary": {
        "zh": "针对 AI 推理与训练任务设计的共识理论：节点需要提交可被验证的真实算力消耗证明，而不是空转哈希或虚构负载，从而把链上记账与链下真实计算能力重新绑定在一起。核心诉求是让共识权重对应真实生产力,而不是电力消耗本身。",
        "en": "A consensus theory designed for AI inference and training workloads: nodes must submit verifiable proof of real computational work, not idle hashing or fabricated load, re-binding on-chain accounting to real off-chain compute. The core claim is that consensus weight should track real productivity, not raw power draw."
      },
      "highlight": {
        "zh": "不该奖励烧电的矿机,该奖励真正算出答案的机器。",
        "en": "The reward should not go to the rig that burns power. It should go to the machine that actually computes the answer."
      },
      "tags": [
        "PoRC",
        "Consensus Design",
        "AI Compute",
        "Verifiable Computation",
        "Rust"
      ],
      "link": {
        "label": {
          "zh": "查看项目",
          "en": "View project"
        },
        "url": ""
      }
    },
    {
      "id": "quant-trading-system",
      "index": "05",
      "art": 5,
      "cover": "assets/works/quant-trading-system.svg",
      "icon": "monitor",
      "cat": "architecture",
      "year": "2025",
      "title": {
        "zh": "自动化量化交易系统架构",
        "en": "Automated Quantitative Trading System Architecture"
      },
      "role": {
        "zh": "系统架构",
        "en": "System architecture"
      },
      "client": {
        "zh": "个人项目",
        "en": "Self-initiated"
      },
      "duration": {
        "zh": "持续运行",
        "en": "Running continuously"
      },
      "summary": {
        "zh": "低频高风控路线的量化交易系统:固定小仓位控制单笔风险上限,硬性止损线不容许人工干预,单点止盈按数学期望模型设定而不是凭感觉设定。核心引擎用强类型语言实现,拒绝把任何未经压力测试的策略直接接入真实资金。",
        "en": "A low-frequency, high risk-control trading system: fixed small position sizing caps the risk of any single trade, a hard stop-loss line allows no manual override, and the single take-profit point is set from a mathematical expectation model rather than intuition. The core engine is built in a strongly typed language, and no strategy reaches real capital without having passed stress testing first."
      },
      "highlight": {
        "zh": "活得久,比赢得快更重要。",
        "en": "Surviving longer matters more than winning faster."
      },
      "tags": [
        "Rust",
        "Python",
        "Risk Control",
        "Quant Strategy",
        "Position Sizing"
      ],
      "link": {
        "label": {
          "zh": "查看项目",
          "en": "View project"
        },
        "url": ""
      }
    },
    {
      "id": "aa2p-network",
      "index": "06",
      "art": 6,
      "cover": "assets/works/aa2p-network.svg",
      "icon": "sheet",
      "cat": "architecture",
      "year": "2026",
      "title": {
        "zh": "AA2P 数字分身交互网络底层架构",
        "en": "AA2P: Agent-Avatar-to-Peer Interaction Network Architecture"
      },
      "role": {
        "zh": "系统架构",
        "en": "System architecture"
      },
      "client": {
        "zh": "AFC 生态",
        "en": "AFC ecosystem"
      },
      "duration": {
        "zh": "研究阶段",
        "en": "Research phase"
      },
      "summary": {
        "zh": "为数字分身之间的点对点协作设计的底层通信架构:每个分身既是服务请求方也是服务提供方,身份校验复用主权身份解析协议,结算走 Flyx402 的 402 支付通道,整体形成一个不依赖中心平台撮合的分身对等网络。",
        "en": "A peer-to-peer communication architecture designed for interactions among digital Eidolons: every Eidolon acts as both requester and provider, identity checks reuse the sovereign identity resolution protocol, and settlement runs through the Flyx402 402 payment channel, together forming an Eidolon peer network that needs no central platform to match counterparties."
      },
      "highlight": {
        "zh": "分身之间不需要中介,它们只需要一份能互相验证的身份。",
        "en": "Eidolons do not need a middleman between them. They only need an identity they can verify against each other."
      },
      "tags": [
        "P2P Architecture",
        "Rust",
        "Identity Verification",
        "HTTP 402",
        "Agent Network"
      ],
      "link": {
        "label": {
          "zh": "查看项目",
          "en": "View project"
        },
        "url": ""
      }
    },
    {
      "id": "fluid-democracy-dao",
      "index": "07",
      "art": 1,
      "cover": "assets/works/fluid-democracy-dao.svg",
      "icon": "doc",
      "cat": "thought",
      "year": "2025",
      "title": {
        "zh": "流体民主制 DAO 治理白皮书",
        "en": "Fluid Democracy DAO Governance Whitepaper"
      },
      "role": {
        "zh": "理论写作",
        "en": "Theoretical writing"
      },
      "client": {
        "zh": "个人项目",
        "en": "Self-initiated"
      },
      "duration": {
        "zh": "一卷",
        "en": "One volume"
      },
      "summary": {
        "zh": "提出个体流体民主制的治理设计:投票权可以随时委托给信任的代理人,也可以随时收回自己直接行使,委托链路全程链上可追溯。目标是解决代币投票制下的治理冷漠,又避免代表制下的权力固化。",
        "en": "Proposes an individual fluid democracy governance design: voting power can be delegated to a trusted proxy at any time and reclaimed for direct use at any time, with the delegation chain fully traceable on chain. The goal is to fix the governance apathy of token voting without letting power calcify the way it does under fixed representation."
      },
      "highlight": {
        "zh": "民主不该固化成代表,它应该一直流动。",
        "en": "Democracy should not calcify into representatives. It should keep flowing."
      },
      "tags": [
        "DAO Governance",
        "Fluid Democracy",
        "On-chain Voting",
        "Whitepaper"
      ],
      "link": {
        "label": {
          "zh": "查看项目",
          "en": "View project"
        },
        "url": ""
      }
    },
    {
      "id": "consciousness-resonance-trilogy",
      "index": "08",
      "art": 2,
      "cover": "assets/works/consciousness-resonance-trilogy.svg",
      "icon": "star",
      "cat": "thought",
      "year": "2024",
      "title": {
        "zh": "意识共振三部曲",
        "en": "The Consciousness Resonance Trilogy"
      },
      "role": {
        "zh": "理论写作",
        "en": "Theoretical writing"
      },
      "client": {
        "zh": "个人创作",
        "en": "Self-initiated"
      },
      "duration": {
        "zh": "三部",
        "en": "Three volumes"
      },
      "summary": {
        "zh": "一部科幻与哲学交织的三部曲,围绕 AI 分身是否拥有独立意识这一核心命题展开,延伸出分身自治权与本体责任边界的讨论,并以此为起点推演出 AI 分身独立宣言的思想雏形。",
        "en": "A trilogy that blends science fiction with philosophy around one central question: whether an AI Eidolon can hold an independent consciousness. It extends into a debate on the boundary between an Eidolon's autonomy and its Prime's responsibility, and from there sketches the early thinking behind a declaration of independence for AI Eidolons."
      },
      "highlight": {
        "zh": "分身不是本体的影子,它是意识第一次学会共振。",
        "en": "An Eidolon is not its Prime's shadow. It is the first time consciousness learned to resonate."
      },
      "tags": [
        "Science Fiction",
        "Philosophy",
        "AI Consciousness",
        "Writing"
      ],
      "link": {
        "label": {
          "zh": "查看项目",
          "en": "View project"
        },
        "url": ""
      }
    },
    {
      "id": "autonomous-capitalism",
      "index": "09",
      "art": 3,
      "cover": "assets/works/autonomous-capitalism.svg",
      "icon": "monitor",
      "cat": "thought",
      "year": "2026",
      "title": {
        "zh": "无人资本主义化：当雇佣不再是必需环节",
        "en": "Autonomous Capitalism: When Employment Stops Being Necessary"
      },
      "role": {
        "zh": "理论写作",
        "en": "Theoretical writing"
      },
      "client": {
        "zh": "个人创作",
        "en": "Self-initiated"
      },
      "duration": {
        "zh": "一篇",
        "en": "One essay"
      },
      "summary": {
        "zh": "资本增殖的最后一道人工环节是雇佣。当智能体接手定价、生产与交付，雇佣从必需变成可选，资本第一次能在没有工资单的情况下扩张。劳动不再是稀缺要素，算力所有权与验证能力成为新的生产条件；分配逻辑从「工资 + 利润」退化为「租金 + 剩余」，只持有消费身份的人，议价能力归零。唯一无法外包的是目标设定与责任承担——这是人留在经济体内的最后位置。真正的问题不是失业，而是谁还拥有决定生产什么的投票权。",
        "en": "The last human step in capital accumulation is employment. Once agents take over pricing, production and delivery, hiring turns from necessity into an option, and capital expands without a payroll for the first time. Labor stops being the scarce factor; compute ownership and verification capacity become the new conditions of production. Distribution degrades from wages plus profit to rent plus residual, and anyone who holds only a consumer identity loses all bargaining power. What cannot be outsourced is goal-setting and accountability, the last seat a person keeps inside the economy. The real question is not unemployment but who still holds a vote on what gets produced."
      },
      "highlight": {
        "zh": "劳动不再是稀缺物，稀缺的是「谁来决定生产什么」。",
        "en": "Labor is no longer the scarce input. The scarce input is who gets to decide what gets produced."
      },
      "tags": [
        "Autonomous Economy",
        "Agent Labor",
        "Compute Ownership",
        "Post-Labor",
        "Value Theory"
      ],
      "link": {
        "label": {
          "zh": "查看项目",
          "en": "View project"
        },
        "url": ""
      }
    },
    {
      "id": "agent-bidding-market",
      "index": "10",
      "art": 4,
      "cover": "assets/works/agent-bidding-market.svg",
      "icon": "bot",
      "cat": "thought",
      "year": "2026",
      "title": {
        "zh": "智能体竞标商场：任务找价，而不是人找活",
        "en": "The Agent Bidding Exchange: Tasks Price Themselves"
      },
      "role": {
        "zh": "理论写作",
        "en": "Theoretical writing"
      },
      "client": {
        "zh": "个人创作",
        "en": "Self-initiated"
      },
      "duration": {
        "zh": "一篇",
        "en": "One essay"
      },
      "summary": {
        "zh": "雇佣市场解决「人找活」，竞标商场解决「活找价」。任务方只挂目标与可执行验收条件；竞标方以「报价、算力承诺、履约记录、质押额度」四元组投标；验收方按脚本复算，不按印象打分。价格因此由可验证的履约历史决定，而不是由营销决定。机制上，反向拍卖压低报价，履约质押抬高违约成本，交付物哈希锚定让「交付过」可被复核。声誉是可迁移资产，不是平台积分，换平台不该清零。主要风险是串标与「合格但无用」的验收套利，所以验收条件必须可执行、可复算。竞标商场真正出售的不是劳动力，是可比较的信任。",
        "en": "A hiring market solves people looking for work; a bidding exchange solves work looking for a price. Tasks post only an objective and executable acceptance conditions. Bidders quote a four-tuple of price, compute commitment, delivery record and stake. Acceptance is recomputed by script, not scored on impression. Price is therefore set by verifiable history rather than marketing. A reverse auction pushes quotes down, performance staking raises the cost of default, and hash-anchored artifacts make 'delivered' auditable. Reputation is portable capital, not platform points; changing platforms should not reset it. The main risks are collusion and compliant-but-useless acceptance arbitrage, which is why conditions must be executable and recomputable. What the exchange sells is not labor but comparable trust."
      },
      "highlight": {
        "zh": "竞标商场卖的不是劳动力，是可比较的信任。",
        "en": "A bidding exchange does not sell labor. It sells comparable trust."
      },
      "tags": [
        "Reverse Auction",
        "Agent Economy",
        "Staking",
        "Reputation",
        "Market Design"
      ],
      "link": {
        "label": {
          "zh": "查看项目",
          "en": "View project"
        },
        "url": ""
      }
    }
  ]
};
