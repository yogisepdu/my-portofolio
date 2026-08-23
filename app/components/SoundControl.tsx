"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";

const storageKey = "portfolio-sound-enabled";
const soundEvent = "portfolio-sound-change";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(soundEvent, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(soundEvent, callback);
  };
}

function getSnapshot() {
  return window.localStorage.getItem(storageKey) === "true";
}

function getServerSnapshot() {
  return false;
}

type AudioWindow = Window &
  typeof globalThis & {
    webkitAudioContext?: typeof AudioContext;
  };

export default function SoundControl() {
  const enabled = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const enabledRef = useRef(enabled);
  const audioContextRef = useRef<AudioContext | null>(null);
  const lastHoverRef = useRef(0);

  useEffect(() => {
    enabledRef.current = enabled;
  }, [enabled]);

  const tone = useCallback(
    (
      frequency: number,
      duration = 0.07,
      volume = 0.025,
      allowCreate = false,
    ) => {
      if (!enabledRef.current) return;

      const audioWindow = window as AudioWindow;
      const AudioContextClass =
        window.AudioContext || audioWindow.webkitAudioContext;

      if (!AudioContextClass) return;

      const context =
        audioContextRef.current ??
        (allowCreate ? new AudioContextClass() : null);

      if (!context) return;

      audioContextRef.current = context;

      const play = () => {
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        const now = context.currentTime;

        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(frequency, now);
        oscillator.frequency.exponentialRampToValueAtTime(
          frequency * 1.08,
          now + duration,
        );

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(volume, now + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        oscillator.connect(gain);
        gain.connect(context.destination);

        oscillator.start(now);
        oscillator.stop(now + duration + 0.02);
      };

      if (context.state === "suspended") {
        void context
          .resume()
          .then(play)
          .catch(() => undefined);
      } else {
        play();
      }
    },
    [],
  );

  useEffect(() => {
    const onPointerOver = (event: PointerEvent) => {
      if (!enabledRef.current) return;

      const target =
        event.target instanceof Element
          ? event.target.closest("a, button")
          : null;

      const previous =
        event.relatedTarget instanceof Element
          ? event.relatedTarget.closest("a, button")
          : null;

      const now = performance.now();

      if (!target || target === previous || now - lastHoverRef.current < 90) {
        return;
      }

      lastHoverRef.current = now;
      tone(520, 0.045, 0.012);
    };

    const onClick = (event: MouseEvent) => {
      const target =
        event.target instanceof Element
          ? event.target.closest("a, button")
          : null;

      if (!target || target.hasAttribute("data-sound-control")) {
        return;
      }

      tone(690, 0.075, 0.022, true);
    };

    document.addEventListener("pointerover", onPointerOver);

    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("pointerover", onPointerOver);

      document.removeEventListener("click", onClick);
    };
  }, [tone]);

  const toggleSound = () => {
    const next = !enabledRef.current;

    enabledRef.current = next;

    window.localStorage.setItem(storageKey, String(next));

    window.dispatchEvent(new Event(soundEvent));

    if (next) {
      tone(660, 0.09, 0.028, true);

      window.setTimeout(() => {
        tone(880, 0.12, 0.024, true);
      }, 85);
    }
  };

  return (
    <button
      type="button"
      data-sound-control
      onClick={toggleSound}
      aria-label={
        enabled ? "Turn interface sound off" : "Turn interface sound on"
      }
      aria-pressed={enabled}
      title={enabled ? "Sound on" : "Sound off"}
      className="group relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-black/10 bg-white/70 text-slate-700 shadow-sm backdrop-blur-xl transition hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-white/5 dark:text-white"
    >
      {enabled ? (
        <Volume2 className="h-[18px] w-[18px]" />
      ) : (
        <VolumeX className="h-[18px] w-[18px]" />
      )}

      <span className="absolute inset-0 -z-10 scale-0 rounded-full bg-pink-500/15 transition duration-300 group-hover:scale-100" />

      {enabled && (
        <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
      )}
    </button>
  );
}
