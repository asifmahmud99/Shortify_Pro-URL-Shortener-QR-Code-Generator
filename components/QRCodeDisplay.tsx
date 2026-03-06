'use client'

import React, { useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button';
import { Download } from "lucide-react";

interface QRCodeDisplayProps {
  url: string;
}

export default function  QRCodeDisplay({ url }: QRCodeDisplayProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (canvasRef.current && url) {
      generateQRCode(url);
    }
  }, [url]);

  const generateQRCode = async (text: string) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = 256;
    canvas.width = size;
    canvas.height = size;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, size, size);

    ctx.fillStyle = '#000000';
    ctx.font = '16px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('QR Code Placeholder', size / 2, size / 2 - 10);
    ctx.fillText('Use a QR library like qrcode', size / 2, size / 2 + 10);
    ctx.fillText('for production', size / 2, size / 2 + 30);

    const gridSize = 8;
    const cellSize = size / gridSize;

    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        if ((i + j) % 2 === 0) {
          ctx.fillRect(i * cellSize, j * cellSize, cellSize -2, cellSize - 2);
        }
      }
    }
  }

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const link = document.createElement('a');
    link.download = 'qrcode.png';
    link.href = canvas.toDataURL();
    link.click();
  }

  return (
    <div className="mt-6 p-6 bg-white border-2 border-green-200 rounded-lg">
      <h3 className='text-lg font-semibold text-neutral-900 mb-4'>QR Code</h3>
      <div className="flex flex-col items-center">
        <canvas 
        ref={canvasRef}
        className="border-2 border-neutral-200 rounded-lg mb-4"
        style={{ maxWidth: '256px', width: '100%', height: 'auto'}} />
        <Button onClick={handleDownload}
        variant="outline"
        className="w-full sm:w-auto border-green-300 hover:bg-green-50">
          <Download className="h-4 w-4 mr-2" />
          Download QR Code
        </Button>
      </div>
      
    </div>
  )
}


