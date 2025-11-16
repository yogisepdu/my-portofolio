const skills = [
  "Next.js",
  "Typescript",
  "Tailwind",
  "React",
  "REST API",
  "Git",
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 max-w-5xl mx-auto px-4 animate-slide">
      <h2 className="text-3xl font-bold mb-6">Skills</h2>

      <div className="flex flex-wrap gap-3">
        {skills.map((skill, i) => (
          <span
            key={i}
            className="px-4 py-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition cursor-default"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}
