import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import './App.css'
import ScrollProgress from './components/ScrollProgress'
import CursorGlow from './components/CursorGlow'
import Marquee from './components/Marquee'
import Counter from './components/Counter'
import TiltCard from './components/TiltCard'
import { Reveal, RevealGroup, RevealItem } from './components/Reveal'

const tickerItems = [
  'PIZZAS À EMPORTER',
  'LIVRAISON 45 MIN MAX',
  'OUVERT 7J/7',
  'LYON 6E',
  '93 RUE MASSÉNA',
  '11 AVIS CLIENTS',
]

const hours = [
  ['Lundi', '18h00 - 01h00'],
  ['Mardi', '18h00 - 01h00'],
  ['Mercredi', '18h00 - 01h00'],
  ['Jeudi', '18h30 - 01h00'],
  ['Vendredi', '18h00 - 02h00'],
  ['Samedi', '18h00 - 02h00'],
  ['Dimanche', '18h00 - 01h00'],
]

const services = [
  ['A emporter', 'Commandez et passez récupérer votre pizza.'],
  ['Livraison', 'Livraison gratuite à domicile ou au bureau en 45 min maximum.'],
  ['Ouvert tous les soirs', '7 jours sur 7, jusqu’à 1h ou 2h selon le jour.'],
]

const reviews = [
  {
    quote: 'Merci à Aldo Pizza pour son soutien et sa générosité auprès du personnel soignant de H3 d’Édouard Herriot.',
    author: 'Samia Tidadini',
    date: '28 mars 2020',
  },
  {
    quote: 'Toujours bien reçu, de bon conseil, souriant et avec de très bons produits. Une équipe de super commerçants.',
    author: 'Sabrina Gregoire',
    date: '10 novembre 2019',
  },
  {
    quote: 'Super pizza, très bon goût, messieurs très gentils et serviables. Je recommande vivement.',
    author: 'Eva Dalzon',
    date: '8 novembre 2019',
  },
]

function App() {
  const heroRef = useRef(null)
  const { scrollYProgress: heroProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroY = useTransform(heroProgress, [0, 1], [0, 140])
  const heroOpacity = useTransform(heroProgress, [0, 1], [1, 0.25])
  const visualY = useTransform(heroProgress, [0, 1], [0, -80])
  const visualRotate = useTransform(heroProgress, [0, 1], [0, 8])

  return (
    <div className="page">
      <ScrollProgress />
      <CursorGlow />

      <header className="topbar">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">
            A
          </div>
          <div>
            <span className="brand-name">Aldo Pizza</span>
            <span className="brand-meta">Pizzeria · Lyon 6e</span>
          </div>
        </div>

        <nav className="nav" aria-label="Navigation principale">
          <a href="#pizzas">Pizzas</a>
          <a href="#services">Services</a>
          <a href="#avis">Avis</a>
          <a href="#infos">Infos</a>
          <motion.a
            href="#contact"
            className="button button-secondary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
          >
            Nous contacter
          </motion.a>
        </nav>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-title" ref={heroRef}>
          <motion.div className="hero-copy" style={{ y: heroY, opacity: heroOpacity }}>
            <Reveal as="span" className="eyebrow">
              93 rue Masséna · Lyon 6e
            </Reveal>
            <motion.h1
              id="hero-title"
              className="shimmer-text"
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            >
              Les pizzas du soir, livrées à Lyon.
            </motion.h1>
            <Reveal delay={0.15}>
              <p>
                Aldo Pizza vous accueille tous les jours pour vos pizzas à emporter et vos livraisons à domicile ou au bureau.
                Une adresse de quartier ouverte jusqu’à tard.
              </p>
            </Reveal>

            <Reveal delay={0.25} className="hero-actions">
              <motion.a className="button button-primary" href="#infos" whileHover={{ scale: 1.06, y: -2 }} whileTap={{ scale: 0.95 }}>
                Découvrir les infos
              </motion.a>
              <motion.a className="button button-secondary" href="#contact" whileHover={{ scale: 1.06, y: -2 }} whileTap={{ scale: 0.95 }}>
                Appeler Aldo Pizza
              </motion.a>
            </Reveal>

            <RevealGroup as="ul" className="hero-facts" stagger={0.15}>
              <RevealItem as="li">
                <span className="fact-value">
                  <Counter value={7} suffix="j/7" />
                </span>
                <span className="fact-label">ouvert tous les soirs</span>
              </RevealItem>
              <RevealItem as="li">
                <span className="fact-value">
                  <Counter value={45} suffix=" min" />
                </span>
                <span className="fact-label">maximum pour la livraison</span>
              </RevealItem>
              <RevealItem as="li">
                <span className="fact-value">
                  <Counter value={11} suffix=" avis" />
                </span>
                <span className="fact-label">clients sur PagesJaunes</span>
              </RevealItem>
            </RevealGroup>
          </motion.div>

          <motion.div className="hero-visual" style={{ y: visualY }}>
            <motion.div className="pizza-stage" aria-hidden="true" style={{ rotate: visualRotate }}>
              <div className="pizza-ring" />
              <motion.div
                className="floating-card floating-top"
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                <strong>Livraison locale</strong>
                <span>À domicile ou au bureau</span>
              </motion.div>
              <motion.div
                className="floating-card floating-bottom"
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.65 }}
              >
                <strong>Sur place ou à emporter</strong>
                <span>Selon vos envies du soir</span>
              </motion.div>
            </motion.div>

            <Reveal delay={0.3} className="hero-note">
              <div>
                <strong>Aldo Pizza</strong>
                <span>Restaurant et pizzas à emporter au cœur du 6e arrondissement.</span>
              </div>
              <div className="chip">Ouvre à 18h00</div>
            </Reveal>
          </motion.div>
        </section>

        <Marquee items={tickerItems} />

        <section className="section" id="services" aria-labelledby="services-title">
          <div className="section-heading">
            <div>
              <Reveal as="span" className="eyebrow">
                Nos services
              </Reveal>
              <Reveal as="h2" id="services-title" delay={0.08}>
                Votre pizza, comme vous la voulez.
              </Reveal>
            </div>
            <Reveal as="p" delay={0.16}>
              Pour une soirée à la maison, une pause au bureau ou une commande à récupérer en chemin, Aldo Pizza s’adapte à votre rythme.
            </Reveal>
          </div>

          <RevealGroup className="signature-grid">
            {services.map(([title, text], index) => (
              <RevealItem key={title}>
                <TiltCard className="card">
                  <div className="card-icon" aria-hidden="true">
                    0{index + 1}
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </TiltCard>
              </RevealItem>
            ))}
          </RevealGroup>
        </section>

        <section className="section" id="pizzas" aria-labelledby="menu-title">
          <div className="section-heading">
            <div>
              <Reveal as="span" className="eyebrow">
                Suggestions du chef
              </Reveal>
              <Reveal as="h2" id="menu-title" delay={0.08}>
                Quelques idées pour ce soir.
              </Reveal>
            </div>
            <Reveal as="p" delay={0.16}>
              La carte complète est disponible directement auprès de la pizzeria. Voici les suggestions référencées pour Aldo Pizza.
            </Reveal>
          </div>

          <RevealGroup className="menu-grid">
            <RevealItem>
              <TiltCard className="menu-card featured-menu">
                <span className="tag">Suggestion du chef</span>
                <div className="menu-top">
                  <h3>Vegetarienne Aldo</h3>
                  <span className="price">11,50 €</span>
                </div>
                <p>Une suggestion maison pour les amateurs de pizzas végétariennes.</p>
              </TiltCard>
            </RevealItem>
            <RevealItem>
              <TiltCard className="menu-card">
                <span className="tag">Suggestion du chef</span>
                <div className="menu-top">
                  <h3>Orientale</h3>
                  <span className="price">À découvrir</span>
                </div>
                <p>Demandez la composition et le tarif du jour directement à Aldo Pizza.</p>
              </TiltCard>
            </RevealItem>
            <RevealItem>
              <TiltCard className="menu-card call-menu">
                <span className="tag">Commande</span>
                <h3>Une envie de pizza ?</h3>
                <p>Appelez-nous pour connaître la carte, les disponibilités et commander.</p>
                <a className="text-link" href="tel:+33437240606">
                  04 37 24 06 06
                </a>
              </TiltCard>
            </RevealItem>
          </RevealGroup>
        </section>

        <section className="section story-layout" aria-labelledby="story-title">
          <Reveal as="article" className="story-panel">
            <span className="eyebrow">Aldo Pizza à Lyon</span>
            <h2 id="story-title">Une adresse pour vos soirées lyonnaises.</h2>
            <p>
              Aldo Pizza effectue la livraison gratuite de vos pizzas à domicile ou au bureau, en 45 minutes maximum. La pizzeria dessert Lyon 6e,
              les arrondissements limitrophes, Villeurbanne ainsi que Lyon 5e et 9e selon les zones.
            </p>
            <RevealGroup as="ul" className="story-points" stagger={0.12}>
              <RevealItem as="li">Livraison à domicile ou au bureau.</RevealItem>
              <RevealItem as="li">Vente de pizzas à emporter.</RevealItem>
              <RevealItem as="li">Budget moyen: inférieur à 10 euros.</RevealItem>
            </RevealGroup>
          </Reveal>

          <div className="info-grid">
            <Reveal as="article" className="hours-card" delay={0.1}>
              <span className="eyebrow">Informations</span>
              <h3>Sur place et à emporter</h3>
              <ul className="footer-list">
                <li>
                  <span>Activités</span>
                  <span>Restaurant · Pizzas à emporter</span>
                </li>
                <li>
                  <span>Services</span>
                  <span>Pizzeria · Parking · Livraison</span>
                </li>
                <li>
                  <span>Cuisine</span>
                  <span>Cuisine française</span>
                </li>
              </ul>
            </Reveal>

            <Reveal as="article" className="hours-card" delay={0.2}>
              <span className="eyebrow">Localisation</span>
              <h3>En plein Lyon 6e</h3>
              <ul className="footer-list">
                <li>
                  <span>Adresse</span>
                  <span>93 rue Masséna, 69006 Lyon</span>
                </li>
                <li>
                  <span>Téléphone</span>
                  <span>04 37 24 06 06</span>
                </li>
                <li>
                  <span>Facebook</span>
                  <span>Aldo Pizza</span>
                </li>
              </ul>
            </Reveal>
          </div>
        </section>

        <section className="section" id="avis" aria-labelledby="reviews-title">
          <div className="section-heading">
            <div>
              <Reveal as="span" className="eyebrow">
                Notes et avis
              </Reveal>
              <Reveal as="h2" id="reviews-title" delay={0.08}>
                Ils parlent d’Aldo Pizza.
              </Reveal>
            </div>
            <Reveal as="p" delay={0.16}>
              11 avis recensés. Voici trois témoignages partagés par les clients de la pizzeria.
            </Reveal>
          </div>

          <RevealGroup className="quotes">
            {reviews.map((review) => (
              <RevealItem key={review.author}>
                <TiltCard className="quote-card">
                  <div className="quote-mark" aria-hidden="true">
                    “
                  </div>
                  <p>{review.quote}</p>
                  <strong className="quote-author">{review.author}</strong>
                  <span className="quote-role">Publié le {review.date}</span>
                </TiltCard>
              </RevealItem>
            ))}
          </RevealGroup>
        </section>

        <section className="section contact-grid" id="infos" aria-labelledby="hours-title">
          <Reveal as="article" className="hours-card">
            <span className="eyebrow">Horaires</span>
            <h2 id="hours-title">Ouvert tous les soirs.</h2>
            <ul className="hours-list">
              {hours.map(([day, time]) => (
                <li key={day}>
                  <span>{day}</span>
                  <strong>{time}</strong>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal as="article" className="contact-panel" delay={0.15} id="contact">
            <span className="eyebrow">Contact</span>
            <h2>Commandez votre pizza.</h2>
            <p>Appelez Aldo Pizza pour une commande à emporter, une livraison ou toute question sur la carte.</p>
            <ul className="contact-list">
              <li>
                <span>Téléphone</span>
                <strong>
                  <a href="tel:+33437240606">04 37 24 06 06</a>
                </strong>
              </li>
              <li>
                <span>Adresse</span>
                <strong>93 rue Masséna, 69006 Lyon</strong>
              </li>
              <li>
                <span>Réseau social</span>
                <strong>
                  <a href="https://www.facebook.com" target="_blank" rel="noreferrer">
                    Facebook
                  </a>
                </strong>
              </li>
            </ul>
            <motion.a
              className="button button-primary contact-button"
              href="tel:+33437240606"
              whileHover={{ scale: 1.06, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              Appeler maintenant
            </motion.a>
          </Reveal>
        </section>

        <section className="section" aria-labelledby="location-title">
          <Reveal className="map-card">
            <div className="map-grid" aria-hidden="true"></div>
            <div className="map-pin pin-main" aria-hidden="true"></div>
            <div className="map-pin pin-secondary" aria-hidden="true"></div>
            <div className="map-overlay">
              <strong id="location-title">Aldo Pizza</strong>
              <span>93 rue Masséna, 69006 Lyon</span>
              <a
                className="text-link"
                href="https://www.google.com/maps/search/?api=1&query=93+rue+Mass%C3%A9na+69006+Lyon"
                target="_blank"
                rel="noreferrer"
              >
                Obtenir l’itinéraire
              </a>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="footer">
        <Reveal className="footer-grid">
          <div>
            <span className="brand-name">Aldo Pizza</span>
            <p className="footer-note">Pizzas à emporter et livraison à Lyon 6e.</p>
          </div>
          <ul className="footer-list">
            <li>
              <span>Adresse</span>
              <span>93 rue Masséna, Lyon 6e</span>
            </li>
            <li>
              <span>Téléphone</span>
              <span>04 37 24 06 06</span>
            </li>
            <li>
              <span>Horaires</span>
              <span>Tous les soirs à partir de 18h00</span>
            </li>
          </ul>
        </Reveal>
      </footer>
    </div>
  )
}

export default App
