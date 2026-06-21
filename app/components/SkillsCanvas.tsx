"use client";
import { useEffect, useRef } from "react";

const SKILLS = [
  { name: "Next.js", border: "#f5f5f5" }, // Faint Grey
  { name: "React", border: "#e0f2fe" }, // Faint Blue
  { name: "Tailwind CSS", border: "#e0f7fa" }, // Faint Cyan
  { name: "Android Studio", border: "#dcfce7" }, // Faint Green
  { name: "Laravel", border: "#fee2e2" }, // Faint Red
  { name: "N8N", border: "#ede9fe" }, // Faint Purple
  { name: "Oracle SQL", border: "#ffedd5" }, // Faint Orange
  { name: "Cloud Computing", border: "#e0f2fe" }, // Faint Blue (Sky-100)
  { name: "Database Design", border: "#ffedd5" }, // Faint Orange
  { name: "Prototyping", border: "#fce7f3" }, // Faint Pink
  { name: "Google Sheets", border: "#d1fae5" }, // Faint Green
];

export default function SkillsCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<{
    engine: import("matter-js").Engine;
    render: import("matter-js").Render;
    runner: import("matter-js").Runner;
  } | null>(null);

  useEffect(() => {
    let Matter: typeof import("matter-js");
    let engine: import("matter-js").Engine;
    let render: import("matter-js").Render;
    let runner: import("matter-js").Runner;
    let ground: import("matter-js").Body;
    let leftWall: import("matter-js").Body;
    let rightWall: import("matter-js").Body;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const init = async () => {
      Matter = await import("matter-js");
      const { Engine, Render, Runner, Bodies, World, Mouse, MouseConstraint, Events } = Matter;

      const container = containerRef.current;
      if (!container) return;
      
      const W = container.clientWidth;
      const H = 360; 
      if (W === 0) return;

      canvas.width = W;
      canvas.height = H;

      engine = Engine.create({ gravity: { x: 0, y: 0.8 } });
      render = Render.create({
        canvas,
        engine,
        options: {
          width: W,
          height: H,
          wireframes: false,
          background: "#f8fafc", // Changed background
        },
      });

      // Boundaries
      ground = Bodies.rectangle(W / 2, H + 50, W + 100, 100, { isStatic: true });
      leftWall = Bodies.rectangle(-50, H / 2, 100, H * 3, { isStatic: true });
      rightWall = Bodies.rectangle(W + 50, H / 2, 100, H * 3, { isStatic: true });
      World.add(engine.world, [ground, leftWall, rightWall]);

      const bodies: any[] = [];

      SKILLS.forEach((skill, i) => {
        const ctx = canvas.getContext("2d");
        let textW = 70;
        if (ctx) {
          ctx.font = "300 13px Inter, sans-serif";
          textW = ctx.measureText(skill.name).width;
        }
        
        const pillW = textW + 40;
        const pillH = 38;
        const x = W / 2 + (Math.random() - 0.5) * (W * 0.8);
        const y = -100 - i * 40; // Changed to make them more dense

        const body = Bodies.rectangle(x, y, pillW, pillH, {
          restitution: 0.5, 
          friction: 0.2,
          frictionAir: 0.02,
          chamfer: { radius: pillH / 2 },
          render: {
            fillStyle: "rgba(255, 255, 255, 0.8)",
            strokeStyle: skill.border,
            lineWidth: 1,
          },
        });
        
        (body as any).label = skill.name;
        (body as any).borderColor = skill.border;
        bodies.push(body);
      });

      World.add(engine.world, bodies);

      const mouse = Mouse.create(canvas);
      const mConstraint = MouseConstraint.create(engine, {
        mouse,
        constraint: { 
          stiffness: 0.15, 
          render: { visible: false } 
        },
      });
      World.add(engine.world, mConstraint);
      render.mouse = mouse;

      // Custom drawing for glassmorphism look
      Events.on(render, "afterRender", () => {
        const ctx = render.context;
        bodies.forEach((body) => {
          const { x, y } = body.position;
          const { angle } = body;
          const { label, borderColor } = body;

          const w = body.bounds.max.x - body.bounds.min.x;
          const h = 38;

          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(angle);

          // Draw the Pill (Kapsul rounded-full)
          ctx.beginPath();
          const pW = w - 4;
          ctx.roundRect(-pW / 2, -h / 2, pW, h, h / 2);
          
          // Fill: White/80 (simulating backdrop-blur-md appearance)
          ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
          ctx.fill();
          
          // Border: Pastel 
          ctx.strokeStyle = borderColor;
          ctx.lineWidth = 1.2;
          ctx.stroke();

          // Text Style: Slate-700 font tipis
          ctx.font = "300 13px Inter, sans-serif";
          ctx.fillStyle = "#334155";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(label, 0, 1);

          ctx.restore();
        });
      });

      runner = Runner.create();
      Runner.run(runner, engine);
      Render.run(render);
      sceneRef.current = { engine, render, runner };
    };

    let initialized = false;
    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        if (entry.contentRect.width > 0) {
          if (!initialized) {
            initialized = true;
            init();
          } else if (Matter && engine && render) {
            const newW = entry.contentRect.width;
            const newH = 360;
            canvas.width = newW;
            canvas.height = newH;
            render.options.width = newW;
            render.options.height = newH;
            Matter.Body.setPosition(ground, { x: newW / 2, y: newH + 50 });
            Matter.Body.setPosition(rightWall, { x: newW + 50, y: newH / 2 });
          }
        }
      }
    });

    if (containerRef.current) resizeObserver.observe(containerRef.current);

    return () => {
      resizeObserver.disconnect();
      if (sceneRef.current) {
        const { render, runner } = sceneRef.current;
        import("matter-js").then(({ Render, Runner }) => {
          Render.stop(render);
          Runner.stop(runner);
          if (render.canvas) render.canvas.remove();
        });
      }
    };
  }, []);

  return (
    <section className="w-full flex justify-center py-24 bg-white scroll-mt-24">
      <div className="max-w-5xl w-full px-8 flex flex-col items-center">
        <div className="text-center mb-10">
          <p className="text-[10px] tracking-[0.4em] uppercase text-slate-400 mb-6 font-light">Things I Work With</p>
          <div className="flex flex-col gap-2">
            <p className="text-sm text-slate-400 italic font-light opacity-80">*Drag and throw the blocks!*</p>
          </div>
        </div>
        
        <div 
          ref={containerRef}
          className="relative w-full rounded-[2.5rem] overflow-hidden bg-[#f8fafc] border border-slate-100 shadow-sm"
          style={{ height: 360 }}
        >
          <canvas ref={canvasRef} className="block w-full h-full cursor-grab active:cursor-grabbing" />
          
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 pointer-events-none opacity-20">
             <span className="text-[8px] text-slate-400 uppercase tracking-[0.5em] font-light italic">Interactive Playground</span>
          </div>
        </div>
      </div>
    </section>
  );
}
