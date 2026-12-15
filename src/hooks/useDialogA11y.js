import { useEffect, useRef } from "react";

/**
 * Shared accessibility lifecycle for modal dialogs and drawers:
 * handles Escape key closing, body/html scroll locking, background inert/aria-hidden,
 * optional initial focus, and restoring focus to the triggering element on close.
 */
export function useDialogA11y({
  isOpen,
  onClose,
  lockScroll = true,
  hideMainContent = true,
  initialFocusRef = null,
}) {
  const triggerRef = useRef(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!isOpen || typeof document === "undefined") return;

    triggerRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    if (initialFocusRef?.current) {
      initialFocusRef.current.focus({ preventScroll: true });
    }

    const mainEl = hideMainContent
      ? document.getElementById("main-content")
      : null;
    const prevAriaHidden = mainEl?.getAttribute("aria-hidden") ?? null;
    const prevInert = mainEl?.hasAttribute("inert") ?? false;
    if (mainEl) {
      mainEl.setAttribute("aria-hidden", "true");
      mainEl.setAttribute("inert", "");
    }

    let origBodyOverflow = "";
    let origBodyOverscroll = "";
    let origHtmlOverflow = "";
    let origHtmlOverscroll = "";
    if (lockScroll) {
      origBodyOverflow = document.body.style.overflow;
      origBodyOverscroll = document.body.style.overscrollBehavior;
      origHtmlOverflow = document.documentElement.style.overflow;
      origHtmlOverscroll = document.documentElement.style.overscrollBehavior;
      document.body.style.overflow = "hidden";
      document.body.style.overscrollBehavior = "none";
      document.documentElement.style.overflow = "hidden";
      document.documentElement.style.overscrollBehavior = "none";
    }

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onCloseRef.current?.();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);

      if (mainEl) {
        if (prevAriaHidden === null) mainEl.removeAttribute("aria-hidden");
        else mainEl.setAttribute("aria-hidden", prevAriaHidden);
        if (!prevInert) mainEl.removeAttribute("inert");
      }

      if (lockScroll) {
        document.body.style.overflow = origBodyOverflow;
        document.body.style.overscrollBehavior = origBodyOverscroll;
        document.documentElement.style.overflow = origHtmlOverflow;
        document.documentElement.style.overscrollBehavior = origHtmlOverscroll;
      }

      if (triggerRef.current && document.contains(triggerRef.current)) {
        triggerRef.current.focus({ preventScroll: true });
      }
    };
  }, [isOpen, lockScroll, hideMainContent, initialFocusRef]);
}
