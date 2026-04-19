<div className="p-6 max-w-4xl mx-auto">
  <h2 className="text-2xl font-bold mb-8 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
    Typography Specimen
  </h2>
  
  <div className="space-y-8">
    <div>
      <h3 className="text-lg font-semibold text-gray-300 mb-4">Display Font: Space Grotesk</h3>
      <div className="space-y-2">
        {[
          { size: 'text-5xl', weight: 'font-bold', sample: 'Visual Excellence' },
          { size: 'text-4xl', weight: 'font-bold', sample: 'Featured Projects' },
          { size: 'text-3xl', weight: 'font-bold', sample: 'Limited Edition Prints' },
          { size: 'text-2xl', weight: 'font-bold', sample: 'Get In Touch' }
        ].map((style, i) => (
          <div key={i} className={`${style.size} ${style.weight} font-display text-white tracking-tight`}>
            {style.sample}
          </div>
        ))}
      </div>
    </div>

    <div>
      <h3 className="text-lg font-semibold text-gray-300 mb-4">Body Font: Inter</h3>
      <div className="space-y-3 text-gray-300">
        <p className="text-lg">This is a large paragraph text (text-lg) for intros and highlights.</p>
        <p className="text-base">This is the standard body text (text-base) used throughout the site. It has a line height of 1.6 for optimal readability.</p>
        <p className="text-sm text-gray-400">This is small text (text-sm) used for captions, metadata, and secondary information.</p>
        <p className="text-base font-bold text-white">This is bold emphasis (font-bold) used sparingly for key information.</p>
      </div>
    </div>
  </div>
</div>