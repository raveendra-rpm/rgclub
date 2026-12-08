# Design System

## Color tokens

Use `#751F0E` primary, `#531507` primary dark, `#963D25` primary light, `#AD7834` accent, `#D5AF7C` wood, `#FFFFFF` background, `#FAF6ED` alternate background, `#F4EFE6` surface, `#241810` heading, `#504943` text, `#716A62` muted, `#E3DCD2` border, `#287447` success, and `#B42318` error. Aim for roughly 65% white/warm neutral, 25% wood/cream, and 10% maroon/gold. Avoid neon colors, decorative gradients, and gratuitous dark sections.

## Typography

Use Plus Jakarta Sans throughout the website, including headings, body text, navigation, buttons, forms, and captions. Keep Arial and sans-serif as fallbacks. Use `clamp()` for fluid scale. Desktop guide: display 64–72px, H1 56–64px, H2 38–48px, H3 24–28px, H4 18–22px, body 16px, small 13–14px, navigation 14–15px, buttons 14–16px. Mobile H1 32–40px, H2 28–34px, H3 20–24px. Headings use 1.15–1.25 line height; body uses 1.6–1.75.

## Layout

Use the shared 4px spacing scale: `--space-1` through `--space-6`, then `--space-8`, `--space-10`, `--space-12`, `--space-16`, `--space-20`, `--space-24`, `--space-28`, and `--space-32`. Each value is the token number multiplied by 4px.

- Give each major section one centered `.container` with `width:100%`, `--container-width:1440px`, and inline padding from `--container-padding:clamp(20px,4vw,64px)`. Override the gutter to 20px on phones. Keep full-width backgrounds outside this wrapper. Place bordered panels inside it, with independent card padding.
- Use `--section-padding` for major sections. The base is `clamp(56px,7vw,112px)`, with 80–112px on desktop, 64–80px on tablets, and 56px on phones. Use `--compact-padding` for short promotional bands and the footer. Avoid doubling the full section spacing between related blocks.
- Use `--heading-gap` between section introductions and their grids, `--grid-gap` between cards, `--split-gap` between editorial columns, and `--card-padding` for inset content. Use 16–24px from heading to description, 24–32px from copy to a CTA, and approximately 20–24px between form fields. Keep long body copy around 60–75 characters per line.
- Let content determine card height. Use equal-width tracks for repeated cards and reserve aspect ratios for images and video. Where technology imagery needs to match its text column, stretch the media frame to the grid row on desktop and give it an aspect ratio when stacked.

## Shape and depth

Use the shared `--radius:30px` token for buttons, fields, cards, image frames, navigation panels, dialogs, and the maroon newsletter panel. Keep the sticky header, hero banner, white inquiry section, outer newsletter section, and footer square. Use `--radius-inquiry:12px` for the inquiry form card. Use fine borders and restrained shadows. Keep section headings free of dash-prefixed labels.

## Dimensions and motion

Desktop header 72px; mobile 64px; hero 560–680px; buttons and inputs 48–52px; product images 4:3; application images 4:3 or 3:4; touch targets at least 44px. Use 200–350ms transitions, image zoom near 1.03, subtle reveals, and no scroll hijacking, custom cursors, bouncing, or autoplay video.
