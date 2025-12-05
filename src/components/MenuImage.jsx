import { useState } from "react";
import { useSpring, animated } from "@react-spring/web";

export default function MenuImage({ normalSrc, pixelSrc, alt }) {
    const [hovered, setHovered] = useState(false);

    const hasPixelVersion = Boolean(pixelSrc);
    const normalStyles = useSpring({
        opacity: (hovered && hasPixelVersion) ? 0 : 1,
        config: { duration: 500 },
    });

    const pixelStyles = useSpring({
        opacity: (hovered && hasPixelVersion) ? 1 : 0,
        config: { duration: 500 },
    });

    return (
        <div
            className="menu-image-wrapper"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
                position: "relative",
                width: "100%",      // Se adapta al ancho de la tarjeta (li)
                height: "200px",    // Altura fija para mantener uniformidad
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
                marginBottom: "10px" // Un poco de aire abajo
            }}
        >
            {/* Imagen Normal (HD) */}
            <animated.img
                src={normalSrc}
                alt={alt}
                style={{
                    ...normalStyles,
                    position: "absolute",
                    maxWidth: "100%",
                    maxHeight: "100%",
                    objectFit: "contain",
                    zIndex: 1 // Asegura orden de apilamiento
                }}
            />

            {/* Imagen Pixelada (Solo si existe) */}
            {hasPixelVersion && (
                <animated.img
                    src={pixelSrc}
                    alt={`${alt} pixelada`}
                    style={{
                        ...pixelStyles,
                        position: "absolute",
                        maxWidth: "100%",
                        maxHeight: "100%",
                        objectFit: "contain",
                        zIndex: 2,
                        imageRendering: "pixelated"
                    }}
                />
            )}
        </div>
    );
}