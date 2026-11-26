"use client";

import React, { useRef, useState, useEffect } from "react";
import { Volume2, Eraser, CheckCircle } from "lucide-react";
import { TranslationSchema } from "@/data/translations";
import { LanguageCode, speakText, playFeedbackTone } from "@/utils/speech";
import GameProgress from "@/components/GameProgress";

interface DrawingTracingProps {
  t: TranslationSchema;
  language: LanguageCode;
  onComplete: (score: number, maxScore: number, stars: number) => void;
}

type ShapeType = "circle" | "triangle" | "square" | "star";

const SHAPES: ShapeType[] = ["circle", "triangle", "square", "star"];
const BRUSH_COLORS = ["#F43F5E", "#0EA5E9", "#10B981", "#F59E0B", "#A855F7"];

export default function DrawingTracing({
  t,
  language,
  onComplete,
}: DrawingTracingProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [shapeIdx, setShapeIdx] = useState<number>(0);
  const [brushColor, setBrushColor] = useState<string>(BRUSH_COLORS[0]);
  const [isDrawing, setIsDrawing] = useState<boolean>(false);
  const [strokePoints, setStrokePoints] = useState<number>(0);
  const [stars, setStars] = useState<number>(0);

  const currentShape = SHAPES[shapeIdx];

  const getShapeLabel = (shape: ShapeType) => {
    if (shape === "circle") return t.drawing.shapeCircle;
    if (shape === "triangle") return t.drawing.shapeTriangle;
    if (shape === "square") return t.drawing.shapeSquare;
    return t.drawing.shapeStar;
  };

  const drawDottedTemplate = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.strokeStyle = "#94A3B8";
    ctx.lineWidth = 8;
    ctx.setLineDash([14, 14]);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    const cx = canvas.width / 2;
    const cy = canvas.height / 2;

    ctx.beginPath();
    if (currentShape === "circle") {
      ctx.arc(cx, cy, 105, 0, Math.PI * 2);
    } else if (currentShape === "square") {
      ctx.rect(cx - 100, cy - 100, 200, 200);
    } else if (currentShape === "triangle") {
      ctx.moveTo(cx, cy - 110);
      ctx.lineTo(cx + 115, cy + 95);
      ctx.lineTo(cx - 115, cy + 95);
      ctx.closePath();
    } else if (currentShape === "star") {
      const spikes = 5;
      const outerRadius = 115;
      const innerRadius = 50;
      let rot = (Math.PI / 2) * 3;
      ctx.moveTo(cx, cy - outerRadius);
      for (let i = 0; i < spikes; i++) {
        ctx.lineTo(cx + Math.cos(rot) * outerRadius, cy + Math.sin(rot) * outerRadius);
        rot += Math.PI / spikes;
        ctx.lineTo(cx + Math.cos(rot) * innerRadius, cy + Math.sin(rot) * innerRadius);
        rot += Math.PI / spikes;
      }
      ctx.closePath();
    }
    ctx.stroke();
    ctx.restore();
    setStrokePoints(0);
  };

  useEffect(() => {
    drawDottedTemplate();
    speakText(`${t.drawing.instruction} ${getShapeLabel(currentShape)}`, language);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shapeIdx, language]);

  const getCoords = (
    e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>
  ) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    if ("touches" in e) {
      const touch = e.touches[0];
      return {
        x: (touch.clientX - rect.left) * scaleX,
        y: (touch.clientY - rect.top) * scaleY,
      };
    }
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const startDrawing = (
    e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>
  ) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx) return;

    const { x, y } = getCoords(e);
    ctx.save();
    ctx.setLineDash([]);
    ctx.strokeStyle = brushColor;
    ctx.lineWidth = 14;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(x, y);
    setIsDrawing(true);
  };

  const draw = (
    e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>
  ) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx) return;

    const { x, y } = getCoords(e);
    ctx.lineTo(x, y);
    ctx.stroke();
    setStrokePoints((p) => p + 1);
  };

  const stopDrawing = () => {
    if (!isDrawing) return;
    const ctx = canvasRef.current?.getContext("2d");
    ctx?.restore();
    setIsDrawing(false);
  };

  const handleFinishShape = () => {
    if (strokePoints < 15) {
      playFeedbackTone("error");
      speakText(t.tryAgainFeedback, language);
      return;
    }

    playFeedbackTone("success");
    const nextStars = stars + 1;
    setStars(nextStars);

    if (shapeIdx + 1 < SHAPES.length) {
      setShapeIdx(shapeIdx + 1);
    } else {
      onComplete(nextStars, SHAPES.length, nextStars);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <GameProgress currentStep={shapeIdx + 1} totalSteps={SHAPES.length} stars={stars} />

      <div className="clay-card p-6 sm:p-8 bg-gradient-to-br from-purple-50 to-fuchsia-50 border-4 border-purple-200">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4 bg-white/90 p-4 rounded-2xl border-2 border-purple-200">
          <div>
            <span className="text-xs font-extrabold uppercase text-purple-600">
              {getShapeLabel(currentShape)}
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-800">
              {t.drawing.instruction}
            </h3>
          </div>
          <button
            onClick={() => speakText(t.drawing.instruction, language)}
            className="clay-btn bg-purple-500 hover:bg-purple-600 text-white px-4 py-2.5"
          >
            <Volume2 className="w-5 h-5" />
            <span>{t.listenBtn}</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 mb-4">
          <span className="font-bold text-slate-700">{t.drawing.pickColor}</span>
          {BRUSH_COLORS.map((color) => (
            <button
              key={color}
              onClick={() => {
                playFeedbackTone("click");
                setBrushColor(color);
              }}
              style={{ backgroundColor: color }}
              className={`w-11 h-11 rounded-full border-4 transition-transform cursor-pointer ${
                brushColor === color ? "border-slate-900 scale-115 shadow-md" : "border-white"
              }`}
            />
          ))}
        </div>

        <div className="bg-white rounded-3xl border-4 border-purple-300 shadow-inner overflow-hidden mx-auto max-w-lg touch-none">
          <canvas
            ref={canvasRef}
            width={460}
            height={320}
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
            onTouchStart={startDrawing}
            onTouchMove={draw}
            onTouchEnd={stopDrawing}
            className="w-full h-auto cursor-crosshair block"
          />
        </div>

        <div className="flex items-center justify-center gap-4 mt-6">
          <button
            onClick={() => {
              playFeedbackTone("click");
              drawDottedTemplate();
            }}
            className="clay-btn bg-slate-200 hover:bg-slate-300 text-slate-800 px-6 py-3.5 text-lg"
          >
            <Eraser className="w-5 h-5" />
            <span>{t.clearBtn}</span>
          </button>

          <button
            onClick={handleFinishShape}
            className="clay-btn bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-3.5 text-lg"
          >
            <CheckCircle className="w-6 h-6" />
            <span>{t.drawing.finishShapeBtn}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
