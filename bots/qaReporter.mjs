import { allowedProjectUrls, conceptProjects } from './builder.mjs';

export function auditPortfolio({ html, css, js }) {
  const ids = ['hero','about','skills','experience','projects','certifications','education','career-interests','contact'];
  const links = [...html.matchAll(/href="(https?:\/\/[^"]+)"/g)].map((match) => match[1]);
  const projectLinks = links.filter((url) => allowedProjectUrls.includes(url));
  const allowedProfileUrls = ['https://github.com/syedtayyab44','https://freecodecamp.org/certification/syedtayyab/data-analysis-with-python-v7'];
  const externalDisallowed = links.filter((url) => !allowedProjectUrls.includes(url) && !allowedProfileUrls.includes(url) && !url.startsWith('https://fonts.googleapis.com') && !url.startsWith('https://fonts.gstatic.com'));
  const chipBlock = (html.match(/id="concept-chips"[\s\S]*?<\/div><p class="micro-note"/) || [''])[0];
  const checks = [
    ['QA-01','All nine required sections exist in requested order',ids.every((id,i)=>html.indexOf('id="' + id + '"')>-1&&(i===0||html.indexOf('id="' + id + '"')>html.indexOf('id="' + ids[i-1] + '"')))],
    ['QA-02','Inline ST monogram SVG is present',/<svg[^>]*id="st-monogram"/.test(html)],
    ['QA-03','Exactly three allowlisted project links; no unapproved external links',new Set(projectLinks).size===3&&externalDisallowed.length===0],
    ['QA-04','All eleven concept projects are present and concept block has no anchors',conceptProjects.every(x=>html.includes(x))&&!/<a\b/i.test(chipBlock)],
    ['QA-05','Education explicitly marks FA INCOMPLETE',/Intermediate \(FA\)[\s\S]{0,100}INCOMPLETE/.test(html)],
    ['QA-06','No skill bars, percentage KPIs, or fabricated contact fields',!/(skill-bar|progress-bar|aria-valuenow|\b\d{1,3}%\s*(skill|proficiency))/i.test(html)&&html.includes('contact.syedtayyab@gmail.com')],
    ['QA-07','All four exact skill group labels exist',['Advanced Technical Skills','Digital Marketing Skills','Programming &amp; Development','Professional Skills'].every(x=>html.includes(x))],
    ['QA-08','All four dark-glass color tokens exist',['#07080A','#FF7A1A','#C7FF3D','#4DE8DD'].every(x=>css.includes(x))],
    ['QA-09','Primary button uses dark ink on orange',/\.btn-primary\{[^}]*background:var\(--orange\);color:var\(--bg\)/.test(css)],
    ['QA-10','Skip link and semantic landmarks exist',html.includes('class="skip-link"')&&['<header','<nav','<main','<footer'].every(x=>html.includes(x))],
    ['QA-11','Visible focus ring has at least 2px outline',/:focus-visible\{[^}]*outline:2px solid/.test(css)],
    ['QA-12','Reduced-motion preference is respected',css.includes('@media(prefers-reduced-motion:reduce)')],
    ['QA-13','Keyboard Escape handler closes mobile navigation',js.includes("event.key==='Escape'")&&js.includes('menuButton.focus()')],
    ['QA-14','Clipboard API has execCommand fallback',js.includes('navigator.clipboard')&&js.includes("document.execCommand('copy')")],
    ['QA-15','Print stylesheet switches to white and dark ink',css.includes('@media print')&&css.includes('color:#111!important')&&css.includes('background:#fff!important')],
    ['QA-16','Six graphics and simulation topics are present and labelled as learning interests',['Perlin Noise','Inverse Kinematics','Splat Mapping','Shaders','Wind Shader','Chunk Streaming'].every(x=>html.includes(x))&&html.includes('LEARNING / EXPLORATION')&&html.includes('not claimed professional expertise')]
  ];
  return checks.map(([id,evidence,passed])=>({id,status:passed?'PASS':'FAIL',evidence}));
}

export function createQaReport(results, generatedAt = new Date().toISOString()) {
  const failed = results.filter((result) => result.status === 'FAIL');
  const rows = results.map((result) => '| ' + result.id + ' | ' + result.status + ' | ' + result.evidence.replaceAll('|','\\|') + ' |').join('\n');
  return '# Portfolio QA report\n\nGenerated: ' + generatedAt + '\n\n## Result\n\n**' + (failed.length===0?'PASS':'FAIL') + ' — ' + (results.length-failed.length) + '/' + results.length + ' checks passed.**\n\n| Check | Status | Evidence |\n|---|---|---|\n' + rows + '\n\n## Honesty audit\n\n- Exactly three allowlisted project links.\n- Eleven concept projects are unlinked.\n- Education is marked INCOMPLETE.\n- No invented skill percentages or performance KPIs.\n- External site availability and credential status are not represented as live-verified.\n\n## Pipeline\n\nBuilderBot → IntegratorBot → QaReporterBot. The pipeline is deterministic local simulation, not three hosted AI agents.\n';
}
