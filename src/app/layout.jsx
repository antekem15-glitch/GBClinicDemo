import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CookieConsent from '@/components/CookieConsent';
import { CLINIC } from '@/data/clinicData';

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || 'https://cavendishharley-demo.co.uk'
  ),
  title: {
    default: 'Cavendish & Harley Medical Clinic [DEMO] | Aesthetic Medicine & Private Doctors London W1G',
    template: '%s | Cavendish & Harley Clinic [DEMO]',
  },
  description:
    'Doctor-led aesthetic medicine, consultant medical dermatology, and private GP clinic in Marylebone, London W1G, England. GMC-registered physicians, HMRC VAT-transparent fees, and UK GDPR Art. 9 safeguards [DEMO].',
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    siteName: CLINIC.name,
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0C4A6E',
};

const clinicJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'MedicalClinic',
  name: CLINIC.name,
  url: 'https://cavendishharley-demo.co.uk',
  telephone: '+44 20 7946 0182',
  email: CLINIC.emailGeneral,
  medicalSpecialty: ['Dermatology', 'PrimaryCare'],
  address: {
    '@type': 'PostalAddress',
    streetAddress: '28 Welbeck Street, Marylebone',
    addressLocality: 'London',
    postalCode: 'W1G 8EW',
    addressCountry: 'GB',
  },
  // No self-serving AggregateRating schema (Google Self-Serving-Review Policy compliance).
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-GB">
      <body className="min-h-screen bg-[#FAFAFA] text-[#0F172A] antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicJsonLd) }}
        />

        <Header />

        <main id="main-content" className="min-h-[70vh]">
          {children}
        </main>

        <Footer />
        <CookieConsent />
      </body>
    </html>
  );
}
