import React, { useState } from "react";

const ContactPage = ({ goBack }) => {
  // --- CMS State ---
  const [heading, setHeading] = useState("Contact Us");
  const [highlightWord, setHighlightWord] = useState("Contact");
  const [description, setDescription] = useState(
    "We love making new connections. So, if you just want to say Hi, collaborate, or have a project in mind — we're happy to hear from you!"
  );
  const [formFields, setFormFields] = useState({
    namePlaceholder: "Your name*",
    emailPlaceholder: "Your email*",
    websitePlaceholder: "Your website (if you have one)",
    messagePlaceholder: "Tell us a bit about your project*",
    privacyText: "I agree to the privacy policy",
    submitText: "Send",
  });

  const handleFieldChange = (key, value) => {
    setFormFields({ ...formFields, [key]: value });
  };

  const handleSave = () => {
    const payload = {
      heading,
      highlightWord,
      description,
      formFields,
    };
    console.log("Contact CMS payload:", payload);
    alert("Payload printed to console. Connect to API/Firestore to save.");
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold text-gray-800">Contact CMS</h1>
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

      {/* CMS Fields */}
      <div className="space-y-4">
        {/* Heading */}
        <div>
          <label className="font-semibold text-gray-700 mb-1 block">Highlight Word:</label>
          <input
            type="text"
            value={highlightWord}
            onChange={(e) => setHighlightWord(e.target.value)}
            className="border p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-indigo-400"
            placeholder="Word to highlight in heading"
          />
        </div>
        <div>
          <label className="font-semibold text-gray-700 mb-1 block">Heading:</label>
          <input
            type="text"
            value={heading}
            onChange={(e) => setHeading(e.target.value)}
            className="border p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-indigo-400"
            placeholder="Heading"
          />
        </div>

        {/* Description */}
        <div>
          <label className="font-semibold text-gray-700 mb-1 block">Description:</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="border p-2 rounded w-full h-28 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-400"
            placeholder="Section description"
          />
        </div>

        {/* Form Placeholders */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="font-semibold text-gray-700 mb-1 block">Name :</label>
            <input
              type="text"
              value={formFields.namePlaceholder}
              onChange={(e) => handleFieldChange("namePlaceholder", e.target.value)}
              className="border p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>
          <div>
            <label className="font-semibold text-gray-700 mb-1 block">Email :</label>
            <input
              type="text"
              value={formFields.emailPlaceholder}
              onChange={(e) => handleFieldChange("emailPlaceholder", e.target.value)}
              className="border p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>
          <div>
            <label className="font-semibold text-gray-700 mb-1 block">Website :</label>
            <input
              type="text"
              value={formFields.websitePlaceholder}
              onChange={(e) => handleFieldChange("websitePlaceholder", e.target.value)}
              className="border p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>
          <div>
            <label className="font-semibold text-gray-700 mb-1 block">Message :</label>
            <input
              type="text"
              value={formFields.messagePlaceholder}
              onChange={(e) => handleFieldChange("messagePlaceholder", e.target.value)}
              className="border p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>
          <div>
            <label className="font-semibold text-gray-700 mb-1 block">Privacy Text:</label>
            <input
              type="text"
              value={formFields.privacyText}
              onChange={(e) => handleFieldChange("privacyText", e.target.value)}
              className="border p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>
          <div>
            <label className="font-semibold text-gray-700 mb-1 block">Submit Button Text:</label>
            <input
              type="text"
              value={formFields.submitText}
              onChange={(e) => handleFieldChange("submitText", e.target.value)}
              className="border p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;