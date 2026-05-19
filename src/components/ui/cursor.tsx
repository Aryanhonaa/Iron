'use client';
import { useEffect } from 'react';
import fluidCursor from '../../hooks/use-FluidCursor';

const Cursor = () => {
  useEffect(() => {
    fluidCursor();
  }, []);

  return (
    <div className="fixed inset-0 z-[1] pointer-events-none">
      <canvas id="fluid" className="absolute inset-0 w-full h-full" />
    </div>
  );
};

export default Cursor;