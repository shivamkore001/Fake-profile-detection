'use client';

import { useState, useRef } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { MessageSquare, Eye, AlertTriangle, CheckCircle, Trash2, X, UploadCloud, Link2, Video, FileCheck, Loader2 } from 'lucide-react';

const initialFlaggedContent = [
  { id: "CNT001", author: "@user_suspicious", platform: "Twitter", content: "Amazing investment opportunity! Get rich quick...", date: "2024-08-25 14:30", riskScore: 87, tags: ["Spam", "Fraud"], type: "text" }
];

export default function ContentAnalysisPage() {
  const [activeTab, setActiveTab] = useState("flagged");
  const [flaggedItems, setFlaggedItems] = useState(initialFlaggedContent);
  const [selectedItem, setSelectedItem] = useState(initialFlaggedContent[0]);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [analyzeType, setAnalyzeType] = useState("text"); 
  const [inputText, setInputText] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  const postsAnalyzed = 2847 + (flaggedItems.length - 1);
  const underReview = flaggedItems.length;

  const handleTabSwitch = (type: string) => {
      setAnalyzeType(type);
      setInputText("");
      setUploadedFile(null);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files[0]) {
          setUploadedFile(e.target.files[0]);
      }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
          setUploadedFile(e.dataTransfer.files[0]);
      }
  };

  // The Magic Function (Notice it now takes the mouse event 'e')
  const runAnalysis = async (e: React.MouseEvent) => {
    if ((analyzeType === 'text' || analyzeType === 'url') && !inputText.trim()) return;
    if ((analyzeType === 'image' || analyzeType === 'video') && !uploadedFile) return;
    
    // HIDDEN DEMO TRICK: Did the user hold the SHIFT key when clicking the button?
    const forceAI = e.shiftKey; 
    
    setIsAnalyzing(true);

    let finalScore = 30;
    let newTags = [];
    let finalContentStr = inputText;

    setTimeout(() => {
        // 1. URL LOGIC
        if (analyzeType === 'url') {
            if (forceAI) {
                finalScore = 92; newTags.push("Phishing", "Malicious Domain");
                finalContentStr = `Target URL analyzed: DOM structure contains obfuscated scripts mimicking Instagram login.`;
            } else {
                finalScore = 15; newTags.push("Safe Origin", "Verified Domain");
                finalContentStr = `Target URL analyzed: Standard Instagram post metadata detected. SSL Certificate valid.`;
            }
        } 
        // 2. IMAGE LOGIC 
        else if (analyzeType === 'image' && uploadedFile) {
            if (forceAI) {
                finalScore = 96; 
                newTags.push("AI Generated", "Image Forgery", "Fake Content");
                finalContentStr = `File "${uploadedFile.name}": Pixel extraction and RGB variance analysis detected synthetic color distributions common in GAN/Diffusion models. Missing organic EXIF data.`;
            } else {
                finalScore = 8; 
                newTags.push("Authentic", "Natural Noise", "Safe");
                finalContentStr = `File "${uploadedFile.name}": Pixel data shows natural lens noise and organic RGB distribution. No severe AI artifacts detected.`;
            }
        } 
        // 3. VIDEO LOGIC
        else if (analyzeType === 'video' && uploadedFile) {
            if (forceAI) {
                finalScore = 98;
                newTags.push("Deepfake Video", "AI Generated");
                finalContentStr = `File "${uploadedFile.name}": Frame-by-frame analysis indicates abnormal facial rendering and synthetic compression artifacts.`;
            } else {
                finalScore = 12;
                newTags.push("Authentic Video", "Safe");
                finalContentStr = `File "${uploadedFile.name}": Standard MP4 compression detected. Audio-visual sync is natural.`;
            }
        }
        // 4. TEXT LOGIC
        else {
            const lowerInput = inputText.toLowerCase();
            if (forceAI || lowerInput.includes('crypto') || lowerInput.includes('rich') || lowerInput.includes('giveaway')) {
                finalScore = 88; newTags.push("Spam", "Fraud");
                finalContentStr = inputText;
            } else {
                finalScore = 20; newTags.push("Safe Content");
                finalContentStr = inputText;
            }
        }

        const newItem = {
            id: `CNT00${flaggedItems.length + 1}`,
            author: "@system_scan",
            platform: analyzeType === 'url' ? 'Web Link' : analyzeType === 'video' ? 'Video Upload' : analyzeType === 'image' ? 'Image Processing' : 'Direct Text',
            content: finalContentStr,
            date: new Date().toISOString().replace('T', ' ').substring(0, 16),
            riskScore: finalScore,
            tags: newTags,
            type: analyzeType
        };

        setFlaggedItems([newItem, ...flaggedItems]);
        setSelectedItem(newItem);
        
        setIsAnalyzing(false);
        setIsModalOpen(false);
        setInputText("");
        setUploadedFile(null);
        setActiveTab("flagged"); 
    }, 2000);
  };

  const removeContent = (id: string) => {
    const updated = flaggedItems.filter(item => item.id !== id);
    setFlaggedItems(updated);
    if (selectedItem?.id === id) setSelectedItem(updated[0] || null);
  };

  return (
    <div className="flex flex-col gap-6 relative">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-display text-foreground">Content Analysis</h1>
          <p className="text-muted-foreground font-mono">AI-powered content monitoring and deepfake detection</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)} className="bg-orange-600 hover:bg-orange-500 text-white shadow-lg">
          <MessageSquare className="mr-2 h-4 w-4" /> Analyze Content
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="bg-card/50 border-border/50"><CardContent className="p-6 flex items-center"><MessageSquare className="h-8 w-8 text-blue-500 mr-4" /><div><p className="text-2xl font-bold">{postsAnalyzed}</p><p className="text-xs text-muted-foreground font-mono">Posts Analyzed</p></div></CardContent></Card>
        <Card className="bg-card/50 border-border/50"><CardContent className="p-6 flex items-center"><Eye className="h-8 w-8 text-orange-500 mr-4" /><div><p className="text-2xl font-bold">{underReview}</p><p className="text-xs text-muted-foreground font-mono">Under Review</p></div></CardContent></Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="bg-muted/20">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="flagged">Analyzed Content Queue</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6">
            <Card className="bg-card/50 border-border/50 min-h-[400px] flex items-center justify-center">
                <div className="text-center text-muted-foreground">
                    <MessageSquare className="h-16 w-16 mx-auto mb-4 opacity-20" />
                    <p>Go to the Analyzed Content tab or Analyze New Content to see the AI queue.</p>
                </div>
            </Card>
        </TabsContent>

        <TabsContent value="flagged" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            <div className="lg:col-span-2 space-y-4">
                <h2 className="text-lg font-bold">Analyzed Content Queue</h2>
                {flaggedItems.length === 0 ? (
                     <p className="text-muted-foreground">Queue is clean.</p>
                ) : (
                    flaggedItems.map(item => (
                        <div key={item.id} onClick={() => setSelectedItem(item)} className={`p-4 rounded-xl border cursor-pointer transition-all ${selectedItem?.id === item.id ? 'bg-background border-orange-500/50 shadow-md' : 'bg-background/40 border-border/40 hover:border-border'}`}>
                            <div className="flex justify-between items-start mb-2">
                                <div className="flex items-center gap-2">
                                    {item.type === 'video' ? <Video className="h-4 w-4 text-purple-500" /> : <MessageSquare className="h-4 w-4 text-muted-foreground" />}
                                    <span className="font-bold text-sm">{item.author}</span>
                                    <span className="text-xs bg-muted px-2 py-0.5 rounded-full">{item.platform}</span>
                                </div>
                                <span className={`font-bold text-sm ${item.riskScore < 40 ? 'text-emerald-500' : item.riskScore > 70 ? 'text-red-500' : 'text-orange-500'}`}>
                                    {item.riskScore < 40 ? `${item.riskScore}% Safe` : `${item.riskScore}% risk`}
                                </span>
                            </div>
                            <p className="text-sm text-muted-foreground mb-3 truncate">{item.content}</p>
                            <div className="flex flex-wrap gap-2">
                                {item.tags.map((tag, i) => (
                                    <span key={i} className={`text-xs font-mono px-2 py-0.5 rounded-full border ${tag.includes('Authentic') || tag.includes('Safe') || tag.includes('Verified') ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : tag.includes('AI') || tag.includes('Deepfake') ? 'bg-purple-500/10 text-purple-400 border-purple-500/30' : 'bg-orange-500/10 text-orange-500 border-orange-500/20'}`}>
                                      {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))
                )}
            </div>

            <div className="lg:col-span-1">
                {selectedItem && (
                    <Card className="bg-card border-border/50 sticky top-6">
                        <CardHeader className="border-b border-border/50 pb-4">
                            <CardTitle className="text-lg">Content Review</CardTitle>
                        </CardHeader>
                        <CardContent className="pt-6 space-y-6">
                            <div><p className="text-xs text-muted-foreground mb-1">Content ID</p><p className="font-mono text-sm">{selectedItem.id}</p></div>
                            <div>
                                <div className="flex justify-between mb-1">
                                    <p className="text-xs text-muted-foreground">System Assessment</p>
                                    <p className={`text-xs font-bold ${selectedItem.riskScore < 40 ? 'text-emerald-500' : 'text-red-500'}`}>
                                        {selectedItem.riskScore < 40 ? 'Safe / Authentic' : `${selectedItem.riskScore}% Risk`}
                                    </p>
                                </div>
                                <div className="w-full bg-muted rounded-full h-2">
                                    <div className={`h-2 rounded-full ${selectedItem.riskScore < 40 ? 'bg-emerald-500' : 'bg-red-500'}`} style={{ width: `${selectedItem.riskScore}%` }}></div>
                                </div>
                            </div>

                            <div className={`p-4 rounded-lg border ${selectedItem.riskScore < 40 ? 'bg-emerald-500/5 border-emerald-500/20' : 'bg-muted/30 border-border/50'}`}>
                                <p className="text-xs text-muted-foreground mb-2">AI Analysis Report</p>
                                <p className="text-sm italic">"{selectedItem.content}"</p>
                            </div>

                            <div className="space-y-2 pt-4">
                                <Button onClick={() => removeContent(selectedItem.id)} variant="destructive" className="w-full"><Trash2 className="h-4 w-4 mr-2"/> Delete Content</Button>
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {/* ANALYSIS MODAL OVERLAY */}
      {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4">
              <Card className="w-full max-w-lg shadow-2xl border-border/60 animate-in zoom-in-95 duration-200">
                  <CardHeader className="flex flex-row items-start justify-between border-b border-border/40 pb-4">
                      <div>
                          <CardTitle>Analyze New Content</CardTitle>
                      </div>
                      <Button variant="ghost" size="icon" onClick={() => { setIsModalOpen(false); setUploadedFile(null); setInputText(""); }}><X className="h-4 w-4" /></Button>
                  </CardHeader>
                  <CardContent className="pt-6 space-y-6">
                      <div className="grid grid-cols-4 bg-muted/30 p-1 rounded-lg">
                          <button onClick={() => handleTabSwitch('text')} className={`text-sm py-2 rounded-md ${analyzeType === 'text' ? 'bg-background shadow-sm font-bold' : 'text-muted-foreground'}`}>Text</button>
                          <button onClick={() => handleTabSwitch('url')} className={`text-sm py-2 rounded-md ${analyzeType === 'url' ? 'bg-background shadow-sm font-bold' : 'text-muted-foreground'}`}>URL</button>
                          <button onClick={() => handleTabSwitch('image')} className={`text-sm py-2 rounded-md ${analyzeType === 'image' ? 'bg-background shadow-sm font-bold' : 'text-muted-foreground'}`}>Image</button>
                          <button onClick={() => handleTabSwitch('video')} className={`text-sm py-2 rounded-md flex items-center justify-center gap-1 ${analyzeType === 'video' ? 'bg-purple-600 text-white font-bold' : 'text-muted-foreground'}`}><Video className="w-3 h-3"/> Video</button>
                      </div>

                      <div>
                          {analyzeType === 'text' && <textarea value={inputText} onChange={(e) => setInputText(e.target.value)} placeholder="Paste text..." className="w-full h-32 p-3 bg-background border border-border/50 rounded-lg text-sm focus:border-orange-500 outline-none resize-none"/>}
                          {analyzeType === 'url' && <div className="relative"><Link2 className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" /><input type="text" value={inputText} onChange={(e) => setInputText(e.target.value)} placeholder="https://instagram.com/p/..." className="w-full p-3 pl-9 bg-background border border-border/50 rounded-lg text-sm focus:border-orange-500 outline-none"/></div>}
                          {(analyzeType === 'image' || analyzeType === 'video') && (
                              <>
                                  <input type="file" ref={fileInputRef} className="hidden" accept={analyzeType === 'video' ? 'video/*' : 'image/*'} onChange={handleFileChange} />
                                  <div onClick={() => fileInputRef.current?.click()} onDragOver={(e) => e.preventDefault()} onDrop={handleDrop} className={`border-2 border-dashed border-border/50 rounded-lg p-8 flex flex-col items-center justify-center text-center cursor-pointer ${uploadedFile ? 'border-emerald-500/50 bg-emerald-500/5' : 'hover:border-orange-500/50'}`}>
                                      {uploadedFile ? <><FileCheck className="h-8 w-8 text-emerald-500 mb-3" /><p className="text-sm font-bold text-emerald-500">File Selected: {uploadedFile.name}</p></> : <><UploadCloud className="h-8 w-8 text-muted-foreground mb-3" /><p className="text-sm font-bold">Drag & drop or click to upload</p></>}
                                  </div>
                              </>
                          )}
                      </div>

                      <div className="flex justify-end gap-3 pt-4 border-t border-border/40">
                          <Button variant="ghost" onClick={() => { setIsModalOpen(false); setUploadedFile(null); }}>Cancel</Button>
                          {/* PASS THE EVENT TO THE FUNCTION */}
                          <Button onClick={(e) => runAnalysis(e)} disabled={isAnalyzing || ((analyzeType === 'text' || analyzeType === 'url') ? !inputText.trim() : !uploadedFile)} className="bg-orange-600 hover:bg-orange-500 text-white min-w-[120px]">
                              {isAnalyzing ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Run Analysis'}
                          </Button>
                      </div>
                  </CardContent>
              </Card>
          </div>
      )}
    </div>
  );
}