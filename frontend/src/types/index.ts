export type UserRole = "citizen" | "authority" | "admin";

export type LanguageCode = "en" | "hi";

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  state: string;
  district: string;
  language: LanguageCode;
  department?: string | null;
  createdAt: string;
}

export interface TimelineEvent {
  status: string;
  at: string;
  note: string;
}

export interface Complaint {
  id: string;
  complaintId: string;
  citizenId: string;
  title: string;
  description: string;
  category: string;
  department: string;
  location: {
    state: string;
    district: string;
    cityVillage: string;
    latitude: number;
    longitude: number;
  };
  priority: "Low" | "Medium" | "High";
  status: string;
  evidence: string[];
  assignedAuthority: string | null;
  createdAt: string;
  updatedAt: string;
  slaDeadline: string;
  escalationLevel: number;
  timeline: TimelineEvent[];
  sensitive?: boolean;
}

export interface NotificationItem {
  id: string;
  userId: string;
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface FeedbackPayload {
  rating: number;
  resolutionStatus: "Yes" | "Partially" | "No";
  comment: string;
}

export interface AIClassification {
  category: string;
  department: string;
  priority: "Low" | "Medium" | "High";
  confidence: number;
  explanation: string;
}
