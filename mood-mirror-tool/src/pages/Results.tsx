// import React, { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
// import Navigation from "@/components/Navigation";
// import { Heart, TrendingUp, Phone, BookOpen, ArrowRight } from "lucide-react";

// type SeverityLevel = "minimal" | "mild" | "moderate" | "severe";

// interface ResultData {
//   level: SeverityLevel;
//   title: string;
//   description: string;
//   color: string;
//   recommendations: string[];
// }

// const Results = () => {
//   const [score, setScore] = useState<number>(0);
//   const [loading, setLoading] = useState<boolean>(true);
//   const [error, setError] = useState<string | null>(null);

//   const token = localStorage.getItem("authToken");
//   const userResponses = JSON.parse(localStorage.getItem("userResponses") || "{}").responses || {};
//   const questionText = Object.keys(userResponses).slice(-1)[0];
//   const selectedOptionLabel = userResponses[questionText];

//   // ✅ Fetch score and analyze results
//   // useEffect(() => {
//   //   const fetchAnalysis = async () => {
//   //     try {
//   //       setLoading(true);

//   //       // Load stored score from localStorage
//   //       const savedScore = localStorage.getItem("assessmentScore");
//   //       if (savedScore) {
//   //         setScore(parseInt(savedScore));
//   //       }

//   //       // Send responses to backend for analysis
//   //       const response = await fetch("http://localhost:8000/api/assignment/analyze/", {
//   //         method: "POST",
//   //         headers: {
//   //           "Content-Type": "application/json",
//   //           ...(token ? { Authorization: `Bearer ${token}` } : {}), // anonymous safe
//   //         },
//   //         body: JSON.stringify({
//   //           responses: {
//   //             ...userResponses,
//   //             [questionText]: selectedOptionLabel?.label,
//   //           },
//   //         }),
//   //       });

//   //       if (!response.ok) {
//   //         const data = await response.json();
//   //         throw new Error(data.error || "Failed to analyze results");
//   //       }

//   //       // Optionally: handle analysis response from backend
//   //       await response.json();
//   //     } catch (err: any) {
//   //       console.error("❌ Analysis failed:", err);
//   //       setError(err.message || "An unexpected error occurred");
//   //     } finally {
//   //       setLoading(false);
//   //     }
//   //   };

//   //   fetchAnalysis();
//   // }, [token]);

//   // ✅ UI helper function
//   const getResultData = (score: number): ResultData => {
//     if (score <= 6) {
//       return {
//         level: "minimal",
//         title: "Minimal Symptoms",
//         description:
//           "Your responses suggest minimal symptoms of anxiety or depression. You're doing well overall, but it's always good to maintain healthy habits.",
//         color: "text-secondary",
//         recommendations: [
//           "Continue your current self-care practices",
//           "Practice mindfulness and meditation",
//           "Maintain regular exercise and healthy sleep habits",
//           "Stay connected with friends and family",
//         ],
//       };
//     } else if (score <= 12) {
//       return {
//         level: "mild",
//         title: "Mild Symptoms",
//         description:
//           "Your responses indicate mild symptoms. This is common and manageable with some lifestyle adjustments and self-care practices.",
//         color: "text-primary",
//         recommendations: [
//           "Consider starting a mood journal",
//           "Increase physical activity and outdoor time",
//           "Practice stress management techniques",
//           "Consider talking to a counselor for support",
//         ],
//       };
//     } else if (score <= 18) {
//       return {
//         level: "moderate",
//         title: "Moderate Symptoms",
//         description:
//           "Your responses suggest moderate symptoms that may be impacting your daily life. Professional support could be very beneficial.",
//         color: "text-accent",
//         recommendations: [
//           "Schedule an appointment with a mental health professional",
//           "Consider therapy or counseling",
//           "Explore stress reduction activities",
//           "Reach out to trusted friends or family",
//           "Review your work-life balance",
//         ],
//       };
//     } else {
//       return {
//         level: "severe",
//         title: "Significant Symptoms",
//         description:
//           "Your responses indicate significant symptoms. We strongly recommend seeking professional help soon. You don't have to face this alone.",
//         color: "text-destructive",
//         recommendations: [
//           "Contact a mental health professional immediately",
//           "Reach out to a crisis helpline if needed",
//           "Consider consulting your primary care physician",
//           "Connect with support groups",
//           "Inform someone you trust about how you're feeling",
//         ],
//       };
//     }
//   };

//   const resultData = getResultData(score);

//   // ✅ Handle loading & error states
//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-background">
//         <p className="text-lg text-muted-foreground">Analyzing your responses...</p>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-background">
//         <p className="text-destructive text-lg">Error: {error}</p>
//       </div>
//     );
//   }

//   // ✅ Main results UI
//   return (
//     <div className="min-h-screen bg-background">
//       <Navigation />

//       <div className="pt-32 pb-20 px-4">
//         <div className="container mx-auto max-w-4xl">
//           <div className="text-center mb-12">
//             <h1 className="text-4xl font-bold mb-4">Your Assessment Results</h1>
//             <p className="text-muted-foreground text-lg">
//               Based on your responses, here's what we found
//             </p>
//           </div>

//           <Card className="mb-8 border-2">
//             <CardHeader className="text-center pb-4">
//               <div className={`text-6xl font-bold mb-2 ${resultData.color}`}>
//                 {score}/24
//               </div>
//               <CardTitle className="text-3xl mb-2">{resultData.title}</CardTitle>
//               <CardDescription className="text-base">
//                 {resultData.description}
//               </CardDescription>
//             </CardHeader>
//           </Card>

//           <div className="grid md:grid-cols-2 gap-6 mb-8">
//             <Card>
//               <CardHeader>
//                 <Heart className="w-8 h-8 text-primary mb-2" />
//                 <CardTitle>Recommendations</CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <ul className="space-y-3">
//                   {resultData.recommendations.map((rec, i) => (
//                     <li key={i} className="flex items-start gap-2">
//                       <ArrowRight className="w-5 h-5 text-primary shrink-0 mt-0.5" />
//                       <span className="text-sm">{rec}</span>
//                     </li>
//                   ))}
//                 </ul>
//               </CardContent>
//             </Card>

//             <Card>
//               <CardHeader>
//                 <TrendingUp className="w-8 h-8 text-secondary mb-2" />
//                 <CardTitle>Next Steps</CardTitle>
//               </CardHeader>
//               <CardContent className="space-y-4">
//                 <Link to="/resources">
//                   <Button variant="outline" className="w-full justify-start">
//                     <BookOpen className="w-4 h-4 mr-2" />
//                     Browse Mental Health Resources
//                   </Button>
//                 </Link>
//                 <Link to="/dashboard">
//                   <Button variant="outline" className="w-full justify-start">
//                     <TrendingUp className="w-4 h-4 mr-2" />
//                     Track Your Progress
//                   </Button>
//                 </Link>
//                 <a href="tel:988">
//                   <Button variant="outline" className="w-full justify-start">
//                     <Phone className="w-4 h-4 mr-2" />
//                     988 - Crisis Helpline
//                   </Button>
//                 </a>
//               </CardContent>
//             </Card>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Results;


import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import { Heart, TrendingUp, Phone, BookOpen, ArrowRight } from "lucide-react";
import { getAuthToken } from "./Auth";

type SeverityLevel = "minimal" | "mild" | "moderate" | "severe";

interface AnalysisResult {
    score: number;
    level: SeverityLevel;
    title: string;
    description: string;
    recommendations: string[];
}

// 💡 The data structure we expect back from the Django API
interface ResultData extends AnalysisResult {
    color: string;
}

const Results = () => {
    const [score, setScore] = useState<number>(0);
    const [analysisData, setAnalysisData] = useState<Omit<ResultData, 'score'>>({
        level: "minimal", title: "Analyzing...", description: "Please wait...", color: "text-muted", recommendations: [],
    });
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const token = getAuthToken();
    
    // Retrieve ALL saved responses, not just the last one
    const userResponsesData = JSON.parse(localStorage.getItem("userResponses") || "{}");
    console.log("📝 Retrieved user responses from localStorage:", userResponsesData);
    // Use the comprehensive responses object which contains questionText: selectedOptionLabel
    const allResponses = userResponsesData.responses || {}; 
    const isAnonymous = !token; // Check if the user is authenticated

    // ✅ Fetch score and analyze results
    useEffect(() => {
        const fetchAnalysis = async () => {
            setLoading(true);

            // 1. Prepare data for the backend
            // The backend needs the full mapping of Question Text to Selected Label
            const payload = {
                responses: allResponses,
                isAnonymous: isAnonymous,
            };
            console.log("📤 Sending responses for analysis:", payload);

            try {
                // 2. Send responses to backend for analysis and saving
                const response = await fetch("http://localhost:8000/api/assignment/analyze/", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        ...(token ? { Authorization: `Bearer ${token}` } : {}), // anonymous safe
                    },
                    body: JSON.stringify(payload),
                });

                if (!response.ok) {
                    const data = await response.json();
                    throw new Error(data.error || "Failed to analyze results");
                }

                // 3. Receive full analysis and score from the backend
                const data: AnalysisResult = await response.json(); 

                // 4. Update state with data from the API
                setScore(data.score);
                
                // Helper to determine color based on the level returned by the API
                const getColor = (level: SeverityLevel) => {
                    switch (level) {
                        case 'minimal': return 'text-secondary';
                        case 'mild': return 'text-primary';
                        case 'moderate': return 'text-accent';
                        case 'severe': return 'text-destructive';
                        default: return 'text-muted-foreground';
                    }
                };

                setAnalysisData({
                    level: data.level,
                    title: data.title,
                    description: data.description,
                    recommendations: data.recommendations,
                    color: getColor(data.level),
                });

            } catch (err: any) {
                console.error("❌ Analysis failed:", err);
                setError(err.message || "An unexpected error occurred during analysis");
            } finally {
                setLoading(false);
                // Clean up local storage after analysis/saving (optional but recommended)
                // localStorage.removeItem("userResponses");
                // localStorage.removeItem("assessmentScore"); 
            }
        };

        if (Object.keys(allResponses).length > 0) {
            fetchAnalysis();
        } else {
            // Handle case where assessment was started but no responses found
            setError("No assessment responses found. Please start a new assessment.");
            setLoading(false);
        }

    }, [token]); 
    // Dependency array ensures this runs once per load or when the token changes

    // Use state data for UI rendering
    const resultData = analysisData as ResultData; 

    // ✅ Handle loading & error states
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background">
                <p className="text-lg text-muted-foreground">Analyzing your responses...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background">
                <p className="text-destructive text-lg">Error: {error}</p>
            </div>
        );
    }
    
    // ... rest of the component remains the same ...

    return (
        <div className="min-h-screen bg-background">
            <Navigation />

            <div className="pt-32 pb-20 px-4">
                <div className="container mx-auto max-w-4xl">
                    <div className="text-center mb-12">
                        <h1 className="text-4xl font-bold mb-4">Your Assessment Results</h1>
                        <p className="text-muted-foreground text-lg">
                            Based on your responses, here's what we found
                        </p>
                    </div>

                    <Card className="mb-10 border-2">
                        <CardHeader className="text-center pb-4">
                            {/* Score Display (Uses score state and color from analysisData) */}
                            <div className={`text-6xl font-bold mb-2 ${resultData.color}`}>
                                {score}/24
                            </div>
                            <CardTitle className="text-3xl mb-2">{resultData.title}</CardTitle>
                            <CardDescription className="text-base text-pretty text-start p-4 ">
                                {resultData.description}
                            </CardDescription>
                        </CardHeader>
                    </Card>

                    <div className="grid md:grid-cols-2 gap-6 mb-8">
                        <Card>
                            <CardHeader>
                                <Heart className="w-8 h-8 text-primary mb-2" />
                                <CardTitle>Recommendations</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <ul className="space-y-3">
                                    {resultData.recommendations.map((rec, i) => (
                                        <li key={i} className="flex items-start gap-2">
                                            <ArrowRight className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                                            <span className="text-sm">{rec}</span>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <TrendingUp className="w-8 h-8 text-secondary mb-2" />
                                <CardTitle>Next Steps</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <Link to="/resources">
                                    <Button variant="outline" className="w-full justify-start">
                                        <BookOpen className="w-4 h-4 mr-2" />
                                        Browse Mental Health Resources
                                    </Button>
                                </Link>
                                <Link to="/dashboard">
                                    <Button variant="outline" className="w-full justify-start">
                                        <TrendingUp className="w-4 h-4 mr-2" />
                                        Track Your Progress
                                    </Button>
                                </Link>
                                <a href="tel:988">
                                    <Button variant="outline" className="w-full justify-start">
                                        <Phone className="w-4 h-4 mr-2" />
                                        988 - Crisis Helpline
                                    </Button>
                                </a>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Results;