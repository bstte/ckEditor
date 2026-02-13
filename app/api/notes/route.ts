import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Note from "@/models/Note";

export async function GET() {
    try {
        console.log("GET /api/notes - Attempting database connection...");
        await connectDB();
        const notes = await Note.find({}).sort({ createdAt: -1 });
        return NextResponse.json(notes);
    } catch (error: any) {
        console.error("GET API Error at " + new Date().toISOString() + ":", error);
        return NextResponse.json({
            error: error.message,
            time: new Date().toISOString(),
            hint: "Check server console for logs"
        }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        console.log("POST /api/notes - Attempting database connection...");
        await connectDB();
        const { title, content } = await request.json();

        if (!title || !content) {
            return NextResponse.json({ error: "Title and content are required" }, { status: 400 });
        }

        const newNote = await Note.create({ title, content });
        console.log("POST /api/notes - Note created successfully:", newNote._id);
        return NextResponse.json(newNote, { status: 201 });
    } catch (error: any) {
        console.error("POST API Error at " + new Date().toISOString() + ":", error);
        return NextResponse.json({
            error: error.message,
            time: new Date().toISOString(),
            hint: "Check server console for logs"
        }, { status: 500 });
    }
}
