import React, { useEffect, useRef } from 'react';

export const ScrollBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    
    const frameCount = 300;
    const currentFrame = (index: number) => `/frames/ezgif-frame-${index.toString().padStart(3, '0')}.jpg`;
    
    const images: HTMLImageElement[] = [];
    
    // Preload all frames to ensure zero lag on scroll
    for (let i = 1; i <= frameCount; i++) {
        const img = new Image();
        img.src = currentFrame(i);
        images.push(img);
    }

    const render = (img: HTMLImageElement) => {
        if (!img || !img.complete || img.naturalWidth === 0) return;
        
        // Force high-quality image smoothing for crystal clear rendering
        context.imageSmoothingEnabled = true;
        context.imageSmoothingQuality = 'high';
        
        // Calculate scale to "cover" the screen completely
        const hRatio = canvas.width / img.width;
        const vRatio = canvas.height / img.height;
        const ratio = Math.max(hRatio, vRatio);
        
        const centerShift_x = (canvas.width - img.width * ratio) / 2;
        const centerShift_y = (canvas.height - img.height * ratio) / 2;
        
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(
            img, 
            0, 0, img.width, img.height,
            centerShift_x, centerShift_y, img.width * ratio, img.height * ratio
        );
    };

    const updateImage = (scrollTop: number) => {
        const html = document.documentElement;
        // In the original HTML, height was 1000vh. Now the height depends on the React content.
        // We calculate maxScrollTop dynamically.
        let maxScrollTop = html.scrollHeight - window.innerHeight;
        
        // If the document is barely scrollable, don't break the animation, just render the first frame
        if (maxScrollTop <= 0) {
            if (images[0] && images[0].complete) render(images[0]);
            return;
        }

        // Calculate scroll fraction between 0 and 1
        const scrollFraction = Math.max(0, Math.min(1, scrollTop / maxScrollTop));
        
        // Ensure frameIndex is correctly bound between 0 and frameCount - 1
        const frameIndex = Math.min(
            frameCount - 1,
            Math.floor(scrollFraction * frameCount)
        );
        
        const currentImg = images[frameIndex];
        if (currentImg && currentImg.complete) {
            render(currentImg);
        } else if (currentImg) {
            currentImg.onload = () => render(currentImg);
        }
    };

    const resizeCanvas = () => {
        const dpr = window.devicePixelRatio || 1;
        // Set the actual internal canvas resolution to match the display's DPI
        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;
        
        const html = document.documentElement;
        updateImage(html.scrollTop);
    };
    
    window.addEventListener('resize', resizeCanvas);
    
    // Ensure the very first frame is drawn when it loads
    images[0].onload = () => {
        resizeCanvas();
    };

    let ticking = false;
    const handleScroll = () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                updateImage(document.documentElement.scrollTop);
                ticking = false;
            });
            ticking = true;
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    
    // Initial setup
    resizeCanvas();
    
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: -1, // Keep it behind everything
      }} 
    />
  );
};
