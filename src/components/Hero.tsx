import Slider from './Slider';

const SLIDES = [
  { src: '/images/5ochy.jpg', alt: 'Portone sezionale moderno' },
  { src: '/images/6eSr3.jpg', alt: 'Installazione professionale' },
  { src: '/images/RX0I3.jpg', alt: 'Serranda industriale' },
  { src: '/images/image (1).jpg', alt: 'Portone sezionale civile' },
  { src: '/images/jNqUD.jpg', alt: 'Sistema di chiusura automatizzato' },
];

export default function Hero() {
  return (
    <section className="relative w-full h-screen">
      <Slider slides={SLIDES} interval={4000} height="100vh" showArrows />

      {/* Overlay Content */}
      <div className="absolute inset-0 z-20 flex items-center bg-primary-dark/30">
        <div className="w-full max-w-[1180px] mx-auto px-8">
          <div className="max-w-[760px] py-20">
            <h1
              className="font-extrabold leading-[1.2] text-primary"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)' }}
            >
              Soluzioni affidabili per ogni esigenza
            </h1>

            <p className="text-primary/80 text-[1.15rem] max-w-[680px] leading-relaxed">
              Enna Chiusure è specializzata nella vendita e installazione di portoni sezionali
              civili e industriali automatizzati, serrande e sistemi di chiusura su misura, con
              soluzioni affidabili, sicure e curate nei dettagli.
            </p>
          </div>
        </div>
      </div>

      {/* Dark overlay for contrast */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/60 via-primary-dark/30 to-transparent z-10 pointer-events-none" />
    </section>
  );
}
