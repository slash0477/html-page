import { NextRequest, NextResponse } from 'next/server';
import { parseGoogleMapsLink } from '@/lib/soil-data/maps-parser';
import { fetchSoilGrids, fetchISDASoil } from '@/lib/soil-data/api';

export async function POST(req: NextRequest) {
  try {
    const { url, source } = await req.json();

    const coords = parseGoogleMapsLink(url);
    if (!coords) {
      return NextResponse.json({ error: 'Invalid Google Maps link' }, { status: 400 });
    }

    let data;
    if (source === 'isdasoil') {
      data = await fetchISDASoil(coords.lat, coords.lon);
    } else {
      data = await fetchSoilGrids(coords.lat, coords.lon);
    }

    return NextResponse.json({ coords, data });
  } catch (error) {
    console.error('Soil data API error:', error);
    return NextResponse.json({ error: 'Failed to fetch soil data' }, { status: 500 });
  }
}
