/**
 * Patient API - Backend Implementation Template
 * This file demonstrates how to implement the /api/patient/{healthTwinId} endpoint
 * 
 * Choose the backend framework of your choice and adapt accordingly:
 * - Node.js/Express
 * - Python/Flask or Django
 * - Java/Spring Boot
 * - Go/Gin
 */

// ==========================================
// OPTION 1: Express.js with MongoDB
// ==========================================

/**
// Install: npm install express mongoose cors

import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://localhost:27017/healthtwin-db");

// Schema Definitions
const patientSchema = new mongoose.Schema({
  healthTwinId: { type: String, unique: true, required: true },
  name: String,
  age: Number,
  gender: String,
  bloodGroup: String,
  phoneNumber: String,
  address: String,
  email: String,
  createdAt: { type: Date, default: Date.now },
});

const prescriptionSchema = new mongoose.Schema({
  patientId: mongoose.Schema.Types.ObjectId,
  prescriptionImage: String,
  ocrText: String,
  doctorName: String,
  medicines: [String],
  date: Date,
  createdAt: { type: Date, default: Date.now },
});

const reportSchema = new mongoose.Schema({
  patientId: mongoose.Schema.Types.ObjectId,
  type: { type: String, enum: ["scan", "lab", "xray", "mri", "blood"] },
  name: String,
  fileUrl: String,
  description: String,
  uploadDate: Date,
  createdAt: { type: Date, default: Date.now },
});

const documentSchema = new mongoose.Schema({
  patientId: mongoose.Schema.Types.ObjectId,
  name: String,
  fileUrl: String,
  type: String,
  uploadDate: Date,
  createdAt: { type: Date, default: Date.now },
});

const Patient = mongoose.model("Patient", patientSchema);
const Prescription = mongoose.model("Prescription", prescriptionSchema);
const Report = mongoose.model("Report", reportSchema);
const Document = mongoose.model("Document", documentSchema);

// API Endpoint
app.get("/api/patient/:healthTwinId", async (req, res) => {
  try {
    const { healthTwinId } = req.params;

    const patient = await Patient.findOne({ healthTwinId });
    if (!patient) {
      return res.status(404).json({
        message: "No patient found with this HealthTwin ID",
      });
    }

    const prescriptions = await Prescription.find({ patientId: patient._id }).sort({ date: -1 });
    const reports = await Report.find({ patientId: patient._id }).sort({ uploadDate: -1 });
    const documents = await Document.find({ patientId: patient._id }).sort({ uploadDate: -1 });

    res.json({
      patient: {
        id: patient._id,
        healthTwinId: patient.healthTwinId,
        name: patient.name,
        age: patient.age,
        gender: patient.gender,
        bloodGroup: patient.bloodGroup,
        phoneNumber: patient.phoneNumber,
        address: patient.address,
        email: patient.email,
      },
      prescriptions: prescriptions.map((p) => ({
        id: p._id,
        prescriptionImage: p.prescriptionImage,
        ocrText: p.ocrText,
        doctorName: p.doctorName,
        date: p.date.toISOString(),
        medicines: p.medicines,
      })),
      reports: reports.map((r) => ({
        id: r._id,
        type: r.type,
        name: r.name,
        fileUrl: r.fileUrl,
        uploadDate: r.uploadDate.toISOString(),
        description: r.description,
      })),
      documents: documents.map((d) => ({
        id: d._id,
        name: d.name,
        fileUrl: d.fileUrl,
        type: d.type,
        uploadDate: d.uploadDate.toISOString(),
      })),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

app.listen(3000, () => console.log("Server running on port 3000"));
*/

// ==========================================
// OPTION 2: Python Flask
// ==========================================

/**
# Install: pip install flask pymongo python-dotenv requests

from flask import Flask, jsonify
from flask_cors import CORS
from pymongo import MongoClient
from bson.objectid import ObjectId
from datetime import datetime
import os

app = Flask(__name__)
CORS(app)

# MongoDB Connection
MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017")
client = MongoClient(MONGO_URI)
db = client["healthtwin-db"]

patients_collection = db["patients"]
prescriptions_collection = db["prescriptions"]
reports_collection = db["reports"]
documents_collection = db["documents"]

@app.route("/api/patient/<health_twin_id>", methods=["GET"])
def get_patient(health_twin_id):
    try:
        patient = patients_collection.find_one({"healthTwinId": health_twin_id})
        
        if not patient:
            return jsonify({"message": "No patient found with this HealthTwin ID"}), 404
        
        prescriptions = list(prescriptions_collection.find({"patientId": patient["_id"]}).sort("date", -1))
        reports = list(reports_collection.find({"patientId": patient["_id"]}).sort("uploadDate", -1))
        documents = list(documents_collection.find({"patientId": patient["_id"]}).sort("uploadDate", -1))
        
        return jsonify({
            "patient": {
                "id": str(patient["_id"]),
                "healthTwinId": patient["healthTwinId"],
                "name": patient.get("name"),
                "age": patient.get("age"),
                "gender": patient.get("gender"),
                "bloodGroup": patient.get("bloodGroup"),
                "phoneNumber": patient.get("phoneNumber"),
                "address": patient.get("address"),
                "email": patient.get("email"),
            },
            "prescriptions": [
                {
                    "id": str(p["_id"]),
                    "prescriptionImage": p.get("prescriptionImage"),
                    "ocrText": p.get("ocrText"),
                    "doctorName": p.get("doctorName"),
                    "date": p.get("date").isoformat() if p.get("date") else None,
                    "medicines": p.get("medicines", []),
                }
                for p in prescriptions
            ],
            "reports": [
                {
                    "id": str(r["_id"]),
                    "type": r.get("type"),
                    "name": r.get("name"),
                    "fileUrl": r.get("fileUrl"),
                    "uploadDate": r.get("uploadDate").isoformat() if r.get("uploadDate") else None,
                    "description": r.get("description"),
                }
                for r in reports
            ],
            "documents": [
                {
                    "id": str(d["_id"]),
                    "name": d.get("name"),
                    "fileUrl": d.get("fileUrl"),
                    "type": d.get("type"),
                    "uploadDate": d.get("uploadDate").isoformat() if d.get("uploadDate") else None,
                }
                for d in documents
            ],
        })
    except Exception as e:
        return jsonify({"message": str(e)}), 500

if __name__ == "__main__":
    app.run(debug=True, port=3000)
*/

// ==========================================
// OPTION 3: Supabase Integration
// ==========================================

/**
// Frontend: src/integrations/supabase/patientApi.ts

import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

export async function getPatientByHealthTwinId(healthTwinId: string) {
  try {
    // Fetch patient
    const { data: patient, error: patientError } = await supabase
      .from("patients")
      .select("*")
      .eq("healthTwinId", healthTwinId)
      .single();

    if (patientError) {
      if (patientError.code === "PGRST116") {
        return {
          error: "No patient found with this HealthTwin ID",
          status: 404,
        };
      }
      throw patientError;
    }

    // Fetch related data
    const [prescriptions, reports, documents] = await Promise.all([
      supabase
        .from("prescriptions")
        .select("*")
        .eq("patient_id", patient.id)
        .order("date", { ascending: false }),
      supabase
        .from("reports")
        .select("*")
        .eq("patient_id", patient.id)
        .order("uploadDate", { ascending: false }),
      supabase
        .from("documents")
        .select("*")
        .eq("patient_id", patient.id)
        .order("uploadDate", { ascending: false }),
    ]);

    return {
      patient: {
        id: patient.id,
        healthTwinId: patient.healthTwinId,
        name: patient.name,
        age: patient.age,
        gender: patient.gender,
        bloodGroup: patient.bloodGroup,
        phoneNumber: patient.phoneNumber,
        address: patient.address,
        email: patient.email,
      },
      prescriptions: prescriptions.data || [],
      reports: reports.data || [],
      documents: documents.data || [],
    };
  } catch (error) {
    throw error;
  }
}

// Usage in AdminSearch.tsx:
// const response = await getPatientByHealthTwinId(healthTwinId);
// if (response.error) return setError(response.error);
// setPatientData(response);
*/

// ==========================================
// MOCK DATA FOR TESTING
// ==========================================

export const mockPatientData = {
  patient: {
    id: "pat-001",
    healthTwinId: "HT-2026-001",
    name: "Rajesh Kumar",
    age: 45,
    gender: "Male",
    bloodGroup: "O+",
    phoneNumber: "+91-9876543210",
    address: "123 Medical Park, Delhi, India",
    email: "rajesh.kumar@email.com",
  },
  prescriptions: [
    {
      id: "presc-001",
      prescriptionImage: "https://via.placeholder.com/400x600?text=Prescription+1",
      ocrText:
        "1. Aspirin 500mg - Once daily after food\n2. Metformin 500mg - Twice daily before meals\n3. Vitamin D 1000IU - Once daily",
      doctorName: "Dr. Priya Sharma",
      date: "2024-03-20T10:00:00Z",
      medicines: [
        "Aspirin 500mg - Once daily",
        "Metformin 500mg - Twice daily",
        "Vitamin D 1000IU - Once daily",
      ],
    },
    {
      id: "presc-002",
      prescriptionImage: "https://via.placeholder.com/400x600?text=Prescription+2",
      ocrText: "Follow-up: Continue current medications",
      doctorName: "Dr. Amit Singh",
      date: "2024-02-10T14:30:00Z",
      medicines: ["Continue previous medications"],
    },
  ],
  reports: [
    {
      id: "report-001",
      type: "blood",
      name: "Complete Blood Count Test",
      fileUrl: "https://via.placeholder.com/800x600?text=Blood+Report",
      uploadDate: "2024-03-15T09:00:00Z",
      description: "CBC with normal findings",
    },
    {
      id: "report-002",
      type: "lab",
      name: "Lipid Profile Report",
      fileUrl: "https://via.placeholder.com/800x600?text=Lab+Report",
      uploadDate: "2024-03-10T11:00:00Z",
      description: "Lipid levels within normal ranges",
    },
    {
      id: "report-003",
      type: "xray",
      name: "Chest X-ray",
      fileUrl: "https://via.placeholder.com/800x600?text=X-Ray",
      uploadDate: "2024-02-28T10:00:00Z",
      description: "Healthy chest radiograph",
    },
  ],
  documents: [
    {
      id: "doc-001",
      name: "Medical History Document",
      fileUrl: "https://via.placeholder.com/800x600?text=Medical+History",
      type: "application/pdf",
      uploadDate: "2024-01-15T15:00:00Z",
    },
    {
      id: "doc-002",
      name: "Patient Medical Record",
      fileUrl: "https://via.placeholder.com/800x600?text=Medical+Record",
      type: "image/jpeg",
      uploadDate: "2024-01-10T12:00:00Z",
    },
  ],
};
