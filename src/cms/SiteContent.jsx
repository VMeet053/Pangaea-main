import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { CMS_DEFAULTS, ROUTE_TO_CMS_PAGE } from "./registry";
import { requestJson } from "../utils/api";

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
  const path = pathname.toLowerCase().replace(/\/$/, "") || "/";
  const pageId = ROUTE_TO_CMS_PAGE[path];
  const ids = useMemo(() => (path.startsWith("/admin") ? [] : [...new Set(["site", "contact", pageId].filter(Boolean))]), [path, pageId]);
  const [documents, setDocuments] = useState({});
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!ids.length) return undefined;
    let active = true;
    const loadContent = async () => {
      try {
        const query = new URLSearchParams({ ids: ids.join(",") });
        const { documents: nextDocuments } = await requestJson(`/api/site-content?${query}`);
        if (!active) return;
        setDocuments((current) => ({ ...current, ...Object.fromEntries(ids.map((id) => [id, nextDocuments[id] || undefined])) }));
        setErrors((current) => ({ ...current, ...Object.fromEntries(ids.map((id) => [id, ""])) }));
      } catch (error) {
        if (active) setErrors((current) => ({ ...current, ...Object.fromEntries(ids.map((id) => [id, error.message])) }));
      }
    };

    loadContent();
    const interval = window.setInterval(loadContent, 30000);
    return () => {
      active = false;
      window.clearInterval(interval);
    };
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
