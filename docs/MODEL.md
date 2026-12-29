# Inclusive ordinal interval model

Three fixed distributions (Ridge, Tide and Steps) each contain sixteen nonnegative integer counts. The original range domain is 0…15. The lower endpoint cannot exceed upper, and upper cannot precede lower. Direct endpoint edits clamp finite numeric input to an integer in the domain, then clamp only the edited endpoint against the unchanged other endpoint. Normalizing an unordered pair submitted directly is rejected rather than silently swapping roles. Preset windows atomically replace both endpoints but not the specimen. Selecting a specimen preserves the current endpoints.

## Numeric contract

A bin is selected when lower≤index≤upper. Selected count sums exactly those bin counts. Total sums the full specimen. Excluded=total−selected. Number of selected bins is upper−lower+1. Every authored distribution has positive total, so selected share is well-defined and the display rounds it to one decimal. Zero counts are valid and a selected interval can have zero mass without having zero width. The independent oracle expands counts into individual token indices and counts each matching token rather than reusing the slice-and-reduce implementation.

## Native and rendered projection

The actual native lower input has minimum zero and dependent maximum upper. The actual native upper input has dependent minimum lower and maximum fifteen. Both step by one. Because each rail has a different current feasible domain, their visual thumb positions should not be compared as a shared-scale plot; the histogram window is the shared-domain visual reference. The rendering synchronizes values and bounds after every actual edit, undo or reset, and reads the live named inputs into a local FormData object. It never transmits that object.

The SVG selection x-coordinate is 24+30×lower; its width is 30×(upper−lower+1). Bars have x=28+30×index, width22, bottom y188 and height14×count. Tick labels and text ledger expose the same sixteen indices. Exact state is local and immutable; history retains at most32 previous distinct configurations. A no-op endpoint (including a bound-limited edit) does not enter history. Reset restores Ridge interval3–9.
