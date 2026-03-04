import React from "react";
import {
  Users,
  Building2,
  MapPin,
  Mail,
  Link as LinkIcon,
  Twitter,
  Linkedin,
  Award,
} from "lucide-react";
const Sidebar = ({ user }) => {
  if (!user) return null;

  return (
    <aside className="w-full md:w-[296px] shrink-0 md:-mt-8">
      <div className="flex items-center gap-4 md:block">
        <div className="relative z-[4] w-16 h-16 md:w-full md:h-auto mb-2 md:mb-0">
          <img
            src={user.avatar_url}
            alt={user.name}
            className="w-full aspect-square rounded-full border border-[var(--color-border-default)]"
          />
          <div className="absolute bottom-[-4px] md:bottom-8 right-[-4px] md:right-2 bg-[var(--color-canvas-default)] border border-[var(--color-border-default)] rounded-full w-6 h-6 md:w-[38px] md:h-[38px] flex items-center justify-center shadow-sm text-xs md:text-base">
            <span className="status-emoji">🚀</span>
          </div>
        </div>
        <div className="py-4">
          <h1 className="text-[26px] font-semibold leading-[1.25] m-0">
            {user.name}
          </h1>
          <h2 className="text-xl font-light leading-6 text-[var(--color-fg-muted)] m-0">
            {user.login}
          </h2>
        </div>
      </div>

      <div className="mb-4">
        <p className="text-base mb-4">
          {user.bio ||
            "Director of Engineering @UptimeAI Python, Angular, Javascript, NodeJS, MongoDB, Influx DB, TimescaleDB, Streamsets, Kafka, AWS, Azure, HTML5, CSS"}
        </p>
        <button className="w-full bg-[var(--color-canvas-subtle)] border border-[var(--color-border-default)] rounded-md px-4 py-1.5 font-medium text-[var(--color-fg-default)] hover:bg-[#f3f4f6]">
          Edit profile
        </button>
      </div>

      <div className="flex items-center gap-1 mb-4">
        <div className="flex items-center gap-1">
          <Users size={16} color="#656d76" />
          <span className="font-semibold text-[var(--color-fg-default)]">
            {user.followers}
          </span>
          <span className="text-[var(--color-fg-muted)]">followers</span>
        </div>
        <span className="text-[var(--color-fg-muted)]">·</span>
        <div className="flex items-center gap-1">
          <span className="font-semibold text-[var(--color-fg-default)]">
            {user.following}
          </span>
          <span className="text-[var(--color-fg-muted)]">following</span>
        </div>
      </div>

      <div className="border-t border-[var(--color-border-muted)] py-4 flex flex-col gap-1">
        <div className="flex items-center gap-2 text-sm">
          <Building2 size={16} color="#656d76" />
          <span>{user.company || "UptimeAI"}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <MapPin size={16} color="#656d76" />
          <span>{user.location || "Bangalore, India"}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Mail size={16} color="#656d76" />
          <span>kushwaha.shreeram@gmail.com</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <LinkIcon size={16} color="#656d76" />
          <a
            href={user.blog || "http://shreeramk.com"}
            className="text-[var(--color-fg-default)] hover:text-[var(--color-accent-fg)] hover:no-underline"
          >
            {user.blog || "http://shreeramk.com"}
          </a>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Linkedin size={16} color="#656d76" />
          <a
            href="#"
            className="text-[var(--color-fg-default)] hover:text-[var(--color-accent-fg)] hover:no-underline"
          >
            in/shreeramkushwaha
          </a>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Twitter size={16} color="#656d76" />
          <a
            href="#"
            className="text-[var(--color-fg-default)] hover:text-[var(--color-accent-fg)] hover:no-underline"
          >
            @pom_fret
          </a>
        </div>
      </div>

      <div className="border-t border-[var(--color-border-muted)] py-4">
        <h3 className="text-base font-semibold mb-2">Achievements</h3>
        <div className="flex gap-2">
          <div className="w-16 h-16 relative">
            <img
              src="https://github.githubassets.com/images/modules/profile/badge-pull-shark-default.png"
              alt="Pull Shark"
              title="Pull Shark"
              className="w-full"
            />
          </div>
          <div className="w-16 h-16 relative">
            <img
              src="https://github.githubassets.com/images/modules/profile/badge-yolo-default.png"
              alt="YOLO"
              title="YOLO"
              className="w-full"
            />
          </div>
          <div className="w-16 h-16 relative">
            <img
              src="https://github.githubassets.com/images/modules/profile/badge-arctic-code-vault-contributor-default.png"
              alt="Arctic Code Vault"
              title="Arctic Code Vault"
              className="w-full"
            />
            <span className="absolute bottom-0 right-0 bg-[#388bfd] text-white text-[10px] px-1 py-0.5 rounded-full border-2 border-white">
              x4
            </span>
          </div>
        </div>
      </div>

      <div className="border-t border-[var(--color-border-muted)] py-4">
        <h3 className="text-base font-semibold mb-2">Organizations</h3>
        <div className="flex gap-2">
          <div className="w-8 h-8 border border-[var(--color-border-muted)] rounded-md overflow-hidden">
            <img
              src="https://avatars.githubusercontent.com/u/60451731?s=64&v=4"
              alt="UptimeAI"
              title="UptimeAI"
              className="w-full"
            />
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
