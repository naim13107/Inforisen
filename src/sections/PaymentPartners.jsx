import Reveal from '../components/ui/Reveal'

const epsPartners = [
  { name: 'Visa', src: '/images/paymentpartners/visa.webp' },
  { name: 'Mastercard', src: '/images/paymentpartners/master.webp' },
  { name: 'American Express', src: '/images/paymentpartners/americanex.webp' },
  { name: 'DBBL', src: '/images/paymentpartners/dutchonlyips.png' },
  { name: 'bKash', src: '/images/paymentpartners/bkash.webp' },
  { name: 'Rocket', src: '/images/paymentpartners/rocket.png' },
  { name: 'OK Wallet', src: '/images/paymentpartners/ok.png' },
  { name: 'Nagad', src: '/images/paymentpartners/nagad.webp' },
  { name: 'Trust Axiata', src: '/images/paymentpartners/trust.png' },
  { name: 'Meghna Pay', src: '/images/paymentpartners/meghnaonlyips.png' },
  { name: 'Nagad Alt', src: '/images/paymentpartners/nagad.webp' },
  { name: 'MCash', src: '/images/paymentpartners/mcash.png' },
  { name: 'Upay', src: '/images/paymentpartners/upay.png' },
  { name: 'CellFin', src: '/images/paymentpartners/cell.png' },
]

export default function PaymentPartners() {
  return (
    <section className="relative isolate overflow-hidden py-14 sm:py-16 bg-[#050505]">
      {/* Container enforcing the SAME width for both sections */}
      <div className="mx-auto flex w-full max-w-[900px] flex-col gap-16 px-4">
        
        {/* ================= TOP SECTION: VERIFIED BY PAY STATION ================= */}
        <Reveal className="w-full">
          <img
            src="/images/payment-partners-grid.png"
            alt="Verified by Pay Station and payment partners"
            className="w-full h-auto object-contain"
            loading="lazy"
          />
        </Reveal>

        {/* ================= BOTTOM SECTION: PAY WITH EPS ================= */}
        <Reveal className="w-full">
          {/* Outer Glowing Border Container */}
          <div className="relative rounded-xl border border-[#ff6a00]/40 bg-[#0d0d0e] px-4 pb-4 pt-8 sm:px-6">
            
            {/* Title Overlapping the Border */}
            <div className="absolute -top-[14px] left-4 flex items-center gap-2 bg-[#050505] px-2 sm:left-6">
              <span className="text-[15px] font-semibold text-[#2dd4bf]">Pay With</span>
              <span className="text-2xl font-black italic tracking-tighter text-[#e2136e]">EPS</span>
            </div>

            {/* 7-Column Grid, perfectly distributing 14 items into 2 rows */}
            <div className="mt-2 grid grid-cols-4 gap-2.5 sm:grid-cols-7 sm:gap-3">
              {epsPartners.map((p, i) => (
                <div 
                  key={`eps-${i}`} 
                  className="flex aspect-[4/3] items-center justify-center rounded border border-white/5 bg-[#161617] p-1.5 transition-colors hover:border-[#ff6a00]/40"
                >
                  <img 
                    src={p.src} 
                    alt={p.name} 
                    className="max-h-full w-full object-contain"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  )
}