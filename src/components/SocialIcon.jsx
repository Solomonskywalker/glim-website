import './MediaPolish.css';

const paths = {
  whatsapp: <><path d="M20.5 3.5A10.4 10.4 0 0 0 4.6 16.2L3 21l5-1.6A10.5 10.5 0 1 0 20.5 3.5Z"/><path d="M8.1 7.6c.2-.4.4-.4.8-.4h.6c.2 0 .4.1.5.4l.8 1.9c.1.3.1.5-.1.7l-.6.7c.9 1.7 2.2 2.7 4 3.5l.6-.8c.2-.3.4-.3.8-.2l1.8.8c.4.2.4.4.3.8-.3 1-1 1.7-2 1.8-1.1.1-3.5-1-5.2-2.7-1.7-1.7-2.8-4.1-2.6-5.2.1-.6.5-1 .3-1.3Z"/></>,
  youtube: <><rect x="3" y="6" width="18" height="12" rx="3"/><path d="m10 9 5 3-5 3V9Z"/></>,
  tiktok: <><path d="M14 4v10.2a3.8 3.8 0 1 1-3-3.7"/><path d="M14 4c.5 2.1 1.8 3.5 4 4"/></>,
  facebook: <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V4a22 22 0 0 0-2.4-.1c-2.4 0-4 1.5-4 4.1V10H8v3h2.4v8h3.1Z"/>,
  instagram: <><rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="12" cy="12" r="3.5"/><circle cx="17.2" cy="6.8" r=".8" fill="currentColor" stroke="none"/></>,
  email: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></>,
};

export default function SocialIcon({ name, label }) {
  return <svg className="social-icon" viewBox="0 0 24 24" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : 'true'} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}
