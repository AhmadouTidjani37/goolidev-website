import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Code2, MonitorSmartphone } from 'lucide-react';

export function APropos() {
  // Mise à jour du titre et de la description pour Google
  useEffect(() => {
    document.title = "À propos de GooliDev | Agence Digitale à Touboro";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', "Découvrez GooliDev, votre agence digitale à Touboro. Nous accompagnons les commerces locaux, cyber cafés et imprimeries dans leur transition numérique.");
    }
  }, []);

  return (
    <div className="pt-32 pb-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <Link to="/" className="inline-flex items-center gap-2 text-brand-500 font-semibold mb-10 hover:underline">
        <ArrowLeft className="w-4 h-4" /> Retour à l'accueil
      </Link>
      
      {/* En-tête */}
      <div className="max-w-3xl mb-16">
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">
          À propos de <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-accent">GooliDev</span>
        </h1>
        <p className="text-xl text-gray-600 leading-relaxed">
          Basée à <strong>Touboro</strong>, GooliDev est une agence digitale dédiée à la transformation numérique des commerces locaux, cyber cafés et imprimeries au Cameroun.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
        {/* Texte */}
        <div className="prose prose-lg text-gray-600 max-w-none">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Notre mission</h2>
          <p className="mb-4">
            Nous croyons que chaque entreprise, peu importe sa taille, mérite des outils numériques professionnels. C'est pourquoi nous proposons des services de saisie, de design, de création de sites web et d'applications mobiles à des prix adaptés au marché local.
          </p>
          <p className="mb-8">
            Que vous ayez besoin d'une affiche publicitaire, d'un site vitrine pour attirer plus de clients, ou d'une application mobile pour gérer vos activités, nous mettons notre expertise technique au service de votre croissance.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
            <div className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm">
              <Code2 className="w-8 h-8 text-brand-500 mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">Expertise Full Stack</h3>
              <p className="text-sm text-gray-500">Nous maîtrisons l'ensemble de la chaîne de création, du design à la mise en ligne.</p>
            </div>
            <div className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm">
              <MonitorSmartphone className="w-8 h-8 text-brand-500 mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">Solutions Multi-support</h3>
              <p className="text-sm text-gray-500">Des sites web responsives et des applications mobiles natives pour Android et iOS.</p>
            </div>
          </div>
        </div>

        {/* Images */}
        <div className="relative h-[500px] lg:h-[600px] w-full">
          <div className="absolute top-0 right-0 w-4/5 h-4/5 rounded-3xl overflow-hidden shadow-2xl border-4 border-white z-10 transform rotate-2 hover:rotate-0 transition-transform duration-500">
            <img src="/goolidev_full_stack_portrait.webp" alt="GooliDev Full Stack Developer" className="w-full h-full object-cover" />
          </div>
          <div className="absolute bottom-0 left-0 w-3/5 h-3/5 rounded-3xl overflow-hidden shadow-2xl border-4 border-white z-20 transform -rotate-3 hover:rotate-0 transition-transform duration-500">
            <img src="/pub4.webp" alt="Création publicitaire GooliDev" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      {/* Section Pourquoi nous choisir */}
      <div className="bg-gray-50 border border-gray-200 rounded-3xl p-8 md:p-12 shadow-sm">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">Pourquoi nous choisir ?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center text-center">
            <div className="bg-green-100 text-green-600 p-3 rounded-full mb-4"><CheckCircle2 className="w-6 h-6" /></div>
            <h3 className="font-bold text-gray-900 mb-2">Proximité</h3>
            <p className="text-sm text-gray-600">Nous comprenons les réalités locales et parlons votre langage.</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="bg-green-100 text-green-600 p-3 rounded-full mb-4"><CheckCircle2 className="w-6 h-6" /></div>
            <h3 className="font-bold text-gray-900 mb-2">Rapidité</h3>
            <p className="text-sm text-gray-600">Livraison de vos projets dans les délais convenus, sans stress.</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="bg-green-100 text-green-600 p-3 rounded-full mb-4"><CheckCircle2 className="w-6 h-6" /></div>
            <h3 className="font-bold text-gray-900 mb-2">Accompagnement</h3>
            <p className="text-sm text-gray-600">Nous restons disponibles même après la mise en ligne de votre projet.</p>
          </div>
        </div>
      </div>
    </div>
  );
}