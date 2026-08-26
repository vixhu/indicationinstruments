export default function TestAnalogGaugePage() {
  return (
    <div style={{ padding: '80px 20px', maxWidth: '800px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <h1>SmartTest Analog Gauge</h1>
      <p style={{ fontSize: '1.2rem', color: '#555' }}>
        A dummy analog industrial gauge for testing product search, descriptions, pricing and availability.
      </p>
      <div style={{ margin: '20px 0' }}>
        <p><strong>Price:</strong> ₹2,499.00 INR</p>
        <p><strong>Availability:</strong> <span style={{ color: 'green' }}>in stock</span></p>
        <p><strong>Product ID:</strong> TEST-GAUGE-002</p>
      </div>
      <img 
        src="https://placehold.co/600x400/png" 
        alt="SmartTest Analog Gauge placeholder" 
        style={{ maxWidth: '100%', borderRadius: '8px' }} 
      />
    </div>
  );
}
