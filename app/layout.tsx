import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Remotes — Premium AC Remote Controls',
  description: 'Reliable, high-quality air conditioning remote controls for every home and office. Shop the Remotes collection today.',
  keywords: 'AC remote, air conditioning remote, universal remote, air conditioner remote control',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen bg-white text-gray-900 font-sans">
        {/* Navigation */}
        <header className="border-b border-gray-100 bg-white sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
            <a href="/" className="text-xl font-semibold tracking-tight text-gray-900 hover:text-gray-600 transition-colors">
              Remotes
            </a>
            <nav className="hidden md:flex items-center gap-8">
              <a href="/#product" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">Product</a>
              <a href="/#features" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">Features</a>
              <a href="/#specs" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">Specs</a>
            </nav>
            <a
              href="/checkout"
              className="inline-flex items-center px-5 py-2 bg-gray-900 text-white text-sm font-medium rounded-md hover:bg-gray-700 transition-colors"
            >
              Buy Now
            </a>
          </div>
        </header>

        <main>{children}</main>

        {/* Footer */}
        <footer className="border-t border-gray-100 bg-white mt-24">
          <div className="max-w-6xl mx-auto px-6 py-12">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <p className="text-lg font-semibold text-gray-900">Remotes</p>
                <p className="text-sm text-gray-400 mt-1">Precision-built AC remote controls.</p>
              </div>
              <div className="flex gap-6">
                <a href="/#product" className="text-sm text-gray-400 hover:text-gray-900 transition-colors">Product</a>
                <a href="/#features" className="text-sm text-gray-400 hover:text-gray-900 transition-colors">Features</a>
                <a href="/checkout" className="text-sm text-gray-400 hover:text-gray-900 transition-colors">Checkout</a>
              </div>
            </div>
            <div className="mt-10 pt-6 border-t border-gray-100">
              <p className="text-xs text-gray-300">&copy; {new Date().getFullYear()} Remotes. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
