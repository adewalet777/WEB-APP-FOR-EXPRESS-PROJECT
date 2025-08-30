const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// Custom middleware to verify working hours
const workingHoursMiddleware = (req, res, next) => {
  const currentTime = new Date();
  const day = currentTime.getDay();
  const hour = currentTime.getHours();

  if (day >= 1 && day <= 5 && hour >= 9 && hour < 17) {
    next();
  } else {
    res.status(403).send('Service Unavailable: We are only available during working hours (Monday to Friday, 9am to 5pm).');
  }
};

// Apply middleware to all routes
app.use(workingHoursMiddleware);

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Set views directory
app.set('views', path.join(__dirname, 'views'));

// Route handlers
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'home.html'));
});

app.get('/services', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'services.html'));
});

app.get('/contact', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'contact.html'));
});

// Start server
app.listen(port, () => {
  console.log(`Server started on port ${port}`);
});