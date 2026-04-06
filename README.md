# FinTrack – Finance Dashboard

A simple and interactive finance dashboard built using React. This application helps users track income, expenses, and spending patterns through a clean UI with charts and transaction management.

---

## 🚀 Features

* Dashboard overview with:

  * Total Balance
  * Total Income
  * Total Expenses
* Transactions table with:

  * Search functionality
  * Filter by type (Income / Expense)
* Category-wise spending visualization (Pie Chart)
* Role-based UI:

  * Viewer → read-only access
  * Admin → can add transactions (UI-based)
* Responsive design (works across screen sizes)
* Handles empty states gracefully

---

## 🛠️ Tech Stack

* React (Vite)
* JavaScript
* Recharts (for charts)
* CSS (basic styling)

---

## 📁 Folder Structure

src/
├── components/
│   ├── Header.jsx
│   ├── SummaryCards.jsx
│   ├── Transactions.jsx
│   ├── Charts.jsx
│   ├── Insights.jsx
│
├── data/
│   └── transactions.js
│
├── utils/
│   └── calculations.js
│
├── App.jsx

---

## ⚙️ Setup Instructions

1. Clone the repository:
   git clone https://github.com/prachita789/finance-dashboard.git

2. Navigate to the project folder:
   cd finance-dashboard

3. Install dependencies:
   npm install

4. Start the development server:
   npm run dev

---

## 🧠 Approach & Decisions

* Built as a single-page dashboard for simplicity and clarity
* Used mock data instead of backend APIs
* State managed using React's useState for simplicity
* Focused on clean UI and logical data flow rather than complexity

---

## 📊 Data Handling

* All calculations (balance, income, expense) are derived from transaction data
* Filters and search dynamically update the UI
* Charts are generated from processed data, not hardcoded values

---

## ⚠️ Assumptions

* No authentication system (role switching is simulated)
* Data is stored in-memory (no backend or persistence)
* Transactions are static unless modified in code

---

## ✨ Future Improvements

* Add local storage for data persistence
* Add edit/delete transaction functionality
* Improve UI styling and animations
* Add dark mode

---

## 📌 Conclusion

This project focuses on demonstrating frontend development skills including UI design, state management, and data handling using React.

---
