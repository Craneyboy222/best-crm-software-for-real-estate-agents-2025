import fs from 'fs';
import path from 'path';

export const readFile = (filePath) => {
  return fs.promises.readFile(path.resolve(__dirname, filePath), 'utf8');
};

export const writeFile = (filePath, data) => {
  return fs.promises.writeFile(path.resolve(__dirname, filePath), data);
};