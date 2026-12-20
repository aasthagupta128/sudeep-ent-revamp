import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export default function GoToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      aria-label="Scroll to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-6 left-6 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-medical text-white shadow-md transition-transform duration-150 hover:-translate-y-0.5 hover:bg-medical-dark"
    >
      <ArrowUp className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}
