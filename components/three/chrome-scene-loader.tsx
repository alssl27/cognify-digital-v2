"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const ChromeScene = dynamic(() => import("./chrome-scene"), { ssr: false });

export function ChromeSceneLoader() {
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const canvas = document.createElement("canvas");
        setSupported(Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl")));
      } catch {
        setSupported(false);
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  if (!supported) {
    return (
      <div className="absolute inset-[18%] rounded-[42%] bg-[radial-gradient(circle_at_35%_25%,#faf9fc,#a77bff_22%,#7138e8_48%,#211b2c_72%)] opacity-75 blur-[1px] shadow-[0_0_120px_rgba(113,56,232,0.55)]" aria-hidden="true" />
    );
  }

  return <ChromeScene />;
}
