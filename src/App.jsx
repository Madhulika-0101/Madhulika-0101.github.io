import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProjectsSection from './components/ProjectsSection'
import ProjectModal from './components/ProjectModal'
import ResearchSection from './components/ResearchSection'
import BackgroundSection from './components/BackgroundSection'
import ContactSection from './components/ContactSection'
import TinyCat from './components/TinyCat'

const SECTION_IDS = ['systems', 'research', 'background', 'contact']

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null)
  const [activeCategory, setActiveCategory] = useState('All')
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) {
          setActiveSection(visible[0].target.id)
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] },
    )

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen bg-[#0B0D10] text-[#F3F4F6]">
      <Navbar activeSection={activeSection} />
      <main>
        <Hero />
        <ProjectsSection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onSelectProject={setSelectedProject}
        />
        <ResearchSection />
        <BackgroundSection />
      </main>
      <ContactSection />
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <TinyCat />
    </div>
  )
}
