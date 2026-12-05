/**
 * التابتين CAIID01 و Inactive ليهم نفس الشكل:
 *   A = التاريخ (Reactivated Date في CAIID01 / Inactive Date في Inactive)
 *   B = ID, C = الاسم, H = Entity, L = Statues, والأيام من M
 * 1) موظف جديد في CAIID01 (اسم + شركة) => ID ثابت + الحالة Active.
 * 2) Statues = Inactive في CAIID01 => الصف يتنقل لـ Inactive وتاريخ اليوم في A.
 * 3) Statues = Active في Inactive => الصف يرجع لـ CAIID01 وتاريخ اليوم في A.
 * (نسخة سريعة: بتنسخ الصف بـ copyTo في خطوة واحدة وبعدين تمسحه - شغالة مع الفلتر)
 *
 * نسخة أخف: تعديل خانات الحضور (من عمود M) بيخرج فوراً من غير قفل ولا قراية،
 * والنقل بين التابات بيشتغل بس لما عمود الحالة (L) يتعدل + التايمر كل دقيقة كضمان.
 */
var MAIN = 'CAIID01';
var INACTIVE = 'Inactive';
var TERM = 'Termination'; // Statues = Termination => الصف يتنقل هنا ويتشال من CAIID01 / Inactive
var FIRST_DATA_ROW = 3;
var COL_DATE = 1, COL_ID = 2, COL_NAME = 3, COL_ENTITY = 8, COL_STATUS = 12;
var ONBOARD = 'Onboarding';
var OB_FIRST_ROW = 3; // صف 1 للشعار وصف 2 للعناوين
var OB_DATE = 1, OB_ID = 2, OB_NAME = 3, OB_OFFICE = 5, OB_LASTCOL = 7;
var COL_HIRING = 6;

// شغال بـ Trigger متركب (On edit) عشان يشتغل بصلاحيات المالك لأي حد متشير
function handleEditCore_(e) {
  if (!e || !e.range) return;
  var rng = e.range;
  if (rng.getSheet().getName() === ONBOARD) { if (!(e.range.getColumn() === OB_SHIFT && e.range.getNumColumns() === 1)) { onboard_(e); archiveOnboard_(e); } syncShift_(e); return; }
  if (rng.getRow() <= 2 && guardHeader_(e)) return; // صف الشعار والعناوين مقفولين (بالسكريبت عشان الفلتر يفضل متاح للكل)
  var row = rng.getRow();
  var endRow = row + rng.getNumRows() - 1;
  if (endRow < FIRST_DATA_ROW) return;
  var firstCol = rng.getColumn();
  var lastCol = firstCol + rng.getNumColumns() - 1;
  var touches = function (c) { return c >= firstCol && c <= lastCol; };
  var tStatus = touches(COL_STATUS);
  var tIdInputs = lastCol >= COL_ID && firstCol <= COL_STATUS - 1; // أي تعديل في بيانات الموظف (B..K)
  if (!tStatus && !tIdInputs) return;

  var sh = rng.getSheet();
  var name = sh.getName();
  if (name !== MAIN && name !== INACTIVE) return;
  var wanted = name === MAIN ? 'inactive' : 'active';

  // خروج سريع لو خلية واحدة في الحالة ومش هي القيمة المطلوبة
  if (tStatus && !tIdInputs && rng.getNumRows() === 1 && rng.getNumColumns() === 1 && e.value !== undefined &&
      String(e.value).trim().toLowerCase() !== wanted) return;

  var startRow = Math.max(row, FIRST_DATA_ROW);
  var ss = e.source;
  if (name === MAIN && tIdInputs) guardNewRows_(ss, sh, startRow, endRow, firstCol, lastCol); // الإضافة من Onboarding بس
  if (tStatus) moveRows_(sh, ss.getSheetByName(name === MAIN ? INACTIVE : MAIN), startRow, endRow, wanted);
}

function assignIds_(ss, sh, startRow, endRow) {
  var n = endRow - startRow + 1;
  var data = sh.getRange(startRow, 1, n, COL_STATUS).getValues();
  var next = null;
  for (var i = 0; i < n; i++) {
    var id = String(data[i][COL_ID - 1]).trim();
    var nm = String(data[i][COL_NAME - 1]).trim();
    var ent = String(data[i][COL_ENTITY - 1]).trim();
    if (id || !nm || !ent) continue;
    if (next === null) next = loadPeople_(ss, readReg_(ss.getSheetByName(REG)));
    var newId = makeId_(ent, nextSerial_(next, ent), nm);
    sh.getRange(startRow + i, COL_ID).setValue(newId);
    if (!String(data[i][COL_STATUS - 1]).trim()) sh.getRange(startRow + i, COL_STATUS).setValue('Active');
  }
}

function maxSerial_(ss) {
  var max = 0;
  [MAIN, INACTIVE, TERM].forEach(function (nm) {
    var s = ss.getSheetByName(nm);
    if (!s) return;
    var last = s.getLastRow();
    if (last < FIRST_DATA_ROW) return;
    var vals = s.getRange(FIRST_DATA_ROW, COL_ID, last - FIRST_DATA_ROW + 1, 1).getValues();
    for (var i = 0; i < vals.length; i++) {
      var m = String(vals[i][0]).match(/(\d{5})/);
      if (m) { var v = parseInt(m[1], 10); if (v > max) max = v; }
    }
  });
  var rg = ss.getSheetByName('OB_Registry'); // الـ IDs المحجوزة للناس اللي اترفضوا بعد القبول
  if (rg && rg.getLastRow() >= 2) rg.getRange(2, 1, rg.getLastRow() - 1, 1).getValues().forEach(function (r) {
    var mm = String(r[0]).match(/(\d{5})/); if (mm) { var v = parseInt(mm[1], 10); if (v > max) max = v; }
  });
  return max;
}

function moveRowsCore_(src, dest, startRow, endRow, wanted) {
  if (!dest) return;
  var n = endRow - startRow + 1;
  var st = src.getRange(startRow, 1, n, COL_STATUS).getValues();
  var width = src.getLastColumn(); // عرض الصف اللي بيتنقل بس
  if (dest.getMaxColumns() < width) dest.insertColumnsAfter(dest.getMaxColumns(), width - dest.getMaxColumns());
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var targetRow = lastIdRow_(dest) + 1;
  var moved = [];
  for (var i = 0; i < n; i++) {
    if (String(st[i][COL_STATUS - 1]).trim().toLowerCase() !== wanted) continue;
    if (!String(st[i][COL_ID - 1]).trim()) continue;
    if (targetRow > dest.getMaxRows()) dest.insertRowsAfter(dest.getMaxRows(), 50);
    src.getRange(startRow + i, 1, 1, width).copyTo(dest.getRange(targetRow, 1)); // copyTo بيشتغل حتى لو في فلتر
    dest.getRange(targetRow, COL_DATE).setValue(today); // عمود A متظبط تاريخ مسبقاً
    moved.push(startRow + i);
    targetRow++;
  }
  for (var j = moved.length - 1; j >= 0; j--) src.deleteRow(moved[j]);
}

function lastIdRow_(sheet) {
  var last = sheet.getLastRow();
  if (last < FIRST_DATA_ROW) return FIRST_DATA_ROW - 1;
  var vals = sheet.getRange(FIRST_DATA_ROW, COL_ID, last - FIRST_DATA_ROW + 1, 1).getValues();
  for (var i = vals.length - 1; i >= 0; i--) {
    if (String(vals[i][0]).trim() !== '') return FIRST_DATA_ROW + i;
  }
  return FIRST_DATA_ROW - 1;
}


// ===== Onboarding =====
// الأعمدة: A تاريخ | B ID | C الاسم | D رقم البطاقة | E المكتب | F التليفون | G Decision
// - Accepted => يتضاف في CAIID01 بـ ID (مرة واحدة بس).  Rejected => يتسجل بس من غير ID.
// - Accepted -> Rejected => يتنقل لـ Inactive.  والعكس يرجع Active بنفس الـ ID.
// - أي مسح بيرجع من OB_Registry، والتكرار (رقم البطاقة أو الاسم) مش بياخد ID جديد.
// (نسخة سريعة: كل القراية الأول في مرة واحدة، وبعدين الكتابة)
var REG = 'OB_Registry';
var OB_NID = 4, OB_PHONE = 6, OB_DECISION = 7, REG_COLS = 7;
var OB2REG = [1, 0, 2, 3, 4, 5, 6];

function norm_(v) { return String(v == null ? '' : v).trim().toLowerCase().replace(/\s+/g, ' '); }
function regKey_(d) {
  var id = String(d[0]).trim();
  if (id) return id.toLowerCase();
  var nid = String(d[3]).trim(), nm = norm_(d[2]);
  return nid ? 'r:' + nid : (nm ? 'r:' + nm : '');
}
function obToReg_(row) { var d = []; for (var c = 0; c < OB_LASTCOL; c++) d[OB2REG[c]] = row[c]; return d; }
function regToOb_(d) { var row = []; for (var c = 0; c < OB_LASTCOL; c++) row[c] = d[OB2REG[c]]; return row; }

function readReg_(reg) {
  var last = reg.getLastRow();
  var rows = last >= 2 ? reg.getRange(2, 1, last - 1, REG_COLS).getValues() : [];
  var list = [];
  for (var i = 0; i < rows.length; i++) {
    var k = regKey_(rows[i]);
    if (k) list.push({ row: i + 2, key: k, data: rows[i] });
  }
  return list;
}

// قراية CAIID01 و Inactive مرة واحدة (A..L)
function loadPeople_(ss, regList) {
  var P = { maxSerial: 0, prefMax: {} };
  (regList || []).forEach(function (x) { var mm = String(x.data[0]).match(/(\d{5})/); if (mm) { P.maxSerial = Math.max(P.maxSerial, parseInt(mm[1], 10)); var pf0 = String(x.data[0]).trim().substring(0, 3).toLowerCase(); P.prefMax[pf0] = Math.max(P.prefMax[pf0] || 0, parseInt(mm[1], 10)); } });
  [['main', MAIN], ['inactive', INACTIVE], ['term', TERM]].forEach(function (p) {
    var s = ss.getSheetByName(p[1]);
    if (!s) { P[p[0]] = { sheet: null, vals: [], lastIdRow: FIRST_DATA_ROW - 1, maxRows: 0, width: 0 }; return; }
    var last = s.getLastRow();
    var vals = last >= FIRST_DATA_ROW ? s.getRange(FIRST_DATA_ROW, 1, last - FIRST_DATA_ROW + 1, COL_STATUS).getValues() : [];
    var lastId = FIRST_DATA_ROW - 1;
    for (var i = 0; i < vals.length; i++) {
      var id = String(vals[i][COL_ID - 1]).trim();
      if (!id) continue;
      lastId = FIRST_DATA_ROW + i;
      var m = id.match(/(\d{5})/);
      if (m) { P.maxSerial = Math.max(P.maxSerial, parseInt(m[1], 10)); var pf = id.substring(0, 3).toLowerCase(); P.prefMax[pf] = Math.max(P.prefMax[pf] || 0, parseInt(m[1], 10)); }
    }
    P[p[0]] = { sheet: s, vals: vals, lastIdRow: lastId, maxRows: s.getMaxRows(), width: s.getLastColumn() };
  });
  return P;
}

function findPerson_(P, id) {
  var t = String(id).trim().toLowerCase();
  var where = null;
  ['main', 'inactive', 'term'].some(function (k) {
    var v = P[k].vals;
    for (var i = 0; i < v.length; i++) if (String(v[i][COL_ID - 1]).trim().toLowerCase() === t) { where = { k: k, i: i }; return true; }
    return false;
  });
  return where;
}

function findIdByNameP_(P, name) {
  var t = norm_(name), hit = '';
  ['main', 'inactive', 'term'].some(function (k) {
    var v = P[k].vals;
    for (var i = 0; i < v.length; i++) if (String(v[i][COL_ID - 1]).trim() && norm_(v[i][COL_NAME - 1]) === t) { hit = String(v[i][COL_ID - 1]).trim(); return true; }
    return false;
  });
  return hit;
}

function onboard_(e) {
  var sh = e.range.getSheet();
  var ss = e.source;
  var reg = ss.getSheetByName(REG);
  if (!reg || !ss.getSheetByName(MAIN)) return;
  var today = new Date(); today.setHours(0, 0, 0, 0);

  // ---- قراية كل حاجة الأول ----
  var regList = readReg_(reg);
  var regLast = Math.max(reg.getLastRow(), 1);
  var byKey = {};
  regList.forEach(function (x) { byKey[x.key] = x; });
  var lastOb = Math.max(sh.getLastRow(), OB_FIRST_ROW);
  var ob = sh.getRange(OB_FIRST_ROW, 1, lastOb - OB_FIRST_ROW + 1, OB_LASTCOL).getValues();
  var P = null;
  var people = function () { if (!P) P = loadPeople_(ss, regList); return P; };

  var r0 = e.range.getRow();
  if (e.range.getNumRows() === 1 && e.range.getNumColumns() === 1 && e.range.getColumn() === OB_ID &&
      r0 >= OB_FIRST_ROW && e.oldValue && byKey[String(e.oldValue).trim().toLowerCase()]) {
    ob[r0 - OB_FIRST_ROW][OB_ID - 1] = String(e.oldValue).trim();
    sh.getRange(r0, OB_ID).setValue(String(e.oldValue).trim());
  }

  var seen = {};
  for (var i = 0; i < ob.length; i++) {
    var r = OB_FIRST_ROW + i;
    var row = ob[i];
    var key = regKey_(obToReg_(row));
    var rec = key ? byKey[key] : null;
    var name = String(row[OB_NAME - 1]).trim();
    var nid = String(row[OB_NID - 1]).trim();

    if (!rec) {
      if (!name) continue;
      if (nid) rec = regList.filter(function (x) { return String(x.data[3]).trim() === nid; })[0] || null;
      if (!rec) rec = regList.filter(function (x) { return norm_(x.data[2]) === norm_(name); })[0] || null;
      if (rec) {
        if (seen[rec.key] || keyInOnboarding_(ob, rec, i)) {
          sh.getRange(r, 1, 1, OB_LASTCOL).clearContent();
          ss.toast('This person already exists' + (rec.data[0] ? ' with ID ' + rec.data[0] : '') + ' - not added again', 'Onboarding', 6);
          continue;
        }
        ss.toast('Restored with the original data' + (rec.data[0] ? ' and the same ID ' + rec.data[0] : ''), 'Onboarding', 5);
      }
    }

    if (rec) {
      if (seen[rec.key]) {
        sh.getRange(r, 1, 1, OB_LASTCOL).clearContent();
        ss.toast('Duplicate person - the duplicate row was removed', 'Onboarding', 6);
        continue;
      }
      var oldDecision = norm_(rec.data[6]);
      var newRow = row.slice(), changed = false, restore = false;
      for (var c = 0; c < OB_LASTCOL; c++) {
        var ri = OB2REG[c];
        if (c === OB_ID - 1) { if (String(row[c]).trim() !== String(rec.data[0]).trim()) { newRow[c] = rec.data[0]; restore = true; } continue; }
        var cur = row[c], saved = rec.data[ri];
        if (cur === '' || cur === null) { if (saved !== '' && saved !== null) { newRow[c] = saved; restore = true; } }
        else if (String(cur) !== String(saved)) { rec.data[ri] = cur; changed = true; }
      }
      var newDecision = norm_(rec.data[6]);
      var id = String(rec.data[0]).trim();
      var created = false;
      if (newDecision === 'accepted' && !id && String(rec.data[4]).trim()) {
        id = createEmployee_(people(), rec.data);
        rec.data[0] = id; newRow[OB_ID - 1] = id; restore = true; changed = true; created = true;
      } else if (id && newDecision !== oldDecision) {
        if (newDecision === 'rejected') removeEmployee_(ss, people(), id);
        if (newDecision === 'accepted') {
          var w0 = findPerson_(people(), id);
          if (!w0) { createEmployee_(people(), rec.data, id); created = true; }
          else if (w0.k === 'inactive') setEmployeeStatus_(people(), id, 'active');
          else if (w0.k === 'term') ss.toast('Employee ' + id + ' is TERMINATED - check the Termination tab', 'Onboarding', 10);
        }
      }
      if (restore) sh.getRange(r, 1, 1, OB_LASTCOL).setValues([newRow]);
      if (changed) {
        reg.getRange(rec.row, 1, 1, REG_COLS).setValues([rec.data]);
        if (id && !created) syncEmployee_(people(), id, String(rec.data[2]).trim(), rec.data[1], String(rec.data[4]).trim());
      }
      var nk = regKey_(rec.data);
      if (nk !== rec.key) { delete byKey[rec.key]; rec.key = nk; byKey[nk] = rec; }
      seen[rec.key] = r;
      continue;
    }

    var decision = norm_(row[OB_DECISION - 1]);
    if (decision !== 'accepted' && decision !== 'rejected') continue;
    var office = String(row[OB_OFFICE - 1]).trim();
    if (decision === 'accepted' && !office) continue;
    var d = obToReg_(row);
    if (!d[1]) d[1] = today;
    d[0] = decision === 'accepted' ? createEmployee_(people(), d) : '';
    sh.getRange(r, 1, 1, OB_LASTCOL).setValues([regToOb_(d)]);
    regLast++;
    reg.getRange(regLast, 1, 1, REG_COLS).setValues([d]);
    var nr = { row: regLast, key: regKey_(d), data: d };
    regList.push(nr); byKey[nr.key] = nr; seen[nr.key] = r;
  }

  var missing = regList.filter(function (x) { return !seen[x.key]; });
  if (missing.length) {
    var start = lastOb + 1;
    sh.getRange(start, 1, missing.length, OB_LASTCOL).setValues(missing.map(function (x) { return regToOb_(x.data); }));
    ss.toast('Deleting is not allowed - restored ' + missing.length + ' row(s)', 'Onboarding', 5);
  }
}

// يضيف الموظف في CAIID01 (أو يرجع الـ ID بتاعه لو موجود بنفس الاسم) - كتابة واحدة بس
function createEmployee_(P, d, forceId) {
  var name = String(d[2]).trim(), office = String(d[4]).trim();
  var date = d[1] || new Date();
  var newId = forceId;
  if (!newId) {
    var oldId = findIdByNameP_(P, name);
    if (oldId) { syncEmployee_(P, oldId, name, date, office); return oldId; }
    var brId = branchIdByName_(name);
    newId = brId || makeId_(office, nextSerial_(P, office), name);
  }
  var M = P.main;
  var tr = M.lastIdRow + 1;
  if (tr > M.maxRows) { M.sheet.insertRowsAfter(M.maxRows, 50); M.maxRows += 50; }
  var vals = ['', newId, name, 'CAIID01', '', date, 'Temp Staff', office, '', '', '', 'Active'];
  M.sheet.getRange(tr, 1, 1, COL_STATUS).setValues([vals]);
  M.lastIdRow = tr;
  M.vals[tr - FIRST_DATA_ROW] = vals;
  return newId;
}

// تحديث الاسم/التاريخ/المكتب في CAIID01 أو Inactive - كتابة واحدة
function syncEmployee_(P, id, name, date, office) {
  var w = findPerson_(P, id);
  if (!w) return;
  var S = P[w.k], row = S.vals[w.i].slice();
  if (name) row[COL_NAME - 1] = name;
  if (date) row[COL_HIRING - 1] = date;
  if (office) row[COL_ENTITY - 1] = office;
  S.sheet.getRange(FIRST_DATA_ROW + w.i, COL_NAME, 1, COL_ENTITY - COL_NAME + 1).setValues([row.slice(COL_NAME - 1, COL_ENTITY)]);
  S.vals[w.i] = row;
}

// ينقل الموظف لـ Inactive أو يرجعه Active
function setEmployeeStatus_(P, id, wanted) {
  var w = findPerson_(P, id);
  var srcK = wanted === 'inactive' ? 'main' : 'inactive';
  var dstK = wanted === 'inactive' ? 'inactive' : 'main';
  if (!w || w.k !== srcK) return;
  var S = P[srcK], D = P[dstK];
  var width = Math.max(S.width, D.width);
  var rr = FIRST_DATA_ROW + w.i;
  var tr = D.lastIdRow + 1;
  if (tr > D.maxRows) { D.sheet.insertRowsAfter(D.maxRows, 50); D.maxRows += 50; }
  S.sheet.getRange(rr, 1, 1, width).copyTo(D.sheet.getRange(tr, 1)); // copyTo بيشتغل حتى لو في فلتر
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var row = S.vals[w.i].slice();
  row[COL_DATE - 1] = today;
  row[COL_STATUS - 1] = wanted === 'inactive' ? 'Inactive' : 'Active';
  D.sheet.getRange(tr, 1, 1, COL_STATUS).setValues([row]);
  S.sheet.deleteRow(rr);
  S.vals.splice(w.i, 1);
  if (S.lastIdRow >= rr) S.lastIdRow--;
  D.lastIdRow = tr;
  D.vals[tr - FIRST_DATA_ROW] = row;
}

function keyInOnboarding_(ob, rec, skipIdx) {
  for (var k = 0; k < ob.length; k++) {
    if (k === skipIdx) continue;
    if (regKey_(obToReg_(ob[k])) === rec.key) return true;
  }
  return false;
}

// لو اترفض بعد ما اتقبل: يتشال من CAIID01 خالص (الـ ID بيفضل محجوز ليه لو اتقبل تاني)
// لو كان ليه حضور متسجل مابيتمسحش، بيتنقل Inactive علشان الحضور مايضيعش
function removeEmployee_(ss, P, id) {
  var w = findPerson_(P, id);
  if (!w || w.k === 'term') return; // اللي عليه Termination مايتمسحش
  var S = P[w.k], rr = FIRST_DATA_ROW + w.i;
  var att = S.width > COL_STATUS ? S.sheet.getRange(rr, COL_STATUS + 1, 1, S.width - COL_STATUS).getValues()[0] : [];
  var has = att.some(function (v) { return String(v).trim() !== ''; });
  if (has) {
    if (w.k === 'main') setEmployeeStatus_(P, id, 'inactive');
    ss.toast('Employee ' + id + ' has recorded attendance, so moved to Inactive instead of deleted', 'Onboarding', 8);
    return;
  }
  S.sheet.deleteRow(rr);
  S.vals.splice(w.i, 1);
  if (S.lastIdRow >= rr) S.lastIdRow--;
}

// ===== شكل الـ ID الجديد (ينفع يبقى يوزر) =====
// أول 3 حروف من المكتب (small) + الرقم المسلسل 5 أرقام + 3 حروف small من الاسم
// مثال: Makka + 3216 + Ahmed Fathy AbdElrhman => mak03216afa
function makeId_(vendor, serial, name) {
  // أول 3 حروف من المكتب + الرقم (5 أرقام) + أول حرف من الاسم واسم الأب والاسم التالت   مثال: MAK50001MNM
  var parts = String(name).trim().split(/\s+/).filter(function (w) { return w; });
  var initials = parts.slice(0, 3).map(function (w) { return w.charAt(0); }).join('').toUpperCase();
  var pre = String(vendor).replace(/[^A-Za-z]/g, '').substring(0, 3).toUpperCase(); // حروف بس (من غير - أو مسافات)
  return pre + ('00000' + serial).slice(-5) + initials;
}

// ===== رقم الـ ID =====
// رقم واحد لكل الشركات وكل الفروع (مش تسلسل لكل شركة)، ومن نطاق محجوز لـ CAIID01 بيبدأ من 50001
// عشان ميتقابلش أبداً مع تسلسل الفروع في NIM- Attendance 2026 (اللي لسه عند 03xxx).
// وقبل أي رقم بنتأكد إنه مش مستخدم في أي مكان: CAIID01 / Inactive / ID_List / OB_Registry / Branch_IDs.
var RESERVED_START = 50001;
var BRANCH = 'Branch_IDs'; // تابة مخفية فيها IDs وأسماء كل الفروع (IMPORTRANGE من تابة Data في الشيت الأصلي)

function nextSerial_(P, vendor) {
  if (!P.used) { P.used = usedSerials_(SpreadsheetApp.getActive()); P.nextSer = RESERVED_START; }
  while (P.used[P.nextSer]) P.nextSer++;
  P.used[P.nextSer] = true;
  return P.nextSer++;
}

function usedSerials_(ss) {
  var used = {};
  var add = function (v) { var m = String(v).match(/(\d{5})/); if (m) used[parseInt(m[1], 10)] = true; };
  [[MAIN, FIRST_DATA_ROW, COL_ID], [INACTIVE, FIRST_DATA_ROW, COL_ID], [TERM, FIRST_DATA_ROW, COL_ID], ['ID_List', 1, 1], [REG, 2, 1], [BRANCH, 1, 1]].forEach(function (t) {
    var s = ss.getSheetByName(t[0]); if (!s) return;
    var last = s.getLastRow(); if (last < t[1]) return;
    s.getRange(t[1], t[2], last - t[1] + 1, 1).getValues().forEach(function (r) { add(r[0]); });
  });
  return used;
}

// لو الشخص ده موجود قبل كده في أي فرع (نفس الاسم بالظبط) ياخد نفس الـ ID بتاعه بدل ID جديد
function branchIdByName_(name) {
  var key = norm_(name); if (!key) return '';
  var s = SpreadsheetApp.getActive().getSheetByName(BRANCH); if (!s || s.getLastRow() < 1) return '';
  var v = s.getRange(1, 1, s.getLastRow(), 2).getValues();
  for (var i = 0; i < v.length; i++) {
    var id = String(v[i][0]).trim();
    if (id && id.charAt(0) !== '#' && norm_(v[i][1]) === key) return id;
  }
  return '';
}

// ===== ممنوع إضافة موظف جديد في CAIID01 =====
// أي صف ملوش ID (أو اتكتبله ID من غير اسم) واتكتب فيه بيانات => اللي اتكتب يتمسح.
// الإضافة بتبقى من تابة Onboarding بس.
function guardNewRows_(ss, sh, startRow, endRow, firstCol, lastCol) {
  var n = endRow - startRow + 1;
  var vals = sh.getRange(startRow, 1, n, COL_STATUS).getValues();
  var c1 = Math.max(firstCol, 1), c2 = Math.min(lastCol, COL_STATUS);
  var blocked = 0;
  for (var i = 0; i < n; i++) {
    var id = String(vals[i][COL_ID - 1]).trim();
    var nm = String(vals[i][COL_NAME - 1]).trim();
    var typed = false;
    for (var cc = c1; cc <= c2; cc++) if (String(vals[i][cc - 1]).trim() !== '') typed = true;
    if (!typed) continue;
    var touchedId = firstCol <= COL_ID && lastCol >= COL_ID;
    if (!id || (!nm && touchedId) || (touchedId && !isAllowedId_(ss, id))) {
      sh.getRange(startRow + i, c1, 1, c2 - c1 + 1).clearContent();
      blocked++;
    }
  }
  if (blocked) ss.toast('Adding employees here is not allowed - add them in the Onboarding tab and they will appear here automatically', 'CAIID01', 7);
}

// الـ IDs المسموحة: اللي كانت موجودة (ID_List) + اللي اتعملت من Onboarding (OB_Registry)
var ALLOWED_CACHE_ = null;
function isAllowedId_(ss, id) {
  if (!ALLOWED_CACHE_) {
    ALLOWED_CACHE_ = {};
    [['ID_List', 1], ['OB_Registry', 1]].forEach(function (p) {
      var s = ss.getSheetByName(p[0]);
      if (!s || s.getLastRow() < 1) return;
      s.getRange(1, p[1], s.getLastRow(), 1).getValues().forEach(function (r) {
        var v = String(r[0]).trim().toLowerCase();
        if (v) ALLOWED_CACHE_[v] = true;
      });
    });
  }
  return !!ALLOWED_CACHE_[String(id).trim().toLowerCase()];
}


// ===== قفل صف الشعار والعناوين (صف 1 و 2) =====
// مفيش حماية عليهم عشان الفلتر يشتغل للكل، بس أي تعديل فيهم من حد غير المالك بيرجع فوراً من Header_Backup.
// لو المالك عدّل فيهم، النسخة الاحتياطي بتتحدث.
var HDR_OWNERS = ['iafify@noon.com', 'isgaber@noon.com']; // إبراهيم وإسلام
var HDR_MAP = { 'CAIID01': 1, 'Inactive': 4, 'Management': 7 }; // مكان النسخة في Header_Backup
function guardHeader_(e) {
  var sh = e.range.getSheet();
  var at = HDR_MAP[sh.getName()];
  if (!at) return false;
  var bk = e.source.getSheetByName('Header_Backup');
  if (!bk) return false;
  var email = '';
  try { email = (e.user && e.user.getEmail()) || ''; } catch (x) {}
  var width = Math.min(sh.getMaxColumns(), bk.getMaxColumns());
  if (HDR_OWNERS.indexOf(String(email).toLowerCase()) >= 0) {
    sh.getRange(1, 1, 2, width).copyTo(bk.getRange(at, 1)); // تحديث النسخة
    return false;
  }
  bk.getRange(at, 1, 2, width).copyTo(sh.getRange(1, 1));
  e.source.toast('Header rows are locked', 'Not allowed', 3);
  return e.range.getLastRow() <= 2;
}


// ===== أرشيف Onboarding (تابة Onboarding Archive) =====
// أي تعديل في Onboarding بيتسجل سطر جديد: الوقت + مين عدل + بيانات الصف بعد التعديل.
function archiveOnboard_(e) {
  try {
    var sh = e.range.getSheet();
    var r1 = Math.max(e.range.getRow(), OB_FIRST_ROW), r2 = e.range.getLastRow();
    if (r2 < r1) return;
    var vals = sh.getRange(r1, 1, r2 - r1 + 1, OB_LASTCOL).getValues();
    var who = ''; try { who = (e.user && e.user.getEmail()) || ''; } catch (x) {}
    var tz = e.source.getSpreadsheetTimeZone();
    var now = Utilities.formatDate(new Date(), tz, 'dd-MMM-yyyy HH:mm:ss');
    var fmt = function (v) { return v instanceof Date ? Utilities.formatDate(v, tz, 'dd-MMM-yyyy') : String(v); };
    var out = [];
    vals.forEach(function (v) {
      if (!v.join('').trim()) return;
      // Onboarding: A تاريخ | B ID | C اسم | D بطاقة | E مكتب | F تليفون | G Decision
      out.push([now, who || 'unknown', fmt(v[1]), fmt(v[0]), fmt(v[2]), fmt(v[3]), fmt(v[4]), fmt(v[5]), fmt(v[6])]);
    });
    if (!out.length) return;
    var ar = e.source.getSheetByName('Onboarding Archive'); // تابة مخفية ومقفولة (إبراهيم وإسلام)
    if (!ar) return;
    ar.getRange(ar.getLastRow() + 1, 1, out.length, 9).setValues(out);
  } catch (err) { console.log('archive failed: ' + err); }
}


// ===== استيراد مرة واحدة: كل اللي خدوا T في الشيت القديم (Del + Overall Attendance) ومش موجودين عندنا =====
// بيتضافوا في Inactive بكل بياناتهم، وتاريخ الـ T في عمود A، والأيام من أول سبتمبر (من غير الـ T).
function importTPeople() {
  var NIM = '1GaMh4GIfanzEvJYpbtvuVLpawERz_-kRzSrWyqovpXs';
  var ss = SpreadsheetApp.getActive();
  var main = ss.getSheetByName(MAIN), ina = ss.getSheetByName(INACTIVE);
  var ours = {};
  [main, ina].forEach(function (s) {
    var n = s.getLastRow(); if (n < FIRST_DATA_ROW) return;
    s.getRange(FIRST_DATA_ROW, COL_ID, n - FIRST_DATA_ROW + 1, 1).getValues().forEach(function (r) {
      var k = String(r[0]).trim().toLowerCase(); if (k) ours[k] = true;
    });
  });
  var src = SpreadsheetApp.openById(NIM);
  var A = new Date(2026, 3, 1), S = new Date(2026, 8, 1), today = new Date(); today.setHours(0, 0, 0, 0);
  var DAY = 86400000;
  var dt = function (st, i) { return new Date(st.getTime() + Math.floor((i - 11) / 3) * DAY); };
  var parseD = function (v) {
    if (v instanceof Date) { var d = new Date(v); d.setHours(0, 0, 0, 0); return d; }
    var t = Date.parse(String(v).replace(/-/g, ' ')); if (isNaN(t)) return null; var d2 = new Date(t); d2.setHours(0, 0, 0, 0); return d2;
  };
  var WIDTH = 12 + 122 * 3; // A..NN
  var cands = {};
  var take = function (r, forced) {
    var id = String(r[0]).trim(); if (!id) return;
    if (String(r[2]).trim().toUpperCase() !== 'CAIID01') return;
    if (ours[id.toLowerCase()]) return;
    var idx = [];
    for (var i = 11; i < r.length; i++) if (String(r[i]).trim() !== '') idx.push(i);
    if (!idx.length) return;
    var hasT = idx.some(function (i) { return String(r[i]).trim().toUpperCase() === 'T'; });
    if (!hasT) return;
    var h = parseD(r[4]);
    var best = null;
    [['A', A], ['S', S]].forEach(function (o) {
      if (forced && o[0] !== forced) return;
      if (dt(o[1], idx[idx.length - 1]).getTime() > today.getTime() + 3 * DAY) return;
      var gap = h ? Math.abs(dt(o[1], idx[0]).getTime() - h.getTime()) : 0;
      if (!best || gap < best.gap) best = { gap: gap, st: o[1] };
    });
    if (!best) return;
    var row = new Array(WIDTH).fill('');
    var tdate = null, n = 0;
    idx.forEach(function (i) {
      var d = dt(best.st, i), k = (i - 11) % 3, v = r[i];
      if (String(v).trim().toUpperCase() === 'T') { if (!tdate || (k === 0 && d < tdate)) tdate = d; return; }
      if (d.getTime() < S.getTime()) return;
      var col = 12 + Math.round((d.getTime() - S.getTime()) / DAY) * 3 + k;
      if (col < WIDTH) { row[col] = v; n++; }
    });
    row[0] = tdate;
    for (var c = 0; c < 11; c++) row[1 + c] = r[c];
    row[COL_STATUS - 1] = 'Inactive';
    var key = id.toLowerCase();
    if (cands[key] && cands[key].n >= n) return;
    cands[key] = { row: row, n: n };
  };
  src.getSheetByName('Del').getDataRange().getValues().slice(2).forEach(function (r) { take(r); });
  src.getSheetByName('Overall Attendance').getDataRange().getValues().slice(2).forEach(function (r) { take(r, 'S'); });
  var rows = Object.keys(cands).map(function (k) { return cands[k].row; });
  rows.sort(function (a, b) { return a[0] - b[0]; });
  if (!rows.length) { Logger.log('nothing to add'); return; }
  var start = lastIdRow_(ina) + 1;
  var need = start + rows.length - 1;
  if (need > ina.getMaxRows()) ina.insertRowsAfter(ina.getMaxRows(), need - ina.getMaxRows() + 20);
  var tpl = ina.getRange(FIRST_DATA_ROW, 1, 1, WIDTH);
  var dest = ina.getRange(start, 1, rows.length, WIDTH);
  tpl.copyTo(dest, SpreadsheetApp.CopyPasteType.PASTE_FORMAT, false);
  dest.clearDataValidations();
  dest.setValues(rows);
  tpl.copyTo(dest, SpreadsheetApp.CopyPasteType.PASTE_DATA_VALIDATION, false);
  var idl = ss.getSheetByName('ID_List');
  idl.getRange(idl.getLastRow() + 1, 1, rows.length, 1).setValues(rows.map(function (r) { return [r[1]]; }));
  Logger.log('added ' + rows.length + ' rows starting at row ' + start);
}


// ===== استيراد مرة واحدة: ناس المخزن (Master WH) من NIM EGY 3PL MP Tracker -> Onboarding + OB_Registry بالـ IDs القديمة =====
function importOnboardingFromMP() {
  var MP = '1_MXkrjNe6_FUV_IZl7lU2eMD6s3fZ9zY_w9yczvIyUA', NIM = '1GaMh4GIfanzEvJYpbtvuVLpawERz_-kRzSrWyqovpXs';
  var ss = SpreadsheetApp.getActive();
  var norm = function (s) { return String(s).toLowerCase().replace(/[^a-z ]/g, '').replace(/\s+/g, ' ').trim(); };
  var idByName = {};
  [MAIN, INACTIVE, TERM].forEach(function (nm) {
    var s = ss.getSheetByName(nm), n = s.getLastRow(); if (n < FIRST_DATA_ROW) return;
    s.getRange(FIRST_DATA_ROW, COL_ID, n - FIRST_DATA_ROW + 1, 2).getValues().forEach(function (r) {
      var id = String(r[0]).trim(), k = norm(r[1]); if (id && k && !idByName[k]) idByName[k] = id;
    });
  });
  var dataId = {};
  SpreadsheetApp.openById(NIM).getSheetByName('Data').getDataRange().getValues().slice(1).forEach(function (r) {
    var id = String(r[0]).trim(), k = norm(r[1]), wh = String(r[7]).trim();
    if (id && k && (wh === 'CAIID01' || wh === 'Pending') && !dataId[k]) dataId[k] = id;
  });
  var ob = ss.getSheetByName(ONBOARD), reg = ss.getSheetByName(REG);
  var have = {};
  if (ob.getLastRow() >= OB_FIRST_ROW) ob.getRange(OB_FIRST_ROW, 1, ob.getLastRow() - OB_FIRST_ROW + 1, OB_LASTCOL).getValues().forEach(function (r) {
    if (String(r[1]).trim()) have[String(r[1]).trim().toLowerCase()] = true; if (norm(r[2])) have['n:' + norm(r[2])] = true;
  });
  var tz = ss.getSpreadsheetTimeZone();
  var obRows = [], regRows = [];
  SpreadsheetApp.openById(MP).getSheetByName('Accepted WH').getDataRange().getValues().slice(1).forEach(function (r) {
    if (String(r[2]).trim() !== 'Master WH') return;
    var name = String(r[4]).trim(), k = norm(name); if (!k) return;
    var id = idByName[k] || dataId[k]; if (!id) return;
    if (have[id.toLowerCase()] || have['n:' + k]) return;
    have[id.toLowerCase()] = true; have['n:' + k] = true;
    var d = r[1] instanceof Date ? r[1] : (r[1] ? new Date(Date.parse(String(r[1]).replace(/-/g, ' '))) : '');
    if (d instanceof Date && isNaN(d.getTime())) d = String(r[1]);
    var nid = String(r[7]).trim(), ph = String(r[6]).trim(), ven = String(r[3]).trim();
    if (ph && /^[1-9]\d{9}$/.test(ph)) ph = '0' + ph;
    obRows.push([d, id, name, nid, ven, ph, 'Accepted']);
    regRows.push([id, d, name, nid, ven, ph, 'Accepted']);
  });
  if (!obRows.length) { Logger.log('nothing'); return; }
  var start = ob.getLastRow() + 1; if (start < OB_FIRST_ROW) start = OB_FIRST_ROW;
  var need = start + obRows.length;
  if (need > ob.getMaxRows()) ob.insertRowsAfter(ob.getMaxRows(), need - ob.getMaxRows() + 50);
  var tpl = ob.getRange(OB_FIRST_ROW, 1, 1, OB_LASTCOL);
  var dest = ob.getRange(start, 1, obRows.length, OB_LASTCOL);
  tpl.copyTo(dest, SpreadsheetApp.CopyPasteType.PASTE_FORMAT, false);
  dest.clearDataValidations();
  ob.getRange(start, 4, obRows.length, 1).setNumberFormat('@');
  ob.getRange(start, 6, obRows.length, 1).setNumberFormat('@');
  dest.setValues(obRows);
  tpl.copyTo(dest, SpreadsheetApp.CopyPasteType.PASTE_DATA_VALIDATION, false);
  var rs = reg.getLastRow() + 1;
  if (rs + regRows.length > reg.getMaxRows()) reg.insertRowsAfter(reg.getMaxRows(), rs + regRows.length - reg.getMaxRows() + 50);
  reg.getRange(rs, 4, regRows.length, 1).setNumberFormat('@');
  reg.getRange(rs, 6, regRows.length, 1).setNumberFormat('@');
  reg.getRange(rs, 1, regRows.length, REG_COLS).setValues(regRows);
  Logger.log('added ' + obRows.length + ' onboarding rows from row ' + start);
}


// تصليح فرق التوقيت في تواريخ الاستيراد من MP Tracker (مرة واحدة)
function fixImportedDates() {
  var mpTz = SpreadsheetApp.openById('1_MXkrjNe6_FUV_IZl7lU2eMD6s3fZ9zY_w9yczvIyUA').getSpreadsheetTimeZone();
  var ss = SpreadsheetApp.getActive();
  var fix = function (sh, col, r1, r2) {
    var rg = sh.getRange(r1, col, r2 - r1 + 1, 1);
    var v = rg.getValues().map(function (r) { return [r[0] instanceof Date ? Utilities.formatDate(r[0], mpTz, 'yyyy-MM-dd') : r[0]]; });
    rg.setValues(v);
  };
  var ob = ss.getSheetByName(ONBOARD); fix(ob, 1, 45, 45 + 908 - 1);
  var reg = ss.getSheetByName(REG); var last = reg.getLastRow(); fix(reg, 2, last - 908 + 1, last);
  Logger.log('mpTz=' + mpTz + ' sheetTz=' + ss.getSpreadsheetTimeZone());
}


// ===== Onboarding بيزود صفوف لوحده =====
// لو فاضل أقل من 50 صف فاضي تحت، بيضيف 100 صف بنفس الشكل والقوايم (المكتب / Decision).
function growOnboarding_(sh) {
  try {
    var max = sh.getMaxRows(), last = sh.getLastRow();
    if (max - last >= 50) return;
    sh.insertRowsAfter(max, 100);
    var tpl = sh.getRange(OB_FIRST_ROW, 1, 1, OB_LASTCOL);
    var dest = sh.getRange(max + 1, 1, 100, OB_LASTCOL);
    tpl.copyTo(dest, SpreadsheetApp.CopyPasteType.PASTE_FORMAT, false);
    tpl.copyTo(dest, SpreadsheetApp.CopyPasteType.PASTE_DATA_VALIDATION, false);
  } catch (err) { console.log('grow failed: ' + err); }
}


// ===== الدخول الرئيسي (الـ Trigger بينادي دي) =====
// التابات اللي فيها حضور من عمود M: تعديل الحضور مش محتاج أي حاجة من السكريبت
var ATT_TABS_ = { 'CAIID01': 1, 'Inactive': 1, 'Termination': 1, 'Management': 1 };
function handleEdit(e) {
  if (!e || !e.range) return; // تشغيل بالوقت من حد تاني: ملوش لازمة
  var nm = e.range.getSheet().getName();
  var c1 = e.range.getColumn(), c2 = e.range.getLastColumn();
  // خروج سريع: تعديل في خانات الحضور (من عمود M) تحت العناوين => مفيش حاجة تتعمل (من غير قفل ولا قراية)
  if (ATT_TABS_[nm] && e.range.getRow() > 2 && c1 > COL_STATUS) return;
  var lock = LockService.getScriptLock();
  try { lock.waitLock(30000); } catch (x) { return; }
  try {
    var _lg = logBefore_(e); vendorChange_(e); handleEditCore_(e); vendorChange_(e); logAfter_(e, _lg); growTabs_(e);
    // النقل بين التابات بس لو عمود الحالة (L) اتعدل - والتايمر بيلم أي حاجة فاتت
    if (ATT_TABS_[nm] && c1 <= COL_STATUS && c2 >= COL_STATUS) {
      try { allSweep_(); } catch (tx) { console.log('sweep failed: ' + tx); }
    }
  } finally { lock.releaseLock(); }
}

// termSweep_ + sweepStatus_ مع بعض: كل تابة بتتقري مرة واحدة بس، والنقل بيحصل بس لو فيه حد محتاج يتنقل
function allSweep_() {
  var ss = SpreadsheetApp.getActive();
  var main = ss.getSheetByName(MAIN), ina = ss.getSheetByName(INACTIVE), term = ss.getSheetByName(TERM);
  var read = function (sh) {
    var out = {}; if (!sh) return out;
    var last = sh.getLastRow(); if (last < FIRST_DATA_ROW) return out;
    sh.getRange(FIRST_DATA_ROW, COL_STATUS, last - FIRST_DATA_ROW + 1, 1).getValues()
      .forEach(function (r) { out[String(r[0]).trim().toLowerCase()] = true; });
    return out;
  };
  var m = read(main), i = read(ina), t = read(term);
  var go = function (src, dst, w) {
    if (!src || !dst) return;
    var last = src.getLastRow();
    if (last >= FIRST_DATA_ROW) moveRows_(src, dst, FIRST_DATA_ROW, last, w);
  };
  if (m.termination) go(main, term, 'termination');
  if (i.termination) go(ina, term, 'termination');
  if (t.active) go(term, main, 'active');
  if (t.inactive) go(term, ina, 'inactive');
  if (m.inactive) go(main, ina, 'inactive');
  if (i.active) go(ina, main, 'active');
}

// تنظيف: بينقل أي صف حالته مش متوافقة مع التابة اللي هو فيها (مابقتش بتتنادى - allSweep_ مكانها)
function sweepStatus_() {
  var ss = SpreadsheetApp.getActive();
  var main = ss.getSheetByName(MAIN), ina = ss.getSheetByName(INACTIVE);
  [[main, ina, 'inactive'], [ina, main, 'active']].forEach(function (p) {
    var last = p[0].getLastRow(); if (last < FIRST_DATA_ROW) return;
    var st = p[0].getRange(FIRST_DATA_ROW, COL_STATUS, last - FIRST_DATA_ROW + 1, 1).getValues();
    var any = st.some(function (r) { return String(r[0]).trim().toLowerCase() === p[2]; });
    if (any) moveRows_(p[0], p[1], FIRST_DATA_ROW, last, p[2]);
  });
}

// ===== كل التابات بتزود صفوف لوحدها =====
// لو فاضل أقل من 50 صف فاضي تحت، بيضيف 100 صف بنفس شكل وقوايم أول صف بيانات.
var GROW_TABS = { 'CAIID01': 3, 'Inactive': 3, 'Termination': 3, 'Management': 3, 'Onboarding': 3, 'Onboarding Archive': 2 };
function growTabs_(e) {
  try {
    var ss = e.source, name = e.range.getSheet().getName();
    var names = (name === MAIN || name === INACTIVE) ? [MAIN, INACTIVE] : (name === ONBOARD ? [ONBOARD, 'Onboarding Archive'] : [name]);
    names.forEach(function (n) { if (GROW_TABS[n]) growSheet_(ss.getSheetByName(n), GROW_TABS[n]); });
  } catch (err) { console.log('grow failed: ' + err); }
}
function growSheet_(sh, firstRow) {
  if (!sh) return;
  var max = sh.getMaxRows(), last = sh.getLastRow();
  if (max - last >= 50) return;
  sh.insertRowsAfter(max, 100);
  var w = sh.getMaxColumns();
  var tpl = sh.getRange(firstRow, 1, 1, w);
  var dest = sh.getRange(max + 1, 1, 100, w);
  tpl.copyTo(dest, SpreadsheetApp.CopyPasteType.PASTE_FORMAT, false);
  tpl.copyTo(dest, SpreadsheetApp.CopyPasteType.PASTE_DATA_VALIDATION, false);
}


// ===== الشيفت في Onboarding (عمود H) بيتنقل لـ CAIID01 (عمود K) على طول =====
var OB_SHIFT = 8, COL_SHIFT = 11;
function syncShift_(e) {
  try {
    var sh = e.range.getSheet();
    var r1 = Math.max(e.range.getRow(), OB_FIRST_ROW), r2 = e.range.getLastRow();
    if (r2 < r1) return;
    var vals = sh.getRange(r1, 1, r2 - r1 + 1, OB_SHIFT).getValues();
    var want = {};
    vals.forEach(function (v) {
      var id = String(v[OB_ID - 1]).trim(), shift = String(v[OB_SHIFT - 1]).trim();
      if (id && shift) want[id.toLowerCase()] = shift;
    });
    if (!Object.keys(want).length) return;
    var main = e.source.getSheetByName(MAIN);
    var last = main.getLastRow(); if (last < FIRST_DATA_ROW) return;
    var ids = main.getRange(FIRST_DATA_ROW, COL_ID, last - FIRST_DATA_ROW + 1, 1).getValues();
    for (var i = 0; i < ids.length; i++) {
      var k = String(ids[i][0]).trim().toLowerCase();
      if (want[k]) main.getRange(FIRST_DATA_ROW + i, COL_SHIFT).setValue(want[k]);
    }
  } catch (err) { console.log('shift sync failed: ' + err); }
}


// ===== تلوين الصف اللي واقف عليه =====
// بيكتب رقم الصف واسم التابة في _sel، وConditional formatting بيلون الصف كله.
var SEL_TABS = ['CAIID01', 'Inactive', 'Management', 'Onboarding'];
function onSelectionChange_DISABLED(e) {
  try {
    if (!e || !e.range) return;
    var name = e.range.getSheet().getName();
    if (SEL_TABS.indexOf(name) < 0) return;
    var s = e.source.getSheetByName('_sel'); if (!s) return;
    s.getRange(1, 1, 1, 2).setValues([[e.range.getRow(), name]]);
  } catch (err) {}
}


// ===== مراجعة مع الشيت القديم (NIM CAIID01) - تشغيل يدوي =====
// 1) أي ID مش موجود عندنا بيتضاف (Active -> CAIID01 / Inactive -> Inactive بآخر يوم ليه داتا).
// 2) أي خانة حضور فاضية عندنا ومليانة هناك بتتملى. الخانات اللي فيها داتا عندنا مش بتتغير.
var OK_ST = ['P', 'WO', 'A', 'V', 'AL', 'ALC', 'SL', 'CTL', 'WPH', 'DL', 'ML', 'PH', 'PL', 'EX', 'WOC'];
function syncFromNIM() {
  var NIM = '1GaMh4GIfanzEvJYpbtvuVLpawERz_-kRzSrWyqovpXs';
  var W = 12 + 122 * 3;
  var ss = SpreadsheetApp.getActive();
  var main = ss.getSheetByName(MAIN), ina = ss.getSheetByName(INACTIVE);
  var src = SpreadsheetApp.openById(NIM).getSheetByName('CAIID01').getDataRange().getValues();
  var load = function (sh) { var n = sh.getLastRow(); return n < FIRST_DATA_ROW ? [] : sh.getRange(FIRST_DATA_ROW, 1, n - FIRST_DATA_ROW + 1, W).getValues(); };
  var idx = {};
  [[main, load(main)], [ina, load(ina)]].forEach(function (p) {
    p[1].forEach(function (row, i) { var k = String(row[COL_ID - 1]).trim().toLowerCase(); if (k && !idx[k]) idx[k] = { sh: p[0], r: FIRST_DATA_ROW + i, v: row }; });
  });
  var S = new Date(2026, 8, 1), DAY = 86400000;
  var fills = 0, fail = 0, addA = [], addI = [];
  src.slice(2).forEach(function (r) {
    var id = String(r[0]).trim(); if (!id) return;
    var o = idx[id.toLowerCase()];
    if (o) {
      for (var j = 11; j < r.length && j + 1 < W; j++) {
        var v = r[j];
        if (v === '' || v === null) continue;
        if (String(o.v[j + 1]).trim() !== '') continue;
        var kind = (j - 11) % 3, sv = String(v).trim().toUpperCase();
        var ok = kind === 0 ? OK_ST.indexOf(sv) >= 0 : (kind === 1 ? ['N', 'B', 'M'].indexOf(sv) >= 0 : !isNaN(Number(v)));
        if (!ok) { fail++; continue; }
        o.sh.getRange(o.r, j + 2).setValue(kind === 2 ? v : sv); fills++;
      }
      return;
    }
    var row = new Array(W).fill('');
    for (var c = 0; c < Math.min(r.length, W - 1); c++) row[c + 1] = r[c];
    if (String(r[10]).trim().toLowerCase() === 'inactive') {
      var last = -1; for (var jj = 11; jj < r.length; jj++) if (String(r[jj]).trim() !== '') last = jj;
      row[0] = last >= 0 ? new Date(S.getTime() + Math.floor((last - 11) / 3) * DAY) : '';
      addI.push(row);
    } else addA.push(row);
  });
  var put = function (sh, rows) {
    if (!rows.length) return;
    var start = lastIdRow_(sh) + 1;
    if (start + rows.length > sh.getMaxRows()) sh.insertRowsAfter(sh.getMaxRows(), rows.length + 50);
    var tpl = sh.getRange(FIRST_DATA_ROW, 1, 1, W), dest = sh.getRange(start, 1, rows.length, W);
    tpl.copyTo(dest, SpreadsheetApp.CopyPasteType.PASTE_FORMAT, false);
    dest.clearDataValidations();
    dest.setValues(rows);
    tpl.copyTo(dest, SpreadsheetApp.CopyPasteType.PASTE_DATA_VALIDATION, false);
    var idl = ss.getSheetByName('ID_List');
    idl.getRange(idl.getLastRow() + 1, 1, rows.length, 1).setValues(rows.map(function (x) { return [x[1]]; }));
  };
  put(main, addA); put(ina, addI);
  Logger.log('filled ' + fills + ' cells, failed ' + fail + ', added active ' + addA.length + ', added inactive ' + addI.length);
}


// تشغيل كل دقيقة (Trigger بالوقت باسم المالك) لنقل أي حد اتعلق - بقت بتعمل Termination كمان
function sweepTimer() {
  var lock = LockService.getScriptLock();
  try { lock.waitLock(30000); } catch (x) { return; }
  try { allSweep_(); } finally { lock.releaseLock(); }
}


// ================= Edit Log =================
var LOG_SHEET_ = 'Edit Log';
var CUR_USER_ = '';
function curUser_(e) {
  try { var u = e && e.user; if (!u) return ''; if (typeof u === 'string') return u; return u.getEmail() || ''; } catch (x) { return ''; }
}
function writeLog_(rows) {
  try {
    if (!rows || !rows.length) return;
    var sh = SpreadsheetApp.getActive().getSheetByName(LOG_SHEET_);
    if (!sh) return;
    sh.getRange(sh.getLastRow() + 1, 1, rows.length, 8).setValues(rows);
  } catch (x) {}
}
function logBefore_(e) {
  CUR_USER_ = curUser_(e);
  try {
    var sh = e.range.getSheet(), nm = sh.getName();
    if (nm !== MAIN && nm !== INACTIVE && nm !== ONBOARD) return null;
    var c1 = e.range.getColumn(), c2 = e.range.getLastColumn();
    if ((nm === MAIN || nm === INACTIVE) && c1 >= 13) return null; // attendance cells not logged
    var r1 = e.range.getRow();
    if (r1 < 3) return null;
    var n = Math.min(e.range.getNumRows(), 300);
    var info = sh.getRange(r1, 2, n, 2).getDisplayValues();
    var multi = (n > 1 || c2 > c1);
    return { nm: nm, r1: r1, n: n, c1: c1, a1: e.range.getA1Notation(), info: info,
             oldV: (e.oldValue !== undefined && e.oldValue !== null) ? String(e.oldValue) : '',
             newV: (e.value !== undefined && e.value !== null) ? String(e.value) : (multi ? '(multi)' : '') };
  } catch (x) { return null; }
}
function logAfter_(e, L) {
  if (!L) return;
  try {
    var sh = SpreadsheetApp.getActive().getSheetByName(L.nm);
    var after = null;
    try { after = sh.getRange(L.r1, 2, L.n, 2).getDisplayValues(); } catch (x) {}
    var hdr = '';
    try { hdr = sh.getRange(2, L.c1).getDisplayValue(); } catch (x) {}
    var rows = [], now = new Date();
    for (var i = 0; i < L.n; i++) {
      var id = L.info[i][0], name = L.info[i][1];
      if (!id && after && after[i]) { id = after[i][0]; if (!name) name = after[i][1]; }
      if (!id && !name && L.n > 1) continue;
      rows.push([now, CUR_USER_ || 'unknown', L.nm, 'Edit: ' + hdr, id, name,
                 L.n > 1 ? L.a1 + ' (row ' + (L.r1 + i) + ')' : L.a1,
                 L.n > 1 ? '(multi)' : (L.oldV + ' → ' + L.newV)]);
    }
    writeLog_(rows);
  } catch (x) {}
}
function moveRows_(src, dest, startRow, endRow, wanted) {
  var moved = [];
  try {
    var n = endRow - startRow + 1;
    if (n > 0) {
      var v = src.getRange(startRow, 1, n, COL_STATUS).getDisplayValues();
      var w = String(wanted || '').trim().toLowerCase();
      for (var i = 0; i < n; i++) {
        var s = String(v[i][COL_STATUS - 1]).trim().toLowerCase();
        if (v[i][COL_ID - 1] && (!w || s === w)) moved.push([v[i][COL_ID - 1], v[i][COL_NAME - 1], String(v[i][COL_STATUS - 1]).trim()]);
      }
    }
  } catch (x) {}
  var saved = clearFilters_([src, dest]);
  var res;
  try { res = moveRowsCore_(src, dest, startRow, endRow, wanted); }
  finally { restoreFilters_(saved); }
  var now = new Date();
  writeLog_(moved.map(function (m) {
    return [now, CUR_USER_ || 'auto', src.getName() + ' → ' + dest.getName(), 'Moved: ' + (wanted || ''), m[0], m[1], '', ''];
  }));
  histAppend_(moved.map(function (m) {
    var s0 = String(m[2] || wanted || '').toLowerCase();
    var st = s0 === 'inactive' ? 'Inactive' : (s0 === 'termination' ? 'Termination' : 'Active');
    return [m[0], today_(), st, CUR_USER_ || 'auto'];
  }));
  return res;
}

// Filters hide rows -> moving rows fails ("filtered out row"). Clear criteria during the move, then restore.
function clearFilters_(sheets) {
  var saved = [];
  (sheets || []).forEach(function (sh) {
    try {
      var f = sh.getFilter(); if (!f) return;
      var r = f.getRange(), c0 = r.getColumn(), nc = r.getNumColumns(), crit = {}, any = false;
      for (var c = c0; c < c0 + nc; c++) {
        var k = f.getColumnFilterCriteria(c);
        if (k) { crit[c] = k.copy().build(); any = true; }
      }
      if (any) {
        for (var c2 in crit) f.removeColumnFilterCriteria(Number(c2));
        saved.push({ f: f, crit: crit });
      }
    } catch (x) {}
  });
  return saved;
}
function restoreFilters_(saved) {
  (saved || []).forEach(function (s) {
    for (var c in s.crit) { try { s.f.setColumnFilterCriteria(Number(c), s.crit[c]); } catch (x) {} }
  });
}
function testFilterTime() {
  var t = Date.now();
  var ss = SpreadsheetApp.getActive();
  var s = clearFilters_([ss.getSheetByName(MAIN), ss.getSheetByName(INACTIVE)]);
  restoreFilters_(s);
  Logger.log('filter check ms: ' + (Date.now() - t));
}

// ================= Office change in Onboarding -> fix ID =================
// When the Vendor (office) of a row in Onboarding changes, the ID prefix follows it:
// e.g. NOK01939A + vendor HYC -> HYC01939A. Number and last letter stay the same.
// The new ID is used only if no ID with the same office + number exists.
function vendorPrefix_(v) {
  var p = String(v || '').replace(/[^A-Za-z]/g, '').substring(0, 3).toUpperCase();
  return p.length === 3 ? p : '';
}
function idTaken_(ss, pre, num) {
  try {
    var tf = ss.createTextFinder('^' + pre + num + '[A-Za-z]*$').useRegularExpression(true).matchEntireCell(true).matchCase(false);
    return !!tf.findNext();
  } catch (x) { return true; }
}
function renameId_(ss, oldId, newId, vendor) {
  ss.getSheets().forEach(function (s) {
    if (s.getName() === LOG_SHEET_ || s.getName() === 'Branch_IDs') return;
    try { s.createTextFinder(oldId).matchEntireCell(true).matchCase(true).replaceAllWith(newId); } catch (x) {}
  });
  [MAIN, INACTIVE, TERM].forEach(function (n) {
    var s = ss.getSheetByName(n); if (!s) return;
    var lr = s.getLastRow(); if (lr < FIRST_DATA_ROW) return;
    var ids = s.getRange(FIRST_DATA_ROW, COL_ID, lr - FIRST_DATA_ROW + 1, 1).getValues();
    for (var k = 0; k < ids.length; k++) {
      if (String(ids[k][0]).trim() === newId) s.getRange(FIRST_DATA_ROW + k, COL_ENTITY).setValue(vendor);
    }
  });
}
function vendorChange_(e) {
  try {
    var sh = e.range.getSheet();
    if (sh.getName() !== ONBOARD) return;
    var c1 = e.range.getColumn(), c2 = e.range.getLastColumn();
    var r1 = Math.max(e.range.getRow(), OB_FIRST_ROW), r2 = e.range.getLastRow();
    if (r2 < r1) return;
    var vals = sh.getRange(r1, 1, r2 - r1 + 1, OB_OFFICE).getValues();
    var ss = SpreadsheetApp.getActive(), msgs = [];
    for (var i = 0; i < vals.length; i++) {
      var id = String(vals[i][OB_ID - 1] || '').trim();
      var vendor = String(vals[i][OB_OFFICE - 1] || '').trim();
      var pre = vendorPrefix_(vendor);
      if (!id || !pre || !/^[A-Za-z]{3}\d/.test(id)) continue;
      if (id.substring(0, 3).toUpperCase() === pre) continue;
      var rest = id.substring(3), num = (rest.match(/^\d+/) || [''])[0];
      var newId = pre + rest;
      if (idTaken_(ss, pre, num)) { msgs.push(id + ': ' + newId + ' already used - ID not changed'); continue; }
      renameId_(ss, id, newId, vendor);
      msgs.push(id + ' → ' + newId);
      writeLog_([[new Date(), CUR_USER_ || 'unknown', 'Onboarding', 'ID changed (office)', newId, '', 'B' + (r1 + i), id + ' → ' + newId]]);
    }
    if (msgs.length) ss.toast(msgs.join('\n'), 'ID', 8);
  } catch (x) {}
}

// ================= Status history (day-by-day Statues for Live) =================
// Every move between CAIID01 and Inactive is recorded with the date it happened.
// Live uses it to show each day's Statues as it was on that day.
var HIST_SHEET_ = 'Status_History';
function today_() { var d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
function histAppend_(rows) {
  try {
    if (!rows || !rows.length) return;
    var sh = SpreadsheetApp.getActive().getSheetByName(HIST_SHEET_);
    if (!sh) return;
    sh.getRange(sh.getLastRow() + 1, 1, rows.length, 4).setValues(rows);
  } catch (x) {}
}
function seedStatusHistory() {
  var ss = SpreadsheetApp.getActive(), h = ss.getSheetByName(HIST_SHEET_);
  if (!h || h.getLastRow() > 1) { Logger.log('already seeded'); return; }
  var rows = [], s, lr;
  s = ss.getSheetByName(INACTIVE); lr = s.getLastRow();
  if (lr >= FIRST_DATA_ROW) s.getRange(FIRST_DATA_ROW, 1, lr - FIRST_DATA_ROW + 1, 2).getValues().forEach(function (r) {
    if (r[0] !== '' && String(r[1]).trim()) rows.push([String(r[1]).trim(), r[0], 'Inactive', 'seed']);
  });
  s = ss.getSheetByName(MAIN); lr = s.getLastRow();
  if (lr >= FIRST_DATA_ROW) s.getRange(FIRST_DATA_ROW, 1, lr - FIRST_DATA_ROW + 1, 2).getValues().forEach(function (r) {
    if (r[0] !== '' && String(r[1]).trim()) rows.push([String(r[1]).trim(), r[0], 'Active', 'seed (reactivated)']);
  });
  if (rows.length) h.getRange(2, 1, rows.length, 4).setValues(rows);
  Logger.log('seeded ' + rows.length);
}


// ===== Termination =====
// Statues = Termination في CAIID01 أو Inactive => الصف يتنقل لتابة Termination (تاريخ اليوم في A) ويتشال من مكانه.
// في تابة Termination: Active => يرجع CAIID01 ، Inactive => يرجع Inactive (إبراهيم وإسلام بس يقدروا يعدلوا التابة).
// (مابقتش بتتنادى - allSweep_ مكانها)
function termSweep_() {
  var ss = SpreadsheetApp.getActive();
  var main = ss.getSheetByName(MAIN), ina = ss.getSheetByName(INACTIVE), term = ss.getSheetByName(TERM);
  if (!term) return;
  [[main, term, 'termination'], [ina, term, 'termination'], [term, main, 'active'], [term, ina, 'inactive']].forEach(function (p) {
    if (!p[0] || !p[1]) return;
    var last = p[0].getLastRow(); if (last < FIRST_DATA_ROW) return;
    var st = p[0].getRange(FIRST_DATA_ROW, COL_STATUS, last - FIRST_DATA_ROW + 1, 1).getValues();
    var any = st.some(function (r) { return String(r[0]).trim().toLowerCase() === p[2]; });
    if (any) moveRows_(p[0], p[1], FIRST_DATA_ROW, last, p[2]);
  });
}


// ===== أرشيف شهري: الشيت يفضل فيه الشهر اللي فات + الشهر الحالي + الشهر الجاي بس =====
var ARCH_ID = '1yfhb2YnAGEDYemZQ0rZ5Nw242u-QS8xNxw4Z0pZXMy8'; // CAIID01 - Attendance Archive
var LIVE_ID = '1yE4v03zlqJotmLxdQtsbrHxfYpuQaJOfRQ17634HsQA'; // CAIID01 - Live Attendance 26
var ROLL_TABS = ['CAIID01', 'Inactive', 'Termination'];
function mStart_(d, off) { return new Date(d.getFullYear(), d.getMonth() + off, 1); }
function tz_() { return Session.getScriptTimeZone() || 'Africa/Cairo'; }

function monthlyRoll() {
  var lock = LockService.getScriptLock();
  lock.waitLock(300000);
  try {
    var ss = SpreadsheetApp.getActive(), now = new Date();
    var keepFrom = mStart_(now, -1), keepTo = mStart_(now, 2);
    var arch = SpreadsheetApp.openById(ARCH_ID);
    archiveLiveData_(arch, keepFrom);
    freezeLiveMonths_(keepFrom);
    ROLL_TABS.forEach(function (n) { var sh = ss.getSheetByName(n); if (sh) rollTab_(sh, arch, keepFrom, keepTo); });
    try { archiveIdleInactive_(ss, arch); } catch (ax) { console.log('idle archive failed: ' + ax); }
    refreshHeaderBackup_(ss);
    SpreadsheetApp.flush();
  } finally { lock.releaseLock(); }
}

function dateCols_(sh) {
  var maxC = sh.getMaxColumns(), out = [];
  if (maxC < 13) return out;
  sh.getRange(1, 13, 1, maxC - 12).getValues()[0].forEach(function (v, i) {
    if (v instanceof Date) out.push({ c: 13 + i, d: new Date(v.getFullYear(), v.getMonth(), v.getDate()) });
  });
  return out;
}

function rollTab_(sh, arch, keepFrom, keepTo) {
  var tz = tz_();
  // 1) الشهور القديمة -> الأرشيف وتتمسح
  var cols = dateCols_(sh);
  var old = cols.filter(function (x) { return x.d < keepFrom; });
  if (old.length) {
    var first = old[0].c, last = old[old.length - 1].c + 2;
    var lab = Utilities.formatDate(old[0].d, tz, 'MMM yy');
    var lab2 = Utilities.formatDate(old[old.length - 1].d, tz, 'MMM yy');
    var name = sh.getName() + ' | ' + lab + (lab2 !== lab ? ' - ' + lab2 : '');
    var cp = sh.copyTo(arch);
    if (arch.getSheetByName(name)) name += ' (' + Utilities.formatDate(new Date(), tz, 'yyyyMMdd') + ')';
    cp.setName(name);
    var cmax = cp.getMaxColumns();
    if (cmax > last) cp.deleteColumns(last + 1, cmax - last);
    if (first > 13) cp.deleteColumns(13, first - 13);
    sh.deleteColumns(first, last - first + 1);
  }
  // 2) أي أيام بعد الشهر الجاي تتمسح (بتتضاف لوحدها في وقتها)
  cols = dateCols_(sh);
  var fut = cols.filter(function (x) { return x.d >= keepTo; });
  if (fut.length) sh.deleteColumns(fut[0].c, fut[fut.length - 1].c + 2 - fut[0].c + 1);
  // 3) نضمن عمود فاضي في الآخر (الفورمولات بتمتد معاه)
  cols = dateCols_(sh);
  var lastOT = cols.length ? cols[cols.length - 1].c + 2 : 12;
  if (sh.getMaxColumns() <= lastOT) sh.insertColumnAfter(sh.getMaxColumns());
  // 4) نضيف أيام الشهر الجاي لو مش موجودة
  var lastD = cols.length ? cols[cols.length - 1].d : new Date(keepFrom.getTime() - 86400000);
  var add = [];
  for (var d = new Date(lastD.getFullYear(), lastD.getMonth(), lastD.getDate() + 1); d < keepTo; d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1)) add.push(d);
  if (add.length && cols.length) {
    var k = add.length, start = lastOT + 1;
    sh.insertColumnsAfter(lastOT, 3 * k);
    var rows = sh.getMaxRows();
    var tpl = sh.getRange(1, cols[0].c, rows, 3);
    for (var i = 0; i < k; i++) {
      var dst = sh.getRange(1, start + 3 * i, rows, 3);
      tpl.copyTo(dst, SpreadsheetApp.CopyPasteType.PASTE_FORMAT, false);
      tpl.copyTo(dst, SpreadsheetApp.CopyPasteType.PASTE_DATA_VALIDATION, false);
    }
    var h1 = [], h2 = [];
    add.forEach(function (x) { h1.push(x, '', ''); h2.push('Status', 'Shift', 'OT'); });
    sh.getRange(1, start, 2, 3 * k).setValues([h1, h2]);
    sh.setColumnWidths(start, 3 * k, 102);
  }
}

function refreshHeaderBackup_(ss) {
  var bk = ss.getSheetByName('Header_Backup'); if (!bk) return;
  [['CAIID01', 1], ['Inactive', 4]].forEach(function (p) {
    var sh = ss.getSheetByName(p[0]); if (!sh) return;
    var w = sh.getMaxColumns();
    if (bk.getMaxColumns() < w) bk.insertColumnsAfter(bk.getMaxColumns(), w - bk.getMaxColumns());
    var r = bk.getRange(p[1], 1, 2, bk.getMaxColumns()); r.breakApart(); r.clear();
    sh.getRange(1, 1, 2, w).copyTo(bk.getRange(p[1], 1));
  });
}

// صفوف تابة Data في اللايف اللي تاريخها قبل الشهر اللي فات -> تابة Data في الأرشيف
function archiveLiveData_(arch, keepFrom) {
  var props = PropertiesService.getScriptProperties();
  var done = props.getProperty('ARCH_DATA_BEFORE');
  var doneD = done ? new Date(Number(done)) : null;
  var live = SpreadsheetApp.openById(LIVE_ID), d = live.getSheetByName('Data');
  var n = d.getLastRow(); if (n < 2) return;
  var vals = d.getRange(1, 1, n, 18).getValues();
  var rows = vals.slice(1).filter(function (r) { return r[0] instanceof Date && r[0] < keepFrom && (!doneD || r[0] >= doneD); });
  var a = arch.getSheetByName('Data') || arch.insertSheet('Data');
  if (a.getLastRow() === 0) a.getRange(1, 1, 1, 18).setValues([vals[0]]);
  for (var i = 0; i < rows.length; i += 5000) {
    var ch = rows.slice(i, i + 5000), at = a.getLastRow() + 1;
    if (a.getMaxRows() < at + ch.length) a.insertRowsAfter(a.getMaxRows(), at + ch.length - a.getMaxRows());
    a.getRange(at, 1, ch.length, 18).setValues(ch);
  }
  props.setProperty('ARCH_DATA_BEFORE', String(keepFrom.getTime()));
}

// تابات الشهور القديمة في اللايف تتثبت قيم (مش فورمولات)
function freezeLiveMonths_(keepFrom) {
  var live = SpreadsheetApp.openById(LIVE_ID), tz = tz_();
  live.getSheets().forEach(function (s) {
    var m = s.getName().match(/^([A-Za-z]{3}) (\d{2})$/); if (!m) return;
    var g = s.getRange('G12').getValue(); if (!(g instanceof Date)) return;
    if (g >= keepFrom) return;
    if (!s.getRange('A13').getFormula()) return;
    var r = s.getRange(1, 1, s.getMaxRows(), s.getMaxColumns());
    r.copyTo(r, { contentsOnly: true });
  });
}

// مرة واحدة: اللايف يقرأ الشهور اللي في الشيت بس (أخف بكتير)
function setupLiveWindow_() {
  var live = SpreadsheetApp.openById(LIVE_ID);
  var raw = live.getSheetByName('Raw');
  var f = raw.getRange('A1').getFormula();
  f = f.replace(/BDQ(\d+)/g, 'KZ$1');
  raw.getRange('A1').setFormula(f);
  var data = live.getSheetByName('Data');
  var g = data.getRange('A2').getFormula();
  g = g.replace('Raw!A3:BDP3200', 'Raw!A3:KZ3200').replace(/nd,\d+,/, 'nd,COUNT(Raw!L1:KZ1),').replace('DATE(2026,9,1)', 'Raw!L1');
  data.getRange('A2').setFormula(g);
  var arc = live.getSheetByName('Archive'); if (arc) live.deleteSheet(arc);
  if (raw.getMaxColumns() > 1400) raw.deleteColumns(321, 1153);
}

function installRollTrigger_() {
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'monthlyRoll') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('monthlyRoll').timeBased().onMonthDay(1).atHour(2).create();
}

// شغّلها مرة واحدة دلوقتي
function migrateNow() {
  monthlyRoll();
  setupLiveWindow_();
  installRollTrigger_();
}


// ===== تخفيف الشيت: من غير TODAY / NOW / IMPORTRANGE =====
// الحاجات دي بتخلي الشيت يحسب من الأول مع كل تعديل. بدلها السكريبت بيكتب القيم مرة واحدة كل يوم:
// 1) تواريخ Absence Report (C4, C5) و New Hires by Office (B3) بتتكتب DATE ثابتة كل يوم.
// 2) تلوين يوم الأوف بقى "النص = اسم اليوم" بدل NOW()، واسم اليوم بيتحدث لما اليوم يتغير
//    (نفس الحساب القديم: الساعة دلوقتي + ساعتين).
// 3) Branch_IDs بقت قيم ثابتة بتتنسخ من NIM (Data!A2:B6000) مرة كل يوم بدل IMPORTRANGE.
// شغّل setupLight مرة واحدة بس (من حساب المالك). بعد كده lightRefresh بتشتغل لوحدها كل ساعة.
var NIM_ID_ = '1GaMh4GIfanzEvJYpbtvuVLpawERz_-kRzSrWyqovpXs';
var DAYOFF_COL_ = { 'CAIID01': 9, 'Inactive': 9, 'Termination': 9, 'Management': 8 }; // عمود Week off
var WEEKDAYS_ = ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

function setupLight() {
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'lightRefresh') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('lightRefresh').timeBased().everyHours(1).create();
  var props = PropertiesService.getScriptProperties();
  props.deleteProperty('LIGHT_DAY'); props.deleteProperty('LIGHT_DATE');
  lightRefresh();
  Logger.log('done: dates, day-off colors and Branch_IDs are now static; lightRefresh runs every hour');
}

function lightRefresh() {
  var lock = LockService.getScriptLock();
  try { lock.waitLock(60000); } catch (x) { return; }
  try {
    var ss = SpreadsheetApp.getActive(), tz = ss.getSpreadsheetTimeZone();
    var props = PropertiesService.getScriptProperties();
    var now = new Date();
    var dayName = Utilities.formatDate(new Date(now.getTime() + 2 * 3600000), tz, 'EEEE'); // زي NOW()+(2/24)
    if (props.getProperty('LIGHT_DAY') !== dayName) {
      setDayOffRules_(ss, dayName);
      props.setProperty('LIGHT_DAY', dayName);
    }
    var todayStr = Utilities.formatDate(now, tz, 'yyyy-MM-dd');
    if (props.getProperty('LIGHT_DATE') !== todayStr) {
      setStaticDates_(ss, todayStr);
      try { refreshBranchIds_(ss); } catch (bx) { console.log('Branch_IDs refresh failed: ' + bx); }
      props.setProperty('LIGHT_DATE', todayStr);
    }
  } finally { lock.releaseLock(); }
}

// تواريخ ثابتة (DATE) مكان TODAY() - بتتكتب مرة في اليوم
function setStaticDates_(ss, todayStr) {
  var p = todayStr.split('-'), y = Number(p[0]), m = Number(p[1]), d = Number(p[2]);
  var ab = ss.getSheetByName('Absence Report');
  if (ab) {
    ab.getRange('C4').setFormula('=DATE(' + y + ',' + m + ',1)');
    ab.getRange('C5').setFormula('=DATE(' + y + ',' + m + ',' + d + ')-1');
  }
  var nh = ss.getSheetByName('New Hires by Office');
  if (nh) nh.getRange('B3').setFormula('=DATE(' + y + ',' + m + ',1)');
}

// تلوين يوم الأوف: "النص = اسم اليوم" بدل الفورمولا اللي فيها NOW()
function setDayOffRules_(ss, dayName) {
  Object.keys(DAYOFF_COL_).forEach(function (name) {
    var sh = ss.getSheetByName(name); if (!sh) return;
    var col = DAYOFF_COL_[name], changed = false;
    var rules = sh.getConditionalFormatRules().map(function (r) {
      var bc = r.getBooleanCondition(); if (!bc) return r;
      var type = bc.getCriteriaType(), vals = bc.getCriteriaValues();
      var rg = r.getRanges();
      var onCol = rg.length && rg[0].getColumn() === col && rg[0].getNumColumns() === 1;
      var isNow = type === SpreadsheetApp.BooleanCriteria.CUSTOM_FORMULA && /NOW\(/i.test(String(vals[0]));
      var isDay = type === SpreadsheetApp.BooleanCriteria.TEXT_EQUAL_TO && WEEKDAYS_.indexOf(String(vals[0])) >= 0;
      if (!onCol || !(isNow || isDay)) return r;
      if (isDay && String(vals[0]) === dayName) return r;
      changed = true;
      return r.copy().whenTextEqualTo(dayName).build();
    });
    if (changed) sh.setConditionalFormatRules(rules);
  });
}

// ===== تخفيف Inactive: اللي ملهمش ولا خانة حضور في الشهور اللي في الشيت -> الأرشيف =====
// الشرط: Statues = Inactive + تاريخ الـ Inactive (عمود A) قبل أول يوم في الشيت + كل خانات الحضور فاضية.
// بيتنقلوا لتابة "Inactive Archive" في شيت الأرشيف (CAIID01 - Attendance Archive) بتاريخ الأرشفة + A..L.
// الـ ID بيفضل محجوز (بيتضاف لـ ID_List لو مش موجود) عشان محدش ياخد نفس الرقم.
// لو حد منهم اتقبل تاني من Onboarding بيرجع CAIID01 بنفس الـ ID عادي.
// بتشتغل لوحدها مع monthlyRoll أول كل شهر، وممكن تشغّلها بإيدك: archiveIdleInactive
function archiveIdleInactive() {
  var lock = LockService.getScriptLock();
  lock.waitLock(300000);
  try { archiveIdleInactive_(SpreadsheetApp.getActive(), SpreadsheetApp.openById(ARCH_ID)); }
  finally { lock.releaseLock(); }
}

function archiveIdleInactive_(ss, arch) {
  var ina = ss.getSheetByName(INACTIVE); if (!ina) return;
  var cols = dateCols_(ina); if (!cols.length) return;
  var windowStart = cols[0].d; // أول يوم في الشيت
  var lastRow = lastIdRow_(ina); if (lastRow < FIRST_DATA_ROW) return;
  var width = Math.max(ina.getLastColumn(), COL_STATUS);
  var n = lastRow - FIRST_DATA_ROW + 1;
  var vals = ina.getRange(FIRST_DATA_ROW, 1, n, width).getValues();
  var idle = [];
  for (var i = 0; i < n; i++) {
    var r = vals[i];
    var id = String(r[COL_ID - 1]).trim();
    if (!id) continue;
    if (String(r[COL_STATUS - 1]).trim().toLowerCase() !== 'inactive') continue;
    var dt = r[COL_DATE - 1];
    if (!(dt instanceof Date) || dt >= windowStart) continue;
    var empty = true;
    for (var c = COL_STATUS; c < width; c++) if (String(r[c]).trim() !== '') { empty = false; break; }
    if (empty) idle.push(i);
  }
  if (!idle.length) { Logger.log('nothing to archive'); return; }

  // 1) نسخة في الأرشيف الأول
  var a = arch.getSheetByName('Inactive Archive') || arch.insertSheet('Inactive Archive');
  if (a.getLastRow() === 0) {
    var hdr = ina.getRange(2, 1, 1, COL_STATUS).getDisplayValues()[0];
    a.getRange(1, 1, 1, COL_STATUS + 1).setValues([['Archived On'].concat(hdr)]);
  }
  var today = today_();
  var out = idle.map(function (i) { return [today].concat(vals[i].slice(0, COL_STATUS)); });
  var at = a.getLastRow() + 1;
  if (a.getMaxRows() < at + out.length) a.insertRowsAfter(a.getMaxRows(), at + out.length - a.getMaxRows());
  a.getRange(at, 1, out.length, COL_STATUS + 1).setValues(out);
  SpreadsheetApp.flush();

  // 2) الـ IDs تفضل محجوزة
  var idl = ss.getSheetByName('ID_List');
  if (idl) {
    var have = {};
    if (idl.getLastRow() >= 1) idl.getRange(1, 1, idl.getLastRow(), 1).getValues().forEach(function (r) { have[String(r[0]).trim().toLowerCase()] = true; });
    var add = [];
    idle.forEach(function (i) { var id = String(vals[i][COL_ID - 1]).trim(); if (!have[id.toLowerCase()]) { have[id.toLowerCase()] = true; add.push([id]); } });
    if (add.length) {
      var s0 = idl.getLastRow() + 1;
      if (idl.getMaxRows() < s0 + add.length) idl.insertRowsAfter(idl.getMaxRows(), s0 + add.length - idl.getMaxRows());
      idl.getRange(s0, 1, add.length, 1).setValues(add);
    }
  }

  // 3) المسح من Inactive (من تحت لفوق، كل مجموعة صفوف ورا بعض مرة واحدة)
  var saved = clearFilters_([ina]);
  try {
    var k = idle.length - 1;
    while (k >= 0) {
      var end = idle[k], start = end;
      while (k - 1 >= 0 && idle[k - 1] === start - 1) { k--; start--; }
      ina.deleteRows(FIRST_DATA_ROW + start, end - start + 1);
      k--;
    }
  } finally { restoreFilters_(saved); }

  var now = new Date();
  writeLog_(idle.map(function (i) {
    return [now, CUR_USER_ || 'auto', 'Inactive → Archive', 'Archived (no attendance)', String(vals[i][COL_ID - 1]).trim(), vals[i][COL_NAME - 1], '', ''];
  }));
  Logger.log('archived ' + idle.length + ' idle inactive rows');
}

// Branch_IDs: قيم ثابتة من NIM بدل IMPORTRANGE (الـ ID Check وأرقام الـ IDs بيقروا منها)
function refreshBranchIds_(ss) {
  var vals = SpreadsheetApp.openById(NIM_ID_).getSheetByName('Data').getRange('A2:B6000').getValues();
  var dst = ss.getSheetByName(BRANCH); if (!dst) return;
  if (dst.getMaxRows() < vals.length) dst.insertRowsAfter(dst.getMaxRows(), vals.length - dst.getMaxRows());
  dst.getRange(1, 1, vals.length, 2).setValues(vals);
}
