import PageHeader from "@/components/PageHeader";
import { achievements } from "@/data/portfolio";
import { BadgeCheck, Trophy, Flag } from "lucide-react";

export const metadata = { title: "Achievements" };

const groups = [
  { key: "certifications", title: "Certifications", Icon: BadgeCheck },
  { key: "awards", title: "Awards", Icon: Trophy },
  { key: "hackathons", title: "Hackathons", Icon: Flag },
];

export default function Achievements() {
  return (
    <section className="wrap">
      <PageHeader title="Achievements" />
      <div className="grid">
        {groups.map(({ key, title, Icon }) => (
          <div className="card" key={key}>
            <h2 className="with-icon"><Icon size={20} /> {title}</h2>
            <ul className="entries">
              {achievements[key].map((a) => (
                <li key={a.title}>
                  <strong>{a.title}</strong>
                  <span>{a.issuer}, {a.year}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
