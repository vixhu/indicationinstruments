import { NextResponse } from 'next/server';
import { PRODUCTS_API_BASE } from '@/lib/products';

export async function GET() {
  try {
    const res = await fetch(`${PRODUCTS_API_BASE}/products/`, {
      next: { revalidate: 60 },
    });
    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (error) {
    console.error("Products API Proxy Error:", error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}
