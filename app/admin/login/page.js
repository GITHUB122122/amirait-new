import Image from 'next/image';
import { redirect } from 'next/navigation';
import { getSession } from '../../../lib/auth/session';
import LoginForm from '../_ui/LoginForm';

export const metadata = { title: 'Sign in' };

/* The website's own building scene, with the blue build line where the form meets it. */
export default async function Login() {
  if (await getSession()) redirect('/admin');
  return (
    <main className="adm-login">
      <div className="adm-login-form">
        <a href="/"><Image src="/brand/amirait-logo.png" width={640} height={170} alt="Amirait, back to the website" priority sizes="180px" /></a>
        <div>
          <h1>Sign in to manage the website</h1>
          <LoginForm />
        </div>
      </div>
      <div className="adm-login-view"><Image src="/screens/hero/about-photo.webp" fill alt="" priority sizes="(max-width: 900px) 100vw, 60vw" /></div>
    </main>
  );
}
