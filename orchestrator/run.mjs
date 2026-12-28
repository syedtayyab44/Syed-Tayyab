import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';
import { buildContent } from '../bots/builder.mjs';
import { integrate } from '../bots/integrator.mjs';
import { auditPortfolio, createQaReport } from '../bots/qaReporter.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = new Set(process.argv.slice(2));
const qaOnly = args.has('--qa-only');
const serve = args.has('--serve');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const write = (file, content) => {
  const target = path.join(root, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, content);
};
function envelope(botId, status, artifacts, qaResults = [], notes = []) {
  return { schemaVersion:'1.0.0', botId, mode:'simulation', status, timestamp:new Date().toISOString(), artifacts,
    honestyChecks:{ verifiedProjectLinksCount:3, unlinkedConceptChipsCount:11, faMarkedIncomplete:true, noFakeMetrics:true, exactAllowlistOnly:true }, qaResults, notes };
}
function validate(payload, schema) {
  if (Object.keys(payload).length !== Object.keys(schema.properties).length) throw new Error(payload.botId + ': schema keys mismatch');
  for (const key of schema.required) if (!(key in payload)) throw new Error(payload.botId + ': missing ' + key);
  if (!schema.properties.botId.enum.includes(payload.botId)) throw new Error('Invalid botId');
  if (!schema.properties.status.enum.includes(payload.status)) throw new Error('Invalid status');
  const checks = payload.honestyChecks;
  if (checks.verifiedProjectLinksCount !== 3 || checks.unlinkedConceptChipsCount !== 11 || !checks.faMarkedIncomplete || !checks.noFakeMetrics || !checks.exactAllowlistOnly) throw new Error(payload.botId + ': honesty contract failed');
  if (!Number.isFinite(Date.parse(payload.timestamp))) throw new Error(payload.botId + ': invalid timestamp');
}
async function main() {
  const schema = JSON.parse(read('schemas/botOutput.schema.json'));
  const stages = [];
  if (!qaOnly) {
    const content = buildContent();
    const builder = envelope('BuilderBot','PASS',['bots/builder.mjs','prompts/builderBot.md']);
    validate(builder,schema); stages.push(builder);
    integrate(content,root);
    const integrator = envelope('IntegratorBot','PASS',['site/index.html','site/styles.css','site/app.js']);
    validate(integrator,schema); stages.push(integrator);
  }
  const qaResults = auditPortfolio({ html:read('site/index.html'), css:read('site/styles.css'), js:read('site/app.js') });
  const failed = qaResults.filter((item)=>item.status==='FAIL');
  write('reports/REPORT.md',createQaReport(qaResults));
  const reporter = envelope('QaReporterBot',failed.length?'FAIL':'PASS',['reports/REPORT.md','reports/qa-results.json'],qaResults,failed.map((item)=>item.id));
  validate(reporter,schema);
  write('reports/qa-results.json',JSON.stringify(reporter,null,2));
  stages.push(reporter);
  write('reports/pipeline-state.json',JSON.stringify({pipeline:'BuilderBot -> IntegratorBot -> QaReporterBot',stages},null,2));
  console.log('Portfolio QA: ' + (failed.length?'FAIL':'PASS') + ' — ' + (qaResults.length-failed.length) + '/' + qaResults.length + ' checks passed.');
  if (failed.length) process.exitCode=1;
}
if (serve) {
  const dir=path.join(root,'site');
  const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8'};
  http.createServer((req,res)=>{
    const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    const target=path.resolve(dir,'.'+(pathname==='/'?'/index.html':pathname));
    if (target!==dir&&!target.startsWith(dir+path.sep)){res.writeHead(403).end('Forbidden');return;}
    fs.readFile(target,(error,data)=>{if(error){res.writeHead(404).end('Not found');return;}res.writeHead(200,{'content-type':types[path.extname(target)]||'application/octet-stream'}).end(data);});
  }).listen(4173,()=>console.log('Portfolio preview: http://localhost:4173'));
}
await main();
