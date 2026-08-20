const rules = [
  {
    category: "Roads & Infrastructure",
    department: "Municipal/Public Works Authority",
    priority: "High",
    confidence: 93,
    keywords: ["pothole", "road", "bridge", "streetlight", "infrastructure", "drainage"]
  },
  {
    category: "Water Supply",
    department: "Water Board",
    priority: "Medium",
    confidence: 91,
    keywords: ["water", "pipe", "leak", "supply", "tap"]
  },
  {
    category: "Electricity",
    department: "Electricity Board",
    priority: "High",
    confidence: 90,
    keywords: ["electricity", "power", "outage", "transformer", "voltage"]
  },
  {
    category: "Sanitation",
    department: "Municipal Sanitation",
    priority: "Medium",
    confidence: 94,
    keywords: ["garbage", "waste", "sewage", "sanitation", "cleaning"]
  },
  {
    category: "Healthcare",
    department: "Public Health Department",
    priority: "High",
    confidence: 88,
    keywords: ["hospital", "clinic", "medicine", "health", "ambulance"]
  },
  {
    category: "Education",
    department: "Education Department",
    priority: "Medium",
    confidence: 87,
    keywords: ["school", "teacher", "scholarship", "education", "classroom"]
  },
  {
    category: "Public Safety",
    department: "Public Safety Cell",
    priority: "High",
    confidence: 85,
    keywords: ["unsafe", "harassment", "threat", "violence", "danger"]
  },
  {
    category: "Crime/Incident",
    department: "Police Liaison Cell (Prototype Integration)",
    priority: "High",
    confidence: 84,
    keywords: ["crime", "theft", "assault", "cybercrime", "incident", "fraud"]
  }
];

function classifyComplaint(text = "") {
  const normalized = text.toLowerCase();
  let best = {
    category: "Other",
    department: "General Grievance Cell",
    priority: "Medium",
    confidence: 70,
    explanation: "No specific category keywords detected; routed to general grievance handling."
  };

  for (const rule of rules) {
    const hit = rule.keywords.some((keyword) => normalized.includes(keyword));
    if (hit && rule.confidence > best.confidence) {
      best = {
        category: rule.category,
        department: rule.department,
        priority: rule.priority,
        confidence: rule.confidence,
        explanation: `Detected keywords aligned to ${rule.category.toLowerCase()} concerns.`
      };
    }
  }

  return best;
}

module.exports = {
  classifyComplaint
};
