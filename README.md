# 📝 To-Do List Web App

A clean and minimal To-Do List application built using **HTML, CSS, and JavaScript**.  
This app allows users to manage daily tasks with a simple and elegant interface.

---

## 🚀 Features

- ➕ Add new tasks
- ✅ Mark tasks as completed
- ❌ Remove tasks (both active and completed)
- 📊 Live task count (Total / Pending / Completed)
- 💾 Persistent storage using `localStorage`
- 🔄 Reset all tasks
- 📱 Responsive design (works on mobile & desktop)

---

## 🧠 How It Works

- Tasks are stored in two arrays:
  - `taskArray` → Active tasks
  - `finishedArray` → Completed tasks

- Data is saved in the browser using:
  ```js
  localStorage
