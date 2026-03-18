const avatarSvg = encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#F8D8C6" />
        <stop offset="100%" stop-color="#F1B4A0" />
      </linearGradient>
    </defs>
    <rect width="120" height="120" rx="60" fill="#F3F4F6" />
    <circle cx="60" cy="43" r="24" fill="url(#bg)" />
    <path d="M28 98c4-20 20-31 32-31s28 11 32 31" fill="#1F2937" opacity="0.9" />
    <path d="M35 40c4-17 16-28 30-28 11 0 20 5 26 16 2 3 3 7 3 11-6-4-11-5-16-5-10 0-19 5-28 10-4 2-8 4-12 5-1-3-4-5-3-9z" fill="#2B2B2B" />
    <circle cx="52" cy="44" r="2.5" fill="#2B2B2B" />
    <circle cx="68" cy="44" r="2.5" fill="#2B2B2B" />
    <path d="M53 56c4 3 10 3 14 0" stroke="#9B5B53" stroke-width="3" stroke-linecap="round" fill="none" />
  </svg>
`);

export default function ProfileAvatar() {
  return (
    <div className="profile-avatar">
      <img
        src={`data:image/svg+xml;charset=UTF-8,${avatarSvg}`}
        alt="Profile"
        className="profile-avatar__image"
      />
      <div className="profile-avatar__badge">
        <svg viewBox="0 0 24 24" className="profile-avatar__icon" aria-hidden="true">
          <path d="M9 3 7.17 5H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3.17L15 3H9Zm3 13a4 4 0 1 1 0-8 4 4 0 0 1 0 8Z" />
        </svg>
      </div>
    </div>
  );
}
