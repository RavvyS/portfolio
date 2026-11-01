"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpRight, BriefcaseBusiness, Check, Download, FileText, FolderKanban, LayoutDashboard, Loader2, LockKeyhole, LogOut, Plus, Save, Sparkles, Trash2, UserRound, X } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import { portfolioSchema, type Portfolio, type ContentSnapshot } from "@/lib/portfolio-schema";

type Section = keyof Portfolio;
type Collection = Exclude<Section, "profile">;
type Value = string | string[] | boolean | null;
type FieldConfig = { key: string; label: string; multiline?: boolean; options?: string[]; list?: boolean; nullable?: boolean; checkbox?: boolean; help?: string };
const sections = [
  { id: "profile", label: "About & contact", icon: UserRound },
  { id: "projects", label: "Projects", icon: FolderKanban },
  { id: "timeline", label: "Career & education", icon: BriefcaseBusiness },
  { id: "skills", label: "Skills", icon: Sparkles },
  { id: "articles", label: "Writing", icon: FileText },
] as const;
const profileFields: FieldConfig[] = [
  { key: "name", label: "Full name" }, { key: "greeting", label: "Greeting" },
  { key: "headline", label: "Headline" }, { key: "headlineAccent", label: "Headline accent" },
  { key: "role", label: "Job title" }, { key: "company", label: "Company" },
  { key: "bio", label: "Introduction", multiline: true }, { key: "bioMore", label: "More about you", multiline: true },
  { key: "location", label: "Location" }, { key: "education", label: "Education summary" },
  { key: "portrait", label: "Portrait URL", help: "An existing /public-file path or an HTTPS image URL." },
  { key: "cv", label: "CV URL", help: "An existing /public-file path or an HTTPS PDF URL." },
  { key: "github", label: "GitHub URL" }, { key: "linkedin", label: "LinkedIn URL" },
  { key: "medium", label: "Medium URL" }, { key: "website", label: "Website URL" },
  { key: "email", label: "Contact email" }, { key: "contactIntro", label: "Contact introduction", multiline: true },
];
const collectionFields: Record<Collection, FieldConfig[]> = {
  projects: [
    { key: "title", label: "Project name" }, { key: "github", label: "Repository URL" },
    { key: "description", label: "Description", multiline: true },
    { key: "tech", label: "Technologies", list: true, help: "Separate with commas. Python, React Native, or Kotlin also determine the project category." },
    { key: "medium", label: "Article URL (optional)", nullable: true },
    { key: "status", label: "Status", options: ["completed", "in-progress", "planned"] },
    { key: "emoji", label: "Emoji" }, { key: "featured", label: "Show in selected work first", checkbox: true },
  ],
  timeline: [
    { key: "title", label: "Role or qualification" }, { key: "org", label: "Company or institution" },
    { key: "period", label: "Period" }, { key: "location", label: "Location (optional)", nullable: true },
    { key: "description", label: "Description", multiline: true },
    { key: "type", label: "Entry type", options: ["job", "education"] }, { key: "current", label: "Current role", checkbox: true },
  ],
  skills: [{ key: "label", label: "Skill" }, { key: "category", label: "Category" }, { key: "emoji", label: "Emoji" }],
  articles: [{ key: "title", label: "Title" }, { key: "url", label: "Article URL" }, { key: "description", label: "Summary", multiline: true }, { key: "tag", label: "Category" }, { key: "emoji", label: "Emoji" }],
};
const emptyItems = {
  projects: { title: "", description: "", tech: [], github: "", medium: null, emoji: "✦", status: "in-progress", featured: false },
  timeline: { period: "", title: "", org: "", location: null, description: "", type: "job", current: false },
  skills: { label: "", emoji: "✦", category: "Web" },
  articles: { title: "", description: "", url: "", tag: "DevOps", emoji: "✎" },
} satisfies { [K in Collection]: Portfolio[K][number] };

function Field({ field, value, onChange, error, id }: { field: FieldConfig; value: Value; onChange: (value: Value) => void; error?: string; id: string }) {
  const common = { id, "aria-invalid": Boolean(error), "aria-describedby": error ? `${id}-error` : field.help ? `${id}-help` : undefined };
  const input = field.checkbox ? <input {...common} type="checkbox" checked={Boolean(value)} onChange={e => onChange(e.target.checked)} />
    : field.options ? <select {...common} value={String(value || "")} onChange={e => onChange(e.target.value)}>{field.options.map(option => <option key={option}>{option}</option>)}</select>
    : field.multiline ? <textarea {...common} rows={4} value={String(value || "")} onChange={e => onChange(e.target.value)} />
    : <input {...common} type="text" value={Array.isArray(value) ? value.join(", ") : String(value || "")} onChange={e => onChange(field.list ? e.target.value.split(",").map(s => s.trim()) : field.nullable && !e.target.value ? null : e.target.value)} />;
  return <div className={`admin-field ${field.multiline || field.list ? "admin-field-wide" : ""} ${field.checkbox ? "admin-checkbox" : ""}`}>
    <label htmlFor={id}>{field.label}</label>{input}
    {field.help && <small id={`${id}-help`}>{field.help}</small>}
    {error && <small className="admin-field-error" id={`${id}-error`}>{error}</small>}
  </div>;
}

export function AdminPanel({ ready, authenticated, initialSnapshot, loadError }: { ready: boolean; authenticated: boolean; initialSnapshot: ContentSnapshot | null; loadError: boolean }) {
  const [signedIn, setSignedIn] = useState(authenticated);
  const [snapshot, setSnapshot] = useState(initialSnapshot);
  const [draft, setDraft] = useState<Portfolio | null>(initialSnapshot?.content || null);
  const [section, setSection] = useState<Section>("profile");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(loadError ? "Could not load content. Try reloading." : "");
  const [notice, setNotice] = useState("");
  const [issues, setIssues] = useState<Record<string, string>>({});
  const dirty = Boolean(snapshot && draft && JSON.stringify(snapshot.content) !== JSON.stringify(draft));
  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => { event.preventDefault(); event.returnValue = ""; };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);
  useEffect(() => { setNotice(""); setIssues({}); }, [draft]);

  async function request(url: string, init?: RequestInit) {
    const response = await fetch(url, { ...init, cache: "no-store", headers: { "Content-Type": "application/json", ...init?.headers } });
    const body = await response.json();
    if (!response.ok) {
      if (body.issues) setIssues(Object.fromEntries(body.issues.map((item: { path: string; message: string }) => [item.path, item.message])));
      if (response.status === 401) setSignedIn(false);
      throw new Error(body.error || "Request failed. Please try again.");
    }
    return body;
  }
  async function reload() {
    if (dirty && !window.confirm("Discard your unpublished changes and load the latest published content?")) return;
    setBusy(true); setError("");
    try { const current = await request("/api/admin/content") as ContentSnapshot; setSnapshot(current); setDraft(current.content); }
    catch (err) { setError((err as Error).message); } finally { setBusy(false); }
  }
  async function login(event: React.FormEvent) {
    event.preventDefault(); setBusy(true); setError("");
    try {
      await request("/api/admin/session", { method: "POST", body: JSON.stringify({ password }) });
      setPassword(""); setSignedIn(true);
      // Retain an in-progress draft after reauthentication. Publishing still uses its original revision.
      if (!draft) { const current = await request("/api/admin/content") as ContentSnapshot; setSnapshot(current); setDraft(current.content); }
    } catch (err) { setError((err as Error).message); } finally { setBusy(false); }
  }
  async function logout() {
    if (dirty && !window.confirm("Sign out and discard unpublished changes?")) return;
    setBusy(true); setError("");
    try { await request("/api/admin/session", { method: "DELETE" }); setSignedIn(false); setDraft(null); setSnapshot(null); }
    catch (err) { setError((err as Error).message); } finally { setBusy(false); }
  }
  async function publish() {
    if (!draft || !snapshot) return;
    const result = portfolioSchema.safeParse(draft);
    if (!result.success) {
      setIssues(Object.fromEntries(result.error.issues.map(issue => [issue.path.join("."), issue.message])));
      setSection(result.error.issues[0].path[0] as Section);
      setError("Please correct the marked fields before publishing."); return;
    }
    setBusy(true); setError("");
    try {
      const current = await request("/api/admin/content", { method: "PUT", body: JSON.stringify({ revision: snapshot.revision, content: result.data }) }) as ContentSnapshot;
      setSnapshot(current); setDraft(current.content); setIssues({});
      // Schedule after the draft-change effect so the success message remains visible.
      setTimeout(() => setNotice("Published. Your portfolio now shows these changes."), 0);
    } catch (err) { setError((err as Error).message); } finally { setBusy(false); }
  }
  function exportBackup() {
    if (!snapshot) return;
    const url = URL.createObjectURL(new Blob([JSON.stringify(snapshot, null, 2)], { type: "application/json" }));
    const link = document.createElement("a"); link.href = url; link.download = "portfolio-published-backup.json"; link.click(); URL.revokeObjectURL(url);
  }
  function updateItem(collection: Collection, index: number, key: string, value: Value) {
    setDraft(prev => prev && ({ ...prev, [collection]: prev[collection].map((item, i) => i === index ? { ...item, [key]: value } : item) }));
  }
  function move(collection: Collection, index: number, delta: number) {
    if (!draft) return;
    const items = [...draft[collection]];
    [items[index], items[index + delta]] = [items[index + delta], items[index]];
    setDraft({ ...draft, [collection]: items });
  }
  const fieldError = (key: string) => issues[key] || Object.entries(issues).find(([path]) => path.startsWith(`${key}.`))?.[1];
  const selected = sections.find(item => item.id === section)!;
  return <div className="admin-app">
    <ThemeToggle />
    {!signedIn ? <main className="admin-login-wrap"><div className="admin-login-card">
      <a href="/" className="admin-brand"><LayoutDashboard size={20} /> Portfolio Studio</a>
      <div className="admin-login-icon"><LockKeyhole size={26} /></div>
      <p className="eyebrow">YOUR SPACE TO CREATE</p><h1>Welcome back.</h1>
      <p className="admin-muted">Keep your portfolio as current as your work.</p>
      {!ready ? <div className="admin-alert" role="status">Admin access needs configuration. Set ADMIN_PASSWORD, ADMIN_SESSION_SECRET, and persistent storage on Vercel. Follow <code>docs/ADMIN_SETUP.md</code>. No default password is enabled.</div> : <form onSubmit={login}>
        <label htmlFor="admin-password">Admin password</label>
        <input id="admin-password" type="password" autoComplete="current-password" required value={password} onChange={e => setPassword(e.target.value)} />
        <button className="admin-primary" disabled={busy}>{busy ? <Loader2 className="animate-spin" size={16} /> : <LockKeyhole size={16} />} {busy ? "Signing in…" : "Sign in to your studio"}</button>
      </form>}
      {error && <div className="admin-alert" role="alert">{error}</div>}
      <a className="admin-back" href="/">Back to portfolio <ArrowUpRight size={14} /></a>
    </div></main> : <>
      <aside className="admin-sidebar">
        <a href="/admin" className="admin-brand"><LayoutDashboard size={20} /> Portfolio Studio</a>
        <p className="admin-nav-label">CONTENT</p>
        <nav aria-label="Admin sections">{sections.map(({ id, label, icon: Icon }) => <button key={id} onClick={() => setSection(id)} aria-current={section === id ? "page" : undefined}><Icon size={18} /><span>{label}</span>{draft && id !== "profile" && <small>{draft[id].length}</small>}</button>)}</nav>
        <div className="admin-sidebar-bottom"><a href="/" target="_blank" rel="noopener noreferrer">View portfolio <ArrowUpRight size={16} /></a><button disabled={busy} onClick={logout}><LogOut size={16} /> Sign out</button></div>
      </aside>
      <main className="admin-main">
        <header className="admin-toolbar"><span className="admin-status"><span className={dirty ? "admin-status-dot pending" : "admin-status-dot"} />{dirty ? "Unpublished changes" : "All changes published"}</span><div><button disabled={busy || !snapshot} onClick={exportBackup} title="Download published content"><Download size={15} /><span>Backup</span></button><button className="admin-primary" disabled={busy || !dirty} onClick={publish}>{busy ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />} Publish changes</button></div></header>
        <div className="admin-workspace">
          <p className="eyebrow">MAKE IT YOURS</p><div className="admin-heading"><div><h1>{selected.label}</h1><p className="admin-muted">{section === "profile" ? "Your introduction, links, and the details that make you, you." : "Add, edit, and arrange what visitors see on your portfolio."}</p></div>{section !== "profile" && draft && <button className="admin-secondary" disabled={busy} onClick={() => setDraft({ ...draft, [section]: [...draft[section], structuredClone(emptyItems[section])] })}><Plus size={16} /> Add entry</button>}</div>
          {error && <div className="admin-alert" role="alert">{error}<button onClick={() => setError("")} aria-label="Dismiss error"><X size={16} /></button></div>}
          {notice && <div className="admin-notice" role="status"><Check size={17} />{notice}</div>}
          {!draft ? <div className="admin-card"><p>Content could not be loaded.</p><button className="admin-secondary" disabled={busy} onClick={reload}>Try again</button></div> : <fieldset disabled={busy} className="admin-editor">
            {section === "profile" ? <section className="admin-card"><div className="admin-card-heading"><UserRound size={18} /><h2>The person behind the work</h2></div><div className="admin-fields">{profileFields.map(field => <Field key={field.key} field={field} id={`profile-${field.key}`} value={draft.profile[field.key as keyof Portfolio["profile"]]} error={fieldError(`profile.${field.key}`)} onChange={value => setDraft({ ...draft, profile: { ...draft.profile, [field.key]: value } })} />)}</div></section> : <>
              {issues[section] && <div className="admin-alert">{issues[section]}</div>}
              {draft[section].length === 0 && <div className="admin-card admin-empty"><selected.icon size={28} /><h2>A fresh start.</h2><p>Add your first entry. It will appear on your portfolio after publishing.</p></div>}
              {draft[section].map((item, index) => {
                const record = item as unknown as Record<string, Value>;
                return <section className="admin-card" key={`${section}-${index}`}>
                  <div className="admin-item-heading"><div><span className="admin-entry-number">{String(index + 1).padStart(2, "0")}</span><h2>{String(record.title || record.label || "New entry")}</h2></div><div className="admin-item-actions"><button disabled={index === 0} onClick={() => move(section, index, -1)} aria-label={`Move entry ${index + 1} up`}><ArrowUp size={16} /></button><button disabled={index === draft[section].length - 1} onClick={() => move(section, index, 1)} aria-label={`Move entry ${index + 1} down`}><ArrowDown size={16} /></button><button className="admin-delete" aria-label={`Delete entry ${index + 1}`} onClick={() => { if (window.confirm("Remove this entry from your draft? It stays public until you publish.")) setDraft({ ...draft, [section]: draft[section].filter((_, i) => i !== index) }); }}><Trash2 size={16} /></button></div></div>
                  <div className="admin-fields">{collectionFields[section].map(field => <Field key={field.key} field={field} id={`${section}-${index}-${field.key}`} value={record[field.key]} error={fieldError(`${section}.${index}.${field.key}`)} onChange={value => updateItem(section, index, field.key, value)} />)}</div>
                </section>;
              })}
            </>}
          </fieldset>}
          <div className="admin-bottom-note"><span>{snapshot?.updatedAt ? `Last published ${new Date(snapshot.updatedAt).toLocaleString()}` : "Your existing portfolio content is ready to edit."} Draft changes remain in this tab until published.</span><button disabled={busy} onClick={reload}>Reload published content</button></div>
        </div>
      </main>
    </>}
  </div>;
}
