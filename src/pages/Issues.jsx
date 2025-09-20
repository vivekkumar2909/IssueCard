import React, { useEffect, useReducer, useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import IssueCard from "../components/IssueCard";
import FilterControls from "../components/FilterControls";

/*
 Filter reducer manages:
   - status: 'open' | 'closed' | 'all'
   - label: '' (substring filter)
*/
function filtersReducer(state, action) {
    switch (action.type) {
        case "SET_STATUS":
            return { ...state, status: action.payload };
        case "SET_LABEL":
            return { ...state, label: action.payload };
        case "RESET":
            return { status: "open", label: "" };
        default:
            return state;
    }
}

export default function IssuesPage() {
    const { owner, repoName } = useParams();
    const [issues, setIssues] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // filter state managed by useReducer
    const [filters, dispatch] = useReducer(filtersReducer, { status: "open", label: "" });

    useEffect(() => {
        let isMounted = true;
        const source = axios.CancelToken.source();

        async function fetchIssues() {
            setLoading(true);
            setError(null);
            setIssues([]);
            const stateParam = filters.status || "open"; // default open
            const url = `https://api.github.com/repos/${owner}/${repoName}/issues?state=${stateParam}&per_page=200`;

            try {
                const res = await axios.get(url, {
                    cancelToken: source.token,
                    headers: {
                        Accept: "application/vnd.github+json",
                    },
                });

                // Filter out PRs — GitHub returns PRs as issues with pull_request key
                const onlyIssues = res.data.filter((it) => !it.pull_request);
                if (isMounted) {
                    setIssues(onlyIssues);
                }
            } catch (err) {
                if (!axios.isCancel(err)) {
                    setError(err.response?.status === 404 ? "Repository not found" : (err.message || "Error fetching issues"));
                }
            } finally {
                if (isMounted) setLoading(false);
            }
        }

        fetchIssues();

        return () => {
            isMounted = false;
            source.cancel("component unmounted or filters changed");
        };
    }, [owner, repoName, filters.status]); // refetch when repo or selected status changes

    // Apply label filter client-side
    const filteredIssues = useMemo(() => {
        if (!filters.label) return issues;
        const lower = filters.label.toLowerCase();
        return issues.filter((iss) =>
            iss.labels.some((lab) => (lab.name || "").toLowerCase().includes(lower))
        );
    }, [issues, filters.label]);

    return (
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
            <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h2>
                    Issues for <em>{owner}/{repoName}</em>
                </h2>
                <Link to="/">← Back</Link>
            </header>

            <section style={{ marginTop: 12 }}>
                <FilterControls filters={filters} dispatch={dispatch} issuesCount={issues.length} />
            </section>

            <section style={{ marginTop: 16 }}>
                {loading && <p>Loading issues...</p>}
                {error && <p style={{ color: "crimson" }}>{error}</p>}
                {!loading && !error && filteredIssues.length === 0 && (
                    <p>No issues match the current filters.</p>
                )}

                <div style={{ display: "grid", gap: 12, marginTop: 12 }}>
                    {filteredIssues.map((iss) => (
                        <IssueCard key={iss.id} issue={iss} />
                    ))}
                </div>
            </section>
        </div>
    );
}
