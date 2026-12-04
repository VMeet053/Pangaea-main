import { useEffect, useState } from "react";

const atlasUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-110m.json";

function boundaryPath({ arcs, transform }) {
    const { scale, translate } = transform;
    return arcs.map((arc) => {
        let longitude = 0;
        let latitude = 0;
        let previousX;
        return arc.map(([deltaX, deltaY]) => {
            longitude += deltaX;
            latitude += deltaY;
            const x = (longitude * scale[0] + translate[0] + 180) * 2;
            const y = (90 - latitude * scale[1] - translate[1]) * 2;
            const move = previousX === undefined || Math.abs(x - previousX) > 360;
            previousX = x;
            return `${move ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
        }).join("");
    }).join("");
}

export default function CountryBoundaries() {
    const [path, setPath] = useState("");

    useEffect(() => {
        const controller = new AbortController();
        fetch(atlasUrl, { signal: controller.signal })
            .then((response) => {
                if (!response.ok) throw new Error("World atlas unavailable");
                return response.json();
            })
            .then((atlas) => setPath(boundaryPath(atlas)))
            .catch(() => {
                // The local land outline remains visible if the atlas cannot load.
            });
        return () => controller.abort();
    }, []);

    return path && (
        <svg className="catalog-boundaries" viewBox="0 0 720 360" aria-hidden="true">
            <path d={path} fill="none" vectorEffect="non-scaling-stroke" />
        </svg>
    );
}
