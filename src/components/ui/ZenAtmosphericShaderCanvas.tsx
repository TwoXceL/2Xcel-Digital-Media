import React, { useEffect, useRef } from 'react';

export const ZenAtmosphericShaderCanvas: React.FC<{ className?: string }> = ({ className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl') as WebGLRenderingContext | null;
    if (!gl) return;

    // Full-screen Quad Vertex Shader
    const vsSource = `
      attribute vec2 a_position;
      varying vec2 v_uv;
      void main() {
        v_uv = a_position * 0.5 + 0.5;
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

    // Liquid Fluid 2XceL Atmospheric Fragment Shader
    const fsSource = `
      precision mediump float;
      varying vec2 v_uv;
      uniform float u_time;
      uniform vec2 u_resolution;
      uniform vec2 u_mouse;

      // Bell curve for smooth metallic light reflections
      float bell(float x, float center, float width) {
        float d = (x - center) / width;
        return exp(-d * d * 4.0);
      }

      void main() {
        vec2 st = gl_FragCoord.xy / u_resolution.xy;
        float aspect = u_resolution.x / u_resolution.y;
        st.x *= aspect;

        vec2 mouse = u_mouse;
        mouse.x *= aspect;

        // Reactive mouse pull
        vec2 toMouse = mouse - st;
        float mouseDist = length(toMouse);
        vec2 stWarp = st + toMouse * exp(-mouseDist * 3.5) * 0.12;

        // Undulating fluid coordinate waves
        float t = u_time * 0.35;
        vec2 p = stWarp * 2.2;
        
        for (int i = 1; i < 4; i++) {
          float fi = float(i);
          p.x += 0.35 / fi * sin(fi * 2.4 * p.y + t * 0.8 + fi * 1.5);
          p.y += 0.35 / fi * cos(fi * 2.8 * p.x + t * 0.6 + fi * 2.2);
        }

        // Wave density field
        float wave = sin(p.x * 2.0 + p.y * 1.5 + t);
        float wave2 = cos(p.y * 2.5 - p.x * 1.2 + t * 0.7);
        float combined = (wave + wave2) * 0.5;

        // Base Deep Obsidian / Midnight Space Palette
        vec3 colorBg = vec3(0.01, 0.02, 0.05); // #020617
        vec3 colorNavy = vec3(0.027, 0.114, 0.286); // #071D49
        vec3 colorOrange = vec3(0.996, 0.314, 0.0); // #FE5000
        vec3 colorCyan = vec3(0.0, 0.690, 1.0); // #00B0FF

        // Multi-layer fluid color dispersion
        vec3 col = mix(colorBg, colorNavy, smoothstep(-0.8, 0.5, combined));
        
        // Radiant Flame Orange caustics along the wave ridges
        float crest = bell(combined, 0.35, 0.22);
        col = mix(col, colorOrange, crest * 0.85);

        // Cyan highlights along the trailing ripples
        float ripple = bell(combined, -0.2, 0.18);
        col = mix(col, colorCyan, ripple * 0.45);

        // Ambient metallic gloss reflections (Zen style)
        float gloss = pow(max(0.0, sin(p.x + p.y + t * 1.2)), 8.0) * 0.4;
        col += vec3(gloss);

        // Soft vignette toward edges
        vec2 centerUv = v_uv - 0.5;
        float vignette = 1.0 - dot(centerUv, centerUv) * 0.95;
        col *= clamp(vignette, 0.15, 1.0);

        gl_FragColor = vec4(col, 1.0);
      }
    `;

    function createShader(glCtx: WebGLRenderingContext, type: number, source: string) {
      const shader = glCtx.createShader(type);
      if (!shader) return null;
      glCtx.shaderSource(shader, source);
      glCtx.compileShader(shader);
      if (!glCtx.getShaderParameter(shader, glCtx.COMPILE_STATUS)) {
        glCtx.deleteShader(shader);
        return null;
      }
      return shader;
    }

    const vs = createShader(gl, gl.VERTEX_SHADER, vsSource);
    const fs = createShader(gl, gl.FRAGMENT_SHADER, fsSource);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      return;
    }

    gl.useProgram(program);

    // Quad geometry
    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([
        -1.0, -1.0,
         1.0, -1.0,
        -1.0,  1.0,
        -1.0,  1.0,
         1.0, -1.0,
         1.0,  1.0,
      ]),
      gl.STATIC_DRAW
    );

    const aPosition = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(aPosition);
    gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(program, 'u_time');
    const uResolution = gl.getUniformLocation(program, 'u_resolution');
    const uMouse = gl.getUniformLocation(program, 'u_mouse');

    let mouseX = 0.5;
    let mouseY = 0.5;
    let targetMouseX = 0.5;
    let targetMouseY = 0.5;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      targetMouseX = (e.clientX - rect.left) / rect.width;
      targetMouseY = 1.0 - (e.clientY - rect.top) / rect.height; // invert for WebGL st
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    let animationId: number;
    const startTime = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth * dpr;
      const height = canvas.clientHeight * dpr;
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    };

    const render = () => {
      resize();

      // Smooth mouse lerp
      mouseX += (targetMouseX - mouseX) * 0.08;
      mouseY += (targetMouseY - mouseY) * 0.08;

      const elapsed = (performance.now() - startTime) * 0.001;

      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uResolution, canvas.width, canvas.height);
      gl.uniform2f(uMouse, mouseX, mouseY);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
      animationId = requestAnimationFrame(render);
    };

    animationId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('mousemove', handleMouseMove);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(positionBuffer);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
      style={{ opacity: 0.95 }}
    />
  );
};
