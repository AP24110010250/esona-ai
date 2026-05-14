import React, { useState } from "react";

const TalkToRecord = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [mediaRecorder, setMediaRecorder] = useState(null);
  const [audioBlob, setAudioBlob] = useState(null);
  const [message, setMessage] = useState("");

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      const chunks = [];

      recorder.ondataavailable = (e) => chunks.push(e.data);
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: "audio/webm" });
        setAudioBlob(blob);
        processAudio(blob);
      };

      recorder.start();
      setMediaRecorder(recorder);
      setIsRecording(true);
      setMessage("Recording... 🎤");
    } catch (err) {
      console.error("Error accessing microphone:", err);
      setMessage("Microphone access denied ❌");
    }
  };

  const stopRecording = () => {
    if (mediaRecorder) {
      mediaRecorder.stop();
      setIsRecording(false);
      setMessage("Recording stopped ✅");
    }
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const blob = new Blob([file], { type: file.type });
      setAudioBlob(blob);
      processAudio(blob);
      setMessage(`File "${file.name}" uploaded ✅`);
    }
  };

  const processAudio = async (blob) => {
    setMessage("Processing audio... ⏳");
    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64Audio = reader.result.split(",")[1];
      console.log("Audio ready to send:", base64Audio);
      setTimeout(() => {
        setMessage("✅ Audio processed successfully!");
      }, 2000);
    };
    reader.readAsDataURL(blob);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>🎧 Talk to Record</h2>
      {!isRecording ? (
        <button style={styles.button} onClick={startRecording}>
          🎤 Start Recording
        </button>
      ) : (
        <button style={styles.buttonStop} onClick={stopRecording}>
          ⏹️ Stop Recording
        </button>
      )}
      <p style={{ marginTop: "1rem" }}>or</p>
      <input
        type="file"
        accept="audio/*"
        onChange={handleFileUpload}
        style={{ marginTop: "0.5rem" }}
      />
      <p style={styles.message}>{message}</p>
      {audioBlob && (
        <audio
          controls
          src={URL.createObjectURL(audioBlob)}
          style={{ marginTop: "1rem" }}
        />
      )}
    </div>
  );
};

const styles = {
  container: {
    textAlign: "center",
    padding: "2rem",
    fontFamily: "sans-serif",
  },
  title: {
    fontSize: "1.5rem",
    fontWeight: "bold",
  },
  button: {
    backgroundColor: "#4CAF50",
    color: "white",
    padding: "10px 20px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "1rem",
  },
  buttonStop: {
    backgroundColor: "#E53935",
    color: "white",
    padding: "10px 20px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "1rem",
  },
  message: {
    marginTop: "1rem",
    color: "#333",
  },
};

export default TalkToRecord;
