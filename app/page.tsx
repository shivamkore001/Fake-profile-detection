import Link from "next/link"
import { Shield, Zap, Eye, Users, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background dark">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center space-x-2">
              <Shield className="h-8 w-8 text-primary animate-pulse-glow" />
              <span className="text-2xl font-heading text-foreground">Aegis</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-muted-foreground hover:text-foreground transition-all duration-300 font-medium hover:text-glow">
                Features
              </a>
              <a href="#pricing" className="text-muted-foreground hover:text-foreground transition-all duration-300 font-medium hover:text-glow">
                Pricing
              </a>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/auth">
                <Button variant="ghost" className="text-muted-foreground hover:text-foreground font-medium">
                  Log In
                </Button>
              </Link>
              <Link href="/auth">
                <Button className="bg-primary hover:bg-primary/90 btn-cyber font-medium">Sign Up Free</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-cyber">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fadeIn">
              <div className="space-y-6">
                <h1 className="text-4xl sm:text-5xl lg:text-display-lg font-heading text-foreground leading-tight">
                  Unmask Digital Imposters. <span className="text-cyber">Secure Your Platform.</span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed font-body">
                  Aegis uses advanced AI to detect fake profiles, bots, and fraudulent activity in real-time. Protect
                  your community and maintain trust with cutting-edge detection technology.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/auth">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 py-3 btn-cyber font-medium shadow-glow">
                    Get Started
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="text-lg px-8 py-3 bg-transparent border-border hover:bg-card font-medium">
                  Watch Demo
                </Button>
              </div>
              <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-chart-2 rounded-full animate-glow"></div>
                  <span className="font-medium">99.7% Accuracy</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full animate-glow"></div>
                  <span className="font-medium">Real-time Detection</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-chart-3 rounded-full animate-glow"></div>
                  <span className="font-medium">Enterprise Ready</span>
                </div>
              </div>
            </div>
            <div className="relative animate-slideInLeft">
              <div className="bg-gradient-to-br from-primary/20 via-card to-chart-5/20 rounded-2xl p-8 backdrop-blur-sm border border-border/50 card-glow bg-cyber-grid">
                <div className="grid grid-cols-3 gap-4">
                  {[...Array(9)].map((_, i) => (
                    <div
                      key={i}
                      className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all duration-300 hover:scale-110 ${
                        i === 4
                          ? "border-chart-4 bg-chart-4/20 animate-pulse-glow status-high-risk"
                          : i === 2 || i === 6
                            ? "border-chart-3 bg-chart-3/20 animate-glow status-medium-risk"
                            : "border-chart-2 bg-chart-2/20 animate-glow status-verified"
                      }`}
                    >
                      <Users className="w-6 h-6" />
                    </div>
                  ))}
                </div>
                <div className="mt-6 text-center">
                  <p className="text-sm text-muted-foreground font-mono mb-2">AI Network Analysis</p>
                  <div className="flex justify-center mt-2 space-x-2">
                    <Badge variant="destructive" className="text-xs font-medium status-high-risk">
                      High Risk
                    </Badge>
                    <Badge className="bg-chart-3/20 text-chart-3 border-chart-3/30 text-xs font-medium">Medium Risk</Badge>
                    <Badge className="bg-chart-2/20 text-chart-2 border-chart-2/30 text-xs font-medium">Verified</Badge>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16 animate-fadeIn">
            <h2 className="text-display-md font-display text-foreground mb-4">Advanced Detection Technology</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-body">
              Our AI-powered platform combines multiple detection methods to identify fake profiles with unprecedented
              accuracy.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-border bg-card card-glow group">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4 group-hover:animate-glow transition-all">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-foreground font-heading">AI-Powered Analysis</CardTitle>
                <CardDescription className="text-muted-foreground font-body">
                  Machine learning algorithms analyze profile patterns, content, and behavior to detect anomalies.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="border-border bg-card card-glow group">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4 group-hover:animate-glow transition-all">
                  <Eye className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-foreground font-heading">Behavioral Fingerprinting</CardTitle>
                <CardDescription className="text-muted-foreground font-body">
                  Track unique behavioral patterns and interaction styles to identify suspicious accounts.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="border-border bg-card card-glow group">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4 group-hover:animate-glow transition-all">
                  <AlertTriangle className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-foreground font-heading">Real-time Alerts</CardTitle>
                <CardDescription className="text-muted-foreground font-body">
                  Instant notifications when high-risk profiles are detected, with detailed risk assessments.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Choose Your Protection Level</h2>
            <p className="text-xl text-muted-foreground">Flexible pricing for teams of all sizes</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="text-foreground">Starter</CardTitle>
                <div className="text-3xl font-bold text-foreground">
                  $29<span className="text-lg text-muted-foreground">/month</span>
                </div>
                <CardDescription className="text-muted-foreground">Perfect for small platforms</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <div className="w-1 h-1 bg-primary rounded-full mr-2"></div>Up to 1,000 profiles/month
                  </li>
                  <li className="flex items-center">
                    <div className="w-1 h-1 bg-primary rounded-full mr-2"></div>Basic AI detection
                  </li>
                  <li className="flex items-center">
                    <div className="w-1 h-1 bg-primary rounded-full mr-2"></div>Email support
                  </li>
                  <li className="flex items-center">
                    <div className="w-1 h-1 bg-primary rounded-full mr-2"></div>API access
                  </li>
                </ul>
                <Link href="/auth">
                  <Button className="w-full bg-primary hover:bg-primary/90">Get Started</Button>
                </Link>
              </CardContent>
            </Card>
            <Card className="border-primary bg-card relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-primary text-primary-foreground">Most Popular</Badge>
              </div>
              <CardHeader>
                <CardTitle className="text-foreground">Professional</CardTitle>
                <div className="text-3xl font-bold text-foreground">
                  $99<span className="text-lg text-muted-foreground">/month</span>
                </div>
                <CardDescription className="text-muted-foreground">For growing businesses</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <div className="w-1 h-1 bg-primary rounded-full mr-2"></div>Up to 10,000 profiles/month
                  </li>
                  <li className="flex items-center">
                    <div className="w-1 h-1 bg-primary rounded-full mr-2"></div>Advanced AI + behavioral analysis
                  </li>
                  <li className="flex items-center">
                    <div className="w-1 h-1 bg-primary rounded-full mr-2"></div>Priority support
                  </li>
                  <li className="flex items-center">
                    <div className="w-1 h-1 bg-primary rounded-full mr-2"></div>Custom integrations
                  </li>
                  <li className="flex items-center">
                    <div className="w-1 h-1 bg-primary rounded-full mr-2"></div>Real-time alerts
                  </li>
                </ul>
                <Link href="/auth">
                  <Button className="w-full bg-primary hover:bg-primary/90">Get Started</Button>
                </Link>
              </CardContent>
            </Card>
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="text-foreground">Enterprise</CardTitle>
                <div className="text-3xl font-bold text-foreground">Custom</div>
                <CardDescription className="text-muted-foreground">For large organizations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <div className="w-1 h-1 bg-primary rounded-full mr-2"></div>Unlimited profiles
                  </li>
                  <li className="flex items-center">
                    <div className="w-1 h-1 bg-primary rounded-full mr-2"></div>Full AI suite + custom models
                  </li>
                  <li className="flex items-center">
                    <div className="w-1 h-1 bg-primary rounded-full mr-2"></div>24/7 dedicated support
                  </li>
                  <li className="flex items-center">
                    <div className="w-1 h-1 bg-primary rounded-full mr-2"></div>On-premise deployment
                  </li>
                  <li className="flex items-center">
                    <div className="w-1 h-1 bg-primary rounded-full mr-2"></div>SLA guarantees
                  </li>
                </ul>
                <Button variant="outline" className="w-full bg-transparent">
                  Contact Sales
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Shield className="h-6 w-6 text-primary" />
                <span className="text-xl font-bold text-foreground">Aegis</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Advanced AI-powered fake profile detection for secure platforms.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Product</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    API Docs
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Integrations
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Legal</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Terms
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Security
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 Aegis. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
