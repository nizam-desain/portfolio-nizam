# Approved assets

Only files approved for public use go here. The repository is public: anything committed is published.

`photos/` is empty on purpose. To activate a personal photo after its publication consent is confirmed:

1. Copy the optimised, metadata-free WebP (ID badges already blurred where needed) into `photos/` with the
   file name listed in `data/signature.ts` (`photos[...].file`).
2. Set `approved: true` for that photo in `data/signature.ts`.

Until both are done, the site shows the original illustration for that slot. No redesign is needed.
