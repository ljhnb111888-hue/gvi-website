# GVI 寰创智研官网 V3.1（GitHub Pages 版）

这是 GVI V3 的完善版，保留原来的品牌和三语网站，增加宏观历史趋势图、CSV 导出、FRED 指标卡、数据状态标记、移动导航和更清晰的数据来源说明。

## 文件结构

- `index.html`：网站页面
- `styles.css`：深蓝色金融研究平台样式
- `app.js`：中文 / English / Русский、数据展示、历史趋势图和 CSV 导出
- `favicon.svg`：网站图标
- `data/market-data.json`：公开宏观数据快照
- `scripts/update_data.py`：从世界银行 API 更新三国年度指标；可选读取 FRED
- `.github/workflows/update-data.yml`：每天定时运行，也支持手动运行
- `.nojekyll`：GitHub Pages 静态文件标记

## 一、更新你现有的 GitHub 网站

1. 下载并解压 `GVI_Huanchuang_website_v3_1_GitHub_ready.zip`。
2. 打开解压出来的 `GVI_Huanchuang_website_v3_1` 文件夹。
3. 进入你现有的 GitHub 仓库主页。
4. 选择 `Add file → Upload files`。
5. 上传解压文件夹里面的所有文件和文件夹，不要上传 ZIP 本身，也不要多套一层文件夹。
6. 如果系统询问是否更新同名文件，确认更新；如果网页端不允许直接替换同名文件，先打开同名文件使用编辑功能，或使用 GitHub Desktop 上传整个文件夹。
7. 确认以下路径在仓库根目录：
   - `index.html`
   - `styles.css`
   - `app.js`
   - `favicon.svg`
   - `data/market-data.json`
   - `scripts/update_data.py`
   - `.github/workflows/update-data.yml`
8. 点击 `Commit changes` 保存。原来的 Pages 设置一般不需要重做。

**重要：** `.github` 是隐藏文件夹。Windows 文件资源管理器需要打开“查看 → 显示 → 隐藏的项目”，否则你可能看不到它。自动更新工作流缺少这个文件夹就不会运行。

## 二、开启宏观数据自动更新

1. 在 GitHub 仓库上方打开 `Actions`。
2. 如有提示，先启用 GitHub Actions。
3. 选择 `Update GVI public macro data`。
4. 点击 `Run workflow`，再确认运行。
5. 等待工作流结束，打开 `data/market-data.json` 检查是否有数据。
6. 工作流默认每天 UTC 02:17 自动检查一次。GitHub 定时任务可能延迟；宏观指标的实际更新频率取决于原始发布机构，并非每天都会出现新观测值。

如果工作流无法提交数据：打开 `Settings → Actions → General → Workflow permissions`，将工作流权限设为 `Read and write permissions`，保存后重试。

## 三、数据源与数据含义

### World Bank Indicators API（默认启用）

无需 API Key，脚本读取中国、美国和俄罗斯的年度数据：

- GDP 增长率：`NY.GDP.MKTP.KD.ZG`
- CPI 通胀率：`FP.CPI.TOTL.ZG`
- 失业率：`SL.UEM.TOTL.ZS`

脚本保留最近最多 12 个有效年度观测值，用于网站历史趋势图。观测年份显示在每项指标旁边。指标可能缺失、滞后或被修订。

### FRED API（可选）

如果需要美国较高频率的数据，可申请 FRED API Key，然后在仓库中打开：

`Settings → Secrets and variables → Actions → New repository secret`

- Name：`FRED_API_KEY`
- Secret：FRED 发放的 API Key

不要把密钥写入 `index.html`、`app.js`、JSON 文件或公开仓库。当前脚本读取：

- `DFF`：联邦基金有效利率（%）
- `CPIAUCSL`：消费者价格指数（指数，不是百分比）
- `UNRATE`：失业率（%）

不同 FRED 数据系列可能有独立来源和使用条款，商业展示前必须核实。

## 四、股票行情现状

本版本**没有接入实时或延迟股票行情**。股票市场板块仅提供市场基准、说明和官方信息入口，不生成虚构价格。

接入前必须确认数据供应商对中国、美国和俄罗斯市场的覆盖、延迟等级、交易所许可、网页公开展示权与再分发权。API Key 应放在服务器或 GitHub Secrets，不得写入前端 JavaScript。

## 五、GitHub Pages

如果现有网站通过分支发布，检查：

`Settings → Pages → Deploy from a branch → main → /(root)`

提交文件后 Pages 通常会自动重新发布。数据更新工作流只负责更新 JSON，不负责修改 Pages 的发布来源。

## 六、V3.1 新增功能

- 三语言切换：中文、英文、俄语
- 宏观指标卡片：三个国家、三类指标
- 历史趋势图：选择国家和宏观指标
- CSV 导出：将有数据的指标导出到本地
- FRED 面板：配置密钥后显示美国高频指标
- 数据状态：区分已获取、沿用旧数据和缺失
- 移动端导航、键盘焦点样式和减少动态效果适配

## 七、使用边界

此网站是金融信息和教育研究原型，不是持牌金融机构，不提供个性化投资建议、证券交易、资产管理或募资服务。数据仅用于信息展示，可能延迟、缺失或修订。跨境经营、数据使用和金融相关业务应在开展前完成适用法律审查。
