import Button from "@/components/Button";
import { profile } from "@/data/portfolio";
import { MapPin, GraduationCap, Sparkles } from "lucide-react";

export default function Home() {
  const [first, ...rest] = profile.name.split(" ");
  return (
    <section className="wrap hero">
      <h1 className="hero-name">
        <span style={{ "--d": "0ms" }}>{first}</span>
        {rest.length > 0 && <span style={{ "--d": "120ms" }}>{rest.join(" ")}</span>}
      </h1>
      <p className="hero-role" style={{ "--d": "260ms" }}>{profile.role}</p>
      <p className="hero-tag" style={{ "--d": "340ms" }}>{profile.tagline}</p>
      <div className="hero-cta" style={{ "--d": "420ms" }}>
        <Button href="/projects">See my projects</Button>
        <Button href="/contact" variant="ghost">Get in touch</Button>
      </div>
      <ul className="facts" style={{ "--d": "520ms" }}>
        <li><MapPin size={16} /> {profile.location}</li>
        <li><GraduationCap size={16} /> {profile.education}</li>
        <li><Sparkles size={16} /> {profile.status}</li>
      </ul>
    </section>
  );
}
