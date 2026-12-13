/* --- mascotte : une petite flashcard qui réagit (joy, happy, meh, worry, scared) --- */
export function mascot(m){const K="#2b2838",V="#6e4bf5";
 const eyes=m==="joy"?'<path d="M48 64q6-7 12 0M72 64q6-7 12 0" fill="none" stroke="'+K+'" stroke-width="4.5" stroke-linecap="round"/>'
  :m==="scared"?'<circle cx="54" cy="64" r="8" fill="#fff" stroke="'+K+'" stroke-width="3.5"/><circle cx="78" cy="64" r="8" fill="#fff" stroke="'+K+'" stroke-width="3.5"/><circle cx="54" cy="65" r="3" fill="'+K+'"/><circle cx="78" cy="65" r="3" fill="'+K+'"/>'
  :'<ellipse cx="54" cy="64" rx="5" ry="6.5" fill="'+K+'"/><ellipse cx="78" cy="64" rx="5" ry="6.5" fill="'+K+'"/><circle cx="55.6" cy="61.6" r="1.8" fill="#fff"/><circle cx="79.6" cy="61.6" r="1.8" fill="#fff"/>';
 const brows=m==="worry"||m==="scared"?'<path d="M46 57l12-5M86 57l-12-5" stroke="'+K+'" stroke-width="4" stroke-linecap="round"/>':m==="meh"?'<path d="M47 54h12M73 54h12" stroke="'+K+'" stroke-width="4" stroke-linecap="round"/>':"";
 const mouth=m==="joy"?'<path d="M54 78h24q0 15-12 15T54 78z" fill="'+K+'"/><path d="M59 87q7-5 14 0q-3 6-7 6t-7-6z" fill="#ff6b8b"/>'
  :m==="happy"?'<path d="M56 79q10 10 20 0" fill="none" stroke="'+K+'" stroke-width="4.5" stroke-linecap="round"/>'
  :m==="meh"?'<path d="M58 83h16" stroke="'+K+'" stroke-width="4.5" stroke-linecap="round"/>'
  :m==="scared"?'<ellipse cx="66" cy="85" rx="6" ry="7" fill="'+K+'"/>'
  :'<path d="M56 85q5-5 10 0t10 0" fill="none" stroke="'+K+'" stroke-width="4.5" stroke-linecap="round"/>';
 const up=m==="joy",face=m==="worry"||m==="scared";
 const arms=up?'<path class="arm limb" d="M32 74q-14-8-16-26" fill="none" stroke="'+K+'" stroke-width="4.5" stroke-linecap="round"/><path class="arm limb" d="M100 74q14-8 16-26" fill="none" stroke="'+K+'" stroke-width="4.5" stroke-linecap="round"/><circle class="limb hand" cx="16" cy="45" r="5.5" fill="#fff" stroke="'+K+'" stroke-width="4"/><circle class="limb hand" cx="116" cy="45" r="5.5" fill="#fff" stroke="'+K+'" stroke-width="4"/>'
  :face?'<path class="limb" d="M32 80q-8 6-6 16" fill="none" stroke="'+K+'" stroke-width="4.5" stroke-linecap="round"/><path class="limb" d="M100 80q8 6 6 16" fill="none" stroke="'+K+'" stroke-width="4.5" stroke-linecap="round"/><circle class="limb hand" cx="26" cy="99" r="5.5" fill="#fff" stroke="'+K+'" stroke-width="4"/><circle class="limb hand" cx="106" cy="99" r="5.5" fill="#fff" stroke="'+K+'" stroke-width="4"/>'
  :'<path class="limb" d="M32 82q-12 6-14 18" fill="none" stroke="'+K+'" stroke-width="4.5" stroke-linecap="round"/><path class="limb" d="M100 82q12 6 14 18" fill="none" stroke="'+K+'" stroke-width="4.5" stroke-linecap="round"/><circle class="limb hand" cx="18" cy="102" r="5.5" fill="#fff" stroke="'+K+'" stroke-width="4"/><circle class="limb hand" cx="114" cy="102" r="5.5" fill="#fff" stroke="'+K+'" stroke-width="4"/>';
 return '<svg class="mascot'+(up?" joy":"")+'" viewBox="0 0 132 140" aria-hidden="true"><ellipse cx="66" cy="132" rx="34" ry="5.5" fill="#17141f" opacity=".13"/>'
  +'<g transform="rotate(-6 66 70)"><rect x="40" y="10" width="62" height="88" rx="14" fill="'+V+'" transform="rotate(13 70 54)"/>'
  +'<path class="limb" d="M58 116l-2 10M76 116l2 10" stroke="'+K+'" stroke-width="4.5" stroke-linecap="round"/><ellipse class="limb foot" cx="54" cy="127" rx="7" ry="4" fill="'+K+'"/><ellipse class="limb foot" cx="80" cy="127" rx="7" ry="4" fill="'+K+'"/>'
  +'<rect x="32" y="26" width="68" height="92" rx="16" fill="#d8d0f2" stroke="'+K+'" stroke-width="4"/><rect x="32" y="20" width="68" height="90" rx="16" fill="#fff" stroke="'+K+'" stroke-width="4"/>'
  +'<rect x="42" y="30" width="18" height="9" rx="4.5" fill="'+V+'"/><rect x="82" y="30" width="9" height="9" rx="4.5" fill="#ffb020"/>'
  +'<ellipse cx="44" cy="78" rx="6" ry="4" fill="#ff8fb1" opacity=".75"/><ellipse cx="88" cy="78" rx="6" ry="4" fill="#ff8fb1" opacity=".75"/>'
  +brows+eyes+mouth+arms+'</g></svg>'}
