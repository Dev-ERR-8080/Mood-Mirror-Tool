import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Users, ClipboardList, UserX, TrendingUp, Loader2 } from "lucide-react";
import Navigation from "@/components/Navigation";
import { getAuthToken } from "./Auth";


const API_URL = "http://localhost:8000/api/history/admin-insights/";
const MOOD_COLORS: { [key: string]: string } = {
  happy: "hsl(142, 70.6%, 45.3%)", // Green
  calm: "hsl(210, 70.6%, 45.3%)", // Blue
  anxious: "hsl(48, 96.6%, 45.3%)", // Yellow/Gold
  stressed: "hsl(0, 70.6%, 50%)", // Red/Destructive
  sad: "hsl(240, 70.6%, 45.3%)", // Indigo
  neutral: "hsl(0, 0%, 50%)", // Gray
};

interface InsightsData {
  total_users: number;
  total_tests: number;
  total_anonymous_tests: number;
  avg_tests_per_user: number;
  mood_data: { mood: string; count: number }[];
  avg_score_per_mode: { mode: string; avg_score: number }[];
}

const Admin = () => {
  const [data, setData] = useState<InsightsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const token = getAuthToken();
  // --- API Fetch Logic ---
  useEffect(() => {
    const fetchInsights = async () => {
      if (!token) {
        setError("Admin authentication token required.");
        setLoading(false);
        return;
      }
      
      try {
        const response = await fetch(API_URL, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            // 💡 Authenticate the request
            Authorization: `Bearer ${token}`, 
          },
        });

        if (response.status === 403) {
            throw new Error("Permission Denied. You must be an Admin user.");
        }
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || "Failed to fetch admin insights.");
        }

        const data: InsightsData = await response.json();
        setData(data);
      } catch (err: any) {
        console.error("Admin API Error:", err);
        setError(err.message || "An unexpected error occurred.");
      } finally {
        setLoading(false);
      }
    };
    
    fetchInsights();
  }, [token]);

  const COLORS = Object.values(MOOD_COLORS); // Use the defined colors
  
  useEffect(() => {
    // Mock data - replace with actual API call
    const mockData: InsightsData = {
      total_users: 3,
      total_tests: 14,
      total_anonymous_tests: 0,
      avg_tests_per_user: 4.67,
      mood_data: [
        { mood: "happy", count: 4 },
        { mood: "calm", count: 2 }
      ],
      avg_score_per_mode: [
        { mode: "authenticated", avg_score: 6.25 },
        { mode: "logged_in", avg_score: 16.0 }
      ]
    };
    setData(mockData);
  }, []);

   if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <Loader2 className="w-10 h-10 text-primary animate-spin" />
        <p className="text-muted-foreground mt-4">Loading admin insights...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <p className="text-destructive text-lg">Access Error: {error}</p>
        <p className="text-muted-foreground mt-2">Check your token and ensure you are an authenticated staff user.</p>
      </div>
    );
  }

  if (!data) return null; // Should be covered by loading/error, but a safety net


  const moodChartConfig = {
    count: {
      label: "Count",
      color: "hsl(var(--chart-1))",
    },
  };

  const scoreChartConfig = {
    avg_score: {
      label: "Average Score",
      color: "hsl(var(--chart-2))",
    },
  };


  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground">Website insights and analytics</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{data.total_users}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Tests</CardTitle>
              <ClipboardList className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{data.total_tests}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Anonymous Tests</CardTitle>
              <UserX className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{data.total_anonymous_tests}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Avg Tests per User</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{data.avg_tests_per_user.toFixed(2)}</div>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        {/* Charts */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Mood Distribution */}
      <Card>
        <CardHeader>
          <CardTitle>Mood Distribution</CardTitle>
          <CardDescription>Distribution of user moods</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={moodChartConfig} className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data.mood_data}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  // Label shows Mood and Count
                  label={({ mood, count }) => `${mood.charAt(0).toUpperCase() + mood.slice(1)}: ${count}`}
                  outerRadius={80}
                  dataKey="count"
                  nameKey="mood" // Ensure Recharts knows the mood key
                >
                  {/* 💡 FIX: Map fill color based on the entry's mood */}
                  {data.mood_data.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={MOOD_COLORS[entry.mood] || COLORS[index % COLORS.length]} 
                    />
                  ))}
                </Pie>
                {/* 💡 FIX: Tooltip content must reference data keys  payloadReorder={["count"]}  */}
                <ChartTooltip content={<ChartTooltipContent nameKey="mood"/>} />
              </PieChart>
            </ResponsiveContainer>
          </ChartContainer>
          <div className="flex flex-wrap justify-center gap-4 mt-4">
              {data.mood_data.map((entry, index) => (
                  <div key={entry.mood} className="flex items-center gap-2 text-sm">
                      <span className="w-3 h-3 rounded-full" style={{ backgroundColor: MOOD_COLORS[entry.mood] || COLORS[index] }} />
                      {entry.mood.charAt(0).toUpperCase() + entry.mood.slice(1)}
                  </div>
              ))}
          </div>
        </CardContent>
      </Card>

      {/* Average Score per Mode */}
      <Card>
        <CardHeader>
          <CardTitle>Average Score by Mode</CardTitle>
          <CardDescription>Comparison of scores across different modes</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={scoreChartConfig} className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.avg_score_per_mode}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="mode" className="text-xs" />
                <YAxis className="text-xs" />
                <ChartTooltip content={<ChartTooltipContent />} />
                {/* 💡 FIX: Use a darker chart color for the Bar */}
                <Bar 
                    dataKey="avg_score" 
                    fill={MOOD_COLORS['calm']} // Use a consistent blue for the bar
                    radius={[4, 4, 0, 0]} 
                />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  </main>
</div>
);
};

export default Admin;
