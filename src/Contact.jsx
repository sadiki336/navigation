import React, { useState } from "react";

function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (formData.name && formData.email && formData.message) {
            setSubmitted(true);
            setTimeout(() => {
                setFormData({ name: '', email: '', message: '' });
                setSubmitted(false);
            }, 3000);
        }
    };

    return (
        <div className="max-w-2xl mx-auto p-6">
            <h1 className="text-2xl font-bold mb-6">Contact Us</h1>
            
            {submitted ? (
                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6">
                    Thank you for your message! We'll get back to you soon.
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium mb-2">Name:</label>
                        <input 
                            type="text" 
                            id="name" 
                            name="name" 
                            value={formData.name}
                            onChange={handleChange}
                            required 
                            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500" 
                        />
                    </div>
                    
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium mb-2">Email:</label>
                        <input 
                            type="email" 
                            id="email" 
                            name="email" 
                            value={formData.email}
                            onChange={handleChange}
                            required 
                            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500" 
                        />
                    </div>
                    
                    <div>
                        <label htmlFor="message" className="block text-sm font-medium mb-2">Message:</label>
                        <textarea 
                            id="message" 
                            name="message" 
                            value={formData.message}
                            onChange={handleChange}
                            required 
                            rows="5"
                            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    
                    <button 
                        type="submit" 
                        className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition-colors"
                    >
                        Send Message
                    </button>
                </form>
            )}
            
            <div className="mt-8 p-4 bg-gray-100 rounded">
                <h2 className="text-lg font-semibold mb-2">Other Ways to Reach Us</h2>
                <p className="mb-2">Email: info@navigations.com</p>
                <p className="mb-2">Phone: (555) 123-4567</p>
                <p>Address: 123 Navigation St, Web City, WC 12345</p>
            </div>
        </div>
    );
}   
export default Contact;