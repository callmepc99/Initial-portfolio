import PageHeader from "@/components/PageHeader";
import { skills } from "@/data/portfolio";

export const metadata = { title: "Skills" };

export default function Skills() {
  return (
    <section className="wrap">
      <PageHeader title="Skills" intro="Bars show how comfortable I am, not how long I've used each one." />
      <div className="grid">
        {skills.map((g) => (
          <div className="card" key={g.group}>
            <h2>{g.group}</h2>
            <ul className="bars">
              {g.items.map(([name, level]) => (
                <li key={name}>
                  <div className="bar-label"><span>{name}</span><span>{level}%</span></div>
                  <div className="bar" role="img" aria-label={`${name}: ${level} percent`}>
                    <span style={{ width: `${level}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
