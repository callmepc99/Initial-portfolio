import PageHeader from "@/components/PageHeader";
import { experience } from "@/data/portfolio";

export const metadata = { title: "Experience" };

export default function Experience() {
  return (
    <section className="wrap">
      <PageHeader title="Experience" intro="Internships, club work and events, newest first." />
      <ol className="timeline">
        {experience.map((e) => (
          <li key={e.role + e.period}>
            <p className="period">{e.period}</p>
            <h2>{e.role}</h2>
            <p className="org">{e.org}</p>
            <ul className="plain">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
