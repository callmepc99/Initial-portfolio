export default function PageHeader({ title, intro }) {
  return (
    <div className="page-head">
      <h1>{title}</h1>
      {intro && <p>{intro}</p>}
    </div>
  );
}
