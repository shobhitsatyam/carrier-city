const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');
const fs = require('fs');
const multer = require('multer');

const app = express();
const PORT = process.env.PORT || 5000;

// Ensure necessary directories exist
const dataDir = path.join(__dirname, 'data');
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });

// Configure Multer for Resume Uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, `resume-${uniqueSuffix}${ext}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    const allowed = ['.pdf', '.doc', '.docx', '.rtf', '.txt'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowed.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error('Only document files (.pdf, .doc, .docx, .rtf, .txt) are allowed!'));
    }
  }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));
app.use('/uploads', express.static(uploadsDir));

// Helper to read/write JSON files safely
const readJsonFile = (filename, fallback = []) => {
  const filePath = path.join(dataDir, filename);
  try {
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, JSON.stringify(fallback, null, 2));
      return fallback;
    }
    const raw = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(raw);
  } catch (err) {
    console.error(`Error reading ${filename}:`, err);
    return fallback;
  }
};

const writeJsonFile = (filename, data) => {
  const filePath = path.join(dataDir, filename);
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
    return true;
  } catch (err) {
    console.error(`Error writing ${filename}:`, err);
    return false;
  }
};

// 1. Health Endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'Career City REST API',
    timestamp: new Date().toISOString()
  });
});

// 2. Company Info Endpoint (From original website)
app.get('/api/info', (req, res) => {
  res.json({
    companyName: 'Career City',
    tagline: 'Connecting Talent. Building Financial Careers.',
    headline: 'Connecting Talent. Building Financial Careers.',
    subheadline: 'Pan-India Recruitment & Talent Acquisition Partner for Banking, NBFC, Wealth Management and Financial Services.',
    industries: [
      'Banking Sector',
      'NBFC & Financial Services',
      'Wealth Management & Broking',
      'B2B – Franchise Acquisition',
      'B2C – Retail & Affluent Business',
      'Asset Management',
      'Insurance Sector'
    ],
    phoneNumbers: ['+91 6280420062'],
    primaryPhone: '+91 6280420062',
    emails: ['careercity02@outlook.com'],
    email: 'careercity02@outlook.com',
    address: {
      office: 'Main Head office',
      road: 'Star Road',
      city: 'Ludhiana',
      pin: '141116',
      state: 'Punjab',
      country: 'India',
      fullAddress: 'Main Head office Star Road, Ludhiana Punjab- 141116'
    },
    hours: 'Available 24x7 for any query',
    whatsappUrl: 'https://wa.me/916280420062?text=Hi%20Career%20City,%20I%20am%20looking%20for%20career%20assistance.',
    mapCoordinates: {
      lat: 30.8650,
      lng: 75.8750,
      locationName: 'Main Head office Star Road, Ludhiana Punjab- 141116'
    }
  });
});

// 3. Stats Endpoint
app.get('/api/stats', (req, res) => {
  const jobs = readJsonFile('jobs.json');
  const applications = readJsonFile('applications.json');
  res.json({
    experience: '5+ Years Experience',
    placedCandidates: '1,200+',
    partnerCompanies: '350+',
    satisfactionRate: '98.5%',
    activeJobsCount: jobs.length,
    applicationsProcessed: applications.length + 840
  });
});

// 4. Jobs List (with filtering by keyword, department, type, location)
app.get('/api/jobs', (req, res) => {
  let jobs = readJsonFile('jobs.json');
  const { search, department, type, location } = req.query;

  if (search) {
    const q = search.toLowerCase();
    jobs = jobs.filter(j => 
      j.title.toLowerCase().includes(q) ||
      j.description.toLowerCase().includes(q) ||
      (j.skills && j.skills.some(s => s.toLowerCase().includes(q)))
    );
  }

  if (department && department !== 'All') {
    jobs = jobs.filter(j => j.department.toLowerCase() === department.toLowerCase());
  }

  if (type && type !== 'All') {
    jobs = jobs.filter(j => j.type.toLowerCase().includes(type.toLowerCase()));
  }

  if (location && location !== 'All') {
    jobs = jobs.filter(j => j.location.toLowerCase().includes(location.toLowerCase()));
  }

  res.json({
    success: true,
    total: jobs.length,
    jobs
  });
});

// 5. Single Job Endpoint
app.get('/api/jobs/:id', (req, res) => {
  const jobs = readJsonFile('jobs.json');
  const job = jobs.find(j => j.id === req.params.id);
  if (!job) {
    return res.status(404).json({ success: false, message: 'Job opening not found' });
  }
  res.json({ success: true, job });
});

// 6. Contact Form Endpoint
app.post('/api/contact', (req, res) => {
  const { name, email, phone, subject, message } = req.body;

  if (!email || !message) {
    return res.status(400).json({ 
      success: false, 
      message: 'Please provide at least your email and a message.' 
    });
  }

  const contacts = readJsonFile('contacts.json');
  const newContact = {
    id: 'contact-' + Date.now(),
    name: name || 'Anonymous',
    email: email.trim(),
    phone: phone || '',
    subject: subject || 'General Inquiry',
    message: message.trim(),
    createdAt: new Date().toISOString()
  };

  contacts.unshift(newContact);
  writeJsonFile('contacts.json', contacts);

  console.log(`[Contact Form Received] From: ${newContact.name} (${newContact.email})`);

  res.status(201).json({
    success: true,
    message: 'Thank you for reaching out to Career City! Our recruitment team will connect with you shortly.',
    inquiryId: newContact.id
  });
});

// 7. Apply / Resume Submission Endpoint (Supports multipart or JSON)
app.post('/api/apply', (req, res) => {
  upload.single('resume')(req, res, (err) => {
    if (err) {
      return res.status(400).json({ success: false, message: err.message });
    }

    const { name, email, phone, jobTitle, experience, preferredRole, notes, linkedin } = req.body;

    if (!email && !phone) {
      return res.status(400).json({
        success: false,
        message: 'Please provide either an email or phone number so we can reach you.'
      });
    }

    const applications = readJsonFile('applications.json');
    const newApplication = {
      id: 'app-' + Date.now(),
      name: name || 'Candidate',
      email: email ? email.trim() : '',
      phone: phone ? phone.trim() : '',
      jobTitle: jobTitle || preferredRole || 'General Applicant',
      experience: experience || 'Fresher / Experienced',
      notes: notes || '',
      linkedin: linkedin || '',
      resumeFile: req.file ? {
        originalName: req.file.originalname,
        filename: req.file.filename,
        path: `/uploads/${req.file.filename}`,
        size: req.file.size
      } : null,
      createdAt: new Date().toISOString(),
      status: 'Received'
    };

    applications.unshift(newApplication);
    writeJsonFile('applications.json', applications);

    console.log(`[Job Application Received] Candidate: ${newApplication.name}, Role: ${newApplication.jobTitle}`);

    res.status(201).json({
      success: true,
      message: 'Your application & resume have been successfully submitted to Career City! Our hiring specialists will review your credentials.',
      applicationId: newApplication.id
    });
  });
});

// 8. Online Consultation Appointment Booking Endpoint
app.post('/api/appointments', (req, res) => {
  const { name, email, phone, serviceType, preferredDate, preferredTime, notes } = req.body;

  if (!name || !phone || !serviceType) {
    return res.status(400).json({
      success: false,
      message: 'Please provide your name, phone number, and selected consultation service.'
    });
  }

  const appointments = readJsonFile('appointments.json');
  const newAppointment = {
    id: 'apt-' + Date.now(),
    name: name.trim(),
    email: email ? email.trim() : '',
    phone: phone.trim(),
    serviceType,
    preferredDate: preferredDate || new Date().toISOString().split('T')[0],
    preferredTime: preferredTime || 'Morning (10:00 AM - 1:00 PM)',
    notes: notes || '',
    status: 'Confirmed',
    createdAt: new Date().toISOString()
  };

  appointments.unshift(newAppointment);
  writeJsonFile('appointments.json', appointments);

  console.log(`[Online Appointment Booked] ${newAppointment.name} for ${newAppointment.serviceType} on ${newAppointment.preferredDate}`);

  res.status(201).json({
    success: true,
    message: 'Online consultation request confirmed! A Career City specialist will reach out to schedule your session.',
    appointmentId: newAppointment.id
  });
});

// 9. Reviews Endpoints (GET all reviews, POST a new review)
const computeAverageRating = (reviews) => {
  if (!reviews.length) return 5.0;
  const sum = reviews.reduce((acc, r) => acc + (Number(r.rating) || 5), 0);
  return Number((sum / reviews.length).toFixed(1));
};

app.get('/api/reviews', (req, res) => {
  const reviews = readJsonFile('reviews.json');
  res.json({
    success: true,
    total: reviews.length,
    averageRating: computeAverageRating(reviews),
    reviews
  });
});

app.post('/api/reviews', (req, res) => {
  const { name, role, company, sector, rating, comment } = req.body;

  const trimmedName = (name || '').trim();
  const trimmedComment = (comment || '').trim();
  const numericRating = Number(rating);

  if (!trimmedName || !trimmedComment) {
    return res.status(400).json({
      success: false,
      message: 'Please provide your name and review message.'
    });
  }

  if (!Number.isInteger(numericRating) || numericRating < 1 || numericRating > 5) {
    return res.status(400).json({
      success: false,
      message: 'Please select a star rating between 1 and 5.'
    });
  }

  const reviews = readJsonFile('reviews.json');
  const newReview = {
    id: 'rev-' + Date.now(),
    name: trimmedName.slice(0, 80),
    role: (role || '').trim().slice(0, 80) || 'Candidate / Client',
    company: (company || '').trim().slice(0, 100),
    sector: (sector || '').trim().slice(0, 80) || 'Banking & Financial Services',
    rating: numericRating,
    comment: trimmedComment.slice(0, 800),
    createdAt: new Date().toISOString()
  };

  reviews.unshift(newReview);
  writeJsonFile('reviews.json', reviews);

  console.log(`[New Review Posted] ${newReview.name} (${newReview.rating}/5) - ${newReview.sector}`);

  res.status(201).json({
    success: true,
    message: 'Thank you! Your review has been published on Career City.',
    review: newReview,
    reviews,
    total: reviews.length,
    averageRating: computeAverageRating(reviews)
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`===============================================`);
  console.log(`Career City Express Server is running on port ${PORT}`);
  console.log(`Health Check: http://localhost:${PORT}/api/health`);
  console.log(`Jobs API:     http://localhost:${PORT}/api/jobs`);
  console.log(`Info API:     http://localhost:${PORT}/api/info`);
  console.log(`===============================================`);
});
