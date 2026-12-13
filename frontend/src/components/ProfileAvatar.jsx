import './ProfileAvatar.css';

// Shows the user's photo, or their initials when there is none.
const ProfileAvatar = ({ name, image, size = 40, className = '' }) => {
  const initials = (name || '?')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('') || '?';

  const style = { width: size, height: size, fontSize: Math.round(size * 0.4) };

  return image ? (
    <img
      src={image}
      alt={name ? `${name}'s profile photo` : 'Profile photo'}
      className={`profile-avatar ${className}`}
      style={style}
    />
  ) : (
    <span className={`profile-avatar profile-avatar-initials ${className}`} style={style} aria-hidden="true">
      {initials}
    </span>
  );
};

export default ProfileAvatar;
