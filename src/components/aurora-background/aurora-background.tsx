"use client";

import type { FC } from "react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import {
  getCanvasWebGLContext,
  loseCanvasWebGLContext,
  restoreCanvasWebGLContext,
} from "@/lib/webgl-context";
import {
  AURORA_FRAME_INTERVAL_MS,
  getAuroraCanvasDpr,
  shouldPauseAuroraLoop,
  shouldUseStaticAuroraFrame,
} from "./aurora-playback";
import { AURORA_FRAGMENT_SHADER, AURORA_VERTEX_SHADER } from "./aurora-shader";

export type AuroraVariant =
  | "hero"
  | "band"
  | "orange"
  | "tonalOrange"
  | "indigoOrange"
  | "tealAmber"
  | "indigoCopper";

export interface AuroraBackgroundProps {
  variant?: AuroraVariant;
  className?: string;
  seed?: number;
}

export type AuroraVariantUniforms = {
  color1: [number, number, number];
  color2: [number, number, number];
  color3: [number, number, number];
  color4: [number, number, number];
  speed: number;
  angle: number;
  turbulence: number;
  detail: number;
  opacity: number;
  fallback: string;
};

export const AURORA_VARIANT_UNIFORMS: Record<
  AuroraVariant,
  AuroraVariantUniforms
> = {
  hero: {
    color1: [0, 0.216, 0.251],
    color2: [0, 0.059, 0.106],
    color3: [0.996, 0.404, 0],
    color4: [0, 0.161, 0.204],
    speed: 0.2,
    angle: 0.28,
    turbulence: 0.42,
    detail: 0.38,
    opacity: 0.34,
    fallback: "#000f1b",
  },
  band: {
    color1: [0, 0.216, 0.251],
    color2: [0, 0.059, 0.106],
    color3: [0.922, 0.353, 0],
    color4: [0, 0.161, 0.204],
    speed: 0.2,
    angle: 0.65,
    turbulence: 0.42,
    detail: 0.38,
    opacity: 0.34,
    fallback: "#003740",
  },
  orange: {
    color1: [0.996, 0.404, 0],
    color2: [0.922, 0.353, 0],
    color3: [1, 0.553, 0.263],
    color4: [0.922, 0.353, 0],
    speed: 0.06,
    angle: 42,
    turbulence: 0.44,
    detail: 0.36,
    opacity: 0.58,
    fallback: "#eb5a00",
  },
  tonalOrange: {
    color1: [0.996, 0.404, 0],
    color2: [0.922, 0.353, 0],
    color3: [1, 0.553, 0.263],
    color4: [0.996, 0.404, 0],
    speed: 0.06,
    angle: 42,
    turbulence: 0.28,
    detail: 0.32,
    opacity: 0.42,
    fallback: "#fe6700",
  },
  indigoOrange: {
    color1: [0.996, 0.404, 0],
    color2: [0.102, 0.078, 0.314],
    color3: [0, 0.059, 0.106],
    color4: [0.922, 0.353, 0],
    speed: 0.12,
    angle: 18,
    turbulence: 0.5,
    detail: 0.4,
    opacity: 0.72,
    fallback: "#fe6700",
  },
  tealAmber: {
    color1: [0, 0.216, 0.251],
    color2: [0, 0.078, 0.106],
    color3: [0.561, 0.373, 0.11],
    color4: [0.035, 0.251, 0.298],
    speed: 0.2,
    angle: 0.72,
    turbulence: 0.38,
    detail: 0.38,
    opacity: 0.3,
    fallback: "#000f1b",
  },
  indigoCopper: {
    color1: [0.09, 0.118, 0.173],
    color2: [0.043, 0.063, 0.11],
    color3: [0.604, 0.353, 0.235],
    color4: [0.118, 0.157, 0.22],
    speed: 0.18,
    angle: 1.15,
    turbulence: 0.38,
    detail: 0.36,
    opacity: 0.32,
    fallback: "#000f1b",
  },
};

const compile = (
  gl: WebGLRenderingContext,
  type: number,
  source: string,
): WebGLShader | null => {
  const shader = gl.createShader(type);
  if (!shader) {
    return null;
  }
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
};

export const AuroraBackground: FC<AuroraBackgroundProps> = ({
  variant = "hero",
  className,
  seed = 0,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const uniforms = AURORA_VARIANT_UNIFORMS[variant];
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = motionQuery.matches;
    let documentHidden = document.hidden;
    let offscreen = false;
    let lastFrameAt = 0;

    let cancelled = false;
    let frame = 0;
    let gl: WebGLRenderingContext | null = null;
    let vertex: WebGLShader | null = null;
    let fragment: WebGLShader | null = null;
    let program: WebGLProgram | null = null;
    let buffer: WebGLBuffer | null = null;
    let resizeObserver: ResizeObserver | null = null;
    let intersectionObserver: IntersectionObserver | null = null;
    let startTime = 0;

    const stopDrawing = () => {
      window.cancelAnimationFrame(frame);
      frame = 0;
    };

    const playbackState = () => ({
      reducedMotion,
      documentHidden,
      offscreen,
    });

    const releaseResources = () => {
      stopDrawing();
      resizeObserver?.disconnect();
      resizeObserver = null;
      if (gl && !gl.isContextLost()) {
        if (program) {
          gl.deleteProgram(program);
        }
        if (vertex) {
          gl.deleteShader(vertex);
        }
        if (fragment) {
          gl.deleteShader(fragment);
        }
        if (buffer) {
          gl.deleteBuffer(buffer);
        }
      }
      program = null;
      vertex = null;
      fragment = null;
      buffer = null;
    };

    const resize = () => {
      if (!gl || !program || gl.isContextLost()) {
        return;
      }
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (width < 1 || height < 1) {
        return;
      }
      const dpr = getAuroraCanvasDpr(window.devicePixelRatio || 1);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(
        gl.getUniformLocation(program, "u_resolution"),
        canvas.width,
        canvas.height,
      );
    };

    const drawFrame = (now: number) => {
      if (!gl || !program || cancelled || gl.isContextLost()) {
        return;
      }
      const staticFrame = shouldUseStaticAuroraFrame({
        reducedMotion,
      });
      gl.uniform1f(
        gl.getUniformLocation(program, "u_time"),
        staticFrame ? 0 : (now - startTime) / 1000,
      );
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    const draw = (now: number) => {
      if (!gl || !program || cancelled || gl.isContextLost()) {
        return;
      }

      if (shouldPauseAuroraLoop(playbackState())) {
        drawFrame(now);
        frame = 0;
        return;
      }

      if (now - lastFrameAt >= AURORA_FRAME_INTERVAL_MS) {
        lastFrameAt = now;
        drawFrame(now);
      }

      frame = window.requestAnimationFrame(draw);
    };

    const resumeDrawing = () => {
      if (cancelled || frame !== 0) {
        return;
      }
      if (shouldPauseAuroraLoop(playbackState())) {
        drawFrame(performance.now());
        return;
      }
      frame = window.requestAnimationFrame(draw);
    };

    const start = () => {
      if (cancelled) {
        return;
      }

      releaseResources();
      setReady(false);

      gl = getCanvasWebGLContext(canvas, { alpha: false, antialias: false });
      if (!gl || gl.isContextLost()) {
        window.setTimeout(() => {
          if (!cancelled) {
            restoreCanvasWebGLContext(canvas);
          }
        }, 0);
        return;
      }

      vertex = compile(gl, gl.VERTEX_SHADER, AURORA_VERTEX_SHADER);
      fragment = compile(gl, gl.FRAGMENT_SHADER, AURORA_FRAGMENT_SHADER);
      if (!vertex || !fragment) {
        return;
      }

      program = gl.createProgram();
      if (!program) {
        return;
      }
      gl.attachShader(program, vertex);
      gl.attachShader(program, fragment);
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        return;
      }

      buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
        gl.STATIC_DRAW,
      );

      const position = gl.getAttribLocation(program, "a_position");
      const activateProgram = gl.useProgram.bind(gl);
      activateProgram(program);
      gl.enableVertexAttribArray(position);
      gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

      gl.uniform1f(gl.getUniformLocation(program, "u_speed"), uniforms.speed);
      gl.uniform3fv(
        gl.getUniformLocation(program, "u_color1"),
        uniforms.color1,
      );
      gl.uniform3fv(
        gl.getUniformLocation(program, "u_color2"),
        uniforms.color2,
      );
      gl.uniform3fv(
        gl.getUniformLocation(program, "u_color3"),
        uniforms.color3,
      );
      gl.uniform3fv(
        gl.getUniformLocation(program, "u_color4"),
        uniforms.color4,
      );
      gl.uniform1f(
        gl.getUniformLocation(program, "u_gradientAngle"),
        uniforms.angle + seed,
      );
      gl.uniform1f(
        gl.getUniformLocation(program, "u_turbulence"),
        uniforms.turbulence,
      );
      gl.uniform1f(gl.getUniformLocation(program, "u_detail"), uniforms.detail);

      startTime = performance.now();
      resize();
      if (canvas.clientWidth < 1 || canvas.clientHeight < 1) {
        resizeObserver = new ResizeObserver(() => {
          resize();
          if (canvas.width > 1 && canvas.height > 1) {
            draw(performance.now());
            setReady(true);
          }
        });
        resizeObserver.observe(canvas);
        observeCanvas();
        return;
      }

      draw(performance.now());
      setReady(true);
      observeCanvas();

      resizeObserver = new ResizeObserver(() => {
        resize();
        if (shouldPauseAuroraLoop(playbackState())) {
          drawFrame(performance.now());
        }
      });
      resizeObserver.observe(canvas);
    };

    const onVisibilityChange = () => {
      documentHidden = document.hidden;
      if (documentHidden) {
        stopDrawing();
        return;
      }
      resumeDrawing();
    };

    const refreshPlaybackMode = () => {
      reducedMotion = motionQuery.matches;
      if (shouldPauseAuroraLoop(playbackState())) {
        stopDrawing();
        drawFrame(performance.now());
        return;
      }
      resumeDrawing();
    };

    const observeCanvas = () => {
      if (intersectionObserver) {
        return;
      }
      intersectionObserver = new IntersectionObserver((entries) => {
        offscreen = entries.every((entry) => !entry.isIntersecting);
        if (offscreen) {
          stopDrawing();
          return;
        }
        resumeDrawing();
      });
      intersectionObserver.observe(canvas);
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    motionQuery.addEventListener("change", refreshPlaybackMode);
    observeCanvas();

    const onLost = (event: Event) => {
      event.preventDefault();
      stopDrawing();
      setReady(false);
      if (!cancelled) {
        restoreCanvasWebGLContext(canvas);
      }
    };

    const onRestored = () => {
      if (!cancelled) {
        start();
      }
    };

    canvas.addEventListener("webglcontextlost", onLost);
    canvas.addEventListener("webglcontextrestored", onRestored);
    start();

    return () => {
      cancelled = true;
      document.removeEventListener("visibilitychange", onVisibilityChange);
      motionQuery.removeEventListener("change", refreshPlaybackMode);
      releaseResources();
      intersectionObserver?.disconnect();
      intersectionObserver = null;
      loseCanvasWebGLContext(canvas);
      setReady(false);
      window.setTimeout(() => {
        canvas.removeEventListener("webglcontextlost", onLost);
        canvas.removeEventListener("webglcontextrestored", onRestored);
      }, 0);
    };
  }, [uniforms, seed]);

  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className,
      )}
      style={{ backgroundColor: uniforms.fallback }}
    >
      <canvas
        ref={canvasRef}
        className="h-full w-full"
        style={{
          opacity: ready ? uniforms.opacity : 0,
          backgroundColor: uniforms.fallback,
        }}
      />
    </div>
  );
};
