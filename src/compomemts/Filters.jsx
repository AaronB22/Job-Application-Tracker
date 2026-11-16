import { STATUSES } from "../statuses";

export default function Filters({ status, query, onStatus, onQuery }) {
    //"all" plus every status, one button each
    const options = ["all", ...STATUSES];

    return (
        <div className="filters">
            {/* "all" sends an empty status so it gets removed from the URL */}
            {options.map(option => {
                return (
                    <button
                        key={option}
                        type="button"
                        className={option === (status || "all") ? "chip active" : "chip"}
                        onClick={() => onStatus(option === "all" ? "" : option)}
                    >
                        {option}
                    </button>
                )
            })}
            <input
                type="search"
                placeholder="Search role or company"
                value={query}
                onChange={e => onQuery(e.target.value)}
            />
        </div>
    )
}
