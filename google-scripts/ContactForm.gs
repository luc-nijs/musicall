/**
 * MusicALL website: contact form receiver
 *
 * Installation (once):
 *  1. Make a new Google Sheet, e.g. "MusicALL_contact".
 *  2. In that sheet: Extensions > Apps Script. Delete what is there, paste this whole file, save.
 *  3. Deploy > New deployment > type "Web app".
 *     Execute as: Me.  Who has access: Anyone.  Deploy, and allow the permissions it asks for.
 *  4. Copy the "Web app URL" (ends in /exec) and give it to Claude for the website.
 *
 * Changing this script later: Deploy > Manage deployments > pencil > Version: New version > Deploy.
 * Not "New deployment": that makes a new address and the website would still use the old one.
 *
 * Every message is saved as a row in the first tab of the sheet and emailed to RECIPIENTS.
 * "Reply" in that email goes straight to the visitor.
 */
const RECIPIENTS = ['kyriaki.pafiou@uni.lu', 'potheini.vaiouli@uni.lu'];
const SUBJECT = 'MusicALL website: message from ';
const MAX_MESSAGE = 5000;

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents || '{}');
    const name = clean(d.name, 120);
    const email = clean(d.email, 200);
    const role = clean(d.role, 80);
    const message = String(d.message || '').trim().slice(0, MAX_MESSAGE);

    // Spam robots fill in the hidden "website" field, or send the form within seconds.
    if (d.website || Number(d.elapsed) < 3000) return reply({ ok: true });

    if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return reply({ ok: false, error: 'missing' });
    }

    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) sheet.appendRow(['Received', 'Name', 'Email', 'I am', 'Message']);
    // A leading ' keeps Sheets from reading a message that starts with = as a formula.
    sheet.appendRow([new Date(), safe(name), safe(email), safe(role), safe(message)]);

    MailApp.sendEmail({
      to: RECIPIENTS.join(','),
      replyTo: email,
      subject: SUBJECT + name,
      body: 'Name: ' + name + '\nEmail: ' + email + (role ? '\nI am: ' + role : '') +
            '\n\n' + message + '\n\n(Sent with the contact form on the MusicALL website.)',
    });
    return reply({ ok: true });
  } catch (err) {
    console.error(err);
    return reply({ ok: false, error: 'server' });
  }
}

function clean(s, max) { return String(s || '').replace(/\s+/g, ' ').trim().slice(0, max); }
function safe(s) { return /^[=+\-@]/.test(s) ? "'" + s : s; }
function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
