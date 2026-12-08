# Responsive Guidelines

Design and verify at 320, 375, 390, 480, 768, 1024, 1280, 1440, and 1920px. Mobile is a deliberate layout, not a compressed desktop.

- Prevent horizontal overflow and content overlap.
- Stack split sections in a logical reading order; keep important copy before supporting imagery.
- Use the same `--container-padding` gutter across sections. Use 20px on phones, around 32px on tablets, and 40–64px on desktop according to viewport width.
- Collapse navigation into a 64px mobile header and accessible drawer.
- Let CTAs become full width only where it improves small-screen operation.
- Keep all controls at least 44px and forms single-column on narrow screens.
- Preserve image aspect ratios and use `object-fit: cover` with purposeful focal points.
- Use 56px section padding, 20px card grid gaps, and 32px between stacked editorial columns on phones. Keep compact bands closer using their dedicated token.
- Avoid hidden essential content. Honor reduced motion and ensure interactions work without hover.
