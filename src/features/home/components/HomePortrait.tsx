"use client";

import Image from "next/image";
import { FiPlay } from "react-icons/fi";

type HomePortraitProps = {
  onPlay: () => void;
};

export default function HomePortrait({ onPlay }: HomePortraitProps) {
  return (
    <div className="relative flex w-full items-center justify-center">
      <div
        aria-hidden="true"
        className="absolute aspect-square w-44 -rotate-12 rounded-full border border-cyan-300/25 sm:w-72 lg:w-96 light:border-sky-500/30"
      />
      <div
        aria-hidden="true"
        className="absolute aspect-square w-36 rotate-12 rounded-full border border-emerald-300/25 sm:w-60 lg:w-80 light:border-teal-500/30"
      />

      <div className="relative z-10 w-52 sm:w-72 md:w-80 lg:w-104">
        <Image
          src="/assets/images/my-half-photo.png"
          alt="Md. Abdullah Az-Zahur, Software Engineer"
          width={720}
          height={900}
          loading="eager"
          sizes="(max-width: 640px) 208px, (max-width: 768px) 288px, (max-width: 1024px) 320px, 416px"
          className="h-auto w-full object-contain drop-shadow-2xl"
        />
      </div>

      <div className="absolute bottom-4 left-4 z-20 hidden rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-1.5 font-mono text-xs text-slate-200 backdrop-blur-md md:block light:border-slate-300 light:bg-white/85 light:text-slate-700">
        <span className="text-emerald-400 light:text-teal-700">status</span> =
        &quot;building useful things&quot;
      </div>

      <button
        type="button"
        onClick={onPlay}
        className="absolute bottom-3 right-2 z-20 inline-flex items-center gap-2 rounded-lg border border-cyan-300/40 bg-slate-950/80 px-3 py-2 font-mono text-xs text-cyan-100 shadow-lg backdrop-blur transition hover:border-cyan-200 hover:bg-slate-900 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-cyan-300 md:bottom-4 md:right-4"
      >
        <FiPlay aria-hidden="true" className="h-3.5 w-3.5" />
        Play Snake
      </button>
    </div>
  );
}
