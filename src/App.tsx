import React, { useEffect, useRef, useState } from 'react';
import { 
  SquarePlay, 
  MicVocal, 
  FolderTree, 
  Infinity, 
  Check, 
  X, 
  ShieldCheck, 
  ChevronDown,
  Film,
  Clapperboard,
  Music,
  Heart,
  Image,
  BookOpen,
  Gift,
  Sparkles,
  Package,
  Smile,
  Layout
} from 'lucide-react';

// --- Components ---

const Section = ({ className, children, id }: { className?: string, children: React.ReactNode, id?: string }) => (
  <section id={id} className={`py-12 md:py-20 px-4 md:px-6 ${className}`}>
    {children}
  </section>
);

const Button = ({ children, variant = 'primary', className, ...props }: any) => {
  const baseStyle = "font-extrabold py-4 px-6 rounded-xl text-base transition-all transform active:scale-95 shadow-md cursor-pointer inline-flex items-center justify-center uppercase";
  const variants = {
    primary: "bg-blue-600 hover:bg-blue-600/90 text-white shadow-blue-600/20 hover:scale-[1.02]",
    red: "bg-blue-600 hover:bg-blue-600/90 text-white shadow-blue-600/20 hover:scale-[1.02]",
    outline: "bg-transparent border-2 border-blue-600 hover:bg-blue-600/10 text-blue-600",
    secondary: "bg-gray-200 hover:bg-gray-300 text-gray-800"
  };
  
  return (
    <button className={`${baseStyle} ${variants[variant as keyof typeof variants]} ${className}`} {...props}>
      {children}
    </button>
  );
};

const FeatureCard = ({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) => (
  <div className="flex items-start gap-3.5 md:gap-4 p-5 md:p-6 rounded-2xl border border-gray-200 bg-white shadow-sm transition-transform hover:-translate-y-1 h-full">
    <div className="flex-shrink-0 mt-0.5">
      <Icon className="w-5.5 h-5.5 md:w-6.5 md:h-6.5 text-blue-600" aria-hidden="true" />
    </div>
    <div className="flex flex-col gap-1.5 text-left">
      <h3 className="text-base md:text-xl font-bold text-gray-900 leading-tight">{title}</h3>
      <p className="text-sm md:text-base text-gray-600 leading-relaxed">{desc}</p>
    </div>
  </div>
);

interface AccordionItemProps {
  question: string;
  answer: string;
}

const AccordionItem: React.FC<AccordionItemProps> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-gray-50 rounded-2xl border border-gray-200 shadow-sm mb-4 overflow-hidden transition-all duration-300 hover:border-gray-300">
      <button 
        className="w-full p-4 md:p-6 flex items-center justify-between text-left transition-colors group focus:outline-none"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-base md:text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors pr-4">
          {question}
        </span>
        <div className={`flex-shrink-0 transition-colors text-gray-400 transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
          <ChevronDown size={20} />
        </div>
      </button>
        {isOpen && (
          <div className="overflow-hidden animate-reveal">
            <div className="px-4 md:px-6 pb-4 md:pb-6">
              <p className="text-sm md:text-base text-gray-600 font-normal leading-relaxed">
                {answer}
              </p>
            </div>
          </div>
        )}
    </div>
  );
};

function scrollToOffer() {
  const offer = document.getElementById('offer-section');
  if (!offer) return;
  const start = window.scrollY;
  const bannerHeight = document.getElementById('offer-banner')?.offsetHeight ?? 0;
  const end = start + offer.getBoundingClientRect().top - bannerHeight;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.scrollTo(0, end);
    return;
  }

  const duration = 1150;
  const startedAt = performance.now();
  const listeners = new AbortController();
  let frame = 0;
  const stop = () => {
    cancelAnimationFrame(frame);
    listeners.abort();
  };

  for (const event of ['wheel', 'pointerdown', 'keydown']) {
    window.addEventListener(event, stop, { passive: true, signal: listeners.signal });
  }

  function step(now: number) {
    const progress = Math.min((now - startedAt) / duration, 1);
    const eased = progress * progress * (3 - 2 * progress);
    window.scrollTo(0, start + (end - start) * eased);
    if (progress < 1) frame = requestAnimationFrame(step);
    else stop();
  }

  frame = requestAnimationFrame(step);
}

// --- Main App ---

export default function App() {
  const [showPopup, setShowPopup] = useState(false);
  const [showPosters, setShowPosters] = useState(false);
  const posterSection = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = posterSection.current;
    if (!section || !('IntersectionObserver' in window)) {
      setShowPosters(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setShowPosters(true);
      observer.disconnect();
    }, { rootMargin: '240px' });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const getTodayDate = () => {
    const today = new Date();
    const day = String(today.getDate()).padStart(2, '0');
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const year = today.getFullYear();
    return `${day}/${month}/${year}`;
  };

  const handleBasicBuy = () => {
    setShowPopup(true);
  };

  const trapalhoesList = [
    "A Banda das Velhas Virgens", "A Filha dos Trapalhões", "A Princesa Xuxa e os Trapalhões", 
    "A Árvore dos Marcianos", "Aladim e a Lâmpada Maravilhosa", "Ali Babá e os Quarenta Ladrões", 
    "Atração Fatal", "Bonga, o Vagabundo", "Cinderelo Trapalhão", "Mussum e Zacarias no Reino de Bagdá", 
    "O Cangaceiro Trapalhão", "O Casamento dos Trapalhões", "O Cavalinho Azul", "O Incrível Monstro Trapalhão", 
    "O Mistério de Robin Hood", "O Mundo Mágico dos Trapalhões", "O Noviço Rebelde", "O Rei e os Trapalhões", 
    "O Trapalhão e a Luz Azul", "O Trapalhão na Arca de Noé", "O Trapalhão na Ilha do Tesouro", 
    "O Trapalhão no Planalto dos Macacos", "Os Saltimbancos Trapalhões", "Os Trapalhões e a Árvore da Juventude", 
    "Os Trapalhões e o Mágico de Oróz", "Os Trapalhões e o Rei do Futebol", "Os Trapalhões na Guerra dos Planetas", 
    "Os Trapalhões na Serra Pelada", "Os Trapalhões na Terra dos Monstros", "Os Trapalhões no Auto da Compadecida", 
    "Os Trapalhões no Rabo do Cometa", "Os Trapalhões no Reino da Fantasia", "Os Vagabundos Trapalhões", 
    "Pedro Mico", "Simbad, o Marujo Trapalhão", "Sua Excelência, o Trapalhão"
  ];

  const marqueeImages = [
    { src: "/capas/o-trapalhao-nas-minas-do-rei-salomao.webp", title: "O Trapalhão nas Minas do Rei Salomão" },
    { src: "/capas/os-saltimbancos-trapalhoes.webp", title: "Os Saltimbancos Trapalhões" },
    { src: "/capas/os-trapalhoes-na-guerra-dos-planetas.webp", title: "Os Trapalhões na Guerra dos Planetas" },
    { src: "/capas/os-trapalhoes-na-serra-pelada.webp", title: "Os Trapalhões na Serra Pelada" },
    { src: "/capas/o-cinderelo-trapalhao.webp", title: "O Cinderelo Trapalhão" },
    { src: "/capas/o-casamento-dos-trapalhoes.webp", title: "O Casamento dos Trapalhões" },
    { src: "/capas/os-vagabundos-trapalhoes.webp", title: "Os Vagabundos Trapalhões" },
    { src: "/capas/o-trapalhao-no-planalto-dos-macacos.webp", title: "O Trapalhão no Planalto dos Macacos" }
  ];

  // Duplicate images for seamless marquee
  const marqueeList = [...marqueeImages, ...marqueeImages];

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 overflow-x-hidden">
      
      {/* Sticky Header */}
      <div id="offer-banner" className="sticky top-0 z-50 w-full bg-blue-600 py-2 px-4 shadow-md">
        <p className="text-white text-center text-[13px] md:text-[15px] font-black tracking-wider uppercase flex items-center justify-center gap-2 whitespace-nowrap">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
          </span>
          <span>OFERTA VÁLIDA ATÉ: {getTodayDate()}</span>
        </p>
      </div>

      <main>
      {/* Hero Section */}
      <Section className="!pt-4 md:!pt-12 !pb-10 md:!pb-16 text-center max-w-4xl mx-auto bg-transparent">
        <h1 className="text-[39px] md:text-[76px] font-[750] text-gray-900 mb-3 md:mb-4 leading-tight tracking-tight px-2">
          Todos os Filmes dos Trapalhões em um só lugar!
        </h1>
        <p className="text-base md:text-[22px] text-slate-500 mb-4 md:mb-8 max-w-3xl mx-auto font-medium leading-relaxed">
          Tenha acesso a uma biblioteca completa com todos os filmes dos Trapalhões, sem anúncios e com acesso vitalício.
        </p>
        <div className="grid place-items-center mx-auto w-full max-w-2xl mb-7 md:mb-12">
          <img 
            alt="Os Trapalhões em uma TV de tubo cercada por cinco capas de filmes" 
            className="block w-full h-auto object-contain object-center"
            width={1600}
            height={1200} 
            fetchPriority="high"
            srcSet="/mockup-trapalhoes-tv-480.avif 480w, /mockup-trapalhoes-tv-720.avif 720w, /mockup-trapalhoes-tv-960.avif 960w"
            sizes="(min-width: 768px) 672px, calc(100vw - 32px)"
            src="/mockup-trapalhoes-tv-720.avif" 
          />
        </div>
        <div>
          <Button onClick={scrollToOffer} className="min-h-16 w-full max-w-md text-lg md:min-h-[72px] md:text-xl">
            QUERO MEU ACESSO AGORA
          </Button>
        </div>
      </Section>

      {/* What You Get */}
      <Section id="what-you-get" className="bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10 md:mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900">O que você vai receber</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
            <FeatureCard 
              icon={SquarePlay} 
              title="Todos os Filmes dos Trapalhões" 
              desc="Acesso completo a uma biblioteca gigante com todos os filmes que marcaram gerações." 
            />
            <FeatureCard 
              icon={Clapperboard} 
              title="Multi-dispositivo" 
              desc="Assista no celular, Smart TV, tablet ou computador." 
            />
            <FeatureCard 
              icon={FolderTree} 
              title="Organização por Pastas" 
              desc="Tudo separado por nome e categoria para você encontrar rápido o que quer assistir." 
            />
            <FeatureCard 
              icon={Infinity} 
              title="Acesso Vitalício" 
              desc="Pagamento único. Sem mensalidade. Sem renovação. Sem surpresa." 
            />
          </div>
        </div>
      </Section>

      {/* Preview Carousel (Marquee) */}
      <section ref={posterSection} id="preview-carousel" className="py-20 overflow-hidden w-full bg-white">
        <div className="w-full mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center text-gray-900 px-6">
            Alguns filmes que você vai encontrar
          </h2>
          <div className="relative w-full flex overflow-hidden group">
            <div className={`flex whitespace-nowrap py-4 ${showPosters ? 'animate-marquee' : ''}`}>
              {marqueeList.map(({ src, title }, idx) => (
                <div key={idx} className="flex-shrink-0 w-[220px] md:w-[350px] mx-2 md:mx-4 animate-fadeIn">
                  <div className="relative aspect-[9/16] rounded-xl md:rounded-2xl overflow-hidden shadow-md border border-gray-200">
                    {showPosters && <img
                      alt={title} 
                      className="w-full h-full object-cover" 
                      referrerPolicy="no-referrer" 
                      loading="lazy"
                      fetchPriority="low"
                      decoding="async" 
                      src={src}
                    />}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <p className="text-center text-blue-600 text-xl md:text-2xl mt-10 font-bold tracking-wider italic">
            e muito mais...
          </p>
        </div>
      </section>

      {/* Bonus Section */}
      <Section id="bonus-section" className="bg-white text-gray-900">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10 md:mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-black">Bônus Exclusivos</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16 max-w-3xl mx-auto">
            <div className="border border-gray-200 bg-white text-center p-5 rounded-2xl shadow-lg flex flex-col items-center transform transition-transform hover:-translate-y-2">
              <div className="mb-3 max-w-[180px] w-full aspect-square relative overflow-hidden rounded-xl shadow-sm mx-auto">
                <img 
                  src="/mockup-bonus-trapalhoes.webp"
                  alt="Bônus As Aventuras dos Trapalhões"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                  width={400}
                  height={400}
                />
              </div>
              <div className="flex flex-col space-y-1 p-0 mb-1 flex-grow justify-center">
                <div className="tracking-tight text-lg font-bold text-black">As Aventuras dos Trapalhões</div>
                <p className="text-xs text-gray-600 mt-1">Edições raras dos gibis clássicos dos Trapalhões em alta resolução.</p>
              </div>
              <div className="mt-2.5 flex items-center justify-center gap-2">
                <span className="text-red-600 line-through font-semibold text-base">R$ 33</span>
                <span className="text-green-500 font-extrabold text-lg uppercase tracking-wide">GRÁTIS</span>
              </div>
            </div>

            <div className="border border-gray-200 bg-white text-center p-5 rounded-2xl shadow-lg flex flex-col items-center justify-between transform transition-transform hover:-translate-y-2">
              <div className="mb-3 max-w-[180px] w-full aspect-square relative overflow-hidden rounded-xl shadow-sm mx-auto">
                <img
                  src="/mockup-bonus-rambo.webp"
                  alt="Bônus Coleção Rambo"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                  width={400}
                  height={400}
                />
              </div>
              <div className="flex flex-col space-y-1 p-0 mb-1 flex-grow justify-center">
                <div className="tracking-tight text-lg font-bold text-black">Todos os Filmes da Coleção Rambo</div>
                <p className="text-xs text-gray-600 mt-1">Do primeiro confronto à última missão, acompanhe a trajetória de John Rambo em cinco filmes.</p>
              </div>
              <div className="mt-2.5 flex items-center justify-center gap-2">
                <span className="text-red-600 line-through font-semibold text-base">R$ 27</span>
                <span className="text-green-500 font-extrabold text-lg uppercase tracking-wide">GRÁTIS</span>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Offer Section */}
      <Section id="offer-section" className="bg-gray-50 relative">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10 md:mb-16">
            <h2 className="text-3xl md:text-6xl font-bold text-gray-900">Escolha seu Plano</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-stretch">
            {/* Basic Plan */}
            <div className="bg-white rounded-2xl p-5 border border-gray-200 flex flex-col shadow-sm justify-between">
              <div>
                <div className="text-center mb-6">
                  <h2 className="text-xl font-bold text-black tracking-wide mt-2 uppercase">Plano Básico</h2>
                </div>
                <div className="text-center mb-6 text-black">
                  <div className="flex items-center justify-center gap-1 text-black">
                    <span className="text-3xl md:text-4xl font-extrabold self-start mt-1 md:mt-2 text-black">R$</span>
                    <span className="text-5xl md:text-6xl font-black tracking-tight text-black">10</span>
                  </div>
                  <p className="text-sm font-medium mt-2 text-black">Pagamento único.</p>
                </div>
                <ul className="space-y-3 mb-8 flex-grow">
                {[
                  "Todos os Filmes dos Trapalhões",
                  "Acesso Digital e Vitalício",
                  "Garantia de 7 dias",
                  "X Bônus Exclusivos"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-gray-600">
                    <div className="flex-shrink-0">
                      {item.startsWith('X ') ? (
                        <div className="w-5 h-5 rounded-full bg-red-500 flex items-center justify-center shadow-sm">
                          <X size={12} className="text-white" strokeWidth={4} />
                        </div>
                      ) : (
                        <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center shadow-sm">
                          <Check size={12} className="text-white" strokeWidth={4} />
                        </div>
                      )}
                    </div>
                    <span className={`text-base md:text-lg text-black font-bold`}>
                      {item.startsWith('X ') ? item.substring(2) : item}
                    </span>
                  </li>
                ))}
              </ul>
              </div>
              <div className="w-full animate-buy-pulse">
                <Button onClick={handleBasicBuy} className="w-full min-h-[64px] py-5 uppercase font-extrabold text-lg md:min-h-[72px] md:text-xl">
                  COMPRAR AGORA
                </Button>
              </div>
            </div>

            {/* Complete Plan */}
            <div className="bg-white rounded-2xl pt-8 px-5 pb-5 border-2 border-blue-600 relative flex flex-col shadow-sm z-10 justify-between">
              <div>
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs md:text-sm font-black px-6 py-1.5 tracking-wider whitespace-nowrap uppercase rounded-full">
                  MAIS POPULAR
                </div>
                <div className="text-center mb-6">
                  <h2 className="text-xl font-bold text-black tracking-wide uppercase">Plano Completo</h2>
                </div>
              <div className="text-center mb-6">
                <div className="flex items-center justify-center gap-1 text-blue-600">
                  <span className="text-3xl md:text-4xl font-extrabold self-start mt-1 md:mt-2">R$</span>
                  <span className="text-6xl md:text-7xl font-black tracking-tight">27</span>
                </div>
                <p className="text-sm font-medium mt-2 text-black">Pagamento único.</p>
              </div>
              <ul className="space-y-3 mb-5">
                {[
                  "Todos os Filmes dos Trapalhões",
                  "Acesso Digital e Vitalício",
                  "Suporte VIP 24/7",
                  "Garantia de 7 dias"
                ].map((benefit) => (
                  <li key={benefit} className="flex items-center gap-3">
                    <div className="w-5 h-5 shrink-0 rounded-full bg-green-500 flex items-center justify-center shadow-sm">
                      <Check size={12} className="text-white" strokeWidth={4} />
                    </div>
                    <span className="text-base md:text-lg font-bold text-black">{benefit}</span>
                  </li>
                ))}
              </ul>
              <section className="mb-5 overflow-hidden rounded-2xl border-2 border-blue-600 bg-blue-50 text-blue-950 shadow-sm" aria-label="Bônus do Plano Completo">
                <div className="border-b border-blue-200 bg-blue-100 px-4 py-4 text-center">
                  <h3 className="flex items-center justify-center gap-2 text-xl font-extrabold">
                    <Gift size={21} className="shrink-0 text-blue-600" aria-hidden="true" />
                    2 bônus grátis
                  </h3>
                  <p className="mt-1 text-sm font-medium text-blue-800">R$ 60 em bônus inclusos</p>
                </div>
                <ul className="grid grid-cols-2 gap-3 p-3 md:gap-4 md:p-4">
                  {[
                    { title: "As Aventuras dos Trapalhões", image: "/mockup-bonus-trapalhoes.webp" },
                    { title: "Todos os Filmes da Coleção Rambo", image: "/mockup-bonus-rambo.webp" },
                  ].map(({ title, image }) => (
                    <li key={title} className="overflow-hidden rounded-xl border border-blue-100 bg-white">
                      <img src={image} alt="" loading="lazy" decoding="async" width={400} height={400} className="aspect-square w-full object-cover" />
                      <p className="break-words px-1.5 py-2.5 text-center text-xs font-bold leading-snug">{title}</p>
                    </li>
                  ))}
                </ul>
              </section>
              </div>
              <div className="w-full animate-buy-pulse">
                <Button className="w-full min-h-[64px] py-5 uppercase font-extrabold text-lg md:min-h-[72px] md:text-xl">
                  COMPRAR AGORA
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Guarantee Section */}
      <Section className="bg-gray-50 !pb-12">
        <div className="max-w-3xl mx-auto bg-white p-6 md:p-16 rounded-2xl text-center border border-gray-200 shadow-xl">
          <ShieldCheck size={40} className="text-blue-600 mx-auto mb-4 md:w-12 md:h-12" />
          <h2 className="text-2xl md:text-4xl font-bold mb-4 text-gray-900">Sua satisfação ou seu dinheiro de volta</h2>
          <p className="text-sm md:text-lg text-gray-600 font-normal leading-relaxed">
            Você tem 7 dias para testar todo o conteúdo. Se não gostar, devolvemos 100% do seu dinheiro. Sem perguntas.
          </p>
        </div>
      </Section>

      {/* FAQ Section */}
      <Section id="faq-section" className="bg-white !pt-12 !pb-2">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center text-gray-900">Perguntas Frequentes</h2>
          <div className="flex flex-col">
            {[
              { q: "Preciso pagar mensalidade?", a: "Não. O pagamento é único e garante acesso vitalício a toda a biblioteca." },
              { q: "O acesso é imediato?", a: "Sim! Logo após a confirmação do seu pagamento, você recebe os dados de acesso no seu e-mail cadastrado." },
              { q: "Funciona na Smart TV?", a: "Sim, funciona perfeitamente. Você receberá um tutorial passo a passo de como configurar e assistir em qualquer Smart TV." },
              { q: "Funciona sem internet?", a: "Sim, nossa plataforma permite que você faça o download dos filmes para assistir offline quando e onde quiser." },
              { q: "E se eu não gostar?", a: "Oferecemos 7 dias de garantia incondicional. Se você sentir que o acervo não é para você, devolvemos 100% do seu dinheiro." }
            ].map((faq, idx) => (
              <AccordionItem key={idx} question={faq.q} answer={faq.a} />
            ))}
          </div>
        </div>
      </Section>

      </main>

      {/* Footer */}
      <footer id="footer" className="py-10 px-6 border-t border-gray-200 text-center text-gray-500 text-sm bg-gray-50">
        <p>© 2026 Trapalhões Flix. Todos os direitos reservados.</p>
      </footer>

      {/* Popup Modal */}
        {showPopup && (
          <div className="animate-reveal fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/80 backdrop-blur-sm"
          >
            <div role="dialog" aria-modal="true" aria-labelledby="special-offer-title" className="bg-white border border-gray-200 rounded-2xl w-full max-w-md p-5 md:p-8 relative shadow-2xl"
            >
              <button 
                onClick={() => setShowPopup(false)}
                className="absolute top-3 right-3 md:top-4 md:right-4 text-gray-400 hover:text-gray-600 transition-colors p-1"
                aria-label="Fechar"
              >
                <X size={20} />
              </button>
              
              <div className="text-center mt-1 md:mt-2">
                <h3 id="special-offer-title" className="text-xl md:text-3xl font-bold text-gray-900 mb-2 md:mb-4 leading-tight">🔥 Espere! Oferta Especial Para Você</h3>
                <p className="text-gray-600 text-sm md:text-base mb-4 md:mb-6 leading-relaxed">
                  Ao invés de levar apenas o Plano Básico, aproveite agora o <strong>Plano Completo</strong> com desconto exclusivo.
                </p>
                
                <div className="bg-gray-50 rounded-xl p-4 md:p-6 mb-5 md:mb-8 border border-gray-200">
                  <div className="flex flex-col items-center justify-center">
                    <span className="text-gray-400 line-through text-sm md:text-lg mb-0.5 md:mb-1">De: R$ 27</span>
                    <div className="flex flex-col sm:flex-row items-center sm:items-baseline justify-center gap-1 sm:gap-2 mt-1">
                      <span className="text-base md:text-xl font-bold text-gray-900">Por apenas:</span>
                      <span className="text-4xl md:text-5xl font-black tracking-tighter text-blue-600 drop-shadow-md whitespace-nowrap">R$19,90</span>
                    </div>
                  </div>
                </div>

                <ul className="space-y-2 mb-6 text-left px-2 md:px-4">
                  {[
                    "Todos os Filmes dos Trapalhões",
                    "Acesso Digital e Vitalício",
                    "+R$ 60 Em Bônus Exclusivos"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-gray-700">
                      <div className="flex-shrink-0">
                        <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center shadow-sm">
                          <Check size={12} className="text-white" strokeWidth={4} />
                        </div>
                      </div>
                      <span className="text-sm md:text-base font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="space-y-2 md:space-y-3">
                  <Button variant="red" className="w-full py-3 md:py-4 text-sm md:text-lg whitespace-nowrap">
                    SIM, QUERO O PLANO COMPLETO
                  </Button>
                  <button 
                    onClick={() => setShowPopup(false)} 
                    className="w-full min-h-14 px-4 py-3 hover:bg-blue-50/50 text-blue-600 hover:text-blue-700 text-sm md:min-h-16 md:text-base font-black uppercase tracking-wider transition-colors border border-blue-600 rounded-lg"
                  >
                    Continuar com o Básico
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
    </div>
  );
}
