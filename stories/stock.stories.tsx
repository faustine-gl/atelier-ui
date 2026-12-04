import type { ReactNode } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"

import { Button } from "../registry/atelier/ui/button/button"
import { StatusMark } from "../registry/atelier/ui/status-mark/status-mark"
import { Hero } from "../registry/atelier/sections/hero/hero"
import { StatsBand } from "../registry/atelier/sections/stats-band/stats-band"
import { SessionCalendar } from "../registry/atelier/sections/session-calendar/session-calendar"
import { SessionChart } from "../registry/atelier/sections/session-chart/session-chart"
import { EditorialOpening } from "../registry/atelier/sections/editorial-opening/editorial-opening"
import { RibbonOpening } from "../registry/atelier/sections/ribbon-opening/ribbon-opening"
import { ImageCorridor } from "../registry/atelier/sections/image-corridor/image-corridor"
import { FolderLookbook } from "../registry/atelier/sections/folder-lookbook/folder-lookbook"
import { ProductRail } from "../registry/atelier/sections/product-rail/product-rail"
import { ImmersiveOpening } from "../registry/atelier/sections/immersive-opening/immersive-opening"
import { TiltedGallery } from "../registry/atelier/sections/tilted-gallery/tilted-gallery"
import { HorizontalGallery } from "../registry/atelier/sections/horizontal-gallery/horizontal-gallery"
import { DepthSlider } from "../registry/atelier/sections/depth-slider/depth-slider"
import { ColumnSlider } from "../registry/atelier/sections/column-slider/column-slider"
import { RidgeFooter } from "../registry/atelier/sections/ridge-footer/ridge-footer"
import { LinkFooter } from "../registry/atelier/sections/link-footer/link-footer"
import { RetroGrid } from "../registry/atelier/ui/retro-grid/retro-grid"
import { TeamGrid } from "../registry/atelier/sections/team-grid/team-grid"
import { Testimonials } from "../registry/atelier/sections/testimonials/testimonials"
import { Newsletter } from "../registry/atelier/sections/newsletter/newsletter"
import { ArtworkGrid } from "../registry/atelier/sections/artwork-grid/artwork-grid"
import { IndexList } from "../registry/atelier/sections/index-list/index-list"
import { ArtworkViewer } from "../registry/atelier/sections/artwork-viewer/artwork-viewer"
import { ExhibitionList } from "../registry/atelier/sections/exhibition-list/exhibition-list"
import { CartSummary } from "../registry/atelier/sections/cart-summary/cart-summary"
import { SiteHeader } from "../registry/atelier/sections/site-header/site-header"
import { ContactForm } from "../registry/atelier/sections/contact-form/contact-form"
import { CookieConsent } from "../registry/atelier/sections/cookie-consent/cookie-consent"
import { FaqList } from "../registry/atelier/sections/faq-list/faq-list"
import { NotFound } from "../registry/atelier/sections/not-found/not-found"

type Piece = {
  nom: string
  projet: string
  licence: string
  href: string
  usage: string
}

const enAttente: Piece[] = [
  {
    nom: "Tableau de série",
    projet: "Sport",
    licence: "MIT, shadcn",
    href: "https://ui.shadcn.com/docs/components/table",
    usage: "Noter une séance",
  },
  {
    nom: "Calendrier de la semaine",
    projet: "Sport",
    licence: "MIT, shadcn",
    href: "https://ui.shadcn.com/docs/components/calendar",
    usage: "Planning de la semaine",
  },
  {
    nom: "Courbes de progression",
    projet: "Sport",
    licence: "MIT, shadcn",
    href: "https://ui.shadcn.com/docs/components/chart",
    usage: "Suivi d'allure, de volume ou de poids",
  },
  {
    nom: "Calendrier de saison",
    projet: "Sport",
    licence: "MIT, par composant",
    href: "https://21st.dev/@starc007/components/heat-calendar",
    usage: "Vue de la saison",
  },
  {
    nom: "Barre du bas",
    projet: "Sport",
    licence: "MIT, Magic UI, avec attribution",
    href: "https://magicui.design/docs/components/dock",
    usage: "Navigation sur téléphone",
  },
  {
    nom: "Champs de saisie",
    projet: "Sport",
    licence: "MIT, shadcn",
    href: "https://ui.shadcn.com/docs/components/field",
    usage: "Saisie d'une séance ou d'un repas",
  },
  {
    nom: "Jauge du jour",
    projet: "Sport",
    licence: "MIT, Magic UI, avec attribution",
    href: "https://magicui.design/docs/components/animated-circular-progress-bar",
    usage: "Suivi des repas du jour",
  },
  {
    nom: "Navigation ordinateur",
    projet: "Sport",
    licence: "MIT, shadcn",
    href: "https://ui.shadcn.com/docs/components/sidebar",
    usage: "Passer d'un écran à l'autre",
  },
  {
    nom: "Visionneuse d'œuvre",
    projet: "Artistes",
    licence: "MIT, avec attribution",
    href: "https://photoswipe.com/",
    usage: "Voir une œuvre en grand",
  },
  {
    nom: "Fiche œuvre",
    projet: "Artistes",
    licence: "MIT, shadcn",
    href: "https://ui.shadcn.com/docs/components/dialog",
    usage: "Détail par-dessus une série",
  },
  {
    nom: "Grille de séries",
    projet: "Artistes",
    licence: "MIT, par composant",
    href: "https://21st.dev/@my/components/image-gallery",
    usage: "Accueil et séries",
  },
  {
    nom: "Champs de contact",
    projet: "Artistes",
    licence: "MIT, shadcn",
    href: "https://ui.shadcn.com/docs/components/field",
    usage: "Écrire sans afficher d'adresse",
  },
  {
    nom: "Section contact",
    projet: "Artistes",
    licence: "MIT, par composant",
    href: "https://21st.dev/@kevingirelli/components/contact-form",
    usage: "Nom, message, état d'envoi",
  },
  {
    nom: "Menu mobile",
    projet: "Artistes",
    licence: "MIT, shadcn",
    href: "https://ui.shadcn.com/docs/components/sheet",
    usage: "Navigation sur téléphone",
  },
  {
    nom: "Défilement de série",
    projet: "Artistes",
    licence: "MIT, avec attribution",
    href: "https://www.embla-carousel.com/",
    usage: "Une œuvre après l'autre",
  },
  {
    nom: "Lignes d'atelier",
    projet: "Artistes",
    licence: "MIT, shadcn",
    href: "https://ui.shadcn.com/docs/components/separator",
    usage: "Horaires et lieu",
  },
]

function Toile({ motif }: { motif: "figure" | "cime" | "table" | "dos" }) {
  return (
    <svg viewBox="0 0 3 4" aria-hidden="true" className="block h-full w-full text-accent">
      {motif === "figure" ? (
        <>
          <rect width="3" height="4" fill="currentColor" opacity="0.14" />
          <rect x="0.7" width="0.9" height="4" fill="currentColor" opacity="0.78" />
          <rect x="1.9" width="0.28" height="4" fill="currentColor" opacity="0.42" />
        </>
      ) : null}
      {motif === "cime" ? (
        <>
          <rect width="3" height="4" fill="currentColor" opacity="0.16" />
          <polygon points="0,4 1.5,1.15 3,4" fill="currentColor" opacity="0.74" />
        </>
      ) : null}
      {motif === "table" ? (
        <>
          <rect width="3" height="4" fill="currentColor" opacity="0.08" />
          <rect y="1.35" width="3" height="0.7" fill="currentColor" opacity="0.3" />
          <rect y="2.25" width="3" height="1.75" fill="currentColor" opacity="0.66" />
        </>
      ) : null}
      {motif === "dos" ? (
        <>
          <rect width="3" height="4" fill="currentColor" opacity="0.12" />
          <polygon points="0,0 2.2,0 0,3.1" fill="currentColor" opacity="0.24" />
          <polygon points="0.4,4 3,0.9 3,4" fill="currentColor" opacity="0.7" />
        </>
      ) : null}
    </svg>
  )
}

function Feuille({ motif }: { motif: "cendre" | "trait" | "encre" }) {
  const label =
    motif === "cendre"
      ? "Aplat de cendre sur la feuille"
      : motif === "trait"
        ? "Traits posés sur la feuille"
        : "Lavis d'encre en deux blocs"
  return (
    <svg viewBox="0 0 8 5" role="img" aria-label={label} className="bg-surface text-accent">
      {motif === "cendre" ? (
        <>
          <rect width="8" height="5" fill="currentColor" opacity="0.08" />
          <circle cx="3.2" cy="2.6" r="1.4" fill="currentColor" opacity="0.35" />
          <circle cx="4.8" cy="2.2" r="1.1" fill="currentColor" opacity="0.55" />
        </>
      ) : null}
      {motif === "trait" ? (
        <>
          <rect width="8" height="5" fill="currentColor" opacity="0.06" />
          <path d="M1 3.4 H7 M1.4 1.6 L6.2 4" fill="none" stroke="currentColor" strokeWidth="0.12" />
        </>
      ) : null}
      {motif === "encre" ? (
        <>
          <rect width="8" height="5" fill="currentColor" opacity="0.08" />
          <rect x="1" y="0.8" width="3.2" height="3.4" fill="currentColor" opacity="0.45" />
          <rect x="3.4" y="1.6" width="2.6" height="1.8" fill="currentColor" opacity="0.22" />
        </>
      ) : null}
    </svg>
  )
}

function Vetement({ forme }: { forme: "manteau" | "chemise" | "pantalon" | "robe" }) {
  return (
    <svg viewBox="0 0 4 4" aria-hidden="true" className="h-auto w-full rounded-control bg-surface text-accent">
      <rect width="4" height="4" fill="currentColor" opacity="0.12" />
      {forme === "manteau" ? (
        <path d="M0.5 1.2 L1.4 0.7 H2.6 L3.5 1.2 L3.3 3.5 H0.7 Z" fill="none" stroke="currentColor" strokeWidth="0.08" />
      ) : null}
      {forme === "chemise" ? (
        <path d="M1.4 0.6 L2 1.1 L2.6 0.6 M1.2 1.2 H2.8 L3 3.5 H1 Z" fill="none" stroke="currentColor" strokeWidth="0.08" />
      ) : null}
      {forme === "pantalon" ? (
        <path d="M1.2 0.8 H1.9 L2 3.5 H1.3 Z M2.1 0.8 H2.8 L2.7 3.5 H2 Z" fill="none" stroke="currentColor" strokeWidth="0.08" />
      ) : null}
      {forme === "robe" ? (
        <path d="M1.5 0.7 H2.5 L3.2 3.5 H0.8 Z" fill="none" stroke="currentColor" strokeWidth="0.08" />
      ) : null}
    </svg>
  )
}

function Seance() {
  return (
    <svg viewBox="0 0 4 3" role="img" aria-label="Piste de la séance, trois longueurs" className="bg-surface text-accent">
      <rect width="4" height="3" fill="currentColor" opacity="0.12" />
      <path d="M0.4 2.2 H3.6 M0.4 1.5 H2.4 M0.4 0.8 H1.6" fill="none" stroke="currentColor" strokeWidth="0.12" />
    </svg>
  )
}

function Legende({ children }: { children: string }) {
  return (
    <p className="border-t border-border bg-surface px-atelier-4 py-atelier-3 font-body text-atelier-sm text-text-muted md:px-atelier-6">
      {children}
    </p>
  )
}

function Projet({
  id,
  theme,
  titre,
  children,
}: {
  id: string
  theme: string
  titre: string
  children: ReactNode
}) {
  return (
    <section id={id} data-theme={theme} className="scroll-mt-0 border-t border-border bg-surface text-text">
      <h2 className="border-b border-border px-atelier-4 py-atelier-4 font-display text-atelier-lg md:px-atelier-6">
        {titre}
      </h2>
      {children}
    </section>
  )
}

function Stock() {
  return (
    <div className="bg-surface font-body text-text">
      <header className="px-atelier-4 py-atelier-6 md:px-atelier-6">
        <h1 className="font-display text-atelier-lg">Le stock</h1>
        <p className="mt-atelier-3 max-w-prose text-text-muted">
          Trois projets, dessinés avec leurs pièces. Le thème change la couleur. En bas, les pièces qui ne sont pas encore codées.
        </p>
        <p className="mt-atelier-4 flex flex-wrap gap-x-atelier-4 gap-y-atelier-2">
          <a className="underline underline-offset-4" href="#artistes">Artistes</a>
          <a className="underline underline-offset-4" href="#sport">Sport</a>
          <a className="underline underline-offset-4" href="?path=/story/stock-page-sport--page" target="_parent">
            Page Sport assemblée
          </a>
          <a className="underline underline-offset-4" href="#boutique">Boutique</a>
          <a className="underline underline-offset-4" href="#attente">Pas encore dessinées</a>
        </p>
      </header>
      <SiteHeader
        name="Atelier"
        links={[
          { label: "Salles", href: "#artistes" },
          { label: "Séances", href: "#sport" },
          { label: "Boutique", href: "#boutique" },
        ]}
        activeHref="#artistes"
        action={{ label: "Écrire", href: "#ecrire" }}
      />
      <p className="border-b border-border px-atelier-4 py-atelier-2 font-body text-atelier-sm text-text-muted md:px-atelier-6">
        En-tête
      </p>
      <ContactForm title="Écrire à l'atelier" />
      <p className="border-b border-border px-atelier-4 py-atelier-2 font-body text-atelier-sm text-text-muted md:px-atelier-6">
        Contact
      </p>
      <CookieConsent
        title="Cookies"
        description="Le bandeau reste ouvert tant qu'aucun choix n'est enregistré."
        categories={[
          { id: "necessaires", name: "Nécessaires", description: "Session.", required: true },
          { id: "mesure", name: "Mesure", description: "Visites." },
        ]}
        storageKey="atelier-stock-cookies"
      />
      <p className="border-b border-border px-atelier-4 py-atelier-2 font-body text-atelier-sm text-text-muted md:px-atelier-6">
        Cookies
      </p>
      <FaqList
        title="Questions"
        items={[
          { id: "visite", question: "Peut-on venir sans rendez-vous ?", answer: "Oui, les après-midi." },
          { id: "duree", question: "Combien de temps dure une visite ?", answer: "Le temps de faire le tour des salles." },
        ]}
      />
      <p className="border-b border-border px-atelier-4 py-atelier-2 font-body text-atelier-sm text-text-muted md:px-atelier-6">
        Questions
      </p>
      <NotFound
        title="Cette adresse n'ouvre rien"
        action={<a href="#artistes">Revenir aux salles</a>}
      >
        La page demandée n'est pas dans l'atelier.
      </NotFound>
      <p className="border-b border-border px-atelier-4 py-atelier-2 font-body text-atelier-sm text-text-muted md:px-atelier-6">
        Page introuvable
      </p>

      <Projet id="artistes" theme="artistes" titre="Artistes, papier et rouge">
        <RibbonOpening
          name="Atelier des peintres"
          disposition="cote"
          works={[
            { id: "figure", title: "Figure debout contre le mur", media: <Toile motif="figure" /> },
            { id: "cime", title: "Cime verte après l'averse", media: <Toile motif="cime" /> },
            { id: "table", title: "Table près de la fenêtre nord", media: <Toile motif="table" /> },
            { id: "dos", title: "Portrait de dos au matin", media: <Toile motif="dos" /> },
          ]}
        >
          Le nom reste à côté des toiles. Chaque titre est déjà écrit.
        </RibbonOpening>
        <Legende>Ruban d'ouverture</Legende>

        <EditorialOpening
          title="La salle est ouverte le jeudi"
          variant="band"
          media={<Toile motif="cime" />}
          entries={[
            { title: "Série en cours", detail: "Quatre toiles au mur nord" },
            { title: "Visite de l'atelier", detail: "Sur rendez-vous, l'après-midi" },
            { title: "Voir les peintures", detail: "Juste en dessous", href: "#peintures" },
          ]}
        >
          Le bandeau prend le rouge du ruban. Le titre traverse la page, le texte reste à côté du visuel.
        </EditorialOpening>
        <Legende>Ouverture éditoriale</Legende>

        <div id="peintures">
          <ImageCorridor
            title="Peintures accrochées dans l'atelier"
            variant="grid"
            works={[
              { title: "Figure debout contre le mur d'atelier", detail: "Huile sur toile, format vertical", media: <Toile motif="figure" /> },
              { title: "Cime verte après l'averse", detail: "Huile sur toile, format paysage", media: <Toile motif="cime" /> },
              { title: "Table près de la fenêtre nord", detail: "Huile sur toile, format presque carré", media: <Toile motif="table" /> },
            ]}
          >
            Chaque toile reste en place, avec son titre juste en dessous.
          </ImageCorridor>
        </div>
        <Legende>Couloir d'images, grille</Legende>

        <FolderLookbook
          title="Chemise des travaux sur papier"
          variant="eventail"
          defaultOpen
          works={[
            { title: "Cendre déposée sur papier vergé", media: <Feuille motif="cendre" /> },
            { title: "Trait du matin dans l'atelier nord", media: <Feuille motif="trait" /> },
            { title: "Encre diluée le long des quais", media: <Feuille motif="encre" /> },
          ]}
        />
        <Legende>Chemise de portfolio, ouverte</Legende>

        <ImmersiveOpening
          title="La salle s'ouvre"
          detail="La toile grandit pendant la descente."
          media={<Toile motif="cime" />}
        />
        <Legende>Ouverture immersive</Legende>

        <TiltedGallery
          title="La galerie avance"
          works={[
            { title: "Cime après l'averse", media: <Toile motif="cime" /> },
            { title: "Table près de la fenêtre", media: <Toile motif="table" /> },
            { title: "Portrait de dos", media: <Toile motif="dos" /> },
          ]}
        >
          Les œuvres défilent. Leurs titres restent en liste.
        </TiltedGallery>
        <Legende>Galerie penchée</Legende>

        <HorizontalGallery
          title="Cadres de la salle"
          works={[
            { title: "Cime après l'averse", format: "portrait", media: <Toile motif="cime" /> },
            { title: "Table près de la fenêtre", format: "paysage", media: <Toile motif="table" /> },
            { title: "Portrait de dos", format: "grand", media: <Toile motif="dos" /> },
          ]}
        />
        <Legende>Galerie horizontale</Legende>

        <DepthSlider
          title="Entrer dans la série"
          works={[
            { title: "Cime après l'averse", media: <Toile motif="cime" /> },
            { title: "Table près de la fenêtre", media: <Toile motif="table" /> },
            { title: "Portrait de dos", media: <Toile motif="dos" /> },
          ]}
        />
        <Legende>Slider en profondeur</Legende>

        <ColumnSlider
          title="Trois toiles à la fois"
          works={[
            { title: "Cime après l'averse", media: <Toile motif="cime" /> },
            { title: "Table près de la fenêtre", media: <Toile motif="table" /> },
            { title: "Portrait de dos", media: <Toile motif="dos" /> },
          ]}
        />
        <Legende>Slider en colonnes</Legende>
        <IndexList
          title="Œuvres de la salle"
          works={[
            { title: "Cime après l'averse", detail: "Huile", media: <Toile motif="cime" /> },
            { title: "Table près de la fenêtre", detail: "Huile", media: <Toile motif="table" /> },
            { title: "Portrait de dos", detail: "Huile", media: <Toile motif="dos" /> },
          ]}
        />
        <Legende>Liste d'accueil</Legende>
        <ArtworkViewer
          title="Cime après l'averse"
          caption="Huile, format vertical."
          media={<Toile motif="cime" />}
        />
        <Legende>Visionneuse d'œuvre</Legende>
        <ExhibitionList
          title="Expositions"
          rows={[
            { id: "printemps", title: "Salle du jeudi", place: "Rue des peintres", dates: "mars à juin" },
            { id: "hiver", title: "Papiers", place: "La réserve", dates: "janvier à février" },
          ]}
        />
        <Legende>Liste d'expositions</Legende>
        <ArtworkGrid
          title="Série au mur"
          variant="reguliere"
          works={[
            { title: "Cime après l'averse", media: <Toile motif="cime" /> },
            { title: "Table près de la fenêtre", media: <Toile motif="table" /> },
            { title: "Portrait de dos", media: <Toile motif="dos" /> },
          ]}
        />
        <Legende>Grille d'œuvres</Legende>
      </Projet>

      <Projet id="sport" theme="sport" titre="Sport, cobalt et citron">
        <Hero
          title="La séance du matin est prête"
          variant="media"
          media={<Seance />}
          action={
            <>
              <Button>Enregistrer la séance</Button>
              <Button variant="secondary">Garder pour plus tard</Button>
            </>
          }
        >
          Le panneau prend le cobalt. Le second bouton prend le citron.
        </Hero>
        <div className="flex flex-wrap items-center gap-atelier-4 border-t border-border px-atelier-4 py-atelier-4 md:px-atelier-6">
          <StatusMark status="busy" label="Lecture de la séance en cours" />
          <StatusMark status="done" label="Séance enregistrée" />
          <StatusMark status="idle" label="En attente de la séance suivante" />
        </div>
        <Legende>Ouverture de page, bouton, marque de statut</Legende>
        <StatsBand
          title="Repères de la séance"
          marks={[
            { id: "tours", label: "Tours", value: "Quatre", note: "Chiffre fictif" },
            { id: "duree", label: "Durée", value: "Quarante-deux minutes", note: "Durée fictive" },
          ]}
        />
        <Legende>Bande de repères</Legende>
        <SessionCalendar
          title="Semaine"
          markedDay="jeudi"
          days={["lundi", "jeudi", "samedi"]}
          sessions={[
            { id: "fond", day: "lundi", title: "Fond" },
            { id: "seuil", day: "jeudi", title: "Seuil" },
            { id: "long", day: "samedi", title: "Sortie longue" },
          ]}
        />
        <Legende>Calendrier de séances</Legende>
        <SessionChart
          title="Allure de la semaine"
          description="Valeurs fictives, reprises dans le tableau."
          unit="min"
          points={[
            { label: "lundi", value: 42 },
            { label: "jeudi", value: 36 },
            { label: "samedi", value: 55 },
          ]}
        />
        <Legende>Courbe de séances</Legende>
      </Projet>

      <Projet id="boutique" theme="neutre" titre="Boutique, thème neutre en attendant">
        <ProductRail
          title="Pièces de la boutique sur le rail"
          variant="fitting"
          products={[
            { id: "manteau", name: "Manteau croisé en laine", price: "Prix fictif : cent vingt euros", media: <Vetement forme="manteau" /> },
            { id: "chemise", name: "Chemise à col officier", price: "Prix fictif : soixante-quatre euros", media: <Vetement forme="chemise" /> },
            { id: "pantalon", name: "Pantalon à pinces", price: "Prix fictif : quatre-vingt-dix euros", media: <Vetement forme="pantalon" /> },
            { id: "robe", name: "Robe droite en toile", price: "Prix fictif : cent quarante euros", media: <Vetement forme="robe" /> },
          ]}
        >
          La pièce retenue est en grand. Les autres restent sur le rail, avec leur nom.
        </ProductRail>
        <Legende>Rail de produits</Legende>
        <CartSummary
          title="Le panier"
          total="Total fictif : deux cent dix euros"
          lines={[
            { id: "manteau", name: "Manteau croisé en laine", price: "Prix fictif : cent vingt euros", quantity: 1 },
            { id: "chemise", name: "Chemise à col officier", price: "Prix fictif : quatre-vingt-dix euros", quantity: 1 },
          ]}
        />
        <Legende>Panier</Legende>
      </Projet>

      <section className="border-t border-border bg-surface px-atelier-4 py-atelier-6 md:px-atelier-6">
        <TeamGrid
          title="L'atelier"
          people={[
            { name: "Léa Martin", role: "Peinture" },
            { name: "Nora Belkacem", role: "Accueil" },
          ]}
        />
        <p className="mt-atelier-3 font-body text-atelier-sm text-text-muted">Grille d'équipe</p>
        <Testimonials
          title="Ce qu'on en dit"
          variant="stack"
          quotes={[
            {
              text: "Citation fictive. La salle est claire, les toiles sont à hauteur des yeux.",
              name: "Inès Vidal",
              role: "Visiteuse",
            },
          ]}
        />
        <p className="mt-atelier-3 font-body text-atelier-sm text-text-muted">Témoignages</p>
        <Newsletter title="Les nouvelles de l'atelier" description="Une adresse, rien ne part de cette page." />
        <p className="mt-atelier-3 font-body text-atelier-sm text-text-muted">Infolettre</p>
      </section>
      <section className="border-t border-border">
        <RetroGrid>
          <div className="flex min-h-64 flex-col justify-end px-atelier-4 py-atelier-6 md:px-atelier-6">
            <h2 className="font-display text-atelier-lg">Un sol pour n'importe quelle page</h2>
            <p className="mt-atelier-2 max-w-prose text-text-muted">
              La grille reste derrière le texte.
            </p>
          </div>
        </RetroGrid>
        <p className="border-t border-border bg-surface px-atelier-4 py-atelier-3 font-body text-atelier-sm text-text-muted md:px-atelier-6">
          Grille rétro
        </p>
      </section>
      <section className="border-t border-border">
        <h2 className="px-atelier-4 pt-atelier-6 font-display text-atelier-lg md:px-atelier-6">
          Pied de page, tous les projets
        </h2>
        <RidgeFooter
          name="Atelier du jeudi"
          detail="Les crêtes prennent la couleur du thème."
          columns={[
            {
              title: "Salles",
              links: [
                { label: "Peintures", href: "#peintures" },
                { label: "Papiers", href: "#papiers" },
              ],
            },
            {
              title: "Visite",
              links: [{ label: "Le jeudi", href: "#jeudi" }],
            },
            {
              title: "Atelier",
              links: [{ label: "Écrire", href: "#ecrire" }],
            },
          ]}
        />
        <p className="border-t border-border bg-surface px-atelier-4 py-atelier-3 font-body text-atelier-sm text-text-muted md:px-atelier-6">
          Pied de crêtes
        </p>
        <LinkFooter
          name="Atelier du jeudi"
          columns={[
            {
              title: "Salles",
              links: [
                { label: "Peintures", href: "#peintures" },
                { label: "Papiers", href: "#papiers" },
              ],
            },
            {
              title: "Visite",
              links: [{ label: "Le jeudi", href: "#jeudi" }],
            },
          ]}
        />
        <p className="border-t border-border bg-surface px-atelier-4 py-atelier-3 font-body text-atelier-sm text-text-muted md:px-atelier-6">
          Pied de liens
        </p>
      </section>
      <section id="attente" className="scroll-mt-0 border-t border-border bg-surface px-atelier-4 py-atelier-6 md:px-atelier-6">
        <h2 className="font-display text-atelier-lg">Pas encore dessinées</h2>
        <p className="mt-atelier-3 max-w-prose text-text-muted">
          Ces pièces sont repérées. Elles n'ont pas de dessin tant qu'un message ne demande pas de les intégrer.
        </p>
        <ul className="mt-atelier-4 max-w-3xl">
          {enAttente.map((piece) => (
            <li key={piece.nom} className="border-b border-border py-atelier-3">
              <a className="underline underline-offset-4" href={piece.href}>
                {piece.nom}
              </a>
              <span className="text-text-muted">
                {" "}
                {piece.projet}. {piece.licence}. {piece.usage}.
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

const meta = {
  title: "Stock/Le stock",
  component: Stock,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Stock>

export default meta

type Story = StoryObj<typeof meta>

export const ThemesEtPieces: Story = {}
