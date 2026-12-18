# DriveOps Website Design & Typography Rules

## Typography
- **Headings**: `Manrope` (Google Font, weights `700` and `800`) — loaded in `index.html` and exposed via `.font-manrope` / `.font-manrope-hero` in `src/index.css`.
  - Main hero/display headings: `font-weight: 800`, tight letter spacing (`-0.035em`), line-height `1.04`, desktop size `56px–64px`.
- **Body & Navigation**: `Inter` (`400`, `500`, `600`, `700`), body text `17px–18px` with `1.6` line-height.
- **Primary Text Color**: `#102A56` (Navy).

## Hero & Section Visual System
- **Hero Gradient Background**:
  ```css
  background: linear-gradient(
    115deg,
    #A7C2FF 0%,
    #B9DFFF 38%,
    #A5E9F7 72%,
    #72E3F5 100%
  );
  ```
  - Pair with subtle `#F4FAFF` radial light highlights (`rgba(244, 250, 255, 0.55–0.85)`) for airy depth and natural blending around illustrations.
- **Brand & Accent Palette**:
  - Primary Blue: `#2563EB`
  - Deep Blue: `#1D4ED8`
  - Navy Text: `#102A56`
  - Light Background: `#F8FAFC`
  - Light Blue: `#EFF6FF`
  - Highlighted Headline Text Gradient: `from-[#2563EB] via-[#1D4ED8] to-[#0891B2]`
- **Navigation (`src/components/Navbar.tsx`)**:
  - Unscrolled on homepage: transparent (`bg-transparent border-0 shadow-none backdrop-blur-none`).
  - Scrolled / subpages: floating translucent white card (`bg-white/90 backdrop-blur-md rounded-2xl border border-slate-200/70`).
- **Feature Pillar Cards**:
  - Use distinct soft tinted card backgrounds + matching icon badges:
    - Fleet Console: `border-blue-200/90 bg-blue-50/90`, icon badge `bg-blue-100 text-[#2563EB]`
    - Driver App: `border-indigo-200/90 bg-indigo-50/90`, icon badge `bg-indigo-100 text-indigo-600`
    - WhatsApp First: `border-emerald-200/90 bg-emerald-50/90`, icon badge `bg-emerald-100 text-[#16A34A]` with `FaWhatsapp` (`react-icons/fa`)
- **Hero Illustration**:
  - Reuse `/images/hero/driveops-hero-ecosystem.webp` with `object-contain` and original aspect ratio; do not wrap in bordered/white cards.
