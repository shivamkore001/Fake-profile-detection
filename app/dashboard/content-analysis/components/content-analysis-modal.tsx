// Copilot Prompt: Create a complete, multi-step "Analyze Content" modal component.
// Target file: app/dashboard/content-analysis/components/content-analysis-modal.tsx
// Technologies: Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui.

'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, FileUp } from 'lucide-react';

// Define a type for the analysis results for type safety
type AnalysisResult = {
  overallRisk: 'Low' | 'Medium' | 'High';
  sentiment: 'Positive' | 'Negative' | 'Neutral';
  toxicityScore: number;
  flaggedTopics: string[];
  imageAnalysis?: {
    isAiGenerated: boolean;
    confidence: number;
  };
};

interface ContentAnalysisModalProps {
  children: React.ReactNode;
}

export function ContentAnalysisModal({ children }: ContentAnalysisModalProps) {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<'form' | 'loading' | 'results'>('form');
  const [activeTab, setActiveTab] = useState<'text' | 'image' | 'url'>('text');
  
  // Form inputs
  const [textContent, setTextContent] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [urlContent, setUrlContent] = useState('');
  
  // Analysis options
  const [analysisOptions, setAnalysisOptions] = useState({
    sentiment: true,
    toxicity: true,
    topicExtraction: false,
    imageForgery: false
  });
  
  // Analysis results
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);

  const resetForm = () => {
    setView('form');
    setActiveTab('text');
    setTextContent('');
    setImageFile(null);
    setUrlContent('');
    setAnalysisOptions({
      sentiment: true,
      toxicity: true,
      topicExtraction: false,
      imageForgery: false
    });
    setAnalysisResult(null);
  };

  const handleClose = () => {
    setOpen(false);
    setTimeout(resetForm, 300); // Reset after dialog closes
  };

  const generateMockResults = (): AnalysisResult => {
    const risks: ('Low' | 'Medium' | 'High')[] = ['Low', 'Medium', 'High'];
    const sentiments: ('Positive' | 'Negative' | 'Neutral')[] = ['Positive', 'Negative', 'Neutral'];
    const topics = ['Spam', 'Urgency', 'Phishing', 'Scam', 'Misleading', 'Fraud', 'Malware'];
    
    const overallRisk = risks[Math.floor(Math.random() * risks.length)];
    const sentiment = sentiments[Math.floor(Math.random() * sentiments.length)];
    const toxicityScore = Math.floor(Math.random() * 100);
    const flaggedTopics = topics.slice(0, Math.floor(Math.random() * 4) + 1);
    
    const result: AnalysisResult = {
      overallRisk,
      sentiment,
      toxicityScore,
      flaggedTopics
    };
    
    // Add image analysis if analyzing an image
    if (activeTab === 'image' && analysisOptions.imageForgery) {
      result.imageAnalysis = {
        isAiGenerated: Math.random() > 0.5,
        confidence: Math.floor(Math.random() * 30) + 70 // 70-100%
      };
    }
    
    return result;
  };

  const handleRunAnalysis = () => {
    // Check if we have content to analyze
    const hasContent = (
      (activeTab === 'text' && textContent.trim()) ||
      (activeTab === 'image' && imageFile) ||
      (activeTab === 'url' && urlContent.trim())
    );
    
    if (!hasContent) return;
    
    setView('loading');
    
    // Simulate API call
    setTimeout(() => {
      const results = generateMockResults();
      setAnalysisResult(results);
      setView('results');
    }, 2500);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      setImageFile(file);
    }
  };

  const getRiskBadgeColor = (risk: string) => {
    switch (risk) {
      case 'Low': return 'bg-green-500/20 text-green-500';
      case 'Medium': return 'bg-yellow-500/20 text-yellow-500';
      case 'High': return 'bg-red-500/20 text-red-500';
      default: return 'bg-gray-500/20 text-gray-500';
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] bg-card/95 backdrop-blur-sm border-border/50">
        <DialogHeader>
          <DialogTitle className="font-display text-foreground">Analyze New Content</DialogTitle>
          <DialogDescription className="font-mono text-muted-foreground">
            Submit text, an image, or a post URL for a detailed content risk assessment.
          </DialogDescription>
        </DialogHeader>

        {view === 'form' && (
          <div className="space-y-6">
            {/* Tabbed Input */}
            <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as 'text' | 'image' | 'url')}>
              <TabsList className="grid w-full grid-cols-3 bg-muted/20">
                <TabsTrigger value="text">By Text</TabsTrigger>
                <TabsTrigger value="image">By Image</TabsTrigger>
                <TabsTrigger value="url">By Post URL</TabsTrigger>
              </TabsList>
              
              <TabsContent value="text" className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="text-content">Content to analyze</Label>
                  <Textarea
                    id="text-content"
                    placeholder="Paste content here..."
                    value={textContent}
                    onChange={(e) => setTextContent(e.target.value)}
                    className="min-h-[120px] bg-background/50 border-border/50 focus:border-primary"
                  />
                </div>
              </TabsContent>
              
              <TabsContent value="image" className="space-y-4">
                <div className="space-y-2">
                  <Label>Upload image for analysis</Label>
                  <div 
                    className="border-2 border-dashed border-border/50 rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer"
                    onClick={() => document.getElementById('image-upload')?.click()}
                  >
                    <FileUp className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                    {imageFile ? (
                      <div>
                        <p className="text-sm font-medium text-foreground">{imageFile.name}</p>
                        <p className="text-xs text-muted-foreground">Click to change file</p>
                      </div>
                    ) : (
                      <div>
                        <p className="text-sm font-medium text-foreground">Drag & drop image or click to upload</p>
                        <p className="text-xs text-muted-foreground">PNG, JPG, JPEG up to 10MB</p>
                      </div>
                    )}
                    <input
                      id="image-upload"
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="url" className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="url-content">Post URL</Label>
                  <Input
                    id="url-content"
                    type="url"
                    placeholder="https://..."
                    value={urlContent}
                    onChange={(e) => setUrlContent(e.target.value)}
                    className="bg-background/50 border-border/50 focus:border-primary"
                  />
                </div>
              </TabsContent>
            </Tabs>

            {/* Analysis Options */}
            <div className="space-y-3">
              <Label className="text-sm font-medium text-foreground">Analysis Options</Label>
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="sentiment"
                    checked={analysisOptions.sentiment}
                    onCheckedChange={(checked) =>
                      setAnalysisOptions(prev => ({ ...prev, sentiment: checked as boolean }))
                    }
                  />
                  <Label htmlFor="sentiment" className="text-sm cursor-pointer">Sentiment Analysis</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="toxicity"
                    checked={analysisOptions.toxicity}
                    onCheckedChange={(checked) =>
                      setAnalysisOptions(prev => ({ ...prev, toxicity: checked as boolean }))
                    }
                  />
                  <Label htmlFor="toxicity" className="text-sm cursor-pointer">Toxicity Detection</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="topics"
                    checked={analysisOptions.topicExtraction}
                    onCheckedChange={(checked) =>
                      setAnalysisOptions(prev => ({ ...prev, topicExtraction: checked as boolean }))
                    }
                  />
                  <Label htmlFor="topics" className="text-sm cursor-pointer">Topic Extraction</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="forgery"
                    checked={analysisOptions.imageForgery}
                    disabled={activeTab !== 'image'}
                    onCheckedChange={(checked) =>
                      setAnalysisOptions(prev => ({ ...prev, imageForgery: checked as boolean }))
                    }
                  />
                  <Label 
                    htmlFor="forgery" 
                    className={`text-sm cursor-pointer ${activeTab !== 'image' ? 'text-muted-foreground' : ''}`}
                  >
                    Image Forgery Check
                  </Label>
                </div>
              </div>
            </div>
          </div>
        )}

        {view === 'loading' && (
          <div className="flex flex-col items-center justify-center h-48 space-y-4">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <p className="text-lg text-foreground font-mono">
              Analyzing content... This may take a moment.
            </p>
          </div>
        )}

        {view === 'results' && analysisResult && (
          <div className="space-y-6">
            <h3 className="text-lg font-display font-semibold text-foreground">Analysis Summary</h3>
            
            <Card className="bg-background/50 border-border/50">
              <CardContent className="space-y-4 p-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Overall Risk</Label>
                    <div className="mt-1">
                      <Badge className={getRiskBadgeColor(analysisResult.overallRisk)}>
                        {analysisResult.overallRisk}
                      </Badge>
                    </div>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Sentiment</Label>
                    <p className="text-sm font-medium text-foreground mt-1">
                      {analysisResult.sentiment}
                    </p>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Toxicity Score</Label>
                    <p className="text-sm font-medium text-foreground mt-1 font-mono">
                      {analysisResult.toxicityScore} / 100
                    </p>
                  </div>
                  
                  {analysisResult.imageAnalysis && (
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">Image Analysis</Label>
                      <p className="text-sm font-medium text-foreground mt-1">
                        {analysisResult.imageAnalysis.isAiGenerated 
                          ? `AI-Generated Detected (${analysisResult.imageAnalysis.confidence}% confidence)`
                          : `Authentic (${analysisResult.imageAnalysis.confidence}% confidence)`
                        }
                      </p>
                    </div>
                  )}
                </div>
                
                {analysisResult.flaggedTopics.length > 0 && (
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Flagged Topics</Label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {analysisResult.flaggedTopics.map((topic) => (
                        <Badge key={topic} variant="outline" className="border-red-500/50 text-red-500">
                          {topic}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        <DialogFooter className="flex space-x-2">
          {view === 'form' && (
            <>
              <Button variant="outline" onClick={handleClose} className="border-border/50 hover:bg-muted/50">
                Cancel
              </Button>
              <Button
                onClick={handleRunAnalysis}
                disabled={
                  (activeTab === 'text' && !textContent.trim()) ||
                  (activeTab === 'image' && !imageFile) ||
                  (activeTab === 'url' && !urlContent.trim())
                }
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                Run Analysis
              </Button>
            </>
          )}
          
          {view === 'results' && (
            <>
              <Button
                variant="outline"
                onClick={() => setView('form')}
                className="border-border/50 hover:bg-muted/50"
              >
                Analyze Another
              </Button>
              <Button
                onClick={handleClose}
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                View Full Report
              </Button>
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
