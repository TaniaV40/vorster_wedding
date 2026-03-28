
import React, { useState, useRef } from 'react';

const Gallery: React.FC = () => {
  const [photos, setPhotos] = useState([
    { id: '1', url: 'https://picsum.photos/id/1011/400/600', likes: 12 },
    { id: '2', url: 'https://picsum.photos/id/1012/600/400', likes: 8 },
    { id: '3', url: 'https://picsum.photos/id/1013/400/400', likes: 24 },
    { id: '4', url: 'https://picsum.photos/id/1014/400/500', likes: 5 },
    { id: '5', url: 'https://picsum.photos/id/1015/500/300', likes: 19 },
    { id: '6', url: 'https://picsum.photos/id/1016/400/600', likes: 42 },
  ]);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const newPhoto = {
          id: Math.random().toString(),
          url: event.target?.result as string,
          likes: 0
        };
        setPhotos([newPhoto, ...photos]);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 max-w-5xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-serif text-gold italic mb-2">Our Moments</h2>
        <p className="text-xs uppercase tracking-widest text-gray-400">Captured by family & friends</p>
        <div className="mt-8">
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="px-8 py-3 bg-gold text-black rounded-full uppercase tracking-widest text-xs font-bold hover:scale-105 transition-transform"
          >
            Upload a Moment
          </button>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleUpload} 
            className="hidden" 
            accept="image/*"
          />
        </div>
      </div>

      <div className="columns-2 md:columns-3 gap-4 space-y-4">
        {photos.map((photo) => (
          <div key={photo.id} className="relative group overflow-hidden rounded-lg break-inside-avoid shadow-xl">
            <img 
              src={photo.url} 
              alt="Wedding moment" 
              className="w-full h-auto grayscale group-hover:grayscale-0 transition-all duration-700"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
              <button className="flex items-center gap-2 text-white text-xs">
                <svg className="w-5 h-5 text-red-500 fill-current" viewBox="0 0 24 24">
                  <path d="M12,21.35L10.55,20.03C5.4,15.36 2,12.27 2,8.5C2,5.41 4.42,3 7.5,3C9.24,3 10.91,3.81 12,5.08C13.09,3.81 14.76,3 16.5,3C19.58,3 22,5.41 22,8.5C22,12.27 18.6,15.36 13.45,20.03L12,21.35Z" />
                </svg>
                {photo.likes}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;
