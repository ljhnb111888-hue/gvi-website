'use strict';

const I18N = {
  zh: {
    skip:'跳转到主要内容',announcement:'GVI 研究平台预览版 · 宏观数据自动更新测试中 · 股票行情待授权接入',announcementLink:'数据说明',
    navMarkets:'股票市场',navEconomy:'全球经济',navCompanies:'上市公司',navResearch:'研究观点',navMethod:'数据方法',navAbout:'关于我们',languageLabel:'选择语言',contactButton:'联系我们',
    heroEyebrow:'GLOBAL FINANCIAL INTELLIGENCE',heroTitle:'理解全球市场，<em>看见经济脉络。</em>',heroLead:'聚焦中国、美国与俄罗斯，整合公开宏观指标、市场信息和上市公司披露，建立有来源、可追溯的研究平台。',heroPrimary:'探索全球经济',heroSecondary:'查看市场覆盖',heroDisclaimer:'研究信息原型 · 不提供交易或个性化投资建议',monitoring:'DATA MONITOR',focusMarkets:'重点市场',siteLanguages:'研究语言',researchMission:'研究使命',heroFoot:'独立研究 · 多市场视角 · 来源透明',
    scopeLabel:'研究范围',scopeValue:'股票市场与全球经济',sourceLabel:'数据原则',sourceValue:'官方来源优先',refreshLabel:'更新方式',refreshValue:'自动检查 · 人工核验',languagesLabel:'服务语言',
    marketsEyebrow:'MARKET MONITOR',marketsTitle:'三大市场，<em>同一研究视角。</em>',marketsLead:'展示重点市场基准与官方信息入口。股票行情暂未接入授权数据源，因此不会显示模拟或虚构价格。',feedPending:'行情源待接入',chinaMarket:'中国市场',usMarket:'美国市场',ruMarket:'俄罗斯市场',quoteUnavailable:'暂无授权行情',priceData:'价格数据',notConnected:'未连接',officialSource:'交易所官方信息 ↗',marketNotice:'行情和指数数据可能涉及交易所授权、展示权及再分发限制。接入前须核实供应商的市场覆盖、延迟等级和公开网站使用许可。',
    economyEyebrow:'GLOBAL MACRO DASHBOARD',economyTitle:'从宏观数据，<em>理解经济变化。</em>',economyLead:'自动整理中国、美国和俄罗斯的年度经济指标。每个数据点保留观测年份；年度统计不是实时行情。',macroSource:'数据来源：世界银行 Indicators API',lastChecked:'最近检查',refresh:'重新读取',exportCsv:'导出 CSV',china:'中国',usa:'美国',russia:'俄罗斯',gdpGrowth:'GDP 增长率',inflation:'通胀率',unemployment:'失业率',loadingMacro:'正在读取数据文件…',annualNote:'GDP、通胀与失业率为年度统计，不是实时市场数据。',
    trendEyebrow:'HISTORICAL SERIES',trendTitle:'宏观指标历史趋势',trendLead:'选择国家和指标，查看世界银行公开数据中的历史变化。',countryLabel:'国家',indicatorLabel:'指标',chartEmpty:'运行数据更新工作流后，此处显示历史趋势。',chartNoHistory:'该指标暂时没有足够的历史数据。',chartFrom:'起始年份',chartTo:'最新年份',fredTitle:'美国高频经济指标',fredDesc:'可选接入美国联邦储备经济数据库。API 密钥应保存在 GitHub Secrets，不得写入前端代码。',fredNotConfigured:'尚未配置 FRED API 密钥。',fredRate:'联邦基金有效利率',fredCpi:'消费者价格指数',fredUnemployment:'失业率',
    companiesEyebrow:'COMPANY RESEARCH',companiesTitle:'从市场数据，<em>走向企业研究。</em>',companiesLead:'从官方披露开始建立上市公司资料库。首期提供权威信息入口，不展示未经核实的估值或投资评级。',chinaCompanies:'中国上市公司',chinaCompaniesDesc:'交易所公告、年度报告、公司治理与行业资料。',usCompanies:'美国上市公司',usCompaniesDesc:'SEC 公司申报文件、年度报告和 XBRL 财务数据。',ruCompanies:'俄罗斯上市公司',ruCompaniesDesc:'发行人公告、公司资料和交易所公开信息。',browseDisclosure:'查看信息披露 ↗',companyNotice:'这些链接指向外部官方资料平台。GVI 尚未复制或再分发其受许可保护的数据。',
    researchEyebrow:'GVI RESEARCH & INSIGHTS',researchTitle:'数据之外，<em>还需要解释。</em>',researchLead:'将宏观数据、市场事件与企业披露转化为清晰、可追溯的研究内容。所有报告均应注明作者、发布日期、观察区间和资料来源。',researchCatMacro:'GLOBAL MACRO',researchMacro:'全球宏观经济观察',researchMacroDesc:'GDP、通胀、央行政策与主要经济风险事件。',researchCatMarkets:'EQUITY MARKETS',researchMarkets:'三大市场定期回顾',researchMarketsDesc:'市场基准、行业表现与上市公司重要披露。',researchCatTech:'TECHNOLOGY',researchTech:'全球科技产业专题',researchTechDesc:'人工智能、半导体、机器人和能源科技。',planned:'规划中',
    methodEyebrow:'DATA SOURCES & METHODOLOGY',methodTitle:'每一个数字，<em>都应该有出处。</em>',methodLead:'GVI 区分原始数据、二次整理和研究判断。更新失败时保留上次成功的数据快照，并显示检查时间和数据状态。',worldBankDesc:'三国年度 GDP、通胀与失业指标 · 无需 API Key',fredSourceDesc:'美国高频经济数据 · 需要 API Key',secDesc:'美国上市公司监管披露 · 不是股票行情 API',moexDesc:'俄罗斯交易所公开信息 · 商业展示前需核实许可',nbsDesc:'中国宏观经济官方统计',methodFoot:'数据可能存在延迟、修订、缺失或口径差异。跨国比较前应核对定义、单位、统计周期与发布时间。',
    aboutTitle:'寰创智研 · HUANCHUANG VENTURE RESEARCH',aboutDesc:'一个正在建设中的全球金融与经济研究平台。以透明数据、清晰方法和多语言视角，服务于学习、研究与信息理解。',footerMission:'研究全球市场，理解经济变化。',backTop:'返回顶部 ↑',disclaimer:'仅供信息与教育研究，不构成投资建议或证券交易服务。市场数据可能延迟或修订。',
    updatedNever:'尚未更新',macroNoData:'暂无宏观数据。请在 GitHub Actions 中运行数据更新工作流。',macroLoaded:'宏观数据已加载。指标按原始来源的发布周期更新。',macroPartial:'部分指标暂缺或沿用上次成功数据；请查看各指标年份。',macroStale:'数据更新失败，当前显示的是上次成功保存的数据。',reloadDone:'已重新读取网站数据文件；此操作不会直接调用外部数据源。',fredConnected:'FRED 数据已接入',fredNotConnected:'FRED 密钥未配置',notAvailable:'暂无数据',percent:'%',obsYear:'统计年份',sourceLabelShort:'来源',dataStatus:'数据状态',statusLoaded:'已获取',statusStale:'沿用旧数据',statusMissing:'暂无数据',sourceLink:'World Bank 原始指标',yearUnknown:'年份未知',csvFilename:'gvi-macro-data',csvHeader:['国家代码','国家','指标','数值','单位','观测年份','数据来源','数据状态'],countryNames:{CHN:'中国',USA:'美国',RUS:'俄罗斯'},metricNames:{gdp_growth:'GDP 增长率',inflation:'通胀率',unemployment:'失业率'},
    errorLoad:'读取数据文件失败。请确认 data/market-data.json 已上传。',exportDone:'CSV 文件已生成。',exportEmpty:'当前没有可导出的数据。',chartPeriodEmpty:'暂无历史区间',latestObservation:'最新观测',dataChecked:'检查时间',dataUpdated:'数据成功获取时间',
  },
  en: {
    skip:'Skip to main content',announcement:'GVI research platform preview · Macro data automation testing · Equity quotes await licensed feeds',announcementLink:'Data notes',
    navMarkets:'Markets',navEconomy:'Global economy',navCompanies:'Companies',navResearch:'Research',navMethod:'Methodology',navAbout:'About',languageLabel:'Select language',contactButton:'Contact',
    heroEyebrow:'GLOBAL FINANCIAL INTELLIGENCE',heroTitle:'Understand global markets, <em>read the economic signals.</em>',heroLead:'Focused on China, the United States and Russia, GVI brings together public macro indicators, market information and listed-company disclosures in a source-traceable research platform.',heroPrimary:'Explore the economy',heroSecondary:'Explore markets',heroDisclaimer:'Research information prototype · No trading or personalized investment advice',monitoring:'DATA MONITOR',focusMarkets:'Focus markets',siteLanguages:'Research languages',researchMission:'Research mission',heroFoot:'Independent research · Multi-market perspective · Transparent sources',
    scopeLabel:'Coverage',scopeValue:'Equity markets and global economy',sourceLabel:'Data policy',sourceValue:'Official sources first',refreshLabel:'Update method',refreshValue:'Automated checks · Human review',languagesLabel:'Languages',
    marketsEyebrow:'MARKET MONITOR',marketsTitle:'Three markets, <em>one research lens.</em>',marketsLead:'Key market benchmarks and official information links. Licensed quote feeds are not connected, so no simulated or invented prices are displayed.',feedPending:'Feed not connected',chinaMarket:'China market',usMarket:'United States market',ruMarket:'Russia market',quoteUnavailable:'No licensed quote feed',priceData:'Price data',notConnected:'Not connected',officialSource:'Official exchange information ↗',marketNotice:'Market and index data may require exchange licensing, display rights and redistribution permissions. Verify coverage, delay level and public website rights before connecting a provider.',
    economyEyebrow:'GLOBAL MACRO DASHBOARD',economyTitle:'Use macro data to <em>understand economic change.</em>',economyLead:'Annual indicators for China, the United States and Russia are collected automatically. Each observation retains its year; annual statistics are not live market quotes.',macroSource:'Source: World Bank Indicators API',lastChecked:'Last checked',refresh:'Reload data',exportCsv:'Export CSV',china:'China',usa:'United States',russia:'Russia',gdpGrowth:'GDP growth',inflation:'Inflation',unemployment:'Unemployment',loadingMacro:'Reading data file…',annualNote:'GDP, inflation and unemployment are annual statistics, not real-time market data.',
    trendEyebrow:'HISTORICAL SERIES',trendTitle:'Historical macro trends',trendLead:'Choose a country and indicator to view the history in World Bank public data.',countryLabel:'Country',indicatorLabel:'Indicator',chartEmpty:'Run the data update workflow to display historical trends here.',chartNoHistory:'There is not enough historical data for this indicator yet.',chartFrom:'Start year',chartTo:'Latest year',fredTitle:'Higher-frequency US indicators',fredDesc:'Optional integration with the Federal Reserve Economic Data service. Store the API key in GitHub Secrets, never in front-end code.',fredNotConfigured:'FRED API key is not configured.',fredRate:'Federal funds effective rate',fredCpi:'Consumer Price Index',fredUnemployment:'Unemployment rate',
    companiesEyebrow:'COMPANY RESEARCH',companiesTitle:'From market data <em>to company research.</em>',companiesLead:'Build the listed-company library from official disclosures. The first release provides authoritative links and does not display unverified valuations or ratings.',chinaCompanies:'China listed companies',chinaCompaniesDesc:'Exchange announcements, annual reports, governance and industry disclosures.',usCompanies:'US listed companies',usCompaniesDesc:'SEC filings, annual reports and XBRL financial data.',ruCompanies:'Russian listed companies',ruCompaniesDesc:'Issuer announcements, company information and exchange disclosures.',browseDisclosure:'View disclosures ↗',companyNotice:'These links point to external official information platforms. GVI has not copied or redistributed licensed data.',
    researchEyebrow:'GVI RESEARCH & INSIGHTS',researchTitle:'Data needs <em>interpretation.</em>',researchLead:'Turn macro indicators, market events and company disclosures into clear, traceable research. Reports should show the author, publication date, observation period and source list.',researchCatMacro:'GLOBAL MACRO',researchMacro:'Global macroeconomic watch',researchMacroDesc:'GDP, inflation, central-bank policy and major economic risks.',researchCatMarkets:'EQUITY MARKETS',researchMarkets:'Periodic review of three markets',researchMarketsDesc:'Market benchmarks, sector performance and material company disclosures.',researchCatTech:'TECHNOLOGY',researchTech:'Global technology themes',researchTechDesc:'AI, semiconductors, robotics and energy technology.',planned:'Planned',
    methodEyebrow:'DATA SOURCES & METHODOLOGY',methodTitle:'Every number <em>needs a source.</em>',methodLead:'GVI distinguishes raw data, derived measures and research judgment. If an update fails, the last successful snapshot is retained with its check time and status.',worldBankDesc:'Annual GDP, inflation and unemployment for three countries · No API key',fredSourceDesc:'Higher-frequency US economic data · API key required',secDesc:'US issuer regulatory filings · Not a stock-quote API',moexDesc:'Public Russian exchange information · Verify commercial display rights',nbsDesc:'Official macroeconomic statistics for China',methodFoot:'Data may be delayed, revised, missing or defined differently. Check definitions, units, frequency and publication dates before cross-country comparisons.',
    aboutTitle:'HUANCHUANG VENTURE RESEARCH · 寰创智研',aboutDesc:'A developing global finance and economic research platform built around transparent data, clear methodology and multilingual perspectives for learning and research.',footerMission:'Research global markets. Understand economic change.',backTop:'Back to top ↑',disclaimer:'For information and educational research only. Not investment advice or securities trading services. Data may be delayed or revised.',
    updatedNever:'Not updated yet',macroNoData:'No macro data yet. Run the data update workflow under GitHub Actions.',macroLoaded:'Macro data loaded. Indicators update according to the original publishers’ release cycles.',macroPartial:'Some indicators are missing or use the previous successful snapshot; check each observation year.',macroStale:'The update failed. Showing the last successfully saved data.',reloadDone:'Website data file reloaded; this does not call external data providers directly.',fredConnected:'FRED data connected',fredNotConnected:'FRED key not configured',notAvailable:'Unavailable',percent:'%',obsYear:'Observation year',sourceLabelShort:'Source',dataStatus:'Data status',statusLoaded:'Fetched',statusStale:'Previous data',statusMissing:'Unavailable',sourceLink:'World Bank original indicator',yearUnknown:'Year unknown',csvFilename:'gvi-macro-data',csvHeader:['Country code','Country','Indicator','Value','Unit','Observation year','Source','Data status'],countryNames:{CHN:'China',USA:'United States',RUS:'Russia'},metricNames:{gdp_growth:'GDP growth',inflation:'Inflation',unemployment:'Unemployment'},
    errorLoad:'Could not read the data file. Confirm data/market-data.json is uploaded.',exportDone:'CSV file created.',exportEmpty:'There is no data to export.',chartPeriodEmpty:'No historical period available',latestObservation:'Latest observation',dataChecked:'Check time',dataUpdated:'Successful data fetch',
  },
  ru: {
    skip:'Перейти к основному содержимому',announcement:'Предварительная версия GVI · Автообновление макроданных тестируется · Котировки ждут лицензированный источник',announcementLink:'Примечания к данным',
    navMarkets:'Рынки',navEconomy:'Мировая экономика',navCompanies:'Компании',navResearch:'Исследования',navMethod:'Методология',navAbout:'О нас',languageLabel:'Выбрать язык',contactButton:'Контакты',
    heroEyebrow:'GLOBAL FINANCIAL INTELLIGENCE',heroTitle:'Понимать мировые рынки, <em>видеть экономические тенденции.</em>',heroLead:'GVI объединяет публичные макропоказатели, рыночную информацию и раскрытия компаний Китая, США и России в исследовательской платформе с проверяемыми источниками.',heroPrimary:'Мировая экономика',heroSecondary:'Обзор рынков',heroDisclaimer:'Прототип исследовательской информации · Без торговли и персональных инвестиционных рекомендаций',monitoring:'DATA MONITOR',focusMarkets:'Основные рынки',siteLanguages:'Языки исследований',researchMission:'Миссия исследований',heroFoot:'Независимые исследования · Несколько рынков · Прозрачные источники',
    scopeLabel:'Охват',scopeValue:'Рынки акций и мировая экономика',sourceLabel:'Политика данных',sourceValue:'Сначала официальные источники',refreshLabel:'Обновление',refreshValue:'Автопроверка · Проверка человеком',languagesLabel:'Языки',
    marketsEyebrow:'MARKET MONITOR',marketsTitle:'Три рынка, <em>единый подход к анализу.</em>',marketsLead:'Основные рыночные ориентиры и ссылки на официальную информацию. Лицензированные котировки не подключены, поэтому условные или вымышленные цены не отображаются.',feedPending:'Источник не подключён',chinaMarket:'Рынок Китая',usMarket:'Рынок США',ruMarket:'Рынок России',quoteUnavailable:'Нет лицензированных котировок',priceData:'Данные о ценах',notConnected:'Не подключено',officialSource:'Официальная информация биржи ↗',marketNotice:'Для рыночных данных и индексов могут требоваться лицензии биржи, права на отображение и повторное распространение. До подключения проверьте охват, задержку и права публичного показа.',
    economyEyebrow:'GLOBAL MACRO DASHBOARD',economyTitle:'Макроданные помогают <em>понять экономические изменения.</em>',economyLead:'Автоматически собираются годовые показатели Китая, США и России. Для каждой точки сохраняется год наблюдения; годовая статистика не является биржевой котировкой в реальном времени.',macroSource:'Источник: Indicators API Всемирного банка',lastChecked:'Последняя проверка',refresh:'Перечитать данные',exportCsv:'Экспорт CSV',china:'Китай',usa:'США',russia:'Россия',gdpGrowth:'Рост ВВП',inflation:'Инфляция',unemployment:'Безработица',loadingMacro:'Чтение файла данных…',annualNote:'ВВП, инфляция и безработица — годовая статистика, не рыночные данные в реальном времени.',
    trendEyebrow:'HISTORICAL SERIES',trendTitle:'Историческая динамика макропоказателей',trendLead:'Выберите страну и показатель, чтобы просмотреть историю данных Всемирного банка.',countryLabel:'Страна',indicatorLabel:'Показатель',chartEmpty:'Запустите обновление данных, чтобы здесь отображалась историческая динамика.',chartNoHistory:'Для этого показателя пока недостаточно исторических данных.',chartFrom:'Начальный год',chartTo:'Последний год',fredTitle:'Более частые экономические показатели США',fredDesc:'Дополнительная интеграция с базой Федерального резервного банка. Ключ API храните в GitHub Secrets, а не в коде сайта.',fredNotConfigured:'Ключ API FRED не настроен.',fredRate:'Эффективная ставка федеральных фондов',fredCpi:'Индекс потребительских цен',fredUnemployment:'Уровень безработицы',
    companiesEyebrow:'COMPANY RESEARCH',companiesTitle:'От рыночных данных <em>к анализу компаний.</em>',companiesLead:'Библиотека публичных компаний создаётся на основе официальных раскрытий. На первом этапе доступны ссылки на авторитетные источники; непроверенные оценки и рейтинги не публикуются.',chinaCompanies:'Публичные компании Китая',chinaCompaniesDesc:'Биржевые сообщения, годовые отчёты, корпоративное управление и отраслевые материалы.',usCompanies:'Публичные компании США',usCompaniesDesc:'Документы SEC, годовые отчёты и финансовые данные XBRL.',ruCompanies:'Публичные компании России',ruCompaniesDesc:'Сообщения эмитентов, сведения о компаниях и раскрытия биржи.',browseDisclosure:'Открыть раскрытия ↗',companyNotice:'Эти ссылки ведут на внешние официальные платформы. GVI не копирует и не распространяет лицензируемые данные.',
    researchEyebrow:'GVI RESEARCH & INSIGHTS',researchTitle:'Данным нужно <em>объяснение.</em>',researchLead:'Макропоказатели, рыночные события и раскрытия компаний превращаются в ясные исследования с проверяемыми источниками. В отчётах указываются автор, дата публикации, период наблюдения и источники.',researchCatMacro:'GLOBAL MACRO',researchMacro:'Обзор мировой экономики',researchMacroDesc:'ВВП, инфляция, политика центробанков и основные экономические риски.',researchCatMarkets:'EQUITY MARKETS',researchMarkets:'Периодический обзор трёх рынков',researchMarketsDesc:'Рыночные ориентиры, отраслевые показатели и важные раскрытия компаний.',researchCatTech:'TECHNOLOGY',researchTech:'Мировые технологические темы',researchTechDesc:'ИИ, полупроводники, робототехника и энергетические технологии.',planned:'В планах',
    methodEyebrow:'DATA SOURCES & METHODOLOGY',methodTitle:'У каждого числа <em>должен быть источник.</em>',methodLead:'GVI разделяет исходные данные, производные показатели и исследовательские выводы. При сбое обновления сохраняется последний успешный снимок с отметкой времени и статуса.',worldBankDesc:'Годовой ВВП, инфляция и безработица для трёх стран · Ключ не нужен',fredSourceDesc:'Более частые экономические данные США · Нужен API-ключ',secDesc:'Регуляторная отчётность эмитентов США · Не API котировок',moexDesc:'Официальная информация российской биржи · Проверьте права на коммерческий показ',nbsDesc:'Официальная макроэкономическая статистика Китая',methodFoot:'Данные могут запаздывать, пересматриваться, отсутствовать или иметь разные определения. Перед сравнением стран проверяйте определения, единицы, периодичность и даты публикации.',
    aboutTitle:'HUANCHUANG VENTURE RESEARCH · 寰创智研',aboutDesc:'Разрабатываемая международная платформа финансовых и экономических исследований, основанная на прозрачных данных, ясной методологии и многоязычном подходе.',footerMission:'Изучать мировые рынки. Понимать экономические изменения.',backTop:'Наверх ↑',disclaimer:'Только для информационных и образовательных исследований. Не является инвестиционной рекомендацией или услугой торговли ценными бумагами. Данные могут запаздывать или пересматриваться.',
    updatedNever:'Ещё не обновлялось',macroNoData:'Макроданных пока нет. Запустите обновление в GitHub Actions.',macroLoaded:'Макроданные загружены. Показатели обновляются по графику первоисточников.',macroPartial:'Некоторые показатели отсутствуют или используют прошлый успешный снимок; проверьте год наблюдения.',macroStale:'Обновление не удалось. Показаны последние успешно сохранённые данные.',reloadDone:'Файл данных сайта перечитан; прямого обращения к внешним источникам не было.',fredConnected:'Данные FRED подключены',fredNotConnected:'Ключ FRED не настроен',notAvailable:'Нет данных',percent:'%',obsYear:'Год наблюдения',sourceLabelShort:'Источник',dataStatus:'Статус данных',statusLoaded:'Получено',statusStale:'Предыдущие данные',statusMissing:'Нет данных',sourceLink:'Исходный показатель Всемирного банка',yearUnknown:'Год неизвестен',csvFilename:'gvi-macro-data',csvHeader:['Код страны','Страна','Показатель','Значение','Единица','Год наблюдения','Источник','Статус данных'],countryNames:{CHN:'Китай',USA:'США',RUS:'Россия'},metricNames:{gdp_growth:'Рост ВВП',inflation:'Инфляция',unemployment:'Безработица'},
    errorLoad:'Не удалось прочитать файл. Проверьте, загружен ли data/market-data.json.',exportDone:'CSV-файл создан.',exportEmpty:'Нет данных для экспорта.',chartPeriodEmpty:'Исторический период недоступен',latestObservation:'Последнее наблюдение',dataChecked:'Время проверки',dataUpdated:'Последнее успешное получение',
  }
};

const COUNTRY_META = {
  CHN:{flag:'🇨🇳',label:'china'},
  USA:{flag:'🇺🇸',label:'usa'},
  RUS:{flag:'🇷🇺',label:'russia'}
};
const INDICATORS = [
  {key:'gdp_growth', label:'gdpGrowth', code:'NY.GDP.MKTP.KD.ZG'},
  {key:'inflation', label:'inflation', code:'FP.CPI.TOTL.ZG'},
  {key:'unemployment', label:'unemployment', code:'SL.UEM.TOTL.ZS'}
];
const FRED_META = {
  federal_funds_rate:{label:'fredRate',unit:'%'},
  cpi_index:{label:'fredCpi',unit:'index'},
  unemployment_rate:{label:'fredUnemployment',unit:'%'}
};
let language = 'zh';
let marketData = null;

const $ = (selector, root=document) => root.querySelector(selector);
const t = key => I18N[language]?.[key] ?? I18N.zh[key] ?? key;
const locale = () => language === 'zh' ? 'zh-CN' : language === 'ru' ? 'ru-RU' : 'en-US';

function safeNumber(value){
  if(value === null || value === undefined || value === '') return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}
function formatNumber(value, digits=2){
  const number = safeNumber(value);
  return number === null ? t('notAvailable') : number.toLocaleString(locale(), {maximumFractionDigits:digits, minimumFractionDigits:0});
}
function formatDate(value){
  if(!value) return t('updatedNever');
  const date = new Date(value);
  return Number.isNaN(date.valueOf()) ? t('updatedNever') : date.toLocaleString(locale(), {dateStyle:'medium', timeStyle:'short'});
}
function escapeHtml(value){
  return String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}
function setLanguage(next){
  language = I18N[next] ? next : 'zh';
  document.documentElement.lang = language === 'zh' ? 'zh-CN' : language;
  document.title = language === 'zh' ? 'GVI — 寰创智研' : 'GVI — Huanchuang Venture Research';
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const value = t(element.dataset.i18n);
    element.textContent = value;
  });
  document.querySelectorAll('[data-i18n-html]').forEach(element => {
    element.innerHTML = t(element.dataset.i18nHtml);
  });
  const languageSelect = $('#languageSelect');
  if(languageSelect) languageSelect.value = language;
  try { localStorage.setItem('gvi-language', language); } catch (_) { /* storage may be unavailable */ }
  renderAll();
}

function sparkline(points){
  const valid = Array.isArray(points) ? points.map(point => ({year:Number(point.year), value:safeNumber(point.value)})).filter(point => Number.isFinite(point.year) && point.value !== null) : [];
  if(valid.length < 2) return '';
  const values = valid.map(point => point.value);
  let min = Math.min(...values), max = Math.max(...values);
  if(max === min){ max += 1; min -= 1; }
  const width = 220, height = 28, pad = 2;
  const coords = valid.map((point,index) => ({
    x:pad + (index/(valid.length-1))*(width-pad*2),
    y:height-pad - ((point.value-min)/(max-min))*(height-pad*2)
  }));
  const line = coords.map((point,index) => `${index===0?'M':'L'}${point.x.toFixed(1)},${point.y.toFixed(1)}`).join(' ');
  const area = `${line} L${coords[coords.length-1].x.toFixed(1)},${height} L${coords[0].x.toFixed(1)},${height} Z`;
  return `<svg viewBox="0 0 ${width} ${height}" aria-hidden="true"><path class="area" d="${area}"></path><path d="${line}"></path></svg>`;
}
function statusText(status){
  if(status === 'loaded') return t('statusLoaded');
  if(status === 'stale' || status === 'failed_using_previous_snapshot') return t('statusStale');
  return t('statusMissing');
}
function worldBankUrl(indicatorCode,countryCode){
  return `https://data.worldbank.org/indicator/${encodeURIComponent(indicatorCode)}?locations=${encodeURIComponent(countryCode)}`;
}
function renderMacroCards(){
  const root = $('#macroGrid');
  if(!root) return;
  const countries = marketData?.countries || {};
  root.innerHTML = Object.entries(COUNTRY_META).map(([code,meta]) => {
    const item = countries[code] || {};
    const indicators = item.indicators || {};
    const rows = INDICATORS.map(definition => {
      const metric = indicators[definition.key] || {};
      const value = safeNumber(metric.value);
      const year = metric.year ? String(metric.year) : '—';
      const sourceStatus = metric.status || (value === null ? 'missing' : 'loaded');
      const link = worldBankUrl(definition.code, code);
      return `<div class="macro-metric"><small>${t(definition.label)}</small><b>${value === null ? t('notAvailable') : `${formatNumber(value)}<span class="metric-unit">%</span>`}</b></div><div class="metric-history">${sparkline(metric.history)}</div><div class="macro-year"><span>${escapeHtml(t('obsYear'))}: ${escapeHtml(year)} · ${escapeHtml(statusText(sourceStatus))}</span><a href="${link}" target="_blank" rel="noopener noreferrer">${escapeHtml(t('sourceLink'))} ↗</a></div>`;
    }).join('');
    return `<article class="macro-card"><div class="macro-card-top"><span>${meta.flag} <b>${escapeHtml(t(meta.label))}</b></span><span class="macro-code">${code}</span></div>${rows}</article>`;
  }).join('');
}
function getSelectedHistory(){
  const code = $('#trendCountry')?.value || 'CHN';
  const indicatorKey = $('#trendIndicator')?.value || 'gdp_growth';
  const history = marketData?.countries?.[code]?.indicators?.[indicatorKey]?.history;
  return {code, indicatorKey, points:Array.isArray(history) ? history.map(p=>({year:Number(p.year),value:safeNumber(p.value)})).filter(p=>Number.isFinite(p.year)&&p.value!==null).sort((a,b)=>a.year-b.year) : []};
}
function renderTrend(){
  const root = $('#trendChart');
  if(!root) return;
  const {code,indicatorKey,points} = getSelectedHistory();
  const definition = INDICATORS.find(item=>item.key===indicatorKey) || INDICATORS[0];
  $('#chartMetricName').textContent = t(definition.label);
  $('#chartPeriod').textContent = points.length ? `${points[0].year} — ${points[points.length-1].year}` : t('chartPeriodEmpty');
  if(points.length < 2){
    root.innerHTML = `<div class="chart-empty">${escapeHtml(marketData ? t('chartNoHistory') : t('chartEmpty'))}</div>`;
    return;
  }
  const width = 900, height = 210, left = 44, right = 18, top = 14, bottom = 32;
  const plotWidth = width-left-right, plotHeight = height-top-bottom;
  const values = points.map(p=>p.value);
  let min = Math.min(...values), max = Math.max(...values);
  if(min === max){ min -= 1; max += 1; }
  const pad = (max-min)*.12; min -= pad; max += pad;
  const coords = points.map((point,index)=>({
    x:left+(index/(points.length-1))*plotWidth,
    y:top+(1-(point.value-min)/(max-min))*plotHeight,
    year:point.year,value:point.value
  }));
  const path = coords.map((point,index)=>`${index===0?'M':'L'}${point.x.toFixed(2)},${point.y.toFixed(2)}`).join(' ');
  const area = `${path} L${coords[coords.length-1].x.toFixed(2)},${top+plotHeight} L${coords[0].x.toFixed(2)},${top+plotHeight} Z`;
  const grid = [0,.5,1].map(fraction=>{
    const y=top+fraction*plotHeight;
    const val=max-fraction*(max-min);
    return `<line class="chart-gridline" x1="${left}" y1="${y}" x2="${width-right}" y2="${y}"/><text class="chart-axis" x="${left-9}" y="${y+4}" text-anchor="end">${escapeHtml(formatNumber(val,1))}</text>`;
  }).join('');
  const first=coords[0],last=coords[coords.length-1],mid=coords[Math.floor(coords.length/2)];
  const pointsSvg = coords.map(point=>`<circle class="chart-point" cx="${point.x}" cy="${point.y}" r="2.8"><title>${point.year}: ${formatNumber(point.value)}%</title></circle>`).join('');
  root.innerHTML = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeHtml(t(definition.label))}"><defs><linearGradient id="gviChartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#71b8e9" stop-opacity=".25"/><stop offset="1" stop-color="#71b8e9" stop-opacity="0"/></linearGradient></defs>${grid}<path class="chart-area" fill="url(#gviChartFill)" d="${area}"/><path class="chart-line" d="${path}"/>${pointsSvg}<text class="chart-axis" x="${first.x}" y="${height-7}" text-anchor="start">${first.year}</text><text class="chart-axis" x="${mid.x}" y="${height-7}" text-anchor="middle">${mid.year}</text><text class="chart-axis" x="${last.x}" y="${height-7}" text-anchor="end">${last.year}</text></svg>`;
}
function renderFred(){
  const root=$('#fredGrid');
  if(!root) return;
  const fred=marketData?.fred || {};
  const series=fred.series || {};
  const hasData=Object.keys(FRED_META).some(key=>safeNumber(series[key]?.latest?.value)!==null);
  if(!hasData){root.innerHTML=`<div class="fred-empty">${escapeHtml(t('fredNotConfigured'))}</div>`;return;}
  root.innerHTML=Object.entries(FRED_META).map(([key,meta])=>{
    const item=series[key]||{};
    const latest=item.latest||{};
    const value=safeNumber(latest.value);
    const formatted=value===null?t('notAvailable'):`${formatNumber(value,key==='cpi_index'?1:2)}${meta.unit==='%'?'%':''}`;
    return `<div class="fred-card"><small>${escapeHtml(t(meta.label))}</small><b>${escapeHtml(formatted)}</b><span>${escapeHtml(latest.date||t('updatedNever'))}</span></div>`;
  }).join('');
}
function renderStatus(){
  const checked=marketData?.checked_at || marketData?.generated_at;
  const success=marketData?.last_success_at;
  $('#lastUpdated').textContent=formatDate(checked);
  const countries=marketData?.countries||{};
  const values=Object.values(countries).flatMap(country=>Object.values(country.indicators||{}));
  const count=values.filter(item=>safeNumber(item?.value)!==null).length;
  const stale=values.some(item=>item?.status==='stale'||item?.status==='failed_using_previous_snapshot');
  const status=$('#macroStatus');
  if(!count) status.textContent=t('macroNoData');
  else if(marketData?.overall_status==='stale_or_empty') status.textContent=t('macroStale');
  else if(stale || count<9 || marketData?.overall_status==='partial') status.textContent=t('macroPartial');
  else status.textContent=t('macroLoaded');
  const fredStatus=marketData?.fred?.status==='loaded' ? t('fredConnected') : t('fredNotConnected');
  $('#fredGrid')?.setAttribute('aria-label',fredStatus);
  if(success){
    status.title=`${t('dataUpdated')}: ${formatDate(success)}`;
  }
}
function renderAll(){
  renderMacroCards();
  renderTrend();
  renderFred();
  if(marketData) renderStatus();
  else if($('#lastUpdated')) $('#lastUpdated').textContent=t('updatedNever');
}
async function loadData(showMessage=false){
  const status=$('#macroStatus');
  try{
    const response=await fetch(`data/market-data.json?ts=${Date.now()}`,{cache:'no-store'});
    if(!response.ok) throw new Error(`HTTP ${response.status}`);
    const json=await response.json();
    if(!json || typeof json!=='object' || !json.countries) throw new Error('Unexpected data schema');
    marketData=json;
    renderAll();
    if(showMessage && status) status.textContent=t('reloadDone');
  }catch(error){
    marketData=null;
    renderAll();
    if(status) status.textContent=t('errorLoad');
    console.warn('GVI data file unavailable:',error);
  }
}
function exportCsv(){
  const countries=marketData?.countries||{};
  const rows=[];
  Object.entries(COUNTRY_META).forEach(([code])=>{
    const indicators=countries[code]?.indicators||{};
    INDICATORS.forEach(def=>{
      const item=indicators[def.key]||{};
      if(safeNumber(item.value)===null) return;
      rows.push([
        code,t(COUNTRY_META[code].label),t(def.label),item.value,'%',item.year||'',
        item.source_name||'World Bank Indicators API',statusText(item.status||'loaded')
      ]);
    });
  });
  if(!rows.length){window.alert(t('exportEmpty'));return;}
  const csvCell=value=>`"${String(value??'').replace(/"/g,'""')}"`;
  const content='\uFEFF'+[I18N[language].csvHeader,...rows].map(row=>row.map(csvCell).join(',')).join('\r\n');
  const blob=new Blob([content],{type:'text/csv;charset=utf-8'});
  const url=URL.createObjectURL(blob);
  const anchor=document.createElement('a');
  anchor.href=url;anchor.download=`${t('csvFilename')}-${new Date().toISOString().slice(0,10)}.csv`;
  document.body.appendChild(anchor);anchor.click();anchor.remove();URL.revokeObjectURL(url);
}

function init(){
  const languageSelect=$('#languageSelect');
  languageSelect.addEventListener('change',event=>setLanguage(event.target.value));
  $('#refreshData').addEventListener('click',()=>loadData(true));
  $('#exportCsv').addEventListener('click',exportCsv);
  $('#trendCountry').addEventListener('change',renderTrend);
  $('#trendIndicator').addEventListener('change',renderTrend);
  const menu=$('#menuToggle'),nav=$('#mainNav');
  menu.addEventListener('click',()=>{
    const isOpen=nav.classList.toggle('open');
    menu.setAttribute('aria-expanded',String(isOpen));
  });
  nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
    nav.classList.remove('open');menu.setAttribute('aria-expanded','false');
  }));
  $('#year').textContent=String(new Date().getFullYear());
  let saved='zh';
  try{saved=localStorage.getItem('gvi-language')||'zh';}catch(_){/* local storage may be disabled */}
  setLanguage(saved);
  loadData();
}

document.addEventListener('DOMContentLoaded',init,{once:true});
