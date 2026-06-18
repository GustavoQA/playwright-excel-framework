const xlsx = require('xlsx');
const path = require('path');

/**
 * Lee datos de una hoja de cálculo Excel y los devuelve como un arreglo de objetos JSON.
 * 
 * @param {string} filePath - Ruta absoluta o relativa al archivo Excel.
 * @param {string} [sheetName] - Nombre de la hoja de cálculo (opcional, lee la primera hoja por defecto).
 * @returns {Array<Object>} Un arreglo de objetos JSON que representan las filas del Excel.
 */
function readExcel(filePath, sheetName) {
  try {
    // Resolver la ruta absoluta
    const absolutePath = path.resolve(filePath);
    
    // Cargar el libro de Excel (Workbook)
    const workbook = xlsx.readFile(absolutePath);
    
    // Obtener la hoja deseada (o la primera si no se especifica)
    const selectedSheetName = sheetName || workbook.SheetNames[0];
    const worksheet = workbook.Sheets[selectedSheetName];
    
    if (!worksheet) {
      throw new Error(`La hoja "${selectedSheetName}" no fue encontrada en el archivo Excel.`);
    }
    
    // Convertir el contenido de la hoja a un array de objetos JSON
    // sheet_to_json utiliza la primera fila como cabeceras (las llaves de los objetos)
    const jsonData = xlsx.utils.sheet_to_json(worksheet, { defval: "" });
    
    return jsonData;
  } catch (error) {
    console.error(`Error al leer el archivo Excel en '${filePath}':`, error);
    throw error;
  }
}

module.exports = { readExcel };
