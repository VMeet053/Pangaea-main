import { useEffect, useMemo, useState } from "react";
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { ArrowUpRight, Check, ChevronDown, CircleHelp, FileImage, Globe2, LayoutDashboard, LogOut, Plus, Save, Search, ShieldCheck, Trash2, Upload } from "lucide-react";
import { auth, db, storage } from "../firebase";
import { CMS_DEFAULTS, CMS_PAGES } from "./registry";
import { mergeContent } from "./SiteContent";
import "./admin.css";

const copyDefaults = (pageId) => structuredClone(CMS_DEFAULTS[pageId] || {});
const LOCAL_DEMO_CREDENTIALS = {
  email: "local-admin@pangaea.test",
  password: "PangaeaPreview!5173",
};
const localDemoAvailable = import.meta.env.DEV
  && ["localhost", "127.0.0.1"].includes(window.location.hostname);
const cleanSnapshot = (snapshot) => {
  const { updatedAt: _updatedAt, updatedBy: _updatedBy, ...content } = snapshot;
  return content;
};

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

function ContentField({ name, value, path, onChange, onRemove, depth = 0, uid, nodeId, demoMode = false }) {
  const [expanded, setExpanded] = useState(false);
  const label = prettyLabel(name);
  const isArray = Array.isArray(value);
  const isObject = value && typeof value === "object" && !isArray;
  const update = (next) => onChange(path, next);
  const imageField = typeof value === "string" && /(image|logo|photo|banner|hero|icon|avatar)/i.test(name);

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
              <ContentField name={item?.title || item?.name || (typeof item === "string" && /(logo|image|photo|banner|icon)/i.test(name) ? `${label} image ${index + 1}` : `Item ${index + 1}`)} value={item} path={[...path, index]} onChange={onChange} depth={depth + 1} uid={uid} nodeId={`${nodeId}-${index}`} demoMode={demoMode} />
              </ArrayItem>
            )) : Object.entries(value).map(([key, child]) => (
              <ContentField key={`${nodeId}-${key}`} name={key} value={child} path={[...path, key]} onChange={onChange} depth={depth + 1} uid={uid} nodeId={`${nodeId}-${key}`} demoMode={demoMode} />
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
    <label className={`cms-field ${imageField ? "cms-image-field" : ""}`}>
      <span>{label}</span>
      {multiline ? <textarea rows={Math.min(7, Math.max(3, String(value).split("\n").length + 1))} value={value ?? ""} placeholder={name === "body" ? "Add replacement page copy here. The current article or policy stays visible until this field is published." : ""} onChange={(event) => update(event.target.value)} /> : <input type="text" value={value ?? ""} onChange={(event) => update(event.target.value)} />}
      {imageField && (
        <div className="cms-image-tools">
          {value && <img src={value} alt="Current content" onError={(event) => { event.currentTarget.style.display = "none"; }} />}
          <span>Paste an image URL or upload a file. Existing public asset paths work too.</span>
          {!demoMode && <label className="cms-upload-button"><Upload size={15} /> Upload image<input type="file" accept="image/*" onChange={async (event) => {
            const file = event.target.files?.[0];
            if (!file) return;
            try {
              const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
              const imageRef = ref(storage, `site-content/${uid}/${Date.now()}-${safeName}`);
              const uploaded = await uploadBytes(imageRef, file, { contentType: file.type });
              update(await getDownloadURL(uploaded.ref));
            } catch (error) {
              window.alert(`Image upload failed: ${error.message}`);
            } finally {
              event.target.value = "";
            }
          }} /></label>}
          {demoMode && <span>Image uploads are unavailable in local demo mode.</span>}
        </div>
      )}
      {onRemove && <button className="cms-remove-field" type="button" title="Remove item" onClick={onRemove}><Trash2 size={15} /></button>}
    </label>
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
  const [loading, setLoading] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (demoMode) return undefined;
    return onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setAuthError("");
      if (!nextUser) {
        setAdminStatus("signed-out");
        return;
      }
      setAdminStatus("checking");
      try {
        const adminRecord = await getDoc(doc(db, "siteAdmins", nextUser.uid));
        setAdminStatus(adminRecord.exists() && adminRecord.data().role === "admin" ? "admin" : "not-admin");
      } catch (error) {
        setAdminStatus("rules-error");
        setAuthError(error.message);
      }
    });
  }, [demoMode]);

  const selectedPage = CMS_PAGES.find((page) => page.id === selectedId) || CMS_PAGES[0];
  const groupedPages = useMemo(() => CMS_PAGES.reduce((groups, page) => {
    if (!page.label.toLowerCase().includes(search.toLowerCase())) return groups;
    groups[page.group] = [...(groups[page.group] || []), page];
    return groups;
  }, {}), [search]);

  const loadPage = async (pageId) => {
    setSelectedId(pageId);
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
      const snapshot = await getDoc(doc(db, "siteContent", pageId));
      setDraft(snapshot.exists() ? mergeContent(copyDefaults(pageId), cleanSnapshot(snapshot.data())) : copyDefaults(pageId));
    } catch (error) {
      setDraft(copyDefaults(pageId));
      setNotice(`Could not load the saved version. The local default is open. ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectPage = (pageId) => {
    if (pageId === selectedId) return;
    if (dirty && !window.confirm("Discard your unsaved edits and open another page?")) return;
    loadPage(pageId);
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
      await setDoc(doc(db, "siteContent", selectedId), {
        ...draft,
        updatedAt: serverTimestamp(),
        updatedBy: user.email || user.uid,
      });
      setDirty(false);
      setNotice("Changes published. The public page updates as soon as it receives the Firestore update.");
    } catch (error) {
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
      setNotice("Local demo mode: changes won't be published to Firebase.");
      return;
    }
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
      setAuthError(error.message);
    }
  };

  if (adminStatus === "signed-out" || !user) {
    return (
      <main className="admin-login-page">
        <section className="admin-login-card">
          <div className="admin-brand-mark"><ShieldCheck size={24} /></div>
          <p className="admin-kicker">PANGAEA PATHWAYS</p>
          <h1>Website Admin</h1>
          <p className="admin-login-copy">Sign in with your Firebase admin account to manage website pages, content, and images.</p>
          <form onSubmit={login}>
            <label>Email address<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="username" required /></label>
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

  if (adminStatus === "checking" || adminStatus === "loading") {
    return <main className="admin-gate"><div className="admin-spinner" /><p>Checking admin access…</p></main>;
  }

  if (adminStatus !== "admin") {
    return (
      <main className="admin-gate">
        <div className="admin-denied-icon"><CircleHelp size={25} /></div>
        <h1>Admin access is not enabled for this account</h1>
        <p>Sign in works, but this Firebase user is not listed as an approved website admin.</p>
        <div className="admin-setup-note">
          <b>One-time Firebase setup</b>
          <ol>
            <li>In Firebase Authentication, enable Email/Password and add your admin user.</li>
            <li>Copy this user ID: <code>{user.uid}</code></li>
            <li>In Firestore, create <code>siteAdmins/{user.uid}</code> with <code>{'{ role: "admin" }'}</code>.</li>
            <li>Merge <code>firestore.cms.rules</code> into your current rules and publish the <code>site-content</code> Storage rule.</li>
          </ol>
        </div>
        {authError && <p className="admin-error">{authError}</p>}
        <button className="admin-secondary-button" onClick={() => signOut(auth)}>Sign out</button>
        <a className="admin-back-link" href="/">← Back to website</a>
      </main>
    );
  }

  return (
    <div className="admin-app-shell">
      <aside className="admin-sidebar">
        <a href="/" className="admin-sidebar-brand"><img src="/assets/Logo/PP-2.png" alt="" /><span><strong>Pangaea Pathways</strong><small>Content admin</small></span></a>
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
            await signOut(auth);
          }
        }}><LogOut size={15} /> Sign out</button></div>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar"><div className="admin-toolbar-path"><span className="admin-breadcrumb">Website content</span><span className="admin-breadcrumb-separator">/</span><span>{selectedPage.label}</span></div><div className="admin-toolbar-actions"><a href={selectedPage.route} target="_blank" rel="noreferrer">Preview page <ArrowUpRight size={15} /></a><button className="admin-primary-button admin-save-button" onClick={save} disabled={saving || loading || !dirty}><Save size={17} />{saving ? "Publishing…" : demoMode ? "Save session" : "Publish changes"}</button></div></header>
        <div className="admin-editor-wrap">
          <div className="admin-page-title-row">
            <div><p className="admin-kicker">{selectedPage.group}</p><h1>{selectedPage.label}</h1><p>Edit text, images, links, and structured lists used on this page.</p></div>
          </div>
          {notice && <div className={`admin-notice ${notice.startsWith("Could not") ? "error" : ""}`}>{notice.startsWith("Changes published") ? <Check size={17} /> : <FileImage size={17} />}{notice}</div>}
          {loading ? <div className="admin-content-loading"><div className="admin-spinner" />Loading saved content…</div> : (
            <div className="admin-content-card">
              <div className="admin-content-card-head"><div><Globe2 size={18} /><span>Page content</span></div><span role="status">{dirty ? "Unsaved edits" : demoMode ? "Local demo" : "Saved version"}</span></div>
              <div className="admin-content-tree">
                {Object.entries(draft).map(([key, value]) => <ContentField key={`${selectedId}-${key}`} name={key} value={value} path={[key]} onChange={(path, next) => { setDraft((current) => writePath(current, path, next)); setDirty(true); }} depth={0} uid={user.uid} nodeId={`${selectedId}-${key}`} demoMode={demoMode} />)}
                {!Object.keys(draft).length && <p className="cms-empty-array">This page has no editable fields yet.</p>}
              </div>
            </div>
          )}
          <p className="admin-editor-footnote">{demoMode ? "Local demo mode: content starts from local defaults. Edits stay in this session and are not published." : "Image uploads use the Firebase Storage bucket configured for this website. Changes go live after you publish."}</p>
        </div>
      </main>
    </div>
  );
}
