import sql from "mssql";
import { Subject } from "../models/Subject";

const config: sql.config = {
  user: "sa",
  password: "Cr1TvoWtagVRshb$",
  server: "198.38.81.174",
  database: "SashTech",
  options: {
    encrypt: false,
    trustServerCertificate: true,
  },
};

export async function getConnection() {
  try {
    const pool = await sql.connect(config);
    return pool;
  } catch (error) {
    console.error("DB Connection Failed: ", error);
    throw error;
  }
}

// ✅ Get All Subjects
export async function getAllSubjects(): Promise<Subject[]> {
  const pool = await getConnection();
  const result = await pool.request().query("SELECT * FROM Subject");
  return result.recordset;
}

// ✅ Get Subject by Id
export async function getSubjectById(id: number): Promise<Subject | null> {
  const pool = await getConnection();
  const result = await pool
    .request()
    .input("Id", sql.Int, id)
    .query("SELECT * FROM Subject WHERE Id = @Id");
  return result.recordset[0] || null;
}

// ✅ Create Subject
export async function createSubject(subject: Omit<Subject, "Id">): Promise<void> {
  const pool = await getConnection();
  await pool
    .request()
    .input("SubjectName", sql.NVarChar, subject.SubjectName)
    .input("ClassId", sql.Int, subject.ClassId)
    .input("SubjectCode", sql.NVarChar, subject.SubjectCode)
    .query(
      "INSERT INTO Subject (SubjectName, ClassId, SubjectCode) VALUES (@SubjectName, @ClassId, @SubjectCode)"
    );
}

// ✅ Update Subject
export async function updateSubject(id: number, subject: Omit<Subject, "Id">): Promise<void> {
  const pool = await getConnection();
  await pool
    .request()
    .input("Id", sql.Int, id)
    .input("SubjectName", sql.NVarChar, subject.SubjectName)
    .input("ClassId", sql.Int, subject.ClassId)
    .input("SubjectCode", sql.NVarChar, subject.SubjectCode)
    .query(
      "UPDATE Subject SET SubjectName=@SubjectName, ClassId=@ClassId, SubjectCode=@SubjectCode WHERE Id=@Id"
    );
}

// ✅ Delete Subject
export async function deleteSubject(id: number): Promise<void> {
  const pool = await getConnection();
  await pool
    .request()
    .input("Id", sql.Int, id)
    .query("DELETE FROM Subject WHERE Id=@Id");
}
