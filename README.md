# Text to Speech Converter

A simple browser-based text-to-speech tool built with HTML, JavaScript, the Web Speech API, and Tailwind CSS.

## Preview

![Text to Speech Converter interface](screenshots/interface.png)

## Features

- Convert typed text into spoken audio
- Uses the browser's built-in speech synthesis
- Clears the input field automatically after starting speech
- Shows an alert when the text field is empty
- Responsive, centered interface

## Technologies Used

- HTML5
- CSS through Tailwind CSS
- JavaScript
- Web Speech API (`SpeechSynthesisUtterance`)

## Getting Started

### 1. Open the project

Clone or download the project, then open `index.html` in a modern web browser.

```bash
cd "Text to Speech"
start index.html
```

### 2. Run with a local server

Using a local server is recommended:

```bash
python -m http.server 5500
```

Then visit:

```text
http://127.0.0.1:5500
```

## Usage

1. Type or paste text into the input field.
2. Select **Speak**.
3. The browser reads the entered text aloud.
4. The input clears approximately one second after speech starts.

If the input field is empty, the app displays:

```text
Please enter some text to speech.
```

## Project Files

```text
Text to Speech/
├── index.html
├── script.js
├── screenshots/
│   └── interface.png
└── README.md
```

## Browser Support

The app works in modern browsers that support the Web Speech API, including recent versions of Chrome, Edge, Firefox, and Safari.

Available voices and speech behavior can vary by browser and operating system.
