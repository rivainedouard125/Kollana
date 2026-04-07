import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Code2, LineChart, Megaphone, Cuboid, Database, X, ArrowRight, Rocket, Blocks, CheckCircle2, Target, TrendingUp } from 'lucide-react';
import { SiN8N, SiReact, SiNextdotjs, SiBlender, SiFigma, SiOpenai, SiSupabase, SiGithub, SiVercel, SiDocker, SiOllama } from 'react-icons/si';
import './App.css';

// A simple component for the hover spotlight effect on cards
const BentoCard = ({ service, onClick, variants, index }) => {
  const divRef = useRef(null);
  const [isFocused, setIsFocused] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e) => {
    if (!divRef.current || isFocused) return;
    const div = divRef.current;
    const rect = div.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleFocus = () => { setIsFocused(true); setOpacity(1); };
  const handleBlur = () => { setIsFocused(false); setOpacity(0); };
  const handleMouseEnter = () => setOpacity(1);
  const handleMouseLeave = () => setOpacity(0);

  return (
    <motion.div
      ref={divRef}
      layoutId={`service-card-${index}`}
      variants={variants}
      onMouseMove={handleMouseMove}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`glass-card bento-item interactive-card ${service.large ? 'large' : ''}`}
      onClick={onClick}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Background Spotlight */}
      <div
        className="bento-spotlight"
        style={{
          opacity,
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(0,0,0,0.04), transparent 40%)`,
        }}
      />

      <div className="bento-content">
        <div className="bento-icon-wrapper">
          <div className="bento-icon-glow"></div>
          <div className="bento-icon">{service.icon}</div>
          <div className="bento-arrow">
            <ArrowRight size={20} />
          </div>
        </div>
        <h3>{service.title}</h3>
        <p>{service.description}</p>
      </div>
    </motion.div>
  );
};

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    {
      q: "Je n'ai pas de connaissances techniques, est-ce un frein ?",
      a: "Absolument pas. Notre force est de masquer la complexité technique experte derrière des interfaces simples. Nous concevons tout sur-mesure pour que l'outil final s'adapte à vous, et non l'inverse."
    },
    {
      q: "Quels sont les délais de livraison en général ?",
      a: "Si la mise en place d'une automatisation précise peut être en production en moins de 72h, le développement entier d'une plateforme web prendra entre 3 et 6 semaines. Nous cadrons toujours un planning strict avec vous dès le départ."
    },
    {
      q: "Une TPE/PME traditionnelle a-t-elle besoin d'automations ?",
      a: "Contrairement aux préjugés, oui ! Supprimer la recopie de formulaires, les relances manuelles ou la facturation répétitive libère souvent l'équivalent de dizaines d'heures par mois, pour un coût d'investissement très faible."
    },
    {
      q: "Assurez-vous un suivi après la livraison ?",
      a: "Oui, nous ne nous contentons pas de 'livrer et disparaître'. Chaque solution bénéficie d'une période de garantie technique de fonctionnement et nous proposons des forfaits d'accompagnement pour vous aider sur la durée."
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (selectedService) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [selectedService]);

  const services = [
    {
      title: 'Automations Logicielles',
      description: 'Gagnez du temps en automatisant vos tâches répétitives. Nous connectons vos outils pour créer des flux de travail fluides.',
      details: "Nous concevons des scripts sur-mesure pour relier tous vos outils (CRM, facturation, messageries). En éliminant le travail manuel et la double saisie, nous vous faisons gagner des heures précieuses chaque semaine.",
      useCases: ["Agences immobilières", "E-commerçants", "Ressources Humaines"],
      results: [
        "Jusqu'à -70% de temps passé sur l'administratif",
        "Éradication des erreurs de saisie manuelle"
      ],
      priceRange: "Dès 600€",
      icon: <Bot size={32} strokeWidth={1.5} />,
      large: true,
    },
    {
      title: 'Développement Web',
      description: 'Des sites vitrines aux applications complexes, nous concevons des expériences sur-mesure, performantes et esthétiques.',
      details: "Nous développons des plateformes web modernes (React, Next.js) taillées pour vos besoins. Notre priorité est de créer des architectures rapides, sécurisées, et optimisées aussi bien pour vos utilisateurs que pour les moteurs de recherche.",
      useCases: ["Start-ups (SaaS)", "Artisans & Indépendants", "PME & ETI"],
      results: [
        "Hausse concrète du trafic organique (bonnes pratiques SEO appliquées)",
        "Image de marque ultra-professionnelle et premium"
      ],
      priceRange: "Dès 1 200€",
      icon: <Code2 size={32} strokeWidth={1.5} />,
      large: false,
    },
    {
      title: 'Intégration IA',
      description: 'Propulsez votre entreprise avec des solutions basées sur l\'intelligence artificielle pour démultiplier votre efficacité.',
      details: "Incorporez l'Intelligence Artificielle à vos opérations. Nous déployons des agents conversationnels, connectons des modèles d'analyse à vos données d'entreprise et automatisons la génération de rapports pour accélérer drastiquement vos flux.",
      useCases: ["Cabinets juridiques", "Boutiques en ligne", "Service Client 24/7"],
      results: [
        "Réponses immédiates et personnalisées pour vos clients",
        "Structuration et synthèse de données complexes en quelques secondes"
      ],
      priceRange: "Sur devis (Dès 1 500€)",
      icon: <LineChart size={32} strokeWidth={1.5} />,
      large: false,
    },
    {
      title: 'Marketing Digital',
      description: 'Des stratégies d\'acquisition ciblées pour augmenter votre visibilité et convertir vos prospects en clients.',
      details: "Notre approche combine créativité publicitaire et ingénierie technique. En mettant en place des tunnels de conversion automatisés associant SEO, scraping et Analytics pointus, nous maximisons le retour sur investissement de vos campagnes.",
      useCases: ["Consultants B2B", "Éditeurs de Logiciels", "Agences de Services"],
      results: [
        "Baisse drastique du Coût d'Acquisition Client (CAC)",
        "Taux de conversion amélioré grâce à une approche pilotée par la donnée"
      ],
      priceRange: "À partir de 400€ / mois",
      icon: <Megaphone size={32} strokeWidth={1.5} />,
      large: true,
    },
    {
      title: 'Design 3D',
      description: 'Modélisation et design 3D pour donner vie à vos concepts et démarquer votre marque visuellement.',
      details: "Apportez une vraie valeur ajoutée visuelle en remplaçant la photo classique par la 3D. Du prototypage produit manipulable à 360° aux vidéos immersives de très haute définition, nous modernisons votre communication digitale.",
      useCases: ["Vente de mobilier", "Marques Premiums", "Industrie & Prototypage"],
      results: [
        "Taux d'engagement des visiteurs triplé sur votre site web",
        "Esthétique haut de gamme instantanée, ancrant le visiteur"
      ],
      priceRange: "Dès 800€",
      icon: <Cuboid size={32} strokeWidth={1.5} />,
      large: true,
    },
    {
      title: 'Gestion de Données',
      description: 'Structuration, nettoyage et analyse de vos données pour vous aider à prendre des décisions éclairées.',
      details: "Nous centralisons l'intégrité de vos informations éparpillées en abandonnant les tableurs fragmentés. Avec des bases centralisées et l'élaboration de tableaux de bord instantanés, reprenez le contrôle complet sur vos activités.",
      useCases: ["Réseaux de franchises", "Chaînes logistiques", "Directions Financières"],
      results: [
        "Vision limpide et en temps réel de votre santé financière",
        "Prise de décision opérationnelle sécurisée et rapide"
      ],
      priceRange: "Dès 900€",
      icon: <Database size={32} strokeWidth={1.5} />,
      large: false,
    },
  ];

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
  };

  const stagger = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  return (
    <>
    <div className="ambient-glow">
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>
    </div>
    
    <div className="app-container">
      {/* Navbar */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <a href="#" className="logo">Kollana<span className="logo-dot">.</span></a>
          <a href="#contact" className={`btn btn-primary btn-hover-effect ${scrolled ? 'nav-cta-scrolled' : ''}`}>
            Nous contacter
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="dot-pattern"></div>
        <div className="hero-blob"></div>
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <motion.div
            className="hero-content"
            initial="hidden"
            animate="visible"
            variants={stagger}
          >
            <motion.h1 variants={fadeIn}>
              L'Architecture <br /> de votre Efficacité
            </motion.h1>
            <motion.p variants={fadeIn}>
              Nous transformons la complexité technologique en solutions simples et élégantes.
              Automations, IA, web et design au service de votre croissance.
            </motion.p>
            <motion.div className="hero-btns" variants={fadeIn}>
              <a href="#services" className="btn btn-primary btn-hover-effect">Découvrir nos solutions</a>
            </motion.div>
          </motion.div>
        </div>

        <motion.div 
          className="scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <div className="mouse">
            <div className="wheel"></div>
          </div>
        </motion.div>
      </section>

      {/* Tech Stack Marquee */}
      <div className="marquee-container">
        <div className="marquee">
          <div className="marquee-content">
            <span className="tech-logo"><SiN8N size={28} /> <span className="tech-name">n8n</span></span>
            <span className="tech-logo"><SiReact size={28} /> <span className="tech-name">React</span></span>
            <span className="tech-logo"><SiNextdotjs size={28} /> <span className="tech-name">Next.js</span></span>
            <span className="tech-logo"><SiBlender size={28} /> <span className="tech-name">Blender</span></span>
            <span className="tech-logo"><SiFigma size={28} /> <span className="tech-name">Figma</span></span>
            <span className="tech-logo"><SiOpenai size={28} /> <span className="tech-name">OpenAI</span></span>
            <span className="tech-logo"><SiSupabase size={28} /> <span className="tech-name">Supabase</span></span>
            <span className="tech-logo"><SiGithub size={28} /> <span className="tech-name">GitHub</span></span>
            <span className="tech-logo"><SiVercel size={28} /> <span className="tech-name">Vercel</span></span>
            <span className="tech-logo"><Rocket size={28} /> <span className="tech-name">Antigravity</span></span>
            <span className="tech-logo"><SiOllama size={28} /> <span className="tech-name">Ollama</span></span>
            <span className="tech-logo"><SiDocker size={28} /> <span className="tech-name">Docker</span></span>
            <span className="tech-logo"><Blocks size={28} /> <span className="tech-name">Stability Matrix</span></span>
          </div>
          <div className="marquee-content" aria-hidden="true">
            <span className="tech-logo"><SiN8N size={28} /> <span className="tech-name">n8n</span></span>
            <span className="tech-logo"><SiReact size={28} /> <span className="tech-name">React</span></span>
            <span className="tech-logo"><SiNextdotjs size={28} /> <span className="tech-name">Next.js</span></span>
            <span className="tech-logo"><SiBlender size={28} /> <span className="tech-name">Blender</span></span>
            <span className="tech-logo"><SiFigma size={28} /> <span className="tech-name">Figma</span></span>
            <span className="tech-logo"><SiOpenai size={28} /> <span className="tech-name">OpenAI</span></span>
            <span className="tech-logo"><SiSupabase size={28} /> <span className="tech-name">Supabase</span></span>
            <span className="tech-logo"><SiGithub size={28} /> <span className="tech-name">GitHub</span></span>
            <span className="tech-logo"><SiVercel size={28} /> <span className="tech-name">Vercel</span></span>
            <span className="tech-logo"><Rocket size={28} /> <span className="tech-name">Antigravity</span></span>
            <span className="tech-logo"><SiOllama size={28} /> <span className="tech-name">Ollama</span></span>
            <span className="tech-logo"><SiDocker size={28} /> <span className="tech-name">Docker</span></span>
            <span className="tech-logo"><Blocks size={28} /> <span className="tech-name">Stability Matrix</span></span>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <section id="services" className="section">
        <div className="container">
          <motion.div
            className="section-title"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
          >
            <h2>Notre Expertise</h2>
            <p>Cliquez sur une carte pour explorer comment nous modernisons chaque aspect de votre entreprise.</p>
          </motion.div>

          <motion.div
            className="bento-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
          >
            {services.map((service, index) => (
              <BentoCard
                key={index}
                index={index}
                service={service}
                variants={fadeIn}
                onClick={() => setSelectedService({ ...service, index })}
              />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Workflow Section */}
      <section className="section section-dark">
        <div className="container">
          <motion.div
            className="section-title"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
          >
            <h2 className="text-white">Notre Méthode</h2>
            <p className="text-light">De la compréhension de vos enjeux au déploiement de la solution, nous vous accompagnons pas à pas.</p>
          </motion.div>

          <motion.div
            className="workflow-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
          >
            {[
              { step: '01', title: 'Audit & Conseil', desc: 'Analyse de vos processus actuels et identification des opportunités d\'optimisation.' },
              { step: '02', title: 'Architecture & Design', desc: 'Conception de la solution technique et création des interfaces utilisateur.' },
              { step: '03', title: 'Développement', desc: 'Création des automations, du site web ou de l\'intégration IA avec des technologies modernes.' },
              { step: '04', title: 'Déploiement', desc: 'Mise en production sécurisée et formation de vos équipes à ces nouveaux outils.' }
            ].map((item, i) => (
              <motion.div key={i} variants={fadeIn} className="workflow-card">
                <div className="workflow-step">{item.step}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section bg-light" style={{ borderTop: "1px solid var(--border-subtle)", borderBottom: "1px solid var(--border-subtle)" }}>
        <div className="container">
          <motion.div
            className="section-title"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2>Foire Aux Questions</h2>
            <p>Tout ce que vous devez savoir avant de commencer à travailler avec nous.</p>
          </motion.div>

          <div className="faq-grid">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className={`faq-item ${openFaq === index ? 'active' : ''}`}
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
              >
                <div className="faq-question">
                  <span>{faq.q}</span>
                  <div className="faq-icon">
                    {openFaq === index ? <X size={18} /> : <div style={{ fontSize: '1.25rem', lineHeight: '0' }}>+</div>}
                  </div>
                </div>
                <AnimatePresence>
                  {openFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="faq-answer-wrapper"
                    >
                      <div className="faq-answer">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Impact & Case Study Section */}
      <section className="section bg-dark text-white overflow-hidden" style={{ position: 'relative', background: '#0a0a0a' }}>
        <div className="container">
          <motion.div 
            className="section-title"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 style={{ color: 'white' }}>Impact & Résultats</h2>
            <p style={{ color: '#888' }}>Des chiffres concrets issus de nos dernières collaborations.</p>
          </motion.div>

          <div className="impact-grid" style={{ marginBottom: '5rem' }}>
            <motion.div 
              className="impact-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="impact-stat">+300h</span>
              <span className="impact-label">Économisées / an</span>
            </motion.div>
            
            <motion.div 
              className="impact-card active"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <span className="impact-stat">98%</span>
              <span className="impact-label">Précision IA cible</span>
            </motion.div>
            
            <motion.div 
              className="impact-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <span className="impact-stat">&lt; 15j</span>
              <span className="impact-label">Temps de déploiement</span>
            </motion.div>
          </div>

          <motion.div 
            className="case-study-spotlight glass-card"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            style={{ background: 'rgba(255,255,255,0.03)', borderColor: 'rgba(255,255,255,0.1)' }}
          >
            <div className="case-content">
              <div className="case-badge">Étude de Cas : Immobilier</div>
              <h3>Automatisation de la Gestion Locative</h3>
              <div className="case-details">
                <div className="case-col">
                  <strong>Situation</strong>
                  <p>Traitement manuel de 200+ dossiers/mois, erreurs de saisie fréquentes et délais de réponse de 3 jours.</p>
                </div>
                <div className="case-col">
                  <strong>Solution Kollana</strong>
                  <p>Workflow n8n connecté au CRM, analyse IA des pièces justificatives et réponses automatiques personnalisées.</p>
                </div>
                <div className="case-col result">
                  <strong>Résultat</strong>
                  <p>Délai réduit à 2h, 0 erreur de dossier, gain de 25h/semaine pour l'équipe gestion.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section contact-section">
        <div className="hero-blob" style={{ background: 'radial-gradient(circle, rgba(0,0,0,0.02) 0%, rgba(255,255,255,0) 70%)', transform: 'translate(-50%, -100%)' }}></div>
        <div className="container">
          <motion.div
            className="contact-content"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2>Prêt à accélérer ?</h2>
            <p style={{ marginBottom: "2rem" }}>
              Parlez-nous de vos objectifs. Nous vous répondrons avec une proposition stratégique adaptée.
            </p>

            <form className="contact-form" onSubmit={(e) => {
              e.preventDefault();
              const d = new FormData(e.target);
              const body = `Nom: ${d.get('name')}%0AEmail: ${d.get('email')}%0ABesoin: ${d.get('service')}%0ABudget: ${d.get('budget')}%0A%0AMessage:%0A${d.get('message')}`;
              window.location.href = `mailto:kollana.team@gmail.com?subject=Nouveau projet : ${d.get('service')}&body=${body}`;
            }}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Nom complet</label>
                  <input type="text" id="name" name="name" className="form-input" placeholder="Ex: Jean Dupont" required />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email professionnel</label>
                  <input type="email" id="email" name="email" className="form-input" placeholder="jean@entreprise.com" required />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="service">Service concerné</label>
                  <select id="service" name="service" className="form-input" defaultValue="" required>
                    <option value="" disabled>Choisissez un service...</option>
                    <option value="Automations Logicielles">Automations Logicielles</option>
                    <option value="Développement Web">Développement Web</option>
                    <option value="Intégration IA">Intégration IA</option>
                    <option value="Marketing Digital">Marketing Digital</option>
                    <option value="Design 3D">Design 3D</option>
                    <option value="Gestion de Données">Gestion de Données</option>
                    <option value="Autre / Conseil global">Autre / Conseil global</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="budget">Budget estimé</label>
                  <select id="budget" name="budget" className="form-input" defaultValue="" required>
                    <option value="" disabled>Sélectionnez une fourchette...</option>
                    <option value="Moins de 1 000€">Moins de 1 000€</option>
                    <option value="1 000€ - 3 000€">1 000€ - 3 000€</option>
                    <option value="3 000€ - 10 000€">3 000€ - 10 000€</option>
                    <option value="Plus de 10 000€">Plus de 10 000€</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="message">Parlez-nous de votre projet</label>
                <textarea 
                  id="message" 
                  name="message" 
                  className="form-input" 
                  rows="1" 
                  placeholder="Décrivez brièvement vos attentes..." 
                  required
                  onInput={(e) => {
                    e.target.style.height = 'auto';
                    e.target.style.height = e.target.scrollHeight + 'px';
                  }}
                  style={{ minHeight: '120px', overflowY: 'hidden' }}
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary btn-hover-effect btn-lg" style={{ marginTop: '0.5rem' }}>
                Demander un devis
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-logo">Kollana<span className="logo-dot">.</span></div>
            <p className="footer-desc">
              Agence Digitale experte en automations logicielles, conseil IA, développement et design web, fondée en France.
            </p>
          </div>
          <div className="footer-bottom">
            &copy; {new Date().getFullYear()} Kollana. Tous droits réservés.
          </div>
        </div>
      </footer>

      {/* Modal - AnimatePresence ensures layout transitions out smoothly */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.25, delay: 0.05 } }}
            onClick={() => setSelectedService(null)}
          >
            <motion.div
              layoutId={selectedService.index !== undefined ? `service-card-${selectedService.index}` : undefined}
              className="modal-content"
              transition={{
                layout: { type: "spring", stiffness: 350, damping: 30 },
                opacity: { duration: 0.2 }
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ 
                opacity: 0, 
                scale: 0.95, 
                transition: { duration: 0.2, ease: "easeOut" } 
              }}
              onClick={(e) => e.stopPropagation()}
              style={{ overflowY: 'auto', overflowX: 'hidden' }}
            >
              <button
                className="modal-close-btn"
                onClick={() => setSelectedService(null)}
              >
                <X size={24} />
              </button>

              <div className="modal-header">
                <div className="modal-icon">{selectedService.icon}</div>
                <h2>{selectedService.title}</h2>
              </div>

              <div className="modal-body">
                <p className="modal-lead">{selectedService.details}</p>

                <div className="modal-examples">
                  <div className="example-group">
                    <h4><Target size={16} strokeWidth={2.5} /> Exemples de Secteurs</h4>
                    <div className="tags-container">
                      {Array.isArray(selectedService.useCases) ? (
                        selectedService.useCases.map((useCase, i) => (
                          <span key={i} className="use-case-tag">{useCase}</span>
                        ))
                      ) : (
                        <p>{selectedService.useCases}</p>
                      )}
                    </div>
                  </div>
                  <div className="example-group">
                    <h4><TrendingUp size={16} strokeWidth={2.5} /> Impact Direct</h4>
                    <ul className="custom-bullets">
                      {selectedService.results.map((result, i) => (
                        <li key={i}>
                          <CheckCircle2 size={18} className="bullet-icon" />
                          <span>{result}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="modal-actions-wrapper">
                  <div className="price-tag">
                    <span className="price-label">Budget estimé&nbsp;:</span>
                    <span className="price-value">{selectedService.priceRange}</span>
                  </div>
                  <a href="#contact" onClick={() => setSelectedService(null)} className="btn btn-primary btn-hover-effect">Demander un devis</a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
    </>
  );
}

export default App;
