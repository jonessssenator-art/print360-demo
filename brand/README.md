# Esalla branding

Adapted 2026-12-15 from the existing print360-demo build at e8e45f704148b78dae018c2ef683437f4474dcd8. Canonical Print360 prototype was read-only checked at 657b1fb62f47af71443c3788904173843a2bc155; it was not modified.

The symbol and wordmark are original vector paths extracted from the supplied Esalla LOGO.pdf, pages 3 and 2. Brand colors: burgundy #981E1C, cream #F8E7D8. The lockup composes those original paths horizontally for navigation.

esalla.css is loaded after the existing UI stylesheet and adapts theme tokens, navigation, login and dashboard surfaces. Status colors and application data remain independent of brand colors. The mobile desktop-only gate is inherited from the original application.

This repository contains compiled output, not the React source. main-esalla.js adapts the compiled logo components and display labels; the former main entry re-exports its API for existing lazy chunks. Future builds from upstream source must port these small component changes, include brand assets and load esalla.css last. Do not overwrite the adaptation with an unbranded build.

The active bundle lives in esalla-assets/ to isolate the complete module graph from cached pre-branding modules. The original assets/ paths remain for compatibility with already open clients.

Scroll corrections (2026-12-15): scroll.css restores native scrollbars, passes horizontal gestures through vertical board lanes, removes edge masks and overlapping lane margins so scrollbar thumbs remain visible and draggable. scroll.js adds Shift+wheel horizontal board scrolling without changing ordinary vertical wheel behavior. Both files are loaded separately from the compiled application.

Designer compensation (2026-12-15): active module graph now esalla-pay-assets/. Settings → Оплата дизайнеров stores payroll.designer_compensation, with a default percentage, design/order basis, and profile-keyed overrides. Existing default is 45% of design until explicitly saved. Order totals are allocated across design positions by their design price to avoid duplicate payment. Earnings round to rubles. Settled payouts are preserved. Designer UI and CSV omit base prices and other designers; this static demo is not server-side authorization. Production deployments must also restrict database/API access.
