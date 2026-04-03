Place EP01 source assets in this folder tree so the Remotion compositions can use
them consistently.

Suggested structure:

- `public/ep01/documents/meucci-caveat.jpg`
- `public/ep01/portraits/meucci.jpg`
- `public/ep01/portraits/bell.jpg`

Recommended file notes:

- Use high-resolution scans or portraits.
- Keep historical imagery real and archival, not AI-generated.
- Prefer JPG or PNG exports cropped to the area you actually want on screen.

Current composition mapping:

- `DocumentZoom` expects a document scan path like
  `ep01/documents/meucci-caveat.jpg`
- `SplitFrameComparison` expects portrait paths like
  `ep01/portraits/meucci.jpg` and `ep01/portraits/bell.jpg`

If these files are not present yet, the compositions will continue using their
designed fallbacks.
