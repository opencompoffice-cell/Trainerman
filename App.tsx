
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ImageGenerator from './components/ImageGenerator';
import Gallery from './components/Gallery';
import { GeneratedImage } from './types';

const App: React.FC = () => {
  const [images, setImages] = useState<GeneratedImage[]>([]);

  // Load from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('wifi-ki-images');
    if (saved) {
      try {
        setImages(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved images");
      }
    }
  }, []);

  const handleImageGenerated = (newImage: GeneratedImage) => {
    const updatedImages = [newImage, ...images];
    setImages(updatedImages);
    localStorage.setItem('wifi-ki-images', JSON.stringify(updatedImages));
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-12 max-w-6xl">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-4xl font-extrabold text-slate-900 mb-4 sm:text-5xl">
            AI-Powered Brand Visuals
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Create stunning, professional visuals for the <span className="font-bold text-blue-800">WIFI Wien</span> community. 
            Every image is uniquely designed with the official <span className="wifi-accent font-black underline decoration-2 underline-offset-4">KI Branding</span> integrated.
          </p>
        </div>

        <ImageGenerator onImageGenerated={handleImageGenerated} />
        
        <div className="mt-20">
          <Gallery images={images} />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default App;
