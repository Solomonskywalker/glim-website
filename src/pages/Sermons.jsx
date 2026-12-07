import { MediaFeature } from '../components/MinistryMedia';
import { ministry } from '../components/ministryDetails';
import MinistryPage, { PageSection, ExternalLink, SocialLinks } from '../components/MinistryPage';
import { photos } from '../components/ministryPhotos';
import watch from '../assets/watch_live_second.jpeg';
export default function Sermons() {
  return <MinistryPage eyebrow="Sermons / GLIM.TV" title="Messages & live services." intro="Stay connected to the Word of God wherever you are. Watch live Sunday services and past messages on GLIM.TV." image={watch}>
    <PageSection><div className="mp-split"><a className="mp-video-link" href={`${ministry.youtube}/videos`} target="_blank" rel="noopener noreferrer" aria-label="Watch messages from Bro. Valerie S.N on YouTube"><img src={watch} alt="Bro. Valerie S.N ministering at GLIM"/><span className="mp-play" aria-hidden="true">▶</span></a><div><p className="mp-eyebrow">The latest from GLIM.TV</p><h2>A word to strengthen your faith.</h2><p className="mp-role">Messages with Bro. Valerie S.N</p><p>Find the latest published message on our YouTube channel and be encouraged by the teaching of God's Word.</p><ExternalLink href={`${ministry.youtube}/videos`}>Watch now</ExternalLink></div></div></PageSection>
    <MediaFeature path="/sermons"/>
    <PageSection tone="mp-tinted" className="mp-social-photo-section" mediaImage={photos.media.src} eyebrow="Worship wherever you are" title="Stay connected throughout the week"><div className="mp-grid mp-grid-two"><article className="mp-card"><span className="mp-number">LIVE SERVICES</span><h3>Join us on Sunday</h3><p>Our Sunday service begins at 9:00 AM Cameroon time. Visit GLIM.TV for live broadcasts and recent services.</p><ExternalLink href={`${ministry.youtube}/streams`} className="mp-text-link">Watch Sunday services</ExternalLink></article><article className="mp-card"><span className="mp-number">PREVIOUS MESSAGES</span><h3>Keep growing in the Word</h3><p>Browse past teachings and be strengthened in your faith.</p><ExternalLink href={`${ministry.youtube}/videos`} className="mp-text-link">Visit GLIM.TV</ExternalLink></article></div></PageSection>
    <PageSection className="mp-social-photo-section" mediaImage={photos.family.src} eyebrow="Find us online" title="One ministry. Stay connected."><SocialLinks/></PageSection>
  </MinistryPage>;
}
