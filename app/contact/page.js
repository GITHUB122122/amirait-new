import Shell from '../components/Shell';
import JsonLd from '../components/JsonLd';
import EnquiryForm from '../components/EnquiryForm';
import { ContactDetails } from '../components/Sections';
import { getServices, pageMeta } from '../../lib/site';
import { organization } from '../../lib/schema';

export const generateMetadata = () => pageMeta('contact');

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
      <JsonLd data={await organization()} />
    </Shell>
  );
}
