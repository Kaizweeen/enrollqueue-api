// api.js - the EnrollQueue subject data and the rules around it.
// There is no server here on purpose. These are the functions your
// API routes would call, and they are what the tests check.

const SUBJECTS = [
  { code: 'ITS120P', title: 'Application Development', slots: 3 },
  { code: 'ITS121P', title: 'Information Assurance',   slots: 0 },
  { code: 'CS101',   title: 'Computer Programming 1',  slots: 12 },
];

// GET /api/subjects
function listSubjects() {
  return SUBJECTS;
}

// GET /api/subjects/:code   ->  the subject, or null if there is none
function findSubject(code) {
  if (typeof code !== 'string') return null;
  return SUBJECTS.find(s => s.code.toUpperCase() === code.toUpperCase()) || null;
}

// POST /api/subjects/:code/reserve
// Returns the status code your route should send, plus a message.
function reserveSlot(code) {
  const subject = findSubject(code);

  if (!subject) {
    return { status: 404, message: 'Subject not found' };
  }
  if (subject.slots === 0) {
    return { status: 409, message: 'No slots left' };
  }

  subject.slots = subject.slots - 1;
  return { status: 201, message: 'Slot reserved', slotsLeft: subject.slots };
}

module.exports = { listSubjects, findSubject, reserveSlot, SUBJECTS };
