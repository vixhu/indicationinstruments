import { NextResponse } from 'next/server';

export async function GET() {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss xmlns:g="http://base.google.com/ns/1.0" version="2.0">
  <channel>
    <title>Indication Instruments Test Feed</title>
    <link>https://indication-new.vercel.app</link>
    <description>Test product feed for SmartSupp</description>
    <item>
      <g:id>TEST-GAUGE-001</g:id>
      <g:title>SmartTest J1939 Gauge</g:title>
      <g:description>A dummy J1939 digital gauge created specifically for testing the Indication SmartSupp product feed.</g:description>
      <g:link>https://indication-new.vercel.app/products/test-j1939-gauge</g:link>
      <g:image_link>https://placehold.co/600x400/png</g:image_link>
      <g:price>4999.00 INR</g:price>
      <g:availability>in stock</g:availability>
    </item>
    <item>
      <g:id>TEST-GAUGE-002</g:id>
      <g:title>SmartTest Analog Gauge</g:title>
      <g:description>A dummy analog industrial gauge for testing product search, descriptions, pricing and availability.</g:description>
      <g:link>https://indication-new.vercel.app/products/test-analog-gauge</g:link>
      <g:image_link>https://placehold.co/600x400/png</g:image_link>
      <g:price>2499.00 INR</g:price>
      <g:availability>in stock</g:availability>
    </item>
    <item>
      <g:id>TEST-SENSOR-001</g:id>
      <g:title>SmartTest Temperature Sensor</g:title>
      <g:description>A dummy industrial temperature sensor used to test SmartSupp's ability to retrieve product information.</g:description>
      <g:link>https://indication-new.vercel.app/products/test-temperature-sensor</g:link>
      <g:image_link>https://placehold.co/600x400/png</g:image_link>
      <g:price>1999.00 INR</g:price>
      <g:availability>out of stock</g:availability>
    </item>
  </channel>
</rss>`;

  return new NextResponse(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}
