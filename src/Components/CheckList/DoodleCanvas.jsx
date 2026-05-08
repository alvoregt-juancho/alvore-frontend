import React, { useRef, useState, useEffect } from "react";

const DoodleCanvas = ({ imageUrl, onSave }) => {
  const canvasRef = useRef(null);
  const imgRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState("#ff0000");
  const [hasDrawn, setHasDrawn] = useState(false);
  const [ctx, setCtx] = useState(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    setCtx(context);
  }, []);

  const startDrawing = (e) => {
    setIsDrawing(true);
    const { offsetX, offsetY } = e.nativeEvent;
    ctx.beginPath();
    ctx.moveTo(offsetX, offsetY);
  };

  const draw = (e) => {
    if (!isDrawing) return;
    const { offsetX, offsetY } = e.nativeEvent;
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.lineTo(offsetX, offsetY);
    ctx.stroke();

    if (!hasDrawn) setHasDrawn(true);
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    ctx.closePath();
  };

  const handleSave = () => {
    const canvas = canvasRef.current;
    const imageData = canvas.toDataURL("image/png");
    console.log("✅ Saved base64 image:", imageData);
    onSave(imageData);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawImage();
    setHasDrawn(false);
  };

  const drawImage = () => {
    const canvas = canvasRef.current;
    const image = imgRef.current;
    canvas.width = image.offsetWidth;
    canvas.height = image.offsetHeight;
    const context = canvas.getContext("2d");
    context.drawImage(image, 0, 0, image.offsetWidth, image.offsetHeight);
  };

  return (
    <div className="mb-3">
      <div className="mb-2">
        🎨 <strong>Select Color:</strong>
        <input
          type="color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
          className="ms-2"
        />
        <button className="btn btn-sm btn-danger ms-3" onClick={clearCanvas}>
          🧹 Clear
        </button>
        <button
          className="btn btn-sm btn-success ms-2"
          onClick={handleSave}
          disabled={!hasDrawn}
        >
          💾 Save Drawing
        </button>
      </div>

      <div className="position-relative" style={{ border: "1px solid #ccc" }}>
        <img
          ref={imgRef}
          src={imageUrl}
          crossOrigin="anonymous" 
          alt="Doodle"
          className="img-fluid w-100"
          onLoad={drawImage}
        />
        <canvas
          ref={canvasRef}
          className="position-absolute"
          style={{ top: 0, left: 0, zIndex: 5, pointerEvents: "auto" }}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
        />
      </div>
    </div>
  );
};

export default DoodleCanvas;
