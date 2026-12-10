/* =====================================================================
   data/timeline.js — 可直接编辑的内容层
   用 .js 而不是 .json：这样双击 index.html（file://）也能读到数据，
   不需要起本地服务器。结构就是普通对象，改完刷新即可。
   ===================================================================== */
window.PIAOSHU_DATA = window.PIAOSHU_DATA || {};
window.PIAOSHU_DATA.timeline = {
  "meta": {
    "updated": "2026-12-04",
    "demo": false,
    "note": "飄叔25年全周期基建履历实录"
  },
  "columns": [
    {
      "key": "year",
      "label": {
        "zh": "年份",
        "en": "Year"
      }
    },
    {
      "key": "role",
      "label": {
        "zh": "角色 / 项目",
        "en": "Role / Project"
      }
    },
    {
      "key": "kind",
      "label": {
        "zh": "类型",
        "en": "Type"
      }
    },
    {
      "key": "output",
      "label": {
        "zh": "产出",
        "en": "Output"
      }
    },
    {
      "key": "status",
      "label": {
        "zh": "状态",
        "en": "Status"
      }
    }
  ],
  "rows": [
    {
      "year": "2003",
      "role": {
        "zh": "某省级IDC机房 · 建设与运维工程师",
        "en": "Provincial IDC · Infrastructure and Ops Engineer"
      },
      "kind": {
        "zh": "基建 / 运维",
        "en": "Infrastructure / Ops"
      },
      "output": {
        "zh": "自建IDC物理机房3个 · 机柜200+",
        "en": "3 self-built IDC facilities, 200 plus racks"
      },
      "status": "done"
    },
    {
      "year": "2005",
      "role": {
        "zh": "VPS集群运维负责人",
        "en": "VPS Cluster Operations Lead"
      },
      "kind": {
        "zh": "基建 / 运维",
        "en": "Infrastructure / Ops"
      },
      "output": {
        "zh": "VPS集群200+节点 · 7×24小时值守体系",
        "en": "200 plus node VPS cluster, 24 by 7 on-call system"
      },
      "status": "done"
    },
    {
      "year": "2008",
      "role": {
        "zh": "大型社交平台 · 后端架构负责人",
        "en": "Large Social Platform · Backend Architecture Lead"
      },
      "kind": {
        "zh": "产品架构",
        "en": "Product Architecture"
      },
      "output": {
        "zh": "主导搭建社交平台核心架构 · 支撑千万级注册用户",
        "en": "Led core architecture build, supported tens of millions of registered users"
      },
      "status": "done"
    },
    {
      "year": "2012",
      "role": {
        "zh": "大型社交平台 · 规模化扩容与分布式改造",
        "en": "Large Social Platform · Scale-out and Distributed Refactor"
      },
      "kind": {
        "zh": "基建 / 运维",
        "en": "Infrastructure / Ops"
      },
      "output": {
        "zh": "DAU突破千万级 · 分布式存储与缓存体系落地",
        "en": "DAU surpassed ten million, distributed storage and caching system shipped"
      },
      "status": "done"
    },
    {
      "year": "2015",
      "role": {
        "zh": "区块链底层架构 · PoW矿池与节点体系",
        "en": "Blockchain Core Architecture · PoW Mining Pool and Node System"
      },
      "kind": {
        "zh": "协议设计",
        "en": "Protocol Design"
      },
      "output": {
        "zh": "PoW矿池系统上线 · 全网节点部署50+",
        "en": "PoW mining pool system launched, 50 plus nodes deployed network-wide"
      },
      "status": "done"
    },
    {
      "year": "2019",
      "role": {
        "zh": "区块链底层架构 · PoS共识迁移项目",
        "en": "Blockchain Core Architecture · PoS Consensus Migration Project"
      },
      "kind": {
        "zh": "协议设计",
        "en": "Protocol Design"
      },
      "output": {
        "zh": "完成PoW到PoS认知迭代 · 主导两轮共识层重构",
        "en": "Completed the PoW to PoS cognitive iteration, led two rounds of consensus-layer refactoring"
      },
      "status": "done"
    },
    {
      "year": "2024",
      "role": {
        "zh": "answeb4.xyz / 0xsoul.xyz · 主权身份与解析层",
        "en": "answeb4.xyz / 0xsoul.xyz · Sovereign Identity and Resolution Layer"
      },
      "kind": {
        "zh": "协议设计",
        "en": "Protocol Design"
      },
      "output": {
        "zh": "主权身份协议主网上线 · 去中心化解析层跑通",
        "en": "Sovereign identity protocol mainnet launched, decentralized resolution layer operational"
      },
      "status": "done"
    },
    {
      "year": "2025",
      "role": {
        "zh": "流体民主制DAO治理理论体系",
        "en": "Fluid Democracy DAO Governance Theory"
      },
      "kind": {
        "zh": "理论研究",
        "en": "Theoretical Research"
      },
      "output": {
        "zh": "完成理论体系文稿 · 流体民主治理框架定稿",
        "en": "Theoretical framework completed, fluid democracy governance model finalized"
      },
      "status": "done"
    },
    {
      "year": "2025",
      "role": {
        "zh": "自动化量化交易系统",
        "en": "Automated Quantitative Trading System"
      },
      "kind": {
        "zh": "量化系统",
        "en": "Quant System"
      },
      "output": {
        "zh": "系统正式上线运行 · 多策略实盘部署",
        "en": "System officially launched, multi-strategy live deployment"
      },
      "status": "done"
    },
    {
      "year": "2026",
      "role": {
        "zh": "Flyx402.xyz · HTTP 402机器微支付清算网关",
        "en": "Flyx402.xyz · HTTP 402 Machine Micropayment Settlement Gateway"
      },
      "kind": {
        "zh": "协议设计",
        "en": "Protocol Design"
      },
      "output": {
        "zh": "402支付协议测试网运行 · 机器间清算通道打通",
        "en": "HTTP 402 payment protocol testnet running, machine-to-machine settlement channel established"
      },
      "status": "doing"
    },
    {
      "year": "2026",
      "role": {
        "zh": "Web5.blog · 去中心化劳动与智能体市场",
        "en": "Web5.blog · Decentralized Labor and Agent Marketplace"
      },
      "kind": {
        "zh": "产品架构",
        "en": "Product Architecture"
      },
      "output": {
        "zh": "智能体市场Beta开发中 · 四位一体协议矩阵整合",
        "en": "Agent marketplace in Beta development, four-in-one protocol matrix integration"
      },
      "status": "doing"
    },
    {
      "year": "2026",
      "role": {
        "zh": "PoRC共识机制研究",
        "en": "PoRC Consensus Mechanism Research"
      },
      "kind": {
        "zh": "理论研究",
        "en": "Theoretical Research"
      },
      "output": {
        "zh": "PoW/PoS之后的下一代认知共识方向探索",
        "en": "Exploring the next generation of cognitive consensus beyond PoW and PoS"
      },
      "status": "next"
    }
  ]
};
