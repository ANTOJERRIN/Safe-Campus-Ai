import { LayoutDashboard, Menu, ShieldCheck, X } from 'lucide-react';
import { useRef, useState } from 'react';
import type { AppPage } from '../types/safety';

interface NavbarProps {
  currentPage: AppPage;
  onNavigate: (page: AppPage) => void;
}

const NAV_ITEMS: Array<{ id: AppPage; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'sms', label: 'SMS Analyzer' },
  { id: 'internship', label: 'Internship Checker' },
  { id: 'email', label: 'Email Analyzer' },
  { id: 'emergency', label: 'Emergency Help' },
  { id: 'quiz', label: 'Safety Quiz' },
];

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  function selectPage(page: AppPage) {
    onNavigate(page);
    setMobileOpen(false);
  }

  const renderLinks = () => NAV_ITEMS.map(({ id, label }) => (
    <button
      key={id}
      type="button"
      aria-current={currentPage === id ? 'page' : undefined}
      className="flow-nav__link"
      onClick={() => selectPage(id)}
    >
      {label}
    </button>
  ));

  const renderDashboard = () => (
    <button
      type="button"
      className="flow-nav__dashboard water-button water-button--primary"
      aria-current={currentPage === 'dashboard' ? 'page' : undefined}
      onClick={() => selectPage('dashboard')}
    >
      <LayoutDashboard size={16} aria-hidden="true" /> Dashboard
    </button>
  );

  return (
    <header className="flow-header" onKeyDown={(event) => {
      if (event.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
        menuButton.current?.focus();
      }
    }}>
      <div className="flow-container">
        <div className="flow-nav">
          <button type="button" className="flow-brand" onClick={() => selectPage('home')}>
            <span className="flow-brand__icon"><ShieldCheck size={20} aria-hidden="true" /></span>
            SafeCampus <span className="flow-brand__accent">AI</span>
          </button>
          <nav aria-label="Primary navigation" className="flow-nav__desktop">
            {renderLinks()}
          </nav>
          <div className="flow-nav__desktop">{renderDashboard()}</div>
          <button
            type="button"
            ref={menuButton}
            className="flow-nav__toggle water-button water-button--glass"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-controls="mobile-navigation"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
        <nav id="mobile-navigation" aria-label="Mobile navigation" className="flow-nav__drawer glass-card" hidden={!mobileOpen}>
          {renderLinks()}
          {renderDashboard()}
        </nav>
      </div>
    </header>
  );
}
