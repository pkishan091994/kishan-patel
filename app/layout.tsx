import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from 'react-hot-toast';
import { getProfile } from '@/lib/api';
import { DEFAULT_AVATAR, portraitUrl } from '@/lib/site';

function siteOrigin() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return 'https://kishan-patel.vercel.app';
}

const shareTitle = 'Kishan Patel — Mobile Application Developer';
const shareDescription =
  '9+ years of experience in mobile app development. Specializing in Flutter, iOS, Android, and React Native.';

export async function generateMetadata(): Promise<Metadata> {
  let image = DEFAULT_AVATAR;
  try {
    const profile = await getProfile();
    image = portraitUrl(profile?.avatar_url);
  } catch {
    image = DEFAULT_AVATAR;
  }

  return {
    metadataBase: new URL(siteOrigin()),
    title: 'Kishan Patel — Mobile Apps Founders Can Ship and Scale',
    description:
      'Portfolio of Kishan Patel, an IT Mobile Application Developer with 9+ years of experience in Flutter, iOS, Android, and React Native.',
    keywords: [
      'Kishan Patel',
      'Mobile Developer',
      'Flutter',
      'iOS',
      'Android',
      'React Native',
      'Portfolio',
    ],
    openGraph: {
      title: shareTitle,
      description: shareDescription,
      type: 'website',
      images: [
        {
          url: image,
          width: 800,
          height: 800,
          alt: 'Kishan Patel',
        },
      ],
    },
    twitter: {
      card: 'summary',
      title: shareTitle,
      description: shareDescription,
      images: [image],
    },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.875rem',
              border: '1px solid #e5e5e5',
              borderRadius: '8px',
              boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
            },
          }}
        />
      </body>
    </html>
  );
}
