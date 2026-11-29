// Original, stylized artwork. No team logos or official liveries.

export function Mountains() {
  return (
    <>
      <svg className="layer layer-far" viewBox="0 0 2400 600" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
        <path
          fill="#3B5F75"
          d="M0 600V360L160 290L260 330L430 170L560 280L640 240L820 380L980 300L1120 180L1290 330L1400 290L1560 400L1760 250L1900 150L2080 320L2200 280L2400 340V600Z"
        />
        <g fill="#E4ECEF" opacity="0.92">
          <path d="M392 210L430 170L468 214L446 204L430 222L412 204Z" />
          <path d="M1078 224L1120 180L1162 226L1138 214L1120 232L1100 214Z" />
          <path d="M1852 200L1900 150L1950 204L1926 192L1900 214L1876 192Z" />
        </g>
      </svg>
      <svg className="layer layer-mid" viewBox="0 0 2400 600" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
        <path
          fill="#254056"
          d="M0 600V430L140 350L300 420L520 270L700 400L860 340L1040 450L1240 300L1400 410L1580 330L1760 440L1980 290L2160 400L2400 360V600Z"
        />
        <g fill="#C9D8DF" opacity="0.85">
          <path d="M486 303L520 270L556 306L536 298L520 314L504 298Z" />
          <path d="M1206 330L1240 300L1276 332L1256 324L1240 340L1224 324Z" />
          <path d="M1944 322L1980 290L2016 324L1996 316L1980 332L1962 316Z" />
        </g>
      </svg>
      <svg className="layer layer-near" viewBox="0 0 2400 600" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
        <path
          fill="#16293A"
          d="M0 600V500L200 450L420 490L640 430L900 500L1160 440L1420 505L1700 445L1960 495L2200 455L2400 480V600Z"
        />
      </svg>
    </>
  );
}

export function Gantry() {
  return (
    <svg viewBox="0 0 200 240" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="flag-checker" width="20" height="20" patternUnits="userSpaceOnUse">
          <rect width="20" height="20" fill="#0B1620" />
          <path d="M0 0H10V10H0ZM10 10H20V20H10Z" fill="#F3F6F7" />
        </pattern>
      </defs>
      <rect x="6" y="40" width="8" height="200" fill="#8E9AA2" />
      <rect x="186" y="40" width="8" height="200" fill="#8E9AA2" />
      <rect x="0" y="20" width="200" height="40" fill="url(#flag-checker)" />
      <rect x="0" y="20" width="200" height="40" fill="none" stroke="#F3F6F7" strokeWidth="2" />
    </svg>
  );
}

export function Grandstand() {
  return (
    <svg viewBox="0 0 640 240" aria-hidden="true" focusable="false">
      <path d="M34 76L132 22H538L610 76Z" fill="#D8E0E4" opacity="0.88" />
      <path d="M34 76L132 22H538L610 76" fill="none" stroke="#F3F6F7" strokeWidth="5" />
      <path d="M55 82H585L620 218H20Z" fill="#102333" fillOpacity="0.88" stroke="#8E9AA2" strokeWidth="3" />
      <path d="M42 126H596M32 170H608" stroke="#8E9AA2" strokeWidth="4" />
      <path d="M112 79V214M528 79V214M253 79V214M390 79V214" stroke="#6F858F" strokeWidth="3" />
      <g fill="#00D2BE">
        <circle cx="78" cy="106" r="6" /><circle cx="116" cy="106" r="6" /><circle cx="154" cy="106" r="6" />
        <circle cx="192" cy="106" r="6" /><circle cx="230" cy="106" r="6" /><circle cx="268" cy="106" r="6" />
        <circle cx="306" cy="106" r="6" /><circle cx="344" cy="106" r="6" /><circle cx="382" cy="106" r="6" />
        <circle cx="420" cy="106" r="6" /><circle cx="458" cy="106" r="6" /><circle cx="496" cy="106" r="6" />
        <circle cx="86" cy="150" r="6" /><circle cx="128" cy="150" r="6" /><circle cx="170" cy="150" r="6" />
        <circle cx="212" cy="150" r="6" /><circle cx="254" cy="150" r="6" /><circle cx="296" cy="150" r="6" />
        <circle cx="338" cy="150" r="6" /><circle cx="380" cy="150" r="6" /><circle cx="422" cy="150" r="6" />
        <circle cx="464" cy="150" r="6" /><circle cx="506" cy="150" r="6" /><circle cx="548" cy="150" r="6" />
      </g>
      <g fill="#F3F6F7">
        <circle cx="98" cy="108" r="5" /><circle cx="173" cy="108" r="5" /><circle cx="249" cy="108" r="5" />
        <circle cx="325" cy="108" r="5" /><circle cx="401" cy="108" r="5" /><circle cx="477" cy="108" r="5" />
        <circle cx="107" cy="152" r="5" /><circle cx="191" cy="152" r="5" /><circle cx="275" cy="152" r="5" />
        <circle cx="359" cy="152" r="5" /><circle cx="443" cy="152" r="5" /><circle cx="527" cy="152" r="5" />
      </g>
      <path d="M20 218H620" stroke="#C9D1D6" strokeWidth="5" />
    </svg>
  );
}

export function Car() {
  return (
    <svg className="car" viewBox="0 0 320 84" aria-hidden="true" focusable="false">
      <g className="speed" stroke="#F3F6F7" strokeLinecap="round" opacity="0">
        <line x1="-10" y1="38" x2="-90" y2="38" strokeWidth="2" />
        <line x1="-4" y1="50" x2="-120" y2="50" strokeWidth="2" />
        <line x1="-10" y1="62" x2="-80" y2="62" strokeWidth="2" />
        <line x1="6" y1="28" x2="-56" y2="28" strokeWidth="1.5" />
      </g>

      {/* rear wing */}
      <path d="M6 18h30v8H6z" fill="#8E9AA2" />
      <path d="M10 18v36" stroke="#8E9AA2" strokeWidth="3" />
      <path d="M24 26l6 28" stroke="#6C7880" strokeWidth="3" />

      {/* body */}
      <path
        fill="#C9D1D6"
        d="M26 66L32 50L84 44L108 26L130 24L142 40L196 44L266 56L306 62L306 67L26 67Z"
      />
      <path d="M52 56L262 60" stroke="#00D2BE" strokeWidth="3.5" strokeLinecap="round" />
      <text x="102" y="42" fontFamily="Archivo, Arial, sans-serif" fontWeight="800" fontSize="11" fill="#0F1A21">24</text>

      {/* halo and helmet */}
      <path d="M142 40Q152 26 172 42" fill="none" stroke="#161F26" strokeWidth="3" />
      <circle cx="154" cy="38" r="7" fill="#F3F6F7" />
      <path d="M149 38h10" stroke="#00D2BE" strokeWidth="2.5" />

      {/* front wing */}
      <path d="M270 72h46v4h-46z" fill="#8E9AA2" />
      <path d="M312 66v12" stroke="#8E9AA2" strokeWidth="3" />

      {/* wheels */}
      <g className="wheel">
        <circle cx="68" cy="62" r="20" fill="#10181E" />
        <circle cx="68" cy="62" r="11" fill="#C9D1D6" />
        <path d="M68 53v18M59 62h18" stroke="#10181E" strokeWidth="2" />
        <circle cx="68" cy="62" r="3" fill="#00D2BE" />
      </g>
      <g className="wheel">
        <circle cx="248" cy="65" r="17" fill="#10181E" />
        <circle cx="248" cy="65" r="9" fill="#C9D1D6" />
        <path d="M248 57v16M240 65h16" stroke="#10181E" strokeWidth="2" />
        <circle cx="248" cy="65" r="2.5" fill="#00D2BE" />
      </g>
    </svg>
  );
}
