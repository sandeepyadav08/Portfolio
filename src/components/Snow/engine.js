export const CLEAR_EVENT = "snow-clear";
const SHADOW = "#353271";
const CARROT = "#ea5c34";
const SCARVES = ["#d72226", "#5093cf", "#2da83e", "#433184"];
function withAlpha(colour, alpha) {
  const hex = /^#([0-9a-f]{6})$/i.exec(colour.trim())?.[1];
  if (hex) {
    const n = parseInt(hex, 16);
    return `rgba(${n >> 16}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
  }
  const rgb = /^rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(colour.trim());
  return rgb ? `rgba(${rgb[1]}, ${rgb[2]}, ${rgb[3]}, ${alpha})` : colour;
}
function flake(width, height, anywhere) {
  const r = 0.6 + Math.random() * 1.6;
  return {
    x: Math.random() * width,
    y: anywhere ? Math.random() * height : -r * 2,
    r,
    // Bigger flakes are "closer": they fall faster and show more
    speed: 0.25 + r * 0.3 + Math.random() * 0.3,
    drift: 6 + Math.random() * 18,
    sway: 8e-3 + Math.random() * 0.02,
    phase: Math.random() * Math.PI * 2,
    alpha: 0.3 + r / 2.2 * 0.5,
    vx: 0,
    // How many cards it falls past before it settles on one, so that
    // cards lower down the page get their share too
    pass: Math.floor(Math.random() * 3),
    past: null
  };
}
const CARD_CELL = 3;
const GROUND_CELL = 6;
const PILE_MAX = 34;
const PILE_START = 4;
const GROUND_MAX = 64;
const GROUND_START = 5;
const PUSH_RADIUS = 90;
const REACH = 24;
const SWEEP = 28;
const DRAG_START = 6;
const NEAR = 24;
// On cards with less space than this above them the snow can be swept away,
// but it makes no balls or snowmen
const PLAY_ROOM = 80;
const BALL_START = 4;
const HOVER_KEEP = 7;
const BALL_MAX = 22;
const GROUND_BALL_MAX = 40;
const BALLS_MAX = 12;
const ROLL = 2.2;
const TIP = 0.7;
const SINK = 0.75;
const STACK_MAX = 3;
const STACK = 0.8;
const GRAVITY = 0.35;
const SHATTER_SPEED = 9;
const MELT_AFTER = 15;
const WAVE_EVERY = 5;
const WAVE_FOR = 1.4;
const LOOK_RANGE = 160;
const INTERACTIVE = 'a, button, input, select, textarea, label, [role="button"], [contenteditable="true"]';
const clamp = (v, low, high) => Math.min(high, Math.max(low, v));
/**
 * Falling snow that settles on the bottom of the window and on every element marked
 * data-snow-ledge. Elements marked data-snow-clear are kept free of settled snow.
 * Returns a function that stops everything.
 */
export function startSnow(canvas, pileCanvas) {
  const ctx = canvas.getContext("2d");
  const pileCtx = pileCanvas.getContext("2d");
  if (!ctx || !pileCtx) return () => {
  };
  const snowColour = getComputedStyle(canvas).color;
  const shadowColour = SHADOW;
  const noseColour = CARROT;
  const scarves = SCARVES;
  let flakes = [];
  let bits = [];
  let balls = [];
  let scarfTurn = 0;
  let clearing = 0;
  let width = 0;
  let height = 0;
  let frame = 0;
  let now = 0;
  let last = 0;
  // One drift per card, kept for as long as its element is on the page
  let cards = [];
  const ground = {
    cell: GROUND_CELL,
    sink: 0,
    left: 0,
    base: 0,
    heights: new Float32Array(0),
    caps: new Float32Array(0)
  };
  const pointer = { x: -1e4, y: -1e4 };
  let press = null;
  let held = null;
  let rolling = null;
  let rollingOn = null;
  let stuckAt = null;
  let heldFrom = { x: 0, y: 0 };
  let snowPressAt = -1e4;
  const heightAt = (d, i) => d.heights[i] ?? 0;
  const columnAt = (d, x) => Math.floor((x - d.left) / d.cell);
  const inDrift = (d, i) => i >= 0 && i < d.heights.length;
  const surfaceAt = (d, x) => d.base - heightAt(d, columnAt(d, x));
  const overCard = (c, x) => c.shown && x >= c.left && x <= c.left + c.width;
  // The first card at or below a point, or undefined when there is only ground under it
  const cardBelow = (x, y, edge = "base") => {
    let found;
    for (const c of cards)
      if (overCard(c, x) && c[edge] >= y && (!found || c[edge] < found[edge])) found = c;
    return found;
  };
  const resample = (d, columns, start2) => {
    const old = d.heights;
    d.heights = new Float32Array(columns);
    d.caps = new Float32Array(columns);
    for (let i = 0; i < columns; i++) {
      const from = Math.floor(i / columns * old.length);
      d.heights[i] = old.length ? old[from] ?? 0 : start2 * (0.7 + 0.3 * Math.sin(i / 5));
    }
  };
  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    for (const [c, cx] of [
      [canvas, ctx],
      [pileCanvas, pileCtx]
    ]) {
      c.width = Math.round(width * ratio);
      c.height = Math.round(height * ratio);
      cx.setTransform(ratio, 0, 0, ratio, 0, 0);
    }
    const count = Math.min(160, Math.round(width * height / 9e3));
    flakes = Array.from({ length: count }, () => flake(width, height, true));
    resample(ground, Math.ceil(width / GROUND_CELL) + 1, GROUND_START);
    ground.base = height;
  };
  const measure = () => {
    cards = [...document.querySelectorAll("[data-snow-ledge]")].map((el) => {
      const known = cards.find((c) => c.el === el);
      const c = known ?? {
        el,
        cell: CARD_CELL,
        sink: 5,
        left: 0,
        base: 0,
        bottom: 0,
        width: 0,
        shown: false,
        roomy: true,
        heights: new Float32Array(0),
        caps: new Float32Array(0)
      };
      const rect = el.getBoundingClientRect();
      if (known) {
        // Balls resting on the card move with it when the page scrolls
        const dy = rect.top - c.base;
        if (dy !== 0)
          for (const b of balls) if (!b.held && bottomOf(b).on === "card" && bottomOf(b).card === c) b.y += dy;
      }
      const columns = Math.max(2, Math.round(rect.width / CARD_CELL));
      if (columns !== c.heights.length) {
        resample(c, columns, PILE_START);
        for (let i = 0; i < columns; i++) {
          const edge = Math.min(1, Math.min(i, columns - 1 - i) / 8);
          c.caps[i] = Math.min(PILE_MAX, rect.width * 0.07) * edge * edge * (3 - 2 * edge);
        }
      }
      c.left = rect.left;
      c.base = rect.top;
      c.bottom = rect.bottom;
      c.width = rect.width;
      const onScreen = rect.width > 0 && rect.bottom > 0 && rect.top < height + PILE_MAX;
      // Cards that have not faded in yet must not show a floating line of snow
      c.shown = onScreen && Number(getComputedStyle(el.parentElement ?? el).opacity) > 0.5;
      return c;
    });
    for (const c of cards) {
      c.roomy = !cards.some(
        (o) =>
          o.left < c.left + c.width && o.left + o.width > c.left &&
          o.bottom <= c.base + 1 && c.base - o.bottom < PLAY_ROOM
      );
    }
    const top = Math.min(GROUND_MAX, height * 0.075);
    for (let i = 0; i < ground.heights.length; i++) {
      ground.caps[i] = top * (0.72 + 0.18 * Math.sin(i * 0.05) + 0.1 * Math.sin(i * 0.13 + 2));
    }
    const keepClear = [...document.querySelectorAll("[data-snow-clear], [data-snow-ledge]")];
    for (const el of keepClear) {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.bottom < 0 || r.top > height) continue;
      const room = Math.max(0, height - r.bottom - 4);
      const from = Math.max(0, columnAt(ground, r.left) - 1);
      const to = Math.min(ground.heights.length - 1, columnAt(ground, r.right) + 1);
      for (let i = from; i <= to; i++) ground.caps[i] = Math.min(ground.caps[i] ?? 0, room);
    }
  };
  const deposit = (d, x, amount, spread) => {
    const i = columnAt(d, x);
    for (let j = i - spread; j <= i + spread; j++) {
      if (inDrift(d, j))
        d.heights[j] = heightAt(d, j) + Math.exp(-((j - i) ** 2) / (spread * spread * 0.4)) * amount;
    }
  };
  const settle = (d, step) => {
    const before = d.heights.slice();
    const at = (i) => before[Math.min(before.length - 1, Math.max(0, i))] ?? 0;
    const k = Math.min(0.45, 0.12 * step);
    for (let i = 0; i < before.length; i++) {
      d.heights[i] = Math.min(d.caps[i] ?? 0, at(i) + k * (at(i - 1) + at(i + 1) - 2 * at(i)));
    }
  };
  const crosses = (d, x, y, before, r) => {
    const i = columnAt(d, x);
    if (!inDrift(d, i)) return false;
    const surface = d.base - heightAt(d, i);
    return before <= surface + r && y >= surface;
  };
  const lands = (d, x, y, before, r, amount, spread) => {
    if (!crosses(d, x, y, before, r)) return false;
    deposit(d, x, amount, spread);
    return true;
  };
  const landsOnCard = (f, x, before) => {
    for (const c of cards) {
      if (!c.shown || c === f.past || !crosses(c, x, f.y, before, f.r)) continue;
      if (f.pass === 0) {
        deposit(c, x, 1.6 * f.r, 7);
        return true;
      }
      f.pass--;
      f.past = c;
    }
    return false;
  };
  const burst = (x, y, count, spreadX) => {
    for (let n = 0; n < count; n++) {
      bits.push({
        x: x + (Math.random() - 0.5) * spreadX,
        y: y - Math.random() * 8,
        r: 0.8 + Math.random() * 1.6,
        vx: (Math.random() - 0.5) * 5,
        vy: -1.5 - Math.random() * 3.5,
        alpha: 0.7 + Math.random() * 0.3
      });
    }
  };
  const knockOff = (d, x) => {
    let removed = 0;
    for (let i = columnAt(d, x - REACH); i <= columnAt(d, x + REACH); i++) {
      if (!inDrift(d, i)) continue;
      const near = Math.max(0, 1 - Math.abs(d.left + i * d.cell - x) / REACH);
      const take = heightAt(d, i) * 0.85 * near;
      d.heights[i] = heightAt(d, i) - take;
      removed += take * d.cell;
    }
    burst(x, surfaceAt(d, x), Math.min(40, Math.round(removed / 9)), REACH * 1.6);
  };
  const sweep = (d, x, dx, moved) => {
    let removed = 0;
    for (let i = columnAt(d, x - SWEEP); i <= columnAt(d, x + SWEEP); i++) {
      if (!inDrift(d, i)) continue;
      const near = Math.max(0, 1 - Math.abs(d.left + i * d.cell - x) / SWEEP);
      const take = Math.min(heightAt(d, i), moved * 0.25 * near);
      d.heights[i] = heightAt(d, i) - take;
      removed += take * d.cell;
    }
    const count = Math.min(8, Math.round(removed / 8));
    const from = bits.length;
    burst(x, surfaceAt(d, x), count, SWEEP);
    for (const b of bits.slice(from)) b.vx = Math.sign(dx) * (1.5 + Math.random() * 3);
  };
  const level = (b) => {
    let n = 0;
    for (let o = b.on; o && typeof o === "object"; o = o.on) n++;
    return n;
  };
  const hasAbove = (b) => balls.some((o) => o.on === b && !o.held);
  const carries = (b, o) => {
    for (let u = o.on; u && typeof u === "object"; u = u.on) if (u === b) return true;
    return false;
  };
  const steady = (b, c) => c.shown && b.x >= c.left + b.r * TIP && b.x <= c.left + c.width - b.r * TIP;
  const ballMax = (d) => {
    if (d === ground) return clamp(height / 2 / 5, HOVER_KEEP + 1, GROUND_BALL_MAX);
    const room = d.base - PILE_MAX - 6;
    return clamp(
      Math.min(d.width * 0.05, room / 5),
      HOVER_KEEP + 1,
      BALL_MAX
    );
  };
  const breakBall = (b) => {
    balls = balls.filter((o) => o !== b);
    burst(b.x, b.y, Math.round(8 + b.r * 1.5), b.r * 2);
  };
  const support = (b, fromY) => {
    let best = { y: surfaceAt(ground, b.x) - b.r * SINK, on: "ground", offset: 0, card: null };
    const better = (y, on, offset, c = null) => {
      const same = b.on === on && (on !== "card" || b.card === c);
      if (y < best.y && (y >= fromY - 2 || same)) best = { y, on, offset, card: c };
    };
    for (const c of cards) {
      if (steady(b, c) && (fromY <= c.base + 2 || (b.on === "card" && b.card === c)))
        better(surfaceAt(c, b.x) - b.r * SINK, "card", (b.x - c.left) / c.width, c);
    }
    for (const o of balls) {
      if (o === b || o.held || carries(b, o) || Math.abs(b.x - o.x) > o.r * 0.95) continue;
      const reach = o.r * 0.35;
      const y = o.y - (o.r + b.r) * STACK;
      if (y - b.r < 2) continue;
      if (balls.some((c) => c !== b && c.on === o && !c.held)) continue;
      if (level(o) >= STACK_MAX - 1) continue;
      better(y, o, clamp(b.x - o.x, -reach, reach));
    }
    return best;
  };
  const land = (b, on, speed) => {
    if (on && typeof on === "object") {
      b.scarf ?? (b.scarf = scarves[scarfTurn++ % scarves.length] ?? snowColour);
      burst(b.x, b.y + b.r * 0.8, level(b) >= 2 ? 18 : 8, b.r * 1.6);
    } else if (speed > 3) {
      burst(b.x, b.y + b.r * SINK, 6, b.r * 1.4);
    }
  };
  const nudgeAside = (b) => {
    const o = balls.find(
      (c) => c !== b && !c.held && c.on === b.on && c.card === b.card && Math.abs(c.x - b.x) < c.r + b.r - 1
    );
    if (!o) return;
    b.x = clamp(o.x + (b.x >= o.x ? 1 : -1) * (o.r + b.r), b.r, width - b.r);
    if (b.on === "card") b.offset = (b.x - b.card.left) / b.card.width;
  };
  const scatter = (top, extra) => {
    const stack = [extra];
    for (let u = top; u && typeof u === "object"; u = u.on) stack.push(u);
    for (const b of stack) {
      if (rolling === b) rolling = null;
      if (held === b) {
        held = null;
        press = null;
      }
      breakBall(b);
    }
  };
  const isFull = (t) => level(t) >= STACK_MAX - 1;
  const moveBalls = (step) => {
    for (const b of [...balls].sort((a, c) => c.y - a.y)) {
      if (b.held) {
        b.idle = 0;
        continue;
      }
      const loose = !(b.on && typeof b.on === "object") && !hasAbove(b);
      b.idle = loose ? b.idle + step / 60 : 0;
      if (b.idle > MELT_AFTER) {
        const shrink = Math.min(b.r, 0.12 * step);
        b.r -= shrink;
        if (b.on === "card" || b.on === "ground")
          deposit(b.on === "card" ? b.card : ground, b.x, shrink * 1.5, 3);
        if (b.r < 2) {
          balls = balls.filter((o) => o !== b);
          continue;
        }
      }
      if (b.on === "card") b.x = b.card.left + b.offset * b.card.width;
      else if (b.on && typeof b.on === "object") b.x = b.on.x + b.offset;
      const under = b.on === "card" ? undefined : cardBelow(b.x, b.y - b.r);
      if (under && !steady(b, under)) {
        b.vx = (b.x < under.left + under.width / 2 ? -1 : 1) * Math.max(Math.abs(b.vx), 1.6);
      }
      b.x = clamp(b.x + b.vx * step, b.r, width - b.r);
      const fromY = b.y;
      b.vy += GRAVITY * step;
      b.y += b.vy * step;
      const full = balls.find(
        (t) => t !== b && !t.held && isFull(t) && !hasAbove(t) && Math.abs(b.x - t.x) < t.r * 0.95 && fromY < t.y && b.y + b.r >= t.y - t.r
      );
      if (full) {
        scatter(full, b);
        continue;
      }
      const s = support(b, fromY);
      if (b.y >= s.y) {
        const tooTight = s.on === "card" && !s.card.roomy;
        if (tooTight || (b.on !== s.on && (s.on === "card" || s.on === "ground") && b.vy > SHATTER_SPEED)) {
          const d = s.card ?? ground;
          balls = balls.filter((o) => o !== b);
          burst(b.x, s.y + b.r * 0.5, Math.round(12 + b.r * 2), b.r * 2.6);
          deposit(d, b.x, b.r * 0.6, Math.max(3, Math.round(b.r / d.cell)));
          continue;
        }
        if (b.on !== s.on) {
          if (s.on && typeof s.on === "object") b.x = s.on.x + s.offset;
          land(b, s.on, b.vy);
        }
        b.y = s.y;
        b.vy = 0;
        b.vx = 0;
        b.on = s.on;
        b.card = s.card;
        b.offset = s.offset;
        if (s.on === "card" || s.on === "ground") nudgeAside(b);
      } else {
        b.on = null;
      }
    }
  };
  const bottomOf = (o) => {
    let u = o;
    while (u.on && typeof u.on === "object") u = u.on;
    return u;
  };
  const letGo = (b) => {
    if (rolling === b) rolling = null;
    if (held === b) {
      held = null;
      press = null;
    }
    b.held = false;
  };
  const bumpInto = (b, dx) => {
    const low = (d) => b.y + b.r * SINK >= surfaceAt(d, b.x) - 3;
    if (!low(cardBelow(b.x, b.y) ?? ground)) return false;
    const o = balls.find(
      (c) => c !== b && !c.held && Math.hypot(c.x - b.x, c.y - b.y) < (c.r + b.r) * 0.85
    );
    if (!o) return false;
    if (b.r < HOVER_KEEP) {
      stuckAt = { x: b.x, y: b.y };
      letGo(b);
      balls = balls.filter((c) => c !== b);
      return true;
    }
    const base = bottomOf(o);
    const side = dx !== 0 ? Math.sign(dx) : Math.sign(o.x - b.x) || 1;
    const shift = b.x + side * (o.r + b.r) * 0.9 - o.x;
    if (Math.sign(shift) !== side) return false;
    base.x = clamp(base.x + shift, base.r, width - base.r);
    if (base.on === "card") base.offset = (base.x - base.card.left) / base.card.width;
    return false;
  };
  const carry = (b) => {
    const x = clamp(pointer.x, b.r, width - b.r);
    let y = pointer.y;
    // A ball cannot go inside a card: it rides on top instead
    const inside = cardBelow(x, y, "bottom");
    if (inside) y = Math.min(y, surfaceAt(inside, x) - b.r * SINK);
    y = Math.min(y, surfaceAt(ground, x) - b.r * SINK);
    const moved = Math.hypot(x - heldFrom.x, y - heldFrom.y);
    const dx = x - heldFrom.x;
    b.x = x;
    b.y = y;
    heldFrom = { x, y };
    if (bumpInto(b, dx)) return;
    if (moved === 0) return;
    const d = cardBelow(x, y) ?? ground;
    if (b.r >= ballMax(d) || b.y + b.r * SINK < surfaceAt(d, x) - 2) return;
    const from = columnAt(d, x - b.r * 0.8);
    const to = columnAt(d, x + b.r * 0.8);
    let snow = 0;
    for (let i = from; i <= to; i++) snow += heightAt(d, i);
    if (snow < 1) return;
    const r = Math.min(ballMax(d), Math.sqrt(b.r * b.r + moved * ROLL));
    const take = (r - b.r) * 1.6;
    for (let i = from; i <= to; i++)
      if (inDrift(d, i)) d.heights[i] = Math.max(0, heightAt(d, i) - take);
    b.r = r;
  };
  const drawDrift = (d) => {
    if (d.heights.length === 0) return;
    const right = d.left + d.heights.length * d.cell;
    const foot = d.base + d.sink;
    const top = new Path2D();
    const shape = new Path2D();
    top.moveTo(d.left - 1, d.base - heightAt(d, 0));
    shape.moveTo(d.left - 1, foot);
    shape.lineTo(d.left - 1, d.base - heightAt(d, 0));
    let tallest = 0;
    for (let i = 1; i < d.heights.length; i++) {
      const x0 = d.left + (i - 1) * d.cell + d.cell / 2;
      const x1 = d.left + i * d.cell + d.cell / 2;
      const curve = [
        x0,
        d.base - heightAt(d, i - 1),
        (x0 + x1) / 2,
        d.base - (heightAt(d, i - 1) + heightAt(d, i)) / 2
      ];
      top.quadraticCurveTo(...curve);
      shape.quadraticCurveTo(...curve);
      tallest = Math.max(tallest, heightAt(d, i));
    }
    const end = d.base - heightAt(d, d.heights.length - 1);
    top.lineTo(right + 1, end);
    shape.lineTo(right + 1, end);
    shape.lineTo(right + 1, foot);
    shape.closePath();
    if (tallest < 0.5) return;
    pileCtx.save();
    pileCtx.translate(0, 1.5);
    pileCtx.fillStyle = withAlpha(shadowColour, 0.18);
    pileCtx.fill(shape);
    pileCtx.restore();
    pileCtx.fillStyle = snowColour;
    pileCtx.fill(shape);
    const shade = pileCtx.createLinearGradient(0, d.base - tallest, 0, foot);
    shade.addColorStop(0, withAlpha(shadowColour, 0));
    shade.addColorStop(0.5, withAlpha(shadowColour, 0));
    shade.addColorStop(1, withAlpha(shadowColour, 0.08));
    pileCtx.fillStyle = shade;
    pileCtx.fill(shape);
    pileCtx.lineWidth = 1;
    pileCtx.strokeStyle = withAlpha(shadowColour, 0.22);
    pileCtx.stroke(top);
  };
  const drawMuffler = (x, y, r, colour) => {
    const neck = y + r * 0.7;
    const half = r * 0.88;
    const thick = r * 0.36;
    const sag = r * 0.1;
    const knotX = x + half * 0.42;
    const tail = (angle, length) => {
      pileCtx.save();
      pileCtx.translate(knotX, neck + thick * 0.2);
      pileCtx.rotate(angle);
      pileCtx.fillStyle = colour;
      pileCtx.beginPath();
      pileCtx.roundRect(-thick * 0.45, 0, thick * 0.9, length, thick * 0.3);
      pileCtx.fill();
      pileCtx.strokeStyle = colour;
      pileCtx.lineWidth = Math.max(0.8, thick * 0.13);
      pileCtx.lineCap = "round";
      pileCtx.beginPath();
      for (const fx of [-0.25, 0, 0.25]) {
        pileCtx.moveTo(fx * thick, length - 1);
        pileCtx.lineTo(fx * thick * 1.2, length + thick * 0.45);
      }
      pileCtx.stroke();
      pileCtx.restore();
    };
    tail(-0.32, r * 0.62);
    pileCtx.fillStyle = colour;
    pileCtx.beginPath();
    pileCtx.moveTo(x - half, neck - thick / 2);
    pileCtx.quadraticCurveTo(x, neck - thick / 2 + sag, x + half, neck - thick / 2);
    pileCtx.arc(x + half, neck, thick / 2, -Math.PI / 2, Math.PI / 2);
    pileCtx.quadraticCurveTo(x, neck + thick / 2 + sag, x - half, neck + thick / 2);
    pileCtx.arc(x - half, neck, thick / 2, Math.PI / 2, 3 * Math.PI / 2);
    pileCtx.closePath();
    pileCtx.fill();
    pileCtx.strokeStyle = withAlpha(shadowColour, 0.18);
    pileCtx.lineWidth = Math.max(0.6, thick * 0.14);
    pileCtx.beginPath();
    pileCtx.moveTo(x - half * 0.85, neck + thick * 0.1);
    pileCtx.quadraticCurveTo(x, neck + thick * 0.1 + sag, x + half * 0.85, neck + thick * 0.1);
    pileCtx.stroke();
    tail(0.12, r * 0.8);
    pileCtx.fillStyle = colour;
    pileCtx.beginPath();
    pileCtx.ellipse(knotX, neck + sag * 0.6, thick * 0.55, thick * 0.5, 0, 0, Math.PI * 2);
    pileCtx.fill();
    pileCtx.strokeStyle = withAlpha(shadowColour, 0.2);
    pileCtx.lineWidth = 0.8;
    pileCtx.stroke();
  };
  const drawBall = (b) => {
    const { x, y, r } = b;
    const head = !b.held && level(b) >= 1 && !hasAbove(b);
    const middle = !b.held && balls.some((o) => o.on === b && !o.held && !hasAbove(o));
    if (middle) {
      const u = r / 10;
      pileCtx.strokeStyle = withAlpha(shadowColour, 0.85);
      pileCtx.lineWidth = 1.2 * u;
      pileCtx.lineCap = "round";
      const t = (now / 1e3 + (balls.find((o) => o.on === b)?.wave ?? 0)) % WAVE_EVERY;
      const up = t < WAVE_FOR ? Math.sin(Math.PI * t / WAVE_FOR) : 0;
      const wave = -up * (1.05 + 0.4 * Math.sin(t * 14));
      for (const side of [-1, 1]) {
        pileCtx.save();
        pileCtx.translate(x + side * r * 0.6, y);
        if (side === 1) pileCtx.rotate(wave);
        pileCtx.beginPath();
        pileCtx.moveTo(0, 0);
        pileCtx.lineTo(side * (r * 0.4 + 8 * u), -6 * u);
        pileCtx.moveTo(side * (r * 0.4 + 5 * u), -4 * u);
        pileCtx.lineTo(side * (r * 0.4 + 6 * u), -8 * u);
        pileCtx.stroke();
        pileCtx.restore();
      }
    }
    pileCtx.beginPath();
    pileCtx.arc(x, y, r, 0, Math.PI * 2);
    pileCtx.fillStyle = snowColour;
    pileCtx.fill();
    const shade = pileCtx.createLinearGradient(0, y - r, 0, y + r);
    shade.addColorStop(0.45, withAlpha(shadowColour, 0));
    shade.addColorStop(1, withAlpha(shadowColour, 0.14));
    pileCtx.fillStyle = shade;
    pileCtx.fill();
    pileCtx.lineWidth = 0.8;
    pileCtx.strokeStyle = withAlpha(shadowColour, 0.25);
    pileCtx.stroke();
    pileCtx.fillStyle = withAlpha(shadowColour, 0.9);
    if (middle) {
      const u = r / 10;
      for (const dy of [-2.5, 2]) {
        pileCtx.beginPath();
        pileCtx.arc(x, y + dy * u, 0.9 * u, 0, Math.PI * 2);
        pileCtx.fill();
      }
    }
    if (head) {
      const u = r / 7.5;
      const away = pointer.x < -1e3;
      const lookX = away ? 0 : clamp((pointer.x - x) / LOOK_RANGE, -1, 1);
      const lookY = away ? 0 : clamp((pointer.y - y) / LOOK_RANGE, -1, 1);
      for (const dx of [-2.2, 2.2]) {
        pileCtx.beginPath();
        pileCtx.arc(
          x + (dx + lookX * 1.1) * u,
          y + (lookY * 0.9 - 1.2) * u,
          0.95 * u,
          0,
          Math.PI * 2
        );
        pileCtx.fill();
      }
      const tip = lookX * 6.5 + (lookX >= 0 ? 1 : -1) * 1.2;
      pileCtx.fillStyle = noseColour;
      pileCtx.beginPath();
      pileCtx.moveTo(x + lookX * 0.9 * u, y + (0.4 + lookY * 0.6) * u);
      pileCtx.lineTo(x + tip * u, y + (1.6 + lookY * 0.9) * u);
      pileCtx.lineTo(x + lookX * 0.9 * u, y + (2.6 + lookY * 0.6) * u);
      pileCtx.closePath();
      pileCtx.fill();
      pileCtx.fillStyle = b.scarf ?? snowColour;
      drawMuffler(x, y, r, b.scarf ?? snowColour);
    }
  };
  const drawLying = () => {
    pileCtx.clearRect(0, 0, width, height);
    drawDrift(ground);
    for (const c of cards) if (c.shown) drawDrift(c);
    for (const b of [...balls].sort((a, c) => Number(a.held) - Number(c.held) || c.y - a.y))
      drawBall(b);
    pileCtx.lineWidth = 0.6;
    pileCtx.strokeStyle = withAlpha(shadowColour, 0.35);
    pileCtx.fillStyle = snowColour;
    for (const b of bits) {
      pileCtx.globalAlpha = b.alpha;
      pileCtx.beginPath();
      pileCtx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      pileCtx.fill();
      pileCtx.stroke();
    }
    pileCtx.globalAlpha = 1;
  };
  const draw = (time) => {
    now = time;
    const step = last ? Math.min(time - last, 50) / 16.7 : 1;
    last = time;
    measure();
    if (clearing > 0) {
      clearing = Math.max(0, clearing - 0.05 * step);
      for (const d of [...cards, ground]) {
        for (let i = 0; i < d.heights.length; i++) d.heights[i] = heightAt(d, i) * clearing;
      }
    }
    if (held) carry(held);
    moveBalls(step);
    for (const c of cards) {
      if (c.shown) {
        settle(c, step);
        continue;
      }
      // It keeps snowing outside the window, so cards further down are not bare
      for (let i = 0; i < c.heights.length; i++)
        if (heightAt(c, i) < (c.caps[i] ?? 0) * 0.4) c.heights[i] = heightAt(c, i) + 0.006 * step;
    }
    settle(ground, step);
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = snowColour;
    for (const f of flakes) {
      const before = f.y;
      f.y += f.speed * step;
      f.phase += f.sway * step;
      const dx = f.x - pointer.x;
      const dy = f.y - pointer.y;
      const distance = Math.hypot(dx, dy);
      if (distance < PUSH_RADIUS && distance > 0) {
        f.vx += dx / distance * (1 - distance / PUSH_RADIUS) * 0.6 * step;
      }
      f.x += f.vx * step;
      f.vx *= 0.94;
      const x = f.x + Math.sin(f.phase) * f.drift;
      const landed = landsOnCard(f, x, before) || lands(ground, x, f.y, before, f.r, 1.2 * f.r, 4);
      if (landed || f.y - f.r > height) {
        Object.assign(f, flake(width, height, false));
        continue;
      }
      ctx.globalAlpha = f.alpha;
      ctx.beginPath();
      ctx.arc(x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
    bits = bits.filter((b) => {
      const before = b.y;
      b.vy += 0.18 * step;
      b.vx *= 0.98;
      b.x += b.vx * step;
      b.y += b.vy * step;
      if (b.vy > 0 && lands(ground, b.x, b.y, before, b.r, 1.5 * b.r, 3)) return false;
      return b.y - b.r <= height && b.x > -20 && b.x < width + 20;
    });
    drawLying();
    frame = requestAnimationFrame(draw);
  };
  const start = () => {
    cancelAnimationFrame(frame);
    last = 0;
    frame = requestAnimationFrame(draw);
  };
  const onVisibility = () => document.hidden ? cancelAnimationFrame(frame) : start();
  const target = (x, y) => {
    const ball = [...balls].sort((a, c) => a.y - c.y).find((b) => !b.held && Math.hypot(x - b.x, y - b.y) <= b.r + 3);
    if (ball) return { ball };
    for (const d of [...cards.filter((c) => c.shown), ground]) {
      const i = columnAt(d, x);
      if (inDrift(d, i) && heightAt(d, i) > 1 && y >= d.base - heightAt(d, i) - 6 && y <= d.base + d.sink + 4) {
        return { drift: d };
      }
    }
    return null;
  };
  const isTight = (hit) => Boolean(hit && "drift" in hit && hit.drift.roomy === false);
  const playable = (e) => !(e.target instanceof Element && e.target.closest(INTERACTIVE));
  const root = document.documentElement;
  const setCursor = (cursor) => {
    if (root.style.cursor !== cursor) root.style.cursor = cursor;
  };
  const newBall = (x, y) => {
    if (balls.length >= BALLS_MAX) {
      const oldest = balls.find((b2) => !b2.held);
      if (oldest) breakBall(oldest);
    }
    const b = {
      x,
      y,
      r: BALL_START,
      vx: 0,
      vy: 0,
      held: true,
      on: null,
      card: null,
      offset: 0,
      scarf: null,
      wave: Math.random() * WAVE_EVERY,
      idle: 0
    };
    balls.push(b);
    return b;
  };
  const stopRolling = () => {
    if (!rolling) return;
    if (rolling.r < HOVER_KEEP) balls = balls.filter((b) => b !== rolling);
    rolling.held = false;
    if (held === rolling) held = null;
    rolling = null;
  };
  const grab = () => {
    if (!press) return;
    press.dragged = true;
    const hit = press.hit;
    held = "ball" in hit ? hit.ball : newBall(press.x, press.y);
    held.held = true;
    held.on = null;
    held.vy = 0;
    held.vx = 0;
    heldFrom = { x: held.x, y: held.y };
    setCursor("grabbing");
  };
  const release = () => {
    stopRolling();
    if (held) held.held = false;
    held = null;
    press = null;
  };
  const onPile = (x, y, b) => overCard(rollingOn, x) && y >= b.y - b.r - 8 && y <= rollingOn.base + rollingOn.sink + 6;
  const onMove = (e) => {
    const dx = e.clientX - pointer.x;
    const moved = Math.hypot(dx, e.clientY - pointer.y);
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    if (press && !press.dragged && Math.hypot(e.clientX - press.x, e.clientY - press.y) > DRAG_START) {
      if (isTight(press.hit)) press.dragged = true;
      else grab();
    }
    if (rolling) {
      if (onPile(e.clientX, e.clientY, rolling) && steady(rolling, rollingOn)) return;
      stopRolling();
    }
    if (held) return;
    const hit = playable(e) ? target(e.clientX, e.clientY) : null;
    const tight = isTight(hit);
    setCursor(hit && !tight ? "grab" : "");
    const pressing = press && !(tight && isTight(press.hit));
    if (!hit || !("drift" in hit) || pressing || e.pointerType !== "mouse" || moved >= 200) return;
    if (tight) {
      sweep(hit.drift, e.clientX, dx, moved);
      return;
    }
    if (stuckAt && Math.hypot(e.clientX - stuckAt.x, e.clientY - stuckAt.y) < 40) return;
    stuckAt = null;
    if (hit.drift !== ground) {
      rollingOn = hit.drift;
      rolling = held = newBall(e.clientX, e.clientY);
      heldFrom = { x: rolling.x, y: rolling.y };
    } else {
      sweep(hit.drift, e.clientX, dx, moved);
    }
  };
  const onDown = (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    if (rolling) {
      const ball = rolling;
      rolling = null;
      press = { x: e.clientX, y: e.clientY, hit: { ball }, dragged: true };
      snowPressAt = e.timeStamp;
      setCursor("grabbing");
      return;
    }
    const hit = playable(e) ? target(e.clientX, e.clientY) : null;
    if (hit) {
      press = { x: e.clientX, y: e.clientY, hit, dragged: false };
      snowPressAt = e.timeStamp;
    }
  };
  const onUp = () => {
    if (press && !press.dragged) {
      if ("ball" in press.hit) breakBall(press.hit.ball);
      else knockOff(press.hit.drift, press.x);
    }
    release();
    const under = target(pointer.x, pointer.y);
    setCursor(under && !isTight(under) ? "grab" : "");
  };
  const onLeave = () => {
    pointer.x = -1e4;
    pointer.y = -1e4;
    release();
    setCursor("");
  };
  // Presses that just miss a ball or land where the snow was swept away still
  // mean "play", so they must not start selecting the text underneath
  const nearSnow = (x, y) =>
    y >= surfaceAt(ground, x) - NEAR ||
    cards.some((c) => c.shown && overCard(c, x) && y >= surfaceAt(c, x) - NEAR && y <= c.base + c.sink) ||
    balls.some((b) => Math.hypot(x - b.x, y - b.y) <= b.r + NEAR);
  const onMouseDown = (e) => {
    const again = e.detail > 1 && e.timeStamp - snowPressAt < 800;
    if (press || (playable(e) && (again || nearSnow(e.clientX, e.clientY)))) {
      e.preventDefault();
      window.getSelection()?.removeAllRanges();
    }
  };
  // Covers text selection that starts any other way while snow is being carried
  const onSelectStart = (e) => {
    if (press || held) e.preventDefault();
  };
  const onTouchMove = (e) => {
    // A swipe that starts on a tight card still scrolls the page
    if (press && !isTight(press.hit)) e.preventDefault();
  };
  const onClear = () => {
    for (const b of balls) burst(b.x, b.y, Math.round(6 + b.r), b.r * 2);
    balls = [];
    release();
    clearing = 1;
  };
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();
  if (!document.hidden) start();
  document.addEventListener("visibilitychange", onVisibility);
  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("pointerdown", onDown, { passive: true });
  window.addEventListener("pointerup", onUp, { passive: true });
  window.addEventListener("pointercancel", onLeave, { passive: true });
  window.addEventListener("mousedown", onMouseDown);
  document.addEventListener("selectstart", onSelectStart);
  window.addEventListener("touchmove", onTouchMove, { passive: false });
  window.addEventListener(CLEAR_EVENT, onClear);
  root.addEventListener("pointerleave", onLeave);
  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    document.removeEventListener("visibilitychange", onVisibility);
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerdown", onDown);
    window.removeEventListener("pointerup", onUp);
    window.removeEventListener("pointercancel", onLeave);
    window.removeEventListener("mousedown", onMouseDown);
    document.removeEventListener("selectstart", onSelectStart);
    window.removeEventListener("touchmove", onTouchMove);
    window.removeEventListener(CLEAR_EVENT, onClear);
    root.removeEventListener("pointerleave", onLeave);
    root.style.cursor = "";
  };
}
