/**
 * Google Apps Script that appends each website lead as a row in a Google Sheet,
 * and each chat question and answer to a "Chats" tab. Match a chat to a lead by
 * the Chat ID in the lead's message.
 *
 * After changing this file: Deploy > Manage deployments > edit > New version,
 * which keeps the same URL.
 *
 * Setup:
 *  1. Create a Google Sheet. Open Extensions > Apps Script and paste this file.
 *  2. Change SECRET below to a long random string.
 *  3. Deploy > New deployment > type "Web app".
 *       Execute as: Me.   Who has access: Anyone.
 *  4. Copy the Web app URL.
 *  5. Give the lead Worker these two secrets (see worker/wrangler.toml):
 *       SHEETS_WEBHOOK_URL = the Web app URL
 *       SHEETS_SECRET      = the same string as SECRET below
 */
var SECRET = "change-me";
var HEADERS = [
  "Received", "Name", "Email", "Inquiry type", "Service requested", "Subject",
  "Message", "Source", "Medium", "Campaign", "Term", "Content", "Click id",
  "Referrer", "Landing page", "Status", "Lead id"
];

function doPost(e) {
  var data;
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    return out({ ok: false });
  }
  if (data.secret !== SECRET) return out({ ok: false });

  if (data.type === "chat") return saveChat(data);

  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);

  var a = data.attribution || {};
  sheet.appendRow([
    data.receivedAt, data.name, data.email, data.inquiryType, data.offer,
    data.subject, data.message, a.source, a.medium, a.campaign, a.term,
    a.content, a.clickId, a.referrer, a.landingPath, "New", data.id
  ].map(asText));
  return out({ ok: true });
}

function saveChat(data) {
  var book = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = book.getSheetByName("Chats") || book.insertSheet("Chats", book.getSheets().length);
  if (sheet.getLastRow() === 0) sheet.appendRow(["Received", "Chat ID", "Question", "Reply"]);
  sheet.appendRow([data.receivedAt, data.chatId, data.question, data.reply].map(asText));
  return out({ ok: true });
}

/** Stops text a visitor typed from running as a spreadsheet formula. */
function asText(value) {
  return typeof value === "string" && /^[=+\-@]/.test(value) ? "'" + value : value;
}

function out(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
