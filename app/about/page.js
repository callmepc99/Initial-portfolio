import PageHeader from "@/components/PageHeader";
import { about } from "@/data/portfolio";

export const metadata = { title: "About" };

export default function About() {
  return (
    <section className="wrap">
      <PageHeader title="About me" />
      <div className="two-col">
        <div className="prose">
          {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
        </div>
        <div className="stack">
          <div className="card">
            <h2>Interests</h2>
            <ul className="tags">{about.interests.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
          <div className="card">
            <h2>Career goals</h2>
            <ul className="plain">{about.goals.map((g) => <li key={g}>{g}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}
