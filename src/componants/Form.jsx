import React, { useState } from 'react'

const Form = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [country, setCountry] = useState('');
    const [phone, setPhone] = useState();
    const [password, setPassword] = useState('');
    const [terms, setTerms] = useState(false);

    let data;

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!name || !email || !country || !phone || !password || !terms) {
            alert("Please fill in all the fields and accept the terms.");
            return;
        }

        data = {
            UserName: name,
            Email: email,
            Country: country,
            Phone: phone,
            Password: password,
            Termsstatus: terms
        }
        console.log("User Data: ", data);
    }

    return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-500 to-teal-400">
            <form
                onSubmit={handleSubmit}
                className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md"
            >
                <h2 className="text-2xl font-bold text-blue-600 mb-6 text-center">
                    Registration Form
                </h2>

                <input
                    type="text"
                    placeholder="Enter Your Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full mb-4 px-3 py-2 border-b border-gray-300 focus:outline-none"
                />

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full mb-4 px-3 py-2 border-b border-gray-300 focus:outline-none"
                />

                <input
                    type="text"
                    placeholder="Country"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    required
                    className="w-full mb-4 px-3 py-2 border-b border-gray-300 focus:outline-none"
                />

                <input
                    type="number"
                    placeholder="Enter your Number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    className="w-full mb-4 px-3 py-2 border-b border-gray-300 focus:outline-none"
                />

                <div className="relative mb-4">
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="w-full px-3 py-2 border-b border-gray-300 focus:outline-none"
                    />
                    
                </div>

                <label className="flex items-center mb-6 text-sm text-gray-600">
                    <input
                        type="checkbox"
                        checked={terms}
                        onChange={(e) => setTerms(e.target.checked)}
                        className="mr-2"
                    />
                    I accept terms & conditions
                </label>

                <button
          type="submit"
          disabled={!terms}
          className={`w-full text-white font-semibold py-2 rounded-full
            ${terms
              ? "bg-gradient-to-r from-blue-500 to-teal-400"
              : "bg-gray-400 cursor-not-allowed"}
          `}
        >
          Create Account
        </button>

                <p className="text-center text-sm text-gray-600 mt-4">
                    Already have an account?{" "}
                    <a href="#" className="text-blue-600 font-medium">
                        Sign In
                    </a>
                </p>
            </form>
        </div>
    )
}

export default Form
