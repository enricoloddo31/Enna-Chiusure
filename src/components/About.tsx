export default function About() {
  return (
    <section id="chi-siamo" className="relative w-full min-h-screen flex items-center justify-center bg-primary-dark py-20">
      <div className="max-w-[950px] mx-auto px-8 text-center">
        <div className="mb-16">
          <h2 className="text-[2.2rem] font-bold text-primary mb-6">
            Benvenuti in Enna Chiusure
          </h2>
          <p className="text-primary/80 text-[1.1rem] md:text-[1.2rem] leading-relaxed max-w-[800px] mx-auto">
            Le nostre chiusure civili e industriali sono progettate per offrire sicurezza, affidabilità e massima versatilità, 
            sia per garage privati che per contesti collettivi. Grazie all'ampia scelta di finiture e colori, 
            offriamo soluzioni personalizzate in tempi rapidi, perfettamente adatte alle vostre esigenze.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 text-left">
          <div className="bg-white/5 p-8 rounded-2xl border border-white/10 hover:border-primary/30 transition-colors">
            <h3 className="text-[1.6rem] font-bold text-primary mb-4">
              Qualità e innovazione
            </h3>
            <p className="text-primary/70 text-[1rem] leading-relaxed">
              L'esperienza nel settore e l'utilizzo di tecnologie moderne ci permettono di garantire prodotti resistenti, 
              funzionali e curati nei dettagli. Ogni installazione è pensata per durare nel tempo e offrire il massimo delle prestazioni.
            </p>
          </div>

          <div className="bg-white/5 p-8 rounded-2xl border border-white/10 hover:border-primary/30 transition-colors">
            <h3 className="text-[1.6rem] font-bold text-primary mb-4">
              Assistenza continua
            </h3>
            <p className="text-primary/70 text-[1rem] leading-relaxed">
              Il nostro servizio non si ferma all'installazione. Offriamo assistenza e manutenzione per mantenere le vostre 
              chiusure sempre efficienti e sicure, con interventi rapidi e professionali.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}