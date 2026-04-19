import { useState } from 'react';

interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  createdAt: string;
}

export default function ImageGallery() {
  const [images, setImages] = useState<GeneratedImage[]>([
    // Demo images - in real app, fetch from API
    {
      id: '1',
      url: 'https://via.placeholder.com/300/1a1a23/9d4edd?text=Generated+Art',
      prompt: 'futuristic cityscape with neon lights, digital art',
      createdAt: new Date().toISOString()
    }
  ]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [prompt, setPrompt] = useState('');

  const handleGenerate = async () => {
    if (!prompt.trim() || isGenerating) return;
    
    setIsGenerating(true);
    try {
      // In real app: const url = await generateImage({ prompt });
      const url = `https://via.placeholder.com/300/1a1a23/00c2ff?text=AI+Art`;
      const newImage: GeneratedImage = {
        id: Date.now().toString(),
        url,
        prompt,
        createdAt: new Date().toISOString()
      };
      setImages(prev => [newImage, ...prev]);
      setPrompt('');
    } catch (error) {
      console.error('Failed to generate image:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
        AI Art Generator
      </h2>
      
      <div className="mb-8">
        <div className="flex gap-2">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe the image you want to generate..."
            className="flex-1 p-3 bg-slate-800/60 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
            disabled={isGenerating}
          />
          <button
            onClick={handleGenerate}
            disabled={!prompt.trim() || isGenerating}
            className="px-6 py-3 bg-gradient-to-r from-purple-600 to-cyan-600 text-white rounded-lg font-medium hover:from-purple-700 hover:to-cyan-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            {isGenerating ? 'Generating...' : 'Generate'}
          </button>
        </div>
        <p className="text-slate-400 text-sm mt-2">Rate limit: 5 images per minute</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {images.map((image) => (
          <div key={image.id} className="group relative bg-slate-800/40 rounded-xl overflow-hidden border border-slate-700/50 backdrop-blur-sm hover:border-purple-500/50 transition">
            <img
              src={image.url}
              alt={image.prompt}
              className="w-full h-48 object-cover"
              loading="lazy"
            />
            <div className="p-4">
              <p className="text-sm text-slate-300 line-clamp-2 mb-2">{image.prompt}</p>
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-500">
                  {new Date(image.createdAt).toLocaleDateString()}
                </span>
                <button className="text-purple-400 hover:text-purple-300 text-sm opacity-0 group-hover:opacity-100 transition">
                  Download
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {images.length === 0 && (
        <div className="text-center py-12">
          <div className="w-24 h-24 mx-auto mb-4 opacity-20">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <p className="text-slate-400">No images generated yet. Enter a prompt above to get started.</p>
        </div>
      )}
    </div>
  );
}