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


15. Music Provider Abstraction

Design the application around a provider-agnostic interface.

Each provider should implement capabilities such as:

Authentication (if required)
Search
Song metadata
Album metadata
Artist metadata
Playlist metadata
Recommendations
Artwork
Lyrics (if supported)
Playback URL retrieval (when authorized)
Download support (when authorized)
User library (if supported)

The app should detect provider capabilities at runtime so unsupported features are gracefully hidden or disabled.

16. API Normalization Layer

Different providers return different schemas.

Create a normalization layer that maps provider-specific responses into shared domain models.

Example models:

Song
Artist
Album
Playlist
Track
User
Recommendation
SearchResult
PlaybackSource

The UI should never consume raw provider responses directly.

17. Playback Lifecycle

Implement a complete playback lifecycle.

Support:

Preparing media
Buffering
Playing
Paused
Seeking
Finished
Error recovery
Stream refresh if URLs expire
Queue restoration after app restart

Maintain synchronization between the player state and application state.

18. Download Architecture

Separate downloading from playback.

The Download Manager should:

Queue downloads
Limit concurrent downloads
Retry failed downloads
Verify file integrity
Track storage usage
Detect duplicate downloads
Clean orphaned files
Support background downloading where the platform permits

Offline playback should always prefer verified local files before requesting remote playback.

19. Media Cache

Implement a multi-layer cache.

Cache:

Metadata
Album artwork
Search results
Recommendations
User profile
Recently played
Queue
Lyrics (if supported)

Use expiration policies and cache invalidation.

20. Analytics & Diagnostics

Create an internal analytics layer.

Track:

App launches
Search latency
Playback failures
Download failures
Provider response times
API errors
Cache hit rate
Player crashes

Analytics should be abstracted so providers can be swapped without changing application code.

21. Error Recovery

Implement graceful recovery.

Handle:

No internet
Provider unavailable
Authentication expired
Metadata unavailable
Playback unavailable
Download interrupted
Corrupt cache
SQLite errors
API rate limiting

Always show meaningful user-friendly error messages.

22. Security

Follow security best practices.

Requirements:

Never expose API keys
Store tokens securely
Refresh expired tokens
Certificate pinning where appropriate
Secure local storage
Encrypt sensitive local data
Validate backend responses
Sanitize user input
Protect against replay attacks where applicable
23. Accessibility

Support accessibility from the beginning.

Include:

Screen reader labels
Dynamic text sizes
Reduced motion
High contrast support
Keyboard navigation where supported
Proper touch target sizes
24. Testing Strategy

Implement multiple testing layers.

Include:

Unit tests
Integration tests
Component tests
End-to-end tests
API tests
Provider mock tests
Offline tests
Download tests
Playback tests

Mock providers should allow the app to run without connecting to real services.

25. CI/CD

Configure automated pipelines.

Include:

Linting
Type checking
Unit testing
Build verification
Dependency auditing
Automatic versioning
Release notes
Preview builds
Production builds
26. Configuration System

Create a centralized configuration layer.

Support:

Development
Staging
Production
Provider configuration
Feature flags
Logging levels
API endpoints
Build-time configuration
Runtime configuration
27. Logging

Implement structured logging.

Log:

Network requests
Playback events
Download events
Authentication events
Cache events
Database operations
Provider failures

Support different log levels:

Debug
Info
Warning
Error
28. Dependency Injection

Avoid directly instantiating services.

Inject:

Providers
API clients
Storage
Download manager
Player service
Cache
Analytics
Logger

This allows swapping implementations without modifying business logic.

29. Feature Flags

Build a feature flag system.

Allow enabling/disabling features such as:

Downloads
Lyrics
Recommendations
Experimental UI
New providers
Crossfade
Equalizer
Spatial audio

without requiring code changes.

30. Future Expansion

Design the architecture so future features require minimal changes.

Possible future additions include:

Podcasts
Audiobooks
Local device music
Radio stations
Chromecast
AirPlay
Wear OS
Apple Watch
Desktop clients
Web client
Multi-device synchronization
Shared playlists
Collaborative playlists
AI-generated playlists
Smart recommendations