import { useState, useEffect, useCallback } from "react";


export default function useNavigation() {
  const [directory, setDirectory] = useState(window.location.pathname);

  const navigateTo = useCallback((path) => {
      window.history.pushState({}, "", path);
      setDirectory(path);
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setDirectory(window.location.pathname);
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  return { directory, navigateTo };
}