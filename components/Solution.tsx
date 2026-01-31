
import React from 'react';

const Solution: React.FC = () => {
  const features = [
    {
      title: "Simplicité Radicale",
      desc: "Zéro application à installer. Un simple lien SMS pour vos gars. Un clic, c'est pointé."
    },
    {
      title: "Automatisation Totale",
      desc: "Le système calcule les heures supp, les paniers et les zones selon votre convention collective."
    },
    {
      title: "Marge en Temps Réel",
      desc: "Voyez instantanément si un chantier est rentable ou s'il commence à dériver."
    }
  ];

  return (
    <section className="bg-white py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <span className="text-[10px] font-black text-[#2ECC71] uppercase tracking-[0.3em] mb-4 block">La Solution</span>
            <h2 className="text-4xl sm:text-6xl font-black text-black mb-10 leading-none">
              La Rigueur Pro.<br />
              <span className="text-[#2ECC71]">Zéro effort.</span>
            </h2>
            <div className="space-y-12">
              {features.map((f, idx) => (
                <div key={idx} className="flex gap-6 items-start group">
                  <div className="mt-1 flex-shrink-0 w-10 h-10 bg-gray-50 border border-gray-100 rounded-2xl flex items-center justify-center text-[#2ECC71] group-hover:bg-[#2ECC71] group-hover:text-black transition-premium">
                    <i className="fas fa-check text-sm"></i>
                  </div>
                  <div>
                    <h4 className="text-xl font-black text-black mb-2">{f.title}</h4>
                    <p className="text-gray-500 font-medium leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative lg:ml-10">
            {/* Minimalist mock-up representation */}
            <div className="relative rounded-[40px] bg-black p-4 shadow-2xl overflow-hidden aspect-[4/5] sm:aspect-square lg:aspect-[3/4]">
               <div className="absolute inset-0 bg-white m-2 rounded-[32px] overflow-hidden">
                 <div className="bg-gray-50 h-16 border-b border-gray-100 flex items-center px-6 justify-between">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    </div>
                    <div className="w-32 h-4 bg-gray-200 rounded-full"></div>
                 </div>
                 <div className="p-8 space-y-6">
                    <div className="h-12 w-full bg-gray-100 rounded-2xl"></div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="h-32 bg-[#2ECC71]/10 rounded-3xl border-2 border-[#2ECC71]/20"></div>
                      <div className="h-32 bg-gray-50 rounded-3xl border-2 border-gray-100"></div>
                    </div>
                    <div className="h-40 w-full bg-gray-100 rounded-3xl"></div>
                 </div>
               </div>
            </div>
            {/* Accent badge */}
            <div className="absolute -bottom-8 -left-8 bg-black text-white p-8 rounded-3xl shadow-2xl hidden md:block max-w-[200px]">
              <p className="text-3xl font-black text-[#2ECC71] mb-1">+24%</p>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">De marge récupérée en 3 mois</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solution;
