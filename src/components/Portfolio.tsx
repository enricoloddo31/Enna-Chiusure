import Slider, { Slide } from './Slider';

const WORKS: Slide[] = [
  {
    src: '/FOTOEVIDEO/images/IMG20221011133035.jpg',
    alt: 'Installazione portone sezionale',
  },
  {
    src: '/FOTOEVIDEO/images/IMG_20220221_171012.jpg',
    alt: 'Portone sezionale industriale',
  },
  {
    src: '/FOTOEVIDEO/images/IMG_20220515_153251.jpg',
    alt: 'Officina Troncia San Sperate',
  },
  {
    src: '/FOTOEVIDEO/images/WhatsApp Image 2021-07-23 at 17.40.50.jpeg',
    alt: 'Realizzazione AF Motors Cagliari',
  },
  {
    src: '/FOTOEVIDEO/images/WhatsApp Image 2023-01-25 at 22.04.29.jpeg',
    alt: 'Installazione portone',
  },
  {
    src: '/FOTOEVIDEO/images/WhatsApp Image 2026-04-09 at 08.34.26.jpeg',
    alt: 'Lavoro recente',
  },
  {
    src: '/FOTOEVIDEO/images/WhatsApp Image 2026-04-09 at 08.35.10.jpeg',
    alt: 'Nuova installazione',
  },
  {
    src: '/FOTOEVIDEO/images/PES.jpeg',
    alt: 'Progetto PES',
  },
  {
    src: '/FOTOEVIDEO/images/af motors Cagliari.jpeg',
    alt: 'AF Motors Cagliari',
  },
  {
    src: '/FOTOEVIDEO/images/Officina troncia San sperate.jpg',
    alt: 'Officina Troncia',
  },
  {
    src: '/FOTOEVIDEO/images/ANTRACITE CON OBLò.JPG',
    alt: 'Porta antracite con oblò',
  },
  {
    src: '/FOTOEVIDEO/images/WhatsApp Video 2026-04-09 at 08.32.33.mp4',
    alt: 'Video realizzazione',
    type: 'video',
  },
  {
    src: '/FOTOEVIDEO/images/WhatsApp Image 2026-04-15 at 12.08.06.jpeg',
    alt: 'Installazione recente 1',
  },
  {
    src: '/FOTOEVIDEO/images/WhatsApp Image 2026-04-15 at 12.07.52.jpeg',
    alt: 'Installazione recente 2',
  },
  {
    src: '/FOTOEVIDEO/images/WhatsApp Image 2026-04-15 at 12.07.44.jpeg',
    alt: 'Installazione recente 3',
  },
  {
    src: '/FOTOEVIDEO/images/WhatsApp Image 2026-04-15 at 12.05.45.jpeg',
    alt: 'Installazione recente 4',
  },
];

export default function Portfolio() {
  return (
    <section id="realizzazioni" className="relative w-full min-h-screen flex flex-col items-center justify-center bg-primary-dark py-16 px-8">
      <div className="w-full max-w-[1200px] px-8 mb-8">
        <h2 className="font-bold text-primary mb-3" style={{ fontSize: '2.2rem' }}>
          Alcune nostre realizzazioni
        </h2>
        <p className="text-primary/70" style={{ fontSize: '1rem' }}>
          Installazioni reali eseguite dai nostri tecnici in ambito residenziale, commerciale e
          industriale.
        </p>
      </div>

      <div className="w-full max-w-[1100px] rounded-[24px] overflow-hidden shadow-2xl border border-primary/10">
        <Slider slides={WORKS} interval={4000} height="600px" showArrows />
      </div>
    </section>
  );
}