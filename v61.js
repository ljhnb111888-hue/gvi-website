(() => {
  'use strict';
  const $ = (selector) => document.querySelector(selector);
  const copy = {
    zh: {
      agentMin: '请至少输入 12 个字符的研究问题。', backendMissing: '后端尚未连接。请先部署 backend，并在 config.js 中设置 apiBaseUrl。',
      agentWorking: '研究团队正在工作：宏观、市场、创业与证据审查角色会分别检索和分析。', agentFail: '研究团队请求失败。请检查后端部署、Gemini API 配置和请求限制。',
      documentMissing: '请先选择 PDF、TXT 或 Markdown 文件。', documentTooLarge: '文件不能超过 10 MB。', documentWorking: '正在安全上传并分析文件…文件只在服务器内存中临时处理。', documentFail: '文件分析失败。请检查文件格式、后端状态和 AI 配置。',
      qualityWorking: '正在读取宏观数据快照并检查字段…', qualityFail: '无法读取 data/market-data.json。请通过网站地址打开页面，而不是直接使用 file://。',
      qualityLocal: '浏览器本地检查完成。连接后端后，可将检查摘要写入数据库。', qualityRemote: '服务器端数据质量检查完成。', opsWorking: '正在检查后端服务…', opsFail: '后端状态接口不可用。确认服务已部署，且 config.js 中的 apiBaseUrl 正确。',
      agentsPartial: '部分研究角色完成；请阅读失败状态和来源缺口。', agentsFull: '所有研究角色均已完成。', sources: '来源', noSources: '该角色未返回可用引用链接。',
      errorLabel: '错误', warningLabel: '提醒', seriesLabel: '指标序列', countriesLabel: '国家', observationsLabel: '历史观测', qualityLabel: '质量评分',
      apiOnline: '正常', apiOffline: '异常', aiReady: '已配置', aiMissing: '未配置', dbReady: '已连接', dbMissing: '未配置', seconds: '秒', requests: '请求', serverErrors: '服务端错误',
      status: '状态', generated: '生成时间', hash: '文件SHA-256', ephemeral: '临时处理：原始文件不保存', adminProtected: '管理员详细诊断需要服务端授权；不会把管理员密钥放在浏览器。',
      qualityIssue: '问题详情', noIssues: '未发现结构性问题。仍需人工核对数据来源和发布口径。', localMissing: '缺少数值或数据来源的指标',
      navV61: 'V6.1工作台', kicker: 'GVI V6.1 RESEARCH OPERATIONS', title: '研究工作台，让流程真正运行。', intro: '四项可测试的研究与运营工具。连接服务器后启用AI团队和文档分析；数据质量可先在浏览器本地检查。',
      agentsTitle: 'AI 多智能体研究团队', agentsDesc: '宏观、市场、创业与证据审查四个研究角色协同工作。', serverRequired: '需要后端', questionLabel: '研究问题', agentPlaceholder: '例如：比较中美俄人工智能产业生态，并核对官方来源。', runAgents: '运行研究团队', agentsLimit: '多角色模型调用可能产生费用，请注意API使用限制。', agentsWaiting: '等待输入研究问题。',
      docsTitle: 'AI 文件阅读中心', docsDesc: '阅读 PDF、TXT、Markdown，提取要点、数据和待核实事项。', ephemeralBadge: '临时处理', chooseFile: '选择研究文件（最大 10 MB）', analyzeDocument: '分析文件', docsPrivacy: '文件会发送到已配置的Gemini服务分析；GVI不保存原文。不要上传敏感材料。', docsWaiting: '选择文件后开始分析。',
      qualityTitle: '金融数据质量中心', qualityDesc: '检查缺失值、数值类型、年份重复、来源链接和时间字段。', localApi: '本地 / API', seriesCount: '指标序列', issueCount: '待检查问题', qualityScore: '质量评分', runQuality: '检查宏观数据快照', qualitySource: '数据：data/market-data.json', qualityWaiting: '尚未运行检查。',
      opsTitle: '安全与运营监控', opsDesc: '查看API健康状态、运行时间和公开运营统计。', readOnly: '只读状态', apiStatus: 'API 状态', uptime: '运行时间', requestCount: '请求数', aiStatus: 'AI 服务', refreshOps: '检查服务状态', opsAdminNote: '敏感管理诊断需服务端管理员授权。', opsWaiting: '尚未连接后端状态接口。',
      disclosure: 'V6.1 为研究工具原型。上传文件会发送到配置的Gemini服务分析，GVI接口不持久保存原文件；请勿上传个人敏感信息或机构机密。所有数据、引用和结论在发布前必须人工审核。此平台不提供个性化投资建议或交易执行。'
    },
    en: {
      agentMin: 'Please enter a research question with at least 12 characters.', backendMissing: 'The backend is not connected. Deploy backend and set apiBaseUrl in config.js.',
      agentWorking: 'The research team is working across macro, markets, venture and evidence review roles.', agentFail: 'The research team request failed. Check backend deployment, Gemini configuration and rate limits.',
      documentMissing: 'Choose a PDF, TXT or Markdown file first.', documentTooLarge: 'The file must not exceed 10 MB.', documentWorking: 'Uploading and analyzing the file securely… The server processes it temporarily in memory.', documentFail: 'Document analysis failed. Check file format, backend status and AI configuration.',
      qualityWorking: 'Reading the macro snapshot and checking fields…', qualityFail: 'Could not read data/market-data.json. Open this page through the website URL, not file://.',
      qualityLocal: 'Browser-side check completed. Once the backend is connected, the check summary can be saved to the database.', qualityRemote: 'Server-side data quality check completed.', opsWorking: 'Checking backend service…', opsFail: 'The backend status endpoint is unavailable. Check deployment and apiBaseUrl in config.js.',
      agentsPartial: 'Some research roles completed. Review failed roles and evidence gaps.', agentsFull: 'All research roles completed.', sources: 'Sources', noSources: 'This role returned no usable citation links.',
      errorLabel: 'Errors', warningLabel: 'Warnings', seriesLabel: 'Series', countriesLabel: 'Countries', observationsLabel: 'Historical observations', qualityLabel: 'Quality score',
      apiOnline: 'Healthy', apiOffline: 'Unavailable', aiReady: 'Configured', aiMissing: 'Not configured', dbReady: 'Connected', dbMissing: 'Not configured', seconds: 'sec', requests: 'Requests', serverErrors: 'Server errors',
      status: 'Status', generated: 'Generated', hash: 'File SHA-256', ephemeral: 'Temporary processing: original file is not retained', adminProtected: 'Detailed admin diagnostics require server-side authorization. Admin tokens are never placed in the browser.',
      qualityIssue: 'Issues', noIssues: 'No structural issues found. Human review of source rights and publication definitions is still required.', localMissing: 'Indicators missing values or source URLs',
      navV61: 'V6.1 Workbench', kicker: 'GVI V6.1 RESEARCH OPERATIONS', title: 'Research operations, built to work.', intro: 'Four testable research and operations tools. The AI team and document reader require the backend; data quality can also run locally in the browser.',
      agentsTitle: 'AI multi-agent research team', agentsDesc: 'Macro, markets, venture and evidence-review roles work together.', serverRequired: 'Backend required', questionLabel: 'Research question', agentPlaceholder: 'Example: Compare AI startup ecosystems in China, the US and Russia using official sources.', runAgents: 'Run research team', agentsLimit: 'Multi-role model calls may incur API costs and are rate-limited.', agentsWaiting: 'Waiting for a research question.',
      docsTitle: 'AI document reader', docsDesc: 'Read PDF, TXT and Markdown files; extract key points, figures and review items.', ephemeralBadge: 'Ephemeral', chooseFile: 'Choose a research file (max 10 MB)', analyzeDocument: 'Analyze document', docsPrivacy: 'Sent to the configured Gemini service for analysis; GVI does not retain the original. Do not upload sensitive files.', docsWaiting: 'Choose a file to begin.',
      qualityTitle: 'Financial data quality center', qualityDesc: 'Check missing values, numeric types, duplicate years, source links and timestamps.', localApi: 'Local / API', seriesCount: 'Series', issueCount: 'Issues', qualityScore: 'Quality score', runQuality: 'Check macro snapshot', qualitySource: 'Dataset: data/market-data.json', qualityWaiting: 'No check has been run yet.',
      opsTitle: 'Security and operations', opsDesc: 'View API health, uptime and safe public service metrics.', readOnly: 'Read-only', apiStatus: 'API status', uptime: 'Uptime', requestCount: 'Requests', aiStatus: 'AI service', refreshOps: 'Check service status', opsAdminNote: 'Sensitive admin diagnostics require server-side authorization.', opsWaiting: 'Backend status endpoint has not been checked.',
      disclosure: 'V6.1 is a research-tool prototype. Uploaded files are sent to the configured Gemini service for analysis; the GVI API does not persist the original file. Do not upload sensitive personal information or institutional secrets. Human review is required before publication. This platform does not provide personalized investment advice or execute trades.'
    },
    ru: {
      agentMin: 'Введите исследовательский вопрос длиной не менее 12 символов.', backendMissing: 'Сервер не подключён. Разверните backend и укажите apiBaseUrl в config.js.',
      agentWorking: 'Исследовательская команда анализирует макроэкономику, рынки, стартапы и качество источников.', agentFail: 'Не удалось выполнить запрос. Проверьте сервер, Gemini и ограничения запросов.',
      documentMissing: 'Сначала выберите PDF, TXT или Markdown-файл.', documentTooLarge: 'Размер файла не должен превышать 10 МБ.', documentWorking: 'Файл безопасно загружается и анализируется… Сервер временно обрабатывает его в памяти.', documentFail: 'Не удалось проанализировать файл. Проверьте формат, сервер и настройки AI.',
      qualityWorking: 'Чтение макроданных и проверка полей…', qualityFail: 'Не удалось прочитать data/market-data.json. Откройте страницу через сайт, а не file://.',
      qualityLocal: 'Локальная проверка браузером завершена. После подключения backend результат можно сохранять в базу.', qualityRemote: 'Серверная проверка качества данных завершена.', opsWorking: 'Проверка backend…', opsFail: 'Endpoint статуса недоступен. Проверьте deployment и apiBaseUrl в config.js.',
      agentsPartial: 'Некоторые роли завершили работу. Проверьте ошибки и пробелы в источниках.', agentsFull: 'Все исследовательские роли завершили работу.', sources: 'Источники', noSources: 'Эта роль не вернула пригодных ссылок.',
      errorLabel: 'Ошибки', warningLabel: 'Предупреждения', seriesLabel: 'Ряды', countriesLabel: 'Страны', observationsLabel: 'Исторические наблюдения', qualityLabel: 'Оценка качества',
      apiOnline: 'Работает', apiOffline: 'Недоступен', aiReady: 'Настроен', aiMissing: 'Не настроен', dbReady: 'Подключена', dbMissing: 'Не настроена', seconds: 'сек.', requests: 'Запросы', serverErrors: 'Ошибки сервера',
      status: 'Статус', generated: 'Создано', hash: 'SHA-256 файла', ephemeral: 'Временная обработка: исходный файл не сохраняется', adminProtected: 'Подробная диагностика требует серверной авторизации администратора. Токен не размещается в браузере.',
      qualityIssue: 'Проблемы', noIssues: 'Структурных проблем не найдено. Права на источники и определения публикации всё равно нужно проверить вручную.', localMissing: 'Показатели без значения или URL источника',
      navV61: 'Рабочая среда V6.1', kicker: 'GVI V6.1 RESEARCH OPERATIONS', title: 'Исследовательская среда, готовая к работе.', intro: 'Четыре инструмента исследования и мониторинга. Команда AI и чтение документов требуют backend; качество данных можно проверить в браузере.',
      agentsTitle: 'Мультиагентная AI-команда', agentsDesc: 'Макроэкономика, рынки, венчурные проекты и проверка источников.', serverRequired: 'Нужен backend', questionLabel: 'Исследовательский вопрос', agentPlaceholder: 'Например: сравнить экосистемы AI-стартапов Китая, США и России по официальным источникам.', runAgents: 'Запустить команду', agentsLimit: 'Вызовы нескольких AI-ролей могут стоить денег и ограничены по частоте.', agentsWaiting: 'Ожидание исследовательского вопроса.',
      docsTitle: 'AI-анализ документов', docsDesc: 'PDF, TXT и Markdown: ключевые тезисы, цифры и вопросы для проверки.', ephemeralBadge: 'Временная обработка', chooseFile: 'Выберите файл (до 10 МБ)', analyzeDocument: 'Анализировать файл', docsPrivacy: 'Файл отправляется в настроенный сервис Gemini; GVI не сохраняет оригинал. Не загружайте чувствительные файлы.', docsWaiting: 'Выберите файл для начала.',
      qualityTitle: 'Контроль качества финансовых данных', qualityDesc: 'Пропуски, типы чисел, повторные годы, ссылки и временные метки.', localApi: 'Локально / API', seriesCount: 'Ряды', issueCount: 'Проблемы', qualityScore: 'Оценка качества', runQuality: 'Проверить макроданные', qualitySource: 'Набор: data/market-data.json', qualityWaiting: 'Проверка ещё не запускалась.',
      opsTitle: 'Безопасность и мониторинг', opsDesc: 'Состояние API, время работы и безопасная публичная статистика.', readOnly: 'Только чтение', apiStatus: 'Статус API', uptime: 'Время работы', requestCount: 'Запросы', aiStatus: 'AI-сервис', refreshOps: 'Проверить сервис', opsAdminNote: 'Административная диагностика требует серверной авторизации.', opsWaiting: 'Статус backend ещё не проверялся.',
      disclosure: 'V6.1 — прототип исследовательских инструментов. Файлы отправляются в настроенный сервис Gemini для анализа; API GVI не сохраняет оригинал. Не загружайте чувствительные персональные или внутренние данные организации. Перед публикацией нужна проверка человеком. Платформа не предоставляет персональных инвестиционных рекомендаций и не исполняет сделки.'
    }
  };

  const lang = () => $('#lang')?.value || 'zh';
  const t = key => copy[lang()]?.[key] || copy.en[key] || key;
  const apiBase = () => String(window.GVI_CONFIG?.apiBaseUrl || '').replace(/\/$/, '');
  const setText = (selector, value) => { const el = $(selector); if (el) el.textContent = value; };
  const setBusy = (button, busy, label) => { if (!button) return; button.disabled = busy; if (label) button.textContent = label; };

  function applyLanguage() {
    document.querySelectorAll('[data-v61]').forEach(el => { const key = el.dataset.v61; if (copy[lang()]?.[key]) el.textContent = copy[lang()][key]; });
    document.querySelectorAll('[data-v61-placeholder]').forEach(el => { const key = el.dataset.v61Placeholder; if (copy[lang()]?.[key]) el.placeholder = copy[lang()][key]; });
  }
  $('#lang')?.addEventListener('change', applyLanguage);
  applyLanguage();

  async function apiRequest(path, options = {}) {
    if (!apiBase()) throw new Error('BACKEND_NOT_CONFIGURED');
    const response = await fetch(`${apiBase()}${path}`, options);
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.error || `HTTP ${response.status}`);
    return payload;
  }

  function appendText(parent, tag, text, className) {
    const node = document.createElement(tag);
    node.textContent = text;
    if (className) node.className = className;
    parent.append(node);
    return node;
  }

  function appendSources(parent, sources) {
    if (!Array.isArray(sources) || !sources.length) {
      appendText(parent, 'p', t('noSources'));
      return;
    }
    appendText(parent, 'h5', t('sources'));
    const list = document.createElement('ul');
    for (const source of sources) {
      try {
        const url = new URL(source.url);
        if (!['https:', 'http:'].includes(url.protocol)) continue;
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = url.href; a.target = '_blank'; a.rel = 'noopener noreferrer';
        a.textContent = source.title || url.hostname;
        li.append(a); list.append(li);
      } catch { /* Skip malformed provider source links. */ }
    }
    parent.append(list);
  }

  async function runAgentTeam() {
    const question = $('#v61AgentQuestion').value.trim();
    const output = $('#v61AgentOutput');
    const button = $('#v61RunAgents');
    if (question.length < 12) { output.textContent = t('agentMin'); return; }
    setBusy(button, true, t('agentWorking'));
    output.textContent = t('agentWorking');
    try {
      const data = await apiRequest('/api/agents/research', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, language: lang() })
      });
      output.replaceChildren();
      appendText(output, 'p', data.status === 'completed' ? t('agentsFull') : t('agentsPartial'));
      appendText(output, 'p', data.answer || '');
      for (const agent of data.agent_outputs || []) {
        const card = document.createElement('section'); card.className = 'agent-result';
        appendText(card, 'h4', `${agent.title || agent.key} · ${agent.status}`);
        if (agent.answer) appendText(card, 'p', agent.answer);
        appendSources(card, agent.sources);
        output.append(card);
      }
      if (data.limitations) appendText(output, 'p', data.limitations);
    } catch (error) {
      output.textContent = error.message === 'BACKEND_NOT_CONFIGURED' ? t('backendMissing') : `${t('agentFail')}\n${error.message}`;
    } finally { setBusy(button, false, t('runAgents')); }
  }
  $('#v61RunAgents')?.addEventListener('click', runAgentTeam);

  async function analyzeDocument() {
    const file = $('#v61Document')?.files?.[0];
    const output = $('#v61DocumentOutput');
    const button = $('#v61AnalyzeDocument');
    if (!file) { output.textContent = t('documentMissing'); return; }
    if (file.size > 10 * 1024 * 1024) { output.textContent = t('documentTooLarge'); return; }
    const form = new FormData();
    form.append('document', file, file.name);
    form.append('language', lang());
    setBusy(button, true, t('documentWorking'));
    output.textContent = t('documentWorking');
    try {
      const data = await apiRequest('/api/documents/analyze', { method: 'POST', body: form });
      output.replaceChildren();
      appendText(output, 'p', `${t('status')}: ${data.status} · ${data.filename || file.name}`);
      appendText(output, 'p', data.analysis || '');
      appendText(output, 'p', `${t('hash')}: ${data.sha256 || '—'}`);
      appendText(output, 'p', t('ephemeral'));
      if (data.note) appendText(output, 'p', data.note);
    } catch (error) {
      output.textContent = error.message === 'BACKEND_NOT_CONFIGURED' ? t('backendMissing') : `${t('documentFail')}\n${error.message}`;
    } finally { setBusy(button, false, t('analyzeDocument')); }
  }
  $('#v61AnalyzeDocument')?.addEventListener('click', analyzeDocument);

  function localQualityReport(snapshot) {
    const issues = [];
    const codes = ['CHN', 'USA', 'RUS'];
    const indicators = ['gdp_growth', 'inflation', 'unemployment'];
    let presentSeries = 0, missing = 0, observations = 0;
    for (const code of codes) {
      const country = snapshot?.countries?.[code];
      if (!country) { issues.push(`${code}: country record missing`); continue; }
      for (const key of indicators) {
        const item = country.indicators?.[key];
        if (!item) { missing += 1; issues.push(`${code}.${key}: series missing`); continue; }
        presentSeries += 1;
        if (item.value == null || !Number.isFinite(Number(item.value))) { missing += 1; issues.push(`${code}.${key}: latest value missing or not numeric`); }
        if (!item.source_url) { issues.push(`${code}.${key}: source URL missing`); }
        const years = new Set();
        for (const point of item.history || []) {
          observations += 1;
          if (years.has(Number(point.year))) issues.push(`${code}.${key}: duplicate year ${point.year}`);
          years.add(Number(point.year));
          if (!Number.isFinite(Number(point.value))) issues.push(`${code}.${key}: invalid historical value`);
        }
      }
    }
    const score = Math.max(0, Math.round(100 - (issues.length * 5)));
    return { overall_status: issues.length ? 'warning' : 'ok', score, summary: { presentSeries, missing, observations }, issues: issues.slice(0, 20), mode: 'browser_local' };
  }

  async function runQuality() {
    const button = $('#v61RunQuality');
    const output = $('#v61QualityOutput');
    setBusy(button, true, t('qualityWorking'));
    output.textContent = t('qualityWorking');
    try {
      const response = await fetch('data/market-data.json', { cache: 'no-store' });
      if (!response.ok) throw new Error('SNAPSHOT_FETCH_FAILED');
      const snapshot = await response.json();
      let report;
      if (apiBase()) {
        report = await apiRequest('/api/quality/check', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ snapshot }) });
        report.mode = 'server';
      } else {
        report = localQualityReport(snapshot);
      }
      const issueCount = report.issues?.length ?? 0;
      const stats = $('#v61QualityStats');
      stats.children[0].querySelector('b').textContent = String(report.summary?.presentSeries ?? report.checks?.presentSeries ?? '—');
      stats.children[1].querySelector('b').textContent = String(issueCount);
      stats.children[2].querySelector('b').textContent = `${report.score ?? '—'}/100`;
      output.replaceChildren();
      appendText(output, 'p', report.mode === 'server' ? t('qualityRemote') : t('qualityLocal'));
      appendText(output, 'p', `${t('status')}: ${report.overall_status} · ${t('qualityLabel')}: ${report.score ?? '—'}/100`);
      if (report.issues?.length) {
        appendText(output, 'h5', `${t('qualityIssue')} (${report.issues.length})`);
        for (const issue of report.issues.slice(0, 12)) {
          const detail = typeof issue === 'string' ? issue : `[${issue.severity}] ${issue.path}: ${issue.message}`;
          appendText(output, 'p', detail);
        }
      } else appendText(output, 'p', t('noIssues'));
    } catch (error) {
      output.textContent = error.message === 'SNAPSHOT_FETCH_FAILED' ? t('qualityFail') : `${t('qualityFail')}\n${error.message}`;
    } finally { setBusy(button, false, t('runQuality')); }
  }
  $('#v61RunQuality')?.addEventListener('click', runQuality);

  async function refreshOps() {
    const button = $('#v61RefreshOps');
    const output = $('#v61OpsOutput');
    setBusy(button, true, t('opsWorking'));
    output.textContent = t('opsWorking');
    try {
      const data = await apiRequest('/api/ops/status');
      const stats = $('#v61OpsStats');
      const cells = [...stats.children];
      cells[0].querySelector('b').textContent = data.status === 'ok' ? t('apiOnline') : t('apiOffline');
      cells[1].querySelector('b').textContent = `${data.uptime_seconds ?? '—'} ${t('seconds')}`;
      cells[2].querySelector('b').textContent = String(data.public_metrics?.requests ?? '—');
      cells[3].querySelector('b').textContent = data.ai_available ? t('aiReady') : t('aiMissing');
      output.replaceChildren();
      appendText(output, 'p', `${t('status')}: ${data.status}`);
      appendText(output, 'p', `${t('requests')}: ${data.public_metrics?.requests ?? '—'} · ${t('serverErrors')}: ${data.public_metrics?.server_errors ?? '—'}`);
      appendText(output, 'p', `PostgreSQL: ${data.database_available ? t('dbReady') : t('dbMissing')}`);
      appendText(output, 'p', `${t('generated')}: ${data.timestamp || '—'}`);
      appendText(output, 'p', t('adminProtected'));
    } catch (error) {
      output.textContent = error.message === 'BACKEND_NOT_CONFIGURED' ? t('backendMissing') : `${t('opsFail')}\n${error.message}`;
      const stats = $('#v61OpsStats');
      [...stats.children].forEach(cell => { cell.querySelector('b').textContent = '—'; });
    } finally { setBusy(button, false, t('refreshOps')); }
  }
  $('#v61RefreshOps')?.addEventListener('click', refreshOps);
})();
