function onOpen() {
  var ui = SpreadsheetApp.getUi();
  ui.createMenu('Generate PDFs')
      .addItem('Open PDF Generator', 'openDialog')
      .addToUi();
}

function openDialog() {
  // Opens the Index.html interface securely inside Google Sheets
  var html = HtmlService.createHtmlOutputFromFile('Index')
      .setWidth(600)
      .setHeight(600)
      .setTitle("Report Card Generator");
      
  SpreadsheetApp.getUi()
      .showModalDialog(html, 'Generate PDFs From Template');
}

// Function to fetch all data from the active sheet to give to the interface
function getSheetData() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  // Gets all displayed text values into a 2D array
  var data = sheet.getDataRange().getDisplayValues();
  return data; 
}
