import { useEffect, useRef, useState } from 'react';

export default function Reveal({ as: Element = 'div', children, className = '', delay = 0, ...props }) {
  const elementRef = useRef(null);
  const [isVisible, setIsVisible] = useState(() => (
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ));

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;

      // Reveal sections once. Reversing the state when a section leaves the
      // viewport makes mobile scrolling look like the content is bouncing.
      setIsVisible(true);
      observer.unobserve(entry.target);
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return <Element
    ref={elementRef}
    className={`reveal-on-scroll ${isVisible ? 'is-visible' : ''} ${className}`.trim()}
    style={{ '--reveal-delay': `${delay}ms` }}
    {...props}
  >
    {children}
  </Element>;
}
