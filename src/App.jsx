import React, { useState, useEffect } from "react";
import axios from "axios";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Tabs from "./components/Tabs";
import Overview from "./components/Overview";
function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await axios.get(
          "https://api.github.com/users/shreeramk",
        );
        setUser(response.data);
      } catch (err) {
        console.error("Error fetching user:", err);
        setError(
          "Failed to fetch user profile. Please check your internet connection or try again later.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case "overview":
        return <Overview user={user} />;
      case "repositories":
      case "projects":
      case "packages":
      case "stars":
        return (
          <div className="p-10 text-center border border-[var(--color-border-default)] rounded-md mt-4">
            <h3 className="text-base font-semibold mb-2">
              This section is currently empty.
            </h3>
            <p className="text-[12px] text-[var(--color-fg-muted)]">
              Content for {activeTab} will appear here.
            </p>
          </div>
        );
      default:
        return <Overview user={user} />;
    }
  };

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen text-2xl">
        Loading...
      </div>
    );
  if (error)
    return (
      <div className="flex flex-col justify-center items-center h-screen text-2xl p-4 text-center">
        <p>{error}</p>
        <button onClick={() => window.location.reload()} className="mt-4">
          Retry
        </button>
      </div>
    );

  return (
    <div className="min-h-screen">
      <Header />
      <Tabs user={user} activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="container flex flex-col md:flex-row pt-4 md:pt-6 gap-8">
        <Sidebar user={user} />
        <section className="flex-1">{renderContent()}</section>
      </main>
    </div>
  );
}

export default App;
