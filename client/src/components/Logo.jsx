/**
 * Vins Fashion logo.
 * variant: 'full' (mark + wordmark), 'mark' (monogram only), 'stacked', 'responsive' (mark on phones, full on larger screens).
 */
export default function Logo({ variant = 'responsive', className = '', alt = 'Vins Fashion' }) {
  if (variant === 'mark') {
    return <img className={`brand-logo brand-logo-mark ${className}`} src="/logo-mark.svg" alt={alt} width="200" height="200" />;
  }
  if (variant === 'stacked') {
    return <img className={`brand-logo brand-logo-stacked ${className}`} src="/logo-stacked.svg" alt={alt} width="520" height="470" />;
  }
  if (variant === 'full') {
    return <img className={`brand-logo brand-logo-full ${className}`} src="/logo-full.svg" alt={alt} />;
  }
  return (
    <span className={`brand-logo-responsive ${className}`}>
      <img className="brand-logo brand-logo-mark" src="/logo-mark.svg" alt="" width="200" height="200" />
      <img className="brand-logo brand-logo-full" src="/logo-full.svg" alt="" />
      <span className="sr-only">{alt}</span>
    </span>
  );
}
