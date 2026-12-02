import { useEffect, useState } from 'react';
import { Upload, X } from 'lucide-react';
import { DEFAULT_EVENT_IMAGE, RESOURCE_DETAILS } from '../data/clubData';
import { compressImageToDataUrl } from '../utils/imageUtils';

function AddEventForm({ onSubmit }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Mentorship');
  const [dateText, setDateText] = useState('');
  const [venue, setVenue] = useState('');
  const [description, setDescription] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit({
      id: `ev-${Date.now()}`,
      title: title.trim(),
      category,
      badge: 'NEWLY ANNOUNCED • LIVE',
      dateText: dateText.trim(),
      countdownTarget: null,
      venue: venue.trim(),
      image: DEFAULT_EVENT_IMAGE,
      description: description.trim(),
      highlights: ['Hands-on Code Walkthrough', 'AIML Student Club Certificate', 'Open Q&A with Coordinators'],
      mentors: 'AIML Student Club Taskforce',
    });
  }

  return (
    <form id="addNewEventForm" onSubmit={handleSubmit} className="space-y-3 text-xs">
      <div>
        <label className="block font-mono theme-text-muted mb-1">Event Title</label>
        <input
          required
          id="newEvTitle"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. DeepXDE & ANSYS Surrogate Modeling Workshop"
          className="w-full px-3 py-2 rounded-lg glass-input focus:outline-none focus:border-white/60"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block font-mono theme-text-muted mb-1">Category</label>
          <select
            id="newEvCat"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-3 py-2 rounded-lg glass-input focus:outline-none focus:border-white/60"
          >
            <option value="Mentorship">Mentorship</option>
            <option value="Hackathon">Hackathon</option>
          </select>
        </div>
        <div>
          <label className="block font-mono theme-text-muted mb-1">Date &amp; Time</label>
          <input
            required
            id="newEvDate"
            type="text"
            value={dateText}
            onChange={(e) => setDateText(e.target.value)}
            placeholder="Dec 12, 2026 • 5:00 PM IST"
            className="w-full px-3 py-2 rounded-lg glass-input focus:outline-none focus:border-white/60"
          />
        </div>
      </div>
      <div>
        <label className="block font-mono theme-text-muted mb-1">Venue / Mode</label>
        <input
          required
          id="newEvVenue"
          type="text"
          value={venue}
          onChange={(e) => setVenue(e.target.value)}
          placeholder="MED Seminar Hall, MNNIT Allahabad"
          className="w-full px-3 py-2 rounded-lg glass-input focus:outline-none focus:border-white/60"
        />
      </div>
      <div>
        <label className="block font-mono theme-text-muted mb-1">Description</label>
        <textarea
          required
          id="newEvDesc"
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe what students will learn or build..."
          className="w-full px-3 py-2 rounded-lg glass-input focus:outline-none focus:border-white/60"
        />
      </div>
      <button type="submit" className="w-full py-2.5 rounded-xl glass-btn-primary font-display font-bold text-sm transition">
        Publish Event to Front Page
      </button>
    </form>
  );
}

function AddMomentForm({ onSubmit, onShowToast }) {
  const [fileLabel, setFileLabel] = useState('Choose JPG / PNG / WebP...');
  const [uploadedDataUrl, setUploadedDataUrl] = useState('');
  const [url, setUrl] = useState('');
  const [title, setTitle] = useState('');
  const [tag, setTag] = useState('');
  const [metric, setMetric] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [details, setDetails] = useState('');

  const previewSrc = uploadedDataUrl || url.trim();

  async function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileLabel(file.name);
    try {
      const compressed = await compressImageToDataUrl(file);
      setUploadedDataUrl(compressed);
    } catch {
      onShowToast('Could not read selected image file.', 'amber');
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const finalImg = uploadedDataUrl || url.trim();
    if (!finalImg) {
      onShowToast('Please upload an image file or paste an image URL first.', 'amber');
      return;
    }
    const cleanSubtitle = subtitle.trim();
    onSubmit({
      id: `custom-m-${Date.now()}`,
      tag: (tag.trim() || 'CLUB MOMENT // GALLERY').toUpperCase(),
      title: title.trim(),
      subtitle: cleanSubtitle,
      metric: metric.trim() || 'MNNIT MED',
      accent: 'cyan',
      image: finalImg,
      details: details.trim() || cleanSubtitle,
      isCustom: true,
    });
  }

  return (
    <form id="addNewMomentForm" onSubmit={handleSubmit} className="space-y-3.5 text-xs">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block font-mono theme-text-muted mb-1">Upload Image File</label>
          <label
            htmlFor="newMomentFile"
            className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl glass-input cursor-pointer hover:border-white/45 transition text-center"
          >
            <Upload className="w-4 h-4 theme-accent shrink-0" />
            <span id="newMomentFileLabel" className="truncate theme-text-secondary">
              {fileLabel}
            </span>
          </label>
          <input id="newMomentFile" type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
        </div>
        <div>
          <label className="block font-mono theme-text-muted mb-1">Or Paste Image URL</label>
          <input
            id="newMomentUrl"
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com/lab-photo.jpg"
            className="w-full px-3 py-2.5 rounded-xl glass-input focus:outline-none focus:border-white/60"
          />
        </div>
      </div>

      {previewSrc && (
        <div id="newMomentPreviewWrap" className="glass-nested rounded-xl p-2">
          <img id="newMomentPreviewImg" src={previewSrc} alt="Preview" className="w-full h-40 object-cover rounded-lg" />
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block font-mono theme-text-muted mb-1">Moment Title *</label>
          <input
            required
            id="newMomentTitle"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Robotics Lab Prototyping Demo"
            className="w-full px-3 py-2 rounded-lg glass-input focus:outline-none focus:border-white/60"
          />
        </div>
        <div>
          <label className="block font-mono theme-text-muted mb-1">Tag / Lab Track</label>
          <input
            id="newMomentTag"
            type="text"
            value={tag}
            onChange={(e) => setTag(e.target.value)}
            placeholder="CLUB MOMENT // LAB SNAPSHOT"
            className="w-full px-3 py-2 rounded-lg glass-input focus:outline-none focus:border-white/60"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block font-mono theme-text-muted mb-1">Highlight Metric / Badge</label>
          <input
            id="newMomentMetric"
            type="text"
            value={metric}
            onChange={(e) => setMetric(e.target.value)}
            placeholder="e.g. MNNIT MED • 2026"
            className="w-full px-3 py-2 rounded-lg glass-input focus:outline-none focus:border-white/60"
          />
        </div>
        <div>
          <label className="block font-mono theme-text-muted mb-1">Short Caption *</label>
          <input
            required
            id="newMomentSubtitle"
            type="text"
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
            placeholder="One-line caption shown on the 3D card"
            className="w-full px-3 py-2 rounded-lg glass-input focus:outline-none focus:border-white/60"
          />
        </div>
      </div>

      <div>
        <label className="block font-mono theme-text-muted mb-1">Story / Details (Optional)</label>
        <textarea
          id="newMomentDetails"
          rows={2}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="Describe the project build, workshop, or club milestone..."
          className="w-full px-3 py-2 rounded-lg glass-input focus:outline-none focus:border-white/60"
        />
      </div>

      <button type="submit" className="w-full py-2.5 rounded-xl glass-btn-primary font-display font-bold text-sm transition">
        Add Image to 3D Lab Canvas
      </button>
    </form>
  );
}

export default function Modal({
  modalState,
  onClose,
  onAddEvent,
  onAddMoment,
  onRemoveCustomMoment,
  onShowToast,
}) {
  useEffect(() => {
    if (!modalState) return undefined;
    function onKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalState, onClose]);

  if (!modalState) return null;

  let title = '';
  let subtitle = '';
  let content = null;

  if (modalState.type === 'event-details') {
    const ev = modalState.event;
    title = ev.title;
    subtitle = `// EVENT SYLLABUS & TRACK DETAILS • ${ev.category.toUpperCase()}`;
    content = (
      <div className="space-y-4">
        <div className="glass-nested rounded-xl p-3.5 text-xs font-mono space-y-1.5">
          <div className="theme-accent font-semibold">
            📅 SCHEDULE: <span className="theme-text-primary font-normal">{ev.dateText}</span>
          </div>
          <div className="theme-warm font-semibold">
            📍 VENUE: <span className="theme-text-primary font-normal">{ev.venue}</span>
          </div>
          <div className="theme-accent font-semibold">
            👥 MENTORS: <span className="theme-text-primary font-normal">{ev.mentors}</span>
          </div>
        </div>
        <p className="text-sm theme-text-secondary leading-relaxed">{ev.description}</p>
        <div className="space-y-2">
          <div className="text-xs font-mono uppercase theme-text-muted">Key Modules &amp; Tracks Covered:</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {ev.highlights.map((h) => (
              <div key={h} className="px-3 py-2 rounded-lg glass-nested text-xs font-mono theme-accent">
                ✓ {h}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  } else if (modalState.type === 'add-event') {
    title = 'Host / Add Upcoming Event';
    subtitle = '// FRONT-PAGE LIVE EVENT PUBLISHER';
    content = <AddEventForm onSubmit={onAddEvent} />;
  } else if (modalState.type === 'moment-details') {
    const m = modalState.moment;
    title = m.title;
    subtitle = m.tag;
    content = (
      <>
        <img src={m.image} alt={m.title} className="w-full max-h-72 object-cover rounded-xl border theme-border" />
        <div className="flex items-center justify-between text-xs font-mono theme-warm glass-nested px-3 py-2 rounded-lg">
          <span>{m.subtitle}</span>
          <span className="font-bold">{m.metric}</span>
        </div>
        <p className="text-sm theme-text-secondary leading-relaxed">{m.details}</p>
        {m.isCustom && (
          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={() => {
                onClose();
                onRemoveCustomMoment(m.id);
              }}
              className="px-3.5 py-2 rounded-xl bg-rose-500/20 border border-rose-400/40 text-rose-300 hover:bg-rose-500/30 text-xs font-mono font-semibold transition"
            >
              Remove Image from 3D Canvas
            </button>
          </div>
        )}
      </>
    );
  } else if (modalState.type === 'add-moment') {
    title = 'Add Image to Club Moments & 3D Lab Canvas';
    subtitle = '// UPLOAD PHOTO OR PASTE IMAGE URL';
    content = <AddMomentForm onSubmit={onAddMoment} onShowToast={onShowToast} />;
  } else if (modalState.type === 'project-details') {
    const p = modalState.project;
    title = p.title;
    subtitle = `${p.badge} • ${p.branch}`;
    content = (
      <>
        <div className="glass-nested rounded-xl p-4 space-y-2 text-xs font-mono">
          <div className="theme-accent font-semibold">
            TRACK / TEAM: <span className="theme-text-primary font-normal">{p.authors}</span>
          </div>
          <div className="theme-warm font-semibold">
            KEY BENCHMARK: <span className="theme-text-primary font-normal">{p.metrics}</span>
          </div>
        </div>
        <p className="text-sm theme-text-secondary leading-relaxed">{p.description}</p>
        <div className="flex flex-wrap gap-1.5 pt-2">
          {p.tags.map((t) => (
            <span key={t} className="px-2.5 py-1 rounded glass-pill text-xs font-mono theme-accent">
              {t}
            </span>
          ))}
        </div>
        {p.driveUrl && (
          <div className="pt-3 flex justify-end">
            <a
              href={p.driveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl glass-btn-primary font-mono text-xs font-bold transition"
            >
              Open Problem Statement Drive Folder ↗
            </a>
          </div>
        )}
      </>
    );
  } else if (modalState.type === 'resource-track') {
    const data = RESOURCE_DETAILS[modalState.trackKey] || RESOURCE_DETAILS.courses;
    title = data.title;
    subtitle = data.subtitle;
    content = (
      <div className="space-y-3">
        {data.items.map((item) => (
          <a
            key={item.name}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block p-3.5 rounded-xl glass-nested hover:border-white/45 transition space-y-1.5 group"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-display font-bold text-sm theme-text-primary group-hover:theme-accent transition">
                {item.name}
              </span>
              <span className="px-2 py-0.5 rounded glass-pill theme-accent font-mono text-[10px] shrink-0">
                {item.tag} ↗
              </span>
            </div>
            <p className="text-xs theme-text-secondary leading-relaxed">{item.desc}</p>
          </a>
        ))}
      </div>
    );
  }

  return (
    <div
      id="universalModalBackdrop"
      onClick={(e) => {
        if (e.target.id === 'universalModalBackdrop') onClose();
      }}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
    >
      <div className="glass-modal-card rounded-2xl max-w-2xl w-full overflow-hidden my-8">
        <div className="px-6 py-4 glass-nested border-b theme-border flex items-center justify-between">
          <div>
            <span id="modalSubtitle" className="text-[11px] font-mono uppercase theme-accent">
              {subtitle}
            </span>
            <h3 id="modalTitle" className="font-display text-xl font-bold theme-text-primary">
              {title}
            </h3>
          </div>
          <button
            id="closeUniversalModalBtn"
            onClick={onClose}
            className="p-1.5 rounded-lg glass-pill theme-text-secondary hover:theme-text-primary transition"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div id="modalBodyContent" className="p-6 max-h-[75vh] overflow-y-auto space-y-4">
          {content}
        </div>
      </div>
    </div>
  );
}
