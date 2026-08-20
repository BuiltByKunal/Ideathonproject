const fs = require("fs");
const path = require("path");
const bcrypt = require("bcryptjs");
const { complaintId } = require("../utils/id");
const { classifyComplaint } = require("../utils/classifier");
const { computeEscalation } = require("../utils/escalation");

const dbPath = path.resolve(__dirname, "../../data/db.json");

const defaultSla = {
  firstEscalationHours: 48,
  higherAuthorityHours: 72,
  departmentEscalationHours: 96
};

function nowIso() {
  return new Date().toISOString();
}

function readDb() {
  if (!fs.existsSync(dbPath)) {
    fs.mkdirSync(path.dirname(dbPath), { recursive: true });
    fs.writeFileSync(
      dbPath,
      JSON.stringify(
        {
          users: [],
          complaints: [],
          departments: [],
          notifications: [],
          feedback: [],
          settings: { sla: defaultSla }
        },
        null,
        2
      )
    );
  }
  const raw = fs.readFileSync(dbPath, "utf-8");
  return JSON.parse(raw);
}

function writeDb(data) {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
}

async function ensureSeed() {
  const db = readDb();
  if (db.users.length > 0) return;

  const users = [
    { id: "u-admin-1", name: "Aarav Sharma", email: "admin@jansetu.demo", phone: "9000000001", role: "admin", state: "Delhi", district: "New Delhi", language: "en", password: "Admin@123" },
    { id: "u-auth-1", name: "Municipal Officer", email: "municipal@jansetu.demo", phone: "9000000002", role: "authority", state: "Delhi", district: "New Delhi", language: "en", department: "Municipal/Public Works Authority", password: "Authority@123" },
    { id: "u-auth-2", name: "Electricity Officer", email: "electricity@jansetu.demo", phone: "9000000003", role: "authority", state: "Delhi", district: "New Delhi", language: "en", department: "Electricity Board", password: "Authority@123" },
    { id: "u-auth-3", name: "Health Officer", email: "health@jansetu.demo", phone: "9000000004", role: "authority", state: "Delhi", district: "New Delhi", language: "en", department: "Public Health Department", password: "Authority@123" },
    { id: "u-cit-1", name: "Priya Verma", email: "priya@demo.in", phone: "9000000011", role: "citizen", state: "Delhi", district: "South Delhi", language: "en", password: "Citizen@123" },
    { id: "u-cit-2", name: "Rohan Gupta", email: "rohan@demo.in", phone: "9000000012", role: "citizen", state: "Delhi", district: "East Delhi", language: "hi", password: "Citizen@123" },
    { id: "u-cit-3", name: "Neha Singh", email: "neha@demo.in", phone: "9000000013", role: "citizen", state: "UP", district: "Noida", language: "en", password: "Citizen@123" },
    { id: "u-cit-4", name: "Imran Khan", email: "imran@demo.in", phone: "9000000014", role: "citizen", state: "Maharashtra", district: "Pune", language: "hi", password: "Citizen@123" },
    { id: "u-cit-5", name: "Sana Ali", email: "sana@demo.in", phone: "9000000015", role: "citizen", state: "Karnataka", district: "Bengaluru", language: "en", password: "Citizen@123" }
  ];

  const departments = [
    { id: "d-1", name: "Municipal/Public Works Authority", state: "Delhi", jurisdiction: "Urban", contact: "011-40000001", active: true },
    { id: "d-2", name: "Electricity Board", state: "Delhi", jurisdiction: "State", contact: "011-40000002", active: true },
    { id: "d-3", name: "Water Board", state: "Delhi", jurisdiction: "State", contact: "011-40000003", active: true },
    { id: "d-4", name: "Public Health Department", state: "Delhi", jurisdiction: "State", contact: "011-40000004", active: true },
    { id: "d-5", name: "Education Department", state: "Delhi", jurisdiction: "State", contact: "011-40000005", active: true },
    { id: "d-6", name: "Public Safety Cell", state: "Delhi", jurisdiction: "State", contact: "011-40000006", active: true }
  ];

  const hashedUsers = await Promise.all(
    users.map(async (u) => ({
      ...u,
      passwordHash: await bcrypt.hash(u.password, 10),
      password: undefined,
      createdAt: nowIso()
    }))
  );

  const categories = ["Roads & Infrastructure", "Water Supply", "Electricity", "Sanitation", "Healthcare", "Education", "Transport", "Government Services", "Public Safety", "Crime/Incident"];
  const statuses = ["submitted", "assigned", "in_review", "action_taken", "resolved", "pending"]; 

  const complaints = Array.from({ length: 20 }).map((_, idx) => {
    const citizen = hashedUsers[4 + (idx % 5)];
    const category = categories[idx % categories.length];
    const sampleText = `Demo complaint ${idx + 1} about ${category.toLowerCase()} issue in locality.`;
    const ai = classifyComplaint(sampleText);
    const createdAt = new Date(Date.now() - idx * 8 * 60 * 60 * 1000).toISOString();
    const status = statuses[idx % statuses.length];
    const id = complaintId(new Date(createdAt));
    const timeline = [
      { status: "Complaint Submitted", at: createdAt, note: "Complaint registered by citizen." },
      { status: "AI Classification Completed", at: createdAt, note: ai.explanation },
      { status: "Assigned to Department", at: new Date(new Date(createdAt).getTime() + 60 * 1000).toISOString(), note: `Assigned to ${ai.department}.` }
    ];

    if (status === "in_review" || status === "action_taken" || status === "resolved") {
      timeline.push({ status: "Authority Reviewing", at: new Date(new Date(createdAt).getTime() + 3 * 60 * 60 * 1000).toISOString(), note: "Authority has started review." });
    }
    if (status === "action_taken" || status === "resolved") {
      timeline.push({ status: "Action Taken", at: new Date(new Date(createdAt).getTime() + 10 * 60 * 60 * 1000).toISOString(), note: "On-ground action initiated." });
    }
    if (status === "resolved") {
      timeline.push({ status: "Resolved", at: new Date(new Date(createdAt).getTime() + 20 * 60 * 60 * 1000).toISOString(), note: "Marked resolved by authority." });
    }

    const escalation = computeEscalation(createdAt, status, defaultSla);

    return {
      id: `c-${idx + 1}`,
      complaintId: id,
      citizenId: citizen.id,
      title: `${category} issue reported`,
      description: sampleText,
      category,
      department: ai.department,
      location: {
        state: citizen.state,
        district: citizen.district,
        cityVillage: "Demo Ward",
        latitude: 28.6139 + idx * 0.001,
        longitude: 77.209 + idx * 0.001
      },
      priority: ai.priority,
      status,
      evidence: [],
      assignedAuthority: hashedUsers[1 + (idx % 3)].id,
      createdAt,
      updatedAt: createdAt,
      slaDeadline: new Date(new Date(createdAt).getTime() + defaultSla.firstEscalationHours * 60 * 60 * 1000).toISOString(),
      escalationLevel: escalation.level,
      timeline,
      sensitive: category === "Crime/Incident"
    };
  });

  const notifications = complaints.slice(0, 10).flatMap((c, idx) => [
    { id: `n-${idx}-1`, userId: c.citizenId, title: `Complaint ${c.complaintId} assigned`, message: `Complaint ${c.complaintId} has been assigned to ${c.department}.`, read: idx % 2 === 0, createdAt: c.createdAt },
    { id: `n-${idx}-2`, userId: c.assignedAuthority, title: `New assigned complaint`, message: `${c.complaintId} assigned to you for action.`, read: false, createdAt: c.createdAt }
  ]);

  const feedback = complaints
    .filter((c) => c.status === "resolved")
    .slice(0, 5)
    .map((c, i) => ({
      id: `f-${i + 1}`,
      complaintId: c.id,
      citizenId: c.citizenId,
      rating: 3 + (i % 3),
      resolutionStatus: i % 2 === 0 ? "Yes" : "Partially",
      comment: "Demo feedback submitted after resolution.",
      createdAt: nowIso()
    }));

  writeDb({
    users: hashedUsers,
    complaints,
    departments,
    notifications,
    feedback,
    settings: { sla: defaultSla }
  });
}

function sanitizeUser(user) {
  const { passwordHash, ...safe } = user;
  return safe;
}

function findUserByIdentity(identity) {
  const db = readDb();
  return db.users.find((u) => u.email === identity || u.phone === identity);
}

function findUserById(id) {
  return readDb().users.find((u) => u.id === id);
}

async function createUser(payload) {
  const db = readDb();
  const existing = db.users.find((u) => u.email === payload.email || u.phone === payload.phone);
  if (existing) {
    throw new Error("USER_EXISTS");
  }

  const user = {
    id: `u-${Date.now()}`,
    name: payload.name,
    email: payload.email,
    phone: payload.phone,
    passwordHash: await bcrypt.hash(payload.password, 10),
    role: payload.role || "citizen",
    state: payload.state,
    district: payload.district,
    language: payload.language || "en",
    department: payload.department || null,
    createdAt: nowIso()
  };

  db.users.push(user);
  writeDb(db);
  return sanitizeUser(user);
}

function listComplaints(filters = {}, user) {
  const db = readDb();
  let complaints = db.complaints;

  if (user.role === "citizen") {
    complaints = complaints.filter((c) => c.citizenId === user.id);
  }

  if (user.role === "authority") {
    complaints = complaints.filter((c) => c.department === user.department || c.assignedAuthority === user.id);
  }

  if (filters.status) complaints = complaints.filter((c) => c.status === filters.status);
  if (filters.category) complaints = complaints.filter((c) => c.category === filters.category);
  if (filters.priority) complaints = complaints.filter((c) => c.priority === filters.priority);
  if (filters.search) {
    const s = filters.search.toLowerCase();
    complaints = complaints.filter((c) => c.complaintId.toLowerCase().includes(s) || c.description.toLowerCase().includes(s));
  }

  return complaints.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

function addNotification(userId, title, message) {
  const db = readDb();
  db.notifications.unshift({
    id: `n-${Date.now()}-${Math.round(Math.random() * 999)}`,
    userId,
    title,
    message,
    read: false,
    createdAt: nowIso()
  });
  writeDb(db);
}

function createComplaint(payload, citizen) {
  const db = readDb();
  const settings = db.settings || { sla: defaultSla };
  const ai = classifyComplaint(payload.description);

  const now = nowIso();
  const comp = {
    id: `c-${Date.now()}`,
    complaintId: complaintId(new Date()),
    citizenId: citizen.id,
    title: payload.title || `${(payload.category || ai.category)} grievance`,
    description: payload.description,
    category: payload.category || ai.category,
    department: payload.department || ai.department,
    location: payload.location,
    priority: payload.priority || ai.priority,
    status: "submitted",
    evidence: payload.evidence || [],
    assignedAuthority: null,
    createdAt: now,
    updatedAt: now,
    slaDeadline: new Date(Date.now() + settings.sla.firstEscalationHours * 60 * 60 * 1000).toISOString(),
    escalationLevel: 0,
    timeline: [
      { status: "Complaint Submitted", at: now, note: "Complaint registered by citizen." },
      { status: "AI Classification Completed", at: now, note: ai.explanation },
      { status: "Assigned to Department", at: now, note: `Assigned to ${payload.department || ai.department}.` }
    ],
    sensitive: (payload.category || ai.category) === "Crime/Incident",
    aiSuggestion: ai
  };

  const authority = db.users.find((u) => u.role === "authority" && u.department === comp.department);
  if (authority) {
    comp.assignedAuthority = authority.id;
    addNotification(authority.id, "New assigned complaint", `${comp.complaintId} has been assigned to your department.`);
  }

  db.complaints.unshift(comp);
  writeDb(db);

  addNotification(citizen.id, `Complaint ${comp.complaintId} registered`, `Your complaint ${comp.complaintId} has been successfully registered.`);

  return comp;
}

function getComplaint(id, user) {
  const db = readDb();
  const complaint = db.complaints.find((c) => c.id === id || c.complaintId === id);
  if (!complaint) return null;

  if (user.role === "citizen" && complaint.citizenId !== user.id) return null;
  if (user.role === "authority" && !(complaint.department === user.department || complaint.assignedAuthority === user.id)) return null;
  return complaint;
}

function getComplaintPublicByComplaintId(complaintIdValue) {
  const db = readDb();
  const complaint = db.complaints.find((c) => c.complaintId === complaintIdValue);
  if (!complaint) return null;

  return {
    complaintId: complaint.complaintId,
    category: complaint.category,
    department: complaint.department,
    priority: complaint.priority,
    status: complaint.status,
    createdAt: complaint.createdAt,
    slaDeadline: complaint.slaDeadline,
    escalationLevel: complaint.escalationLevel,
    timeline: complaint.timeline
  };
}

function updateComplaint(id, updates, user) {
  const db = readDb();
  const idx = db.complaints.findIndex((c) => c.id === id || c.complaintId === id);
  if (idx === -1) return null;

  const complaint = db.complaints[idx];
  if (user.role === "citizen" && complaint.citizenId !== user.id) return null;
  if (user.role === "authority" && !(complaint.department === user.department || complaint.assignedAuthority === user.id)) return null;

  const allowed = ["status", "priority", "department", "category"];
  for (const key of allowed) {
    if (updates[key]) complaint[key] = updates[key];
  }

  if (updates.note) {
    complaint.timeline.push({
      status: updates.timelineStatus || "Update",
      at: nowIso(),
      note: updates.note
    });
  }

  complaint.updatedAt = nowIso();

  if (updates.status === "resolved") {
    complaint.timeline.push({ status: "Resolved", at: nowIso(), note: "Marked resolved by authority." });
  }

  db.complaints[idx] = complaint;
  writeDb(db);

  addNotification(complaint.citizenId, `Update on ${complaint.complaintId}`, `Your complaint ${complaint.complaintId} status is now ${complaint.status}.`);
  return complaint;
}

function escalateComplaint(id, byUserId) {
  const db = readDb();
  const comp = db.complaints.find((c) => c.id === id || c.complaintId === id);
  if (!comp) return null;

  comp.escalationLevel = Math.min(3, comp.escalationLevel + 1);
  comp.status = "escalated";
  comp.updatedAt = nowIso();
  comp.timeline.push({
    status: "Escalated",
    at: nowIso(),
    note: `Escalated by ${byUserId}. Current escalation level ${comp.escalationLevel}.`
  });

  writeDb(db);
  addNotification(comp.citizenId, `Complaint ${comp.complaintId} escalated`, `Your complaint has been escalated to the next authority level.`);

  return comp;
}

function applySlaEscalations() {
  const db = readDb();
  const sla = db.settings?.sla || defaultSla;
  let changed = 0;

  db.complaints = db.complaints.map((c) => {
    const esc = computeEscalation(c.createdAt, c.status, sla);
    if (esc.level > c.escalationLevel && c.status !== "resolved") {
      changed += 1;
      return {
        ...c,
        escalationLevel: esc.level,
        status: "escalated",
        updatedAt: nowIso(),
        timeline: [
          ...c.timeline,
          {
            status: "SLA Escalation",
            at: nowIso(),
            note: "Escalated automatically under JanSetu Prototype SLA due to delay."
          }
        ]
      };
    }
    return c;
  });

  if (changed > 0) writeDb(db);
  return changed;
}

function addFeedback(payload, user) {
  const db = readDb();
  const complaint = db.complaints.find((c) => c.id === payload.complaintId || c.complaintId === payload.complaintId);
  if (!complaint || complaint.citizenId !== user.id) return null;

  const feedback = {
    id: `f-${Date.now()}`,
    complaintId: complaint.id,
    citizenId: user.id,
    rating: payload.rating,
    resolutionStatus: payload.resolutionStatus,
    comment: payload.comment || "",
    createdAt: nowIso()
  };

  db.feedback.push(feedback);
  if (payload.resolutionStatus === "No") {
    complaint.status = "reopened";
    complaint.timeline.push({ status: "Reopened", at: nowIso(), note: "Citizen requested review after unresolved feedback." });
  }

  writeDb(db);
  return feedback;
}

function listNotifications(userId) {
  return readDb().notifications.filter((n) => n.userId === userId).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

function markNotificationRead(id, userId) {
  const db = readDb();
  const n = db.notifications.find((it) => it.id === id && it.userId === userId);
  if (!n) return null;
  n.read = true;
  writeDb(db);
  return n;
}

function getDepartments() {
  return readDb().departments;
}

function upsertDepartment(dep) {
  const db = readDb();
  const existing = db.departments.find((d) => d.id === dep.id);
  if (existing) {
    Object.assign(existing, dep);
  } else {
    db.departments.push({ ...dep, id: dep.id || `d-${Date.now()}` });
  }
  writeDb(db);
  return dep;
}

function getAdminAnalytics() {
  const db = readDb();
  const complaints = db.complaints;
  const total = complaints.length;
  const resolved = complaints.filter((c) => c.status === "resolved").length;
  const escalated = complaints.filter((c) => c.escalationLevel > 0 || c.status === "escalated").length;
  const active = complaints.filter((c) => c.status !== "resolved").length;

  const byDepartment = {};
  const byDistrict = {};
  const byCategory = {};
  const monthly = {};

  for (const c of complaints) {
    byDepartment[c.department] = (byDepartment[c.department] || 0) + 1;
    byDistrict[c.location?.district || "Unknown"] = (byDistrict[c.location?.district || "Unknown"] || 0) + 1;
    byCategory[c.category] = (byCategory[c.category] || 0) + 1;
    const key = c.createdAt.slice(0, 7);
    monthly[key] = (monthly[key] || 0) + 1;
  }

  return {
    totals: {
      total,
      active,
      resolved,
      escalated,
      resolutionRate: total ? Math.round((resolved / total) * 100) : 0,
      averageResponseHours: 18,
      averageResolutionHours: 62
    },
    departmentPerformance: Object.entries(byDepartment).map(([name, count]) => ({ name, performance: Math.max(70, 100 - Math.round((count / total) * 50)) })),
    districtVolume: Object.entries(byDistrict).map(([district, count]) => ({ district, count })),
    categoryVolume: Object.entries(byCategory).map(([category, count]) => ({ category, count })),
    monthlyTrends: Object.entries(monthly).map(([month, count]) => ({ month, count }))
  };
}

function getPublicTransparency() {
  const analytics = getAdminAnalytics();
  return {
    complaintsReceived: analytics.totals.total,
    complaintsResolved: analytics.totals.resolved,
    resolutionRate: analytics.totals.resolutionRate,
    averageResponseHours: analytics.totals.averageResponseHours,
    escalationRate: analytics.totals.total ? Math.round((analytics.totals.escalated / analytics.totals.total) * 100) : 0,
    departmentPerformance: analytics.departmentPerformance,
    districtVolume: analytics.districtVolume,
    categoryVolume: analytics.categoryVolume
  };
}

function listUsers() {
  return readDb().users.map(sanitizeUser);
}

function updateSlaSettings(sla) {
  const db = readDb();
  db.settings = db.settings || {};
  db.settings.sla = {
    firstEscalationHours: Number(sla.firstEscalationHours),
    higherAuthorityHours: Number(sla.higherAuthorityHours),
    departmentEscalationHours: Number(sla.departmentEscalationHours)
  };
  writeDb(db);
  return db.settings.sla;
}

function getSettings() {
  return readDb().settings || { sla: defaultSla };
}

module.exports = {
  ensureSeed,
  findUserByIdentity,
  findUserById,
  createUser,
  sanitizeUser,
  listComplaints,
  createComplaint,
  getComplaint,
  getComplaintPublicByComplaintId,
  updateComplaint,
  escalateComplaint,
  applySlaEscalations,
  addFeedback,
  listNotifications,
  markNotificationRead,
  getDepartments,
  upsertDepartment,
  getAdminAnalytics,
  getPublicTransparency,
  listUsers,
  updateSlaSettings,
  getSettings
};
