import { useAppContext } from '../hooks/useAppContext';
import { Toaster } from 'react-hot-toast';
import Navbar from './Navbar';

export default function Layout({ children }) {
  const { theme } = useAppContext();

  return (
    <div className={theme === 'dark' ? 'dark' : ''}>
      <div className="bg-page min-h-screen">
        <Navbar />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {children}
        </main>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: 'var(--card-bg)',
              backdropFilter: 'blur(16px)',
              color: 'var(--text-primary)',
              border: '1px solid var(--card-border)',
            },
          }}
        />
      </div>
    </div>
  );
}
