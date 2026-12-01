"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { usePathname } from "next/navigation";
import Footer from "@/components/Footer";

export default function CreditsClient() {
  const pathname = usePathname();
  // useScroll senza target → usa window scroll (default)
  const { scrollYProgress } = useScroll({
    offset: ["start end", "end start"]
  });

  // Transform per effetto parallax sull'hero background
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 50]);

  const exhibitors = [
    "Roberto Bedon",
    "Giuseppe Berra",
    "Rosella Conti",
    "Paolo Costanzo",
    "Stefano Desordi",
    "Tiziana Guaschino",
    "Marco Leporati",
    "Mario Novelli",
    "Anna Pasquariello",
    "Gianni Rosolen",
    "Francesco Tiengo",
    "Franco Ubertazzi",
    "Fam. Paolo Antonelli",
    "Fam. Alberto Barbero",
    "Fam. Aldo Bertolotti",
    "Fam. Buzzi",
    "Fam. Riccardo Caprioglio",
    "Fam. Paola Casadei",
    "Fam. Mario Ciprian",
    "Fam. Riccardo Coppo",
    "Fam. Ugo Fiori",
    "Fam. Marco Ganora",
    "Fam. Giuliano Marchesin",
    "Fam. Piero Mazzucco",
    "Fam. Ugo Merlo e Ottavia Montanini",
    "Fam. Gaetano e Silvano Montemezzo",
    "Fam. Filippo Mortarino",
    "Fam. Rasera",
    "Fam. Claudio Revello",
    "Fam. Giuseppe Scarrone",
    "Fam. Mauro Pugno",
    "Fam. Tommaso Coppo",
    "Fam. Zemide Arnaldo e Ghietti Angela",
    "Azienda Agricola La Fiorita di Turolla Gianluca",
    "Cerealrisi",
    "Comune di Casale Monferrato",
    "Comune di Frassineto Po",
  ];

  const organigramma = {
    presidente: "Sabrina Barbano",
    vicePresidente: "Matteo Mazzucco",
    segretario: "Riccardo Basso",
    relazioni: "Patrizio Rocchetta",
    presidenteOnorario: "Don Giuseppe Cesana",
    progetto: "Arch. Simone Filippini",
    servizisupportoedecororo: "Mariangela Brugnone",
    logistica: "Matteo Soldi – Mirko Mazzucco",
    sicurezza: "Matteo Biasi",
    consulenteBotanico: "Nadia Aliberto",
    consulente: "Michele Giordano",
    conservatore: "Andrea Fiori – Paolo Fiori",
    restauratore: "Giorgio Barbano",
    partnership: "Rossella Filippini",
    serviziEducativi: "Gigi Fiori",
    innovazionedigitaleepartnershiptecnologiche: "Enrico Ganora",
    grafica: "Piero Bergamelli",
    foto: "Samantha Scarrone – Stefano Bragato – Manuel Sacchi",
    web: "Samantha Battezzati",
    musica: "Giuliano Anoffo",
    accoglienza: "Aurora Croatto – Clelia Anoffo",
    accoglienzadonatori: "Andrea Ortolan",
    ristorazione: "Raffaella Glionna",
    tesseramenti: "Alessandra Rocchetta",
  };

  return (
    <main key={pathname} className="flex min-h-screen flex-col bg-brand-white overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative py-24 px-6 overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: 'url("/images/sfondo.webp")', y: heroY }}
        />
        <div className="absolute inset-0 bg-brand-black/50 z-0" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-brand-peach z-[1]" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-serif text-5xl md:text-6xl text-brand-white mb-4"
          >
            Credits
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-xl text-brand-peach"
          >
            Museo dell&apos;Agricoltura
          </motion.p>
        </div>
      </section>

      {/* Exhibitors Section */}
      <section className="py-20 px-6 bg-brand-peach">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-50px" }}
            transition={{ duration: 0.8 }}
            className="font-serif text-3xl text-brand-dark mb-8 text-center"
          >
            Gli attrezzi e i mezzi attualmente esposti in questo museo sono stati
            generosamente messi a disposizione da:
          </motion.h2>
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false, margin: "-50px" }}
            transition={{ staggerChildren: 0.05 }}
          >
            {exhibitors.map((name, index) => (
              <motion.div
                key={index}
                className="bg-brand-white p-6 rounded-sm shadow-lg active:scale-[0.98] border-l-4 border-brand-red transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <span className="font-sans text-brand-gray">{name}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Organigramma Section */}
      <section className="py-20 px-6 bg-brand-white">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-50px" }}
            transition={{ duration: 0.8 }}
            className="font-serif text-4xl text-brand-dark mb-12 text-center"
          >
            Organigramma
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-x-6 md:gap-x-12 gap-y-6">
            <div className="border-b border-brand-gray/20 pb-4">
              <h3 className="font-sans text-sm text-brand-red uppercase tracking-wider mb-1">
                Presidente
              </h3>
              <p className="font-serif text-xl text-brand-dark">
                {organigramma.presidente}
              </p>
            </div>
            <div className="border-b border-brand-gray/20 pb-4">
              <h3 className="font-sans text-sm text-brand-red uppercase tracking-wider mb-1">
                Vice Presidente
              </h3>
              <p className="font-serif text-xl text-brand-dark">
                {organigramma.vicePresidente}
              </p>
            </div>
            <div className="border-b border-brand-gray/20 pb-4">
              <h3 className="font-sans text-sm text-brand-red uppercase tracking-wider mb-1">
                Segretario
              </h3>
              <p className="font-serif text-xl text-brand-dark">
                {organigramma.segretario}
              </p>
            </div>
            <div className="border-b border-brand-gray/20 pb-4">
              <h3 className="font-sans text-sm text-brand-red uppercase tracking-wider mb-1">
                Sicurezza
              </h3>
              <p className="font-serif text-xl text-brand-dark">
                {organigramma.sicurezza}
              </p>
            </div>
            <div className="border-b border-brand-gray/20 pb-4">
              <h3 className="font-sans text-sm text-brand-red uppercase tracking-wider mb-1">
                Pubbliche Relazioni
              </h3>
              <p className="font-serif text-xl text-brand-dark">
                {organigramma.relazioni}
              </p>
            </div>
            <div className="border-b border-brand-gray/20 pb-4">
              <h3 className="font-sans text-sm text-brand-red uppercase tracking-wider mb-1">
                Presidente Onorario
              </h3>
              <p className="font-serif text-xl text-brand-dark">
                {organigramma.presidenteOnorario}
              </p>
            </div>
            <div className="border-b border-brand-gray/20 pb-4">
              <h3 className="font-sans text-sm text-brand-red uppercase tracking-wider mb-1">
                Progetto
              </h3>
              <p className="font-serif text-xl text-brand-dark">
                {organigramma.progetto}
              </p>
            </div>
            <div className="border-b border-brand-gray/20 pb-4">
              <h3 className="font-sans text-sm text-brand-red uppercase tracking-wider mb-1">
                Logistica
              </h3>
              <p className="font-serif text-xl text-brand-dark">
                {organigramma.logistica}
              </p>
            </div>
            <div className="border-b border-brand-gray/20 pb-4">
              <h3 className="font-sans text-sm text-brand-red uppercase tracking-wider mb-1">
                Consulente Botanico
              </h3>
              <p className="font-serif text-xl text-brand-dark">
                {organigramma.consulenteBotanico}
              </p>
            </div>
            <div className="border-b border-brand-gray/20 pb-4">
              <h3 className="font-sans text-sm text-brand-red uppercase tracking-wider mb-1">
                Consulente Tecnico
              </h3>
              <p className="font-serif text-xl text-brand-dark">
                {organigramma.consulente}
              </p>
            </div>
            <div className="border-b border-brand-gray/20 pb-4">
              <h3 className="font-sans text-sm text-brand-red uppercase tracking-wider mb-1">
                Conservatore
              </h3>
              <p className="font-serif text-xl text-brand-dark">
                {organigramma.conservatore}
              </p>
            </div>
            <div className="border-b border-brand-gray/20 pb-4">
              <h3 className="font-sans text-sm text-brand-red uppercase tracking-wider mb-1">
                Restauratore
              </h3>
              <p className="font-serif text-xl text-brand-dark">
                {organigramma.restauratore}
              </p>
            </div>
            <div className="border-b border-brand-gray/20 pb-4">
              <h3 className="font-sans text-sm text-brand-red uppercase tracking-wider mb-1">
                Partnership & Sponsorship
              </h3>
              <p className="font-serif text-xl text-brand-dark">
                {organigramma.partnership}
              </p>
            </div>
            <div className="border-b border-brand-gray/20 pb-4">
              <h3 className="font-sans text-sm text-brand-red uppercase tracking-wider mb-1">
                Servizi Educativi
              </h3>
              <p className="font-serif text-xl text-brand-dark">
                {organigramma.serviziEducativi}
              </p>
            </div>
            <div className="border-b border-brand-gray/20 pb-4">
              <h3 className="font-sans text-sm text-brand-red uppercase tracking-wider mb-1">
                Innovazione digitale e partnership tecnologiche
              </h3>
              <p className="font-serif text-xl text-brand-dark">
                {organigramma.innovazionedigitaleepartnershiptecnologiche}
              </p>
            </div>
            <div className="border-b border-brand-gray/20 pb-4">
              <h3 className="font-sans text-sm text-brand-red uppercase tracking-wider mb-1">
                Grafica
              </h3>
              <p className="font-serif text-xl text-brand-dark">
                {organigramma.grafica}
              </p>
            </div>
            <div className="border-b border-brand-gray/20 pb-4">
              <h3 className="font-sans text-sm text-brand-red uppercase tracking-wider mb-1">
                Foto
              </h3>
              <p className="font-serif text-xl text-brand-dark">{organigramma.foto}</p>
            </div>
            <div className="border-b border-brand-gray/20 pb-4">
              <h3 className="font-sans text-sm text-brand-red uppercase tracking-wider mb-1">
                Web
              </h3>
              <p className="font-serif text-xl text-brand-dark">{organigramma.web}</p>
            </div>
            <div className="border-b border-brand-gray/20 pb-4">
              <h3 className="font-sans text-sm text-brand-red uppercase tracking-wider mb-1">
                Musica
              </h3>
              <p className="font-serif text-xl text-brand-dark">{organigramma.musica}</p>
            </div>
            <div className="border-b border-brand-gray/20 pb-4">
              <h3 className="font-sans text-sm text-brand-red uppercase tracking-wider mb-1">
                Accoglienza
              </h3>
              <p className="font-serif text-xl text-brand-dark">
                {organigramma.accoglienza}
              </p>
            </div>
            <div className="border-b border-brand-gray/20 pb-4">
              <h3 className="font-sans text-sm text-brand-red uppercase tracking-wider mb-1">
                Accoglienza donatori
              </h3>
              <p className="font-serif text-xl text-brand-dark">
                {organigramma.accoglienzadonatori}
              </p>
            </div>
            <div className="border-b border-brand-gray/20 pb-4">
              <h3 className="font-sans text-sm text-brand-red uppercase tracking-wider mb-1">
                Servizio ospitalità e ristoro
              </h3>
              <p className="font-serif text-xl text-brand-dark">
                {organigramma.ristorazione}
              </p>
            </div>
            <div className="border-b border-brand-gray/20 pb-4">
              <h3 className="font-sans text-sm text-brand-red uppercase tracking-wider mb-1">
                Servizio supporto decoro
              </h3>
              <p className="font-serif text-xl text-brand-dark">
                {organigramma.servizisupportoedecororo}
              </p>
            </div>
            <div className="border-b border-brand-gray/20 pb-4">
              <h3 className="font-sans text-sm text-brand-red uppercase tracking-wider mb-1">
                Tesseramenti
              </h3>
              <p className="font-serif text-xl text-brand-dark">
                {organigramma.tesseramenti}
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}