// import { useState } from "react";
// import Navigation from "@/components/Navigation";
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Textarea } from "@/components/ui/textarea";
// import { TrendingUp, Calendar, BookOpen, Heart } from "lucide-react";
// import { Link } from "react-router-dom";

// const Dashboard = () => {
//   const [journalEntry, setJournalEntry] = useState("");
//   const [entries, setEntries] = useState<Array<{ date: string; mood: string; entry: string }>>([]);

//   const handleSaveEntry = () => {
//     if (journalEntry.trim()) {
//       const newEntry = {
//         date: new Date().toLocaleDateString(),
//         mood: "Neutral", // Could be enhanced with mood selector
//         entry: journalEntry,
//       };
//       setEntries([newEntry, ...entries]);
//       setJournalEntry("");
//     }
//   };

//   return (
//     <div className="min-h-screen bg-background">
//       <Navigation />
      
//       <div className="pt-32 pb-20 px-4">
//         <div className="container mx-auto max-w-6xl">
//           <div className="mb-8">
//             <h1 className="text-4xl font-bold mb-2">Your Wellness Dashboard</h1>
//             <p className="text-muted-foreground text-lg">
//               Track your mental health journey and progress over time
//             </p>
//           </div>

//           <div className="grid md:grid-cols-3 gap-6 mb-8">
//             <Card>
//               <CardHeader>
//                 <TrendingUp className="w-8 h-8 text-primary mb-2" />
//                 <CardTitle>Progress</CardTitle>
//                 <CardDescription>Your wellness journey</CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <div className="text-3xl font-bold text-primary mb-2">--</div>
//                 <p className="text-sm text-muted-foreground">
//                   Take your first assessment to start tracking
//                 </p>
//               </CardContent>
//             </Card>

//             <Card>
//               <CardHeader>
//                 <Calendar className="w-8 h-8 text-secondary mb-2" />
//                 <CardTitle>Check-ins</CardTitle>
//                 <CardDescription>This month</CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <div className="text-3xl font-bold text-secondary mb-2">{entries.length}</div>
//                 <p className="text-sm text-muted-foreground">
//                   Journal entries recorded
//                 </p>
//               </CardContent>
//             </Card>

//             <Card>
//               <CardHeader>
//                 <Heart className="w-8 h-8 text-accent mb-2" />
//                 <CardTitle>Mood</CardTitle>
//                 <CardDescription>Current status</CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <div className="text-3xl font-bold text-accent mb-2">--</div>
//                 <p className="text-sm text-muted-foreground">
//                   Add a journal entry to log your mood
//                 </p>
//               </CardContent>
//             </Card>
//           </div>

//           <div className="grid md:grid-cols-2 gap-6">
//             <Card>
//               <CardHeader>
//                 <BookOpen className="w-8 h-8 text-primary mb-2" />
//                 <CardTitle>Mood Journal</CardTitle>
//                 <CardDescription>
//                   Write about your thoughts and feelings
//                 </CardDescription>
//               </CardHeader>
//               <CardContent className="space-y-4">
//                 <Textarea
//                   placeholder="How are you feeling today? What's on your mind?"
//                   value={journalEntry}
//                   onChange={(e) => setJournalEntry(e.target.value)}
//                   rows={6}
//                   className="resize-none"
//                 />
//                 <Button onClick={handleSaveEntry} className="w-full">
//                   Save Entry
//                 </Button>
//               </CardContent>
//             </Card>

//             <Card>
//               <CardHeader>
//                 <CardTitle>Recent Entries</CardTitle>
//                 <CardDescription>Your latest journal entries</CardDescription>
//               </CardHeader>
//               <CardContent>
//                 {entries.length === 0 ? (
//                   <p className="text-muted-foreground text-center py-8">
//                     No entries yet. Start journaling to track your progress!
//                   </p>
//                 ) : (
//                   <div className="space-y-4">
//                     {entries.slice(0, 3).map((entry, index) => (
//                       <div key={index} className="p-4 rounded-lg bg-muted/50 border border-border">
//                         <div className="flex justify-between items-start mb-2">
//                           <span className="text-sm font-medium">{entry.date}</span>
//                           <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary">
//                             {entry.mood}
//                           </span>
//                         </div>
//                         <p className="text-sm text-muted-foreground line-clamp-3">
//                           {entry.entry}
//                         </p>
//                       </div>
//                     ))}
//                   </div>
//                 )}
//               </CardContent>
//             </Card>
//           </div>

//           <Card className="mt-6">
//             <CardHeader>
//               <CardTitle>Quick Actions</CardTitle>
//             </CardHeader>
//             <CardContent className="flex flex-wrap gap-4">
//               <Link to="/assessment">
//                 <Button variant="outline">
//                   Take New Assessment
//                 </Button>
//               </Link>
//               <Link to="/resources">
//                 <Button variant="outline">
//                   Browse Resources
//                 </Button>
//               </Link>
//               <Button variant="outline">
//                 View Progress Chart
//               </Button>
//             </CardContent>
//           </Card>

//           <div className="mt-8 p-6 bg-muted/30 rounded-lg">
//             <h3 className="font-semibold mb-2">💡 Pro Tip</h3>
//             <p className="text-sm text-muted-foreground">
//               Regular check-ins and journaling can help you identify patterns in your mental health. 
//               Try to log your mood at least once a day for the most accurate tracking.
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;


import { useState, useEffect, useCallback } from "react";
import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { TrendingUp, Calendar, BookOpen, Heart, Loader2, History, HeartPulseIcon, HeartIcon } from "lucide-react"; // Added History, Loader2
import { Link } from "react-router-dom";
import { ContextMenu, ContextMenuContent } from "@radix-ui/react-context-menu";
import { DropdownMenu, DropdownMenuItem } from "@radix-ui/react-dropdown-menu";
import { DropdownMenuContent } from "@/components/ui/dropdown-menu";
import { get } from "http";
import { getAuthToken } from "./Auth";

// 💡 Define Interfaces for Backend Data
interface JournalEntry {
  id: number;
  date: string;
  mood: string;
  notes: string;
}

interface TestEntry {
  id: number;
  test_id: string;
  total_score: number;
  date_taken: string;
  mode: string;
}

const API_BASE_URL = "http://localhost:8000/api/history/"; 

const Dashboard = () => {
    const [journalEntry, setJournalEntry] = useState("");
    const [journalEntries, setJournalEntries] = useState<JournalEntry[]>([]);
    const [testHistory, setTestHistory] = useState<TestEntry[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [selectedMood, setSelectedMood] = useState<string>("");

    // Get token for authenticated API calls
    const token = getAuthToken();
    console.log("Dashboard auth token:", token);
    // Check if user is logged in
    if (!token && loading) {
        // If no token, user should be redirected to auth/login page
        // You would typically handle this with a Router check, but for simplicity:
        // setError("Authentication required. Please log in.");
        // setLoading(false);
    }

    // --- Data Fetching Functions ---
    const fetchJournal = useCallback(async () => {
        try {
            const response = await fetch(`${API_BASE_URL}mood-journal/`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            if (!response.ok) throw new Error("Failed to fetch journal.");
            const data: JournalEntry[] = await response.json();
            setJournalEntries(data);
        } catch (err: any) {
            console.error("Journal fetch error:", err);
            setError("Failed to load journal entries.");
        }
    }, [token]);

    // Function to fetch test history
    const fetchHistory = useCallback(async () => {
        try {
            const response = await fetch(`${API_BASE_URL}user-tests/`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            if (!response.ok) throw new Error("Failed to fetch test history.");
            const data: TestEntry[] = await response.json();
            setTestHistory(data);
        } catch (err: any) {
            console.error("History fetch error:", err);
            // Don't set a major error for this, just set an empty state
        }
    }, [token]);

    // Effect to run on component mount
    useEffect(() => {
        if (token) {
            const loadAllData = async () => {
                setLoading(true);
                await Promise.all([fetchJournal(), fetchHistory()]);
                setLoading(false);
            };
            loadAllData();
        } else {
             setLoading(false);
             // Handle case where user is not logged in (e.g., redirect)
        }
    }, [token, fetchJournal, fetchHistory]);


    // --- Handler to Save New Entry ---
    const handleSaveEntry = async () => {
        if (!journalEntry.trim() || !token) return;

        const date = new Date().toISOString(); // Use ISO string for API
        const moodGuess = "Neutral"; // Placeholder until mood detection is added

        try {
            const response = await fetch(`${API_BASE_URL}mood-journal/create/`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({

                    notes: journalEntry,
                    mood: selectedMood.toLowerCase() || moodGuess,
 
                }),
            });

            if (!response.ok) throw new Error("Failed to save entry.");

            // After successful save, refresh journal entries
            setJournalEntry("");
            await fetchJournal(); // Refresh the list
            
        } catch (err: any) {
             console.error("Save entry error:", err);
             setError("Could not save journal entry.");
        }
    };

    // --- Loading and Error States ---
    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen">
                <Loader2 className="w-10 h-10 text-primary animate-spin" />
                <p className="text-muted-foreground mt-4">Loading dashboard data...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen">
                <p className="text-destructive text-lg">Error loading data: {error}</p>
                <Link to="/auth" className="mt-4">
                    <Button>Go to Login</Button>
                </Link>
            </div>
        );
    }

    // --- Main Dashboard Render ---
    return (
        <div className="min-h-screen bg-background">
            <Navigation />
            
            <div className="pt-32 pb-20 px-4">
                <div className="container mx-auto max-w-6xl">
                    <div className="mb-8">
                        <h1 className="text-4xl font-bold mb-2">Your Wellness Dashboard</h1>
                        <p className="text-muted-foreground text-lg">
                            Track your mental health journey and progress over time
                        </p>
                    </div>

                    {/* --- KPI Cards Section (Using fetched data) --- */}
                    <div className="grid md:grid-cols-3 gap-6 mb-8">
                        
                        {/* KPI 1: Progress */}
                        <Card>
                             <CardHeader>
                                <TrendingUp className="w-8 h-8 text-primary mb-2" />
                                <CardTitle>Latest Score</CardTitle>
                                <CardDescription>Last Assessment</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="text-3xl font-bold text-primary mb-2">
                                    {testHistory[0]?.total_score || "--"}
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    {testHistory.length > 0 ? 
                                        `Taken on ${new Date(testHistory[0].date_taken).toLocaleDateString()}` : 
                                        "Take your first assessment to start tracking"
                                    }
                                </p>
                            </CardContent>
                        </Card>

                        {/* KPI 2: Check-ins */}
                        <Card>
                            <CardHeader>
                                <Calendar className="w-8 h-8 text-secondary mb-2" />
                                <CardTitle>Check-ins</CardTitle>
                                <CardDescription>Total Entries</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="text-3xl font-bold text-secondary mb-2">{journalEntries.length}</div>
                                <p className="text-sm text-muted-foreground">
                                    Journal entries recorded
                                </p>
                            </CardContent>
                        </Card>

                        {/* KPI 3: Mood */}
                         <Card>
                            <CardHeader>
                                <Heart className="w-8 h-8 text-accent mb-2" />
                                <CardTitle>Latest Mood</CardTitle>
                                <CardDescription>From last entry</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="text-3xl font-bold text-accent mb-2">
                                    {journalEntries[0]?.mood || "--"}
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    {journalEntries.length > 0 ? 
                                        `Logged on ${new Date(journalEntries[0].date).toLocaleDateString()}` : 
                                        "Add a journal entry to log your mood"
                                    }
                                </p>
                            </CardContent>
                        </Card>
                        
                    </div>

                    {/* --- Start New Assessment Button --- */}
                    <Card className="flex items-center justify-center p-4 bg-primary/10 mb-8">
                        <Link to="/assessment" className="w-full">
                            <Button className="w-full h-20 text-lg font-semibold">
                                Start New Assessment
                            </Button>
                        </Link>
                    </Card>
                    <CardDescription>
                        Write about your thoughts and feelings
                    </CardDescription>
                    {/* --- Journal and History Section --- */}
                  <div className="grid md:grid-cols-3 gap-6 ">
                            
                            {/* Column 1: Mood Journal INPUT */}
                            <Card>
                                <CardHeader>
                                    <BookOpen className="w-8 h-8 text-primary mb-2" />
                                    <CardTitle>Mood Journal</CardTitle>
                                    <div className="space-y-2">
                                        <select
                                            id="mood-select"
                                            value={selectedMood}
                                            onChange={(e) => setSelectedMood(e.target.value)}
                                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                        >
                                            <option value="" disabled>Select a mood</option>
                                            <option value="Happy">Happy 😊</option>
                                            <option value="Calm">Calm 😎</option>
                                            <option value="Neutral">Neutral 😐</option>
                                            <option value="Stressed">Stressed 😩</option>
                                            <option value="Anxious">Anxious 😟</option>
                                            <option value="Sad">Sad 😔</option>
                                            <option value="Angry">Angry 😠</option>
                                        </select>
                                    </div>
                              
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <Textarea
                                    placeholder="How are you feeling today? What's on your mind?"
                                    value={journalEntry}
                                    onChange={(e) => setJournalEntry(e.target.value)}
                                    rows={6}
                                    className="resize-none"
                                />
                                <Button 
                                    onClick={handleSaveEntry} 
                                    className="w-full"
                                    disabled={!token}
                                >
                                    Save Entry
                                </Button>
                                {!token && <p className="text-xs text-destructive">Login to save your entries.</p>}
                            </CardContent>
                        </Card>

                        {/* Column 2: Recent Journal Entries */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Recent Journal Entries</CardTitle>
                                <CardDescription>Your latest journal check-ins</CardDescription>
                            </CardHeader>
                            <CardContent>
                                {journalEntries.length === 0 ? (
                                    <p className="text-muted-foreground text-center py-8">
                                        No entries yet. Start journaling!
                                    </p>
                                ) : (
                                    <div className="space-y-4 max-h-[300px] overflow-y-auto">
                                        {journalEntries.slice(0, 3).map((entry, index) => (
                                            <div key={entry.id || index} className="p-4 rounded-lg bg-muted/50 border border-border">
                                                <div className="flex justify-between items-start mb-2">
                                                    <span className="text-sm font-medium">
                                                        {new Date(entry.date).toLocaleDateString()}
                                                    </span>
                                                    <span className={`text-xs px-2 py-1 rounded-full ${entry.mood === 'happy' ? 'bg-green-100 text-green-700' : 'bg-primary/10 text-primary'}`}>
                                                        {entry.mood}
                                                    </span>
                                                </div>
                                                <p className="text-sm text-muted-foreground line-clamp-3">
                                                    {entry.notes}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                        
                        {/* 💡 Column 3: Test History Section */}
                        <Card>
                            <CardHeader>
                                <History className="w-8 h-8 text-primary mb-2" />
                                <CardTitle>Assessment History</CardTitle>
                                <CardDescription>Your last two assessment results</CardDescription>
                            </CardHeader>
                            <CardContent>
                                {testHistory.length === 0 ? (
                                    <p className="text-muted-foreground text-center py-8">
                                        No assessments recorded.
                                    </p>
                                ) : (
                                    <div className="space-y-4">
                                        {testHistory.slice(0, 2).map((test, index) => (
                                            <div key={test.id} className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                                                <div className="flex justify-between items-center mb-1">
                                                    <span className="text-lg font-semibold text-foreground">
                                                        Score: {test.total_score}
                                                    </span>
                                                    <span className="text-sm text-muted-foreground">
                                                        {new Date(test.date_taken).toLocaleDateString()}
                                                    </span>
                                                </div>
                                                <p className="text-xs text-muted-foreground">
                                                    Mode: {test.mode} | ID: {test.test_id.substring(0, 15)}...
                                                </p>
                                            </div>
                                        ))}
                                        {testHistory.length > 2 && (
                                            <div className="pt-2">
                                                <Button variant="link" className="w-full justify-center">
                                                    Show All {testHistory.length} Results
                                                </Button>
                                            </div>
                                        )}
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                        
                    </div>

                    <div className="mt-8 p-6 bg-muted/30 rounded-lg">
                        <h3 className="font-semibold mb-2">💡 Pro Tip</h3>
                        <p className="text-sm text-muted-foreground">
                            Regular check-ins and journaling can help you identify patterns in your mental health. 
                            Try to log your mood at least once a day for the most accurate tracking.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;