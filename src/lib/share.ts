import { toPng } from 'html-to-image';

export async function generateShareImage(element: HTMLElement): Promise<string> {
  const dataUrl = await toPng(element, {
    quality: 0.95,
    pixelRatio: 2,
    backgroundColor: '#0a0118',
  });
  return dataUrl;
}

export function downloadImage(dataUrl: string, filename = 'tarot-reading.png') {
  const link = document.createElement('a');
  link.download = filename;
  link.href = dataUrl;
  link.click();
}

export async function shareImage(dataUrl: string, title = 'My Tarot Reading') {
  // Convert data URL to blob for Web Share API
  const response = await fetch(dataUrl);
  const blob = await response.blob();
  const file = new File([blob], 'tarot-reading.png', { type: 'image/png' });

  if (navigator.share && navigator.canShare({ files: [file] })) {
    await navigator.share({
      title,
      text: 'Check out my tarot reading from Mystic Tarot!',
      files: [file],
    });
    return true;
  }
  return false;
}
