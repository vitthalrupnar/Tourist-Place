# 🏞️ Tourist Place (React Project)

This is a **Tourism Website** built using **React.js**, showcasing famous tourist places, beaches, hill stations, temples, and more from Maharashtra.  
The project also includes an **Admin Panel** where data is stored and managed using a local **JSON API** powered by `json-server`.

---

## 🚀 Features

- 🌍 **Tourism Website**
  - Responsive Navbar with multiple categories
  - Pages: Home, Tourist Place, Beaches, Hill Stations, Temples, Gallery, About
  - Dynamic routing using React Router
  - Mobile-friendly design

- 🔐 **Admin Panel**
  - Admin Login page
  - Add, Edit, Delete tourism data
  - Data stored locally via JSON server

---

## 🛠️ Tech Stack

- **Frontend:** React.js, React Router, Bootstrap, CSS Modules  
- **Backend (Mock API):** JSON Server (`npx json-server`)  
- **Package Manager:** npm  
- **Version Control:** Git & GitHub  

---

## 📂 Project Structure

# For Admin Panel API (port 5000)
npx json-server --watch Backend/Admin.json --port=5000

# For Tourism Data API (port 3000)
npx json-server --watch Backend/Data.json --port=3000
