import type { HeaderLayout } from "../types/Templates";
import { AvatarSection, BackgroundSection } from "./LivePreviewComponents";
import { useActiveHistories } from "../../history/hooks/useActiveHistories";
import { PolaroidHeader, PortraitHeader, TwinHeader, WindowsHeader, type TemplateHeaderProps } from "./TemplateHeaders";

interface BiositeHeaderProps extends TemplateHeaderProps {
    layout: HeaderLayout;
    // Estado de carga de imágenes que usa la cabecera clásica
    imageLoadStates: Record<string, string>;
    handleImageLoadStart?: (key: string) => void;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    handleImageLoad?: (...args: any[]) => void;
    handleImageError?: (key: string, url?: string) => void;
}

/**
 * Diseño por defecto: fondo con la foto de perfil circular encima. Sin foto de
 * perfil el círculo se oculta, salvo que haya historias: entonces muestra la
 * primera, con el aro para abrirlas.
 */
const ClassicHeader = ({ historyIndicator, ...props }: Omit<BiositeHeaderProps, "layout">) => {
    // Solo hace falta saber de las historias cuando falta la foto de perfil
    const histories = useActiveHistories(props.validAvatarImage ? undefined : props.biosite?.id);

    return (
        <>
            <BackgroundSection {...props} />
            <AvatarSection {...props} storyCover={histories[0]} historyIndicator={historyIndicator?.("circle")} />
        </>
    );
};

/**
 * Imagen de fondo y foto de perfil del vesite, dibujadas según la plantilla.
 * Lo que va debajo (nombre, descripción, links) no cambia con la plantilla.
 */
const BiositeHeader = ({ layout, historyIndicator, ...props }: BiositeHeaderProps) => {
    switch (layout) {
        case "twin":
            return <TwinHeader {...props} historyIndicator={historyIndicator} />;
        case "portrait":
            return <PortraitHeader {...props} historyIndicator={historyIndicator} />;
        case "polaroid":
            return <PolaroidHeader {...props} historyIndicator={historyIndicator} />;
        case "windows":
            return <WindowsHeader {...props} historyIndicator={historyIndicator} />;
        default:
            return <ClassicHeader {...props} historyIndicator={historyIndicator} />;
    }
};

export default BiositeHeader;
