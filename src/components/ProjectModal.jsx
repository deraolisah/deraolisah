// src/components/ProjectModal.jsx
import { useState, useEffect, useCallback } from "react";
import { ArrowUpRight, X, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import loadingImg from "../assets/loading.gif";

// ── Media thumbnail ───────────────────────────────────────────
const MediaThumb = ({ item, onClick }) => {
  const [loaded, setLoaded] = useState(false);

  if (item.type === "video") {
    return (
      <video
        className="w-full aspect-video object-cover cursor-pointer"
        autoPlay loop muted playsInline
        poster={loadingImg}
        onClick={() => onClick(item)}
      >
        <source src={item.url} type="video/mp4" />
      </video>
    );
  }

  return (
    <div className="relative w-full aspect-video cursor-pointer overflow-hidden" onClick={() => onClick(item)}>
      {!loaded && <img src={loadingImg} alt="" className="absolute inset-0 w-full h-full object-cover" />}
      <img
        src={item.url}
        alt={item.alt || ""}
        loading="lazy"
        draggable="false"
        onLoad={() => setLoaded(true)}
        className={`w-full h-full object-cover object-top transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
};

// ── Lightbox ──────────────────────────────────────────────────
const Lightbox = ({ items, index, onClose, onNext, onPrev }) => {
  const current = items[index];

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, onNext, onPrev]);

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[300] bg-black/95 backdrop-blur-lg flex items-center justify-center"
      onClick={onClose}
    >
      <button
        onClick={(e) => { e.stopPropagation(); onClose(); }}
        className="absolute top-4 right-4 z-10 p-2.5 bg-white/10 hover:bg-white/20 rounded-full transition"
        aria-label="Close"
      >
        <X size={22} className="text-white" />
      </button>

      {items.length > 1 && (
        <>
          <button
            onClick={(e) => { e.stopPropagation(); onPrev(); }}
            className="absolute left-4 z-10 p-2.5 bg-white/10 hover:bg-white/20 rounded-full transition"
            aria-label="Previous"
          >
            <ChevronLeft size={26} className="text-white" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onNext(); }}
            className="absolute right-4 z-10 p-2.5 bg-white/10 hover:bg-white/20 rounded-full transition"
            aria-label="Next"
          >
            <ChevronRight size={26} className="text-white" />
          </button>
        </>
      )}

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-black/50 text-white text-xs">
        {index + 1} / {items.length}
      </div>

      <div className="max-w-[90vw] max-h-[90vh] flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
        {current.type === "img" ? (
          <motion.img
            key={index}
            initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", damping: 20 }}
            src={current.url} alt={current.alt || ""}
            className="max-w-[90vw] max-h-[90vh] object-contain"
          />
        ) : (
          <motion.video
            key={index}
            initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", damping: 20 }}
            className="max-w-[90vw] max-h-[90vh] object-contain"
            controls autoPlay playsInline
          >
            <source src={current.url} type="video/mp4" />
          </motion.video>
        )}
      </div>
    </motion.div>
  );
};

// ── Case study section ────────────────────────────────────────
const CaseStudy = ({ cs }) => {
  if (!cs) return null;

  return (
    <section className="mt-16 space-y-14">

      {/* Challenge + Solution */}
      <div className="grid md:grid-cols-2 gap-10 md:gap-14">
        {cs.challenge && (
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary mb-3">
              Challenge
            </p>
            <p className="text-base leading-relaxed text-dark/80 whitespace-pre-line">
              {cs.challenge}
            </p>
          </div>
        )}
        {cs.solution && (
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary mb-3">
              Solution
            </p>
            <p className="text-base leading-relaxed text-dark/80 whitespace-pre-line">
              {cs.solution}
            </p>
          </div>
        )}
      </div>

      {/* Preview placeholder if provided */}
      {cs.preview && (
        <div className="border-y border-dark/10 py-10">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-dark/50 mb-4">
            Preview
          </p>
          <p className="text-2xl md:text-4xl font-black tracking-tight uppercase">
            {cs.preview}
          </p>
        </div>
      )}

      {/* Development Process */}
      {cs.process?.length > 0 && (
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary mb-2">
            Development Process
          </p>
          <h3 className="text-2xl md:text-3xl font-black tracking-tight uppercase mb-8">
            How it was built
          </h3>

          <ol className="divide-y divide-dark/10 border-y border-dark/10">
            {cs.process.map((step, i) => (
              <li key={i} className="grid grid-cols-1 md:grid-cols-12 gap-4 py-6">
                <div className="md:col-span-1 text-2xl font-black text-dark/20">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="md:col-span-7">
                  <h4 className="text-base font-bold mb-1.5">{step.title}</h4>
                  <p className="text-sm leading-relaxed text-dark/70">
                    {step.detail}
                  </p>
                </div>
                <div className="md:col-span-4 md:text-right">
                  <span className="inline-block text-xs font-semibold uppercase tracking-wider px-2.5 py-1 bg-gray-200 rounded-full">
                    {step.duration}
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* Key Results */}
      {cs.results?.length > 0 && (
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary mb-2">
            Key Results
          </p>
          <h3 className="text-2xl md:text-3xl font-black tracking-tight uppercase mb-8">
            What it delivered
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {cs.results.map((r, i) => (
              <div
                key={i}
                className="border border-dark/10 p-5 bg-gray-50 flex flex-col justify-between min-h-[120px]"
              >
                <p className="text-2xl md:text-3xl font-black tracking-tight leading-none">
                  {r.metric}
                </p>
                <p className="text-xs leading-snug text-dark/60 mt-3">
                  {r.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

// ── Main modal ────────────────────────────────────────────────
const ProjectModal = ({ modalOpened, project, setModalOpened }) => {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const media = project?.media || [];
  const closeModal = useCallback(() => setModalOpened(false), [setModalOpened]);

  useEffect(() => {
    if (!modalOpened) return;

    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e) => {
      if (e.key === "Escape" && lightboxIndex === null) closeModal();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [modalOpened, lightboxIndex, closeModal]);

  const handleNext = useCallback(() => {
    if (!media.length) return;
    setLightboxIndex((i) => (i + 1) % media.length);
  }, [media.length]);

  const handlePrev = useCallback(() => {
    if (!media.length) return;
    setLightboxIndex((i) => (i - 1 + media.length) % media.length);
  }, [media.length]);

  if (!project) return null;

  const cs = project.caseStudy;

  return (
    <>
      <AnimatePresence>
        {modalOpened && (
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-light"
            role="dialog" aria-modal="true" aria-labelledby="project-title"
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }}
              transition={{ type: "spring", damping: 28, stiffness: 320 }}
              className="h-full overflow-y-auto overscroll-contain"
            >
              <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">

                {/* Sticky header */}
                <header className="sticky top-0 z-10 bg-light/95 backdrop-blur-sm -mx-4 sm:-mx-6 px-4 sm:px-6 py-4 flex items-center justify-between gap-4 border-b border-dark/10">
                  <h2 id="project-title" className="text-base sm:text-lg font-bold uppercase tracking-tight truncate">
                    {project.name}
                  </h2>
                  <button
                    type="button"
                    onClick={closeModal}
                    className="shrink-0 p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition"
                    aria-label="Close"
                  >
                    <X size={18} />
                  </button>
                </header>

                {/* Big title */}
                <h1 className="text-4xl sm:text-6xl md:text-7xl font-black leading-[0.95] tracking-tighter uppercase mt-6 mb-6">
                  {project.name}
                </h1>

                {/* Description + meta */}
                <div className="grid md:grid-cols-2 gap-8 md:gap-12 mb-10">
                  <div>
                    {project.description && (
                      <p className="whitespace-pre-line text-base leading-relaxed text-dark/80">
                        {project.description}
                      </p>
                    )}
                    {project.link && (
                      <Link
                        to={project.link} target="_blank" rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1.5 mt-5 px-4 py-2.5 bg-primary text-light text-sm font-medium hover:gap-2.5 transition-all"
                      >
                        Live Preview
                        <ArrowUpRight size={15} className="transition-transform group-hover:rotate-45" />
                      </Link>
                    )}
                  </div>

                  <dl className="space-y-3 text-sm border-t md:border-t-0 md:border-l border-dark/10 pt-6 md:pt-0 md:pl-8">
                    {project.role && <MetaRow label="Role" value={project.role} />}
                    <MetaRow label="Type" value={`${project.category} Project`} />
                    <MetaRow label="Date" value={project.year} />
                    {project.stack?.filter(Boolean).length > 0 && (
                      <div>
                        <dt className="text-[11px] font-semibold uppercase tracking-wider text-dark/50 mb-2">Stack</dt>
                        <dd className="flex flex-wrap gap-1.5">
                          {project.stack.filter(Boolean).map((s) => (
                            <span key={s} className="text-xs bg-gray-200 px-2.5 py-1 rounded-full">{s}</span>
                          ))}
                        </dd>
                      </div>
                    )}
                  </dl>
                </div>

                {/* Media grid */}
                {media.length > 0 && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {media.map((item, i) => (
                      <motion.button
                        key={i}
                        type="button"
                        onClick={() => setLightboxIndex(i)}
                        whileHover={{ scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 400, damping: 25 }}
                        className="overflow-hidden bg-gray-200 border border-gray-300 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      >
                        <MediaThumb item={item} onClick={() => {}} />
                      </motion.button>
                    ))}
                  </div>
                )}

                {/* Case study */}
                <CaseStudy cs={cs} />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            items={media}
            index={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
            onNext={handleNext}
            onPrev={handlePrev}
          />
        )}
      </AnimatePresence>
    </>
  );
};

// ── Meta row helper ───────────────────────────────────────────
const MetaRow = ({ label, value }) => (
  <div>
    <dt className="text-[11px] font-semibold uppercase tracking-wider text-dark/50 mb-1">
      {label}
    </dt>
    <dd className="text-sm font-medium">{value}</dd>
  </div>
);

export default ProjectModal;