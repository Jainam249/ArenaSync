import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../utils/axiosConfig";
import "../static/event.css";

export default function Events() {
  const [tournaments, setTournaments] = useState([]);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const limit = 9;

  /* ================= FETCH DATA WITH QUERY PARAMS ================= */
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const params = {
          sort,
          page,
          limit,
        };
        if (filter !== "all") params.status = filter;
        if (search.trim()) params.search = search.trim();

        const res = await api.get("/tournaments/public", { params });
        setTournaments(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("Failed to load tournaments", err);
      } finally {
        setLoading(false);
      }
    };

    const debounce = setTimeout(fetchData, search ? 300 : 0);
    return () => clearTimeout(debounce);
  }, [filter, search, sort, page]);

  const handleFilterChange = (nextFilter) => {
    setFilter(nextFilter);
    setPage(1);
  };

  return (
    <section className="events-page">
      
      {/* HEADER */}
      <div className="events-header">
        <h1>🏆 Tournaments</h1>
        <p>Explore all tournaments happening around you</p>
      </div>

      {/* FILTER, SEARCH & SORT */}
      <div className="filters">
        <button onClick={() => handleFilterChange("all")} className={filter==="all" ? "active" : ""}>All</button>
        <button onClick={() => handleFilterChange("upcoming")} className={filter==="upcoming" ? "active" : ""}>Upcoming</button>
        <button onClick={() => handleFilterChange("ongoing")} className={filter==="ongoing" ? "active" : ""}>Ongoing</button>
        <button onClick={() => handleFilterChange("completed")} className={filter==="completed" ? "active" : ""}>Completed</button>
      </div>

      <div className="!mx-auto !mb-6 !flex !max-w-3xl !flex-col !gap-3 sm:!flex-row sm:!items-center sm:!justify-between">
        <input
          type="text"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          placeholder="Search tournaments by name or location..."
          className="!w-full !rounded-lg !border !border-slate-300 !bg-white !px-4 !py-2 !text-sm !text-slate-800 focus:!border-[#0F4C81] focus:!outline-none dark:!border-white/15 dark:!bg-slate-900 dark:!text-slate-100"
        />
        <select
          value={sort}
          onChange={(e) => {
            setSort(e.target.value);
            setPage(1);
          }}
          className="!rounded-lg !border !border-slate-300 !bg-white !px-3 !py-2 !text-sm !text-slate-800 focus:!border-[#0F4C81] focus:!outline-none dark:!border-white/15 dark:!bg-slate-900 dark:!text-slate-100"
        >
          <option value="newest">Newest First</option>
          <option value="start_asc">Start Date (Earliest)</option>
          <option value="prize_desc">Prize Pool (High → Low)</option>
          <option value="prize_asc">Prize Pool (Low → High)</option>
        </select>
      </div>

      {/* GRID */}
      <div className="events-grid">
        {loading ? (
          <div className="loading">Loading tournaments...</div>
        ) : tournaments.length > 0 ? (
          tournaments.map((t) => (
            <div key={t._id} className="event-card">

              <div className="event-top">
                <span className={`status ${t.status}`}>
                  {t.status}
                </span>
                <span className="sport">{t.sportId?.name}</span>
              </div>

              <h3>{t.eventName}</h3>

              <div className="event-info">
                <p>📅 {new Date(t.startDate).toLocaleDateString()}</p>
                <p>📍 {t.location}</p>
                <p>👥 {t.teams?.length || 0} teams</p>
              </div>

              <div className="event-prize">
                🏆 ₹{t.prizePool?.toLocaleString() || 0}
              </div>

              {t.activeSponsorships && t.activeSponsorships.length > 0 && (
                <div className="card-sponsors" style={{ display: "flex", gap: "8px", flexWrap: "wrap", margin: "10px 0", alignItems: "center" }}>
                  <span style={{ fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px", opacity: 0.7 }}>Sponsors:</span>
                  {t.activeSponsorships.map((s) => (
                    s.logo ? (
                      <img 
                        key={s._id} 
                        src={s.logo} 
                        alt={s.name} 
                        title={`${s.name} (${s.type === "title" ? "Title Sponsor" : `In-Kind: ${s.equipment}`})`}
                        style={{ height: "20px", objectFit: "contain", borderRadius: "2px" }} 
                      />
                    ) : null
                  ))}
                </div>
              )}

              <Link to={`/tournament/${t._id}`} className="event-btn">
                View Details
              </Link>

            </div>
          ))
        ) : (
          <p className="no-data">No tournaments found</p>
        )}
      </div>

      {/* PAGINATION */}
      <div className="!mt-8 !flex !items-center !justify-center !gap-4">
        <button
          type="button"
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
          className="!cursor-pointer !rounded-lg !border !border-slate-300 !bg-white !px-4 !py-2 !text-sm !font-semibold !text-slate-700 disabled:!cursor-not-allowed disabled:!opacity-50 dark:!border-white/15 dark:!bg-slate-900 dark:!text-slate-200"
        >
          Previous
        </button>
        <span className="!text-sm !font-semibold !text-slate-700 dark:!text-slate-300">
          Page {page}
        </span>
        <button
          type="button"
          onClick={() => setPage((p) => p + 1)}
          disabled={tournaments.length < limit}
          className="!cursor-pointer !rounded-lg !border !border-slate-300 !bg-white !px-4 !py-2 !text-sm !font-semibold !text-slate-700 disabled:!cursor-not-allowed disabled:!opacity-50 dark:!border-white/15 dark:!bg-slate-900 dark:!text-slate-200"
        >
          Next
        </button>
      </div>

    </section>
  );
}