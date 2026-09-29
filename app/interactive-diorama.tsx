"use client";

import React, { useEffect, useRef, useState } from "react";

export function InteractiveDiorama() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const [activeMode, setActiveMode] = useState<"standard" | "wireframe" | "celestial">("standard");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;

    function resize() {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx?.scale(dpr, dpr);
    }

    resize();
    window.addEventListener("resize", resize);

    let angle = 0;
    let marbleProgress1 = 0;
    let marbleProgress2 = 0.5;
    let dragAngleX = 0;
    let dragAngleY = 0;
    let isDragging = false;
    let startX = 0;
    let startY = 0;

    // Track pointer
    const handleMouseDown = (e: MouseEvent) => {
      isDragging = true;
      startX = e.clientX;
      startY = e.clientY;
      setIsInteracting(true);
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      dragAngleX += dx * 0.005;
      dragAngleY = Math.max(-0.4, Math.min(0.4, dragAngleY + dy * 0.005));
      startX = e.clientX;
      startY = e.clientY;
    };

    const handleMouseUp = () => {
      isDragging = false;
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        isDragging = true;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        setIsInteracting(true);
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isDragging || e.touches.length !== 1) return;
      const dx = e.touches[0].clientX - startX;
      const dy = e.touches[0].clientY - startY;
      dragAngleX += dx * 0.005;
      dragAngleY = Math.max(-0.4, Math.min(0.4, dragAngleY + dy * 0.005));
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    };

    const handleTouchEnd = () => {
      isDragging = false;
    };

    canvas.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    canvas.addEventListener("touchstart", handleTouchStart);
    window.addEventListener("touchmove", handleTouchMove);
    window.addEventListener("touchend", handleTouchEnd);

    // Particles floating around
    const particles = Array.from({ length: 36 }, () => ({
      x: (Math.random() - 0.5) * 400,
      y: (Math.random() - 0.5) * 300,
      z: (Math.random() - 0.5) * 400,
      size: Math.random() * 2 + 1,
      speed: Math.random() * 0.003 + 0.001,
      phase: Math.random() * Math.PI * 2,
    }));

    function render() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      // Auto rotation when not dragging
      if (!isDragging) {
        dragAngleX += 0.004;
      }
      angle += 0.015;
      marbleProgress1 = (marbleProgress1 + 0.004) % 1;
      marbleProgress2 = (marbleProgress2 + 0.004) % 1;

      const cx = width / 2;
      const cy = height / 2 + 20;
      const scale = Math.min(width, height) / 600;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      // 3D Isometric Projection Helper
      const rotY = dragAngleX;
      const rotX = 0.45 + dragAngleY;

      function project3D(x: number, y: number, z: number) {
        // Rotate around Y
        const cosY = Math.cos(rotY);
        const sinY = Math.sin(rotY);
        const x1 = x * cosY - z * sinY;
        const z1 = x * sinY + z * cosY;

        // Rotate around X
        const cosX = Math.cos(rotX);
        const sinX = Math.sin(rotX);
        const y2 = y * cosX - z1 * sinX;
        const z2 = y * sinX + z1 * cosX;

        return { x: x1, y: y2, z: z2 };
      }

      // Draw subtle pencil grid lines on base (architectural patent style)
      ctx.strokeStyle = "rgba(180, 190, 205, 0.25)";
      ctx.lineWidth = 1;
      const gridSize = 240;
      const gridStep = 40;

      for (let i = -gridSize; i <= gridSize; i += gridStep) {
        const p1 = project3D(i, 110, -gridSize);
        const p2 = project3D(i, 110, gridSize);
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();

        const p3 = project3D(-gridSize, 110, i);
        const p4 = project3D(gridSize, 110, i);
        ctx.beginPath();
        ctx.moveTo(p3.x, p3.y);
        ctx.lineTo(p4.x, p4.y);
        ctx.stroke();
      }

      // 1. Draw Lower Stone Platform (Hexagonal / Beveled Slab)
      const basePoints = [
        project3D(-190, 95, -120),
        project3D(190, 95, -120),
        project3D(230, 95, 120),
        project3D(-150, 95, 150),
      ];

      ctx.fillStyle = "rgba(235, 238, 242, 0.95)";
      ctx.strokeStyle = "rgba(40, 48, 60, 0.6)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(basePoints[0].x, basePoints[0].y);
      for (let i = 1; i < basePoints.length; i++) {
        ctx.lineTo(basePoints[i].x, basePoints[i].y);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Platform Thickness & Shading
      const basePointsLower = [
        project3D(-190, 115, -120),
        project3D(190, 115, -120),
        project3D(230, 115, 120),
        project3D(-150, 115, 150),
      ];
      ctx.fillStyle = "rgba(210, 215, 224, 0.85)";
      ctx.beginPath();
      ctx.moveTo(basePoints[1].x, basePoints[1].y);
      ctx.lineTo(basePoints[2].x, basePoints[2].y);
      ctx.lineTo(basePointsLower[2].x, basePointsLower[2].y);
      ctx.lineTo(basePointsLower[1].x, basePointsLower[1].y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(basePoints[2].x, basePoints[2].y);
      ctx.lineTo(basePoints[3].x, basePoints[3].y);
      ctx.lineTo(basePointsLower[3].x, basePointsLower[3].y);
      ctx.lineTo(basePointsLower[2].x, basePointsLower[2].y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // 2. Stone Archways on the platform
      function drawStoneArch(centerX: number, centerZ: number, widthArch: number, heightArch: number) {
        if (!ctx) return;
        const leftBase = project3D(centerX - widthArch / 2, 95, centerZ);
        const leftTop = project3D(centerX - widthArch / 2, 95 - heightArch, centerZ);
        const rightTop = project3D(centerX + widthArch / 2, 95 - heightArch, centerZ);
        const rightBase = project3D(centerX + widthArch / 2, 95, centerZ);
        const portalApex = project3D(centerX, 95 - heightArch - 25, centerZ);

        // Arch pillar lines
        ctx.strokeStyle = "rgba(45, 55, 72, 0.75)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(leftBase.x, leftBase.y);
        ctx.lineTo(leftTop.x, leftTop.y);
        ctx.quadraticCurveTo(portalApex.x, portalApex.y - 10, rightTop.x, rightTop.y);
        ctx.lineTo(rightBase.x, rightBase.y);
        ctx.stroke();

        // Inner glowing light portal through arch
        const glowGrad = ctx.createRadialGradient(portalApex.x, portalApex.y + 20, 2, portalApex.x, portalApex.y + 20, 35);
        glowGrad.addColorStop(0, "rgba(255, 250, 240, 0.95)");
        glowGrad.addColorStop(0.6, "rgba(235, 245, 255, 0.4)");
        glowGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.fillStyle = glowGrad;
        ctx.beginPath();
        ctx.moveTo(leftBase.x, leftBase.y);
        ctx.lineTo(leftTop.x, leftTop.y);
        ctx.quadraticCurveTo(portalApex.x, portalApex.y - 10, rightTop.x, rightTop.y);
        ctx.lineTo(rightBase.x, rightBase.y);
        ctx.closePath();
        ctx.fill();
      }

      drawStoneArch(-120, -60, 48, 80);
      drawStoneArch(140, 40, 48, 80);

      // 3. Central Pedestal Column
      const colRadius = 28;
      const colHeight = 110;
      const colTopY = 95 - colHeight;
      const pColBase = project3D(0, 95, 0);
      const pColTop = project3D(0, colTopY, 0);

      // Column cylinder shading
      ctx.fillStyle = "rgba(75, 55, 45, 0.85)";
      ctx.strokeStyle = "rgba(30, 25, 20, 0.9)";
      ctx.lineWidth = 1.5;

      // Draw brass rings on column
      for (let rY = 95; rY >= colTopY; rY -= 22) {
        ctx.beginPath();
        for (let a = 0; a <= Math.PI * 2; a += 0.3) {
          const pt = project3D(Math.cos(a) * colRadius, rY, Math.sin(a) * colRadius);
          if (a === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.closePath();
        ctx.stroke();
      }

      // 4. Roller Track Curves (Marble Run Tracks)
      function getTrackPoint1(t: number) {
        // Curve from arch 1 around central column down to platform
        const tAngle = t * Math.PI * 1.5 - 0.5;
        const radius = 95 + Math.sin(t * Math.PI) * 25;
        const x = Math.cos(tAngle) * radius;
        const z = Math.sin(tAngle) * radius;
        const y = 95 - 65 + t * 45;
        return project3D(x, y, z);
      }

      function getTrackPoint2(t: number) {
        // Second curving track
        const tAngle = -t * Math.PI * 1.3 + Math.PI;
        const radius = 105 - t * 20;
        const x = Math.cos(tAngle) * radius;
        const z = Math.sin(tAngle) * radius;
        const y = 95 - 45 + t * 35;
        return project3D(x, y, z);
      }

      // Draw Tracks
      ctx.strokeStyle = "rgba(180, 135, 95, 0.85)"; // polished copper/wood track
      ctx.lineWidth = 4;
      ctx.beginPath();
      for (let t = 0; t <= 1; t += 0.05) {
        const pt = getTrackPoint1(t);
        if (t === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();

      ctx.beginPath();
      for (let t = 0; t <= 1; t += 0.05) {
        const pt = getTrackPoint2(t);
        if (t === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();

      // Draw Marbles (Rolling Spheres)
      const marble1 = getTrackPoint1(marbleProgress1);
      const m1Grad = ctx.createRadialGradient(marble1.x - 2, marble1.y - 3, 1, marble1.x, marble1.y, 8);
      m1Grad.addColorStop(0, "rgba(255, 235, 180, 1)");
      m1Grad.addColorStop(0.5, "rgba(215, 140, 60, 1)");
      m1Grad.addColorStop(1, "rgba(90, 50, 20, 1)");
      ctx.fillStyle = m1Grad;
      ctx.beginPath();
      ctx.arc(marble1.x, marble1.y, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(60, 30, 10, 0.8)";
      ctx.lineWidth = 1;
      ctx.stroke();

      const marble2 = getTrackPoint2(marbleProgress2);
      const m2Grad = ctx.createRadialGradient(marble2.x - 2, marble2.y - 3, 1, marble2.x, marble2.y, 7);
      m2Grad.addColorStop(0, "rgba(255, 240, 200, 1)");
      m2Grad.addColorStop(0.6, "rgba(180, 120, 70, 1)");
      m2Grad.addColorStop(1, "rgba(70, 40, 20, 1)");
      ctx.fillStyle = m2Grad;
      ctx.beginPath();
      ctx.arc(marble2.x, marble2.y, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // 5. Central Celestial Orb (The Iconic Globe)
      const globeCenter = project3D(0, colTopY - 45, 0);
      const globeRadius = 55;

      // Outer Celestial Rings (Gimbal / Armillary brass rings)
      ctx.strokeStyle = "rgba(200, 150, 90, 0.9)";
      ctx.lineWidth = 2.5;

      // Equatorial Ring
      ctx.beginPath();
      for (let a = 0; a <= Math.PI * 2; a += 0.1) {
        const pt = project3D(Math.cos(a) * (globeRadius + 14), colTopY - 45, Math.sin(a) * (globeRadius + 14));
        if (a === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.closePath();
      ctx.stroke();

      // Polar Inclined Ring
      ctx.beginPath();
      for (let a = 0; a <= Math.PI * 2; a += 0.1) {
        const ringY = colTopY - 45 + Math.sin(a) * (globeRadius + 14);
        const ringRadius = Math.cos(a) * (globeRadius + 14);
        const pt = project3D(Math.cos(angle * 0.5) * ringRadius, ringY, Math.sin(angle * 0.5) * ringRadius);
        if (a === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.closePath();
      ctx.stroke();

      // Celestial Globe Fill
      const globeGrad = ctx.createRadialGradient(
        globeCenter.x - 16,
        globeCenter.y - 18,
        4,
        globeCenter.x,
        globeCenter.y,
        globeRadius
      );
      globeGrad.addColorStop(0, "rgba(255, 255, 255, 0.95)");
      globeGrad.addColorStop(0.25, "rgba(150, 210, 255, 0.9)");
      globeGrad.addColorStop(0.65, "rgba(55, 125, 210, 0.85)");
      globeGrad.addColorStop(0.9, "rgba(20, 60, 130, 0.95)");
      globeGrad.addColorStop(1, "rgba(10, 30, 70, 0.98)");

      ctx.fillStyle = globeGrad;
      ctx.beginPath();
      ctx.arc(globeCenter.x, globeCenter.y, globeRadius, 0, Math.PI * 2);
      ctx.fill();

      // Atmospheric Rim Glow
      ctx.strokeStyle = "rgba(190, 230, 255, 0.85)";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Continents / Lat-Long Grid on Rotating Sphere
      ctx.save();
      ctx.beginPath();
      ctx.arc(globeCenter.x, globeCenter.y, globeRadius - 1, 0, Math.PI * 2);
      ctx.clip();

      // Latitude lines
      ctx.strokeStyle = "rgba(255, 255, 255, 0.35)";
      ctx.lineWidth = 1;
      for (let lat = -60; lat <= 60; lat += 30) {
        const latRad = (lat * Math.PI) / 180;
        const rLat = Math.cos(latRad) * globeRadius;
        const yLat = globeCenter.y + Math.sin(latRad) * globeRadius * 0.6;
        ctx.beginPath();
        ctx.ellipse(globeCenter.x, yLat, rLat, rLat * 0.35, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Longitude lines rotating
      for (let lng = 0; lng < 360; lng += 45) {
        const lngRad = ((lng + angle * 40) * Math.PI) / 180;
        const xOffset = Math.sin(lngRad) * globeRadius;
        ctx.beginPath();
        ctx.ellipse(globeCenter.x + xOffset * 0.6, globeCenter.y, Math.abs(Math.cos(lngRad)) * globeRadius * 0.4, globeRadius, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Continent landmass shapes (stylized watercolor continents)
      ctx.fillStyle = "rgba(220, 185, 130, 0.6)";
      const numIslands = 5;
      for (let i = 0; i < numIslands; i++) {
        const islandAngle = angle * 0.7 + (i * Math.PI * 2) / numIslands;
        const ix = globeCenter.x + Math.sin(islandAngle) * (globeRadius * 0.7);
        const iy = globeCenter.y + Math.cos(i * 1.5) * (globeRadius * 0.4);
        if (Math.cos(islandAngle) > -0.2) {
          ctx.beginPath();
          ctx.arc(ix, iy, 14 + i * 2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Inner specular light highlight
      const specGrad = ctx.createRadialGradient(
        globeCenter.x - 22,
        globeCenter.y - 24,
        2,
        globeCenter.x - 20,
        globeCenter.y - 20,
        26
      );
      specGrad.addColorStop(0, "rgba(255, 255, 255, 0.85)");
      specGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = specGrad;
      ctx.beginPath();
      ctx.arc(globeCenter.x - 20, globeCenter.y - 20, 24, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      // Floating Ambient Particles (Sparks & Stardust)
      for (const p of particles) {
        p.phase += p.speed;
        const pt = project3D(
          p.x + Math.sin(p.phase) * 12,
          p.y + Math.cos(p.phase) * 15,
          p.z + Math.sin(p.phase * 0.8) * 10
        );

        ctx.fillStyle = "rgba(75, 120, 180, 0.55)";
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
      animationFrameId = requestAnimationFrame(render);
    }

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      canvas.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, []);

  return (
    <div
      className="group relative flex h-full w-full items-center justify-center overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* World Labs Signature "CLICK TO EXPLORE" Tooltip */}
      <div className="pointer-events-auto absolute top-6 z-30 flex flex-col items-center">
        <button
          onClick={() => setIsInteracting((prev) => !prev)}
          className="group/btn flex items-center gap-2 rounded-full border border-black/10 bg-[#16181d]/90 px-4 py-1.5 text-xs font-medium tracking-wide text-white shadow-lg backdrop-blur-md transition-all hover:bg-black hover:scale-105 active:scale-95"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-blue-500" />
          </span>
          <span className="uppercase tracking-[0.15em] text-[11px]">
            {isInteracting ? "Drag to Orbit Machine" : "Click to Explore"}
          </span>
        </button>

        {/* Small subtle caret pointing down */}
        <div className="h-1.5 w-2.5 -mt-px border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-[#16181d]/90" />
      </div>

      {/* Main Interactive Canvas */}
      <canvas
        ref={canvasRef}
        className="h-full w-full cursor-grab active:cursor-grabbing"
        style={{ touchAction: "none" }}
      />

      {/* Bottom Controls Bar (Interactive Modes) */}
      <div className="pointer-events-auto absolute bottom-4 z-30 flex items-center gap-2 rounded-full border border-black/8 bg-white/80 px-3 py-1.5 shadow-sm backdrop-blur-md">
        <button
          onClick={() => setActiveMode("standard")}
          className={`rounded-full px-3 py-1 text-[11px] font-medium transition-all ${
            activeMode === "standard"
              ? "bg-[#111111] text-white"
              : "text-gray-600 hover:text-black"
          }`}
        >
          Architectural
        </button>
        <button
          onClick={() => setActiveMode("celestial")}
          className={`rounded-full px-3 py-1 text-[11px] font-medium transition-all ${
            activeMode === "celestial"
              ? "bg-[#111111] text-white"
              : "text-gray-600 hover:text-black"
          }`}
        >
          Celestial
        </button>
        <button
          onClick={() => setActiveMode("wireframe")}
          className={`rounded-full px-3 py-1 text-[11px] font-medium transition-all ${
            activeMode === "wireframe"
              ? "bg-[#111111] text-white"
              : "text-gray-600 hover:text-black"
          }`}
        >
          Telemetry
        </button>
      </div>
    </div>
  );
}
