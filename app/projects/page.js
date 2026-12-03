import PageHeader from "@/components/PageHeader";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/portfolio";

export const metadata = { title: "Projects" };

export default function Projects() {
  return (
    <section className="wrap">
      <PageHeader title="Projects" intro="Things I've built, with the code and a live demo where there is one." />
      <div className="grid">
        {projects.map((p) => <ProjectCard key={p.title} {...p} />)}
      </div>
    </section>
  );
}
