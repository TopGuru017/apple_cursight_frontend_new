import { Link } from 'react-router';

export function Footer() {
  return (
    <footer className="border-t bg-gray-50 mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-4 gap-8">
          <div>
            <h3 className="font-semibold mb-4">Product</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <Link to="/" className="hover:text-gray-900">
                  Features
                </Link>
              </li>
              <li>
                <Link to="/subscription" className="hover:text-gray-900">
                  Pricing
                </Link>
              </li>
              <li>
                <Link to="/guide" className="hover:text-gray-900">
                  Demo Guide
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <Link to="/privacy" className="hover:text-gray-900">
                  Privacy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-gray-900">
                  Terms
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>Documentation</li>
              <li>Contact</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Trust</h3>
            <p className="text-sm text-gray-600">SOC2-ready posture</p>
            <p className="text-sm text-gray-600">Zero-Storage architecture</p>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t text-center text-sm text-gray-500">
          © 2026 CurSight. All rights reserved.
        </div>
      </div>
    </footer>
  );
}