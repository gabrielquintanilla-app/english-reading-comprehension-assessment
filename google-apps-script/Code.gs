/**
 * Google Apps Script – Reading Comprehension Assessment
 * Receives POST requests from the web app and appends data to a Google Sheet.
 *
 * SETUP:
 *  1. Open script.google.com and create a new project.
 *  2. Paste this entire file.
 *  3. Click Deploy → New deployment → Web App.
 *     - Execute as: Me
 *     - Who has access: Anyone
 *  4. Copy the Web App URL and paste it into js/app.js (SHEETS_URL constant).
 */

const SHEET_NAME = 'Responses';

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
    .createTextOutput('Reading Comprehension Assessment – endpoint active.')
    .setMimeType(ContentService.MimeType.TEXT);
}

function appendRow(data) {
  const ss    = SpreadsheetApp.getActiveSpreadsheet();
  let   sheet = ss.getSheetByName(SHEET_NAME);

  // Create sheet and headers on first run
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    writeHeaders(sheet, data);
  } else if (sheet.getLastRow() === 0) {
    writeHeaders(sheet, data);
  }

  const keys   = Object.keys(data);
  const values = keys.map(k => data[k] !== undefined && data[k] !== null ? data[k] : '');
  sheet.appendRow(values);
}

function writeHeaders(sheet, data) {
  const headers = Object.keys(data).map(k => friendlyHeader(k));
  sheet.appendRow(headers);

  // Style header row
  const headerRange = sheet.getRange(1, 1, 1, headers.length);
  headerRange.setBackground('#003087');
  headerRange.setFontColor('#ffffff');
  headerRange.setFontWeight('bold');
  headerRange.setFontSize(10);
  sheet.setFrozenRows(1);
}

function friendlyHeader(key) {
  const map = {
    timestamp:          'Timestamp',
    name:               'Student Name',
    grade:              'Grade',
    date:               'Test Date',
    gender:             'Gender',
    text_order:         'Text Presentation Order',
    partA_total:        'Part A Total (/50)',
    partA_literal:      'Part A Literal (/15)',
    partA_inferential:  'Part A Inferential (/15)',
    partA_tf:           'Part A T/F (/20)',
    partA_level:        'Part A Level',
    text1_score:        'Text 1 Score (/10)',
    text2_score:        'Text 2 Score (/10)',
    text3_score:        'Text 3 Score (/10)',
    text4_score:        'Text 4 Score (/10)',
    text5_score:        'Text 5 Score (/10)',
    inclusive_total:    'Inclusive Texts Total',
    inclusive_avg:      'Inclusive Texts Avg (/10)',
    traditional_total:  'Traditional Texts Total',
    traditional_avg:    'Traditional Texts Avg (/10)',
    partB_d1:           'Part B Dimension 1 (/35)',
    partB_d2:           'Part B Dimension 2 (/40)',
    partB_d3:           'Part B Dimension 3 (/35)',
    partB_total:        'Part B Total (/110)',
    partB_level:        'Part B Level'
  };
  return map[key] || key;
}
