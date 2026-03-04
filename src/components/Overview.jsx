import React from "react";
import ContributionGraph from "./ContributionGraph";
const Overview = ({ user }) => {
  const popularRepos = [
    {
      name: "Complete-Python-3-Bootcamp",
      link: "#",
      visibility: "Public",
      forkedFrom: "Pierian-Data/Complete-Python-3-Bootcamp",
      description:
        "Course Files for Complete Python 3 Bootcamp Course on Udemy",
      language: "Jupyter Notebook",
      languageColor: "#DA5B0B",
    },
    {
      name: "flutter_login_ui",
      link: "#",
      visibility: "Public",
      forkedFrom: "MarcusNg/flutter_login_ui",
      description: "https://youtu.be/6kaEbTfb444",
      language: "Dart",
      languageColor: "#00B4AB",
    },
    {
      name: "gitignore",
      link: "#",
      visibility: "Public",
      forkedFrom: "github/gitignore",
      description: "A collection of useful .gitignore templates",
      language: "",
      languageColor: "",
    },
    {
      name: "node-opcua-logger",
      link: "#",
      visibility: "Public",
      forkedFrom: "goussej/node-opcua-logger",
      description: "An OPCUA Client for logging data to InfluxDB! 🚂 🏔️",
      language: "JavaScript",
      languageColor: "#f1e05a",
    },
    {
      name: "kafkajs",
      link: "#",
      visibility: "Public",
      forkedFrom: "tulios/kafkajs",
      description: "A modern Apache Kafka client for node.js",
      language: "JavaScript",
      languageColor: "#f1e05a",
    },
    {
      name: "node-opcua-1",
      link: "#",
      visibility: "Public",
      forkedFrom: "node-opcua/node-opcua",
      description:
        "an implementation of a OPC UA stack fully written in javascript and nodejs - http://node-opcua.github.io/",
      language: "TypeScript",
      languageColor: "#3178c6",
    },
  ];

  return (
    <div className="pb-12">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-base font-normal m-0">Popular repositories</h2>
        <button className="bg-transparent border-none text-[var(--color-accent-fg)] text-[12px] p-0 hover:underline">
          Customize your pins
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {popularRepos.map((repo, index) => (
          <div
            key={index}
            className="border border-[var(--color-border-default)] rounded-md p-4 flex flex-col"
          >
            <div className="mb-2">
              <div className="flex justify-between items-start">
                <a
                  href={repo.link}
                  className="font-semibold text-[var(--color-accent-fg)] text-sm"
                >
                  {repo.name}
                </a>
                <span className="border border-[var(--color-border-default)] rounded-full px-2 text-[12px] text-[var(--color-fg-muted)] font-medium">
                  {repo.visibility}
                </span>
              </div>
            </div>
            {repo.forkedFrom && (
              <div className="text-[12px] text-[var(--color-fg-muted)] mb-2">
                Forked from{" "}
                <a href="#" className="text-[var(--color-fg-muted)]">
                  {repo.forkedFrom}
                </a>
              </div>
            )}
            <p className="text-[12px] text-[var(--color-fg-muted)] mb-4 flex-1">
              {repo.description}
            </p>
            <div className="flex items-center text-[12px]">
              {repo.language && (
                <div className="flex items-center gap-1">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: repo.languageColor }}
                  ></span>
                  <span className="language-name">{repo.language}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8">
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-base font-normal m-0">
            1,753 contributions in the last year
          </h2>
          <div className="text-[12px] text-[var(--color-fg-muted)] flex items-center gap-1">
            <span>Contribution settings</span>
            <span className="text-[8px]">▼</span>
          </div>
        </div>

        <ContributionGraph />

        <div className="contribution-activity">
          <h3 className="text-base font-normal mt-6 mb-4">
            Contribution activity
          </h3>
          <div className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className="text-[var(--color-fg-muted)] bg-[var(--color-canvas-subtle)] rounded-full w-7 h-7 flex items-center justify-center border border-[var(--color-border-default)]">
                <svg viewBox="0 0 16 16" width="16" height="16">
                  <path
                    fill="currentColor"
                    d="M10.5 7.75a2.75 2.75 0 11-5.5 0 2.75 2.75 0 015.5 0zm1.435-.75a4.25 4.25 0 10-8.37 0H.75a.75.75 0 000 1.5h2.815a4.25 4.25 0 108.37 0h2.815a.75.75 0 000-1.5h-2.815z"
                  ></path>
                </svg>
              </div>
              <div className="flex-1 w-0.5 bg-[var(--color-border-muted)] my-1 min-h-[20px]"></div>
            </div>
            <div className="timeline-content">
              <span className="text-[12px] text-[var(--color-fg-default)] font-semibold">
                October 2025
              </span>
              <div className="text-sm mt-1">
                Created 56 commits in 11 repositories
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className="text-[var(--color-fg-muted)] bg-[var(--color-canvas-subtle)] rounded-full w-7 h-7 flex items-center justify-center border border-[var(--color-border-default)]">
                <svg viewBox="0 0 16 16" width="16" height="16">
                  <path
                    fill="currentColor"
                    d="M1 2.75C1 1.784 1.784 1 2.75 1h10.5c.966 0 1.75.784 1.75 1.75v10.5A1.75 1.75 0 0113.25 15H2.75A1.75 1.75 0 011 13.25V2.75zm1.75-.25a.25.25 0 00-.25.25v10.5c0 .138.112.25.25.25h10.5a.25.25 0 00.25-.25V2.75a.25.25 0 00-.25-.25H2.75z"
                  ></path>
                </svg>
              </div>
            </div>
            <div className="timeline-content">
              <div className="text-sm mt-1">
                Opened 29 pull requests in 5 repositories
              </div>
            </div>
          </div>

          <div className="mt-4 pl-11">
            <button className="w-full bg-transparent text-[var(--color-accent-fg)] border border-[var(--color-border-default)] p-1.5 text-[12px]">
              Show more activity
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Overview;
