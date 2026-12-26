import { ArrowUpRight } from "lucide-react";

const stats = [
  { value: "2.5", label: "Years of software development" },
  { value: "40+", label: "Vehicle variants supported" },
  { value: "8–10%", label: "Coverage improvement contribution" },
];

export function ProfessionalStats() {
  return (
    <aside aria-label="Professional snapshot" className="cinematic-stats">
      <p className="cinematic-stats-label">Currently · Hyderabad</p>
      <h2>Software Developer</h2>
      <div className="cinematic-stats-grid">
        {stats.map((stat) => (
          <div className="cinematic-stat" key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>
      <div className="cinematic-stats-footer">
        <span><i aria-hidden="true" /> Open to Java Backend and Software Developer opportunities</span>
        <a aria-label="Get in touch" href="#contact">
          <ArrowUpRight aria-hidden="true" size={16} />
        </a>
      </div>
    </aside>
  );
}
