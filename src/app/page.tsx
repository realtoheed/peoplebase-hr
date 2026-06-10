"use client";

import { FormEvent, SVGProps, useMemo, useState } from "react";

type IconProps = SVGProps<SVGSVGElement>;
type RequestStatus = "Pending" | "Approved" | "Declined";

const Icon = ({ children, ...props }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    {children}
  </svg>
);

const icons = {
  grid: <Icon><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></Icon>,
  users: <Icon><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></Icon>,
  calendar: <Icon><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/></Icon>,
  wallet: <Icon><path d="M20 7V5a2 2 0 0 0-2-2H5a3 3 0 0 0 0 6h15v12H5a3 3 0 0 1-3-3V6"/><path d="M16 13h4"/></Icon>,
  chart: <Icon><path d="M3 3v18h18"/><path d="m7 16 4-5 4 3 5-7"/></Icon>,
  receipt: <Icon><path d="M6 2l2 2 2-2 2 2 2-2 2 2 2-2v20l-2-2-2 2-2-2-2 2-2-2-2 2V2Z"/><path d="M9 9h6M9 13h6"/></Icon>,
  book: <Icon><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14Z"/><path d="M8 7h8M8 11h6"/></Icon>,
  tree: <Icon><rect x="9" y="2" width="6" height="4" rx="1"/><rect x="2" y="18" width="6" height="4" rx="1"/><rect x="16" y="18" width="6" height="4" rx="1"/><path d="M12 6v6M5 18v-3h14v3"/></Icon>,
  megaphone: <Icon><path d="m3 11 18-5v12L3 14v-3Z"/><path d="m11.6 16.1.8 4.1-4 .8-1.2-6"/></Icon>,
  settings: <Icon><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 .6 1.7 1.7 0 0 0-.4 1.1V21h-4v-.1A1.7 1.7 0 0 0 8.6 19.4a1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-.6-1 1.7 1.7 0 0 0-1.1-.4H3v-4h.1A1.7 1.7 0 0 0 4.6 8.6a1.7 1.7 0 0 0-.34-1.88l-.06-.06 2.83-2.83.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-.6 1.7 1.7 0 0 0 .4-1.1V3h4v.1A1.7 1.7 0 0 0 15.4 4.6a1.7 1.7 0 0 0 1.88-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 19.4 9c.39.24.72.59.9 1 .12.35.18.72.17 1.1v.1h.1v1.4h-.1a1.7 1.7 0 0 0-1.07 2.4Z"/></Icon>,
  search: <Icon><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></Icon>,
  bell: <Icon><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></Icon>,
  plus: <Icon><path d="M12 5v14M5 12h14"/></Icon>,
  arrow: <Icon><path d="m9 18 6-6-6-6"/></Icon>,
  clock: <Icon><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></Icon>,
  check: <Icon><path d="m5 12 4 4L19 6"/></Icon>,
  close: <Icon><path d="m6 6 12 12M18 6 6 18"/></Icon>,
  menu: <Icon><path d="M4 6h16M4 12h16M4 18h16"/></Icon>,
};

const nav = [
  ["Overview", "grid"], ["People", "users"], ["Time off", "calendar"],
  ["Payroll", "wallet"], ["Performance", "chart"], ["Expenses", "receipt"],
  ["Handbook", "book"], ["Org chart", "tree"], ["Announcements", "megaphone"],
] as const;

const people = [
  { name: "Maya Chen", role: "Product Designer", team: "Design", initials: "MC", color: "coral" },
  { name: "Marcus Johnson", role: "Frontend Engineer", team: "Engineering", initials: "MJ", color: "blue" },
  { name: "Priya Sharma", role: "People Operations", team: "People", initials: "PS", color: "yellow" },
  { name: "Leo Martinez", role: "Account Executive", team: "Sales", initials: "LM", color: "green" },
  { name: "Nina Patel", role: "Finance Manager", team: "Finance", initials: "NP", color: "purple" },
  { name: "Theo Brooks", role: "Content Strategist", team: "Marketing", initials: "TB", color: "pink" },
];

const initialRequests = [
  { id: 1, name: "Maya Chen", initials: "MC", type: "Vacation", dates: "Jun 18 – Jun 21", days: "4 days", status: "Pending" as RequestStatus, color: "coral" },
  { id: 2, name: "Marcus Johnson", initials: "MJ", type: "Sick leave", dates: "Jun 12", days: "1 day", status: "Pending" as RequestStatus, color: "blue" },
  { id: 3, name: "Leo Martinez", initials: "LM", type: "Vacation", dates: "Jun 24 – Jun 28", days: "5 days", status: "Approved" as RequestStatus, color: "green" },
];

export default function Home() {
  const [active, setActive] = useState("Overview");
  const [requests, setRequests] = useState(initialRequests);
  const [search, setSearch] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [toast, setToast] = useState("");

  const filteredPeople = useMemo(() => people.filter((person) =>
    `${person.name} ${person.role} ${person.team}`.toLowerCase().includes(search.toLowerCase())
  ), [search]);

  const updateRequest = (id: number, status: RequestStatus) => {
    setRequests((current) => current.map((request) => request.id === id ? { ...request, status } : request));
    setToast(`Request ${status.toLowerCase()}.`);
    window.setTimeout(() => setToast(""), 3000);
  };

  const submitRequest = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setDialogOpen(false);
    setToast("Your time-off request was submitted.");
    window.setTimeout(() => setToast(""), 3000);
  };

  const selectPage = (label: string) => {
    setActive(label);
    setMobileOpen(false);
  };

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileOpen ? "open" : ""}`}>
        <div className="brand"><span className="brand-mark">P</span><span>peoplebase</span></div>
        <button className="mobile-close icon-button" onClick={() => setMobileOpen(false)} aria-label="Close navigation">{icons.close}</button>
        <nav aria-label="Main navigation">
          {nav.map(([label, icon]) => (
            <button key={label} className={active === label ? "active" : ""} onClick={() => selectPage(label)}>
              <span className="nav-icon">{icons[icon]}</span>{label}
              {label === "Time off" && requests.filter((r) => r.status === "Pending").length > 0 && <span className="nav-badge">{requests.filter((r) => r.status === "Pending").length}</span>}
            </button>
          ))}
        </nav>
        <div className="sidebar-foot">
          <button onClick={() => selectPage("Settings")}><span className="nav-icon">{icons.settings}</span>Settings</button>
          <div className="user-mini">
            <span className="avatar purple">JD</span>
            <span><strong>Jordan Davis</strong><small>Administrator</small></span>
            <button className="dots" aria-label="Account options">•••</button>
          </div>
        </div>
      </aside>

      {mobileOpen && <button className="backdrop" onClick={() => setMobileOpen(false)} aria-label="Close navigation" />}

      <main>
        <header className="topbar">
          <button className="menu-button icon-button" onClick={() => setMobileOpen(true)} aria-label="Open navigation">{icons.menu}</button>
          <div className="search-wrap">
            {icons.search}
            <input value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Search people and documents" placeholder="Search people, documents..." />
            <kbd>⌘ K</kbd>
          </div>
          <button className="icon-button notification" aria-label="Notifications">{icons.bell}<span /></button>
          <button className="avatar-button" aria-label="Open profile">JD</button>
        </header>

        <div className="content">
          <section className="welcome">
            <div>
              <p className="eyebrow">WEDNESDAY, JUNE 10</p>
              <h1>{active === "Overview" ? "Good morning, Jordan." : active}</h1>
              <p>{active === "Overview" ? "Here’s what’s happening with your team today." : `Manage your company’s ${active.toLowerCase()} in one place.`}</p>
            </div>
            <button className="primary-button" onClick={() => setDialogOpen(true)}>{icons.plus} Request time off</button>
          </section>

          <section className="metrics" aria-label="Company summary">
            <article><span className="metric-icon peach">{icons.users}</span><div><p>Total employees</p><strong>128</strong><small><b>↑ 4</b> this month</small></div></article>
            <article><span className="metric-icon mint">{icons.calendar}</span><div><p>Who’s out today</p><strong>3</strong><small>2 returning tomorrow</small></div></article>
            <article><span className="metric-icon lavender">{icons.clock}</span><div><p>Pending requests</p><strong>{requests.filter((r) => r.status === "Pending").length}</strong><small>Needs your attention</small></div></article>
            <article><span className="metric-icon butter">{icons.receipt}</span><div><p>Open expenses</p><strong>$2,840</strong><small>7 claims to review</small></div></article>
          </section>

          <div className="dashboard-grid">
            <section className="panel time-panel">
              <div className="panel-head">
                <div><h2>Time-off requests</h2><p>Review your team’s upcoming leave</p></div>
                <button className="text-button" onClick={() => selectPage("Time off")}>View all {icons.arrow}</button>
              </div>
              <div className="request-list">
                {requests.map((request) => (
                  <article className="request" key={request.id}>
                    <span className={`avatar ${request.color}`}>{request.initials}</span>
                    <div className="request-person"><strong>{request.name}</strong><small>{request.type}</small></div>
                    <div className="request-date"><strong>{request.dates}</strong><small>{request.days}</small></div>
                    {request.status === "Pending" ? (
                      <div className="request-actions">
                        <button className="approve" onClick={() => updateRequest(request.id, "Approved")} aria-label={`Approve ${request.name}'s request`}>{icons.check}</button>
                        <button className="decline" onClick={() => updateRequest(request.id, "Declined")} aria-label={`Decline ${request.name}'s request`}>{icons.close}</button>
                      </div>
                    ) : <span className={`status ${request.status.toLowerCase()}`}>{request.status}</span>}
                  </article>
                ))}
              </div>
            </section>

            <section className="panel announcement-panel">
              <div className="panel-head"><div><h2>Announcements</h2><p>News from around the company</p></div><button className="more-button" aria-label="Announcement options">•••</button></div>
              <article className="featured-news">
                <span className="news-label">COMPANY NEWS</span>
                <h3>Summer offsite is coming!</h3>
                <p>Pack your bags — we’re heading to Lake Geneva on July 18–19. Details are in your inbox.</p>
                <div><span className="avatar small yellow">PS</span><span><strong>Priya Sharma</strong><small>2 hours ago</small></span></div>
              </article>
              <button className="news-row"><span className="news-icon">{icons.megaphone}</span><span><strong>Q2 all-hands recap & recording</strong><small>Yesterday · Company</small></span>{icons.arrow}</button>
            </section>

            <section className="panel directory-panel">
              <div className="panel-head">
                <div><h2>People</h2><p>{search ? `${filteredPeople.length} search results` : "Recently joined and team members"}</p></div>
                <button className="text-button" onClick={() => selectPage("People")}>Directory {icons.arrow}</button>
              </div>
              <div className="people-grid">
                {filteredPeople.length ? filteredPeople.slice(0, 4).map((person) => (
                  <button className="person-card" key={person.name}>
                    <span className={`avatar large ${person.color}`}>{person.initials}</span>
                    <span><strong>{person.name}</strong><small>{person.role}</small><em>{person.team}</em></span>
                  </button>
                )) : <div className="empty-state">No people match “{search}”.</div>}
              </div>
            </section>

            <section className="panel handbook-panel">
              <div className="handbook-art">{icons.book}<span>v2.4</span></div>
              <div><span className="news-label">QUICK ACCESS</span><h2>Employee handbook</h2><p>Everything your team needs to know about policies, benefits, and working together.</p><button onClick={() => selectPage("Handbook")}>Open handbook {icons.arrow}</button></div>
            </section>
          </div>
          <footer><span>© 2026 PeopleBase</span><span>Privacy · Help center · Status</span></footer>
        </div>
      </main>

      {dialogOpen && (
        <div className="modal-wrap" role="presentation">
          <button className="modal-backdrop" onClick={() => setDialogOpen(false)} aria-label="Close dialog" />
          <div className="modal" role="dialog" aria-modal="true" aria-labelledby="request-title">
            <div className="modal-head"><div><p className="eyebrow">NEW REQUEST</p><h2 id="request-title">Request time off</h2></div><button className="icon-button" onClick={() => setDialogOpen(false)} aria-label="Close">{icons.close}</button></div>
            <form onSubmit={submitRequest}>
              <label>Leave type<select required defaultValue=""><option value="" disabled>Select a leave type</option><option>Vacation</option><option>Sick leave</option><option>Personal day</option></select></label>
              <div className="date-fields"><label>Start date<input required type="date" /></label><label>End date<input required type="date" /></label></div>
              <label>Note <span>(optional)</span><textarea placeholder="Add a note for your manager" rows={3} /></label>
              <div className="modal-actions"><button type="button" className="secondary-button" onClick={() => setDialogOpen(false)}>Cancel</button><button className="primary-button" type="submit">Submit request</button></div>
            </form>
          </div>
        </div>
      )}
      {toast && <div className="toast" role="status">{icons.check}{toast}</div>}
    </div>
  );
}
