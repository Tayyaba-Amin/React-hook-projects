import { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import "./styles.css";

export default function QRCodeGenerator() {
  const [qrCode, setQrCode] = useState("");
  const [input, setInput] = useState("");
  function handleGenerateQrCode() {
    setQrCode(input);
    setInput("");
  }
  return (
    <div className="container">
      <h1>QR Code Generator</h1>

      <div className="input-group">
        <input
          type="text"
          placeholder="Enter your value..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button disabled={!input.trim()} onClick={handleGenerateQrCode}>
          Generate
        </button>
      </div>

      <div className="qr-code">
        <QRCodeCanvas value={qrCode} size={250} bgColor="#fff" />
      </div>
    </div>
  );
}
