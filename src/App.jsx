import React, { useState } from "react";

export default function App() {
  // Initial color set to the cyan shade in your screenshot
  const [color, setColor] = useState("#38fff2");

  const handleColorChange = (event) => {
    setColor(event.target.value);
  };

  return (
    <div style={styles.container}>
      {/* Title */}
      <h1 style={styles.title}>Color Picker</h1>

      {/* Large Color Display Box */}
      <div style={{ ...styles.colorBox, backgroundColor: color }}>
        <p style={styles.colorText}>Selected Color: {color}</p>
      </div>

      {/* Control Label & Native Color Input Picker */}
      <div style={styles.pickerContainer}>
        <label htmlFor="color-input" style={styles.label}>
          Select a Color:
        </label>
        <input
          id="color-input"
          type="color"
          value={color}
          onChange={handleColorChange}
          style={styles.input}
        />
      </div>
    </div>
  );
}

// Inline styling to match your screenshot layout precisely
const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "100vh",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#ffffff",
    margin: 0,
  },
  title: {
    fontSize: "3rem",
    fontWeight: "bold",
    marginBottom: "2rem",
    color: "#000000",
  },
  colorBox: {
    width: "320px",
    height: "320px",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    paddingTop: "15px",
    transition: "background-color 0.1s ease",
    boxSizing: "border-box",
  },
  colorText: {
    fontSize: "1.1rem",
    color: "#333333",
    margin: 0,
  },
  pickerContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    marginTop: "10px",
  },
  label: {
    fontSize: "1.1rem",
    color: "#444444",
    marginBottom: "8px",
  },
  input: {
    width: "60px",
    height: "30px",
    cursor: "pointer",
    border: "1px solid #999999",
    padding: 0,
    backgroundColor: "transparent",
  },
};