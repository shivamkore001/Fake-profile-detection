'use client';

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Loader2, Link as LinkIcon, Globe, AlertCircle } from 'lucide-react';

interface ScanProfileModalProps {
  children: React.ReactNode;
  onScan: (url: string, platform?: string) => void;
  isLoading: boolean;
}

export function ScanProfileModal({ children, onScan, isLoading }: ScanProfileModalProps) {
  const [open, setOpen] = useState(false);
  const [profileUrl, setProfileUrl] = useState('');
  const [platform, setPlatform] = useState('Instagram');
  const [scanDepth, setScanDepth] = useState('quick');
  const [error, setError] = useState(''); // NEW: Error state

  // Clear the error if they start typing again or change platforms
  useEffect(() => {
    if (error) setError('');
  }, [profileUrl, platform]);

  const handleSubmit = () => {
    if (!profileUrl.trim()) return;

    const urlLower = profileUrl.toLowerCase();

    // --- NEW: STRICT URL VALIDATION LOGIC ---
    if (platform === 'Instagram' && !urlLower.includes('instagram.com')) {
      setError("Wrong URL! Please enter a valid Instagram link.");
      return; // Stops the scan from happening
    }
    if (platform === 'Facebook' && !urlLower.includes('facebook.com')) {
      setError("Wrong URL! Please enter a valid Facebook link.");
      return; 
    }
    if (platform === 'Twitter' && !urlLower.includes('twitter.com') && !urlLower.includes('x.com')) {
      setError("Wrong URL! Please enter a valid Twitter or X link.");
      return; 
    }

    // If it passes validation, clear errors and start the scan
    setError('');
    onScan(profileUrl, platform); 
    setOpen(false);
    setProfileUrl('');
  };

  const handleCancel = () => {
    if (!isLoading) {
      setOpen(false);
      setProfileUrl('');
      setError('');
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[500px] bg-card/95 backdrop-blur-sm border-border/50">
        <DialogHeader>
          <DialogTitle className="font-display text-foreground">Scan New Profile</DialogTitle>
          <DialogDescription className="font-mono text-muted-foreground">Select a platform and enter a URL to run the AI.</DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="platformSelect" className="text-sm font-medium text-foreground">Social Media Platform</Label>
            <div className="relative border border-border/50 rounded-md overflow-hidden bg-background/50 focus-within:border-orange-500 transition-colors">
               <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
               <select 
                  id="platformSelect"
                  className="w-full bg-transparent pl-10 p-2 text-foreground outline-none appearance-none cursor-pointer"
                  value={platform}
                  onChange={(e) => setPlatform(e.target.value)}
                >
                  <option value="Instagram" className="bg-card text-foreground">Instagram</option>
                  <option value="Facebook" className="bg-card text-foreground">Facebook</option>
                  <option value="Twitter" className="bg-card text-foreground">X / Twitter</option>
               </select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="profileUrl" className="text-sm font-medium text-foreground">Profile URL or Username</Label>
            <div className="relative">
              <LinkIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="profileUrl"
                type="text"
                placeholder={platform === 'Instagram' ? "https://instagram.com/username" : `https://${platform.toLowerCase()}.com/username`}
                value={profileUrl}
                onChange={(e) => setProfileUrl(e.target.value)}
                className={`pl-10 bg-background/50 focus:border-orange-500 ${error ? 'border-red-500' : 'border-border/50'}`}
              />
            </div>
            
            {/* NEW: ERROR MESSAGE DISPLAY */}
            {error && (
              <div className="flex items-center mt-2 text-red-500 text-sm font-medium animate-in fade-in slide-in-from-top-1">
                <AlertCircle className="h-4 w-4 mr-1.5" />
                {error}
              </div>
            )}
          </div>

          <div className="space-y-3">
            <Label className="text-sm font-medium text-foreground">Scan Depth</Label>
            <RadioGroup value={scanDepth} onValueChange={setScanDepth} className="space-y-3">
              <div className="flex items-start space-x-3 p-3 rounded-lg border border-border/50 hover:bg-muted/20 transition-colors">
                <RadioGroupItem value="quick" id="quick" className="mt-1" />
                <div className="space-y-1 flex-1">
                  <Label htmlFor="quick" className="font-medium text-foreground cursor-pointer">Quick Scan</Label>
                  <p className="text-xs text-muted-foreground font-mono">Fast analysis using Random Forest model.</p>
                </div>
              </div>
            </RadioGroup>
          </div>
        </div>

        <DialogFooter className="flex gap-2">
          <Button variant="outline" onClick={handleCancel} disabled={isLoading} className="flex-1 border-border/50">Cancel</Button>
          <Button onClick={handleSubmit} disabled={isLoading || !profileUrl.trim()} className="flex-1 bg-orange-600 hover:bg-orange-500 text-white font-bold">
            {isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing...</> : 'Start AI Scan'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}