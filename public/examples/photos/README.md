# Your R50 photos

Drop real shots here using the same IDs as the illustrations:

- `day-skyline.jpg`
- `night-skyline.jpg`
- `portrait.jpg`
- `action.jpg`
- `street.jpg`
- `pan.jpg`
- `silky.jpg`
- `ghost-crowd.jpg`
- `indoor.jpg`
- `bokeh-lights.jpg`
- `card-aperture.jpg`
- `card-shutter.jpg`
- `card-iso.jpg`
- `card-exposure.jpg`
- `baby-window.jpg`
- `baby-park.jpg`
- `dog-run.jpg`
- `dog-trail.jpg`
- `york-park.jpg`

Then register each file in `src/content/examples.ts` under `photoOverrides`:

```ts
export const photoOverrides = {
  portrait: "/examples/photos/portrait.jpg",
};
```

The UI prefers your photo over the illustration automatically.
