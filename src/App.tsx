import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Portfolio from './components/Portfolio';
import ContactForm from './components/ContactForm';
import WhatsAppButton from './components/WhatsAppButton';
import Logo from './components/Logo';

export default function App() {
  return (
    <>
      <Header />
      <main className="fullscreen-sections">
        <section
          className="w-full h-[50vh] bg-cover bg-center bg-no-repeat relative flex items-center justify-center"
          style={{ backgroundImage: "url('/prima sezione/image/porta_rapida_roll_9.jpg')" }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-dark/20 to-primary-dark/60 z-10" />
          <div className="relative z-20 flex flex-col items-center gap-2 drop-shadow-lg">
            <Logo size="h-16" color="#f5f0e6" layout="vertical" />
            <p 
              className="text-primary font-medium text-sm md:text-base tracking-wide text-center px-4"
              style={{ textShadow: '2px 2px 4px rgba(0, 0, 0, 0.8)' }}
            >
              Chiusure civili e industriali di eccellenza
            </p>
          </div>
        </section>

        <section className="w-full h-[50vh] bg-primary-dark" />
        <Hero />
        <About />
        <Portfolio />
        <ContactForm />
      </main>
      <WhatsAppButton />
    </>
  );
}
