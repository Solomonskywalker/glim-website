import { MediaFeature } from '../components/MinistryMedia';
import { ministry } from '../components/ministryDetails';
import { photos } from '../components/ministryPhotos';
import MinistryPage, { PageSection, WhatsApp } from '../components/MinistryPage';
import LocationMap from '../components/LocationMap';
export default function Visit() {
  return <MinistryPage eyebrow="Plan your visit" title="You're welcome here" intro="Coming to a new place of worship can feel uncertain. We want you to feel at home.">
    <PageSection tone="mp-tinted" eyebrow="Find us" title="Visit GLIM City Cameroon"><div className="contact-location-map"><div className="contact-location-copy"><h3>Main Church Grace Love International</h3><p>{ministry.address}</p><p className="contact-map-instruction">Tap or click the map to open directions.</p></div><div className="contact-map-wrap"><LocationMap /></div></div><div className="mp-actions"><WhatsApp message="Hello GLIM, I would like to plan my first visit." className="mp-button mp-button-outline">Let us know you're coming</WhatsApp></div></PageSection>
    <MediaFeature path="/visit"/>
    <PageSection tone="mp-tinted" className="mp-visit-expect" mediaImage={photos.worship.src} eyebrow="Your first visit" title="What to expect"><div className="mp-grid">{[['A warm welcome', 'A warm and welcoming atmosphere, with a place for you to belong.'], ['A people of prayer', 'Powerful times of prayer as we seek God together.'], ["God's Word", "The teaching of God's Word and the presence of the Holy Spirit."]].map(([title, text], i) => <article className="mp-card" key={title}><span className="mp-number">0{i + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div></PageSection>
    <PageSection className="mp-visit-home" mediaImage={photos.family.src} eyebrow="A little help before you arrive" title="Make yourself at home"><div className="mp-grid mp-grid-two"><article className="mp-card"><h3>What to wear</h3><p>Come as you are. There is no special dress code.</p></article><article className="mp-card"><h3>Need help finding us?</h3><p>Call or WhatsApp {ministry.phone}. We look forward to welcoming you this Sunday.</p><div className="mp-actions mp-visit-contact-actions"><a className="mp-button mp-button-outline" href="tel:+237670025147">Call the ministry</a><WhatsApp className="mp-button mp-button-outline">Ask for directions</WhatsApp></div></article></div></PageSection>
  </MinistryPage>;
}
