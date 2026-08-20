function computeEscalation(createdAt, status, slaConfig) {
  const now = Date.now();
  const ageHours = Math.floor((now - new Date(createdAt).getTime()) / (1000 * 60 * 60));
  if (status === "resolved") {
    return { level: 0, breached: false, ageHours };
  }

  if (ageHours >= slaConfig.departmentEscalationHours) {
    return { level: 3, breached: true, ageHours };
  }

  if (ageHours >= slaConfig.higherAuthorityHours) {
    return { level: 2, breached: true, ageHours };
  }

  if (ageHours >= slaConfig.firstEscalationHours) {
    return { level: 1, breached: true, ageHours };
  }

  return { level: 0, breached: false, ageHours };
}

function slaRemainingHours(createdAt, firstEscalationHours) {
  const elapsed = (Date.now() - new Date(createdAt).getTime()) / (1000 * 60 * 60);
  return Math.max(0, Math.round(firstEscalationHours - elapsed));
}

module.exports = {
  computeEscalation,
  slaRemainingHours
};
