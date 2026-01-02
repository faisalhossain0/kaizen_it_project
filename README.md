# Portfolio Website with React and Tailwind CSS

This project is a modern portfolio website built with React and Tailwind CSS, based on a Figma design. It features a clean, responsive layout with sections for showcasing skills, projects, and personal information.

## Features

- Responsive design that works on mobile, tablet, and desktop
- Modern UI with smooth animations and transitions
- Sections for hero, expertise, about me, and portfolio
- Built with React and styled with Tailwind CSS

## Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v14.0.0 or later)
- npm (usually comes with Node.js)

## Installation

1. Clone the repository or download the source code
2. Navigate to the project directory
3. Install the dependencies:

```bash
npm install
```

## Running the Development Server

To start the development server, run:

```bash
npm start
```

This will start the app in development mode. Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

## Building for Production

To build the app for production, run:

```bash
npm run build
```

This will create an optimized production build in the `build` folder.

## Project Structure

```
├── public/               # Public assets
├── src/                  # Source files
│   ├── components/       # React components
│   │   ├── Navbar.js     # Navigation bar component
│   │   ├── Hero.js       # Hero section component
│   │   ├── Expertise.js  # Skills/expertise section
│   │   ├── About.js      # About me section
│   │   └── Portfolio.js  # Portfolio/projects section
│   ├── assets/           # Images and other assets
│   ├── App.js            # Main App component
│   └── index.js          # Entry point
├── tailwind.config.js    # Tailwind CSS configuration
└── package.json          # Project dependencies and scripts
```

## Customization

To customize the content of the portfolio:

1. Edit the text and images in the component files
2. Modify the color scheme in `tailwind.config.js`
3. Add your own projects to the `projects` array in `Portfolio.js`

## License

This project is open source and available under the [MIT License](LICENSE).