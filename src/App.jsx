import { useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { Users } from "./pages/Users";
import { Posts } from "./pages/Posts";
import { Albums } from "./pages/Albums";

export default function App() {
  const [activeTab, setActiveTab] = useState("users");

  const stats = {
    users: 10,
    posts: 100,
    albums: 50,
  };

  return (
    <div className="layout">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        stats={stats}
      />

      <main className="main">
        {activeTab === "users" && <Users />}
        {activeTab === "posts" && <Posts />}
        {activeTab === "albums" && <Albums />}
      </main>
    </div>
  );
}
