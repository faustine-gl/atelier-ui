import type { Meta, StoryObj } from "@storybook/react-vite"

import { Button } from "../registry/atelier/ui/button/button"
import { StatusMark } from "../registry/atelier/ui/status-mark/status-mark"
import { ContactForm } from "../registry/atelier/sections/contact-form/contact-form"
import { CookieConsent } from "../registry/atelier/sections/cookie-consent/cookie-consent"
import { FaqList } from "../registry/atelier/sections/faq-list/faq-list"
import { Hero } from "../registry/atelier/sections/hero/hero"
import { LinkFooter } from "../registry/atelier/sections/link-footer/link-footer"
import { Newsletter } from "../registry/atelier/sections/newsletter/newsletter"
import { SessionCalendar } from "../registry/atelier/sections/session-calendar/session-calendar"
import { SessionChart } from "../registry/atelier/sections/session-chart/session-chart"
import { SiteHeader } from "../registry/atelier/sections/site-header/site-header"
import { StatsBand } from "../registry/atelier/sections/stats-band/stats-band"
import { TeamGrid } from "../registry/atelier/sections/team-grid/team-grid"
import { Testimonials } from "../registry/atelier/sections/testimonials/testimonials"

function Piste() {
  return (
    <svg viewBox="0 0 4 3" role="img" aria-label="Piste, trois longueurs" className="bg-accent text-accent-text">
      <rect width="4" height="3" fill="currentColor" opacity="0.12" />
      <path d="M0.4 2.2 H3.6 M0.4 1.5 H2.4 M0.4 0.8 H1.6" fill="none" stroke="currentColor" strokeWidth="0.12" />
    </svg>
  )
}

function PageSport() {
  return (
    <div id="haut" data-theme="sport" className="bg-surface font-body text-text">
      <SiteHeader
        name="Salle du matin"
        homeHref="#haut"
        activeHref="#semaine"
        links={[
          { label: "Séance", href: "#semaine" },
          { label: "Semaine", href: "#semaine-calendrier" },
          { label: "Équipe", href: "#equipe" },
          { label: "Questions", href: "#questions" },
        ]}
        action={{ label: "Écrire", href: "#ecrire" }}
      />
      <main>
        <Hero
          title="La séance du matin est ouverte"
          variant="media"
          media={<Piste />}
          action={
            <>
              <Button asChild>
                <a href="#semaine-calendrier">Voir la semaine</a>
              </Button>
              <Button variant="secondary" asChild>
                <a href="#ecrire">Écrire au coach</a>
              </Button>
            </>
          }
        >
          Le cobalt porte l'action. Le citron reste le second plan.
        </Hero>
        <div className="flex flex-wrap items-center gap-atelier-4 border-b border-border px-atelier-4 py-atelier-4 md:px-atelier-6">
          <StatusMark status="busy" label="Lecture de la séance en cours" />
          <StatusMark status="done" label="Séance enregistrée" />
          <StatusMark status="idle" label="En attente de la séance suivante" />
        </div>

        <div id="semaine">
          <StatsBand
            title="Repères de la séance"
            layout="grid"
            marks={[
              { id: "tours", label: "Tours", value: "Quatre", note: "Chiffre fictif" },
              { id: "duree", label: "Durée", value: "Quarante-deux minutes", note: "Durée fictive" },
              { id: "allure", label: "Allure", value: "Soutenue", note: "Repère fictif" },
              { id: "groupe", label: "Groupe", value: "Piste couverte", note: "Lieu fictif" },
            ]}
          />
        </div>

        <div id="semaine-calendrier">
          <SessionCalendar
            title="Semaine"
            markedDay="jeudi"
            days={["lundi", "mardi", "jeudi", "samedi"]}
            sessions={[
              { id: "fond", day: "lundi", title: "Fond" },
              { id: "cote", day: "mardi", title: "Côtes" },
              { id: "seuil", day: "jeudi", title: "Seuil" },
              { id: "long", day: "samedi", title: "Sortie longue" },
            ]}
          />
        </div>

        <SessionChart
          title="Allure de la semaine"
          description="Valeurs fictives, reprises dans le tableau."
          unit="min"
          markers="marked"
          points={[
            { label: "lundi", value: 42 },
            { label: "mardi", value: 28 },
            { label: "jeudi", value: 36 },
            { label: "samedi", value: 55 },
          ]}
        />

        <Testimonials
          title="Ce qu'ils en disent"
          variant="stack"
          quotes={[
            {
              text: "Le jeudi, la piste est à moi.",
              name: "Inès",
              role: "Citation fictive, coureuse",
            },
            {
              text: "Le groupe tient le rythme sans se presser.",
              name: "Marc",
              role: "Citation fictive, coureur",
            },
          ]}
        />

        <div id="equipe">
          <TeamGrid
            title="L'équipe du matin"
            variant="compact"
            people={[
              { name: "Léa Martin", role: "Coach" },
              { name: "Hugo Bernard", role: "Préparation" },
              { name: "Amina Costa", role: "Accueil" },
            ]}
          />
        </div>

        <div id="questions">
          <FaqList
            title="Questions"
            items={[
              {
                id: "premier",
                question: "Peut-on venir pour une première séance ?",
                answer: "Oui. La séance du jeudi accueille les nouveaux.",
              },
              {
                id: "affaires",
                question: "Que faut-il apporter ?",
                answer: "Des chaussures de piste et une gourde.",
              },
            ]}
          />
        </div>

        <Newsletter
          title="Le compte rendu du jeudi"
          description="Une note après la séance. Aucun message ne part de cette page."
        />

        <div id="ecrire">
          <ContactForm title="Écrire au coach" variant="stacked">
            Le message reste sur cette page.
          </ContactForm>
        </div>
      </main>
      <LinkFooter
        name="Salle du matin"
        detail="Séances sur piste couverte."
        columns={[
          {
            title: "Séances",
            links: [
              { label: "Repères", href: "#semaine" },
              { label: "Semaine", href: "#semaine-calendrier" },
            ],
          },
          {
            title: "Salle",
            links: [
              { label: "Équipe", href: "#equipe" },
              { label: "Questions", href: "#questions" },
              { label: "Écrire", href: "#ecrire" },
            ],
          },
        ]}
      />
      <div className="border-t border-border px-atelier-4 py-atelier-6 md:px-atelier-6">
        <CookieConsent
          title="Cookies"
          description="Le bandeau reste ouvert tant qu'aucun choix n'est enregistré."
          variant="bande"
          open
          categories={[
            { id: "necessaires", name: "Nécessaires", description: "Session.", required: true },
            { id: "mesure", name: "Mesure", description: "Visites." },
          ]}
          storageKey="atelier-page-sport"
        />
      </div>
    </div>
  )
}

const meta = {
  title: "Stock/Page sport",
  component: PageSport,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof PageSport>

export default meta

type Story = StoryObj<typeof meta>

export const Page: Story = {
  name: "Cobalt et citron",
}
