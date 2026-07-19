/* Rinse n Repeat — shared responsive helper.
   window.RNRUseIsMobile(breakpoint?) is a React hook that tracks a
   max-width media query. Loaded on both index.html and admin.html
   (after React, before the JSX screens). Plain JS on purpose — no Babel. */
window.RNRUseIsMobile = function (breakpoint) {
  const bp = breakpoint || 820;
  const query = '(max-width: ' + bp + 'px)';
  const [mobile, setMobile] = React.useState(() => window.matchMedia(query).matches);
  React.useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = (e) => setMobile(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [query]);
  return mobile;
};
