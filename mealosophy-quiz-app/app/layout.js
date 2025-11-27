import './globals.css';

export const metadata = {
  title: 'Mealosophy Dosha Discovery Quiz',
  description: "Discover your Ayurvedic body type (Vata, Pitta, or Kapha) and get personalized food recommendations. India's timeless nourishment, made for today.",
  keywords: 'dosha, ayurveda, quiz, vata, pitta, kapha, mealosophy, indian food, wellness',
  openGraph: {
    title: 'Discover Your Dosha | Mealosophy',
    description: 'Take our quick quiz to discover your Ayurvedic body type and get personalized food recommendations.',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>{children}</body>
    </html>
  );
}
