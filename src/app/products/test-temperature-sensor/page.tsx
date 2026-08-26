export default function TestTemperatureSensorPage() {
  return (
    <div style={{ padding: '80px 20px', maxWidth: '800px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <h1>SmartTest Temperature Sensor</h1>
      <p style={{ fontSize: '1.2rem', color: '#555' }}>
        A dummy industrial temperature sensor used to test SmartSupp's ability to retrieve product information.
      </p>
      <div style={{ margin: '20px 0' }}>
        <p><strong>Price:</strong> ₹1,999.00 INR</p>
        <p><strong>Availability:</strong> <span style={{ color: 'red' }}>out of stock</span></p>
        <p><strong>Product ID:</strong> TEST-SENSOR-001</p>
      </div>
      <img 
        src="https://placehold.co/600x400/png" 
        alt="SmartTest Temperature Sensor placeholder" 
        style={{ maxWidth: '100%', borderRadius: '8px' }} 
      />
    </div>
  );
}
