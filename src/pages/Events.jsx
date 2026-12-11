import { MediaFeature } from '../components/MinistryMedia';
import { Link } from 'react-router-dom';
import MinistryPage, { PageSection, WhatsApp, SocialLinks } from '../components/MinistryPage';
import LocationMap from '../components/LocationMap';
import { ministry } from '../components/ministryDetails';
import prayer from '../assets/ministry_prayer.jpeg';
import flyer from '../assets/sunday-service-flyer.jpg';
export default function Events() {
  return <MinistryPage eyebrow="Events" title="Upcoming programs." intro="Gather with us in prayer, worship, and fellowship. Be part of what God is doing at GLIM City Cameroon." image={prayer}>
    <PageSection eyebrow="Our weekly gathering" title="GLIM Anointing Sunday Service"><p className="mp-event-intro">Join Grace Love International Ministries for our Sunday service with Bro. Valerie S.N.</p><div className="mp-event"><div className="mp-event-day"><span>EVERY</span><strong>Sunday</strong><span>9:00 AM PROMPT</span></div><div className="contact-location-map"><div className="contact-location-copy"><h3>Visit GLIM City Cameroon</h3><p>{ministry.address}</p><p className="contact-map-instruction">Tap or click the map to open directions.</p></div><div className="contact-map-wrap"><LocationMap /></div></div></div><Link className="mp-button" to="/visit">Plan your visit</Link></PageSection>
    <MediaFeature path="/events"/>
    <PageSection eyebrow="From our ministry" title="Anointing Sunday at GLIM"><figure className="mp-flyer"><img src={flyer} alt="GLIM Anointing Sunday Service flyer with Bro. Valerie S.N, originally dated 1 February 2026" loading="lazy"/><figcaption>A previous program flyer · 1 February 2026. Our regular Sunday gathering continues every week at 9:00 AM.</figcaption></figure></PageSection>
    <PageSection tone="mp-tinted" eyebrow="Keep in touch" title="Special programs & prayer meetings"><div className="mp-prose"><p>More special programs and prayer meetings will be announced here and on our social media pages.</p><p>For the latest updates, follow Glim City Cameroon or contact the ministry directly.</p></div><WhatsApp message="Hello GLIM, I would like to know about upcoming programs.">Ask about upcoming programs</WhatsApp><SocialLinks/></PageSection>
  </MinistryPage>;
}
