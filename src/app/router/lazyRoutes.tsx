import { lazy } from 'react';

export const NexusIncubalPost = lazy(() => import('../../pages/blog/nexusbiotox-incubal-ufal').then((m:any) => ({ default: m.NexusIncubalPost || m.default })));
export const DeuMatchPost = lazy(() => import('../../pages/blog/nexusbiotox-deu-match').then((m:any) => ({ default: m.default })));
