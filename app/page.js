import Hero from "@/components/hero";
import { ProjectsSection, SkillsSection, AboutSection, ExperienceSection, CertificationsSection, ContactSection } from "@/components/sections";
export default function Home() {
  return <><Hero/><ProjectsSection limit={3}/><SkillsSection/><AboutSection compact/><ExperienceSection/><CertificationsSection/><ContactSection/></>;
}
