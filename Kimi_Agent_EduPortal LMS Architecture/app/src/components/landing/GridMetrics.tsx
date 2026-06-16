import { useRef, useEffect } from "react";

interface GridNode {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  z: number;
  sx: number;
  sy: number;
  connections: number[];
}

export default function GridMetrics() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let cols = 5;
    let rows = 5;
    let time = 0;
    let mouseX = 0;
    let mouseY = 0;
    let hasMouse = false;
    let animId = 0;

    const grid: GridNode[][] = [];
    const origin = { x: 0.5, y: 0.35 };

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas!.parentElement?.clientWidth || window.innerWidth;
      height = canvas!.parentElement?.clientHeight || window.innerHeight;
      canvas!.width = width * dpr;
      canvas!.height = height * dpr;
      canvas!.style.width = width + "px";
      canvas!.style.height = height + "px";
      ctx!.scale(dpr, dpr);
      initGrid();
    }

    function initGrid() {
      const spacingX = width * 0.25;
      const spacingY = height * 0.25;
      cols = 5;
      rows = 5;
      const offsetX = (width - (cols - 1) * spacingX) / 2;
      const offsetY = (height - (rows - 1) * spacingY) / 2;

      grid.length = 0;
      for (let i = 0; i < cols; i++) {
        grid[i] = [];
        for (let j = 0; j < rows; j++) {
          const baseX = i * spacingX + offsetX;
          const baseY = j * spacingY + offsetY;
          const node: GridNode = {
            baseX,
            baseY,
            x: 0,
            y: 0,
            z: 0,
            sx: 0,
            sy: 0,
            connections: [(i + 1) * j + i],
          };
          grid[i][j] = node;
        }
      }
    }

    function to3D(x: number, y: number) {
      const dx = x / width - origin.x;
      const dy = y / height - origin.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      return {
        x,
        y,
        z: -1200 * Math.pow(dist, 2) * Math.pow(1.3, 2),
      };
    }

    function project(x: number, y: number, z: number) {
      return {
        sx: x,
        sy: y + z * 0.0015,
      };
    }

    function drawLine(x1: number, y1: number, x2: number, y2: number, opacity: number) {
      const grad = ctx!.createLinearGradient(x1, y1, x2, y2);
      grad.addColorStop(0, `rgba(59, 130, 246, ${opacity * 0.15})`);
      grad.addColorStop(0.5, `rgba(139, 92, 246, ${opacity * 0.15})`);
      grad.addColorStop(1, `rgba(59, 130, 246, ${opacity * 0.15})`);
      ctx!.strokeStyle = grad;
      ctx!.lineWidth = 1.5;
      ctx!.beginPath();
      ctx!.moveTo(x1, y1);
      ctx!.lineTo(x2, y2);
      ctx!.stroke();
    }

    function render() {
      ctx!.clearRect(0, 0, width, height);
      ctx!.fillStyle = "rgba(5, 10, 20, 0.4)";
      ctx!.fillRect(0, 0, width, height);
      time += 0.008;

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const node = grid[i][j];
          node.x = node.baseX;
          node.y = node.baseY;
          const z3d = to3D(node.baseX, node.baseY);
          node.z = z3d.z;

          const waveAmp = 8;
          const waveFreq = 0.001;
          node.y += Math.sin(time + node.x * waveFreq) * waveAmp;
          node.x += Math.cos(time + node.y * waveFreq) * waveAmp;

          const proj = project(node.x, node.y, node.z);
          node.sx = proj.sx;
          node.sy = proj.sy;

          if (hasMouse) {
            const dx = node.sx - mouseX;
            const dy = node.sy - mouseY;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 100 && dist > 0) {
              const force = Math.pow(1 - dist / 100, 2) * 30;
              node.x += (dx / dist) * force;
              node.y += (dy / dist) * force;
              const pushed = project(node.x, node.y, node.z);
              node.sx = pushed.sx;
              node.sy = pushed.sy;
            }
          }
        }
      }

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const node = grid[i][j];
          for (const connectionId of node.connections) {
            const ti = connectionId % cols;
            const tj = Math.floor(connectionId / cols);
            if (ti < cols && tj < rows && ti >= 0 && tj >= 0) {
              const neighbor = grid[ti][tj];
              const dist = Math.hypot(node.sx - neighbor.sx, node.sy - neighbor.sy);
              const opacity = Math.max(0, 1 - dist / (width * 0.35));
              drawLine(node.sx, node.sy, neighbor.sx, neighbor.sy, opacity);
            }
          }
        }
      }

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const node = grid[i][j];
          const grad = ctx!.createRadialGradient(node.sx, node.sy, 0, node.sx, node.sy, 5);
          grad.addColorStop(0, "rgba(248, 250, 252, 0.9)");
          grad.addColorStop(1, "rgba(59, 130, 246, 0)");
          ctx!.fillStyle = grad;
          ctx!.beginPath();
          ctx!.arc(node.sx, node.sy, 5, 0, Math.PI * 2);
          ctx!.fill();
        }
      }

      animId = requestAnimationFrame(render);
    }

    function onMouseMove(e: MouseEvent) {
      const rect = canvas!.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
      hasMouse = true;
    }

    function onMouseLeave() {
      hasMouse = false;
    }

    window.addEventListener("resize", resize);
    canvas.addEventListener("mousemove", onMouseMove);
    canvas.addEventListener("mouseleave", onMouseLeave);

    resize();
    render();

    return () => {
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", onMouseMove);
      canvas.removeEventListener("mouseleave", onMouseLeave);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 1,
      }}
    />
  );
}
