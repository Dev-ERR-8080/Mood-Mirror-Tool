// import { useState, useEffect } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
// import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
// import { Label } from "@/components/ui/label";
// import { Progress } from "@/components/ui/progress";
// import Navigation from "@/components/Navigation";
// import { CheckCircle2, Loader2 } from "lucide-react";
// import { auth } from "../lib/firebase";
// import { signInAsGuest } from "./Auth";

// export const fetchQuestions = async () => {
//   const token = localStorage.getItem("authToken");
//   if (!token) {
//     throw new Error("No auth token found");
//   }

//   const response = await fetch("http://localhost:8000/api/assignment/get-questions/", {
//     method: "GET",
//     headers: {
//       "Content-Type": "application/json",
//       Authorization: `Bearer ${token}`,
//     },
//   });

//   if (!response.ok) {
//       const errorData = await response.json();
//       throw new Error(errorData.error || "Failed to fetch questions");
//   }

//   const data = await response.json();
//   return data;
// };

// const options = [
//   { value: "0", label: "Not at all", score: 0 },
//   { value: "1", label: "Several days", score: 1 },
//   { value: "2", label: "More than half the days", score: 2 },
//   { value: "3", label: "Nearly every day", score: 3 },
// ];

// const Assessment = () => {
//   const [questions, setQuestions] = useState<any[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);
//   const [currentQuestion, setCurrentQuestion] = useState(0);
//   const [answers, setAnswers] = useState<Record<string, string>>({});
//   const [answersList, setAnswersList] = useState([]);
//   const [selectedAnswer, setSelectedAnswer] = useState<string>("");
//   const navigate = useNavigate();

//   // ✅ Fetch questions when page loads
//   useEffect(() => {
//     const loadQuestions = async () => {
//       try {
//         const data = await fetchQuestions();
//         setQuestions(data.questions || data); // handle both {questions: [...]} or [...]
//         console.log("✅ Questions loaded:", data);
//       } catch (err: any) {
//         console.error("Error fetching questions:", err);
//         setError(err.message || "Failed to load questions");
//       } finally {
//         setLoading(false);
//       }
//     };
//     loadQuestions();
//   }, []);

//   const progress = questions.length ? ((currentQuestion + 1) / questions.length) * 100 : 0;

//   // const handleNext = () => {
//   //   if (selectedAnswer) {
//   //     const score = options.find(opt => opt.value === selectedAnswer)?.score || 0;
//   //     setAnswers({ ...answers, [questions[currentQuestion].id]: score });

//   //     if (currentQuestion < questions.length - 1) {
//   //       setCurrentQuestion(currentQuestion + 1);
//   //       setSelectedAnswer("");
//   //     } else {
//   //       const totalScore = Object.values({ ...answers, [questions[currentQuestion].id]: score })
//   //         .reduce((sum, val) => sum + val, 0);
//   //       localStorage.setItem("assessmentScore", totalScore.toString());
//   //       navigate("/results");
//   //     }
//   //   }
//   // };
// const handleNext = () => {
//   if (!selectedAnswer) return;

//   const selectedOption = options.find(opt => opt.value === selectedAnswer);
//   const questionText = questions[currentQuestion]?.text || "";

//   const currentAnswerPair = {
//     questionText,
//     answerLabel: selectedOption?.label || "Not answered",
//   };

//   // ✅ Use functional state update to always get latest state
//   setAnswersList(prevList => {
//     const newList = [...prevList, currentAnswerPair];

//     // If it's not the last question — move to next
//     if (currentQuestion < questions.length - 1) {
//       setCurrentQuestion(prev => prev + 1);
//       setSelectedAnswer("");
//     } 
//     else {
//       // ✅ FINAL QUESTION — process answers synchronously here
//       const finalAnswersMap = newList.reduce((map, item) => {
//         if (item.questionText) map[item.questionText] = item.answerLabel;
//         return map;
//       }, {});

//       console.log("🗂️ Final Answers Map:", finalAnswersMap);

//       localStorage.setItem("userResponses", JSON.stringify({
//         responses: finalAnswersMap,
//         totalQuestions: questions.length,
//         timestamp: new Date().toISOString(),
//       }));

//       // Optional scoring logic
//       const totalScore = newList.length;
//       localStorage.setItem("assessmentScore", totalScore.toString());

//       // ✅ Navigate *after* data is saved
//       navigate("/results");
//     }

//     // Always return the updated state
//     return newList;
//   });
// };





//   const handlePrevious = () => {
//     if (currentQuestion > 0) {
//       setCurrentQuestion(currentQuestion - 1);
//       const previousAnswer = answers[questions[currentQuestion - 1].id];
//       setSelectedAnswer(previousAnswer !== undefined ? previousAnswer.toString() : "");
//     }
//   };

//   // ✅ Show loading state
//   if (loading) {
//     return (
//       <div className="flex flex-col items-center justify-center min-h-screen bg-background">
//         <Loader2 className="w-10 h-10 text-primary animate-spin" />
//         <p className="text-muted-foreground mt-4">Loading questions...</p>
//       </div>
//     );
//   }

//   // ✅ Show error
//   if (error) {
//   let title = "Error";
//   let description = error;

//   if (error.includes("expired ExpiredIdTokenError")|| error.includes("Token has expired")) {
//     title = "Session Expired";
//     description = "Please log in to continue the assessment.";
//   } else if (error.includes("Authentication credentials were not provided")) {
//     title = "Authentication Required";
//     description = "You must be logged in to access the assessment. Please log in and try again.";
//   }else if(error.includes("Failed to fetch questions")) {
//     title = "Network Error";
//     description = "Unable to fetch questions. Please check your internet connection and try again.";
//   }else if (error.includes("No auth token found")) {
//     title = "Not Authenticated";
//     description = "You need to log in to access the assessment. Please log in and try again.";
//   }

 

//   return (
//     <div className="flex flex-col items-center justify-center min-h-screen bg-background">
//       <Card className="max-w-md w-full">
//         <CardHeader>
//           <CardTitle className="text-2xl">{title}</CardTitle>
//           <CardDescription>{description}</CardDescription>
//         </CardHeader>
//         <CardContent>
//           {error.includes("expired token") || error.includes("Token has expired") || error.includes("No auth token found") || error.includes("Invalid token") ? (
//             <div className="space-y-4 ">
//               <Link to="/auth">
//                 <Button  className="w-full">
//                   Login
//                 </Button>
//               </Link>
//               <CardTitle className="text-center p-1 text-muted-foreground text-lg">OR</CardTitle>
//               <Link to="/assessment">
//               <Button variant="outline" onClick={signInAsGuest} className="w-full">
//                   Take Anonymous Assessment
//                 </Button>
//               </Link>
//             </div>
//           ) : <Button onClick={() => window.location.reload()} className="w-full">
//               Retry
//             </Button>}
//         </CardContent>
//       </Card>
//     </div>
//   );
// }


//   // ✅ Handle empty question case
//   if (questions.length === 0) {
//     return (
//       <div className="flex flex-col items-center justify-center min-h-screen bg-background">
//         <p className="text-muted-foreground text-lg">No questions available.</p>
//       </div>
//     );
//   }

//   const question = questions[currentQuestion];

//   return (
//     <div className="min-h-screen bg-background">
//       <Navigation />
//       <div className="pt-32 pb-20 px-4">
//         <div className="container mx-auto max-w-3xl">
//           <div className="mb-8">
//             <h1 className="text-4xl font-bold mb-4">Mental Health Assessment</h1>
//             <p className="text-muted-foreground text-lg">
//               Over the last 2 weeks, how often have you been bothered by the following?
//             </p>
//           </div>

//           <div className="mb-8">
//             <div className="flex justify-between text-sm text-muted-foreground mb-2">
//               <span>Question {currentQuestion + 1} of {questions.length}</span>
//               <span>{Math.round(progress)}% Complete</span>
//             </div>
//             <Progress value={progress} className="h-2" />
//           </div>

//            <Card>
//             <CardHeader>
//               <CardTitle className="text-2xl">
//                 {questions[currentQuestion] || "Question text not available"}
//               </CardTitle>
//               <CardDescription>
//                 Select the option that best describes your experience
//               </CardDescription>
//             </CardHeader>

//             <CardContent className="space-y-6">
//               <RadioGroup value={selectedAnswer} onValueChange={setSelectedAnswer}>
//                 {options.map((option) => (
//                   <div
//                     key={option.value}
//                     className="flex items-center space-x-3 p-4 rounded-lg border border-border hover:border-primary/50 transition-colors cursor-pointer"
//                     onClick={() => setSelectedAnswer(option.value)}
//                   >
//                     <RadioGroupItem value={option.value} id={option.value} />
//                     <Label htmlFor={option.value} className="flex-1 cursor-pointer">
//                       {option.label}
//                     </Label>
//                     {selectedAnswer === option.value && <CheckCircle2 className="w-5 h-5 text-primary" />}
//                   </div>
//                 ))}
//               </RadioGroup>

//               <div className="flex gap-4 pt-4">
//                 <Button
//                   variant="outline"
//                   onClick={handlePrevious}
//                   disabled={currentQuestion === 0}
//                   className="flex-1"
//                 >
//                   Previous
//                 </Button>
//                 <Button
//                   onClick={handleNext}
//                   disabled={!selectedAnswer}
//                   className="flex-1"
//                 >
//                   {currentQuestion === questions.length - 1 ? "View Results" : "Next"}
//                 </Button>
//               </div>
//             </CardContent>
//           </Card>

//           <div className="mt-8 p-4 bg-muted/50 rounded-lg">
//             <p className="text-sm text-muted-foreground text-center">
//               Your responses are completely confidential. This assessment is based on validated
//               clinical questionnaires but is not a substitute for professional diagnosis.
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Assessment;
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import Navigation from "@/components/Navigation";
import { CheckCircle2, Loader2 } from "lucide-react";
import { auth } from "../lib/firebase";
import { getAuthToken, signInAsGuest } from "./Auth";
import { get } from "http";

// --- Types for clarity ---
interface AnswerPair {
    questionText: string;
    answerLabel: string;
}

// Exported utility to fetch questions
export const fetchQuestions = async () => {
 // ... (Your existing fetchQuestions logic) ...
  const token = getAuthToken();
  if (!token) {
    throw new Error("No auth token found");
  }

  const response = await fetch("http://localhost:8000/api/assignment/get-questions/", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || "Failed to fetch questions");
  }

  const data = await response.json();
  return data;
};

const options = [
    { value: "0", label: "Not at all", score: 0 },
    { value: "1", label: "Several days", score: 1 },
    { value: "2", label: "More than half the days", score: 2 },
    { value: "3", label: "Nearly every day", score: 3 },
];

const Assessment = () => {
    // NOTE: questions will be an array of STRINGS if coming from Gemini, not objects with a 'text' property.
    const [questions, setQuestions] = useState<string[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    
    // answers is deprecated/unused now, keeping it here for reference:
    // const [answers, setAnswers] = useState<Record<string, string>>({}); 
    
    // ✅ NEW STATE: Array of Question/Answer objects
    const [answersList, setAnswersList] = useState<AnswerPair[]>([]); 
    const [selectedAnswer, setSelectedAnswer] = useState<string>("");
    const navigate = useNavigate();

    // ✅ Fetch questions when page loads
    useEffect(() => {
        const loadQuestions = async () => {
            try {
                const data = await fetchQuestions();
                
                // Assuming the API returns an array of strings like ["Question 1 text?", "Question 2 text?", ...]
                const loadedQuestions = data.questions || data; 
                setQuestions(loadedQuestions);
                
                // Check local storage for existing answers for resuming (OPTIONAL)
                
            } catch (err: any) {
                console.error("Error fetching questions:", err);
                setError(err.message || "Failed to load questions");
            } finally {
                setLoading(false);
            }
        };
        loadQuestions();
    }, []);

    const progress = questions.length ? ((currentQuestion + 1) / questions.length) * 100 : 0;

    
    // --- FIX 1: Handle Next (Finalizes data structure) ---
    const handleNext = () => {
        if (!selectedAnswer) return;

        // ✅ FIX: Use the array element directly since it holds the string
        const questionText = questions[currentQuestion]; 

        const currentAnswerPair: AnswerPair = {
            questionText: questionText,
            answerLabel: options.find(opt => opt.value === selectedAnswer)?.label || "Not answered",
        };

        // 1. Check if we're moving forward or finishing
        if (currentQuestion < questions.length - 1) {
            
            // Intermediate Question: Update the list and move index forward
            setAnswersList(prevList => [...prevList, currentAnswerPair]); 
            setCurrentQuestion(prev => prev + 1);
            setSelectedAnswer("");
            
        } else {
            // 2. ✅ FINAL QUESTION: Process answers synchronously

            // Create the final list by combining the existing state with the LAST answer pair.
            const finalAnswersList = [...answersList, currentAnswerPair];
            
            // Convert the complete list into the final key-value map required by the backend
            const finalAnswersMap = finalAnswersList.reduce((map, item) => {
                if (item.questionText) {
                    map[item.questionText] = item.answerLabel;
                }
                return map;
            }, {} as Record<string, string>); // Use type assertion for clarity

            // 3. Save the COMPLETE map to localStorage
            localStorage.setItem("userResponses", JSON.stringify({
                responses: finalAnswersMap,
                totalQuestions: questions.length,
                timestamp: new Date().toISOString(),
            }));

            // Optional scoring logic (total number of questions answered)
            const totalScore = Object.keys(finalAnswersMap).length; 
            localStorage.setItem("assessmentScore", totalScore.toString());

            // 4. Navigate
            navigate("/results");
        }
    };


    // --- FIX 2: Handle Previous (Retrieves previous answer from answersList) ---
    const handlePrevious = () => {
        if (currentQuestion > 0) {
            // 1. Move the index back
            const previousIndex = currentQuestion - 1;
            setCurrentQuestion(previousIndex);
            
            // 2. Find the question text for the PREVIOUS index
            const previousQuestionText = questions[previousIndex];
            
            // 3. Find the answer for that question in the answersList
            const previousAnswer = answersList.find(
                pair => pair.questionText === previousQuestionText
            );

            // 4. Set the selected answer for the user to see/edit
            setSelectedAnswer(
                options.find(opt => opt.label === previousAnswer?.answerLabel)?.value || ""
            );
            
            // 5. Remove the current question's answer from the list (since the user is editing the previous one)
            // This prevents duplicate saving when the user clicks 'Next' again.
            setAnswersList(prevList => prevList.slice(0, prevList.length - 1));
        }
    };


    // ✅ Show loading state and error state (Unchanged)
    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-background">
                <Loader2 className="w-10 h-10 text-primary animate-spin" />
                <p className="text-muted-foreground mt-4">Loading questions...</p>
            </div>
        );
    }
    
    if (error) {
        // ... (Error handling UI logic remains the same) ...
        let title = "Error";
        let description = error;
        // ... (Error categorization logic) ...
        
        if (error.includes("expired ExpiredIdTokenError")|| error.includes("Token has expired")) {
            title = "Session Expired";
            description = "Please log in to continue the assessment.";
        } else if (error.includes("Authentication credentials were not provided")) {
            title = "Authentication Required";
            description = "You must be logged in to access the assessment. Please log in and try again.";
        }else if(error.includes("Failed to fetch questions")) {
            title = "Network Error";
            description = "Unable to fetch questions. Please check your internet connection and try again.";
        }else if (error.includes("No auth token found")) {
            title = "Not Authenticated";
            description = "You need to log in to access the assessment. Please log in and try again.";
        }
        
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-background">
                <Card className="max-w-md w-full">
                    <CardHeader>
                        <CardTitle className="text-2xl">{title}</CardTitle>
                        <CardDescription>{description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {error.includes("ExpiredIdTokenError") || error.includes("Token has expired") || error.includes("No auth token found") || error.includes("Invalid token")  ? (
                            <div className="space-y-4 ">
                                <Link to="/auth">
                                    <Button  className="w-full">
                                        Login
                                    </Button>
                                </Link>
                                <CardTitle className="text-center p-1 text-muted-foreground text-lg">OR</CardTitle>
                                <Link to="/assessment">
                                    <Button variant="outline" onClick={signInAsGuest} className="w-full">
                                        Take Anonymous Assessment
                                    </Button>
                                </Link>
                            </div>
                        ) : <Button onClick={() => window.location.reload()} className="w-full">
                            Retry
                        </Button>}
                    </CardContent>
                </Card>
            </div>
        );
    }


    // ✅ Handle empty question case
    if (questions.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-background">
                <p className="text-muted-foreground text-lg">No questions available.</p>
            </div>
        );
    }

    // --- Main Render ---
    const question = questions[currentQuestion]; // The current question text

    return (
        <div className="min-h-screen bg-background">
            <Navigation />
            <div className="pt-32 pb-20 px-4">
                <div className="container mx-auto max-w-3xl">
                    <div className="mb-8">
                        <h1 className="text-4xl font-bold mb-4">Mental Health Assessment</h1>
                        <p className="text-muted-foreground text-lg">
                            Over the last 2 weeks, how often have you been bothered by the following?
                        </p>
                    </div>

                    <div className="mb-8">
                        <div className="flex justify-between text-sm text-muted-foreground mb-2">
                            <span>Question {currentQuestion + 1} of {questions.length}</span>
                            <span>{Math.round(progress)}% Complete</span>
                        </div>
                        <Progress value={progress} className="h-2" />
                    </div>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-2xl">
                                {/* ✅ FIX 3: Use the array element directly */}
                                {question || "Question text not available"} 
                            </CardTitle>
                            <CardDescription>
                                Select the option that best describes your experience
                            </CardDescription>
                        </CardHeader>

                        <CardContent className="space-y-6">
                            <RadioGroup value={selectedAnswer} onValueChange={setSelectedAnswer}>
                                {options.map((option) => (
                                    <div
                                        key={option.value}
                                        className="flex items-center space-x-3 p-4 rounded-lg border border-border hover:border-primary/50 transition-colors cursor-pointer"
                                        onClick={() => setSelectedAnswer(option.value)}
                                    >
                                        <RadioGroupItem value={option.value} id={option.value} />
                                        <Label htmlFor={option.value} className="flex-1 cursor-pointer">
                                            {option.label}
                                        </Label>
                                        {selectedAnswer === option.value && <CheckCircle2 className="w-5 h-5 text-primary" />}
                                    </div>
                                ))}
                            </RadioGroup>

                            <div className="flex gap-4 pt-4">
                                <Button
                                    variant="outline"
                                    onClick={handlePrevious}
                                    disabled={currentQuestion === 0}
                                    className="flex-1"
                                >
                                    Previous
                                </Button>
                                <Button
                                    onClick={handleNext}
                                    disabled={!selectedAnswer}
                                    className="flex-1"
                                >
                                    {currentQuestion === questions.length - 1 ? "View Results" : "Next"}
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="mt-8 p-4 bg-muted/50 rounded-lg">
                        <p className="text-sm text-muted-foreground text-center">
                            Your responses are completely confidential. This assessment is based on validated
                            clinical questionnaires but is not a substitute for professional diagnosis.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Assessment;