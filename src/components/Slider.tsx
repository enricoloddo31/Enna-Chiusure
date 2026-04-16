import { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export interface Slide {
  src: string;
  alt: string;
  caption?: string;
  type?: 'image' | 'video';
}

interface SliderProps {
  slides: Slide[];
  interval?: number;
  height?: string;
  showArrows?: boolean;
}

export default function Slider({ slides, interval = 3200, height = '540px', showArrows = false }: SliderProps) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const touchStartX = useRef(0);
  const timerRef = useRef<ReturnType<typeof setInterval>>();

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % slides.length);
  }, [slides.length]);

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + slides.length) % slides.length);
  }, [slides.length]);

  const goTo = useCallback((i: number) => {
    setCurrent(i);
  }, []);

  useEffect(() => {
    if (!paused && !lightboxOpen) {
      timerRef.current = setInterval(next, interval);
    }
    return () => clearInterval(timerRef.current);
  }, [paused, next, interval, lightboxOpen]);

  const restartTimer = () => {
    clearInterval(timerRef.current);
    if (!paused && !lightboxOpen) timerRef.current = setInterval(next, interval);
  };

  const openLightbox = (index: number) => {
    setCurrent(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const goPrevLightbox = () => {
    setCurrent((c) => (c - 1 + slides.length) % slides.length);
  };

  const goNextLightbox = () => {
    setCurrent((c) => (c + 1) % slides.length);
  };

  return (
    <>
      <div className="relative overflow-hidden bg-primary-dark group">
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${current * 100}%)` }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={(e) => { touchStartX.current = e.changedTouches[0].screenX; }}
          onTouchEnd={(e) => {
            const diff = touchStartX.current - e.changedTouches[0].screenX;
            if (Math.abs(diff) > 40) {
              diff > 0 ? next() : prev();
              restartTimer();
            }
          }}
        >
          {slides.map((slide, index) => (
            <div 
              key={slide.src} 
              className="min-w-full relative flex-shrink-0 flex items-center justify-center cursor-zoom-in" 
              style={{ height }}
              onClick={() => openLightbox(index)}
            >
              {slide.type === 'video' ? (
                <video
                  src={slide.src}
                  controls
                  className="max-w-full max-h-full object-contain"
                  onClick={(e) => e.stopPropagation()}
                />
              ) : (
                <img
                  src={slide.src}
                  alt={slide.alt}
                  className="max-w-full max-h-full object-contain"
                />
              )}
            </div>
          ))}
        </div>

        {showArrows && (
          <>
            <button
              onClick={() => { prev(); restartTimer(); }}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-primary/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow hover:bg-primary"
              aria-label="Precedente"
            >
              <ChevronLeft size={20} className="text-primary-dark" />
            </button>
            <button
              onClick={() => { next(); restartTimer(); }}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-primary/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow hover:bg-primary"
              aria-label="Successivo"
            >
              <ChevronRight size={20} className="text-primary-dark" />
            </button>
          </>
        )}

        <div className="absolute bottom-0 left-0 right-0 flex justify-center gap-2 py-4 bg-gradient-to-t from-primary-dark/60 to-transparent">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => { goTo(i); restartTimer(); }}
              aria-label={`Vai alla slide ${i + 1}`}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-200 ${
                i === current ? 'bg-primary scale-110' : 'bg-primary/40'
              }`}
            />
          ))}
        </div>
      </div>

      {lightboxOpen && (
        <div 
          className="fixed inset-0 z-50 bg-primary-dark/95 flex items-center justify-center"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-primary hover:text-white transition-colors z-10"
            aria-label="Chiudi"
          >
            <X size={32} />
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); goPrevLightbox(); }}
            className="absolute left-4 text-primary hover:text-white transition-colors text-4xl font-bold px-4"
            aria-label="Precedente"
          >
            ‹
          </button>

          <div 
            className="max-w-6xl max-h-[85vh] w-full mx-4 flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {slides[current].type === 'video' ? (
              <video
                src={slides[current].src}
                controls
                autoPlay
                className="max-w-full max-h-[80vh] object-contain"
              />
            ) : (
              <img
                src={slides[current].src}
                alt={slides[current].alt}
                className="max-w-full max-h-[80vh] object-contain"
              />
            )}
          </div>

          <button
            onClick={(e) => { e.stopPropagation(); goNextLightbox(); }}
            className="absolute right-4 text-primary hover:text-white transition-colors text-4xl font-bold px-4"
            aria-label="Successivo"
          >
            ›
          </button>

          <div className="absolute bottom-4 flex gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={(e) => { e.stopPropagation(); setCurrent(i); }}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  i === current ? 'bg-primary scale-125' : 'bg-primary/40'
                }`}
                aria-label={`Vai all'immagine ${i + 1}`}
              />
            ))}
          </div>
        </div>
      )}
    </>
  );
}