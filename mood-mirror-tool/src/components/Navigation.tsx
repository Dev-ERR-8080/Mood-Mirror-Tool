import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Brain, LogOut, Heart, Microwave } from "lucide-react";
import { useEffect, useState } from "react";
import { isAuthenticated } from "@/pages/Auth";
import { handleLogout } from "@/pages/Auth";
import { Menubar } from "./ui/menubar";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  useEffect(() => {
        // Check authentication status whenever the component mounts or updates
        setIsLoggedIn(isAuthenticated());
    }, []);


  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
            <Microwave className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              MindMirror
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-foreground hover:text-primary transition-colors">
              Home
            </Link>
            <Link to="/assessment" className="text-foreground hover:text-primary transition-colors">
              Assessment
            </Link>
            <Link to="/resources" className="text-foreground hover:text-primary transition-colors">
              Resources
            </Link>
            {/* <Link to="/dashboard" className="text-foreground hover:text-primary transition-colors">
              Dashboard
            </Link> */}
              {isLoggedIn ? (
                        <>
                            {/* State: LOGGED IN */}
                            <Link to="/dashboard" className="text-foreground hover:text-primary transition-colors">Dashboard</Link>
                            <Button onClick={handleLogout} variant="destructive">
                                Logout <LogOut className="ml-2 h-4 w-4" />
                            </Button>
                        </>
                    ) : (
                        <>
                            {/* State: LOGGED OUT */}
                            <Link to="/auth">
                                <Button variant="default">Login / Sign Up</Button>
                            </Link>                            
                        </>
                    )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-foreground"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-border flex flex-col gap-4">
            <Link
              to="/"
              className="text-foreground hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/assessment"
              className="text-foreground hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Assessment
            </Link>
            <Link
              to="/resources"
              className="text-foreground hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Resources
            </Link>
            <Link
              to="/dashboard"
              className="text-foreground hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Dashboard
            </Link>
            <Link to="/auth" onClick={() => setIsMenuOpen(false)}>
              <Button size="sm" className="w-full">Get Started</Button>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
