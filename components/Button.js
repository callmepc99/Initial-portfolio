import Link from "next/link";

// Props: href, variant ("primary" | "ghost"), external, children
export default function Button({ href, variant = "primary", external = false, children }) {
  const props = { className: `btn btn-${variant}` };
  if (external) return <a href={href} target="_blank" rel="noreferrer" {...props}>{children}</a>;
  return <Link href={href} {...props}>{children}</Link>;
}
