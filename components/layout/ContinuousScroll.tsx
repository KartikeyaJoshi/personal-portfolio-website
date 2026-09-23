"use client";

import * as React from "react";
import { sectionIds } from "@/data/navigation";

type ScrollApi = {
  scrollToSection: (id: string, behavior?: ScrollBehavior) => void;
  getIndex: () => number;
  goNext: () => void;
  goPrev: () => void;
};

const ContinuousScrollContext = React.createContext<ScrollApi | null>(null);

/** Prevents hash↔scroll feedback while a programmatic jump is running. */
let scrollLockUntil = 0;

export function useContinuousScroll() {
  const ctx = React.useContext(ContinuousScrollContext);
  if (!ctx) {
    throw new Error("useContinuousScroll must be used within ContinuousScroll");
  }
  return ctx;
}

function sectionOffset(root: HTMLElement, el: HTMLElement) {
  const rootRect = root.getBoundingClientRect();
  const elRect = el.getBoundingClientRect();
  return elRect.top - rootRect.top + root.scrollTop;
}

/** Resolve which section is active from scroll position. */
export function getActiveSectionId(root: HTMLElement | null = null) {
  const scrollRoot =
    root ?? (document.getElementById("continuous-scroll") as HTMLElement | null);
  if (!scrollRoot) return sectionIds[0];

  const marker = scrollRoot.scrollTop + scrollRoot.clientHeight * 0.28;
  let current = sectionIds[0];

  for (const id of sectionIds) {
    const el = document.getElementById(id);
    if (!el) continue;
    if (sectionOffset(scrollRoot, el) <= marker + 2) current = id;
  }

  return current;
}

/** Scroll the continuous page to a section by id (works from navbar outside the provider). */
export function scrollToSectionId(
  id: string,
  behavior: ScrollBehavior = "smooth"
) {
  const root = document.getElementById("continuous-scroll");
  const el = document.getElementById(id);
  if (!root || !el) return;

  const top = sectionOffset(root, el);
  scrollLockUntil = Date.now() + (behavior === "smooth" ? 900 : 100);
  window.history.replaceState(null, "", `#${id}`);
  root.scrollTo({ top, behavior });
}

export function ContinuousScroll({
  children,
  footer,
}: {
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const activeIdRef = React.useRef(sectionIds[0]);
  const appliedInitialHash = React.useRef(false);

  const getIndex = React.useCallback(() => {
    const id = getActiveSectionId(ref.current);
    activeIdRef.current = id;
    const idx = sectionIds.indexOf(id);
    return idx >= 0 ? idx : 0;
  }, []);

  const scrollToSection = React.useCallback(
    (id: string, behavior: ScrollBehavior = "smooth") => {
      scrollToSectionId(id, behavior);
      activeIdRef.current = id;
    },
    []
  );

  const goNext = React.useCallback(() => {
    const i = getIndex();
    if (i < sectionIds.length - 1) scrollToSection(sectionIds[i + 1]);
  }, [getIndex, scrollToSection]);

  const goPrev = React.useCallback(() => {
    const i = getIndex();
    if (i > 0) scrollToSection(sectionIds[i - 1]);
  }, [getIndex, scrollToSection]);

  React.useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const syncHash = () => {
      if (Date.now() < scrollLockUntil) return;
      const id = getActiveSectionId(root);
      activeIdRef.current = id;
      if (window.location.hash !== `#${id}`) {
        window.history.replaceState(null, "", `#${id}`);
      }
    };

    root.addEventListener("scroll", syncHash, { passive: true });
    return () => root.removeEventListener("scroll", syncHash);
  }, []);

  React.useEffect(() => {
    const applyHash = (behavior: ScrollBehavior) => {
      const hash = window.location.hash.replace("#", "");
      if (hash && sectionIds.includes(hash)) {
        scrollToSection(hash, behavior);
      }
    };

    // Only jump once on first mount if a hash is present
    if (!appliedInitialHash.current) {
      appliedInitialHash.current = true;
      requestAnimationFrame(() => applyHash("auto"));
    }

    const onHash = () => {
      // Ignore programmatic replaceState-driven updates during lock
      if (Date.now() < scrollLockUntil) return;
      applyHash("smooth");
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [scrollToSection]);

  const api = React.useMemo<ScrollApi>(
    () => ({ scrollToSection, getIndex, goNext, goPrev }),
    [scrollToSection, getIndex, goNext, goPrev]
  );

  return (
    <ContinuousScrollContext.Provider value={api}>
      <div className="flex min-h-0 flex-1 flex-col">
        <div
          ref={ref}
          id="continuous-scroll"
          className="min-h-0 w-full flex-1 overflow-y-auto overscroll-y-contain"
          style={{ scrollbarGutter: "stable" }}
        >
          {children}
        </div>
        {footer}
      </div>
    </ContinuousScrollContext.Provider>
  );
}

export function useActiveSection() {
  const [active, setActive] = React.useState(sectionIds[0]);

  React.useEffect(() => {
    const root = document.getElementById("continuous-scroll");
    if (!root) return;

    const sync = () => {
      if (Date.now() < scrollLockUntil) {
        const hash = window.location.hash.replace("#", "");
        if (hash && sectionIds.includes(hash)) {
          setActive(hash);
          return;
        }
      }
      setActive(getActiveSectionId(root));
    };

    sync();
    root.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("hashchange", sync);
    return () => {
      root.removeEventListener("scroll", sync);
      window.removeEventListener("hashchange", sync);
    };
  }, []);

  return active;
}
