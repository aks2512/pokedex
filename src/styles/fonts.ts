import LocalFont from 'next/font/local';

export const urw_geometric = LocalFont({
  src: [
    {
      path: '../fonts/URWGeometricBlack.otf',
      weight: '900',
      style: 'normal',
    },
    {
      path: '../fonts/URWGeometricExtraBold.otf',
      weight: '800',
      style: 'normal',
    },
    {
      path: '../fonts/URWGeometricBold.otf',
      weight: '700',
      style: 'normal',
    },
    {
      path: '../fonts/URWGeometricSemiBold.otf',
      weight: '600',
      style: 'normal',
    },
    {
      path: '../fonts/URWGeometricMedium.otf',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../fonts/URWGeometricRegular.otf',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../fonts/URWGeometricLight.otf',
      weight: '300',
      style: 'normal',
    },
    {
      path: '../fonts/URWGeometricExtraLight.otf',
      weight: '200',
      style: 'normal',
    },
  ],
  variable: '--font-urw-geometric',
});
