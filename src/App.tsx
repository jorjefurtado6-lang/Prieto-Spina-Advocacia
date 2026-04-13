/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, 
  Scale, 
  Gavel, 
  Menu, 
  X, 
  Instagram, 
  Facebook, 
  MessageCircle, 
  MapPin, 
  Phone, 
  Mail,
  ChevronRight,
  Award,
  CheckCircle2,
  Building2
} from 'lucide-react';

const WHATSAPP_LINK = "https://wa.me/5541991822015";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', href: '#home' },
    { name: 'Diferenciais', href: '#diferenciais' },
    { name: 'Atuação', href: '#atuacao' },
    { name: 'Autoridade', href: '#autoridade' },
    { name: 'Contato', href: '#contato' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'glass py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col"
        >
          <span className="text-gold font-serif text-2xl font-bold tracking-tighter">PRIETO & SPINA</span>
          <span className="text-white/60 text-[10px] tracking-[0.3em] uppercase -mt-1">ADVOCACIA</span>
        </motion.div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-white/80 hover:text-gold transition-colors text-sm font-medium uppercase tracking-widest"
            >
              {link.name}
            </motion.a>
          ))}
          <motion.a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gold hover:bg-gold-accent text-obsidian px-6 py-2 rounded-full text-sm font-bold transition-all duration-300"
          >
            CONSULTORIA
          </motion.a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-surface border-b border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-white/80 hover:text-gold text-lg font-medium"
                >
                  {link.name}
                </a>
              ))}
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gold text-obsidian text-center py-3 rounded-lg font-bold"
              >
                AGENDAR CONSULTORIA
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&q=80&w=1920" 
          alt="Escritório de Advocacia"
          className="w-full h-full object-cover opacity-30"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian via-obsidian/80 to-obsidian"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-gold/10 via-transparent to-transparent"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white leading-[1.1] mb-8">
              Estratégia Jurídica de <span className="text-gold italic">Alto Nível</span> para Proteger o seu Futuro.
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-white/70 mb-10 leading-relaxed max-w-2xl"
          >
            Especialistas em Direito Previdenciário e Trabalhista em Curitiba. Atendimento direto com os sócios <span className="text-gold font-semibold">Dr. Murilo Prieto</span> e <span className="text-gold font-semibold">Dr. Paulo Henrique Spina</span>.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gold hover:bg-gold-accent text-obsidian px-10 py-5 rounded-full font-bold text-lg transition-all duration-300 animate-pulse-gold flex items-center justify-center gap-2"
            >
              Agendar Consultoria Especializada
              <ChevronRight size={20} />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/30 text-[10px] uppercase tracking-widest">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-gold to-transparent"></div>
      </motion.div>
    </section>
  );
};

const Diferenciais = () => {
  const items = [
    {
      icon: <Award className="text-gold" size={40} />,
      title: "Atendimento Direto com Sócios",
      desc: "Exclusividade e atenção personalizada em cada detalhe do seu caso, sem intermediários."
    },
    {
      icon: <CheckCircle2 className="text-gold" size={40} />,
      title: "Especialistas em Cálculos Complexos",
      desc: "Precisão financeira absoluta para garantir que cada centavo do seu direito seja recuperado."
    },
    {
      icon: <Building2 className="text-gold" size={40} />,
      title: "Infraestrutura Moderna",
      desc: "Conforto, tecnologia e sigilo total no coração de Curitiba para sua total tranquilidade."
    }
  ];

  return (
    <section id="diferenciais" className="py-24 bg-surface relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="p-8 rounded-2xl bg-obsidian/50 border border-white/5 hover:border-gold/30 transition-all duration-500 group"
            >
              <div className="mb-6 transform group-hover:scale-110 transition-transform duration-500">{item.icon}</div>
              <h3 className="text-2xl font-serif text-white mb-4">{item.title}</h3>
              <p className="text-white/60 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Atuacao = () => {
  const areas = [
    {
      icon: <Shield className="text-gold" size={32} />,
      title: "Direito Previdenciário",
      items: ["Aposentadorias", "Pensão por Morte", "BPC/LOAS", "Revisões de Benefício"]
    },
    {
      icon: <Scale className="text-gold" size={32} />,
      title: "Direito do Trabalho",
      items: ["Reclamatórias", "Verbas Rescisórias", "Assédio Moral/Sexual", "Doenças Ocupacionais"]
    },
    {
      icon: <Gavel className="text-gold" size={32} />,
      title: "Direito Civil e Família",
      items: ["Indenizações", "Contratos", "Divórcios", "Inventários e Partilhas"]
    }
  ];

  return (
    <section id="atuacao" className="py-24 bg-obsidian">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gold uppercase tracking-[0.3em] text-sm font-bold"
          >
            Nossa Expertise
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-serif text-white mt-4"
          >
            Áreas de Atuação Especializada
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {areas.map((area, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative group overflow-hidden rounded-3xl bg-surface p-1"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-gold/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative bg-surface rounded-[22px] p-10 h-full border border-white/5">
                <div className="bg-obsidian w-16 h-16 rounded-2xl flex items-center justify-center mb-8 border border-gold/20">
                  {area.icon}
                </div>
                <h3 className="text-2xl font-serif text-white mb-6">{area.title}</h3>
                <ul className="space-y-4">
                  {area.items.map((item, j) => (
                    <li key={j} className="flex items-center gap-3 text-white/60 group-hover:text-white/90 transition-colors">
                      <div className="w-1.5 h-1.5 rounded-full bg-gold"></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Authority = () => {
  return (
    <section id="autoridade" className="py-24 bg-surface overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="lg:w-1/2"
          >
            <span className="text-gold uppercase tracking-[0.3em] text-sm font-bold">Educação e Direito</span>
            <h2 className="text-4xl md:text-5xl font-serif text-white mt-4 mb-8">
              Mais que advogados, <span className="italic text-gold">educadores</span> do cidadão.
            </h2>
            <p className="text-white/70 text-lg leading-relaxed mb-8">
              Acreditamos que o conhecimento é a maior ferramenta de proteção. Por isso, somos referência nas redes sociais, traduzindo o "juridiquês" para que você entenda seus direitos de forma clara e objetiva.
            </p>
            <div className="flex items-center gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-gold">10k+</div>
                <div className="text-xs text-white/40 uppercase tracking-widest">Seguidores</div>
              </div>
              <div className="w-[1px] h-10 bg-white/10"></div>
              <div className="text-center">
                <div className="text-3xl font-bold text-gold">500+</div>
                <div className="text-xs text-white/40 uppercase tracking-widest">Vidas Transformadas</div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="lg:w-1/2 relative"
          >
            <div className="aspect-video bg-obsidian rounded-3xl border border-gold/30 overflow-hidden relative group cursor-pointer">
              <img 
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=1000" 
                alt="Dr. Murilo e Dr. Paulo"
                className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 bg-gold rounded-full flex items-center justify-center text-obsidian transform group-hover:scale-110 transition-transform duration-300">
                  <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-obsidian border-b-[10px] border-b-transparent ml-1"></div>
                </div>
              </div>
              <div className="absolute bottom-6 left-6 right-6 p-4 glass rounded-xl">
                <p className="text-white font-medium">Assista: Como garantir sua aposentadoria em 2025</p>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-gold/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gold/10 rounded-full blur-3xl"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contato" className="py-24 bg-obsidian">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-4xl font-serif text-white mb-8">Fale Conosco</h2>
            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="bg-surface p-4 rounded-xl border border-white/5 text-gold">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Localização</h4>
                  <p className="text-white/60">R. Curupaitis, 704, Santa Quitéria<br />Curitiba - PR, 80310-180</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="bg-surface p-4 rounded-xl border border-white/5 text-gold">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Telefone / WhatsApp</h4>
                  <p className="text-white/60">(41) 99182-2015</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="bg-surface p-4 rounded-xl border border-white/5 text-gold">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">E-mail</h4>
                  <p className="text-white/60">contato@prietospina.com.br</p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex gap-4">
              <a href="#" className="w-12 h-12 rounded-full bg-surface border border-white/5 flex items-center justify-center text-white/60 hover:text-gold hover:border-gold transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-12 h-12 rounded-full bg-surface border border-white/5 flex items-center justify-center text-white/60 hover:text-gold hover:border-gold transition-all">
                <Facebook size={20} />
              </a>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-surface border border-white/5 flex items-center justify-center text-white/60 hover:text-gold hover:border-gold transition-all">
                <MessageCircle size={20} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="rounded-3xl overflow-hidden border border-white/10 h-[400px] lg:h-full min-h-[400px]"
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3602.435728864388!2d-49.3093284!3d-25.4571111!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94dce3998f8f8f8f%3A0x8f8f8f8f8f8f8f8f!2sR.%20Curupaitis%2C%20704%20-%20Santa%20Quit%C3%A9ria%2C%20Curitiba%20-%20PR%2C%2080310-180!5e0!3m2!1spt-BR!2sbr!4v1712950000000!5m2!1spt-BR!2sbr" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 bg-obsidian border-t border-white/5">
      <div className="container mx-auto px-6 text-center">
        <div className="flex flex-col items-center mb-8">
          <span className="text-gold font-serif text-3xl font-bold tracking-tighter">PRIETO & SPINA</span>
          <span className="text-white/40 text-xs tracking-[0.4em] uppercase">ADVOCACIA</span>
        </div>
        <p className="text-white/40 text-sm mb-8 max-w-md mx-auto">
          Excelência jurídica com foco em resultados reais. Protegendo o seu patrimônio e garantindo o seu futuro.
        </p>
        <div className="text-white/20 text-[10px] uppercase tracking-widest">
          © 2025 Prieto & Spina Advocacia. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="bg-obsidian selection:bg-gold selection:text-obsidian">
      <Navbar />
      <Hero />
      <Diferenciais />
      <Atuacao />
      <Authority />
      <Contact />
      <Footer />

      {/* Floating WhatsApp Button */}
      <motion.a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl flex items-center justify-center"
      >
        <MessageCircle size={32} />
      </motion.a>
    </div>
  );
}

