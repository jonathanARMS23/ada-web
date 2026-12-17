import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowUpRight, Code2, Layers3, Terminal } from 'lucide-react'
import { Footer } from '@/components/landing/Footer'
import { BYARMS, CORE_ARCHIVE, CORE_DOCS, CORE_RELEASE, CORE_REPO, CORE_VERSION, coreFeatures, saasFeatures } from '@/lib/ada-products'
import styles from './products.module.css'

const demo = `work=$(mktemp -d)
npm install --prefix "$work" --offline --ignore-scripts --no-audit --no-fund \\\
  ./${CORE_ARCHIVE}
ada="$work/node_modules/.bin/ada-core-historical"
adapter="$work/node_modules/@byarms/ada-core-historical/examples/offline-review.cjs"
"$ada" plan "$work/profile" review
"$ada" run "$work/profile" review "$adapter" 'Examiner un projet fictif'`

function Capabilities({ items }: { items: ReadonlyArray<readonly [string, string]> }) {
  return (
    <dl className={styles.capabilities}>
      {items.map(([title, description]) => (
        <div key={title}>
          <dt>{title}</dt>
          <dd>{description}</dd>
        </div>
      ))}
    </dl>
  )
}

export default function LandingPage() {
  return (
    <div className={styles.site}>
      <header className={styles.header}>
        <div className={styles.shell}>
          <Link href="/" className={styles.brand}>
            <Image src="/ada-logo.png" alt="" width={36} height={36} priority />
            <span>ADA <small>par ByARMS</small></span>
          </Link>
          <nav aria-label="Navigation principale">
            <a href="#core">Core</a>
            <a href="#saas">SaaS</a>
            <Link href="/docs">Docs</Link>
          </nav>
        </div>
      </header>

      <main>
        <section className={styles.hero}>
          <div className={styles.shell}>
            <h1>L’orchestration IA,<br /><em>du terminal à l’équipe.</em></h1>
            <p>Planifiez, exécutez et reprenez vos tâches de développement avec ADA Core. Retrouvez le même moteur dans ADA SaaS, l’espace de travail commercial de ByARMS.</p>
            <div className={styles.choices}>
              <a href="#essai"><Code2 size={22} aria-hidden /><span><strong>Essayer ADA Core</strong><small>Open source · Apache-2.0</small></span><ArrowDown size={18} aria-hidden /></a>
              <a href="#saas"><Layers3 size={22} aria-hidden /><span><strong>Découvrir ADA SaaS</strong><small>Offre payante · Code propriétaire</small></span><ArrowDown size={18} aria-hidden /></a>
            </div>
          </div>
        </section>

        <section id="core" className={styles.section}>
          <div className={styles.shell}>
            <div className={styles.sectionHead}>
              <div><span className={styles.label}>Open source · Apache-2.0</span><h2>ADA Core</h2></div>
              <p>Un moteur local avec des plans inspectables, un état persistant et des fournisseurs interchangeables.</p>
            </div>
            <div id="essai" className={styles.trial}>
              <div className={styles.trialCopy}>
                <h3>Cinq minutes, sans compte ni clé</h3>
                <p>Téléchargez l’archive officielle <code>{CORE_VERSION}</code> dans votre dossier courant. Avec Node.js 22.14+, npm et un terminal macOS ou Linux, lancez la revue simulée hors ligne.</p>
                <a className={styles.primaryLink} href={CORE_RELEASE}>Télécharger la préversion <ArrowUpRight size={16} aria-hidden /></a>
                <a className={styles.textLink} href={CORE_REPO}>Voir le code sur GitHub <ArrowUpRight size={15} aria-hidden /></a>
              </div>
              <div className={styles.terminal}>
                <div><Terminal size={17} aria-hidden /> Essai CLI</div>
                <pre tabIndex={0}><code>{demo}</code></pre>
                <p><span>completed</span> · phases <code>diff</code> et <code>review</code></p>
              </div>
            </div>
            <Capabilities items={coreFeatures} />
            <a className={styles.textLink} href={CORE_DOCS}>Lire la documentation du Core <ArrowUpRight size={15} aria-hidden /></a>
          </div>
        </section>

        <section id="saas" className={`${styles.section} ${styles.saas}`}>
          <div className={styles.shell}>
            <div className={styles.sectionHead}>
              <div><span className={styles.label}>Offre payante · Code propriétaire</span><h2>ADA SaaS</h2></div>
              <div><p>Gérez les tâches, la documentation, le design et Git dans ADA Desktop. Prolongez le travail avec les espaces d’équipe, la synchronisation et ADA Remote.</p>
                <a className={styles.textLink} href={BYARMS}>Contacter ByARMS pour une démonstration <ArrowUpRight size={15} aria-hidden /></a>
              </div>
            </div>
            <figure className={styles.product}>
              <Image src="/ada-saas-desktop.png" width={1774} height={887} sizes="(max-width: 760px) 100vw, 1120px" alt="Aperçu des écrans Nouvelle tâche et Paramètres dans ADA Desktop" />
              <figcaption>ADA Desktop · Illustration issue de captures du produit</figcaption>
            </figure>
            <Capabilities items={saasFeatures} />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
