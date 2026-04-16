import Logo from './Logo';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <a href="#" className="inline-block">
        <Logo layout="horizontal" size="h-10" color="#f5f0e6" />
      </a>
    </header>
  );
}