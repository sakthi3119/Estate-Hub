# Coimbatore Real Estate Platform

A modern, responsive real estate web application built with React, TypeScript, and Vite. This platform allows users to browse properties in Coimbatore, view property details, and list their own properties for sale or rent.

## Features

- 🏠 Browse properties with filters (price, location, bedrooms, etc.)
- 🔍 Advanced search functionality
- 📱 Responsive design for all devices
- 📝 User authentication (sign up/in)
- 🏗️ List new properties with images and details
- 💾 Local storage for property persistence
- ⚡ Fast and optimized with Vite

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **UI Components**: Tailwind CSS, Lucide Icons
- **State Management**: React Context API
- **Routing**: React Router v6
- **Form Handling**: React Hook Form
- **Data Persistence**: LocalStorage

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd project
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn
   ```

3. Start the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. Open your browser and visit:
   ```
   http://localhost:5173
   ```

## Project Structure

```
src/
├── assets/           # Static assets (images, fonts, etc.)
├── components/       # Reusable UI components
│   └── property/     # Property-related components
├── context/          # React context providers
├── data/             # Mock data and utilities
├── pages/            # Page components
├── types/            # TypeScript type definitions
└── App.tsx           # Main application component
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint
- `npm run type-check` - Check TypeScript types

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [Vite](https://vitejs.dev/) for the amazing build tool
- [Tailwind CSS](https://tailwindcss.com/) for utility-first CSS
- [Lucide Icons](https://lucide.dev/) for beautiful icons
- [React Hook Form](https://react-hook-form.com/) for form handling

---

Built with ❤️ for Coimbatore's real estate market
