<div className="p-6 max-w-2xl mx-auto">
  <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
    Brand Color Palette
  </h2>
  <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
    {[
      { name: 'Background', color: '#0f0f14', text: 'White' },
      { name: 'Surface', color: '#1a1a23', text: 'White' },
      { name: 'Text', color: '#e0e0ff', text: 'Dark' },
      { name: 'Accent', color: '#9d4edd', text: 'White' },
      { name: 'Accent Alt', color: '#00c2ff', text: 'White' }
    ].map((swatch) => (
      <div key={swatch.name} className="text-center">
        <div 
          className={`w-full h-16 rounded-lg mb-2 flex items-center justify-center font-mono text-xs ${swatch.text === 'White' ? 'text-white' : 'text-gray-900'}`}
          style={{ backgroundColor: swatch.color }}
        >
          {swatch.color}
        </div>
        <p className="text-sm text-gray-400">{swatch.name}</p>
      </div>
    ))}
  </div>
</div>