import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
    const [value, setValue] = useState("");
    const navigate = useNavigate();

    function onSubmit(e) {
        e.preventDefault();
        const trimmed = value.trim();
        if (!trimmed) return;
        // Expect format owner/repo
        const parts = trimmed.split("/");
        if (parts.length !== 2) {
            alert("Please enter repository in format owner/repo (e.g. facebook/react)");
            return;
        }
        const [owner, repoName] = parts;
        navigate(`/repo/${encodeURIComponent(owner)}/${encodeURIComponent(repoName)}`);
    }

    return (
        <main style={{ maxWidth: 800, margin: "0 auto" }}>
            <h1>Issue Tracker</h1>
            <p>Enter a GitHub repo in the format <code>owner/repo</code></p>
            <form onSubmit={onSubmit} style={{ display: "flex", gap: 8, marginTop: 12 }}>
                <input
                    placeholder="owner/repo"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    style={{ flex: 1, padding: "8px 10px" }}
                />
                <button type="submit" style={{ padding: "8px 12px" }}>View Issues</button>
            </form>
        </main>
    );
}
