import { AiOutlineUser, AiOutlineMail, AiOutlineLock } from 'react-icons/ai';
import { motion } from 'framer-motion';
import { useState } from 'react';

 function Settings() {
  const initialSettings = {
    username: '',
    email: '',
    notifications: true,
    darkMode: false,
    language: 'en',
  };

  const [form, setForm] = useState(initialSettings);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox') {
      setForm(prev => ({ ...prev, [name]: checked }));
    } else {
      setForm(prev => ({ ...prev, [name]: value }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!form.username.trim()) newErrors.username = 'Username is required';
    if (!form.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = 'Invalid email address';
    if (password || confirmPassword) {
      if (password.length < 6) newErrors.password = 'Password must be at least 6 characters';
      if (password !== confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = (e) => {
    e.preventDefault();
    setSuccessMsg('');
    if (validate()) {
      setSuccessMsg('Settings saved successfully!');
      setErrors({});
      setPassword('');
      setConfirmPassword('');
      // Save logic here
    }
  };

  const handleReset = () => {
    setForm(initialSettings);
    setPassword('');
    setConfirmPassword('');
    setErrors({});
    setSuccessMsg('');
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.1, duration: 0.5, ease: 'easeOut' } },
  };

  const inputVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.3, ease: 'easeOut' } },
  };

  return (
    <div className="min-h-screen  flex items-center justify-center px-4 py-10">
      <motion.div
        className="bg-white rounded-xl shadow-xl max-w-md w-full p-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <h2 className="text-3xl font-semibold text-indigo-700 mb-6 text-center">Settings</h2>

        {successMsg && (
          <div className="mb-4 p-3 bg-green-100 text-green-700 rounded text-center">
            {successMsg}
          </div>
        )}

        <motion.form onSubmit={handleSave} className="space-y-5">
          {/* Username */}
          <motion.div className="relative" variants={inputVariants}>
            <label className="flex items-center gap-2 mb-1 font-medium text-gray-700">
              <AiOutlineUser className="text-indigo-600" /> Username
            </label>
            <input
              type="text"
              name="username"
              placeholder="Your username"
              value={form.username}
              onChange={handleChange}
              className={`w-full border rounded-md px-4 py-3 focus:outline-none focus:ring-2 transition
                ${errors.username ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-indigo-500'}`}
            />
            {errors.username && <p className="text-red-500 text-sm mt-1">{errors.username}</p>}
          </motion.div>

          {/* Email */}
          <motion.div className="relative" variants={inputVariants}>
            <label className="flex items-center gap-2 mb-1 font-medium text-gray-700">
              <AiOutlineMail className="text-indigo-600" /> Email
            </label>
            <input
              type="email"
              name="email"
              placeholder="Your email"
              value={form.email}
              onChange={handleChange}
              className={`w-full border rounded-md px-4 py-3 focus:outline-none focus:ring-2 transition
                ${errors.email ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-indigo-500'}`}
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
          </motion.div>

          {/* Notifications */}
          <motion.div className="flex items-center gap-3" variants={inputVariants}>
            <input
              id="notifications"
              name="notifications"
              type="checkbox"
              checked={form.notifications}
              onChange={handleChange}
              className="h-5 w-5 text-indigo-600 focus:ring-indigo-500 rounded"
            />
            <label htmlFor="notifications" className="cursor-pointer select-none font-medium text-gray-700">
              Enable Notifications
            </label>
          </motion.div>

          {/* Dark Mode */}
          <motion.div className="flex items-center gap-3" variants={inputVariants}>
            <input
              id="darkMode"
              name="darkMode"
              type="checkbox"
              checked={form.darkMode}
              onChange={handleChange}
              className="h-5 w-5 text-indigo-600 focus:ring-indigo-500 rounded"
            />
            <label htmlFor="darkMode" className="cursor-pointer select-none font-medium text-gray-700">
              Dark Mode
            </label>
          </motion.div>

          {/* Password */}
          <motion.div className="relative" variants={inputVariants}>
            <label className="flex items-center gap-2 mb-1 font-medium text-gray-700">
              <AiOutlineLock className="text-indigo-600" /> Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="New password"
              value={password}
              required
              onChange={e => setPassword(e.target.value)}
              className={`w-full border rounded-md px-4 py-3 focus:outline-none focus:ring-2 transition
                ${errors.password ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-indigo-500'}`}
            />
            {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
          </motion.div>

          {/* Confirm Password */}
          <motion.div className="relative" variants={inputVariants}>
            <label className="flex items-center gap-2 mb-1 font-medium text-gray-700">
              <AiOutlineLock className="text-indigo-600" /> Confirm Password
            </label>
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm password"
              value={confirmPassword}
              required
              onChange={e => setConfirmPassword(e.target.value)}
              className={`w-full border rounded-md px-4 py-3 focus:outline-none focus:ring-2 transition
                ${errors.confirmPassword ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-indigo-500'}`}
            />
            {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>}
          </motion.div>

          <motion.div className="flex gap-4" variants={inputVariants}>
            <button
              type="submit"
              className="flex-grow py-3 bg-indigo-700 text-white font-semibold rounded-md hover:bg-indigo-800 transition"
              whileTap={{ scale: 0.95 }}
            >
              Save Settings
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="flex-grow py-3 border border-indigo-700 text-indigo-700 font-semibold rounded-md hover:bg-indigo-100 transition"
              whileTap={{ scale: 0.95 }}
            >
              Reset
            </button>
          </motion.div>
        </motion.form>
      </motion.div>
    </div>
  );
}
export default Settings;