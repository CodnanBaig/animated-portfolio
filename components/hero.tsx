import Image from "next/image";
import Link from "next/link";
import { profile, projects } from "@/data/portfolio";
import { ArrowUpRight } from "./icons";
import styles from "./hero.module.css";

const highlights = [
  { slug: "mart-fight", index: "01", label: "Browser fighting game", action: "Play Mart Fighter", alt: "Winchy facing Malla in the Constantia Courtyard arena" },
  { slug: "la-martiniere-3d", index: "02", label: "Interactive 3D campus", action: "Explore La Martinière 3D", alt: "The 3D Constantia façade lit after dark at La Martinière College, Lucknow" },
];

export function Hero() {
  const registration = projects.find(({ slug }) => slug === "mart-fight")?.registration;
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      {registration && (
        <a className={styles.registration} href={registration.url}>
          <span className={styles.registrationCopy}>
            <small>{registration.label} · La Martinière alumni</small>
            <strong>Join the Mart Fighter roster</strong>
          </span>
          <span className={styles.registrationAction}>
            <span>Open sign-up form</span><ArrowUpRight size={22} />
          </span>
        </a>
      )}
      <div className={styles.top}>
        <div>
          <p className={styles.role}>{profile.name}<span aria-hidden="true">/</span>{profile.role}</p>
          <h1 id="hero-title">I build things<br /><span>you can explore.</span></h1>
        </div>
        <div className={styles.bio}>
          <p>Play a fighting game set in my school courtyard or explore Constantia in 3D. Both are inspired by La Martinière College, Lucknow.</p>
          <div className={styles.actions}>
            <a href={profile.resumeUrl} download="Adnan_Baig_Resume.pdf">Résumé PDF <span aria-hidden="true">↓</span></a>
            <a href="#work">More work <span aria-hidden="true">↓</span></a>
          </div>
        </div>
      </div>
      <div className={styles.showcase} aria-label="La Martinière projects">
        {highlights.map(({ slug, index, label, action, alt }) => {
          const project = projects.find((item) => item.slug === slug);
          if (!project?.image || !project.liveUrl) return null;
          return (
            <article key={slug} className={styles.card}>
              <p className={styles.kicker}>
                <span><b>{index}</b> {label}</span>
                {project.status && <span className={styles.status}>{project.status}</span>}
              </p>
              <div className={styles.cardBody}>
                <h2>{project.title}</h2>
                <a className={styles.launch} href={project.liveUrl}>{action}<ArrowUpRight size={17} /></a>
              </div>
              <Link href={`/work/${slug}`} className={styles.visual} aria-label={`${project.title} case study`}>
                <Image src={project.image} alt={alt} fill priority={index === "01"} sizes="(max-width: 680px) 100vw, 44vw" />
              </Link>
            </article>
          );
        })}
      </div>
      <div className={styles.details}>
        <span>Building professionally since 2021</span>
        <span>{profile.location} · Open to remote roles</span>
      </div>
    </section>
  );
}
