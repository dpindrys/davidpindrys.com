"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";

import { ZOOM_MODAL_MEDIA_CLASSNAME } from "./zoomModalMediaClassName";

export type ZoomLightboxItem = {
  id: string;
  /** Figures with the same group arrow together; different groups stay separate. */
  group: string;
  kind: "image" | "video";
  src: string;
  alt: string;
  videoType?: string;
};

type StoredItem = ZoomLightboxItem & {
  node: HTMLElement | null;
};

type ZoomLightboxApi = {
  register: (item: ZoomLightboxItem) => void;
  unregister: (id: string) => void;
  setNode: (id: string, node: HTMLElement | null) => void;
  open: (id: string) => void;
};

const ZoomLightboxApiContext = createContext<ZoomLightboxApi | null>(null);
const ZoomLightboxOpenContext = createContext(false);
const ZoomLightboxGroupContext = createContext<string | null>(null);

/**
 * Scopes descendant zoomable figures into one arrow-key sequence.
 * Place around a section (research, architecture, design, …).
 */
export function ZoomLightboxGroup({
  id,
  children,
}: {
  id: string;
  children: ReactNode;
}) {
  return (
    <ZoomLightboxGroupContext.Provider value={id}>
      {children}
    </ZoomLightboxGroupContext.Provider>
  );
}

const navButtonClass =
  "absolute top-1/2 z-[101] -translate-y-1/2 rounded-lg bg-white/10 px-3 py-4 font-sans text-white hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60";

function sortByDocumentOrder(items: StoredItem[]): StoredItem[] {
  return [...items].sort((a, b) => {
    if (!a.node || !b.node) {
      if (a.node === b.node) return 0;
      return a.node ? -1 : 1;
    }
    const position = a.node.compareDocumentPosition(b.node);
    if (position & Node.DOCUMENT_POSITION_FOLLOWING) return -1;
    if (position & Node.DOCUMENT_POSITION_PRECEDING) return 1;
    return 0;
  });
}

/**
 * Case-study-wide zoom lightbox. Registered figures open one shared modal;
 * left/right arrows move through figures in the same {@link ZoomLightboxGroup}.
 */
export function ZoomLightboxProvider({ children }: { children: ReactNode }) {
  const itemsRef = useRef(new Map<string, StoredItem>());
  const pendingNodesRef = useRef(new Map<string, HTMLElement | null>());
  const [openId, setOpenId] = useState<string | null>(null);
  const [active, setActive] = useState<{
    item: ZoomLightboxItem;
    index: number;
    count: number;
  } | null>(null);
  const modalVideoRef = useRef<HTMLVideoElement>(null);

  const getOrderedInGroup = useCallback((group: string) => {
    return sortByDocumentOrder(
      [...itemsRef.current.values()].filter(
        (entry) => entry.src && entry.group === group,
      ),
    );
  }, []);

  const syncActive = useCallback(
    (id: string | null) => {
      if (!id) {
        setActive(null);
        return;
      }
      const current = itemsRef.current.get(id);
      if (!current?.src) {
        setActive(null);
        setOpenId(null);
        return;
      }
      const ordered = getOrderedInGroup(current.group);
      const index = ordered.findIndex((entry) => entry.id === id);
      if (index < 0) {
        setActive(null);
        setOpenId(null);
        return;
      }
      const item = ordered[index];
      setActive({
        item: {
          id: item.id,
          group: item.group,
          kind: item.kind,
          src: item.src,
          alt: item.alt,
          videoType: item.videoType,
        },
        index,
        count: ordered.length,
      });
    },
    [getOrderedInGroup],
  );

  const register = useCallback((item: ZoomLightboxItem) => {
    const existing = itemsRef.current.get(item.id);
    const pendingNode = pendingNodesRef.current.get(item.id);
    itemsRef.current.set(item.id, {
      ...item,
      node: existing?.node ?? pendingNode ?? null,
    });
    pendingNodesRef.current.delete(item.id);
  }, []);

  const unregister = useCallback((id: string) => {
    itemsRef.current.delete(id);
    pendingNodesRef.current.delete(id);
    setOpenId((current) => (current === id ? null : current));
  }, []);

  const setNode = useCallback((id: string, node: HTMLElement | null) => {
    const existing = itemsRef.current.get(id);
    if (existing) {
      existing.node = node;
      return;
    }
    pendingNodesRef.current.set(id, node);
  }, []);

  const open = useCallback((id: string) => {
    setOpenId(id);
  }, []);

  const close = useCallback(() => setOpenId(null), []);

  const goNext = useCallback(() => {
    setOpenId((current) => {
      if (!current) return current;
      const entry = itemsRef.current.get(current);
      if (!entry) return current;
      const ordered = getOrderedInGroup(entry.group);
      if (ordered.length < 2) return current;
      const index = ordered.findIndex((item) => item.id === current);
      if (index < 0) return current;
      return ordered[(index + 1) % ordered.length].id;
    });
  }, [getOrderedInGroup]);

  const goPrev = useCallback(() => {
    setOpenId((current) => {
      if (!current) return current;
      const entry = itemsRef.current.get(current);
      if (!entry) return current;
      const ordered = getOrderedInGroup(entry.group);
      if (ordered.length < 2) return current;
      const index = ordered.findIndex((item) => item.id === current);
      if (index < 0) return current;
      return ordered[(index - 1 + ordered.length) % ordered.length].id;
    });
  }, [getOrderedInGroup]);

  useEffect(() => {
    syncActive(openId);
  }, [openId, syncActive]);

  useEffect(() => {
    if (!openId) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openId, close, goNext, goPrev]);

  useEffect(() => {
    if (openId) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [openId]);

  useLayoutEffect(() => {
    if (!active || active.item.kind !== "video") return;
    const video = modalVideoRef.current;
    if (!video) return;
    void video.play().catch(() => {});
  }, [active]);

  // Stable API — must not change when the lightbox opens, or every figure
  // re-registers and unregister() clears the open id.
  const api = useMemo<ZoomLightboxApi>(
    () => ({
      register,
      unregister,
      setNode,
      open,
    }),
    [register, unregister, setNode, open],
  );

  const isOpen = openId !== null;

  const dialog =
    active && typeof document !== "undefined"
      ? createPortal(
          <div
            className="fixed inset-0 z-[100] flex min-w-0 cursor-zoom-out items-center justify-center overflow-x-hidden bg-black/80 p-3 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={`Enlarged figure. ${active.index + 1} of ${active.count}. Use left and right arrow keys to switch. Press Escape to close.`}
            onClick={close}
          >
            <button
              type="button"
              className="absolute right-3 top-3 z-[101] rounded-lg bg-white/15 px-4 py-2 font-sans text-sm font-medium text-white hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 sm:right-6 sm:top-6"
              onClick={(event) => {
                event.stopPropagation();
                close();
              }}
            >
              Close
            </button>

            {active.count > 1 ? (
              <>
                <button
                  type="button"
                  className={`${navButtonClass} left-2 sm:left-6`}
                  aria-label="Previous figure"
                  onClick={(event) => {
                    event.stopPropagation();
                    goPrev();
                  }}
                >
                  ←
                </button>
                <button
                  type="button"
                  className={`${navButtonClass} right-2 sm:right-6`}
                  aria-label="Next figure"
                  onClick={(event) => {
                    event.stopPropagation();
                    goNext();
                  }}
                >
                  →
                </button>
                <p className="pointer-events-none absolute bottom-3 left-1/2 z-[101] -translate-x-1/2 rounded-md bg-black/50 px-3 py-1.5 font-sans text-[13px] font-medium text-white sm:bottom-6">
                  {active.index + 1} / {active.count}
                </p>
              </>
            ) : null}

            {active.item.kind === "image" ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={active.item.id}
                src={active.item.src}
                alt={active.item.alt}
                className={`${ZOOM_MODAL_MEDIA_CLASSNAME} cursor-zoom-out`}
              />
            ) : (
              <video
                key={active.item.id}
                ref={modalVideoRef}
                className={`${ZOOM_MODAL_MEDIA_CLASSNAME} cursor-default rounded-md`}
                muted
                autoPlay
                loop
                playsInline
                controls
                preload="metadata"
                aria-label={active.item.alt}
                onClick={(event) => event.stopPropagation()}
              >
                <source
                  src={active.item.src}
                  type={active.item.videoType ?? "video/mp4"}
                />
              </video>
            )}
          </div>,
          document.body,
        )
      : null;

  return (
    <ZoomLightboxApiContext.Provider value={api}>
      <ZoomLightboxOpenContext.Provider value={isOpen}>
        {children}
        {dialog}
      </ZoomLightboxOpenContext.Provider>
    </ZoomLightboxApiContext.Provider>
  );
}

/** Whether the shared lightbox is currently open (false outside a provider). */
export function useZoomLightboxOpen() {
  return useContext(ZoomLightboxOpenContext);
}

/** Nearest section/pair group id, or null when ungrouped. */
export function useZoomLightboxGroupId() {
  return useContext(ZoomLightboxGroupContext);
}

/**
 * Registers a zoomable figure with the nearest {@link ZoomLightboxProvider}.
 * Falls back to local-modal behavior when no provider is present.
 * Uses the nearest {@link ZoomLightboxGroup} id, or a solo group per figure.
 */
export function useZoomLightboxItem(
  item: Omit<ZoomLightboxItem, "id" | "group"> & {
    id?: string;
    group?: string;
  },
) {
  const api = useContext(ZoomLightboxApiContext);
  const isGalleryOpen = useContext(ZoomLightboxOpenContext);
  const groupFromContext = useContext(ZoomLightboxGroupContext);
  const reactId = useId();
  const id = item.id ?? `${reactId}:${item.src}`;
  // Ungrouped figures stay solo so they do not join an accidental page-wide sequence.
  const group = item.group ?? groupFromContext ?? id;

  useEffect(() => {
    if (!api) return;
    api.register({
      id,
      group,
      kind: item.kind,
      src: item.src,
      alt: item.alt,
      videoType: item.videoType,
    });
    return () => api.unregister(id);
  }, [api, id, group, item.kind, item.src, item.alt, item.videoType]);

  const setNode = useCallback(
    (node: HTMLElement | null) => {
      api?.setNode(id, node);
    },
    [api, id],
  );

  const open = useCallback(() => {
    api?.open(id);
  }, [api, id]);

  return {
    enabled: api !== null,
    isGalleryOpen,
    open,
    setNode,
  };
}
