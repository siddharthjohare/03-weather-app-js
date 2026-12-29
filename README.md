# 🌦️ Weather Insight App (Vanilla JavaScript)

A real-time weather app built with **HTML5**, **CSS3**, and **Vanilla JavaScript (ES6+)**. It uses `async/await` and the **Fetch API** to retrieve current weather details from the `wttr.in` REST API and update the DOM dynamically.

---

## 🚀 Live Demo
👉 **[View Live Weather App](https://03-weather-app-js.vercel.app/)**

---

## ✨ Features
- **City Search:** Fetch real-time weather data for any city using a clean search interface.
- **Live Weather Details:** Parses JSON responses from the `wttr.in` API to display current weather metrics.
- **Dynamic DOM Updates:** Updates the UI smoothly without reloading the page.
- **Error Handling:** Uses `try/catch` blocks to handle network failures and invalid city inputs gracefully.
- **Responsive UI:** Styled with a clean, dark-themed responsive layout.

---

## 🔄 How it Works
1. **Search Trigger:** Entering a city name and submitting calls an asynchronous JavaScript function.
2. **API Request:** `fetch()` with `async/await` requests JSON weather data from the `wttr.in` API endpoint inside a `try/catch` block.
3. **Render Data:** The returned JSON is parsed and injected directly into the DOM elements to display the latest weather.

---

## 📦 Tech Stack
- **Markup:** HTML5
- **Styling:** CSS3
- **Logic:** Vanilla JavaScript (ES6+, `async/await`, Fetch API, DOM Manipulation)
- **API:** `wttr.in` REST API

---

## 📂 Project Structure
```text
├── index.html   # Main markup, search input, and weather display layout
├── style.css    # Dark responsive theme and layout styling
└── script.js    # Async API fetch, error handling, and DOM updates
```

---

## 🖥️ Run Locally
```bash
git clone https://github.com/siddharthjohare/03-weather-app-js.git
cd 03-weather-app-js
```

---

## 🔧 Future Improvements
- Add a 3-day forecast view
- Save the last searched city in `localStorage`
- Add a screenshot or short demo GIF
