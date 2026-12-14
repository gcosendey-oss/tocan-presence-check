const COPY = {
  en: {
    title: 'Tocan Presence Check',
    score: 'Score',
    grade: 'Grade',
    url: 'URL',
    checkedAt: 'Checked at',
    passed: 'passed',
    warnings: 'warnings',
    failed: 'failed',
    check: 'Check',
    status: 'Status',
    points: 'Points',
    evidence: 'Evidence',
    nextSteps: 'Priority fixes',
    noFixes: 'No priority fixes found by this audit.',
    disclaimer: 'This audit checks public website signals. It does not guarantee ranking or recommendation by any AI assistant.',
    statuses: { pass: 'PASS', warn: 'WARN', fail: 'FAIL' }
  },
  'pt-BR': {
    title: 'Tocan Presence Check',
    score: 'Nota',
    grade: 'Conceito',
    url: 'URL',
    checkedAt: 'Verificado em',
    passed: 'aprovados',
    warnings: 'alertas',
    failed: 'reprovados',
    check: 'Verificação',
    status: 'Status',
    points: 'Pontos',
    evidence: 'Evidência',
    nextSteps: 'Correções prioritárias',
    noFixes: 'Nenhuma correção prioritária foi encontrada nesta auditoria.',
    disclaimer: 'Esta auditoria verifica sinais públicos do site. Ela não garante posição nem recomendação por qualquer assistente de IA.',
    statuses: { pass: 'OK', warn: 'ALERTA', fail: 'FALHA' }
  }
};

function copyFor(report) {
  return COPY[report.language] || COPY.en;
}

function escapeMarkdown(value = '') {
  return String(value).replace(/\|/g, '\\|').replace(/\n/g, ' ');
}

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function toMarkdown(report) {
  const copy = copyFor(report);
  const fixes = report.checks
    .filter((check) => check.status !== 'pass')
    .sort((a, b) => (b.points - b.earned) - (a.points - a.earned));
  const lines = [
    `# ${copy.title}`,
    '',
    `**${copy.score}: ${report.score}/100 (${copy.grade} ${report.grade})**`,
    '',
    `- ${copy.url}: ${report.finalUrl}`,
    `- ${copy.checkedAt}: ${report.fetchedAt}`,
    `- ${report.summary.passed} ${copy.passed} · ${report.summary.warnings} ${copy.warnings} · ${report.summary.failed} ${copy.failed}`,
    '',
    `| ${copy.check} | ${copy.status} | ${copy.points} | ${copy.evidence} |`,
    '|---|---:|---:|---|'
  ];

  let currentCategory = '';
  for (const check of report.checks) {
    if (check.categoryLabel !== currentCategory) {
      currentCategory = check.categoryLabel;
      lines.push(`| **${escapeMarkdown(currentCategory)}** |  |  |  |`);
    }
    lines.push(`| ${escapeMarkdown(check.label)} | ${copy.statuses[check.status]} | ${check.earned}/${check.points} | ${escapeMarkdown(check.evidence)} |`);
  }

  lines.push('', `## ${copy.nextSteps}`, '');
  if (fixes.length) {
    fixes.forEach((check, index) => {
      lines.push(`${index + 1}. **${check.label}:** ${check.recommendation}`);
    });
  } else {
    lines.push(copy.noFixes);
  }
  lines.push('', `> ${copy.disclaimer}`, '');
  return lines.join('\n');
}

export function toHtml(report) {
  const copy = copyFor(report);
  const fixes = report.checks
    .filter((check) => check.status !== 'pass')
    .sort((a, b) => (b.points - b.earned) - (a.points - a.earned));
  const rows = report.checks.map((check) => `
        <tr>
          <td><strong>${escapeHtml(check.label)}</strong><small>${escapeHtml(check.categoryLabel)}</small></td>
          <td><span class="status ${check.status}">${escapeHtml(copy.statuses[check.status])}</span></td>
          <td>${check.earned}/${check.points}</td>
          <td>${escapeHtml(check.evidence)}</td>
        </tr>`).join('');
  const fixItems = fixes.length
    ? fixes.map((check) => `<li><strong>${escapeHtml(check.label)}:</strong> ${escapeHtml(check.recommendation)}</li>`).join('')
    : `<li>${escapeHtml(copy.noFixes)}</li>`;

  return `<!doctype html>
<html lang="${escapeHtml(report.language)}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(copy.title)} — ${escapeHtml(report.finalUrl)}</title>
  <style>
    :root { color-scheme: light; font-family: Inter, ui-sans-serif, system-ui, sans-serif; }
    body { margin: 0; background: #fff8ee; color: #17211b; }
    main { max-width: 960px; margin: 0 auto; padding: 40px 20px 64px; }
    .hero { background: #17211b; color: white; border-radius: 28px; padding: 32px; }
    .score { font-size: clamp(56px, 12vw, 104px); line-height: 1; font-weight: 900; }
    .score small { font-size: .32em; color: #a6f3be; }
    a { color: #0a6b3a; overflow-wrap: anywhere; }
    .hero a { color: #a6f3be; }
    table { width: 100%; border-collapse: collapse; background: white; border-radius: 20px; overflow: hidden; margin-top: 28px; }
    th, td { padding: 14px; border-bottom: 1px solid #eadfce; text-align: left; vertical-align: top; }
    td small { display: block; color: #66736a; margin-top: 3px; }
    .status { display: inline-block; border-radius: 999px; padding: 4px 9px; font-size: 12px; font-weight: 800; }
    .pass { background: #dcf8e2; color: #075c31; }
    .warn { background: #fff0c2; color: #7a5200; }
    .fail { background: #ffe0dc; color: #8f1d12; }
    section { background: white; border-radius: 20px; padding: 8px 28px 24px; margin-top: 28px; }
    li { margin: 12px 0; line-height: 1.5; }
    footer { color: #66736a; line-height: 1.5; margin-top: 24px; }
    @media (max-width: 680px) { th:nth-child(4), td:nth-child(4) { display: none; } .hero { padding: 24px; } }
  </style>
</head>
<body>
  <main>
    <div class="hero">
      <h1>${escapeHtml(copy.title)}</h1>
      <div class="score">${report.score}<small>/100 · ${escapeHtml(report.grade)}</small></div>
      <p><a href="${escapeHtml(report.finalUrl)}">${escapeHtml(report.finalUrl)}</a></p>
      <p>${report.summary.passed} ${escapeHtml(copy.passed)} · ${report.summary.warnings} ${escapeHtml(copy.warnings)} · ${report.summary.failed} ${escapeHtml(copy.failed)}</p>
    </div>
    <table>
      <thead><tr><th>${escapeHtml(copy.check)}</th><th>${escapeHtml(copy.status)}</th><th>${escapeHtml(copy.points)}</th><th>${escapeHtml(copy.evidence)}</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <section>
      <h2>${escapeHtml(copy.nextSteps)}</h2>
      <ol>${fixItems}</ol>
    </section>
    <footer>${escapeHtml(copy.disclaimer)}<br>${escapeHtml(copy.checkedAt)}: ${escapeHtml(report.fetchedAt)}</footer>
  </main>
</body>
</html>
`;
}
