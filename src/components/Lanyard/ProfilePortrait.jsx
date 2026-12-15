import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import portrait from './naim-portrait.jpg';

const Lanyard = lazy(() => import('./Lanyard.jsx'));

export default function ProfilePortrait() {
  const stage = useRef(null);
  const [near, setNear] = useState(false);
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(preference.matches);
    preference.addEventListener('change', update);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setNear(true);
      observer.disconnect();
    }, { rootMargin: '240px' });
    observer.observe(stage.current);
    return () => {
      observer.disconnect();
      preference.removeEventListener('change', update);
    };
  }, []);

  return (
    <figure className="profile-portrait">
      <div ref={stage} className="profile-portrait-stage">
        <img className="profile-portrait-photo" src={portrait} alt="Portrait of Na’im Fakhrudin" width="900" height="1600" loading="lazy" decoding="async" />
        {near && !reduced && (
          <Suspense fallback={null}>
            <Lanyard frontImage={portrait} imageFit="cover" intro={false} cardColor="#20202b" strapColor="#6552bd"
              metal="graphite" finish="matte" size={0.79} strapLength={0.34} breeze={0} />
          </Suspense>
        )}
      </div>
    </figure>
  );
}
