import { useState } from 'react';
import { supabase, ContactSubmission } from '../lib/supabase';
import { Link } from 'lucide-react';

const INITIAL: ContactSubmission = {
  nome: '',
  telefono: '',
  email: '',
  tipo_richiesta: '',
  messaggio: '',
};

export default function ContactForm() {
  const [form, setForm] = useState<ContactSubmission>(INITIAL);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.from('contact_submissions').insert([form]);
    setLoading(false);
    if (!error) {
      setSuccess(true);
      setForm(INITIAL);
    }
  };

  return (
    <section id="contatti" className="relative w-full h-screen flex items-center justify-center bg-primary-dark text-primary py-20">
      <div className="w-full max-w-[800px] mx-auto px-6 text-center flex flex-col items-center">
        
        {/* Title */}
        <h2 className="text-[1.8rem] md:text-[2.2rem] font-medium mb-10 tracking-tight">
          Enna Chiusure civili e industriali
        </h2>

        {/* Form Section */}
        <div className="w-full max-w-[480px] mb-16">
          <h3 className="text-xl md:text-2xl font-light mb-6">Modulo di richiesta</h3>
          
          {success ? (
            <p className="text-lg py-4">Grazie! Ti ricontatteremo al più presto.</p>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-0 border border-primary/40 rounded-sm overflow-hidden">
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Indirizzo email"
                required
                className="w-full bg-transparent px-5 py-4 text-center outline-none border-b border-primary/40 placeholder:text-primary/40"
              />
              {/* Adding a hidden field for name/phone to keep it a "quote" form but visually minimal if needed, 
                  but for now let's just use Email as per screenshot but keep the database compatibility. 
                  Actually, I'll just use Email to match the screenshot exactly. */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary text-primary-dark font-bold py-4 hover:bg-white transition-colors disabled:opacity-50"
              >
                {loading ? 'Invio...' : 'Invia'}
              </button>
            </form>
          )}
        </div>

        {/* Contact Details */}
        <div className="flex flex-col items-center gap-2 text-[1rem] md:text-[1.1rem] font-light">
          <a href="mailto:info@ennachiusure.it" className="hover:underline">info@ennachiusure.it</a>
          
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 mt-1">
            <span>cell: <a href="tel:+393485188461" className="hover:underline">+39 348 518 8461</a></span>
            <span className="hidden md:inline text-primary/30">-</span>
            <span>whatsapp: <a href="https://wa.me/393896379304" className="hover:underline">+39 389 637 9304</a></span>
          </div>

          <p className="mt-2 text-primary/80">
            Sardegna, Italia
          </p>
          <p className="text-primary/80">Operativi in tutta l'isola</p>

          <a href="#" className="mt-8 hover:scale-110 transition-transform">
            <Link size={24} />
          </a>
        </div>

        {/* Footer Text in Section */}
        <p className="mt-16 text-sm text-primary/50 font-light">
          &copy;{new Date().getFullYear()} di Enna chiusure civili e industriali.
        </p>
      </div>
    </section>
  );
}
