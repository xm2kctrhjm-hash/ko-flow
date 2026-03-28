import React from 'react';
import { Mission } from '../sections/about/Mission';
import { Values } from '../sections/about/Values';
import { Team } from '../sections/about/Team';
import { Contact } from '../sections/about/Contact';

export default function About() {
  return (
    <>
      <Mission />
      <Values />
      <Team />
      <Contact />
    </>
  );
}
