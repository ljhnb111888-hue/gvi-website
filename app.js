(() => {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const state = { lang: 'zh', snapshot: null, companies: [], startups: [] };
  const dict = {
    zh: {
      skip:'跳转到主要内容',topNotice:'GVI V6.1 综合金融科技平台预览 · 演示数据与已连接来源明确区分',methodLink:'数据与方法',navMarkets:'全球市场',navEconomy:'全球经济',navCalendar:'经济日历',navCompanies:'上市公司',navStartups:'创业企业',navNews:'金融新闻',navResearch:'AI研究',navReports:'研究报告',navWorkspace:'机构空间',contact:'联系 GVI',
      heroKicker:'GLOBAL FINANCIAL & VENTURE INTELLIGENCE',heroTitle:'理解全球市场。<em>研究经济与创新。</em>',heroDesc:'连接中国、美国与俄罗斯的公开市场信息、宏观经济数据、上市公司披露与科技创业生态。让每项研究都有来源、有时间、有边界。',startResearch:'进入 AI 研究中心',exploreData:'探索全球数据',heroFoot:'研究与信息工具 · 非交易平台 · 不提供个性化投资建议',preview:'V6.1 预览',focusMarkets:'重点市场',modules:'业务模块',languages:'研究语言',platformScope:'平台范围',tickerNote:'公开信息优先 · 数据授权优先',
      marketKicker:'GLOBAL MARKET MONITOR',marketTitle:'三大市场，<em>统一研究入口。</em>',marketIntro:'目前提供市场基准与官方数据入口。未接入授权行情的项目明确标注，不展示虚构价格。',quotePending:'行情待授权接入',china:'中国市场',usa:'美国市场',russia:'俄罗斯市场',noQuote:'暂无授权行情',priceStatus:'价格状态',notConnected:'未连接',marketDisclosure:'股票行情展示、缓存和再分发可能需要交易所或供应商授权。接入前须确认市场覆盖、延迟等级和公开网站使用权。',demoCompanyName:'示例科技公司',demoCompanyDesc:'演示企业资料 · 不是真实公司',
      macroKicker:'GLOBAL MACRO INTELLIGENCE',macroTitle:'宏观数据，<em>解释经济变化。</em>',macroIntro:'世界银行公开年度指标自动更新。每条观测显示统计年份；抓取时间不代表数据发布时间。',worldBank:'来源：世界银行 Indicators API',checkedAt:'检查时间',reload:'重新读取',downloadCsv:'导出 CSV',historyTrend:'历史趋势',compareMacro:'宏观指标对比',chartSource:'数据：世界银行公开年度指标',chartCaveat:'年度数据，可能延迟或修订',chartHint:'获取数据后显示历史趋势。',macroLoading:'正在读取经济指标…',macroUnavailable:'暂时无法读取数据。保留之前的快照或稍后重试。',sourceLoaded:'已读取部分或全部数据',sourceStale:'部分数据沿用旧快照或缺失',sourceNone:'尚无数据快照',gdp:'GDP 增长率',inflation:'CPI 通胀率',unemployment:'失业率',
      calendarKicker:'ECONOMIC CALENDAR',calendarTitle:'关注重要的<em>数据发布时间。</em>',calendarIntro:'本模块预留官方日历数据接口。未接入可靠来源前不显示虚构事件或预期值。',calendarEmpty:'经济日历数据源待连接',calendarEmptyDesc:'未来展示事件名称、国家、计划发布时间、实际值、前值、来源和时区。',connectorPlaceholder:'接口预留',newsKicker:'FINANCIAL NEWS INTELLIGENCE',newsTitle:'市场动态，<em>来源清晰。</em>',newsIntro:'新闻模块预留RSS或授权新闻API接口。转载、摘要和翻译须遵守来源许可和版权要求。',newsEmpty:'尚未连接新闻数据源',newsEmptyDesc:'接入后显示标题、来源、发布时间、事件日期、摘要和原文链接。',
      companyKicker:'COMPANY INTELLIGENCE',companyTitle:'理解企业，<em>不只看代码。</em>',companyIntro:'从官方申报文件、年度报告和企业披露出发。示例卡片仅用于展示界面结构。',startupKicker:'STARTUP INTELLIGENCE',startupTitle:'追踪科技创新，<em>研究创业生态。</em>',startupIntro:'全球创业企业数据库的起步结构，后续可接入经授权的企业和融资数据。',startupSearch:'搜索示例企业或行业',allSectors:'全部行业',demoOnly:'演示数据将在此显示，非真实企业资料。',
      aiKicker:'GVI AI RESEARCH DESK',aiTitle:'从一个问题，<em>开始一项研究。</em>',aiIntro:'接入服务器端 Gemini 与联网检索后，可帮助整理公开资料、分析宏观和企业信息，并生成带来源的研究初稿。',aiFeature1:'支持中文、英文、俄语研究问题',aiFeature2:'区分事实、推断和未知信息',aiFeature3:'保留来源链接与资料日期',aiFeature4:'重要内容需人工审核后发布',aiDemo:'演示界面',researchQuestion:'输入研究问题',researchPlaceholder:'例如：比较中美俄工业机器人产业的发展趋势，并列出可核实来源。',noAdvice:'不提供个性化投资建议或交易信号',runResearch:'开始研究',aiNotConnected:'AI 后端尚未连接。配置服务器后，此处显示研究结果和引用来源。',aiWorking:'正在处理研究问题…',aiFailed:'研究请求失败，请稍后重试或检查后端配置。',aiConfigured:'AI 后端已连接',
      reportsKicker:'RESEARCH LIBRARY',reportsTitle:'研究报告，<em>沉淀长期价值。</em>',reportsIntro:'正式报告应包含研究日期、数据口径、来源清单和风险说明。以下是报告类型入口。',report1:'全球宏观经济观察',report1d:'GDP、通胀、利率、贸易与经济周期。',report2:'上市公司研究',report2d:'财务表现、业务结构、竞争环境与风险。',report3:'全球科技创业生态',report3d:'技术趋势、初创企业、融资披露与商业模式。',template:'报告模板',
      workspaceKicker:'INSTITUTIONAL WORKSPACE',workspaceTitle:'为研究团队，<em>建立工作空间。</em>',workspaceIntro:'V6预留机构组织、角色权限、研究项目、协作记录和审计日志。正式账号、数据隔离和机构功能需要连接后端后启用。',ws1:'个人研究档案',ws1d:'收藏公司、关注指标、保存研究问题。',ws2:'机构团队空间',ws2d:'组织、成员、角色和项目协作。',ws3:'审核与审计',ws3d:'报告审核、变更记录和访问日志。',
      methodKicker:'METHODOLOGY & DATA GOVERNANCE',methodTitle:'可信研究，<em>从透明开始。</em>',methodIntro:'数据来源、权限和质量与图表同样重要。GVI不把抓取时间混同于数据发布时间，也不把演示资料混作真实信息。',m1:'来源优先',m1d:'优先使用政府、央行、交易所、监管机构和公司正式披露。',m2:'时间口径',m2d:'分别记录统计期间、发布日期和系统抓取时间。',m3:'授权管理',m3d:'核实数据展示、缓存、翻译、衍生和再分发许可。',m4:'人工审核',m4d:'AI生成的研究内容须核验来源、计算和结论。',disclaimer:'GVI V6 是金融信息与研究工具项目原型，不是持牌金融机构，不提供个性化投资建议、基金募集、资产管理或交易执行。数据可能延迟、缺失或修订。',contactKicker:'CONTACT & PARTNERSHIPS',contactTitle:'与 GVI 探索研究合作。',contactDesc:'机构研究、数据合作与产品建议。',contactEmail:'联系研究团队',footerLine:'© GVI · 全球金融与创业研究平台 V6.1 预览',footerMethod:'数据方法与免责声明',
      countries:{CHN:'中国',USA:'美国',RUS:'俄罗斯'},status:{loaded:'已更新',stale:'沿用旧数据',missing:'暂无观测',not_configured:'未配置',partial:'部分可用',failed_using_previous_snapshot:'更新失败，沿用旧快照',stale_or_empty:'数据不完整'}
    },
    en: {
      skip:'Skip to content',topNotice:'GVI V6.1 integrated fintech platform preview · Demo data is separated from connected sources',methodLink:'Data & methodology',navMarkets:'Markets',navEconomy:'Economy',navCalendar:'Calendar',navCompanies:'Companies',navStartups:'Startups',navNews:'News',navResearch:'AI Research',navReports:'Reports',navWorkspace:'Workspace',contact:'Contact GVI',
      heroKicker:'GLOBAL FINANCIAL & VENTURE INTELLIGENCE',heroTitle:'Understand global markets.<em>Research economies and innovation.</em>',heroDesc:'Connecting public market information, macroeconomic indicators, company disclosures and technology startup ecosystems across China, the United States and Russia. Every research item should have a source, date and clear scope.',startResearch:'Open AI Research Desk',exploreData:'Explore global data',heroFoot:'Research and information tools · Not a trading platform · No personalized investment advice',preview:'V6.1 PREVIEW',focusMarkets:'Focus markets',modules:'Modules',languages:'Languages',platformScope:'Platform scope',tickerNote:'Public sources first · Data rights matter',
      marketKicker:'GLOBAL MARKET MONITOR',marketTitle:'Three markets, <em>one research gateway.</em>',marketIntro:'Market benchmarks and official links are provided. Quotes that lack licensed feeds are clearly marked; no prices are fabricated.',quotePending:'Quote feed pending',china:'China market',usa:'United States market',russia:'Russia market',noQuote:'No licensed quote feed',priceStatus:'Quote status',notConnected:'Not connected',marketDisclosure:'Displaying, caching or redistributing market data may require exchange or vendor permission. Confirm coverage, delay tier and public-display rights before integration.',demoCompanyName:'Sample Technology Inc.',demoCompanyDesc:'Demo company record · Not a real company',
      macroKicker:'GLOBAL MACRO INTELLIGENCE',macroTitle:'Macroeconomic data, <em>explaining change.</em>',macroIntro:'Public annual World Bank indicators are refreshed automatically. Each observation shows its period; fetch time is not the publication date.',worldBank:'Source: World Bank Indicators API',checkedAt:'Checked',reload:'Reload',downloadCsv:'Export CSV',historyTrend:'Historical trend',compareMacro:'Macro indicator comparison',chartSource:'Source: public annual World Bank indicators',chartCaveat:'Annual data; may be delayed or revised',chartHint:'Historical trends appear when observations are available.',macroLoading:'Loading economic indicators…',macroUnavailable:'Data is temporarily unavailable. The previous snapshot is retained where possible; try again later.',sourceLoaded:'Some or all data loaded',sourceStale:'Some data is stale or missing',sourceNone:'No data snapshot yet',gdp:'GDP growth',inflation:'CPI inflation',unemployment:'Unemployment',
      calendarKicker:'ECONOMIC CALENDAR',calendarTitle:'Track important <em>data-release dates.</em>',calendarIntro:'The official calendar connector is reserved. No events or consensus estimates are fabricated before a reliable source is connected.',calendarEmpty:'Economic calendar source not connected',calendarEmptyDesc:'Planned fields: event, country, scheduled time, actual, previous, source and time zone.',connectorPlaceholder:'Connector reserved',newsKicker:'FINANCIAL NEWS INTELLIGENCE',newsTitle:'Market developments, <em>clearly sourced.</em>',newsIntro:'The news module reserves RSS or licensed news API connectors. Republishing, summarizing and translating must respect source licenses and copyright.',newsEmpty:'News source not connected',newsEmptyDesc:'When connected: headline, publisher, publication time, event date, summary and original link.',
      companyKicker:'COMPANY INTELLIGENCE',companyTitle:'Understand companies, <em>beyond the ticker.</em>',companyIntro:'Start with official filings, annual reports and company disclosures. Sample cards only demonstrate the interface structure.',startupKicker:'STARTUP INTELLIGENCE',startupTitle:'Track technology, <em>study startup ecosystems.</em>',startupIntro:'The initial structure for a global startup database; licensed company and funding data can be connected later.',startupSearch:'Search demo companies or sectors',allSectors:'All sectors',demoOnly:'Demo records appear here; they are not real company profiles.',
      aiKicker:'GVI AI RESEARCH DESK',aiTitle:'Start a research project <em>with one question.</em>',aiIntro:'Once server-side Gemini and grounded search are connected, the assistant can organize public sources, analyze macro/company information and draft cited research.',aiFeature1:'Research prompts in Chinese, English and Russian',aiFeature2:'Separate facts, inferences and unknowns',aiFeature3:'Keep source URLs and publication dates',aiFeature4:'Human review before important content is published',aiDemo:'Demo interface',researchQuestion:'Enter a research question',researchPlaceholder:'Example: Compare industrial robotics trends in China, the US and Russia, with verifiable sources.',noAdvice:'No personalized investment advice or trading signals',runResearch:'Start research',aiNotConnected:'AI backend is not connected yet. Research results and citations will appear here after server configuration.',aiWorking:'Processing your research question…',aiFailed:'The research request failed. Check backend configuration and try again.',aiConfigured:'AI backend connected',
      reportsKicker:'RESEARCH LIBRARY',reportsTitle:'Research reports, <em>building lasting knowledge.</em>',reportsIntro:'Published reports should include research date, data definitions, sources and limitations. These are report categories.',report1:'Global macro outlook',report1d:'GDP, inflation, rates, trade and economic cycles.',report2:'Listed company research',report2d:'Financial performance, business mix, competition and risk.',report3:'Global technology startup ecosystem',report3d:'Technology trends, startups, funding disclosures and business models.',template:'Report template',
      workspaceKicker:'INSTITUTIONAL WORKSPACE',workspaceTitle:'A workspace <em>for research teams.</em>',workspaceIntro:'V6 reserves organization, role-based access, projects, collaboration records and audit logs. Production accounts, tenant isolation and institutional features require a connected backend.',ws1:'Personal research library',ws1d:'Save companies, indicators and research questions.',ws2:'Institutional workspace',ws2d:'Organizations, members, roles and project collaboration.',ws3:'Review and audit',ws3d:'Report review, change history and access logs.',
      methodKicker:'METHODOLOGY & DATA GOVERNANCE',methodTitle:'Trusted research <em>starts with transparency.</em>',methodIntro:'Sources, rights and data quality matter as much as charts. GVI distinguishes observation periods, publication dates and fetch times, and never presents demo records as real.',m1:'Source first',m1d:'Prefer government, central bank, exchange, regulator and company disclosures.',m2:'Date definitions',m2d:'Record observation period, publication date and retrieval time separately.',m3:'Rights management',m3d:'Verify rights for display, caching, translation, derivatives and redistribution.',m4:'Human review',m4d:'Verify sources, calculations and conclusions in AI-generated research.',disclaimer:'GVI V6 is a prototype for financial information and research tools, not a licensed financial institution. It does not provide personalized investment advice, fund solicitation, asset management or trade execution. Data may be delayed, missing or revised.',contactKicker:'CONTACT & PARTNERSHIPS',contactTitle:'Explore research partnerships with GVI.',contactDesc:'Institutional research, data partnerships and product feedback.',contactEmail:'Contact research team',footerLine:'© GVI · Global financial and venture research V6.1 preview',footerMethod:'Methodology & disclaimer',
      countries:{CHN:'China',USA:'United States',RUS:'Russia'},status:{loaded:'Updated',stale:'Stale snapshot',missing:'No observation',not_configured:'Not configured',partial:'Partially available',failed_using_previous_snapshot:'Update failed; using previous snapshot',stale_or_empty:'Incomplete data'}
    },
    ru: {
      skip:'Перейти к содержимому',topNotice:'Предварительная версия GVI V6.1 · Демоданные отделены от подключённых источников',methodLink:'Данные и методология',navMarkets:'Рынки',navEconomy:'Экономика',navCalendar:'Календарь',navCompanies:'Компании',navStartups:'Стартапы',navNews:'Новости',navResearch:'ИИ-исследования',navReports:'Отчёты',navWorkspace:'Рабочее пространство',contact:'Связаться с GVI',
      heroKicker:'GLOBAL FINANCIAL & VENTURE INTELLIGENCE',heroTitle:'Понимать мировые рынки.<em>Исследовать экономику и инновации.</em>',heroDesc:'Открытая рыночная информация, макроэкономические показатели, раскрытия компаний и технологические стартапы Китая, США и России. Для каждого исследования указываются источник, дата и ограничения.',startResearch:'Открыть AI Research Desk',exploreData:'Изучить мировые данные',heroFoot:'Исследовательские инструменты · Не торговая платформа · Без персональных инвестиционных рекомендаций',preview:'ПРЕДПРОСМОТР V6.1',focusMarkets:'Основные рынки',modules:'Модули',languages:'Языки',platformScope:'Область платформы',tickerNote:'Открытые источники · Соблюдение прав на данные',
      marketKicker:'GLOBAL MARKET MONITOR',marketTitle:'Три рынка, <em>единый исследовательский портал.</em>',marketIntro:'Показаны ориентиры рынков и официальные ссылки. Котировки без лицензированного источника отмечены; вымышленные цены не отображаются.',quotePending:'Ожидается источник котировок',china:'Рынок Китая',usa:'Рынок США',russia:'Рынок России',noQuote:'Нет лицензированных котировок',priceStatus:'Статус котировок',notConnected:'Не подключено',marketDisclosure:'Показ, кэширование и распространение биржевых данных могут требовать разрешения биржи или поставщика. До подключения проверьте охват, задержку и права на публичный показ.',demoCompanyName:'Пример технологической компании',demoCompanyDesc:'Демонстрационная запись · Не реальная компания',
      macroKicker:'GLOBAL MACRO INTELLIGENCE',macroTitle:'Макроданные, <em>объясняющие изменения.</em>',macroIntro:'Публичные годовые показатели Всемирного банка обновляются автоматически. Для каждого наблюдения указан период; время загрузки не является датой публикации.',worldBank:'Источник: API показателей Всемирного банка',checkedAt:'Проверено',reload:'Обновить',downloadCsv:'Экспорт CSV',historyTrend:'Историческая динамика',compareMacro:'Сравнение макропоказателей',chartSource:'Источник: открытые годовые показатели Всемирного банка',chartCaveat:'Годовые данные могут запаздывать или пересматриваться',chartHint:'Историческая динамика появится при наличии наблюдений.',macroLoading:'Загрузка экономических показателей…',macroUnavailable:'Данные временно недоступны. По возможности сохранён предыдущий снимок; попробуйте позже.',sourceLoaded:'Данные загружены полностью или частично',sourceStale:'Часть данных устарела или отсутствует',sourceNone:'Снимок данных пока отсутствует',gdp:'Рост ВВП',inflation:'Инфляция CPI',unemployment:'Безработица',
      calendarKicker:'ECONOMIC CALENDAR',calendarTitle:'Следите за важными <em>датами публикации данных.</em>',calendarIntro:'Подключение официального календаря предусмотрено. До подключения надёжного источника события и прогнозы не создаются.',calendarEmpty:'Источник экономического календаря не подключён',calendarEmptyDesc:'Планируемые поля: событие, страна, время, фактическое и предыдущее значения, источник и часовой пояс.',connectorPlaceholder:'Подключение предусмотрено',newsKicker:'FINANCIAL NEWS INTELLIGENCE',newsTitle:'События рынков, <em>с проверяемыми источниками.</em>',newsIntro:'Для новостей предусмотрены RSS или лицензированные API. Перепубликация, резюме и перевод должны соблюдать лицензии и авторские права.',newsEmpty:'Источник новостей не подключён',newsEmptyDesc:'После подключения: заголовок, издатель, дата публикации, дата события, краткое содержание и ссылка.',
      companyKicker:'COMPANY INTELLIGENCE',companyTitle:'Изучать компании, <em>а не только тикеры.</em>',companyIntro:'Основа — официальные документы, годовые отчёты и раскрытия компаний. Карточки-примеры показывают только структуру интерфейса.',startupKicker:'STARTUP INTELLIGENCE',startupTitle:'Следить за технологиями, <em>изучать стартапы.</em>',startupIntro:'Начальная структура глобальной базы стартапов; лицензированные данные о компаниях и финансировании можно подключить позднее.',startupSearch:'Поиск демокомпаний или отраслей',allSectors:'Все отрасли',demoOnly:'Здесь отображаются демонстрационные записи, а не реальные профили компаний.',
      aiKicker:'GVI AI RESEARCH DESK',aiTitle:'Начните исследование <em>с одного вопроса.</em>',aiIntro:'После подключения серверного Gemini и поиска с указанием источников помощник сможет собирать открытые материалы, анализировать экономику и компании и готовить черновики отчётов с цитатами.',aiFeature1:'Вопросы на китайском, английском и русском',aiFeature2:'Разделение фактов, выводов и неизвестного',aiFeature3:'Ссылки на источники и даты публикации',aiFeature4:'Проверка человеком перед публикацией',aiDemo:'Демонстрационный интерфейс',researchQuestion:'Введите исследовательский вопрос',researchPlaceholder:'Например: сравнить тенденции промышленной робототехники в Китае, США и России с проверяемыми источниками.',noAdvice:'Без персональных инвестиционных советов и торговых сигналов',runResearch:'Начать исследование',aiNotConnected:'Сервер AI пока не подключён. После настройки здесь появятся результаты и ссылки на источники.',aiWorking:'Обработка исследовательского вопроса…',aiFailed:'Не удалось выполнить запрос. Проверьте настройки сервера и повторите попытку.',aiConfigured:'Сервер AI подключён',
      reportsKicker:'RESEARCH LIBRARY',reportsTitle:'Исследовательские отчёты, <em>накапливающие знания.</em>',reportsIntro:'Опубликованные отчёты должны содержать дату исследования, определения данных, источники и ограничения. Ниже приведены категории.',report1:'Обзор мировой экономики',report1d:'ВВП, инфляция, ставки, торговля и экономические циклы.',report2:'Исследование публичных компаний',report2d:'Финансовые результаты, структура бизнеса, конкуренция и риски.',report3:'Глобальная экосистема технологических стартапов',report3d:'Технологические тренды, стартапы, раскрытия о финансировании и бизнес-модели.',template:'Шаблон отчёта',
      workspaceKicker:'INSTITUTIONAL WORKSPACE',workspaceTitle:'Рабочее пространство <em>для исследовательских команд.</em>',workspaceIntro:'В V6 предусмотрены организации, роли, проекты, совместная работа и журналы аудита. Реальные учётные записи, изоляция организаций и институциональные функции требуют серверной части.',ws1:'Личная библиотека исследований',ws1d:'Сохраняйте компании, показатели и вопросы.',ws2:'Рабочее пространство организации',ws2d:'Организации, участники, роли и проекты.',ws3:'Проверка и аудит',ws3d:'Проверка отчётов, история изменений и журналы доступа.',
      methodKicker:'METHODOLOGY & DATA GOVERNANCE',methodTitle:'Доверие к исследованиям <em>начинается с прозрачности.</em>',methodIntro:'Источники, права и качество данных не менее важны, чем графики. GVI разделяет период наблюдения, дату публикации и время получения и не выдаёт демоданные за реальные.',m1:'Сначала источник',m1d:'Приоритет — государственные органы, центробанки, биржи, регуляторы и раскрытия компаний.',m2:'Определение дат',m2d:'Период наблюдения, дата публикации и время получения фиксируются отдельно.',m3:'Управление правами',m3d:'Проверяйте права на показ, кэширование, перевод, производные материалы и распространение.',m4:'Проверка человеком',m4d:'Источники, расчёты и выводы AI-материалов требуют проверки.',disclaimer:'GVI V6 — прототип информационных и исследовательских инструментов, а не лицензированная финансовая организация. Платформа не оказывает персональных инвестиционных рекомендаций, не привлекает фонды, не управляет активами и не исполняет сделки. Данные могут запаздывать, отсутствовать или пересматриваться.',contactKicker:'CONTACT & PARTNERSHIPS',contactTitle:'Исследовательское сотрудничество с GVI.',contactDesc:'Исследования для организаций, партнёрства по данным и отзывы о продукте.',contactEmail:'Связаться с командой',footerLine:'© GVI · Предпросмотр платформы глобальных финансовых и венчурных исследований V6.1',footerMethod:'Методология и отказ от ответственности',
      countries:{CHN:'Китай',USA:'США',RUS:'Россия'},status:{loaded:'Обновлено',stale:'Устаревший снимок',missing:'Нет наблюдения',not_configured:'Не настроено',partial:'Частично доступно',failed_using_previous_snapshot:'Ошибка обновления; старый снимок',stale_or_empty:'Данные неполные'}
    }
  };
  const safe = (value) => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  function t(key) { const parts = key.split('.'); let v = dict[state.lang]; for (const p of parts) v = v?.[p]; return v ?? dict.en[key] ?? key; }
  function applyLanguage() {
    document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : state.lang;
    $$('[data-i18n]').forEach(el => { const val = t(el.dataset.i18n); if (val != null) el.textContent = val; });
    $$('[data-i18n-html]').forEach(el => { const val = t(el.dataset.i18nHtml); if (val != null) el.innerHTML = val; });
    $$('[data-i18n-placeholder]').forEach(el => { el.placeholder = t(el.dataset.i18nPlaceholder); });
    if (state.snapshot) renderMacro();
  }
  $('#lang').addEventListener('change', e => { state.lang = e.target.value; applyLanguage(); });
  $('#mobileMenu').addEventListener('click', () => { const nav = $('#nav'); const open = nav.classList.toggle('open'); $('#mobileMenu').setAttribute('aria-expanded', String(open)); });
  $$('#nav a').forEach(a => a.addEventListener('click', () => { $('#nav').classList.remove('open'); $('#mobileMenu').setAttribute('aria-expanded','false'); }));

  const INDICATORS = {gdp_growth:{label:'gdp',key:'gdp_growth'},inflation:{label:'inflation',key:'inflation'},unemployment:{label:'unemployment',key:'unemployment'}};
  const countryCodes = ['CHN','USA','RUS'];
  const fmt = (n, decimals=2) => Number.isFinite(Number(n)) ? Number(n).toLocaleString(state.lang === 'zh' ? 'zh-CN' : state.lang, {maximumFractionDigits:decimals}) : '—';
  async function loadMacro() {
    const grid = $('#macroGrid'); grid.innerHTML = `<div class="macro-placeholder">${safe(t('macroLoading'))}</div>`;
    try {
      const response = await fetch('data/market-data.json', {cache:'no-store'});
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      state.snapshot = await response.json(); renderMacro();
    } catch (error) {
      grid.innerHTML = `<div class="macro-placeholder">${safe(t('macroUnavailable'))}</div>`;
      $('#sourceStatus').textContent = t('sourceNone');
      $('#checkedAt').textContent = '—';
    }
  }
  function renderMacro() {
    const data = state.snapshot || {};
    $('#checkedAt').textContent = data.checked_at ? new Date(data.checked_at).toLocaleString() : '—';
    const status = data.overall_status || 'not_updated';
    $('#sourceStatus').textContent = status === 'loaded' ? t('sourceLoaded') : status === 'not_updated' ? t('sourceNone') : t('sourceStale');
    const countries = data.countries || {};
    const order = ['CHN','USA','RUS'];
    const cards = [];
    for (const code of order) {
      const country = countries[code];
      if (!country) continue;
      const metrics = ['gdp_growth','inflation','unemployment'].map(key => {
        const item = country.indicators?.[key] || {};
        const label = t(INDICATORS[key].label);
        const value = item.value == null ? '—' : `${fmt(item.value)}${item.unit || '%'}`;
        const period = item.year ?? '—';
        const statusText = t(`status.${item.status || 'missing'}`);
        return `<div class="macro-metric"><span>${safe(label)}</span><b>${safe(value)}</b><small>${safe(period)} · ${safe(statusText)}</small></div>`;
      }).join('');
      cards.push(`<article class="macro-card"><h3>${safe(t(`countries.${code}`))}</h3><div class="macro-metrics">${metrics}</div><div class="macro-meta">${safe(country.indicators?.gdp_growth?.source_name || 'World Bank Indicators API')}</div></article>`);
    }
    $('#macroGrid').innerHTML = cards.length ? cards.join('') : `<div class="macro-placeholder">${safe(t('macroUnavailable'))}</div>`;
    const selected = $('#indicatorSelect').value;
    const country = $('#countrySelect').value;
    renderChart(selected, country);
    if (status === 'not_updated') $('#sourceStatus').textContent = t('sourceNone');
  }
  function renderChart(indicatorKey, countryFilter) {
    const svgWidth = 820, svgHeight = 250, pad = {l:45,r:18,t:18,b:34};
    const codes = countryFilter === 'all' ? countryCodes : [countryFilter];
    const series = [];
    for (const code of codes) {
      const item = state.snapshot?.countries?.[code]?.indicators?.[indicatorKey];
      const history = (item?.history || []).filter(p => Number.isFinite(Number(p.year)) && Number.isFinite(Number(p.value))).slice(-12);
      if (history.length) series.push({code, history});
    }
    const chart = $('#macroChart');
    if (!series.length) { chart.innerHTML = `<p class="muted">${safe(t('chartHint'))}</p>`; return; }
    const allPoints = series.flatMap(s=>s.history);
    const years = [...new Set(allPoints.map(p=>Number(p.year)))].sort((a,b)=>a-b);
    const minVal = Math.min(0,...allPoints.map(p=>Number(p.value)));
    const maxVal = Math.max(1,...allPoints.map(p=>Number(p.value)));
    const x = year => pad.l + (years.length < 2 ? .5 : (years.indexOf(year)/(years.length-1))) * (svgWidth-pad.l-pad.r);
    const y = value => svgHeight-pad.b - ((Number(value)-minVal)/(maxVal-minVal || 1))*(svgHeight-pad.t-pad.b);
    const lines = years.map(year=>`<line x1="${x(year)}" y1="${pad.t}" x2="${x(year)}" y2="${svgHeight-pad.b}" stroke="#ffffff14"/><text x="${x(year)}" y="${svgHeight-10}" fill="#92abc1" font-size="10" text-anchor="middle">${year}</text>`).join('');
    const colors = {CHN:'#69B9F2',USA:'#65D2AE',RUS:'#C0A2F5'};
    const paths = series.map(s=>{
      const d = s.history.map((p,i)=>`${i?'L':'M'} ${x(Number(p.year))} ${y(Number(p.value))}`).join(' ');
      const dots = s.history.map(p=>`<circle cx="${x(Number(p.year))}" cy="${y(Number(p.value))}" r="3" fill="${colors[s.code]}"/>`).join('');
      return `<path d="${d}" fill="none" stroke="${colors[s.code]}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>${dots}`;
    }).join('');
    const legend = series.map(s=>`<span style="color:${colors[s.code]}">● ${safe(t(`countries.${s.code}`))}</span>`).join('&nbsp;&nbsp;');
    chart.innerHTML = `<svg viewBox="0 0 ${svgWidth} ${svgHeight}" role="img" aria-label="${safe(t(INDICATORS[indicatorKey].label))}">${lines}<line x1="${pad.l}" y1="${svgHeight-pad.b}" x2="${svgWidth-pad.r}" y2="${svgHeight-pad.b}" stroke="#ffffff35"/>${paths}</svg><div class="chart-legend">${legend}</div>`;
  }
  $('#reloadMacro').addEventListener('click', loadMacro);
  $('#indicatorSelect').addEventListener('change', () => renderChart($('#indicatorSelect').value,$('#countrySelect').value));
  $('#countrySelect').addEventListener('change', () => renderChart($('#indicatorSelect').value,$('#countrySelect').value));
  $('#downloadCsv').addEventListener('click', () => {
    const rows = [['country','indicator','value','unit','observation_year','status','source','source_url']];
    for (const code of countryCodes) for (const [key,def] of Object.entries(INDICATORS)) {
      const item = state.snapshot?.countries?.[code]?.indicators?.[key]; if (!item) continue;
      rows.push([code,key,item.value ?? '',item.unit ?? '',item.year ?? '',item.status ?? '',item.source_name ?? '',item.source_url ?? '']);
    }
    const csv = '\ufeff' + rows.map(row=>row.map(v=>`"${String(v).replaceAll('"','""')}"`).join(',')).join('\r\n');
    const blob = new Blob([csv],{type:'text/csv;charset=utf-8'}); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'gvi-macro-data.csv'; a.click(); URL.revokeObjectURL(a.href);
  });

  const demoStartups = [
    {name:'DEMO — Atlas Robotics',country:'US',sector:'Robotics',stage:'Illustrative record',summary:'Synthetic interface example. Replace with verified public company data.',demo:true},
    {name:'DEMO — Northstar AI Systems',country:'CN',sector:'AI',stage:'Illustrative record',summary:'Synthetic interface example. Replace with verified public company data.',demo:true},
    {name:'DEMO — Volga Materials Lab',country:'RU',sector:'Climate',stage:'Illustrative record',summary:'Synthetic interface example. Replace with verified public company data.',demo:true}
  ];
  function renderStartups() {
    const term = ($('#startupSearch').value || '').toLowerCase(); const sector = $('#startupSector').value;
    const filtered = demoStartups.filter(x=>(sector==='all'||x.sector===sector) && `${x.name} ${x.summary} ${x.sector}`.toLowerCase().includes(term));
    $('#startupGrid').innerHTML = filtered.map(x=>`<article class="card startup-card"><span class="pill demo">DEMO DATA</span><div class="company-meta"><span>${safe(x.country)}</span><span>${safe(x.sector)}</span><span>${safe(x.stage)}</span></div><h3>${safe(x.name)}</h3><p>${safe(x.summary)}</p></article>`).join('') || `<div class="empty-small">No demo records match.</div>`;
  }
  $('#startupSearch').addEventListener('input',renderStartups); $('#startupSector').addEventListener('change',renderStartups); renderStartups();

  async function runResearch() {
    const question = $('#researchQuestion').value.trim(); const output = $('#researchOutput');
    if (question.length < 8) { output.textContent = state.lang==='zh'?'请先输入更具体的研究问题。':state.lang==='ru'?'Введите более подробный исследовательский вопрос.':'Please enter a more specific research question.'; return; }
    output.textContent = t('aiWorking'); $('#runResearch').disabled = true;
    try {
      const apiBase = window.GVI_CONFIG?.apiBaseUrl || '';
      if (!apiBase) throw new Error('Backend is not configured');
      const response = await fetch(`${apiBase.replace(/\/$/,'')}/api/research`, {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question,language:state.lang})});
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      const sources = (data.sources || []).map(s=>`\n• ${s.title || s.url}\n  ${s.url}`).join('');
      output.textContent = `${data.answer || ''}${sources ? `\n\n${state.lang==='zh'?'来源':'Sources'}:${sources}` : ''}`;
    } catch (error) {
      output.textContent = state.lang==='zh' ? 'AI后端尚未配置或请求失败。当前静态网站不能安全保存API密钥。请先部署backend并在服务器端设置GEMINI_API_KEY。' : state.lang==='ru' ? 'Сервер AI не настроен или запрос завершился ошибкой. Статический сайт не может безопасно хранить API-ключ. Настройте backend и GEMINI_API_KEY на сервере.' : 'The AI backend is not configured or the request failed. A static site cannot safely store API keys. Deploy the backend and set GEMINI_API_KEY server-side.';
    } finally { $('#runResearch').disabled = false; }
  }
  $('#runResearch').addEventListener('click',runResearch);
  loadMacro();
})();
