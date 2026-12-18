import { PageHead, ProjectGallery } from '../components'

export default function Projects() {
  return (
    <>
      <PageHead title="Projects">Sample concepts showing the kinds of gardens we design.</PageHead>
      <div className="section">
        <ProjectGallery />
      </div>
    </>
  )
}
