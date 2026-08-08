"use client";

import { useState } from "react";

export default function Home() {
  const [file, setFile] = useState(null);

  function handleFile(event) {
    const selectedFile = event.target.files?.[0];

    if (!selectedFile) return;

    if (selectedFile.type !== "application/pdf") {
      alert("Please choose a PDF file.");
      return;
    }

    setFile(selectedFile);
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        fontFamily: "Arial, sans-serif",
        background: "#f7f7f7",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "600px",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontSize: "42px",
            marginBottom: "10px",
          }}
        >
          SignSimple
        </h1>

        <p
          style={{
            fontSize: "20px",
            color: "#555",
            marginBottom: "32px",
          }}
        >
          Finish your PDF. That's it.
        </p>

        <label
          htmlFor="pdf-upload"
          style={{
            display: "inline-block",
            padding: "16px 28px",
            background: "#111",
            color: "#fff",
            borderRadius: "10px",
            cursor: "pointer",
            fontSize: "17px",
          }}
        >
          Upload PDF
        </label>

        <input
          id="pdf-upload"
          type="file"
          accept="application/pdf"
          onChange={handleFile}
          style={{ display: "none" }}
        />

        {file && (
          <div
            style={{
              marginTop: "30px",
              padding: "18px",
              background: "#fff",
              borderRadius: "10px",
              border: "1px solid #ddd",
            }}
          >
            <strong>PDF selected</strong>

            <p
              style={{
                marginTop: "8px",
                color: "#555",
              }}
            >
              {file.name}
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
