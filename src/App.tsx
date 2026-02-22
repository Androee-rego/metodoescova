import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Check, 
  ChevronDown, 
  ChevronUp, 
  Instagram, 
  Mail, 
  MessageCircle, 
  Star, 
  Play, 
  Clock, 
  Zap, 
  Sparkles, 
  ShieldCheck,
  ArrowRight,
  X
} from 'lucide-react';

declare global {
  interface Window {
    fbq: any;
  }
}

// --- Components ---

const Button = ({ children, className = "", onClick, href }: { children: React.ReactNode, className?: string, onClick?: () => void, href?: string }) => {
  const classes = `bg-primary hover:bg-primary-dark text-white font-bold py-4 px-8 rounded-full shadow-lg transition-all transform hover:scale-105 active:scale-95 inline-block text-center ${className}`;
  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }
  return (
    <button 
      onClick={onClick}
      className={classes}
    >
      {children}
    </button>
  );
};

const Section = ({ children, className = "", id = "" }: { children: React.ReactNode, className?: string, id?: string }) => (
  <section id={id} className={`py-16 px-4 md:py-24 ${className}`}>
    <div className="max-w-6xl mx-auto">
      {children}
    </div>
  </section>
);

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-zinc-200 py-4">
      <button 
        className="w-full flex justify-between items-center text-left font-bold text-lg md:text-xl py-2"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>{question}</span>
        {isOpen ? <ChevronUp className="text-primary" /> : <ChevronDown className="text-zinc-400" />}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="text-zinc-600 py-4 leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const CHECKOUT_URL = "https://pay.hotmart.com/L104493633P?off=8n7q1pza&checkoutMode=10";

  // Facebook Tracking Helper
  const trackEvent = async (eventName: string, customData = {}) => {
    // 1. Browser-side tracking (Pixel)
    if (window.fbq) {
      window.fbq('track', eventName, customData);
    }

    // 2. Server-side tracking (Conversion API)
    try {
      await fetch('/api/fb-event', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventName,
          userData: {}, // Add user data if available (email, phone, etc.)
          customData
        })
      });
    } catch (error) {
      console.error('CAPI Error:', error);
    }
  };

  useEffect(() => {
    trackEvent('PageView');
    const handleScroll = () => setIsScrolled(window.scrollY > 100);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToOffer = () => {
    trackEvent('InitiateCheckout', { content_name: 'Método Escova de Salão em Casa' });
    document.getElementById('offer')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Section className="bg-white pt-8 md:pt-12">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 text-center md:text-left">
            <div className="mb-8 inline-block">
              <div className="bg-zinc-50 p-4 rounded-2xl flex items-center gap-3">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Sparkles className="text-primary w-6 h-6" />
                </div>
                <span className="font-bold text-zinc-800">Escova de Salão em Casa</span>
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-primary leading-tight mb-6">
              Chega de escovar e não ficar igual.
            </h1>
            <p className="text-lg md:text-xl text-zinc-600 mb-8 leading-relaxed max-w-xl">
              Descubra o processo profissional para ter <span className="font-bold text-zinc-900 italic">escova com brilho, volume e acabamento impecável</span> em casa.
            </p>
          </div>
          <div className="flex-1 w-full max-w-md md:max-w-none">
            <div className="relative aspect-square md:aspect-[4/5] bg-zinc-100 rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://i.postimg.cc/Fz54vSz8/Transform_this_image_into_a_premium_high_end_prof_1771610245138.png" 
                alt="Resultado de escova profissional" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </Section>

      {/* Social Proof Section */}
      <Section className="bg-primary">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Imagine só... terminar a escova e ela durar bonita de verdade.
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            "https://i.postimg.cc/yNkdfJzw/Chat_GPT_Image_14_de_fev_de_2026_08_16_24.png",
            "https://i.postimg.cc/fRHyjc1X/Chat_GPT_Image_14_de_fev_de_2026_08_03_30.png",
            "https://i.postimg.cc/K89jrPCg/Chat_GPT_Image_14_de_fev_de_2026_08_14_26.png",
            "https://i.postimg.cc/XvpJ2Z01/Chat_GPT_Image_14_de_fev_de_2026_08_15_58.png"
          ].map((url, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="aspect-[3/4] rounded-2xl overflow-hidden shadow-lg border-2 border-white/20"
            >
              <img 
                src={url} 
                alt={`Resultado ${i + 1}`} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Transformation Section */}
      <Section className="bg-zinc-50">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-primary mb-4">
            A transformação que você pode ter
          </h2>
          <p className="text-zinc-600">Veja a diferença que um método profissional faz no resultado final.</p>
        </div>
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="relative group">
            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img 
                src="https://i.postimg.cc/cCjK34kS/BEFORE_photo_A_Brazilian_woman_in_her_early_30s_w_1771427639574.png" 
                alt="Cabelo antes do método" 
                className="w-full aspect-square object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-6 left-6 bg-black/70 text-white px-4 py-1 rounded-full text-sm font-bold flex items-center gap-2">
                <X className="w-4 h-4" /> Antes
              </div>
            </div>
          </div>
          <div className="relative group">
            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img 
                src="https://i.postimg.cc/9Qy442GS/AFTER_photo_The_same_Brazilian_woman_in_her_early_1771427854998.png" 
                alt="Cabelo depois do método" 
                className="w-full aspect-square object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-6 left-6 bg-green-600 text-white px-4 py-1 rounded-full text-sm font-bold flex items-center gap-2">
                <Check className="w-4 h-4" /> Depois
              </div>
            </div>
          </div>
        </div>
        <div className="text-center mt-12">
          <Button 
            onClick={() => {
              trackEvent('InitiateCheckout', { content_name: 'Transformation Section CTA' });
              scrollToOffer();
            }} 
            className="px-12"
          >
            QUERO ESSA TRANSFORMAÇÃO
          </Button>
        </div>
      </Section>

      {/* Pain Points Section */}
      <Section>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Você não precisa mais...</h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: <Zap className="text-primary" />, text: "Passar calor e esforço e ainda assim não ficar alinhado." },
            { icon: <Clock className="text-primary" />, text: "Perder volume em 20 minutos." },
            { icon: <Sparkles className="text-primary" />, text: "Ficar com frizz e aspecto pesado." },
            { icon: <Star className="text-primary" />, text: "Sentir que 'não leva jeito' pra escovar." }
          ].map((item, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-zinc-100 flex flex-col items-center text-center hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-primary/5 rounded-2xl flex items-center justify-center mb-6">
                {item.icon}
              </div>
              <p className="text-zinc-700 font-medium leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
        
        <div className="mt-16 max-w-4xl mx-auto bg-white p-8 md:p-12 rounded-3xl shadow-sm border-l-8 border-primary flex flex-col md:flex-row items-center gap-8">
          <div className="w-32 h-32 bg-zinc-100 rounded-2xl flex-shrink-0 overflow-hidden">
             <img src="https://i.postimg.cc/mrN1sng3/5.jpg" alt="Logo" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <div>
            <p className="text-xl md:text-2xl text-zinc-800 leading-relaxed">
              Com o <span className="font-bold">Método Escova de Salão em Casa</span>, você aprende o <span className="text-primary font-bold">processo completo</span> — do banho à finalização — para ter resultado impecável.
            </p>
          </div>
        </div>
      </Section>

      {/* Cycle Section */}
      <Section className="bg-zinc-50">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Se hoje você vive esse ciclo:</h2>
        </div>
        <div className="max-w-3xl mx-auto mb-12">
          <div className="bg-zinc-200 rounded-3xl overflow-hidden shadow-lg">
             <img src="https://i.postimg.cc/G2c8rCCT/Ciclo_da_frustrac_A_o_(3).png" alt="Ciclo de frustração" className="w-full h-auto object-contain" referrerPolicy="no-referrer" />
          </div>
        </div>
        <div className="max-w-2xl mx-auto text-center bg-white p-8 rounded-2xl border border-zinc-200">
          <p className="text-zinc-600 italic">
            "Isso não é culpa sua. Falta um método prático — com o passo a passo certo — <span className="text-primary font-bold">que funciona no seu tipo de cabelo e na sua rotina.</span>"
          </p>
        </div>
      </Section>

      {/* Product Presentation */}
      <Section className="bg-white">
        <div className="text-center mb-16">
          <div className="inline-block bg-primary text-white px-8 py-4 rounded-2xl font-bold text-xl md:text-3xl shadow-xl mb-12">
            Apresentando o Método Escova de Salão em Casa
          </div>
          <div className="flex justify-center mb-12">
             <div className="w-48 h-24 bg-transparent flex items-center justify-center">
                <img src="https://i.postimg.cc/tCpSYRQ1/jessica_logo.png" alt="Logo" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
             </div>
          </div>
          <h3 className="text-2xl md:text-4xl font-bold mb-12">A solução que muda sua escova em casa.</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            "https://i.postimg.cc/FRrdsxYw/12.jpg",
            "https://i.postimg.cc/W4PqxVT7/2.jpg",
            "https://i.postimg.cc/tggdxKfz/Captura_de_Tela_2026_02_19_a_s_10_22_48_(2).png",
            "https://i.postimg.cc/SRPfJsSf/Captura_de_Tela_2026_02_19_a_s_10_05_52.png"
          ].map((url, i) => (
            <div key={i} className="rounded-2xl overflow-hidden shadow-lg border border-zinc-100">
              <img 
                src={url} 
                alt={`Módulo ${i + 1}`} 
                className="w-full aspect-square object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          ))}
        </div>
      </Section>

      {/* Benefits Section */}
      <Section className="bg-zinc-50">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <h2 className="text-4xl md:text-6xl font-bold text-primary mb-12">E a boa notícia é...</h2>
            <ul className="space-y-6">
              {[
                "Você aprende o processo completo sem complicação.",
                "Funciona mesmo se você acha que \"não leva jeito\".",
                "Você vai saber exatamente o que fazer em cada etapa: lavar, preparar, escovar e finalizar."
              ].map((text, i) => (
                <li key={i} className="flex items-start gap-4">
                  <div className="mt-1 bg-primary/10 p-1 rounded-full">
                    <Check className="text-primary w-5 h-5" />
                  </div>
                  <span className="text-lg md:text-xl text-zinc-700 font-medium">{text}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex-1">
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://i.postimg.cc/cJNzQLZJ/gif.gif" 
                alt="Cabelo perfeito" 
                className="w-full aspect-[4/5] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </Section>

      {/* Method Steps */}
      <Section>
        <div className="text-center mb-16">
          <div className="inline-block border-2 border-primary p-1 rounded-2xl mb-4">
            <div className="bg-primary/5 px-8 py-4 rounded-xl">
              <h2 className="text-3xl md:text-5xl font-bold text-primary">Como funciona o Método</h2>
              <p className="text-zinc-600 mt-2">Um programa completo com aulas em vídeo, checklist e organização do processo.</p>
            </div>
          </div>
        </div>

        <div className="space-y-24">
          {[
            {
              step: "01",
              title: "Diagnóstico rápido do seu cabelo",
              desc: "Você vai aprender a 'ler' seu cabelo e entender exatamente por que a sua escova não dura. Vamos identificar os vilões do resultado: é o frizz, a oleosidade na raiz, a falta de volume ou o cabelo que fica pesado? Esse é o ponto de partida para um resultado impecável.",
              img: "https://i.postimg.cc/d0dTXt8Z/Me_todo00015.png"
            },
            {
              step: "02",
              title: "Produtos certos (sem exagero)",
              desc: "Chega de gastar dinheiro com produtos que não funcionam. Vou te mostrar o arsenal essencial e como escolher o shampoo, condicionador, máscara, protetor térmico e finalizador certos para o seu tipo de cabelo e objetivo, focando no que realmente entrega resultado profissional.",
              img: "https://i.postimg.cc/zfWRMXnb/Me_todo00016.png",
              reverse: true
            },
            {
              step: "03",
              title: "Lavagem profissional (o \"pulo do gato\")",
              desc: "O segredo de uma escova duradoura começa aqui. Você vai dominar a técnica de lavagem de salão: a quantidade ideal de produto, a forma correta de aplicar para não pesar os fios e o enxágue perfeito que prepara o cabelo para receber o calor sem danos.",
              img: "https://i.postimg.cc/CKDftLjf/Me_todo00017.png"
            },
            {
              step: "04",
              title: "Preparação antes da escova",
              desc: "Esta é a etapa que 99% das pessoas erram. Aprenda a retirar o excesso de água corretamente (sem toalha!), a fazer as divisões certas que facilitam o processo, a aplicar o protetor térmico como um escudo e a criar a base perfeita para que a escova dure dias, não horas.",
              img: "https://i.postimg.cc/R0fn8VcH/Me_todo00018.png",
              reverse: true
            },
            {
              step: "05",
              title: "Técnica da escova (passo a passo real)",
              desc: "Vou te guiar em cada movimento. Você vai aprender a posição correta do secador para não queimar os fios, a tensão ideal na mecha para um liso polido, a direção para criar volume ou alinhamento e o ritmo que garante um resultado uniforme e profissional em todo o cabelo.",
              img: "https://i.postimg.cc/tgPVfCht/Me_todo00019.png"
            },
            {
              step: "06",
              title: "Finalização e brilho de salão",
              desc: "O toque final que faz toda a diferença. Descubra como usar o jato de ar frio para selar as cutículas e fixar a modelagem, os produtos finalizadores para dar movimento e um brilho espelhado, e os truques para controlar o frizz e manter o volume por muito mais tempo.",
              img: "https://i.postimg.cc/Zq3ygKrP/Me_todo00020.png",
              reverse: true
            }
          ].map((item, i) => (
            <div key={i} className={`flex flex-col ${item.reverse ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12`}>
              <div className="flex-1">
                <span className="text-primary font-bold text-lg tracking-widest uppercase mb-2 block">Passo {item.step}</span>
                <h3 className="text-3xl md:text-4xl font-bold mb-6">{item.title}</h3>
                <p className="text-zinc-600 text-lg leading-relaxed">{item.desc}</p>
              </div>
              <div className="flex-1 w-full">
                <div className="rounded-3xl overflow-hidden shadow-xl border border-zinc-100 bg-zinc-50">
                  <img src={item.img} alt={item.title} className="w-full aspect-video object-contain" referrerPolicy="no-referrer" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* What you receive */}
      <Section className="bg-zinc-50">
        <div className="text-center mb-16">
          <div className="inline-block bg-primary text-white px-12 py-6 rounded-3xl font-bold text-2xl md:text-5xl shadow-2xl mb-8">
            Tudo o que você vai receber
          </div>
          <p className="text-zinc-600 text-lg">Para seguir com consistência, veja tudo o que está incluso no seu acesso:</p>
        </div>
        
        <div className="max-w-4xl mx-auto space-y-4 mb-16">
          {[
            "Módulo 1: Lavagem profissional",
            "Módulo 2: Preparação estratégica",
            "Módulo 3: Técnica de escova detalhada",
            "Módulo 4: Finalização e brilho",
            "Checklist do Processo (imprimível)",
            "Lista de produtos recomendados (por objetivo)"
          ].map((item, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-sm flex items-center gap-4">
              <div className="bg-primary/10 p-1 rounded-full">
                <Check className="text-primary w-5 h-5" />
              </div>
              <span className="font-bold text-zinc-800 text-lg">{item}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            "https://i.postimg.cc/52w2pmKh/Módulo_1__Lavagem_profissional.png",
            "https://i.postimg.cc/13p3MK7L/Módulo_2__Preparação_estratégica.png",
            "https://i.postimg.cc/wjhjFkb8/Módulo_3__Técnica_de_escova_detalhada.png",
            "https://i.postimg.cc/rwSwg9Y6/Módulo_4__Finalização_e_brilho.png",
            "https://i.postimg.cc/wjhjFkbq/Checklist_do_Processo_(imprimível).png",
            "https://i.postimg.cc/6pdpzh15/Lista_de_produtos_recomendados_(por_objetivo).png"
          ].map((url, i) => (
            <div key={i} className="bg-white p-4 rounded-2xl shadow-sm border border-zinc-100">
              <img src={url} alt="Module" className="w-full aspect-square object-cover rounded-xl mb-4" referrerPolicy="no-referrer" />
              <div className="h-2 bg-zinc-100 rounded-full overflow-hidden">
                <div className="h-full bg-primary w-full opacity-20"></div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Bonus Penteados */}
      <Section>
        <div className="max-w-5xl mx-auto bg-white p-8 md:p-16 rounded-[3rem] shadow-2xl border-2 border-primary/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Você também vai aprender <span className="text-primary">2 penteados</span> passo a passo para cabelo amanhecido
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="rounded-3xl overflow-hidden shadow-lg">
              <img src="https://i.postimg.cc/JzNK4mk8/penteado_(1).png" alt="Penteado 1" className="w-full aspect-[4/5] object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="rounded-3xl overflow-hidden shadow-lg">
              <img src="https://i.postimg.cc/Dwr5yFXF/penteado.png" alt="Penteado 2" className="w-full aspect-[4/5] object-cover" referrerPolicy="no-referrer" />
            </div>
          </div>
          <div className="text-center">
            <p className="text-xl md:text-2xl font-bold text-zinc-800">
              Sair com cabelo amanhecido/sujo <span className="text-primary">nunca mais.</span>
            </p>
          </div>
        </div>
      </Section>

      {/* FAQ Intro */}
      <Section className="bg-zinc-50">
        <div className="max-w-4xl mx-auto bg-white p-12 rounded-3xl shadow-xl border-l-8 border-primary text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Agora você deve estar se perguntando:</h2>
          <h3 className="text-2xl md:text-3xl font-bold text-primary mb-8">Como vou conseguir fazer em mim mesma?</h3>
          <p className="text-zinc-600 text-lg leading-relaxed mb-4">Você vai aprender em tempo real comigo!</p>
          <p className="text-zinc-500 italic">Não é fácil ir sozinho. E ainda bem que você não precisa... Conte comigo para te ajudar!</p>
        </div>

        <div className="max-w-xl mx-auto bg-primary p-8 rounded-3xl text-center text-white shadow-2xl">
          <h4 className="text-2xl font-bold mb-8">Aulas curtas e diretas ao ponto</h4>
          <ul className="space-y-4 mb-8">
            <li>- Produção de cinema</li>
            <li>- Técnicas profissionais</li>
          </ul>
          <div className="rounded-2xl overflow-hidden shadow-inner bg-white/10 p-2">
            <img src="https://i.postimg.cc/vBYgHv42/10.jpg" alt="Aulas" className="w-full rounded-xl" referrerPolicy="no-referrer" />
          </div>
        </div>
      </Section>

      {/* Process Visualization */}
      <Section className="bg-primary text-white">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-6xl font-bold mb-12 leading-tight">Você vai ver o processo do jeito que realmente funciona.</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {["Aulas diretas ao ponto", "Sem acelerar o momento crítico", "Mostrando mão, direção, tensão e acabamento"].map((tag, i) => (
              <div key={i} className="bg-white text-primary px-6 py-3 rounded-full font-bold shadow-lg">
                {tag}
              </div>
            ))}
          </div>
        </div>
        <div className="max-w-3xl mx-auto">
          <div className="bg-white p-4 rounded-[2rem] shadow-2xl">
            <img src="https://i.postimg.cc/Cxz3KP0L/Aulas_curtas.png" alt="Processo detalhado" className="w-full rounded-[1.5rem]" referrerPolicy="no-referrer" />
          </div>
        </div>
      </Section>

      {/* Exclusive Bonuses */}
      <Section>
        <div className="text-center mb-16">
          <div className="flex justify-center mb-4 text-5xl">🎁</div>
          <h2 className="text-4xl md:text-6xl font-bold mb-4">Bônus Exclusivos</h2>
          <p className="text-zinc-600 text-lg">Além de tudo isso, você ainda recebe <span className="text-primary font-bold">2 BÔNUS</span> exclusivos.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Bonus 1 */}
          <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-zinc-100 flex flex-col items-center text-center">
            <div className="w-full aspect-square mb-8 rounded-3xl overflow-hidden shadow-lg">
              <img src="https://i.postimg.cc/XqC8pJ4T/Bo_nus_1.png" alt="Bônus 1" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-primary mb-4">1. Checklist do Processo (Imprimível)</h3>
            <p className="text-zinc-600 leading-relaxed">
              Um guia de 'passo a passo' para ela colar no espelho do banheiro e não esquecer nenhuma etapa (desde o shampoo até o óleo final).
            </p>
          </div>
          {/* Bonus 2 */}
          <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-zinc-100 flex flex-col items-center text-center">
            <div className="w-full aspect-square mb-8 rounded-3xl overflow-hidden shadow-lg">
              <img src="https://i.postimg.cc/kGbcB4qp/Bo_nus_2.png" alt="Bônus 2" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-primary mb-4">2. Lista de Produtos Recomendados</h3>
            <div className="text-left space-y-4 w-full">
              <p className="text-zinc-700"><span className="font-bold">Para Cabelos Finos:</span> Foco em volume e leveza.</p>
              <p className="text-zinc-700"><span className="font-bold">Para Cabelos Grossos/Rebeldes:</span> Foco em controle de frizz e hidratação.</p>
              <p className="text-zinc-700"><span className="font-bold">Achados de Farmácia:</span> Versões baratas que entregam resultado de luxo.</p>
            </div>
          </div>
        </div>
      </Section>

      {/* Who is it for */}
      <Section className="bg-primary text-white">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-6xl font-bold mb-12">O Método Escova de Salão em Casa é para você que...</h2>
        </div>
        <div className="max-w-3xl mx-auto space-y-6">
          {[
            "Quer brilho, alinhamento e volume no dia a dia",
            "Quer entender o processo profissional (não só \"copiar\")",
            "Quer escova que dure mais bonita",
            "Quer reduzir frizz e aspecto pesado",
            "Quer um passo a passo simples e aplicável"
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-4 text-xl md:text-2xl font-medium">
              <Check className="w-8 h-8 flex-shrink-0" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* More Results Carousel */}
      <Section className="overflow-hidden">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-primary mb-12">Resultados Com o Método Escova de Salão Em Casa</h2>
        </div>
        
        <div className="relative">
          <motion.div 
            className="flex gap-4"
            animate={{
              x: [0, -1920],
            }}
            transition={{
              duration: 40,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {[
              "https://i.postimg.cc/wBrRZcG8/escova_de_sala_o_em_casa00030.png",
              "https://i.postimg.cc/bJyDNRGf/16.jpg",
              "https://i.postimg.cc/NMr2c938/escova_de_sala_o_em_casa00033.png",
              "https://i.postimg.cc/VL9MvtJQ/escova_de_sala_o_em_casa00022.png",
              "https://i.postimg.cc/RFnJB6kt/escova_de_sala_o_em_casa00032.png",
              "https://i.postimg.cc/NfvmQDfs/escova_de_sala_o_em_casa00018.png",
              "https://i.postimg.cc/TYvgT0Yq/escova_de_sala_o_em_casa00019.png",
              "https://i.postimg.cc/sDPSxWvT/escova_de_sala_o_em_casa00020.png",
              "https://i.postimg.cc/jjQTps5H/escova00018.png",
              "https://i.postimg.cc/pdYvw2TY/escova00017.png",
              "https://i.postimg.cc/tgcnwtMn/escova_de_sala_o_em_casa00031.png"
            ].map((url, i) => (
              <div key={i} className="flex-shrink-0 w-64 md:w-80 rounded-2xl overflow-hidden shadow-lg">
                <img src={url} alt={`Resultado ${i}`} className="w-full aspect-[3/4] object-cover" referrerPolicy="no-referrer" />
              </div>
            ))}
            {/* Duplicate for seamless loop */}
            {[
              "https://i.postimg.cc/wBrRZcG8/escova_de_sala_o_em_casa00030.png",
              "https://i.postimg.cc/bJyDNRGf/16.jpg",
              "https://i.postimg.cc/NMr2c938/escova_de_sala_o_em_casa00033.png",
              "https://i.postimg.cc/VL9MvtJQ/escova_de_sala_o_em_casa00022.png",
              "https://i.postimg.cc/RFnJB6kt/escova_de_sala_o_em_casa00032.png",
              "https://i.postimg.cc/NfvmQDfs/escova_de_sala_o_em_casa00018.png",
              "https://i.postimg.cc/TYvgT0Yq/escova_de_sala_o_em_casa00019.png",
              "https://i.postimg.cc/sDPSxWvT/escova_de_sala_o_em_casa00020.png",
              "https://i.postimg.cc/jjQTps5H/escova00018.png",
              "https://i.postimg.cc/pdYvw2TY/escova00017.png",
              "https://i.postimg.cc/tgcnwtMn/escova_de_sala_o_em_casa00031.png"
            ].map((url, i) => (
              <div key={`dup-${i}`} className="flex-shrink-0 w-64 md:w-80 rounded-2xl overflow-hidden shadow-lg">
                <img src={url} alt={`Resultado ${i}`} className="w-full aspect-[3/4] object-cover" referrerPolicy="no-referrer" />
              </div>
            ))}
          </motion.div>
        </div>
      </Section>

      {/* About the Creator */}
      <Section className="bg-zinc-50">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl"></div>
              <img 
                src="https://i.postimg.cc/XYT5z98V/IMG_2181.jpg" 
                alt="Jéssica - Criadora do Método" 
                className="relative w-full aspect-square object-cover rounded-full border-8 border-white shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          <div className="flex-1">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Quem vai te guiar</h2>
            <h3 className="text-2xl md:text-3xl font-bold text-primary mb-8 leading-tight">Conheça Jéssica, a criadora do método</h3>
            <div className="space-y-6 text-zinc-600 text-lg leading-relaxed">
              <p>Com mais de 10 anos de experiência transformando cabelos e especialista em técnicas de escovação profissional, Jéssica já ajudou milhares de mulheres a conquistarem a independência do salão.</p>
              <p>Sua missão é simplificar o conhecimento profissional e torná-lo acessível, para que você possa ter resultados impecáveis no conforto da sua casa, economizando tempo e dinheiro.</p>
            </div>
          </div>
        </div>
      </Section>

      {/* Support Section */}
      <Section>
        <div className="text-center max-w-3xl mx-auto">
          <div className="bg-green-500 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-lg shadow-green-200">
            <MessageCircle className="text-white w-10 h-10" />
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">Você não vai ficar sozinha.</h2>
          <p className="text-zinc-600 text-xl mb-12">Se tiver dúvidas, nossa equipe te ajuda no WhatsApp.</p>
          <Button href="https://wa.me/65981152621?" className="bg-primary hover:bg-primary-dark text-white font-bold py-5 px-12 rounded-2xl shadow-xl transition-all transform hover:scale-105 flex items-center gap-3 mx-auto">
            <MessageCircle className="w-6 h-6" /> Tirar dúvidas no WhatsApp
          </Button>
        </div>
      </Section>

      {/* Instagram Proof */}
      <Section className="bg-primary text-white overflow-hidden">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-4xl md:text-7xl font-bold mb-8 leading-tight">Mais de 1.5 milhões de seguidoras no Instagram.</h2>
            <div className="space-y-4 text-xl md:text-2xl opacity-90">
              <p>+10 milhões de seguidores no total</p>
              <p>1,5M no Instagram</p>
              <p>Conteúdos com milhões de visualizações</p>
            </div>
          </div>
          <div className="flex-1 flex justify-center">
            <div className="bg-white p-4 md:p-8 rounded-[2.5rem] shadow-2xl max-w-xl w-full">
               <img src="https://i.postimg.cc/BZcLkbvp/perfil_instagram.jpg" alt="Instagram" className="rounded-2xl w-full" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
      </Section>

      {/* Comparison Section */}
      <Section>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-6xl font-bold">O resumo da sua vida hoje:</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Without Method */}
          <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border-2 border-red-100">
            <div className="inline-block bg-red-50 text-red-500 px-6 py-2 rounded-full font-bold mb-8 flex items-center gap-2">
              <X className="w-5 h-5" /> Escovando sem método
            </div>
            <ul className="space-y-6 text-xl text-zinc-500">
              <li>Volume cai rápido</li>
              <li>Frizz aparece</li>
              <li>Cabelo pesa</li>
              <li>Você repete e não entende o porquê</li>
            </ul>
          </div>
          {/* With Method */}
          <div className="bg-white p-10 rounded-[2.5rem] shadow-md border-2 border-green-100">
            <div className="inline-block bg-green-50 text-green-600 px-6 py-2 rounded-full font-bold mb-8 flex items-center gap-2">
              <Check className="w-5 h-5" /> Escovando com método
            </div>
            <ul className="space-y-6 text-xl text-zinc-800 font-medium">
              <li>Processo claro</li>
              <li>Volume mais estável</li>
              <li>Brilho e alinhamento</li>
              <li>Você sabe corrigir o que deu errado</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Pricing Section */}
      <Section id="offer" className="bg-zinc-50">
        <div className="max-w-3xl mx-auto bg-white p-8 md:p-16 rounded-[3rem] shadow-2xl border border-zinc-100 text-center relative">
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-primary text-white px-8 py-2 rounded-full font-bold shadow-lg">
            OFERTA DE LANÇAMENTO
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Garanta seu acesso agora</h2>
          <p className="text-zinc-400 line-through text-xl mb-2">De R$ 147,00 por:</p>
          <div className="mb-4">
            <span className="text-6xl md:text-9xl font-black text-green-500 leading-none">R$ 67,00</span>
            <p className="text-green-600 font-bold text-2xl">à vista</p>
          </div>
          <p className="text-zinc-600 text-xl mb-8">ou em até 9x de R$ 8,80</p>
          <p className="text-zinc-500 mb-12">Pagamento único (sem mensalidades)</p>
          
          <Button 
            href={CHECKOUT_URL} 
            onClick={() => trackEvent('Purchase', { value: 67.00, currency: 'BRL' })}
            className="w-full text-2xl py-6 mb-12 bg-sky-400 hover:bg-sky-500 shadow-sky-100"
          >
            Quero meu acesso agora
          </Button>

          <div className="rounded-3xl overflow-hidden shadow-inner bg-zinc-50 p-4">
            <img src="https://i.postimg.cc/yxD0b0B1/Mockup.png" alt="Curso Completo" className="w-full" referrerPolicy="no-referrer" />
          </div>
        </div>
      </Section>

      {/* Guarantee Section */}
      <Section>
        <div className="flex flex-col md:flex-row items-center gap-12 max-w-4xl mx-auto">
          <div className="flex-1">
            <h2 className="text-3xl md:text-6xl font-bold mb-8">Sua Satisfação ou seu Dinheiro de Volta</h2>
            <p className="text-zinc-600 text-lg leading-relaxed">Se por qualquer motivo você achar que o método não é para você, basta solicitar o reembolso dentro de 7 dias. Simples assim, sem burocracia.</p>
          </div>
          <div className="w-48 h-48 md:w-64 md:h-64 flex-shrink-0">
            <img src="https://i.postimg.cc/7Lf4vtC5/garantia.png" alt="Garantia de 7 dias" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
          </div>
        </div>
      </Section>

      {/* Final CTA */}
      <Section className="bg-primary text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-7xl font-bold mb-12 leading-tight">Vamos fazer uma conta básica?</h2>
          <div className="space-y-8 text-xl md:text-3xl italic opacity-90 mb-16">
            <p>“Quantas vezes você tentou e ficou ‘quase’?”</p>
            <p>“Quanto tempo você perde repetindo sem entender o processo?”</p>
            <p>“Aqui você aprende o método completo e aplica com segurança.”</p>
          </div>
          <div className="grid grid-cols-2 gap-4 mb-16">
            <img src="https://i.postimg.cc/02P5wCPY/me_todo_1.jpg" alt="Final 1" className="rounded-3xl shadow-xl" referrerPolicy="no-referrer" />
            <img src="https://i.postimg.cc/fTDW9vDv/me_todo_2.jpg" alt="Final 2" className="rounded-3xl shadow-xl" referrerPolicy="no-referrer" />
          </div>
          <h3 className="text-3xl md:text-5xl font-bold mb-12">Essa é a sua chance de finalmente entender o processo.</h3>
          <Button 
            onClick={() => {
              trackEvent('InitiateCheckout', { content_name: 'Final CTA' });
              scrollToOffer();
            }} 
            className="bg-green-500 hover:bg-green-600 text-white text-2xl py-6 px-16"
          >
            QUERO MEU ACESSO AGORA
          </Button>
        </div>
      </Section>

      {/* FAQ Section */}
      <Section id="faq">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold">Dúvidas Frequentes</h2>
        </div>
        <div className="max-w-4xl mx-auto">
          <FAQItem 
            question="Esse método serve para qualquer tipo de cabelo?" 
            answer="Sim. O método ensina o processo (lavagem + preparação + escova + finalização). Dentro das aulas, a Jéssica orienta ajustes de produto, quantidade e técnica para diferentes tipos de cabelo (mais fino, mais cheio, com frizz, mais oleoso, etc.)." 
          />
          <FAQItem 
            question="Eu “não levo jeito”. Vou conseguir fazer?" 
            answer="Vai. O método foi organizado para tirar a confusão: você aprende a ordem certa e o passo a passo real. Além disso, você vai ver direção das mãos, divisão, tensão e acabamento — sem pular etapa." 
          />
          <FAQItem 
            question="Preciso ter secador profissional e escova cara?" 
            answer="Não. Você pode aplicar com o que já tem em casa. A Jéssica mostra como escolher e usar o que funciona melhor, mas não é obrigatório ter equipamentos profissionais para ter um ótimo resultado." 
          />
          <FAQItem 
            question="O curso ensina desde o banho?" 
            answer="Sim. O método começa na lavagem (o que fazer e o que evitar), passa pela preparação e segue até a escova e a finalização com brilho e acabamento." 
          />
          <FAQItem 
            question="Quanto tempo eu preciso por dia para aplicar?" 
            answer="Você aprende o processo completo e, com prática, vai ficando mais rápido. O foco é te dar previsibilidade: saber o que fazer para o resultado ficar bonito e durar." 
          />
          <FAQItem 
            question="Vai funcionar se meu cabelo tem muito frizz?" 
            answer="Sim. Frizz é uma das principais dores que o método resolve com ajustes de lavagem, preparação, proteção térmica e finalização. Você aprende o que muda o resultado e como corrigir." 
          />
          <FAQItem 
            question="E se meu cabelo fica pesado e sem volume?" 
            answer="Sim. O método ensina como evitar excesso de produto, como enxaguar corretamente e como criar volume na raiz com preparação e técnica — sem pesar o comprimento." 
          />
          <FAQItem 
            question="Tem aulas de finalização e brilho?" 
            answer="Tem. Você aprende como selar, controlar frizz, dar movimento e chegar naquele acabamento alinhado e com brilho." 
          />
          <FAQItem 
            question="Por quanto tempo eu terei acesso?" 
            answer="O acesso ao curso é de 1 ano. Você pode assistir às aulas quantas vezes quiser durante esse período, no seu próprio ritmo." 
          />
          <FAQItem 
            question="Como vou receber o acesso depois da compra?" 
            answer="Assim que a compra for confirmada, você recebe automaticamente o acesso no seu e-mail de compra e você assiste pela área de membros." 
          />
          <FAQItem 
            question="Tem suporte para dúvidas?" 
            answer="Sim. Você pode falar com nossa equipe pelo WhatsApp para tirar dúvidas sobre acesso e suporte." 
          />
          <FAQItem 
            question="E se eu comprar e não gostar?" 
            answer="Você tem 7 dias de garantia. Se dentro do prazo você decidir que não é para você, pode solicitar reembolso, sem burocracia." 
          />
        </div>
      </Section>

      {/* Footer */}
      <footer className="bg-zinc-950 text-white py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
            <div>
              <h4 className="font-bold text-xl mb-6">Contato</h4>
              <ul className="space-y-4 text-zinc-400">
                <li>
                  <a href="https://wa.me/65981152621?" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white transition-colors">
                    <MessageCircle className="w-5 h-5" /> WhatsApp
                  </a>
                </li>
                <li>
                  <a href="mailto:suportejesicacarolinehair@gmail.com" className="flex items-center gap-2 hover:text-white transition-colors">
                    <Mail className="w-5 h-5" /> suportejesicacarolinehair@gmail.com
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-xl mb-6">Siga-me</h4>
              <ul className="space-y-4 text-zinc-400">
                <li>
                  <a href="https://www.instagram.com/jessicacarolinehair/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white transition-colors">
                    <Instagram className="w-5 h-5" /> Instagram
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-xl mb-6">Links Úteis</h4>
              <ul className="space-y-4 text-zinc-400">
                <li>
                  <a href="https://jessicacarolinehair.com/termosdeuso" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                    Termos de Uso
                  </a>
                </li>
                <li>
                  <a href="https://jessicacarolinehair.com/politicadeprivacidade" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                    Política de Privacidade
                  </a>
                </li>
              </ul>
            </div>
            <div className="md:col-span-1">
              <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                <p className="text-zinc-400 text-sm leading-relaxed">
                  © 2026 Método Escova de Salão em Casa. Todos os direitos reservados.
                </p>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-white/10 text-center text-zinc-500 text-xs">
            <p className="max-w-3xl mx-auto leading-relaxed">
              Aviso de Responsabilidade: Este produto não garante a obtenção de resultados. Qualquer referência ao desempenho de uma estratégia não deve ser interpretada como uma garantia de resultados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
