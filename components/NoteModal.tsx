"use client";

import { useState } from "react";
import dynamic from "next/dynamic";

const CKEditor = dynamic(
    async () => {
        const { CKEditor } = await import("@ckeditor/ckeditor5-react");
        const CustomEditor = (await import("@/components/CustomEditor")).default;
        return (props: any) => <CKEditor {...props} editor={CustomEditor} />;
    },
    { ssr: false }
);

interface NoteModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (note: { title: string; content: string }) => void;
}

export default function NoteModal({ isOpen, onClose, onSave }: NoteModalProps) {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");

    if (!isOpen) return null;

    const handleSave = () => {
        if (!title || !content) {
            alert("Please provide both title and content.");
            return;
        }
        onSave({ title, content });
        setTitle("");
        setContent("");
        onClose();
    };

    return (
        <div style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
        }}>
            <div style={{
                backgroundColor: "white",
                padding: "30px",
                borderRadius: "12px",
                width: "90%",
                maxWidth: "900px",
                maxHeight: "90vh",
                overflowY: "auto",
                boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
            }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
                    <h2 style={{ margin: 0 }}>Create New Note</h2>
                    <button
                        onClick={onClose}
                        style={{
                            background: "none",
                            border: "none",
                            fontSize: "24px",
                            cursor: "pointer",
                            color: "#666"
                        }}
                    >
                        &times;
                    </button>
                </div>

                <div style={{ marginBottom: "20px" }}>
                    <label style={{ display: "block", marginBottom: "8px", fontWeight: "bold" }}>Title</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Enter note title..."
                        style={{
                            width: "100%",
                            padding: "12px",
                            borderRadius: "6px",
                            border: "1px solid #ddd",
                            fontSize: "16px",
                            boxSizing: "border-box"
                        }}
                    />
                </div>

                <div style={{ marginBottom: "20px" }}>
                    <label style={{ display: "block", marginBottom: "8px", fontWeight: "bold" }}>Content</label>
                    <div style={{ border: "1px solid #ddd", borderRadius: "6px", overflow: "hidden" }}>
                        <CKEditor
                            data=""
                            onChange={(event: any, editor: any) => {
                                setContent(editor.getData());
                            }}
                        />
                    </div>
                </div>

                <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
                    <button
                        onClick={onClose}
                        style={{
                            padding: "10px 20px",
                            borderRadius: "6px",
                            border: "1px solid #ddd",
                            backgroundColor: "white",
                            cursor: "pointer"
                        }}
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSave}
                        style={{
                            padding: "10px 20px",
                            borderRadius: "6px",
                            border: "none",
                            backgroundColor: "#007bff",
                            color: "white",
                            fontWeight: "bold",
                            cursor: "pointer"
                        }}
                    >
                        Save Note
                    </button>
                </div>
            </div>
        </div>
    );
}
