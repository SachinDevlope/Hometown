import Image from 'next/image';

export default function Logo({ size = 'normal', showText = true }: { size?: 'normal' | 'large', showText?: boolean }) {
  const sizes = {
    normal: { width: 40, height: 40 },
    large: { width: 60, height: 60 }
  };

  return (
    <div className="flex items-center">
      <Image 
        src="/colored_logo.png" 
        alt="GymMedari Logo" 
        width={sizes[size].width} 
        height={sizes[size].height}
        className="object-contain"
      />
      {showText && (
        <span className={`text-white font-heading tracking-wider ml-3 ${size === 'large' ? 'text-3xl' : 'text-xl'}`}>
          GYMMEDARI
        </span>
      )}
    </div>
  );
}