import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FiFileText, FiX, FiDownload, FiExternalLink, FiArrowUpRight } from 'react-icons/fi';

// Phones and tablets do not render a PDF inside an iframe (Chrome on Android
// shows a blank box, iOS shows page 1 only), so there the card opens the file
// in the browser's own viewer instead of the modal.
const INLINE_PDF = '(hover: hover) and (pointer: fine) and (min-width: 768px)';

function fileName(src) {
  return src.split('/').pop();
}

// Document card under Techstack plus a modal that shows the PDF in the
// browser's built-in viewer (page thumbnails, zoom, download, print).
export default function PrdViewer({ doc }) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef(null);
  const openerRef = useRef(null);

  const onOpen = (e) => {
    if (!window.matchMedia(INLINE_PDF).matches) return; // let the link open the PDF
    e.preventDefault();
    setOpen(true);
  };

  useEffect(() => {
    if (!open) return undefined;
    const opener = openerRef.current;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
      opener?.focus();
    };
  }, [open]);

  return (
    <>
      <a
        ref={openerRef}
        href={doc.src}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onOpen}
        className="group/prd flex items-center gap-4 w-full sm:max-w-md rounded-2xl border border-ink/10 bg-white p-3 pr-4 transition-colors hover:border-accent/50"
      >
        <span className="grid place-items-center w-12 h-14 flex-shrink-0 rounded-lg bg-surface border border-ink/10 text-accent">
          <FiFileText size={20} aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-ink text-sm font-medium sm:truncate">{doc.title}</span>
          <span className="block text-gray-500 text-xs mt-1">
            PDF{doc.pages ? ` · ${doc.pages} pages` : ''}
          </span>
        </span>
        <span className="flex items-center gap-1 text-sm text-ink group-hover/prd:text-accent transition-colors flex-shrink-0">
          View
          <FiArrowUpRight
            className="transition-transform group-hover/prd:translate-x-0.5 group-hover/prd:-translate-y-0.5"
            aria-hidden="true"
          />
        </span>
      </a>

      {createPortal(
        <AnimatePresence>
          {open && (
            <motion.div
              key="prd-modal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[200] flex items-center justify-center bg-ink/70 p-4 lg:p-8"
              onClick={() => setOpen(false)}
            >
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={doc.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 16 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col w-full max-w-6xl h-full max-h-[920px] overflow-hidden rounded-2xl bg-white shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center gap-3 px-4 sm:px-5 py-3 border-b border-ink/10">
                  <FiFileText className="text-accent flex-shrink-0" aria-hidden="true" />
                  <p className="text-ink text-sm font-medium truncate flex-1">{doc.title}</p>
                  <a
                    href={doc.src}
                    download={fileName(doc.src)}
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm text-gray-600 hover:text-accent hover:bg-surface transition-colors"
                  >
                    <FiDownload aria-hidden="true" />
                    Download
                  </a>
                  <a
                    href={doc.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm text-gray-600 hover:text-accent hover:bg-surface transition-colors"
                  >
                    <FiExternalLink aria-hidden="true" />
                    New tab
                  </a>
                  <button
                    ref={closeRef}
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close PRD"
                    className="grid place-items-center w-9 h-9 rounded-full text-ink hover:bg-surface hover:text-accent transition-colors"
                  >
                    <FiX size={20} />
                  </button>
                </div>
                <iframe
                  src={`${doc.src}#view=FitH`}
                  title={doc.title}
                  className="flex-1 w-full bg-surface"
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}
