# Portfolio Website

A modern, responsive portfolio website built with React and Vite.

## Features

- 🎨 Modern and beautiful UI design
- 📱 Fully responsive layout
- ⚡ Fast performance with Vite
- 🎯 Smooth scrolling navigation
- 💼 Project showcase section
- 🛠️ Skills display with progress bars
- 📧 Contact form
- 🌈 Gradient animations and effects

## Sections

- **Hero**: Introduction and call-to-action
- **About**: Personal information and statistics
- **Projects**: Showcase of your work
- **Skills**: Technical skills with progress indicators
- **Contact**: Contact form and social links
- **Footer**: Additional links and copyright

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory
2. Install dependencies:

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

The site will be available at `http://localhost:5173`

### Build

Create a production build:

```bash
npm run build
```

### Preview

Preview the production build:

```bash
npm run preview
```

## Customization

### Personal Information

1. **Hero Section** (`src/components/Hero.jsx`):
   - Update your name in the title
   - Modify the subtitle and description
   - Replace the avatar placeholder

2. **About Section** (`src/components/About.jsx`):
   - Update the about text
   - Modify statistics (projects, experience, etc.)

3. **Projects** (`src/components/Projects.jsx`):
   - Add your actual projects
   - Update project descriptions and technologies
   - Add real project links

4. **Skills** (`src/components/Skills.jsx`):
   - Update skill categories
   - Adjust skill levels (percentages)
   - Add or remove skills

5. **Contact** (`src/components/Contact.jsx`):
   - Update email, LinkedIn, and GitHub links
   - Connect the form to a backend service (optional)

6. **Footer** (`src/components/Footer.jsx`):
   - Update social media links
   - Modify copyright text

### Styling

All component styles are in their respective `.css` files in the `src/components/` directory. The main color scheme uses a purple gradient (`#667eea` to `#764ba2`), which you can customize throughout the CSS files.

## Project Structure

```
Portfolio/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── Header.jsx & Header.css
│   │   ├── Hero.jsx & Hero.css
│   │   ├── About.jsx & About.css
│   │   ├── Projects.jsx & Projects.css
│   │   ├── Skills.jsx & Skills.css
│   │   ├── Contact.jsx & Contact.css
│   │   └── Footer.jsx & Footer.css
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Technologies Used

- React 19
- Vite
- CSS3 (with modern features like gradients, animations, and flexbox/grid)

## License

This project is open source and available for personal use.

## Support

For issues or questions, please open an issue on the repository.
