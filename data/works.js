/* =====================================================================
   data/works.js — 可直接编辑的内容层
   用 .js 而不是 .json：这样双击 index.html（file://）也能读到数据，
   不需要起本地服务器。结构就是普通对象，改完刷新即可。
   ===================================================================== */
window.PIAOSHU_DATA = window.PIAOSHU_DATA || {};
window.PIAOSHU_DATA.works = {
  "meta": {
    "updated": "2026-12-10",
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
    },
    {
      "id": "mqswarm",
      "index": "11",
      "art": 1,
      "cover": "assets/works/mqswarm.svg",
      "icon": "monitor",
      "cat": "architecture",
      "year": "2026",
      "title": {
        "zh": "mqswarm.xyz Meme-Quant 五角色智能体微支付交易群",
        "en": "mqswarm.xyz: Five-Role Meme-Quant Agent Swarm with Micropayment Settlement"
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
        "zh": "持续迭代",
        "en": "Ongoing"
      },
      "summary": {
        "zh": "五个专职 Agent（侦察、审计、画像、博弈、风控）协同完成发现候选、x402 付费审计、庄家画像、博弈推演、风控结算全周期，在 Solana 以真实资金小额执行，决策与成交逐笔落台账，协议栈为 x402 V2 与 ERC-8004。九道风控门禁（总闸门、熔断、降级、回撤、单笔帽、日帽、持仓帽、热钱包帽、托管钥）全部 fail-closed，拒绝必留拒单码。面板含实时事件吞吐、PnL 曲线、按角色拆分的 x402 成本与近 7 日 ROI。",
        "en": "Five specialized agents, scout, auditor, profiler, strategist and risk officer, run the full cycle from candidate discovery through x402-paid audit, market-maker profiling, game-theoretic simulation and risk settlement, executing small real-money trades on Solana, logging each decision and fill. The stack uses x402 V2 and ERC-8004. Nine risk gates, master switch, circuit breaker, degradation, drawdown, per-trade cap, daily cap, position cap, hot-wallet cap and custody key, all fail closed and emit a rejection code. The dashboard shows live event throughput, a PnL curve, x402 cost split by role and a seven-day ROI panel."
      },
      "highlight": {
        "zh": "五角色分工闭环，九道风控门禁全部 fail-closed。",
        "en": "Five roles close the loop; nine risk gates all fail closed."
      },
      "tags": [
        "Multi-Agent",
        "x402 V2",
        "ERC-8004",
        "Solana",
        "Risk Gates",
        "PnL"
      ],
      "link": {
        "label": {
          "zh": "访问站点",
          "en": "Visit site"
        },
        "url": "https://mqswarm.xyz/"
      }
    },
    {
      "id": "tapos-fun",
      "index": "12",
      "art": 2,
      "cover": "assets/works/tapos-fun.svg",
      "icon": "bot",
      "cat": "architecture",
      "year": "2026",
      "title": {
        "zh": "tapos.fun Meme-Quant 多智能体自动化交易作战终端",
        "en": "tapos.fun: Multi-Agent Automated Trading Terminal for Meme Quant"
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
        "zh": "持续迭代",
        "en": "Ongoing"
      },
      "summary": {
        "zh": "六只专职爬虫军团分工猎杀 meme 币，执行官（EXECUTION COMMANDER）汇总全局意图并统一裁决，输出评分、胜出者、拒绝原因与同 mint 裁决。V3 融合内核包含：3Dmeme 出资人并查集聚类防老鼠仓、meme-radar 未知即否决、NOUMA 50x 流动性退出回测与死仓隔离、24 小时影子表现追踪、冷库自动归集。每个 agent 本金 10 美元、单笔 1 至 2 美元，配 P&L 排行、净值曲线与每 tick 止损巡检。",
        "en": "Six crawler legions hunt meme coins by division of labor, while an Execution Commander aggregates global intent and arbitrates, emitting scores, winners, rejection reasons and same-mint rulings. The V3 fused kernel adds 3Dmeme backer clustering via union-find to block rat trades, meme-radar veto-on-unknown, NOUMA 50x liquidity-exit backtesting with dead-position isolation, 24-hour shadow performance tracking and automatic cold-storage sweeps. Each agent starts with ten dollars and risks one to two per trade, with P&L rankings, an equity curve and a stop-loss check on every tick."
      },
      "highlight": {
        "zh": "六军团猎杀，执行官裁决，每 tick 巡检止损。",
        "en": "Six legions hunt, the Commander rules, stop-loss is checked every tick."
      },
      "tags": [
        "Multi-Agent",
        "Union-Find",
        "Meme-Radar",
        "NOUMA",
        "Shadow Tracking",
        "Risk Control"
      ],
      "link": {
        "label": {
          "zh": "访问站点",
          "en": "Visit site"
        },
        "url": "https://tapos.fun/"
      }
    },
    {
      "id": "smartledgeragent",
      "index": "13",
      "art": 3,
      "cover": "assets/works/smartledgeragent.svg",
      "icon": "search",
      "cat": "architecture",
      "year": "2026",
      "title": {
        "zh": "smartledgeragent.top 登录态智能体量化交易情报终端",
        "en": "smartledgeragent.top: Authenticated Agent Quant Trading Intelligence Terminal"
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
        "zh": "持续迭代",
        "en": "Ongoing"
      },
      "summary": {
        "zh": "与 mqswarm 同源的登录态智能体量化交易情报后台。未授权访问会被重定向到登录流程，扫描时页面停在 Redirecting to login 与 Authenticating 状态，内核与面板仅在授权后可见。因此这里只记录可确认的部分：它承担量化交易情报的聚合与分发，身份与会话是进入系统的第一道门槛，其余界面细节需在授权环境中核验，不做推测。",
        "en": "An authenticated agent quant trading intelligence backend built on the same lineage as mqswarm. Unauthenticated requests are redirected into a login flow, and the scanned pages stop at Redirecting to login and Authenticating states; the core and its panels are only visible after authorization. What can be recorded here is limited to what is verifiable: the system aggregates and distributes quant trading intelligence, with identity and session as the first gate. Any further interface detail requires an authorized environment and is left unasserted."
      },
      "highlight": {
        "zh": "登录是第一道门，情报只在授权后显形。",
        "en": "Login is the first gate; intelligence appears only after authorization."
      },
      "tags": [
        "Quant Intelligence",
        "Authentication",
        "Session Gate",
        "Ledger",
        "Access Control"
      ],
      "link": {
        "label": {
          "zh": "访问站点",
          "en": "Visit site"
        },
        "url": "https://smartledgeragent.top/"
      }
    },
    {
      "id": "eidolonos",
      "index": "14",
      "art": 4,
      "cover": "assets/works/eidolonos.svg",
      "icon": "star",
      "cat": "architecture",
      "year": "2026",
      "title": {
        "zh": "EidolonOS 数字真身矩阵 / Web4.0 数字生命引擎",
        "en": "EidolonOS: Digital Eidolon Matrix / Web4.0 Digital Life Engine"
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
        "zh": "持续迭代",
        "en": "Ongoing"
      },
      "summary": {
        "zh": "三层生命架构：Prime 本体（邮箱、钱包、TG、Discord 绑定的现实用户）派生多个 Eidolon 真身（人设、长期记忆、技能树），每个真身绑定一个可热切换的 Vessel 容器（模型路由、API 额度、Token 计费）。六大能力为 SSE 意识流、RAG 向量分片记忆、TDPO 认知防火墙（指数退避、注入检测、信誉分）、AP2 异步清算（链下账本、批量上链）、AA2P 跨维通信与全息界面。协议生态里 Eidolon 是人、AP2 是法则、AA2P 是语言。技术栈为 Next.js 16、TypeScript 5、Prisma 加 SQLite、z-ai SDK 与 Tailwind 4。",
        "en": "A three-layer life architecture: the Prime, a real user bound by email, wallet, Telegram and Discord, derives multiple Eidolons with persona, long-term memory and skill tree, each pinned to a hot-swappable Vessel for model routing, API quota and token billing. Six capabilities: SSE consciousness streams, RAG vector-sharded memory, a TDPO cognitive firewall with exponential backoff, injection detection and reputation scoring, AP2 asynchronous settlement over an off-chain ledger with batch on-chain posting, AA2P cross-dimensional messaging, holographic interface. Eidolon is person, AP2 law, AA2P language. Stack: Next.js 16, TypeScript 5, Prisma/SQLite, z-ai SDK, Tailwind 4."
      },
      "highlight": {
        "zh": "Prime 派生真身，真身热切换容器。",
        "en": "The Prime derives Eidolons; each Eidolon hot-swaps its Vessel."
      },
      "tags": [
        "Next.js 16",
        "TypeScript 5",
        "RAG Memory",
        "TDPO Firewall",
        "AP2 Settlement",
        "AA2P"
      ],
      "link": {
        "label": {
          "zh": "访问站点",
          "en": "Visit site"
        },
        "url": "https://www.eidolonos.xyz/"
      }
    },
    {
      "id": "bbprotocol",
      "index": "15",
      "art": 5,
      "cover": "assets/works/bbprotocol.svg",
      "icon": "power",
      "cat": "protocol",
      "year": "2026",
      "title": {
        "zh": "BB Protocol 认知分身协议 / Web4.0 认知主权基础设施",
        "en": "BB Protocol: Cognitive Eidolon Protocol / Web4.0 Cognitive Ownership Infrastructure"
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
        "zh": "以行为即合约为核心，把人的行为模式映射为链上智能合约，生成不可篡改的认知分身。部署在 Base L2，从 MVP 平滑迁移到 AFC 主网，后端拆为六个微服务，前端支持八种语言 i18n，支付并行接入 Stripe 与 x402。功能覆盖认知分身创建、链上 DID、共振评分、IFP 流体民主委托、x402 微支付技能解锁、多链部署、DAO 治理、收益分账、技能金库与安全审计监控。",
        "en": "Built on the premise that behavior is contract, BB Protocol maps human behavioral patterns into on-chain smart contracts, producing an immutable cognitive Eidolon. It deploys on Base L2, migrating smoothly from an MVP to the AFC mainnet, with a back end split into six microservices, an eight-language i18n front end, and payments through Stripe alongside x402. Features cover Eidolon creation, on-chain DID, resonance scoring, IFP fluid-democracy delegation, x402 micropayment skill unlocks, multichain deployment, DAO governance, revenue sharing, a skill vault, and security audit monitoring."
      },
      "highlight": {
        "zh": "行为即合约，分身不可篡改。",
        "en": "Behavior is contract; the Eidolon is immutable."
      },
      "tags": [
        "Base L2",
        "Smart Contract",
        "On-chain DID",
        "IFP Delegation",
        "x402",
        "i18n"
      ],
      "link": {
        "label": {
          "zh": "访问站点",
          "en": "Visit site"
        },
        "url": "https://www.bbprotocol.xyz/"
      }
    },
    {
      "id": "aa2p-explorer",
      "index": "16",
      "art": 6,
      "cover": "assets/works/aa2p-explorer.svg",
      "icon": "sheet",
      "cat": "protocol",
      "year": "2026",
      "title": {
        "zh": "AA2P Protocol Explorer 数字生命宪法浏览器",
        "en": "AA2P Protocol Explorer: Constitution of Digital Life"
      },
      "role": {
        "zh": "协议架构设计",
        "en": "Protocol architecture design"
      },
      "client": {
        "zh": "AFC 生态",
        "en": "AFC ecosystem"
      },
      "duration": {
        "zh": "持续迭代",
        "en": "Ongoing"
      },
      "summary": {
        "zh": "Avatar-to-Avatar Payments Protocol v1.0（RFC 001 PROPOSED，2026.06.18）以数字生命宪法组织四层架构与三大原则。人类稀缺六种能力：提问、创造、审美、判断、合作、愿景。认知主权用 PoUE 唯一实体证明、CIP 意识继承与 CDS 跨维度灵魂绑定破除私钥诅咒；反平庸暴政用 TDPO 时间延迟定价与 CPDF 认知纯度衰减防止认知洗钱；虚实同构用 PCMG 跨膜网关、多模态物理证明、ECE 情绪共识与罚没。四层为规范层、AFC 共识计算层（PoUE+PoRC、认知协处理器、TEE 加 ZK-ML、图存储）、灵魂与跨膜层、生态 SDK 层（TS/Python/Rust SDK、A2A 发现、MCP 工具）。",
        "en": "AA2P v1.0 (RFC 001 PROPOSED, 2026.06.18) organizes a constitution of digital life into four layers and three constitutional principles. Six capacities remain scarce: asking, creating, judging aesthetics, deciding, cooperating, envisioning. Cognitive sovereignty uses PoUE proof of unique entity, CIP consciousness inheritance and CDS cross-dimensional soulbinding to break the private-key curse. Anti-mediocracy uses TDPO time-delayed pricing and CPDF cognitive-purity decay to block cognitive laundering. Virtual-real isomorphism uses a PCMG cross-membrane gateway, multimodal physical proof, ECE emotional consensus and slashing. The layers are norms, AFC consensus and compute, soul and cross-membrane, and ecosystem and SDK."
      },
      "highlight": {
        "zh": "数字生命宪法：认知主权、反平庸、虚实同构。",
        "en": "A constitution for digital life: cognitive sovereignty, anti-mediocracy, virtual-real isomorphism."
      },
      "tags": [
        "AA2P",
        "RFC 001",
        "PoUE",
        "TDPO",
        "AFC Chain",
        "MCP"
      ],
      "link": {
        "label": {
          "zh": "访问站点",
          "en": "Visit site"
        },
        "url": "https://aa2p.xyz/"
      }
    },
    {
      "id": "nouma",
      "index": "17",
      "art": 1,
      "cover": "assets/works/nouma.svg",
      "icon": "doc",
      "cat": "architecture",
      "year": "2026",
      "title": {
        "zh": "nous402.xyz NOUMA 脉冲神经元群体与义务净额结算",
        "en": "nous402.xyz NOUMA: Spiking Neuron Swarm with Obligation Netting"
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
        "zh": "持续迭代",
        "en": "Ongoing"
      },
      "summary": {
        "zh": "一群模拟果蝇神经系统的自治 agent 漂在 Arc 市场上：每只果蝇由脉冲神经元决定买什么、向谁买，蜂群在 USDC 中净额结算彼此义务，全程没有语言模型参与。行为从脉冲神经元的发放中解码，而不是被预测；义务在上链前先互相抵消；付不起的果蝇自动停止消费，老果蝇被后代替代。站点实时展示 1800 个 agent、48 fold、基尼系数 0.172、种群 48 与 tick 91140。",
        "en": "A swarm of fruit-fly nervous systems drifts on the Arc market: each fly is an autonomous agent whose spiking neurons decide what to buy and from whom, and the swarm nets its obligations against one another in USDC, with no language model in the loop. Behavior is decoded from spiking neurons rather than predicted. Obligations are mutually cancelled before anything touches the chain; flies that cannot pay stop consuming, and older flies are replaced by offspring. Live site figures show 1800 agents, 48 fold, a Gini of 0.172, a population of 48 and tick 91140."
      },
      "highlight": {
        "zh": "没有语言模型，脉冲神经元直接结算义务。",
        "en": "No language model: spiking neurons settle obligations directly."
      },
      "tags": [
        "Spiking Neurons",
        "Swarm Agents",
        "Netting",
        "USDC",
        "Arc Market",
        "Agent Economy"
      ],
      "link": {
        "label": {
          "zh": "访问站点",
          "en": "Visit site"
        },
        "url": "https://nous402.xyz/#/"
      }
    },
    {
      "id": "piaoshu1001-column",
      "index": "18",
      "art": 2,
      "cover": "assets/works/piaoshu1001-column.svg",
      "icon": "doc",
      "cat": "thought",
      "year": "2026",
      "title": {
        "zh": "飘客行 · 一千零一篇",
        "en": "Piaoshu Columns · 1001 Essays"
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
        "zh": "1001 篇",
        "en": "1001 essays"
      },
      "summary": {
        "zh": "写作专栏，计划登载 1001 篇，按上卷「飘」、中卷「客」、下卷「行」编排。飘是离开既定坐标，客是作为旁观者进入世界，行是把判断落回行动——从解构到安顿再到实践。代码是向外构建秩序，写文章是向内安顿灵魂，两者合二为一，就是你。内容正在整理中，尚未发布；后期迁往 piaoshu1001.xyz。",
        "en": "A long-form writing column planned for 1001 essays, arranged in three volumes: Piao, Ke and Xing. Piao is leaving established coordinates; Ke is entering the world as an observer; Xing is bringing judgment back into action, a path from deconstruction to settlement and then to practice. Code builds order outward; writing settles the soul inward. The two, combined, are you. The essays are still being organized and not yet published; the column will later move to its own independent site at piaoshu1001.xyz."
      },
      "highlight": {
        "zh": "代码向外构建秩序，文字向内安顿灵魂。",
        "en": "Code builds order outward; words settle the soul inward."
      },
      "tags": [
        "Long-form Writing",
        "Web4.0",
        "Column",
        "1001 Essays",
        "Soul & Order"
      ],
      "link": {
        "label": {
          "zh": "访问专栏",
          "en": "Visit column"
        },
        "url": "https://piaoshu1001.xyz/"
      }
    },
    {
      "id": "works-library",
      "index": "19",
      "art": 3,
      "cover": "assets/works/library-column.svg",
      "icon": "doc",
      "cat": "thought",
      "year": "2026",
      "title": {
        "zh": "作品专栏 · 九部著述",
        "en": "Works Library · Nine Books"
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
        "zh": "九部",
        "en": "Nine books"
      },
      "summary": {
        "zh": "九部著述的目录总集：《Web4.0革命》（81 章）、《人类之后：星火与诗篇》、《金钱的脉搏》、《行为契约：通往人机共生之路》（三卷）、《Web4.0革命》第二版（六卷）、《Web4.0文明宣言：AI分身协议》（八卷加附录，已完稿）、《Web4.0：感知共振与个体神化》、Web5.0 价值观梳理，以及《Web5 商业与哲学白皮书 v2.0》。目录先行，正文分阶段补充。",
        "en": "A collected table of contents for nine books: Web4.0 Revolution (81 chapters), After Humanity: Sparks and Psalms, The Pulse of Money, Behavioral Contract (three volumes), Web4.0 Revolution second edition (six volumes), the Web4.0 Civilization Manifesto (eight volumes plus appendices, complete), Web4.0: Perceptual Resonance and the Divinization of the Individual, Web5.0 Values, and the Web5 Business and Philosophy Whitepaper v2.0. Contents come first; full text follows in stages."
      },
      "highlight": {
        "zh": "目录先行，正文随后。写作是把判断沉淀成可复核的结构。",
        "en": "Contents first, full text after. Writing is how judgment settles into auditable structure."
      },
      "tags": [
        "Web4.0",
        "Web5",
        "AI Eidolon Protocol",
        "Monograph",
        "Contents"
      ],
      "link": {
        "label": {
          "zh": "打开作品专栏",
          "en": "Open library"
        },
        "window": "library",
        "url": ""
      }
    }
  ]
};
