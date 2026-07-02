export default function PrivacyPolicy() {
  return (
    <div className="container" style={{ padding: 'var(--space-10) 0', maxWidth: '800px', lineHeight: 'var(--line-height-relaxed)' }}>
      <h1 style={{ fontSize: 'var(--font-size-3xl)', fontWeight: 'bold', marginBottom: 'var(--space-6)' }}>Privacy Policy</h1>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)', color: 'var(--color-text-secondary)' }}>
        <p>Last updated: July 2026</p>

        <section>
          <h2 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: 'var(--space-3)' }}>1. Information We Collect</h2>
          <p>We collect information that you provide directly to us, including when you create an account, update your profile, use the interactive features of our services, make a purchase, request customer support, or otherwise communicate with us. The types of information we may collect include your name, email address, postal address, mobile phone number, credit card information, and any other information you choose to provide.</p>
        </section>

        <section>
          <h2 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: 'var(--space-3)' }}>2. How We Use Your Information</h2>
          <p>We use the information we collect to provide, maintain, and improve our services, such as to administer your account, process your transactions, send you technical notices, updates, security alerts, and support and administrative messages.</p>
        </section>

        <section>
          <h2 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: 'var(--space-3)' }}>3. Sharing of Information</h2>
          <p>We may share information about you as follows or as otherwise described in this Privacy Policy: With vendors, consultants, event organizers, and other service providers who need access to such information to carry out work on our behalf.</p>
        </section>

        <section>
          <h2 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: 'var(--space-3)' }}>4. Security</h2>
          <p>EventAdda takes reasonable measures to help protect information about you from loss, theft, misuse and unauthorized access, disclosure, alteration and destruction. We use industry-standard encryption for all payment transactions.</p>
        </section>

        <section>
          <h2 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: 'var(--space-3)' }}>5. Contact Us</h2>
          <p>If you have any questions about this Privacy Policy, please contact us at privacy@eventadda.com.</p>
        </section>
      </div>
    </div>
  );
}
