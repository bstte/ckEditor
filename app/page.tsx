"use client";

import { useState, useEffect } from "react";
import NoteModal from "@/components/NoteModal";

interface Note {
  _id: string;
  title: string;
  content: string;
  createdAt: string;
}

export default function NotesPage() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchNotes = async () => {
    try {
      const res = await fetch("/api/notes");
      const data = await res.json();
      if (Array.isArray(data)) {
        setNotes(data);
      }
    } catch (error) {
      console.error("Failed to fetch notes:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleSaveNote = async (newNote: { title: string; content: string }) => {
    try {
      const res = await fetch("/api/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newNote),
      });

      if (res.ok) {
        fetchNotes();
      } else {
        const errorData = await res.json();
        alert("Error saving note: " + (errorData.error || "Unknown error"));
      }
    } catch (error) {
      console.error("Failed to save note:", error);
      alert("Failed to save note. Please check your MongoDB connection.");
    }
  };

  return (
    <div style={{ maxWidth: "1000px", margin: "40px auto", padding: "0 20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "40px" }}>
        <h1 style={{ margin: 0, color: "#333" }}>My Digital Notes</h1>
        <button
          onClick={() => setIsModalOpen(true)}
          style={{
            padding: "12px 24px",
            backgroundColor: "#28a745",
            color: "white",
            border: "none",
            borderRadius: "6px",
            fontWeight: "bold",
            cursor: "pointer",
            fontSize: "16px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
          }}
        >
          + Create Note
        </button>
      </div>

      {loading ? (
        <p>Loading notes...</p>
      ) : notes.length === 0 ? (
        <div style={{ textAlign: "center", padding: "50px", border: "2px dashed #ddd", borderRadius: "12px" }}>
          <p style={{ color: "#888", fontSize: "18px" }}>No notes found. Create your first note!</p>
        </div>
      ) : (
        <div style={{ display: "grid", gap: "20px" }}>
          {notes.map((note) => (
            <div
              key={note._id}
              style={{
                padding: "20px",
                border: "1px solid #ddd",
                borderRadius: "12px",
                backgroundColor: "white",
                boxShadow: "0 2px 8px rgba(0,0,0,0.05)"
              }}
            >
              <h2 style={{ marginTop: 0, color: "#333" }}>{note.title}</h2>
              <div
                className="ck-content"
                dangerouslySetInnerHTML={{ __html: note.content }}
                style={{ color: "#555", lineHeight: "1.6" }}
              />
              <div style={{ marginTop: "15px", fontSize: "12px", color: "#aaa" }}>
                Created on: {new Date(note.createdAt).toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      )}

      <NoteModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveNote}
      />
    </div>
  );
}
