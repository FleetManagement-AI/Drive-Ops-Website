DRIVEOPS — ILLUSTRATION ASSET PACK

Contents
- illustrations/: individual PNG illustration panels for the DriveOps website (hero, ecosystem, dispatch, tracking, driver app, WhatsApp, fleet modules, industries, workflow, testimonial, CTA).
- reference_sheets/: original generated contact sheets and web/mobile design references.

Quality and usage
- PNG format. The standalone hero asset retains transparency.
- Extracted panels are saved at their original generated pixel dimensions (no artificial upscaling).
- Use the wide illustrations in desktop feature sections; stack or crop them responsively for mobile.
- Use contain/object-fit: contain for isolated illustrations and cover only when intentional cropping is desired.
- The UI text inside generated mockups is illustrative, not production copy. Replace dashboard mockups with real DriveOps screenshots before publishing.
- These are generated raster illustrations, not editable SVG/vector source files.

Suggested CSS
.feature-art img { width: 100%; height: auto; object-fit: contain; display: block; }
@media (max-width: 640px) { .feature-art { max-width: 100%; } }
