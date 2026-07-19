/* @ds-bundle: {"format":4,"namespace":"RinseNRepeatDesignSystem_9f80bd","components":[{"name":"ProjectCard","sourcePath":"components/content/ProjectCard.jsx"},{"name":"ReviewCard","sourcePath":"components/content/ReviewCard.jsx"},{"name":"ServiceCard","sourcePath":"components/content/ServiceCard.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"SectionLabel","sourcePath":"components/core/SectionLabel.jsx"},{"name":"Button","sourcePath":"components/forms/Button.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Textarea","sourcePath":"components/forms/Textarea.jsx"}],"sourceHashes":{"components/content/ProjectCard.jsx":"9e5799935c82","components/content/ReviewCard.jsx":"df60f1df5949","components/content/ServiceCard.jsx":"216df6f9e9e9","components/core/Badge.jsx":"72cceeea167e","components/core/Card.jsx":"557e34004bb3","components/core/Icon.jsx":"cb93d4f1bf4a","components/core/SectionLabel.jsx":"87ac38c21b79","components/forms/Button.jsx":"a56510b38a0c","components/forms/Input.jsx":"b2d353fc6e1e","components/forms/Select.jsx":"d77bfdc790c5","components/forms/Textarea.jsx":"40fbaf8bf66e","ui_kits/website/App.jsx":"ef28defd0e27","ui_kits/website/BookingScreen.jsx":"d82c240f6421","ui_kits/website/Chrome.jsx":"1afa924073e0","ui_kits/website/HomeScreen.jsx":"746043db45a9","ui_kits/website/ProjectsScreen.jsx":"c63a61661ef9","ui_kits/website/ReviewsScreen.jsx":"aed453cd5018","ui_kits/website/ServicesScreen.jsx":"04a5aef43bc3","ui_kits/website/data.js":"a70f38f494c7"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.RinseNRepeatDesignSystem_9f80bd = window.RinseNRepeatDesignSystem_9f80bd || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const VARIANTS = {
  orange: {
    background: 'var(--orange-500)',
    color: '#fff'
  },
  dark: {
    background: 'var(--charcoal-700)',
    color: '#fff'
  },
  soft: {
    background: 'var(--orange-050)',
    color: 'var(--orange-700)'
  },
  outline: {
    background: 'transparent',
    color: 'var(--orange-500)',
    border: '1.5px solid var(--orange-500)'
  },
  success: {
    background: 'var(--success-050)',
    color: 'var(--success-500)'
  }
};
function Badge({
  children,
  variant = 'dark',
  dot = false,
  uppercase = true,
  size = 'md',
  style,
  ...rest
}) {
  const v = VARIANTS[variant] || VARIANTS.dark;
  const pad = size === 'sm' ? '4px 11px' : '6px 15px';
  const fs = size === 'sm' ? 11 : 12.5;
  const dotColor = variant === 'dark' ? 'var(--orange-500)' : variant === 'orange' ? '#fff' : 'currentColor';
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      padding: pad,
      fontFamily: 'var(--font-body)',
      fontSize: fs,
      fontWeight: 700,
      letterSpacing: uppercase ? '.08em' : '.01em',
      textTransform: uppercase ? 'uppercase' : 'none',
      lineHeight: 1,
      borderRadius: 'var(--radius-pill)',
      whiteSpace: 'nowrap',
      ...v,
      ...style
    }
  }, rest), dot ? /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: '50%',
      background: dotColor,
      flex: '0 0 auto'
    }
  }) : null, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/content/ProjectCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Photo tile for the work gallery: real project image, a category tag pinned
   top-right, and a caption below (matches the Recent Projects layout). */
function ProjectCard({
  image,
  category = 'Residential',
  caption,
  height = 300,
  onClick,
  style,
  ...rest
}) {
  const [h, setH] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", _extends({
    onClick: onClick,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      cursor: onClick ? 'pointer' : 'default',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      height,
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden',
      backgroundImage: image ? `url(${image})` : 'none',
      backgroundColor: 'var(--charcoal-700)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      transition: 'var(--t-all)',
      boxShadow: h ? 'var(--shadow-hover)' : 'var(--shadow-sm)',
      transform: h ? 'var(--lift-hover)' : 'none'
    }
  }, category ? /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 0,
      right: 0
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    variant: "orange",
    dot: true,
    style: {
      borderTopRightRadius: 'var(--radius-lg)',
      borderBottomRightRadius: 0,
      borderTopLeftRadius: 0,
      borderBottomLeftRadius: 'var(--radius-lg)',
      padding: '9px 18px'
    }
  }, category)) : null), caption ? /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '16px 2px 0',
      fontFamily: 'var(--font-body)',
      fontWeight: 600,
      fontSize: 17,
      color: 'var(--text-on-light, #141416)',
      textAlign: 'center'
    }
  }, caption) : null);
}
Object.assign(__ds_scope, { ProjectCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/ProjectCard.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const TONES = {
  light: {
    background: 'var(--white)',
    color: 'var(--black-900)',
    boxShadow: 'var(--shadow-md)',
    border: 'none'
  },
  dark: {
    background: 'var(--charcoal-700)',
    color: '#fff',
    boxShadow: 'none',
    border: 'none'
  },
  outline: {
    background: 'transparent',
    color: 'inherit',
    boxShadow: 'none',
    border: '1.5px solid var(--border-on-light)'
  },
  paper: {
    background: 'var(--paper-soft)',
    color: 'var(--black-900)',
    boxShadow: 'var(--shadow-sm)',
    border: 'none'
  }
};
const PADS = {
  sm: 18,
  md: 26,
  lg: 34
};
function Card({
  children,
  tone = 'light',
  padding = 'md',
  radius = 'xl',
  hover = false,
  style,
  onClick,
  ...rest
}) {
  const [h, setH] = React.useState(false);
  const t = TONES[tone] || TONES.light;
  const pad = typeof padding === 'number' ? padding : PADS[padding] || PADS.md;
  const rad = radius === 'lg' ? 'var(--radius-lg)' : radius === 'md' ? 'var(--radius-md)' : radius === '2xl' ? 'var(--radius-2xl)' : 'var(--radius-xl)';
  return /*#__PURE__*/React.createElement("div", _extends({
    onClick: onClick,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      borderRadius: rad,
      padding: pad,
      boxSizing: 'border-box',
      transition: 'var(--t-all)',
      cursor: onClick ? 'pointer' : 'default',
      ...t,
      ...(hover && h ? {
        transform: 'var(--lift-hover)',
        boxShadow: 'var(--shadow-hover)'
      } : null),
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Renders a Lucide icon as inline SVG, built from the global `lucide` UMD
   data so it survives React re-renders (no data-lucide DOM swapping).
   Load lucide once on the page: <script src="https://unpkg.com/lucide@0.469.0/dist/umd/lucide.min.js"></script> */

function toPascal(name) {
  return String(name).split(/[-_ ]/).filter(Boolean).map(p => p[0].toUpperCase() + p.slice(1)).join('');
}
function lookupNode(name) {
  const L = typeof window !== 'undefined' ? window.lucide : null;
  if (!L) return null;
  const P = toPascal(name);
  return L.icons && (L.icons[P] || L.icons[name]) || L[P] || null;
}
function buildSvg(node, size, strokeWidth) {
  const children = Array.isArray(node) && Array.isArray(node[2]) ? node[2] : [];
  const kids = children.map(([tag, attrs]) => {
    const a = Object.entries(attrs || {}).map(([k, v]) => `${k}="${v}"`).join(' ');
    return `<${tag} ${a}/>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">${kids}</svg>`;
}
function Icon({
  name,
  size = 20,
  strokeWidth = 2,
  color,
  style,
  ...rest
}) {
  const [, force] = React.useState(0);
  const node = lookupNode(name);
  React.useEffect(() => {
    if (node) return;
    let tries = 0;
    const id = setInterval(() => {
      tries += 1;
      if (lookupNode(name) || tries > 20) {
        clearInterval(id);
        force(n => n + 1);
      }
    }, 100);
    return () => clearInterval(id);
  }, [name, node]);
  const wrap = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: size,
    height: size,
    color: color || 'currentColor',
    flex: '0 0 auto',
    ...style
  };
  if (!node) return /*#__PURE__*/React.createElement("span", _extends({
    style: wrap
  }, rest));
  return /*#__PURE__*/React.createElement("span", _extends({
    style: wrap,
    dangerouslySetInnerHTML: {
      __html: buildSvg(node, size, strokeWidth)
    }
  }, rest));
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/content/ReviewCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Customer testimonial: gold star rating, quote, and attribution. Supports the
   "more reviews" business goal; use on light or dark surfaces. */
function ReviewCard({
  rating = 5,
  quote,
  name,
  meta,
  source,
  tone = 'light',
  style,
  ...rest
}) {
  const dark = tone === 'dark';
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      padding: 26,
      borderRadius: 'var(--radius-lg)',
      background: dark ? 'var(--charcoal-700)' : 'var(--white)',
      color: dark ? '#fff' : 'var(--black-900)',
      boxShadow: dark ? 'none' : 'var(--shadow-sm)',
      border: dark ? '1px solid var(--border-on-dark)' : '1px solid var(--gray-100)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      gap: 3,
      color: 'var(--star-gold)'
    }
  }, Array.from({
    length: 5
  }).map((_, i) => /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    key: i,
    name: "star",
    size: 18,
    strokeWidth: 0,
    style: {
      color: i < rating ? 'var(--star-gold)' : dark ? 'rgba(255,255,255,.2)' : 'var(--gray-200)'
    }
  }))), source ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: 600,
      color: dark ? 'rgba(255,255,255,.5)' : 'var(--gray-500)'
    }
  }, source) : null), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 16,
      lineHeight: 1.6,
      color: dark ? 'rgba(255,255,255,.85)' : 'var(--gray-700)'
    }
  }, "\"", quote, "\""), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      marginTop: 2
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 40,
      height: 40,
      borderRadius: '50%',
      background: 'var(--orange-500)',
      color: '#fff',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'var(--font-display)',
      fontWeight: 800,
      fontSize: 16,
      flex: '0 0 auto'
    }
  }, name ? name.trim()[0].toUpperCase() : '★'), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      fontSize: 15
    }
  }, name), meta ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: dark ? 'rgba(255,255,255,.55)' : 'var(--gray-500)'
    }
  }, meta) : null)));
}
Object.assign(__ds_scope, { ReviewCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/ReviewCard.jsx", error: String((e && e.message) || e) }); }

// components/content/ServiceCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Icon + title + blurb tile, mirroring the service line-up on the brand card
   (Window Washing, Pressure Washing, Gutter Cleaning, Soft Washing). */
function ServiceCard({
  icon = 'droplets',
  title,
  description,
  tone = 'dark',
  onClick,
  style,
  ...rest
}) {
  const [h, setH] = React.useState(false);
  const dark = tone === 'dark';
  return /*#__PURE__*/React.createElement("div", _extends({
    onClick: onClick,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
      padding: 26,
      borderRadius: 'var(--radius-xl)',
      background: dark ? 'var(--charcoal-700)' : 'var(--white)',
      color: dark ? '#fff' : 'var(--black-900)',
      boxShadow: dark ? 'none' : 'var(--shadow-sm)',
      border: dark ? '1px solid var(--border-on-dark)' : '1px solid var(--gray-100)',
      cursor: onClick ? 'pointer' : 'default',
      transition: 'var(--t-all)',
      transform: h ? 'var(--lift-hover)' : 'none',
      ...(h ? {
        boxShadow: dark ? 'var(--shadow-md)' : 'var(--shadow-hover)',
        borderColor: 'var(--orange-500)'
      } : null),
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 54,
      height: 54,
      borderRadius: 'var(--radius-md)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: dark ? 'rgba(242,106,33,.14)' : 'var(--orange-050)',
      color: 'var(--orange-500)',
      flex: '0 0 auto'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 28,
    strokeWidth: 2
  })), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 800,
      fontSize: 20,
      margin: '4px 0 0',
      letterSpacing: '-.01em',
      textTransform: 'uppercase'
    }
  }, title), description ? /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 14.5,
      lineHeight: 1.55,
      color: dark ? 'rgba(255,255,255,.68)' : 'var(--gray-600)'
    }
  }, description) : null);
}
Object.assign(__ds_scope, { ServiceCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/ServiceCard.jsx", error: String((e && e.message) || e) }); }

// components/core/SectionLabel.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Section header: eyebrow pill + heading with an optional peach highlight on
   one word (the "Recent projects" marker treatment). */
function SectionLabel({
  eyebrow,
  eyebrowVariant = 'dark',
  title,
  highlight,
  tone = 'light',
  align = 'left',
  action,
  style,
  ...rest
}) {
  const titleColor = tone === 'dark' ? 'var(--white)' : 'var(--black-900)';
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      gap: 24,
      flexWrap: 'wrap',
      textAlign: align,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", null, eyebrow ? /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    variant: eyebrowVariant,
    dot: true,
    style: {
      marginBottom: 18
    }
  }, eyebrow) : null, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 800,
      fontSize: 'var(--fs-h2)',
      lineHeight: 'var(--lh-heading)',
      letterSpacing: 'var(--ls-heading)',
      color: titleColor,
      margin: 0
    }
  }, title, highlight ? /*#__PURE__*/React.createElement(React.Fragment, null, ' ', /*#__PURE__*/React.createElement("span", {
    style: {
      background: 'var(--orange-100)',
      color: titleColor,
      boxDecorationBreak: 'clone',
      WebkitBoxDecorationBreak: 'clone',
      padding: '0 .12em',
      borderRadius: '3px'
    }
  }, highlight)) : null)), action ? /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '0 0 auto'
    }
  }, action) : null);
}
Object.assign(__ds_scope, { SectionLabel });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/SectionLabel.jsx", error: String((e && e.message) || e) }); }

// components/forms/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const SIZES = {
  sm: {
    padding: '9px 18px',
    fontSize: 14,
    gap: 7,
    icon: 16
  },
  md: {
    padding: '13px 26px',
    fontSize: 15,
    gap: 9,
    icon: 18
  },
  lg: {
    padding: '17px 34px',
    fontSize: 17,
    gap: 10,
    icon: 20
  }
};
const VARIANTS = {
  primary: {
    base: {
      background: 'var(--orange-500)',
      color: '#fff',
      border: '2px solid transparent',
      boxShadow: 'var(--shadow-orange)'
    },
    hover: {
      background: 'var(--orange-600)'
    },
    active: {
      background: 'var(--orange-700)'
    }
  },
  dark: {
    base: {
      background: 'var(--charcoal-700)',
      color: '#fff',
      border: '2px solid transparent'
    },
    hover: {
      background: 'var(--charcoal-600)'
    },
    active: {
      background: 'var(--black-900)'
    }
  },
  outline: {
    base: {
      background: 'transparent',
      color: 'currentColor',
      border: '2px solid var(--border-on-dark-strong)'
    },
    hover: {
      borderColor: 'var(--orange-500)',
      color: 'var(--orange-500)'
    },
    active: {
      borderColor: 'var(--orange-600)'
    }
  },
  'outline-accent': {
    base: {
      background: 'transparent',
      color: 'var(--orange-500)',
      border: '2px solid var(--orange-500)'
    },
    hover: {
      background: 'var(--orange-500)',
      color: '#fff'
    },
    active: {
      background: 'var(--orange-600)',
      borderColor: 'var(--orange-600)'
    }
  },
  ghost: {
    base: {
      background: 'transparent',
      color: 'currentColor',
      border: '2px solid transparent'
    },
    hover: {
      background: 'rgba(255,255,255,.08)'
    },
    active: {
      background: 'rgba(255,255,255,.14)'
    }
  }
};
function Button({
  children,
  variant = 'primary',
  size = 'md',
  iconLeft,
  iconRight,
  fullWidth = false,
  disabled = false,
  type = 'button',
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const [press, setPress] = React.useState(false);
  const s = SIZES[size] || SIZES.md;
  const v = VARIANTS[variant] || VARIANTS.primary;
  const composed = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: s.gap,
    width: fullWidth ? '100%' : 'auto',
    padding: s.padding,
    fontFamily: 'var(--font-body)',
    fontSize: s.fontSize,
    fontWeight: 700,
    lineHeight: 1,
    letterSpacing: '.01em',
    borderRadius: 'var(--radius-pill)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.45 : 1,
    transition: 'var(--t-all)',
    transform: !disabled && press ? 'scale(.97)' : !disabled && hover ? 'var(--lift-hover)' : 'none',
    whiteSpace: 'nowrap',
    ...v.base,
    ...(!disabled && hover ? v.hover : null),
    ...(!disabled && press ? v.active : null),
    ...style
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: disabled,
    onClick: onClick,
    style: composed,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setPress(false);
    },
    onMouseDown: () => setPress(true),
    onMouseUp: () => setPress(false)
  }, rest), iconLeft ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      width: s.icon,
      height: s.icon
    }
  }, iconLeft) : null, children, iconRight ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      width: s.icon,
      height: s.icon
    }
  }, iconRight) : null);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Button.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const TONES = {
  light: {
    label: 'var(--gray-700)',
    field: {
      background: '#fff',
      color: 'var(--black-900)',
      border: '1.5px solid var(--gray-200)'
    },
    placeholder: 'var(--gray-400)'
  },
  dark: {
    label: 'rgba(255,255,255,.75)',
    field: {
      background: 'var(--charcoal-700)',
      color: '#fff',
      border: '1.5px solid var(--border-on-dark)'
    },
    placeholder: 'rgba(255,255,255,.4)'
  }
};
function Input({
  label,
  hint,
  error,
  tone = 'light',
  type = 'text',
  id,
  icon,
  style,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const t = TONES[tone] || TONES.light;
  const fid = id || (label ? 'in-' + label.replace(/\s+/g, '-').toLowerCase() : undefined);
  const fieldStyle = {
    width: '100%',
    boxSizing: 'border-box',
    padding: icon ? '13px 14px 13px 42px' : '13px 16px',
    fontFamily: 'var(--font-body)',
    fontSize: 15,
    borderRadius: 'var(--radius-md)',
    outline: 'none',
    transition: 'var(--t-colors), box-shadow var(--dur-base) var(--ease-out)',
    ...t.field,
    ...(error ? {
      borderColor: 'var(--danger-500)'
    } : focus ? {
      borderColor: 'var(--orange-500)',
      boxShadow: '0 0 0 3px var(--focus-ring)'
    } : null)
  };
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: fid,
    style: {
      display: 'block',
      ...style
    }
  }, label ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      marginBottom: 7,
      fontSize: 13,
      fontWeight: 600,
      color: t.label
    }
  }, label) : null, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      display: 'block'
    }
  }, icon ? /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: 14,
      top: '50%',
      transform: 'translateY(-50%)',
      width: 18,
      height: 18,
      display: 'inline-flex',
      color: 'var(--gray-500)',
      pointerEvents: 'none'
    }
  }, icon) : null, /*#__PURE__*/React.createElement("input", _extends({
    id: fid,
    type: type,
    style: fieldStyle,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false)
  }, rest))), error ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      marginTop: 6,
      fontSize: 12.5,
      color: 'var(--danger-500)'
    }
  }, error) : hint ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      marginTop: 6,
      fontSize: 12.5,
      color: tone === 'dark' ? 'rgba(255,255,255,.5)' : 'var(--gray-500)'
    }
  }, hint) : null);
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const TONES = {
  light: {
    label: 'var(--gray-700)',
    field: {
      background: '#fff',
      color: 'var(--black-900)',
      border: '1.5px solid var(--gray-200)'
    }
  },
  dark: {
    label: 'rgba(255,255,255,.75)',
    field: {
      background: 'var(--charcoal-700)',
      color: '#fff',
      border: '1.5px solid var(--border-on-dark)'
    }
  }
};
function Select({
  label,
  hint,
  error,
  tone = 'light',
  id,
  children,
  options,
  placeholder,
  style,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const t = TONES[tone] || TONES.light;
  const fid = id || (label ? 'sel-' + label.replace(/\s+/g, '-').toLowerCase() : undefined);
  const fieldStyle = {
    width: '100%',
    boxSizing: 'border-box',
    padding: '13px 40px 13px 16px',
    fontFamily: 'var(--font-body)',
    fontSize: 15,
    borderRadius: 'var(--radius-md)',
    outline: 'none',
    appearance: 'none',
    cursor: 'pointer',
    transition: 'var(--t-colors), box-shadow var(--dur-base) var(--ease-out)',
    ...t.field,
    ...(error ? {
      borderColor: 'var(--danger-500)'
    } : focus ? {
      borderColor: 'var(--orange-500)',
      boxShadow: '0 0 0 3px var(--focus-ring)'
    } : null)
  };
  const caret = tone === 'dark' ? '%23ffffff' : '%236B6B72';
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: fid,
    style: {
      display: 'block',
      ...style
    }
  }, label ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      marginBottom: 7,
      fontSize: 13,
      fontWeight: 600,
      color: t.label
    }
  }, label) : null, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      display: 'block'
    }
  }, /*#__PURE__*/React.createElement("select", _extends({
    id: fid,
    style: {
      ...fieldStyle,
      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='${caret}' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")`,
      backgroundRepeat: 'no-repeat',
      backgroundPosition: 'right 15px center'
    },
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false)
  }, rest), placeholder ? /*#__PURE__*/React.createElement("option", {
    value: "",
    disabled: true
  }, placeholder) : null, options ? options.map(o => {
    const val = typeof o === 'string' ? o : o.value;
    const lbl = typeof o === 'string' ? o : o.label;
    return /*#__PURE__*/React.createElement("option", {
      key: val,
      value: val
    }, lbl);
  }) : children)), error ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      marginTop: 6,
      fontSize: 12.5,
      color: 'var(--danger-500)'
    }
  }, error) : hint ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      marginTop: 6,
      fontSize: 12.5,
      color: tone === 'dark' ? 'rgba(255,255,255,.5)' : 'var(--gray-500)'
    }
  }, hint) : null);
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Textarea.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const TONES = {
  light: {
    label: 'var(--gray-700)',
    field: {
      background: '#fff',
      color: 'var(--black-900)',
      border: '1.5px solid var(--gray-200)'
    }
  },
  dark: {
    label: 'rgba(255,255,255,.75)',
    field: {
      background: 'var(--charcoal-700)',
      color: '#fff',
      border: '1.5px solid var(--border-on-dark)'
    }
  }
};
function Textarea({
  label,
  hint,
  error,
  tone = 'light',
  id,
  rows = 4,
  style,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const t = TONES[tone] || TONES.light;
  const fid = id || (label ? 'ta-' + label.replace(/\s+/g, '-').toLowerCase() : undefined);
  const fieldStyle = {
    width: '100%',
    boxSizing: 'border-box',
    padding: '13px 16px',
    fontFamily: 'var(--font-body)',
    fontSize: 15,
    lineHeight: 1.55,
    borderRadius: 'var(--radius-md)',
    outline: 'none',
    resize: 'vertical',
    transition: 'var(--t-colors), box-shadow var(--dur-base) var(--ease-out)',
    ...t.field,
    ...(error ? {
      borderColor: 'var(--danger-500)'
    } : focus ? {
      borderColor: 'var(--orange-500)',
      boxShadow: '0 0 0 3px var(--focus-ring)'
    } : null)
  };
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: fid,
    style: {
      display: 'block',
      ...style
    }
  }, label ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      marginBottom: 7,
      fontSize: 13,
      fontWeight: 600,
      color: t.label
    }
  }, label) : null, /*#__PURE__*/React.createElement("textarea", _extends({
    id: fid,
    rows: rows,
    style: fieldStyle,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false)
  }, rest)), error ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      marginTop: 6,
      fontSize: 12.5,
      color: 'var(--danger-500)'
    }
  }, error) : hint ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      marginTop: 6,
      fontSize: 12.5,
      color: tone === 'dark' ? 'rgba(255,255,255,.5)' : 'var(--gray-500)'
    }
  }, hint) : null);
}
Object.assign(__ds_scope, { Textarea });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Textarea.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/App.jsx
try { (() => {
function App() {
  const [screen, setScreen] = React.useState('Home');
  const go = s => {
    const t = s === 'Contact' ? 'Book' : s;
    setScreen(t);
    window.scrollTo({
      top: 0
    });
  };
  const current = screen === 'Book' ? 'Contact' : screen;
  let View = window.RNRHome;
  if (screen === 'Services') View = window.RNRServices;else if (screen === 'Projects') View = window.RNRProjects;else if (screen === 'Reviews') View = window.RNRReviews;else if (screen === 'Book') View = window.RNRBooking;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)',
      background: 'var(--paper)',
      minHeight: '100vh'
    }
  }, window.RNRNav({
    current,
    go
  }), /*#__PURE__*/React.createElement(View, {
    go: go
  }), window.RNRFooter({
    go
  }));
}
/* createRoot call removed: the site's own app.jsx owns the root render; this
   premature render fired before the screen globals were defined. */
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/App.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/BookingScreen.jsx
try { (() => {
const {
  Button,
  Icon,
  Badge,
  Input,
  Select,
  Textarea
} = window.RinseNRepeatDesignSystem_9f80bd;
function BookingScreen({
  go
}) {
  const D = window.RNR_DATA;
  const [step, setStep] = React.useState('form');
  const [form, setForm] = React.useState({
    service: '',
    name: '',
    email: '',
    phone: '',
    date: '',
    address: '',
    propertyType: 'Residential',
    details: ''
  });
  const set = k => e => setForm(f => ({
    ...f,
    [k]: e.target.value
  }));
  if (step === 'done') {
    return /*#__PURE__*/React.createElement("section", {
      style: {
        background: 'var(--paper)',
        minHeight: 640,
        display: 'flex',
        alignItems: 'center',
        padding: '80px 0'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 560,
        margin: '0 auto',
        padding: '0 28px',
        textAlign: 'center'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'inline-flex',
        width: 76,
        height: 76,
        borderRadius: '50%',
        background: 'var(--success-500)',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 24,
        boxShadow: 'var(--shadow-md)'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "check",
      size: 40,
      color: "#fff",
      strokeWidth: 3
    })), /*#__PURE__*/React.createElement("h1", {
      style: {
        fontFamily: 'var(--font-display)',
        fontWeight: 900,
        fontSize: 40,
        color: 'var(--black-900)',
        margin: 0
      }
    }, "You're booked!"), /*#__PURE__*/React.createElement("p", {
      style: {
        color: 'var(--gray-600)',
        fontSize: 18,
        margin: '14px 0 28px',
        lineHeight: 1.5
      }
    }, "Thanks ", form.name ? form.name.split(' ')[0] : 'there', " \u2014 we've received your request for ", /*#__PURE__*/React.createElement("b", {
      style: {
        color: 'var(--orange-500)'
      }
    }, form.service || 'a service'), form.date ? /*#__PURE__*/React.createElement(React.Fragment, null, " on ", /*#__PURE__*/React.createElement("b", null, form.date)) : null, ". We'll confirm by phone within one business day."), /*#__PURE__*/React.createElement("div", {
      style: {
        background: 'var(--white)',
        borderRadius: 'var(--radius-lg)',
        boxShadow: 'var(--shadow-sm)',
        padding: 24,
        textAlign: 'left',
        marginBottom: 28
      }
    }, [['user', form.name], ['mail', form.email], ['phone', form.phone], ['map-pin', form.address], ['home', form.propertyType]].filter(([, v]) => v).map(([ic, v]) => /*#__PURE__*/React.createElement("div", {
      key: ic,
      style: {
        display: 'flex',
        gap: 12,
        alignItems: 'center',
        padding: '8px 0',
        color: 'var(--gray-700)',
        fontSize: 15
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: ic,
      size: 18,
      color: "var(--orange-500)"
    }), v))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 12,
        justifyContent: 'center'
      }
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "primary",
      onClick: () => go('Home')
    }, "Back to Home"), /*#__PURE__*/React.createElement(Button, {
      variant: "outline-accent",
      onClick: () => {
        setForm({
          service: '',
          name: '',
          email: '',
          phone: '',
          date: '',
          address: '',
          propertyType: 'Residential',
          details: ''
        });
        setStep('form');
      }
    }, "Book Another"))));
  }
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--paper)',
      padding: '64px 0 88px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '0 28px',
      display: 'grid',
      gridTemplateColumns: '1fr 1.25fr',
      gap: 44,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--black-950)',
      borderRadius: 'var(--radius-2xl)',
      padding: 40,
      position: 'sticky',
      top: 90
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    variant: "orange",
    dot: true,
    style: {
      marginBottom: 20
    }
  }, "Book online"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 38,
      color: '#fff',
      margin: 0,
      letterSpacing: '-.02em',
      lineHeight: 1.08
    }
  }, "Schedule your clean in under a minute"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'rgba(255,255,255,.72)',
      fontSize: 16,
      lineHeight: 1.6,
      margin: '18px 0 30px'
    }
  }, "Pick a service, tell us about your property, and we'll confirm by phone. No deposit required."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 18
    }
  }, [['shield-check', 'Licensed & insured', 'Fully covered on every job'], ['ban', 'No hidden fees', 'The quote is the price you pay'], ['refresh-cw', 'Satisfaction guaranteed', 'We rewash for free if needed'], ['clock', D.brand.hours, D.brand.area]].map(([ic, t, s]) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      display: 'flex',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 44,
      height: 44,
      borderRadius: 'var(--radius-md)',
      background: 'rgba(242,106,33,.14)',
      color: 'var(--orange-500)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      flex: '0 0 auto'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ic,
    size: 22
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      color: '#fff',
      fontWeight: 700,
      fontSize: 15.5
    }
  }, t), /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'rgba(255,255,255,.55)',
      fontSize: 13.5
    }
  }, s)))))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--white)',
      borderRadius: 'var(--radius-2xl)',
      boxShadow: 'var(--shadow-md)',
      padding: 40
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 800,
      fontSize: 26,
      color: 'var(--black-900)',
      margin: '0 0 24px'
    }
  }, "Request an appointment"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 18
    }
  }, /*#__PURE__*/React.createElement(Select, {
    label: "Which service?",
    placeholder: "Choose a service",
    value: form.service,
    onChange: set('service'),
    options: D.serviceOptions
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      marginBottom: 7,
      fontSize: 13,
      fontWeight: 600,
      color: 'var(--gray-700)'
    }
  }, "Property type"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10
    }
  }, ['Residential', 'Commercial'].map(t => {
    const active = form.propertyType === t;
    return /*#__PURE__*/React.createElement("button", {
      key: t,
      onClick: () => setForm(f => ({
        ...f,
        propertyType: t
      })),
      style: {
        flex: 1,
        padding: '13px',
        borderRadius: 'var(--radius-md)',
        cursor: 'pointer',
        fontFamily: 'var(--font-body)',
        fontSize: 15,
        fontWeight: 600,
        transition: 'var(--t-all)',
        background: active ? 'var(--orange-050)' : '#fff',
        color: active ? 'var(--orange-700)' : 'var(--gray-600)',
        border: active ? '1.5px solid var(--orange-500)' : '1.5px solid var(--gray-200)'
      }
    }, t);
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Full name",
    placeholder: "Jane Homeowner",
    value: form.name,
    onChange: set('name'),
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: "user",
      size: 18
    })
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Phone",
    type: "tel",
    placeholder: "(555) 000-0000",
    value: form.phone,
    onChange: set('phone'),
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: "phone",
      size: 18
    })
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Email",
    type: "email",
    placeholder: "you@email.com",
    value: form.email,
    onChange: set('email'),
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: "mail",
      size: 18
    })
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Preferred date",
    type: "date",
    value: form.date,
    onChange: set('date')
  })), /*#__PURE__*/React.createElement(Input, {
    label: "Property address",
    placeholder: "Street, city, ZIP",
    value: form.address,
    onChange: set('address'),
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: "map-pin",
      size: 18
    })
  }), /*#__PURE__*/React.createElement(Textarea, {
    label: "Job details (optional)",
    rows: 3,
    placeholder: "Two-story home, vinyl siding, some mildew on the north wall\u2026",
    value: form.details,
    onChange: set('details')
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    fullWidth: true,
    iconRight: /*#__PURE__*/React.createElement(Icon, {
      name: "arrow-right",
      size: 20
    }),
    onClick: () => setStep('done')
  }, "Request Appointment"), /*#__PURE__*/React.createElement("p", {
    style: {
      textAlign: 'center',
      color: 'var(--gray-500)',
      fontSize: 13,
      margin: 0
    }
  }, "Or call us at ", /*#__PURE__*/React.createElement("b", {
    style: {
      color: 'var(--orange-600)'
    }
  }, D.brand.phone), " \xB7 ", D.brand.hours)))));
}
window.RNRBooking = BookingScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/BookingScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Chrome.jsx
try { (() => {
const {
  Button,
  Icon,
  Badge
} = window.RinseNRepeatDesignSystem_9f80bd;
function Nav({
  current,
  go
}) {
  const D = window.RNR_DATA;
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 30,
      background: 'var(--black-950)',
      borderBottom: '1px solid var(--border-on-dark)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '14px 28px',
      display: 'flex',
      alignItems: 'center',
      gap: 28
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-dark.png",
    alt: "Rinse n Repeat",
    onClick: () => go('Home'),
    style: {
      height: 44,
      cursor: 'pointer'
    }
  }), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: 6,
      marginLeft: 'auto'
    }
  }, D.nav.map(item => {
    const active = current === item;
    return /*#__PURE__*/React.createElement("button", {
      key: item,
      onClick: () => go(item),
      style: {
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        padding: '9px 14px',
        borderRadius: 'var(--radius-pill)',
        fontFamily: 'var(--font-body)',
        fontSize: 15,
        fontWeight: 600,
        color: active ? 'var(--orange-500)' : 'rgba(255,255,255,.82)',
        transition: 'var(--t-colors)'
      },
      onMouseEnter: e => {
        if (!active) e.currentTarget.style.color = '#fff';
      },
      onMouseLeave: e => {
        if (!active) e.currentTarget.style.color = 'rgba(255,255,255,.82)';
      }
    }, item);
  })), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "sm",
    iconLeft: /*#__PURE__*/React.createElement(Icon, {
      name: "calendar",
      size: 16
    }),
    onClick: () => go('Book')
  }, "Book Now")));
}
function Footer({
  go
}) {
  const D = window.RNR_DATA;
  const col = (title, items) => /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h4", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 14,
      fontWeight: 800,
      letterSpacing: '.08em',
      textTransform: 'uppercase',
      color: 'var(--orange-500)',
      margin: '0 0 18px'
    }
  }, title), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: 'none',
      padding: 0,
      margin: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, items.map(i => /*#__PURE__*/React.createElement("li", {
    key: i
  }, /*#__PURE__*/React.createElement("a", {
    onClick: () => go(i.go),
    style: {
      color: 'rgba(255,255,255,.7)',
      fontSize: 14.5,
      cursor: 'pointer'
    }
  }, i.label)))));
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: 'var(--black-950)',
      borderTop: '1px solid var(--border-on-dark)',
      paddingTop: 64
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '0 28px 40px',
      display: 'grid',
      gridTemplateColumns: '1.4fr 1fr 1fr 1.2fr',
      gap: 40
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-dark.png",
    alt: "Rinse n Repeat",
    style: {
      height: 58
    }
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'rgba(255,255,255,.6)',
      fontSize: 14.5,
      lineHeight: 1.6,
      margin: '18px 0 0',
      maxWidth: 260
    }
  }, "Residential & commercial exterior cleaning across ", D.brand.area, ". ", D.brand.est, ".")), col('Company', [{
    label: 'Home',
    go: 'Home'
  }, {
    label: 'Services',
    go: 'Services'
  }, {
    label: 'Projects',
    go: 'Projects'
  }, {
    label: 'Reviews',
    go: 'Reviews'
  }]), col('Services', D.serviceOptions.slice(0, 5).map(s => ({
    label: s,
    go: 'Services'
  }))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h4", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 14,
      fontWeight: 800,
      letterSpacing: '.08em',
      textTransform: 'uppercase',
      color: 'var(--orange-500)',
      margin: '0 0 18px'
    }
  }, "Contact"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      gap: 10,
      alignItems: 'center',
      color: 'rgba(255,255,255,.8)',
      fontSize: 14.5
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "phone",
    size: 17,
    color: "var(--orange-500)"
  }), D.brand.phone), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      gap: 10,
      alignItems: 'center',
      color: 'rgba(255,255,255,.8)',
      fontSize: 14.5
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "mail",
    size: 17,
    color: "var(--orange-500)"
  }), D.brand.email), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      gap: 10,
      alignItems: 'center',
      color: 'rgba(255,255,255,.8)',
      fontSize: 14.5
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "clock",
    size: 17,
    color: "var(--orange-500)"
  }), D.brand.hours), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      marginTop: 4
    }
  }, ['instagram', 'facebook', 'star', 'map-pin'].map(n => /*#__PURE__*/React.createElement("span", {
    key: n,
    style: {
      width: 38,
      height: 38,
      borderRadius: '50%',
      background: 'var(--charcoal-700)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#fff',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: n,
    size: 18
  }))))))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid var(--border-on-dark)',
      padding: '20px 28px',
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: 16,
      flexWrap: 'wrap',
      color: 'rgba(255,255,255,.45)',
      fontSize: 13
    }
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 ", new Date().getFullYear(), " Rinse n Repeat \xB7 ", D.brand.area), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      gap: 18,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", null, "Privacy Policy"), /*#__PURE__*/React.createElement("span", null, "Built by ", /*#__PURE__*/React.createElement("a", {
    href: "https://bootsagentai.com",
    target: "_blank",
    rel: "noopener",
    style: {
      color: 'var(--orange-500)',
      fontWeight: 600
    }
  }, "Boots On The Ground AI")))));
}
Object.assign(window, {
  RNRNav: Nav,
  RNRFooter: Footer
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Chrome.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/HomeScreen.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  Button,
  Icon,
  Badge,
  Card,
  SectionLabel,
  ServiceCard,
  ProjectCard,
  ReviewCard
} = window.RinseNRepeatDesignSystem_9f80bd;
function HomeScreen({
  go
}) {
  const D = window.RNR_DATA;
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("section", {
    style: {
      position: 'relative',
      minHeight: 560,
      display: 'flex',
      alignItems: 'center',
      backgroundImage: `var(--scrim-hero), url('../../assets/photos/after-blue-house.jpeg')`,
      backgroundSize: 'cover',
      backgroundPosition: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '80px 28px',
      width: '100%'
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    variant: "orange",
    dot: true,
    style: {
      marginBottom: 22
    }
  }, D.brand.area), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 62,
      lineHeight: 1.03,
      letterSpacing: '-.02em',
      color: '#fff',
      margin: 0,
      maxWidth: 780
    }
  }, "Top-quality soft washing & pressure washing ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--orange-500)'
    }
  }, "done right")), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'rgba(255,255,255,.86)',
      fontSize: 19,
      lineHeight: 1.5,
      maxWidth: 560,
      margin: '22px 0 34px'
    }
  }, "Windows, driveways, gutters, roofs & more \u2014 booked online in under a minute. 100% satisfaction guaranteed or we rewash for free."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    iconLeft: /*#__PURE__*/React.createElement(Icon, {
      name: "calendar",
      size: 20
    }),
    onClick: () => go('Book')
  }, "Book an Appointment"), /*#__PURE__*/React.createElement(Button, {
    variant: "outline",
    size: "lg",
    onClick: () => go('Services')
  }, "Explore Services")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 26,
      marginTop: 40,
      flexWrap: 'wrap'
    }
  }, [['star', '4.9 average rating'], ['shield-check', 'Licensed & insured'], ['clock', D.brand.hours]].map(([ic, t]) => /*#__PURE__*/React.createElement("span", {
    key: t,
    style: {
      display: 'flex',
      gap: 9,
      alignItems: 'center',
      color: 'rgba(255,255,255,.85)',
      fontSize: 14.5,
      fontWeight: 500
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ic,
    size: 18,
    color: "var(--orange-500)"
  }), t))))), /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--paper)',
      padding: '84px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '0 28px'
    }
  }, /*#__PURE__*/React.createElement(SectionLabel, {
    eyebrow: "Our Services",
    title: "Everything your property",
    highlight: "needs",
    action: /*#__PURE__*/React.createElement(Button, {
      variant: "outline-accent",
      size: "sm",
      iconRight: /*#__PURE__*/React.createElement(Icon, {
        name: "arrow-right",
        size: 16
      }),
      onClick: () => go('Services')
    }, "All services")
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: 18,
      marginTop: 36
    }
  }, D.services.slice(0, 8).map((s, i) => /*#__PURE__*/React.createElement(ServiceCard, {
    key: s.title,
    icon: s.icon,
    title: s.title,
    description: s.desc,
    tone: i % 2 === 0 ? 'dark' : 'light',
    onClick: () => go('Services')
  }))))), /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--black-950)',
      padding: '84px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '0 28px'
    }
  }, /*#__PURE__*/React.createElement(SectionLabel, {
    tone: "dark",
    eyebrow: "Why Rinse n Repeat",
    eyebrowVariant: "orange",
    title: "Homeowners keep",
    highlight: "coming back"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 18,
      marginTop: 36
    }
  }, D.features.map((f, i) => /*#__PURE__*/React.createElement(Card, {
    key: i,
    tone: f.tone,
    radius: "xl",
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      minHeight: 180
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 48,
      height: 48,
      borderRadius: 'var(--radius-md)',
      background: 'rgba(242,106,33,.14)',
      color: 'var(--orange-500)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: f.icon,
    size: 24
  })), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 16,
      lineHeight: 1.55,
      color: f.tone === 'dark' ? 'rgba(255,255,255,.86)' : 'var(--gray-700)'
    }
  }, f.body[0], /*#__PURE__*/React.createElement("b", {
    style: {
      color: 'var(--orange-500)'
    }
  }, f.body[1]), f.body[2])))))), /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--paper)',
      padding: '84px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '0 28px'
    }
  }, /*#__PURE__*/React.createElement(SectionLabel, {
    eyebrow: "Our Work",
    title: "Recent",
    highlight: "projects",
    action: /*#__PURE__*/React.createElement(Button, {
      variant: "outline-accent",
      size: "sm",
      iconRight: /*#__PURE__*/React.createElement(Icon, {
        name: "arrow-right",
        size: 16
      }),
      onClick: () => go('Projects')
    }, "View all")
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 22,
      marginTop: 36
    }
  }, D.projects.map(p => /*#__PURE__*/React.createElement(ProjectCard, {
    key: p.caption,
    image: p.image,
    category: p.category,
    caption: p.caption,
    height: 260,
    onClick: () => go('Projects')
  }))))), /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--black-950)',
      padding: '84px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '0 28px'
    }
  }, /*#__PURE__*/React.createElement(SectionLabel, {
    tone: "dark",
    eyebrow: "Reviews",
    eyebrowVariant: "orange",
    title: "Rated 4.9 by your",
    highlight: "neighbors",
    action: /*#__PURE__*/React.createElement(Button, {
      variant: "outline",
      size: "sm",
      onClick: () => go('Reviews')
    }, "Read all")
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 18,
      marginTop: 36
    }
  }, D.reviews.slice(0, 3).map(r => /*#__PURE__*/React.createElement(ReviewCard, _extends({
    key: r.name,
    tone: "dark"
  }, r)))))), /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--orange-500)',
      padding: '64px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '0 28px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 24,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 38,
      color: '#fff',
      margin: 0,
      letterSpacing: '-.01em'
    }
  }, "Ready for a spotless property?"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'rgba(255,255,255,.9)',
      fontSize: 17,
      margin: '10px 0 0'
    }
  }, "Get a free quote today \u2014 no hidden fees, ever.")), /*#__PURE__*/React.createElement(Button, {
    variant: "dark",
    size: "lg",
    iconRight: /*#__PURE__*/React.createElement(Icon, {
      name: "arrow-right",
      size: 20
    }),
    onClick: () => go('Book')
  }, "Book Now"))));
}
window.RNRHome = HomeScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/HomeScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/ProjectsScreen.jsx
try { (() => {
const {
  Button,
  Icon,
  Badge,
  ProjectCard
} = window.RinseNRepeatDesignSystem_9f80bd;
function ProjectsScreen({
  go
}) {
  const D = window.RNR_DATA;
  const [filter, setFilter] = React.useState('All');
  const all = [...D.projects, {
    image: '../../assets/photos/after-walkway.jpeg',
    category: 'Residential',
    caption: 'Walkway paver cleaning in Plainfield, IL'
  }, {
    image: '../../assets/photos/after-brick.jpeg',
    category: 'Commercial',
    caption: 'Brick facade wash in Naperville, IL'
  }, {
    image: '../../assets/photos/window.jpeg',
    category: 'Residential',
    caption: 'Full window detail in Plainfield, IL'
  }];
  const shown = filter === 'All' ? all : all.filter(p => p.category === filter);
  return /*#__PURE__*/React.createElement("div", null, window.RNRPageHead({
    eyebrow: 'Our Work',
    title: 'Before &',
    highlight: 'after',
    sub: 'A look at recent residential and commercial jobs across the Plainfield & Naperville area.'
  }), /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--paper)',
      padding: '48px 0 88px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '0 28px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      marginBottom: 32
    }
  }, ['All', 'Residential', 'Commercial'].map(f => {
    const active = filter === f;
    return /*#__PURE__*/React.createElement("button", {
      key: f,
      onClick: () => setFilter(f),
      style: {
        padding: '9px 20px',
        borderRadius: 'var(--radius-pill)',
        cursor: 'pointer',
        fontFamily: 'var(--font-body)',
        fontWeight: 600,
        fontSize: 14,
        transition: 'var(--t-all)',
        background: active ? 'var(--orange-500)' : '#fff',
        color: active ? '#fff' : 'var(--gray-700)',
        border: active ? '1.5px solid var(--orange-500)' : '1.5px solid var(--gray-200)'
      }
    }, f);
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 22
    }
  }, shown.map((p, i) => /*#__PURE__*/React.createElement(ProjectCard, {
    key: i,
    image: p.image,
    category: p.category,
    caption: p.caption,
    height: 250
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginTop: 52
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    iconRight: /*#__PURE__*/React.createElement(Icon, {
      name: "arrow-right",
      size: 20
    }),
    onClick: () => go('Book')
  }, "Get your property on this list")))));
}
window.RNRProjects = ProjectsScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/ProjectsScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/ReviewsScreen.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  Button,
  Icon,
  Badge,
  ReviewCard,
  SectionLabel,
  Input,
  Textarea
} = window.RinseNRepeatDesignSystem_9f80bd;
function ReviewsScreen({
  go
}) {
  const D = window.RNR_DATA;
  const [rating, setRating] = React.useState(5);
  const [sent, setSent] = React.useState(false);
  const stats = [['4.9', 'Average rating'], ['320+', 'Jobs completed'], ['98%', 'Would refer a friend']];
  return /*#__PURE__*/React.createElement("div", null, window.RNRPageHead({
    eyebrow: 'Reviews',
    title: 'What your neighbors',
    highlight: 'are saying',
    sub: 'Real reviews from residential and commercial customers across Plainfield & Naperville.'
  }), /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--paper)',
      padding: '56px 0 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '0 28px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 18,
      marginTop: -96
    }
  }, stats.map(([n, l]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      background: 'var(--white)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-md)',
      padding: '28px 24px',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 44,
      color: 'var(--orange-500)',
      lineHeight: 1
    }
  }, n), /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--gray-600)',
      fontSize: 14.5,
      marginTop: 8,
      fontWeight: 500
    }
  }, l)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2,1fr)',
      gap: 18,
      marginTop: 40
    }
  }, D.reviews.map(r => /*#__PURE__*/React.createElement(ReviewCard, _extends({
    key: r.name
  }, r)))))), /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--black-950)',
      padding: '80px 0',
      marginTop: 72
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 620,
      margin: '0 auto',
      padding: '0 28px',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    variant: "orange",
    dot: true
  }, "Leave a review")), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 800,
      fontSize: 34,
      color: '#fff',
      margin: '0 0 8px'
    }
  }, "How did we do?"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'rgba(255,255,255,.65)',
      margin: '0 0 28px'
    }
  }, "Your feedback helps us improve and helps neighbors find us."), sent ? /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--charcoal-700)',
      borderRadius: 'var(--radius-lg)',
      padding: 40,
      color: '#fff'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      width: 56,
      height: 56,
      borderRadius: '50%',
      background: 'var(--success-500)',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 30,
    color: "#fff",
    strokeWidth: 3
  })), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 24,
      margin: '0 0 6px'
    }
  }, "Thank you!"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'rgba(255,255,255,.7)',
      margin: 0
    }
  }, "Your review has been submitted.")) : /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      textAlign: 'left'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      justifyContent: 'center'
    }
  }, [1, 2, 3, 4, 5].map(n => /*#__PURE__*/React.createElement("button", {
    key: n,
    onClick: () => setRating(n),
    style: {
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      padding: 2
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "star",
    size: 34,
    color: n <= rating ? 'var(--star-gold)' : 'rgba(255,255,255,.22)',
    strokeWidth: 0
  })))), /*#__PURE__*/React.createElement(Input, {
    tone: "dark",
    label: "Your name",
    placeholder: "First name, last initial"
  }), /*#__PURE__*/React.createElement(Textarea, {
    tone: "dark",
    label: "Your review",
    rows: 4,
    placeholder: "Tell us about your experience\u2026"
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    fullWidth: true,
    onClick: () => setSent(true)
  }, "Submit Review")))));
}
window.RNRReviews = ReviewsScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/ReviewsScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/ServicesScreen.jsx
try { (() => {
const {
  Button,
  Icon,
  Badge,
  SectionLabel,
  ServiceCard
} = window.RinseNRepeatDesignSystem_9f80bd;
function PageHead({
  eyebrow,
  title,
  highlight,
  sub
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--black-950)',
      padding: '64px 0 72px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '0 28px',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    variant: "orange",
    dot: true
  }, eyebrow)), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 52,
      letterSpacing: '-.02em',
      color: '#fff',
      margin: 0
    }
  }, title, " ", highlight ? /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--orange-500)'
    }
  }, highlight) : null), sub ? /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'rgba(255,255,255,.75)',
      fontSize: 18,
      maxWidth: 620,
      margin: '18px auto 0',
      lineHeight: 1.5
    }
  }, sub) : null));
}
window.RNRPageHead = PageHead;
function ServicesScreen({
  go
}) {
  const D = window.RNR_DATA;
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(PageHead, {
    eyebrow: "Our Services",
    title: "Detailed cleaning for every",
    highlight: "surface",
    sub: "From delicate soft washing to heavy-duty pressure cleaning \u2014 each service is tailored to protect and enhance the beauty of your property."
  }), /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--paper)',
      padding: '72px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '0 28px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: 18
    }
  }, D.services.map((s, i) => /*#__PURE__*/React.createElement(ServiceCard, {
    key: s.title,
    icon: s.icon,
    title: s.title,
    description: s.desc,
    tone: i % 2 === 0 ? 'dark' : 'light',
    onClick: () => go('Book')
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 56,
      display: 'flex',
      gap: 22,
      alignItems: 'center',
      justifyContent: 'space-between',
      background: 'var(--charcoal-700)',
      borderRadius: 'var(--radius-2xl)',
      padding: '40px 44px',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 800,
      fontSize: 30,
      color: '#fff',
      margin: 0
    }
  }, "Not sure what you need?"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'rgba(255,255,255,.7)',
      fontSize: 16,
      margin: '10px 0 0'
    }
  }, "Tell us about your property and we'll recommend the right service \u2014 free of charge.")), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    iconRight: /*#__PURE__*/React.createElement(Icon, {
      name: "arrow-right",
      size: 20
    }),
    onClick: () => go('Book')
  }, "Get a Free Quote")))));
}
window.RNRServices = ServicesScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/ServicesScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/data.js
try { (() => {
/* Rinse n Repeat — website UI kit shared data */
window.RNR_DATA = {
  brand: {
    name: 'Rinse n Repeat',
    tagline: 'Exterior Services',
    owner: 'Michael Siracki',
    phone: '1-847-881-6113',
    email: 'Mic@Siracki.com',
    website: 'rnrexterior.com',
    hours: 'Open every day · 9am–6pm',
    area: 'Plainfield & Naperville, IL',
    est: 'Est. 2025'
  },
  nav: ['Home', 'Services', 'Projects', 'Reviews', 'Contact'],
  services: [{
    icon: 'droplets',
    title: 'Window Washing',
    desc: 'Streak-free shine inside & out, including hard-to-reach panes.'
  }, {
    icon: 'spray-can',
    title: 'Pressure Washing',
    desc: 'Driveways, sidewalks & patios cleared of dirt, grime & buildup.'
  }, {
    icon: 'house',
    title: 'House Soft Washing',
    desc: 'Safe, low-pressure cleaning for siding and delicate surfaces.'
  }, {
    icon: 'cloud-rain',
    title: 'Roof Soft Washing',
    desc: 'Gentle wash that lifts algae & moss without damaging shingles.'
  }, {
    icon: 'layers',
    title: 'Gutter Cleaning',
    desc: 'Debris removed so water keeps flowing and homes stay protected.'
  }, {
    icon: 'shield',
    title: 'Gutter Guards',
    desc: 'Professional guard installation to keep gutters clog-free.'
  }, {
    icon: 'grip',
    title: 'Paver Sanding & Sealing',
    desc: 'Polymeric sanding and sealing to lock pavers in place.'
  }, {
    icon: 'building-2',
    title: 'Commercial Washing',
    desc: 'Exterior & interior cleaning for buildings of all sizes.'
  }],
  features: [{
    icon: 'flame',
    tone: 'dark',
    body: ['Over the past year, ', '99.9%', " of our customers rated our service as 'Excellent'."]
  }, {
    icon: 'ban',
    tone: 'light',
    body: ['Comprehensive quotes with a ', 'NO HIDDEN FEES', ' policy — the price quoted is the price you pay.']
  }, {
    icon: 'zap',
    tone: 'light',
    body: ['Latest equipment boosts cleaning efficiency by ', '30%', ' over standard methods.']
  }, {
    icon: 'refresh-cw',
    tone: 'dark',
    body: ['Repeat customers enjoy a loyalty discount of ', '10%', ' on their next booking.']
  }, {
    icon: 'megaphone',
    tone: 'dark',
    body: ['For every successful referral, you receive ', '10%', ' off your next service.']
  }, {
    icon: 'shield-check',
    tone: 'light',
    body: ['100% satisfaction guaranteed — ', 'or we rewash for free', '.']
  }],
  projects: [{
    image: '../../assets/photos/after-brick.jpeg',
    category: 'Residential',
    caption: 'Roof soft washing in Naperville, IL'
  }, {
    image: '../../assets/photos/after-walkway.jpeg',
    category: 'Commercial',
    caption: 'Driveway pressure washing in Plainfield, IL'
  }, {
    image: '../../assets/photos/after-blue-house.jpeg',
    category: 'Residential',
    caption: 'House soft washing in Naperville, IL'
  }],
  reviews: [{
    rating: 5,
    source: 'Google',
    quote: 'Booked online Sunday night, crew came Tuesday. My driveway looks brand new.',
    name: 'Marcus D.',
    meta: 'Plainfield, IL · Verified'
  }, {
    rating: 5,
    source: 'Yelp',
    quote: 'They soft-washed our whole two-story and the siding is spotless. No streaks, no fuss.',
    name: 'Priya S.',
    meta: 'Naperville, IL · Verified'
  }, {
    rating: 5,
    source: 'Google',
    quote: 'Gutters were completely clogged. Fixed in an hour and they showed me before/after photos.',
    name: 'Tom R.',
    meta: 'Plainfield, IL · Verified'
  }, {
    rating: 5,
    source: 'Facebook',
    quote: 'Honest quote, no hidden fees, and the windows have never looked clearer. Booking again.',
    name: 'Alyssa K.',
    meta: 'Naperville, IL · Verified'
  }],
  serviceOptions: ['Window Washing', 'House Soft Washing', 'Roof Soft Washing', 'Concrete Pressure Washing', 'Paver Pressure Washing', 'Paver Sanding & Sealing', 'Vinyl Fence Washing', 'Gutter Cleaning', 'Gutter Guards', 'Commercial Buildings Washing']
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/data.js", error: String((e && e.message) || e) }); }

__ds_ns.ProjectCard = __ds_scope.ProjectCard;

__ds_ns.ReviewCard = __ds_scope.ReviewCard;

__ds_ns.ServiceCard = __ds_scope.ServiceCard;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.SectionLabel = __ds_scope.SectionLabel;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Textarea = __ds_scope.Textarea;

})();
