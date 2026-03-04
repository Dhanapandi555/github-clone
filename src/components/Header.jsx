import React from "react";
import {
  Search,
  Plus,
  Bell,
  ChevronDown,
  BookOpen,
  Layout,
  Package,
  Star,
  Menu,
} from "lucide-react";
const Header = () => {
  return (
    <header className="bg-[var(--color-canvas-default)] border-b border-[var(--color-border-muted)] px-4 md:px-8 py-2 flex items-center justify-between h-16 z-50">
      <div className="flex items-center gap-4">
        <Menu className="block md:hidden" size={24} />
        <svg
          height="32"
          viewBox="0 0 16 16"
          version="1.1"
          width="32"
          aria-hidden="true"
          className="text-[var(--color-fg-default)]"
        >
          <path
            fill="currentColor"
            d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 01-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 010 8c0-4.42 3.58-8 8-8Z"
          ></path>
        </svg>
        <div className="hidden md:block font-semibold text-sm">shreeramk</div>
      </div>

      <div className="hidden md:flex flex-1 max-w-[450px] mx-4">
        <div className="w-full">
          <div className="flex items-center bg-[var(--color-canvas-subtle)] border border-[var(--color-border-default)] rounded-md px-2 py-1 gap-2">
            <Search size={16} color="#656d76" />
            <input
              type="text"
              placeholder="Type / to search"
              className="bg-transparent border-none text-sm text-[var(--color-fg-default)] w-full outline-none"
            />
            <span className="border border-[var(--color-border-default)] rounded-[3px] px-1 text-[12px] text-[var(--color-fg-muted)]">
              /
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center">
        <div className="flex items-center gap-4 text-[var(--color-fg-muted)]">
          <div className="flex items-center gap-0.5">
            <Plus size={16} />
            <ChevronDown size={12} />
          </div>
          <Bell size={18} />
          <div className="flex items-center gap-0.5">
            <Layout size={18} />
            <ChevronDown size={12} />
          </div>
          <BookOpen size={18} />
          <div className="w-6 h-6 rounded-full overflow-hidden border border-[var(--color-border-default)]">
            <img
              src="https://avatars.githubusercontent.com/u/14846067?v=4"
              alt="user"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
