import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="bg-primary-dark text-primary py-12 text-center text-[0.95rem] border-t border-primary/10">
      <div className="max-w-[1180px] mx-auto px-5 flex flex-col items-center gap-6">
        <Logo size="h-16" color="#f5f0e6" layout="vertical" />
        <p className="opacity-70">
          &copy; {new Date().getFullYear()} Enna Chiusure &mdash; Portoni sezionali e serrande in Sardegna
        </p>
      </div>
    </footer>
  );
}