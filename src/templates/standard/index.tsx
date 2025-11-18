import clsx from "clsx";
import type { ResumeTemplate } from "../resume";
import styles from "./standard.module.scss";

const formatDate = (value: string) => {
  if (!value) return "";
  const [y, m = "01"] = value.split("-");
  const d = new Date(Number(y), Number(m) - 1, 1);
  return d.toLocaleDateString(undefined, { month: "short", year: "numeric" });
};

const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

export const StandardTemplate: ResumeTemplate = ({ resume }) => {
  const { bio, jobs, skills, education } = resume;

  return <>
    <title>{`${bio.name} - Resume`}</title>
    <div className={styles.standardTemplate}>
      <header className={styles.header}>
        <h1 className={styles.name}>{bio.name}</h1>
        <div className={styles.title}>{bio.title}</div>
        <div className={styles.contact}>
          <a href={`mailto:${bio.email}`}>{bio.email}</a>
          <a href={telHref(bio.phone)}>{bio.phone}</a>
          <span>{bio.location}</span>
        </div>
        {bio.links?.length ? (
          <div className={styles.links}>
            {bio.links.map((l) => (
              <a
                key={l.url}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.badge}
              >
                {l.label}
              </a>
            ))}
          </div>
        ) : null}
      </header>

      <section className={`${styles.section} ${styles.summary}`}>
        <h2 className={styles.sectionTitle}>Summary</h2>
        <p>{bio.summary}</p>
      </section>

      <section className={`${styles.section} ${styles.experience}`}>
        <h2 className={styles.sectionTitle}>Experience</h2>
        {jobs.map((job) => (
          <article
            key={`${job.company}-${job.title}-${job.startDate}`}
            className={styles.job}
          >
            <div className={styles.jobHeader}>
              <div className={styles.role}>
                <div className={styles.jobTitle}>{job.title}</div>
                <div className={styles.company}>
                  {job.company} — {job.location}
                </div>
              </div>
              <div className={styles.dates}>
                {formatDate(job.startDate)} —{" "}
                {job.stillEmployed ? "Present" : formatDate(job.endDate)}
              </div>
            </div>

            <p className={styles.duties}>{job.duties}</p>

            {job.projects?.length ? (
              <div className={styles.projects}>
                {job.projects.map((p) => (
                  <div
                    key={`${p.name}-${p.skills}`}
                    className={styles.project}
                  >
                    <div className={styles.projectName}>{p.name}</div>
                    <p className={styles.projectDesc}>{p.description}</p>
                    <p className={styles.projectResp}>{p.responsibilites}</p>
                    {p.skills && (
                      <div className={styles.projectSkills}>
                        {p.skills.split(",").map((s) => (
                          <span key={s.trim()} className={styles.badge}>
                            {s.trim()}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : null}
          </article>
        ))}
      </section>

      {education?.length ? (
        <section className={`${styles.section} ${styles.education}`}>
          <h2 className={styles.sectionTitle}>Education</h2>
          <ul className={styles.eduList}>
            {education.map((e) => (
              <li
                key={`${e.institution}-${e.degree}-${e.startDate}`}
                className={styles.eduItem}
              >
                <div className={styles.eduHeader}>
                  <div className={styles.degree}>
                    {e.degree} in {e.fieldOfStudy}
                    <span className={styles.school}> • {e.institution}</span>
                  </div>
                  <div className={styles.eduDates}>
                    {formatDate(e.startDate)} — {formatDate(e.endDate)}
                  </div>
                </div>
                <div className={styles.eduLocation}>{e.location}</div>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className={`${styles.section} ${styles.skills}`}>
        <h2 className={styles.sectionTitle}>Skills</h2>
        <ul className={styles.skillList}>
          {skills.map((s) => (
            <li key={s.name} className={clsx([styles.skillItem, styles.badge])}>
              <span className={styles.skillName}>{s.name}</span>
              <span className={styles.skillMeta}>
                {s.level} • {s.years} yrs
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  </>;
};
