import { Mail, Phone } from 'lucide-react';

const CONTACTS = [
  {
    icon: Mail,
    label: 'Email',
    value: 'info@ennachiusure.it',
    href: 'mailto:info@ennachiusure.it',
  },
  {
    icon: Phone,
    label: 'Primo contatto',
    value: '+39 348 518 8461',
    href: 'tel:+393485188461',
  },
  {
    icon: Phone,
    label: 'Secondo contatto',
    value: '+39 389 637 9304',
    href: 'tel:+393896379304',
  },
];

export default function Contacts() {
  return (
    <section id="contatti" className="relative w-full h-screen flex items-center justify-center bg-bg-yellow">
      <div className="max-w-[900px] mx-auto px-8 w-full">
        <h2 className="text-[2.5rem] font-bold text-center text-primary-dark mb-6">
          Contatti
        </h2>
        <p className="text-center text-primary-dark/70 text-[1.05rem] max-w-[600px] mx-auto mb-12">
          Puoi contattarci direttamente tramite email o telefono.
        </p>

        <div className="grid sm:grid-cols-3 gap-6">
          {CONTACTS.map((c) => (
            <a
              key={c.href}
              href={c.href}
              className="bg-white/10 backdrop-blur-sm rounded-[18px] p-8 text-center flex flex-col items-center gap-4 border border-white/20 hover:bg-white/20 transition-colors"
            >
              <div className="w-14 h-14 rounded-full bg-primary-dark/20 flex items-center justify-center">
                <c.icon size={24} className="text-primary-dark" />
              </div>
              <h4 className="text-primary-dark font-bold text-lg">{c.label}</h4>
              <span className="text-primary-dark/80 font-semibold break-all">
                {c.value}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
