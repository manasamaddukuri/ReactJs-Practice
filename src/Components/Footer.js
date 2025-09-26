import { LOGO_URL } from "../utils/constants";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-4">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center gap-4">
          {/* Logo and Brand Name */}
          <div className="flex items-center gap-2">
            <img src={LOGO_URL} alt="FoodieHub Logo" className="h-8 w-auto" />
            <span className="text-base font-medium">FoodieHub</span>
          </div>

          {/* Static Navigation */}
          <div className="flex gap-4 text-sm">
            <span>Home</span>
            <span>About</span>
            <span>Contact</span>
            <span>Menu</span>
          </div>

          {/* Static Contact Info */}
          <p className="text-sm">
            Contact: support@foodiehub.com | +91-123-456-7890
          </p>

          {/* Static Copyright */}
          <p className="text-xs">&copy; 2025 FoodieHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
