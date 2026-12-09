// Conferência da LP Móveis de Alvenaria (adaptada do conferir de pergolados).
//   node conferir.cjs            -> index.html e promo.html
const fs = require('fs'); process.chdir(__dirname);
for (const ARQ of ['index.html', 'promo.html']) {
  const h = fs.readFileSync(ARQ, 'utf8'), sc = h.replace(/<!--[\s\S]*?-->/g, '');
  console.log('\n== ' + ARQ);
  const refs = new Set();
  for (const m of sc.matchAll(/(?:src|href|data-zoom)="((?:img|fonts)\/[^"']+)"/g)) refs.add(m[1]);
  for (const m of sc.matchAll(/url\((fonts\/[^)]+)\)/g)) refs.add(m[1]);
  // imagens montadas pelo script (carrosséis e galeria)
  for (const m of sc.matchAll(/\['(\d{3})','/g)) ['carrossel/' + m[1] + '-f', 'carrossel/' + m[1] + '-e', 'fotos/' + m[1]].forEach(r => refs.add('img/' + r + '.webp'));
  const falta = [...refs].filter(r => !fs.existsSync(r));
  console.log('arquivos referenciados:', refs.size, '| faltando:', falta.length ? falta : 'nenhum');
  const ids = {}; for (const m of sc.matchAll(/ id="([^"]+)"/g)) ids[m[1]] = (ids[m[1]] || 0) + 1;
  const dup = Object.entries(ids).filter(([, v]) => v > 1); console.log('ids duplicados:', dup.length ? dup : 'nenhum');
  const usos = [...new Set([...sc.matchAll(/href="#(i-[a-z]+)"/g)].map(m => m[1]))], sym = [...sc.matchAll(/symbol id="(i-[a-z]+)"/g)].map(m => m[1]);
  const semIco = usos.filter(u => !sym.includes(u)); console.log('ícones sem symbol:', semIco.length ? semIco : 'nenhum');
  const tr = h.split(/\r?\n/).map((l, i) => [i + 1, l]).filter(([, l]) => /TROCAR/.test(l) && !/O QUE TROCAR/.test(l));
  console.log('marcadores TROCAR (inclusive em comentário):', tr.length ? '' : 'nenhum'); tr.forEach(([n, l]) => console.log('  linha ' + n + ': ' + l.trim().slice(0, 110)));
  console.log('links de checkout:', [...new Set(h.match(/https:\/\/pay\.wiapy\.com\/[A-Za-z0-9_-]+/g) || [])].join(' '));
  console.log('cashflow:', /cashflow\.mentoriaprocesso\.com\/t\/p\.js\?w=[0-9a-f-]{36}&o=[0-9a-f-]{36}/.test(h) ? 'ok' : (ARQ === 'index.html' ? 'FALTA' : '-'));
  if (ARQ === 'index.html') console.log('seletor do back redirect (pay.wiapy.com):', /a\[href\*="pay\.wiapy\.com"\]/.test(h) ? 'ok' : 'FALTA');
}
