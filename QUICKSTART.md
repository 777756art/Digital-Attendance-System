# Quick Start Guide - DSAMS

## 🚀 Getting Started in 5 Minutes

### Step 1: Run Development Server
```bash
npm install
npm run dev
```
The application will open at `http://localhost:5173`

### Step 2: Explore the Dashboard
You'll see:
- Total student count (3 sample students)
- Today's attendance overview
- Quick action buttons
- Recent records

### Step 3: Add a New Student
1. Click **Students** in the sidebar (👥)
2. Click **Add Student** button
3. Fill in the form:
   - Name: e.g., "Sarah Williams"
   - Roll Number: e.g., "004"
   - Email: e.g., "sarah@example.com"
   - Class: e.g., "Class A"
4. Click **Save**

### Step 4: Mark Attendance
1. Click **Mark Attendance** in sidebar (✓)
2. Select today's date (or any date)
3. For each student, click one of:
   - **Present** (Green) ✅
   - **Absent** (Red) ❌
   - **Late** (Yellow) ⏱️
   - **Excused** (Blue) 📋
4. Watch statistics update in real-time

### Step 5: View Reports
1. Click **Reports** in sidebar (📋)
2. See attendance table with:
   - Each student's record
   - Present/Absent/Late/Excused counts
   - Attendance percentage
   - Color-coded status (green/yellow/red)
3. Click **Export CSV** to download data

### Step 6: Check Analytics
1. Click **Analytics** in sidebar (📈)
2. View:
   - Overall statistics
   - Class-wise attendance
   - Top absenters list
   - 7-day trend chart

---

## 📋 Common Tasks

### Mark Today's Attendance for All Students
1. Go to "Mark Attendance"
2. Date should show today
3. Click status for each student
4. Done! Stats update instantly

### Find a Specific Student
1. Go to any section showing students
2. Use the search box
3. Type name or roll number
4. Results filter in real-time

### Check Student Attendance Percentage
1. Go to "Reports"
2. Look for the "Attendance %" column
3. Green = Good (≥80%)
4. Yellow = Average (70-79%)
5. Red = Poor (<70%)

### Export Attendance Data
1. Go to "Reports"
2. Click green **Export CSV** button
3. File downloads automatically
4. Open in Excel/Sheets for analysis

### View Class Performance
1. Go to "Analytics"
2. Scroll to "Attendance by Class"
3. See which class has best/worst attendance
4. Check individual counts

---

## 🎨 Navigation Tips

### Sidebar Menu (Left Side)
- 📊 **Dashboard** - Overview and quick actions
- 👥 **Students** - Manage student list
- ✓ **Mark Attendance** - Record daily attendance
- 📋 **Reports** - View attendance reports
- 📈 **Analytics** - Detailed analysis and trends

### Top Bar (Top Right)
- **Menu Button** (≡) - Toggle sidebar visibility
- **User Greeting** - Shows "Administrator"

### Color Indicators
- 🟢 Green = Present or Good (≥80% attendance)
- 🔴 Red = Absent or Poor (<70% attendance)
- 🟡 Yellow = Late or Average (70-79%)
- 🔵 Blue = Excused or Information

---

## 💡 Pro Tips

### Tip 1: Collapse Sidebar for More Space
Click the menu icon (≡) to minimize sidebar when marking attendance

### Tip 2: Search While Marking Attendance
Use the search box to find specific students quickly

### Tip 3: Change Date While Marking
Select different dates to mark attendance for past/future dates

### Tip 4: Regular Exports
Export reports weekly to keep records safe

### Tip 5: Check Analytics Regularly
Review trends to identify students needing intervention

---

## 🔍 Understanding the Data

### Sample Data Included
- **John Doe** (Roll 001) - Class A
- **Jane Smith** (Roll 002) - Class A  
- **Mike Johnson** (Roll 003) - Class B

### Adding Your Data
1. Delete sample students (optional)
2. Add your own students with names, roll numbers, emails
3. Start marking attendance
4. Data will be available immediately

### Attendance Calculations
- **Attendance % = (Present + Late) / Total Classes**
- Example: If a student has 18 present and 1 late in 20 classes
  - Attendance % = (18 + 1) / 20 = 95%

---

## ⚙️ Settings & Controls

### Current Session
- Data stored in browser memory
- Persists while you're using the app
- Clears when page is refreshed

### No Configuration Needed
- Everything works out of the box
- No database setup required
- No login needed for demo

---

## 🐛 Troubleshooting

### Data Disappeared After Refresh
This is normal! Data is stored in the browser session.
- It clears when you refresh the page
- For production, use a database backend

### Search Not Working
- Make sure spelling is correct
- Try searching by different criteria (name vs roll number)
- Clear search box and try again

### Can't Export CSV
- Make sure you're on the Reports tab
- Click the green "Export CSV" button
- Check your Downloads folder

---

## 📱 Browser Compatibility

Works best on:
- ✅ Google Chrome
- ✅ Microsoft Edge
- ✅ Mozilla Firefox
- ✅ Safari

---

## 🎯 Next Steps

### After Learning Basics
1. **Mark full month of attendance** - Test with real data
2. **Generate reports** - Practice exporting and analyzing
3. **Check analytics** - Review trends and patterns
4. **Add more students** - Build complete class roster

### For Production Deployment
1. Add database backend (Firebase, MongoDB, etc.)
2. Implement user authentication
3. Add backup and recovery
4. Set up analytics tracking
5. Deploy to hosting platform

---

## 📞 Need Help?

### System Sections
- **Dashboard**: Start here for overview
- **Students**: Manage who to track
- **Mark Attendance**: Daily attendance recording
- **Reports**: Generate formal reports
- **Analytics**: Advanced analysis

### Check Documentation
- **README.md** - Full system documentation
- **FEATURES.md** - Detailed feature guide
- **This file** - Quick start guide

---

## ✅ Checklist: First Time Setup

- [ ] Run `npm install`
- [ ] Run `npm run dev`
- [ ] See dashboard appear
- [ ] Explore each section
- [ ] Add a new student
- [ ] Mark attendance for today
- [ ] Check reports
- [ ] View analytics
- [ ] Export CSV file
- [ ] Refresh page and add more data

---

**Ready to use?** Start by clicking "Mark Attendance" and recording today's attendance! 🎉

**Version:** 1.0.0  
**Status:** Ready to Use
