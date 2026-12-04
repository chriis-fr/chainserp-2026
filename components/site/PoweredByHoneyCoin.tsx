/** "Powered by HoneyCoin" lockup for the parts of Chains that move money (payroll payouts, supplier payments,
 *  treasury funding and settlement). Dark tone uses the white-text logo, light tone the original. */
export default function PoweredByHoneyCoin({
  tone = 'dark',
  label = 'Payments powered by',
  className = '',
}: {
  tone?: 'dark' | 'light';
  label?: string;
  className?: string;
}) {
  return (
    <a
      className={`hc-pb hc-pb-${tone} ${className}`.trim()}
      href="https://honeycoin.app"
      target="_blank"
      rel="noopener"
      aria-label={`${label} HoneyCoin`}
    >
      <span className="hc-pb-l">{label}</span>
      {/* eslint-disable-next-line @next/next/no-img-element -- small static partner logo */}
      <img src={tone === 'dark' ? '/partners/honeycoin-white.png' : '/partners/honeycoin.png'} alt="HoneyCoin" width={97} height={16} />
    </a>
  );
}
