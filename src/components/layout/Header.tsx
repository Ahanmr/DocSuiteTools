
import { FileText, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';

interface HeaderProps {
  onMenuToggle?: () => void;
  isMenuOpen?: boolean;
}

export function Header({ onMenuToggle, isMenuOpen = false }: HeaderProps) {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
            <div className="bg-gradient-to-br from-primary to-secondary p-2 rounded-lg">
              <FileText className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                DocSuite Tools
              </h1>
              <p className="text-xs text-gray-500">Universal Document Converter</p>
            </div>
          </Link>

          <nav className="hidden md:flex items-center space-x-6">
            <Link
              to="/"
              className="text-gray-600 hover:text-primary transition-colors font-medium"
            >
              Home
            </Link>
            <Link
              to="/convert"
              className="text-gray-600 hover:text-primary transition-colors font-medium"
            >
              Convert
            </Link>
            <Link
              to="/pdf-tools"
              className="text-gray-600 hover:text-primary transition-colors font-medium"
            >
              PDF Tools
            </Link>
            <Link
              to="/image-tools"
              className="text-gray-600 hover:text-primary transition-colors font-medium"
            >
              Image Tools
            </Link>
            <a
              href="#"
              className="text-gray-600 hover:text-primary transition-colors font-medium"
            >
              Help
            </a>
          </nav>

          <button
            onClick={onMenuToggle}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6 text-gray-600" />
            ) : (
              <Menu className="h-6 w-6 text-gray-600" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <nav className="flex flex-col space-y-1 p-4">
            <Link
              to="/"
              className="px-4 py-2 text-gray-600 hover:bg-gray-50 hover:text-primary rounded-lg transition-colors"
            >
              Home
            </Link>
            <Link
              to="/convert"
              className="px-4 py-2 text-gray-600 hover:bg-gray-50 hover:text-primary rounded-lg transition-colors"
            >
              Convert
            </Link>
            <Link
              to="/pdf-tools"
              className="px-4 py-2 text-gray-600 hover:bg-gray-50 hover:text-primary rounded-lg transition-colors"
            >
              PDF Tools
            </Link>
            <Link
              to="/image-tools"
              className="px-4 py-2 text-gray-600 hover:bg-gray-50 hover:text-primary rounded-lg transition-colors"
            >
              Image Tools
            </Link>
            <a
              href="#"
              className="px-4 py-2 text-gray-600 hover:bg-gray-50 hover:text-primary rounded-lg transition-colors"
            >
              Help
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
