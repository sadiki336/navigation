function Home() {
  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-6 text-center">Welcome to Navigation App</h1>
      <p className="text-lg text-gray-700 mb-8 text-center">
        Your one-stop solution for seamless navigation and user management.
      </p>
      
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold mb-4 text-blue-600">Get Started</h2>
          <p className="mb-4">Join our community today and enjoy all the features we have to offer.</p>
          <div className="space-y-2">
            <a href="/create-account" className="block w-full bg-blue-500 text-white text-center p-3 rounded hover:bg-blue-600 transition-colors">
              Create Account
            </a>
            <a href="/login" className="block w-full bg-gray-500 text-white text-center p-3 rounded hover:bg-gray-600 transition-colors">
              Login
            </a>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold mb-4 text-green-600">Features</h2>
          <ul className="space-y-2">
            <li className="flex items-center">
              <span className="text-green-500 mr-2">✓</span>
              Easy navigation between pages
            </li>
            <li className="flex items-center">
              <span className="text-green-500 mr-2">✓</span>
              Secure user authentication
            </li>
            <li className="flex items-center">
              <span className="text-green-500 mr-2">✓</span>
              Responsive design
            </li>
            <li className="flex items-center">
              <span className="text-green-500 mr-2">✓</span>
              Modern UI with Tailwind CSS
            </li>
          </ul>
        </div>
      </div>
      
      <div className="bg-blue-50 p-6 rounded-lg text-center">
        <h3 className="text-xl font-semibold mb-3">Need Help?</h3>
        <p className="mb-4">Visit our contact page or about section for more information.</p>
        <div className="space-x-4">
          <a href="/contact" className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 transition-colors">
            Contact Us
          </a>
          <a href="/about" className="bg-gray-500 text-white px-6 py-2 rounded hover:bg-gray-600 transition-colors">
            About Us
          </a>
        </div>
      </div>
    </div>
  );
}
export default Home;