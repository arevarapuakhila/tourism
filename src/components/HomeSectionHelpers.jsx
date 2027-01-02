import React from 'react';
import { ArrowRight } from 'lucide-react';

export const ArrowIcon = ({ color = 'currentColor', size = 16 }) => (
  <ArrowRight size={size} strokeWidth={2} color={color} aria-hidden="true" />
);

export const SectionHeader = ({ heading, description, light = false }) => (
  <div className="section-header" style={light ? { color: '#F7F5EF' } : {}}>
    <h2 style={light ? { color: '#F7F5EF' } : {}}>{heading}</h2>
    <p style={light ? { color: 'rgba(247, 245, 239, 0.88)' } : {}}>{description}</p>
  </div>
);
