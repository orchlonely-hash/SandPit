import { useState, useEffect, usenavigate } from "react";

export function useNavigation() {
    const [directory, setDirectory] = useState(window.location.pathname);

    const navigateTo = (path) => {
        window.history.pushState({}, "", path);
        setDirectory(path);
    };

    return { directory, navigateTo };
}