



import React, { useState } from "react";
import { Trash2 } from "lucide-react";

// Import blog images
import blog1Img from "../assets/UIux.dfd9118771d997e340d6.webp";
import blog2Img from "../assets/webdev.46792be54dda855c93d1.webp";

const BlogsPage = ({ goBack }) => {
  const [blogs, setBlogs] = useState([
    {
      id: 1,
      img: blog1Img,
      title: "Why React Remains the Most Popular Frontend Library in 2025",
      desc: "In the ever-evolving world of web development, trends come and go, but React has consistently held its ground as the leading..."
    },
    {
      id: 2,
      img: blog2Img,
      title: "Unlocking ROI: How Strategic Application Development Drives Business Growth",
      desc: "Strategic application development is a disciplined approach where every technical decision maps back to business objectives..."
    }
  ]);

  const addBlog = () => setBlogs([...blogs, { id: Date.now(), img: "", title: "", desc: "" }]);

  const updateBlog = (idx, key, value) => {
    const updated = [...blogs];
    updated[idx][key] = value;
    setBlogs(updated);
  };

  const deleteBlog = (idx) => setBlogs(blogs.filter((_, i) => i !== idx));

  const handleSave = () => {
    console.log("Blogs CMS payload:", blogs);
    alert("Blogs payload printed to console. Connect to API/Firestore to save.");
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold text-gray-800">Blogs CMS</h1>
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

      {/* Add Blog Button */}
      <div className="flex justify-end mb-4">
        <button
          onClick={addBlog}
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
        >
          + Add Blog
        </button>
      </div>

      {/* Blogs Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogs.map((blog, idx) => (
          <div
            key={blog.id}
            className="relative border rounded-2xl shadow-lg hover:shadow-2xl transition bg-white flex flex-col"
            style={{ width: "360px", minHeight: "520px" }}
          >
            {/* Delete Blog */}
            <button
              onClick={() => deleteBlog(idx)}
              className="absolute top-3 right-3 bg-red-500 hover:bg-red-600 text-white p-2 rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition flex items-center justify-center"
              title="Delete Blog"
            >
              <Trash2 className="w-4 h-4" />
            </button>

            {/* Image Input + Preview */}
            <div className="border-b p-4 flex flex-col items-center mb-3 bg-gray-50 w-full h-64 rounded-t-2xl">
              {blog.img && (
                <img
                  src={blog.img}
                  alt={blog.title || "Blog Image"}
                  className="w-full h-48 object-cover rounded-md shadow-sm mb-2"
                />
              )}
              <input
                value={blog.img}
                onChange={(e) => updateBlog(idx, "img", e.target.value)}
                className="border p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-indigo-400"
                placeholder="Image URL or imported path"
              />
            </div>

            {/* Title Input */}
            <div className="border-t p-4 bg-gray-50 mb-3">
              <input
                value={blog.title}
                onChange={(e) => updateBlog(idx, "title", e.target.value)}
                className="border-b p-2 font-semibold text-lg w-full focus:outline-none focus:ring-2 focus:ring-indigo-400"
                placeholder="Blog Title"
              />
            </div>

            {/* Description Input */}
            <div className="border-t p-4 bg-gray-50 flex-grow rounded-b-2xl">
              <textarea
                value={blog.desc}
                onChange={(e) => updateBlog(idx, "desc", e.target.value)}
                className="border-b p-2 h-28 w-full resize-none focus:outline-none focus:ring-2 focus:ring-indigo-400"
                placeholder="Blog Description"
              />
            </div>

            {/* Blog ID */}
            <div className="text-xs text-gray-400 mt-2 text-right p-2">
              Blog ID: {blog.id}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogsPage;

// import React, { useState } from "react";
// import { Trash2 } from "lucide-react";

// const BlogsPage = ({ goBack }) => {
//   const [blogs, setBlogs] = useState([
//     {
//       id: 1,
//       img: "src/assets/UIux.dfd9118771d997e340d6.webp",
//       title: "Why React Remains the Most Popular Frontend Library in 2025",
//       desc: "In the ever-evolving world of web development, trends come and go, but React has consistently held its ground as the leading..."
//     },
//     {
//       id: 2,
//       img: "src/assets/webdev.46792be54dda855c93d1.webp",
//       title: "Unlocking ROI: How Strategic Application Development Drives Business Growth",
//       desc: "Strategic application development is a disciplined approach where every technical decision maps back to business objectives..."
//     }
//   ]);

//   const addBlog = () => setBlogs([...blogs, { id: Date.now(), img: "", title: "", desc: "" }]);

//   const updateBlog = (idx, key, value) => {
//     const updated = [...blogs];
//     updated[idx][key] = value;
//     setBlogs(updated);
//   };

//   const deleteBlog = (idx) => setBlogs(blogs.filter((_, i) => i !== idx));

//   const handleSave = () => {
//     console.log("Blogs CMS payload:", blogs);
//     alert("Blogs payload printed to console. Connect to API/Firestore to save.");
//   };

//   return (
//     <div className="p-6 max-w-7xl mx-auto space-y-8">
//       {/* Header */}
//       <div className="flex justify-between items-center mb-4">
//         <h1 className="text-2xl font-bold text-gray-800">Blogs CMS</h1>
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

//       {/* Add Blog Button */}
//       <div className="flex justify-end mb-4">
//         <button
//           onClick={addBlog}
//           className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
//         >
//           + Add Blog
//         </button>
//       </div>

//       {/* Blogs Grid */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//         {blogs.map((blog, idx) => (
//           <div
//             key={blog.id}
//             className="relative border rounded-2xl shadow-lg hover:shadow-2xl transition bg-white flex flex-col"
//             style={{ width: "360px", minHeight: "520px" }}
//           >
//             {/* Delete Blog */}
//             <button
//               onClick={() => deleteBlog(idx)}
//               className="absolute top-3 right-3 bg-red-500 hover:bg-red-600 text-white p-2 rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition flex items-center justify-center"
//               title="Delete Blog"
//             >
//               <Trash2 className="w-4 h-4" />
//             </button>

//             {/* Image Input + Preview */}
//             <div className="border-b p-4 flex flex-col items-center mb-3 bg-gray-50 w-full h-64 rounded-t-2xl">
//               {blog.img && (
//                 <img
//                   src={blog.img}
//                   alt={blog.title || "Blog Image"}
//                   className="w-full h-48 object-cover rounded-md shadow-sm mb-2"
//                 />
//               )}
//               <input
//                 value={blog.img}
//                 onChange={(e) => updateBlog(idx, "img", e.target.value)}
//                 className="border p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-indigo-400"
//                 placeholder="Image URL"
//               />
//             </div>

//             {/* Title Input */}
//             <div className="border-t p-4 bg-gray-50 mb-3">
//               <input
//                 value={blog.title}
//                 onChange={(e) => updateBlog(idx, "title", e.target.value)}
//                 className="border-b p-2 font-semibold text-lg w-full focus:outline-none focus:ring-2 focus:ring-indigo-400"
//                 placeholder="Blog Title"
//               />
//             </div>

//             {/* Description Input */}
//             <div className="border-t p-4 bg-gray-50 flex-grow rounded-b-2xl">
//               <textarea
//                 value={blog.desc}
//                 onChange={(e) => updateBlog(idx, "desc", e.target.value)}
//                 className="border-b p-2 h-28 w-full resize-none focus:outline-none focus:ring-2 focus:ring-indigo-400"
//                 placeholder="Blog Description"
//               />
//             </div>

//             {/* Blog ID */}
//             <div className="text-xs text-gray-400 mt-2 text-right p-2">
//               Blog ID: {blog.id}
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default BlogsPage;


