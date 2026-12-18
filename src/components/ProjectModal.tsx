import type { Project } from '../data/site'
import { Cover } from './Projects'
import { Modal } from './ui'

export default function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <Modal titleId="pm-title" closeLabel="Close project details" onClose={onClose}>
      <Cover p={project} className="aspect-[16/8]" />
      <div className="p-7 md:p-9">
        <p className="font-medium text-ultra">{project.category}</p>
        <h3 id="pm-title" className="mt-1 font-display text-3xl font-extrabold">{project.title}</h3>
        <p className="mt-4 leading-relaxed text-ink/80">{project.details}</p>
        <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
          <div><dt className="text-ink/50">Role</dt><dd className="font-semibold">{project.role}</dd></div>
          <div><dt className="text-ink/50">Year</dt><dd className="font-semibold">{project.year}</dd></div>
        </dl>
        <ul className="mt-5 flex flex-wrap gap-2">{project.tools.map(t => <li key={t} className="rounded-full bg-mist px-3 py-1 text-sm font-medium">{t}</li>)}</ul>
        {project.link && <a href={project.link} target="_blank" rel="noreferrer" className="mt-7 inline-block rounded-full bg-ink px-6 py-3 font-semibold text-white hover:bg-ultra">Visit live project</a>}
      </div>
    </Modal>
  )
}
