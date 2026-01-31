
import React from 'react';

const Method: React.FC = () => {
  const steps = [
    { title: "Audit & Paramétrage", desc: "On nettoie vos règles." },
    { title: "Import des équipes", desc: "On configure l'outil." },
    { title: "Formation Flash", desc: "30 min café." },
    { title: "Support WhatsApp", desc: "Réponse < 1h." }
  ];

  return (
    <section className="bg-white py-24 border-t border-gray-50">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl sm:text-4xl font-black text-black text-center mb-16">
          On s'occupe de tout. Vous ne touchez à rien.
        </h2>
        
        <div className="relative">
          {/* Vertical Line */}
          <div className="hidden sm:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gray-100"></div>
          
          <div className="space-y-12">
            {steps.map((step, idx) => (
              <div key={idx} className={`relative flex flex-col sm:flex-row items-center ${idx % 2 === 0 ? 'sm:flex-row-reverse' : ''}`}>
                <div className="flex-1 w-full sm:w-1/2 px-4 sm:px-12 text-center sm:text-left">
                  <div className={`inline-block mb-4 sm:mb-0 ${idx % 2 === 0 ? 'sm:text-right w-full' : ''}`}>
                    <span className="text-[#2ECC71] text-xs font-black uppercase tracking-widest mb-2 block">Étape {idx + 1}</span>
                    <h3 className="text-2xl font-extrabold text-black mb-2">{step.title}</h3>
                    <p className="text-gray-500 font-semibold">{step.desc}</p>
                  </div>
                </div>
                
                <div className="absolute left-1/2 transform -translate-x-1/2 w-8 h-8 bg-[#2ECC71] border-4 border-white rounded-full z-10 hidden sm:block"></div>
                
                <div className="flex-1 hidden sm:block"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Method;
