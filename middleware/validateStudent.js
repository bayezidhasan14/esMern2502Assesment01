const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateStudent(req, res, next) {
  const { name, email, age } = req.body;

  // 1. Name check: khali ba space-only hote parbe na
  if (typeof name !== 'string' || name.trim() === '') {
    return res.status(400).json({ error: 'Name is required.' });
  }

  // 2. Email check: proper format (e.g. name@domain.com) thakte hobe
  if (typeof email !== 'string' || !emailRegex.test(email.trim())) {
    return res.status(400).json({ error: 'A valid email is required.' });
  }

  // 3. Age check: float (21.5), string ("abc"), ba 0/negative hote parbe na
  const parsedAge = Number(age);
  if (
    age === undefined ||
    age === null ||
    typeof age === 'boolean' ||
    (typeof age === 'string' && age.trim() === '') ||
    !Number.isInteger(parsedAge) ||
    parsedAge <= 0
  ) {
    return res.status(400).json({ error: 'Age must be a positive whole number.' });
  }

  // Sob thik thakle porer step (controller)-e jao
  next();
}

module.exports = validateStudent;