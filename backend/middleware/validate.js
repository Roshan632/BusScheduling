exports.validateBus = ({ busName, from, to, path }) => {
  if (!busName || busName.length < 3) {
    return "Bus name must be at least 3 characters";
  }
  if (!from?.placeName || !from?.time) {
    return "From place & time required";
  }
  if (!to?.placeName || !to?.time) {
    return "To place & time required";
  }
  if (!Array.isArray(path)) {
    return "Path must be an array";
  }
  return null;
};
