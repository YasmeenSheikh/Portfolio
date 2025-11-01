import projectsData from "../data/projectsData";

export default function Projects() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 text-white px-6 py-16 flex flex-col items-center">
      <h2 className="text-4xl font-bold mb-12 text-center">Projects</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl w-full">
        {projectsData.map((project) => (
          <div
            key={project.id}
            className="bg-gray-900 rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition-transform duration-300"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-52 object-cover"
            />
            <div className="p-5 flex flex-col gap-4">
              <h3 className="text-2xl font-semibold">{project.title}</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                {project.description}
              </p>

              {/* Skill Stack */}
              <div className="flex flex-wrap gap-2">
                {project.stack.map((skill, index) => (
                  <span
                    key={index}
                    className="text-xs bg-gray-800 px-3 py-1 rounded-full border border-gray-700 text-gray-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Source Button */}
              <div className="mt-4">
                <a
                  href={project.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white py-2 px-4 rounded-lg text-sm transition-colors duration-300"
                >
                  Source Code
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
