import './globals.css';

export const metadata = {
  title: 'InterudeX',
  description: 'Step-by-step solutions for PortSwigger Web Security Academy. Master offensive security with InterudeX.',
};

import Navbar from '../components/Navbar';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <div className="app-wrapper">
          <Navbar />
          <main style={{ paddingTop: '80px' }}>
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
