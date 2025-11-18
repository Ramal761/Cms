import React, { useState } from "react";

const HomePage = ({ goBack }) => {
  const [mainHeading, setMainHeading] = useState("From Idea to Delivery");
  const [subHeading, setSubHeading] = useState(
    "Unlock the full potential of your project with our company"
  );

  // FEATURES
  const [features, setFeatures] = useState([
    "Quality Product",
    "Latest Technology Stack",
    "Trusted by Startups to Fortune 500",
  ]);

  // STATS
  const [stats, setStats] = useState([
    { number: "10", label: "Years in Business" },
    { number: "250", label: "Developers" },
    { number: "500", label: "Apps Delivered" },
  ]);

  // HERO IMAGE
  const [heroImage, setHeroImage] = useState("");

  const handleImageUpload = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setHeroImage(reader.result);
    reader.readAsDataURL(file);
  };

  // CLIENT IMAGES (from public folder)
  const [clientImages, setClientImages] = useState([
    "src/assets/manthar.bd2f84e5ca5f12e1bd40.jpg",
    "src/assets/sanaidee.e4ef883a8c91c6802b9c33ea3153b3a7.svg",
  ]);

  // TECH STACK (from public folder)
  const [techStack, setTechStack] = useState([
    { name: "React", logo: "src/assets/react.svg" },
    { name: "Node.js", logo: "src/assets/nodejs-logo.8554552a79e2305d4270.png" },
  ]);

  // SERVICES (from public folder)
  const [services, setServices] = useState([
    { title: "Web Development", img: "src/assets/Custom-software-development.60201810629638bfe540.webp" },
    { title: "Mobile Apps", img: "src/assets/blog1.292ece9c470db3ac47b9.jpeg" },
    { title: "UI/UX Design", img: "src/assets/staff-augmentation.6ef5ef8473c0775a7006.webp" },
  ]);

  // DEVELOPMENT PROCESS
  const [steps, setSteps] = useState([
    { title: "Planning", desc: "Understand client requirements and scope." },
    { title: "Design", desc: "Create wireframes and UI/UX designs." },
    { title: "Development", desc: "Develop the product using latest technologies." },
  ]);

  // ENGAGEMENT MODELS
  const [engagementModels, setEngagementModels] = useState([
    {
      title: "Fixed Scope Fixed Price",
      points: ["Predefined cost and timeline.", "No hidden charges.", "Best for small projects."],
    },
    {
      title: "Time & Material",
      points: ["Flexible pricing based on work.", "Full control over changes.", "Ideal for evolving projects."],
    },
  ]);

  // ---------------- FUNCTIONS ----------------

  const addFeature = () => setFeatures([...features, ""]);
  const deleteFeature = (i) => setFeatures(features.filter((_, idx) => idx !== i));
  const updateFeature = (i, value) => {
    const updated = [...features];
    updated[i] = value;
    setFeatures(updated);
  };

  const addStat = () => setStats([...stats, { number: "", label: "" }]);
  const deleteStat = (i) => setStats(stats.filter((_, idx) => idx !== i));
  const updateStat = (i, key, value) => {
    const updated = [...stats];
    updated[i] = { ...updated[i], [key]: value };
    setStats(updated);
  };

  const addClientImage = () => setClientImages([...clientImages, ""]);
  const deleteClientImage = (i) => setClientImages(clientImages.filter((_, idx) => idx !== i));
  const updateClientImage = (i, value) => {
    const updated = [...clientImages];
    updated[i] = value;
    setClientImages(updated);
  };

  const addTech = () => setTechStack([...techStack, { name: "", logo: "" }]);
  const deleteTech = (i) => setTechStack(techStack.filter((_, idx) => idx !== i));
  const updateTech = (i, key, value) => {
    const updated = [...techStack];
    updated[i] = { ...updated[i], [key]: value };
    setTechStack(updated);
  };

  const addService = () => setServices([...services, { title: "", img: "" }]);
  const deleteService = (i) => setServices(services.filter((_, idx) => idx !== i));
  const updateService = (i, key, value) => {
    const updated = [...services];
    updated[i] = { ...updated[i], [key]: value };
    setServices(updated);
  };

  const addStep = () => setSteps([...steps, { title: "", desc: "" }]);
  const deleteStep = (i) => setSteps(steps.filter((_, idx) => idx !== i));
  const updateStep = (i, key, value) => {
    const updated = [...steps];
    updated[i] = { ...updated[i], [key]: value };
    setSteps(updated);
  };

  const addEngagementModel = () => setEngagementModels([...engagementModels, { title: "", points: [""] }]);
  const deleteEngagementModel = (i) => setEngagementModels(engagementModels.filter((_, idx) => idx !== i));
  const updateEngagementModel = (i, key, value) => {
    const updated = [...engagementModels];
    updated[i] = { ...updated[i], [key]: value };
    setEngagementModels(updated);
  };
  const addModelPoint = (modelIndex) => {
    const updated = [...engagementModels];
    updated[modelIndex].points.push("");
    setEngagementModels(updated);
  };
  const deleteModelPoint = (modelIndex, pointIndex) => {
    const updated = [...engagementModels];
    updated[modelIndex].points = updated[modelIndex].points.filter((_, i) => i !== pointIndex);
    setEngagementModels(updated);
  };
  const updateModelPoint = (modelIndex, pointIndex, value) => {
    const updated = [...engagementModels];
    const pts = [...updated[modelIndex].points];
    pts[pointIndex] = value;
    updated[modelIndex] = { ...updated[modelIndex], points: pts };
    setEngagementModels(updated);
  };

  // ---------------- UI ----------------

  return (
    <div className="space-y-10 p-6">
      <h2 className="text-2xl font-semibold mb-4">Manage Home Section</h2>

      <div className="bg-white p-6 rounded-lg shadow-sm border space-y-6">
        {/* Main Heading */}
        <div>
          <label className="font-semibold block mb-1">Main Heading:</label>
          <input type="text" value={mainHeading} onChange={(e) => setMainHeading(e.target.value)} className="border rounded w-full p-2" />
        </div>

        {/* Subheading */}
        <div>
          <label className="font-semibold block mb-1">Subheading:</label>
          <input type="text" value={subHeading} onChange={(e) => setSubHeading(e.target.value)} className="border rounded w-full p-2" />
        </div>

        {/* Features */}
        <div>
          <label className="font-semibold block mb-2">Features:</label>
          {features.map((feature, i) => (
            <div key={i} className="flex gap-2 mb-2">
              <input value={feature} onChange={(e) => updateFeature(i, e.target.value)} className="border rounded p-2 flex-1" />
              <button onClick={() => deleteFeature(i)} className="bg-red-500 text-white px-3 rounded">Delete</button>
            </div>
          ))}
          <button onClick={addFeature} className="bg-blue-600 text-white px-4 py-1 rounded mt-2">+ Add Feature</button>
        </div>

        {/* Stats */}
        <div>
          <label className="font-semibold block mb-2">Stats Boxes:</label>
          {stats.map((stat, i) => (
            <div key={i} className="flex gap-2 mb-2">
              <input type="text" placeholder="Number" value={stat.number} onChange={(e) => updateStat(i, "number", e.target.value)} className="border rounded p-2 w-24" />
              <input type="text" placeholder="Label" value={stat.label} onChange={(e) => updateStat(i, "label", e.target.value)} className="border rounded p-2 flex-1" />
              <button onClick={() => deleteStat(i)} className="bg-red-500 text-white px-3 rounded">Delete</button>
            </div>
          ))}
          <button onClick={addStat} className="bg-blue-600 text-white px-4 py-1 rounded mt-2">+ Add Stat</button>
        </div>

        {/* Hero Image */}
        <div>
          <label className="font-semibold block mb-2">Hero Image:</label>
          <input type="file" onChange={handleImageUpload} />
          {heroImage && <img src={heroImage} alt="Hero Preview" className="mt-3 max-w-xs rounded border" />}
        </div>

        {/* Client Images */}
        <div>
          <label className="font-semibold block mb-2">Client Images:</label>
          {clientImages.map((url, i) => (
            <div key={i} className="flex gap-2 mb-2">
              <input type="text" value={url} onChange={(e) => updateClientImage(i, e.target.value)} className="border rounded p-2 flex-1" />
              <img src={url} alt={`client ${i}`} className="w-20 h-20 object-contain border rounded" />
              <button onClick={() => deleteClientImage(i)} className="bg-red-500 text-white px-3 rounded">Delete</button>
            </div>
          ))}
          <button onClick={addClientImage} className="bg-blue-600 text-white px-4 py-1 rounded mt-2">+ Add Client Image</button>
        </div>

        {/* Tech Stack */}
        <div>
          <label className="font-semibold block mb-2">Tech Stack:</label>
          {techStack.map((tech, i) => (
            <div key={i} className="flex gap-2 mb-2 items-center">
              <input type="text" placeholder="Tech Name" value={tech.name} onChange={(e) => updateTech(i, "name", e.target.value)} className="border p-2 rounded flex-1" />
              <input type="text" placeholder="Logo URL" value={tech.logo} onChange={(e) => updateTech(i, "logo", e.target.value)} className="border p-2 rounded flex-1" />
              <img src={tech.logo} alt={tech.name} className="w-10 h-10 object-contain border rounded" />
              <button onClick={() => deleteTech(i)} className="bg-red-500 text-white px-3 rounded">Delete</button>
            </div>
          ))}
          <button onClick={addTech} className="bg-blue-600 text-white px-4 py-1 rounded mt-2">+ Add Tech</button>
        </div>

        {/* Services */}
        <div>
          <label className="font-semibold block mb-2">Services:</label>
          {services.map((service, i) => (
            <div key={i} className="flex gap-2 mb-2 items-center">
              <input type="text" placeholder="Service Title" value={service.title} onChange={(e) => updateService(i, "title", e.target.value)} className="border p-2 rounded flex-1" />
              <input type="text" placeholder="Image URL" value={service.img} onChange={(e) => updateService(i, "img", e.target.value)} className="border p-2 rounded flex-1" />
              <img src={service.img} alt={service.title} className="w-20 h-20 object-contain border rounded" />
              <button onClick={() => deleteService(i)} className="bg-red-500 text-white px-3 rounded">Delete</button>
            </div>
          ))}
          <button onClick={addService} className="bg-blue-600 text-white px-4 py-1 rounded mt-2">+ Add Service</button>
        </div>
      </div>

      {/* Back & Save */}
      <div className="flex gap-2 mt-4">
        <button onClick={goBack} className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400">Back to Dashboard</button>
        <button
          onClick={() => {
            console.log({
              mainHeading,
              subHeading,
              features,
              stats,
              heroImage,
              clientImages,
              techStack,
              services,
              steps,
              engagementModels,
            });
            alert("Save function not connected yet.");
          }}
          className="bg-indigo-600 text-white px-5 py-2 rounded hover:bg-indigo-700"
        >
          Save
        </button>
      </div>
    </div>
  );
};

export default HomePage;


// import React, { useState } from "react";

// const HomePage = ({ goBack }) => {
//   const [mainHeading, setMainHeading] = useState("From Idea to Delivery");
//   const [subHeading, setSubHeading] = useState(
//     "Unlock the full potential of your project with our company"
//   );

//   const [features, setFeatures] = useState([
//     "Quality Product",
//     "Latest Technology Stack",
//     "Trusted by Startups to Fortune 500",
//   ]);

//   const [stats, setStats] = useState([
//     { number: "10", label: "Years in Business" },
//     { number: "250", label: "Developers" },
//     { number: "500", label: "Apps Delivered" },
//   ]);

//   const [heroImage, setHeroImage] = useState("");

//   const [clientImages, setClientImages] = useState([
//     "src/assets/manthar.bd2f84e5ca5f12e1bd40.jpg",
//     "src/assets/slove.2b41320e66a823ecbd4f53d5bdafb56e.svg",
//   ]);

//   const [techStack, setTechStack] = useState([
//     { name: "React", logo: "src/assets/react.svg" },
//     { name: "Node.js", logo: "src/assets/nodejs-logo.8554552a79e2305d4270.png" },
//   ]);

//   const [services, setServices] = useState([
//     { title: "Web Development", img: "src/assets/blog1.292ece9c470db3ac47b9.jpeg" },
//     { title: "Mobile Apps", img: "src/assets/app.1bdc2a9bf0aa5b536145.webp" },
//     { title: "UI/UX Design", img: "src/assets/Custom-software-development.60201810629638bfe540.webp" },
//   ]);

//   const [steps, setSteps] = useState([
//     { title: "Planning", desc: "Understand client requirements and scope." },
//     { title: "Design", desc: "Create wireframes and UI/UX designs." },
//     { title: "Development", desc: "Develop the product using latest technologies." },
//   ]);

//   // --- Engagement Models ---
//   const [engagementModels, setEngagementModels] = useState([
//     {
//       title: "Fixed Scope Fixed Price",
//       points: [
//         "Predefined cost and timeline.",
//         "No hidden charges.",
//         "Best for small, well-defined projects.",
//       ],
//     },
//     {
//       title: "Time & Material",
//       points: [
//         "Flexible pricing based on work.",
//         "Full control over changes.",
//         "Ideal for evolving projects.",
//       ],
//     },
//     {
//       title: "Dedicated Team",
//       points: [
//         "Exclusive team for your project.",
//         "Direct communication & control.",
//         "Best for long-term projects.",
//       ],
//     },
//     {
//       title: "Offshore Developers",
//       points: [
//         "Cost-effective, high-quality work.",
//         "Skilled developers as per needs.",
//         "24/7 productivity with time-zone advantage.",
//       ],
//     },
//   ]);

//   // Engagement Models functions
//   const addEngagementModel = () =>
//     setEngagementModels([...engagementModels, { title: "", points: [""] }]);

//   const deleteEngagementModel = (i) =>
//     setEngagementModels(engagementModels.filter((_, idx) => idx !== i));

//   const updateEngagementModel = (i, key, value) => {
//     const updated = [...engagementModels];
//     updated[i] = { ...updated[i], [key]: value };
//     setEngagementModels(updated);
//   };

//   const updateModelPoint = (modelIndex, pointIndex, value) => {
//     const updated = [...engagementModels];
//     const pts = [...(updated[modelIndex].points || [])];
//     pts[pointIndex] = value;
//     updated[modelIndex] = { ...updated[modelIndex], points: pts };
//     setEngagementModels(updated);
//   };

//   const addModelPoint = (modelIndex) => {
//     const updated = [...engagementModels];
//     const pts = [...(updated[modelIndex].points || [])];
//     pts.push("");
//     updated[modelIndex] = { ...updated[modelIndex], points: pts };
//     setEngagementModels(updated);
//   };

//   const deleteModelPoint = (modelIndex, pointIndex) => {
//     const updated = [...engagementModels];
//     const pts = [...(updated[modelIndex].points || [])].filter((_, i) => i !== pointIndex);
//     updated[modelIndex] = { ...updated[modelIndex], points: pts };
//     setEngagementModels(updated);
//   };

//   // --- Features ---
//   const addFeature = () => setFeatures([...features, ""]);
//   const deleteFeature = (i) => setFeatures(features.filter((_, idx) => idx !== i));
//   const updateFeature = (i, value) => {
//     const updated = [...features];
//     updated[i] = value;
//     setFeatures(updated);
//   };

//   // --- Stats ---
//   const addStat = () => setStats([...stats, { number: "", label: "" }]);
//   const deleteStat = (i) => setStats(stats.filter((_, idx) => idx !== i));
//   const updateStat = (i, key, value) => {
//     const updated = [...stats];
//     updated[i] = { ...updated[i], [key]: value };
//     setStats(updated);
//   };

//   // --- Hero Image ---
//   const handleImageUpload = (e) => {
//     const file = e.target.files && e.target.files[0];
//     if (!file) return;
//     const reader = new FileReader();
//     reader.onloadend = () => setHeroImage(reader.result);
//     reader.readAsDataURL(file);
//   };

//   // --- Client Images ---
//   const addClientImage = () => setClientImages([...clientImages, ""]);
//   const deleteClientImage = (i) => setClientImages(clientImages.filter((_, idx) => idx !== i));
//   const updateClientImage = (i, value) => {
//     const updated = [...clientImages];
//     updated[i] = value;
//     setClientImages(updated);
//   };

//   // --- Tech Stack ---
//   const addTech = () => setTechStack([...techStack, { name: "", logo: "" }]);
//   const deleteTech = (i) => setTechStack(techStack.filter((_, idx) => idx !== i));
//   const updateTech = (i, key, value) => {
//     const updated = [...techStack];
//     updated[i] = { ...updated[i], [key]: value };
//     setTechStack(updated);
//   };

//   // --- Services ---
//   const addService = () => setServices([...services, { title: "", img: "" }]);
//   const deleteService = (i) => setServices(services.filter((_, idx) => idx !== i));
//   const updateService = (i, key, value) => {
//     const updated = [...services];
//     updated[i] = { ...updated[i], [key]: value };
//     setServices(updated);
//   };

//   // --- Development Steps ---
//   const addStep = () => setSteps([...steps, { title: "", desc: "" }]);
//   const deleteStep = (i) => setSteps(steps.filter((_, idx) => idx !== i));
//   const updateStep = (i, key, value) => {
//     const updated = [...steps];
//     updated[i] = { ...updated[i], [key]: value };
//     setSteps(updated);
//   };

//   return (
//     <div className="space-y-10 p-6">
//       <h2 className="text-2xl font-semibold mb-4">Manage Home Section</h2>

//       <div className="bg-white p-6 rounded-lg shadow-sm border space-y-6">
//         {/* Main Heading */}
//         <div>
//           <label className="font-semibold block mb-1">Main Heading:</label>
//           <input
//             type="text"
//             value={mainHeading}
//             onChange={(e) => setMainHeading(e.target.value)}
//             className="border rounded w-full p-2"
//           />
//         </div>

//         {/* Subheading */}
//         <div>
//           <label className="font-semibold block mb-1">Subheading:</label>
//           <input
//             type="text"
//             value={subHeading}
//             onChange={(e) => setSubHeading(e.target.value)}
//             className="border rounded w-full p-2"
//           />
//         </div>

//         {/* Features */}
//         <div>
//           <label className="font-semibold block mb-2">Features:</label>
//           {features.map((feature, i) => (
//             <div key={i} className="flex gap-2 mb-2">
//               <input
//                 value={feature}
//                 onChange={(e) => updateFeature(i, e.target.value)}
//                 className="border rounded p-2 flex-1"
//               />
//               <button
//                 onClick={() => deleteFeature(i)}
//                 className="bg-red-500 text-white px-3 rounded"
//               >
//                 Delete
//               </button>
//             </div>
//           ))}
//           <button onClick={addFeature} className="bg-blue-600 text-white px-4 py-1 rounded mt-2">
//             + Add Feature
//           </button>
//         </div>

//         {/* Stats */}
//         <div>
//           <label className="font-semibold block mb-2">Stats Boxes:</label>
//           {stats.map((stat, i) => (
//             <div key={i} className="flex gap-2 mb-2">
//               <input
//                 type="text"
//                 placeholder="Number"
//                 value={stat.number}
//                 onChange={(e) => updateStat(i, "number", e.target.value)}
//                 className="border rounded p-2 w-24"
//               />
//               <input
//                 type="text"
//                 placeholder="Label"
//                 value={stat.label}
//                 onChange={(e) => updateStat(i, "label", e.target.value)}
//                 className="border rounded p-2 flex-1"
//               />
//               <button onClick={() => deleteStat(i)} className="bg-red-500 text-white px-3 rounded">
//                 Delete
//               </button>
//             </div>
//           ))}
//           <button onClick={addStat} className="bg-blue-600 text-white px-4 py-1 rounded mt-2">
//             + Add Stat
//           </button>
//         </div>

//         {/* Hero Image */}
//         <div>
//           <label className="font-semibold block mb-2">Hero Image:</label>
//           <input type="file" onChange={handleImageUpload} className="block" />
//           {heroImage && (
//             <div className="mt-2">
//               <img src={heroImage} alt="Hero preview" className="max-w-xs border rounded" />
//             </div>
//           )}
//         </div>

//         {/* Client Images */}
//         <div>
//           <label className="font-semibold block mb-2">Client Image URLs:</label>
//           {clientImages.map((url, i) => (
//             <div key={i} className="flex gap-2 mb-2">
//               <input
//                 type="text"
//                 placeholder="Enter image URL"
//                 value={url}
//                 onChange={(e) => updateClientImage(i, e.target.value)}
//                 className="border rounded p-2 flex-1"
//               />
//               <button
//                 onClick={() => deleteClientImage(i)}
//                 className="bg-red-500 text-white px-3 rounded"
//               >
//                 Delete
//               </button>
//             </div>
//           ))}
//           <button onClick={addClientImage} className="bg-blue-600 text-white px-4 py-1 rounded mt-2">
//             + Add Client Image
//           </button>
//         </div>

//         {/* Tech Stack */}
//         <div>
//           <label className="font-semibold block mb-2">Tech Stack:</label>
//           {techStack.map((tech, i) => (
//             <div key={i} className="flex gap-2 mb-2">
//               <input
//                 type="text"
//                 placeholder="Tech Name"
//                 value={tech.name}
//                 onChange={(e) => updateTech(i, "name", e.target.value)}
//                 className="border rounded p-2 flex-1"
//               />
//               <input
//                 type="text"
//                 placeholder="Logo URL"
//                 value={tech.logo}
//                 onChange={(e) => updateTech(i, "logo", e.target.value)}
//                 className="border rounded p-2 flex-1"
//               />
//               <button onClick={() => deleteTech(i)} className="bg-red-500 text-white px-3 rounded">
//                 Delete
//               </button>
//             </div>
//           ))}
//           <button onClick={addTech} className="bg-blue-600 text-white px-4 py-1 rounded mt-2">
//             + Add Tech
//           </button>
//         </div>

//         {/* Services */}
//         <div>
//           <label className="font-semibold block mb-2">Services:</label>
//           {services.map((service, i) => (
//             <div key={i} className="flex gap-2 mb-2">
//               <input
//                 type="text"
//                 placeholder="Service Title"
//                 value={service.title}
//                 onChange={(e) => updateService(i, "title", e.target.value)}
//                 className="border rounded p-2 flex-1"
//               />
//               <input
//                 type="text"
//                 placeholder="Image URL"
//                 value={service.img}
//                 onChange={(e) => updateService(i, "img", e.target.value)}
//                 className="border rounded p-2 flex-1"
//               />
//               <button onClick={() => deleteService(i)} className="bg-red-500 text-white px-3 rounded">
//                 Delete
//               </button>
//             </div>
//           ))}
//           <button onClick={addService} className="bg-blue-600 text-white px-4 py-1 rounded mt-2">
//             + Add Service
//           </button>
//         </div>

//         {/* Development Process */}
//         <div>
//           <label className="font-semibold block mb-2">Development Process Steps:</label>
//           {steps.map((step, i) => (
//             <div key={i} className="flex gap-2 mb-2">
//               <input
//                 type="text"
//                 placeholder="Step Title"
//                 value={step.title}
//                 onChange={(e) => updateStep(i, "title", e.target.value)}
//                 className="border rounded p-2 flex-1"
//               />
//               <input
//                 type="text"
//                 placeholder="Step Description"
//                 value={step.desc}
//                 onChange={(e) => updateStep(i, "desc", e.target.value)}
//                 className="border rounded p-2 flex-1"
//               />
//               <button onClick={() => deleteStep(i)} className="bg-red-500 text-white px-3 rounded">
//                 Delete
//               </button>
//             </div>
//           ))}
//           <button onClick={addStep} className="bg-blue-600 text-white px-4 py-1 rounded mt-2">
//             + Add Step
//           </button>
//         </div>

//         {/* Engagement Models */}
//         <div>
//           <h3 className="text-xl font-bold mb-3">Engagement Models</h3>

//           {engagementModels.map((model, i) => (
//             <div key={i} className="border rounded p-4 mb-4 bg-gray-50">
//               <label className="font-semibold">Model Title</label>
//               <input
//                 type="text"
//                 value={model.title}
//                 onChange={(e) => updateEngagementModel(i, "title", e.target.value)}
//                 className="border p-2 rounded w-full mb-3"
//               />

//               <label className="font-semibold block mb-2">Points:</label>
//               {(model.points || []).map((point, p) => (
//                 <div key={p} className="flex gap-2 mb-2">
//                   <input
//                     value={point}
//                     onChange={(e) => updateModelPoint(i, p, e.target.value)}
//                     className="border rounded p-2 flex-1"
//                   />
//                   <button
//                     onClick={() => deleteModelPoint(i, p)}
//                     className="bg-red-500 text-white px-3 rounded"
//                   >
//                     Delete
//                   </button>
//                 </div>
//               ))}

//               <div className="flex gap-2">
//                 <button
//                   onClick={() => addModelPoint(i)}
//                   className="bg-blue-600 text-white px-4 py-1 rounded"
//                 >
//                   + Add Point
//                 </button>

//                 <button
//                   onClick={() => deleteEngagementModel(i)}
//                   className="bg-red-600 text-white px-4 py-1 rounded"
//                 >
//                   Delete Model
//                 </button>
//               </div>
//             </div>
//           ))}

//           <button onClick={addEngagementModel} className="bg-green-600 text-white px-4 py-2 rounded">
//             + Add New Engagement Model
//           </button>
//         </div>
//       </div>

//       <div className="flex gap-2">
//         <button
//           onClick={goBack}
//           className="mt-6 bg-gray-200 px-3 py-1 rounded hover:bg-gray-300 transition"
//         >
//           Back to Dashboard
//         </button>

//         {/* Optional: you can wire this Save button to your API / Firestore */}
//         <button
//           onClick={() => {
//             // Example payload - replace with actual save logic (Firestore / API)
//             const payload = {
//               mainHeading,
//               subHeading,
//               features,
//               stats,
//               heroImage,
//               clientImages,
//               techStack,
//               services,
//               steps,
//               engagementModels,
//             };
//             console.log("Save payload", payload);
//             alert("Save function not implemented — replace with your save logic.");
//           }}
//           className="mt-6 bg-indigo-600 text-white px-4 py-1 rounded hover:opacity-95 transition"
//         >
//           Save 
//         </button>
//       </div>
//     </div>
//   );
// };

// export default HomePage;




























// import React, { useState } from "react";

// const HomePage = ({ goBack }) => {
//   const [mainHeading, setMainHeading] = useState("From Idea to Delivery");
//   const [subHeading, setSubHeading] = useState(
//     "Unlock the full potential of your project with our company"
//   );

//   const [features, setFeatures] = useState([
//     "Quality Product",
//     "Latest Technology Stack",
//     "Trusted by Startups to Fortune 500",
//   ]);

//   const [stats, setStats] = useState([
//     { number: "10", label: "Years in Business" },
//     { number: "250", label: "Developers" },
//     { number: "500", label: "Apps Delivered" },
//   ]);

//   const [heroImage, setHeroImage] = useState("");
 
//   const [clientImages, setClientImages] = useState([
//     "https://via.placeholder.com/150?text=Client+1",
//     "https://via.placeholder.com/150?text=Client+2",
//   ]);

//   const [techStack, setTechStack] = useState([
//     { name: "React", logo: "https://via.placeholder.com/50?text=React" },
//     { name: "Node.js", logo: "https://via.placeholder.com/50?text=Node.js" },
//   ]);

//   const [services, setServices] = useState([
//     { title: "Web Development", img: "https://via.placeholder.com/400x250?text=Web+Dev" },
//     { title: "Mobile Apps", img: "https://via.placeholder.com/400x250?text=Mobile+Apps" },
//     { title: "UI/UX Design", img: "https://via.placeholder.com/400x250?text=UI/UX" },
//   ]);

//   const [steps, setSteps] = useState([
//     { title: "Planning", desc: "Understand client requirements and scope." },
//     { title: "Design", desc: "Create wireframes and UI/UX designs." },
//     { title: "Development", desc: "Develop the product using latest technologies." },
//   ]);

//   // --- Features ---
//   const addFeature = () => setFeatures([...features, ""]);
//   const deleteFeature = (i) => setFeatures(features.filter((_, idx) => idx !== i));
//   const updateFeature = (i, value) => {
//     const updated = [...features];
//     updated[i] = value;
//     setFeatures(updated);
//   };

//   // --- Stats ---
//   const addStat = () => setStats([...stats, { number: "", label: "" }]);
//   const deleteStat = (i) => setStats(stats.filter((_, idx) => idx !== i));
//   const updateStat = (i, key, value) => {
//     const updated = [...stats];
//     updated[i][key] = value;
//     setStats(updated);
//   };

//   // --- Hero Image ---
//   const handleImageUpload = (e) => {
//     const file = e.target.files[0];
//     if (!file) return;
//     const reader = new FileReader();
//     reader.onloadend = () => setHeroImage(reader.result);
//     reader.readAsDataURL(file);
//   };

//   // --- Client Images ---
//   const addClientImage = () => setClientImages([...clientImages, ""]);
//   const deleteClientImage = (i) => setClientImages(clientImages.filter((_, idx) => idx !== i));
//   const updateClientImage = (i, value) => {
//     const updated = [...clientImages];
//     updated[i] = value;
//     setClientImages(updated);
//   };

//   // --- Tech Stack ---
//   const addTech = () => setTechStack([...techStack, { name: "", logo: "" }]);
//   const deleteTech = (i) => setTechStack(techStack.filter((_, idx) => idx !== i));
//   const updateTech = (i, key, value) => {
//     const updated = [...techStack];
//     updated[i][key] = value;
//     setTechStack(updated);
//   };

//   // --- Services ---
//   const addService = () => setServices([...services, { title: "", img: "" }]);
//   const deleteService = (i) => setServices(services.filter((_, idx) => idx !== i));
//   const updateService = (i, key, value) => {
//     const updated = [...services];
//     updated[i][key] = value;
//     setServices(updated);
//   };

//   // --- Development Steps ---
//   const addStep = () => setSteps([...steps, { title: "", desc: "" }]);
//   const deleteStep = (i) => setSteps(steps.filter((_, idx) => idx !== i));
//   const updateStep = (i, key, value) => {
//     const updated = [...steps];
//     updated[i][key] = value;
//     setSteps(updated);
//   };

//   return (


//     <div className="space-y-10 p-6">
//       <h2 className="text-2xl font-semibold mb-4">Manage Home Section</h2>

//       <div className="bg-white p-6 rounded-lg shadow-sm border space-y-6">
//         {/* Main Heading */}
//         <div>
//           <label className="font-semibold block mb-1">Main Heading:</label>
//           <input
//             type="text"
//             value={mainHeading}
//             onChange={(e) => setMainHeading(e.target.value)}
//             className="border rounded w-full p-2"/>
//         </div>

//         {/* Subheading */}
//         <div>
//           <label className="font-semibold block mb-1">Subheading:</label>
//           <input
//             type="text"
//             value={subHeading}
//             onChange={(e) => setSubHeading(e.target.value)}
//             className="border rounded w-full p-2"/>
//         </div>

//         {/* Features */}
//         <div>
//           <label className="font-semibold block mb-2">Features:</label>
//           {features.map((feature, i) => (
//             <div key={i} className="flex gap-2 mb-2">
//               <input
//                 value={feature}
//                 onChange={(e) => updateFeature(i, e.target.value)}
//                 className="border rounded p-2 flex-1"/>
//               <button
//                 onClick={() => deleteFeature(i)}
//                 className="bg-red-500 text-white px-3 rounded">
//                 Delete
//               </button>
//             </div>
//           ))}
//           <button
//             onClick={addFeature}
//             className="bg-blue-600 text-white px-4 py-1 rounded mt-2" >
//             + Add Feature
//           </button>
//         </div>

//         {/* Stats */}
//         <div>
//           <label className="font-semibold block mb-2">Stats Boxes:</label>
//           {stats.map((stat, i) => (
//             <div key={i} className="flex gap-2 mb-2">
//               <input
//                 type="text"
//                 placeholder="Number"
//                 value={stat.number}
//                 onChange={(e) => updateStat(i, "number", e.target.value)}
//                 className="border rounded p-2 w-24" />
//               <input
//                 type="text"
//                 placeholder="Label"
//                 value={stat.label}
//                 onChange={(e) => updateStat(i, "label", e.target.value)}
//                 className="border rounded p-2 flex-1"/>
//               <button
//                 onClick={() => deleteStat(i)}
//                 className="bg-red-500 text-white px-3 rounded">
//                 Delete
//               </button>
//             </div>
//           ))}
//           <button
//             onClick={addStat}
//             className="bg-blue-600 text-white px-4 py-1 rounded mt-2" >
//             + Add Stat
//           </button>
//         </div>

//         {/* Hero Image */}
//         <div>
//           <label className="font-semibold block mb-2">Hero Image:</label>
//           <input type="file" onChange={handleImageUpload} className="block" />
//         </div>

//         {/* Client Images */}
//         <div>
//           <label className="font-semibold block mb-2">Client Image URLs:</label>
//           {clientImages.map((url, i) => (
//             <div key={i} className="flex gap-2 mb-2">
//               <input
//                 type="text"
//                 placeholder="Enter image URL"
//                 value={url}
//                 onChange={(e) => updateClientImage(i, e.target.value)}
//                 className="border rounded p-2 flex-1"/>
//               <button
//                 onClick={() => deleteClientImage(i)}
//                 className="bg-red-500 text-white px-3 rounded">
//                 Delete
//               </button>
//             </div>
//           ))}
//           <button
//             onClick={addClientImage}
//             className="bg-blue-600 text-white px-4 py-1 rounded mt-2" >
//             + Add Client Image
//           </button>
//         </div>

//         {/* Tech Stack */}
//         <div>
//           <label className="font-semibold block mb-2">Tech Stack:</label>
//           {techStack.map((tech, i) => (
//             <div key={i} className="flex gap-2 mb-2">
//               <input
//                 type="text"
//                 placeholder="Tech Name"
//                 value={tech.name}
//                 onChange={(e) => updateTech(i, "name", e.target.value)}
//                 className="border rounded p-2 flex-1" />
//               <input
//                 type="text"
//                 placeholder="Logo URL"
//                 value={tech.logo}
//                 onChange={(e) => updateTech(i, "logo", e.target.value)}
//                 className="border rounded p-2 flex-1"/>
//               <button
//                 onClick={() => deleteTech(i)}
//                 className="bg-red-500 text-white px-3 rounded">
//                 Delete
//               </button>
//             </div>
//           ))}
//           <button
//             onClick={addTech}
//             className="bg-blue-600 text-white px-4 py-1 rounded mt-2" >
//             + Add Tech
//           </button>
//         </div>
       
          
//         {/* Services */}
//         <div>
//           <label className="font-semibold block mb-2">Services:</label>
//           {services.map((service, i) => (
//             <div key={i} className="flex gap-2 mb-2">
//               <input
//                 type="text"
//                 placeholder="Service Title"
//                 value={service.title}
//                 onChange={(e) => updateService(i, "title", e.target.value)}
//                 className="border rounded p-2 flex-1"
//               />
//               <input
//                 type="text"
//                 placeholder="Image URL"
//                 value={service.img}
//                 onChange={(e) => updateService(i, "img", e.target.value)}
//                 className="border rounded p-2 flex-1"
//               />
//               <button
//                 onClick={() => deleteService(i)}
//                 className="bg-red-500 text-white px-3 rounded"
//               >
//                 Delete
//               </button>
//             </div>
//           ))}
//           <button
//             onClick={addService}
//             className="bg-blue-600 text-white px-4 py-1 rounded mt-2"  >
//             + Add Service
//           </button>
//         </div>

//         {/* Development Process */}
//         <div>
//           <label className="font-semibold block mb-2">Development Process Steps:</label>
//           {steps.map((step, i) => (
//             <div key={i} className="flex gap-2 mb-2">
//               <input
//                 type="text"
//                 placeholder="Step Title"
//                 value={step.title}
//                 onChange={(e) => updateStep(i, "title", e.target.value)}
//                 className="border rounded p-2 flex-1"  />
//               <input
//                 type="text"
//                 placeholder="Step Description"
//                 value={step.desc}
//                 onChange={(e) => updateStep(i, "desc", e.target.value)}
//                 className="border rounded p-2 flex-1" />
//               <button
//                 onClick={() => deleteStep(i)}
//                 className="bg-red-500 text-white px-3 rounded" >
//                 Delete
//               </button>
//             </div>
//           ))}
//           <button
//             onClick={addStep}
//             className="bg-blue-600 text-white px-4 py-1 rounded mt-2">
//             + Add Step
//           </button>
//         </div>
//       </div>

//       <button
//         onClick={goBack}
//         className="mt-6 bg-gray-200 px-3 py-1 rounded hover:bg-gray-300 transition">
//         Back to Dashboard
//       </button>
//     </div>  
//   );
// };
// export default HomePage;
