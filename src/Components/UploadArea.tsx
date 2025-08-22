import React, { useState } from 'react';
import { Button } from '../modules/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../modules/ui/card';
import { Upload, Image, Camera } from 'lucide-react';

export const  UploadArea = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      setSelectedFile(files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      setSelectedFile(files[0]);
    }
  };

  const handleAnalyze = () => {
    if (selectedFile) {
      // Mock analysis - in real app, this would send to backend
      alert(`Analyzing ${selectedFile.name}...`);
    }
  };

  return (
    <section id="analyze" className="py-16 bg-secondary/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="mb-4">Analyze Your Meal</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Upload a photo of your meal and get instant nutritional analysis, calorie estimates, 
            and ingredient identification using our advanced AI technology.
          </p>
        </div>

        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle className="text-center">Upload Meal Photo</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* File Upload Area */}
            <div
              className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                dragActive 
                  ? 'border-primary bg-primary/5' 
                  : 'border-border hover:border-primary/50'
              }`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              <input
                type="file"
                id="meal-upload"
                className="hidden"
                accept="image/*"
                onChange={handleFileChange}
              />
              
              {selectedFile ? (
                <div className="space-y-4">
                  <Image className="h-12 w-12 mx-auto text-green-600" />
                  <div>
                    <p className="font-medium text-foreground">{selectedFile.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <Upload className="h-12 w-12 mx-auto text-muted-foreground" />
                  <div>
                    <p className="text-foreground">Drag and drop your meal photo here</p>
                    <p className="text-sm text-muted-foreground">or click to browse files</p>
                  </div>
                </div>
              )}
              
              <label
                htmlFor="meal-upload"
                className="inline-block mt-4 cursor-pointer"
              >
                <Button variant="outline">
                  <Camera className="h-4 w-4 mr-2" />
                  Choose File
                </Button>
              </label>
            </div>

            {/* Upload Options */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
              <div className="p-4 border rounded-lg">
                <Upload className="h-8 w-8 mx-auto mb-2 text-primary" />
                <p className="text-sm">Upload from Device</p>
              </div>
              <div className="p-4 border rounded-lg">
                <Camera className="h-8 w-8 mx-auto mb-2 text-primary" />
                <p className="text-sm">Take Photo</p>
              </div>
              <div className="p-4 border rounded-lg">
                <Image className="h-8 w-8 mx-auto mb-2 text-primary" />
                <p className="text-sm">From Gallery</p>
              </div>
            </div>

            {/* Analyze Button */}
            <Button 
              className="w-full" 
              size="lg" 
              onClick={handleAnalyze}
              disabled={!selectedFile}
            >
              Analyze Meal
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}