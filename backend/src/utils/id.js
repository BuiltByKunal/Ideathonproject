function randomSegment(length = 7) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < length; i += 1) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

function complaintId(date = new Date()) {
  const year = date.getFullYear();
  return `JS-${year}-${randomSegment()}`;
}

module.exports = {
  complaintId
};
