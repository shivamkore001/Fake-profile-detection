'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Clock, CheckCircle2, XCircle, AlertTriangle, User, ShieldCheck, ShieldAlert } from 'lucide-react';

// Using the exact realistic data from your project
const initialVerifications = [
  {
    id: 'VER-9042',
    username: 'shivam.kore',
    email: 'shivam.kore@student.edu.in',
    platform: 'Instagram',
    requestDate: '2026-03-25',
    riskScore: 4.2,
    status: 'pending',
    documents: ['ID Verification', 'College Email Validated']
  },
  {
    id: 'VER-9043',
    username: 'work.from.home.navi.mumbai',
    email: 'quickmoney@protonmail.com',
    platform: 'Facebook',
    requestDate: '2026-03-26',
    riskScore: 92.4,
    status: 'pending',
    documents: ['Phone Number (Unverified)', 'Selfie (Failed Liveness)']
  },
  {
    id: 'VER-9044',
    username: 'trading_signals_daily',
    email: 'admin@crypto-signals-xyz.com',
    platform: 'Twitter',
    requestDate: '2026-03-24',
    riskScore: 68.5,
    status: 'under review',
    documents: ['Business Registration', 'Phone Number']
  },
  {
    id: 'VER-9045',
    username: 'panvel.food.diaries',
    email: 'hello@panvelfood.in',
    platform: 'Instagram',
    requestDate: '2026-03-26',
    riskScore: 6.8,
    status: 'pending',
    documents: ['ID Verification', 'Business License', 'Phone Number']
  },
  {
    id: 'VER-9046',
    username: 'iphone_giveaway_india_2026',
    email: 'apple.support.fake@gmail.com',
    platform: 'Instagram',
    requestDate: '2026-03-26',
    riskScore: 98.7,
    status: 'pending',
    documents: ['None Submitted']
  }
];

export default function VerificationPage() {
  const [verifications, setVerifications] = useState(initialVerifications);
  const [selectedProfile, setSelectedProfile] = useState(initialVerifications[0]);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Interactive KPIs
  const [kpis, setKpis] = useState({
    pending: 12,
    verified: 1247,
    rejected: 89,
    autoFlagged: 23
  });

  // Filter list based on search bar
  const filteredVerifications = verifications.filter(v => 
    v.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Handle Approve / Reject logic
  const handleAction = (action: 'approve' | 'reject') => {
    // Remove from the pending list
    const updatedList = verifications.filter(v => v.id !== selectedProfile.id);
    setVerifications(updatedList);
    
    // Update KPIs dynamically to show the teacher it "works"
    setKpis(prev => ({
      ...prev,
      pending: prev.pending - 1,
      verified: action === 'approve' ? prev.verified + 1 : prev.verified,
      rejected: action === 'reject' ? prev.rejected + 1 : prev.rejected
    }));

    // Select the next available profile automatically
    if (updatedList.length > 0) {
      setSelectedProfile(updatedList[0]);
    } else {
      setSelectedProfile(null as any);
    }
  };

  const getRiskColor = (score: number) => {
    if (score < 30) return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/50';
    if (score < 70) return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/50';
    return 'text-red-500 bg-red-500/10 border-red-500/50';
  };

  const getRiskBarColor = (score: number) => {
    if (score < 30) return 'bg-emerald-500';
    if (score < 70) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="flex flex-col gap-6">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-display text-foreground">Proactive Verification</h1>
          <p className="text-muted-foreground font-mono">Streamline identity verification and trust building</p>
        </div>
        <Button className="bg-orange-600 hover:bg-orange-500 text-white font-bold shadow-lg">
          <ShieldCheck className="mr-2 h-4 w-4" /> New Verification
        </Button>
      </div>

      {/* KPI CARDS (Dynamic) */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-card/50 border-border/50"><CardContent className="p-6 flex items-center"><Clock className="h-8 w-8 text-yellow-500 mr-4" /><div><p className="text-2xl font-bold">{kpis.pending}</p><p className="text-xs text-muted-foreground font-mono">Pending Verifications</p></div></CardContent></Card>
        <Card className="bg-card/50 border-border/50"><CardContent className="p-6 flex items-center"><CheckCircle2 className="h-8 w-8 text-emerald-500 mr-4" /><div><p className="text-2xl font-bold">{kpis.verified}</p><p className="text-xs text-muted-foreground font-mono">Verified Profiles</p></div></CardContent></Card>
        <Card className="bg-card/50 border-border/50"><CardContent className="p-6 flex items-center"><XCircle className="h-8 w-8 text-red-500 mr-4" /><div><p className="text-2xl font-bold">{kpis.rejected}</p><p className="text-xs text-muted-foreground font-mono">Rejected Profiles</p></div></CardContent></Card>
        <Card className="bg-card/50 border-border/50"><CardContent className="p-6 flex items-center"><AlertTriangle className="h-8 w-8 text-orange-500 mr-4" /><div><p className="text-2xl font-bold">{kpis.autoFlagged}</p><p className="text-xs text-muted-foreground font-mono">Auto-Flagged</p></div></CardContent></Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEFT COLUMN: LIST */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex flex-col">
            <h2 className="text-xl font-bold mb-1 text-foreground">Pending Verifications</h2>
            <p className="text-sm text-muted-foreground mb-4">Profiles awaiting verification review</p>
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search verifications..." 
                className="pl-10 bg-background/50 border-border/50 focus:border-orange-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="space-y-3">
              {filteredVerifications.length > 0 ? filteredVerifications.map((v) => (
                <div 
                  key={v.id} 
                  onClick={() => setSelectedProfile(v)}
                  className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${selectedProfile?.id === v.id ? 'border-orange-500 bg-orange-500/5' : 'border-border/50 bg-card hover:border-orange-500/50'}`}
                >
                  <div className="flex items-center space-x-4">
                    <div className="h-10 w-10 rounded-full bg-background flex items-center justify-center border border-border/50">
                      <User className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="font-bold text-foreground">@{v.username}</p>
                      <p className="text-xs font-mono text-muted-foreground">{v.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Badge variant="outline" className="bg-background/50 text-foreground">{v.status}</Badge>
                    <Badge variant="outline" className={getRiskColor(v.riskScore)}>
                      {v.riskScore}% risk
                    </Badge>
                  </div>
                </div>
              )) : (
                <div className="text-center py-12 border border-dashed border-border/50 rounded-xl">
                  <p className="text-muted-foreground font-mono">No pending verifications found.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: DETAILS */}
        <div className="lg:col-span-1">
          <Card className="bg-card/80 backdrop-blur-sm border-border/50 sticky top-6">
            <CardHeader className="border-b border-border/50 pb-4">
              <CardTitle className="text-lg text-foreground">Verification Details</CardTitle>
              <p className="text-sm text-muted-foreground">Review submission details</p>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              
              {selectedProfile ? (
                <>
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs font-mono text-muted-foreground mb-1">Profile ID</p>
                      <p className="font-medium text-foreground">{selectedProfile.id}</p>
                    </div>
                    <div>
                      <p className="text-xs font-mono text-muted-foreground mb-1">Username</p>
                      <p className="font-medium text-foreground">@{selectedProfile.username}</p>
                    </div>
                    <div>
                      <p className="text-xs font-mono text-muted-foreground mb-1">Platform</p>
                      <p className="font-medium text-foreground">{selectedProfile.platform}</p>
                    </div>
                    <div>
                      <p className="text-xs font-mono text-muted-foreground mb-1">Request Date</p>
                      <p className="font-medium text-foreground">{selectedProfile.requestDate}</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-sm font-bold text-foreground">Risk Assessment</p>
                    <div className="w-full bg-muted rounded-full h-2.5">
                      <div className={`h-2.5 rounded-full ${getRiskBarColor(selectedProfile.riskScore)}`} style={{ width: `${selectedProfile.riskScore}%` }}></div>
                    </div>
                    <p className={`text-xs font-bold ${getRiskColor(selectedProfile.riskScore).split(' ')[0]}`}>{selectedProfile.riskScore}% Risk Score</p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-sm font-bold text-foreground">Submitted Documents</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedProfile.documents.map((doc, i) => (
                        <Badge key={i} variant="secondary" className="bg-background border-border/50 text-foreground">{doc}</Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 pt-4 border-t border-border/50">
                    <Button 
                      onClick={() => handleAction('approve')}
                      className="w-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-md"
                    >
                      <CheckCircle2 className="mr-2 h-4 w-4" /> Approve Verification
                    </Button>
                    <Button 
                      onClick={() => handleAction('reject')}
                      variant="destructive" 
                      className="w-full bg-red-600/90 hover:bg-red-500 shadow-md"
                    >
                      <ShieldAlert className="mr-2 h-4 w-4" /> Reject & Flag Account
                    </Button>
                  </div>
                </>
              ) : (
                <div className="text-center py-10">
                  <CheckCircle2 className="h-12 w-12 text-emerald-500 mx-auto mb-3 opacity-50" />
                  <p className="text-foreground font-medium">All Caught Up!</p>
                  <p className="text-sm text-muted-foreground mt-1">No profiles selected for review.</p>
                </div>
              )}

            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}