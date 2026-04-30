import { Metadata } from 'next';

const defaultTitle = 'Hometown Hub';
const defaultDescription = 'Connect with your community, locally';

export const metadata: Metadata = {
  title: defaultTitle,
  description: defaultDescription,
  metadataBase: new URL(process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'),
  openGraph: {
    title: defaultTitle,
    description: defaultDescription,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: defaultTitle,
    description: defaultDescription,
  },
};
