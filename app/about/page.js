import { AboutSection, SkillsSection, ExperienceSection, EducationSection, CertificationsSection } from "@/components/sections";
export const metadata = { title: "About | Syed Tayyab", description: "About Syed Tayyab, freelance web developer based in Lahore, Pakistan." };
export default function AboutPage() { return <><section className="page-intro container"><div className="eyebrow">— profile</div><h1>About me</h1><p>Background, skills, experience and learning.</p></section><AboutSection/><SkillsSection/><ExperienceSection/><EducationSection/><CertificationsSection/></>; }
