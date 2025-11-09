import { Product } from '../types/product';

function parseCSVLine(line: string): string[] {
  const values: string[] = [];
  let currentValue = '';
  let insideQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];

    if (char === '"') {
      if (insideQuotes && line[i + 1] === '"') {
        currentValue += '"';
        i++;
      } else {
        insideQuotes = !insideQuotes;
      }
    } else if (char === ',' && !insideQuotes) {
      values.push(currentValue.trim().replace(/^"|"$/g, ''));
      currentValue = '';
    } else {
      currentValue += char;
    }
  }

  values.push(currentValue.trim().replace(/^"|"$/g, ''));
  return values;
}

export async function parseProductsCSV(csvUrl: string): Promise<Product[]> {
  try {
    const response = await fetch(csvUrl);
    const csvText = await response.text();

    const lines = csvText.split('\n').filter(line => line.trim());
    if (lines.length < 2) return [];

    const headerLine = lines[0];
    const headers = parseCSVLine(headerLine);

    const nameIndex = headers.indexOf('Name');
    const categoryIndex = headers.indexOf('Category');
    const imageUrlIndex = headers.indexOf('ImageUrl');
    const descriptionIndex = headers.indexOf('Description (English)');

    if (nameIndex === -1 || categoryIndex === -1 || imageUrlIndex === -1 || descriptionIndex === -1) {
      console.error('CSV headers not found:', headers);
      return [];
    }

    const products: Product[] = [];
    let i = 1;

    while (i < lines.length) {
      let currentLine = lines[i];

      let quoteCount = (currentLine.match(/"/g) || []).length;
      while (quoteCount % 2 !== 0 && i + 1 < lines.length) {
        i++;
        currentLine += '\n' + lines[i];
        quoteCount = (currentLine.match(/"/g) || []).length;
      }

      const values = parseCSVLine(currentLine);

      if (values.length > Math.max(nameIndex, categoryIndex, imageUrlIndex, descriptionIndex)) {
        const product: Product = {
          name: values[nameIndex]?.trim() || '',
          category: values[categoryIndex]?.trim() || '',
          imageUrl: values[imageUrlIndex]?.trim() || '',
          description: values[descriptionIndex]?.trim().replace(/\n+/g, '\n\n') || '',
        };

        if (product.name && product.imageUrl) {
          products.push(product);
        }
      }

      i++;
    }

    console.log(`Parsed ${products.length} products from CSV`);
    return products;
  } catch (error) {
    console.error('Error parsing CSV:', error);
    return [];
  }
}
