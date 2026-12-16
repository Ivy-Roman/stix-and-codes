// Stix and Codes - Open roles config
//
// Single source of truth for the two tutor roles that applications are open
// for right now (Game Development Tutor, Web and App Development Tutor).
// Used by:
//   - /apply (job description + application form)
//   - /careers (to grey out the Apply button once a role closes)
//
// To add, edit or close a role: change it here. Nothing else needs to
// change on the front end. The matching Apps Script config (ROLES in
// apps-script/Code.gs) must be kept in sync by hand, since it runs in a
// separate Google Apps Script project.
//
// closesOn is in West Africa Time (WAT, UTC+1), written with its offset so
// it compares correctly no matter what time zone a visitor's browser is in.

(function () {
  var ROLES = [
    {
      id: 'game-dev',
      title: 'Game Development Tutor',
      fieldLabel: 'game development',
      type: 'Freelance, paid per class',
      location: 'Remote, with occasional in-person sessions in Lagos',
      startDate: 'February 2027',
      reportsTo: 'Ivie Osoiye, Founder',
      applyByLabel: '7 January 2027',
      closesOn: '2027-01-07T23:59:00+01:00',
      open: true,
      tags: ['Freelance', 'Remote', 'Starts Feb 2027'],
      cardSummary: 'Teach game development to kids and teens, online and in Lagos, and help shape the curriculum.',
      about: 'Stix and Codes Academy teaches children to code and build real projects. In 2027 we are starting a game development track, and we need a tutor to teach it.',
      whatYouWillDo: [
        'Teach game development classes online, in groups and one-on-one',
        'Help students build and publish their own games',
        'Help shape the curriculum',
        'Share short progress notes after classes',
      ],
      whatYouNeed: [
        'Good Python skills, with experience building games in Pygame Zero, Pygame or Python Arcade',
        'Games you can show us',
        'Experience teaching or working with children or teenagers',
        'Patience, reliability, a laptop and stable internet',
      ],
      howToApply: 'Applications close on 7 January 2027. Shortlisted candidates will teach a 15-minute demo class.',
      extraFields: [
        {
          type: 'select',
          name: 'python_level',
          label: 'Python skill level',
          required: true,
          options: ['Beginner', 'Intermediate', 'Advanced'],
        },
        {
          type: 'checkboxGroup',
          name: 'tools',
          label: 'Which tools have you built games with?',
          hint: 'Select all that apply.',
          required: true,
          allowOther: true,
          groups: [
            { label: 'Python', options: ['Pygame Zero', 'Pygame', 'Python Arcade'] },
            { label: 'Other', options: ['Scratch', 'Unity', 'Godot', 'Roblox Studio', 'Construct', 'Other'] },
          ],
        },
        {
          type: 'yesno',
          name: 'demo_class',
          label: 'Are you willing to teach a 15-minute demo class if shortlisted?',
          required: true,
        },
      ],
    },
    {
      id: 'web-app-dev',
      title: 'Web and App Development Tutor',
      fieldLabel: 'web and app development',
      type: 'Freelance, paid per class',
      location: 'Remote, with occasional in-person sessions in Lagos',
      startDate: 'February 2027',
      reportsTo: 'Ivie Osoiye, Founder',
      applyByLabel: '7 January 2027',
      closesOn: '2027-01-07T23:59:00+01:00',
      open: true,
      tags: ['Freelance', 'Remote', 'Starts Feb 2027'],
      cardSummary: 'Teach web and app development to kids and teens, online and in Lagos, and help shape the curriculum.',
      about: 'Stix and Codes Academy teaches children to code and build real projects. In 2027 we are starting a web and app development track, and we need a tutor to teach it.',
      whatYouWillDo: [
        'Teach web and app development classes online, in groups and one-on-one',
        'Help students build and publish their own websites and simple apps',
        'Help shape the curriculum',
        'Share short progress notes after classes',
      ],
      whatYouNeed: [
        'Good HTML, CSS and JavaScript skills',
        'Projects you can show us',
        'Experience teaching or working with children or teenagers',
        'Patience, reliability, a laptop and stable internet',
      ],
      howToApply: 'Applications close on 7 January 2027. Shortlisted candidates will teach a 15-minute demo class.',
      extraFields: [
        {
          type: 'select',
          name: 'web_skill_level',
          label: 'Skill level in HTML, CSS and JavaScript',
          required: true,
          options: ['Beginner', 'Intermediate', 'Advanced'],
        },
        {
          type: 'text',
          name: 'other_tools',
          label: 'Other tools or frameworks you use',
          required: false,
          placeholder: 'e.g. React, Tailwind, Flutter, App Inventor',
        },
        {
          type: 'textarea',
          name: 'app_description',
          label: 'Have you built a web or mobile app? Describe it briefly',
          required: false,
        },
        {
          type: 'yesno',
          name: 'demo_class',
          label: 'Are you willing to teach a 15-minute demo class if shortlisted?',
          required: true,
        },
      ],
    },
  ];

  function findRole(id) {
    for (var i = 0; i < ROLES.length; i++) {
      if (ROLES[i].id === id) return ROLES[i];
    }
    return null;
  }

  function isRoleOpen(role) {
    if (!role || role.open !== true) return false;
    return Date.now() <= new Date(role.closesOn).getTime();
  }

  window.STIX_ROLES = ROLES;
  window.stixFindRole = findRole;
  window.stixRoleIsOpen = isRoleOpen;
})();
