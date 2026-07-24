import React, { useState, useEffect } from "react";
import { supabase } from "./lib/supabaseClient";
import {
  Home, FilePlus2, FolderOpen, ListChecks, TrendingUp, Wallet, Scale,
  ShieldCheck, Flag, Users, ClipboardList, X, AlertTriangle, Building2, LogOut, UserPlus,
  Eye, EyeOff, CheckCircle2, Menu
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell,
  ResponsiveContainer, Legend
} from "recharts";

const ROLE_LABEL = {
  ADMIN: "Administrator", BOT_CHAIR: "BOT Chairman", CMC: "Community Rep (CMC)",
  PMU: "Project Manager (PMU)", EMC_SEC: "EMC Secretary", EMC_FIN: "EMC Finance & Legal",
  BOT_AUDIT: "BOT Auditor",
};
const ROLE_ACCENT = {
  ADMIN: "slate", BOT_CHAIR: "rose", CMC: "teal", PMU: "sky",
  EMC_SEC: "amber", EMC_FIN: "emerald", BOT_AUDIT: "violet",
};
const accentMap = {
  slate:{bg:"bg-slate-700",bgLight:"bg-slate-50",text:"text-slate-700",border:"border-slate-700"},
  teal:{bg:"bg-teal-600",bgLight:"bg-teal-50",text:"text-teal-700",border:"border-teal-600"},
  sky:{bg:"bg-sky-600",bgLight:"bg-sky-50",text:"text-sky-700",border:"border-sky-600"},
  amber:{bg:"bg-amber-500",bgLight:"bg-amber-50",text:"text-amber-700",border:"border-amber-500"},
  emerald:{bg:"bg-emerald-600",bgLight:"bg-emerald-50",text:"text-emerald-700",border:"border-emerald-600"},
  rose:{bg:"bg-rose-600",bgLight:"bg-rose-50",text:"text-rose-700",border:"border-rose-600"},
  violet:{bg:"bg-violet-600",bgLight:"bg-violet-50",text:"text-violet-700",border:"border-violet-600"},
};
const STATUS_LABEL = {
  DRAFT:"Draft", SUBMITTED:"Submitted", UNDER_REVIEW_FINANCE_LEGAL:"Under Review — Finance & Legal",
  UNDER_REVIEW_EMC_FINAL:"Under Review — EMC Final", APPROVED:"Approved", REJECTED:"Rejected",
  IN_PROGRESS:"In Progress", COMPLETED:"Completed",
};
const STATUS_PILL = {
  DRAFT:"bg-slate-200 text-slate-700", SUBMITTED:"bg-sky-100 text-sky-700",
  UNDER_REVIEW_FINANCE_LEGAL:"bg-amber-100 text-amber-800", UNDER_REVIEW_EMC_FINAL:"bg-amber-100 text-amber-800",
  APPROVED:"bg-emerald-100 text-emerald-700", REJECTED:"bg-rose-100 text-rose-700",
  IN_PROGRESS:"bg-orange-100 text-orange-700", COMPLETED:"bg-emerald-600 text-white",
};
const fmtNaira = (n) => "₦" + Number(n || 0).toLocaleString();

/* ---------------- LOGIN ---------------- */
function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState("login"); // "login" | "forgot" | "sent"

  async function handleLogin(e) {
    e.preventDefault();
    setError(""); setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setError(error.message);
    setLoading(false);
  }

  async function handleForgotPassword(e) {
    e.preventDefault();
    setError(""); setLoading(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: window.location.origin,
    });
    setLoading(false);
    if (error) setError(error.message);
    else setMode("sent");
  }

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md border border-slate-200">
        <div className="flex items-center gap-2 mb-6">
          <img src="/logo.png" alt="UTCDP logo" className="h-10 w-10 object-contain" />
          <div>
            <div className="font-extrabold text-xl text-slate-800" style={{fontFamily:"'Baloo 2', sans-serif"}}>UTCDP</div>
            <div className="text-xs text-slate-400">Uherevie Trust Community Development Project Platform</div>
          </div>
        </div>

        {mode === "sent" ? (
          <div className="text-center py-4">
            <CheckCircle2 className="mx-auto text-emerald-600 mb-3" size={40} />
            <p className="font-bold text-slate-800 mb-1">Check your email</p>
            <p className="text-slate-500 text-sm mb-4">We've sent a password reset link to {email}.</p>
            <button onClick={() => setMode("login")} className="text-teal-700 font-bold text-sm">← Back to Log In</button>
          </div>
        ) : mode === "forgot" ? (
          <form onSubmit={handleForgotPassword}>
            <p className="text-slate-500 text-sm mb-4">Enter your email and we'll send you a link to reset your password.</p>
            <label className="block mb-6">
              <span className="text-sm font-bold text-slate-700">Email</span>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full border-2 border-slate-200 rounded-xl px-4 py-3 text-lg focus:border-teal-500 focus:outline-none" />
            </label>
            {error && <p className="text-rose-600 text-sm font-semibold mb-4">{error}</p>}
            <button disabled={loading} className="w-full bg-teal-600 disabled:bg-slate-300 text-white font-bold text-lg py-3 rounded-xl hover:bg-teal-700">
              {loading ? "Sending..." : "Send Reset Link"}
            </button>
            <button type="button" onClick={() => { setMode("login"); setError(""); }} className="w-full text-slate-500 font-bold text-sm mt-4">
              ← Back to Log In
            </button>
          </form>
        ) : (
          <form onSubmit={handleLogin}>
            <label className="block mb-4">
              <span className="text-sm font-bold text-slate-700">Email</span>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full border-2 border-slate-200 rounded-xl px-4 py-3 text-lg focus:border-teal-500 focus:outline-none" />
            </label>
            <label className="block mb-2">
              <span className="text-sm font-bold text-slate-700">Password</span>
              <div className="relative mt-1">
                <input type={showPassword ? "text" : "password"} required value={password} onChange={(e) => setPassword(e.target.value)}
                  className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 text-lg focus:border-teal-500 focus:outline-none pr-12" />
                <button type="button" onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700">
                  {showPassword ? <EyeOff size={22} /> : <Eye size={22} />}
                </button>
              </div>
            </label>
            <div className="text-right mb-6">
              <button type="button" onClick={() => { setMode("forgot"); setError(""); }} className="text-sm font-bold text-teal-700">
                Forgot password?
              </button>
            </div>
            {error && <p className="text-rose-600 text-sm font-semibold mb-4">{error}</p>}
            <button disabled={loading} className="w-full bg-teal-600 disabled:bg-slate-300 text-white font-bold text-lg py-3 rounded-xl hover:bg-teal-700">
              {loading ? "Signing in..." : "Log In"}
            </button>
            <p className="text-xs text-slate-400 mt-4">Don't have a login? Ask your Administrator to create one for you.</p>
          </form>
        )}
      </div>
    </div>
  );
}

/* ---------------- RESET PASSWORD (after clicking email link) ---------------- */
function ResetPasswordScreen({ onDone }) {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleUpdate(e) {
    e.preventDefault();
    setError(""); setLoading(true);
    const { error } = await supabase.auth.updateUser({ password });
    setLoading(false);
    if (error) setError(error.message);
    else onDone();
  }

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <form onSubmit={handleUpdate} className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md border border-slate-200">
        <h2 className="text-xl font-bold text-slate-800 mb-1" style={{fontFamily:"'Baloo 2', sans-serif"}}>Set a new password</h2>
        <p className="text-slate-500 text-sm mb-6">Choose a new password for your account.</p>
        <label className="block mb-2">
          <span className="text-sm font-bold text-slate-700">New Password</span>
          <div className="relative mt-1">
            <input type={showPassword ? "text" : "password"} required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)}
              className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 text-lg focus:border-teal-500 focus:outline-none pr-12" />
            <button type="button" onClick={() => setShowPassword((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700">
              {showPassword ? <EyeOff size={22} /> : <Eye size={22} />}
            </button>
          </div>
        </label>
        {error && <p className="text-rose-600 text-sm font-semibold my-4">{error}</p>}
        <button disabled={loading} className="w-full bg-teal-600 disabled:bg-slate-300 text-white font-bold text-lg py-3 rounded-xl hover:bg-teal-700 mt-6">
          {loading ? "Saving..." : "Save New Password"}
        </button>
      </form>
    </div>
  );
}

/* ---------------- ADMIN DASHBOARD ---------------- */
function AdminDashboard({ session }) {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ email: "", password: "", full_name: "", role: "CMC" });
  const [msg, setMsg] = useState("");

  async function loadUsers() {
    const { data } = await supabase.from("profiles").select("*").order("created_at", { ascending: false });
    setUsers(data || []);
  }
  useEffect(() => { loadUsers(); }, []);

  async function createUser(e) {
    e.preventDefault();
    setMsg("Creating...");
    const res = await fetch("/.netlify/functions/create-user", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${session.access_token}` },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      setMsg(`✅ Login created for ${form.full_name}`);
      setForm({ email: "", password: "", full_name: "", role: "CMC" });
      loadUsers();
    } else {
      setMsg("❌ " + (await res.text()));
    }
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-start mb-1">
        <h1 className="text-2xl font-bold text-slate-800" style={{fontFamily:"'Baloo 2', sans-serif"}}>Admin — Account Management</h1>
        <button onClick={() => supabase.auth.signOut()} className="flex items-center gap-1 text-sm font-bold text-slate-500 hover:text-slate-800 border-2 border-slate-200 rounded-lg px-3 py-2">
          <LogOut size={14} /> Log out
        </button>
      </div>
      <p className="text-slate-500 mb-6">Create a login for each board member. Share the email and password with them directly — they'll see only their own role's dashboard.</p>

      <form onSubmit={createUser} className="bg-white rounded-2xl border border-slate-200 p-6 mb-8 grid sm:grid-cols-2 gap-4">
        <label className="block"><span className="text-sm font-bold text-slate-700">Full Name</span>
          <input required className="mt-1 w-full border-2 border-slate-200 rounded-xl px-4 py-2.5" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} /></label>
        <label className="block"><span className="text-sm font-bold text-slate-700">Role</span>
          <select className="mt-1 w-full border-2 border-slate-200 rounded-xl px-4 py-2.5" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
            {Object.keys(ROLE_LABEL).filter(r=>r!=="ADMIN").map((r) => <option key={r} value={r}>{ROLE_LABEL[r]}</option>)}
          </select></label>
        <label className="block"><span className="text-sm font-bold text-slate-700">Email</span>
          <input type="email" required className="mt-1 w-full border-2 border-slate-200 rounded-xl px-4 py-2.5" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
        <label className="block"><span className="text-sm font-bold text-slate-700">Temporary Password</span>
          <input required minLength={6} className="mt-1 w-full border-2 border-slate-200 rounded-xl px-4 py-2.5" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></label>
        <button className="sm:col-span-2 bg-slate-800 text-white font-bold py-3 rounded-xl hover:bg-slate-900 flex items-center justify-center gap-2">
          <UserPlus size={18} /> Create Login
        </button>
        {msg && <p className="sm:col-span-2 text-sm font-semibold">{msg}</p>}
      </form>

      <h2 className="font-bold text-slate-700 mb-2">All Accounts</h2>
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <table className="w-full text-left">
          <thead><tr className="bg-slate-50 border-b text-xs uppercase text-slate-500">
            <th className="py-2 px-4">Name</th><th className="py-2 px-4">Email</th><th className="py-2 px-4">Role</th>
          </tr></thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-b border-slate-100">
                <td className="py-2 px-4 font-semibold">{u.full_name}</td>
                <td className="py-2 px-4 text-slate-500">{u.email}</td>
                <td className="py-2 px-4">{ROLE_LABEL[u.role]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ---------------- SHARED PROJECT TABLE ---------------- */
function Table({ rows, onAction, actionLabel = "Review", empty }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto shadow-sm">
      <table className="w-full text-left min-w-[640px]">
        <thead><tr className="bg-slate-50 border-b text-xs uppercase text-slate-500">
          <th className="py-3 px-4">Project Title</th><th className="py-3 px-4">Community</th>
          <th className="py-3 px-4">Budget</th><th className="py-3 px-4">Status</th><th className="py-3 px-4 text-right">Action</th>
        </tr></thead>
        <tbody>
          {rows.length ? rows.map((p) => (
            <tr key={p.id} className="border-b border-slate-100 hover:bg-slate-50">
              <td className="py-3 px-4 font-semibold text-slate-800">{p.title}</td>
              <td className="py-3 px-4 text-slate-600">{p.community}</td>
              <td className="py-3 px-4 text-slate-700 font-medium">{fmtNaira(p.budget)}</td>
              <td className="py-3 px-4"><span className={`px-3 py-1 rounded-full text-xs font-bold ${STATUS_PILL[p.status]}`}>{STATUS_LABEL[p.status]}</span></td>
              <td className="py-3 px-4 text-right"><button onClick={() => onAction(p)} className="font-bold text-sm px-4 py-2 rounded-lg bg-slate-800 text-white hover:opacity-90">{actionLabel} →</button></td>
            </tr>
          )) : <tr><td colSpan={5} className="py-8 text-center text-slate-400">{empty || "Nothing here yet."}</td></tr>}
        </tbody>
      </table>
    </div>
  );
}

/* ---------------- MAIN ROLE DASHBOARD ---------------- */
function RoleDashboard({ profile, session }) {
  const [projects, setProjects] = useState([]);
  const [nav, setNav] = useState("home");
  const [modalId, setModalId] = useState(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const acc = accentMap[ROLE_ACCENT[profile.role]];

  async function loadProjects() {
    const { data } = await supabase.from("projects").select("*").order("created_at", { ascending: false });
    setProjects(data || []);
  }
  useEffect(() => { loadProjects(); }, []);

  async function log(projectId, action, note) {
    await supabase.from("traceability_log").insert({
      project_id: projectId, actor_id: profile.id, actor_role: profile.role, action, note,
    });
  }

  async function createProject(form) {
    const { data, error } = await supabase.from("projects").insert({
      title: form.title, description: form.description, community: form.community,
      budget: Number(form.budget), originator_id: profile.id, status: "DRAFT",
    }).select().single();
    if (!error) { await log(data.id, "PROJECT", "Project proposal created as draft."); loadProjects(); setNav("myProjects"); }
  }

  const NAV_BY_ROLE = {
    BOT_CHAIR: [["home","Dashboard",Home],["approvalQueue","Approval Queue",ShieldCheck],["approvedProjects","Approved Projects",FolderOpen]],
    CMC: [["home","Dashboard",Home],["propose","Propose New Project",FilePlus2],["myProjects","My Submitted Projects",FolderOpen]],
    PMU: [["home","Dashboard",Home],["drafts","Draft Proposals",ListChecks],["inProgress","Projects In Progress",TrendingUp],["allProjects","All Projects",FolderOpen]],
    EMC_SEC: [["home","Dashboard",Home],["newProposals","New PMU Proposals",ClipboardList],["finalQueue","EMC Final Review Queue",ListChecks]],
    EMC_FIN: [["home","Dashboard",Home],["budget","Budget & Funds",Wallet],["compliance","Compliance & Legal",Scale]],
    BOT_AUDIT: [["home","Dashboard",Home],["registry","Project Registry",FolderOpen],["flags","Red Flags",Flag]],
  };
  const navItems = NAV_BY_ROLE[profile.role] || [];

  function view() {
    if (nav === "propose") return <ProposeForm onSubmit={createProject} />;
    if (nav === "myProjects") return <Table rows={projects.filter((p) => p.originator_id === profile.id)} onAction={(p) => setModalId(p.id)} actionLabel="View" />;
    if (nav === "drafts") return <Table rows={projects.filter((p) => p.status === "DRAFT")} onAction={(p) => setModalId(p.id)} empty="No drafts waiting on PMU." />;
    if (nav === "inProgress") return <Table rows={projects.filter((p) => p.status === "IN_PROGRESS")} onAction={(p) => setModalId(p.id)} actionLabel="Update" empty="Nothing in execution yet." />;
    if (nav === "allProjects") return <Table rows={projects} onAction={(p) => setModalId(p.id)} actionLabel="View" />;
    if (nav === "newProposals") return <Table rows={projects.filter((p) => p.status === "SUBMITTED")} onAction={(p) => setModalId(p.id)} empty="No new proposals." />;
    if (nav === "finalQueue") return <Table rows={projects.filter((p) => p.status === "UNDER_REVIEW_FINANCE_LEGAL")} onAction={(p) => setModalId(p.id)} empty="Nothing awaiting final EMC review." />;
    if (nav === "budget") return <Table rows={projects.filter((p) => ["UNDER_REVIEW_FINANCE_LEGAL","APPROVED","IN_PROGRESS","COMPLETED"].includes(p.status))} onAction={(p) => setModalId(p.id)} actionLabel="Allocate" />;
    if (nav === "compliance") return <Table rows={projects.filter((p) => ["UNDER_REVIEW_FINANCE_LEGAL","APPROVED","IN_PROGRESS","COMPLETED"].includes(p.status))} onAction={(p) => setModalId(p.id)} actionLabel="Add Compliance" />;
    if (nav === "approvalQueue") return <Table rows={projects.filter((p) => p.status === "UNDER_REVIEW_EMC_FINAL")} onAction={(p) => setModalId(p.id)} empty="No proposals awaiting final approval." />;
    if (nav === "approvedProjects") return <Table rows={projects.filter((p) => ["APPROVED","IN_PROGRESS","COMPLETED"].includes(p.status))} onAction={(p) => setModalId(p.id)} actionLabel="View" />;
    if (nav === "registry") return <Table rows={projects.filter((p) => ["APPROVED","IN_PROGRESS","COMPLETED"].includes(p.status))} onAction={(p) => setModalId(p.id)} actionLabel="Review" />;
    if (nav === "flags") return <FlagsList projects={projects.filter((p) => p.redFlagsCount > 0)} />;
    return <HomeView projects={projects} onAction={(p) => setModalId(p.id)} />;
  }

  return (
    <div className="min-h-screen bg-slate-100 flex">
      {/* Mobile top bar */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-14 bg-white border-b border-slate-200 flex items-center justify-between px-4 z-30">
        <button onClick={() => setMobileNavOpen(true)} className="p-2 -ml-2 text-slate-700" aria-label="Open menu">
          <Menu size={24} />
        </button>
        <div className="flex items-center gap-2">
          <img src="/logo.png" alt="UTCDP logo" className="h-6 w-6 object-contain" />
          <span className="font-extrabold text-slate-800" style={{fontFamily:"'Baloo 2', sans-serif"}}>UTCDP</span>
        </div>
        <div className="w-8" />
      </div>

      {/* Backdrop for mobile drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 bg-slate-900/40 z-40 md:hidden" onClick={() => setMobileNavOpen(false)} />
      )}

      <aside className={`w-64 bg-white border-r border-slate-200 flex flex-col shrink-0 fixed md:static top-0 left-0 h-full z-50 transition-transform duration-200 ${mobileNavOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}>
        <div className="px-5 py-5 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="UTCDP logo" className="h-8 w-8 object-contain" />
            <div>
              <div className="font-extrabold text-slate-800 leading-tight" style={{fontFamily:"'Baloo 2', sans-serif"}}>UTCDP</div>
              <div className="text-[11px] text-slate-400 leading-tight">Uherevie Trust Community<br/>Development Project Platform</div>
            </div>
          </div>
          <button onClick={() => setMobileNavOpen(false)} className="md:hidden text-slate-400 p-1"><X size={20} /></button>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map(([key, label, Icon]) => (
            <button key={key} onClick={() => { setNav(key); setMobileNavOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition ${nav === key ? `${acc.bg} text-white` : "text-slate-600 hover:bg-slate-100"}`}>
              <Icon size={18} /> {label}
            </button>
          ))}
        </nav>
        <div className={`m-3 p-3 rounded-xl ${acc.bgLight}`}>
          <p className="text-xs text-slate-500">Signed in as</p>
          <p className={`font-bold ${acc.text}`}>{profile.full_name}</p>
          <p className="text-xs text-slate-500">{ROLE_LABEL[profile.role]}</p>
          <button onClick={() => supabase.auth.signOut()} className="mt-2 flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-slate-800">
            <LogOut size={14} /> Log out
          </button>
        </div>
      </aside>
      <main className="flex-1 p-6 pt-20 md:pt-6 overflow-y-auto">{view()}</main>
      {modalId && <ProjectModal projectId={modalId} profile={profile} onClose={() => { setModalId(null); loadProjects(); }} />}
    </div>
  );
}

const PIE_COLORS = ["#94a3b8", "#0ea5e9", "#f59e0b", "#f59e0b", "#10b981", "#e11d48", "#fb923c", "#059669"];

function HomeView({ projects, onAction }) {
  const statusData = Object.keys(STATUS_LABEL)
    .map((key) => ({ name: STATUS_LABEL[key], value: projects.filter((p) => p.status === key).length }))
    .filter((d) => d.value > 0);

  const budgetData = [
    { name: "Estimated", value: projects.reduce((s, p) => s + Number(p.budget || 0), 0) },
    { name: "Allocated", value: projects.reduce((s, p) => s + Number(p.allocated_budget || 0), 0) },
    { name: "Disbursed", value: projects.reduce((s, p) => s + Number(p.disbursed || 0), 0) },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800 mb-4" style={{fontFamily:"'Baloo 2', sans-serif"}}>Dashboard</h1>

      {projects.length > 0 && (
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
            <h3 className="text-sm font-bold text-slate-600 mb-2">Projects by Status</h3>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={statusData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label={({ value }) => value}>
                  {statusData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                </Pie>
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
            <h3 className="text-sm font-bold text-slate-600 mb-2">Budget: Estimated vs Allocated vs Disbursed</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={budgetData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tickFormatter={(v) => `₦${(v / 1000000).toFixed(0)}M`} tick={{ fontSize: 11 }} />
                <Tooltip formatter={(v) => fmtNaira(v)} />
                <Bar dataKey="value" fill="#0d9488" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      <Table rows={projects} onAction={onAction} actionLabel="View" />
    </div>
  );
}
function FlagsList({ projects }) {
  return <p className="text-slate-400">Open a project to view or raise red flags.</p>;
}

function ProposeForm({ onSubmit }) {
  const [form, setForm] = useState({ title: "", community: "", description: "", budget: "" });
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 max-w-2xl">
      <h2 className="text-xl font-bold text-slate-800 mb-4">Propose a New Community Project</h2>
      {["title", "community", "budget"].map((f) => (
        <label key={f} className="block mb-4">
          <span className="text-sm font-bold text-slate-700 capitalize">{f}</span>
          <input type={f === "budget" ? "number" : "text"} className="mt-1 w-full border-2 border-slate-200 rounded-xl px-4 py-3"
            value={form[f]} onChange={(e) => setForm({ ...form, [f]: e.target.value })} />
        </label>
      ))}
      <label className="block mb-6"><span className="text-sm font-bold text-slate-700">Description</span>
        <textarea rows={4} className="mt-1 w-full border-2 border-slate-200 rounded-xl px-4 py-3" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></label>
      <button disabled={!form.title || !form.budget} onClick={() => onSubmit(form)}
        className="bg-teal-600 disabled:bg-slate-300 text-white font-bold px-6 py-3 rounded-xl">Submit Proposal</button>
    </div>
  );
}

/* ---------------- PROJECT DETAIL MODAL ---------------- */
function ProjectModal({ projectId, profile, onClose }) {
  const [p, setP] = useState(null);
  const [milestones, setMilestones] = useState([]);
  const [docs, setDocs] = useState([]);
  const [compliance, setCompliance] = useState([]);
  const [flags, setFlags] = useState([]);
  const [logRows, setLogRows] = useState([]);
  const [tech, setTech] = useState(null);

  async function refresh() {
    const { data: proj } = await supabase.from("projects").select("*").eq("id", projectId).single();
    const { data: ms } = await supabase.from("milestones").select("*, milestone_updates(*)").eq("project_id", projectId);
    const { data: dc } = await supabase.from("documents").select("*").eq("project_id", projectId);
    const { data: cp } = await supabase.from("compliance_records").select("*").eq("project_id", projectId);
    const { data: fl } = await supabase.from("red_flags").select("*").eq("project_id", projectId);
    const { data: lg } = await supabase.from("traceability_log").select("*").eq("project_id", projectId).order("logged_at", { ascending: false });
    const { data: td } = await supabase.from("technical_details").select("*").eq("project_id", projectId).maybeSingle();
    setP(proj); setMilestones(ms || []); setDocs(dc || []); setCompliance(cp || []); setFlags(fl || []); setLogRows(lg || []); setTech(td);
  }
  useEffect(() => { refresh(); }, [projectId]);

  async function addLog(action, note) {
    await supabase.from("traceability_log").insert({ project_id: projectId, actor_id: profile.id, actor_role: profile.role, action, note });
  }
  async function setStatus(status, note) {
    await supabase.from("projects").update({ status }).eq("id", projectId);
    await addLog(status, note);
    refresh();
  }

  if (!p) return null;
  const totalWeight = milestones.reduce((s, m) => s + Number(m.weight), 0);
  const canSubmit = tech && totalWeight === 100 && docs.length > 0 && p.status === "DRAFT";
  const allMilestonesDone = milestones.length > 0 && milestones.every((m) => m.progress === "Completed");

  return (
    <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[88vh] overflow-y-auto shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center">
          <div><h2 className="text-lg font-bold text-slate-800">{p.title}</h2><p className="text-sm text-slate-500">{p.community} · {fmtNaira(p.budget)}</p></div>
          <button onClick={onClose}><X size={22} /></button>
        </div>
        <div className="px-6 py-4 space-y-5">
          <span className={`px-3 py-1 rounded-full text-xs font-bold ${STATUS_PILL[p.status]}`}>{STATUS_LABEL[p.status]}</span>

          {profile.role === "PMU" && p.status === "DRAFT" && (
            <PMUPanel projectId={projectId} tech={tech} milestones={milestones} docs={docs} totalWeight={totalWeight}
              canSubmit={canSubmit} onRefresh={refresh} onLog={addLog} onSubmit={() => setStatus("SUBMITTED", "Technical proposal submitted with documents and milestones to EMC Secretary.")} />
          )}
          {profile.role === "PMU" && p.status === "IN_PROGRESS" && (
            <ExecutionPanel projectId={projectId} milestones={milestones} onRefresh={refresh} onLog={addLog}
              allDone={allMilestonesDone} onComplete={() => setStatus("COMPLETED", "All milestones completed. Project marked as completed.")} />
          )}
          {profile.role === "EMC_SEC" && p.status === "SUBMITTED" && (
            <ActionRow color="amber" text="Forward to Finance & Legal for specialised review?"
              onApprove={() => setStatus("UNDER_REVIEW_FINANCE_LEGAL", "Forwarded to Finance & Legal for specialised review.")}
              onReject={() => setStatus("REJECTED", "Rejected by EMC Secretary.")} approveLabel="Submit to Finance & Legal" />
          )}
          {profile.role === "EMC_SEC" && p.status === "UNDER_REVIEW_FINANCE_LEGAL" && (
            <ActionRow color="amber" text="Finance & legal clearance complete — forward to BOT Chairman?"
              disabled={p.allocated_budget <= 0 || compliance.length === 0}
              onApprove={() => setStatus("UNDER_REVIEW_EMC_FINAL", "Compliance and funding confirmed. Moved to BOT Chairman for final approval.")}
              approveLabel="Submit to BOT Chairman" />
          )}
          {profile.role === "EMC_FIN" && p.status === "UNDER_REVIEW_FINANCE_LEGAL" && (
            <FinancePanel projectId={projectId} onRefresh={refresh} onLog={addLog} />
          )}
          {profile.role === "EMC_FIN" && (
            <CompliancePanel projectId={projectId} onRefresh={refresh} onLog={addLog} />
          )}
          {profile.role === "BOT_CHAIR" && p.status === "UNDER_REVIEW_EMC_FINAL" && (
            <ActionRow color="rose" text="Give final approval to commence this project?"
              onApprove={() => setStatus("IN_PROGRESS", "Final approval granted. Project cleared to commence execution.")}
              onReject={() => setStatus("REJECTED", "Rejected by BOT Chairman at final stage.")} approveLabel="Approve Project" />
          )}
          {profile.role === "BOT_AUDIT" && (
            <FlagPanel projectId={projectId} onRefresh={refresh} onLog={addLog} />
          )}

          <Section title="General Information">
            <p className="text-slate-600">{p.description}</p>
          </Section>
          <Section title="Budget">
            <InfoGrid items={[["Estimated", fmtNaira(p.budget)], ["Allocated", fmtNaira(p.allocated_budget)], ["Disbursed", fmtNaira(p.disbursed)]]} />
          </Section>
          {tech && (
            <Section title="Technical Specifications">
              <InfoGrid items={[["Timeline", `${tech.timeline_months} months`], ["Scope", tech.scope], ["Risks", tech.risks], ["Assumptions", tech.assumptions]]} />
            </Section>
          )}
          <Section title={`Milestones (Total ${totalWeight}%)`}>
            {milestones.map((m) => (
              <div key={m.id} className="border rounded-lg p-2 mb-2 bg-slate-50 text-sm flex justify-between">
                <span>{m.title} ({m.start_date} → {m.end_date})</span>
                <span className="font-bold">{m.weight}% · {m.progress}</span>
              </div>
            ))}
          </Section>
          <Section title={`Documents (${docs.length})`}>
            {docs.map((d) => <DocLink key={d.id} d={d} />)}
          </Section>
          <Section title="Compliance & Legal">
            {compliance.map((c) => <p key={c.id} className="text-sm text-slate-600">{c.category}: {c.title} — {c.details} ({c.status})</p>)}
          </Section>
          {flags.length > 0 && (
            <Section title="Active Red Flags">
              {flags.map((f) => <p key={f.id} className="text-sm text-rose-600 font-semibold">{f.severity} — {f.category}: {f.reason}</p>)}
            </Section>
          )}
          <Section title="Traceability Log">
            {logRows.map((l, i) => (
              <div key={i} className="text-sm border-b pb-2 mb-2">
                <span className="text-slate-400 mr-2">{new Date(l.logged_at).toLocaleString()}</span>
                <span className="font-bold">{ROLE_LABEL[l.actor_role] || l.actor_role}</span>
                <span className="ml-2 px-2 py-0.5 rounded-full bg-slate-100 text-xs font-bold">{l.action}</span>
                <p className="text-slate-500">{l.note}</p>
              </div>
            ))}
          </Section>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }) {
  return <div><h3 className="text-sm font-bold uppercase text-slate-500 mb-2">{title}</h3>{children}</div>;
}
function DocLink({ d }) {
  const [url, setUrl] = useState(null);
  useEffect(() => {
    if (!d.file_path) return;
    supabase.storage.from("documents").createSignedUrl(d.file_path, 3600)
      .then(({ data }) => setUrl(data?.signedUrl || null));
  }, [d.file_path]);
  return (
    <p className="text-sm text-slate-600">
      📄 {url ? <a href={url} target="_blank" rel="noreferrer" className="text-teal-700 font-semibold underline">{d.name}</a> : d.name}
      {" — "}{d.description}
    </p>
  );
}
function InfoGrid({ items }) {
  return <div className="grid sm:grid-cols-2 gap-2">{items.map(([l, v]) => <div key={l} className="text-sm"><span className="text-slate-400">{l}: </span><span className="font-semibold">{v}</span></div>)}</div>;
}
function ActionRow({ color, text, onApprove, onReject, approveLabel, disabled }) {
  const c = accentMap[color];
  return (
    <div className={`${c.bgLight} border-2 rounded-xl p-4 flex flex-wrap gap-3 justify-between items-center ${c.border}`}>
      <p className={`text-sm font-medium ${c.text}`}>{text}</p>
      <div className="flex gap-2">
        {onReject && <button onClick={onReject} className="border-2 border-rose-300 text-rose-600 font-bold px-4 py-2 rounded-lg">Reject</button>}
        <button disabled={disabled} onClick={onApprove} className={`${c.bg} disabled:bg-slate-300 text-white font-bold px-4 py-2 rounded-lg`}>{approveLabel}</button>
      </div>
    </div>
  );
}

function PMUPanel({ projectId, tech, milestones, docs, totalWeight, canSubmit, onRefresh, onLog, onSubmit }) {
  const [t, setT] = useState(tech || { scope: "", summary: "", timeline_months: "", risks: "", assumptions: "" });
  const [m, setM] = useState({ title: "", start_date: "", end_date: "", weight: "" });
  const [doc, setDoc] = useState({ name: "", description: "" });
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const remaining = 100 - totalWeight;

  async function saveTech() {
    await supabase.from("technical_details").upsert({ project_id: projectId, ...t });
    await onLog("TECHNICAL", "Technical details saved."); onRefresh();
  }
  async function addMilestone() {
    await supabase.from("milestones").insert({ project_id: projectId, title: m.title, start_date: m.start_date, end_date: m.end_date, weight: Number(m.weight) });
    await onLog("MILESTONE", `Added milestone "${m.title}" (${m.weight}%).`);
    setM({ title: "", start_date: "", end_date: "", weight: "" }); onRefresh();
  }
  async function addDoc() {
    if (!doc.name) return;
    setUploading(true);
    let file_path = null;
    if (file) {
      file_path = `${projectId}/${Date.now()}_${file.name}`;
      const { error: upErr } = await supabase.storage.from("documents").upload(file_path, file);
      if (upErr) { alert("Upload failed: " + upErr.message); setUploading(false); return; }
    }
    await supabase.from("documents").insert({ project_id: projectId, name: doc.name, description: doc.description, file_path });
    await onLog("DOCUMENT", `Uploaded "${doc.name}".`);
    setDoc({ name: "", description: "" }); setFile(null); setUploading(false); onRefresh();
  }

  return (
    <div className="space-y-4">
      <div className="bg-sky-50 border-2 border-sky-200 rounded-xl p-4">
        <h4 className="font-bold text-sky-800 mb-2">Technical Details</h4>
        <div className="grid sm:grid-cols-2 gap-2 mb-2">
          <input placeholder="Scope of work" className="border-2 border-slate-200 rounded-lg px-3 py-2" value={t.scope} onChange={(e) => setT({ ...t, scope: e.target.value })} />
          <input placeholder="Technical summary" className="border-2 border-slate-200 rounded-lg px-3 py-2" value={t.summary} onChange={(e) => setT({ ...t, summary: e.target.value })} />
          <input placeholder="Timeline (months)" className="border-2 border-slate-200 rounded-lg px-3 py-2" value={t.timeline_months} onChange={(e) => setT({ ...t, timeline_months: e.target.value })} />
          <input placeholder="Identified risks" className="border-2 border-slate-200 rounded-lg px-3 py-2" value={t.risks} onChange={(e) => setT({ ...t, risks: e.target.value })} />
          <input placeholder="Assumptions" className="border-2 border-slate-200 rounded-lg px-3 py-2 sm:col-span-2" value={t.assumptions} onChange={(e) => setT({ ...t, assumptions: e.target.value })} />
        </div>
        <button onClick={saveTech} className="bg-sky-600 text-white font-bold px-4 py-2 rounded-lg">Save Technical Document</button>
      </div>

      <div className="bg-violet-50 border-2 border-violet-200 rounded-xl p-4">
        <h4 className="font-bold text-violet-800 mb-2">Milestones — Total {totalWeight}% (Remaining {remaining}%)</h4>
        {remaining > 0 && (
          <div className="grid sm:grid-cols-4 gap-2">
            <input placeholder="Title" className="border-2 border-slate-200 rounded-lg px-3 py-2 sm:col-span-2" value={m.title} onChange={(e) => setM({ ...m, title: e.target.value })} />
            <input type="date" className="border-2 border-slate-200 rounded-lg px-3 py-2" value={m.start_date} onChange={(e) => setM({ ...m, start_date: e.target.value })} />
            <input type="date" className="border-2 border-slate-200 rounded-lg px-3 py-2" value={m.end_date} onChange={(e) => setM({ ...m, end_date: e.target.value })} />
            <input type="number" placeholder={`Weight % (max ${remaining})`} className="border-2 border-slate-200 rounded-lg px-3 py-2 sm:col-span-2" value={m.weight} onChange={(e) => setM({ ...m, weight: e.target.value })} />
            <button disabled={!m.title || !m.weight} onClick={addMilestone} className="bg-violet-600 disabled:bg-slate-300 text-white font-bold px-4 py-2 rounded-lg sm:col-span-2">Add Milestone</button>
          </div>
        )}
      </div>

      <div className="bg-amber-50 border-2 border-amber-200 rounded-xl p-4">
        <h4 className="font-bold text-amber-800 mb-2">Documents ({docs.length})</h4>
        <div className="grid sm:grid-cols-3 gap-2 mb-2">
          <input placeholder="Name" className="border-2 border-slate-200 rounded-lg px-3 py-2" value={doc.name} onChange={(e) => setDoc({ ...doc, name: e.target.value })} />
          <input placeholder="Description" className="border-2 border-slate-200 rounded-lg px-3 py-2" value={doc.description} onChange={(e) => setDoc({ ...doc, description: e.target.value })} />
          <input type="file" onChange={(e) => setFile(e.target.files[0])} className="border-2 border-slate-200 rounded-lg px-2 py-1.5 text-sm bg-white" />
        </div>
        <button disabled={!doc.name || uploading} onClick={addDoc} className="bg-amber-500 disabled:bg-slate-300 text-white font-bold px-4 py-2 rounded-lg">
          {uploading ? "Uploading..." : "Upload"}
        </button>
      </div>

      <button disabled={!canSubmit} onClick={onSubmit} className="w-full bg-sky-600 disabled:bg-slate-300 text-white font-bold py-3 rounded-xl">Submit to EMC Secretary</button>
    </div>
  );
}

function ExecutionPanel({ projectId, milestones, onRefresh, onLog, allDone, onComplete }) {
  return (
    <div className="space-y-2">
      {milestones.map((m) => <MilestoneRow key={m.id} m={m} onRefresh={onRefresh} onLog={onLog} />)}
      <button disabled={!allDone} onClick={onComplete} className="w-full bg-emerald-600 disabled:bg-slate-300 text-white font-bold py-3 rounded-xl">✓ Submit Project as Completed</button>
    </div>
  );
}
function MilestoneRow({ m, onRefresh, onLog }) {
  const [status, setStatus] = useState(m.progress);
  const [note, setNote] = useState("");
  const locked = m.progress === "Completed";
  async function post() {
    await supabase.from("milestones").update({ progress: status }).eq("id", m.id);
    await supabase.from("milestone_updates").insert({ milestone_id: m.id, status, note });
    await onLog("MILESTONE", `Milestone "${m.title}" updated to ${status}: ${note}`);
    setNote(""); onRefresh();
  }
  return (
    <div className="border rounded-xl p-3 bg-slate-50">
      <p className="text-sm font-semibold mb-2">{m.title} ({m.weight}%)</p>
      <div className="grid sm:grid-cols-4 gap-2">
        <select disabled={locked} value={status} onChange={(e) => setStatus(e.target.value)} className="border-2 rounded-lg px-2 py-2">
          <option>Not Started</option><option>In Progress</option><option>Completed</option>
        </select>
        <input disabled={locked} placeholder="Remark" className="border-2 rounded-lg px-2 py-2 sm:col-span-2" value={note} onChange={(e) => setNote(e.target.value)} />
        <button disabled={locked || !note} onClick={post} className="bg-sky-600 disabled:bg-slate-300 text-white font-bold rounded-lg">{locked ? "Locked" : "Post Update"}</button>
      </div>
    </div>
  );
}

function FinancePanel({ projectId, onRefresh, onLog }) {
  const [amount, setAmount] = useState(""); const [remark, setRemark] = useState("");
  async function allocate() {
    await supabase.from("projects").update({ allocated_budget: Number(amount) }).eq("id", projectId);
    await onLog("BUDGET", `Allocated ${fmtNaira(amount)}. Remark: ${remark}`);
    setAmount(""); setRemark(""); onRefresh();
  }
  return (
    <div className="bg-emerald-50 border-2 border-emerald-200 rounded-xl p-4">
      <h4 className="font-bold text-emerald-800 mb-2">Allocate Funding</h4>
      <div className="grid sm:grid-cols-3 gap-2">
        <input type="number" placeholder="Amount (₦)" className="border-2 rounded-lg px-3 py-2" value={amount} onChange={(e) => setAmount(e.target.value)} />
        <input placeholder="Audit remark" className="border-2 rounded-lg px-3 py-2" value={remark} onChange={(e) => setRemark(e.target.value)} />
        <button disabled={!amount || !remark} onClick={allocate} className="bg-emerald-600 disabled:bg-slate-300 text-white font-bold rounded-lg">Approve & Allocate</button>
      </div>
    </div>
  );
}
function CompliancePanel({ projectId, onRefresh, onLog }) {
  const [rec, setRec] = useState({ category: "LEGAL", title: "", details: "" });
  async function save() {
    await supabase.from("compliance_records").insert({ project_id: projectId, ...rec });
    await onLog("COMPLIANCE", `Compliance record added: "${rec.title}".`);
    setRec({ category: "LEGAL", title: "", details: "" }); onRefresh();
  }
  return (
    <div className="bg-violet-50 border-2 border-violet-200 rounded-xl p-4">
      <h4 className="font-bold text-violet-800 mb-2">Add Compliance Record</h4>
      <div className="grid sm:grid-cols-4 gap-2">
        <select className="border-2 rounded-lg px-3 py-2" value={rec.category} onChange={(e) => setRec({ ...rec, category: e.target.value })}>
          <option>LEGAL</option><option>REGULATORY</option><option>SAFETY</option>
        </select>
        <input placeholder="Title" className="border-2 rounded-lg px-3 py-2" value={rec.title} onChange={(e) => setRec({ ...rec, title: e.target.value })} />
        <input placeholder="Details" className="border-2 rounded-lg px-3 py-2" value={rec.details} onChange={(e) => setRec({ ...rec, details: e.target.value })} />
        <button disabled={!rec.title} onClick={save} className="bg-violet-600 disabled:bg-slate-300 text-white font-bold rounded-lg">Save & Verify</button>
      </div>
    </div>
  );
}
function FlagPanel({ projectId, onRefresh, onLog }) {
  const [flag, setFlag] = useState({ category: "Operational", severity: "Medium", reason: "" });
  async function save() {
    await supabase.from("red_flags").insert({ project_id: projectId, ...flag });
    await onLog("FLAG", `Red flag raised (${flag.severity}): ${flag.reason}`);
    setFlag({ category: "Operational", severity: "Medium", reason: "" }); onRefresh();
  }
  return (
    <div className="bg-rose-50 border-2 border-rose-200 rounded-xl p-4">
      <h4 className="font-bold text-rose-800 mb-2 flex items-center gap-1"><AlertTriangle size={16} /> Raise Project Flag</h4>
      <div className="grid sm:grid-cols-4 gap-2">
        <select className="border-2 rounded-lg px-3 py-2" value={flag.category} onChange={(e) => setFlag({ ...flag, category: e.target.value })}>
          <option>Operational</option><option>Financial</option><option>Compliance</option>
        </select>
        <select className="border-2 rounded-lg px-3 py-2" value={flag.severity} onChange={(e) => setFlag({ ...flag, severity: e.target.value })}>
          <option>Low</option><option>Medium</option><option>High</option>
        </select>
        <input placeholder="Reason" className="border-2 rounded-lg px-3 py-2 sm:col-span-2" value={flag.reason} onChange={(e) => setFlag({ ...flag, reason: e.target.value })} />
        <button disabled={!flag.reason} onClick={save} className="bg-rose-600 disabled:bg-slate-300 text-white font-bold px-4 py-2 rounded-lg sm:col-span-4">Raise Flag</button>
      </div>
    </div>
  );
}

/* ---------------- APP ROOT ---------------- */
export default function App() {
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [recoveryMode, setRecoveryMode] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => { setSession(data.session); });
    const { data: sub } = supabase.auth.onAuthStateChange((event, sess) => {
      if (event === "PASSWORD_RECOVERY") setRecoveryMode(true);
      setSession(sess);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!session) { setProfile(null); setLoading(false); return; }
    supabase.from("profiles").select("*").eq("id", session.user.id).single()
      .then(({ data }) => { setProfile(data); setLoading(false); });
  }, [session]);

  if (loading) return <div className="min-h-screen flex items-center justify-center text-slate-400">Loading...</div>;
  if (recoveryMode) return <ResetPasswordScreen onDone={() => setRecoveryMode(false)} />;
  if (!session) return <LoginScreen />;
  if (!profile) return (
    <div className="min-h-screen flex items-center justify-center text-center p-6">
      <p className="text-slate-500">Your login exists but no dashboard role is set up yet. Ask your Administrator to check your account.</p>
    </div>
  );
  if (profile.role === "ADMIN") return <AdminDashboard session={session} />;
  return <RoleDashboard profile={profile} session={session} />;
}
