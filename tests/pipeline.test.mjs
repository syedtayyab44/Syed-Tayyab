import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { auditPortfolio } from '../bots/qaReporter.mjs';
import { buildContent, allowedProjectUrls, conceptProjects } from '../bots/builder.mjs';
import { integrate } from '../bots/integrator.mjs';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const read=(file)=>fs.readFileSync(path.join(root,file),'utf8');
// Make the test suite independent of a previously generated site directory.
integrate(buildContent(),root);

test('BuilderBot supplies the expected honest profile contract',()=>{
  const content=buildContent();
  assert.equal(content.allowedProjectUrls.length,3);
  assert.equal(content.conceptProjects.length,11);
  assert.match(content.profile.education,/INCOMPLETE/);
  assert.equal(content.profile.email,'contact.syedtayyab@gmail.com');
});
test('project allowlist and concept names remain unique',()=>{
  assert.equal(new Set(allowedProjectUrls).size,3);
  assert.equal(new Set(conceptProjects).size,11);
});
test('generated site passes all portfolio QA checks',()=>{
  const results=auditPortfolio({html:read('site/index.html'),css:read('site/styles.css'),js:read('site/app.js')});
  assert.equal(results.length,16);
  assert.deepEqual(results.filter((result)=>result.status!=='PASS'),[]);
});
test('bot output schema is strict and declares JSON Schema 2020-12',()=>{
  const schema=JSON.parse(read('schemas/botOutput.schema.json'));
  assert.equal(schema.$schema,'https://json-schema.org/draft/2020-12/schema');
  assert.equal(schema.additionalProperties,false);
  assert.deepEqual(schema.properties.botId.enum,['BuilderBot','IntegratorBot','QaReporterBot']);
});
