import { useLayoutEffect, useRef } from 'react';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { gsap } from '../animations/gsap';

gsap.registerPlugin(MotionPathPlugin);

const flows = [
  { id: 'factory-to-device', d: 'M 684 363 C 735 390, 770 425, 820 450 C 850 465, 875 485, 915 505', duration: 2.7 },
  { id: 'oil-to-device', d: 'M 600 665 C 690 640, 770 600, 845 590', duration: 2.9 },
  { id: 'farm-to-device', d: 'M 780 805 C 825 745, 870 680, 925 625', duration: 2.5 },
  { id: 'device-to-solar', d: 'M 1085 555 C 1180 535, 1285 520, 1405 535', duration: 3.1 },
  { id: 'device-to-servers', d: 'M 1080 640 C 1195 690, 1320 760, 1470 835', duration: 3.3 },
  { id: 'device-to-dashboard', d: 'M 1000 480 C 980 365, 1015 250, 1110 180', duration: 2.4 },
];

export function DataPacketsOverlay() {
  const pathRefs = useRef<SVGPathElement[]>([]);
  const packetRefs = useRef<SVGCircleElement[]>([]);

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      flows.forEach((flow, flowIndex) => {
        const path = pathRefs.current[flowIndex];
        if (!path) return;

        [0].forEach((delay) => {
          const packet = packetRefs.current[flowIndex];
          if (!packet) return;

          gsap.to(packet, {
            delay,
            duration: flow.duration,
            repeat: -1,
            ease: 'none',
            motionPath: { path, align: path, alignOrigin: [0.5, 0.5] },
          });
        });
      });
    });

    return () => context.revert();
  }, []);

  return (
    <svg className="data-packets-overlay" viewBox="0 0 1756 986" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      {flows.map((flow, index) => <path key={flow.id} ref={(node) => { if (node) pathRefs.current[index] = node; }} d={flow.d} className="data-packet-path" />)}
      {flows.map((flow, flowIndex) => <circle key={flow.id} ref={(node) => { if (node) packetRefs.current[flowIndex] = node; }} className="data-packet" r="6" />)}
    </svg>
  );
}
