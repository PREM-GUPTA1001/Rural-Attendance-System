import mongoose, { Schema, Model, Document } from "mongoose";

export interface IStudent extends Document {
  studentId?: string;
  name: string;
  rollNumber: string;
  classId: string;
  className: string;
  section: string;
  facePhotoUrl?: string;
  faceEmbedding?: number[];
  guardianName?: string;
  guardianPhone?: string;
  status: "active" | "inactive";
  createdAt: Date;
  updatedAt: Date;
}

const StudentSchema = new Schema<IStudent>(
  {
    studentId: { type: String, index: true },
    name: { type: String, required: true },
    rollNumber: { type: String, required: true },
    classId: { type: String, required: true },
    className: { type: String, required: true },
    section: { type: String, required: true, default: "A" },
    facePhotoUrl: { type: String },
    faceEmbedding: { type: [Number], default: [] },
    guardianName: { type: String },
    guardianPhone: { type: String },
    status: { type: String, enum: ["active", "inactive"], default: "active" },
  },
  { timestamps: true }
);

StudentSchema.index({ classId: 1, rollNumber: 1 }, { unique: true });

const existingStudentModel = mongoose.models.Student;
if (
  existingStudentModel &&
  existingStudentModel.schema.path("classId")?.instance !== "String"
) {
  mongoose.deleteModel("Student");
}

export const Student: Model<IStudent> =
  mongoose.models.Student || mongoose.model<IStudent>("Student", StudentSchema);

export default Student;

