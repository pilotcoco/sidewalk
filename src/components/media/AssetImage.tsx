import { useState } from 'react';
import type { ImgHTMLAttributes } from 'react';

export const unavailableImage = '/assets/shared/image-unavailable.svg';
export function AssetImage({ src, alt = '', onError, ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  const [failedSource, setFailedSource] = useState<string>();
  const failed = !src || failedSource === src;
  return <img {...props} src={failed ? unavailableImage : src} alt={failed && alt ? `${alt} (image unavailable)` : alt} data-image-fallback={failed || undefined} onError={event => {
    if (!failed) setFailedSource(src);
    onError?.(event);
  }} />;
}
