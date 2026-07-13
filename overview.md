# Music Player Project Specification

## Project Overview

You are building a production-quality React Native music player for iOS and Android.

I already have the complete UI designed in Stitch UI. Your job is to implement the application architecture, business logic, backend integration, state management, and playback functionality. Do not redesign the UI unless it is necessary for implementation.

The application should feel modern, smooth, and native, with background playback, offline downloads (where permitted by the music provider), and excellent performance.

---

# What Claude Code Should Build

## 1. Project Setup

Create a scalable monorepo with the following structure:

```text
music-player/

├── apps/
│   ├── mobile/
│   └── api/
│
├── packages/
│   ├── shared/
│   ├── types/
│   ├── ui/
│   └── providers/
│
├── docs/
└── README.md
```

Use:

* React Native (Expo or bare workflow if required)
* TypeScript
* Zustand
* React Query
* React Navigation
* react-native-track-player
* FastAPI
* PostgreSQL
* Redis (optional)
* SQLite for local storage

---

## 2. UI Integration

Use the Stitch UI exactly as provided.

Connect all screens to real application state.

Implement:

* Home
* Search
* Artist
* Album
* Playlist
* Player
* Queue
* Library
* Downloads
* Settings

---

## 3. Application Architecture

Separate the project into:

* Presentation
* Domain
* Data
* Services
* Providers
* Storage

Avoid tightly coupling UI to API logic.

---

## 4. Provider Architecture

Create a provider interface so additional music services can be added later without changing the application.

Example responsibilities include:

* Search
* Metadata retrieval
* Playback URL retrieval (where supported)
* Playlist retrieval
* Download support (when authorized)

The application should work with any provider implementing the interface.

---

## 5. Audio Engine

Implement:

* Background playback
* Queue
* Shuffle
* Repeat
* Gapless playback if supported
* Crossfade architecture
* Lock-screen controls
* Bluetooth controls
* Headphone controls
* CarPlay / Android Auto compatibility where supported

---

## 6. Downloads

Implement a download manager that supports providers which explicitly allow downloads.

Features:

* Pause
* Resume
* Retry
* Progress tracking
* Verification
* Delete
* Local indexing

Store downloads using a structured local file system.

---

## 7. Local Database

Use SQLite.

Store:

* Favorites
* Downloads
* Recent history
* Cached metadata
* Cached artwork
* Queue state
* User preferences

---

## 8. Search System

Create a unified search layer that:

* Accepts user input
* Queries configured providers
* Normalizes results
* Removes duplicates
* Sorts relevance
* Returns a common result model

---

## 9. Backend

Create a FastAPI backend with:

* Authentication
* Search proxy
* Metadata caching
* Playlist synchronization
* User profile
* Favorites synchronization
* Recommendation endpoints

Use PostgreSQL.

Design REST endpoints with clean documentation.

---

## 10. State Management

Organize stores into:

* Player Store
* Queue Store
* Library Store
* Download Store
* Search Store
* Settings Store
* Authentication Store

Avoid one massive global store.

---

## 11. Networking

Implement:

* Axios client
* Request retries
* Token refresh
* Offline support
* Local caching
* Error handling
* Pagination

---

## 12. Performance

Optimize for:

* Fast startup
* Lazy loading
* Virtualized lists
* Image caching
* Audio preloading
* Low memory usage
* Smooth animations

---

## 13. Code Quality

Use:

* Strict TypeScript
* ESLint
* Prettier
* Absolute imports
* Dependency injection where appropriate
* Reusable components
* Comprehensive comments where architecture is non-obvious

---

## 14. Documentation

Produce:

* README
* Architecture diagrams
* API documentation
* Folder documentation
* Environment variable guide
* Deployment guide
* Development guide

---

## What I Will Provide

I will provide:

* Stitch UI export
* Design assets
* Icons
* Fonts
* Logos
* Environment variables
* API keys and secrets for any authorized music providers
* Backend deployment
* App Store and Google Play developer accounts
* Apple certificates
* Android signing keys
* Domain names
* Hosting
* Database credentials

I will also configure any third-party services required by the project, including creating developer accounts and obtaining API credentials.

---

## Expectations

Generate production-quality code.

Keep modules loosely coupled.

Design the system so new authorized music providers can be added with minimal changes.

Do not hardcode secrets.

Use environment variables for configuration.

Provide meaningful commit messages and document major architectural decisions as the project evolves.

Treat this as a long-term maintainable application rather than a prototype.
