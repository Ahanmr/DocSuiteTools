# DocSuite Tools 📄

**Universal Document Converter & Manipulation Platform**

DocSuite Tools is a comprehensive, browser-based document management and conversion application that enables users to upload, convert, manipulate, and download various document formats including PDF, PowerPoint, Word, and Images - all without installing any software.

[![Built with React](https://img.shields.io/badge/React-18+-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5+-blue.svg)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3+-blue.svg)](https://tailwindcss.com/)

## ✨ Features

### 🔄 Document Conversion
- **PDF ↔ Images**: Convert PDF pages to PNG/JPG images or combine images into a single PDF
- **Image Format Conversion**: Convert between PNG, JPG, and WebP formats
- **Quality Control**: Select compression levels for optimal file size vs quality

### 📑 PDF Tools
- **Combine PDFs**: Merge multiple PDF files into a single document
- **Split PDFs**: Extract specific pages or split into individual pages (Coming Soon)
- **Reorder Pages**: Drag-and-drop interface to rearrange PDF pages (Coming Soon)
- **Change Text Color**: Modify text colors in PDF documents (Coming Soon)
- **Compress PDF**: Reduce PDF file size while maintaining quality

### 🖼️ Image Tools
- **Resize**: Change image dimensions with aspect ratio control
- **Rotate & Flip**: Rotate images at 90°, 180°, 270° or flip horizontally/vertically
- **Apply Filters**: Add grayscale, sepia, blur, brightness, and contrast effects
- **Compress**: Reduce image file size with quality control
- **Convert Formats**: Change between PNG, JPG, and WebP
- **Batch Processing**: Apply operations to multiple images at once

### 🔐 Advanced Features (Coming Soon)
- **Watermarking**: Add text or image watermarks
- **Password Protection**: Secure PDFs with password encryption
- **Metadata Editor**: View and modify document metadata
- **OCR**: Convert scanned documents to searchable PDFs

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/DocSuiteTools.git
   cd DocSuiteTools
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
   Navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

### Running the Production Build

```bash
npm run preview
```

## 🛠️ Technology Stack

### Frontend
- **React 18+**: UI library for building interactive interfaces
- **TypeScript 5+**: Type-safe JavaScript
- **Vite**: Fast build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework
- **React Router**: Client-side routing
- **Lucide React**: Beautiful, consistent icons

### Document Processing Libraries
- **pdf-lib**: PDF creation and manipulation
- **pdfjs-dist**: PDF rendering and text extraction
- **browser-image-compression**: Client-side image compression
- **react-dropzone**: Drag-and-drop file uploads

## 📁 Project Structure

```
DocSuiteTools/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── common/         # Button, Card, etc.
│   │   ├── layout/         # Header, Navigation
│   │   ├── upload/         # FileUpload, FileList
│   │   └── operations/     # Operation-specific components
│   ├── pages/              # Route pages
│   │   ├── Dashboard.tsx   # Homepage with feature cards
│   │   ├── ConvertPage.tsx # Document conversion
│   │   ├── PDFCombinePage.tsx # PDF merging
│   │   ├── ImageToolsPage.tsx # Image manipulation
│   │   └── CompressPage.tsx # File compression
│   ├── lib/                # Business logic
│   │   ├── pdf/           # PDF processing utilities
│   │   └── image/         # Image processing utilities
│   ├── context/            # React Context providers
│   ├── hooks/              # Custom React hooks
│   ├── types/              # TypeScript type definitions
│   ├── utils/              # Helper functions
│   ├── App.tsx             # Main App component
│   └── main.tsx            # Entry point
├── public/                 # Static assets
├── index.html              # HTML template
├── package.json            # Dependencies and scripts
├── tailwind.config.js      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── vite.config.ts          # Vite configuration
```

## 🎨 Design Philosophy

- **No Server Required**: All processing happens client-side in the browser
- **Privacy First**: Files never leave your device
- **Intuitive UI**: Clean, modern interface with clear visual feedback
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Accessibility**: WCAG 2.1 AA compliant (in progress)

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Adding New Features

1. Create components in `src/components/`
2. Add business logic in `src/lib/`
3. Create pages in `src/pages/`
4. Update routing in `src/App.tsx`
5. Add types in `src/types/`

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [pdf-lib](https://pdf-lib.js.org/) for PDF manipulation
- [PDF.js](https://mozilla.github.io/pdf.js/) for PDF rendering
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Lucide](https://lucide.dev/) for icons
- [React](https://reactjs.org/) and the amazing React community

## 📧 Contact

For questions, suggestions, or feedback, please open an issue on GitHub.

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS**
