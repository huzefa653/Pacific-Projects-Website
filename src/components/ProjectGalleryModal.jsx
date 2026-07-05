import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

export default function ProjectGalleryModal({
  isOpen,
  onClose,
  images = [],
  currentIndex,
  setCurrentIndex,
  title,
}) {
  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }

      if (images.length <= 1) return;

      if (e.key === "ArrowLeft") {
        previousImage();
      }

      if (e.key === "ArrowRight") {
        nextImage();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, images]);

  const previousImage = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  const nextImage = () => {
    setCurrentIndex((prev) =>
      prev === images.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[9999]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Background */}

          <div
            className="absolute inset-0 bg-black/95 backdrop-blur-md"
            onClick={onClose}
          />

          {/* Close Button */}

          <button
            onClick={onClose}
            className="absolute top-5 right-5 sm:top-8 sm:right-8 z-50 w-12 h-12 rounded-full bg-[#D4AF37] text-black hover:scale-110 transition"
          >
            <X className="mx-auto" size={24} />
          </button>

          {/* Previous */}

          {images.length > 1 && (
            <button
              onClick={previousImage}
              className="absolute left-3 sm:left-8 top-1/2 -translate-y-1/2 z-50 w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-[#D4AF37] bg-black/70 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition"
            >
              <ChevronLeft className="mx-auto" size={28} />
            </button>
          )}

          {/* Next */}

          {images.length > 1 && (
            <button
              onClick={nextImage}
              className="absolute right-3 sm:right-8 top-1/2 -translate-y-1/2 z-50 w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-[#D4AF37] bg-black/70 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition"
            >
              <ChevronRight className="mx-auto" size={28} />
            </button>
          )}

          {/* Content */}

          <div className="relative z-20 flex items-center justify-center min-h-screen px-4 sm:px-8 py-10">

            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="w-full max-w-6xl"
            >

              <h2
                className="text-center text-2xl sm:text-4xl lg:text-5xl font-bold text-white mb-8"
                style={{ fontFamily: "Montserrat" }}
              >
                {title}
              </h2>

              <div className="overflow-hidden rounded-3xl border border-[#D4AF37]/30 bg-[#111111] shadow-2xl">

                {images.length > 0 ? (
                  <motion.img
                    key={currentIndex}
                    src={images[currentIndex]}
                    alt={title}
                    className="w-full h-[260px] sm:h-[420px] lg:h-[70vh] object-contain"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.35 }}
                  />
                ) : (
                  <div className="h-[400px] flex items-center justify-center text-gray-400 text-xl">
                    Gallery Coming Soon
                  </div>
                )}

              </div>

              {/* Counter */}

              <p className="text-center mt-5 text-[#D4AF37] text-lg">
                {images.length > 0
                  ? `${currentIndex + 1} / ${images.length}`
                  : "0 / 0"}
              </p>

              {/* Thumbnails */}

              {images.length > 1 && (
                <div className="mt-8 flex justify-center gap-3 overflow-x-auto pb-2">

                  {images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentIndex(index)}
                      className={`rounded-xl overflow-hidden border-2 transition flex-shrink-0 ${
                        currentIndex === index
                          ? "border-[#D4AF37]"
                          : "border-transparent"
                      }`}
                    >
                      <img
                        src={image}
                        alt={`Thumbnail ${index + 1}`}
                        className="w-20 h-20 object-cover"
                      />
                    </button>
                  ))}

                </div>
              )}

            </motion.div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}