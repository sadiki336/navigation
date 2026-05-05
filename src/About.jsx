function About() {  
    return ( 
        <div className="max-w-4xl mx-auto p-8">
            <h1 className="text-3xl font-bold mb-6">About Us</h1>
            
            <div className="bg-white p-6 rounded-lg shadow-md mb-6">
                <h2 className="text-2xl font-semibold mb-4 text-blue-600">Our Mission</h2>
                <p className="text-gray-700 mb-4">
                    At Navigation App, we are committed to providing users with a seamless and intuitive 
                    navigation experience. Our platform is designed to make web navigation simple, efficient, 
                    and enjoyable for everyone.
                </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h3 className="text-xl font-semibold mb-3 text-green-600">What We Offer</h3>
                    <ul className="space-y-2">
                        <li className="flex items-start">
                            <span className="text-green-500 mr-2 mt-1">•</span>
                            <span>User-friendly interface design</span>
                        </li>
                        <li className="flex items-start">
                            <span className="text-green-500 mr-2 mt-1">•</span>
                            <span>Secure authentication system</span>
                        </li>
                        <li className="flex items-start">
                            <span className="text-green-500 mr-2 mt-1">•</span>
                            <span>Responsive web design</span>
                        </li>
                        <li className="flex items-start">
                            <span className="text-green-500 mr-2 mt-1">•</span>
                            <span>Modern technology stack</span>
                        </li>
                    </ul>
                </div>
                
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h3 className="text-xl font-semibold mb-3 text-purple-600">Our Values</h3>
                    <ul className="space-y-2">
                        <li className="flex items-start">
                            <span className="text-purple-500 mr-2 mt-1">•</span>
                            <span>User-centered design approach</span>
                        </li>
                        <li className="flex items-start">
                            <span className="text-purple-500 mr-2 mt-1">•</span>
                            <span>Commitment to accessibility</span>
                        </li>
                        <li className="flex items-start">
                            <span className="text-purple-500 mr-2 mt-1">•</span>
                            <span>Continuous improvement</span>
                        </li>
                        <li className="flex items-start">
                            <span className="text-purple-500 mr-2 mt-1">•</span>
                            <span>Innovation in web technology</span>
                        </li>
                    </ul>
                </div>
            </div>
            
            <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3">Get in Touch</h3>
                <p className="mb-4">
                    We'd love to hear from you! Whether you have questions, feedback, or suggestions, 
                    our team is here to help.
                </p>
                <a href="/contact" className="inline-block bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 transition-colors">
                    Contact Our Team
                </a>
            </div>
        </div>
     ); 
}
export default About;