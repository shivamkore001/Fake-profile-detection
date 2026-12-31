// Copilot Prompt: Create a complete, multi-step, full-page "New Verification" workflow.
// Target file: app/dashboard/proactive-verification/new/page.tsx
// Technologies: Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui.

'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { User, FileUp, Camera, CheckCircle, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

type FormData = {
  fullName: string;
  dateOfBirth: string;
  country: string;
  documentType: string;
  frontDocument: File | null;
  backDocument: File | null;
  livenessCompleted: boolean;
  consentGiven: boolean;
};

const steps = [
  { id: 1, title: 'Personal Details', description: 'Basic information' },
  { id: 2, title: 'Document Upload', description: 'Identity documents' },
  { id: 3, title: 'Liveness Check', description: 'Biometric verification' },
  { id: 4, title: 'Review', description: 'Confirm & submit' }
];

const countries = [
  'United States',
  'Canada',
  'United Kingdom',
  'Germany',
  'France',
  'Australia',
  'Japan',
  'Brazil',
  'India',
  'Singapore'
];

export default function NewVerificationPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    dateOfBirth: '',
    country: '',
    documentType: '',
    frontDocument: null,
    backDocument: null,
    livenessCompleted: false,
    consentGiven: false
  });

  const updateFormData = (field: keyof FormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = (field: 'frontDocument' | 'backDocument') => (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      updateFormData(field, file);
    }
  };

  const isStepValid = (step: number): boolean => {
    switch (step) {
      case 1:
        return !!(formData.fullName && formData.dateOfBirth && formData.country);
      case 2:
        const frontValid = !!formData.frontDocument;
        const backValid = formData.documentType === "Driver's License" ? !!formData.backDocument : true;
        return !!(formData.documentType && frontValid && backValid);
      case 3:
        return formData.livenessCompleted;
      case 4:
        return formData.consentGiven;
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (currentStep < 4 && isStepValid(currentStep)) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSubmit = () => {
    if (isStepValid(4)) {
      setIsSubmitting(true);
      // Simulate API call
      setTimeout(() => {
        setCurrentStep(5);
        setIsSubmitting(false);
      }, 2000);
    }
  };

  const handleStartLivenessCheck = () => {
    // Simulate liveness check completion
    updateFormData('livenessCompleted', true);
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="fullName">Full Legal Name</Label>
              <Input
                id="fullName"
                type="text"
                placeholder="Enter your full legal name"
                value={formData.fullName}
                onChange={(e) => updateFormData('fullName', e.target.value)}
                className="bg-background/50 border-border/50 focus:border-primary"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dateOfBirth">Date of Birth</Label>
              <Input
                id="dateOfBirth"
                type="date"
                value={formData.dateOfBirth}
                onChange={(e) => updateFormData('dateOfBirth', e.target.value)}
                className="bg-background/50 border-border/50 focus:border-primary"
              />
            </div>
            <div className="space-y-2">
              <Label>Country of Residence</Label>
              <Select onValueChange={(value) => updateFormData('country', value)} value={formData.country}>
                <SelectTrigger className="bg-background/50 border-border/50">
                  <SelectValue placeholder="Select your country" />
                </SelectTrigger>
                <SelectContent>
                  {countries.map((country) => (
                    <SelectItem key={country} value={country}>
                      {country}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label>Document Type</Label>
              <Select onValueChange={(value) => updateFormData('documentType', value)} value={formData.documentType}>
                <SelectTrigger className="bg-background/50 border-border/50">
                  <SelectValue placeholder="Select document type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Passport">Passport</SelectItem>
                  <SelectItem value="Driver's License">Driver's License</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Upload Front of Document</Label>
              <div 
                className="border-2 border-dashed border-border/50 rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer"
                onClick={() => document.getElementById('front-upload')?.click()}
              >
                <FileUp className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                {formData.frontDocument ? (
                  <div>
                    <p className="text-sm font-medium text-foreground">{formData.frontDocument.name}</p>
                    <p className="text-xs text-muted-foreground">Click to change file</p>
                  </div>
                ) : (
                  <div>
                    <p className="text-sm font-medium text-foreground">Click to upload document</p>
                    <p className="text-xs text-muted-foreground">PNG, JPG, PDF up to 10MB</p>
                  </div>
                )}
                <input
                  id="front-upload"
                  type="file"
                  accept="image/*,.pdf"
                  onChange={handleFileUpload('frontDocument')}
                  className="hidden"
                />
              </div>
            </div>

            {formData.documentType === "Driver's License" && (
              <div className="space-y-2">
                <Label>Upload Back of Document</Label>
                <div 
                  className="border-2 border-dashed border-border/50 rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer"
                  onClick={() => document.getElementById('back-upload')?.click()}
                >
                  <FileUp className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                  {formData.backDocument ? (
                    <div>
                      <p className="text-sm font-medium text-foreground">{formData.backDocument.name}</p>
                      <p className="text-xs text-muted-foreground">Click to change file</p>
                    </div>
                  ) : (
                    <div>
                      <p className="text-sm font-medium text-foreground">Click to upload back of document</p>
                      <p className="text-xs text-muted-foreground">PNG, JPG, PDF up to 10MB</p>
                    </div>
                  )}
                  <input
                    id="back-upload"
                    type="file"
                    accept="image/*,.pdf"
                    onChange={handleFileUpload('backDocument')}
                    className="hidden"
                  />
                </div>
              </div>
            )}
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center space-y-4">
              <h3 className="text-lg font-semibold text-foreground">Biometric Verification</h3>
              <p className="text-sm text-muted-foreground">
                Please prepare for a liveness check to verify your identity. Ensure you are in a well-lit area and look directly at the camera.
              </p>
            </div>
            
            <div className="flex justify-center">
              <div className="w-full max-w-md aspect-video bg-black rounded-lg flex items-center justify-center border-2 border-border/50">
                <div className="text-center text-white">
                  <Camera className="h-16 w-16 mx-auto mb-4 opacity-60" />
                  <p className="text-sm">Position your face in the center</p>
                </div>
              </div>
            </div>

            <div className="text-center">
              <Button
                onClick={handleStartLivenessCheck}
                disabled={formData.livenessCompleted}
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                {formData.livenessCompleted ? 'Liveness Check Complete' : 'Start Liveness Check'}
              </Button>
            </div>

            {formData.livenessCompleted && (
              <div className="text-center">
                <div className="inline-flex items-center space-x-2 text-green-500">
                  <CheckCircle className="h-5 w-5" />
                  <span className="text-sm font-medium">Biometric verification completed successfully</span>
                </div>
              </div>
            )}
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Review Your Information</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Full Name</Label>
                    <p className="text-sm font-medium text-foreground">{formData.fullName}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Date of Birth</Label>
                    <p className="text-sm font-medium text-foreground">{formData.dateOfBirth}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Country</Label>
                    <p className="text-sm font-medium text-foreground">{formData.country}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Document Type</Label>
                    <p className="text-sm font-medium text-foreground">{formData.documentType}</p>
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-muted-foreground">Uploaded Documents</Label>
                  <div className="mt-2 space-y-1">
                    {formData.frontDocument && (
                      <p className="text-xs text-foreground">✓ Front: {formData.frontDocument.name}</p>
                    )}
                    {formData.backDocument && (
                      <p className="text-xs text-foreground">✓ Back: {formData.backDocument.name}</p>
                    )}
                    {formData.livenessCompleted && (
                      <p className="text-xs text-foreground">✓ Liveness check completed</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-border/50 pt-6">
              <div className="flex items-start space-x-2">
                <Checkbox
                  id="consent"
                  checked={formData.consentGiven}
                  onCheckedChange={(checked) => updateFormData('consentGiven', checked as boolean)}
                />
                <Label htmlFor="consent" className="text-sm leading-5 cursor-pointer">
                  I certify that the information provided is true and accurate and I consent to the verification process.
                </Label>
              </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="text-center space-y-6 py-8">
            <div className="flex justify-center">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center">
                <CheckCircle className="h-8 w-8 text-white" />
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Verification Submitted</h2>
              <p className="text-muted-foreground max-w-md mx-auto">
                Your documents have been submitted for review. You will be notified once the process is complete. 
                This typically takes 2-5 minutes.
              </p>
            </div>
            <Link href="/dashboard/verification">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Return to Dashboard
              </Button>
            </Link>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-2xl mx-auto">
        <Card className="bg-card/80 backdrop-blur-sm border-border/50">
          <CardHeader>
            <div className="flex items-center space-x-2 mb-4">
              <Link href="/dashboard/verification">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Verification
                </Button>
              </Link>
            </div>
            <CardTitle className="font-display">New Verification Request</CardTitle>
            <CardDescription className="font-mono">
              Complete the verification process to enhance your account security
            </CardDescription>
          </CardHeader>

          {currentStep <= 4 && (
            <div className="px-6 pb-4">
              {/* Visual Stepper */}
              <div className="flex items-center justify-between mb-8">
                {steps.map((step, index) => (
                  <div key={step.id} className="flex items-center flex-1">
                    <div className="flex items-center">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                          currentStep >= step.id
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted text-muted-foreground border border-border'
                        }`}
                      >
                        {currentStep > step.id ? <CheckCircle className="h-4 w-4" /> : step.id}
                      </div>
                      <div className="ml-3 min-w-0">
                        <p className={`text-sm font-medium ${
                          currentStep >= step.id ? 'text-foreground' : 'text-muted-foreground'
                        }`}>
                          {step.title}
                        </p>
                        <p className="text-xs text-muted-foreground">{step.description}</p>
                      </div>
                    </div>
                    {index < steps.length - 1 && (
                      <div className={`flex-1 h-px mx-4 ${
                        currentStep > step.id ? 'bg-primary' : 'bg-border'
                      }`} />
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          <CardContent>
            {renderStepContent()}
          </CardContent>

          {currentStep <= 4 && (
            <div className="px-6 pb-6">
              <div className="flex justify-between pt-6 border-t border-border/50">
                <div>
                  {currentStep > 1 && (
                    <Button
                      variant="outline"
                      onClick={handleBack}
                      className="border-border/50 hover:bg-muted/50"
                    >
                      Back
                    </Button>
                  )}
                </div>
                <div>
                  {currentStep < 4 ? (
                    <Button
                      onClick={handleNext}
                      disabled={!isStepValid(currentStep)}
                      className="bg-primary hover:bg-primary/90 text-primary-foreground"
                    >
                      Next
                    </Button>
                  ) : (
                    <Button
                      onClick={handleSubmit}
                      disabled={!isStepValid(4) || isSubmitting}
                      className="bg-primary hover:bg-primary/90 text-primary-foreground"
                    >
                      {isSubmitting ? 'Submitting...' : 'Submit for Verification'}
                    </Button>
                  )}
                </div>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
