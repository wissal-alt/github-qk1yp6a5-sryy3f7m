export interface Collection {
  category: string;
  imageUrl: string;
}

export async function parseCollectionsCSV(csvUrl: string): Promise<Collection[]> {
  try {
    const response = await fetch(csvUrl);
    const csvText = await response.text();

    const lines = csvText.split('\n').filter(line => line.trim());
    if (lines.length < 2) return [];

    const collections: Collection[] = [];

    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].split(',');

      if (values.length >= 2) {
        const category = values[0]?.trim() || '';
        const imageUrl = values[1]?.trim() || '';

        if (category && imageUrl) {
          collections.push({
            category,
            imageUrl,
          });
        }
      }
    }

    return collections;
  } catch (error) {
    console.error('Error parsing collections CSV:', error);
    return [];
  }
}
