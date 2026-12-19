// Sets animation-delay only. Tailwind's delay-* also delays transitions, which makes
// hover effects lag on the later items of a list.
export const getDelayClass = (index: number) => {
  const delays = [
    '[animation-delay:0ms]',
    '[animation-delay:100ms]',
    '[animation-delay:200ms]',
    '[animation-delay:300ms]',
    '[animation-delay:400ms]',
    '[animation-delay:500ms]',
    '[animation-delay:600ms]',
    '[animation-delay:700ms]',
    '[animation-delay:800ms]',
  ];
  return delays[Math.min(index, delays.length - 1)];
};
