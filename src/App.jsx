import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Code2, Megaphone, Database, X, ArrowRight, Rocket, Blocks, CheckCircle2, Target, TrendingUp, Copy, Check, ExternalLink } from 'lucide-react';
import { SiN8N, SiReact, SiNextdotjs, SiBlender, SiFigma, SiOpenai, SiSupabase, SiGithub, SiVercel, SiDocker, SiOllama } from 'react-icons/si';
import './App.css';

const CONTACT_EMAIL = 'contact@kollana.fr';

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
  const [emailCopied, setEmailCopied] = useState(false);

  const faqs = [
    {
      q: "Je n'ai pas de connaissances techniques, est-ce un frein ?",
      a: "Non. Kollana est un studio indépendant : vous échangez directement avec la personne qui conçoit l'outil. L'objectif est de vous livrer quelque chose de simple à utiliser au quotidien, sans jargon."
    },
    {
      q: "Quels sont les délais de livraison en général ?",
      a: "Une automatisation ciblée peut être mise en place en quelques jours. Un site vitrine prend en général deux à quatre semaines. Le planning est cadré dès le premier échange, selon votre activité."
    },
    {
      q: "Une TPE, un restaurant ou un commerce a-t-il vraiment besoin d'automatisations ?",
      a: "Oui, dès que des tâches reviennent chaque jour : recopier un bon de livraison, mettre à jour un stock, relancer un client. L'idée est de retirer ces gestes répétitifs, pas d'ajouter un outil de plus."
    },
    {
      q: "Intervenez-vous seulement à Aix-en-Provence ?",
      a: "Kollana est basé à Aix-en-Provence et accompagne les commerces du Pays d'Aix. Les projets peuvent aussi se faire à distance, partout en France, avec le même suivi direct."
    },
    {
      q: "Assurez-vous un suivi après la livraison ?",
      a: "Oui. Chaque livraison comprend une période de garantie de fonctionnement. Ensuite, un accompagnement reste possible si vous voulez faire évoluer le site, les données ou les automatisations."
    }
  ];

  const caseStudies = [
    {
      badge: 'Réalisation : La Cantina',
      title: 'Automatisation de l\'inventaire par IA',
      sector: 'Restaurant & Bar',
      situation: 'Suivi manuel des stocks chronophage à chaque livraison et après chaque service, avec risques d\'erreurs de saisie dans Excel.',
      solution: 'Workflow n8n + IA analysant une simple photo du bon de livraison pour mettre à jour automatiquement le fichier Excel d\'inventaire, couplé à la caisse pour déduire en temps réel chaque commande vendue.',
      result: 'Zéro saisie manuelle, un inventaire toujours à jour automatiquement après chaque livraison et chaque commande.',
    },
    {
      badge: 'Réalisation : Pixie Phone',
      title: 'Création de site vitrine sur mesure',
      sector: 'Atelier de réparation téléphones & informatique',
      situation: 'Besoin d\'un site web clair et professionnel pour présenter les services de réparation (téléphones, tablettes, ordinateurs, remplacement d\'écrans) et attirer les clients locaux.',
      solution: 'Conception et développement d\'un site vitrine rapide, moderne et responsive mettant en avant les prestations de réparation et facilitant la prise de contact.',
      result: 'Une vitrine en ligne professionnelle pour convertir les recherches locales en visites en boutique.',
      // Optional live URL — add the domain here once Pixie Phone is reconnected.
      url: undefined,
    },
  ];

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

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
      title: 'Automatisations IA & n8n',
      description: 'Des workflows sur mesure pour relier vos outils, lire un document ou mettre à jour un fichier sans ressaisie.',
      details: "Kollana conçoit des automatisations n8n et IA adaptées à votre quotidien : inventaire, commandes, relances, documents. L'outil s'appuie sur ce que vous utilisez déjà — caisse, Excel, e-mail — pour que le travail se fasse sans double saisie.",
      useCases: ["Restaurants & bars", "Commerces", "TPE / PME"],
      results: [
        "Moins de tâches répétitives après chaque livraison ou chaque vente",
        "Des données à jour, sans recopie manuelle"
      ],
      priceRange: "Sur devis",
      icon: <Bot size={32} strokeWidth={1.5} />,
      large: true,
    },
    {
      title: 'Développement de sites web',
      description: 'Des sites vitrines rapides, modernes et clairs, pensés pour présenter votre activité et faciliter le contact.',
      details: "Conception et développement de sites vitrines sur mesure, rapides et lisibles sur mobile. Le site présente vos services, rassure les clients locaux et rend la prise de contact immédiate.",
      useCases: ["Artisans & ateliers", "Restaurants", "Commerces de proximité"],
      results: [
        "Une présence en ligne professionnelle, alignée avec votre activité",
        "Un parcours simple pour appeler, écrire ou venir en boutique"
      ],
      priceRange: "Sur devis",
      icon: <Code2 size={32} strokeWidth={1.5} />,
      large: false,
    },
    {
      title: 'Organisation & gestion de données',
      description: 'Structurer stocks, fichiers et suivis pour retrouver l\'information utile, au bon moment.',
      details: "Mise en ordre des fichiers, tableaux et suivis dispersés. Kollana organise vos données pour que l'équipe sache où chercher, quoi mettre à jour, et comment s'appuyer sur des informations fiables.",
      useCases: ["Inventaires", "Suivi clients", "Tableaux de bord simples"],
      results: [
        "Des fichiers plus clairs, moins de versions contradictoires",
        "Un suivi quotidien plus lisible pour décider vite"
      ],
      priceRange: "Sur devis",
      icon: <Database size={32} strokeWidth={1.5} />,
      large: false,
    },
    {
      title: 'Marketing digital & Design 3D',
      description: 'Supports visuels, contenus et présence digitale pour rendre votre activité plus lisible et plus attractive.',
      details: "Accompagnement sur la présence en ligne : messages, visuels, pages et contenus 3D lorsque le produit ou le lieu gagne à être montré autrement. L'objectif reste concret : être compris, trouvé, et contacté.",
      useCases: ["Commerces locaux", "Lancement d'offre", "Mise en valeur produit"],
      results: [
        "Une image plus nette de votre activité en ligne",
        "Des supports visuels utiles pour vendre et expliquer"
      ],
      priceRange: "Sur devis",
      icon: <Megaphone size={32} strokeWidth={1.5} />,
      large: true,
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
            <motion.p className="hero-kicker" variants={fadeIn}>
              Studio indépendant · Aix-en-Provence
            </motion.p>
            <motion.h1 variants={fadeIn}>
              Automatisations IA <br /> et sites web sur mesure
            </motion.h1>
            <motion.p variants={fadeIn}>
              Pour les restaurants, bars, commerces et TPE/PME du Pays d&apos;Aix.
              Des workflows n8n concrets et des vitrines rapides, conçus pour votre quotidien.
            </motion.p>
            <motion.div className="hero-btns" variants={fadeIn}>
              <a href="#services" className="btn btn-primary btn-hover-effect">Découvrir nos solutions</a>
              <a href="#realisations" className="btn btn-outline">Voir les réalisations</a>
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
            <p>Cliquez sur une carte pour voir comment Kollana accompagne les commerces et TPE/PME, de l&apos;automatisation au site web.</p>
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
            <p className="text-light">Un échange direct, un cadrage clair, puis une livraison que vous pouvez utiliser dès le premier jour.</p>
          </motion.div>

          <motion.div
            className="workflow-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
          >
            {[
              { step: '01', title: 'Échange & cadrage', desc: 'Comprendre votre activité, vos outils actuels et le geste qui vous fait perdre du temps.' },
              { step: '02', title: 'Conception', desc: 'Définir le workflow, le site ou l\'organisation de données, avec un parcours simple pour votre équipe.' },
              { step: '03', title: 'Réalisation', desc: 'Construire l\'automatisation n8n, le site web ou les supports, avec des technologies actuelles.' },
              { step: '04', title: 'Mise en service', desc: 'Mettre en ligne, vérifier avec vous, et vous montrer comment l\'outil s\'utilise au quotidien.' }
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
            <p>Les réponses utiles avant de travailler avec Kollana, studio indépendant à Aix-en-Provence.</p>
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
      {/* Case Studies Section */}
      <section id="realisations" className="section section-dark bg-dark text-white overflow-hidden" style={{ position: 'relative', background: '#0a0a0a' }}>
        <div className="container">
          <motion.div 
            className="section-title"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 style={{ color: 'white' }}>Réalisations</h2>
            <p style={{ color: '#888' }}>Deux projets récents, menés pour des commerces du quotidien.</p>
          </motion.div>

          <div className="case-study-list">
            {caseStudies.map((study) => (
              <motion.div 
                key={study.badge}
                className="case-study-spotlight glass-card"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                style={{ background: 'rgba(255,255,255,0.03)', borderColor: 'rgba(255,255,255,0.1)' }}
              >
                <div className="case-content">
                  <div className="case-badge">{study.badge}</div>
                  <h3>{study.title}</h3>
                  <p className="case-sector">{study.sector}</p>
                  <div className="case-details">
                    <div className="case-col">
                      <strong>Situation</strong>
                      <p>{study.situation}</p>
                    </div>
                    <div className="case-col">
                      <strong>Solution Kollana</strong>
                      <p>{study.solution}</p>
                    </div>
                    <div className="case-col result">
                      <strong>Résultat</strong>
                      <p>{study.result}</p>
                    </div>
                  </div>
                  {study.url ? (
                    <a className="case-link" href={study.url} target="_blank" rel="noreferrer">
                      Voir le site <ExternalLink size={16} />
                    </a>
                  ) : null}
                </div>
              </motion.div>
            ))}
          </div>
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
            <h2>Parlons de votre projet</h2>
            <p style={{ marginBottom: "1.25rem" }}>
              Écrivez à Kollana. Vous recevrez une réponse directe, avec une proposition adaptée à votre activité.
            </p>

            <div className="contact-email-row">
              <a className="contact-email" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              <button type="button" className="copy-email-btn" onClick={copyEmail} aria-label="Copier l'adresse e-mail">
                {emailCopied ? <Check size={16} /> : <Copy size={16} />}
                {emailCopied ? 'Copié' : 'Copier'}
              </button>
            </div>

            <form className="contact-form" onSubmit={(e) => {
              e.preventDefault();
              const d = new FormData(e.target);
              const subject = encodeURIComponent(`Nouveau projet : ${d.get('service')}`);
              const body = encodeURIComponent(
                `Nom: ${d.get('name')}\nEmail: ${d.get('email')}\nBesoin: ${d.get('service')}\nBudget: ${d.get('budget')}\n\nMessage:\n${d.get('message')}`
              );
              window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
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
                    <option value="Automatisations IA & n8n">Automatisations IA & n8n</option>
                    <option value="Développement de sites web">Développement de sites web</option>
                    <option value="Organisation & gestion de données">Organisation & gestion de données</option>
                    <option value="Marketing digital & Design 3D">Marketing digital & Design 3D</option>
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
              <p className="form-hint">L&apos;envoi ouvre votre messagerie, adressée à {CONTACT_EMAIL}.</p>
              <button type="submit" className="btn btn-primary btn-hover-effect btn-lg" style={{ marginTop: '0.5rem' }}>
                Demander un devis
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Mentions légales */}
      <section id="mentions-legales" className="legal-section">
        <div className="container">
          <h2>Mentions légales</h2>
          <p>
            <strong>Kollana</strong> · Entrepreneur individuel <strong>Edouard Rivain</strong> · SIREN <strong>992 286 005</strong>
          </p>
          <p>
            <a href="https://kollana.fr/">kollana.fr</a> · <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> · Aix-en-Provence, France
          </p>
          <p>
            Directeur de la publication : Edouard Rivain. Les informations transmises via le formulaire servent uniquement à répondre à votre demande.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-logo">Kollana<span className="logo-dot">.</span></div>
            <p className="footer-desc">
              Studio indépendant à Aix-en-Provence : automatisations IA et n8n, sites web, organisation de données, marketing digital et design 3D.
            </p>
            <p className="footer-legal">
              Kollana · Entrepreneur individuel Edouard Rivain · SIREN 992 286 005<br />
              <a href="https://kollana.fr/">kollana.fr</a> · <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> · Aix-en-Provence
            </p>
          </div>
          <div className="footer-bottom">
            &copy; {new Date().getFullYear()} Kollana. Tous droits réservés. · <a href="#mentions-legales">Mentions légales</a>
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
