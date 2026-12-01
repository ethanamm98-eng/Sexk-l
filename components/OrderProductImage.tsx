"use client";

import { useState } from "react";
import { Package } from "lucide-react";

export default function OrderProductImage({ src, name }: { src?: string | null; name: string }) {
  const [failedSource, setFailedSource] = useState<string | null>(null);

  return (
    <div className="!flex !h-24 !w-20 !shrink-0 !items-center !justify-center !overflow-hidden !rounded-xl !border !border-[#eadfed] !bg-white !p-2">
      {src && failedSource !== src ? (
        <img
          src={src}
          alt={name}
          loading="lazy"
          className="!h-full !w-full !object-contain"
          onError={() => setFailedSource(src)}
        />
      ) : (
        <Package className="!h-8 !w-8 !text-[#8b1ac8]/50" aria-label="Imagen no disponible" />
      )}
    </div>
  );
}
