import {useState} from 'react';
import {CompetenciesSection} from './components/CompetenciesSection';
import {CredentialsSection} from './components/CredentialsSection';
import {CvPreviewModal} from './components/CvPreviewModal';
import {EducationContactSection} from './components/EducationContactSection';
import {ExperienceSection} from './components/ExperienceSection';
import {Footer} from './components/Footer';
import {Hero} from './components/Hero';
import {Navbar} from './components/Navbar';
import {ProjectModal} from './components/ProjectModal';
import {ProjectsSection} from './components/ProjectsSection';
import type {ProjectItem} from './data/profile';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );
  const [cvPreviewOpen, setCvPreviewOpen] = useState(false);

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Navbar />
      <main>
        <Hero onOpenCvPreview={() => setCvPreviewOpen(true)} />
        <ExperienceSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <CompetenciesSection />
        <CredentialsSection />
        <EducationContactSection />
      </main>
      <Footer onOpenCvPreview={() => setCvPreviewOpen(true)} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <CvPreviewModal
        open={cvPreviewOpen}
        onClose={() => setCvPreviewOpen(false)}
      />
    </div>
  );
}
