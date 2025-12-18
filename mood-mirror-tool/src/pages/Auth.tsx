// import { useState } from "react";
// import { Link } from "react-router-dom";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Checkbox } from "@/components/ui/checkbox";
// import authBackground from "@/assets/auth-background.jpg";

// import { auth } from "../lib/firebase";
// import {
//   signInWithEmailAndPassword,
//   createUserWithEmailAndPassword,
// } from "firebase/auth";

// const Auth = () => {
//   const [isSignup, setIsSignup] = useState(false);
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [rememberMe, setRememberMe] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   const handleLogin = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setError(null);
//     setLoading(true);

//     try {
//       const userCredential = await signInWithEmailAndPassword(auth, email, password);
//       const token = await userCredential.user.getIdToken();
//       console.log("✅ Logged in:", userCredential.user.email);
//       console.log("🪪 Firebase Token:", token);

//       // Save token for backend API calls
//       sessionStorage.setItem("authToken", token);

//       // redirect or navigate
//       window.location.href = "/dashboard";
//     } catch (err: any) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSignup = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setError(null);
//     setLoading(true);

//     try {
//       const userCredential = await createUserWithEmailAndPassword(auth, email, password);
//       const token = await userCredential.user.getIdToken();
//       console.log("✅ Signed up:", userCredential.user.email);
//       console.log("🪪 Firebase Token:", token);

//       localStorage.setItem("authToken", token);
//       window.location.href = "/dashboard";
//     } catch (err: any) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen grid lg:grid-cols-2">
//       {/* Left side - Form */}
//       <div className="flex items-center justify-center p-8 bg-background">
//         <div className="w-full max-w-md space-y-8">
//           <div className="space-y-2">
//             <h1 className="text-4xl font-bold text-foreground">
//               {isSignup ? "Sign Up" : "Login"}
//             </h1>
//             <p className="text-muted-foreground">
//               {isSignup
//                 ? "Create an account to get started"
//                 : "Enter your credentials to get in"}
//             </p>
//           </div>

//           <form
//             onSubmit={isSignup ? handleSignup : handleLogin}
//             className="space-y-6"
//           >
//             <div className="space-y-2">
//               <Label htmlFor="email" className="text-foreground">
//                 Email
//               </Label>
//               <Input
//                 id="email"
//                 type="email"
//                 placeholder="aimerpaix@gmail.com"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 required
//                 className="bg-muted/30 border-muted"
//               />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="password" className="text-foreground">
//                 Password
//               </Label>
//               <Input
//                 id="password"
//                 type="password"
//                 placeholder="••••••••"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 required
//                 className="bg-muted/30 border-muted"
//               />
//             </div>

//             {!isSignup && (
//               <div className="flex items-center space-x-2">
//                 <Checkbox
//                   id="remember"
//                   checked={rememberMe}
//                   onCheckedChange={(checked) => setRememberMe(checked as boolean)}
//                 />
//                 <label
//                   htmlFor="remember"
//                   className="text-sm font-medium text-foreground"
//                 >
//                   Remember me
//                 </label>
//               </div>
//             )}

//             {error && (
//               <p className="text-red-500 text-sm">{error}</p>
//             )}

//             <Button
//               type="submit"
//               disabled={loading}
//               className="w-full bg-foreground text-background hover:bg-foreground/90 h-12 text-base font-medium"
//             >
//               {loading ? "Please wait…" : isSignup ? "Sign Up" : "Login"}
//             </Button>
//           </form>

//           <div className="text-center text-sm">
//             <span className="text-muted-foreground">
//               {isSignup ? "Already have an account? " : "Not a member? "}
//             </span>
//             <button
//               onClick={() => setIsSignup(!isSignup)}
//               className="font-semibold text-foreground hover:underline"
//             >
//               {isSignup ? "Login" : "Create an account"}
//             </button>
//           </div>

//           {!isSignup && (
//             <div className="pt-4">
//               <Link to="/assessment">
//                 <Button variant="outline" onClick={signInAsGuest} className="w-full">
//                   Take Anonymous Assessment
//                 </Button>
//               </Link>
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Right side - Hero Image */}
//       <div className="relative hidden lg:block overflow-hidden">
//         <img
//           src={authBackground}
//           alt="Peaceful mountain landscape"
//           className="absolute inset-0 w-full h-full object-cover"
//         />
//         <div className="absolute inset-0 flex items-end justify-center pb-20 px-12">
//           <h2 className="text-5xl font-light text-white text-center leading-tight">
//             Be a Part of
//             <br />
//             Something <span className="font-bold">Beautiful</span>
//           </h2>
//         </div>
//       </div>
//     </div>
//   );
// };


// export const signInAsGuest = async () => {
//   try {
//     // Pre-created guest credentials in Firebase Authentication
//     const guestEmail = "guest@test.com";
//     const guestPassword = "guest123"; // secure this — ideally from env vars

//     const userCredential = await signInWithEmailAndPassword(auth, guestEmail, guestPassword);
//     const token = await userCredential.user.getIdToken();

//     // Store token in localStorage (like normal login)
//     localStorage.setItem("authToken", token);

//     console.log("✅ Logged in as Guest:", userCredential.user.email);
//     return { success: true, token };
//   } catch (error: any) {
//     console.error("❌ Guest login failed:", error.message);
//     return { success: false, error: error.message };
//   }
// };




// export default Auth;

import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import axios from "axios";
import { FaEye } from "react-icons/fa"; 
import { FaEyeLowVision } from "react-icons/fa6";
import { toast } from "@/components/ui/sonner";
import { auth } from "../lib/firebase";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  sendEmailVerification,
  signOut
} from "firebase/auth";

import { set } from "date-fns";
import { Cross, CrosshairIcon } from "lucide-react";

// 💡 Define your Django API endpoint
const DJANGO_API_BASE_URL = "http://localhost:8000/api/"; // Adjust as necessary

const Auth = () => {
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  // 💡 Added fields for custom User model
  const [occupation, setOccupation] = useState("");
  const [phone, setPhone] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [inputType, setInputType] = useState<"password" | "text">("password");
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [forgotPasswordMode, setForgotPasswordMode] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetMessage, setResetMessage] = useState<string | null>(null);

  const mapFirebaseError = (rawError: string): string => {
    if (rawError.includes("auth/invalid-email")) {
      return "Invalid email format. Please check your address.";
    }
    if (rawError.includes("auth/user-not-found") || rawError.includes("auth/wrong-password")) {
      return "Invalid email or password. Please try again.";
    }
    if (rawError.includes("auth/email-already-in-use")) {
      return "This email is already registered. Try logging in.";
    }
    if (rawError.includes("auth/weak-password")) {
      return "Password is too weak. Must be at least 6 characters.";
    }
    if (rawError.includes("profile setup incomplete")) {
        return "Registration successful, but profile setup failed. Please try again later.";
    }
    if(rawError.includes("auth/too-many-requests")){
        return "Too many failed attempts. Please try again later.";
    }
    if(rawError.includes("auth/invalid-credential")){
        return "User not found. Check the email address and try again.";
    }
    // Default fallback
    return "An unknown error occurred. Please check your internet connection." + rawError;
  };

  const handlePasswordReset = async (e: React.FormEvent) => {
    console.log("Handling password reset...");
    e.preventDefault();
    setError(null);
    setResetMessage(null);
    setLoading(true);
    const email = resetEmail; // Use the resetEmail state for password reset
    try {
        if (!email) {
            throw new Error("Please enter your email address above.");
        }
        console.log("Sending password reset email to:", email);
        await sendPasswordResetEmail(auth, email);
        
        const successMsg = `Password reset link sent to ${email}. Please check your inbox and your SPAM/JUNK to find the link.`;
        toast.success(successMsg);
        setResetMessage(successMsg);
        localStorage.setItem('resetSuccessMsg', successMsg);
        setForgotPasswordMode(false); // Move user back to login view

    } catch (err: any) {
        let errMsg = err.message;
        if (errMsg.includes("auth/user-not-found")) {
            errMsg = "User not found. Check the email address and try again.";
        }
        setError(errMsg);
    } finally {
        setLoading(false);
    }
  };

  // --- Utility to handle login (Unchanged) ---
  const handleLogin = async (e: React.FormEvent) => {
      e.preventDefault();
      setError(null);
      setLoading(true);

      try {
          const userCredential = await signInWithEmailAndPassword(auth, email, password);
          const token = await userCredential.user.getIdToken();
          
          const primaryStorage = rememberMe ? localStorage : sessionStorage;
          const secondaryStorage = rememberMe ? sessionStorage : localStorage; // The storage to clear
          
          primaryStorage.setItem("authToken", token);
          
          secondaryStorage.removeItem("authToken"); 
          
          
          console.log("✅ Logged in:", userCredential.user.email);
          toast.success("Login successful! Welcome back.");
          window.location.href = "/";
          
      }
      

      catch (err: any) {
          setError(mapFirebaseError(err.message));
      } finally {
          setLoading(false);
      }
  };

  // --- Signup Handler (Modified to sync with Django DB) ---
  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    if (password !== confirmPassword) { // Assuming confirmPassword is tracked
        setError("Passwords do not match.");
        setLoading(false);
        return; 
    }

    try {
      // 1. Create user in Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      const token = await user.getIdToken();
      
      console.log("✅ Signed up in Firebase:", user.email);

      // 2. Send data to Django to create custom User record
      await axios.post(
        `${DJANGO_API_BASE_URL}accounts/register/`, // 💡 Hypothetical Django endpoint for syncing
        {
          // Data to match your custom model fields
          firebase_uid: user.uid, 
          email: user.email,
          username: user.email, // Or whatever you set as the Django username field
          occupation: occupation,
          phone: phone,
          firstName: firstName,
          lastName: lastName,
          // You could also send the token, but it's often cleaner to rely on the Authorization header
        },
        {
          headers: {
            'Authorization': `Bearer ${token}` // Use the token to authenticate the DB sync request
          }
        }
      );

      console.log("✅ User synced to Django DB.");
      
      // 3. Store token and redirect
      localStorage.setItem("authToken", token);
      sessionStorage.removeItem("authToken");
      console.log("✅ Signed up and Synced:", user.email);
      toast.success("Signup successful! Welcome aboard.");
      window.location.href = "/dashboard";

    } catch (err: any) {
      // Log both Firebase and Axios errors
      const errorMessage = err.response?.data?.error || err.message;
      setError(`Signup failed: ${mapFirebaseError(errorMessage)}`);
    } finally {
      setLoading(false);
    }
  };

  
   const togglePasswordVisibility = () => {
    setInputType(prev => (prev === "password" ? "text" : "password"));
  };


  // --- Determine current form state ---
  const showPasswordInput = !forgotPasswordMode;
  const submitHandler = forgotPasswordMode ? handlePasswordReset : (isSignup ? handleSignup : handleLogin);
  const submitButtonText = loading ? "Please wait…" : (forgotPasswordMode ? "Send Reset Link" : (isSignup ? "Sign Up" : "Login"));


  return (
    // <div className="min-h-screen grid lg:grid-cols-2">
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left side - Form */}
      {/* <div className="relative hidden lg:block overflow-hidden"><CrosshairIcon className="absolute inset-0 w-full h-full object-cover" /></div> */}
      <div className="flex items-center justify-center p-8 bg-transparent" >
        <div className="w-full max-w-md space-y-8">
          {/* ... (Header remains the same) ... */}
          <div className="space-y-2">
            <h1 className="text-4xl font-bold text-foreground">
              {isSignup ? "Sign Up" : "Login"}
            </h1>
            <p className="text-muted-foreground">
              {isSignup
                ? "Create an account to get started"
                : "Enter your credentials to get in"}
            </p>
          </div>
          
          
          {/* 💡 Additional Fields for Signup */}
            {isSignup && (
                <>
                    {/* First Name Field */}
                    <div className="flex space-x-6 gap-4">
                    <div className="space-y-2 w-[45%]">
                        <Label htmlFor="firstName" className="text-foreground">
                            First Name
                        </Label>
                        <Input
                            id="firstName"
                            type="text"
                            placeholder="John"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            className="bg-muted/30 border-muted"
                        />
                    </div>
                    {/* Last Name Field */}
                    <div className="space-y-2 w-[45%]">
                        <Label htmlFor="lastName" className="text-foreground">
                            Last Name
                        </Label>
                        <Input
                            id="lastName"
                            type="text"
                            placeholder="Doe"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            className="bg-muted/30 border-muted"
                        />
                    </div>
                    </div>
                    {/* Occupation Field */}
                    <div className="space-y-2">
                        <Label htmlFor="occupation" className="text-foreground">
                            Occupation
                        </Label>
                        <Input
                            id="occupation"
                            type="text"
                            placeholder="Student, Healthcare Worker, etc."
                            value={occupation}
                            onChange={(e) => setOccupation(e.target.value)}
                            className="bg-muted/30 border-muted"
                        />
                    </div>
                    {/* Phone Field */}
                    <div className="space-y-2">
                        <Label htmlFor="phone" className="text-foreground">
                            Phone (Optional)
                        </Label>
                        <Input
                            id="phone"
                            type="tel"
                            placeholder="+91 98765 43210"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="bg-muted/30 border-muted"
                        />
                    </div>
                </>
            )}

          {!forgotPasswordMode && (
            <form
              onSubmit={isSignup ? handleSignup : handleLogin}
              className="space-y-6"
            >
              {/* Email Field */}
              <div className="space-y-2">
              <Label htmlFor="email" className="text-foreground">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="aimerpaix@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-muted/30 border-muted"
              />
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <Label htmlFor="password" className="text-foreground">
                Password
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  // 💡 Use the dynamic inputType state
                  type={inputType} 
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="bg-muted/30 border-muted pr-10" // Add padding to make room for the icon
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={togglePasswordVisibility}
                  className="absolute right-0 top-0 h-full px-3 py-1 text-foreground hover:bg-transparent"
                >
                  {/* 💡 Icon Toggle based on inputType */}
                  {inputType === "password" ? (
                    <span aria-label="Show password"><FaEye /></span>
                  ) : (
                    <span aria-label="Hide password"><FaEyeLowVision /></span>
                  )}
                </Button>
              </div>
            </div>
            {isSignup && (
              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-foreground">
                  Confirm Password
                </Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className="bg-muted/30 border-muted"
                />
              </div>
            )}

            {/* Remember Me Checkbox (Login Only) */}
            <div className="flex items-center justify-between space-x-2">
              {!isSignup && (
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="remember"
                    checked={rememberMe}
                    onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                  />
                  <label
                    htmlFor="remember"
                    className="text-sm font-medium text-foreground"
                  >
                    Remember me
                  </label>
                </div>
              )}
              <div className="flex items-center space-x-2">
                {!isSignup && (
                  <button
                    onClick={() => {
                      setForgotPasswordMode(!forgotPasswordMode);
                      setError(null);
                      setResetMessage(null);
                    }}
                    className="text-sm font-medium text-foreground hover:underline"
                    type="button"
                  >
                    {forgotPasswordMode ? "Back to Login" : "Forgot Password?"}
                  </button>
                )}
              </div>
            </div>
            

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-foreground text-background hover:bg-foreground/90 h-12 text-base font-medium"
            >
              {loading ? "Please wait…" : isSignup ? "Sign Up" : "Login"}
            </Button>
          </form>
          )}

          {/* Password Reset Form */}
          {forgotPasswordMode && (
            <form onSubmit={handlePasswordReset} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="resetEmail" className="text-foreground">
                  Enter your email to reset password
                </Label>
                <Input
                  id="resetEmail"
                  type="email"
                  placeholder="Enter your email"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  required
                  className="bg-muted/30 border-muted"
                />
              </div>
              <Button
                type="submit"
                disabled={loading}
                onClick={() => console.log("clicked the submit button")}
                className="w-full bg-foreground text-background hover:bg-foreground/90 h-12 text-base font-medium"
              >
                {loading ? "Please wait…" : "Reset Password"}
              </Button>
            </form>
          )}
          {error && (
              <p className="text-red-500 text-sm">{error}</p>
            )}

          {/* ... (Switch to Signup/Login remains the same) ... */}
          <div className="text-center text-sm">
            <span className="text-muted-foreground">
              {isSignup ? "Already have an account? " : "Not a member? "}
            </span>
            <button
              onClick={() => setIsSignup(!isSignup)}
              className="font-semibold text-foreground hover:underline"
            >
              {isSignup ? "Login" : "Create an account"}
            </button>
          </div>

          {!isSignup && (
            <div className="pt-4">
              <Link to="/assessment">
                <Button variant="outline" onClick={signInAsGuest} className="w-full">
                  Take Anonymous Assessment
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Right side - Hero Image (Unchanged) */}
      <div className="relative hidden lg:block overflow-hidden">
        <img
          //src={authBackground}
          src="https://plus.unsplash.com/premium_photo-1725597443913-41027ae706bc?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687"
          alt="Peaceful mountain landscape"
          className="absolute mr-0 inset-0 w-full h-full object-contain"
        />
        <div className="absolute inset-0 flex items-end justify-center pb-20 px-12">
          <h2 className="text-5xl font-light text-[#FDE5D4] text-start leading-tight">
            Be
            <br /> a Part of
            <br />
            Something
            <span className="font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent"> Beautiful</span>
          </h2>
        </div>
      </div>
    </div>
  );
};


// --- signInAsGuest (Assumes it's either moved or remains exported) ---
export const signInAsGuest = async () => {
    // ... (Your existing logic) ...
    try {
      const guestEmail = "guest@test.com";
      const guestPassword = "guest123"; 

      const userCredential = await signInWithEmailAndPassword(auth, guestEmail, guestPassword);
      const token = await userCredential.user.getIdToken();

      localStorage.setItem("authToken", token);

      console.log("✅ Logged in as Guest:", userCredential.user.email);
      return { success: true, token };
    } catch (error: any) {
      console.error("❌ Guest login failed:", error.message);
      return { success: false, error: error.message };
    }
};


export const getAuthToken = () => {
  // 1. Check persistent storage (Remember Me)
  const localToken = localStorage.getItem("authToken");
  if (localToken) return localToken;
  
  // 2. Check session storage (Temporary Session)
  const sessionToken = sessionStorage.getItem("authToken");
  if (sessionToken) return sessionToken;
  
  return null; // Return null if no token is found in either
};
export const isAuthenticated = () => {
    // Check for token presence in either location
    const token = getAuthToken();
    return !!token; // Returns true if token string exists, false otherwise
};

export const handleLogout = async () => {
    try {
        // 1. Clear the Firebase session (revokes client-side credential state)
        await signOut(auth); 

        // 2. Clear all local tokens (CRITICAL for full security)
        localStorage.removeItem("authToken");
        sessionStorage.removeItem("authToken");
        
        // 3. Clear any persisted user data (optional but good practice)
        localStorage.removeItem("userResponses");
        
        // 4. Optionally call the Django logout view to ensure the Django session is cleared 
        // if session cookies are also in use (though Firebase auth often bypasses this).
        await fetch('http://localhost:8000/accounts/logout/', { method: 'POST' }); 

        // 5. Redirect the user back to the login page
        window.location.href = "/auth"; 
        
    } catch (error) {
        console.error("Logout failed:", error);
        // Even if an error occurs, force-clear tokens and redirect
        localStorage.removeItem("authToken");
        sessionStorage.removeItem("authToken");
        window.location.href = "/auth"; 
    }
};

export default Auth;