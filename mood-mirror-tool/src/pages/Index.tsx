import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import { Brain, Heart, Shield, TrendingUp, Phone, Users } from "lucide-react";
import heroImage from "@/assets/hero-mindful.jpg";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            background: "var(--gradient-hero)",
          }}
        />
        <div className="container mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Your Journey to{" "}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Mental Wellness
                </span>{" "}
                Starts Here
              </h1>
              <p className="text-lg text-muted-foreground">
                Take a confidential self-assessment to understand your mental health better. 
                Get personalized guidance, resources, and support tailored to your needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/assessment">
                  <Button size="lg" className="w-full sm:w-auto">
                    Start Assessment
                  </Button>
                </Link>
                <Link to="/resources">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto">
                    View Resources
                  </Button>
                </Link>
              </div>
              <p className="text-sm text-muted-foreground flex items-center gap-2">
                <Shield className="w-4 h-4 text-primary" />
                100% Confidential & Anonymous
              </p>
            </div>
            <div className="relative">
              <img 
                src={heroImage} 
                alt="Mental wellness journey" 
                className="rounded-2xl shadow-[var(--shadow-soft)] w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How MindMirror Supports You
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Comprehensive tools and resources designed to help you understand 
              and improve your mental well-being
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="border-primary/20">
              <CardHeader>
                <Brain className="w-10 h-10 text-primary mb-2" />
                <CardTitle>Self-Assessment</CardTitle>
                <CardDescription>
                  Evidence-based questionnaires to help identify your mental health status
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-secondary/20">
              <CardHeader>
                <Heart className="w-10 h-10 text-secondary mb-2" />
                <CardTitle>Personalized Guidance</CardTitle>
                <CardDescription>
                  Receive tailored recommendations based on your assessment results
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-accent/20">
              <CardHeader>
                <TrendingUp className="w-10 h-10 text-accent mb-2" />
                <CardTitle>Progress Tracking</CardTitle>
                <CardDescription>
                  Monitor your mental wellness journey over time with visual insights
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-primary/20">
              <CardHeader>
                <Shield className="w-10 h-10 text-primary mb-2" />
                <CardTitle>Complete Privacy</CardTitle>
                <CardDescription>
                  Your data is encrypted and never shared. Use anonymously if you prefer
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-secondary/20">
              <CardHeader>
                <Users className="w-10 h-10 text-secondary mb-2" />
                <CardTitle>Professional Resources</CardTitle>
                <CardDescription>
                  Access verified therapists, counselors, and support groups in your area
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-accent/20">
              <CardHeader>
                <Phone className="w-10 h-10 text-accent mb-2" />
                <CardTitle>24/7 Support</CardTitle>
                <CardDescription>
                  Immediate access to crisis helplines and emergency mental health services
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Simple Steps to Better Mental Health
            </h2>
          </div>
          
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex gap-6 items-start">
              <div className="bg-primary text-primary-foreground rounded-full w-12 h-12 flex items-center justify-center font-bold text-xl shrink-0">
                1
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Take the Assessment</h3>
                <p className="text-muted-foreground">
                  Answer a series of carefully designed questions about your mood, stress levels, 
                  and daily experiences. Takes about 5-10 minutes.
                </p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="bg-secondary text-secondary-foreground rounded-full w-12 h-12 flex items-center justify-center font-bold text-xl shrink-0">
                2
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Get Your Results</h3>
                <p className="text-muted-foreground">
                  Receive a personalized report with insights about your mental well-being 
                  and areas that may need attention.
                </p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="bg-accent text-accent-foreground rounded-full w-12 h-12 flex items-center justify-center font-bold text-xl shrink-0">
                3
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Follow Your Plan</h3>
                <p className="text-muted-foreground">
                  Access tailored resources, exercises, and professional support options. 
                  Track your progress and adjust as needed.
                </p>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link to="/assessment">
              <Button size="lg">
                Begin Your Journey
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            You Don't Have to Face This Alone
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            Whether you're feeling overwhelmed, anxious, or just need someone to talk to, 
            we're here to help guide you toward the support you need.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/assessment">
              <Button size="lg">
                Take Free Assessment
              </Button>
            </Link>
            <Link to="/resources">
              <Button size="lg" variant="secondary">
                Find Support Now
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border">
        <div className="container mx-auto text-center text-sm text-muted-foreground">
          <p className="mb-2">
            <strong>Disclaimer:</strong> MindMirror is not a diagnostic tool and does not replace professional mental health care.
          </p>
          <p>
            If you're experiencing a mental health crisis, please contact emergency services or a crisis helpline immediately.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
