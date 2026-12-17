import { Link } from 'react-router-dom'
import { FiArrowRight, FiDownload } from 'react-icons/fi'
import MainLayout from '../layouts/MainLayout'
import ProjectGallery from '../components/ProjectGallery'
import { useLanguage } from '../context/LanguageContext'
import { cvUrl } from '../data/cv'
import { experienceImages } from '../data/experience'

const skillCategories = ['backend', 'frontend', 'gis', 'databases', 'ai', 'infra', 'architecture', 'languages']

function BulletList({ items, className = '' }) {
  if (!items?.length) return null
  return (
    <ul className={`flex flex-col gap-1.5 ${className}`}>
      {items.map((bullet) => (
        <li key={bullet} className="flex gap-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-pitch-500" />
          {bullet}
        </li>
      ))}
    </ul>
  )
}

export default function SobreMi() {
  const { t, lang } = useLanguage()
  const timeline = t('about.timeline')
  const experience = t('about.experience')

  return (
    <MainLayout>
      <div className="mx-auto max-w-3xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-3xl font-bold text-slate-900 dark:text-white md:text-4xl">
            {t('about.title')}
          </h2>
          <a
            href={cvUrl(lang)}
            download
            className="inline-flex items-center gap-1.5 rounded-md bg-pitch-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-pitch-700"
          >
            <FiDownload className="h-4 w-4" /> {t('about.downloadCv')}
          </a>
        </div>
        <div className="mt-4 flex flex-col gap-4">
          {t('about.intro').map((paragraph) => (
            <p key={paragraph} className="leading-relaxed text-slate-600 dark:text-slate-300">
              {paragraph}
            </p>
          ))}
        </div>

        <h3 className="mt-10 font-display text-xl font-bold text-slate-900 dark:text-white">
          {t('about.skillsTitle')}
        </h3>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {skillCategories.map((cat) => {
            const category = t(`about.skills.${cat}`)
            return (
              <div key={cat} className="panel p-4">
                <h4 className="text-sm font-semibold text-pitch-600 dark:text-pitch-400">{category.title}</h4>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className="chip"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>

        <h3 className="mt-10 font-display text-xl font-bold text-slate-900 dark:text-white">
          {t('about.experienceTitle')}
        </h3>
        <div className="panel mt-4 p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h4 className="font-display text-lg font-bold text-slate-900 dark:text-white">{experience.role}</h4>
            <span className="text-xs font-semibold uppercase tracking-wide text-pitch-600 dark:text-pitch-400">
              {experience.period}
            </span>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400">{experience.company}</p>

          <div className="mt-5 flex flex-col divide-y divide-slate-200 dark:divide-white/10">
            {experience.projects.map((project) => (
              <div key={project.id} className="py-5 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <h5 className="font-semibold text-slate-900 dark:text-white">{project.name}</h5>
                  {project.tag && (
                    <span className="text-xs italic text-pitch-600 dark:text-pitch-400">{project.tag}</span>
                  )}
                </div>
                {project.summary && (
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">{project.summary}</p>
                )}
                <BulletList items={project.bullets} className="mt-2" />
                {experienceImages[project.id]?.length > 0 && (
                  <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 dark:border-white/10">
                    <ProjectGallery
                      images={experienceImages[project.id].map((src) => `${import.meta.env.BASE_URL}${src}`)}
                      alt={project.name}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
          {t('about.personalProjectsCta')}{' '}
          <Link
            to="/proyectos"
            className="inline-flex items-center gap-1 font-medium text-pitch-600 hover:underline dark:text-pitch-400"
          >
            {t('about.personalProjectsLink')} <FiArrowRight className="h-3.5 w-3.5" />
          </Link>
        </p>

        <h3 className="mt-10 font-display text-xl font-bold text-slate-900 dark:text-white">
          {t('about.timelineTitle')}
        </h3>
        <div className="panel mt-4 p-5">
          <div className="flex flex-col gap-6 border-l-2 border-pitch-500/30 pl-6">
            {timeline.map((entry) => (
              <div key={entry.title} className="relative">
                <span className="absolute -left-[1.85rem] top-1.5 h-3 w-3 rounded-full bg-pitch-500" />
                <p className="text-xs font-semibold uppercase tracking-wide text-pitch-600 dark:text-pitch-400">
                  {entry.period}
                </p>
                <h4 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
                  {entry.title}
                </h4>
                <p className="text-sm text-slate-500 dark:text-slate-400">{entry.place}</p>
                {entry.description && (
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {entry.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
