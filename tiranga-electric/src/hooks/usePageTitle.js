import { useEffect } from 'react';
export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | Tiranga Electric` : 'Tiranga Electric';
  }, [title]);
}
