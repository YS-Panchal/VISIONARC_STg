import { permanentRedirect } from 'next/navigation';

export default function CookiesPolicyRedirect() {
  permanentRedirect('/cookie-policy');
}
