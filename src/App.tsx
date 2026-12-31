import { useReducedMotion } from './hooks/useReducedMotion'
import { usePortfolio } from './hooks/usePortfolio'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { Home } from './pages/Home'
import { ProjectDetails } from './pages/ProjectDetails'

export default function App() {
  const reduced = useReducedMotion()
  const project = usePortfolio(reduced)
  return (
    <>
      <Navbar page={project?.slug} />
      <main id="main" tabIndex={-1}>
        {project ? (
          <ProjectDetails key={project.slug} project={project} />
        ) : (
          <Home reduced={reduced} />
        )}
      </main>
      <Footer />
    </>
  )
}
