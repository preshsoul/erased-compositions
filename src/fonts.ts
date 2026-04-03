import {continueRender, delayRender, staticFile} from 'remotion';

export const loadFonts = () => {
  const handle = delayRender();

  const plexSerif = new FontFace(
    'IBM Plex Serif',
    `url(${staticFile('fonts/IBMPlexSerif-Regular.ttf')}) format('truetype')`,
    {weight: '400'}
  );

  const plexSerifSemiBold = new FontFace(
    'IBM Plex Serif',
    `url(${staticFile('fonts/IBMPlexSerif-SemiBold.ttf')}) format('truetype')`,
    {weight: '600'}
  );

  const plexSansCondensedMedium = new FontFace(
    'IBM Plex Sans Condensed',
    `url(${staticFile('fonts/IBMPlexSansCondensed-Medium.ttf')}) format('truetype')`,
    {weight: '500'}
  );

  const plexSansCondensedBold = new FontFace(
    'IBM Plex Sans Condensed',
    `url(${staticFile('fonts/IBMPlexSansCondensed-Bold.ttf')}) format('truetype')`,
    {weight: '700'}
  );

  Promise.all([
    plexSerif.load(),
    plexSerifSemiBold.load(),
    plexSansCondensedMedium.load(),
    plexSansCondensedBold.load(),
  ])
    .then((fonts) => {
      fonts.forEach((font) => document.fonts.add(font));
      continueRender(handle);
    })
    .catch((err) => {
      console.error(err);
      continueRender(handle);
    });
};
