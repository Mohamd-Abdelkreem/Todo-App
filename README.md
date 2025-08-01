# 📝 React Todo App

A modern, responsive todo application built with React, Vite, and Tailwind CSS. This app provides a clean and intuitive interface for managing your daily tasks with features like adding, editing, completing, and deleting todos. All data is persisted using browser's local storage.

![Todo App](https://img.shields.io/badge/React-19.1.0-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7.0.4-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1.11-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

## ✨ Features

- **➕ Add Tasks**: Create new todo items with a simple input form
- **✅ Mark Complete**: Toggle task completion status with visual feedback
- **✏️ Edit Tasks**: In-line editing of existing todo items
- **🗑️ Delete Tasks**: Remove unwanted tasks from your list
- **💾 Local Storage**: Automatic persistence of todos using browser storage
- **📱 Responsive Design**: Works seamlessly on desktop and mobile devices
- **🎨 Modern UI**: Clean, modern interface with Tailwind CSS styling
- **📜 Custom Scrollbar**: Stylized scrollbar for better user experience

## 🚀 Quick Start

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/react-todo-app.git
   cd react-todo-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to view the application

## 📦 Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build the app for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint to check code quality

## 🏗️ Project Structure

```
todo-app/
├── public/
│   └── todo.svg                 # Todo favicon
├── src/
│   ├── assets/                  # Image assets
│   │   ├── check-mark.png       # Save/confirm icon
│   │   ├── delete.png           # Delete task icon
│   │   ├── edit.png             # Edit task icon
│   │   ├── not_tick.png         # Uncompleted task icon
│   │   ├── tick.png             # Completed task icon
│   │   └── todo_icon.png        # Main app icon
│   ├── components/              # React components
│   │   ├── Todo.jsx             # Main todo container component
│   │   ├── TodoItem.jsx         # Individual todo item component
│   │   └── TodoList.jsx         # Todo list container component
│   ├── hooks/                   # Custom React hooks
│   │   └── useLocalStorage.js   # Hook for localStorage (placeholder)
│   ├── App.jsx                  # Root application component
│   ├── index.css                # Global styles and Tailwind imports
│   └── main.jsx                 # Application entry point
├── eslint.config.js             # ESLint configuration
├── index.html                   # HTML template
├── package.json                 # Project dependencies and scripts
├── postcss.config.js            # PostCSS configuration
├── tailwind.config.js           # Tailwind CSS configuration
└── vite.config.js               # Vite configuration
```

## 🧩 Component Architecture

### `Todo.jsx` - Main Container
- Manages overall todo state
- Handles localStorage operations
- Contains input form for adding new tasks
- Provides the main app layout and styling

### `TodoList.jsx` - List Container
- Renders the list of todo items
- Manages scroll behavior with custom scrollbar
- Handles task completion toggle functionality

### `TodoItem.jsx` - Individual Task
- Displays individual todo items
- Handles editing mode with inline form
- Manages delete and edit operations
- Shows completion status with visual indicators

## 🎨 Styling & Design

- **Framework**: Tailwind CSS 4.1.11
- **Theme**: Clean, modern design with rounded corners
- **Colors**: Blue accent colors with gray backgrounds
- **Responsive**: Mobile-first responsive design
- **Custom Elements**: 
  - Custom scrollbar styling
  - Hover effects on interactive elements
  - Smooth transitions for better UX

## 💾 Data Persistence

The application uses browser's `localStorage` to persist todo data:

- Todos are automatically saved when the list changes
- Data is loaded when the app initializes
- Includes error handling for localStorage operations
- Data structure includes: `id`, `text`, `completed`, `edit`, `deleted` properties

## 🛠️ Technology Stack

- **Frontend Framework**: React 19.1.0
- **Build Tool**: Vite 7.0.4
- **Styling**: Tailwind CSS 4.1.11
- **Code Quality**: ESLint with React-specific rules
- **Development**: Hot Module Replacement (HMR)

## 🔧 Configuration Files

- **ESLint**: Configured for React development with hooks and refresh plugins
- **PostCSS**: Set up for Tailwind CSS processing
- **Vite**: Optimized for React development with fast HMR
- **Tailwind**: Configured to scan all relevant files for classes

## 🚀 Building for Production

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Preview the build**
   ```bash
   npm run preview
   ```

The built files will be available in the `dist/` directory, ready for deployment to any static hosting service.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- React team for the amazing framework
- Vite team for the lightning-fast build tool
- Tailwind CSS team for the utility-first CSS framework
- All the open-source contributors who made this project possible

## 📞 Contact

If you have any questions or suggestions, feel free to reach out or open an issue on GitHub.

---

**Happy Coding! 🎉**# Todo-App
