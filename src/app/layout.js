import './globals.css';

export const metadata = {
  title: 'Ammar Portfolio - Full Stack Developer',
  description:
    'Professional portfolio of Ammar, a Full Stack Developer and UI/UX Designer specializing in modern web technologies.',
  keywords: 'portfolio, developer, full stack, react, node.js, web development',
  authors: [{ name: 'Ammar' }],
  viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth dark">
      <body className="antialiased">{children}</body>
    </html>
  );
}
