'use client';

import React from 'react';
import Image from 'next/image';

const AGENT_ID = process.env.NEXT_PUBLIC_REALSCOUT_AGENT_ID || 'QWdlbnQtMjI1MDUw';

export default function HomeEvaluationSection() {
  return (
    <section id="home-valuation" className="relative overflow-hidden bg-ink-950">
      <Image
        src="/images/home/valuation-redrock-sunrise.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
        aria-hidden
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink-950/80 via-ink-950/60 to-ink-950/85" aria-hidden />
      <div className="relative z-10 mx-auto max-w-[1200px] px-8 py-20 lg:py-28">
        <div className="text-center mb-10">
          <h2 className="font-primary text-4xl font-medium text-ivory lg:text-5xl mb-4">
            What&apos;s Your Home Worth in The Vistas Summerlin?
          </h2>
          <p className="text-xl text-ivory/85 max-w-3xl mx-auto">
            Enter your address below to open the live RealScout valuation widget.
          </p>
        </div>

        <div className="max-w-3xl mx-auto valuation-widget-card bg-white rounded-2xl shadow-2xl p-8 border border-white/20">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Instant Home Value</h3>
            <p className="text-gray-600">Live valuation tool powered by current MLS context.</p>
          </div>

          {React.createElement('realscout-home-value', {
            'agent-encoded-id': AGENT_ID,
            class: 'valuation-widget-element',
            suppressHydrationWarning: true,
          })}
        </div>
      </div>
    </section>
  );
}
