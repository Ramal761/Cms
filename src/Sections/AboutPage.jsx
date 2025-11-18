
import React, { useState } from "react";

const AboutPage = ({ goBack }) => {
  const [headerTitle, setHeaderTitle] = useState("About Us");
  const [ceoName, setCeoName] = useState("Syed Aleem Haider");
  const [ceoRole, setCeoRole] = useState("Chief Executive Officer");
  const [ceoDescription, setCeoDescription] = useState(
    "At DevSpots.us, we believe technology should not just solve problems. It should anticipate them."
  );

  const [highlightTitle, setHighlightTitle] = useState("Empowering Businesses, Inspiring Innovation");
  const [highlightText, setHighlightText] = useState(
    "At DevSpots, we specialize in transforming businesses with enterprise-grade software solutions tailored to their needs..."
  );

  const [missionTitle, setMissionTitle] = useState("Our Mission");
  const [missionText, setMissionText] = useState(
    "To deliver next-generation web, mobile, and AI-driven solutions that redefine user experience..."
  );
  const [visionTitle, setVisionTitle] = useState("Our Vision");
  const [visionText, setVisionText] = useState(
    "To pioneer the future of intelligent digital transformation by merging innovation, design, and autonomous AI..."
  );

  const [values, setValues] = useState([
    { id: 1, title: "Ship & Iterate", desc: "We move swiftly, refining our approach." },
    { id: 2, title: "Trusted Pair of Hands", desc: "Dependable and steadfast, we are always there when it matters." },
    { id: 3, title: "Overdeliver on the Promise", desc: "Exceeding expectations is our standard." },
    { id: 4, title: "Clear is Kind", desc: "Transparent, honest communication keeps everyone on the same page." },
  ]);

  const [team, setTeam] = useState([
    { id: 1, name: "Ahmad Ali", skills: "UI/UX Designer" },
    { id: 2, name: "Ali Raza", skills: "Frontend Developer" },
    { id: 3, name: "Abdul Malik", skills: "Backend Engineer" },
    { id: 4, name: "Hassan Iqbal", skills: "Project Manager" },
    { id: 5, name: "Ahmed", skills: "QA Analyst" },
    { id: 6, name: "Usman Tariq", skills: "Full Stack Developer" },
  ]);

  const addValueCard = () => setValues([...values, { id: Date.now(), title: "New Value", desc: "Description..." }]);
  const updateValue = (idx, key, value) => { const updated = [...values]; updated[idx][key] = value; setValues(updated); };
  const deleteValue = (idx) => setValues(values.filter((_, i) => i !== idx));

  const addTeamMember = () => setTeam([...team, { id: Date.now(), name: "New Member", skills: "Role" }]);
  const updateTeamMember = (idx, key, value) => { const updated = [...team]; updated[idx][key] = value; setTeam(updated); };
  const deleteTeamMember = (idx) => setTeam(team.filter((_, i) => i !== idx));

  const handleSave = () => {
    const payload = {
      headerTitle,
      ceo: { ceoName, ceoRole, ceoDescription },
      highlight: { highlightTitle, highlightText },
      mission: { missionTitle, missionText },
      vision: { visionTitle, visionText },
      values,
      team
    };
    console.log("CMS payload:", payload);
    alert("Payload printed to console. Connect to API/Firestore to save.");
  };

  return (
    <div className="p-6 space-y-8 max-w-6xl mx-auto">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">About Page CMS</h1>
        <div className="flex gap-2">
          {goBack && <button onClick={goBack} className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300">Back</button>}
          <button onClick={handleSave} className="px-4 py-1 rounded bg-indigo-600 text-white hover:bg-indigo-700">Save All</button>
        </div>
      </div>

      <section className="bg-white rounded-lg p-6 shadow space-y-4">
        <h2 className="font-semibold text-lg">Header / CEO Section</h2>
        <input value={headerTitle} onChange={(e) => setHeaderTitle(e.target.value)} className="w-full border rounded p-2" placeholder="Page Title" />
        <input value={ceoName} onChange={(e) => setCeoName(e.target.value)} className="w-full border rounded p-2" placeholder="CEO Name" />
        <input value={ceoRole} onChange={(e) => setCeoRole(e.target.value)} className="w-full border rounded p-2" placeholder="CEO Role" />
        <textarea value={ceoDescription} onChange={(e) => setCeoDescription(e.target.value)} className="w-full border rounded p-2 h-24" placeholder="CEO Description" />
      </section>

      <section className="bg-white rounded-lg p-6 shadow space-y-2">
        <h2 className="font-semibold text-lg">Highlight Panel</h2>
        <input value={highlightTitle} onChange={(e) => setHighlightTitle(e.target.value)} className="w-full border rounded p-2" placeholder="Title" />
        <textarea value={highlightText} onChange={(e) => setHighlightText(e.target.value)} className="w-full border rounded p-2 h-24" placeholder="Text" />
      </section>

      <section className="bg-white rounded-lg p-6 shadow grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <input value={missionTitle} onChange={(e) => setMissionTitle(e.target.value)} className="w-full border rounded p-2 mb-2" placeholder="Mission Title" />
          <textarea value={missionText} onChange={(e) => setMissionText(e.target.value)} className="w-full border rounded p-2 h-28" placeholder="Mission Text" />
        </div>
        <div>
          <input value={visionTitle} onChange={(e) => setVisionTitle(e.target.value)} className="w-full border rounded p-2 mb-2" placeholder="Vision Title" />
          <textarea value={visionText} onChange={(e) => setVisionText(e.target.value)} className="w-full border rounded p-2 h-28" placeholder="Vision Text" />
        </div>
      </section>

      <section className="bg-white rounded-lg p-6 shadow space-y-4">
        <div className="flex justify-between items-center mb-3">
          <h2 className="font-semibold text-lg">Values Cards</h2>
          <button onClick={addValueCard} className="px-3 py-1 rounded bg-green-600 text-white hover:bg-green-700">+ Add Value</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {values.map((v, idx) => (
            <div key={v.id} className="border rounded-lg p-4 shadow relative hover:shadow-md transition">
              <button
                onClick={() => deleteValue(idx)}
                className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
              >
                Delete
              </button>
              <input value={v.title} onChange={(e) => updateValue(idx, "title", e.target.value)} className="w-full border-b p-2 mb-2" placeholder="Value Title" />
              <textarea value={v.desc} onChange={(e) => updateValue(idx, "desc", e.target.value)} className="w-full border-b p-2" placeholder="Value Description" />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white rounded-lg p-6 shadow space-y-4">
        <div className="flex justify-between items-center mb-3">
          <h2 className="font-semibold text-lg">Team Members</h2>
          <button onClick={addTeamMember} className="px-3 py-1 rounded bg-green-600 text-white hover:bg-green-700">+ Add Member</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {team.map((m, idx) => (
            <div key={m.id} className="border rounded-lg p-4 shadow relative hover:shadow-md transition">
              <button
                onClick={() => deleteTeamMember(idx)}
                className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
              >
                Delete
              </button>
              <input value={m.name} onChange={(e) => updateTeamMember(idx, "name", e.target.value)} className="w-full border-b p-2 mb-2" placeholder="Name" />
              <input value={m.skills} onChange={(e) => updateTeamMember(idx, "skills", e.target.value)} className="w-full border-b p-2" placeholder="Role / Skills" />
              <div className="text-xs text-gray-400 mt-2">Member ID: {m.id}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AboutPage;










