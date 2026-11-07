import { SVGAttributes } from 'react';

export default function ApplicationLogo(props: SVGAttributes<SVGElement>) {
    return (
        <svg
            {...props}
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <defs>
                <linearGradient id="appLogoGradient" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#2563EB" />
                    <stop offset="0.5" stopColor="#4F46E5" />
                    <stop offset="1" stopColor="#7C3AED" />
                </linearGradient>
                <linearGradient id="barGlow" x1="0" y1="0" x2="0" y2="1">
                    <stop stopColor="#FFFFFF" stopOpacity="0.9" />
                    <stop offset="1" stopColor="#E0E7FF" stopOpacity="0.75" />
                </linearGradient>
            </defs>

            {/* Container Rounded Neo-Glass Shield */}
            <rect
                x="3"
                y="3"
                width="42"
                height="42"
                rx="12"
                fill="url(#appLogoGradient)"
            />

            {/* Inner Border Highlight */}
            <rect
                x="3.5"
                y="3.5"
                width="41"
                height="41"
                rx="11.5"
                stroke="white"
                strokeOpacity="0.25"
                strokeWidth="1"
            />

            {/* Reporting Clipboard / Paper Sheet Base */}
            <path
                d="M13 14C13 12.8954 13.8954 12 15 12H33C34.1046 12 35 12.8954 35 14V34C35 35.1046 34.1046 36 33 36H15C13.8954 36 13 35.1046 13 34V14Z"
                fill="white"
                fillOpacity="0.12"
                stroke="white"
                strokeOpacity="0.3"
                strokeWidth="1.2"
                strokeLinejoin="round"
            />

            {/* SAW Analytical Bar Graph / Pelaporan Metrics */}
            {/* Bar 1 */}
            <rect
                x="17"
                y="27"
                width="3"
                height="6"
                rx="1.5"
                fill="url(#barGlow)"
            />
            {/* Bar 2 */}
            <rect
                x="22.5"
                y="22"
                width="3"
                height="11"
                rx="1.5"
                fill="url(#barGlow)"
            />
            {/* Bar 3 */}
            <rect
                x="28"
                y="17"
                width="3"
                height="16"
                rx="1.5"
                fill="url(#barGlow)"
            />

            {/* Dynamic Trend / Rising Priority Line */}
            <path
                d="M16 26L23 20L28 23L33 16"
                stroke="#67E8F9"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
            />

            {/* Glowing Trend Peak Node */}
            <circle
                cx="33"
                cy="16"
                r="2"
                fill="#FFFFFF"
            />

            {/* Voice / Feedback Badge Ripple in Corner */}
            <circle
                cx="35"
                cy="13"
                r="3.5"
                fill="#F43F5E"
            />
            <circle
                cx="35"
                cy="13"
                r="2"
                fill="#FFFFFF"
            />
        </svg>
    );
}
