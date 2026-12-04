import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import { useLocation } from "react-router-dom";
import { db } from "../firebase";
import { CMS_DEFAULTS, ROUTE_TO_CMS_PAGE } from "./registry";

const SiteContentContext = createContext({ content: {}, errors: {} });

export function mergeContent(base, override) {
  if (Array.isArray(override)) return override;
  if (override && typeof override === "object") {
    const source = base && typeof base === "object" && !Array.isArray(base) ? base : {};
    return Object.keys({ ...source, ...override }).reduce((merged, key) => {
      merged[key] = key in override ? mergeContent(source[key], override[key]) : source[key];
      return merged;
    }, {});
  }
  return override === undefined ? base : override;
}

export function SiteContentProvider({ children }) {
  const { pathname } = useLocation();
  const pageId = ROUTE_TO_CMS_PAGE[pathname];
  const ids = useMemo(() => (pathname.startsWith("/admin") ? [] : ["site", pageId].filter(Boolean)), [pathname, pageId]);
  const [documents, setDocuments] = useState({});
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!ids.length) return undefined;
    const cleanups = ids.map((id) => onSnapshot(
      doc(db, "siteContent", id),
      (snapshot) => {
        setDocuments((current) => ({ ...current, [id]: snapshot.exists() ? snapshot.data() : undefined }));
        setErrors((current) => ({ ...current, [id]: "" }));
      },
      (error) => setErrors((current) => ({ ...current, [id]: error.message })),
    ));
    return () => cleanups.forEach((unsubscribe) => unsubscribe());
  }, [ids]);

  const value = useMemo(() => ({ documents, errors }), [documents, errors]);
  return <SiteContentContext.Provider value={value}>{children}</SiteContentContext.Provider>;
}

export function useSiteContent(pageId) {
  const context = useContext(SiteContentContext);
  return useMemo(
    () => mergeContent(CMS_DEFAULTS[pageId] || {}, context.documents[pageId]),
    [pageId, context.documents],
  );
}

export function useSiteContentStatus(pageId) {
  return useContext(SiteContentContext).errors[pageId] || "";
}
