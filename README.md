# GVI V6.1 — 寰创智研研究运营升级包

**品牌：** 寰创智研 / Huanchuang Venture Research  
**平台：** Global Financial & Venture Intelligence  
**市场研究范围：** 中国 / 美国 / 俄罗斯  
**界面语言：** 中文 / English / Русский  
**版本：** 6.1.0

GVI V6.1 在 V6 基础上增加四项已实现的研究运营能力：AI 多智能体研究团队、AI 文件阅读中心、金融数据质量中心、安全与运营监控。项目面向普通市场信息读者的早期原型；机构登录、真实授权行情和生产级机构租户隔离仍需后续开发。

## 本次升级内容

| 模块 | V6.1实现情况 | 使用条件 |
|---|---|---|
| AI 多智能体研究团队 | 4个专门角色并行研究，主编辑整合结果 | 部署后端并设置 `GEMINI_API_KEY` |
| AI 文件阅读中心 | PDF / TXT / Markdown，最大10MB | 部署后端并设置 `GEMINI_API_KEY` |
| 金融数据质量中心 | 宏观数据快照检查；浏览器本地及后端模式 | 本地模式无需AI；服务器检查需后端 |
| 安全与运营监控 | 公共状态端点、受保护管理员诊断、请求统计 | 后端部署；管理员诊断需服务端令牌 |
| 数据库迁移 | AI任务、文档元数据、数据质量与运营表 | PostgreSQL并手动运行迁移 |
| 自动化测试 | 12项纯单元测试 + 5项API smoke测试 + 项目结构检查 | Node.js 22+、Python 3.12+ |

## 文件与版本保留

- `archive/v3.1/`：保留之前交付的 V3.1 原始项目文件。
- `archive/v6.0/`：保留 V6.0 根项目文件快照，不含重复嵌套的历史归档。
- 根目录文件：V6.1当前网站和项目代码。
- `backend/db/migrations/002_v61_research_ops.sql`：新增数据库迁移；先运行001，再运行002。
- `docs/DEPLOY_SIMPLE_CHINESE_V61.md`：面向初学者的中文部署步骤。

## 一、先本地预览网站

1. 解压项目包。
2. 打开 `GVI_V6_1` 根目录。
3. 用 VS Code 或任意本地静态服务器预览。推荐：

```bash
python -m http.server 8000
```

4. 浏览器访问 `http://localhost:8000`。
5. 导航栏中的“V6.1工作台”包含四项新功能。未设置后端时，数据质量可在浏览器检查；AI团队、文档阅读和运营状态会明确提示后端未连接。

## 二、部署前端到 GitHub Pages

1. 建议先在 GitHub 创建新分支 `v6.1-preview`，不要直接覆盖目前稳定站点。
2. 上传本项目根目录中的所有文件和文件夹，而不是 ZIP 本身，也不要多套一层 `GVI_V6_1` 目录。
3. Windows 中需开启“查看 → 显示 → 隐藏的项目”，确保上传 `.github/`。
4. 根目录应直接包含 `index.html`、`styles.css`、`app.js`、`v61.js`、`config.js`、`data/`、`backend/`、`scripts/`、`.github/`。
5. Commit changes。GitHub Pages 的发布分支应选择该分支和 `/(root)`。
6. GitHub Actions 会运行结构检查和后端单元测试；宏观数据更新工作流仍保留。

**不要上传任何真实 `.env` 文件、API密钥、数据库密码、内部文件或敏感个人资料。** `.github` 文件夹是隐藏目录，但不是秘密目录。

## 三、启动 V6.1 后端

需要 Node.js 22 或更高版本。进入 `backend/`：

```bash
npm install
```

将 `.env.example` 复制为 `.env`，只在本机或部署平台的服务器端 Secret 中填写：

```text
GEMINI_API_KEY=你的服务端密钥
GEMINI_MODEL=gemini-2.5-flash
PORT=8080
ALLOWED_ORIGINS=http://localhost:8000,https://你的用户名.github.io
```

然后启动：

```bash
npm start
```

健康检查：`http://localhost:8080/api/health`  
公开运营状态：`http://localhost:8080/api/ops/status`

前端 `config.js` 只填写后端公开HTTPS地址，不得放API密钥：

```js
window.GVI_CONFIG = {
  apiBaseUrl: "https://你的Cloud-Run服务地址"
};
```

如果后端未部署或没有配置Gemini密钥，AI功能会返回明确提示；不会切换成假数据冒充真实AI。

## 四、V6.1 API清单

| API | 方法 | 功能 | 说明 |
|---|---|---|---|
| `/api/health` | GET | 健康检查 | 返回AI/数据库是否配置，不暴露密钥 |
| `/api/ops/status` | GET | 公共运行状态 | 仅公开基本状态和统计 |
| `/api/ops/admin` | GET | 管理员诊断 | 需要 `X-GVI-Admin-Token`，不可放在浏览器 |
| `/api/research` | POST | 单助手联网研究 | 继承V6功能 |
| `/api/agents/research` | POST | 多智能体研究 | 4个研究角色 + 综合编辑 |
| `/api/documents/analyze` | POST | 文件分析 | multipart字段 `document`，PDF/TXT/MD，≤10MB |
| `/api/quality/check` | POST | 数据质量检查 | JSON字段 `snapshot` |

AI团队调用会使用多个模型请求，可能产生费用，并有IP速率限制：一般研究8次/分钟、团队研究2次/10分钟、文档分析3次/5分钟、质量检查20次/分钟。正式开放前应增加用户身份、配额和预算保护。

## 五、文件阅读隐私边界

- 目前支持 PDF、TXT、Markdown，单文件上限10MB。
- 文件在GVI API服务器内存中临时处理，不写入GVI文件存储。
- PDF内容会发送到部署者配置的 Gemini API 进行分析，因此还受该AI服务提供方的数据处理条款、账户设置和适用地区政策约束。
- 如果启用PostgreSQL，GVI只记录文件SHA-256、MIME类型、大小、语言、模型和状态，不存储原文件正文或AI分析全文。
- 不要上传身份证件、账户信息、密码、客户机密、未授权的内部报告或其他敏感材料。

## 六、PostgreSQL数据库迁移

先创建PostgreSQL数据库，然后依次运行：

```bash
psql "$DATABASE_URL" -f backend/db/migrations/001_initial_schema.sql
psql "$DATABASE_URL" -f backend/db/migrations/002_v61_research_ops.sql
```

也可使用数据库管理工具逐份执行SQL。不要把数据库密码提交到GitHub。

V6.1新增的表只保存研究任务摘要元数据、文档哈希、数据质量结果摘要和API运营计数，不保存原始上传文件。数据库迁移不会自动创建云数据库；`DATABASE_URL` 未设置时，后端仍可在无数据库模式运行。

## 七、部署到 Cloud Run

参考 `backend/DEPLOY_CLOUD_RUN.md`。生产部署建议：

- 使用 Secret Manager 保存 `GEMINI_API_KEY`、`DATABASE_URL`、`GVI_ADMIN_TOKEN`。
- 将 `ALLOWED_ORIGINS` 设置为你真实网站的精确HTTPS来源。
- 在 Cloud Run 代理环境设置 `TRUST_PROXY=true`。
- 数据库启用TLS、备份和最小权限账号。
- 先采用私有或受控测试环境，不要将未验证AI接口无保护地开放给公众。
- Cloud Run、Gemini和PostgreSQL可能产生费用；上线前核实预算和使用限制。

## 八、运行测试

项目结构和文件检查：

```bash
python scripts/validate_v61.py
```

后端语法：

```bash
cd backend
npm run check
```

后端单元测试：

```bash
npm test
```

目前包含12项离线纯单元测试及5项API smoke测试，覆盖数据质量检查、文件格式/大小校验和研究Agent配置。API smoke测试需要先完成 `npm install`；它们不等于真实Gemini、PostgreSQL、Cloud Run或授权行情接口的集成测试。

## 仍未完成的生产功能

- 正式用户登录、邮箱验证、RBAC强制执行及机构租户隔离。
- 真实股票行情供应商、新闻供应商及经济日历授权。
- 用户配额、账单、机构订阅和正式运营客服。
- 管理员Web控制台的身份认证集成。当前管理员诊断仅提供服务端令牌保护的API。
- 大型PDF OCR、批量文档库、文档删除工作流和企业级保留策略。

GVI V6.1 是金融信息与研究工具原型，不是持牌金融机构。它不提供个性化投资建议、基金募集、资产管理、交易执行或收益承诺。所有AI研究内容在发布前必须由人核查。
