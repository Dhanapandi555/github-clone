import React from "react";
import { BookOpen, Book, Layout, Package, Star } from "lucide-react";
const Tabs = ({ user, activeTab, onTabChange }) => {
  const tabs = [
    { id: "overview", name: "Overview", icon: <BookOpen size={18} /> },
    {
      id: "repositories",
      name: "Repositories",
      icon: <Book size={18} />,
      count: user?.public_repos || 0,
    },
    { id: "projects", name: "Projects", icon: <Layout size={18} /> },
    { id: "packages", name: "Packages", icon: <Package size={18} /> },
    { id: "stars", name: "Stars", icon: <Star size={18} />, count: 6 },
  ];

  return (
    <nav className="bg-[var(--color-canvas-default)] border-b border-[var(--color-border-muted)] sticky top-0  mt-4 md:mt-6 z-50">
      <div className="container">
        <ul className="flex list-none p-0 m-0 gap-2 overflow-x-auto pb-[1px] md:pb-0">
          {tabs.map((tab) => (
            <li
              key={tab.id}
              className={`flex items-center gap-2 px-4 py-2 cursor-pointer border-b-2 text-[var(--color-fg-default)] text-sm whitespace-nowrap hover:border-[var(--color-border-default)] ${
                activeTab === tab.id
                  ? "font-semibold border-b-[#fd8c73]"
                  : "border-transparent"
              }`}
              onClick={() => onTabChange(tab.id)}
            >
              {tab.icon}
              <span>{tab.name}</span>
              {tab.count !== undefined && (
                <span className="bg-[var(--color-neutral-muted)] rounded-[20px] px-1.5 text-[12px] font-medium ml-1">
                  {tab.count}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Tabs;
