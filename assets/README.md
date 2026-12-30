# Assets (photos)

This folder is for optional photos used by the map.

## How to add a photo

1. Copy an image file into this folder (for example, `cafe.jpg`).
2. In `index.html`, set the `photo` field for the matching place to the relative path:

   ```js
   photo: "assets/cafe.jpg"
   ```

## Notes

- Use simple file names (lowercase, no spaces), for example: `first-date.jpg`.
- Supported formats depend on the browser (JPEG, PNG, and WebP are common choices).
- If `photo` is empty (`""`) or the image cannot be loaded, the app shows the place emoji instead.
- Keep image sizes reasonable (for example, under 500 KB) so the page loads quickly on mobile.
