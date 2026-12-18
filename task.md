# Yacht Design: 403 and public-site assistant
- [x] Implement localized forbidden page and HTTP handling.
- [x] Add a build-generated search index from the website's public pages.
- [x] Add bounded gateway calls, source citations, and a responsive chat.
- [x] Verify both features in preview/build. No live publication and no contact-form changes.

Verified: default `bun run build`, 96 public source pages across four locales, actual 403 GET/HEAD and `noindex`, real cited AI replies in all four languages, browser desktop/mobile and simulated unavailable-service handling. No publication.

## Figure captions, centered production copy, and photo mark
- [x] Center captions and production copy; retain the established phase hero title alignment.
- [x] Add reusable CSS marks on secondary picture surfaces; leave lead images and existing logos untouched.
- [x] Verified 133 prerendered routes for photo coverage, and 36 production routes plus 7 representative pages at 375 and 1440 px. No live publication.

## Responsive spacing and closer captions
- [x] Baseline audit: 133 routes at 320 / 375 / 430 / 768 / 1440 px, with stacked section padding identified as the largest source of dead space.
- [x] Tightened section transitions and captions, enlarged production grid labels, reduced photo marks to circles, removed the photo mark in the home upholstery feature, and centered Modelleria capacity values.
- [x] Rechecked all 133 prerendered routes across five widths with no horizontal overflow; interactive Chrome preview passed on phone portrait, landscape, and desktop. No live publication.
