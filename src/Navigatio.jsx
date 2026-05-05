import { Link } from "react-router-dom";
import { Home, LogIn, UserPlus, Info, Mail } from "lucide-react";

function Navigation() {
  return (
    <div className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center shadow-lg">
      {/* Logo on the left */}
      <Link to="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
        <div className="bg-white text-blue-600 rounded-lg p-2">
          <Home size={24} />
        </div>
        <span className="text-xl font-bold">NavApp</span>
      </Link>

      {/* Navigation links on the right */}
      <nav className="flex space-x-6">
        <Link to="/" className="flex items-center space-x-1 hover:text-blue-200 transition-colors">
          <Home size={18} />
          <span>Home</span>
        </Link>
        <Link to="/login" className="flex items-center space-x-1 hover:text-blue-200 transition-colors">
          <LogIn size={18} />
          <span>Login</span>
        </Link>
        <Link to="/create-account" className="flex items-center space-x-1 hover:text-blue-200 transition-colors">
          <UserPlus size={18} />
          <span>Create Account</span>
        </Link>
        <Link to="/about" className="flex items-center space-x-1 hover:text-blue-200 transition-colors">
          <Info size={18} />
          <span>About</span>
        </Link>
        <Link to="/contact" className="flex items-center space-x-1 hover:text-blue-200 transition-colors">
          <Mail size={18} />
          <span>Contact</span>
        </Link>
      </nav>
    </div>
  );
}

export default Navigation;