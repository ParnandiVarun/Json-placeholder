import { useState } from "react";

export const Sidebar = ({ activeTab, setActiveTab, stats }) => {
  return (
    <aside className="sidebar">
      <h2 className="logo"> Ops Dashboard</h2>

      <div className="stats">
        <p>
          <strong>Users:</strong> {stats.users}
        </p>
        <p>
          <strong>Posts:</strong> {stats.posts}
        </p>
        <p>
          <strong>Albums:</strong> {stats.albums}
        </p>
      </div>

      <nav className="nav">
        <button
          className={activeTab === "users" ? "active" : ""}
          onClick={() => setActiveTab("users")}
        >
          Users
        </button>

        <button
          className={activeTab === "posts" ? "active" : ""}
          onClick={() => setActiveTab("posts")}
        >
          Posts
        </button>

        <button
          className={activeTab === "albums" ? "active" : ""}
          onClick={() => setActiveTab("albums")}
        >
          Albums
        </button>
      </nav>
    </aside>
  );
};
