import { Suspense, useEffect, useRef, useState, type ReactNode } from 'react';

type Props = { id: string; height: string; children: ReactNode };

export function DeferredSection({ id, height, children }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (!('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { rootMargin: '600px 0px' });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} id={visible ? undefined : id} className="deferred-section" style={visible ? undefined : { minHeight: height }}>
      {visible && <Suspense fallback={<div className="deferred-section__loading" style={{ minHeight: height }} aria-label="Loading section" />}>{children}</Suspense>}
    </div>
  );
}
