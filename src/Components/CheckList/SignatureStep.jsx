// components/SignatureStep.js
import React from "react";
import { Button } from "react-bootstrap";
import SignatureCanvas from "react-signature-canvas";

const SignatureStep = ({ sigCanvasRef, onClear, onSubmit }) => {
  console.log("sigCanvasRef",sigCanvasRef);
  return (
    <div className="text-center">
      <h5>Signature Required</h5>
      <SignatureCanvas
        penColor="black"
        canvasProps={{ width: 500, height: 200, className: "signature-canvas border rounded" }}
        ref={sigCanvasRef}
      />
      <div className="mt-3 d-flex justify-content-center gap-3">
        <Button variant="secondary" onClick={onClear}>Clear</Button>
        <Button variant="success" onClick={onSubmit}>Submit Checklist</Button>
      </div>
    </div>
  );
};

export default SignatureStep;
