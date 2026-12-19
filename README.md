This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Video Enhancer

Visit `/tools/files/video-enhancer` to adjust video brightness, contrast, and saturation locally. Includes presets, original preview, real-time export, progress, and cancellation. The tool is also listed in the directory, sidebar search, and sitemap.

Use a recent desktop Chrome or Edge for best export support. Files stay on the device; exports preserve dimensions and include audio, with a target of 30 fps. Output is WebM or MP4 depending on browser support. Keep the tab visible while recording. The 500 MB input limit does not guarantee sufficient memory for long videos. This is color correction, without AI upscaling or detail restoration.

Manual verification: load a short video with audio, apply Low light, compare the original preview, export, and play the download to check brighter frames and audio. Start another export and cancel it. Check an unsupported file and reset the adjustments.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
