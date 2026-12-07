import { useEffect, useRef, useState } from 'react';
import { ministry } from './ministryDetails';

export default function VisitForm({ open, onClose }) {
  const dialog = useRef(null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const element = dialog.current;
    if (!element) return undefined;
    if (open && !element.open) element.showModal();
    if (!open && element.open) element.close();
    return undefined;
  }, [open]);

  function close() {
    dialog.current?.close();
    onClose();
  }

  function submit(event) {
    event.preventDefault();
    const preparedMessage = [
      `Hello GLIM, my name is ${name.trim()}.`,
      phone.trim() ? `My phone number is ${phone.trim()}.` : '',
      'I would like to plan my first visit.',
      message.trim(),
    ].filter(Boolean).join('\n\n');
    window.location.assign(`${ministry.whatsapp}?text=${encodeURIComponent(preparedMessage)}`);
  }

  return <dialog ref={dialog} className="visit-form-dialog" aria-labelledby="visit-form-title" onCancel={event => { event.preventDefault(); close(); }} onClick={event => { if (event.target === dialog.current) close(); }}>
    <form className="visit-form" onSubmit={submit}>
      <div className="visit-form-heading">
        <div>
          <p className="mp-eyebrow">Plan your visit</p>
          <h2 id="visit-form-title">We would love to welcome you.</h2>
        </div>
        <button type="button" className="visit-form-close" onClick={close} aria-label="Close visit form">×</button>
      </div>
      <p>Tell us a little about yourself and our team will be ready to welcome you this Sunday.</p>
      <label htmlFor="visit-name">Your name</label>
      <input id="visit-name" autoComplete="name" value={name} onChange={event => setName(event.target.value)} required pattern=".*\\S.*" />
      <label htmlFor="visit-phone">Phone or WhatsApp number <span>(optional)</span></label>
      <input id="visit-phone" type="tel" autoComplete="tel" value={phone} onChange={event => setPhone(event.target.value)} />
      <label htmlFor="visit-message">Anything you would like us to know <span>(optional)</span></label>
      <textarea id="visit-message" rows={4} value={message} onChange={event => setMessage(event.target.value)} maxLength={1000} placeholder="For example, let us know if you need help finding us." />
      <p className="visit-form-note">Your details are sent only when you continue to WhatsApp.</p>
      <div className="visit-form-actions">
        <button type="button" className="mp-button mp-button-outline" onClick={close}>Maybe later</button>
        <button type="submit" className="mp-button">Continue to WhatsApp</button>
      </div>
    </form>
  </dialog>;
}
