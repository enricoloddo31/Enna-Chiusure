import { useState } from 'react';
import { X } from 'lucide-react';
export interface Slide {
  src: string;
  alt: string;
  caption?: string;
  type?: 'image' | 'video';
}

interface GalleryProps {
  slides: Slide[];
  columns?: 2 | 3 | 4;
}

export default function Gallery({ slides, columns = 3 }: GalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const images = slides.filter(s => s.type !== 'video');
  const videos = slides.filter(s => s.type === 'video');

  const openLightbox = (index: number) => setSelectedIndex(index);
  const closeLightbox = () => setSelectedIndex(null);

  const goPrev = () => {
    if (selectedIndex !== null) {
      setSelectedIndex(selectedIndex === 0 ? images.length - 1 : selectedIndex - 1);
    }
  };

  const goNext = () => {
    if (selectedIndex !== null) {
      setSelectedIndex(selectedIndex === images.length - 1 ? 0 : selectedIndex + 1);
    }
  };

  return (
    <>
      <div 
        className="grid gap-4"
        style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
      >
        {images.map((slide, index) => (
          <div
            key={slide.src}
            className="relative aspect-video overflow-hidden rounded-xl cursor-pointer group"
            onClick={() => openLightbox(index)}
          >
            {slide.type === 'video' ? (
              <video
                src={slide.src}
                className="w-full h-full object-cover"
              />
            ) : (
              <img
                src={slide.src}
                alt={slide.alt}
                className="w-full h-full object-contain bg-primary-dark/50"
              />
            )}
            <div className="absolute inset-0 bg-primary-dark/0 group-hover:bg-primary-dark/30 transition-colors flex items-center justify-center">
              <span className="text-primary opacity-0 group-hover:opacity-100 transition-opacity font-medium">
                {slide.caption}
              </span>
            </div>
          </div>
        ))}
      </div>

      {videos.length > 0 && (
        <div className="mt-6">
          <p className="text-primary/60 text-sm mb-3">Video:</p>
          <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${Math.min(videos.length, 3)}, 1fr)` }}>
            {videos.map((slide) => (
              <video
                key={slide.src}
                src={slide.src}
                controls
                className="w-full rounded-xl bg-primary-dark/50"
              />
            ))}
          </div>
        </div>
      )}

      {selectedIndex !== null && (
        <div 
          className="fixed inset-0 z-50 bg-primary-dark/95 flex items-center justify-center"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-primary hover:text-white transition-colors"
            aria-label="Chiudi"
          >
            <X size={32} />
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); goPrev(); }}
            className="absolute left-4 text-primary hover:text-white transition-colors text-4xl font-bold px-4"
            aria-label="Precedente"
          >
            ‹
          </button>

          <div 
            className="max-w-5xl max-h-[85vh] w-full mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={images[selectedIndex].src}
              alt={images[selectedIndex].alt}
              className="max-w-full max-h-[80vh] mx-auto object-contain"
            />
            {images[selectedIndex].caption && (
              <p className="text-primary text-center mt-4 text-lg">
                {images[selectedIndex].caption}
              </p>
            )}
          </div>

          <button
            onClick={(e) => { e.stopPropagation(); goNext(); }}
            className="absolute right-4 text-primary hover:text-white transition-colors text-4xl font-bold px-4"
            aria-label="Successivo"
          >
            ›
          </button>

          <div className="absolute bottom-4 flex gap-2">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={(e) => { e.stopPropagation(); setSelectedIndex(i); }}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  i === selectedIndex ? 'bg-primary scale-125' : 'bg-primary/40'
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