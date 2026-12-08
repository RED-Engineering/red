import { archiveProjects } from "@/content/work-portfolio";
import type { Locale } from "@/i18n/messages";
import { WorkImage } from "@/components/WorkImage";
import styles from "@/app/work/portfolio.module.css";

export function WorkArchive({ locale }: { locale: Locale }) {
  return (
    <div data-road-dock="" className={styles.sideGallery}>
      {archiveProjects.map((project) => (
        <figure key={project.id}>
          <div className={styles.sideImage} style={{ backgroundColor: project.background }}>
            <WorkImage
              drawing={project.id}
              src={`/work/studies/${project.id}.webp`}
              alt={project.alt[locale]} caption={project.title[locale]} description={project.description[locale]}
              width={project.width} height={project.height} locale={locale}
              sizes="(max-width: 600px) 44vw, (max-width: 950px) 28vw, 18vw"
            />
          </div>
          <figcaption>{project.title[locale]}</figcaption>
        </figure>
      ))}
    </div>
  );
}
