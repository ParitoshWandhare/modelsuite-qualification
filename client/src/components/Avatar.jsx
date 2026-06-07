import { useState } from 'react';

const GRADIENTS = [
  'linear-gradient(135deg,#3B82F6,#2563EB)',
  'linear-gradient(135deg,#8B5CF6,#7C3AED)',
  'linear-gradient(135deg,#10B981,#059669)',
  'linear-gradient(135deg,#F59E0B,#D97706)',
  'linear-gradient(135deg,#EF4444,#DC2626)',
  'linear-gradient(135deg,#06B6D4,#0891B2)',
];

const getGradient = (name = '') =>
  GRADIENTS[(name.charCodeAt(0) || 0) % GRADIENTS.length];

const getInitials = (name = '') => {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0 || !parts[0]) return '?';
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

const Avatar = ({ src, name = '', size = 32, className = '', style = {} }) => {
  const [imgFailed, setImgFailed] = useState(false);

  const showImage = src && !imgFailed;
  const initials  = getInitials(name);
  const fontSize  = Math.max(10, Math.round(size * 0.38));

  const baseStyle = {
    width:          size,
    height:         size,
    borderRadius:   '50%',
    flexShrink:     0,
    display:        'flex',
    alignItems:     'center',
    justifyContent: 'center',
    overflow:       'hidden',
    fontFamily:     'Inter, sans-serif',
    fontWeight:     700,
    fontSize:       fontSize,
    color:          '#ffffff',
    background:     showImage ? 'transparent' : getGradient(name),
    ...style,
  };

  return (
    <div className={className} style={baseStyle} aria-label={name || 'User avatar'}>
      {showImage ? (
        <img
          src={src}
          alt={name || 'avatar'}
          onError={() => setImgFailed(true)}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      ) : (
        <span>{initials}</span>
      )}
    </div>
  );
};

export default Avatar;