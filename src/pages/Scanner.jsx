import React, { useState } from "react";
import "./Scanner.css";
import { analyzeFace } from "../services/aiDetector";
import Report from "./Report";
function Scanner() {

const [image, setImage] = useState(null);
const [reportData, setReportData] = useState(null);
const [scanning, setScanning] = useState(false);
const [showReport, setShowReport] = useState(false);
const [analysisStep, setAnalysisStep] = useState(0);
const [progress, setProgress] = useState(0);
const [status, setStatus] = useState("Initializing...");
const [imageFile, setImageFile] = useState(null);
 async function handleAnalyze() {

  if (!image) {
    alert("Please upload a face image first");
    return;
  }

  setScanning(true);
  setReportData(null);
  setShowReport(false);
setAnalysisStep(1);
setStatus("Loading Neural Network...");
setProgress(0);

const interval = setInterval(() => {
  setProgress((prev) => {
    if (prev >= 100) {
      clearInterval(interval);
      return 100;
    }
    return prev + 2;
  });
}, 80);
setStatus("Loading Neural Network...");

setTimeout(() => {
  setAnalysisStep(2);
  setStatus("Extracting Facial Features...");
}, 1000);

setTimeout(() => {
  setAnalysisStep(3);
  setStatus("Scanning AI Artifacts...");
}, 2000);

setTimeout(() => {
  setAnalysisStep(4);
  setStatus("Detecting Deepfake Patterns...");
}, 3000);

setTimeout(async () => {
  try {
    setStatus("Generating Final Report...");

    const response = await analyzeFace(imageFile);

    console.log("AI RESULT:", response);

    setScanning(false);
    setReportData(response);
    setShowReport(true);

  } catch (error) {
    console.error("Analysis Error:", error);
    setScanning(false);
    alert("Analysis failed. Check console.");
  }

}, 4000);
  }

if (showReport) {
 return (
 <Report
    data={reportData}
    onBack={() => setShowReport(false)}
/>
);
}

  return (
    <div className="scanner-container">

      <h1>AI Face Scanner</h1>

      <p>
        Upload a face image to detect if it is real or AI generated
      </p>

{scanning && (

<div className="analysis-box">

<h2>
AI ANALYSIS RUNNING
</h2>
<h3>{progress}%</h3>

<div className="progress-bar">
  <div
    className="progress-fill"
    style={{ width: `${progress}%` }}
  ></div>
</div>
<p className="status-text">
  {status}
</p>
<p className={analysisStep >= 1 ? "active-step" : ""}>
✓ Face Detection
</p>

<p className={analysisStep >= 2 ? "active-step" : ""}>
✓ Feature Extraction
</p>

<p className={analysisStep >= 3 ? "active-step" : ""}>
⟳ AI Pattern Analysis
</p>

<p className={analysisStep >= 4 ? "active-step" : ""}>
Generating Report...
</p>

</div>

)}
      <div className={scanning ? "scan-box scanning" : "scan-box"}>

        {image ? (
          <img src={image} alt="face" />
        ) : (
          <div className="empty-box">
            Upload your face image
          </div>
        )}

      </div>


      <label className="upload-btn">

        UPLOAD FACE IMAGE

        <input
          type="file"
          accept="image/*"
        onChange={(e) => {
  const file = e.target.files[0];

  setImageFile(file);
  setImage(URL.createObjectURL(file));
  setReportData(null);
  setAnalysisStep(0);
}}
        />

      </label>


      <button 
        className="analyze-btn"
        onClick={handleAnalyze}
      >
        ANALYZE FACE
      </button>


      

    </div>
  );
}

export default Scanner;