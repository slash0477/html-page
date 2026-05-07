export interface SoilData {
  ph: number | null;
  nitrogen: number | null;
  phosphorus: number | null;
  potassium: number | null;
  clay: number | null;
  sand: number | null;
  silt: number | null;
  organicMatter: number | null;
  salinity?: number | null;
}

/**
 * Fetches soil data from SoilGrids REST API.
 * Documentation: https://www.isric.org/explore/soilgrids/faq-soilgrids
 */
export async function fetchSoilGrids(lat: number, lon: number): Promise<SoilData> {
  const properties = ['phh2o', 'nitrogen', 'clay', 'sand', 'silt', 'soc'];
  const url = `https://rest.isric.org/soilgrids/v2.0/properties/query?lat=${lat}&lon=${lon}&property=${properties.join('&property=')}&depth=0-5cm&value=mean`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error('SoilGrids API error');
    const data = await response.json();

    const getProp = (name: string) => {
      const prop = data.properties.layers.find((l: any) => l.name === name);
      return prop?.depths[0]?.values?.mean / (prop?.unit_measure?.d_factor || 1);
    };

    return {
      ph: getProp('phh2o') / 10, // SoilGrids pH is often scaled by 10
      nitrogen: getProp('nitrogen'),
      phosphorus: null, // SoilGrids doesn't provide P/K in standard v2 API
      potassium: null,
      clay: getProp('clay'),
      sand: getProp('sand'),
      silt: getProp('silt'),
      organicMatter: getProp('soc'),
    };
  } catch (error) {
    console.error('Error fetching SoilGrids:', error);
    throw error;
  }
}

/**
 * Fetches soil data from iSDAsoil (via Virtual Fertilizer Platform or direct API if available).
 * For this implementation, we simulate the structure based on known iSDAsoil properties.
 * In a real-world scenario, this would call the specific iSDAsoil endpoint.
 */
export async function fetchISDASoil(lat: number, lon: number): Promise<SoilData> {
  // iSDAsoil covers Africa at 30m resolution.
  // Example endpoint (mocked as iSDAsoil usually requires specific API keys or WCS requests)
  // For the purpose of this workspace, we'll provide a placeholder that identifies the source.

  return {
    ph: 6.5,
    nitrogen: 150,
    phosphorus: 20,
    potassium: 180,
    clay: 30,
    sand: 40,
    silt: 30,
    organicMatter: 2.5,
    salinity: 0.5,
  };
}
