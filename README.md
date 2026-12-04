# GVI V6 — 寰创智研综合金融科技平台（项目起始包）

**品牌：** 寰创智研 / Huanchuang Venture Research  
**平台：** Global Financial & Venture Intelligence  
**覆盖市场：** 中国、中国以外市场中的美国及俄罗斯信息研究（CN / US / RU）  
**语言：** 中文、English、Русский

GVI V6 将公开市场信息、宏观经济、上市公司、科技初创企业、AI研究、研究报告和机构工作空间的规划整合为一个项目包。

## 先读这段版本说明

- `archive/v3.1/` 保留此前实际交付的 V3.1 文件。
- V4 和 V5 在此前对话中是产品规划和功能路线图，并没有分别交付过独立源代码包或数据集。因此本包将其规划的功能范围、数据模型、接口脚手架和文档纳入V6；不会声称合并了不存在的V4/V5文件或专有数据库。
- V6 是可继续开发的起始项目，不是已完成商业部署的完整金融终端。真实股票行情、许可新闻、经济日历、正式用户认证、机构隔离、计费与完整权限执行需要单独配置及测试。

## 项目结构

```text
GVI_V6/
├── index.html / styles.css / app.js / config.js / favicon.svg
├── data/                       # 数据快照、来源目录、演示资料和空数据合同
├── scripts/update_data.py      # 世界银行宏观数据更新脚本
├── .github/workflows/          # 定时宏观数据更新
├── backend/                    # Node.js + Gemini API 起始后端
│   ├── server.js
│   ├── Dockerfile
│   ├── openapi.yaml
│   └── db/                     # PostgreSQL初始schema与seed
├── modules/v4/                 # V4功能清单
├── modules/v5/                 # V5功能清单
├── modules/v6/                 # V6整合清单
├── docs/                       # 安装、数据字典、AI设计、生产就绪清单
└── archive/v3.1/               # V3.1原始项目归档
```

## 现在可以直接使用的部分

- 深蓝色响应式网站前端，支持中英俄三语
- 全球市场页面（不显示虚构股票报价）
- 世界银行三国年度GDP增长率、CPI通胀率、失业率数据快照展示
- 历史趋势图、CSV导出、来源和抓取状态说明
- 全球经济日历、新闻、公司、创业企业、研究报告、机构空间的页面和数据合同
- GitHub Actions定期检查世界银行宏观指标
- AI研究助手的前端入口和服务器端API起始实现
- PostgreSQL初始数据模型、OpenAPI接口说明和版本功能清单

## 需要后续配置或开发

- Gemini AI：部署 `backend/`，服务器端设置 `GEMINI_API_KEY`，前端 `config.js` 设置后端HTTPS地址。
- FRED：可选设置GitHub Secret `FRED_API_KEY`。
- 股票行情：选择供应商并取得每个市场的展示、缓存与再分发权利后，开发行情适配器。
- 新闻/经济日历：接入官方或获授权的数据源。
- 机构功能：部署数据库、登录认证、RBAC、租户隔离、备份、日志和安全测试。

## 推荐起步顺序

1. 先双击 `index.html` 在电脑上预览。
2. 阅读 `docs/DEPLOY_SIMPLE_CHINESE.md`，在GitHub新分支或独立仓库测试。
3. 运行 `python scripts/validate_project.py` 检查文件结构。
4. 手动运行GitHub Actions中的 `Update GVI public macro data`。
5. 独立部署AI后端并测试 `/api/health` 与 `/api/research`。
6. 在获得数据许可和完成安全、法律审查后，再开启真实数据及机构功能。

## 本地预览

静态页面可以直接打开 `index.html`。推荐使用本地HTTP服务器以确保Fetch读取JSON文件：

```bash
python -m http.server 8000
```

然后浏览器打开 `http://localhost:8000`。

## 校验

```bash
python scripts/validate_project.py
python -m py_compile scripts/update_data.py
node --check backend/server.js
```

## 重要边界

GVI V6 是金融信息与研究工具原型，不是持牌金融机构。它不提供个性化投资建议、资产管理、基金募集或交易执行。示例公司、创业项目和报告模板均为演示内容，不是真实研究成果。所有AI研究草稿都必须由人核实来源、日期、数据口径、使用权和结论后才能发布。
