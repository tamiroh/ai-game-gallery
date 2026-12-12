import * as T from "three";
import { environment, lighting } from "./environment";
import { coast, channel, speed } from "./coast";
import { wildlife } from "./wildlife";
import { finale } from "./finale";
import { falcon } from "./falcon";
import { course, duration, gates, streamers } from "./course";
import { choreography, dolly, launch } from "./cinema";
import { Soundtrack } from "./music";

const clamp = T.MathUtils.clamp;
const key = "sunwake.best";
type Mode = "menu" | "help" | "play" | "pause" | "finish";

class Sunwake extends HTMLElement {
  private release?: () => void;
  disconnectedCallback() {
    this.release?.();
  }
  connectedCallback() {
    const thisGame = this;
    const elements = new Map(Array.from(this.querySelectorAll<HTMLElement>("[id]"), (el) => [el.id, el]));
    const $ = (id: string) => elements.get(id)!;
    const canvas = this.querySelector("canvas")!;
    const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: false });
    const scene = new T.Scene();
    const camera = new T.PerspectiveCamera(53, 1, 0.15, 3200);
    camera.layers.enable(1);
    const sky = environment(scene);
    const land = coast(scene);
    const creatures = wildlife(scene);
    const particles = finale(scene);
    const plane = falcon();
    scene.add(plane.group);
    const rings = course(scene);
    const trails = streamers(scene, plane.group);
    const ctrl = new AbortController();
    const listen = (target: EventTarget, event: string, callback: EventListener) =>
      target.addEventListener(event, callback, { signal: ctrl.signal });
    const click = (id: string, callback: () => void) => listen($(id), "click", callback);
    let redraw = true;
    let resolution = 1,
      samples = 0,
      sampleTime = 0;
    const resize = () => {
      redraw = true;
      camera.aspect = innerWidth / innerHeight;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(
        resolution * Math.min(devicePixelRatio, 1.8, Math.sqrt(2600000 / (innerWidth * innerHeight))),
      );
      renderer.setSize(innerWidth, innerHeight, false);
    };
    resize();
    listen(window, "resize", resize);
    let mode: Mode = "menu",
      music: Soundtrack | undefined;
    let best = 0,
      muted = false;
    try {
      best = Number(localStorage.getItem(key)) || 0;
      muted = localStorage.getItem("sunwake.mute") === "yes";
    } catch {}
    let t = 0,
      wall = 0,
      lastFrame = performance.now();
    let x = 0,
      y = 31,
      vx = 0,
      vy = 0;
    let gate = 0,
      score = 0,
      chain = 0,
      longest = 0,
      hits = 0,
      perfect = 0,
      tricks = 0;
    let trickAt = -2,
      trickDir = -1,
      lastHit = -2;
    let pointer = -1,
      ox = 0,
      oy = 0,
      dx = 0,
      dy = 0;
    let firstFrame = true,
      airshow = false;
    const stick = $("stick");
    const pressed = new Set<string>();
    function releaseStick() {
      pointer = -1;
      dx = dy = 0;
      stick.style.cssText = "";
      stick.firstElementChild!.removeAttribute("style");
    }
    function show(state: Mode) {
      mode = state;
      pressed.clear();
      releaseStick();
      thisGame.dataset.mode = state;
      thisGame.dataset.show = String(airshow);
      $("leave").hidden = state !== "play" || !airshow;
      $("restart").textContent = airshow ? "Restart show" : "Restart flight";
      thisGame.querySelector<HTMLElement>(".cover")!.hidden = state === "play" || state === "menu";
      $("instructions").hidden = state !== "help";
      $("results").hidden = state !== "finish";
      $("restart").hidden = state !== "pause";
      $("home").hidden = state === "help";
      thisGame.querySelector("h2")!.textContent =
        state === "pause" ? "Paused" : state === "finish" ? "Flight complete" : "How to fly";
      $("continue").textContent = state === "pause" ? "Resume" : state === "help" ? "Got it" : "Fly again";
      $("best").textContent = best ? best.toLocaleString("en-US") : "—";
      if (state === "play") canvas.focus();
      else if (state !== "menu") $("continue").focus({ preventScroll: true });
    }

    function sound() {
      $("sound").setAttribute("aria-pressed", String(!muted));
      music?.mute(muted);
    }
    function toggle() {
      muted = !muted;
      sound();
      try {
        localStorage.setItem("sunwake.mute", muted ? "yes" : "no");
      } catch {}
    }
    function home() {
      music?.stop();
      show("menu");
    }
    function updateScore() {
      $("points").textContent = String(score).padStart(6, "0");
      $("combo").textContent = chain + " chain  ×" + Math.min(4, 1 + Math.floor(chain / 5));
    }
    function start(showcase = false) {
      airshow = showcase;
      if (airshow && muted) toggle();
      try {
        music ??= new Soundtrack();
        music.start(muted);
      } catch {
        music?.dispose();
        music = undefined;
        $("sound").hidden = true;
      }
      gate = score = chain = longest = hits = perfect = tricks = 0;
      trickAt = lastHit = -2;
      t = x = vx = vy = 0;
      y = 31;
      lastFrame = performance.now();
      rings.reset();
      firstFrame = true;
      $("feedback").textContent = "";
      updateScore();
      show("play");
    }
    function pause() {
      if (mode !== "play") return;
      music?.pause();
      show("pause");
    }
    function proceed() {
      if (mode === "pause") {
        lastFrame = performance.now();
        music?.resume();
        show("play");
      } else if (mode === "help") home();
      else if (mode !== "play") start();
    }
    function finish() {
      if (airshow) {
        home();
        return;
      }
      $("grade").textContent =
        hits === gates.length
          ? "S · Ace pilot"
          : hits >= 54
            ? "A · Sky dancer"
            : hits >= 40
              ? "B · Aviator"
              : hits >= 24
                ? "C · Explorer"
                : "D · Cadet";
      $("total").textContent = score.toLocaleString("en-US");
      $("award").textContent =
        score > best ? "New personal best" : hits === gates.length ? "All rings cleared" : "Final score";
      if (score > best) {
        best = score;
        try {
          localStorage.setItem(key, String(best));
        } catch {}
      }
      $("rings").textContent = hits + " / " + gates.length;
      $("perfect").textContent = String(perfect);
      $("tricks").textContent = String(tricks);
      $("chain").textContent = String(longest);
      music?.stop();
      show("finish");
    }
    function roll() {
      if (!airshow && mode === "play" && t - trickAt > 0.87) {
        trickDir = vx > 0 ? -1 : 1;
        trickAt = t;
      }
    }
    function fullscreen() {
      if (document.fullscreenElement) void document.exitFullscreen();
      else void document.documentElement.requestFullscreen().catch(() => {});
    }
    $("screen").hidden = !document.fullscreenEnabled;
    click("start", () => start());
    click("restart", () => start(airshow));
    click("listen", () => start(true));
    click("leave", home);
    click("continue", proceed);
    click("home", home);
    click("sound", () => {
      toggle();
      if (mode === "play") canvas.focus();
    });
    click("screen", () => {
      fullscreen();
      if (mode === "play") canvas.focus();
    });
    click("guide", () => show("help"));
    click("pause", pause);
    click("roll", () => {
      roll();
      canvas.focus();
    });
    listen(window, "blur", pause);
    listen(document, "visibilitychange", () => {
      if (document.hidden) pause();
    });
    listen(window, "keydown", (event) => {
      const { code, repeat, target, ctrlKey, altKey, metaKey } = event as KeyboardEvent;
      if (ctrlKey || altKey || metaKey) return;
      if (
        (target instanceof HTMLButtonElement || target instanceof HTMLAnchorElement) &&
        (code === "Enter" || code === "Space")
      )
        return;
      if (["ArrowLeft", "ArrowRight", "ArrowDown", "ArrowUp", "Space"].includes(code)) event.preventDefault();
      if (repeat) return;
      pressed.add(code);
      if (code === "KeyM") toggle();
      if (code === "KeyF" && !$("screen").hidden) fullscreen();
      if (code === "Space") roll();
      if (code === "KeyR" && (mode === "pause" || mode === "play")) start(airshow);
      if (code === "Enter") proceed();
      if (code === "KeyP" || code === "Escape") {
        if (mode === "play") pause();
        else if (mode === "pause") proceed();
        else if (mode === "help" || mode === "finish") home();
      }
    });
    listen(window, "keyup", (e) => pressed.delete((e as KeyboardEvent).code));
    listen(this, "pointerdown", (event) => {
      const e = event as PointerEvent;
      if (mode !== "play" || airshow || pointer !== -1 || (e.target as Element).closest("button")) return;
      pointer = e.pointerId;
      this.setPointerCapture(pointer);
      ox = e.clientX;
      oy = e.clientY;
      stick.style.cssText = "display:block;left:" + (ox - 50) + "px;top:" + (oy - 50) + "px";
      canvas.focus();
    });
    listen(this, "pointermove", (event) => {
      const e = event as PointerEvent;
      if (e.pointerId !== pointer) return;
      dx = clamp((e.clientX - ox) / 42, -1, 1);
      dy = clamp((oy - e.clientY) / 42, -1, 1);
      const scale = 32 / Math.max(1, Math.hypot(dx, dy));
      (stick.firstElementChild as HTMLElement).style.transform =
        "translate(" + dx * scale + "px," + -dy * scale + "px)";
    });
    for (const type of ["pointercancel", "lostpointercapture", "pointerup"])
      listen(this, type, (e) => {
        if ((e as PointerEvent).pointerId === pointer) releaseStick();
      });
    let power = 0;
    function judge() {
      const spin = t - trickAt <= 0.56;
      const hit = rings.judge(gate, x, y, spin);
      const feedback = $("feedback");
      lastHit = t;
      power = hit ? (spin ? 1 : 0.71) : 0;
      if (hit) {
        chain++;
        hits++;
        longest = Math.max(longest, chain);
        if (hit === 2) perfect++;
        if (spin) tricks++;
        const reward = ((hit === 2 ? 250 : 100) + (spin ? 200 : 0)) * Math.min(4, 1 + Math.floor((chain - 1) / 5));
        score += reward;
        music?.hit(gates[gate].time, chain, spin);
        feedback.textContent = (hit === 2 ? "Perfect" : "Clear") + (spin ? " roll" : "") + "  +" + reward;
        feedback.style.color = hit === 2 ? "#ffe667" : "white";
      } else {
        chain = 0;
        feedback.textContent = "Miss";
        feedback.style.color = "white";
      }
      gate++;
      updateScore();
    }
    const held = (a: string, b: string) => Number(pressed.has("Arrow" + a) || pressed.has("Key" + b));
    function advance(until: number) {
      const forceX = clamp(dx + held("Right", "D") - held("Left", "A"), -1, 1);
      const forceY = clamp(dy + held("Up", "W") - held("Down", "S"), -1, 1);
      while (t < until) {
        const end = Math.min(t + 1 / 90, until, gates[gate]?.time ?? duration);
        const dt = end - t;
        vx = T.MathUtils.damp(vx, forceX * 29, forceX ? 9 : 14, dt);
        vy = T.MathUtils.damp(vy, forceY * 23, forceY ? 9 : 14, dt);
        x = clamp(x + vx * dt, -48, 48);
        y = clamp(y + vy * dt, 5, 61);
        t = end;
        if (t === gates[gate]?.time) judge();
      }
      const age = t - lastHit;
      $("feedback").style.opacity = String(1 - T.MathUtils.smoothstep(age, 0.4, 0.84));
      $("feedback").style.top = 20 - age * 4 + "%";
      $("bar").style.width = Math.min(100, (100 * t) / 96) + "%";
      const zone = t < 32 ? "01   Azure Isles" : t < 64 ? "02   Ember Strait" : "03   Starfall Bay";
      if ($("zone").textContent !== zone) $("zone").textContent = zone;
      const touch = matchMedia("(pointer: coarse)").matches;
      $("hint").textContent =
        t < 7
          ? touch
            ? "Drag to steer"
            : "Steer with arrows or WASD"
          : t < 14
            ? touch
              ? "Tap Roll just before a ring"
              : "Space to roll just before a ring"
            : "";
    }
    const aim = $("aim"),
      pointerHint = $("pointer");
    const target = new T.Vector3();
    function guide() {
      const goal = gates[gate];
      aim.toggleAttribute("hidden", !goal);
      pointerHint.toggleAttribute("hidden", true);
      if (!goal) return;
      camera.updateMatrixWorld();
      const depth = goal.time * speed;
      const cx = channel(depth);
      target.set(cx + x, y, -depth).project(camera);
      const place = (node: Element, u: number, v: number) => {
        node.setAttribute("style", "left:" + (50 + u * 50) + "%;top:" + (50 - v * 50) + "%");
      };
      place(aim, target.x, target.y);
      aim.dataset.lock = Math.hypot(goal.x - x, goal.y - y) < 11 ? "on" : "off";
      target.set(cx + goal.x, goal.y, -depth).project(camera);
      if (Math.abs(target.x) > 0.96 || Math.abs(target.y) > 0.96) {
        pointerHint.removeAttribute("hidden");
        place(pointerHint, clamp(target.x, -0.85, 0.85), clamp(target.y, -0.78, 0.78));
        pointerHint.style.transform =
          "translate(-50%, -50%) rotate(" + Math.atan2(-target.y, target.x * camera.aspect) + "rad)";
      }
    }
    function menu() {
      const portrait = camera.aspect < 1;
      camera.position.set(0, 70, 0);
      camera.fov = 53;
      camera.rotation.set(portrait ? -0.072 : -0.105, 0, 0, "YXZ");
      const depth = portrait ? 13 / camera.aspect : Math.max(10, 25 / camera.aspect);
      const offset = new T.Vector3(
        portrait ? 0 : depth * camera.aspect * 0.193,
        depth * (portrait ? -0.2 : -0.035),
        -depth,
      );
      plane.group.position.copy(offset.applyQuaternion(camera.quaternion)).add(camera.position);
      plane.group.position.y += Math.sin(wall) * 0.22;
      plane.group.rotation.set(0.16, -1.12, -0.4 + 0.05 * Math.sin(wall * 0.75), "YXZ");
      sky.pulse(0, false, 0);
      trails(false, 0, false);
    }
    function fly(s: number) {
      const showFlight = airshow ? choreography(t) : null;
      if (showFlight) {
        x = showFlight.x;
        y = showFlight.y;
        vx = showFlight.vx;
        vy = showFlight.vy;
        if (t % 8 >= 5.64 && t % 8 < 5.87 && t - trickAt > 1) {
          trickAt = t;
          trickDir = vx > 0 ? -1 : 1;
        }
      }
      const u = clamp((t - trickAt) / 0.69, 0, 1);
      const spin = T.MathUtils.smootherstep(u, 0, 1) * trickDir * Math.PI * 2;
      const trick = Math.sin(Math.PI * u);
      const slope = (channel(s + 94) - channel(s)) / 94;
      const bank = -vx * 0.022 - slope * 0.34;
      const lean = Math.atan(slope);
      const back = Math.max(28, 15 / camera.aspect);
      const altitude = y + Math.sin(t * 3.7) * 0.11;
      plane.group.position.set(channel(s) + x, altitude, -s);
      plane.group.rotation.set(vy * 0.012, -lean - vx * 0.009, bank + spin, "YXZ");
      camera.position.set(channel(s) + x - slope * back - vx * 0.074, altitude + back * 0.255 - vy * 0.086, back - s);
      camera.rotation.set(-0.102 + vy * 0.002, -lean, bank * 0.13 + trickDir * 0.055 * Math.sin(spin), "YXZ");
      camera.fov = 58 + trick * 8 + Math.min(1, Math.abs(vx) / 29) * 2;
      if (showFlight) {
        plane.group.rotation.y = -showFlight.heading;
        dolly(camera, plane.group, t, showFlight.heading);
      } else launch(camera, plane.group, t);
      sky.pulse(airshow ? 0 : Math.max(0, 1 - (t - lastHit) * 2.15) * power, power === 1, trick);
      trails(true, trick, firstFrame);
      firstFrame = false;
      music?.tick(Math.min(1, Math.hypot(vx, vy) / 29), trick);
    }
    show("menu");
    sound();
    renderer.setAnimationLoop(() => {
      const now = performance.now();
      const elapsed = (now - lastFrame) * 0.001;
      lastFrame = now;
      if (mode === "pause" || mode === "finish" || mode === "help") {
        if (redraw) sky.render(renderer, camera);
        redraw = false;
        return;
      }
      if (elapsed > 0 && elapsed < 0.25) {
        sampleTime += elapsed;
        samples++;
        if (sampleTime > 2.5) {
          const rate = samples / sampleTime;
          const next =
            rate < 40 ? Math.max(0.6, resolution - 0.14) : rate > 56 ? Math.min(1, resolution + 0.05) : resolution;
          if (next !== resolution) {
            resolution = next;
            resize();
          }
          samples = sampleTime = 0;
        }
      }
      wall += Math.min(elapsed, 0.1);
      const active = mode === "play";
      if (active) {
        const next = clamp(music?.time ?? t + elapsed, 0, duration);
        if (airshow) t = next;
        else advance(next);
      }
      const s = active ? t * speed : 0;
      if (active) fly(s);
      else menu();
      camera.updateProjectionMatrix();
      if (active && !airshow) guide();

      lighting.beat.value = Math.exp(-10 * (t % 0.5));
      land.update(s, wall);
      creatures(s, wall);
      particles(active ? t : 0);
      sky.update(camera, wall, s, active ? t : 0);
      plane.update();
      rings.update(t, active && !airshow);
      sky.render(renderer, camera);
      if (active && t === duration) finish();
    });
    this.release = () => {
      ctrl.abort();
      renderer.setAnimationLoop(null);
      music?.dispose();
      land.dispose();
      sky.dispose();
      const materials = new Set<T.Material>();
      scene.traverse((obj) => {
        if (obj instanceof T.Mesh) {
          obj.geometry.dispose();
          materials.add(obj.material);
          if (obj instanceof T.InstancedMesh) obj.dispose();
        }
      });
      for (const m of materials) {
        if (m instanceof T.MeshBasicMaterial) m.map?.dispose();
        m.dispose();
      }
      renderer.dispose();
    };
  }
}
customElements.define("sunwake-flight", Sunwake);
