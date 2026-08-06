# Notion React

A polished, Notion-inspired workspace app built with React, TypeScript, Vite, Express, and Tailwind CSS. It brings together documents, projects, meeting notes, tasks, a calendar, a company wiki, and an AI assistant in a single clean interface.

## What this app includes

- A modern workspace dashboard with quick access to key pages
- Notion-style documents and customizable pages
- Project tracking for planning and progress visibility
- Meeting notes and team collaboration views
- Task management and calendar organization
- A company wiki experience for departments and knowledge sharing
- An AI assistant for drafting content and helping with workspace tasks

## Tech stack

- React 19
- TypeScript
- Vite
- Express
- Tailwind CSS
- Motion
- Google Gemini AI

## Getting started

### Prerequisites

- Node.js 18 or newer
- npm

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a local environment file:
   ```bash
   cp .env.example .env.local
   ```
   If you want AI-generated responses, add your Gemini API key:
   ```env
   GEMINI_API_KEY=your_api_key_here
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

Open http://localhost:3000 in your browser.

## Available scripts

- `npm run dev` — start the app locally
- `npm run build` — build for production
- `npm run start` — run the production build
- `npm run preview` — preview the Vite app
- `npm run lint` — run TypeScript checks

## Project idea

This project is designed to feel like a lightweight, elegant alternative to traditional workspace tools, combining the organization of a knowledge base with the flexibility of a collaborative document system.
