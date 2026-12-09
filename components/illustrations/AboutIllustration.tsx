"use client";

import { motion } from "motion/react";
import { at, grow } from "../ui";
import { C } from "./palette";

/** The same developer at a desk by the window, sipping coffee. Rises in when scrolled into view. */
export default function AboutIllustration() {
  return (
    <motion.svg
      viewBox="0 0 460 360"
      className="h-auto w-full"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      role="img"
      aria-label="Developer holding a coffee mug at a desk by the window"
    >
      {/* window with sky, sun and drifting clouds */}
      <motion.g {...at(0)}>
        <path d="M40 196 V110 A70 70 0 0 1 180 110 V196 Z" fill={C.sky} />
        <circle cx={142} cy={92} r={14} fill={C.accentLight} />
        <g className="anim-float" style={{ animationDuration: "6s" }}>
          <path d="M58 98 C58 88 70 84 76 90 C80 80 96 80 98 92 C106 90 110 100 102 104 H62 C58 104 58 100 58 98 Z" fill={C.white} />
          <path d="M118 158 C118 150 128 146 133 151 C137 143 150 143 152 153 C159 152 162 160 155 163 H122 C118 163 118 160 118 158 Z" fill={C.white} />
        </g>
        <path d="M40 196 V110 A70 70 0 0 1 180 110 V196 Z" fill="none" stroke={C.wood} strokeWidth={6} />
        <path d="M110 40 V196 M40 126 H180" stroke={C.wood} strokeWidth={4} />
        <rect x={28} y={192} width={164} height={9} rx={3} fill={C.wood} />
      </motion.g>

      {/* body (hoodie), neck and head */}
      <motion.g {...at(0.3)}>
        <path d="M150 312 C150 248 182 204 236 200 C290 204 322 248 322 312 Z" fill={C.shirt} />
        <path d="M282 210 C306 228 322 262 322 312 L296 312 C298 270 292 236 282 210 Z" fill={C.shirtShade} />
        <path d="M219 178 H253 V204 C246 213 226 213 219 204 Z" fill={C.skinShade} />
        <path d="M212 202 C222 220 250 220 260 202" stroke={C.shirtShade} strokeWidth={4} fill="none" strokeLinecap="round" />

        <g className="anim-nod">
          <ellipse cx={203} cy={152} rx={7} ry={10} fill={C.skinShade} />
          <ellipse cx={269} cy={152} rx={7} ry={10} fill={C.skinShade} />
          <ellipse cx={236} cy={150} rx={32} ry={37} fill={C.skin} />
          <path
            d="M203 150 C197 118 214 100 238 100 C263 100 279 118 271 148 C266 134 254 126 240 128 C226 124 212 132 208 144 C206 147 205 149 203 150 Z"
            fill={C.hair}
          />
          <circle cx={210} cy={114} r={10} fill={C.hair} />
          <circle cx={226} cy={102} r={11} fill={C.hair} />
          <circle cx={246} cy={101} r={11} fill={C.hair} />
          <circle cx={263} cy={113} r={10} fill={C.hair} />
          <path d="M215 141 L229 139 M243 139 L257 141" stroke={C.hair} strokeWidth={3} strokeLinecap="round" />
          <ellipse className="anim-eye" cx={223} cy={151} rx={2.6} ry={3.2} fill={C.ink} />
          <ellipse className="anim-eye" cx={249} cy={151} rx={2.6} ry={3.2} fill={C.ink} />
          <circle cx={223} cy={151} r={10} fill="none" stroke={C.ink} strokeWidth={2} />
          <circle cx={249} cy={151} r={10} fill="none" stroke={C.ink} strokeWidth={2} />
          <path d="M233 151 H239" stroke={C.ink} strokeWidth={2} />
          <path d="M236 156 Q232 165 238 167" stroke={C.skinShade} strokeWidth={2.5} fill="none" strokeLinecap="round" />
          <circle cx={216} cy={168} r={5} fill={C.blush} opacity={0.45} />
          <circle cx={256} cy={168} r={5} fill={C.blush} opacity={0.45} />
          <path d="M227 174 Q236 182 245 174" stroke={C.lips} strokeWidth={2.5} fill="none" strokeLinecap="round" />
        </g>
      </motion.g>

      {/* desk */}
      <motion.g {...at(0.1)}>
        <rect x={16} y={300} width={428} height={14} rx={3} fill={C.desk} />
        <rect x={24} y={314} width={412} height={8} fill={C.deskShade} />
      </motion.g>

      {/* plant on the desk */}
      <motion.g {...at(0.5, grow)} style={{ originY: 1 }}>
        <g className="anim-sway">
          <path d="M70 262 C58 246 60 226 70 214 C80 226 82 246 70 262 Z" fill={C.leaf} />
          <path d="M68 262 C51 258 42 246 44 232 C58 234 67 248 68 262 Z" fill={C.leafDark} />
          <path d="M72 262 C89 258 98 246 96 232 C82 234 73 248 72 262 Z" fill={C.leafDark} />
        </g>
        <path d="M50 300 L54 262 H86 L90 300 Z" fill={C.accent} />
        <rect x={48} y={258} width={44} height={7} rx={2} fill={C.accentDark} />
      </motion.g>

      {/* stack of books */}
      <motion.g {...at(0.4)}>
        <rect x={334} y={286} width={96} height={14} rx={2} fill={C.pants} />
        <rect x={342} y={272} width={84} height={14} rx={2} fill={C.accent} />
        <rect x={330} y={258} width={90} height={14} rx={2} fill={C.cream} />
        <path d="M346 286 V300 M354 272 V286 M342 258 V272" stroke={C.white} strokeWidth={2} opacity={0.6} />
      </motion.g>

      {/* arm bringing the mug up for a sip, with steam */}
      <motion.g {...at(0.6)}>
        <g className="anim-sip">
          <g stroke="#CBBFB5" strokeWidth={2.5} strokeLinecap="round" fill="none">
            {[264, 272, 280].map((x, i) => (
              <path
                key={x}
                className="anim-steam"
                style={{ animationDelay: `${i * 0.6}s` }}
                d={`M${x} 232 C${x - 5} 226 ${x + 5} 222 ${x} 214`}
              />
            ))}
          </g>
          <rect x={256} y={240} width={34} height={42} rx={5} fill={C.accent} />
          <ellipse cx={273} cy={240} rx={17} ry={4} fill={C.accentDark} />
          <path d="M290 250 C303 250 303 272 290 272" stroke={C.accentDark} strokeWidth={5} fill="none" />
          <path d="M186 308 L240 280" stroke={C.shirtShade} strokeWidth={26} strokeLinecap="round" />
          <path d="M184 303 L238 275" stroke="#3A3A42" strokeWidth={22} strokeLinecap="round" />
          <path d="M238 276 L258 268" stroke={C.skin} strokeWidth={14} strokeLinecap="round" />
          <ellipse cx={262} cy={266} rx={10} ry={8} fill={C.skin} />
        </g>
      </motion.g>
    </motion.svg>
  );
}
