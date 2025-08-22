import { NextResponse } from "next/server";
import { getSubjectById, updateSubject, deleteSubject } from "@/app/repository/subjectRepository";

// ✅ Get by Id
export async function GET(_: Request, { params }: { params: { id: string } }) {
  try {
    const subject = await getSubjectById(Number(params.id));
    if (!subject) {
      return NextResponse.json({ message: "Subject not found" }, { status: 404 });
    }
    return NextResponse.json(subject);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

// ✅ Update
export async function PUT(req: Request, { params }: { params: { id: string } }) {
  try {
    const body = await req.json();
    await updateSubject(Number(params.id), body);
    return NextResponse.json({ message: "Subject updated successfully" });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

// ✅ Delete
export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  try {
    await deleteSubject(Number(params.id));
    return NextResponse.json({ message: "Subject deleted successfully" });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
