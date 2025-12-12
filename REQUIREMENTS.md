# Fleet Haul Transportation - Project Requirements & Documentation

## 📋 Project Overview

**Fleet Haul Transportation** is a modern, responsive truck dispatch service website built with React. The website showcases dispatch services, company information, contact details, and industry news for trucking and logistics businesses.

---

## 🎯 Purpose

This website serves as the online presence for Fleet Haul Transportation, a premium truck dispatch company that helps owner-operators and fleet managers with:
- Load booking and dispatch services
- Route optimization
- Compliance and documentation
- 24/7 support for drivers
- Fleet management solutions

---

## 🛠️ Technology Stack

### Frontend
- **React 19.2.0** - Modern JavaScript library for building user interfaces
- **React Router DOM 7.10.1** - Client-side routing for single-page application navigation
- **Tailwind CSS** - Utility-first CSS framework for responsive design
- **Vite 7.2.7** - Fast build tool and development server

### Backend
- **Node.js** - JavaScript runtime for server-side operations
- **Express.js 5.2.1** - Web server framework for API endpoints
- **Nodemailer 7.0.11** - Email sending functionality for contact form
- **CORS 2.8.5** - Cross-Origin Resource Sharing middleware
- **Dotenv 17.2.3** - Environment variable management

---

## 📁 Project Structure

```
kkkkkk/
├── src/                          # Source code directory
│   ├── components/               # Reusable React components
│   │   ├── Navbar.jsx           # Navigation bar with logo and menu (shrinks on scroll)
│   │   └── Footer.jsx           # Footer with company info and links
│   │
│   ├── pages/                   # Page components
│   │   ├── Home.jsx             # Landing page with hero, features, services, stats
│   │   ├── About.jsx            # Company story, mission, team, values
│   │   ├── Contact.jsx          # Contact form, info, social media, FAQ
│   │   └── News.jsx             # Industry news and newsletter signup
│   │
│   ├── assets/                  # Static assets (images, icons)
│   ├── App.jsx                  # Main application component with routing
│   ├── main.jsx                 # Application entry point
│   ├── App.css                  # Application-specific styles
│   └── index.css                # Global styles with Tailwind imports
│
├── public/                      # Public static files served directly
├── server.js                    # Express backend server for email API
├── .env                         # Environment variables (email credentials)
├── package.json                 # Project dependencies and scripts
├── vite.config.js              # Vite build configuration
├── tailwind.config.js          # Tailwind CSS configuration
├── postcss.config.js           # PostCSS configuration
├── eslint.config.js            # ESLint linting rules
└── index.html                  # HTML entry point
```

---

## 📄 File Descriptions

### **Navbar.jsx**
- Responsive navigation bar with company logo (thunder/lightning shield design)
- Desktop menu with Home, About, Contact, News links
- Mobile hamburger menu for small screens
- **Shrinks on scroll** - Logo and text reduce in size when user scrolls down
- Sticky positioning stays at top of page

### **Footer.jsx**
- Company name, tagline, and branding
- Quick links to all pages
- Contact information (email, phone, address)
- Social media links
- Copyright notice

### **Home.jsx**
- **Hero Section** - Main banner with call-to-action buttons
  - "Get Started" button - Smooth scrolls to Services section
  - "Learn More" button - Navigates to Contact page FAQ section
- **Features Grid** - Key service highlights with icons
- **Stats Section** - Company statistics (clients, drivers, loads, satisfaction)
- **Services Section** - Detailed service offerings with hover effects
- **Call-to-Action** - Final conversion section

### **About.jsx**
- Company story and background
- Mission & Values cards with hover effects (shadow, scale, gradient)
- Team member profiles with photos
- Company statistics and achievements
- Fully responsive grid layouts

### **Contact.jsx**
- **Contact Form** - Name, email, phone, message fields
  - Submits to backend API (server.js)
  - Falls back to mailto if server unavailable
- **Contact Information**
  - Phone: +1 (401) 285-0131
  - Email: Tdispatch93@gmail.com
  - Office address and hours
- **Social Media Icons** - Facebook, Gmail, LinkedIn, WhatsApp with brand colors
- **FAQ Section** - Common questions with expandable answers

### **News.jsx**
- Industry news articles grid
- Newsletter signup form
- Resources and updates section
- Responsive card layouts with hover effects

### **server.js** (Backend)
- Express.js server running on port 3001
- **POST /api/contact** - Endpoint to receive contact form submissions
- Validates required fields (name, email, message)
- Uses Nodemailer to send emails via Gmail SMTP
- HTML email template with gradient styling
- Sets replyTo as user's email for easy responses
- CORS enabled for frontend communication

### **.env** (Environment Variables)
```
MAIL_USER=Tdispatch93@gmail.com
MAIL_PASS=your-app-password-here
```
- Stores sensitive email credentials
- Requires Gmail App Password (not regular password)

### **package.json**
- Lists all project dependencies
- Defines npm scripts:
  - `npm run dev` - Start Vite development server (frontend)
  - `npm run server` - Start Express backend server
  - `npm run build` - Build production bundle
  - `npm run preview` - Preview production build

---

## 🚀 Installation & Setup

### Prerequisites
- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Gmail account** for email functionality

### Step 1: Install Dependencies
```powershell
cd d:\abdullah\kkkkkk
npm install
```

This installs all required packages:
- React, React Router
- Vite, Tailwind CSS
- Express, Nodemailer, CORS, Dotenv
- ESLint, PostCSS

### Step 2: Configure Email (Required for Contact Form)

1. **Enable 2-Step Verification** on your Google Account
   - Go to [Google Account Security](https://myaccount.google.com/security)
   - Enable "2-Step Verification"

2. **Generate App Password**
   - Go to Security > 2-Step Verification > App passwords
   - Select "Mail" and "Windows Computer"
   - Copy the 16-character password

3. **Update .env file**
   ```
   MAIL_USER=Tdispatch93@gmail.com
   MAIL_PASS=your-16-character-app-password
   ```

### Step 3: Run the Application

**Terminal 1 - Frontend Development Server:**
```powershell
npm run dev
```
- Opens at: http://localhost:5173
- Hot reload enabled (auto-refresh on code changes)

**Terminal 2 - Backend Email Server:**
```powershell
npm run server
```
- Runs at: http://localhost:3001
- Handles contact form submissions

---

## 🌐 Features

### Responsive Design
- **Mobile** (320px - 639px) - Optimized for phones
- **Tablet** (640px - 1023px) - Medium screens
- **Desktop** (1024px+) - Large screens
- Uses Tailwind breakpoints: `sm:`, `md:`, `lg:`, `xl:`

### Interactive Elements
- **Hover Effects** - Cards, buttons, images scale and show shadows
- **Smooth Scroll** - Navigation buttons scroll smoothly to sections
- **Shrinking Navbar** - Reduces size when scrolling down
- **Mobile Menu** - Animated hamburger menu for small screens
- **Form Validation** - Required field checking before submission

### Email Integration
- **Server-Side Sending** - Secure email via backend API
- **HTML Templates** - Styled email with gradient header
- **Fallback System** - Opens mailto if server unavailable
- **Reply-To** - User's email set for easy responses

### Branding
- **Logo** - Custom SVG with thunder/lightning bolt in shield
- **Colors** - Blue gradient (#1e3a8a → #3b82f6) with gold accents (#FFD700)
- **Typography** - Bold, modern fonts with responsive sizes
- **Icons** - Premium social media icons with brand colors

---

## 📞 Contact Information

- **Email:** Tdispatch93@gmail.com
- **Phone:** +1 (401) 285-0131
- **WhatsApp:** +1 (401) 285-0131
- **Office:** 123 Logistics Way, Suite 400, Chicago, IL 60601

---

## 🔧 Troubleshooting

### Frontend won't start
```powershell
# Delete node_modules and reinstall
Remove-Item -Recurse -Force node_modules
npm install
npm run dev
```

### Backend email not working
- Check .env file has correct Gmail App Password
- Verify 2-Step Verification is enabled on Google Account
- Check server.js is running on port 3001
- Look for error messages in terminal

### Port already in use
```powershell
# Frontend (port 5173)
netstat -ano | findstr :5173
taskkill /PID <process-id> /F

# Backend (port 3001)
netstat -ano | findstr :3001
taskkill /PID <process-id> /F
```

### Contact form not sending emails
1. Ensure backend server is running (`npm run server`)
2. Check browser console for error messages
3. Verify .env file exists and has correct credentials
4. Test with mailto fallback (will open email client)

---

## 📦 Production Build

```powershell
# Build optimized production bundle
npm run build

# Preview production build locally
npm run preview
```

Output files will be in `dist/` folder ready for deployment.

---

## 🎨 Customization

### Change Company Name
- Update all page files (Home, About, Contact, News, Navbar, Footer)
- Search for "Fleet Haul Transportation" and replace

### Change Colors
- Edit `tailwind.config.js` for theme colors
- Update logo gradients in `Navbar.jsx`
- Modify primary color references in components

### Change Contact Info
- Update `Contact.jsx` for phone, email, address
- Update `.env` for email credentials
- Update social media links

### Add New Pages
1. Create new component in `src/pages/`
2. Add route in `App.jsx`
3. Add navigation link in `Navbar.jsx` and `Footer.jsx`

---

## 📚 Learning Resources

- **React:** https://react.dev/
- **Vite:** https://vitejs.dev/
- **Tailwind CSS:** https://tailwindcss.com/
- **Express.js:** https://expressjs.com/
- **Nodemailer:** https://nodemailer.com/

---

## ✅ Checklist for New Users

- [ ] Install Node.js
- [ ] Clone/download project
- [ ] Run `npm install`
- [ ] Configure Gmail App Password in `.env`
- [ ] Start frontend: `npm run dev`
- [ ] Start backend: `npm run server`
- [ ] Open browser to http://localhost:5173
- [ ] Test contact form submission
- [ ] Customize company information
- [ ] Test responsive design on different screen sizes

---

## 🆘 Support

If you encounter issues:
1. Check this documentation thoroughly
2. Verify all installation steps completed
3. Check terminal for error messages
4. Ensure ports 5173 and 3001 are available
5. Verify Node.js version is 18 or higher

---

**Last Updated:** December 12, 2025
**Version:** 1.0.0
**License:** Private - Fleet Haul Transportation
