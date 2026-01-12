
import React from 'react';
import { GeneratedImage } from '../types';

interface GalleryProps {
  images: GeneratedImage[];
}

const Gallery: React.FC<GalleryProps> = ({ images }) => {
  const downloadImage = (url: string, id: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = `wifi-wien-ki-${id}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (images.length === 0) {
    return (
      <div className="text-center py-20 border-2 border-dashed border-slate-200 rounded-3xl bg-white/50">
        <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <h3 className="text-slate-600 font-medium">No images yet</h3>
        <p className="text-slate-400 text-sm mt-1">Start generating to build your collection.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-slate-800">Your Creative Gallery</h2>
        <span className="bg-slate-200 text-slate-700 px-3 py-1 rounded-full text-xs font-semibold">
          {images.length} Images
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {images.map((image) => (
          <div key={image.id} className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-100 flex flex-col">
            <div className="relative overflow-hidden aspect-square sm:aspect-auto sm:h-72">
              <img
                src={image.url}
                alt={image.prompt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-4">
                <button
                  onClick={() => downloadImage(image.url, image.id)}
                  className="bg-white p-3 rounded-full hover:bg-yellow-400 hover:text-white transition-colors text-blue-900"
                  title="Download Image"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                </button>
              </div>
              <div className="absolute top-4 left-4">
                <span className="bg-blue-600/80 backdrop-blur-md text-white text-[10px] uppercase font-bold px-2 py-1 rounded">
                   {image.aspectRatio}
                </span>
              </div>
            </div>
            
            <div className="p-4 flex-grow">
              <p className="text-slate-700 text-sm line-clamp-2 italic mb-2">
                &quot;{image.prompt}&quot;
              </p>
              <div className="flex justify-between items-center text-[10px] text-slate-400 uppercase font-semibold">
                <span>WIFI WIEN KI BRANDED</span>
                <span>{new Date(image.timestamp).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;
