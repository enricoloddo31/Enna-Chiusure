import { useState } from 'react';
import { CheckCircle } from 'lucide-react';
import { supabase, ContactSubmission } from '../lib/supabase';

const INITIAL: ContactSubmission = {
  nome: '',
  telefono: '',
  email: '',
  tipo_richiesta: '',
  messaggio: '',
};

export default function QuoteForm() {
  const [form, setForm] = useState<ContactSubmission>(INITIAL);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const { error: err } = await supabase.from('contact_submissions').insert([form]);

    setLoading(false);

    if (err) {
      setError('Si è verificato un errore. Riprova o contattaci direttamente.');
      return;
    }

    setSuccess(true);
    setForm(INITIAL);
  };

  return (
    <section id="preventivo" className="relative w-full h-screen flex items-center justify-center bg-bg-yellow">
      <div className="max-w-[700px] mx-auto px-8 w-full">
        <h2 className="text-[2.5rem] font-bold text-center text-primary-dark mb-6">
          Richiedi un preventivo
        </h2>
        <p className="text-center text-primary-dark/70 text-[1.05rem] max-w-[600px] mx-auto mb-10">
          Compila il modulo con i tuoi dati. Ti ricontatteremo per fornirti maggiori informazioni o una proposta personalizzata.
        </p>

        <div className="bg-white/10 backdrop-blur-sm rounded-[18px] p-8 border border-white/20">
          {success ? (
            <div className="flex flex-col items-center justify-center gap-4 py-10 text-center">
              <CheckCircle size={48} className="text-primary" />
              <p className="text-primary-dark font-bold text-lg">Richiesta inviata con successo!</p>
              <p className="text-primary-dark/70">
                Ti ricontatteremo il prima possibile.
              </p>
              <button
                onClick={() => setSuccess(false)}
                className="mt-2 text-primary-dark font-semibold text-sm underline"
              >
                Invia un'altra richiesta
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  name="nome"
                  value={form.nome}
                  onChange={handleChange}
                  placeholder="Nome e cognome"
                  required
                  className="w-full border border-primary-dark/20 bg-white/90 rounded-xl px-4 py-3.5 text-base text-primary-dark outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition placeholder:text-primary-dark/40"
                />
                <input
                  name="telefono"
                  value={form.telefono}
                  onChange={handleChange}
                  placeholder="Telefono"
                  type="tel"
                  required
                  className="w-full border border-primary-dark/20 bg-white/90 rounded-xl px-4 py-3.5 text-base text-primary-dark outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition placeholder:text-primary-dark/40"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Email"
                  type="email"
                  required
                  className="w-full border border-primary-dark/20 bg-white/90 rounded-xl px-4 py-3.5 text-base text-primary-dark outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition placeholder:text-primary-dark/40"
                />
                <select
                  name="tipo_richiesta"
                  value={form.tipo_richiesta}
                  onChange={handleChange}
                  required
                  className="w-full border border-primary-dark/20 bg-white/90 rounded-xl px-4 py-3.5 text-base text-primary-dark outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition"
                >
                  <option value="">Tipo di richiesta</option>
                  <option>Portone sezionale civile</option>
                  <option>Portone sezionale industriale</option>
                  <option>Serranda</option>
                  <option>Automazione</option>
                  <option>Informazioni generali</option>
                </select>
              </div>

              <textarea
                name="messaggio"
                value={form.messaggio}
                onChange={handleChange}
                placeholder="Scrivi qui la tua richiesta"
                required
                rows={5}
                className="w-full border border-primary-dark/20 bg-white/90 rounded-xl px-4 py-3.5 text-base text-primary-dark outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition resize-y placeholder:text-primary-dark/40"
              />

              {error && (
                <p className="text-red-400 text-sm">{error}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="bg-primary-dark hover:bg-primary-dark/90 disabled:opacity-60 text-primary font-bold rounded-full px-6 py-4 transition-colors text-base mt-2"
              >
                {loading ? 'Invio in corso...' : 'Invia richiesta'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}