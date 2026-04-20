// MoonVisual.tsx
// This is what the Data looks like on the page

interface MoonVisualProps {
  illumination: number;
  index: number;
}

export const MoonVisual = ({ illumination, index }: MoonVisualProps) => {
  const isWaxing = index <= 15;
  const imagePath = "/kamahina.png";

  return (
    <div className="relative w-80 h-80 rounded-full overflow-hidden shadow-2xl border border-white/5 bg-black">
      {/* My Drawing */}
      <img 
        src={imagePath} 
        alt="Ka Mahina drawn by Haunani Pao" 
        className="absolute inset-0 w-full h-full object-cover opacity-85"
      />
      
      {/* 2. THE DYNAMIC SHADOW */}
      <div 
        className="absolute inset-y-[-10%] transition-all duration-1000 ease-in-out bg-black/90"
        style={{
          borderRadius: '50%',
          width: '140%', 
          left: isWaxing ? `${illumination}%` : 'auto',
          right: isWaxing ? 'auto' : `${illumination}%`,
          filter: 'blur(3px)', 
        }}
      />
      
      {/* 3. DEPTH OVERLAY */}
      <div className="absolute inset-0 rounded-full shadow-[inset_-20px_-20px_60px_rgba(0,0,0,0.8),inset_20px_20px_40px_rgba(255,255,255,0.03)]" />
    </div>
  );
};

export default MoonVisual;