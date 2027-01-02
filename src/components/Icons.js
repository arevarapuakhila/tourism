import React from 'react';
import { ArrowRight } from 'lucide-react';

export const ArrowIcon = ({ color = 'currentColor', size = 16 }) => (
  <ArrowRight size={size} strokeWidth={2} color={color} aria-hidden="true" />
);
