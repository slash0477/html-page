/**
 * Utility to parse Google Maps links and extract coordinates.
 * Supports:
 * - https://www.google.com/maps/place/36.7528,3.0420
 * - https://www.google.com/maps/@36.7528,3.0420,15z
 * - Direct coordinates: "36.7528, 3.0420"
 */
export function parseGoogleMapsLink(input: string): { lat: number; lon: number } | null {
  // Regex for decimal coordinates
  const coordRegex = /(-?\d+\.\d+)\s*,\s*(-?\d+\.\d+)/;

  // Try direct coordinates first
  const directMatch = input.match(coordRegex);
  if (directMatch) {
    return {
      lat: parseFloat(directMatch[1]),
      lon: parseFloat(directMatch[2]),
    };
  }

  // Try parsing from URL
  try {
    const url = new URL(input);

    // Check for @36.7528,3.0420
    const atMatch = url.pathname.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
    if (atMatch) {
      return {
        lat: parseFloat(atMatch[1]),
        lon: parseFloat(atMatch[2]),
      };
    }

    // Check for search?q=36.7528,3.0420
    const qParam = url.searchParams.get('q');
    if (qParam) {
      const qMatch = qParam.match(coordRegex);
      if (qMatch) {
        return {
          lat: parseFloat(qMatch[1]),
          lon: parseFloat(qMatch[2]),
        };
      }
    }
  } catch (e) {
    // Not a valid URL
  }

  return null;
}
