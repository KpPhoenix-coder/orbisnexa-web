import type {ReactNode} from 'react';

export function DeviceFrame({children}: {children: ReactNode}) {
  return <figure className="service-scene software-scene">
    <img src="/service-laptop.webp" width={1448} height={1086} fetchPriority="high" alt="LabOrbis workflow from patient registration and sample tracking to verified PDF reports"/>
    {children}
  </figure>;
}
