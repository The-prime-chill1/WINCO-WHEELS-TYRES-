import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

export function useInteractive() {
  return useSyncExternalStore(subscribe, clientSnapshot, serverSnapshot);
}
