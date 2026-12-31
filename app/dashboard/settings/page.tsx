"use client"

import { useState } from "react"
import { Copy, Eye, EyeOff, RefreshCw, Download, CreditCard, Bell, User, Key } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"

const invoiceHistory = [
  {
    id: "INV-001",
    date: "2024-01-01",
    amount: "$99.00",
    status: "Paid",
    plan: "Professional",
  },
  {
    id: "INV-002",
    date: "2023-12-01",
    amount: "$99.00",
    status: "Paid",
    plan: "Professional",
  },
  {
    id: "INV-003",
    date: "2023-11-01",
    amount: "$99.00",
    status: "Paid",
    plan: "Professional",
  },
]

const apiUsageData = [
  { endpoint: "/api/v1/analyze", requests: 2847, limit: 5000 },
  { endpoint: "/api/v1/profiles", requests: 1234, limit: 2000 },
  { endpoint: "/api/v1/alerts", requests: 567, limit: 1000 },
  { endpoint: "/api/v1/reports", requests: 89, limit: 500 },
]

interface NotificationPreferences {
  highRiskAlerts: boolean
  weeklyReports: boolean
  systemUpdates: boolean
  marketingEmails: boolean
}

interface HighRiskAlertProps {
  notifications: NotificationPreferences
  setNotifications: React.Dispatch<React.SetStateAction<NotificationPreferences>>
}

const HighRiskProfileAlert: React.FC<HighRiskAlertProps> = ({ notifications, setNotifications }) => (
  <div className="flex items-center justify-between">
    <div className="space-y-1">
      <Label className="text-foreground">High-Risk Profile Alerts</Label>
      <p className="text-sm text-muted-foreground">
        Get notified immediately when high-risk profiles are detected
      </p>
    </div>
    <Switch
      checked={notifications.highRiskAlerts}
      onCheckedChange={(checked: boolean) =>
        setNotifications({ ...notifications, highRiskAlerts: checked })
      }
    />
  </div>
)

export default function SettingsPage() {
  const [showApiKey, setShowApiKey] = useState(false)
  const [apiKey] = useState("sk_live_1234567890abcdef1234567890abcdef")
  const [notifications, setNotifications] = useState<NotificationPreferences>({
    highRiskAlerts: true,
    weeklyReports: true,
    systemUpdates: false,
    marketingEmails: false,
  })

  const copyApiKey = () => {
    navigator.clipboard.writeText(apiKey)
    // You could add a toast notification here
  }

  const generateNewApiKey = () => {
    // Handle API key regeneration
    console.log("Generating new API key...")
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground">Manage your account preferences and API access</p>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 bg-muted">
          <TabsTrigger value="profile" className="data-[state=active]:bg-background">
            <User className="w-4 h-4 mr-2" />
            Profile
          </TabsTrigger>
          <TabsTrigger value="billing" className="data-[state=active]:bg-background">
            <CreditCard className="w-4 h-4 mr-2" />
            Billing
          </TabsTrigger>
          <TabsTrigger value="notifications" className="data-[state=active]:bg-background">
            <Bell className="w-4 h-4 mr-2" />
            Notifications
          </TabsTrigger>
          <TabsTrigger value="api" className="data-[state=active]:bg-background">
            <Key className="w-4 h-4 mr-2" />
            API
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="space-y-6">
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="text-card-foreground">Profile Information</CardTitle>
              <CardDescription className="text-muted-foreground">
                Update your account details and preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="firstName" className="text-foreground">
                    First Name
                  </Label>
                  <Input id="firstName" defaultValue="John" className="bg-input border-border text-foreground" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName" className="text-foreground">
                    Last Name
                  </Label>
                  <Input id="lastName" defaultValue="Doe" className="bg-input border-border text-foreground" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground">
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  defaultValue="john@example.com"
                  className="bg-input border-border text-foreground"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="company" className="text-foreground">
                  Company
                </Label>
                <Input id="company" defaultValue="Acme Corp" className="bg-input border-border text-foreground" />
              </div>
              <Separator className="bg-border" />
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-foreground">Security</h3>
                <Button variant="outline" className="bg-transparent border-border">
                  Change Password
                </Button>
                <Button variant="outline" className="bg-transparent border-border">
                  Enable Two-Factor Authentication
                </Button>
              </div>
              <div className="flex justify-end">
                <Button className="bg-primary hover:bg-primary/90">Save Changes</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="billing" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="text-card-foreground">Current Plan</CardTitle>
                <CardDescription className="text-muted-foreground">Your subscription details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-foreground">Plan</span>
                  <Badge className="bg-primary text-primary-foreground">Professional</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-foreground">Price</span>
                  <span className="font-semibold text-foreground">$99/month</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-foreground">Next billing</span>
                  <span className="text-muted-foreground">Feb 1, 2024</span>
                </div>
                <Separator className="bg-border" />
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">API Usage</span>
                    <span className="text-foreground">4,234 / 10,000</span>
                  </div>
                  <Progress value={42.34} className="h-2" />
                </div>
                <Button className="w-full bg-primary hover:bg-primary/90">Upgrade Plan</Button>
              </CardContent>
            </Card>

            <Card className="lg:col-span-2 border-border bg-card">
              <CardHeader>
                <CardTitle className="text-card-foreground">Billing History</CardTitle>
                <CardDescription className="text-muted-foreground">
                  Download your previous invoices and receipts
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow className="border-border">
                      <TableHead className="text-muted-foreground">Invoice</TableHead>
                      <TableHead className="text-muted-foreground">Date</TableHead>
                      <TableHead className="text-muted-foreground">Amount</TableHead>
                      <TableHead className="text-muted-foreground">Plan</TableHead>
                      <TableHead className="text-muted-foreground">Status</TableHead>
                      <TableHead className="text-muted-foreground">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {invoiceHistory.map((invoice) => (
                      <TableRow key={invoice.id} className="border-border">
                        <TableCell className="font-medium text-card-foreground">{invoice.id}</TableCell>
                        {/* Add other TableCell elements for date, amount, plan, status, actions here */}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="api" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="text-card-foreground">API Key Management</CardTitle>
                <CardDescription className="text-muted-foreground">
                  Manage your API keys for programmatic access
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label className="text-foreground">API Key</Label>
                  <div className="flex space-x-2">
                    <Input
                      type={showApiKey ? "text" : "password"}
                      value={apiKey}
                      readOnly
                      className="bg-input border-border text-foreground font-mono"
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowApiKey(!showApiKey)}
                      className="bg-transparent border-border"
                    >
                      {showApiKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </Button>
                    <Button variant="outline" size="sm" onClick={copyApiKey} className="bg-transparent border-border">
                      <Copy className="w-4 h-4" />
                    </Button>
                  </div>
                  <p className="text-sm text-muted-foreground">Keep your API key secure and never share it publicly</p>
                </div>
                <div className="flex space-x-2">
                  <Button variant="outline" onClick={generateNewApiKey} className="bg-transparent border-border">
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Generate New Key
                  </Button>
                  <Button variant="outline" className="bg-transparent border-border">
                    View Documentation
                  </Button>
                </div>
                <Separator className="bg-border" />
                <div className="space-y-2">
                  <h3 className="font-semibold text-foreground">Rate Limits</h3>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <p>• 10,000 requests per month</p>
                    <p>• 100 requests per minute</p>
                    <p>• 10 concurrent requests</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="text-card-foreground">API Usage Statistics</CardTitle>
                <CardDescription className="text-muted-foreground">
                  Monitor your API usage across different endpoints
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {apiUsageData.map((endpoint, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-foreground">{endpoint.endpoint}</span>
                      <span className="text-sm text-muted-foreground">
                        {endpoint.requests} / {endpoint.limit}
                      </span>
                    </div>
                    <Progress value={(endpoint.requests / endpoint.limit) * 100} className="h-2" />
                  </div>
                ))}
                <Separator className="bg-border" />
                <div className="text-center">
                  <p className="text-sm text-muted-foreground mb-2">Total monthly usage</p>
                  <div className="text-2xl font-bold text-foreground">4,737 / 10,000</div>
                  <Progress value={47.37} className="h-3 mt-2" />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
