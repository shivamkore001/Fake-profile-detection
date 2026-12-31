"use client"

import { useState } from "react"
import { Search, Eye, MoreHorizontal, CheckCircle, XCircle, Clock } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const alerts = [
  {
    id: 1,
    profile: {
      name: "Sarah Johnson",
      username: "@sarah_j_fake",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    platform: "Twitter",
    trustScore: 15,
    riskLevel: "High",
    keyRiskFactor: "Stock photo profile image detected",
    dateDetected: "2024-01-15T10:30:00Z",
    status: "New",
    priority: "Critical",
  },
  {
    id: 2,
    profile: {
      name: "Mike Chen",
      username: "@mike_chen_bot",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    platform: "LinkedIn",
    trustScore: 35,
    riskLevel: "Medium",
    keyRiskFactor: "Suspicious engagement patterns",
    dateDetected: "2024-01-15T09:15:00Z",
    status: "In Review",
    priority: "High",
  },
  {
    id: 3,
    profile: {
      name: "Alex Rodriguez",
      username: "@alex_r_spam",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    platform: "Instagram",
    trustScore: 8,
    riskLevel: "High",
    keyRiskFactor: "Automated posting behavior",
    dateDetected: "2024-01-14T16:45:00Z",
    status: "Resolved",
    priority: "Critical",
  },
  {
    id: 4,
    profile: {
      name: "Emma Wilson",
      username: "@emma_w_sus",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    platform: "Facebook",
    trustScore: 42,
    riskLevel: "Medium",
    keyRiskFactor: "Inconsistent profile data",
    dateDetected: "2024-01-14T14:20:00Z",
    status: "In Review",
    priority: "Medium",
  },
  {
    id: 5,
    profile: {
      name: "John Smith",
      username: "@john_smith_fake",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    platform: "Twitter",
    trustScore: 12,
    riskLevel: "High",
    keyRiskFactor: "Mass following/unfollowing activity",
    dateDetected: "2024-01-13T11:30:00Z",
    status: "New",
    priority: "High",
  },
  {
    id: 6,
    profile: {
      name: "Lisa Park",
      username: "@lisa_p_bot",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    platform: "Instagram",
    trustScore: 28,
    riskLevel: "Medium",
    keyRiskFactor: "Generic bio and profile setup",
    dateDetected: "2024-01-13T08:45:00Z",
    status: "Resolved",
    priority: "Low",
  },
]

export default function AlertsPage() {
  const [selectedAlerts, setSelectedAlerts] = useState<number[]>([])
  const [riskFilter, setRiskFilter] = useState<string>("all")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [searchQuery, setSearchQuery] = useState("")

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedAlerts(filteredAlerts.map((alert) => alert.id))
    } else {
      setSelectedAlerts([])
    }
  }

  const handleSelectAlert = (alertId: number, checked: boolean) => {
    if (checked) {
      setSelectedAlerts([...selectedAlerts, alertId])
    } else {
      setSelectedAlerts(selectedAlerts.filter((id) => id !== alertId))
    }
  }

  const filteredAlerts = alerts.filter((alert) => {
    const matchesRisk = riskFilter === "all" || alert.riskLevel.toLowerCase() === riskFilter
    const matchesStatus = statusFilter === "all" || alert.status.toLowerCase().replace(" ", "-") === statusFilter
    const matchesSearch =
      searchQuery === "" ||
      alert.profile.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      alert.profile.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      alert.keyRiskFactor.toLowerCase().includes(searchQuery.toLowerCase())

    return matchesRisk && matchesStatus && matchesSearch
  })

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "New":
        return <Clock className="h-4 w-4 text-orange-500" />
      case "In Review":
        return <Eye className="h-4 w-4 text-primary" />
      case "Resolved":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      default:
        return <XCircle className="h-4 w-4 text-muted-foreground" />
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "Critical":
        return "bg-destructive text-destructive-foreground"
      case "High":
        return "bg-orange-500 text-white"
      case "Medium":
        return "bg-yellow-500 text-black"
      case "Low":
        return "bg-green-500 text-white"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Alerts</h1>
          <p className="text-muted-foreground">Manage and triage detected high-risk profiles</p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="text-orange-500 border-orange-500">
            {filteredAlerts.filter((a) => a.status === "New").length} New
          </Badge>
          <Badge variant="outline" className="text-primary border-primary">
            {filteredAlerts.filter((a) => a.status === "In Review").length} In Review
          </Badge>
        </div>
      </div>

      {/* Filters and Search */}
      <Card className="border-border bg-card">
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search profiles, usernames, or risk factors..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-input border-border"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Select value={riskFilter} onValueChange={setRiskFilter}>
                <SelectTrigger className="w-[140px] bg-input border-border">
                  <SelectValue placeholder="Risk Level" />
                </SelectTrigger>
                <SelectContent className="bg-popover border-border">
                  <SelectItem value="all">All Risk Levels</SelectItem>
                  <SelectItem value="high">High Risk</SelectItem>
                  <SelectItem value="medium">Medium Risk</SelectItem>
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[140px] bg-input border-border">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent className="bg-popover border-border">
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="new">New</SelectItem>
                  <SelectItem value="in-review">In Review</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Bulk Actions */}
      {selectedAlerts.length > 0 && (
        <Card className="border-primary bg-primary/5">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <span className="text-sm text-foreground">
                {selectedAlerts.length} alert{selectedAlerts.length !== 1 ? "s" : ""} selected
              </span>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="bg-transparent">
                  Mark as Reviewed
                </Button>
                <Button variant="outline" size="sm" className="bg-transparent">
                  Resolve Selected
                </Button>
                <Button variant="outline" size="sm" className="bg-transparent">
                  Export
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Alerts Table */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-card-foreground">Alert Management</CardTitle>
          <CardDescription className="text-muted-foreground">
            {filteredAlerts.length} of {alerts.length} alerts shown
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="border-border">
                <TableHead className="w-12">
                  <Checkbox
                    checked={selectedAlerts.length === filteredAlerts.length && filteredAlerts.length > 0}
                    onCheckedChange={handleSelectAll}
                    className="border-border"
                  />
                </TableHead>
                <TableHead className="text-muted-foreground">Profile</TableHead>
                <TableHead className="text-muted-foreground">Platform</TableHead>
                <TableHead className="text-muted-foreground">Trust Score</TableHead>
                <TableHead className="text-muted-foreground">Key Risk Factor</TableHead>
                <TableHead className="text-muted-foreground">Priority</TableHead>
                <TableHead className="text-muted-foreground">Date Detected</TableHead>
                <TableHead className="text-muted-foreground">Status</TableHead>
                <TableHead className="text-muted-foreground">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAlerts.map((alert) => (
                <TableRow key={alert.id} className="border-border">
                  <TableCell>
                    <Checkbox
                      checked={selectedAlerts.includes(alert.id)}
                      onCheckedChange={(checked) => handleSelectAlert(alert.id, checked as boolean)}
                      className="border-border"
                    />
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={alert.profile.avatar || "/placeholder.svg"} alt={alert.profile.name} />
                        <AvatarFallback className="bg-muted text-muted-foreground">
                          {alert.profile.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium text-card-foreground">{alert.profile.name}</div>
                        <div className="text-sm text-muted-foreground">{alert.profile.username}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 bg-primary rounded-sm" />
                      <span className="text-card-foreground">{alert.platform}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={alert.riskLevel === "High" ? "destructive" : "secondary"}
                      className={
                        alert.riskLevel === "High"
                          ? "bg-destructive text-destructive-foreground"
                          : "bg-orange-500 text-white"
                      }
                    >
                      {alert.trustScore}
                    </Badge>
                  </TableCell>
                  <TableCell className="max-w-[200px]">
                    <div className="truncate text-card-foreground" title={alert.keyRiskFactor}>
                      {alert.keyRiskFactor}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={getPriorityColor(alert.priority)}>{alert.priority}</Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{formatDate(alert.dateDetected)}</TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(alert.status)}
                      <Select
                        value={alert.status.toLowerCase().replace(" ", "-")}
                        onValueChange={(value) => {
                          // Handle status change
                          console.log(`Changing status of alert ${alert.id} to ${value}`)
                        }}
                      >
                        <SelectTrigger className="w-[120px] h-8 bg-transparent border-border">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-popover border-border">
                          <SelectItem value="new">New</SelectItem>
                          <SelectItem value="in-review">In Review</SelectItem>
                          <SelectItem value="resolved">Resolved</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="bg-transparent border-border text-card-foreground hover:bg-muted"
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        View
                      </Button>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground"
                          >
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="bg-popover border-border">
                          <DropdownMenuItem className="text-popover-foreground hover:bg-accent">
                            View Profile
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-popover-foreground hover:bg-accent">
                            Add Note
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-popover-foreground hover:bg-accent">
                            Export Data
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive hover:bg-destructive/10">
                            Delete Alert
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
