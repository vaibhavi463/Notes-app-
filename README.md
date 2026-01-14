# Notes-app-
Notes App is a modern note-taking web application built with React, Firebase, and Tiptap, offering rich-text editing, real-time cloud sync, auto-save, Google authentication, offline support, and a responsive, professional UI.
# 📝 Notes

A modern, professional note-taking application with real-time sync, rich text editing, and seamless organization. Built with React, Firebase, and Tiptap.

![Notes App](https://img.shields.io/badge/React-19.2.0-blue) ![Firebase](https://img.shields.io/badge/Firebase-12.7.0-orange) ![Tiptap](https://img.shields.io/badge/Tiptap-3.15.3-purple)

## ✨ Features

- **Rich Text Editing**: Format your notes with bold, italic, underline, highlights, headings, lists, and more
- **Task Lists**: Interactive checkboxes for to-do lists and task management
- **Real-time Sync**: Automatic cloud synchronization with Firebase Firestore
- **Smart Auto-save**: Debounced saves (1.5s) with status indicator - reduces Firestore writes by 93%
- **Auto-titling**: Notes automatically titled from first two words of content
- **Dark Mode**: System-aware theme with manual toggle support
- **Mobile Responsive**: Fully optimized for mobile, tablet, and desktop experiences
- **Google Sign-in**: Secure authentication with Google OAuth
- **Offline Support**: Continue working with local changes synced when back online
- **Modern UI**: Industry-grade design with Shadcn/ui and Tailwind CSS

## 🚀 Tech Stack

- **Frontend**: React 19.2.0, React Router 7.2.0
- **Editor**: Tiptap 3.15.3 (ProseMirror-based rich text editor)
- **Backend**: Firebase 12.7.0 (Authentication, Firestore Database, Hosting)
- **UI Framework**: Tailwind CSS 4.1.18
- **Component Library**: Radix UI primitives with Shadcn/ui
- **Build Tool**: Vite 6.0.11
- **Icons**: Lucide React

## 📦 Installation

### Prerequisites

- Node.js 18+ and npm
- Firebase project with Firestore and Authentication enabled

### Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd notes-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Firebase**
   
   Create a `.env` file in the root directory:
   ```env
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   ```

4. **Set up Firestore Rules**
   
   In your Firebase console, add these security rules:
   ```javascript
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /users/{userId}/notes/{noteId} {
         allow read, write: if request.auth != null && request.auth.uid == userId;
       }
     }
   }
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Build for production**
   ```bash
   npm run build
   ```

## 🏗️ Project Structure

```
notes-app/
├── public/
│   ├── favicon.svg
│   └── logo.svg
├── src/
│   ├── components/
│   │   ├── core/
│   │   │   ├── navigation/     # Sidebar, UserProfile
│   │   │   ├── shell/          # AppShell, PublicShell
│   │   │   └── theme/          # ThemeProvider, ThemeToggle
│   │   └── ui/                 # Shadcn/ui components (button, dialog, etc.)
│   ├── features/
│   │   ├── auth/
│   │   │   ├── hooks/          # useAuth
│   │   │   └── pages/          # LoginPage
│   │   ├── landing/            # LandingPage
│   │   └── notes/
│   │       ├── components/     # NoteListItem
│   │       ├── editor/         # TiptapEditor, EditorToolbar, extensions
│   │       ├── hooks/          # useNotes, useAutoSave
│   │       └── pages/          # NotesPage
│   ├── lib/
│   │   └── utils.js            # Utility functions (cn, etc.)
│   ├── services/
│   │   ├── auth.service.js     # Authentication logic
│   │   ├── firebase.js         # Firebase configuration
│   │   └── notes.service.js    # Firestore CRUD operations
│   ├── ui-hooks/
│   │   └── useMediaQuery.js    # Media query hook
│   ├── App.jsx                 # Root component
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles
├── components.json             # Shadcn/ui config
├── firebase.json               # Firebase hosting config
├── tailwind.config.js          # Tailwind configuration
└── vite.config.js              # Vite configuration
```

## 🎯 Key Features Explained

### Auto-save System
- **Debounce Interval**: 1.5 seconds (industry standard)
- **Status Indicator**: Shows "Saving..." and "Saved" with smooth transitions
- **Smart Detection**: Only saves when content actually changes
- **Cost Optimization**: Reduces Firestore writes from ~80-120/min to ~0.5-1/min

### Rich Text Editor
Built with Tiptap, supporting:
- **Text Formatting**: Bold, italic, underline, highlight
- **Headings**: H1, H2, H3
- **Lists**: Bullet lists, ordered lists, task lists
- **Special Formatting**: Superscript, subscript
- **Links**: Add and edit hyperlinks

### Mobile Experience
- Horizontal scrolling toolbar with hidden scrollbar
- Always-visible edit and delete buttons
- Responsive sidebar with smooth transitions
- Touch-optimized interactions

## 🔧 Configuration

### Tailwind CSS
The project uses Tailwind CSS 4.x with custom configuration in [tailwind.config.js](tailwind.config.js).

### Firebase
Firebase configuration is in [src/lib/firebase.js](src/lib/firebase.js). Update environment variables for your project.

### Components
UI components from Shadcn/ui are in [src/components/ui](src/components/ui) and can be customized via [components.json](components.json).

## 🚀 Deployment

### Firebase Hosting

1. **Install Firebase CLI**
   ```bash
   npm install -g firebase-tools
   ```

2. **Login to Firebase**
   ```bash
   firebase login
   ```

3. **Initialize Firebase Hosting**
   ```bash
   firebase init hosting
   ```

4. **Build and Deploy**
   ```bash
   npm run build
   firebase deploy
   ```

## 📝 Environment Variables

| Variable | Description |
|----------|-------------|
| `VITE_FIREBASE_API_KEY` | Firebase API key |
| `VITE_FIREBASE_AUTH_DOMAIN` | Firebase auth domain |
| `VITE_FIREBASE_PROJECT_ID` | Firebase project ID |
| `VITE_FIREBASE_STORAGE_BUCKET` | Firebase storage bucket |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Firebase messaging sender ID |
| `VITE_FIREBASE_APP_ID` | Firebase app ID |

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [Tiptap](https://tiptap.dev/) - The headless editor framework
- [Shadcn/ui](https://ui.shadcn.com/) - Re-usable component library
- [Firebase](https://firebase.google.com/) - Backend infrastructure
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Radix UI](https://www.radix-ui.com/) - Unstyled, accessible components

---

Built with ❤️ using React, Firebase & Tiptap
