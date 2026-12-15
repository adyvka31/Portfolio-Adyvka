import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Image from "../Image/Image";
import { XIcon, ChevronLeftIcon, ChevronRightIcon } from "../Icons/Icons";
import { useDialogA11y } from "../../hooks/useDialogA11y";
import styles from "./Lightbox.module.css";

export default function Lightbox({
  items = [],
  activeIndex = null,
  onClose,
  onNavigate,
}) {
  const closeBtnRef = useRef(null);
  const isOpen = activeIndex !== null && Boolean(items[activeIndex]);

  useDialogA11y({
    isOpen,
    onClose,
    initialFocusRef: closeBtnRef,
  });

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft") {
        onNavigate((prev) => (prev > 0 ? prev - 1 : items.length - 1));
      }
      if (e.key === "ArrowRight") {
        onNavigate((prev) => (prev < items.length - 1 ? prev + 1 : 0));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, items.length, onNavigate]);

  if (!isOpen || typeof document === "undefined") return null;

  const current = items[activeIndex];

  return createPortal(
    <div
      className={styles.lightbox}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Photo Preview"
    >
      <div
        className={styles.lightboxContent}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.lightboxHeader}>
          <div className={styles.lightboxMeta}>
            <span className={styles.lightboxTag}>
              {current.tag || "Field Record"}
            </span>
            <span className={styles.lightboxCounter}>
              {activeIndex + 1} / {items.length}
            </span>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className={styles.lightboxClose}
            onClick={onClose}
            aria-label="Close image preview"
          >
            <XIcon size={18} />
          </button>
        </div>

        <div className={styles.lightboxMedia}>
          <Image
            src={current.src || current.image}
            alt={
              current.title
                ? `${current.title} · High Resolution Documentation Preview`
                : current.caption || "High Resolution Engineering Documentation Preview"
            }
            className={styles.lightboxImage}
            priority={true}
          />

          {items.length > 1 && (
            <>
              <button
                className={`${styles.lightboxNav} ${styles.lightboxNavPrev}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate((prev) =>
                    prev > 0 ? prev - 1 : items.length - 1
                  );
                }}
                aria-label="Previous photo"
              >
                <ChevronLeftIcon size={20} />
              </button>
              <button
                className={`${styles.lightboxNav} ${styles.lightboxNavNext}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate((prev) =>
                    prev < items.length - 1 ? prev + 1 : 0
                  );
                }}
                aria-label="Next photo"
              >
                <ChevronRightIcon size={20} />
              </button>
            </>
          )}
        </div>

        {(current.title || current.desc) && (
          <div className={styles.lightboxFooter}>
            {current.title && (
              <h4 className={styles.lightboxTitle}>{current.title}</h4>
            )}
            {current.desc && (
              <p className={styles.lightboxDesc}>{current.desc}</p>
            )}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
