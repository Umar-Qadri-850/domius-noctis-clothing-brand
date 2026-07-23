/**
 * Central configuration for frame animation assets.
 * Change extension/naming here to adapt to different frame formats.
 */
export const FRAMES_CONFIG = {
  /** Path prefix relative to public/ */
  path: 'frames/ezgif-frame-',
  /** File extension (jpg, png, webp) */
  extension: 'jpg',
  /** Total number of frames available */
  totalFrames: 300,
  /** Zero-padding width for frame numbers */
  padding: 3,

  /** Generate the URL for a specific frame index (1-based) */
  getFrameUrl(index: number): string {
    const padded = String(index).padStart(this.padding, '0');
    return `${this.path}${padded}.${this.extension}`;
  }
};
