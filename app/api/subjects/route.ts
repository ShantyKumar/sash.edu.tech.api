 import { NextResponse } from "next/server";
//  import { getAllSubjects ,createSubject} from "@/app/repository/subjectRepository";
import { getAllSubjects, createSubject } from "@/app/repository/subjectRepository";
 export async function GET() {
   try {
     const subjects = await getAllSubjects();
     return NextResponse.json(subjects);
   } catch (err: any) {
     return NextResponse.json({ error: err.message }, { status: 500 });
   }
 }
 export async function POST(req: Request) {
   try {
     const body = await req.json();
     await createSubject(body);
     return NextResponse.json({ message: "Subject created successfully" });
   } catch (err: any) {
     return NextResponse.json({ error: err.message }, { status: 500 });
   }
 }