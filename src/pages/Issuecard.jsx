import React from "react";

/*
 IssueCard
 - Displays title, number, author, labels, created_at
 - Wrapped in React.memo to avoid re-render when parent re-renders due to filter changes,
   but the actual `issue` prop reference hasn't changed. This helps performance when there
   are many issues and only filter state changes.
*/
function IssueCardComponent({ issue }) {
    return (
        <article style={{ border: "1px solid #ddd", padding: 12, borderRadius: 6 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <h3 style={{ margin: 0 }}>
                    #{issue.number} — {issue.title}
                </h3>
                <small style={{ color: "#555" }}>{new Date(issue.created_at).toLocaleDateString()}</small>
            </div>

            <div style={{ marginTop: 8 }}>
                <span style={{ color: "#333", marginRight: 8 }}>Author: {issue.user?.login}</span>
                {issue.labels && issue.labels.map((lab) => (
                    <span
                        key={lab.id || lab.name}
                        style={{
                            display: "inline-block",
                            padding: "2px 8px",
                            marginRight: 6,
                            background: "#f1f1f1",
                            borderRadius: 12,
                            fontSize: 12,
                        }}
                    >
                        {lab.name}
                    </span>
                ))}
            </div>

            {issue.body && (
                <p style={{ marginTop: 10, color: "#444" }}>
                    {issue.body.slice(0, 220)}{issue.body.length > 220 ? "…" : ""}
                </p>
            )}
            <a href={issue.html_url} target="_blank" rel="noreferrer">View on GitHub</a>
        </article>
    );
}

// Memoize to avoid unnecessary re-renders.
const IssueCard = React.memo(IssueCardComponent, (prevProps, nextProps) => {
    // shallow compare issue id and updated_at; if same, skip re-render
    return prevProps.issue.id === nextProps.issue.id &&
        prevProps.issue.updated_at === nextProps.issue.updated_at;
});

export default IssueCard;
