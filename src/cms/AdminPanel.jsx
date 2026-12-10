import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Check, ChevronDown, FileImage, Globe2, LayoutDashboard, LogOut, Plus, Save, Search, ShieldCheck, Trash2, Upload } from "lucide-react";
import { CMS_DEFAULTS, CMS_PAGES } from "./registry";
import { mergeContent } from "./SiteContent";
import { getMediaKind } from "./mediaFields";
import { uploadMediaToCloudinary } from "../utils/cloudinary";
import { requestJson } from "../utils/api";
import AdminBookings from "./AdminBookings";
import "./admin.css";

const BOOKINGS_ID = "counselling-requests";
const copyDefaults = (pageId) => structuredClone(CMS_DEFAULTS[pageId] || {});
const LOCAL_DEMO_CREDENTIALS = {
  email: "local-admin@pangaea.test",
  password: "PangaeaPreview!5173",
};
const localDemoAvailable = import.meta.env.DEV
  && ["localhost", "127.0.0.1"].includes(window.location.hostname);

function prettyLabel(value) {
  return String(value)
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[_-]+/g, " ")
    .replace(/^./, (letter) => letter.toUpperCase());
}

function emptyLike(value) {
  if (Array.isArray(value)) return {};
  if (value && typeof value === "object") return Object.fromEntries(Object.keys(value).map((key) => [key, emptyLike(value[key])]));
  if (typeof value === "number") return 0;
  if (typeof value === "boolean") return false;
  return "";
}

function ContentField({ name, value, path, onChange, onRemove, onUploadCountChange, depth = 0, uid, nodeId, demoMode = false }) {
  const [expanded, setExpanded] = useState(false);
  const [uploading, setUploading] = useState(false);
  const label = prettyLabel(name);
  const isArray = Array.isArray(value);
  const isObject = value && typeof value === "object" && !isArray;
  const update = (next) => onChange(path, next);
  const mediaKind = getMediaKind(name, value);

  if (isObject || isArray) {
    return (
      <section className={`cms-node cms-node-${isArray ? "array" : "object"}`}>
        <button className="cms-node-heading" type="button" aria-expanded={expanded} onClick={() => setExpanded((current) => !current)}>
          <span className="cms-node-name">{label}</span>
          <span className="cms-node-meta">{isArray ? `${value.length} items` : `${Object.keys(value).length} fields`}</span>
          {isArray && <span className="cms-node-add" onClick={(event) => { event.stopPropagation(); update([...value, emptyLike(value[0] ?? "")]); }}><Plus size={15} /> Add item</span>}
          <ChevronDown className={expanded ? "cms-chevron expanded" : "cms-chevron"} size={17} />
        </button>
        {expanded && (
          <div className="cms-node-children">
            {isArray ? value.map((item, index) => (
              <ArrayItem key={`${nodeId}-${index}`} index={index} onRemove={() => update(value.filter((_, itemIndex) => itemIndex !== index))}>
              <ContentField name={item?.title || item?.name || (typeof item === "string" && getMediaKind(name, item) ? `${label} ${index + 1}` : `Item ${index + 1}`)} value={item} path={[...path, index]} onChange={onChange} onUploadCountChange={onUploadCountChange} depth={depth + 1} uid={uid} nodeId={`${nodeId}-${index}`} demoMode={demoMode} />
              </ArrayItem>
            )) : Object.entries(value).map(([key, child]) => (
              <ContentField key={`${nodeId}-${key}`} name={key} value={child} path={[...path, key]} onChange={onChange} onUploadCountChange={onUploadCountChange} depth={depth + 1} uid={uid} nodeId={`${nodeId}-${key}`} demoMode={demoMode} />
            ))}
            {isArray && value.length === 0 && <p className="cms-empty-array">No items yet. Use “Add item” to start this list.</p>}
          </div>
        )}
      </section>
    );
  }

  if (typeof value === "boolean") {
    return <label className="cms-field cms-toggle-field"><span>{label}</span><input type="checkbox" checked={value} onChange={(event) => update(event.target.checked)} /></label>;
  }

  if (typeof value === "number") {
    return <label className="cms-field"><span>{label}</span><input type="number" value={value} onChange={(event) => update(Number(event.target.value))} /></label>;
  }

  const multiline = String(value).length > 125 || String(value).includes("\n") || /(description|overview|answer|desc|body|content|copyright)/i.test(name);
  return (
    <div className={`cms-field ${mediaKind ? "cms-media-field" : ""}`}>
      <label htmlFor={`${nodeId}-input`}>{label}</label>
      {multiline ? <textarea id={`${nodeId}-input`} rows={Math.min(7, Math.max(3, String(value).split("\n").length + 1))} value={value ?? ""} placeholder={name === "body" ? "Add replacement page copy here. The current article or policy stays visible until this field is published." : ""} onChange={(event) => update(event.target.value)} /> : <input id={`${nodeId}-input`} type="text" value={value ?? ""} onChange={(event) => update(event.target.value)} />}
      {mediaKind && (
        <div className="cms-image-tools">
          {value && mediaKind === "image" && <img src={value} alt={`${label} preview`} onError={(event) => { event.currentTarget.style.display = "none"; }} />}
          {value && value !== "#" && mediaKind === "pdf" && <a className="cms-file-link" href={value} target="_blank" rel="noreferrer">View current PDF</a>}
          <span>{mediaKind === "pdf" ? "Paste a PDF URL or upload a PDF." : "Paste an image URL or upload an image. Existing public asset paths work too."}</span>
          {!demoMode && <label className={`cms-upload-button ${uploading ? "is-uploading" : ""}`}>
            <Upload size={15} /> {uploading ? "Uploading…" : `Upload ${mediaKind === "pdf" ? "PDF" : "image"}`}
            <input type="file" accept={mediaKind === "pdf" ? "application/pdf,.pdf" : "image/*"} disabled={uploading} onChange={async (event) => {
            const file = event.target.files?.[0];
            if (!file) return;
            setUploading(true);
            onUploadCountChange(1);
            try {
              update(await uploadMediaToCloudinary(file, mediaKind));
            } catch (error) {
              window.alert(`Upload failed: ${error.message}`);
            } finally {
              setUploading(false);
              onUploadCountChange(-1);
              event.target.value = "";
            }
          }} /></label>}
          {value && <button className="cms-clear-media" type="button" onClick={() => update("")}>Remove file link</button>}
          {demoMode && <span>Uploads are unavailable in local demo mode.</span>}
        </div>
      )}
      {onRemove && <button className="cms-remove-field" type="button" title="Remove item" onClick={onRemove}><Trash2 size={15} /></button>}
    </div>
  );
}

function ArrayItem({ children, index, onRemove }) {
  return <div className="cms-array-item"><div className="cms-array-index">Item {index + 1}<button type="button" title="Delete item" onClick={onRemove}><Trash2 size={14} /></button></div>{children}</div>;
}

function writePath(object, path, value) {
  const next = structuredClone(object);
  let cursor = next;
  for (const segment of path.slice(0, -1)) cursor = cursor[segment];
  cursor[path[path.length - 1]] = value;
  return next;
}

export default function AdminPanel() {
  const [user, setUser] = useState(null);
  const [adminStatus, setAdminStatus] = useState("loading");
  const [demoMode, setDemoMode] = useState(false);
  const [authError, setAuthError] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedId, setSelectedId] = useState(CMS_PAGES[0].id);
  const [draft, setDraft] = useState(() => copyDefaults(CMS_PAGES[0].id));
  const [saving, setSaving] = useState(false);
  const [activeUploads, setActiveUploads] = useState(0);
  const [loading, setLoading] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (demoMode) return undefined;
    let active = true;
    requestJson("/api/admin-session")
      .then(({ adminId }) => {
        if (!active) return;
        setUser({ uid: adminId, email: adminId });
        setAdminStatus("admin");
      })
      .catch((error) => {
        if (!active) return;
        setUser(null);
        setAdminStatus("signed-out");
        if (error.status !== 401 && !localDemoAvailable) setAuthError(error.message);
      });
    return () => { active = false; };
  }, [demoMode]);

  const selectedPage = CMS_PAGES.find((page) => page.id === selectedId) || CMS_PAGES[0];
  const onUploadCountChange = useCallback((change) => {
    setActiveUploads((current) => Math.max(0, current + change));
  }, []);
  const groupedPages = useMemo(() => CMS_PAGES.reduce((groups, page) => {
    if (!page.label.toLowerCase().includes(search.toLowerCase())) return groups;
    groups[page.group] = [...(groups[page.group] || []), page];
    return groups;
  }, {}), [search]);

  const loadPage = useCallback(async (pageId) => {
    setLoading(true);
    setDirty(false);
    setNotice("");
    if (demoMode) {
      setDraft(copyDefaults(pageId));
      setNotice("Local demo mode: showing default content. Changes won't be published.");
      setLoading(false);
      return;
    }
    try {
      const query = new URLSearchParams({ id: pageId });
      const { content } = await requestJson(`/api/admin-content?${query}`);
      setDraft(content ? mergeContent(copyDefaults(pageId), content) : copyDefaults(pageId));
    } catch (error) {
      if (error.status === 401) {
        setUser(null);
        setAdminStatus("signed-out");
      }
      setDraft(copyDefaults(pageId));
      setNotice(`Could not load the saved version from MongoDB. The local default is open. ${error.message}`);
    } finally {
      setLoading(false);
    }
  }, [demoMode]);

  useEffect(() => {
    if (adminStatus === "admin" && selectedId !== BOOKINGS_ID) loadPage(selectedId);
  }, [adminStatus, loadPage, selectedId]);

  const handleSelectPage = (pageId) => {
    if (pageId === selectedId) return;
    if (dirty && !window.confirm("Discard your unsaved edits and open another page?")) return;
    setSelectedId(pageId);
  };

  const save = async () => {
    setSaving(true);
    setNotice("");
    if (demoMode) {
      setDirty(false);
      setNotice("Demo changes are only in this session and were not published.");
      setSaving(false);
      return;
    }
    try {
      const query = new URLSearchParams({ id: selectedId });
      await requestJson(`/api/admin-content?${query}`, {
        method: "PUT",
        body: JSON.stringify(draft),
      });
      setDirty(false);
      setNotice("Changes published to MongoDB. Public pages refresh the saved content automatically.");
    } catch (error) {
      if (error.status === 401) {
        setUser(null);
        setAdminStatus("signed-out");
      }
      setNotice(`Could not publish changes. ${error.message}`);
    } finally {
      setSaving(false);
    }
  };

  const login = async (event) => {
    event.preventDefault();
    setAuthError("");
    if (localDemoAvailable && email === LOCAL_DEMO_CREDENTIALS.email && password === LOCAL_DEMO_CREDENTIALS.password) {
      setDemoMode(true);
      setUser({ uid: "local-demo", email: LOCAL_DEMO_CREDENTIALS.email });
      setAdminStatus("admin");
      setNotice("Local demo mode: changes won't be published.");
      return;
    }
    try {
      const result = await requestJson("/api/admin-login", {
        method: "POST",
        body: JSON.stringify({ id: email, password }),
      });
      setUser({ uid: result.adminId, email: result.adminId });
      setAdminStatus("admin");
      setPassword("");
      setAuthError("");
    } catch (error) {
      setNotice(`Could not sign out. ${error.message}`);
    }
  };

  if (adminStatus === "loading") {
    return <main className="admin-gate"><div className="admin-spinner" /><p>Checking admin access…</p></main>;
  }

  if (!user || adminStatus === "signed-out") {
    return (
      <main className="admin-login-page">
        <section className="admin-login-card">
          <div className="admin-brand-mark"><ShieldCheck size={24} /></div>
          <p className="admin-kicker">PANGAEA PATHWAYS</p>
          <h1>Website Admin</h1>
          <p className="admin-login-copy">Sign in with the admin ID and password configured in Vercel.</p>
          <form onSubmit={login}>
            <label>Admin ID<input type="text" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="username" required /></label>
            <label>Password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" required /></label>
            {authError && <p className="admin-error">{authError}</p>}
            <button type="submit" className="admin-primary-button">Sign in to admin</button>
          </form>
          {localDemoAvailable && <p className="admin-login-copy">Local preview: <code>{LOCAL_DEMO_CREDENTIALS.email}</code> / <code>{LOCAL_DEMO_CREDENTIALS.password}</code>. Demo edits stay local.</p>}
          <a className="admin-back-link" href="/">← Back to website</a>
        </section>
      </main>
    );
  }

  return (
    <div className="admin-app-shell">
      <aside className="admin-sidebar">
        <a href="/" className="admin-sidebar-brand"><img src="/assets/Logo/PP-2.png" alt="" /><span><strong>Pangaea Pathways</strong><small>Content admin</small></span></a>
        {!demoMode && (
          <div className="admin-nav-group">
            <button type="button" className={selectedId === BOOKINGS_ID ? "active" : ""} aria-current={selectedId === BOOKINGS_ID ? "page" : undefined} disabled={saving || loading} onClick={() => handleSelectPage(BOOKINGS_ID)}>Counselling requests</button>
          </div>
        )}
        <div className="admin-nav-heading"><LayoutDashboard size={16} /> Pages</div>
        <label className="admin-search"><Search size={16} /><input aria-label="Find a page" placeholder="Find a page" value={search} onChange={(event) => setSearch(event.target.value)} /></label>
        <nav className="admin-page-nav" aria-label="Editable pages">
          {Object.entries(groupedPages).map(([group, pages]) => <div className="admin-nav-group" key={group}>
            <p>{group}</p>
            {pages.map((page) => <button key={page.id} aria-current={page.id === selectedId ? "true" : undefined} disabled={saving || loading} className={page.id === selectedId ? "active" : ""} onClick={() => handleSelectPage(page.id)}>{page.label}</button>)}
          </div>)}
          {!Object.keys(groupedPages).length && <p className="admin-no-results">No matching pages.</p>}
        </nav>
        <div className="admin-sidebar-bottom"><span><span className="admin-online-dot" /> {demoMode ? "Local demo" : "Signed in"}</span><span>{user.email}</span><button onClick={async () => {
          if (demoMode) {
            setDemoMode(false);
            setUser(null);
            setAdminStatus("signed-out");
            setEmail("");
            setPassword("");
          } else {
            try {
              await requestJson("/api/admin-logout", { method: "POST" });
              setUser(null);
              setAdminStatus("signed-out");
              setEmail("");
              setPassword("");
              setAuthError("");
            } catch (error) {
              setAuthError(error.message);
            }
          }
        }}><LogOut size={15} /> Sign out</button></div>
      </aside>

      {selectedId === BOOKINGS_ID ? <AdminBookings onSessionExpired={() => { setUser(null); setAdminStatus("signed-out"); }} /> : (
      <main className="admin-main">
        <header className="admin-topbar"><div className="admin-toolbar-path"><span className="admin-breadcrumb">Website content</span><span className="admin-breadcrumb-separator">/</span><span>{selectedPage.label}</span></div><div className="admin-toolbar-actions"><a href={selectedPage.route} target="_blank" rel="noreferrer">Preview page <ArrowUpRight size={15} /></a><button className="admin-primary-button admin-save-button" onClick={save} disabled={saving || loading || activeUploads > 0 || !dirty}><Save size={17} />{saving ? "Publishing…" : demoMode ? "Save session" : "Publish changes"}</button></div></header>
        <div className="admin-editor-wrap">
          <div className="admin-page-title-row">
            <div><p className="admin-kicker">{selectedPage.group}</p><h1>{selectedPage.label}</h1><p>Open a section to edit its text, images, links, and lists. Upload files beside image/PDF fields, then publish.</p></div>
          </div>
          <aside className="admin-editor-help">
            <strong>Quick guide</strong>
            <ol>
              <li>Open a section below, such as Header, Hero, or Footer.</li>
              <li>Edit its fields; use <b>Upload image</b> or <b>Upload PDF</b> beside media fields. List items can be added or deleted.</li>
              <li>Use <b>Preview page</b> to check your work, then select <b>Publish changes</b>.</li>
            </ol>
          </aside>
          {notice && <div className={`admin-notice ${notice.startsWith("Could not") ? "error" : ""}`}>{notice.startsWith("Changes published") ? <Check size={17} /> : <FileImage size={17} />}{notice}</div>}
          {loading ? <div className="admin-content-loading"><div className="admin-spinner" />Loading saved content…</div> : (
            <div className="admin-content-card">
              <div className="admin-content-card-head"><div><Globe2 size={18} /><span>Page content</span></div><span role="status">{dirty ? "Unsaved edits" : demoMode ? "Local demo" : "Saved version"}</span></div>
              <div className="admin-content-tree">
                  {Object.entries(draft).map(([key, value]) => <ContentField key={`${selectedId}-${key}`} name={key} value={value} path={[key]} onChange={(path, next) => { setDraft((current) => writePath(current, path, next)); setDirty(true); }} onUploadCountChange={onUploadCountChange} depth={0} uid={user.uid} nodeId={`${selectedId}-${key}`} demoMode={demoMode} />)}
                {!Object.keys(draft).length && <p className="cms-empty-array">This page has no editable fields yet.</p>}
              </div>
            </div>
          )}
          <p className="admin-editor-footnote">{demoMode ? "Local demo mode: content starts from local defaults. Edits stay in this session and are not published." : "Image and PDF uploads use Cloudinary. Publish changes to update the live website."}</p>
        </div>
      </main>
      )}
    </div>
  );
}
