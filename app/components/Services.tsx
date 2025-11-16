import Image from "next/image";

export default function Services() {
  const items = [
    { title: "React Js", icon: "./icons/react.svg" },
    { title: "Next Js", icon: "./icons/nextjs.svg" },
    { title: "Tailwind CSS", icon: "./icons/tailwind.svg" },
    { title: "Framework Laravel", icon: "./icons/laravel.svg" },
    { title: "CodeIgniter", icon: "./icons/codeigniter.svg" },
    { title: "API Development", icon: "./icons/api.svg" },
    { title: "SQL Database", icon: "./icons/sql.svg" },
    { title: "Python", icon: "./icons/python.svg" },
    { title: "Git Version Control", icon: "./icons/git.svg" },
    { title: "VS Code", icon: "./icons/vscode.svg" },
  ];

  return (
    <section id="skills" className="py-24 max-w-6xl mx-auto px-4">
      <h2 className="text-center text-lg text-gray-700 dark:text-gray-300">
        My Abilities
      </h2>

      <h1 className="text-center text-3xl font-bold mb-12 text-black dark:text-white">
        Skills & Technologies
      </h1>

      {/* Marquee Wrapper */}
      <div className="marquee-container">
        <div className="marquee-track gap-6">
          {[...items, ...items].map((i, index) => (
            <div
              key={index}
              className="
                flex flex-col items-center justify-center
                h-40 w-40
                p-6 rounded-xl border 
                bg-white/40 dark:bg-gray-800/40 
                backdrop-blur-md
                border-gray-300/40 dark:border-gray-700/40
                shadow-sm hover:shadow-md transition-all
              "
            >
              <Image
                src={i.icon}
                alt={i.title}
                width={50}
                height={50}
                className="mb-3"
              />

              <h3 className="text-base font-medium text-black dark:text-white text-center">
                {i.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
