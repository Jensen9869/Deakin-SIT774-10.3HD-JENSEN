const express = require('express');
const session = require('express-session');
const logger = require('morgan');
const path = require('path');
const bcrypt = require('bcrypt');
const { DatabaseSync } = require('node:sqlite');
const { error } = require('console');

// Initialize Express app
const app = express();
const PORT = 3000;

// Middleware for logging and parsing JSON
app.use(logger('dev'));
app.use(express.json());

// Session setup
app.use(session({
  secret: 'secret-key',
  resave: false,
  saveUninitialized: false
}));

// Serve public static files
app.use(express.static('public'));

// SQLite database (Node built-in)
const db = new DatabaseSync('app.db');

db.exec(`
  CREATE TABLE IF NOT EXISTS profile (
    id  INTEGER PRIMARY KEY AUTOINCREMENT,
    email text not null,
    password text not null,
    firstname text,
    lastname text,
    mobile text,
    birthdate text,
    address1 text,
    address2 text,
    city text,
    state text,
    postcode text,
    j1 text,
    cname1 text,
    sdate1 text,
    edate1 text,
    j2 text,
    cname2 text,
    sdate2 text,
    edate2 text,
    j3 text,
    cname3 text,
    sdate3 text,
    edate3 text,
    course1 text,
    ins1 text,
    fdate1 text,
    course2 text,
    ins2 text,
    fdate2 text,
    course3 text,
    ins3 text,
    fdate3 text
  )
  `);

db.exec(`
  CREATE TABLE IF NOT EXISTS job (
      id  INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      company TEXT NOT NULL,
      classification TEXT NOT NULL,
      workType TEXT NOT NULL,
      pay TEXT NOT NULL,
      payRange TEXT NOT NULL,
      location TEXT NOT NULL,
      lat REAL NOT NULL,
      lng REAL NOT NULL,
      rating REAL NOT NULL,
      listed TEXT NOT NULL,
      comments TEXT
  )
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS application (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    job_id INTEGER NOT NULL,
    applied_at TEXT DEFAULT (datetime('now', 'localtime')),
    status TEXT DEFAULT 'Send',
    FOREIGN KEY (user_id) REFERENCES profile(id),
    FOREIGN KEY (job_id) REFERENCES job(id),
    UNIQUE(user_id, job_id)
  )
  `);

app.get('/api/jobs', (req, res) => {
  const { classification, workType, payRange, date } = req.query;

  let query = "SELECT * FROM job WHERE 1=1";
  const params = [];

  if (classification && classification !== 'All') {
    query += " AND classification = ?";
    params.push(classification);
  }

  if (workType && workType !== 'allwork') {
    query += " AND workType = ?";
    params.push(workType);
  }

  if (payRange && payRange !== 'allpay') {
    query += " AND payRange = ?";
    params.push(payRange);
  }

  if (date && date !== 'alldate') {
    const dateMap = {
      'last7d': ['Today', '1 day ago', '2 days ago', '3 days ago', '4 days ago', '5 days ago', '6 days ago', 'Last week'],
      'last14d': ['Today', '1 day ago', '2 days ago', '3 days ago', '4 days ago', '5 days ago', '6 days ago', 'Last week', '10 days ago', '11 days ago', '12 days ago', '13 days ago', '14 days ago'],
      'last30d': ['Today', '1 day ago', '2 days ago', '3 days ago', '4 days ago', '5 days ago', '6 days ago', 'Last week', '10 days ago', '11 days ago', '12 days ago', '13 days ago', '14 days ago', '15 days ago', '16 days ago', '17 days ago', '18 days ago', '19 days ago', '20 days ago']
    };

    const allowedDates = dateMap[date];
    if (allowedDates) {
      const placeholders = allowedDates.map(() => '?').join(', ');
      query += ` AND listed IN (${placeholders})`;
      params.push(...allowedDates);
    }
  }

  const jobs = db.prepare(query).all(...params);
  res.json(jobs);
})


// Authentication routes

app.post('/api/login', (req, res) => {
  const { email, password } = req.body;

  const user = db.prepare("SELECT * FROM profile WHERE email = ?").get(email);

  if (!user) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }

  const valid = bcrypt.compareSync(password, user.password);

  if (!valid) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }

  // Store session
  req.session.user = {
    id: user.id,
    email: user.email,
  };

  res.json({ message: 'Login successful' });
});

app.post('/api/logout', (req, res) => {
  req.session.destroy(() => {
    res.json({ message: 'Logged out' });
  });
});

// API Route to Register new user
app.post('/api/register', (req, res) => {
  const { email, password } = req.body;

  // Basic validation
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password required' });
  }

  // Check if user already exists
  const existingUser = db
    .prepare("SELECT * FROM profile WHERE email = ?")
    .get(email);

  if (existingUser) {
    return res.status(400).json({ error: 'Email already exists' });
  }

  // Hash password
  const passwordHash = bcrypt.hashSync(password, 10);

  // Insert new user (default role = member)
  db.prepare(`
    INSERT INTO profile (email, password)
    VALUES (?, ?)
  `).run(email, passwordHash);

  const newUser = db.prepare("SELECT * FROM profile WHERE email = ?").get(email);
  req.session.user = { id: newUser.id, email: newUser.email };

  res.json({ success: true, message: 'Registered successfully' });
});

app.get('/api/session', (req, res) => {
  if (req.session.user) {
    res.json({ loggedIn: true, email: req.session.user.email });
  } else {
    res.json({ loggedIn: false });
  }
});

app.get('/api/profile', (req, res) => {
  if (!req.session.user) {
    return res.status(401).json({ error: 'Not logged in' });
  }

  const user = db.prepare("SELECT * FROM profile WHERE id = ?").get(req.session.user.id);
  res.json({ success: true, user });
})

app.post('/api/updateProfile', (req, res) => {
  if (!req.session.user) {
    return res.status(401).json({ error: 'Not logged In' });
  }

  const { firstname, lastname, mobile, birthdate, address1, address2, city, state, postcode,
    j1, cname1, sdate1, edate1, j2, cname2, sdate2, edate2, j3, cname3, sdate3, edate3,
    course1, ins1, fdate1, course2, ins2, fdate2, course3, ins3, fdate3 } = req.body;

  db.prepare(`
        UPDATE profile SET
            firstname=?, lastname=?, mobile=?, birthdate=?,
            address1=?, address2=?, city=?, state=?, postcode=?,
            j1=?, cname1=?, sdate1=?, edate1=?,
            j2=?, cname2=?, sdate2=?, edate2=?,
            j3=?, cname3=?, sdate3=?, edate3=?,
            course1=?, ins1=?, fdate1=?,
            course2=?, ins2=?, fdate2=?,
            course3=?, ins3=?, fdate3=?
        WHERE id=?
    `).run(
    firstname, lastname, mobile, birthdate,
    address1, address2, city, state, postcode,
    j1, cname1, sdate1, edate1,
    j2, cname2, sdate2, edate2,
    j3, cname3, sdate3, edate3,
    course1, ins1, fdate1,
    course2, ins2, fdate2,
    course3, ins3, fdate3,
    req.session.user.id
  );

  res.json({ success: true, message: 'Profile updated successfully' });
})

app.get('/api/geocode', async (req, res) => {
  if (!req.session.user) return res.status(401).json({ error: 'No login' });

  const user = db.prepare("SELECT * FROM profile WHERE id = ?").get(req.session.user.id);
  if (!user || !user.address1 || !user.city) {
    return res.json({ success: false, message: 'No address found' });
  }

  const fullAdd = [user.address1, user.address2, user.city, user.state, user.postcode, 'Australia'].filter(Boolean).join(',');

  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(fullAdd)}`,
      { headers: { 'User-Agent': 'JobMapApp/1.0' } }
    );
    const data = await response.json();
    if (data.length > 0) {
      res.json({ success: true, lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) });
    } else {
      res.json({ success: false, message: 'Address not found' });
    }
  } catch (e) {
    res.status(500).json({ error: 'Geocode failed' });
  }
});

app.post('/api/apply', (req, res) => {
  if (!req.session.user){
    return res.status(401).json({error: 'Not logged in'});
  }

  const {job_id } =req.body;
  if (!job_id){
    return res.status(400).json({error: 'job_id required'});
  }

  try{
    db.prepare(`
      insert into application(user_id, job_id) values (?, ?)
      `).run(req.session.user.id, job_id);
      res.json({ success: true, message: 'Applied successfully'});
  }catch (e){
    if (e.message.includes('UNIQUE')){
      return res.status(400).json({error: 'Already apply'});
    }
    res.status(500).json({error: 'Apply Failed'});
  }
});

app.get('/api/application', (req, res) => {
  if (!req.session.user){
    return res.status(401).json({error: 'Not logged in'});
  }

  const apps = db.prepare(`
    select a.id, a.applied_at, a.status,
            j.title, j.company, j.location, j.pay
    from application a
    join job j on a.job_id = j.id
    where a.user_id = ?
    order by a.applied_at desc
    `).all(req.session.user.id);

  res.json({success: true, applications: apps});
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Not Found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log('Type Ctrl+C to stop the server');
});