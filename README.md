# ❌⭕ Tic-Tac-Toe

## Live Preview:  *[https://your-username.github.io/tic-tac-toe](https://ramicoder.github.io/tictactoejs/)*

## 📖 Overview
A classic, browser-based Tic-Tac-Toe game built entirely with Vanilla JavaScript, HTML, and CSS. This project was developed with a strong focus on clean architecture, specifically utilizing **Factory Functions** and the **Module Pattern (IIFEs)** to keep the global scope clean and game logic encapsulated.

## ✨ Features
* **Playable Game Loop:** Fully functional logic with automatic win and draw detection.
* **Custom Player Names:** Input fields allow players to enter their names before starting the match.
* **Encapsulated State:** Game board array and scores are protected from global modification.
* **Dynamic DOM:** UI updates instantly based on game state, with buttons disabled appropriately at game over.

## 🧠 What I Learned
This project served as a deep dive into core JavaScript fundamentals and application architecture:
* **Scope & Encapsulation:** Keeping the global namespace clean by organizing variables and functions inside private scopes.
* **Factory Functions:** Dynamically generating player objects without relying on constructors or the `this` keyword.
* **Module Pattern (IIFEs):** Creating singleton objects for the `game` controller and `domLoader` to ensure only one instance exists at runtime.
* **Event-Driven Architecture:** Tying pure game logic to DOM events seamlessly without tightly coupling the UI to the data layer.

## 🛠️ Technologies Used
* **HTML5**
* **CSS3**
* **Vanilla JavaScript (ES6+)**

## 🚀 Getting Started
To get a local copy up and running, follow these simple steps.

### Prerequisites
A modern web browser (Chrome, Firefox, Safari, Edge, etc.)

### Installation
1. Clone the repo
```sh
git clone https://github.com/ramicoder/tictactoejs.git
```
2. Navigate into the directory
 ```
cd tic-tac-toe
```
3. Open index.html in your browser.
