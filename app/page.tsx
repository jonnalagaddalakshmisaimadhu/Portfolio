'use client';
import { useState, useEffect, useCallback } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Certifications from '@/components/Certifications';
import Workflow from '@/components/Workflow';
import Projects from '@/components/Projects';
import ExperienceSection from '@/components/Experience';
import Contact from '@/components/Contact';
import AdminFab from '@/components/AdminFab';
import { getPortfolioData, savePortfolioData, type PortfolioData, type Skill, type Certification, type WorkflowStep, type Project, type Experience, type Message } from '@/lib/store';

export default function Home() {
  const [data, setData] = useState<PortfolioData | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  // Load data on client
  useEffect(() => {
    setData(getPortfolioData());
  }, []);

  // Persist on change
  const update = useCallback((newData: PortfolioData) => {
    setData(newData);
    savePortfolioData(newData);
  }, []);

  if (!data) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-primary)' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: 48, height: 48, border: '3px solid var(--border)', borderTopColor: 'var(--accent-cyan)', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto 16px' }} />
          <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>Loading Portfolio...</p>
        </div>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return (
    <>
      <Navbar />

      <main>
        <Hero
          data={data}
          isAdmin={isAdmin}
        />

        <About
          data={data}
          isAdmin={isAdmin}
          onEdit={(key, value) => { }}
        />

        <ExperienceSection
          data={data}
          isAdmin={isAdmin}
          onUpdate={(experience: Experience[]) => update({ ...data, experience })}
        />

        <Skills
          data={data}
          isAdmin={isAdmin}
          onUpdate={(skills: Skill[]) => update({ ...data, skills })}
        />

        <Certifications
          data={data}
          isAdmin={isAdmin}
          onUpdate={(certifications: Certification[]) => update({ ...data, certifications })}
        />

        <Workflow
          data={data}
          isAdmin={isAdmin}
          onUpdate={(workflow: WorkflowStep[]) => update({ ...data, workflow })}
        />

        <Projects
          data={data}
          isAdmin={isAdmin}
          onUpdate={(projects: Project[]) => update({ ...data, projects })}
        />

        <Contact
          data={data}
          isAdmin={isAdmin}
          onUpdate={(messages: Message[]) => update({ ...data, messages })}
        />
      </main>

      {/* Footer */}
      <footer style={{
        textAlign: 'center',
        padding: '32px 24px',
        borderTop: '1px solid var(--border)',
        color: 'var(--text-muted)',
        fontSize: 13,
        background: 'var(--bg-primary)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
          <span>Built with</span>
          <span style={{ color: '#ef4444' }}>♥</span>
          <span>by</span>
          <span className="gradient-text" style={{ fontWeight: 700 }}>Sai Madhu</span>
          <span>· Web + ML Engineer</span>
        </div>
        <div style={{ marginTop: 8, fontSize: 12, color: 'var(--text-muted)', opacity: 0.6 }}>
          © 2026 Sai Madhu. All rights reserved.
        </div>
      </footer>

      <AdminFab isAdmin={isAdmin} onToggle={setIsAdmin} />
    </>
  );
}
