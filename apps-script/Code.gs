/**
 * Stix and Codes - Job application handler
 *
 * Receives applications posted as JSON from /apply on the website,
 * validates them, writes them to this spreadsheet, and emails both the
 * applicant and the Stix and Codes team.
 *
 * Setup: see apps-script/SETUP.md in the website repo for step by step
 * instructions (create the sheet, paste this file, deploy, copy the URL
 * into js/apply.js).
 */

// ---------------------------------------------------------------------
// CONFIG
// ---------------------------------------------------------------------

// Where application notifications are sent.
var NOTIFY_EMAIL = 'stixandcodesacademy@gmail.com';

// Keep this in sync, by hand, with js/roles.js on the website. This is a
// separate project, so it cannot share that file directly.
var ROLES = {
  'game-dev': {
    title: 'Game Development Tutor',
    sheetName: 'Game Dev Tutor',
    open: true,
    closesOn: '2027-01-07T23:59:00+01:00', // 7 Jan 2027, 23:59 WAT (UTC+1)
    extraColumns: [
      { key: 'python_level', header: 'Python Skill Level' },
      { key: 'tools', header: 'Tools Used' },
      { key: 'tools_other_text', header: 'Tools - Other (detail)' },
      { key: 'demo_class', header: 'Willing to Teach Demo Class' },
    ],
  },
  'web-app-dev': {
    title: 'Web and App Development Tutor',
    sheetName: 'Web App Dev Tutor',
    open: true,
    closesOn: '2027-01-07T23:59:00+01:00', // 7 Jan 2027, 23:59 WAT (UTC+1)
    extraColumns: [
      { key: 'web_skill_level', header: 'HTML/CSS/JS Skill Level' },
      { key: 'other_tools', header: 'Other Tools or Frameworks' },
      { key: 'app_description', header: 'App Description' },
      { key: 'demo_class', header: 'Willing to Teach Demo Class' },
    ],
  },
};

var COMMON_COLUMNS = [
  { key: 'full_name', header: 'Full Name' },
  { key: 'email', header: 'Email' },
  { key: 'phone', header: 'Phone/WhatsApp' },
  { key: 'location', header: 'Location' },
  { key: 'cv_link', header: 'CV Link' },
  { key: 'linkedin', header: 'LinkedIn' },
  { key: 'portfolio_links', header: 'Portfolio/Project Links' },
  { key: 'experience_years', header: 'Years of Experience' },
  { key: 'experience_description', header: 'Experience Description' },
  { key: 'teaching_experience', header: 'Teaching Experience' },
  { key: 'lagos_availability', header: 'Lagos In-Person Availability' },
  { key: 'why_stix', header: 'Why Stix and Codes' },
  { key: 'additional_notes', header: 'Additional Notes' },
];

var ALL_APPLICATIONS_SHEET = 'All Applications';

// ---------------------------------------------------------------------
// ENTRY POINTS
// ---------------------------------------------------------------------

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);

    // Honeypot: real applicants never see or fill this field. If it has a
    // value, pretend everything is fine and do nothing else.
    if (data.website) {
      return jsonOutput({ ok: true });
    }

    var validation = validateApplication(data);
    if (!validation.ok) {
      return jsonOutput({ ok: false, error: validation.error });
    }

    var lock = LockService.getScriptLock();
    lock.waitLock(30000);
    try {
      writeApplication(data);
      sendNotifyEmail(data);
      sendConfirmationEmail(data);
    } finally {
      lock.releaseLock();
    }

    return jsonOutput({ ok: true });
  } catch (err) {
    return jsonOutput({ ok: false, error: 'Something went wrong on our end. Please try again or email us.' });
  }
}

function doGet() {
  return ContentService.createTextOutput('Stix and Codes application endpoint is running.');
}

// ---------------------------------------------------------------------
// VALIDATION
// ---------------------------------------------------------------------

function validateApplication(data) {
  var role = ROLES[data.role];
  if (!role) return { ok: false, error: 'That role could not be found.' };

  if (!role.open) {
    return { ok: false, error: 'This role is no longer accepting applications.' };
  }
  var now = new Date();
  var closes = new Date(role.closesOn);
  if (now.getTime() > closes.getTime()) {
    return { ok: false, error: 'Applications for this role have closed.' };
  }

  var required = [
    'full_name',
    'email',
    'phone',
    'location',
    'cv_link',
    'portfolio_links',
    'experience_years',
    'experience_description',
    'teaching_experience',
    'lagos_availability',
    'why_stix',
  ];
  for (var i = 0; i < required.length; i++) {
    var key = required[i];
    if (!data[key] || String(data[key]).trim() === '') {
      return { ok: false, error: 'Please fill in all required fields and try again.' };
    }
  }

  if (!isValidEmail(data.email)) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }
  if (!isValidUrl(data.cv_link)) {
    return { ok: false, error: 'Please enter a valid CV link.' };
  }
  if (data.linkedin && !isValidUrl(data.linkedin)) {
    return { ok: false, error: 'Please enter a valid LinkedIn link.' };
  }
  var portfolioLinks = String(data.portfolio_links)
    .split(/[\n,]+/)
    .map(function (s) {
      return s.trim();
    })
    .filter(function (s) {
      return s.length > 0;
    });
  var hasValidLink = portfolioLinks.some(isValidUrl);
  if (!hasValidLink) {
    return { ok: false, error: 'Please add at least one valid portfolio or project link.' };
  }

  var extra = data.extra || {};
  if (data.role === 'game-dev') {
    if (!extra.python_level) return { ok: false, error: 'Please choose your Python skill level.' };
    if (!extra.tools || extra.tools.length === 0)
      return { ok: false, error: 'Please select at least one tool you have built games with.' };
    if (extra.demo_class !== 'Yes' && extra.demo_class !== 'No')
      return { ok: false, error: 'Please let us know if you can teach a demo class.' };
  }
  if (data.role === 'web-app-dev') {
    if (!extra.web_skill_level) return { ok: false, error: 'Please choose your HTML, CSS and JavaScript skill level.' };
    if (extra.demo_class !== 'Yes' && extra.demo_class !== 'No')
      return { ok: false, error: 'Please let us know if you can teach a demo class.' };
  }

  return { ok: true };
}

function isValidEmail(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v).trim());
}
function isValidUrl(v) {
  return /^https?:\/\/\S+$/i.test(String(v).trim());
}

// ---------------------------------------------------------------------
// SHEET WRITING
// ---------------------------------------------------------------------

function writeApplication(data) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var role = ROLES[data.role];
  var timestamp = new Date();
  var extraText = formatExtraAnswers(data.role, data.extra || {});

  // "All Applications" tab
  var allHeaders = ['Timestamp', 'Role', 'Role ID']
    .concat(COMMON_COLUMNS.map(function (c) { return c.header; }))
    .concat(['Extra Answers', 'Source', 'Status', 'Notes']);
  var allSheet = getOrCreateSheet(ss, ALL_APPLICATIONS_SHEET, allHeaders);
  var allRow = [timestamp, role.title, data.role]
    .concat(COMMON_COLUMNS.map(function (c) { return data[c.key] || ''; }))
    .concat([extraText, data.page_url || '', 'New', '']);
  allSheet.appendRow(allRow);

  // Role-specific tab
  var roleHeaders = ['Timestamp']
    .concat(COMMON_COLUMNS.map(function (c) { return c.header; }))
    .concat(role.extraColumns.map(function (c) { return c.header; }))
    .concat(['Status', 'Notes']);
  var roleSheet = getOrCreateSheet(ss, role.sheetName, roleHeaders);
  var extra = data.extra || {};
  var roleRow = [timestamp]
    .concat(COMMON_COLUMNS.map(function (c) { return data[c.key] || ''; }))
    .concat(
      role.extraColumns.map(function (c) {
        var v = extra[c.key];
        if (Array.isArray(v)) return v.join(', ');
        return v || '';
      })
    )
    .concat(['New', '']);
  roleSheet.appendRow(roleRow);
}

function getOrCreateSheet(ss, name, headers) {
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function formatExtraAnswers(roleId, extra) {
  if (roleId === 'game-dev') {
    var tools = (extra.tools || []).slice();
    var toolsLabel = tools.join(', ');
    if (tools.indexOf('Other') !== -1 && extra.tools_other_text) {
      toolsLabel += ' (Other: ' + extra.tools_other_text + ')';
    }
    return (
      'Python level: ' + (extra.python_level || '') +
      ' | Tools: ' + toolsLabel +
      ' | Demo class: ' + (extra.demo_class || '')
    );
  }
  if (roleId === 'web-app-dev') {
    return (
      'HTML/CSS/JS level: ' + (extra.web_skill_level || '') +
      ' | Other tools: ' + (extra.other_tools || '') +
      ' | App description: ' + (extra.app_description || '') +
      ' | Demo class: ' + (extra.demo_class || '')
    );
  }
  return '';
}

// ---------------------------------------------------------------------
// EMAIL
// ---------------------------------------------------------------------

function sendNotifyEmail(data) {
  var role = ROLES[data.role];
  var subject = role.title + ' application - ' + data.full_name;
  var extraText = formatExtraAnswers(data.role, data.extra || {});
  var lines = [
    'Role: ' + role.title,
    'Name: ' + data.full_name,
    'Email: ' + data.email,
    'Phone/WhatsApp: ' + data.phone,
    'Location: ' + data.location,
    'CV link: ' + data.cv_link,
    'LinkedIn: ' + (data.linkedin || 'Not provided'),
    'Portfolio/project links: ' + data.portfolio_links,
    'Years of experience: ' + data.experience_years,
    '',
    'Experience description: ' + data.experience_description,
    '',
    'Teaching experience: ' + data.teaching_experience,
    '',
    'Available for in-person sessions in Lagos: ' + data.lagos_availability,
    '',
    'Why Stix and Codes: ' + data.why_stix,
    '',
    'Additional notes: ' + (data.additional_notes || 'None'),
    '',
    'Role-specific answers: ' + extraText,
    '',
    'Submitted from: ' + (data.page_url || 'Unknown'),
  ];
  MailApp.sendEmail(NOTIFY_EMAIL, subject, lines.join('\n'));
}

function sendConfirmationEmail(data) {
  var role = ROLES[data.role];
  var subject = "We've received your application - " + role.title;
  var body =
    'Hi ' + data.full_name + ',\n\n' +
    'Thank you for applying to Stix and Codes Academy for the ' + role.title + ' role.\n\n' +
    "We've received your application and our team will review it. Shortlisted candidates will be contacted " +
    'after applications close on 7 January. If you are shortlisted, you will be asked to teach a short demo class.\n\n' +
    "If you have any questions in the meantime, just reply to this email or write to info@stixandcodes.com.\n\n" +
    'Thank you for your interest in teaching with us.\n\n' +
    'Warmly,\n' +
    'The Stix and Codes Academy Team';
  MailApp.sendEmail(data.email, subject, body);
}

// ---------------------------------------------------------------------
// HELPERS
// ---------------------------------------------------------------------

function jsonOutput(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
