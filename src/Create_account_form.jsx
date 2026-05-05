import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreateAccountForm() {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: ''
    });
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (formData.username && formData.email && formData.password) {
            setMessage('Account created successfully!');
            setTimeout(() => {
                navigate('/login');
            }, 1500);
        } else {
            setMessage('Please fill in all fields');
        }
    };

    return (
        <div className="max-w-md mx-auto p-6">
           <h1 className="text-2xl font-bold mb-6">Create Account</h1>
           {message && (
                <div className={`p-3 rounded mb-4 ${message.includes('successful') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {message}
                </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">
                 <fieldset className="border p-4 rounded-lg">
                    <legend className="text-lg font-semibold mb-4">Create Account</legend>
                <div>
                    <label htmlFor="username" className="block text-sm font-medium mb-2">Username:</label> 
                    <input 
                        type="text" 
                        id="username" 
                        name="username" 
                        value={formData.username}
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
                    <label htmlFor="password" className="block text-sm font-medium mb-2">Password:</label>
                    <input 
                        type="password" 
                        id="password" 
                        name="password" 
                        value={formData.password}
                        onChange={handleChange}
                        required 
                        className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500" 
                    />
                </div>
                <button 
                    type="submit" 
                    className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition-colors"
                >
                    Create Account
                </button>
                </fieldset>
            </form>
        </div>
    );
}
export default CreateAccountForm;