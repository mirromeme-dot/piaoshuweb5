/* =====================================================================
   data/now.js — 可直接编辑的内容层
   用 .js 而不是 .json：这样双击 index.html（file://）也能读到数据，
   不需要起本地服务器。结构就是普通对象，改完刷新即可。
   ===================================================================== */
window.PIAOSHU_DATA = window.PIAOSHU_DATA || {};
window.PIAOSHU_DATA.now = {
  "meta": {
    "updated": "2026-12-04",
    "demo": false,
    "note": "飄叔手动维护的真实状态快照，未接任何自动化API。"
  },
  "state": {
    "status": {
      "zh": "在线 · 协议迭代中",
      "en": "ONLINE · PROTOCOL ITERATING"
    },
    "statusEn": "ONLINE",
    "location": {
      "zh": "中国 · 远程 · 主权节点常驻",
      "en": "China · Remote · Sovereign node resident"
    },
    "focus": {
      "zh": "Flyx402.xyz 微支付清算层压力测试",
      "en": "Flyx402.xyz micropayment settlement layer stress testing"
    },
    "learning": {
      "zh": "Arc 链智能合约形式化验证、PoRC 共识数学证明",
      "en": "Formal verification of Arc chain smart contracts, PoRC consensus mathematical proofs"
    },
    "next": {
      "zh": "0xsoul.xyz 主权身份解析层容器化部署",
      "en": "Containerized deployment of the 0xsoul.xyz sovereign identity resolution layer"
    },
    "slots": {
      "zh": "协议对接 · 按需评估，强类型架构优先",
      "en": "Protocol integration · evaluated on request, strong-typed architecture preferred"
    },
    "updatedLabel": {
      "zh": "2026-12-04 手动更新",
      "en": "Updated 2026-12-04 by hand"
    }
  },
  "weekly": {
    "label": {
      "zh": "最近 5 周投入（小时）",
      "en": "Hours, last 5 weeks"
    },
    "unit": "h",
    "bars": [
      {
        "label": "W1",
        "value": 42
      },
      {
        "label": "W2",
        "value": 51
      },
      {
        "label": "W3",
        "value": 37
      },
      {
        "label": "W4",
        "value": 55
      },
      {
        "label": "W5",
        "value": 46
      }
    ]
  }
};
