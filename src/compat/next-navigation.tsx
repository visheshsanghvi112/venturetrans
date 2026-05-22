import { useLocation } from 'react-router-dom';

export function usePathname() {
  const location = useLocation();
  return location.pathname;
}

export function notFound() {
  // Return a component or trigger a fallback in React Router
  return null;
}
