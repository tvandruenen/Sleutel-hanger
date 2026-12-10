import type { LessonStep, ShapeGuide, ToolRef, TopDesignGuide } from '../data/lessonData';

export function ToolIconSvg({
  toolId,
  className = 'w-10 h-10',
}: {
  toolId: ToolRef['id'];
  className?: string;
}) {
  switch (toolId) {
    case 'select':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="6" y="6" width="52" height="52" rx="10" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="2" />
          <path
            d="M22 16 L22 44 L29 37 L35 48 L40 45 L34 34 L44 34 Z"
            fill="#0F172A"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'eraser':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="6" y="6" width="52" height="52" rx="10" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="2" />
          <path d="M16 46 L48 46" stroke="#94A3B8" strokeWidth="2" strokeDasharray="4 3" />
          <g transform="rotate(-28 32 32)">
            <rect x="18" y="22" width="28" height="16" rx="3" fill="#FDA4AF" stroke="#BE123C" strokeWidth="2" />
            <rect x="18" y="22" width="11" height="16" rx="2" fill="#E2E8F0" stroke="#BE123C" strokeWidth="2" />
          </g>
        </svg>
      );
    case 'line':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="6" y="6" width="52" height="52" rx="10" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="2" />
          <line x1="16" y1="46" x2="46" y2="18" stroke="#0284C7" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="16" cy="46" r="4" fill="#0F172A" />
          <circle cx="46" cy="18" r="4" fill="#0F172A" />
        </svg>
      );
    case 'rectangle':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="6" y="6" width="52" height="52" rx="10" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="16" y="20" width="32" height="24" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
          <circle cx="16" cy="20" r="3" fill="#0F172A" />
          <circle cx="48" cy="44" r="3" fill="#0F172A" />
        </svg>
      );
    case 'circle':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="6" y="6" width="52" height="52" rx="10" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="2" />
          <circle cx="32" cy="32" r="15" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
          <line x1="32" y1="32" x2="47" y2="32" stroke="#D97706" strokeWidth="2.5" />
          <circle cx="32" cy="32" r="3" fill="#0F172A" />
        </svg>
      );
    case 'push_pull':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="6" y="6" width="52" height="52" rx="10" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="16" y="34" width="32" height="14" rx="2" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
          <path d="M32 30 V14 M25 20 L32 13 L39 20" stroke="#D97706" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );
    case 'tape_measure':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="6" y="6" width="52" height="52" rx="10" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="14" y="24" width="36" height="16" rx="3" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
          <path d="M22 24 V31 M28 24 V29 M34 24 V31 M40 24 V29" stroke="#92400E" strokeWidth="2" />
          <line x1="14" y1="47" x2="50" y2="47" stroke="#64748B" strokeWidth="2" strokeDasharray="4 3" />
        </svg>
      );
    case 'orbit':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="6" y="6" width="52" height="52" rx="10" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="2" />
          <ellipse cx="32" cy="32" rx="18" ry="8" fill="none" stroke="#0284C7" strokeWidth="2.5" />
          <ellipse cx="32" cy="32" rx="8" ry="18" fill="none" stroke="#DC2626" strokeWidth="2.5" />
          <circle cx="32" cy="32" r="3.5" fill="#0F172A" />
        </svg>
      );
    case 'pan':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="6" y="6" width="52" height="52" rx="10" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="2" />
          <path
            d="M24 34 V21 a2.5 2.5 0 0 1 5 0 V30 V18 a2.5 2.5 0 0 1 5 0 V30 V20 a2.5 2.5 0 0 1 5 0 V32 V25 a2.5 2.5 0 0 1 5 0 V38 c0 6-4 10-10 10 h-4 c-5 0-9-4-11-9 l-3-6 a2.5 2.5 0 0 1 4.5-2.2 Z"
            fill="#FFFFFF"
            stroke="#0F172A"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'zoom':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="6" y="6" width="52" height="52" rx="10" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="2" />
          <circle cx="29" cy="29" r="11" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" />
          <line x1="37" y1="37" x2="47" y2="47" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'text3d':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="6" y="6" width="52" height="52" rx="10" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="2" />
          <path d="M21 44 L31 18 L35 18 L45 44 M25 36 H41" stroke="#0284C7" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M35 18 L39 16 L49 42 L45 44" stroke="#64748B" strokeWidth="2" fill="none" />
        </svg>
      );
    case 'arc':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="6" y="6" width="52" height="52" rx="10" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="2" />
          <path d="M16 44 Q32 14 48 44" fill="none" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
          <circle cx="16" cy="44" r="3.5" fill="#0F172A" />
          <circle cx="48" cy="44" r="3.5" fill="#0F172A" />
          <circle cx="32" cy="29" r="3" fill="#D97706" />
        </svg>
      );
    case 'offset':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="6" y="6" width="52" height="52" rx="10" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="14" y="16" width="36" height="32" rx="4" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
          <rect x="22" y="23" width="20" height="18" rx="2" fill="#FFFFFF" stroke="#D97706" strokeWidth="2" />
        </svg>
      );
  }
}

export function StepIllustration({ type }: { type: LessonStep['illustration'] }) {
  switch (type) {
    case 'template':
      return (
        <svg viewBox="0 0 420 170" className="w-full h-auto rounded-lg border border-slate-200 bg-slate-50" role="img" aria-label="Voorbeeld van het startscherm van SketchUp met Architectural Millimeters">
          <rect x="12" y="12" width="396" height="146" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="12" y="12" width="396" height="28" rx="8" fill="#F1F5F9" />
          <text x="26" y="30" fontSize="11" fontWeight="700" fill="#334155">SketchUp 2026 — Create New Model</text>

          <rect x="26" y="52" width="110" height="86" rx="6" fill="#F8FAFC" stroke="#E2E8F0" />
          <text x="81" y="96" textAnchor="middle" fontSize="10" fill="#94A3B8">Simple</text>
          <text x="81" y="110" textAnchor="middle" fontSize="9" fill="#94A3B8">Meters</text>

          <rect x="150" y="50" width="128" height="90" rx="6" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" />
          <rect x="184" y="64" width="60" height="26" rx="3" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
          <line x1="194" y1="64" x2="194" y2="73" stroke="#0284C7" strokeWidth="1.5" />
          <line x1="204" y1="64" x2="204" y2="70" stroke="#0284C7" strokeWidth="1.5" />
          <line x1="214" y1="64" x2="214" y2="73" stroke="#0284C7" strokeWidth="1.5" />
          <line x1="224" y1="64" x2="224" y2="70" stroke="#0284C7" strokeWidth="1.5" />
          <line x1="234" y1="64" x2="234" y2="73" stroke="#0284C7" strokeWidth="1.5" />
          <text x="214" y="109" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0369A1">Architectural</text>
          <text x="214" y="123" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0369A1">Millimeters</text>

          <rect x="292" y="52" width="102" height="86" rx="6" fill="#F8FAFC" stroke="#E2E8F0" />
          <text x="343" y="96" textAnchor="middle" fontSize="10" fill="#94A3B8">3D Printing</text>
          <text x="343" y="110" textAnchor="middle" fontSize="9" fill="#94A3B8">Inches</text>
        </svg>
      );

    case 'toolbars':
      return (
        <svg viewBox="0 0 420 185" className="w-full h-auto rounded-lg border border-slate-200 bg-slate-50" role="img" aria-label="Menu View naar Toolbars met Large Tool Set en Views aangevinkt">
          {/* SketchUp mock frame */}
          <rect x="12" y="10" width="396" height="165" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          {/* Top menu bar */}
          <rect x="12" y="10" width="396" height="24" rx="8" fill="#F1F5F9" />
          <text x="24" y="26" fontSize="10" fill="#64748B">File   Edit</text>
          <rect x="76" y="13" width="34" height="18" rx="4" fill="#0284C7" />
          <text x="93" y="25" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFFFFF">View</text>
          <text x="120" y="26" fontSize="10" fill="#64748B">Camera   Draw   Tools</text>

          {/* Left Large Tool Set preview */}
          <rect x="20" y="42" width="34" height="122" rx="4" fill="#F8FAFC" stroke="#94A3B8" strokeDasharray="3 2" />
          <rect x="25" y="49" width="10" height="10" rx="2" fill="#BAE6FD" stroke="#0284C7" />
          <rect x="39" y="49" width="10" height="10" rx="2" fill="#E2E8F0" />
          <rect x="25" y="64" width="10" height="10" rx="2" fill="#BAE6FD" stroke="#0284C7" />
          <rect x="39" y="64" width="10" height="10" rx="2" fill="#FDE68A" stroke="#D97706" />
          <rect x="25" y="79" width="10" height="10" rx="2" fill="#E2E8F0" />
          <rect x="39" y="79" width="10" height="10" rx="2" fill="#BAE6FD" stroke="#0284C7" />
          <text x="37" y="156" textAnchor="middle" fontSize="7.5" fontWeight="600" fill="#475569">Links</text>

          {/* Dropdown View -> Toolbars */}
          <rect x="76" y="34" width="108" height="44" rx="4" fill="#FFFFFF" stroke="#CBD5E1" />
          <rect x="79" y="38" width="102" height="18" rx="3" fill="#E0F2FE" />
          <text x="86" y="51" fontSize="10" fontWeight="700" fill="#0369A1">Toolbars...</text>
          <text x="86" y="70" fontSize="9.5" fill="#94A3B8">Scene Tabs</text>

          {/* Toolbars dialog */}
          <rect x="196" y="44" width="198" height="120" rx="6" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.8" />
          <rect x="196" y="44" width="198" height="22" rx="6" fill="#F1F5F9" />
          <text x="206" y="59" fontSize="10" fontWeight="700" fill="#0F172A">Toolbars</text>

          {/* Checkbox 1 */}
          <rect x="208" y="76" width="14" height="14" rx="3" fill="#059669" />
          <path d="M211 83 L214 86 L219 80" stroke="#FFFFFF" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <text x="229" y="87" fontSize="10.5" fontWeight="700" fill="#0F172A">Large Tool Set</text>

          {/* Checkbox 2 */}
          <rect x="208" y="98" width="14" height="14" rx="3" fill="#059669" />
          <path d="M211 105 L214 108 L219 102" stroke="#FFFFFF" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <text x="229" y="109" fontSize="10.5" fontWeight="700" fill="#0F172A">Views</text>

          {/* Unchecked item */}
          <rect x="208" y="120" width="14" height="14" rx="3" fill="#FFFFFF" stroke="#CBD5E1" />
          <text x="229" y="131" fontSize="10" fill="#94A3B8">Warehouse</text>

          {/* Close button */}
          <rect x="328" y="138" width="54" height="20" rx="4" fill="#0284C7" />
          <text x="355" y="151" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFFFFF">Close</text>
        </svg>
      );

    case 'dice_tools':
      return (
        <svg viewBox="0 0 420 130" className="w-full h-auto rounded-lg border border-slate-200 bg-slate-50" role="img" aria-label="Van dobbelsteen naar sleutelhanger">
          <rect x="16" y="18" width="140" height="94" rx="8" fill="#FFFFFF" stroke="#E2E8F0" />
          <g transform="translate(56, 30)">
            <polygon points="30,4 56,16 30,28 4,16" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
            <polygon points="4,16 30,28 30,56 4,44" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
            <polygon points="56,16 30,28 30,56 56,44" fill="#7DD3FC" stroke="#0284C7" strokeWidth="2" />
            <circle cx="30" cy="16" r="2.8" fill="#0F172A" />
            <circle cx="13" cy="30" r="2.3" fill="#0F172A" />
            <circle cx="21" cy="40" r="2.3" fill="#0F172A" />
            <circle cx="43" cy="33" r="2.3" fill="#0F172A" />
          </g>
          <text x="86" y="102" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#334155">Eerder: Dobbelsteen</text>

          <path d="M174 65 H242 M234 57 L244 65 L234 73" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <text x="208" y="51" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#0369A1">Zelfde knoppen</text>

          <rect x="262" y="18" width="142" height="94" rx="8" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.8" />
          <g transform="translate(282, 36)">
            <circle cx="12" cy="22" r="9" fill="none" stroke="#64748B" strokeWidth="2.5" />
            <rect x="20" y="8" width="78" height="28" rx="10" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
            <circle cx="32" cy="22" r="4" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.8" />
            <text x="64" y="26" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0369A1">SAM</text>
          </g>
          <text x="333" y="102" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0369A1">Nu: Sleutelhanger</text>
        </svg>
      );

    case 'base_shape':
      return (
        <svg viewBox="0 0 420 135" className="w-full h-auto rounded-lg border border-slate-200 bg-slate-50" role="img" aria-label="Een platte gesloten vorm tekenen">
          <rect x="18" y="16" width="182" height="102" rx="8" fill="#FFFFFF" stroke="#E2E8F0" />
          <rect x="46" y="34" width="116" height="46" rx="14" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
          <text x="109" y="102" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#059669">Gesloten = gevuld vlak</text>

          <rect x="220" y="16" width="182" height="102" rx="8" fill="#FFFFFF" stroke="#E2E8F0" />
          <path d="M250 38 H366 V78 H250 V52" fill="none" stroke="#DC2626" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="250" cy="45" r="7" fill="none" stroke="#D97706" strokeWidth="1.8" strokeDasharray="2 2" />
          <text x="311" y="102" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#DC2626">Kiertje? Eerst dichtmaken</text>
        </svg>
      );

    case 'thickness':
      return (
        <svg viewBox="0 0 420 140" className="w-full h-auto rounded-lg border border-slate-200 bg-slate-50" role="img" aria-label="Platte vorm omhoog trekken met Push/Pull">
          <rect x="18" y="16" width="170" height="108" rx="8" fill="#FFFFFF" stroke="#E2E8F0" />
          <polygon points="44,84 134,54 164,72 74,102" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
          <text x="103" y="114" textAnchor="middle" fontSize="10" fontWeight="600" fill="#475569">1. Platte vorm</text>

          <path d="M200 70 H232 M224 63 L234 70 L224 77" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <text x="216" y="55" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#B45309">Push/Pull</text>

          <rect x="244" y="16" width="158" height="108" rx="8" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.8" />
          <polygon points="274,64 348,40 374,56 300,80" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
          <polygon points="274,64 300,80 300,96 274,80" fill="#7DD3FC" stroke="#0284C7" strokeWidth="2" />
          <polygon points="300,80 374,56 374,72 300,96" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
          <path d="M324 54 V30 M318 36 L324 29 L330 36" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <text x="323" y="114" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0369A1">2. Stevige 3D-dikte</text>
        </svg>
      );

    case 'own_design':
      return (
        <svg viewBox="0 0 420 140" className="w-full h-auto rounded-lg border border-slate-200 bg-slate-50" role="img" aria-label="Voorbeelden van eigen ontwerpen op een sleutelhanger">
          <rect x="16" y="16" width="120" height="108" rx="8" fill="#FFFFFF" stroke="#E2E8F0" />
          <rect x="30" y="42" width="92" height="36" rx="10" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
          <text x="76" y="65" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0F172A">NOOR</text>
          <text x="76" y="108" textAnchor="middle" fontSize="10" fontWeight="600" fill="#475569">Naam / letters</text>

          <rect x="150" y="16" width="120" height="108" rx="8" fill="#FFFFFF" stroke="#E2E8F0" />
          <rect x="164" y="42" width="92" height="36" rx="10" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
          <polygon points="210,48 214,57 224,57 216,63 219,72 210,67 201,72 204,63 196,57 206,57" fill="#FDE68A" stroke="#D97706" strokeWidth="1.5" />
          <text x="210" y="108" textAnchor="middle" fontSize="10" fontWeight="600" fill="#475569">Symbool</text>

          <rect x="284" y="16" width="120" height="108" rx="8" fill="#FFFFFF" stroke="#E2E8F0" />
          <path d="M312 62 L344 38 L376 62 V84 H312 Z" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" strokeLinejoin="round" />
          <rect x="336" y="64" width="16" height="20" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
          <text x="344" y="108" textAnchor="middle" fontSize="10" fontWeight="600" fill="#475569">Eigen vorm</text>
        </svg>
      );

    case 'ring_hole':
      return (
        <svg viewBox="0 0 420 140" className="w-full h-auto rounded-lg border border-slate-200 bg-slate-50" role="img" aria-label="Gaatje helemaal doorduwen en niet te dicht op de rand">
          <rect x="18" y="16" width="182" height="108" rx="8" fill="#FFFFFF" stroke="#E2E8F0" />
          <rect x="44" y="42" width="130" height="38" rx="12" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
          <circle cx="64" cy="61" r="8" fill="#FFFFFF" stroke="#059669" strokeWidth="2.5" />
          <path d="M64 36 V50 M59 45 L64 51 L69 45" stroke="#059669" strokeWidth="2" strokeLinecap="round" fill="none" />
          <text x="109" y="108" textAnchor="middle" fontSize="10" fontWeight="700" fill="#059669">Ruim van de rand & open</text>

          <rect x="220" y="16" width="182" height="108" rx="8" fill="#FFFFFF" stroke="#E2E8F0" />
          <rect x="246" y="42" width="130" height="38" rx="12" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
          <circle cx="251" cy="61" r="7" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
          <text x="311" y="108" textAnchor="middle" fontSize="10" fontWeight="700" fill="#DC2626">Te dicht op rand = breekt!</text>
        </svg>
      );

    case 'printer_color':
      return (
        <svg viewBox="0 0 420 130" className="w-full h-auto rounded-lg border border-slate-200 bg-slate-50" role="img" aria-label="Kijk bij de 3D-printer naar de rollen filament">
          <rect x="18" y="14" width="384" height="102" rx="8" fill="#FFFFFF" stroke="#E2E8F0" />
          {/* 3D printer outline */}
          <rect x="52" y="26" width="84" height="74" rx="4" fill="#F8FAFC" stroke="#475569" strokeWidth="2" />
          <line x1="62" y1="42" x2="126" y2="42" stroke="#64748B" strokeWidth="2" />
          <rect x="86" y="42" width="16" height="14" rx="2" fill="#0284C7" />
          <line x1="64" y1="84" x2="124" y2="84" stroke="#0F172A" strokeWidth="2.5" />
          <text x="94" y="108" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#475569">3D-printer</text>

          {/* Filament spools (neutral / question mark so no fixed color list is suggested) */}
          <g transform="translate(178, 32)">
            <circle cx="24" cy="28" r="20" fill="#F1F5F9" stroke="#64748B" strokeWidth="2" />
            <circle cx="24" cy="28" r="7" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.5" />
            <circle cx="78" cy="28" r="20" fill="#E2E8F0" stroke="#64748B" strokeWidth="2" />
            <circle cx="78" cy="28" r="7" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.5" />
            <circle cx="132" cy="28" r="20" fill="#F1F5F9" stroke="#64748B" strokeWidth="2" />
            <circle cx="132" cy="28" r="7" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.5" />
            <text x="24" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">?</text>
            <text x="78" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">?</text>
            <text x="132" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">?</text>
            <text x="78" y="66" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0369A1">Kijk in het lokaal welke kleuren er liggen</text>
          </g>
        </svg>
      );

    case 'save_file':
      return (
        <svg viewBox="0 0 420 124" className="w-full h-auto rounded-lg border border-slate-200 bg-slate-50" role="img" aria-label="Bestandsnaam voorbeeld sleutelhanger_sam_blauw.skp">
          <rect x="18" y="14" width="384" height="96" rx="8" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="210" y="38" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#64748B">File → Save As... · Naam van jouw bestand:</text>
          <rect x="40" y="50" width="340" height="38" rx="6" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.8" />
          <text x="210" y="74" textAnchor="middle" fontSize="14" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#0369A1">
            sleutelhanger_sam_blauw.skp
          </text>
        </svg>
      );

    case 'final_check':
      return (
        <svg viewBox="0 0 420 116" className="w-full h-auto rounded-lg border border-slate-200 bg-slate-50" role="img" aria-label="Eindcontrole sleutelhanger voor de 3D-printer">
          <rect x="18" y="12" width="384" height="92" rx="8" fill="#FFFFFF" stroke="#E2E8F0" />
          <circle cx="88" cy="58" r="24" fill="#ECFDF5" stroke="#059669" strokeWidth="2.5" />
          <path d="M77 58 L85 66 L101 49" stroke="#059669" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <text x="136" y="48" fontSize="13" fontWeight="700" fill="#0F172A">Klaar voor de 3D-printer?</text>
          <text x="136" y="68" fontSize="10.5" fill="#475569">Vink alle 5 punten af en laat het aan je docent zien.</text>
        </svg>
      );
  }
}

export function ShapeGuideIllustration({ shapeId }: { shapeId: ShapeGuide['id'] }) {
  switch (shapeId) {
    case 'rechthoek':
      return (
        <svg viewBox="0 0 380 110" className="w-full h-auto rounded-lg border border-slate-200 bg-white" role="img" aria-label="Rechthoek tekenen met twee klikken">
          <rect x="44" y="24" width="136" height="62" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
          <circle cx="44" cy="24" r="5" fill="#059669" />
          <text x="34" y="18" fontSize="10" fontWeight="700" fill="#059669">1e klik</text>
          <path d="M52 32 L170 78" stroke="#0369A1" strokeWidth="1.5" strokeDasharray="4 3" />
          <circle cx="180" cy="86" r="5" fill="#D97706" />
          <text x="188" y="92" fontSize="10" fontWeight="700" fill="#B45309">2e klik</text>
          <text x="275" y="48" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">Rectangle (R)</text>
          <text x="275" y="66" textAnchor="middle" fontSize="9.5" fill="#64748B">Klik → sleep → klik</text>
        </svg>
      );

    case 'ronde_hoeken':
      return (
        <svg viewBox="0 0 380 116" className="w-full h-auto rounded-lg border border-slate-200 bg-white" role="img" aria-label="Ronde hoeken maken met 2 Point Arc en Eraser">
          {/* Step 1: square with arcs */}
          <rect x="20" y="22" width="96" height="58" fill="#E0F2FE" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="3 2" />
          <path d="M20 36 Q20 22 34 22 H102 Q116 22 116 36 V66 Q116 80 102 80 H34 Q20 80 20 66 Z" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.2" />
          <circle cx="34" cy="22" r="3" fill="#D97706" />
          <circle cx="20" cy="36" r="3" fill="#D97706" />
          <text x="68" y="100" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#334155">1. Boogjes tekenen</text>

          <path d="M132 52 H158 M152 46 L160 52 L152 58" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" fill="none" />

          {/* Step 2: erase corners */}
          <rect x="174" y="22" width="96" height="58" rx="14" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
          <line x1="170" y1="22" x2="184" y2="22" stroke="#DC2626" strokeWidth="2" strokeDasharray="2 2" />
          <line x1="174" y1="18" x2="174" y2="32" stroke="#DC2626" strokeWidth="2" strokeDasharray="2 2" />
          <text x="222" y="100" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#059669">2. Hoekjes weggummen</text>

          <text x="326" y="48" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0F172A">Arc (A)</text>
          <text x="326" y="64" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#BE123C">+ Eraser (E)</text>
        </svg>
      );

    case 'cirkel':
      return (
        <svg viewBox="0 0 380 110" className="w-full h-auto rounded-lg border border-slate-200 bg-white" role="img" aria-label="Cirkel tekenen vanuit het midden">
          <circle cx="105" cy="55" r="36" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
          <line x1="105" y1="55" x2="141" y2="55" stroke="#D97706" strokeWidth="2.2" />
          <circle cx="105" cy="55" r="4.5" fill="#059669" />
          <circle cx="141" cy="55" r="4.5" fill="#D97706" />
          <text x="86" y="45" fontSize="9.5" fontWeight="700" fill="#059669">1. Midden</text>
          <text x="148" y="59" fontSize="9.5" fontWeight="700" fill="#B45309">2. Rand</text>
          <text x="275" y="48" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">Circle (C)</text>
          <text x="275" y="66" textAnchor="middle" fontSize="9.5" fill="#64748B">Klik midden → sleep → klik</text>
        </svg>
      );

    case 'eigen_figuur':
      return (
        <svg viewBox="0 0 380 120" className="w-full h-auto rounded-lg border border-slate-200 bg-white" role="img" aria-label="Voorbeelden van eigen vormen tekenen met rechte lijnen: ster, hart of schild">
          {/* Star example */}
          <polygon
            points="58,20 67,42 90,42 71,56 78,78 58,64 38,78 45,56 26,42 49,42"
            fill="#BAE6FD"
            stroke="#0284C7"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="58" cy="20" r="4" fill="#059669" />
          <text x="58" y="98" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#334155">Ster (Line)</text>

          {/* Geometric heart example */}
          <polygon
            points="154,80 122,46 128,28 144,24 154,36 164,24 180,28 186,46"
            fill="#FECDD3"
            stroke="#E11D48"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="154" cy="80" r="4" fill="#059669" />
          <text x="154" y="98" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#334155">Hart (rechte lijnen)</text>

          {/* Shield example */}
          <polygon
            points="226,24 278,24 278,56 252,82 226,56"
            fill="#BAE6FD"
            stroke="#0284C7"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="226" cy="24" r="4" fill="#059669" />
          <text x="252" y="98" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#334155">Schild (Line)</text>

          {/* Green endpoint note */}
          <circle cx="312" cy="46" r="5" fill="#059669" />
          <text x="322" y="45" fontSize="9.5" fontWeight="700" fill="#059669">Eindig op</text>
          <text x="322" y="57" fontSize="9.5" fontWeight="700" fill="#059669">groene punt!</text>
        </svg>
      );
  }
}

export function TopDesignIllustration({ guideId }: { guideId: TopDesignGuide['id'] }) {
  switch (guideId) {
    case 'letters':
      return (
        <svg viewBox="0 0 380 104" className="w-full h-auto rounded-lg border border-slate-200 bg-white" role="img" aria-label="3D Text plaatsen op je sleutelhanger">
          <rect x="44" y="24" width="160" height="56" rx="14" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.2" />
          <circle cx="64" cy="52" r="7" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
          <text x="132" y="60" textAnchor="middle" fontSize="22" fontWeight="700" fill="#0F172A">SAM</text>
          <text x="292" y="45" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">3D Text (knop A)</text>
          <text x="292" y="63" textAnchor="middle" fontSize="9.5" fill="#64748B">Typ je naam → Place → klik</text>
        </svg>
      );

    case 'symbool':
      return (
        <svg viewBox="0 0 380 104" className="w-full h-auto rounded-lg border border-slate-200 bg-white" role="img" aria-label="Symbool tekenen op het bovenvlak en omhoog trekken met Push/Pull">
          <rect x="44" y="24" width="160" height="56" rx="14" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.2" />
          <circle cx="64" cy="52" r="7" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
          <polygon points="134,32 139,45 153,45 142,53 146,66 134,58 122,66 126,53 115,45 129,45" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
          <path d="M134 26 V12 M129 17 L134 11 L139 17" stroke="#D97706" strokeWidth="2" strokeLinecap="round" fill="none" />
          <text x="292" y="45" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">Teken + Push/Pull</text>
          <text x="292" y="63" textAnchor="middle" fontSize="9.5" fill="#64748B">Klein stukje omhoog of omlaag</text>
        </svg>
      );

    case 'randje':
      return (
        <svg viewBox="0 0 380 104" className="w-full h-auto rounded-lg border border-slate-200 bg-white" role="img" aria-label="Mooi randje maken met Offset">
          <rect x="44" y="22" width="160" height="60" rx="14" fill="#7DD3FC" stroke="#0284C7" strokeWidth="2.2" />
          <rect x="54" y="30" width="140" height="44" rx="9" fill="#E0F2FE" stroke="#D97706" strokeWidth="2" />
          <circle cx="70" cy="52" r="6" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
          <text x="292" y="45" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">Offset (F)</text>
          <text x="292" y="63" textAnchor="middle" fontSize="9.5" fill="#64748B">Maakt een net randje binnenin</text>
        </svg>
      );
  }
}

