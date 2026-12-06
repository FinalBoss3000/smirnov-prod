// Google Apps Script - deymzzz prod. contact form -> email
//
// HOW TO DEPLOY:
// 1. script.google.com -> New project -> delete everything -> paste this file -> Save
// 2. Pick testEmail in the function menu -> Run -> allow the permissions (once)
// 3. Deploy -> New deployment -> type: Web app
//    Execute as: Me  |  Who has access: Anyone  -> Deploy
// 4. Copy the Web app URL (ends with /exec) into src/content/site.js as FORM_ENDPOINT
// 5. Later edits: Deploy -> Manage deployments -> Edit -> Version: New version -> Deploy (same URL)
//
// Hebrew text is written as \u codes so copy-paste cannot scramble it.

var TO = 'contactspve@gmail.com';

function doGet(e) {
  try {
    var p = (e && e.parameter) || {};
    var name    = clean(p.name)    || '\u05dc\u05d0 \u05e6\u05d5\u05d9\u05df';
    var phone   = clean(p.phone)   || '\u05dc\u05d0 \u05e6\u05d5\u05d9\u05df';
    var email   = clean(p.email);
    var message = clean(p.message) || '(\u05dc\u05dc\u05d0 \u05d4\u05d5\u05d3\u05e2\u05d4)';

    var mail = {
      to: TO,
      subject: '\u05e4\u05e0\u05d9\u05d9\u05d4 \u05d7\u05d3\u05e9\u05d4 \u05de\u05d4\u05d0\u05ea\u05e8 deymzzz prod. - ' + name,
      body: [
        '\u05e4\u05e0\u05d9\u05d9\u05d4 \u05d7\u05d3\u05e9\u05d4 \u05de\u05d8\u05d5\u05e4\u05e1 \u05d9\u05e6\u05d9\u05e8\u05ea \u05d4\u05e7\u05e9\u05e8 \u05d1\u05d0\u05ea\u05e8.',
        '',
        '\u05e9\u05dd: ' + name,
        '\u05d8\u05dc\u05e4\u05d5\u05df: ' + phone,
        '\u05d0\u05d9\u05de\u05d9\u05d9\u05dc: ' + (isEmail(email) ? email : '\u05dc\u05d0 \u05e6\u05d5\u05d9\u05df'),
        '',
        '\u05d4\u05d5\u05d3\u05e2\u05d4:',
        message
      ].join('\n')
    };
    if (isEmail(email)) mail.replyTo = email;

    MailApp.sendEmail(mail);
    return json({ success: true });
  } catch (err) {
    return json({ success: false, error: String(err) });
  }
}

function clean(v) { return v ? String(v).trim().slice(0, 5000) : ''; }

function isEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v || ''); }

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// Run once by hand to give the script permission to send email
function testEmail() {
  MailApp.sendEmail({
    to: TO,
    subject: 'deymzzz prod. - test',
    body: '\u05d0\u05dd \u05d4\u05de\u05d9\u05d9\u05dc \u05d4\u05d6\u05d4 \u05d4\u05d2\u05d9\u05e2, \u05d4\u05e1\u05e7\u05e8\u05d9\u05e4\u05d8 \u05de\u05d7\u05d5\u05d1\u05e8.'
  });
}
