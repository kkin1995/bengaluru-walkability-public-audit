# Acceptance checks

Use fixture counts only in the prototype or equivalent seeded tests.

- [ ] Simulate latitude 12.9755, longitude 77.606 or select Ashokanagar, Central, ward 25. Heading reads 6 reports, subheading 2 resolved. Heading is inert. Search opens separately.
- [ ] On fresh load Unresolved shows 4 records. All shows 6 and Resolved shows 2. Totals stay 6 and 2 throughout. Open a pin, close it, open detail and return. Ward and filter persist.
- [ ] Change corporation then ward. Verify each fit and dependent options, toggle labels and outlines, test Kannada search, empty results, clear filters and location retry.
- [ ] Verify category and time intersections, older unresolved preset, incompatible preset clearing and no stale preview.
- [ ] Check detail direct link, copied ID, unavailable roles, Ward Engineer prominence and resident status change. Confirm counts update after a persisted change.
- [ ] Exercise every confirmation scenario via the prototype picker. In production test real photo metadata, denied permission, low accuracy, missing GPS, outside coverage, manual adjustment and validation.
- [ ] Verify all severity descriptions, back navigation, failed submit and retry, successful receipt and return. Use a test backend for writes.
- [ ] Check narrow and wide phones, text zoom, keyboard and screen reader labels, Kannada wrapping, bottom safe area, slow network and map attribution. Confirm no demo controls ship.
