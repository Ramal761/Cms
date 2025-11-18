
import React, { useState } from "react";
import {
  Home,
  Info,
  Briefcase,
  FolderKanban,
  MessageSquare,
  Phone,
} from "lucide-react";
import HomePage from "../Sections/HomePage";
import ContactPage from "../Sections/ContactPage";
import AboutPage from "../Sections/AboutPage";
import ProjectsPage from "../Sections/ProjectsPage";
import BlogsPage from "../Sections/BlogsPage";



const Dashboard = () => {
  const [activeSection, setActiveSection] = useState(null);

  const sections = [
    "Home",
    "About",
    "Blogs",
    "Projects",
    "Contact",
  ];

  const renderSectionPage = () => {
    switch (activeSection) {
      case "Home":
        return < HomePage goBack={() => setActiveSection(null)} />;
      case "About":
        return <AboutPage  goBack={() => setActiveSection(null)} />;
      case "Projects":
        return <ProjectsPage goBack={() => setActiveSection(null)} />;
      case "Blogs":
        return <BlogsPage goBack={() => setActiveSection(null)} />;
      case "Contact":
        return <ContactPage goBack={() => setActiveSection(null)} />;
      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r shadow-sm flex flex-col">
        <div className="h-16 flex items-center justify-center border-b">
          <h1 className="text-xl font-bold text-blue-600">My Website CMS</h1>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          <NavItem
            icon={<Home />}
            label="Home"
            active={activeSection === "Home"}
            onClick={() => setActiveSection("Home")}
          />
          <NavItem
            icon={<Info />}
            label="About"
            active={activeSection === "About"}
            onClick={() => setActiveSection("About")}
          />
          <NavItem
            icon={<Briefcase />}
            label="Projects"
            active={activeSection === "Projects"}
            onClick={() => setActiveSection("Projects")}
          />
          <NavItem
            icon={<FolderKanban />}
            label="Blogs"
            active={activeSection === "Blogs"}
            onClick={() => setActiveSection("Blogs")}
          />
    
          <NavItem
            icon={<Phone />}
            label="Contact"
            active={activeSection === "Contact"}
            onClick={() => setActiveSection("Contact")} />
        </nav>
      </aside>

      <main className="flex-1 overflow-y-auto p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Dashboard</h1>

        {activeSection ? (
          renderSectionPage()
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sections.map((section) => (
              <SectionCard
                key={section}
                title={`${section} Section`}
                description={`Manage ${section.toLowerCase()} content`}
                onManage={() => setActiveSection(section)}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

const NavItem = ({ icon, label, active, onClick }) => (
  <div
    onClick={onClick}
    className={`flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer transition ${
      active
        ? "bg-blue-50 text-blue-600 font-semibold"
        : "text-gray-700 hover:bg-gray-100"
    }`}
  >
    <span className="w-5 h-5">{icon}</span>
    <span>{label}</span>
  </div>
);

const SectionCard = ({ title, description, onManage }) => (
  <div className="bg-white border rounded-xl shadow-sm p-5 hover:shadow-md transition">
    <h2 className="text-lg font-semibold text-gray-800 mb-2">{title}</h2>
    <p className="text-sm text-gray-600 mb-4">{description}</p>
    <button
      onClick={onManage}
      className="bg-blue-600 text-white text-sm px-3 py-1.5 rounded-md hover:bg-blue-700 transition"
    >
      Manage
    </button>
  </div>
);

export default Dashboard;

