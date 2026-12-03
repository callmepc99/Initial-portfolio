import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import { profile } from "@/data/portfolio";
import { Github, Linkedin, Mail } from "lucide-react";

export const metadata = { title: "Contact" };

export default function Contact() {
  return (
    <section className="wrap">
      <PageHeader title="Contact" intro="Recruiters, mentors and hackathon teams: write to me here or find me online." />
      <div className="two-col">
        <ContactForm />
        <div className="card">
          <h2>Find me online</h2>
          <ul className="plain links">
            <li><a href={profile.github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a></li>
            <li><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn</a></li>
            <li><a href={`mailto:${profile.email}`}><Mail size={18} /> {profile.email}</a></li>
          </ul>
        </div>
      </div>
    </section>
  );
}
