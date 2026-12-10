import { ministry } from './ministryDetails';

export default function LocationMap({ compact = false }) {
  return <div className={`location-map ${compact ? 'location-map-compact' : ''}`}>
    <iframe
      title="GLIM City Cameroon location map"
      src={ministry.mapEmbed}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
    />
    <a
      className="location-map-link"
      href={ministry.directions}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open GLIM City Cameroon in Google Maps"
    />
  </div>;
}
