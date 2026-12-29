# Product decisions · V13

## Home and public map

Use one neighbourhood map as the landing experience. Preserve the existing public map route. On initial permission success, resolve the GPS point against existing GBA ward polygons and fit the ward to the usable map window. On denial, unavailable location or outside coverage, provide a city overview with search and a location retry. A late GPS result must respect a subsequent manual selection.

- Render “6 reports in Ashokanagar” as a plain heading with “2 resolved” underneath. Substitute real totals for the selected geography. Use a separate visible “Search ward or place” control. Preserve ward number and corporation context.
- Keep geographic scope, viewport, selected report and filters separate. Ward totals cover all categories, dates and statuses across that geography, including offscreen reports. Use complete aggregates if data is paginated. Update totals on geography or data changes. Opening a pin, panning or zooming must preserve the selected geography. A search jump to a report in another ward should select its actual ward.
- Place All, Unresolved and Resolved directly on the map as mutually exclusive buttons with a visible and accessible selected state. Default to Unresolved. Only resident-confirmed cleared reports count as resolved in this prototype. New, still present and partial improvements remain unresolved. Map actual backend values explicitly. The demo's numeric codes are local fixtures.
- Combine status with category and time. The older-than-30-days unresolved preset selects Unresolved. Choosing Resolved clears that incompatible preset. Close any preview excluded by a filter. Preserve scope when no pins match.
- Support corporation and dependent ward selection, English and Kannada search, and fit bounds on geographic selection. Gate ward outlines and names together behind the boundaries toggle. Retain simple legend, location control, compact bottom preview and reporting action. Omit list view, carousel arrows, position counters and relative age in the preview.

## Report detail

Open from the preview and support direct links, share, copy ID, evidence, observation history and resident updates. Preserve map context on return. Keep Ward Engineer most prominent. Group engineering, administrative and elected accountability separately. Include MLA and MP. Source roles and officeholders from verified current records, including ward and constituency mapping. Handle vacancies and unavailable names explicitly. Never interpret sample names or dated election assumptions as current facts. Namma Daari documents conditions and identifies accountable offices. Publishing does not file a GBA complaint or assign work.

## Reporting

Camera or gallery → category → confirmation → success. No sample image entry. Preserve No path, Damaged, Blocked, Crossing, Lighting and Other, mapping to existing API categories. Use the prototype's walking-impact descriptions for Minor, Moderate and Urgent. Preserve note and photo through back navigation.

Prefer valid photo GPS, then phone location with permission. Show source, map pin, ward number and name, corporation and coordinates as a readable summary. Avoid a routine location dropdown. Offer correction and retry for missing, denied, weak, unavailable or outside-GBA positions. Recompute jurisdiction after adjustment. Require a valid in-coverage point before publishing. Show success only after backend confirmation and retain input on failure. Use the returned ID, copy action, report link and return to map. Thank the user with “Thank you for helping make Bengaluru a walkable city.”

Keep duplicate detection on the backend. No new My Reports page or face/plate blurring work. Preserve existing safeguards.

## Engineering guide

Use the project’s components and translation system. Preserve English and Kannada support. Match the reference on mobile with responsive height, readable contrast, focus handling and thumb-friendly controls. Remove desktop comparison chrome, scenario picker, reset, mock receipts and hard-coded phone frame. Avoid copying inline HTML handlers or interpolating untrusted content into HTML.

| Find in reference/ui.js | Responsibility |
| --- | --- |
| landing11, paint8, key12 | Home layout, map and legend |
| locate8, search8, apply8, jump8 | Location, filters and search |
| totals13, matching8, show13, target13 | Scope and status rules |
| reportPage, accountability, observe9, route9 | Public detail and updates |
| choosePhoto10, phone10, block10, confirmation10, draw | Reporting and exceptions |

Read reference/ui.css in order. Later styles override earlier iterations. Use existing backend polygons and tile configuration. Avoid shipping the embedded prototype dataset.
