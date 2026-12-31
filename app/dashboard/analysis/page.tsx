"use client"

import { useState } from "react"
import { AlertTriangle, CheckCircle, XCircle, ExternalLink } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/chart"
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, ScatterChart, Scatter, Tooltip } from "recharts"

const trustScoreData = [
  { day: "Mon", score: 15 },
  { day: "Tue", score: 18 },
  { day: "Wed", score: 12 },
  { day: "Thu", score: 15 },
  { day: "Fri", score: 20 },
  { day: "Sat", score: 16 },
  { day: "Sun", score: 14 },
]

const chartConfig = {
  score: {
    label: "Trust Score",
    color: "hsl(var(--chart-4))",
  },
} satisfies ChartConfig

const networkData = [
  { x: 10, y: 20, risk: "low" },
  { x: 30, y: 40, risk: "medium" },
  { x: 50, y: 60, risk: "high" },
  { x: 70, y: 30, risk: "low" },
  { x: 90, y: 80, risk: "medium" },
  { x: 20, y: 70, risk: "high" },
  { x: 60, y: 25, risk: "low" },
  { x: 40, y: 85, risk: "medium" },
]

const riskFactors = [
  {
    factor: "Profile picture is a stock photo",
    severity: "High",
    confidence: 94,
    description: "Image reverse search found identical photos on stock photo websites",
  },
  {
    factor: "Suspicious follower-to-following ratio",
    severity: "Medium",
    confidence: 78,
    description: "Following 50,000+ accounts while having only 200 followers",
  },
  {
    factor: "Automated posting patterns",
    severity: "High",
    confidence: 89,
    description: "Posts are published at exact intervals suggesting bot behavior",
  },
  {
    factor: "Inconsistent location data",
    severity: "Medium",
    confidence: 65,
    description: "Profile claims location in New York but posts suggest European timezone",
  },
]

const recentPosts = [
  {
    id: 1,
    content: "Amazing product! Everyone should try this! #sponsored #amazing",
    timestamp: "2 hours ago",
    engagement: { likes: 1200, comments: 45, shares: 89 },
    suspicious: true,
    reason: "Generic promotional language with suspicious engagement",
  },
  {
    id: 2,
    content: "Just had the best coffee ever at @coffeeshop! ☕️",
    timestamp: "5 hours ago",
    engagement: { likes: 23, comments: 3, shares: 1 },
    suspicious: false,
    reason: null,
  },
  {
    id: 3,
    content: "Check out this incredible deal! Limited time only! Link in bio!",
    timestamp: "8 hours ago",
    engagement: { likes: 2100, comments: 156, shares: 234 },
    suspicious: true,
    reason: "High engagement on promotional content suggests bot amplification",
  },
]

export default function ProfileAnalysisPage() {
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-display-md font-display text-foreground text-glow">Profile Analysis</h1>
        <p className="text-muted-foreground font-body">Deep-dive analysis of suspicious profile activity</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Summary */}
        <Card className="border-border bg-card/80 card-glow backdrop-blur-sm">
          <CardHeader className="text-center">
            <Avatar className="h-24 w-24 mx-auto mb-4 border-2 border-border/50">
              <AvatarImage src="/placeholder.svg?height=96&width=96" alt="Sarah Johnson" />
              <AvatarFallback className="bg-muted text-muted-foreground text-2xl font-display">SJ</AvatarFallback>
            </Avatar>
            <CardTitle className="text-card-foreground font-heading">Sarah Johnson</CardTitle>
            <CardDescription className="text-muted-foreground font-mono">@sarah_j_fake</CardDescription>
            <div className="flex items-center justify-center space-x-2 mt-2">
              <Badge variant="outline" className="text-xs font-medium">
                Twitter
              </Badge>
              <Button variant="ghost" size="sm" className="h-6 w-6 p-0 hover:text-primary">
                <ExternalLink className="h-3 w-3" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Trust Score Gauge */}
            <div className="text-center">
              <div className="relative w-32 h-32 mx-auto mb-4">
                <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-muted stroke-current"
                    strokeWidth="3"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="text-destructive stroke-current"
                    strokeWidth="3"
                    strokeDasharray="15, 100"
                    strokeLinecap="round"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-destructive">15</div>
                    <div className="text-xs text-muted-foreground">Trust Score</div>
                  </div>
                </div>
              </div>
              <Badge variant="destructive" className="bg-destructive text-destructive-foreground">
                High Risk
              </Badge>
            </div>

            {/* Profile Stats */}
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-card-foreground">1.2M</div>
                <div className="text-sm text-muted-foreground">Followers</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-card-foreground">50K</div>
                <div className="text-sm text-muted-foreground">Following</div>
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Account Age</span>
                <span className="text-card-foreground">2 months</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Join Date</span>
                <span className="text-card-foreground">Nov 2024</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Verification</span>
                <XCircle className="h-4 w-4 text-destructive" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Analysis Tabs */}
        <div className="lg:col-span-2">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-3 bg-muted">
              <TabsTrigger value="overview" className="data-[state=active]:bg-background">
                Overview
              </TabsTrigger>
              <TabsTrigger value="content" className="data-[state=active]:bg-background">
                Content
              </TabsTrigger>
              <TabsTrigger value="network" className="data-[state=active]:bg-background">
                Network
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <Card className="border-border bg-card">
                <CardHeader>
                  <CardTitle className="text-card-foreground">Risk Factors</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Identified suspicious patterns and behaviors
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {riskFactors.map((risk, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Badge
                            variant={risk.severity === "High" ? "destructive" : "secondary"}
                            className={
                              risk.severity === "High"
                                ? "bg-destructive text-destructive-foreground"
                                : "bg-orange-500 text-white"
                            }
                          >
                            {risk.severity}
                          </Badge>
                          <span className="font-medium text-card-foreground">{risk.factor}</span>
                        </div>
                        <span className="text-sm text-muted-foreground">{risk.confidence}% confidence</span>
                      </div>
                      <p className="text-sm text-muted-foreground pl-16">{risk.description}</p>
                      <Progress value={risk.confidence} className="h-2" />
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="border-border bg-card">
                <CardHeader>
                  <CardTitle className="text-card-foreground">Trust Score Trend</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Trust score changes over the past week
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ChartContainer config={chartConfig}>
                    <ResponsiveContainer width="100%" height={200}>
                      <LineChart data={trustScoreData} margin={{ left: 12, right: 12 }}>
                        <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} />
                        <YAxis hide />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Line
                          dataKey="score"
                          type="monotone"
                          stroke="hsl(var(--chart-4))"
                          strokeWidth={2}
                          dot={{ fill: "hsl(var(--chart-4))" }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="content" className="space-y-6">
              <Card className="border-border bg-card">
                <CardHeader>
                  <CardTitle className="text-card-foreground">Recent Posts Analysis</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Content analysis showing suspicious posting patterns
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {recentPosts.map((post) => (
                    <div
                      key={post.id}
                      className={`p-4 rounded-lg border ${
                        post.suspicious ? "border-destructive/50 bg-destructive/5" : "border-border bg-muted/20"
                      }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          {post.suspicious ? (
                            <AlertTriangle className="h-4 w-4 text-destructive" />
                          ) : (
                            <CheckCircle className="h-4 w-4 text-green-500" />
                          )}
                          <span className="text-sm text-muted-foreground">{post.timestamp}</span>
                        </div>
                        <Badge variant={post.suspicious ? "destructive" : "secondary"}>
                          {post.suspicious ? "Suspicious" : "Normal"}
                        </Badge>
                      </div>
                      <p className="text-card-foreground mb-3">{post.content}</p>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
                        <span>{post.engagement.likes} likes</span>
                        <span>{post.engagement.comments} comments</span>
                        <span>{post.engagement.shares} shares</span>
                      </div>
                      {post.reason && (
                        <p className="text-sm text-destructive bg-destructive/10 p-2 rounded">{post.reason}</p>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="network" className="space-y-6">
              <Card className="border-border bg-card">
                <CardHeader>
                  <CardTitle className="text-card-foreground">Connection Analysis</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Network graph showing connections to other suspicious accounts
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                        <XAxis type="number" dataKey="x" domain={[0, 100]} hide />
                        <YAxis type="number" dataKey="y" domain={[0, 100]} hide />
                        <Tooltip
                          cursor={{ strokeDasharray: "3 3" }}
                          content={({ active, payload }) => {
                            if (active && payload && payload.length) {
                              const data = payload[0].payload as { risk: string }
                              return (
                                <div className="bg-background border border-border rounded p-2 shadow-lg">
                                  <p className="text-sm">
                                    Risk Level: <span className="capitalize">{data.risk}</span>
                                  </p>
                                </div>
                              )
                            }
                            return null
                          }}
                        />
                        <Scatter
                          data={networkData.map((item) => ({
                            ...item,
                            fill: item.risk === "high" 
                              ? "hsl(var(--chart-4))" 
                              : item.risk === "medium" 
                                ? "hsl(var(--chart-3))" 
                                : "hsl(var(--chart-2))"
                          }))}
                        />
                      </ScatterChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex items-center justify-center space-x-6 mt-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 rounded-full bg-green-500" />
                      <span className="text-sm text-muted-foreground">Low Risk</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 rounded-full bg-orange-500" />
                      <span className="text-sm text-muted-foreground">Medium Risk</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 rounded-full bg-red-500" />
                      <span className="text-sm text-muted-foreground">High Risk</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border bg-card">
                <CardHeader>
                  <CardTitle className="text-card-foreground">Network Statistics</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-destructive">23</div>
                    <div className="text-sm text-muted-foreground">High-risk connections</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-500">45</div>
                    <div className="text-sm text-muted-foreground">Medium-risk connections</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-500">156</div>
                    <div className="text-sm text-muted-foreground">Low-risk connections</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-card-foreground">89%</div>
                    <div className="text-sm text-muted-foreground">Bot-like behavior</div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
