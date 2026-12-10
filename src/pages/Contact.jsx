import { MediaFeature } from '../components/MinistryMedia';
import { ministry } from '../components/ministryDetails';
import { useState } from 'react';
import MinistryPage, { PageSection, WhatsApp, VisitDetails, SocialLinks, ExternalLink } from '../components/MinistryPage';
import LocationMap from '../components/LocationMap';
import SocialIcon from '../components/SocialIcon';
export default function Contact() {
  const [name, setName] = useState('');
  const [topic, setTopic] = useState('General enquiry');
  const [message, setMessage] = useState('');
  const preparedMessage = `Hello GLIM, my name is ${name.trim()}.\n${topic}\n\n${message.trim()}`;
  function sendMessage(event) {
    event.preventDefault();
    window.location.assign(`${ministry.whatsapp}?text=${encodeURIComponent(preparedMessage)}`);
  }
  return <MinistryPage eyebrow="Contact" title="Get in touch." intro="We would love to hear from you. Connect with our ministry, ask a question, or let us stand with you in prayer.">
    <PageSection><div className="mp-split mp-align-start"><div><p className="mp-eyebrow">Let's connect</p><h2>We are here for you.</h2><p>You can send prayer requests or messages via WhatsApp or email.</p><div className="mp-contact-number"><span>Phone / WhatsApp</span><a href="tel:+237670025147">{ministry.phone}</a></div><WhatsApp>Open WhatsApp</WhatsApp><a className="mp-contact-email" href={`mailto:${ministry.email}`}><SocialIcon name="email" /><span>Email: {ministry.email}</span></a><div className="mp-contact-location"><h3>Main Church Grace Love International</h3><p>{ministry.address}</p><ExternalLink href={ministry.directions} className="mp-text-link">Get directions</ExternalLink></div></div><form className="mp-form" onSubmit={sendMessage}><h3>Send a message</h3><p>Prepare your message below, then continue to WhatsApp to send it.</p><label htmlFor="contact-name">Your name</label><input id="contact-name" autoComplete="name" value={name} maxLength={100} onChange={e => setName(e.target.value)} required pattern=".*\S.*"/><label htmlFor="contact-topic">How can we help?</label><select id="contact-topic" value={topic} onChange={e => setTopic(e.target.value)}><option>General enquiry</option><option>Prayer request</option><option>Plan a visit</option><option>Join a team</option><option>Giving information</option></select><label htmlFor="contact-message">Your message</label><textarea id="contact-message" rows={5} value={message} maxLength={3000} onChange={e => setMessage(e.target.value)} required/><p className="mp-form-note">Your message is sent only when you press Send in WhatsApp.</p><button type="submit" className="mp-button" disabled={!name.trim() || !message.trim()}>Continue to WhatsApp</button></form></div></PageSection>
    <PageSection tone="mp-tinted" eyebrow="Find us" title="Visit GLIM City Cameroon"><div className="contact-map-wrap"><LocationMap /></div></PageSection>
    <MediaFeature path="/contact"/>
    <PageSection tone="mp-tinted" eyebrow="Come and see us" title="Join us this Sunday"><VisitDetails/></PageSection>
    <PageSection eyebrow="Follow us" title="Stay connected with GLIM."><SocialLinks/></PageSection>
  </MinistryPage>;
}
