import { useEffect, useState } from "react";
import type { BiositeFull } from "../types/Biosite";
import { biositeService } from "../services/biositeService";

/**
 * Biosite del admin del que depende este (null si no tiene admin o aún no se
 * sabe). Se usa para saber qué comparte el admin con sus usuarios hijos.
 */
export const useParentBiosite = (slug?: string | null, enabled = true): BiositeFull | null => {
    const [parent, setParent] = useState<BiositeFull | null>(null);

    useEffect(() => {
        setParent(null);
        if (!slug || !enabled) return;
        let isMounted = true;

        biositeService
            .getBySlugWithParent(slug)
            .then((response) => {
                if (isMounted && Array.isArray(response) && response.length > 1) setParent(response[1]);
            })
            .catch(() => undefined);

        return () => {
            isMounted = false;
        };
    }, [slug, enabled]);

    return parent;
};
