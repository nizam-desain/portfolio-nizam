/** Z-route mark: a route from a start node (open) to an end node (copper). Decorative. */
export function ZMark({ size = 22 }: { size?: number }) {
  const small = size < 20;
  return (
    <svg className="zm" width={size} height={size} viewBox="0 0 22 22" aria-hidden="true" focusable="false">
      <path d="M4.5 5.5H17.5L4.5 16.5H17.5" fill="none" stroke="currentColor" strokeWidth={small ? 2.1 : 1.7} strokeLinejoin="round" strokeLinecap="round" />
      <circle className="n1" cx="4.5" cy="5.5" r={small ? 2.7 : 2.4} stroke="currentColor" strokeWidth={small ? 1.8 : 1.5} />
      <circle className="n2" cx="17.5" cy="16.5" r={small ? 3 : 2.7} />
    </svg>
  );
}
