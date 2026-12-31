import { BookOpen, ChevronDown, FileText, LayoutGrid, Sparkles } from 'lucide-react'
import type { Project } from '../../data/projects'
import { publicAsset } from '../../utils/assets'

function ResumePreview({ detail }: { detail: boolean }) {
  return (
    <div className="resume-preview">
      <div className="resume-bar">
        <FileText /> Resume workspace <span>Saved</span>
        <b>Export PDF</b>
      </div>
      <div className="resume-content">
        <div className="resume-edit">
          <small>
            <LayoutGrid /> Documents &nbsp; / &nbsp; My resume
          </small>
          <strong>{detail ? 'Writing assistant' : 'Edit resume'}</strong>
          {detail ? (
            <>
              <div className="mock-field">I work on interfaces and also on the APIs they use.</div>
              <div className="mock-ai">
                <Sparkles /> Suggested revision
              </div>
              <div className="mock-field">
                I build interfaces and the APIs that connect them to data.
              </div>
            </>
          ) : (
            <>
              <div className="mock-row">
                Personal details <ChevronDown />
              </div>
              <div className="mock-row">
                Professional summary <ChevronDown />
              </div>
              <div className="mock-field">
                I build interfaces and the APIs that connect them to data.
              </div>
              <div className="mock-ai">
                <Sparkles /> Improve with AI
              </div>
              <div className="mock-row">
                Experience <ChevronDown />
              </div>
            </>
          )}
        </div>
        <div className="paper">
          <div className="paper-name">Your Name</div>
          <div className="paper-meta">Software Developer</div>
          {['Profile', 'Experience', 'Education', 'Skills'].map((item, i) => (
            <div key={item} className="paper-section">
              {item}
              <i />
              <i />
              {i === 1 && (
                <>
                  <i />
                  <i />
                  <i />
                </>
              )}
              <i />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function PublishingPreview({ detail }: { detail: boolean }) {
  return (
    <div className="publication-preview">
      <div className="publication-head">
        <BookOpen /> Journal<div>Index &nbsp; &nbsp; Essays &nbsp; &nbsp; About</div>
      </div>
      <div className="publication-body">
        <img
          src={publicAsset('images/architecture-1120.webp')}
          srcSet={`${publicAsset('images/architecture-480.webp')} 480w, ${publicAsset('images/architecture-1120.webp')} 1120w`}
          sizes="(max-width: 750px) 80vw, 52vw"
          alt=""
          width="1120"
          height="747"
          loading="lazy"
        />
        <div className="publication-copy">
          <small>Architecture &nbsp; / &nbsp; Essay</small>
          <em>
            The shape
            <br />
            of light
          </em>
          <p>A walk through the quiet spaces between concrete, shadow and sky.</p>
        </div>
      </div>
      {detail ? (
        <div className="editor-note">
          The day begins at the edge of the wall. A thin line of sunlight reaches across the floor,
          tracing the curve of the building.
        </div>
      ) : (
        <div className="publication-index">
          Latest stories <span>Architecture</span>
          <span>Design</span>
          <span>Culture</span>
        </div>
      )}
    </div>
  )
}

export function ProjectVisual({ project, detail = false }: { project: Project; detail?: boolean }) {
  return (
    <div
      role="img"
      aria-label={project.imageAlt}
      className={'project-visual ' + project.visual + (detail ? ' detail' : '')}
    >
      <div className="mock-parallax" data-parallax>
        <div className="mock-stage" aria-hidden>
          {project.visual === 'resume' ? (
            <ResumePreview detail={detail} />
          ) : (
            <PublishingPreview detail={detail} />
          )}
        </div>
      </div>
    </div>
  )
}
