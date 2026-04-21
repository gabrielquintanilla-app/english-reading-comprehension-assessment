/**
 * Google Apps Script – Reading Comprehension Assessment
 * Crea automáticamente un Google Sheet en Drive y guarda cada respuesta como una fila.
 *
 * SETUP:
 *  1. Pega este código en script.google.com (proyecto nuevo).
 *  2. Ejecuta la función createSpreadsheet() UNA VEZ manualmente para crear la hoja.
 *  3. Deploy → Nueva implementación → Aplicación web
 *     - Ejecutar como: Yo
 *     - Quién tiene acceso: Cualquier persona
 *  4. Copia la URL del Web App y pégala en js/app.js (constante SHEETS_URL).
 */

const SPREADSHEET_NAME = 'RCL – Reading Comprehension Assessment Results';
const SHEET_NAME       = 'Responses';

/* ── Obtener o crear el spreadsheet ─────────────────────────── */
function getSpreadsheet() {
  const props = PropertiesService.getScriptProperties();
  let ssId    = props.getProperty('SPREADSHEET_ID');

  if (ssId) {
    try {
      return SpreadsheetApp.openById(ssId);
    } catch (e) {
      // ID guardado ya no existe, crear uno nuevo
    }
  }

  // Crear nuevo spreadsheet en Drive raíz
  const ss = SpreadsheetApp.create(SPREADSHEET_NAME);
  props.setProperty('SPREADSHEET_ID', ss.getId());
  Logger.log('Spreadsheet creado: ' + ss.getUrl());
  return ss;
}

/* ── Ejecutar MANUALMENTE una sola vez para inicializar ─────── */
function createSpreadsheet() {
  const ss    = getSpreadsheet();
  let   sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  Logger.log('URL del spreadsheet: ' + ss.getUrl());
  // Muestra la URL en el log de Apps Script (Ejecutar → Ver registros)
}

/* ── Endpoint POST (recibe datos de la app) ──────────────────── */
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    appendRow(data);
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'ok' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService
    .createTextOutput('RCL Assessment endpoint activo.')
    .setMimeType(ContentService.MimeType.TEXT);
}

/* ── Guardar fila ────────────────────────────────────────────── */
function appendRow(data) {
  const ss    = getSpreadsheet();
  let   sheet = ss.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }

  // Escribir encabezados si la hoja está vacía
  if (sheet.getLastRow() === 0) {
    writeHeaders(sheet, data);
  }

  const keys   = Object.keys(data);
  const values = keys.map(k => (data[k] !== undefined && data[k] !== null) ? data[k] : '');
  sheet.appendRow(values);

  // Auto-ajustar columnas la primera vez
  if (sheet.getLastRow() === 2) {
    sheet.autoResizeColumns(1, keys.length);
  }
}

function writeHeaders(sheet, data) {
  const headers = Object.keys(data).map(k => friendlyHeader(k));
  sheet.appendRow(headers);

  const range = sheet.getRange(1, 1, 1, headers.length);
  range.setBackground('#003087');
  range.setFontColor('#ffffff');
  range.setFontWeight('bold');
  range.setFontSize(10);
  sheet.setFrozenRows(1);
}

function friendlyHeader(key) {
  const map = {
    timestamp:          'Timestamp',
    name:               'Nombre del estudiante',
    grade:              'Año / Curso',
    date:               'Fecha',
    gender:             'Género',
    text_order:         'Orden de textos presentados',
    partA_total:        'Parte A Total (/50)',
    partA_literal:      'Parte A Literal (/15)',
    partA_inferential:  'Parte A Inferencial (/15)',
    partA_tf:           'Parte A V/F (/20)',
    partA_level:        'Nivel Parte A',
    text1_score:        'Texto 1 (/10)',
    text2_score:        'Texto 2 (/10)',
    text3_score:        'Texto 3 (/10)',
    text4_score:        'Texto 4 (/10)',
    text5_score:        'Texto 5 (/10)',
    inclusive_total:    'Total Lenguaje Inclusivo',
    inclusive_avg:      'Promedio Inclusivo (/10)',
    traditional_total:  'Total Lenguaje Tradicional',
    traditional_avg:    'Promedio Tradicional (/10)',
    partB_d1:           'Parte B Dimensión 1 (/35)',
    partB_d2:           'Parte B Dimensión 2 (/40)',
    partB_d3:           'Parte B Dimensión 3 (/35)',
    partB_total:        'Parte B Total (/110)',
    partB_level:        'Nivel Parte B'
  };
  return map[key] || key;
}
