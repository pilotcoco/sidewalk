/** Local-only production QA. Query ?qa=normal|slow|missing|reduced resets the
 * fixture profile; these profiles are not part of the built application.
 * No writes to catalog, browser storage, or build output. */
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { dirname, extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '../dist');
const catalog = JSON.parse(await readFile(resolve(root, '../src/data/products/products.json'), 'utf8'));
const slowImage = catalog[0].images[0].src;
const types = { '.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.json':'application/json', '.png':'image/png', '.webp':'image/webp', '.svg':'image/svg+xml', '.ico':'image/x-icon' };
let profile = 'normal';
const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://127.0.0.1:5174');
    if (['normal','slow','missing','reduced'].includes(url.searchParams.get('qa'))) profile = url.searchParams.get('qa');
    const requestProfile = profile;
    const pathname = decodeURIComponent(url.pathname);
    let path = resolve(root, `.${pathname}`);
    if (path !== root && !path.startsWith(root + sep)) { res.writeHead(404).end(); return; }
    if (pathname === slowImage && requestProfile === 'missing') { res.writeHead(404, { 'Cache-Control':'no-store' }).end(); return; }
    if (pathname === slowImage && requestProfile === 'slow') await new Promise(resolve => setTimeout(resolve, 6000));
    try { if (!(await stat(path)).isFile()) throw new Error('route'); }
    catch {
      if (pathname.startsWith('/assets/')) { res.writeHead(404).end(); return; }
      path = resolve(root, 'index.html');
    }
    let data = await readFile(path);
    const extension = extname(path);
    if (requestProfile === 'reduced' && (extension === '.js' || extension === '.css')) {
      // Exercise the actual generated reduced branches without changing OS
      // preferences or adding controls/overrides to the product itself.
      data = Buffer.from(data.toString().replace(/prefers-reduced-motion:\s*no-preference/g, 'max-width:0px').replace(/prefers-reduced-motion:\s*reduce/g, 'min-width:0px'));
    }
    res.writeHead(200, { 'Content-Type':types[extension] ?? 'application/octet-stream', 'Cache-Control':'no-store' });
    res.end(data);
  } catch { res.writeHead(500).end('Preview fixture failed.'); }
});
server.listen(5174, '127.0.0.1', () => process.stdout.write(`Production QA preview http://127.0.0.1:5174/ (delayed / missing image: ${slowImage})\n`));
for (const signal of ['SIGINT','SIGTERM']) process.on(signal, () => server.close(() => process.exit(0)));
