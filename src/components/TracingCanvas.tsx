import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { RotateCcw, Check } from 'lucide-react';
import { useSettings } from '../contexts/SettingsContext';
import { playCelebrationSound, playTryAgainSound } from '../utils/speech';

interface TracingCanvasProps {
  letter: string;
  onComplete?: () => void;
}

const TracingCanvas = ({ letter, onComplete }: TracingCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // Offscreen layers for validation
  const maskCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const maskPixelCountRef = useRef<number>(0);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasDrawn, setHasDrawn] = useState(false);
  const [feedback, setFeedback] = useState<null | { type: 'success' | 'error'; message: string }>(null);
  const { animationsEnabled, soundEnabled, highContrast, darkMode } = useSettings();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const scale = 2;
    canvas.width = canvas.offsetWidth * scale;
    canvas.height = canvas.offsetHeight * scale;
    ctx.scale(scale, scale);

    ctx.fillStyle = darkMode ? '#1f2937' : '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.font = 'bold 280px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = darkMode ? '#374151' : '#e5e7eb';
    ctx.fillText(letter, canvas.offsetWidth / 2, canvas.offsetHeight / 2);

    // Build offscreen mask canvas
    maskCanvasRef.current = document.createElement('canvas');
    drawCanvasRef.current = document.createElement('canvas');
    const maskCanvas = maskCanvasRef.current;
    const drawCanvas = drawCanvasRef.current;
    maskCanvas.width = canvas.width;
    maskCanvas.height = canvas.height;
    drawCanvas.width = canvas.width;
    drawCanvas.height = canvas.height;
    const mctx = maskCanvas.getContext('2d');
    const dctx = drawCanvas.getContext('2d');
    if (mctx && dctx) {
      mctx.scale(scale, scale);
      dctx.scale(scale, scale);
      // Render letter mask in solid color
      mctx.fillStyle = '#000000';
      mctx.fillRect(0, 0, maskCanvas.width, maskCanvas.height);
      mctx.globalCompositeOperation = 'destination-in';
      mctx.font = 'bold 280px Arial';
      mctx.textAlign = 'center';
      mctx.textBaseline = 'middle';
      mctx.fillStyle = '#ffffff';
      mctx.fillText(letter, canvas.offsetWidth / 2, canvas.offsetHeight / 2);
      mctx.globalCompositeOperation = 'source-over';

      // Count mask pixels
      const img = mctx.getImageData(0, 0, maskCanvas.width, maskCanvas.height).data;
      let maskCount = 0;
      for (let i = 0; i < img.length; i += 4) {
        // Destination-in left opaque where letter is present
        if (img[i + 3] > 0) maskCount++;
      }
      maskPixelCountRef.current = maskCount;

      // Prepare draw canvas (transparent)
      dctx.clearRect(0, 0, drawCanvas.width, drawCanvas.height);
    }
  }, [letter, darkMode]);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    setHasDrawn(true);
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
    const y = 'touches' in e ? e.touches[0].clientY - rect.top : e.clientY - rect.top;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const dctx = drawCanvasRef.current?.getContext('2d') ?? null;
    ctx.beginPath();
    ctx.moveTo(x, y);
    if (dctx) {
      dctx.beginPath();
      dctx.moveTo(x, y);
    }
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
    const y = 'touches' in e ? e.touches[0].clientY - rect.top : e.clientY - rect.top;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.strokeStyle = highContrast
      ? darkMode
        ? '#ffffff'
        : '#000000'
      : darkMode
      ? '#60a5fa'
      : '#3b82f6';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    ctx.lineTo(x, y);
    ctx.stroke();
    const dctx = drawCanvasRef.current?.getContext('2d') ?? null;
    if (dctx) {
      dctx.strokeStyle = '#000000';
      dctx.lineWidth = 8;
      dctx.lineCap = 'round';
      dctx.lineJoin = 'round';
      dctx.lineTo(x, y);
      dctx.stroke();
    }
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = darkMode ? '#1f2937' : '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.font = 'bold 280px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = darkMode ? '#374151' : '#e5e7eb';
    ctx.fillText(letter, canvas.offsetWidth / 2, canvas.offsetHeight / 2);
    // Clear draw layer
    if (drawCanvasRef.current) {
      const dctx = drawCanvasRef.current.getContext('2d');
      if (dctx) dctx.clearRect(0, 0, drawCanvasRef.current.width, drawCanvasRef.current.height);
    }
    setHasDrawn(false);
    setFeedback(null);
  };

  const evaluateTracing = () => {
    const maskCanvas = maskCanvasRef.current;
    const drawCanvas = drawCanvasRef.current;
    if (!maskCanvas || !drawCanvas) return false;
    const mctx = maskCanvas.getContext('2d');
    const dctx = drawCanvas.getContext('2d');
    if (!mctx || !dctx) return false;

    const maskData = mctx.getImageData(0, 0, maskCanvas.width, maskCanvas.height).data;
    const drawData = dctx.getImageData(0, 0, drawCanvas.width, drawCanvas.height).data;
    const maskCount = maskPixelCountRef.current || 1;
    let coveredMask = 0;
    let strokePixels = 0;
    let outsidePixels = 0;
    for (let i = 0; i < drawData.length; i += 4) {
      const drawn = drawData[i + 3] > 0;
      const inMask = maskData[i + 3] > 0;
      if (drawn) {
        strokePixels++;
        if (inMask) {
          coveredMask++;
        } else {
          outsidePixels++;
        }
      }
    }
    const coverage = coveredMask / maskCount; // fraction of letter area touched
    const precision = strokePixels ? coveredMask / strokePixels : 0; // fraction of stroke inside letter
    const outsideFrac = strokePixels ? outsidePixels / strokePixels : 1;

    // Goal: accept any tracing that mostly stays inside the letter
    // and covers a reasonable part of it, only reject
    //  - if most strokes are outside the letter, or
    //  - if only a tiny part of the letter was touched.
    if (strokePixels === 0) return false;

    // Too much drawing outside the letter outline -> reject
    if (outsideFrac > 0.2) return false; // more than 20% outside

    // Very tiny scribble inside the letter -> reject
    if (coverage < 0.05) return false; // at least ~5% of letter area touched

    // Otherwise accept, even if the line is a bit broken or wobbly.
    return true;
  };

  const [showReward, setShowReward] = useState(false);
  const handleComplete = () => {
    const ok = evaluateTracing();
    if (ok) {
      if (soundEnabled) playCelebrationSound();
      setFeedback({ type: 'success', message: 'Great tracing!'});
      // Fire a small confetti burst for positive feedback
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.4 },
      });
      if (onComplete) onComplete();
    } else {
      if (soundEnabled) playTryAgainSound();
      setFeedback({ type: 'error', message: 'Try to stay on the letter outline.'});
      setShowReward(false);
    }
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <motion.canvas
        ref={canvasRef}
        onMouseDown={startDrawing}
        onMouseMove={draw}
        onMouseUp={stopDrawing}
        onMouseLeave={stopDrawing}
        onTouchStart={startDrawing}
        onTouchMove={draw}
        onTouchEnd={stopDrawing}
        className={`touch-none rounded-2xl ${
          highContrast
            ? darkMode
              ? 'border-4 border-white'
              : 'border-4 border-black'
            : darkMode
            ? 'shadow-xl border-2 border-gray-600'
            : 'shadow-xl border-2 border-gray-200'
        }`}
        style={{
          width: '100%',
          maxWidth: '400px',
          height: '400px',
          cursor: 'crosshair',
        }}
        animate={feedback?.type === 'error' ? { x: [0, -8, 8, -6, 6, -4, 4, 0] } : {}}
        transition={{ duration: 0.6 }}
      />

      <div className="flex gap-4">
        <motion.button
          onClick={clearCanvas}
          className={`px-6 py-3 rounded-full font-bold ${
            highContrast
              ? darkMode
                ? 'bg-gray-700 text-white border-2 border-white'
                : 'bg-white text-black border-2 border-black'
              : darkMode
              ? 'bg-gray-700 hover:bg-gray-600 text-white'
              : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
          } flex items-center gap-2 shadow-lg transition-colors`}
          whileHover={animationsEnabled ? { scale: 1.05 } : {}}
          whileTap={animationsEnabled ? { scale: 0.95 } : {}}
        >
          <RotateCcw size={20} />
          Clear
        </motion.button>

        {hasDrawn && (
          <motion.button
            onClick={handleComplete}
            className={`px-6 py-3 rounded-full font-bold ${
              highContrast
                ? 'bg-green-700 text-white border-2 border-white'
                : darkMode
                ? 'bg-green-600 hover:bg-green-500 text-white'
                : 'bg-green-400 hover:bg-green-500 text-white'
            } flex items-center gap-2 shadow-lg transition-colors`}
            initial={animationsEnabled ? { scale: 0 } : {}}
            animate={{ scale: 1 }}
            whileHover={animationsEnabled ? { scale: 1.05 } : {}}
            whileTap={animationsEnabled ? { scale: 0.95 } : {}}
          >
            <Check size={20} />
            Check
          </motion.button>
        )}
      </div>

      {feedback && (
        <motion.div
          initial={animationsEnabled ? { opacity: 0, y: 10 } : {}}
          animate={{ opacity: 1, y: 0 }}
          className={`px-4 py-2 rounded-xl text-center font-semibold ${
            feedback.type === 'success'
              ? darkMode ? 'bg-green-900/50 text-green-300' : 'bg-green-100 text-green-700'
              : darkMode ? 'bg-red-900/50 text-red-300' : 'bg-red-100 text-red-700'
          }`}
        >
          {feedback.message}
        </motion.div>
      )}
    </div>
  );
};

export default TracingCanvas;
