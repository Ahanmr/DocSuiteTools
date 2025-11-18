import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/common/Card';
import {
  FileText,
  Combine,
  Split,
  ArrowRightLeft,
  Archive,
  Image,
  FileEdit,
  Shield,
  Wand2,
} from 'lucide-react';

interface Feature {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  route: string;
  gradient: string;
}

const features: Feature[] = [
  {
    id: 'convert',
    title: 'Convert Documents',
    description: 'Convert between PDF, Word, PowerPoint, and image formats with ease',
    icon: <ArrowRightLeft className="h-8 w-8" />,
    route: '/convert',
    gradient: 'from-blue-500 to-blue-600',
  },
  {
    id: 'combine',
    title: 'Combine PDFs',
    description: 'Merge multiple PDF files into a single document',
    icon: <Combine className="h-8 w-8" />,
    route: '/pdf-tools/combine',
    gradient: 'from-purple-500 to-purple-600',
  },
  {
    id: 'split',
    title: 'Split PDFs',
    description: 'Split PDF documents by pages or extract specific pages',
    icon: <Split className="h-8 w-8" />,
    route: '/pdf-tools/split',
    gradient: 'from-pink-500 to-pink-600',
  },
  {
    id: 'compress',
    title: 'Compress Files',
    description: 'Reduce file size while maintaining quality',
    icon: <Archive className="h-8 w-8" />,
    route: '/compress',
    gradient: 'from-green-500 to-green-600',
  },
  {
    id: 'edit',
    title: 'Edit Documents',
    description: 'Reorder pages, change colors, and modify document properties',
    icon: <FileEdit className="h-8 w-8" />,
    route: '/pdf-tools/edit',
    gradient: 'from-orange-500 to-orange-600',
  },
  {
    id: 'image-tools',
    title: 'Image Tools',
    description: 'Resize, crop, filter, and convert image formats',
    icon: <Image className="h-8 w-8" />,
    route: '/image-tools',
    gradient: 'from-teal-500 to-teal-600',
  },
  {
    id: 'watermark',
    title: 'Add Watermark',
    description: 'Add text or image watermarks to your documents',
    icon: <Wand2 className="h-8 w-8" />,
    route: '/advanced/watermark',
    gradient: 'from-indigo-500 to-indigo-600',
  },
  {
    id: 'protect',
    title: 'Password Protect',
    description: 'Secure your PDFs with password protection',
    icon: <Shield className="h-8 w-8" />,
    route: '/advanced/protect',
    gradient: 'from-red-500 to-red-600',
  },
];

export function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Welcome to{' '}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              DocSuite Tools
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your all-in-one solution for document conversion, manipulation, and management.
            Convert, edit, compress, and enhance your documents with ease.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {features.map((feature) => (
            <Card
              key={feature.id}
              hover
              onClick={() => navigate(feature.route)}
              className="group cursor-pointer"
            >
              <div
                className={`bg-gradient-to-br ${feature.gradient} w-16 h-16 rounded-lg flex items-center justify-center mb-4 text-white group-hover:scale-110 transition-transform`}
              >
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-600 line-clamp-2">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>

        {/* Features Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
            Why Choose DocSuite Tools?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Multiple Formats
              </h3>
              <p className="text-gray-600">
                Support for PDF, Word, PowerPoint, and various image formats
              </p>
            </div>
            <div className="text-center">
              <div className="bg-accent/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Secure & Private
              </h3>
              <p className="text-gray-600">
                Your files are processed securely and deleted after 24 hours
              </p>
            </div>
            <div className="text-center">
              <div className="bg-secondary/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Wand2 className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Easy to Use
              </h3>
              <p className="text-gray-600">
                Intuitive interface with no technical knowledge required
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <p className="text-gray-600 mb-4">
            Ready to get started? Choose a tool above or convert your first document now!
          </p>
          <button
            onClick={() => navigate('/convert')}
            className="bg-gradient-to-r from-primary to-secondary text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
          >
            Start Converting
          </button>
        </div>
      </div>
    </div>
  );
}
