"use client";

import { useEffect, useRef } from "react";
import VanillaTilt from "vanilla-tilt";

const TiltImage = ({image}) => {
    const tiltRef = useRef(null);

    useEffect(() => {
        const node = tiltRef.current;
        if (node) {
            VanillaTilt.init(node, {
                max: 25,
                speed: 400,
                glare: true,
                "max-glare": 0.3,
                scale: 1.05,
            });
        }

        return () => {
            if (node?.vanillaTilt) {
                node.vanillaTilt.destroy();
            }
        };
    }, []);

    return (
        <div ref={tiltRef} className=" rounded-2xl overflow-hidden">
            <img
                src={image}
                alt="Minha foto"
                className="w-[600px] rounded-2xl shadow-lg"
            />
        </div>
    );
};

export default TiltImage;
