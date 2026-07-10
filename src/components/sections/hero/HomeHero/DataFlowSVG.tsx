import React from 'react';

const DataFlowSVG: React.FC = () => (
  <svg
    viewBox="0 0 530 480"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className="w-full h-full"
  >
    <defs>
      <radialGradient id="heroHubGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#00FFC2" stopOpacity="0.26" />
        <stop offset="100%" stopColor="#00FFC2" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="heroNodeGlowTeal" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#00FFC2" stopOpacity="0.2" />
        <stop offset="100%" stopColor="#00FFC2" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="heroNodeGlowBlue" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#82B1FF" stopOpacity=".1" />
        <stop offset="100%" stopColor="#82B1FF" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="nodeFillTeal" cx="38%" cy="38%" r="62%">
        <stop offset="0%" stopColor="#00FFC2" stopOpacity="0.1" />
        <stop offset="100%" stopColor="#00FFC2" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="nodeFillBlue" cx="38%" cy="38%" r="62%">
        <stop offset="0%" stopColor="#82B1FF" stopOpacity="0.1" />
        <stop offset="100%" stopColor="#82B1FF" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="hubFill" cx="38%" cy="38%" r="62%">
        <stop offset="0%" stopColor="#00FFC2" stopOpacity="0.13" />
        <stop offset="100%" stopColor="#00FFC2" stopOpacity="0.02" />
      </radialGradient>
    </defs>

    <circle
      cx="265"
      cy="230"
      r="108"
      fill="url(#heroHubGlow)"
      className="hero-hub-glow-outer"
    />
    <circle
      cx="265"
      cy="230"
      r="72"
      fill="url(#heroHubGlow)"
      className="hero-hub-glow-inner"
    />

    <path
      d="M 102 80  C 166 80  178 230 211 230"
      stroke="#00FFC2"
      strokeWidth="2.4"
      strokeOpacity="0.6"
      className="hero-flow-l1"
    />
    <path
      d="M 102 230 L 211 230"
      stroke="#00FFC2"
      strokeWidth="2.4"
      strokeOpacity="0.6"
      className="hero-flow-l2"
    />
    <path
      d="M 102 380 C 166 380 178 230 211 230"
      stroke="#00FFC2"
      strokeWidth="2.4"
      strokeOpacity="0.6"
      className="hero-flow-l3"
    />

    <path
      d="M 319 230 C 362 230 376 80  428 80"
      stroke="#82B1FF"
      strokeWidth="2.4"
      strokeOpacity="0.6"
      className="hero-flow-r1"
    />
    <path
      d="M 319 230 L 428 230"
      stroke="#82B1FF"
      strokeWidth="2.4"
      strokeOpacity="0.6"
      className="hero-flow-r2"
    />
    <path
      d="M 319 230 C 362 230 376 380 428 380"
      stroke="#82B1FF"
      strokeWidth="2.4"
      strokeOpacity="0.6"
      className="hero-flow-r3"
    />

    <circle
      cx="66"
      cy="80"
      r="48"
      fill="url(#heroNodeGlowTeal)"
      className="hero-node-glow"
    />
    <circle
      cx="66"
      cy="230"
      r="48"
      fill="url(#heroNodeGlowTeal)"
      className="hero-node-glow"
      style={{ animationDelay: '1.1s' }}
    />
    <circle
      cx="66"
      cy="380"
      r="48"
      fill="url(#heroNodeGlowTeal)"
      className="hero-node-glow"
      style={{ animationDelay: '2.2s' }}
    />

    <circle
      cx="66"
      cy="80"
      r="36"
      fill="url(#nodeFillTeal)"
      stroke="#00FFC2"
      strokeWidth="1.8"
    />
    <rect
      x="52"
      y="71"
      width="28"
      height="6"
      rx="3"
      fill="none"
      stroke="#00FFC2"
      strokeWidth="1.4"
    />
    <rect
      x="52"
      y="78.5"
      width="28"
      height="6"
      rx="3"
      fill="none"
      stroke="#00FFC2"
      strokeWidth="1.4"
    />
    <rect
      x="52"
      y="86"
      width="28"
      height="6"
      rx="3"
      fill="none"
      stroke="#00FFC2"
      strokeWidth="1.4"
    />

    <circle
      cx="66"
      cy="230"
      r="36"
      fill="url(#nodeFillTeal)"
      stroke="#00FFC2"
      strokeWidth="1.8"
    />
    <circle cx="66" cy="219" r="4.5" fill="#00FFC2" fillOpacity="0.9" />
    <circle cx="54" cy="237" r="4.5" fill="#00FFC2" fillOpacity="0.9" />
    <circle cx="78" cy="237" r="4.5" fill="#00FFC2" fillOpacity="0.9" />
    <line
      x1="66"
      y1="223.5"
      x2="55.5"
      y2="232.5"
      stroke="#00FFC2"
      strokeWidth="1.3"
      strokeOpacity="0.65"
    />
    <line
      x1="66"
      y1="223.5"
      x2="76.5"
      y2="232.5"
      stroke="#00FFC2"
      strokeWidth="1.3"
      strokeOpacity="0.65"
    />

    <circle
      cx="66"
      cy="380"
      r="36"
      fill="url(#nodeFillTeal)"
      stroke="#00FFC2"
      strokeWidth="1.8"
    />
    <line
      x1="52"
      y1="372"
      x2="80"
      y2="372"
      stroke="#00FFC2"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <line
      x1="56"
      y1="380"
      x2="76"
      y2="380"
      stroke="#00FFC2"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <line
      x1="60"
      y1="388"
      x2="72"
      y2="388"
      stroke="#00FFC2"
      strokeWidth="2"
      strokeLinecap="round"
    />

    <text
      x="66"
      y="135"
      textAnchor="middle"
      fill="#C0C8D4"
      fontSize="12"
      fontFamily="Poppins, sans-serif"
      fontWeight="500"
    >
      Unified Data
    </text>
    <text
      x="66"
      y="285"
      textAnchor="middle"
      fill="#C0C8D4"
      fontSize="12"
      fontFamily="Poppins, sans-serif"
      fontWeight="500"
    >
      Finetuned Models
    </text>
    <text
      x="66"
      y="435"
      textAnchor="middle"
      fill="#C0C8D4"
      fontSize="12"
      fontFamily="Poppins, sans-serif"
      fontWeight="500"
    >
      Domain Depth
    </text>

    <circle
      cx="265"
      cy="230"
      r="62"
      fill="none"
      stroke="#00FFC2"
      strokeWidth="0.8"
      strokeOpacity="0.2"
    />
    <circle
      cx="265"
      cy="230"
      r="54"
      fill="url(#hubFill)"
      stroke="#00FFC2"
      strokeWidth="1.8"
      className="hero-hub-core"
    />
    <circle
      cx="265"
      cy="230"
      r="45"
      fill="none"
      stroke="#00FFC2"
      strokeWidth="0.6"
      strokeOpacity="0.22"
      strokeDasharray="3 6"
    />
    <text
      x="265"
      y="217"
      textAnchor="middle"
      dominantBaseline="middle"
      fill="#00FFC2"
      fontSize="10.5"
      fontFamily="Poppins, sans-serif"
      fontWeight="700"
      letterSpacing="1"
    >
      INTELLIGENT
    </text>
    <line
      x1="230"
      y1="230.5"
      x2="300"
      y2="230.5"
      stroke="#00FFC2"
      strokeWidth="1.5"
      strokeOpacity="0.5"
    />
    <text
      x="265"
      y="245"
      textAnchor="middle"
      dominantBaseline="middle"
      fill="#00FFC2"
      fontSize="10.5"
      fontFamily="Poppins, sans-serif"
      fontWeight="700"
      letterSpacing="1"
    >
      DECISIONING
    </text>
    <circle cx="230" cy="230.5" r="3" fill="#00FFC2" fillOpacity="0.5" />
    <circle cx="300" cy="230.5" r="3" fill="#00FFC2" fillOpacity="0.5" />

    <circle
      cx="464"
      cy="80"
      r="48"
      fill="url(#heroNodeGlowBlue)"
      className="hero-node-glow"
      style={{ animationDelay: '0.55s' }}
    />
    <circle
      cx="464"
      cy="230"
      r="48"
      fill="url(#heroNodeGlowBlue)"
      className="hero-node-glow"
      style={{ animationDelay: '1.65s' }}
    />
    <circle
      cx="464"
      cy="380"
      r="48"
      fill="url(#heroNodeGlowBlue)"
      className="hero-node-glow"
      style={{ animationDelay: '2.75s' }}
    />

    <circle
      cx="464"
      cy="80"
      r="36"
      fill="url(#nodeFillBlue)"
      stroke="#82B1FF"
      strokeWidth="1.8"
    />
    <rect
      x="450"
      y="68"
      width="7"
      height="19"
      rx="1.5"
      fill="#82B1FF"
      fillOpacity="0.85"
    />
    <rect
      x="461"
      y="73"
      width="7"
      height="14"
      rx="1.5"
      fill="#82B1FF"
      fillOpacity="0.85"
    />
    <rect
      x="472"
      y="79"
      width="7"
      height="8"
      rx="1.5"
      fill="#82B1FF"
      fillOpacity="0.85"
    />
    <line
      x1="447"
      y1="89"
      x2="483"
      y2="89"
      stroke="#82B1FF"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M 481 84 L 486 89 L 481 94"
      stroke="#82B1FF"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />

    <circle
      cx="464"
      cy="230"
      r="36"
      fill="url(#nodeFillBlue)"
      stroke="#82B1FF"
      strokeWidth="1.8"
    />
    <path
      d="M 464 216 L 477 221 L 477 234 Q 477 243 464 248 Q 451 243 451 234 L 451 221 Z"
      fill="none"
      stroke="#82B1FF"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path
      d="M 457 232 L 462 238 L 472 224"
      stroke="#82B1FF"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />

    <circle
      cx="464"
      cy="380"
      r="36"
      fill="url(#nodeFillBlue)"
      stroke="#82B1FF"
      strokeWidth="1.8"
    />
    <line
      x1="450"
      y1="394"
      x2="481"
      y2="394"
      stroke="#82B1FF"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <line
      x1="450"
      y1="366"
      x2="450"
      y2="394"
      stroke="#82B1FF"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <polyline
      points="453,391 458,385 464,388 469,378 475,370"
      stroke="#82B1FF"
      strokeWidth="2.2"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M 471 368 L 478 368 L 478 375"
      stroke="#82B1FF"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />

    <text
      x="464"
      y="135"
      textAnchor="middle"
      fill="#C0C8D4"
      fontSize="12"
      fontFamily="Poppins, sans-serif"
      fontWeight="500"
    >
      Lower Cost
    </text>
    <text
      x="464"
      y="285"
      textAnchor="middle"
      fill="#C0C8D4"
      fontSize="12"
      fontFamily="Poppins, sans-serif"
      fontWeight="500"
    >
      Reliable Results
    </text>
    <text
      x="464"
      y="435"
      textAnchor="middle"
      fill="#C0C8D4"
      fontSize="12"
      fontFamily="Poppins, sans-serif"
      fontWeight="500"
    >
      Quick ROI
    </text>

    <text
      x="66"
      y="462"
      textAnchor="middle"
      fill="#00FFC2"
      fillOpacity="1"
      fontSize="14"
      fontFamily="Poppins, sans-serif"
      fontWeight="600"
      letterSpacing="2"
    >
      CAPABILITIES
    </text>
    <text
      x="464"
      y="462"
      textAnchor="middle"
      fill="#82B1FF"
      fillOpacity="1"
      fontSize="14"
      fontFamily="Poppins, sans-serif"
      fontWeight="600"
      letterSpacing="2"
    >
      OUTCOMES
    </text>
  </svg>
);

export default DataFlowSVG;
