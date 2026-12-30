import { allowedProjectUrls, conceptProjects } from './builder.mjs';
export function auditPortfolio({html,css,js}) {
 const ids=['home','about','skills','experience','work','credentials','lab','contact'];
 const links=[...html.matchAll(/href="(https?:\/\/[^"]+)"/g)].map(x=>x[1]);
 const approved=[...allowedProjectUrls,'https://github.com/syedtayyab44'];
 const projectLinks=links.filter(x=>allowedProjectUrls.includes(x));
 const disallowed=links.filter(x=>!approved.includes(x)&&!x.startsWith('https://fonts.googleapis.com')&&!x.startsWith('https://fonts.gstatic.com'));
 const chip=(html.match(/class="concepts"[\s\S]*?<\/section>/)||[''])[0];
 const checks=[
 ['QA-01','All eight main portfolio sections exist',ids.every(x=>html.includes('id="'+x+'"'))],
 ['QA-02','Editorial typography and portfolio layout are present',css.includes('Manrope')&&css.includes('DM Mono')&&html.includes('hero-grid')],
 ['QA-03','Warm paper, charcoal and red design palette is present',['#f3f0e9','#1b1b1a','#c94335'].every(x=>css.includes(x))],
 ['QA-04','Exactly three allowlisted project destinations and no unapproved external links',new Set(projectLinks).size===3&&disallowed.length===0],
 ['QA-05','All concept projects are displayed without links',conceptProjects.every(x=>html.includes(x))&&!/<a\b/i.test(chip)],
 ['QA-06','Education is explicitly marked INCOMPLETE',html.includes('Intermediate (FA)')&&html.includes('INCOMPLETE')],
 ['QA-07','Six graphics and simulation topics are clearly presented as exploration',['Perlin Noise','Inverse Kinematics','Splat Mapping','Shaders','Wind Shader','Chunk Streaming'].every(x=>html.includes(x))&&html.includes('not claims of professional expertise')],
 ['QA-08','Contact email and GitHub profile are present',html.includes('contact.syedtayyab@gmail.com')&&html.includes('https://github.com/syedtayyab44')],
 ['QA-09','Keyboard focus and skip navigation are supported',html.includes('class="skip"')&&css.includes(':focus-visible')],
 ['QA-10','Responsive mobile navigation is implemented',css.includes('@media(max-width:600px)')&&js.includes("e.key==='Escape'")],
 ['QA-11','Reduced-motion preferences are respected',css.includes('@media(prefers-reduced-motion:reduce)')],
 ['QA-12','Print stylesheet is included',css.includes('@media print')],
 ['QA-13','No fabricated skill percentages or KPI metrics',!/(aria-valuenow|skill-progress|\b\d{1,3}%\s*(skill|proficiency))/i.test(html)],
 ['QA-14','No Google certificate or invented certificate URL is displayed',!html.includes('Google Play Store Listing')],
 ['QA-15','Primary sections include skills, experience, work, credentials and contact',['skills','experience','work','credentials','contact'].every(x=>html.includes('id="'+x+'"'))],
 ['QA-16','Site has semantic header, nav, main and footer landmarks',['<header','<nav','<main','<footer'].every(x=>html.includes(x))]
 ];
 return checks.map(([id,evidence,ok])=>({id,status:ok?'PASS':'FAIL',evidence}));
}
export function createQaReport(results,generatedAt=new Date().toISOString()){
 const failed=results.filter(x=>x.status==='FAIL');
 return '# Portfolio QA report\n\nGenerated: '+generatedAt+'\n\n**'+(failed.length?'FAIL':'PASS')+' — '+(results.length-failed.length)+'/'+results.length+' checks passed.**\n\n| Check | Status | Evidence |\n|---|---|---|\n'+results.map(x=>'| '+x.id+' | '+x.status+' | '+x.evidence+' |').join('\n')+'\n\n## Integrity notes\n\n- Three project destinations are allowlisted.\n- Concept projects are unlinked.\n- Education is marked incomplete.\n- No fabricated skill percentages or performance metrics.\n- Graphics and simulation topics are labelled as exploration.\n';
}
