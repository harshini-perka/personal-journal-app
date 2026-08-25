# Personal Journal App

A web version of the Personal Journal App described in the Python Programming Lab project report.

## Project features

- Write journal entries in a text area.
- Automatically add the date and time to every saved entry.
- Validate empty entries before saving.
- View previously saved entries.
- Delete entries.
- Download an individual entry as a `.txt` file.
- Store entries in browser Local Storage so they remain available when the same browser is reopened.

## Technologies

- HTML
- CSS
- JavaScript
- Browser Local Storage

## Project structure

```text
Personal-Journal-App/
├── index.html
├── style.css
├── script.js
└── README.md
```

## How to run locally

Open `index.html` in a modern web browser.

## How to deploy

This project can be deployed directly from a GitHub repository using Vercel.

1. Upload the project files to a GitHub repository.
2. Sign in to Vercel using GitHub.
3. Import the GitHub repository.
4. Deploy the project.
5. Vercel will provide a public website URL.

## Note about storage

The original lab project uses Python Tkinter and saves entries to text files selected by the user. This web version uses browser Local Storage so it can work as a Vercel-hosted website. The Download as `.txt` feature provides a text-file copy of an individual entry.

## Original project

The project is based on the supplied Python Programming Lab project report titled "The Personal Journal App".
