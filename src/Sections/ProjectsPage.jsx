


import React, { useState } from "react";

// Import project thumbnails
import thumb1 from "../assets/thumbnail.6f34ac1ec8fcf101dbb1.png";
import thumb2 from "../assets/thumbnail.611b66e244e2ee3ea3a2.png";

const ProjectsPage = ({ goBack }) => {
  const [projects, setProjects] = useState([
    { id: 1, title: "Project One", img: thumb1 },
    { id: 2, title: "Project Two", img: thumb2 },
  ]);

  const addProject = () => {
    setProjects([
      ...projects,
      { id: Date.now(), title: "New Project", img: "" },
    ]);
  };

  const updateProject = (idx, key, value) => {
    const updated = [...projects];
    updated[idx][key] = value;
    setProjects(updated);
  };

  const deleteProject = (idx) => setProjects(projects.filter((_, i) => i !== idx));

  const handleSave = () => {
    console.log("Projects CMS payload:", projects);
    alert("Projects payload printed to console. Connect to API/Firestore to save.");
  };

  return (
    <div className="p-6 space-y-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Projects CMS</h1>
        <div className="flex gap-2">
          {goBack && (
            <button
              onClick={goBack}
              className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300"
            >
              Back
            </button>
          )}
          <button
            onClick={handleSave}
            className="px-4 py-1 rounded bg-indigo-600 text-white hover:bg-indigo-700"
          >
            Save All
          </button>
        </div>
      </div>

      {/* Projects Section */}
      <section className="bg-white rounded-lg p-6 shadow space-y-4">
        <div className="flex justify-between items-center mb-3">
          <h2 className="font-semibold text-lg">Projects</h2>
          <button
            onClick={addProject}
            className="px-3 py-1 rounded bg-green-600 text-white hover:bg-green-700"
          >
            + Add Project
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((p, idx) => (
            <div
              key={p.id}
              className="border rounded-lg p-4 shadow relative hover:shadow-md transition"
            >
              {/* Delete Button */}
              <button
                onClick={() => deleteProject(idx)}
                className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
              >
                Delete
              </button>

              {/* Title Input */}
              <input
                value={p.title}
                onChange={(e) => updateProject(idx, "title", e.target.value)}
                className="w-full border-b p-2 mb-2"
                placeholder="Project Title"
              />

              {/* Image URL Input */}
              <input
                value={p.img}
                onChange={(e) => updateProject(idx, "img", e.target.value)}
                className="w-full border-b p-2"
                placeholder="Image URL or imported path"
              />

              {/* Image Preview */}
              <div className="mt-2">
                {p.img && (
                  <img
                    src={p.img}
                    alt={p.title}
                    className="w-full h-40 object-cover rounded border"
                  />
                )}
              </div>

              {/* Project ID */}
              <div className="text-xs text-gray-400 mt-2">Project ID: {p.id}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ProjectsPage;


// import React, { useState } from "react";

// const ProjectsPage = ({ goBack }) => {
//   const [projects, setProjects] = useState([
//     { id: 1, title: "Project One", img: "src/assets/thumbnail.6f34ac1ec8fcf101dbb1.png" },
//     { id: 2, title: "Project Two", img: "src/assets/thumbnail.611b66e244e2ee3ea3a2.png" },
//   ]);

//   const addProject = () => {
//     setProjects([
//       ...projects,
//       { id: Date.now(), title: "New Project", img: "" },
//     ]);
//   };

//   const updateProject = (idx, key, value) => {
//     const updated = [...projects];
//     updated[idx][key] = value;
//     setProjects(updated);
//   };

//   const deleteProject = (idx) => setProjects(projects.filter((_, i) => i !== idx));

//   const handleSave = () => {
//     console.log("Projects CMS payload:", projects);
//     alert("Projects payload printed to console. Connect to API/Firestore to save.");
//   };

//   return (
//     <div className="p-6 space-y-8 max-w-6xl mx-auto">
//       {/* Header */}
//       <div className="flex justify-between items-center">
//         <h1 className="text-2xl font-bold">Projects CMS</h1>
//         <div className="flex gap-2">
//           {goBack && (
//             <button
//               onClick={goBack}
//               className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300"
//             >
//               Back
//             </button>
//           )}
//           <button
//             onClick={handleSave}
//             className="px-4 py-1 rounded bg-indigo-600 text-white hover:bg-indigo-700"
//           >
//             Save All
//           </button>
//         </div>
//       </div>

//       {/* Projects Section */}
//       <section className="bg-white rounded-lg p-6 shadow space-y-4">
//         <div className="flex justify-between items-center mb-3">
//           <h2 className="font-semibold text-lg">Projects</h2>
//           <button
//             onClick={addProject}
//             className="px-3 py-1 rounded bg-green-600 text-white hover:bg-green-700"
//           >
//             + Add Project
//           </button>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//           {projects.map((p, idx) => (
//             <div
//               key={p.id}
//               className="border rounded-lg p-4 shadow relative hover:shadow-md transition"
//             >
//               {/* Delete Button */}
//               <button
//                 onClick={() => deleteProject(idx)}
//                 className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
//               >
//                 Delete
//               </button>

//               {/* Title Input */}
//               <input
//                 value={p.title}
//                 onChange={(e) => updateProject(idx, "title", e.target.value)}
//                 className="w-full border-b p-2 mb-2"
//                 placeholder="Project Title"
//               />

//               {/* Image URL Input */}
//               <input
//                 value={p.img}
//                 onChange={(e) => updateProject(idx, "img", e.target.value)}
//                 className="w-full border-b p-2"
//                 placeholder="Image URL"
//               />

//               {/* Image Preview */}
//               <div className="mt-2">
//                 {p.img && (
//                   <img
//                     src={p.img}
//                     alt={p.title}
//                     className="w-full h-40 object-cover rounded border"
//                   />
//                 )}
//               </div>

//               {/* Project ID */}
//               <div className="text-xs text-gray-400 mt-2">Project ID: {p.id}</div>
//             </div>
//           ))}
//         </div>
//       </section>
//     </div>
//   );
// };

// export default ProjectsPage;
