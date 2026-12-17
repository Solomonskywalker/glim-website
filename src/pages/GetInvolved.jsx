import { MediaFeature } from '../components/MinistryMedia';
import { Link } from 'react-router-dom';
import MinistryPage, { PageSection, WhatsApp } from '../components/MinistryPage';
import prayer from '../assets/ministry_prayer.jpeg';
import women from '../../photos/women.jpg';
export default function GetInvolved() {
  const teams = [['Prayer Team', 'Join us in prayer and stand with the ministry as we seek God together.'], ['Media Team · GLIM.TV', 'Serve in the Media Team and help share the ministry through GLIM.TV.'], ['Welcome Team', 'Be part of the Welcome Team and help people feel at home.']];
  return <MinistryPage eyebrow="Get involved" title="Be part of what God is doing" intro="There is a place for you at Grace Love International Ministries. Bring your heart to serve and grow with our church family." image={prayer}>
    <PageSection eyebrow="Serve with us" title="Ways to get involved"><div className="mp-grid">{teams.map(([title, text], i) => <article className="mp-card" key={title}><span className="mp-number">0{i + 1} / SERVE</span><h3>{title}</h3><p>{text}</p><WhatsApp className="mp-text-link" message={`Hello GLIM, I would like to learn about serving in the ${title}.`}>Ask about joining</WhatsApp></article>)}</div></PageSection>
    <PageSection tone="mp-tinted" className="mp-women-fellowship">
      <div className="mp-split">
        <img src={women} alt="Women of the GLIM fellowship gathered together outdoors" width="1188" height="880" loading="lazy" decoding="async" />
        <div>
          <p className="mp-eyebrow">Women’s Fellowship</p>
          <h2>Grow together in faith and friendship.</h2>
          <p>Connect with the women of GLIM for fellowship, encouragement, and a shared journey of faith.</p>
          <WhatsApp message="Hello GLIM, I would like to learn more about Women’s Fellowship.">Ask about Women’s Fellowship</WhatsApp>
        </div>
      </div>
    </PageSection>
    <MediaFeature path="/get-involved"/>
    <PageSection tone="mp-tinted"><div className="mp-split"><div><p className="mp-eyebrow">Make a difference together</p><h2>Support the work of the ministry.</h2><p>Partner with us in the work of prayer, teaching the Word, and sharing the love of Jesus Christ.</p><Link to="/give" className="mp-button">Ways to give</Link></div><div className="mp-card"><h3>Ready to take your next step?</h3><p>If you feel led to serve or join a team, please contact us on WhatsApp: +237 670 025 147.</p><WhatsApp message="Hello GLIM, I feel led to serve and would like help finding a team.">Talk to us about serving</WhatsApp></div></div></PageSection>
  </MinistryPage>;
}
