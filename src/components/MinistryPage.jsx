import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import worship from '../assets/worship.jpeg';
import '../pages/MinistryPages.css';

import { ministry } from './ministryDetails';
import { photos, pageMedia } from './ministryPhotos';
import { PhotoGallery } from './MinistryMedia';
import Reveal from './Reveal';
import VisitForm from './VisitForm';
import SocialIcon from './SocialIcon';

export function ExternalLink({ href, children, className = 'mp-button' }) {
  return <a href={href} className={className} target="_blank" rel="noopener noreferrer">{children}</a>;
}
export function WhatsApp({ children = 'Contact us on WhatsApp', message, className }) {
  return <ExternalLink className={`${className || 'mp-button'} mp-whatsapp`} href={`${ministry.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ''}`}><span className="social-link-content"><SocialIcon name="whatsapp"/>{children}</span></ExternalLink>;
}
export function PageSection({ eyebrow, title, children, tone = '', id, className = '', mediaImage }) {
  const imageStyle = mediaImage ? {
    '--mp-section-image': `url("${mediaImage}")`,
    backgroundImage: `linear-gradient(105deg, rgba(8, 44, 37, .92) 0%, rgba(16, 70, 55, .85) 52%, rgba(16, 70, 55, .66) 100%), url("${mediaImage}")`,
  } : undefined;
  return <Reveal as="section" className={`mp-section ${tone} ${className} ${mediaImage ? 'mp-photo-section' : ''}`} id={id} style={imageStyle}><div className="mp-container">{eyebrow && <p className="mp-eyebrow">{eyebrow}</p>}{title && <h2>{title}</h2>}{children}</div></Reveal>;
}
export function VisitDetails() {
  return <div className="mp-details"><div><p className="mp-eyebrow">Every Sunday</p><h3>9:00 AM prompt</h3><p>A time of prayer, worship, and the Word.</p></div><div><p className="mp-eyebrow">Main Church · GLIM City Cameroon</p><h3>Worship with us</h3><p>{ministry.address}</p><ExternalLink href={ministry.directions} className="mp-text-link">Get directions</ExternalLink></div></div>;
}
export function SocialLinks() {
  return <div className="mp-socials"><ExternalLink href={ministry.youtube} className="mp-text-link"><span className="social-link-content"><SocialIcon name="youtube"/>YouTube · GLIM TV OFFICIAL</span></ExternalLink><ExternalLink href="https://www.instagram.com/glimcitycameroonofficial/" className="mp-text-link"><span className="social-link-content"><SocialIcon name="instagram"/>Instagram · glimcitycameroonofficial</span></ExternalLink><ExternalLink href="https://www.tiktok.com/@glimcitycameroonofficial" className="mp-text-link"><span className="social-link-content"><SocialIcon name="tiktok"/>TikTok · glimcitycameroonofficial</span></ExternalLink><ExternalLink href={ministry.facebook} className="mp-text-link"><span className="social-link-content"><SocialIcon name="facebook"/>Facebook · Glim City Cameroon</span></ExternalLink></div>;
}
export default function MinistryPage({ title, eyebrow, intro, image = worship, imageAlt = 'Worship at Grace Love International Ministries', children }) {
  const [visitFormOpen, setVisitFormOpen] = useState(false);
  const { pathname } = useLocation();
  const heroPhoto = photos[pageMedia[pathname]?.hero];
  useEffect(() => {
    document.title = `${title} | Grace Love International Ministries`;
    window.scrollTo(0, 0);
    return () => { document.title = 'Grace Love International Ministries'; };
  }, [title]);
  return <main className={`ministry-page ${pathname === '/visit' ? 'ministry-page-visit' : ''}`}><header className="mp-hero"><img className="mp-hero-image" src={heroPhoto?.src || image} alt={heroPhoto?.alt || imageAlt} width="1920" height="1280" fetchPriority="high"/><div className="mp-container mp-hero-content"><Link to="/" className="mp-breadcrumb">Home</Link><span className="mp-breadcrumb" aria-hidden="true"> / </span><span className="mp-breadcrumb">{eyebrow}</span><p className="mp-eyebrow">Grace Love International Ministries</p><h1>{title}</h1><p className="mp-intro">{intro}</p><div className="mp-rule" /><div className="mp-hero-links"><Link to="/visit">Sunday · 9:00 AM</Link><a href={ministry.youtube} target="_blank" rel="noopener noreferrer"><span aria-hidden="true">▶</span> GLIM.TV</a></div></div></header>{children}<PhotoGallery key={pathname} path={pathname}/><section className="mp-closing"><div className="mp-container mp-closing-inner"><div><p className="mp-eyebrow">Grace · Love · Faith</p><h2>There is a place for you here.</h2><p>Join our GLIM family this Sunday at 9:00 AM.</p></div><button type="button" className="mp-button mp-button-light" onClick={() => setVisitFormOpen(true)}>Plan your visit</button></div></section><VisitForm open={visitFormOpen} onClose={() => setVisitFormOpen(false)} /></main>;
}
