/** Represents a single feature section tied to a frame range */
export interface FeatureSection {
  id: string;
  title: string;
  subtitle: string;
  descriptions: string[];
  position: 'left' | 'right' | 'center';
  /** First frame index (1-based, inclusive) */
  startFrame: number;
  /** Last frame index (1-based, inclusive) */
  endFrame: number;
}

/** All feature sections shown during scroll animation */
export const FEATURE_SECTIONS: FeatureSection[] = [
  // {
  //   id: 'white-shirt',
  //   title: 'THE WHITE SHIRT',
  //   subtitle: 'Timeless Elegance',
  //   descriptions: [
  //     'Crafted from premium cotton.',
  //     'Italian stitching.',
  //     'Timeless elegance.'
  //   ],
  //   position: 'left',
  //   startFrame: 1,
  //   endFrame: 60
  // },
  // {
  //   id: 'tie',
  //   title: 'THE TIE',
  //   subtitle: 'Sharp Precision',
  //   descriptions: [
  //     'Hand woven.',
  //     'Luxury silk.',
  //     'Sharp finish.'
  //   ],
  //   position: 'right',
  //   startFrame: 61,
  //   endFrame: 120
  // },
  // {
  //   id: 'waistcoat',
  //   title: 'THE WAISTCOAT',
  //   subtitle: 'Perfect Layering',
  //   descriptions: [
  //     'Tailored silhouette.',
  //     'Perfect layering.',
  //     'Old money aesthetic.'
  //   ],
  //   position: 'left',
  //   startFrame: 121,
  //   endFrame: 180
  // },
  // {
  //   id: 'coat',
  //   title: 'THE COAT',
  //   subtitle: 'Designed for Power',
  //   descriptions: [
  //     'Structured shoulders.',
  //     'Luxury wool.',
  //     'Designed for power.'
  //   ],
  //   position: 'right',
  //   startFrame: 181,
  //   endFrame: 240
  // },
  // {
  //   id: 'the-don',
  //   title: 'THE DON',
  //   subtitle: 'Complete Suit',
  //   descriptions: [
  //     'Confidence.',
  //     'Power.',
  //     'Presence.'
  //   ],
  //   position: 'center',
  //   startFrame: 241,
  //   endFrame: 300
  // }
];
