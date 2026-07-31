(function(){
  var JOHN = {
        id: 'jj', firstName: 'John', familyName: 'Johnson', name: 'John Johnson',
        role: 'Husband', roleLayer1: 'Partner / Spouse', roleLayer2: 'Husband',
        photo: 'img/Profile_jj.png',
        dob: '1978-07-04', alive: true, lifeStatus: 'Living', gender: 'Male',
        placeOfBirth: 'Liverpool, United Kingdom',
        citizenships: ['United Kingdom'],
        relationships: [
            { toId: 'sj', type: 'spouse', specificRole: 'Wife',
              dates: {
                  relationshipStart:      '2004-10-01',
                  relationshipStartNotes: 'The first kiss in Central Park.',
                  marriageDate:           '2005-09-28',
                  marriageDateNotes:      'Wedding celebration at the Plaza Hotel in New York, Manhattan.',
                  // Custom milestones mirrored from Sarah's side (spec 2.2.3.2 §1:
                  // Layer 3 timeline dates stored on edges — same dates both sides).
                  // frSaveMember.js does this mirror at runtime; seed mirrors it
                  // here so John's Essential Info Timeline & Milestones shows
                  // these immediately without needing a save action first.
                  custom_1700000000000:        '2018-07-04',
                  custom_1700000000000Notes:  'First trip to Italy together — Lake Como, two weeks of pasta + sun.',
                  custom_1700000000000Label:  'Italy Anniversary Trip',
                  custom_1710000000000:        '2010-05-15',
                  custom_1710000000000Notes:  'Bought our first house together in Hampstead — bay window over the garden.',
                  custom_1710000000000Label:  'First Home Purchase',
                  custom_1720000000000:        '2008-11-22',
                  custom_1720000000000Notes:  'Adopted Bruno from the shelter — a 2-year-old beagle, full of mischief.',
                  custom_1720000000000Label:  'Bruno Joined Our Family'
              } },
            // Emma is Sarah's daughter from her previous marriage with Jack Daniel.
            // John is Emma's Step-Father (not biological). Step-relationship started
            // when John married Sarah.
            { toId: 'em', type: 'step-child', dates: { relationshipStart: '2005-09-28' } },
            { toId: 'li', type: 'child' },
            { toId: 'ls', type: 'child' }, { toId: 'no', type: 'child' }
        ],
        categories: ['family'], sharedTo: ['executor', 'beneficiary'],
        emails: [
            { value: 'john.johnson@email.com', primary: true, label: 'Personal' },
            { value: 'j.johnson@bmw-london.co.uk', primary: false, label: 'Work — BMW Service Manager' }
        ],
        phones: [
            { code: '+44', value: '+44 7700 900222', primary: true, label: 'Mobile' },
            { code: '+44', value: '+44 20 7946 0240', primary: false, label: 'Work — direct line' },
            { code: '+44', value: '+44 20 7946 0210', primary: false, label: 'Home (shared with Sarah)' }
        ],
        address: { city: 'London', country: 'United Kingdom', street: '12 Oak Avenue, Hampstead', postal: 'NW3 6QY', label: 'Home' },
        socials: [
            { platform: 'LinkedIn', handle: 'johnjohnson', url: 'https://linkedin.com/in/johnjohnson' },
            { platform: 'Facebook', handle: 'john.j.johnson', url: 'https://facebook.com/john.j.johnson' }
        ],
        notes: 'Spouse since 2003 — designated Executor and Beneficiary. Service Manager at BMW London. Severe penicillin allergy — must be flagged on all medical contacts.'
    };
  var ps = window.peopleStore || [];
  var live = ps.find(function(p){return p && p.id==='jj';});
  if (!live) { ps.splice(1, 0, JSON.parse(JSON.stringify(JOHN))); live = ps.find(function(p){return p.id==='jj';}); }
  live.relationships = Array.isArray(live.relationships) ? live.relationships : [];
  JOHN.relationships.forEach(function(r){
    if (!live.relationships.some(function(x){return x.toId===r.toId;})) live.relationships.push(JSON.parse(JSON.stringify(r)));
  });
  var INV = { spouse:'spouse', child:'parent', 'step-child':'step-parent' };
  var ROLE = { sj:'Husband', li:'Biological Father', ls:'Biological Father', no:'Biological Father', em:'Step-Father' };
  JOHN.relationships.forEach(function(r){
    var other = ps.find(function(p){return p && p.id===r.toId;});
    if (!other) return;
    other.relationships = Array.isArray(other.relationships) ? other.relationships : [];
    if (!other.relationships.some(function(x){return x.toId==='jj';})) {
      var e = { toId:'jj', type: INV[r.type] || r.type };
      if (ROLE[other.id]) e.specificRole = ROLE[other.id];
      if (r.dates) e.dates = JSON.parse(JSON.stringify(r.dates));
      other.relationships.push(e);
    }
  });
  if (window.paSaveAll) window.paSaveAll(); else if (window.paSavePeople) window.paSavePeople();
  console.log('John restored:', live.name, '| edges:', live.relationships.map(function(r){return r.toId;}).join(','));
  location.reload();
})();