import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import InteractiveCosmicBackground from "@/components/InteractiveCosmicBackground";
import EnhancedButton from "@/components/buttons/EnhancedButton";
import EnhancedInput from "@/components/EnhancedInput";
import LightningCanvas from "@/components/LightningCanvas";
import { Mail, Lock, AlertCircle, CheckCircle } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const Login: React.FC = () => {
  const { login } = useAuth();
  const nav = useNavigate();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [validationErrors, setValidationErrors] = useState<{
    identifier?: string;
    password?: string;
  }>({});

  const validateForm = () => {
    const errors: typeof validationErrors = {};

    if (!identifier.trim()) {
      errors.identifier = "Email or username is required";
    } else if (
      identifier.includes("@") &&
      !identifier.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)
    ) {
      errors.identifier = "Please enter a valid email address";
    }

    if (!password) {
      errors.password = "Password is required";
    } else if (password.length < 6) {
      errors.password = "Password must be at least 6 characters";
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      await login(identifier, password);
      setSuccess(true);
      setValidationErrors({});

      // Wait for animation before redirecting
      setTimeout(() => {
        nav("/profile");
      }, 1000);
    } catch (err: any) {
      setError(err.message || "Login failed. Please try again.");
      setSuccess(false);
    } finally {
      setLoading(false);
    }
  };

  // Trigger a canvas lightning burst on success for dramatic effect
  React.useEffect(() => {
    if (!success) return;
    const elem = document.getElementById('login-root');
    if (!elem) return;
    const rect = elem.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const ev = new MouseEvent('click', {
      bubbles: true,
      cancelable: true,
      clientX: Math.round(cx),
      clientY: Math.round(cy),
    });
    // dispatch to the element so LightningCanvas receives coordinates
    elem.dispatchEvent(ev);
  }, [success]);

  return (
    <div className="relative min-h-screen bg-black text-white flex items-center justify-center p-4 overflow-hidden">
      <InteractiveCosmicBackground />

      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-0 left-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
          animate={{
            x: [-200, 200],
            y: [-200, 200],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
        <motion.div
          className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl"
          animate={{
            x: [200, -200],
            y: [200, -200],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
      </div>

      {/* Main Content */}
      <motion.div
        className="relative z-20 w-full max-w-md"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <LightningCanvas targetId="login-root" theme="purple" />
        {/* Header */}
        <motion.div className="text-center mb-8" variants={itemVariants}>
          <motion.h1
            className="text-5xl font-bold bg-gradient-to-r from-purple-400 via-cyan-400 to-pink-400 bg-clip-text text-transparent mb-2"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            NULLVOID
          </motion.h1>
          <motion.p className="text-gray-400 text-sm" variants={itemVariants}>
            Enter the cosmic realm of gaming
          </motion.p>
        </motion.div>

        {/* Form Container */}
        <motion.form
          id="login-root"
          onSubmit={handleSubmit}
          className="relative space-y-5"
          variants={itemVariants}
        >
          {/* Glassmorphism card */}
          <motion.div
            className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-800/6 to-cyan-600/6 backdrop-blur-md border border-gradient-to-r"
            style={{
              borderImage: 'linear-gradient(90deg, rgba(138,92,246,0.18), rgba(6,182,212,0.12)) 1',
            }}
            animate={{
              boxShadow: [
                "0 0 20px rgba(168, 85, 247, 0.1)",
                "0 0 40px rgba(6, 182, 212, 0.1)",
                "0 0 20px rgba(168, 85, 247, 0.1)",
              ],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
          />

          {/* Form Content */}
          <div className="relative z-10 p-8 space-y-5">
            {/* Error Alert */}
            <AnimatePresence>
              {error && (
                <motion.div
                  className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/30 rounded-lg"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <AlertCircle size={20} className="text-red-400 flex-shrink-0" />
                  <p className="text-red-400 text-sm">{error}</p>
                </motion.div>
              )}

              {success && (
                <motion.div
                  className="flex items-center gap-3 p-4 bg-green-500/10 border border-green-500/30 rounded-lg"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <CheckCircle size={20} className="text-green-400 flex-shrink-0" />
                  <p className="text-green-400 text-sm">
                    Login successful! Redirecting...
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Email/Username Input */}
            <motion.div variants={itemVariants}>
              <EnhancedInput
                label="Email or Username"
                icon={<Mail size={20} />}
                type="text"
                placeholder="Enter your email or username"
                value={identifier}
                onChange={(e) => {
                  setIdentifier(e.target.value);
                  if (validationErrors.identifier) {
                    setValidationErrors({
                      ...validationErrors,
                      identifier: undefined,
                    });
                  }
                }}
                error={validationErrors.identifier}
                helperText="Enter your registered email or username"
                showCharCounter
                maxLength={100}
                required
              />
            </motion.div>

            {/* Password Input */}
            <motion.div variants={itemVariants}>
              <EnhancedInput
                label="Password"
                icon={<Lock size={20} />}
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (validationErrors.password) {
                    setValidationErrors({
                      ...validationErrors,
                      password: undefined,
                    });
                  }
                }}
                error={validationErrors.password}
                helperText="Keep your password secure"
                required
              />
            </motion.div>

            {/* Forgot Password Link */}
            <motion.div
              className="flex justify-end"
              variants={itemVariants}
            >
              <Link
                to="#"
                className="text-sm text-cyan-400 hover:text-cyan-300 transition-colors underline"
              >
                Forgot password?
              </Link>
            </motion.div>

            {/* Submit Button */}
            <motion.div variants={itemVariants}>
              <EnhancedButton
                type="submit"
                size="lg"
                variant="primary"
                loading={loading}
                disabled={loading || success}
                className="w-full"
              >
                {loading ? "Signing in..." : success ? "Signed in!" : "Sign In"}
              </EnhancedButton>
            </motion.div>

            {/* Register Link */}
            <motion.div
              className="text-center pt-2"
              variants={itemVariants}
            >
              <p className="text-gray-400 text-sm">
                Don't have an account?{" "}
                <Link
                  to="/register"
                  className="text-cyan-400 hover:text-cyan-300 font-semibold transition-colors underline"
                >
                  Create one
              </Link>
              </p>
            </motion.div>
          </div>
        </motion.form>

        {/* Decorative Elements */}
        <motion.div className="mt-8 flex justify-center gap-2" variants={itemVariants}>
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 rounded-full bg-cyan-400"
              animate={{
                opacity: [0.3, 1, 0.3],
                scale: [0.8, 1.2, 0.8],
              }}
              transition={{
                duration: 2,
                delay: i * 0.2,
                repeat: Infinity,
              }}
            />
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <svg
          className="w-6 h-6 text-cyan-400/30"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </motion.div>
    </div>
  );
};

export default Login;
