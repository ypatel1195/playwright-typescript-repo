import * as fs from 'fs';
import * as path from 'path';

export interface LoginCredentials {
  email: string;
  password: string;
}

export function readCsvFile(filePath: string): LoginCredentials[] {
  const absolutePath = path.resolve(__dirname, '..', filePath);
  const fileContent = fs.readFileSync(absolutePath, 'utf-8');
  const lines = fileContent.split('\n').filter(line => line.trim() !== '');
  
  // Skip header row
  const dataLines = lines.slice(1);
  
  const credentials: LoginCredentials[] = [];
  
  for (const line of dataLines) {
    const values = line.split(',').map(val => val.trim());
    
    if (values.length >= 2) {
      credentials.push({
        email: values[0] || '',
        password: values[1] || '',
      });
    }
  }
  
  return credentials;
}
