import Shell from '../components/Shell';
import EnquiryForm from '../components/EnquiryForm';
import { ContactDetails } from '../components/Sections';
import { getServices } from '../../lib/site';

export const metadata = {
  title: 'Contact',
  description: 'Contact Amirait in Dehradun for websites, AI, automation, apps, marketing and design. Call, email or send us your project details.',
  alternates: { canonical: '/contact' },
};

export default async function Contact() {
  const services = await getServices();
  return (
    <Shell current="contact">
      <section className="contact" aria-labelledby="ct-title">
        <div className="contact-lead on-stone">
          <h1 id="ct-title" className="t0">Let’s talk about your project.</h1>
          <ContactDetails />
        </div>
        <div className="contact-body">
          <p className="lead">Share what you need in a few lines and our team will get back to you.</p>
          <EnquiryForm services={services} from="contact" />
        </div>
      </section>
    </Shell>
  );
}
