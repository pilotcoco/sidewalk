// The introduction wears the default white tee and shorts. Its side silhouette
// is code-native pixel art, so the walk turns without distorting a front sprite.
export function HeroWalker() {
  return <div className="pixel-avatar hero-profile-avatar" role="img" aria-label="Your walk starts here, in a white T-shirt and shorts">
    <svg className="hero-profile-direction" viewBox="0 0 32 64" aria-hidden="true" shapeRendering="crispEdges">
      <path fill="#302b29" d="M12 5h7v2h2v9h-4v-5h-5z" />
      <path fill="#c49376" d="M16 8h4v3h2v2h-2v4h-3v4h-3v-5h-1v-7h3z" />
      <path fill="#302b29" d="M12 7h8v3h-3v5h-4V9h-1zM19 10h1v1h-1z" />
      <g className="profile-far-leg"><path fill="#a97b61" d="M16 37h4v21h-4z" /><path fill="#e9e5d7" d="M16 57h4v3h3v2h-7z" /><path fill="#c4bdaa" d="M16 61h7v1h-7z" /></g>
      <g className="profile-far-arm"><path fill="#e0ded8" d="M17 21h5v10h-5z" /><path fill="#ae7e65" d="M19 30h3v12h-3z" /></g>
      <path fill="#f8f8f4" d="M13 19h5v2h3v15h-9V22h1z" /><path fill="#e4e3de" d="M12 22h3v14h-3z" />
      <path fill="#48565e" d="M12 35h9v9h-5v-5h-4z" />
      <g className="profile-near-leg"><path fill="#c49376" d="M12 40h5v18h-5z" /><path fill="#52616a" d="M12 37h5v8h-5z" /><path fill="#f1eddf" d="M12 57h5v3h4v2h-9z" /><path fill="#c4bdaa" d="M12 61h9v1h-9z" /></g>
      <g className="profile-near-arm"><path fill="#fff" d="M13 21h5v9h-5z" /><path fill="#c49376" d="M14 29h3v13h-3z" /></g>
    </svg>
  </div>;
}
