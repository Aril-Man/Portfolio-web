"use client";

import { motion } from "motion/react";
import { at, fade, grow } from "../ui";
import { C } from "./palette";

/** Developer on a bean bag typing on a laptop. Parts rise in on load, then blink/nod/type/swing loops run (globals.css). */
export default function HeroIllustration() {
  return (
    <motion.svg
      viewBox="0 0 560 460"
      className="h-auto w-full"
      initial="hidden"
      animate="show"
      role="img"
      aria-label="Developer working on a laptop on a bean bag"
    >
      <defs>
        <radialGradient id="hero-light" cx="50%" cy="0%" r="100%">
          <stop offset="0%" stopColor="#FFD37A" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#FFD37A" stopOpacity="0" />
        </radialGradient>
        <filter id="hero-shadow" x="-20%" y="-20%" width="140%" height="160%">
          <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#000" floodOpacity="0.12" />
        </filter>
      </defs>

      {/* floor */}
      <motion.ellipse {...at(0)} cx={400} cy={421} rx={190} ry={12} fill={C.floor} />

      {/* hanging lamp with a cone of light */}
      <motion.g {...at(0.2)}>
        <g className="anim-swing">
          <path d="M200 0 V60" stroke={C.ink} strokeWidth={2} />
          <path className="anim-glow" d="M200 104 L140 270 H260 Z" fill="url(#hero-light)" />
          <path d="M168 98 C168 74 183 60 200 60 C217 60 232 74 232 98 Z" fill={C.shirt} />
          <path d="M176 92 C176 80 184 70 194 67" stroke="#55555E" strokeWidth={3} strokeLinecap="round" fill="none" />
          <ellipse cx={200} cy={98} rx={32} ry={4} fill={C.accentDark} />
          <circle cx={200} cy={103} r={8} fill="#FFD37A" />
        </g>
      </motion.g>

      {/* shelf with books and a plant */}
      <motion.g {...at(0.3)}>
        <rect x={378} y={122} width={156} height={8} rx={3} fill={C.wood} />
        <rect x={396} y={130} width={6} height={14} rx={2} fill={C.wood} />
        <rect x={510} y={130} width={6} height={14} rx={2} fill={C.wood} />
        <rect x={390} y={74} width={14} height={48} rx={2} fill={C.pants} />
        <rect x={406} y={64} width={16} height={58} rx={2} fill={C.accent} />
        <rect x={424} y={80} width={12} height={42} rx={2} fill={C.cream} />
        <path d="M440 122 L452 80 L465 84 L453 122 Z" fill={C.shirt} />
        <g className="anim-sway">
          <path d="M503 98 C491 82 494 62 503 50 C512 62 515 82 503 98 Z" fill={C.leaf} />
          <path d="M501 98 C484 95 474 82 476 68 C490 70 500 84 501 98 Z" fill={C.leafDark} />
          <path d="M505 98 C522 95 532 82 530 68 C516 70 506 84 505 98 Z" fill={C.leafDark} />
        </g>
        <path d="M482 122 L486 96 H520 L524 122 Z" fill={C.accent} />
        <rect x={481} y={92} width={44} height={7} rx={2} fill={C.accentDark} />
      </motion.g>

      {/* bean bag */}
      <motion.g {...at(0.2, grow)} style={{ originX: 0.5, originY: 1 }}>
        <path d="M292 420 C276 372 292 300 336 262 C382 222 452 206 494 246 C526 278 536 350 524 420 Z" fill={C.accent} />
        <path d="M470 236 C512 262 532 330 524 420 L488 420 C496 350 490 286 470 236 Z" fill={C.accentDark} />
        <path d="M326 296 C346 266 378 246 410 236" stroke={C.accentLight} strokeWidth={6} strokeLinecap="round" fill="none" />
      </motion.g>

      {/* the developer */}
      <motion.g {...at(0.6)}>
        {/* far leg + shoe */}
        <path d="M394 352 L334 318 L312 400" stroke={C.pantsShade} strokeWidth={28} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M284 410 C284 399 294 395 306 396 L324 399 C330 402 330 412 324 414 L288 414 C285 414 284 412 284 410 Z" fill={C.accentDark} />

        {/* near leg + shoe */}
        <path d="M400 356 L322 314 L298 400" stroke={C.pants} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M286 396 L313 403" stroke={C.pantsShade} strokeWidth={5} strokeLinecap="round" />
        <path d="M264 411 C264 399 276 395 288 396 L310 399 C317 402 318 413 312 415 L268 415 C265 415 264 413 264 411 Z" fill={C.accent} />
        <path d="M263 413 H316 V419 H266 Z" fill={C.white} />
        <path d="M284 399 L288 405 M292 399 L296 405" stroke={C.white} strokeWidth={1.5} strokeLinecap="round" />

        {/* torso (t-shirt) */}
        <path d="M404 250 C420 240 448 244 454 264 C460 294 448 332 430 360 L376 356 C372 320 382 276 404 250 Z" fill={C.shirt} />
        <path d="M448 262 C456 294 446 330 430 358 L414 358 C428 326 438 294 442 266 Z" fill={C.shirtShade} />

        {/* neck */}
        <path d="M410 228 L428 230 L430 254 L410 252 Z" fill={C.skinShade} />

        {/* head: nods slightly while reading the screen */}
        <g className="anim-nod">
          <ellipse cx={438} cy={206} rx={6} ry={8} fill={C.skinShade} />
          <path
            d="M396 194 C397 180 408 172 420 172 C434 172 443 184 443 200 C443 220 433 232 418 232 C408 232 401 226 397 218 L390 210 C388 206 392 203 395 201 Z"
            fill={C.skin}
          />
          <path
            d="M393 198 C387 176 400 161 418 159 C437 157 451 171 447 194 C445 204 441 210 438 212 C436 200 430 194 422 192 C412 190 402 186 398 181 C396 188 395 194 393 198 Z"
            fill={C.hair}
          />
          <circle cx={400} cy={172} r={8} fill={C.hair} />
          <circle cx={413} cy={162} r={9} fill={C.hair} />
          <circle cx={429} cy={161} r={9} fill={C.hair} />
          <circle cx={442} cy={173} r={8} fill={C.hair} />
          <path d="M398 195 L409 193" stroke={C.hair} strokeWidth={2.5} strokeLinecap="round" />
          <ellipse className="anim-eye" cx={404} cy={204} rx={2.2} ry={2.8} fill={C.ink} />
          <circle cx={404} cy={204} r={8} fill="none" stroke={C.ink} strokeWidth={2} />
          <path d="M412 204 L437 206" stroke={C.ink} strokeWidth={2} />
          <circle cx={415} cy={215} r={4} fill={C.blush} opacity={0.5} />
          <path d="M397 219 Q402 223 408 220" stroke={C.lips} strokeWidth={2} strokeLinecap="round" fill="none" />
        </g>

        {/* far hand, laptop */}
        <ellipse cx={360} cy={314} rx={8} ry={5} fill={C.skinShade} />
        <path d="M302 236 L356 248 L360 314 L306 302 Z" fill={C.laptop} />
        <path d="M356 248 L360 314 L364 312 L360 247 Z" fill={C.laptopShade} />
        <circle cx={331} cy={275} r={5} fill={C.accent} />
        <path d="M306 302 L396 332 L396 338 L308 308 Z" fill={C.laptopShade} />

        {/* near arm: forearm and hand keep typing */}
        <path d="M430 272 L410 320" stroke={C.skin} strokeWidth={15} strokeLinecap="round" />
        <g className="anim-type">
          <path d="M410 320 L376 318" stroke={C.skin} strokeWidth={13} strokeLinecap="round" />
          <ellipse cx={370} cy={317} rx={9} ry={6} fill={C.skin} />
        </g>
        <path d="M418 254 C438 250 450 266 444 292 L416 300 C410 284 410 264 418 254 Z" fill={C.shirt} />
        <path d="M440 266 C446 276 446 286 444 292 L432 295 C436 284 438 274 440 266 Z" fill={C.shirtShade} />
      </motion.g>

      {/* code bubble with a blinking cursor */}
      <motion.g {...at(1.2, grow)}>
        <g className="anim-float">
          <path
            filter="url(#hero-shadow)"
            fill={C.white}
            d="M226 150 H300 Q310 150 310 160 V200 Q310 210 300 210 H258 L246 222 L245 210 H226 Q216 210 216 200 V160 Q216 150 226 150 Z"
          />
          <path d="M230 168 H264" stroke={C.accent} strokeWidth={4} strokeLinecap="round" />
          <path d="M230 181 H290" stroke={C.ink} strokeWidth={4} strokeLinecap="round" />
          <path d="M230 194 H254" stroke={C.ink} strokeWidth={4} strokeLinecap="round" />
          <rect className="anim-blink" x={260} y={188} width={3} height={13} fill={C.accent} />
        </g>
      </motion.g>

      {/* floating code symbols */}
      <g fontWeight={700} fontSize={22}>
        <motion.text variants={fade} custom={1.6} x={86} y={250} fill={C.accent} className="anim-float">
          {"</>"}
        </motion.text>
        <motion.text variants={fade} custom={1.8} x={130} y={340} fill={C.ink} className="anim-float" style={{ animationDelay: "-1.5s" }}>
          {"{ }"}
        </motion.text>
        <motion.text variants={fade} custom={2} x={262} y={110} fill={C.ink} fontSize={18} className="anim-float" style={{ animationDelay: "-2.5s" }}>
          go
        </motion.text>
      </g>
    </motion.svg>
  );
}
