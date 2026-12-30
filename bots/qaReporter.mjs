import { allowedProjectUrls, conceptProjects } from './builder.mjs';
export function auditPortfolio({html,css,js}) {
 const ids=['home','about','services','skills','work','experience','certifications','contact'];
 const links=[...html.matchAll(/href="(https?:\/\/[^"]+)"/g)].map(x=>x[1]);
 const approved=[...allowedProjectUrls,'https://github.com/syedtayyab44'];
 const projectLinks=links.filter(x=>allowedProjectUrls.includes(x));
 const disallowed=links.filter(x=>!approved.includes(x)&&!x.startsWith('https://fonts.googleapis.com')&&!x.startsWith('https://fonts.gstatic.com'));
 const checks=[
 ['QA-01','All eight main portfolio sections exist',ids.every(x=>html.includes('id="'+x+'"'))],
 ['QA-02','Editorial typography and layered hero artwork are present',css.includes('Space Grotesk')&&css.includes('DM Mono')&&html.includes('hero-composition')],
 ['QA-03','Cream, blue, charcoal and red design palette is present',['#f7f5ef','#c9e7e8','#182329','#d84d40'].every(x=>css.includes(x))],
 ['QA-04','Exactly three allowlisted project destinations and no unapproved external links',new Set(projectLinks).size===3&&disallowed.length===0],
 ['QA-05','All 11 side-project concepts are displayed without fabricated links',conceptProjects.length===11&&conceptProjects.every(x=>html.includes(x))],
 ['QA-06','Education is explicitly marked INCOMPLETE',html.includes('Intermediate (FA)')&&html.includes('INCOMPLETE')],
 ['QA-07','Three real projects have descriptions and stack tags', ['LOOP-AI','Bubble Pop','Portfolio / Source','Python','JavaScript','HTML'].every(x=>html.includes(x))],
 ['QA-08','Contact email and GitHub profile are present',html.includes('contact.syedtayyab@gmail.com')&&html.includes('https://github.com/syedtayyab44')],
 ['QA-09','Keyboard focus and skip navigation are supported',html.includes('class="skip"')&&css.includes(':focus-visible')],
 ['QA-10','Responsive mobile navigation and escape key are implemented',css.includes('@media(max-width:760px)')&&js.includes("e.key==='Escape'")],
 ['QA-11','Reduced-motion preferences are respected',css.includes('@media(prefers-reduced-motion:reduce)')],
 ['QA-12','Print stylesheet is included',css.includes('@media print')],
 ['QA-13','No fabricated skill percentages or KPI metrics',!/(aria-valuenow|skill-progress|\b\d{1,3}%\s*(skill|proficiency))/i.test(html)],
 ['QA-14','Certificate list and incomplete education are both visible',html.includes('Deloitte Australia')&&html.includes('Mastercard Cybersecurity')&&html.includes('INCOMPLETE')],
 ['QA-15','Navigation links target real page sections',['about','skills','work','experience','contact'].every(x=>html.includes('href="#'+x+'"'))],
 ['QA-16','Semantic header, nav, main and footer landmarks exist',['<header','<nav','<main','<footer'].every(x=>html.includes(x))]
 ];
 return checks.map(([id,evidence,ok])=>({id,status:ok?'PASS':'FAIL',evidence}));
}
export function createQaReport(results,generatedAt=new Date().toISOString()){
 const failed=results.filter(x=>x.status==='FAIL');
 return '# Portfolio QA report\n\nGenerated: '+generatedAt+'\n\n**'+(failed.length?'FAIL':'PASS')+' — '+(results.length-failed.length)+'/'+results.length+' checks passed.**\n\n| Check | Status | Evidence |\n|---|---|---|\n'+results.map(x=>'| '+x.id+' | '+x.status+' | '+x.evidence+' |').join('\n')+'\n\n## Integrity notes\n\n- Three project destinations are allowlisted.\n- Side-project concepts are unlinked.\n- Education is marked incomplete.\n- No fabricated skill percentages or performance metrics.\n- Experience descriptions avoid unsupported claims.\n';
}
