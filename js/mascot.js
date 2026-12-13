/* --- mascotte : une petite flashcard mexicaine (sombrero, moustache, serape, maracas) qui réagit (joy, happy, meh, worry, scared) --- */
export function mascot(m){const K="#2b2838",V="#6e4bf5";
 const eyes=m==="joy"?'<path d="M48 64q6-7 12 0M72 64q6-7 12 0" fill="none" stroke="'+K+'" stroke-width="4.5" stroke-linecap="round"/>'
  :m==="scared"?'<circle cx="54" cy="64" r="8" fill="#fff" stroke="'+K+'" stroke-width="3.5"/><circle cx="78" cy="64" r="8" fill="#fff" stroke="'+K+'" stroke-width="3.5"/><circle cx="54" cy="65" r="3" fill="'+K+'"/><circle cx="78" cy="65" r="3" fill="'+K+'"/>'
  :'<ellipse cx="54" cy="64" rx="5" ry="6.5" fill="'+K+'"/><ellipse cx="78" cy="64" rx="5" ry="6.5" fill="'+K+'"/><circle cx="55.6" cy="61.6" r="1.8" fill="#fff"/><circle cx="79.6" cy="61.6" r="1.8" fill="#fff"/>';
 const brows=m==="worry"||m==="scared"?'<path d="M46 57l12-5M86 57l-12-5" stroke="'+K+'" stroke-width="4" stroke-linecap="round"/>':m==="meh"?'<path d="M47 54h12M73 54h12" stroke="'+K+'" stroke-width="4" stroke-linecap="round"/>':"";
 const mouth=m==="joy"?'<path d="M54 78h24q0 15-12 15T54 78z" fill="'+K+'"/><path d="M59 87q7-5 14 0q-3 6-7 6t-7-6z" fill="#ff6b8b"/>'
  :m==="happy"?'<path d="M57 82q9 8 18 0" fill="none" stroke="'+K+'" stroke-width="4.5" stroke-linecap="round"/>'
  :m==="meh"?'<path d="M58 83h16" stroke="'+K+'" stroke-width="4.5" stroke-linecap="round"/>'
  :m==="scared"?'<ellipse cx="66" cy="85" rx="6" ry="7" fill="'+K+'"/>'
  :'<path d="M56 85q5-5 10 0t10 0" fill="none" stroke="'+K+'" stroke-width="4.5" stroke-linecap="round"/>';
 const stache='<path transform="translate(13.2 13.4) scale(.8)" d="M66 71c-4-3-11-4-16-1-4 2-7 7-11 6 2 5 9 7 15 5 5-1 9-4 12-6 3 2 7 5 12 6 6 2 13 0 15-5-4 1-7-4-11-6-5-3-12-2-16 1z" fill="'+K+'"/>';
 const hat='<path d="M18 26c4 6 22 9 48 9s44-3 48-9c-2-5-22-8-48-8S20 21 18 26z" fill="#f2b632" stroke="'+K+'" stroke-width="4" stroke-linejoin="round"/>'
  +'<path d="M47 22c0-12 6-22 19-22s19 10 19 22c-5 2-12 3-19 3s-14-1-19-3z" fill="#f2b632" stroke="'+K+'" stroke-width="4" stroke-linejoin="round"/>'
  +'<path d="M48 15c5 2 11 3 18 3s13-1 18-3v5c-5 2-11 3-18 3s-13-1-18-3z" fill="#e8344e"/>'
  +'<path d="M51 18.5l3-3 3 3 3-3 3 3 3-3 3 3 3-3 3 3 3-3 3 3" fill="none" stroke="#1fa463" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>';
 const serape='<rect x="36" y="93" width="60" height="3.5" fill="#e8344e"/><rect x="36" y="96.5" width="60" height="3" fill="#ffb020"/><rect x="36" y="99.5" width="60" height="3" fill="#1fa463"/><rect x="36" y="102.5" width="60" height="3" fill="#ff6b8b"/>';
 const up=m==="joy",face=m==="worry"||m==="scared";
 const arms=up?'<path class="arm limb" d="M32 74q-14-8-16-26" fill="none" stroke="'+K+'" stroke-width="4.5" stroke-linecap="round"/><path class="arm limb" d="M100 74q14-8 16-26" fill="none" stroke="'+K+'" stroke-width="4.5" stroke-linecap="round"/><path d="M16 46l-3-14M116 46l3-14" stroke="'+K+'" stroke-width="4" stroke-linecap="round"/><ellipse cx="11" cy="24" rx="7.5" ry="9.5" fill="#e8344e" stroke="'+K+'" stroke-width="4" transform="rotate(-12 11 24)"/><ellipse cx="121" cy="24" rx="7.5" ry="9.5" fill="#1fa463" stroke="'+K+'" stroke-width="4" transform="rotate(12 121 24)"/><path d="M6 23q5 3 10 0M116 23q5 3 10 0" fill="none" stroke="#ffb020" stroke-width="2.5" stroke-linecap="round"/><circle class="limb hand" cx="16" cy="45" r="5.5" fill="#fff" stroke="'+K+'" stroke-width="4"/><circle class="limb hand" cx="116" cy="45" r="5.5" fill="#fff" stroke="'+K+'" stroke-width="4"/>'
  :face?'<path class="limb" d="M32 80q-8 6-6 16" fill="none" stroke="'+K+'" stroke-width="4.5" stroke-linecap="round"/><path class="limb" d="M100 80q8 6 6 16" fill="none" stroke="'+K+'" stroke-width="4.5" stroke-linecap="round"/><circle class="limb hand" cx="26" cy="99" r="5.5" fill="#fff" stroke="'+K+'" stroke-width="4"/><circle class="limb hand" cx="106" cy="99" r="5.5" fill="#fff" stroke="'+K+'" stroke-width="4"/>'
  :'<path class="limb" d="M32 82q-12 6-14 18" fill="none" stroke="'+K+'" stroke-width="4.5" stroke-linecap="round"/><path class="limb" d="M100 82q12 6 14 18" fill="none" stroke="'+K+'" stroke-width="4.5" stroke-linecap="round"/><circle class="limb hand" cx="18" cy="102" r="5.5" fill="#fff" stroke="'+K+'" stroke-width="4"/><circle class="limb hand" cx="114" cy="102" r="5.5" fill="#fff" stroke="'+K+'" stroke-width="4"/>';
 return '<svg class="mascot'+(up?" joy":"")+'" viewBox="0 -14 132 154" aria-hidden="true"><ellipse cx="66" cy="132" rx="34" ry="5.5" fill="#17141f" opacity=".13"/>'
  +'<g transform="rotate(-6 66 70)"><rect x="40" y="10" width="62" height="88" rx="14" fill="'+V+'" transform="rotate(13 70 54)"/>'
  +'<path class="limb" d="M58 116l-2 10M76 116l2 10" stroke="'+K+'" stroke-width="4.5" stroke-linecap="round"/><ellipse class="limb foot" cx="54" cy="127" rx="7" ry="4" fill="'+K+'"/><ellipse class="limb foot" cx="80" cy="127" rx="7" ry="4" fill="'+K+'"/>'
  +'<rect x="32" y="26" width="68" height="92" rx="16" fill="#d8d0f2" stroke="'+K+'" stroke-width="4"/><rect x="32" y="20" width="68" height="90" rx="16" fill="#fff" stroke="'+K+'" stroke-width="4"/>'
  +serape
  +'<ellipse cx="44" cy="78" rx="6" ry="4" fill="#ff8fb1" opacity=".75"/><ellipse cx="88" cy="78" rx="6" ry="4" fill="#ff8fb1" opacity=".75"/>'
  +brows+eyes+mouth+stache+arms+hat+'</g></svg>'}
