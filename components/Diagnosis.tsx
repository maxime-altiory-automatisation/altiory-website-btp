
import React from 'react';

const Diagnosis: React.FC = () => {
  const cards = [
    {
      icon: "fa-clock",
      title: "L'Arrondi Invisible",
      description: "Vos gars notent 17h quand ils partent à 16h45. 15min x 5 gars = 450€ perdus/mois par équipe.",
      footer: "Perte sèche immédiate"
    },
    {
      icon: "fa-shield-halved",
      title: "Le Risque URSSAF",
      description: "En cas de contrôle, vos tableaux Excel sont caducs. Le redressement forfaitaire est votre futur.",
      footer: "Sécurité juridique nulle"
    },
    {
      icon: "fa-eye-slash",
      title: "La Cécité Totale",
      description: "Vous signez des devis au doigt mouillé, sans connaître votre coût réel de main d'œuvre final.",
      footer: "Gestion à l'aveugle"
    }
  ];

  return (
    <section className="bg-gray-50 py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="max-w-2xl mb-20">
          <span className="text-[10px] font-black text-[#F1C40F] uppercase tracking-[0.3em] mb-4 block">Le Diagnostic</span>
          <h2 className="text-3xl sm:text-5xl font-black text-black leading-tight">
            Votre trésorerie fuit par des <br />
            <span className="text-[#F1C40F]">micro-fissures invisibles.</span>
          </h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {cards.map((card, idx) => (
            <div key={idx} className="bg-white p-10 rounded-3xl shadow-premium border border-gray-100 hover:shadow-2xl transition-premium group flex flex-col h-full">
              <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center mb-8 text-black group-hover:bg-[#F1C40F] transition-premium">
                <i className={`fas ${card.icon} text-lg`}></i>
              </div>
              <h3 className="text-2xl font-black text-black mb-6">🛑 {card.title}</h3>
              <p className="text-gray-500 font-medium leading-relaxed mb-auto">
                {card.description}
              </p>
              <div className="mt-8 pt-6 border-t border-gray-50 text-[10px] font-black text-gray-300 uppercase tracking-widest">
                {card.footer}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Diagnosis;
