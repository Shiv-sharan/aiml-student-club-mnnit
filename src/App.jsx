import { useCallback, useEffect, useState } from 'react';
import { INITIAL_EVENTS, INITIAL_MOMENTS } from './data/clubData';
import { useTilt3D } from './hooks/useTilt3D';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import EventsSection from './components/EventsSection';
import MomentsCanvasSection from './components/MomentsCanvasSection';
import DomainsSection from './components/DomainsSection';
import ProjectsSection from './components/ProjectsSection';
import ResourcesSection from './components/ResourcesSection';
import TeamSection from './components/TeamSection';
import Footer from './components/Footer';
import Modal from './components/Modal';
import ToastContainer from './components/ToastContainer';

function loadInitialTheme() {
  try {
    const saved = localStorage.getItem('aiml_club_theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore storage access issues
  }
  return 'dark';
}

function loadInitialMoments() {
  try {
    const saved = JSON.parse(localStorage.getItem('aiml_custom_moments') || '[]');
    if (Array.isArray(saved) && saved.length > 0) {
      return [...saved, ...INITIAL_MOMENTS];
    }
  } catch {
    // ignore corrupted storage
  }
  return INITIAL_MOMENTS;
}

function persistCustomMoments(allMoments) {
  try {
    const customOnly = allMoments.filter((m) => m.isCustom);
    localStorage.setItem('aiml_custom_moments', JSON.stringify(customOnly));
    return true;
  } catch {
    return false;
  }
}

export default function App() {
  const [theme, setTheme] = useState(loadInitialTheme);
  const [events, setEvents] = useState(INITIAL_EVENTS);
  const [moments, setMoments] = useState(loadInitialMoments);
  const [modalState, setModalState] = useState(null);
  const [toasts, setToasts] = useState([]);

  useTilt3D();

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.remove('dark-theme');
      root.classList.add('light-theme');
    } else {
      root.classList.remove('light-theme');
      root.classList.add('dark-theme');
    }
    try {
      localStorage.setItem('aiml_club_theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const showToast = useCallback((message, type = 'cyan') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3600);
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      showToast(`Switched to ${next === 'dark' ? 'Dark' : 'Light'} Glass Mode`);
      return next;
    });
  }, [showToast]);

  const scrollToSection = useCallback((sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleAddEvent = useCallback(
    (newEvent) => {
      setEvents((prev) => [newEvent, ...prev]);
      setModalState(null);
      showToast(`Published "${newEvent.title}" to the Front-Page Live Radar!`, 'amber');
    },
    [showToast]
  );

  const handleAddMoment = useCallback(
    (newMoment) => {
      setMoments((prev) => {
        const next = [newMoment, ...prev];
        const savedOk = persistCustomMoments(next);
        showToast(
          savedOk
            ? `Added "${newMoment.title}" to Club Moments & 3D Lab Canvas!`
            : `Added "${newMoment.title}" for this session (browser storage quota reached).`
        );
        return next;
      });
      setModalState(null);
    },
    [showToast]
  );

  const handleRemoveCustomMoment = useCallback(
    (momentId) => {
      setMoments((prev) => {
        const target = prev.find((m) => m.id === momentId && m.isCustom);
        const next = prev.filter((m) => !(m.id === momentId && m.isCustom));
        persistCustomMoments(next);
        if (target) showToast(`Removed "${target.title}" from 3D Lab Canvas.`);
        return next;
      });
    },
    [showToast]
  );

  return (
    <>
      <div className="ambient-orb orb-1 w-[420px] h-[420px] -top-24 -left-24" style={{ animationDelay: '0s' }} />
      <div className="ambient-orb orb-2 w-[460px] h-[460px] top-[35%] -right-32" style={{ animationDelay: '-5s' }} />
      <div className="ambient-orb orb-3 w-[380px] h-[380px] bottom-[8%] left-[12%]" style={{ animationDelay: '-10s' }} />

      <Navbar theme={theme} onToggleTheme={handleToggleTheme} onScrollTo={scrollToSection} />

      <main>
        <HeroSection eventCount={events.length} onScrollTo={scrollToSection} />

        <EventsSection
          events={events}
          onOpenEventDetails={(ev) => setModalState({ type: 'event-details', event: ev })}
          onOpenAddEvent={() => setModalState({ type: 'add-event' })}
        />

        <MomentsCanvasSection
          moments={moments}
          onOpenAddMoment={() => setModalState({ type: 'add-moment' })}
          onInspectMoment={(moment) => setModalState({ type: 'moment-details', moment })}
          onRemoveCustomMoment={handleRemoveCustomMoment}
          onShowToast={showToast}
        />

        <DomainsSection onShowToast={showToast} />

        <ProjectsSection onInspectProject={(project) => setModalState({ type: 'project-details', project })} />

        <ResourcesSection onOpenTrack={(trackKey) => setModalState({ type: 'resource-track', trackKey })} />

        <TeamSection onScrollTo={scrollToSection} />
      </main>

      <Footer />

      <Modal
        modalState={modalState}
        onClose={() => setModalState(null)}
        onAddEvent={handleAddEvent}
        onAddMoment={handleAddMoment}
        onRemoveCustomMoment={handleRemoveCustomMoment}
        onShowToast={showToast}
      />

      <ToastContainer toasts={toasts} />
    </>
  );
}
