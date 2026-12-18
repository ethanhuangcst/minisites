import { createRoot } from 'react-dom/client';
import TechText from './TechText.jsx';

const rootEl = document.getElementById('wordmark');
const MAIN = 132;
const THAT = Math.round(MAIN * (78 / 139));
const SPACING = -0.04;
const INK = '#1D1D1D';
const RED = '#FF0000';
const ROW_H = 176;
const BASELINE = 0.8;
const BANG_SRC = '../resources/黑色叹号png.png';

const measure = (text, size) => {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  ctx.font = `700 ${size}px Antonio, sans-serif`;
  if ('letterSpacing' in ctx) ctx.letterSpacing = `${SPACING * size}px`;
  const box = ctx.measureText(text);
  const left = Math.max(0, box.actualBoundingBoxLeft || 0);
  const right = Math.max(box.actualBoundingBoxRight || 0, box.width);
  return Math.ceil(left + right + 8);
};

const capHeight = (size) => {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  ctx.font = `700 ${size}px Antonio, sans-serif`;
  const box = ctx.measureText('H');
  return box.actualBoundingBoxAscent || size * 0.72;
};

const start = async () => {
  if (!rootEl) return;
  await document.fonts.load(`700 ${MAIN}px Antonio`);
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const shared = {
    fontFamily: 'Antonio, sans-serif',
    fontWeight: 700,
    letterSpacing: SPACING,
    align: 'left',
    baseline: BASELINE,
    pad: 0,
    intro: reduce ? 'none' : 'type',
    sweep: !reduce,
    introDuration: 1.6
  };
  const widthAI = measure('AI', MAIN);
  const widthThat = measure('that', THAT);
  const widthWorks = measure('WORKS', MAIN);
  const cap = capHeight(MAIN);
  const gapThat = Math.round(cap * 0.17);
  const gapWorks = Math.round(cap * 0.14);
  const gapBang = Math.round(cap * 0.32);
  const bangHeight = Math.round(cap * (115 / 106));
  const bangWidth = Math.round(bangHeight * (63 / 115));
  const belowBaseline = ROW_H * (1 - BASELINE);
  const dotDrop = cap * (8 / 139);
  const bangBottomPad = bangHeight * (6 / 115);
  const bangMargin = Math.max(0, Math.round(belowBaseline - dotDrop - bangBottomPad));
  const total = widthAI + gapThat + widthThat + gapWorks + widthWorks + gapBang + bangWidth;

  createRoot(rootEl).render(
    <>
      <div className="mark mark-ai" style={{ width: widthAI }}>
        <TechText {...shared} text="AI" fontSize={MAIN} color={INK} accentColor={INK} />
      </div>
      <div className="mark mark-that" style={{ width: widthThat, marginLeft: gapThat }}>
        <TechText {...shared} text="that" fontSize={THAT} color={INK} accentColor={INK} />
      </div>
      <div className="mark mark-works" style={{ width: widthWorks, marginLeft: gapWorks }}>
        <TechText {...shared} text="WORKS" fontSize={MAIN} color={RED} accentColor={RED} />
      </div>
      <img
        className="mark-bang"
        src={BANG_SRC}
        alt=""
        style={{ marginLeft: gapBang, height: bangHeight, marginBottom: bangMargin }}
      />
    </>
  );

  const fit = () => {
    const available = rootEl.parentElement.clientWidth;
    const scale = Math.min(1, available / total);
    rootEl.style.width = `${total}px`;
    rootEl.style.transform = `scale(${scale})`;
    rootEl.style.marginBottom = `${(scale - 1) * ROW_H}px`;
  };
  fit();
  window.addEventListener('resize', fit);
};

start();
