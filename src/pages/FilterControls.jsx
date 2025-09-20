import React from "react";

/*
 FilterControls props:
  - filters: { status, label }
  - dispatch: reducer dispatch
  - issuesCount: number (optional) - just show how many raw issues fetched
*/
export default function FilterControls({ filters, dispatch, issuesCount }) {
    return (
        <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
            <label>
                State:
                <select
                    value={filters.status}
                    onChange={(e) => dispatch({ type: "SET_STATUS", payload: e.target.value })}
                    style={{ marginLeft: 8 }}
                >
                    <option value="open">open</option>
                    <option value="closed">closed</option>
                    <option value="all">all</option>
                </select>
            </label>

            <label>
                Filter label:
                <input
                    placeholder="type label substring (e.g. bug)"
                    value={filters.label}
                    onChange={(e) => dispatch({ type: "SET_LABEL", payload: e.target.value })}
                    style={{ marginLeft: 8, padding: "4px 8px" }}
                />
            </label>

            <button onClick={() => dispatch({ type: "RESET" })}>Reset</button>

            <div style={{ marginLeft: "auto", opacity: 0.8 }}>
                Fetched: {issuesCount} (PRs removed)
            </div>
        </div>
    );
}
