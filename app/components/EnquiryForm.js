import { getCompany } from '../../lib/site';

/*
  The enquiry form, shared by the homepage and the contact page. It posts to
  /api/contact with or without JavaScript; components/Site.js adds inline feedback.
  `from` tells the API which page to return to when there is no JavaScript.
*/
export default async function EnquiryForm({ services, from }) {
  const { email } = await getCompany();
  return (
    <form className="form" action="/api/contact" method="post" data-form={email} noValidate>
      {from && <input type="hidden" name="from" value={from} />}
      <div className="field">
        <label htmlFor="f-name">Your name</label>
        <input id="f-name" name="name" autoComplete="name" required maxLength={120} />
      </div>
      <div className="field">
        <label htmlFor="f-email">Email</label>
        <input id="f-email" name="email" type="email" autoComplete="email" required maxLength={200} />
      </div>
      <div className="field">
        <label htmlFor="f-phone">Phone <span>(optional)</span></label>
        <input id="f-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} />
      </div>
      <div className="field">
        <label htmlFor="f-service">What do you need?</label>
        <select id="f-service" name="services" defaultValue="">
          <option value="">Not sure yet</option>
          {services.map((s) => <option key={s.id} value={s.name} data-id={s.id}>{s.name}</option>)}
          <option value="AI services" data-id="ai">AI and automation</option>
        </select>
      </div>
      <div className="field field-wide">
        <label htmlFor="f-msg">About your project</label>
        <textarea id="f-msg" name="message" rows={5} required maxLength={4000}></textarea>
      </div>
      <input className="hp" type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="form-foot">
        <button className="btn" type="submit">Send enquiry</button>
        <p className="form-status" role="status" data-status></p>
      </div>
    </form>
  );
}
