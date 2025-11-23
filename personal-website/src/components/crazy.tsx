'use client';

import React from 'react';
import { Photos, PhotoItem } from '../components/photos';

const Crazy = () => {
  const hobbyPhotos: PhotoItem[] = [
    {
      src: '/drum.jpg',
      alt: 'Drum',
      caption: 'Playing drum during a concert',
    },
    {
      src: '/basket.jpg',
      alt: 'Basketball',
      caption: 'Attending basketball tournament with friends',
    },
    {
      src: '/musdir.jpg',
      alt: 'Music Director',
      caption: 'Serving as Music Director for a musical production',
    },
    {
      src: '/bromo.jpg',
      alt: 'Hiking Mount Bromo',
      caption: 'Hiking Mount Bromo in Indonesia with friends',
    },
    {
      src: '/tugowar.jpg',
      alt: 'Tug-O-War',
      caption: 'Tug-O-War during Indonesian Independence Day celebration in NTU',
    },
    {
      src: '/musician.jpg',
      alt: 'Musician',
      caption: 'Musician team during JB Trip',
    }
  ];

  return (
    <div className="mx-auto w-full">
      <div className="mb-8">
      </div>
      <Photos photos={hobbyPhotos} title="Gallery of Memories" />
    </div>
  );
};

export default Crazy;