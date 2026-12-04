import { MediaFeature } from '../components/MinistryMedia';
import { Link } from 'react-router-dom';
import MinistryPage, { PageSection, WhatsApp } from '../components/MinistryPage';
export default function Give() {
  return <MinistryPage eyebrow="Give" title="Partner with us." intro="Your giving helps us continue the work of prayer, teaching the Word, and reaching more people with the love of Jesus Christ.">
    <PageSection eyebrow="Generosity in action" title="Ways to give"><div className="mp-grid"><article className="mp-card"><span className="mp-number">01 / IN PERSON</span><h3>During service</h3><p>Give in person when you worship with us. Our Sunday service starts at 9:00 AM prompt.</p><Link to="/visit" className="mp-text-link">Plan your visit →</Link></article><article className="mp-card"><span className="mp-number">02 / MOBILE MONEY</span><h3>Request giving details</h3><p>Contact the ministry on WhatsApp for Mobile Money giving information.</p><WhatsApp className="mp-text-link" message="Hello GLIM, please share your Mobile Money giving details.">Request Mobile Money details</WhatsApp></article><article className="mp-card"><span className="mp-number">03 / BANK TRANSFER</span><h3>Partner from wherever you are</h3><p>Bank transfer details can be requested directly from the ministry.</p><WhatsApp className="mp-text-link" message="Hello GLIM, please share your bank transfer giving details.">Request bank details</WhatsApp></article></div></PageSection>
    <MediaFeature path="/give"/>
    <PageSection tone="mp-tinted"><div className="mp-gratitude"><p className="mp-eyebrow">Thank you for your generosity</p><h2>May the Lord bless and multiply what you give towards His work.</h2><p>For giving information, contact us on WhatsApp: +237 670 025 147.</p><WhatsApp message="Hello GLIM, I would like information about giving to the ministry.">Contact us about giving</WhatsApp></div></PageSection>
  </MinistryPage>;
}
