const sheets = 16;
const turn = Math.PI * 2;

// The two sweeping edges follow the split in RED's mark.
function cutSheet() {
  const shape = new Path2D();
  shape.moveTo(-235, -228);
  shape.lineTo(73, -228);
  shape.bezierCurveTo(216, -228, 300, -51, 156, 72);
  shape.bezierCurveTo(30, -43, -209, -36, -235, -228);
  shape.closePath();
  return shape;
}

function sheetShadow(shape: Path2D) {
  // Bake the contact shadow once. Each rotating layer shares the same cut.
  const canvas = document.createElement("canvas");
  canvas.width = 550;
  canvas.height = 390;
  const ctx = canvas.getContext("2d")!;
  ctx.translate(275, 270);
  ctx.shadowColor = "#28000ac9";
  ctx.shadowBlur = 14;
  ctx.fillStyle = "#580817";
  ctx.fill(shape);
  return canvas;
}

function paintSheet(ctx: CanvasRenderingContext2D, shape: Path2D, depth: number, light: number) {
  const face = ctx.createLinearGradient(-230, -225, 196, 10);
  face.addColorStop(0, "#800419");
  face.addColorStop(light * .38, "#b90922");
  face.addColorStop(light * .72, "#ea1827");
  face.addColorStop(light - .04, "#ff5538");
  face.addColorStop(light, "#ff8663");
  face.addColorStop(light + .05, "#ff5337");
  face.addColorStop(light + .12, "#fc2028");
  face.addColorStop(.82, "#b00421");
  face.addColorStop(.96, "#69051b");
  face.addColorStop(1, "#420817");
  ctx.fillStyle = face;
  ctx.fill(shape);

  const shade = ctx.createLinearGradient(0, -228, 0, 33);
  shade.addColorStop(0, `rgba(39, 0, 6, ${.35 - .33 * depth})`);
  shade.addColorStop(.55, "rgba(39, 0, 6, 0)");
  shade.addColorStop(1, `rgba(43, 2, 11, ${.73 - .58 * depth})`);
  ctx.fillStyle = shade;
  ctx.fill(shape);

  const rim = ctx.createLinearGradient(-225, -228, 220, 15);
  rim.addColorStop(0, "#ff6149");
  rim.addColorStop(light * .89, "#ff7754");
  rim.addColorStop(light, "#ffdfbd");
  rim.addColorStop(light + .18, "#ff6446");
  rim.addColorStop(.95, "#f73839");
  rim.addColorStop(1, "#ad1027");
  ctx.lineWidth = 4.5;
  ctx.strokeStyle = "#690016";
  ctx.stroke(shape);
  ctx.lineWidth = 2.45;
  ctx.strokeStyle = rim;
  ctx.stroke(shape);
}

export function createFoldedMark(ctx: CanvasRenderingContext2D) {
  const shape = cutSheet();
  const shadow = sheetShadow(shape);

  function drawFan(phase: number, sway: number, lift: number) {
    ctx.save();
    ctx.translate(sway, lift);
    ctx.rotate(-.19 + .13 * Math.sin(phase - .65));
    for (let index = 0; index < sheets; index++) {
      const depth = index / (sheets - 1);
      const offset = depth * 2 - 1;
      // Delay successive folds so the opening travels from the spine to the tips.
      const open = .5 + .5 * Math.sin(phase + .24 * Math.cos(phase) - .66 * depth);
      const drift = 23 * Math.cos(phase + .7) * Math.sin(Math.PI * depth);
      const light = .17 + .40 * depth + .075 * Math.cos(phase - 3.1 * depth);
      ctx.save();
      ctx.translate((58 + 23 * open) * offset + drift, (-85 + 22 * open) * offset - 92 + 5 * open);
      ctx.rotate(.092 + .088 * open + (.45 + .27 * open) * offset);
      ctx.transform(1 - .23 * depth - .08 * open, .17 * offset * open, 0, .54 - .344 * offset + .05 * open, 0, 0);
      if (index > 0) ctx.drawImage(shadow, -275, -270);
      paintSheet(ctx, shape, depth, light);
      ctx.restore();
    }
    ctx.restore();
  }

  return function draw(seconds: number) {
    const { width, height } = ctx.canvas;
    const scale = Math.min(width / 820, height / 660) * .9;
    const cycle = turn * ((seconds % 14) / 14);
    const angle = cycle - .13;
    // The half-turn mirrors the movement so the two fans glide past each other.
    const sway = 15 * Math.sin(2 * cycle);
    const lift = -6 * Math.sin(cycle);
    ctx.clearRect(0, 0, width, height);
    ctx.save();
    ctx.translate(width / 2, height / 2);
    ctx.scale(-scale, scale);
    drawFan(angle + .21, sway, lift);
    ctx.rotate(Math.PI);
    drawFan(angle - .21, sway, lift);
    ctx.restore();
  };
}
