import {
  ArrowRight,
  Award,
  Briefcase,
  LayoutDashboard,
  MailWarning,
  MessageSquareWarning,
  PhoneCall,
} from 'lucide-react';
import type { AppPage } from '../types/safety';

interface LandingPageProps {
  onNavigate: (page: AppPage) => void;
}

const TOOLS = [
  {
    id: 'sms',
    title: 'Suspicious SMS Analyzer',
    description: 'Check a text for suspicious links, urgent payment requests, and attempts to steal your OTP.',
    action: 'Analyze SMS',
    icon: MessageSquareWarning,
  },
  {
    id: 'internship',
    title: 'Internship Offer Checker',
    description: 'Spot requests for upfront fees, lookalike recruiter addresses, and pressure to accept an offer.',
    action: 'Check Offer',
    icon: Briefcase,
  },
  {
    id: 'email',
    title: 'Phishing Email Analyzer',
    description: 'Inspect the sender, message, and links for warning signs without opening the links.',
    action: 'Scan Email',
    icon: MailWarning,
  },
  {
    id: 'emergency',
    title: 'Campus Emergency Assistant',
    description: 'Find campus contacts, national helplines, and steps to follow when an incident occurs.',
    action: 'View Contacts',
    icon: PhoneCall,
  },
  {
    id: 'quiz',
    title: 'Cybersecurity Awareness Quiz',
    description: 'Practice with campus safety scenarios and see why each answer is right.',
    action: 'Start Quiz',
    icon: Award,
  },
  {
    id: 'dashboard',
    title: 'Campus Safety Dashboard',
    description: 'Review your recent safety checks and track your quiz scores.',
    action: 'Open Dashboard',
    icon: LayoutDashboard,
  },
] as const;

export default function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <div className="flow-container">
      <section className="water-hero" aria-labelledby="home-title">
        <div className="water-hero__content">
          <h1 id="home-title">Digital safety<br /><span>for campus.</span></h1>
          <p>
            Check a suspicious text, email, or internship offer.
            Find emergency contacts and learn what to do next.
          </p>
          <div className="water-hero__actions">
            <button type="button" className="water-button water-button--primary" onClick={() => onNavigate('sms')}>
              Analyze a message <ArrowRight size={17} aria-hidden="true" />
            </button>
            <button type="button" className="water-button water-button--glass" onClick={() => onNavigate('dashboard')}>
              Open dashboard
            </button>
          </div>
        </div>
        <button type="button" className="water-hero__help water-button water-button--glass" onClick={() => onNavigate('emergency')}>
          <PhoneCall size={17} aria-hidden="true" /> Emergency contacts
        </button>
      </section>

      <section className="toolkit" aria-labelledby="toolkit-title">
        <div className="toolkit__heading">
          <h2 id="toolkit-title">Safety toolkit</h2>
          <p>Start with a sample or check something you received.</p>
        </div>
        <div className="toolkit__grid">
          {TOOLS.map(({ id, title, description, action, icon: Icon }) => (
            <button
              key={id}
              type="button"
              className="glass-card toolkit-card"
              aria-labelledby={`tool-action-${id}`}
              aria-describedby={`tool-description-${id}`}
              onClick={() => onNavigate(id)}
            >
              <span className={`toolkit-card__icon toolkit-card__icon--${id}`}>
                <Icon size={22} aria-hidden="true" />
              </span>
              <span className="toolkit-card__title">{title}</span>
              <span id={`tool-description-${id}`} className="toolkit-card__description">{description}</span>
              <span id={`tool-action-${id}`} className="toolkit-card__action">
                {action} <ArrowRight size={16} aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="glass-card safety-guide" aria-labelledby="safety-guide-title">
        <img
          src="/src/assets/images/campus_cyber_lab_1796456133574.jpg"
          alt="University students working together in a campus computer lab"
          loading="lazy"
          width="640"
          height="360"
        />
        <div>
          <h2 id="safety-guide-title">Before you run a safety check</h2>
          <p>Remove passwords, OTPs, PINs, and account numbers from anything you paste.</p>
          <p>Reports explain possible warning signs. Verify the sender or offer through an official channel before acting on it.</p>
        </div>
      </section>
    </div>
  );
}
