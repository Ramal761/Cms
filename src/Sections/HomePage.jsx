import React, { useState } from "react";

// Imported Assets
import client1 from "../assets/manthar.bd2f84e5ca5f12e1bd40.jpg";
import client2 from "../assets/sanaidee.e4ef883a8c91c6802b9c33ea3153b3a7.svg";
import reactLogo from "../assets/react.svg";
import nodeLogo from "../assets/nodejs-logo.8554552a79e2305d4270.png";

import webDevImg from "../assets/Custom-software-development.60201810629638bfe540.webp";
import mobileAppImg from "../assets/blog1.292ece9c470db3ac47b9.jpeg";
import uiuxImg from "../assets/staff-augmentation.6ef5ef8473c0775a7006.webp";

const HomePage = ({ goBack }) => {
  // Headings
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
  const [heroImage, setHeroImage] = useState(""); // no placeholder
  const handleImageUpload = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setHeroImage(reader.result);
    reader.readAsDataURL(file);
  };

  // CLIENT IMAGES
  const [clientImages, setClientImages] = useState([client1, client2]);

  // TECH STACK
  const [techStack, setTechStack] = useState([
    { name: "React", logo: reactLogo },
    { name: "Node.js", logo: nodeLogo },
  ]);

  // SERVICES
  const [services, setServices] = useState([
    { title: "Web Development", img: webDevImg },
    { title: "Mobile Apps", img: mobileAppImg },
    { title: "UI/UX Design", img: uiuxImg },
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
  const addItem = (setter, arr, item) => setter([...arr, item]);
  const deleteItem = (setter, arr, index) => setter(arr.filter((_, i) => i !== index));
  const updateItem = (setter, arr, index, key, value) => {
    const updated = [...arr];
    if (key) updated[index] = { ...updated[index], [key]: value };
    else updated[index] = value;
    setter(updated);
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
              <input value={feature} onChange={(e) => updateItem(setFeatures, features, i, null, e.target.value)} className="border rounded p-2 flex-1" />
              <button onClick={() => deleteItem(setFeatures, features, i)} className="bg-red-500 text-white px-3 rounded">Delete</button>
            </div>
          ))}
          <button onClick={() => addItem(setFeatures, features, "")} className="bg-blue-600 text-white px-4 py-1 rounded mt-2">+ Add Feature</button>
        </div>

        {/* Stats */}
        <div>
          <label className="font-semibold block mb-2">Stats:</label>
          {stats.map((stat, i) => (
            <div key={i} className="flex gap-2 mb-2">
              <input type="text" placeholder="Number" value={stat.number} onChange={(e) => updateItem(setStats, stats, i, "number", e.target.value)} className="border rounded p-2 w-24" />
              <input type="text" placeholder="Label" value={stat.label} onChange={(e) => updateItem(setStats, stats, i, "label", e.target.value)} className="border rounded p-2 flex-1" />
              <button onClick={() => deleteItem(setStats, stats, i)} className="bg-red-500 text-white px-3 rounded">Delete</button>
            </div>
          ))}
          <button onClick={() => addItem(setStats, stats, { number: "", label: "" })} className="bg-blue-600 text-white px-4 py-1 rounded mt-2">+ Add Stat</button>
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
            <div key={i} className="flex gap-2 mb-2 items-center">
              <input type="text" value={url} onChange={(e) => updateItem(setClientImages, clientImages, i, null, e.target.value)} className="border rounded p-2 flex-1" />
              <img src={url} alt={`client ${i}`} className="w-20 h-20 object-contain border rounded" />
              <button onClick={() => deleteItem(setClientImages, clientImages, i)} className="bg-red-500 text-white px-3 rounded">Delete</button>
            </div>
          ))}
          <button onClick={() => addItem(setClientImages, clientImages, "")} className="bg-blue-600 text-white px-4 py-1 rounded mt-2">+ Add Client Image</button>
        </div>

        {/* Tech Stack */}
        <div>
          <label className="font-semibold block mb-2">Tech Stack:</label>
          {techStack.map((tech, i) => (
            <div key={i} className="flex gap-2 mb-2 items-center">
              <input type="text" value={tech.name} onChange={(e) => updateItem(setTechStack, techStack, i, "name", e.target.value)} className="border p-2 rounded flex-1" />
              <input type="text" value={tech.logo} onChange={(e) => updateItem(setTechStack, techStack, i, "logo", e.target.value)} className="border p-2 rounded flex-1" />
              <img src={tech.logo} alt={tech.name} className="w-10 h-10 object-contain border rounded" />
              <button onClick={() => deleteItem(setTechStack, techStack, i)} className="bg-red-500 text-white px-3 rounded">Delete</button>
            </div>
          ))}
          <button onClick={() => addItem(setTechStack, techStack, { name: "", logo: "" })} className="bg-blue-600 text-white px-4 py-1 rounded mt-2">+ Add Tech</button>
        </div>

        {/* Services */}
        <div>
          <label className="font-semibold block mb-2">Services:</label>
          {services.map((service, i) => (
            <div key={i} className="flex gap-2 mb-2 items-center">
              <input type="text" value={service.title} onChange={(e) => updateItem(setServices, services, i, "title", e.target.value)} className="border p-2 rounded flex-1" />
              <input type="text" value={service.img} onChange={(e) => updateItem(setServices, services, i, "img", e.target.value)} className="border p-2 rounded flex-1" />
              <img src={service.img} alt={service.title} className="w-20 h-20 object-contain border rounded" />
              <button onClick={() => deleteItem(setServices, services, i)} className="bg-red-500 text-white px-3 rounded">Delete</button>
            </div>
          ))}
          <button onClick={() => addItem(setServices, services, { title: "", img: "" })} className="bg-blue-600 text-white px-4 py-1 rounded mt-2">+ Add Service</button>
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

//   // FEATURES
//   const [features, setFeatures] = useState([
//     "Quality Product",
//     "Latest Technology Stack",
//     "Trusted by Startups to Fortune 500",
//   ]);

//   // STATS
//   const [stats, setStats] = useState([
//     { number: "10", label: "Years in Business" },
//     { number: "250", label: "Developers" },
//     { number: "500", label: "Apps Delivered" },
//   ]);

//   // HERO IMAGE
//   const [heroImage, setHeroImage] = useState("");

//   const handleImageUpload = (e) => {
//     const file = e.target.files && e.target.files[0];
//     if (!file) return;
//     const reader = new FileReader();
//     reader.onloadend = () => setHeroImage(reader.result);
//     reader.readAsDataURL(file);
//   };

//   // CLIENT IMAGES (from public folder)
//   const [clientImages, setClientImages] = useState([
//     "src/assets/manthar.bd2f84e5ca5f12e1bd40.jpg",
//     "src/assets/sanaidee.e4ef883a8c91c6802b9c33ea3153b3a7.svg",
//   ]);

//   // TECH STACK (from public folder)
//   const [techStack, setTechStack] = useState([
//     { name: "React", logo: "src/assets/react.svg" },
//     { name: "Node.js", logo: "src/assets/nodejs-logo.8554552a79e2305d4270.png" },
//   ]);

//   // SERVICES (from public folder)
//   const [services, setServices] = useState([
//     { title: "Web Development", img: "src/assets/Custom-software-development.60201810629638bfe540.webp" },
//     { title: "Mobile Apps", img: "src/assets/blog1.292ece9c470db3ac47b9.jpeg" },
//     { title: "UI/UX Design", img: "src/assets/staff-augmentation.6ef5ef8473c0775a7006.webp" },
//   ]);

//   // DEVELOPMENT PROCESS
//   const [steps, setSteps] = useState([
//     { title: "Planning", desc: "Understand client requirements and scope." },
//     { title: "Design", desc: "Create wireframes and UI/UX designs." },
//     { title: "Development", desc: "Develop the product using latest technologies." },
//   ]);

//   // ENGAGEMENT MODELS
//   const [engagementModels, setEngagementModels] = useState([
//     {
//       title: "Fixed Scope Fixed Price",
//       points: ["Predefined cost and timeline.", "No hidden charges.", "Best for small projects."],
//     },
//     {
//       title: "Time & Material",
//       points: ["Flexible pricing based on work.", "Full control over changes.", "Ideal for evolving projects."],
//     },
//   ]);

//   // ---------------- FUNCTIONS ----------------

//   const addFeature = () => setFeatures([...features, ""]);
//   const deleteFeature = (i) => setFeatures(features.filter((_, idx) => idx !== i));
//   const updateFeature = (i, value) => {
//     const updated = [...features];
//     updated[i] = value;
//     setFeatures(updated);
//   };

//   const addStat = () => setStats([...stats, { number: "", label: "" }]);
//   const deleteStat = (i) => setStats(stats.filter((_, idx) => idx !== i));
//   const updateStat = (i, key, value) => {
//     const updated = [...stats];
//     updated[i] = { ...updated[i], [key]: value };
//     setStats(updated);
//   };

//   const addClientImage = () => setClientImages([...clientImages, ""]);
//   const deleteClientImage = (i) => setClientImages(clientImages.filter((_, idx) => idx !== i));
//   const updateClientImage = (i, value) => {
//     const updated = [...clientImages];
//     updated[i] = value;
//     setClientImages(updated);
//   };

//   const addTech = () => setTechStack([...techStack, { name: "", logo: "" }]);
//   const deleteTech = (i) => setTechStack(techStack.filter((_, idx) => idx !== i));
//   const updateTech = (i, key, value) => {
//     const updated = [...techStack];
//     updated[i] = { ...updated[i], [key]: value };
//     setTechStack(updated);
//   };

//   const addService = () => setServices([...services, { title: "", img: "" }]);
//   const deleteService = (i) => setServices(services.filter((_, idx) => idx !== i));
//   const updateService = (i, key, value) => {
//     const updated = [...services];
//     updated[i] = { ...updated[i], [key]: value };
//     setServices(updated);
//   };

//   const addStep = () => setSteps([...steps, { title: "", desc: "" }]);
//   const deleteStep = (i) => setSteps(steps.filter((_, idx) => idx !== i));
//   const updateStep = (i, key, value) => {
//     const updated = [...steps];
//     updated[i] = { ...updated[i], [key]: value };
//     setSteps(updated);
//   };

//   const addEngagementModel = () => setEngagementModels([...engagementModels, { title: "", points: [""] }]);
//   const deleteEngagementModel = (i) => setEngagementModels(engagementModels.filter((_, idx) => idx !== i));
//   const updateEngagementModel = (i, key, value) => {
//     const updated = [...engagementModels];
//     updated[i] = { ...updated[i], [key]: value };
//     setEngagementModels(updated);
//   };
//   const addModelPoint = (modelIndex) => {
//     const updated = [...engagementModels];
//     updated[modelIndex].points.push("");
//     setEngagementModels(updated);
//   };
//   const deleteModelPoint = (modelIndex, pointIndex) => {
//     const updated = [...engagementModels];
//     updated[modelIndex].points = updated[modelIndex].points.filter((_, i) => i !== pointIndex);
//     setEngagementModels(updated);
//   };
//   const updateModelPoint = (modelIndex, pointIndex, value) => {
//     const updated = [...engagementModels];
//     const pts = [...updated[modelIndex].points];
//     pts[pointIndex] = value;
//     updated[modelIndex] = { ...updated[modelIndex], points: pts };
//     setEngagementModels(updated);
//   };

//   // ---------------- UI ----------------

//   return (
//     <div className="space-y-10 p-6">
//       <h2 className="text-2xl font-semibold mb-4">Manage Home Section</h2>

//       <div className="bg-white p-6 rounded-lg shadow-sm border space-y-6">
//         {/* Main Heading */}
//         <div>
//           <label className="font-semibold block mb-1">Main Heading:</label>
//           <input type="text" value={mainHeading} onChange={(e) => setMainHeading(e.target.value)} className="border rounded w-full p-2" />
//         </div>

//         {/* Subheading */}
//         <div>
//           <label className="font-semibold block mb-1">Subheading:</label>
//           <input type="text" value={subHeading} onChange={(e) => setSubHeading(e.target.value)} className="border rounded w-full p-2" />
//         </div>

//         {/* Features */}
//         <div>
//           <label className="font-semibold block mb-2">Features:</label>
//           {features.map((feature, i) => (
//             <div key={i} className="flex gap-2 mb-2">
//               <input value={feature} onChange={(e) => updateFeature(i, e.target.value)} className="border rounded p-2 flex-1" />
//               <button onClick={() => deleteFeature(i)} className="bg-red-500 text-white px-3 rounded">Delete</button>
//             </div>
//           ))}
//           <button onClick={addFeature} className="bg-blue-600 text-white px-4 py-1 rounded mt-2">+ Add Feature</button>
//         </div>

//         {/* Stats */}
//         <div>
//           <label className="font-semibold block mb-2">Stats Boxes:</label>
//           {stats.map((stat, i) => (
//             <div key={i} className="flex gap-2 mb-2">
//               <input type="text" placeholder="Number" value={stat.number} onChange={(e) => updateStat(i, "number", e.target.value)} className="border rounded p-2 w-24" />
//               <input type="text" placeholder="Label" value={stat.label} onChange={(e) => updateStat(i, "label", e.target.value)} className="border rounded p-2 flex-1" />
//               <button onClick={() => deleteStat(i)} className="bg-red-500 text-white px-3 rounded">Delete</button>
//             </div>
//           ))}
//           <button onClick={addStat} className="bg-blue-600 text-white px-4 py-1 rounded mt-2">+ Add Stat</button>
//         </div>

//         {/* Hero Image */}
//         <div>
//           <label className="font-semibold block mb-2">Hero Image:</label>
//           <input type="file" onChange={handleImageUpload} />
//           {heroImage && <img src={heroImage} alt="Hero Preview" className="mt-3 max-w-xs rounded border" />}
//         </div>

//         {/* Client Images */}
//         <div>
//           <label className="font-semibold block mb-2">Client Images:</label>
//           {clientImages.map((url, i) => (
//             <div key={i} className="flex gap-2 mb-2">
//               <input type="text" value={url} onChange={(e) => updateClientImage(i, e.target.value)} className="border rounded p-2 flex-1" />
//               <img src={url} alt={`client ${i}`} className="w-20 h-20 object-contain border rounded" />
//               <button onClick={() => deleteClientImage(i)} className="bg-red-500 text-white px-3 rounded">Delete</button>
//             </div>
//           ))}
//           <button onClick={addClientImage} className="bg-blue-600 text-white px-4 py-1 rounded mt-2">+ Add Client Image</button>
//         </div>

//         {/* Tech Stack */}
//         <div>
//           <label className="font-semibold block mb-2">Tech Stack:</label>
//           {techStack.map((tech, i) => (
//             <div key={i} className="flex gap-2 mb-2 items-center">
//               <input type="text" placeholder="Tech Name" value={tech.name} onChange={(e) => updateTech(i, "name", e.target.value)} className="border p-2 rounded flex-1" />
//               <input type="text" placeholder="Logo URL" value={tech.logo} onChange={(e) => updateTech(i, "logo", e.target.value)} className="border p-2 rounded flex-1" />
//               <img src={tech.logo} alt={tech.name} className="w-10 h-10 object-contain border rounded" />
//               <button onClick={() => deleteTech(i)} className="bg-red-500 text-white px-3 rounded">Delete</button>
//             </div>
//           ))}
//           <button onClick={addTech} className="bg-blue-600 text-white px-4 py-1 rounded mt-2">+ Add Tech</button>
//         </div>

//         {/* Services */}
//         <div>
//           <label className="font-semibold block mb-2">Services:</label>
//           {services.map((service, i) => (
//             <div key={i} className="flex gap-2 mb-2 items-center">
//               <input type="text" placeholder="Service Title" value={service.title} onChange={(e) => updateService(i, "title", e.target.value)} className="border p-2 rounded flex-1" />
//               <input type="text" placeholder="Image URL" value={service.img} onChange={(e) => updateService(i, "img", e.target.value)} className="border p-2 rounded flex-1" />
//               <img src={service.img} alt={service.title} className="w-20 h-20 object-contain border rounded" />
//               <button onClick={() => deleteService(i)} className="bg-red-500 text-white px-3 rounded">Delete</button>
//             </div>
//           ))}
//           <button onClick={addService} className="bg-blue-600 text-white px-4 py-1 rounded mt-2">+ Add Service</button>
//         </div>
//       </div>

//       {/* Back & Save */}
//       <div className="flex gap-2 mt-4">
//         <button onClick={goBack} className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400">Back to Dashboard</button>
//         <button
//           onClick={() => {
//             console.log({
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
//             });
//             alert("Save function not connected yet.");
//           }}
//           className="bg-indigo-600 text-white px-5 py-2 rounded hover:bg-indigo-700"
//         >
//           Save
//         </button>
//       </div>
//     </div>
//   );
// };

// export default HomePage;






