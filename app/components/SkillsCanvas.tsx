"use client";
import { useEffect, useRef, useState } from "react";
import type Matter from "matter-js";
import { useLanguage } from "../context/LanguageContext";
import { SKILLS, UI_COPY, t } from "../data/portfolio";
import { SketchArrowDown } from "./NotionSketches";

interface SkillBody extends Matter.Body {
  skillLabel: string;
  pillW: number;
  pillH: number;
}

const CANVAS_HEIGHT = 220;
const PILL_HEIGHT = 40;

export default function SkillsCanvas() {
  const { lang } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [resetKey, setResetKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    let cleanupFn: (() => void) | null = null;

    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const init = async () => {
      const Matter = await import("matter-js");
      if (cancelled) return;

      const { Engine, Render, Runner, Bodies, World, Mouse, MouseConstraint, Events } = Matter;

      const W = container.clientWidth;
      const H = CANVAS_HEIGHT;
      if (W === 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;

      const getDarkMode = () => document.documentElement.classList.contains("dark");
      let darkMode = getDarkMode();

      const engine = Engine.create({ gravity: { x: 0, y: 1.0 } });
      const render = Render.create({
        canvas,
        engine,
        options: {
          width: W,
          height: H,
          pixelRatio: dpr,
          wireframes: false,
          background: darkMode ? "#171717" : "#f5f5f5",
        },
      });

      const ground = Bodies.rectangle(W / 2, H + 40, W + 120, 80, {
        isStatic: true,
        render: { visible: false },
      });
      const leftWall = Bodies.rectangle(-40, H / 2, 80, H * 3, {
        isStatic: true,
        render: { visible: false },
      });
      const rightWall = Bodies.rectangle(W + 40, H / 2, 80, H * 3, {
        isStatic: true,
        render: { visible: false },
      });
      World.add(engine.world, [ground, leftWall, rightWall]);

      const measureCtx = canvas.getContext("2d");
      const cols = Math.max(3, Math.floor(W / 150));
      const bodies: SkillBody[] = SKILLS.map((skill, i) => {
        let textW = 76;
        if (measureCtx) {
          measureCtx.font = "500 13.5px Inter, -apple-system, sans-serif";
          textW = measureCtx.measureText(skill).width;
        }

        const pillW = Math.ceil(textW + 40);
        const col = i % cols;
        const row = Math.floor(i / cols);
        const slotW = (W - 48) / cols;
        const x = Math.max(
          pillW / 2 + 12,
          Math.min(W - pillW / 2 - 12, 24 + col * slotW + slotW / 2)
        );
        const y = 10 - row * 48;

        const body = Bodies.rectangle(x, y, pillW, PILL_HEIGHT, {
          restitution: 0.38,
          friction: 0.25,
          frictionAir: 0.015,
          chamfer: { radius: PILL_HEIGHT / 2 },
          render: { visible: false },
        }) as SkillBody;

        body.skillLabel = skill;
        body.pillW = pillW;
        body.pillH = PILL_HEIGHT;
        return body;
      });

      World.add(engine.world, bodies);

      const mouse = Mouse.create(canvas);
      mouse.pixelRatio = dpr;
      const mouseWithWheel = mouse as unknown as {
        element: HTMLElement;
        mousewheel: EventListener;
      };
      mouseWithWheel.element.removeEventListener("wheel", mouseWithWheel.mousewheel);

      const mConstraint = MouseConstraint.create(engine, {
        mouse,
        constraint: {
          stiffness: 0.18,
          render: { visible: false },
        },
      });
      World.add(engine.world, mConstraint);
      render.mouse = mouse;

      // Sync canvas background & pill colors when dark mode toggles
      const themeObserver = new MutationObserver(() => {
        darkMode = getDarkMode();
        render.options.background = darkMode ? "#171717" : "#f5f5f5";
      });
      themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class"],
      });

      Events.on(render, "afterRender", () => {
        const ctx = render.context;
        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        for (const body of bodies) {
          const { x, y } = body.position;
          const { angle, skillLabel, pillW, pillH } = body;

          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(angle);

          // Subtle Notion-style ink offset shadow
          ctx.beginPath();
          ctx.roundRect(-pillW / 2 + 2, -pillH / 2 + 2.5, pillW, pillH, pillH / 2);
          ctx.fillStyle = darkMode ? "rgba(255, 255, 255, 0.08)" : "rgba(23, 23, 23, 0.1)";
          ctx.fill();

          // Crisp paper pill with ink outline
          ctx.beginPath();
          ctx.roundRect(-pillW / 2, -pillH / 2, pillW, pillH, pillH / 2);
          ctx.fillStyle = darkMode ? "#1c1c1c" : "#ffffff";
          ctx.fill();
          ctx.strokeStyle = darkMode ? "#525252" : "#262626";
          ctx.lineWidth = 1.4;
          ctx.stroke();

          ctx.font = "500 13.5px Inter, -apple-system, sans-serif";
          ctx.fillStyle = darkMode ? "#f5f5f5" : "#171717";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(skillLabel, 0, 0.5);

          ctx.restore();
        }

        ctx.restore();
      });

      const runner = Runner.create();
      Runner.run(runner, engine);
      Render.run(render);

      const resizeObserver = new ResizeObserver((entries) => {
        for (const entry of entries) {
          const newW = Math.floor(entry.contentRect.width);
          if (newW > 0 && newW !== render.options.width) {
            canvas.width = newW * dpr;
            canvas.height = H * dpr;
            canvas.style.width = `${newW}px`;
            canvas.style.height = `${H}px`;
            render.options.width = newW;
            render.options.height = H;
            Matter.Body.setPosition(ground, { x: newW / 2, y: H + 40 });
            Matter.Body.setPosition(rightWall, { x: newW + 40, y: H / 2 });
          }
        }
      });
      resizeObserver.observe(container);

      cleanupFn = () => {
        themeObserver.disconnect();
        resizeObserver.disconnect();
        Render.stop(render);
        Runner.stop(runner);
        World.clear(engine.world, false);
        Engine.clear(engine);
      };
    };

    init();

    return () => {
      cancelled = true;
      if (cleanupFn) cleanupFn();
    };
  }, [resetKey]);

  return (
    <section className="mx-auto max-w-5xl px-6 pb-16 reveal">
      <div className="mb-3 flex items-center justify-between text-[12.5px] text-neutral-400 dark:text-neutral-500">
        <span className="inline-flex items-center gap-1.5">
          <span>{t(UI_COPY.skills.hint, lang)}</span>
          <SketchArrowDown className="h-4 w-6 text-neutral-400 dark:text-neutral-500 translate-y-0.5" />
        </span>
        <button
          type="button"
          onClick={() => setResetKey((k) => k + 1)}
          className="rounded-full px-2.5 py-0.5 text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-900 hover:text-neutral-950 dark:hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 transition-colors cursor-pointer"
        >
          {t(UI_COPY.skills.reset, lang)}
        </button>
      </div>

      <div
        ref={containerRef}
        className="relative w-full overflow-hidden rounded-2xl border-2 border-neutral-900/80 dark:border-neutral-300/80 bg-neutral-100/70 dark:bg-neutral-900 shadow-[4px_4px_0_0_rgba(23,23,23,0.08)] dark:shadow-[4px_4px_0_0_rgba(255,255,255,0.08)]"
        style={{ height: CANVAS_HEIGHT }}
      >
        <div className="pointer-events-none absolute inset-0 bg-sketch-dots opacity-80 z-10" />
        <canvas
          ref={canvasRef}
          className="relative block h-full w-full cursor-grab active:cursor-grabbing"
        />
      </div>
    </section>
  );
}
