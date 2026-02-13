import mongoose, { Schema, Document } from "mongoose";

export interface INote extends Document {
    title: string;
    content: string;
    createdAt: Date;
}

const NoteSchema: Schema = new Schema({
    title: { type: String, required: true },
    content: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
}, { collection: 'editor_notes' });

export default mongoose.models.Note || mongoose.model<INote>("Note", NoteSchema);
