import { Product } from '../types/product';

export async function parseProductsCSV(csvUrl: string): Promise<Product[]> {
  try {
    const response = await fetch(csvUrl);
    const csvText = await response.text();

    const lines = csvText.split('\n').filter(line => line.trim());
    const headers = lines[0].split(',').map(h => h.trim());

    const nameIndex = headers.indexOf('Name');
    const categoryIndex = headers.indexOf('Category');
    const imageUrlIndex = headers.indexOf('ImageUrl');
    const descriptionIndex = headers.indexOf('Description (English)');

    const products: Product[] = [];

    for (let i = 1; i < lines.length; i++) {
      const values: string[] = [];
      let currentValue = '';
      let insideQuotes = false;

      for (let char of lines[i]) {
        if (char === '"') {
          insideQuotes = !insideQuotes;
        } else if (char === ',' && !insideQuotes) {
          values.push(currentValue.trim());
          currentValue = '';
        } else {
          currentValue += char;
        }
      }
      values.push(currentValue.trim());

      if (values.length >= 4) {
        products.push({
          name: values[nameIndex] || '',
          category: values[categoryIndex] || '',
          imageUrl: values[imageUrlIndex] || '',
          description: values[descriptionIndex] || '',
        });
      }
    }

    return products;
  } catch (error) {
    console.error('Error parsing CSV:', error);
    return [];
  }
}
