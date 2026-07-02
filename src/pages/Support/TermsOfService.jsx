export default function TermsOfService() {
  return (
    <div className="container" style={{ padding: 'var(--space-10) 0', maxWidth: '800px', lineHeight: 'var(--line-height-relaxed)' }}>
      <h1 style={{ fontSize: 'var(--font-size-3xl)', fontWeight: 'bold', marginBottom: 'var(--space-6)' }}>Terms of Service</h1>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)', color: 'var(--color-text-secondary)' }}>
        <p>Last updated: July 2026</p>

        <section>
          <h2 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: 'var(--space-3)' }}>1. Agreement to Terms</h2>
          <p>By viewing or using EventAdda, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this site.</p>
        </section>

        <section>
          <h2 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: 'var(--space-3)' }}>2. Booking & Payments</h2>
          <p>All bookings made through EventAdda are subject to availability and acceptance by the event organizer. You agree to provide current, complete, and accurate purchase and account information for all purchases made via the Site. Prices are inclusive of applicable taxes unless stated otherwise.</p>
        </section>

        <section>
          <h2 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: 'var(--space-3)' }}>3. Cancellations & Refunds</h2>
          <p>Cancellation policies vary by event and are set by the event organizer. Please review the specific cancellation policy presented during the booking process. EventAdda's service fees are non-refundable unless the event is cancelled by the organizer.</p>
        </section>

        <section>
          <h2 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: 'var(--space-3)' }}>4. User Account Responsibilities</h2>
          <p>You are responsible for maintaining the confidentiality of your account and password and for restricting access to your computer or device. You agree to accept responsibility for all activities that occur under your account or password.</p>
        </section>
      </div>
    </div>
  );
}
