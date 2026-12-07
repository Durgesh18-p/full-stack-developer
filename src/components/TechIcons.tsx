import React from 'react';

interface TechIconProps {
  name: string;
  className?: string;
}

/**
 * Renders crisp, recognizable brand/technology SVG icons for skills, projects, and marquee.
 */
export function TechIcon({ name, className = 'w-4 h-4' }: TechIconProps) {
  const key = name.toLowerCase();

  if (key.includes('javascript')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <rect width="24" height="24" rx="4" fill="#F7DF1E" />
        <path
          d="M10.5 16.8c0 1.4-.8 2.1-2.1 2.1-.9 0-1.6-.4-2-1.1l1.2-.7c.2.4.5.6.9.6.4 0 .7-.2.7-.9v-5h1.3v5zm2.4.9c.5.7 1.2 1.2 2.4 1.2 1.4 0 2.4-.7 2.4-2 0-1.1-.7-1.6-1.9-2.1l-.5-.2c-.6-.3-.9-.4-.9-.9 0-.4.3-.7.8-.7.5 0 .8.2 1.1.7l1.1-.7c-.5-.8-1.2-1.2-2.2-1.2-1.3 0-2.1.8-2.1 1.9 0 1.1.7 1.6 1.8 2.1l.5.2c.7.3 1 .5 1 1 0 .5-.4.8-1 .8-.7 0-1.2-.3-1.5-.9l-1 .8z"
          fill="#0B1221"
        />
      </svg>
    );
  }

  if (key.includes('typescript')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <rect width="24" height="24" rx="4" fill="#3178C6" />
        <path
          d="M11.2 12.6H9.1v6.2H7.4v-6.2H5.3v-1.4h5.9v1.4zm6.4 4.1c0 1.5-1.1 2.3-2.9 2.3-1.1 0-2-.3-2.6-.9l.9-1.1c.5.4 1.1.7 1.7.7.7 0 1.1-.3 1.1-.8 0-.4-.3-.7-1.2-1l-.6-.2c-1.2-.4-1.9-1.1-1.9-2.2 0-1.3 1-2.2 2.6-2.2 1 0 1.8.3 2.4.8l-.8 1.1c-.4-.3-.9-.5-1.5-.5-.6 0-1 .3-1 .7 0 .4.3.6 1.1.9l.6.2c1.4.4 2.1 1.1 2.1 2.2z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  if (key.includes('react')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="2.2" fill="#00B5D8" />
        <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#00B5D8" strokeWidth="1.5" />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="4"
          stroke="#00B5D8"
          strokeWidth="1.5"
          transform="rotate(60 12 12)"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="4"
          stroke="#00B5D8"
          strokeWidth="1.5"
          transform="rotate(120 12 12)"
        />
      </svg>
    );
  }

  if (key.includes('next.js') || key === 'nextjs') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="10.5" fill="#0B1221" />
        <path
          d="M8.5 16.5V7.8l8.6 10.6M15.5 7.8v5.5"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (key.includes('tailwind')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path
          d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.39 10.84 14.53 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.16 14.47 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.84 9.53 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.16 9.47 12 7 12z"
          fill="#06B6D4"
        />
      </svg>
    );
  }

  if (key.includes('node')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path
          d="M12 2L20.5 7v10L12 22l-8.5-5V7L12 2z"
          fill="#539E43"
          fillOpacity="0.15"
          stroke="#539E43"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M9.5 14.5c0 .9.8 1.5 2.2 1.5 1.3 0 2.1-.6 2.1-1.5 0-.8-.5-1.2-1.8-1.5l-.8-.2c-.8-.2-1.2-.5-1.2-1 0-.6.6-1 1.5-1 .8 0 1.4.3 1.6.9"
          stroke="#539E43"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (key.includes('express')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <rect x="2" y="4" width="20" height="16" rx="4" fill="#0B1221" fillOpacity="0.08" stroke="#0B1221" strokeWidth="1.5" />
        <path
          d="M6.5 14.5c0-2 1.1-3.5 2.6-3.5 1.4 0 2.3 1.1 2.3 2.8v.5H7.7m5.3-3.1l3.6 4.6m0-4.6L13 15.8"
          stroke="#0B1221"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (key.includes('postgresql') || key === 'sql') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <ellipse cx="12" cy="6" rx="7.5" ry="3" fill="#336791" fillOpacity="0.2" stroke="#336791" strokeWidth="1.7" />
        <path d="M4.5 6v12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6" stroke="#336791" strokeWidth="1.7" />
        <path d="M4.5 12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3" stroke="#336791" strokeWidth="1.7" />
      </svg>
    );
  }

  if (key.includes('mongodb')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path
          d="M12 2.5c2.8 3.6 5.2 6.8 5.2 10.6 0 3.3-2 5.9-4.5 7.2L12 21.8l-.7-1.5C8.8 19 6.8 16.4 6.8 13.1 6.8 9.3 9.2 6.1 12 2.5z"
          fill="#13AA52"
          fillOpacity="0.18"
          stroke="#13AA52"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path d="M12 7v14" stroke="#13AA52" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (key.includes('redis')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path d="M12 4l8 3.5-8 3.5-8-3.5L12 4z" fill="#DC382D" fillOpacity="0.25" stroke="#DC382D" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M4 12l8 3.5 8-3.5M4 16.5L12 20l8-3.5" stroke="#DC382D" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (key.includes('graphql')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5" stroke="#E10098" strokeWidth="1.6" fill="#E10098" fillOpacity="0.08" />
        <polygon points="12,3 20,16.5 4,16.5" stroke="#E10098" strokeWidth="1.3" fill="none" />
        <circle cx="12" cy="3" r="1.5" fill="#E10098" />
        <circle cx="20" cy="7.5" r="1.5" fill="#E10098" />
        <circle cx="20" cy="16.5" r="1.5" fill="#E10098" />
        <circle cx="12" cy="21" r="1.5" fill="#E10098" />
        <circle cx="4" cy="16.5" r="1.5" fill="#E10098" />
        <circle cx="4" cy="7.5" r="1.5" fill="#E10098" />
      </svg>
    );
  }

  if (key.includes('prisma')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path
          d="M12.3 3.2L4.5 16.5c-.3.5 0 1.2.6 1.4l6.5 2.8c.4.2.9.2 1.3 0l6.2-3.2c.6-.3.8-1 .5-1.6L13.4 3.2c-.3-.5-.9-.5-1.1 0z"
          fill="#2D3748"
          fillOpacity="0.12"
          stroke="#2D3748"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path d="M12.8 4.2l-.4 16" stroke="#2D3748" strokeWidth="1.5" />
      </svg>
    );
  }

  if (key.includes('zod')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" fill="#3E67B1" fillOpacity="0.15" stroke="#3E67B1" strokeWidth="1.7" />
        <path d="M8.5 9h7l-7 6h7" stroke="#3E67B1" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (key.includes('supabase')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path
          d="M13.3 21.2c-.5.6-1.5.3-1.5-.5v-7.2H5.5c-.8 0-1.3-.9-.8-1.6L11.7 2.8c.5-.6 1.5-.3 1.5.5v7.2h6.3c.8 0 1.3.9.8 1.6l-7 9.1z"
          fill="#3ECF8E"
          fillOpacity="0.2"
          stroke="#24B47E"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (key.includes('aws') || key.includes('ec2')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path
          d="M6.5 15.5c-2.2 0-3.5-1.4-3.5-3.3 0-1.7 1.2-3.1 2.9-3.3C6.5 6.4 8.7 5 11.4 5c2.9 0 5.3 1.9 5.7 4.6 2.1.3 3.4 1.8 3.4 3.6 0 1.9-1.5 3.3-3.5 3.3H6.5z"
          fill="#FF9900"
          fillOpacity="0.16"
          stroke="#FF9900"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path d="M7 18.5c3.2 1.8 6.8 1.8 10 0" stroke="#232F3E" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }

  if (key.includes('stripe')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="4" fill="#635BFF" />
        <path
          d="M11.7 10.2c0-.6.5-.9 1.3-.9 1 0 2.1.3 3 .8V7.6c-1-.4-2-.6-3-.6-2.4 0-4 1.3-4 3.4 0 3.3 4.5 2.8 4.5 4.2 0 .7-.6 1-1.5 1-1.2 0-2.5-.5-3.5-1.1v2.6c1.1.5 2.3.7 3.5.7 2.5 0 4.2-1.2 4.2-3.4 0-3.6-4.5-3-4.5-4.2z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  if (key.includes('github')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.48 2 2 6.58 2 12.24c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.05-.01-1.9-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.36-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.38 9.38 0 0112 6.84c.85 0 1.71.12 2.51.34 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.25 10.25 0 0022 12.24C22 6.58 17.52 2 12 2z"
          fill="#0B1221"
        />
      </svg>
    );
  }

  if (key.includes('git')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path
          d="M21.2 11.2L12.8 2.8a1.1 1.1 0 00-1.6 0L9.4 4.6l2.2 2.2a1.3 1.3 0 011.6 1.6l2.1 2.1a1.3 1.3 0 11-.8.8l-2-2v5.2a1.3 1.3 0 11-1.1 0V9.2a1.3 1.3 0 01-.7-1.7L8.6 5.4 2.8 11.2a1.1 1.1 0 000 1.6l8.4 8.4c.4.4 1.2.4 1.6 0l8.4-8.4c.4-.4.4-1.2 0-1.6z"
          fill="#F05032"
        />
      </svg>
    );
  }

  if (key.includes('java')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path d="M8 17.5c2.5 1 6.5 1 9 0M7 14.5c3 1.2 7.5 1.2 10 0" stroke="#EA2D2E" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M9.5 11.5s-1-1.2.5-2.5 1-2.5 0-3.5M13.5 11.5s-1-1.2.5-2.5 1-2.5 0-3.5" stroke="#007396" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M17 12.5h1.5a1.5 1.5 0 010 3H17" stroke="#007396" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M6.5 20h11" stroke="#007396" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }

  // Fallback clean tech badge icon
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" fill="#00B5D8" fillOpacity="0.14" stroke="#00B5D8" strokeWidth="1.7" />
      <path d="M9.5 9.5L7 12l2.5 2.5M14.5 9.5L17 12l-2.5 2.5M13 8.5l-2 7" stroke="#00B5D8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
