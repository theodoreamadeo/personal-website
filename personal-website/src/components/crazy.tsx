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
  ];

  return (
    <div className="mx-auto w-full">
      <div className="mb-8">
        <h2 className="text-foreground text-3xl font-semibold md:text-4xl">
            My Hobbies
        </h2>
      </div>
      <Photos photos={hobbyPhotos} title="My Hobbies" />
    </div>
  );
};

export default Crazy;