const SHEET_ID = "1ZxfAGaLTjWE5CSpdpi2v8UMN4XS_zi6ov9Yr2X7OiCk";
const SHEET_GID = "1888176207";
const REFRESH_INTERVAL_MS = 60_000;
const SHEET_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=${SHEET_GID}`;
// The "Live" tab holds Minutes Central's picking cards: one row per metric, one column for ALL and per warehouse.
const LIVE_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=1697017325`;
// "LiveJobs" holds one row per picking job and hour, with the picker, warehouse and picking type.
const LIVE_JOBS_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=220728301`;
// "LiveIncidents" mirrors the Incident Reported tab: one row per skipped location.
const LIVE_INCIDENTS_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=737990709`;
// "LiveHistory" keeps an OOS and pending snapshot per warehouse from every sync.
const LIVE_HISTORY_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=1843204247`;
// The picking plan: pending units per location from the hourly export, and the live Zone Level View.
const PLAN_LOCATIONS_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=793953273`;
const LIVE_PLAN_ZONES_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=1541166215`;
// Units per picker, hour and zone, so the hourly report can say where each picker worked.
// Yesterday's plan: what was picked of it today and what is left.
const LIVE_CARRY_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=640251225`;
// Every picker with a job today: the job open now, or when the last one closed.
const LIVE_NOW_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=640251226`;
const LIVE_PICKER_ZONES_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=1482975610`;
// The attendance list (Staff tab), for each picker's hiring date.
const STAFF_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=210810005`;

const numberFormat = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
const colors = {
  blue: "#ffe900",
  teal: "#d6d91c",
  green: "#62d087",
  amber: "#f2a342",
  red: "#f04b54",
  violet: "#ac91ff",
};

const messages = {
  ar: {
    navPickers: "إنتاجية البيكرز", pkEyebrow: "متابعة عمال التجهيز", pkHeadingMain: "إنتاجية", pkHeadingAccent: "البيكرز",
    pkIntro: "كل بيكر لقط كام في كل ساعة، والمطلوب منه، وحقق ولا لا.", pkSiteUpdate: "آخر تحديث من الموقع",
    pkKpiPickers: "بيكرز اشتغلوا", pkKpiPickersSub: "في كل المخازن", pkKpiActive: "شغالين الساعة دي", pkKpiActiveSub: "الساعة الجارية",
    pkKpiUnits: "قطع اتلقطت", pkKpiUnitsSub: "منها في الساعة الجارية", pkKpiIph: "متوسط القطع في الساعة", pkKpiIphSub: "لكل بيكر في الساعات المقفولة",
    pkKpiMet: "محققين التارجت", pkKpiMissed: "عندهم عجز", pkOfScored: "من", pkKpiMissedSub: "أقل من المطلوب منهم",
    pkAllWarehouses: "كل المخازن", pkAllShifts: "كل الشيفتات", pkAllStatus: "كل الحالات", pkStatusActive: "شغالين دلوقتي",
    pkSortLabel: "الترتيب", pkSortUnits: "الأعلى في القطع", pkSortIph: "الأعلى في القطع/ساعة", pkSortRate: "الأعلى في التحقيق", pkSortLow: "الأقل في التحقيق", pkSortName: "بالاسم",
    pkSearch: "ابحث بالاسم أو اليوزر…", pkTopTitle: "الأعلى إنتاجية", pkTopSubtitle: "أعلى 5 في القطع في الساعة",
    pkBottomTitle: "محتاجين متابعة", pkBottomSubtitle: "أقل 5 في نسبة التحقيق", pkWarehouseTitle: "ملخص المخازن", pkWarehouseSubtitle: "البيكرز والإنتاجية في كل مخزن",
    pkTableTitle: "إنتاجية كل بيكر بالساعة", pkTableSubtitle: "في كل خانة: الرقم الكبير اللي لقطه، والصغير المطلوب منه في الساعة دي",
    pkNote: "مستهدف الساعة = مستهدف المخزن + اللي ما اتحققش من الساعة اللي قبلها، بحد أقصى اللي كان متاح يتلقط (Pending من غير OOS). المطلوب من كل بيكر = مستهدف الساعة ÷ عدد البيكرز اللي اشتغلوا فيها. الساعة الحالية لسه شغالة فمش داخلة في الحكم.",
    pkPicker: "البيكر", pkHours: "ساعات", pkDone: "المنجز", pkRequired: "المطلوب", pkRate: "التحقيق", pkPerHour: "قطعة/ساعة",
    pkPickersCol: "البيكرز", pkMetCol: "محققين", pkMissedCol: "عجز", pkNoData: "مفيش بيانات بيكرز لسه.", pkNoMatch: "مفيش بيكر مطابق للفلتر.",
    pkShowing: "بيكر", pkOf: "من", pkNowOnly: "شغال في الساعة الجارية بس",
    pkNoLive: "أرقام الموقع مش متاحة دلوقتي، هتظهر مع التحديث الجاي.",
    pkTimeFilter: "فلتر الوقت",
    plZoneTotalsTitle: "الزونات: كام لوكيشن وكام قطعة فاضلة", plZoneTotalsSubtitle: "كل زون فيه كام لوكيشن لسه فيه كمية، ومجموع الفاضل، مترتب من الأكبر",
    plZoneLocations: "لوكيشنات فيها كمية", plLiveLeft: "الفاضل دلوقتي (لايف)", plBiggestCol: "أكبر لوكيشن", plBiggestQty: "فاضل في أكبر لوكيشن",
    fuTitle: "Who to go to now", fuSub: "Most urgent first, for the chosen warehouses. Up to {max} pickers.", fuNone: "Nobody needs a follow-up right now.", fuIdle: "No job for {time}", fuAway: "No job for {time}, may have left", fuAll: "The team", fuJob: "Same job for {time} ({units} units)", fuSlow: "Slow: {pace} units/hour, others on this type do {peers}", fuDrop: "Dropped from {before} to {after} units ({hour})", fuStopped: "{key} has stopped: {idle} of {total} pickers have no job", fuStoppedSub: "Likely a break, the end of the work, or nothing to assign. Longest {time}.", fuMore: "{count} more need a follow-up; see the table below.", fuFinished: "{count} pickers of a shift that has finished are left out.", fuWhy: "Why", pkMissing: "Not in this table: {list}. They may have no picks in the chosen hours, or be hidden by the filters above.", lvStart: "Started work", lvAnyShift: "All shifts", lvAnyType: "All types", lvAnyZone: "All zones", lvAnyStart: "Any start time", lvClear: "Clear filters", lvSortStart: "Latest start first", lvStartSub: "Pickers who started work latest first",
    alOn: "Alerts on", alOff: "Alerts off", alTitle: "Sound and message when a picker is idle {idle}+ min or on one job {job}+ min. Works while this page is open.", alHead: "Needs a follow-up", alTap: "Click anywhere to allow the alert sound", alReady: "Alerts are on. You will hear this sound.", alMore: "+{count} more", alClose: "Close",
    ppBack: "Back", ppEyebrow: "Picker", ppHired: "Hired", ppDays: "days", ppNone: "No picking for this user today.", ppTotal: "Picked today", ppOld: "of yesterday's plan", ppAvg: "Average / hour", ppAvgSub: "finished hours with picks", ppMet: "Hours at {target}+", ppMetSub: "of {count} finished hours", ppBusy: "Time on jobs", ppBusySub: "{count} jobs", ppIdle: "Time without a job", ppIdleSub: "{count} stops of {min}+ min", ppDay: "The day", ppDaySub: "Green is time on a job, red a stop of {min}+ min, amber a stop that may be yesterday's work, grey a stop of the whole team or time away.", ppHours: "Hour by hour", ppHoursSub: "Units, zones and minutes on a job", ppZones: "Zones", ppOnJob: "Min on job", ppStops: "Stops", ppStopsSub: "{min}+ min between jobs, longest first", ppFrom: "From", ppTo: "To", ppLength: "Length", ppNoStops: "No stops of {min}+ min today.", ppMaybeOld: "may be on yesterday's work", ppNow: "now", ppTeamStop: "{time} of it the whole team had stopped", ppJobs: "Jobs", ppJobsSub: "Latest first. Jobs of yesterday's plan are not listed.",
    navLive: "متابعة البيكرز", lvEyebrow: "متابعة", lvWriting: "في تحديث بيتسجل دلوقتي، البيكرز هيظهروا خلال دقيقة.", lvStale: "الأرقام دي بقالها {time}. افتح Minutes Central ودوس البوك مارك وسيب الصفحة مفتوحة.", lvMain: "مين", lvAccent: "شغال دلوقتي", lvIntro: "كل بيكر وقت آخر تحديث.", lvAll: "كل اللي في الشيفت", lvLongJob: "جوب ساعة+", lvGone: "من غير جوب 3 ساعات+", lvLongest: "الأطول {time}", lvLateSub: "محتاجين متابعة", lvLongSub: "ممكن محتاج مساعدة", lvToday: "بيك النهارده", lvTable: "البيكرز دلوقتي", lvTableSub: "الواقف الأول", lvGoneNote: "{count} بيكر من غير جوب أكتر من 3 ساعات.", lvOldNote: "آخر تحديث من البوك مارك القديم.",
    navTote: "Tote search", ttEyebrow: "Who picked it", ttMain: "Tote", ttAccent: "search", ttIntro: "Type or scan a tote to see who picked it, when, and everything inside it.", ttPlaceholder: "Scan or type a tote, or paste several…", ttClear: "Clear",
    ttList: "Totes picked today", ttListSub: "Newest first. Click a tote for its details.", ttTote: "Tote", ttPicker: "Picker", ttDest: "Going to", ttUnits: "Units", ttFirst: "First pick", ttLast: "Last pick", ttState: "Status", ttJob: "Job", ttZone: "Zone", ttType: "Type",
    ttState_picking: "Picking now", ttState_dropped: "Dropped", ttState_closed: "Closed", ttState_picked: "Picked", ttPickedBy: "Picked by", ttStart: "Job started", ttEnd: "Job closed", ttOpen: "Still open", ttWave: "Wave", ttJobUnits: "Units in the whole job", ttOthers: "Other totes in the job", ttSkipped: "Skipped in the job", ttReceived: "Received at the store",
    ttItem: "Item", ttBarcode: "Barcode", ttLocation: "Location", ttWhen: "Picked at", ttLoading: "Loading…", ttLoadingItems: "Loading what is inside…", ttItemsFailed: "The items could not be loaded. They are asked for again at the next update.",
    ttJobItems: "These are the items of the whole job, in {n} totes. What went into each tote shows after the next items file, every 15 minutes or so.", ttLiveItems: "Items as of the last update. Locations and pick times show after the next items file, every 15 minutes or so.", ttPartItems: "This job was still moving when the last items file came, so some items may be missing.", ttNoItems: "No items recorded for this tote yet.",
    ttMissing: "Not in today's picking: {list}", ttMissingWait: "Not found yet: {list}. Still loading the rest…", ttMany: "{n} totes match. Type more of the code to see the details, or click one below.", ttShown: "Showing the newest {n} of {total} totes.", ttSource: "Totes and pickers update every 5 minutes, item locations about every 15.", ttFailed: "The totes could not be loaded. Trying again at the next update.",
    navWork: "Work & stops", wkEyebrow: "Since the shift began", wkMain: "Work and", wkAccent: "stops", wkIntro: "How long each picker has been on jobs and how long without one, from their first job to the last site update.", wkSort: "Sort", wkSortStop: "Most stopped first", wkSortShare: "Lowest working time % first", wkSortUnits: "Fewest units first", wkSortLate: "Latest start first", wkSortName: "Name", wkAllState: "Everyone", wkNowJob: "On a job now", wkNowIdle: "No job now", wkHourPlus: "Stopped 1h+", wkPeople: "Pickers", wkPeopleSub: "{job} on a job now", wkBusy: "Time on jobs", wkBusySub: "average for each picker", wkStop: "Stopped", wkStopSub: "average for each picker, stops of {min}+ min", wkShare: "Working time", wkShareSub: "time on jobs out of jobs + stops", wkHour: "Stopped 1h or more", wkHourSub: "pickers", wkTable: "Every picker's day", wkTableSub: "Click a name for the hours, stops and jobs", wkNow: "Now", wkStops: "Stops", wkLongest: "Longest", wkShort: "Short gaps", wkOther: "Not counted", wkUnits: "Picked today", wkPace: "Units / hour on job", wkDay: "The day", wkDetail: "Stops in detail", wkOther_team: "whole team stopped", wkOther_old: "may be yesterday's work", wkOther_away: "left or away", wkOnlyOld: "yesterday's work only", wkNote: "Stopped = {min}+ min between two jobs, or since the last job for those without one now. Short gaps = under {min} min between jobs. Not counted against a picker: time the whole team had stopped (a break), stops that may be yesterday's work, over 3 hours between two jobs, and time after the last job once their shift has finished or 90 min have passed.", lvGoneShort: "Last job ended", wkFail: "The jobs have not loaded yet.", ppAway: "left or away, not counted",
    navCarry: "شغل امبارح", cyEyebrow: "مرحّل", cyMain: "شغل", cyAccent: "امبارح", cyIntro: "اللي فضل من خطة امبارح، واتبك منه كام النهارده، ولسه فاضل كام.", cyStart: "فاضل من امبارح", cyStartSub: "من خطة {plan} قطعة", cyDone: "اتبك منه النهارده", cyDoneSub: "{pct} من اللي كان فاضل", cyLeft: "لسه فاضل", cyLeftSub: "غير {oos} قطعة OOS", cyAll: "إجمالي بيك النهارده", cyAllSub: "{today} من خطة النهارده + {carry} من امبارح", cyZones: "شغل امبارح بالزون", cyZonesSub: "خطة {day}، الأكبر الأول", cyPicked: "اتبك النهارده", cyRate: "النسبة", cyHours: "شغل امبارح بالساعة", cyHoursSub: "اتبك كام من خطة امبارح كل ساعة", cyNoSync: "لسه مفيش أرقام لشغل امبارح النهارده.", cyNoZones: "مفيش حاجة فضلت من امبارح.", cyNoHours: "لسه ما اتبكش حاجة من شغل امبارح.", cyNote: "جوبات الباتش مالهاش يوم خطة على الموقع، فمش محسوبة هنا.",
    navPlan: "خطة البيك", plEyebrow: "خطة التجهيز", plHeadingMain: "خطة", plHeadingAccent: "البيك", plIntro: "اللوكيشنات اللي فيها أكبر كمية لسه ما اتلقطتش، ابدأ بيها عشان تخلص البيك بدري.",
    plUpdated: "آخر تحديث للوكيشنات", plExcel: "الخطة Excel", plExcelTitle: "تنزيل الخطة في ملف Excel", plLimit: "العدد", plAll: "الكل", plSearch: "ابحث بالزون أو اللوكيشن…",
    plByWarehouse: "الفاضل في اللوكيشنات حسب المخزن", plByWarehouseSub: "دوس على المخزن عشان تشوف لوكيشناته بس", plTableTitle: "أعلى اللوكيشنات في الكمية اللي لسه ما اتلقطتش",
    plTableSubtitle: "مترتبة من الأكبر للأصغر، ابدأ من فوق", plNote: "الكمية الفاضلة = القطع اللي لسه Pending (مستنية تتخصص أو مستنية تتلقط) في اللوكيشن، من ملف التصدير اللي بيدخل الشيت كل ساعة. القطع الـ OOS مش محسوبة.",
    plZonesTitle: "الزونات دلوقتي", plZonesSubtitle: "من Zone Level View: الفاضل في كل زون ومين شغال فيه، وبيتحدث مع زرار حدّث الداشبورد",
    plStale: "اللوكيشنات من ملف تصدير قديم ({time})، هتتحدث مع أول تشغيل للمهمة اللي كل ساعة.", plMissing: "بيانات اللوكيشنات مش متاحة دلوقتي.",
    plKpiPending: "قطع لسه ما اتلقطتش", plKpiTop20: "نصيب أعلى 20 لوكيشن", plKpiBig: "لوكيشنات فيها 30 قطعة أو أكتر", plKpiBigSub: "ابدأ بيها الأول",
    plKpiZones: "الفاضل في الزونات دلوقتي", plLocationsWord: "لوكيشن", plUnitsWord: "قطعة", plZonesWord: "زون", plWarehouseSub: "قطعة لسه ما اتلقطتش", plBiggest: "أكبر لوكيشن:",
    plNone: "مفيش لوكيشنات فيها كميات فاضلة.", plNoZones: "مفيش زونات فيها شغل فاضل.", plPendingCol: "الفاضل", plRunningCol: "تراكمي", plCluster: "الكلاستر",
    plBoardTitle: "الزونات: الفاضل ومين شغال فيها", plBoardSubtitle: "الأكبر فاضل الأول. الفاضل من Zone Level View، وكل بيكر ظاهر في الزون اللي هو فيه دلوقتي بس، مع قطعه فيه من {hour}", plWorking: "شغالين", plBatchLeft: "فاضل باتش", plMultiLeft: "فاضل مالتي", plJustStarted: "لسه بادئ", plNotPickedYet: "+{count} في الزون لسه ما لقطوش", plPickersNames: "البيكرز", plNobody: "محدش لسه",
    plInProgress: "جاري تلقيطه", plShareLeft: "% من فاضل المخزن", plPickedCol: "اتلقط", plShareWorkers: "% من الشغالين", plZonesExcel: "الزونات Excel", plZonesExcelTitle: "تنزيل جدول الزونات دلوقتي في ملف Excel", plDone: "الإنجاز", plClearIn: "يخلص في", plMinutes: "دقيقة",
    rptPendingByType: "الفاضل في كل نوع بيك (Pending)", rptOfPending: "من الـ Pending", rptOosByHour: "OOS كل ساعة", rptSnapshotAt: "وقت التحديث",
    rptOosChange: "الزيادة عن اللي قبلها", rptOosEmpty: "OOS بالساعة بيتسجل مع كل تحديث للأرقام، ولسه مفيش تحديثات النهارده.",
    icTitle: "مشاكل التجهيز (Incident Reported)", icSubtitle: "البلاغات اللي البيكرز عملوها في Minutes Central، بنفس فلاتر المخازن ونوع البيك والوقت اللي فوق",
    icHourReport: "مشاكل الساعة", icHourReportTitle: "تنزيل تقرير مشاكل آخر ساعة خلصت بكل بلاغاتها", icDayReport: "مشاكل اليوم", icDayReportTitle: "تنزيل تقرير إجمالي مشاكل اليوم",
    icExcel: "البلاغات Excel", icExcelTitle: "تنزيل كل البلاغات بكل تفاصيلها في ملف Excel", icByWarehouse: "المشاكل في كل مخزن", icByWarehouseSub: "عدد البلاغات والقطع وكل سبب",
    ojTitle: "متابعة البيكرز", ojSub: "وقت آخر تحديث ({time}): مين واقف وبقاله قد إيه، وبعده اللي في جوب", ojOnJob: "في جوب", ojIdle: "واقف", ojIdleLong: "واقف {min}+ دقيقة", ojCarried: "شغل امبارح", ojStarted: "من", ojTime: "المدة", ojPicked: "لقط في الجوب", ojPace: "قطع / ساعة", ojZone: "الزون", ojNone: "مفيش جوب مفتوح فيه قطع في آخر تحديث.", ojNoSync: "لسه مفيش تحديث النهارده.", ojMissing: "+{count} بيكر كمان عندهم جوب مفتوح لسه من غير ولا قطعة.", ojOn: "في الجوب",
    pkByHour: "البيك كل ساعة", pkByHourSub: "القطع اللي اتلقطت كل ساعة في المخازن والأنواع والساعات المختارة", pkByHourPickers: "البيكرز", pkByHourUnits: "القطع", pkByHourTarget: "التارجت", pkByHourRate: "التحقيق", pkByHourPerPicker: "قطع / بيكر",
    icByHour: "المشاكل كل ساعة", icByHourSub: "البلاغات حسب ساعة التبليغ", icByType: "المشاكل حسب نوع البيك", icTopLocations: "أكتر اللوكيشنات", icTopSkus: "أكتر المنتجات",
    icTopPickers: "أكتر البيكرز في البلاغات", icTopSub: "أعلى 10 في القطع المتخطاة", icReports: "بلاغات", icReportsSub: "عدد مرات التبليغ", icUnits: "قطع متخطاة",
    icOfPicked: "من القطع (متلقط + متخطى)", icOfUnits: "من القطع المتخطاة", icPickers: "بيكرز بلّغوا", icPickersSub: "عدد البيكرز اللي عملوا بلاغات", icNone: "مفيش بلاغات في الفترة دي.",
    icLocation: "اللوكيشن", icLocations: "لوكيشنات", icSkus: "منتجات", icMainReason: "السبب الأكتر", icHourHeading: "تقرير مشاكل الساعة", icDayHeading: "تقرير مشاكل اليوم",
    icHourBanner: "مشاكل الساعة", icDayBanner: "مشاكل الفترة", icAllList: "كل بلاغات الساعة", icTime: "وقت البلاغ", icReason: "السبب", icQty: "العدد", icZone: "الزون",
    icBarcode: "الباركود", icJob: "رقم الـ Job", icReportedBy: "بلّغ", icExcelNote: "القايمة الكاملة لكل بلاغات الفترة بكل تفاصيلها موجودة في زرار \"البلاغات Excel\".",
    rsMissing: "مش موجود (Missing)", rsDamaged: "تالف (Damaged)", rsExpired: "منتهي (Expired)",
    pkTypeCol: "نوع البيك", pkAllTypes: "كل الأنواع", rptByType: "حسب نوع البيك", rptShare: "من الساعة",
    themeLight: "الوضع النهاري", themeDark: "الوضع الليلي",
    rptHourMet: "محققين من الشغالين",
    rptHourBanner: "بيانات الساعة", rptHourClosed: "الساعة دي خلصت", rptHourRunning: "الساعة دي لسه شغالة", rptHourDone: "منجز الساعة", rptHourTarget: "مستهدف الساعة",
    rptHourGap: "الفرق عن المستهدف", rptHourWorkers: "شغالين الساعة دي", rptHourPerPicker: "قطع لكل بيكر", rptVsPrevious: "عن الساعة اللي قبلها",
    lvSortIdle: "الواقفين الأول", lvSortSlow: "الأبطأ في الجوب الأول", lvPace: "قطعة/ساعة في الجوب", lvSlowSub: "الأقل قطع في أطول وقت الأول، والجوبات أقل من {min} دقايق والواقفين في الآخر",
    lvExcelTitle: "تنزيل الجدول زي ما هو ظاهر بالفلاتر في ملف Excel", lvMinutes: "الدقايق", lvPlan: "الخطة", lvSearched: "البحث",
    rptBothTitle: "شغل النهارده وامبارح في الساعة", rptTodayWork: "خطة النهارده", rptOldWork: "خطة امبارح", rptBothWork: "الإجمالي", rptOldDay: "امبارح، طول اليوم", rptOldLeft: "امبارح، لسه فاضل", rptOldMissing: "شغل امبارح مش موجود في آخر تحديث.", rptOldNote: "↺ يعني شغل فاضل من خطة امبارح.",
    rptHourWarehouses: "كل مخزن في الساعة دي", rptRemainingNow: "الفاضل لحد دلوقتي", rptRequiredEach: "المطلوب من كل بيكر", rptHourPickers: "البيكرز اللي اشتغلوا الساعة دي", rptWarehouseZone: "المخزن / الزون", rptHiredCol: "تاريخ التعيين", rptTenureCol: "بقاله (يوم)",
    rptPicked: "اتلقط", rptStopped: "اشتغلوا الساعة اللي قبلها ومظهروش الساعة دي",
    rptRunningNote: "الساعة الجارية لسه شغالة، اتعمل فيها لحد دلوقتي من",
    pkExcel: "تنزيل Excel", pkExcelTitle: "تنزيل جدول البيكرز زي ما هو ظاهر بالفلاتر في ملف Excel", pkExcelFailed: "تعذر تجهيز ملف Excel، جرّب تاني.",
    pkRemainingTitle: "الفاضل في كل مخزن", pkRemainingSub: "المتبقي من المطلوب ومين شغال دلوقتي، دوس على المخزن عشان تفلتر عليه",
    pkOfRequired: "من", pkPerActive: "على كل بيكر شغال", pkNoneActive: "مفيش حد شغال الساعة دي", pkFrom: "من الساعة", pkTo: "إلى الساعة",
    pkTeamReport: "إنتاجية التيم", pkTeamReportTitle: "تنزيل PDF بإنتاجية كل واحد في كل ساعة وإجمالي التيم",
    rptTeamHeading: "إنتاجية التيم بالساعة", rptTeamByHour: "التيم كل ساعة", rptTeamPeople: "الناس كل ساعة", rptTeamAvg: "متوسط الساعة", rptTeamTotal: "إجمالي التيم",
    rptTeamNote: "الأخضر وصل {target} قطعة في الساعة والأحمر أقل. الترتيب من الأقل في متوسط الساعة للأعلى، والمتوسط على الساعات اللي اشتغلها وخلصت.", rptTeamOldNote: "الأرقام فيها شغل فاضل من خطة امبارح. قطع الباتش بتاعة امبارح مش بتتفصل على الموقع.",
    pkCurrentHour: "الساعة لحد دلوقتي", pkCurrentHourTitle: "تنزيل الساعة الجارية من أولها لحد آخر تحديث من الموقع",
    pkHourReport: "تقرير الساعة", pkHourReportTitle: "تنزيل تقرير آخر ساعة خلصت: المنجز والشغالين واللي محتاجين متابعة",
    pkShiftReport: "تقرير آخر الشيفت", pkShiftReportTitle: "تنزيل تقرير الشيفت حسب الفترة والمخزن والشيفت المختارين",
    rptPickHourHeading: "تقرير التجهيز الساعي", rptShiftHeading: "تقرير آخر الشيفت", rptPeriod: "الفترة", rptShift: "الشيفت", rptWarehouse: "المخزن",
    rptHoursSection: "عملنا كام كل ساعة", rptRemainingSection: "الفاضل في كل مخزن", rptTopSection: "الأعلى إنتاجية", rptBottomSection: "محتاجين متابعة",
    rptPickersSection: "إنتاجية كل بيكر في الفترة", rptLastHourDone: "منجز الساعة", rptCumulative: "المنجز في الفترة", rptHoursMet: "ساعات محققة",
    rptPickerTargetNote: "جدول البيكرز: المطلوب من كل بيكر ثابت {target} قطعة في الساعة، ومترتب من الأقل في القطع للأعلى.", rptNote: "الأرقام من Minutes Central. مستهدف الساعة = مستهدف المخزن + اللي ما اتحققش من الساعة اللي قبلها، بحد أقصى المتاح (Pending من غير OOS). المطلوب من كل بيكر = مستهدف الساعة ÷ البيكرز اللي اشتغلوا فيها. الساعة الجارية مش داخلة في الحكم.",
    brandLogo: "شعار نون مينتس", navLabel: "التنقل الرئيسي", homeLabel: "العودة للرئيسية",
    brandCaption: "مركز العمليات", navSection: "لوحة المتابعة", navOverview: "نظرة عامة",
    navWarehouses: "أداء المستودعات", navProductivity: "الإنتاجية الساعية",
    navWorkflows: "سير العمل والشحن", navIssues: "النواقص والمشاكل",
    dataSource: "مصدر البيانات", connected: "متصل",
    sidebarFoot: "لوحة تشغيلية مباشرة", dashboard: "لوحة القيادة", live: "بث مباشر",
    refreshNow: "تحديث البيانات الآن", pageEyebrow: "ملخص الأداء التشغيلي",
    headingMain: "لوحة القيادة", headingAccent: "التشغيلية",
    pageIntro: "نظرة موحدة على التجهيز، الإنتاجية، تدفق التوتات ومؤشرات الجودة.",
    sheetDateLabel: "تاريخ بيانات الشيت", autoRefresh: "تحديث تلقائي",
    dailyPerformance: "الأداء اليومي", mainKpis: "مؤشرات التجهيز الرئيسية",
    lastSync: "آخر مزامنة", hourlyTitle: "الإنتاجية على مدار الساعة",
    hourlySubtitle: "المنجز الفعلي مقارنة بالمستهدف الساعي", completed: "المنجز",
    target: "المستهدف", hourlyChartLabel: "رسم بياني للإنتاجية الساعية",
    dailyShift: "الوردية اليومية", planProgress: "التقدم نحو الخطة",
    planProgressSubtitle: "نسبة الإنجاز من إجمالي المطلوب",
    performanceComparison: "مقارنة الأداء", warehousePerformance: "أداء المستودعات",
    searchWarehouse: "ابحث عن مستودع…", warehouse: "المستودع",
    totalRequired: "إجمالي المطلوب", actualCompleted: "المنجز الفعلي",
    remaining: "المتبقي", shortages: "النواقص", hourlyTarget: "المستهدف / س",
    completionRate: "نسبة الإنجاز", sheetDataNote: "يتم عرض البيانات كما وردت في الشيت",
    operationsFlow: "تدفق العمليات", workflowShipping: "سير العمل والشحن",
    workflowSubtitle: "متابعة الكميات والمهام عبر مراحل التشغيل",
    containerPipeline: "خط سير التوتات",
    containerPipelineSubtitle: "توزيع التوتات حسب المرحلة التشغيلية",
    hourlyDispatch: "حركة الشحن الساعية",
    hourlyDispatchSubtitle: "إجمالي حركة التوتات حسب الساعة",
    dispatchChartLabel: "رسم بياني لحركة التوتات الساعية",
    qualityAvailability: "الجودة والتوفر", operationalIssues: "النواقص والمشاكل التشغيلية",
    qualityMonitoring: "متابعة الجودة", issuesByWarehouse: "المشاكل حسب المستودع",
    issuesByWarehouseSubtitle: "توزيع البلاغات والقطع المتأثرة",
    reports: "البلاغات", missing: "غير موجود", damagedExpired: "تالف / منتهي",
    skippedUnits: "القطع المتخطاة", share: "النسبة", topLocations: "أبرز مواقع المشاكل",
    topLocationsSubtitle: "المواقع الأكثر تأثراً بالنواقص",
    footerLabel: "لوحة متابعة تشغيلية", designCredit: "تصميم إبراهيم عفيفي",
    kpiRequired: "إجمالي المطلوب", hourlyTargetShort: "المستهدف الساعي",
    kpiCompleted: "المنجز الفعلي", completedThisShift: "تم إنجازه خلال الوردية",
    kpiRemaining: "المتبقي", toCompletePlan: "لتغطية خطة اليوم",
    kpiCompletion: "نسبة الإنجاز", dailyPlan: "من إجمالي خطة اليوم",
    averageProductivity: "متوسط الإنتاجية", piecePerHour: "قطعة / ساعة",
    worker: "عامل", totalShortages: "إجمالي النواقص", shortageRate: "نسبة النواقص",
    complete: "مكتمل", shiftProgress: "تقدم الوردية",
    progressSentence: "تم إنجاز", ofTotal: "من إجمالي",
    requiredUnits: "قطعة مطلوبة.", remainingUnits: "قطعة لاستكمال خطة اليوم.",
    workforce: "إجمالي العمالة النشطة عبر الساعات", productivityPerHour: "الإنتاجية / ساعة",
    noMatches: "لا توجد نتائج مطابقة.", warehouseCount: "مستودعات",
    overallTotal: "الإجمالي العام", required: "مطلوب", done: "منجز",
    noChartData: "لا تتوفر بيانات للرسم.", metHours: "ساعات حققت المستهدف",
    actual: "المنجز", targetLabel: "المستهدف", activeStaff: "العمالة النشطة",
    batches: "فرز الباتشات", batchSubtitle: "المنجز، الجاري، والمعلق",
    crossDock: "فرز الكروس دوك", crossDockSubtitle: "متابعة فرز عمليات العبور",
    sheetConnected: "متصل بالشيت", inProgress: "قيد الفرز", pending: "معلق",
    progressRate: "نسبة الإنجاز", containers: "توتة", units: "قطعة",
    totalUnitsRecorded: "إجمالي القطع المسجلة",
    noPipelineData: "لا تتوفر تفاصيل مراحل التوتات.",
    skippedPieces: "القطع المتخطاة", issueReports: "بلاغات المشاكل",
    missingPieces: "قطع غير موجودة", damagedPieces: "قطع تالفة",
    expiredPieces: "منتهية الصلاحية", affectedLocations: "مواقع متأثرة",
    reportsCount: "بلاغ", noLocations: "لا توجد مواقع مسجلة.",
    unknownDate: "غير محدد", syncing: "جارٍ الاتصال…", syncUnavailable: "تعذر الاتصال",
    syncFailed: "تعذر التحديث · البيانات المعروضة آخر نسخة ناجحة",
    syncError: "تعذر تحديث بيانات الشيت:", checkPermissions: "تأكد أن صلاحية الشيت تسمح بالعرض لأي شخص لديه الرابط، ثم حاول مرة أخرى.",
    requestFailed: "استجابة Google Sheets غير ناجحة",
    invalidCsv: "لم تُرجع Google Sheets بيانات قابلة للقراءة.",
    parseFailed: "تعذر العثور على مؤشرات التجهيز الرئيسية في الشيت.",
    layoutChanged: "وصلت بيانات الشيت، لكن تنسيق الجداول غير متوقع. راجع تبويب Executive Dashboard.",
    chartHourlyLabel: "المنجز مقارنة بالمستهدف",
    chartContainerLabel: "حركة التوتات",
    hourlyDetails: "التفاصيل الساعية",
    pickingHourlyDetails: "تفاصيل الإنجاز الساعي للتجهيز",
    batchWarehouseSummary: "ملخص فرز الباتشات حسب المستودع",
    batchHourlyDetails: "المنجز الساعي حسب مستودع الفرز",
    crossdockWarehouseSummary: "ملخص فرز الكروس دوك حسب المستودع",
    crossdockHourlyDetails: "المنجز الساعي حسب مستودع الكروس دوك",
    stagingKpisTitle: "مؤشرات التجهيز والشحن",
    dispatchHourlyDetails: "حركة التوتات والشحن لكل ساعة",
    palletDispatchDetails: "تفاصيل البالتات والتوتات حسب الوجهة",
    issuesHourlyDetails: "النواقص والقطع المتخطاة لكل ساعة ومستودع",
    hotspotDetails: "تفاصيل مواقع المشاكل والمنتجات المتأثرة",
    time: "الساعة",
    activeWorkers: "العمالة النشطة",
    iph: "معدل IPH",
    targetStatus: "حالة المستهدف",
    warehouseTotalRequired: "إجمالي المطلوب",
    closed: "منجز",
    sortingInProgress: "قيد الفرز",
    totalTasks: "إجمالي المهام",
    pendingUnits: "المتبقي (معلق)",
    totalCompleted: "إجمالي المنجز",
    pendingStaging: "بانتظار الاستيج",
    stagedRelease: "تم الاستيج",
    readyDispatch: "جاهزة للشحن",
    closedPallets: "بالتات مقفلة",
    totalPieces: "إجمالي القطع",
    totalContainerFlow: "إجمالي حركة التوتات",
    destinationCode: "كود الوجهة",
    darkStore: "اسم الدارك ستور",
    palletBarcode: "باركود البالتة",
    stagingLocation: "موقع الاستيج",
    destinationPallets: "بالتات الوجهة",
    containersPerPallet: "توتات بالبالتة",
    percentOfContainers: "من إجمالي التوتات",
    issueReportsHeader: "إجمالي البلاغات",
    missingHeader: "غير موجود",
    damagedHeader: "تالف",
    expiredHeader: "منتهي الصلاحية",
    skippedHeader: "القطع المتخطاة",
    issueShare: "نسبة المشاكل",
    location: "موقع التخزين",
    zone: "منطقة التخزين",
    reportsHeader: "عدد البلاغات",
    totalQuantity: "إجمالي القطع",
    topSku: "أكثر منتج متأثر",
    percentOfShortages: "نسبة من النواقص",
    warehouseTotal: "إجمالي المستودعات",
    belowTarget: "عجز ⚠️",
    targetMet: "محقق ✅",
    noTarget: "—",
    awaitingStage: "بانتظار الاستيج",
    stageComplete: "تم الاستيج",
    readyToShip: "جاهزة للشحن",
    hourFilterTitle: "تحديد الفترة بالساعة",
    hourFilterDescription: "يُطبق الاختيار على جميع الرسوم والجداول الساعية في لوحة المتابعة.",
    fromHour: "من الساعة", toHour: "إلى الساعة", resetHours: "كل الساعات",
    periodAllHours: "كل الساعات", filteredTotal: "إجمالي الفترة",
    heatmapTitle: "كثافة الفرز الساعية", heatmapSubtitle: "مخرجات كل مستودع عبر ساعات الوردية",
    heatmapLegend: "كثافة الإنتاج", heatmapEmpty: "لا تتوفر بيانات للخريطة الحرارية.",
    heatmapHint: "كل صف = مستودع · كل عمود = ساعة",
    peakHour: "الذروة", avgShort: "المتوسط", sortHint: "اضغط للترتيب",
    reportButton: "تقرير PDF", reportTitle: "تنزيل تقرير الأداء بصيغة PDF", reportPreparing: "جارٍ تجهيز التقرير…",
    reportKpiSection: "أبرز المؤشرات", reportHourlySection: "ملخص الإنتاجية الساعية",
    reportWarehouseSection: "أداء المستودعات", reportStagingSection: "التجهيز والشحن",
    reportSortingSection: "عمليات الفرز", reportIssuesSection: "الجودة والنواقص",
    reportHotspotsSection: "أبرز مواقع المشاكل", reportMetTarget: "ساعات حققت المستهدف",
    reportGenerated: "تاريخ التقرير", reportValue: "القيمة", reportPeak: "ساعة الذروة",
    sortingExplanation: "إجمالي كل قسم، وتحته ما يخص كل مخزن بالقطع",
    hourlyReportButton: "تقرير الساعة", hourlyReportTitle: "تنزيل التقرير الساعي لكل الأقسام بصيغة PDF",
    hourlyReportHeading: "التقرير الساعي للعمليات", reportDateLabel: "تاريخ البيانات",
    reportHourLabel: "ساعة التقرير", reportIssuedLabel: "وقت الإصدار", reportPeriodLabel: "الفترة",
    execSummary: "الملخص التنفيذي", pickingSection: "تجهيز الطلبات", lastHourSection: "أداء آخر ساعة",
    lastHourDone: "منجز الساعة", lastHourTarget: "مستهدف الساعة", lastHourRate: "إنجاز الساعة",
    allSectionsHour: "حركة كل الأقسام في آخر ساعة", sectionCol: "القسم", lastHourCol: "آخر ساعة",
    prevHourCol: "الساعة السابقة", changeCol: "التغير", cumulativeCol: "تراكمي حتى الساعة",
    targetToDate: "المستهدف حتى الساعة", gapToDate: "الفرق عن المستهدف", totalWorkforce: "إجمالي العمالة",
    closedQty: "كمية الفرز المنجز", closedTasks: "مهام منجزة", inProgressQty: "كمية قيد الفرز",
    inProgressTasks: "مهام قيد التنفيذ", pendingQty: "كمية معلقة", pendingTasks: "مهام معلقة",
    pendingContainers: "توتات تنتظر الاستيج", pendingPieces: "قطع تنتظر الاستيج",
    stagedContainers: "توتات تم استيجها", stagingRecords: "سجلات الاستيج", readyContainers: "توتات جاهزة للشحن",
    stageCol: "المرحلة", uniqueContainers: "التوتات", recordsUnits: "السجلات / القطع", distribution: "نسبة التوزيع",
    palletCount: "عدد البالتات", totalContainers: "إجمالي التوتات", avgPerPallet: "متوسط التوتات للبالتة",
    statusCol: "الحالة", statusPreparing: "قيد التجهيز",
    metStatus: "محقق", missStatus: "عجز", reportNoData: "لا توجد بيانات",
    hoursOnTarget: "ساعات محققة", issuesHourlySection: "النواقص الساعية", sectionsProgress: "تقدم الأقسام",
    branchStatus: "حالة التوتات والبالتات حسب الفرع", branchCol: "الفرع", onPallet: "على بالتة",
    productivityReportButton: "تقرير الإنتاجية", productivityReportTitle: "تنزيل تقرير مستهدف وإنتاجية الساعات والعمال بصيغة PDF",
    productivityReportHeading: "تقرير إنتاجية التجهيز", hourlyTargetsSection: "إنجاز التجهيز كل ساعة", requiredRemainingSection: "المطلوب والمتبقي لكل مخزن",
    pickersSection: "إنتاجية كل عامل", warehouseBreakdown: "كل مخزن على حدة", actualPerPicker: "فعلي لكل عامل", requiredPerPicker: "مطلوب لكل عامل", baseCol: "أساسي", adjustedCol: "معدّل", actualCol: "فعلي", requiredCol: "مطلوب",
    gapCol: "الفرق", userCol: "اليوزر", nameCol: "الاسم", shiftCol: "الشيفت", shiftMorning: "مورنينج", shiftNight: "نايت", shiftBetween: "بيتوين", warehouseShort: "مخزن", totalShort: "الإجمالي", pickerCol: "العامل", piecesCol: "القطع", hoursCol: "ساعات",
    ippActualAvg: "متوسط الإنتاجية الفعلي", ippRequiredAvg: "متوسط الإنتاجية المطلوب",
    pickersOnTarget: "عمال محققين", pickersBelow: "عمال أقل من المطلوب",
    productivityNote: "في كل خانة: الرقم الأعلى هو المنجز والأسفل هو المطلوب من العامل في الساعة. الأخضر محقق والأحمر أقل من المطلوب، والساعة الجارية لا تدخل في التقييم", hourOpen: "جارية", hourOpenShort: "جارية",
    adjustedTarget: "المستهدف المعدّل", nextHourTarget: "مستهدف الساعة القادمة",
    closedPalletsByBranch: "البالتات المقفولة لكل فرع", recordsWord: "سجل",
    warehouseOutput: "ما أنجزه كل مخزن", pickingDone: "منجز التجهيز",
    batchLastHour: "باتشات آخر ساعة", batchToDate: "باتشات تراكمي",
    toDateCol: "تراكمي", statusClosed: "اتقفل", statusInProgress: "شغالين فيه", statusPending: "متفتحش",
    skippedLastHour: "متخطاة آخر ساعة", skippedToDate: "متخطاة تراكمي",
  },
  en: {
    brandLogo: "noon minutes logo", navLabel: "Main navigation", homeLabel: "Back to home",
    brandCaption: "Operations Center", navSection: "WORKSPACE", navOverview: "Overview",
    navWarehouses: "Warehouse Performance", navProductivity: "Hourly Productivity",
    navWorkflows: "Workflow & Dispatch", navIssues: "Shortages & Issues",
    dataSource: "Data source", connected: "Connected",
    sidebarFoot: "Live operations dashboard", dashboard: "Dashboard", live: "LIVE",
    refreshNow: "Refresh data now", pageEyebrow: "OPERATIONS PERFORMANCE",
    headingMain: "Operations", headingAccent: "Dashboard",
    pageIntro: "A unified view of picking, productivity, tote flow, and quality.",
    sheetDateLabel: "Sheet data date", autoRefresh: "Auto-refresh",
    dailyPerformance: "DAILY PERFORMANCE", mainKpis: "Picking overview",
    lastSync: "Last synced", hourlyTitle: "Hourly productivity",
    hourlySubtitle: "Actual completed vs. hourly target", completed: "Completed",
    target: "Target", hourlyChartLabel: "Hourly productivity chart",
    dailyShift: "Daily shift", planProgress: "Progress to plan",
    planProgressSubtitle: "Completion against the total target",
    performanceComparison: "PERFORMANCE", warehousePerformance: "Warehouse performance",
    navPickers: "Picker productivity", pkEyebrow: "Picker tracking", pkHeadingMain: "Picker", pkHeadingAccent: "productivity",
    pkIntro: "What each picker picked every hour, what was required of them, and whether they met it.", pkSiteUpdate: "Last site update",
    pkKpiPickers: "Pickers worked", pkKpiPickersSub: "across all warehouses", pkKpiActive: "Working this hour", pkKpiActiveSub: "hour in progress",
    pkKpiUnits: "Units picked", pkKpiUnitsSub: "in the hour in progress", pkKpiIph: "Avg units per hour", pkKpiIphSub: "per picker, closed hours",
    pkKpiMet: "On target", pkKpiMissed: "Below target", pkOfScored: "of", pkKpiMissedSub: "picked less than required",
    pkAllWarehouses: "All warehouses", pkAllShifts: "All shifts", pkAllStatus: "All statuses", pkStatusActive: "Working now",
    pkSortLabel: "Sort", pkSortUnits: "Most units", pkSortIph: "Most units/hour", pkSortRate: "Highest achievement", pkSortLow: "Lowest achievement", pkSortName: "By name",
    pkSearch: "Search name or users…", pkTopTitle: "Top performers", pkTopSubtitle: "Top 5 by units per hour",
    pkBottomTitle: "Needs follow-up", pkBottomSubtitle: "Lowest 5 by achievement", pkWarehouseTitle: "Warehouse summary", pkWarehouseSubtitle: "Pickers and output in each warehouse",
    pkTableTitle: "Hourly output by picker", pkTableSubtitle: "In each cell the large figure is units picked and the small one is what was required that hour",
    pkNote: "The day's plan is spread over 12 hours (3 AM–3 PM). An hour's target = the warehouse's hourly target plus what the hour before fell short by, capped at what could be picked (pending without OOS). Required per picker = the hour's target ÷ the pickers who worked it. The hour in progress is not scored yet.",
    pkPicker: "Picker", pkHours: "Hours", pkDone: "Picked", pkRequired: "Required", pkRate: "Achieved", pkPerHour: "units/h",
    pkPickersCol: "Pickers", pkMetCol: "On target", pkMissedCol: "Below", pkNoData: "No picker data yet.", pkNoMatch: "No picker matches the filters.",
    pkShowing: "pickers", pkOf: "of", pkNowOnly: "only worked in the hour in progress",
    pkNoLive: "Site figures are not available right now; they will appear with the next update.",
    pkTimeFilter: "Time filter",
    plZoneTotalsTitle: "Zones: locations and units left", plZoneTotalsSubtitle: "How many locations in each zone still hold units, and how many units, largest first",
    plZoneLocations: "Locations with units", plLiveLeft: "Left now (live)", plBiggestCol: "Biggest location", plBiggestQty: "Left in biggest location",
    fuTitle: "Who to go to now", fuSub: "Most urgent first, for the chosen warehouses. Up to {max} pickers.", fuNone: "Nobody needs a follow-up right now.", fuIdle: "No job for {time}", fuAway: "No job for {time}, may have left", fuAll: "The team", fuJob: "Same job for {time} ({units} units)", fuSlow: "Slow: {pace} units/hour, others on this type do {peers}", fuDrop: "Dropped from {before} to {after} units ({hour})", fuStopped: "{key} has stopped: {idle} of {total} pickers have no job", fuStoppedSub: "Likely a break, the end of the work, or nothing to assign. Longest {time}.", fuMore: "{count} more need a follow-up; see the table below.", fuFinished: "{count} pickers of a shift that has finished are left out.", fuWhy: "Why", pkMissing: "Not in this table: {list}. They may have no picks in the chosen hours, or be hidden by the filters above.", lvStart: "Started work", lvAnyShift: "All shifts", lvAnyType: "All types", lvAnyZone: "All zones", lvAnyStart: "Any start time", lvClear: "Clear filters", lvSortStart: "Latest start first", lvStartSub: "Pickers who started work latest first",
    alOn: "Alerts on", alOff: "Alerts off", alTitle: "Sound and message when a picker is idle {idle}+ min or on one job {job}+ min. Works while this page is open.", alHead: "Needs a follow-up", alTap: "Click anywhere to allow the alert sound", alReady: "Alerts are on. You will hear this sound.", alMore: "+{count} more", alClose: "Close",
    ppBack: "Back", ppEyebrow: "Picker", ppHired: "Hired", ppDays: "days", ppNone: "No picking for this user today.", ppTotal: "Picked today", ppOld: "of yesterday's plan", ppAvg: "Average / hour", ppAvgSub: "finished hours with picks", ppMet: "Hours at {target}+", ppMetSub: "of {count} finished hours", ppBusy: "Time on jobs", ppBusySub: "{count} jobs", ppIdle: "Time without a job", ppIdleSub: "{count} stops of {min}+ min", ppDay: "The day", ppDaySub: "Green is time on a job, red a stop of {min}+ min, amber a stop that may be yesterday's work, grey a stop of the whole team or time away.", ppHours: "Hour by hour", ppHoursSub: "Units, zones and minutes on a job", ppZones: "Zones", ppOnJob: "Min on job", ppStops: "Stops", ppStopsSub: "{min}+ min between jobs, longest first", ppFrom: "From", ppTo: "To", ppLength: "Length", ppNoStops: "No stops of {min}+ min today.", ppMaybeOld: "may be on yesterday's work", ppNow: "now", ppTeamStop: "{time} of it the whole team had stopped", ppJobs: "Jobs", ppJobsSub: "Latest first. Jobs of yesterday's plan are not listed.",
    navLive: "Live follow-up", lvEyebrow: "Live follow-up", lvWriting: "An update is being saved right now. The pickers will show within a minute.", lvStale: "These numbers are {time} old. Open Minutes Central, press the bookmark and keep that page open.", lvMain: "Who is", lvAccent: "working now", lvIntro: "Every picker at the last site update: on a job or idle, and for how long.", lvAll: "Everyone on shift", lvLongJob: "On one job 1h+", lvGone: "No job for 3h+", lvLongest: "longest {time}", lvLateSub: "no job open, need a follow-up", lvLongSub: "may need help or a check", lvToday: "Picked today", lvTable: "Pickers now", lvTableSub: "Idle first, longest first, then pickers on a job", lvGoneNote: "{count} pickers have had no job for over 3 hours and are left out as finished; pick \"No job for 3h+\" to see them.", lvOldNote: "The last update came from the old bookmark: pickers with nothing picked yet are missing, and those on yesterday's work can look idle.",
    navTote: "Tote search", ttEyebrow: "Who picked it", ttMain: "Tote", ttAccent: "search", ttIntro: "Type or scan a tote to see who picked it, when, and everything inside it.", ttPlaceholder: "Scan or type a tote, or paste several…", ttClear: "Clear",
    ttList: "Totes picked today", ttListSub: "Newest first. Click a tote for its details.", ttTote: "Tote", ttPicker: "Picker", ttDest: "Going to", ttUnits: "Units", ttFirst: "First pick", ttLast: "Last pick", ttState: "Status", ttJob: "Job", ttZone: "Zone", ttType: "Type",
    ttState_picking: "Picking now", ttState_dropped: "Dropped", ttState_closed: "Closed", ttState_picked: "Picked", ttPickedBy: "Picked by", ttStart: "Job started", ttEnd: "Job closed", ttOpen: "Still open", ttWave: "Wave", ttJobUnits: "Units in the whole job", ttOthers: "Other totes in the job", ttSkipped: "Skipped in the job", ttReceived: "Received at the store",
    ttItem: "Item", ttBarcode: "Barcode", ttLocation: "Location", ttWhen: "Picked at", ttLoading: "Loading…", ttLoadingItems: "Loading what is inside…", ttItemsFailed: "The items could not be loaded. They are asked for again at the next update.",
    ttJobItems: "These are the items of the whole job, in {n} totes. What went into each tote shows after the next items file, every 15 minutes or so.", ttLiveItems: "Items as of the last update. Locations and pick times show after the next items file, every 15 minutes or so.", ttPartItems: "This job was still moving when the last items file came, so some items may be missing.", ttNoItems: "No items recorded for this tote yet.",
    ttMissing: "Not in today's picking: {list}", ttMissingWait: "Not found yet: {list}. Still loading the rest…", ttMany: "{n} totes match. Type more of the code to see the details, or click one below.", ttShown: "Showing the newest {n} of {total} totes.", ttSource: "Totes and pickers update every 5 minutes, item locations about every 15.", ttFailed: "The totes could not be loaded. Trying again at the next update.",
    navWork: "Work & stops", wkEyebrow: "Since the shift began", wkMain: "Work and", wkAccent: "stops", wkIntro: "How long each picker has been on jobs and how long without one, from their first job to the last site update.", wkSort: "Sort", wkSortStop: "Most stopped first", wkSortShare: "Lowest working time % first", wkSortUnits: "Fewest units first", wkSortLate: "Latest start first", wkSortName: "Name", wkAllState: "Everyone", wkNowJob: "On a job now", wkNowIdle: "No job now", wkHourPlus: "Stopped 1h+", wkPeople: "Pickers", wkPeopleSub: "{job} on a job now", wkBusy: "Time on jobs", wkBusySub: "average for each picker", wkStop: "Stopped", wkStopSub: "average for each picker, stops of {min}+ min", wkShare: "Working time", wkShareSub: "time on jobs out of jobs + stops", wkHour: "Stopped 1h or more", wkHourSub: "pickers", wkTable: "Every picker's day", wkTableSub: "Click a name for the hours, stops and jobs", wkNow: "Now", wkStops: "Stops", wkLongest: "Longest", wkShort: "Short gaps", wkOther: "Not counted", wkUnits: "Picked today", wkPace: "Units / hour on job", wkDay: "The day", wkDetail: "Stops in detail", wkOther_team: "whole team stopped", wkOther_old: "may be yesterday's work", wkOther_away: "left or away", wkOnlyOld: "yesterday's work only", wkNote: "Stopped = {min}+ min between two jobs, or since the last job for those without one now. Short gaps = under {min} min between jobs. Not counted against a picker: time the whole team had stopped (a break), stops that may be yesterday's work, over 3 hours between two jobs, and time after the last job once their shift has finished or 90 min have passed.", lvGoneShort: "Last job ended", wkFail: "The jobs have not loaded yet.", ppAway: "left or away, not counted",
    navCarry: "Yesterday's work", cyEyebrow: "Carried over", cyMain: "Yesterday's", cyAccent: "work", cyIntro: "What was left of yesterday's plan, how much of it was picked today, and what is still open.", cyStart: "Left from yesterday", cyStartSub: "of a {plan} unit plan", cyDone: "Picked today from it", cyDoneSub: "{pct} of what was left", cyLeft: "Still to pick", cyLeftSub: "{oos} more are out of stock", cyAll: "Total picked today", cyAllSub: "{today} from today's plan + {carry} from yesterday's", cyZones: "Yesterday's work by zone", cyZonesSub: "Plan of {day}, picked today and still left, biggest left first", cyPicked: "Picked today", cyRate: "Done", cyHours: "Yesterday's work picked by hour", cyHoursSub: "Units of yesterday's plan picked in each hour of today", cyNoSync: "No numbers for yesterday's work yet today. They come with the updated bookmark on Minutes Central.", cyNoZones: "Nothing was left of yesterday's plan.", cyNoHours: "Nothing from yesterday's plan has been picked today yet.", cyNote: "Batch jobs carry no plan day on the site, so batch units of yesterday picked today are not counted here.",
    navPlan: "Picking plan", plEyebrow: "Picking plan", plHeadingMain: "Picking", plHeadingAccent: "plan", plIntro: "The locations holding the most units still to pick; start with them to finish picking early.",
    plUpdated: "Locations updated", plExcel: "Plan Excel", plExcelTitle: "Download the plan as an Excel file", plLimit: "Show", plAll: "All", plSearch: "Search zone or location…",
    plByWarehouse: "Units left in locations by warehouse", plByWarehouseSub: "Click a warehouse to see only its locations", plTableTitle: "Locations with the most units still to pick",
    plTableSubtitle: "Largest first; start from the top", plNote: "Units left = units still pending (waiting for reservation or picking) in the location, from the export the sheet takes in every hour. OOS units are not counted.",
    plZonesTitle: "Zones now", plZonesSubtitle: "From Zone Level View: what each zone has left and who is on it, refreshed with the dashboard button",
    plStale: "Locations come from an older export ({time}); they refresh with the next hourly run.", plMissing: "Location figures are not available right now.",
    plKpiPending: "Units still to pick", plKpiTop20: "Share of the top 20 locations", plKpiBig: "Locations with 30+ units", plKpiBigSub: "start with these",
    plKpiZones: "Left in zones now", plLocationsWord: "locations", plUnitsWord: "units", plZonesWord: "zones", plWarehouseSub: "units still to pick", plBiggest: "Largest:",
    plNone: "No locations have units left.", plNoZones: "No zone has work left.", plPendingCol: "Left", plRunningCol: "Running", plCluster: "Cluster",
    plBoardTitle: "Zones: what is left and who is on it", plBoardSubtitle: "Biggest left first. Left is from Zone Level View; each picker shows only in the zone they are on now, or were last on if idle, with their units there from {hour}", plWorking: "Working", plBatchLeft: "Batch left", plMultiLeft: "Multi left", plJustStarted: "just started", plNotPickedYet: "+{count} on the zone, no units picked yet", plPickersNames: "Pickers", plNobody: "Nobody yet",
    plInProgress: "In progress", plShareLeft: "% of WH left", plPickedCol: "Picked", plShareWorkers: "% of pickers", plZonesExcel: "Zones Excel", plZonesExcelTitle: "Download the zones-now table as Excel", plDone: "Done %", plClearIn: "Clears in", plMinutes: "min",
    rptPendingByType: "Pending by picking type", rptOfPending: "Share of pending", rptOosByHour: "OOS through the day", rptSnapshotAt: "Updated at",
    rptOosChange: "Change since previous", rptOosEmpty: "OOS by hour is recorded with every sync; there are none yet today.",
    icTitle: "Picking incidents (Incident Reported)", icSubtitle: "Reports pickers raised in Minutes Central, with the warehouse, picking type and time filters above",
    icHourReport: "Hour incidents", icHourReportTitle: "Download every incident in the last finished hour", icDayReport: "Day incidents", icDayReportTitle: "Download the incident summary for the day",
    icExcel: "Incidents Excel", icExcelTitle: "Download every incident with all its details as an Excel file", icByWarehouse: "Incidents by warehouse", icByWarehouseSub: "Reports, units and each reason",
    ojTitle: "Live picker follow-up", ojSub: "At the last site update ({time}): who has no job open and for how long, then who is on a job", ojOnJob: "On job", ojIdle: "Idle", ojIdleLong: "Idle {min}+ min", ojCarried: "yesterday's work", ojStarted: "Since", ojTime: "For", ojPicked: "Picked in job", ojPace: "Units / hour", ojZone: "Zone", ojNone: "No open jobs with units picked in the last update.", ojNoSync: "No site update yet today. Press the bookmark on Minutes Central to load the open jobs.", ojMissing: "The site counts {count} more active pickers. Jobs with no units picked yet are not in the data, so their names and times cannot be shown.", ojOn: "on job",
    pkByHour: "Picking by hour", pkByHourSub: "Units picked each hour in the chosen warehouses, types and hours", pkByHourPickers: "Pickers", pkByHourUnits: "Picked units", pkByHourTarget: "Target", pkByHourRate: "Achieved %", pkByHourPerPicker: "Units / picker",
    icByHour: "Incidents by hour", icByHourSub: "Reports by the hour they were raised", icByType: "Incidents by picking type", icTopLocations: "Top locations", icTopSkus: "Top products",
    icTopPickers: "Pickers with most reports", icTopSub: "Top 10 by skipped units", icReports: "Reports", icReportsSub: "times an incident was raised", icUnits: "Skipped units",
    icOfPicked: "of units (picked + skipped)", icOfUnits: "of skipped units", icPickers: "Pickers reporting", icPickersSub: "pickers who raised a report", icNone: "No incidents in this period.",
    icLocation: "Location", icLocations: "Locations", icSkus: "Products", icMainReason: "Main reason", icHourHeading: "Hourly Incident Report", icDayHeading: "Daily Incident Report",
    icHourBanner: "Incidents for", icDayBanner: "Incidents for the period", icAllList: "Every report this hour", icTime: "Reported at", icReason: "Reason", icQty: "Qty", icZone: "Zone",
    icBarcode: "Barcode", icJob: "Job", icReportedBy: "Reported by", icExcelNote: "The full list of every incident in the period, with all details, is in \"Incidents Excel\".",
    rsMissing: "Missing", rsDamaged: "Damaged", rsExpired: "Expired",
    pkTypeCol: "Picking type", pkAllTypes: "All types", rptByType: "By picking type", rptShare: "Share of hour",
    themeLight: "Day mode", themeDark: "Night mode",
    rptHourMet: "Pickers on target",
    rptHourBanner: "Figures for", rptHourClosed: "This hour is closed", rptHourRunning: "This hour is still running", rptHourDone: "Picked this hour", rptHourTarget: "Target this hour",
    rptHourGap: "Gap to target", rptHourWorkers: "Pickers this hour", rptHourPerPicker: "Units per picker", rptVsPrevious: "Versus the hour before",
    lvSortIdle: "Idle first", lvSortSlow: "Slowest job first", lvPace: "Units / hour in job", lvSlowSub: "Fewest units for the longest time first; jobs under {min} min and idle pickers come last",
    lvExcelTitle: "Download this table as shown, with its filters, as an Excel file", lvMinutes: "Minutes", lvPlan: "Plan", lvSearched: "Search",
    rptBothTitle: "Today's and yesterday's work this hour", rptTodayWork: "Today's plan", rptOldWork: "Yesterday's plan", rptBothWork: "Total picked", rptOldDay: "Yesterday's, all day", rptOldLeft: "Yesterday's, still left", rptOldMissing: "Yesterday's work is not in the last update, so this report shows today's plan only.", rptOldNote: "↺ marks work left from yesterday's plan. A picker's figure includes it; the warehouse and target tables cover today's plan only. Batch units of yesterday cannot be told apart on the site.",
    rptHourWarehouses: "Each warehouse this hour", rptRemainingNow: "Remaining now", rptRequiredEach: "Required per picker", rptHourPickers: "Pickers who worked this hour", rptWarehouseZone: "WH / Zone", rptHiredCol: "Hiring date", rptTenureCol: "Days here",
    rptPicked: "Picked", rptStopped: "Worked the hour before but not this hour",
    rptRunningNote: "The hour in progress is still running; picked so far from",
    pkExcel: "Download Excel", pkExcelTitle: "Download the picker table as shown, with its filters, as an Excel file", pkExcelFailed: "The Excel file could not be prepared. Please try again.",
    pkRemainingTitle: "Remaining by warehouse", pkRemainingSub: "What is left of the plan and who is working now; click a warehouse to filter",
    pkOfRequired: "of", pkPerActive: "per active picker", pkNoneActive: "nobody working this hour", pkFrom: "From", pkTo: "To",
    pkTeamReport: "Team PDF", pkTeamReportTitle: "Download each person's units hour by hour, with the team's totals",
    rptTeamHeading: "Team productivity by hour", rptTeamByHour: "Team, hour by hour", rptTeamPeople: "People, hour by hour", rptTeamAvg: "Avg / hour", rptTeamTotal: "Team total",
    rptTeamNote: "Green reached {target} units in the hour, red fell short, grey is the hour in progress. Listed from the lowest average to the highest; the average covers finished hours with picks.", rptTeamOldNote: "Figures include work left from yesterday's plan. Batch units of yesterday cannot be told apart on the site.",
    pkCurrentHour: "This hour so far", pkCurrentHourTitle: "Download the hour in progress, from its start to the last site update",
    pkHourReport: "Hourly report", pkHourReportTitle: "Download the last finished hour: output, who worked and who needs follow-up",
    pkShiftReport: "End of shift", pkShiftReportTitle: "Download the shift report for the selected hours, warehouse and shift",
    rptPickHourHeading: "Hourly Picking Report", rptShiftHeading: "End of Shift Report", rptPeriod: "Period", rptShift: "Shift", rptWarehouse: "Warehouse",
    rptHoursSection: "Units picked each hour", rptRemainingSection: "Remaining by warehouse", rptTopSection: "Top performers", rptBottomSection: "Needs follow-up",
    rptPickersSection: "Each picker in the period", rptLastHourDone: "Picked at", rptCumulative: "Picked in period", rptHoursMet: "Hours on target",
    rptPickerTargetNote: "Pickers table: every picker is held to a fixed {target} units an hour, listed from fewest units to most.", rptNote: "Figures come from Minutes Central. The day's plan is spread over 12 hours (3 AM–3 PM). An hour's target = the warehouse's hourly target plus what the hour before fell short by, capped at what could be picked (pending without OOS). Required per picker = that target ÷ the pickers who worked the hour. The hour in progress is not scored.",
    searchWarehouse: "Search warehouses…", warehouse: "Warehouse",
    totalRequired: "Total required", actualCompleted: "Completed",
    remaining: "Remaining", shortages: "OOS", hourlyTarget: "Target / hr",
    completionRate: "Completion", sheetDataNote: "Data shown as provided in the source sheet",
    operationsFlow: "OPERATIONS FLOW", workflowShipping: "Workflow & dispatch",
    workflowSubtitle: "Track units and tasks across operational stages",
    containerPipeline: "Tote pipeline",
    containerPipelineSubtitle: "Tote distribution by operational stage",
    hourlyDispatch: "Hourly dispatch flow",
    hourlyDispatchSubtitle: "Tote movement by hour",
    dispatchChartLabel: "Hourly tote movement chart",
    qualityAvailability: "QUALITY & AVAILABILITY", operationalIssues: "Shortages & operational issues",
    qualityMonitoring: "QUALITY MONITORING", issuesByWarehouse: "Issues by warehouse",
    issuesByWarehouseSubtitle: "Affected items and reported issues by warehouse",
    reports: "Reports", missing: "Missing", damagedExpired: "Damaged / expired",
    skippedUnits: "Skipped units", share: "Share", topLocations: "Issue hotspots",
    topLocationsSubtitle: "Locations most affected by shortages",
    footerLabel: "Operations dashboard", designCredit: "Design by Ibrahim Afify",
    kpiRequired: "Total required", hourlyTargetShort: "Hourly target",
    kpiCompleted: "Completed", completedThisShift: "Completed this shift",
    kpiRemaining: "Remaining", toCompletePlan: "Left to complete today's plan",
    kpiCompletion: "Completion rate", dailyPlan: "Of today's total plan",
    averageProductivity: "Avg. productivity", piecePerHour: "units / hour",
    worker: "workers", totalShortages: "OOS", shortageRate: "OOS rate",
    complete: "complete", shiftProgress: "Shift progress",
    progressSentence: "Completed", ofTotal: "out of",
    requiredUnits: "units required.", remainingUnits: "units left to complete today's plan.",
    workforce: "Sum of hourly active workers", productivityPerHour: "Productivity / hr",
    noMatches: "No matching warehouses.", warehouseCount: "warehouses",
    overallTotal: "Grand total", required: "required", done: "completed",
    noChartData: "No chart data available.", metHours: "hours met target",
    actual: "Completed", targetLabel: "Target", activeStaff: "Active staff",
    batches: "Batch sorting", batchSubtitle: "Completed, in progress, and pending",
    crossDock: "Cross-dock sorting", crossDockSubtitle: "Cross-dock sorting progress",
    sheetConnected: "Sheet connected", inProgress: "In progress", pending: "Pending",
    progressRate: "Completion rate", containers: "totes", units: "units",
    totalUnitsRecorded: "Total units recorded",
    noPipelineData: "Tote pipeline details are unavailable.",
    skippedPieces: "Skipped units", issueReports: "Issue reports",
    missingPieces: "Missing units", damagedPieces: "Damaged units",
    expiredPieces: "Expired units", affectedLocations: "Affected locations",
    reportsCount: "reports", noLocations: "No locations recorded.",
    unknownDate: "Not specified", syncing: "Connecting…", syncUnavailable: "Connection failed",
    syncFailed: "Refresh failed · Showing the last successfully synced data",
    syncError: "Could not refresh sheet data:", checkPermissions: "Make sure the sheet is shared with anyone who has the link, then try again.",
    requestFailed: "Google Sheets request failed",
    invalidCsv: "Google Sheets did not return readable data.",
    parseFailed: "Could not find the main picking metrics in the sheet.",
    layoutChanged: "Sheet data was received, but its table layout was unexpected. Check the Executive Dashboard tab.",
    chartHourlyLabel: "Completed vs. target",
    chartContainerLabel: "Tote movement",
    hourlyDetails: "Hourly details",
    pickingHourlyDetails: "Hourly picking performance",
    batchWarehouseSummary: "Batch sorting by warehouse",
    batchHourlyDetails: "Hourly output by sorting warehouse",
    crossdockWarehouseSummary: "Cross-dock sorting by warehouse",
    crossdockHourlyDetails: "Hourly cross-dock output by warehouse",
    stagingKpisTitle: "Staging & dispatch metrics",
    dispatchHourlyDetails: "Hourly tote and dispatch flow",
    palletDispatchDetails: "Pallet and tote details by destination",
    issuesHourlyDetails: "Hourly skipped units by warehouse",
    hotspotDetails: "Issue locations and affected products",
    time: "Hour",
    activeWorkers: "Active workers",
    iph: "IPH",
    targetStatus: "Target status",
    warehouseTotalRequired: "Total required",
    closed: "Completed",
    sortingInProgress: "In progress",
    totalTasks: "Total tasks",
    pendingUnits: "Pending",
    totalCompleted: "Total completed",
    pendingStaging: "Pending staging",
    stagedRelease: "Staged for release",
    readyDispatch: "Ready to dispatch",
    closedPallets: "Closed pallets",
    totalPieces: "Total units",
    totalContainerFlow: "Total tote flow",
    destinationCode: "Destination code",
    darkStore: "Dark store",
    palletBarcode: "Pallet barcode",
    stagingLocation: "Staging location",
    destinationPallets: "Destination pallets",
    containersPerPallet: "Totes / pallet",
    percentOfContainers: "Share of totes",
    issueReportsHeader: "Total reports",
    missingHeader: "Missing",
    damagedHeader: "Damaged",
    expiredHeader: "Expired",
    skippedHeader: "Skipped units",
    issueShare: "Issue share",
    location: "Location",
    zone: "Zone",
    reportsHeader: "Reports",
    totalQuantity: "Total units",
    topSku: "Top affected SKU",
    percentOfShortages: "Share of shortages",
    warehouseTotal: "Warehouse total",
    belowTarget: "Below target ⚠️",
    targetMet: "Target met ✅",
    noTarget: "—",
    awaitingStage: "Pending staging",
    stageComplete: "Staged for release",
    readyToShip: "Ready to dispatch",
    hourFilterTitle: "Filter by hour range",
    hourFilterDescription: "Applies to every hourly chart and table across the dashboard.",
    fromHour: "From hour", toHour: "To hour", resetHours: "All hours",
    periodAllHours: "All hours", filteredTotal: "Period total",
    heatmapTitle: "Sorting intensity heatmap", heatmapSubtitle: "Output per warehouse across shift hours",
    heatmapLegend: "Output intensity", heatmapEmpty: "No heatmap data available.",
    heatmapHint: "Each row = warehouse · each column = hour",
    peakHour: "Peak", avgShort: "Avg", sortHint: "Click to sort",
    reportButton: "PDF report", reportTitle: "Download the performance report as PDF", reportPreparing: "Preparing report…",
    reportKpiSection: "Key metrics", reportHourlySection: "Hourly productivity summary",
    reportWarehouseSection: "Warehouse performance", reportStagingSection: "Staging & dispatch",
    reportSortingSection: "Sorting operations", reportIssuesSection: "Quality & shortages",
    reportHotspotsSection: "Top issue hotspots", reportMetTarget: "hours met target",
    reportGenerated: "Report date", reportValue: "Value", reportPeak: "Peak hour",
    sortingExplanation: "Section totals, with each warehouse listed underneath (units).",
    hourlyReportButton: "Hourly report", hourlyReportTitle: "Download the hourly all-sections report as PDF",
    hourlyReportHeading: "Hourly Operations Report", reportDateLabel: "Data date",
    reportHourLabel: "Report hour", reportIssuedLabel: "Issued at", reportPeriodLabel: "Period",
    execSummary: "Executive summary", pickingSection: "Picking", lastHourSection: "Latest hour performance",
    lastHourDone: "Hour output", lastHourTarget: "Hour target", lastHourRate: "Hour completion",
    allSectionsHour: "All sections in the latest hour", sectionCol: "Section", lastHourCol: "Latest hour",
    prevHourCol: "Previous hour", changeCol: "Change", cumulativeCol: "Total to report hour",
    targetToDate: "Target to report hour", gapToDate: "Gap to target", totalWorkforce: "Total workforce",
    closedQty: "Sorted qty (closed)", closedTasks: "Closed tasks", inProgressQty: "In-progress qty",
    inProgressTasks: "Tasks in progress", pendingQty: "Pending qty", pendingTasks: "Pending tasks",
    pendingContainers: "Awaiting staging", pendingPieces: "Units to stage",
    stagedContainers: "Staged totes", stagingRecords: "Staging records", readyContainers: "Totes ready",
    stageCol: "Stage", uniqueContainers: "Totes", recordsUnits: "Records / units", distribution: "Distribution",
    palletCount: "Pallets", totalContainers: "Totes", avgPerPallet: "Avg totes / pallet",
    statusCol: "Status", statusPreparing: "In preparation",
    metStatus: "Met", missStatus: "Below", reportNoData: "No data",
    hoursOnTarget: "Hours on target", issuesHourlySection: "Hourly shortages", sectionsProgress: "Section progress",
    branchStatus: "Totes & pallets by branch", branchCol: "Branch", onPallet: "On pallet",
    productivityReportButton: "Productivity report", productivityReportTitle: "Download the hourly target and per-picker productivity report as PDF",
    productivityReportHeading: "Picking Productivity Report", hourlyTargetsSection: "Picking output by hour", requiredRemainingSection: "Required and remaining by warehouse",
    pickersSection: "Productivity by picker", warehouseBreakdown: "Warehouse by warehouse", actualPerPicker: "Actual / picker", requiredPerPicker: "Required / picker", baseCol: "Base", adjustedCol: "Adjusted", actualCol: "Actual", requiredCol: "Required",
    gapCol: "Gap", userCol: "User", nameCol: "Name", shiftCol: "Shift", shiftMorning: "Morning", shiftNight: "Night", shiftBetween: "Between", warehouseShort: "WH", totalShort: "Total", pickerCol: "Picker", piecesCol: "Units", hoursCol: "Hours",
    ippActualAvg: "Average actual IPP", ippRequiredAvg: "Average required IPP",
    pickersOnTarget: "Pickers on target", pickersBelow: "Pickers below target",
    productivityNote: "In each cell the top figure is the units picked and the bottom is the units required from the picker that hour. Green met it, red fell short. The hour in progress is not scored.", hourOpen: "In progress", hourOpenShort: "Open",
    adjustedTarget: "Adjusted target", nextHourTarget: "Next hour target",
    closedPalletsByBranch: "Closed pallets by branch", recordsWord: "records",
    warehouseOutput: "Output by warehouse", pickingDone: "Picked",
    batchLastHour: "Batch latest hr", batchToDate: "Batch to date",
    toDateCol: "To date", statusClosed: "Closed", statusInProgress: "In progress", statusPending: "Not opened",
    skippedLastHour: "Skipped latest hr", skippedToDate: "Skipped to date",
  },
};

const $ = (selector) => document.querySelector(selector);
let refreshTimer;
let dashboardData;
let liveData = null;
let liveJobs = null;
let carryRows = [];
let liveNow = [];
const liveFilter = { state: "all", search: "", sort: "idle", shift: "all", type: "all", zone: "all", start: "all" };
try {
  if (["slow", "start"].includes(localStorage.getItem("liveSort"))) liveFilter.sort = localStorage.getItem("liveSort");
} catch (error) {
  // Storage can be blocked: the default order is used.
}
// A job this young says nothing about pace yet, so it is ranked after the others.
const PACE_MIN_MINUTES = 5;
let liveIncidents = null;
let liveHistory = [];
let planLocations = null;
let planZones = [];
let pickerZones = new Map();
let staffHired = new Map();
let staffNames = new Map();
let staffShifts = new Map();
// Marks units and zones of yesterday's plan in the hourly report.
const CARRY_MARK = "↺";

// The key the sheet matches users with: "mak00213aba@…" and the attendance ID "Mak00213A" both become "mak213".
function staffKey(user) {
  const text = String(user ?? "").trim().toLowerCase();
  const letters = text.match(/^[a-z]+/);
  const digits = text.match(/\d+/);
  return letters && digits ? `${letters[0]}${Number(digits[0])}` : "";
}

// Hiring date (yyyy-mm-dd) by match key, from the Staff tab; the first row wins, as in the sheet's MATCH.
function parseStaff(rows) {
  const header = (rows[0] || []).map((cell) => String(cell ?? "").trim());
  const keyAt = header.indexOf("match_key");
  const dateAt = header.indexOf("hiring_date");
  const nameAt = header.indexOf("Employee Name");
  const hired = new Map();
  const shiftAt = header.indexOf("Shift");
  staffNames = new Map();
  staffShifts = new Map();
  if (keyAt < 0 || dateAt < 0) return hired;
  rows.slice(1).forEach((row) => {
    const key = textAt(row, keyAt);
    const text = textAt(row, dateAt);
    if (key && shiftAt >= 0 && textAt(row, shiftAt) && !staffShifts.has(key)) staffShifts.set(key, textAt(row, shiftAt));
    if (key && nameAt >= 0 && textAt(row, nameAt)) staffNames.set(key, textAt(row, nameAt).split(/\s+/).slice(0, 2).join(" "));
    const dayFirst = text.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/);
    const iso = /^\d{4}-\d{2}-\d{2}$/.test(text) ? text : dayFirst ? `${dayFirst[3]}-${dayFirst[2].padStart(2, "0")}-${dayFirst[1].padStart(2, "0")}` : "";
    if (key && iso && !hired.has(key)) hired.set(key, iso);
  });
  return hired;
}

// A picker's hiring date and how many days ago it was, counted to the report's day.
function pickerTenure(picker, dayIso) {
  const hired = staffHired.get(staffKey(picker.user));
  if (!hired) return null;
  const [year, month, day] = hired.split("-").map(Number);
  const [toYear, toMonth, toDay] = (dayIso || new Date().toISOString().slice(0, 10)).split("-").map(Number);
  const days = Math.round((Date.UTC(toYear, toMonth - 1, toDay) - Date.UTC(year, month - 1, day)) / 86400000);
  return { date: `${String(day).padStart(2, "0")}/${String(month).padStart(2, "0")}/${year}`, days };
}

// Today's LivePickerZones rows, grouped by "hour|user" (the user without its @domain, as the page shows it).
function parsePickerZones(rows, dayKey) {
  const header = (rows[0] || []).map((cell) => String(cell ?? "").trim());
  const at = (name) => header.indexOf(name);
  const zones = new Map();
  if (at("zone") < 0 || at("picked_qty") < 0) return zones;
  rows.slice(1).forEach((row) => {
    const user = textAt(row, at("picker")).toLowerCase().split("@")[0];
    const zone = textAt(row, at("zone"));
    if (textAt(row, at("date_key")) !== dayKey || !user || !zone) return;
    const key = `${parseNumber(textAt(row, at("hour")))}|${user}`;
    zones.set(key, [...(zones.get(key) || []), { zone, key: warehouseKey(textAt(row, at("warehouse"))), type: textAt(row, at("picking_type")), picked: parseNumber(textAt(row, at("picked_qty"))), open: at("open") >= 0 && textAt(row, at("open")) === "1" }]);
  });
  return zones;
}

// The zones a picker worked in one hour, most units first, inside the chosen warehouses and picking types.
// "STOCK-S-ID01-B1" shows as "B1" when the picker has one warehouse, and as "ID01-B1" otherwise.
function pickerZonesAt(picker, hour, keys) {
  const types = pickerFilter.types;
  const single = !picker.warehouses || picker.warehouses.length < 2;
  const totals = new Map();
  (pickerZones.get(`${hour}|${picker.user.toLowerCase().split("@")[0]}`) || [])
    .filter((item) => (!keys || keys.includes(item.key)) && (!types || types.includes(item.type)))
    .forEach((item) => {
      const short = item.zone.replace(/^STOCK-S-/i, "");
      const label = single && short.startsWith(`${item.key}-`) ? short.slice(item.key.length + 1) : short;
      totals.set(label, (totals.get(label) || 0) + item.picked);
    });
  return [...totals.entries()].filter(([, units]) => units > 0).sort((left, right) => right[1] - left[1]).map(([label]) => label);
}

// Pending units per location from the PlanLocations tab, which pivots the export; the tab also says when that export came in.
function parsePlanLocations(rows) {
  const header = (rows[0] || []).map((cell) => String(cell ?? "").trim());
  const at = (name) => header.indexOf(name);
  if (at("location") < 0 || at("pending") < 0) return null;
  const importedAt = at("imported_at") >= 0 ? textAt(rows[0], at("imported_at") + 1) : "";
  const list = rows.slice(1).filter((row) => textAt(row, at("location"))).map((row) => ({
    code: textAt(row, at("warehouse")), key: warehouseKey(textAt(row, at("warehouse"))), zone: textAt(row, at("zone")),
    location: textAt(row, at("location")), type: textAt(row, at("picking_type")), pending: parseNumber(textAt(row, at("pending"))),
  }));
  return { importedAt, rows: list };
}

// Today's Zone Level View rows from the LivePlanZones tab.
function parsePlanZones(rows, dayKey) {
  const header = (rows[0] || []).map((cell) => String(cell ?? "").trim());
  const at = (name) => header.indexOf(name);
  if (at("zone") < 0 || at("pending") < 0) return [];
  const text = (row, name) => textAt(row, at(name)).replace(/^'/, "");
  return rows.slice(1).filter((row) => text(row, "date_key") === dayKey && text(row, "zone")).map((row) => ({
    zone: text(row, "zone"), code: text(row, "warehouse"), key: warehouseKey(text(row, "warehouse")), type: text(row, "picking_type"),
    cluster: text(row, "cluster_rank"), cutoff: text(row, "cutoff"), planned: parseNumber(text(row, "planned")), completed: parseNumber(text(row, "completed")),
    inProgress: parseNumber(text(row, "in_progress")), pending: parseNumber(text(row, "pending")), pickers: parseNumber(text(row, "active_pickers")),
    ipp: parseNumber(text(row, "ipp")), updated: text(row, "updated_at"),
  }));
}

function parseLiveNow(rows, dayKey) {
  const header = (rows[0] || []).map((cell) => String(cell ?? "").trim());
  const at = (name) => header.indexOf(name);
  if (at("state") < 0 || at("since") < 0) return [];
  const text = (row, name) => textAt(row, at(name)).replace(/^'/, "");
  const list = rows.slice(1).filter((row) => text(row, "date_key") === dayKey && text(row, "picker")).map((row) => ({
    user: text(row, "picker").toLowerCase().split("@")[0], key: warehouseKey(text(row, "warehouse")), zone: text(row, "zone"), type: text(row, "picking_type"),
    carried: text(row, "plan_day") !== dayKey, state: text(row, "state"), created: text(row, "since"), picked: parseNumber(text(row, "picked")), today: parseNumber(text(row, "picked_today")), updated: text(row, "updated_at"),
  }));
  // A sync writes the cards first and this tab some seconds later, so it may trail them by one round. Further behind
  // than that, the last sync came from the older bookmark, which does not send this tab, and it is not used.
  if (!liveData || !list.length) return [];
  const behind = stampMinutes(liveData.updated) - stampMinutes(`${liveData.updated.slice(0, 10)} ${list[0].updated}`);
  return behind <= 12 ? list : [];
}

function parseCarry(rows, dayKey) {
  const header = (rows[0] || []).map((cell) => String(cell ?? "").trim());
  const at = (name) => header.indexOf(name);
  if (at("kind") < 0 || at("qty") < 0) return [];
  const text = (row, name) => textAt(row, at(name)).replace(/^'/, "");
  return rows.slice(1).filter((row) => text(row, "date_key") === dayKey).map((row) => ({
    kind: text(row, "kind"), day: text(row, "plan_day"), hour: parseNumber(text(row, "hour")), user: text(row, "picker").toLowerCase().split("@")[0],
    key: warehouseKey(text(row, "warehouse")), zone: text(row, "zone"), type: text(row, "picking_type"), qty: parseNumber(text(row, "qty")), updated: text(row, "updated_at"),
  }));
}

// Reads today's LiveJobs rows (the sheet's own date sits next to "today_key" in the header row).
function parseLiveJobs(rows) {
  const header = (rows[0] || []).map((cell) => String(cell ?? "").trim());
  const columns = ["date_key", "hour", "picker", "warehouse", "picking_type", "picked_qty"].map((name) => header.indexOf(name));
  const todayAt = header.indexOf("today_key");
  if (columns.some((index) => index < 0) || todayAt < 0) return null;
  const [day, hour, picker, warehouse, type, picked] = columns;
  const today = textAt(rows[0], todayAt + 1);
  const list = rows.slice(1)
    .filter((row) => textAt(row, day) === today && textAt(row, picker))
    .map((row) => ({ hour: parseNumber(textAt(row, hour)), user: textAt(row, picker), warehouse: textAt(row, warehouse), type: textAt(row, type), picked: parseNumber(textAt(row, picked)) }))
    .filter((row) => row.picked > 0);
  return list.length ? { rows: list, today, open: parseOpenJobs(rows, header, today), lastClosed: parseLastClosed(rows, header, today), jobs: parseDayJobs(rows, header, today) } : null;
}

// Every job picked today with its start, end and units; a job has a row per hour it ran.
function parseDayJobs(rows, header, today) {
  const at = (name) => header.indexOf(name);
  if (["job_nr", "job_created_at", "job_closed_at"].some((name) => at(name) < 0)) return [];
  const jobs = new Map();
  rows.slice(1).filter((row) => textAt(row, at("date_key")) === today && textAt(row, at("picker")) && textAt(row, at("job_nr"))).forEach((row) => {
    const id = textAt(row, at("job_nr"));
    const job = jobs.get(id) || { id, user: textAt(row, at("picker")).toLowerCase().split("@")[0], key: warehouseKey(textAt(row, at("warehouse"))), type: textAt(row, at("picking_type")), start: stampMinutes(textAt(row, at("job_created_at"))), end: stampMinutes(textAt(row, at("job_closed_at"))), picked: 0 };
    job.picked += parseNumber(textAt(row, at("picked_qty")));
    jobs.set(id, job);
  });
  return [...jobs.values()].filter((job) => job.start !== null);
}

// Each picker's last closed job today, with the units they picked all day.
function parseLastClosed(rows, header, today) {
  const at = (name) => header.indexOf(name);
  const people = new Map();
  if (at("job_closed_at") < 0) return [];
  rows.slice(1).filter((row) => textAt(row, at("date_key")) === today && textAt(row, at("picker"))).forEach((row) => {
    const user = textAt(row, at("picker")).toLowerCase().split("@")[0];
    const person = people.get(user) || { user, closed: "", today: 0 };
    person.today += parseNumber(textAt(row, at("picked_qty")));
    const closed = textAt(row, at("job_closed_at"));
    if (closed > person.closed) Object.assign(person, { closed, key: warehouseKey(textAt(row, at("warehouse"))), type: textAt(row, at("picking_type")), zone: "" });
    people.set(user, person);
  });
  return [...people.values()].filter((person) => person.closed);
}

// Jobs still open at the last sync, one entry each. A job has a row per hour it ran, so its units are added up.
function parseOpenJobs(rows, header, today) {
  const at = (name) => header.indexOf(name);
  const jobs = new Map();
  if (["job_nr", "job_created_at", "job_closed_at"].some((name) => at(name) < 0)) return [];
  rows.slice(1).forEach((row) => {
    const id = textAt(row, at("job_nr"));
    if (!id || !textAt(row, at("picker")) || textAt(row, at("job_closed_at"))) return;
    const job = jobs.get(id) || { user: textAt(row, at("picker")).toLowerCase().split("@")[0], key: warehouseKey(textAt(row, at("warehouse"))), type: textAt(row, at("picking_type")), created: textAt(row, at("job_created_at")), picked: 0, today: false };
    job.picked += parseNumber(textAt(row, at("picked_qty")));
    job.today = job.today || textAt(row, at("date_key")) === today;
    jobs.set(id, job);
  });
  return [...jobs.values()].filter((job) => job.today);
}

// The time the follow-up rows were true: their own when they are in use, otherwise the cards' time.
function followUpTime() {
  return liveData && liveNow.length ? `${liveData.updated.slice(0, 10)} ${liveNow[0].updated}` : liveData?.updated;
}

const stampMinutes = (text) => {
  const parts = String(text || "").match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{1,2}):(\d{2})/);
  return parts ? Date.UTC(parts[1], parts[2] - 1, parts[3], parts[4], parts[5]) / 60000 : null;
};

function formatDuration(minutes) {
  return minutes < 60 ? `${minutes} min` : `${Math.floor(minutes / 60)}h ${String(minutes % 60).padStart(2, "0")}m`;
}

// Open jobs with how long each has run, counted to the last site update: a job may have closed since, so not to now.
// The job's zone is where the picker picked that type in the latest synced hour; it can be more than one.
function openJobTimes() {
  const asOf = stampMinutes(followUpTime());
  if (asOf === null) return [];
  if (liveNow.length) return liveNow.filter((row) => row.state === "job" && stampMinutes(row.created) !== null)
    .map((row) => ({ ...row, minutes: Math.max(0, asOf - stampMinutes(row.created)), zones: row.zone ? [row.zone] : [] })).sort((left, right) => right.minutes - left.minutes);
  if (!liveJobs) return [];
  const hours = [...pickerZones.keys()].map((key) => Number(key.split("|")[0]));
  const hour = hours.length ? Math.max(...hours) : null;
  return liveJobs.open.map((job) => {
    const start = stampMinutes(job.created);
    const minutes = start === null ? null : Math.max(0, asOf - start);
    const zones = [...new Set((pickerZones.get(`${hour}|${job.user}`) || []).filter((item) => item.key === job.key && item.type === job.type).map((item) => item.zone))];
    return { ...job, minutes, zones };
  }).filter((job) => job.minutes !== null).sort((left, right) => right.minutes - left.minutes);
}

// Today's snapshots from the LiveHistory tab, oldest first.
function parseHistory(rows, dayKey) {
  const header = (rows[0] || []).map((cell) => String(cell ?? "").trim());
  const at = (name) => header.indexOf(name);
  if (at("oos") < 0 || at("warehouse") < 0) return [];
  return rows.slice(1).filter((row) => textAt(row, at("date_key")) === dayKey).map((row) => ({
    time: textAt(row, at("time")).replace(/^'/, ""), hour: parseNumber(textAt(row, at("hour"))), minute: parseNumber(textAt(row, at("minute"))), code: textAt(row, at("warehouse")),
    oos: parseNumber(textAt(row, at("oos"))), pending: parseNumber(textAt(row, at("pending"))),
  })).sort((left, right) => left.minute - right.minute);
}

// Reads the LiveIncidents tab for one day. An empty tab (nothing synced yet) gives null so the section stays hidden.
function parseIncidents(rows, dayKey) {
  const header = (rows[0] || []).map((cell) => String(cell ?? "").trim());
  const at = (name) => header.indexOf(name);
  if (rows.length < 2 || at("reason") < 0 || at("qty") < 0) return null;
  const text = (row, name) => textAt(row, at(name)).replace(/^'/, "");
  const list = rows.slice(1).filter((row) => text(row, "date_key") === dayKey).map((row) => ({
    hour: parseNumber(text(row, "hour")), time: text(row, "time"), code: text(row, "warehouse"), key: warehouseKey(text(row, "warehouse")),
    zone: text(row, "zone"), location: text(row, "location"), sku: text(row, "sku"), wmsBarcode: text(row, "wms_barcode"), barcode: text(row, "barcode"),
    partner: text(row, "partner"), job: text(row, "job_nr"), type: text(row, "job_type"), reason: text(row, "reason"), by: text(row, "skipped_by"),
    user: text(row, "picker"), qty: parseNumber(text(row, "qty")),
  }));
  return { rows: list };
}

// Reads the Live tab into a lookup of metric by warehouse code ("ALL" for every warehouse together).
function parseLive(rows) {
  const header = (rows[0] || []).map((cell) => String(cell ?? "").trim());
  const metrics = new Map(rows.slice(1).map((row) => [textAt(row, 0), row]));
  if (header[1] !== "ALL" || !metrics.has("total_qty")) return null;
  const columns = new Map(header.map((code, index) => [code, index]));
  return {
    updated: textAt(metrics.get("updated_at") || [], 1),
    codes: header.slice(2).filter(Boolean),
    value: (metric, code) => {
      const row = metrics.get(metric);
      const index = columns.get(code);
      return row && index !== undefined ? parseNumber(textAt(row, index)) : 0;
    },
  };
}
// The site is English only; the Arabic dictionary stays only so sheet text can be matched.
let locale = "en";
let lastSyncAt;
let lastSyncError = "";

let hourRange = { from: null, to: null };
let availableHours = [];
const FALLBACK_HOURS = Array.from({ length: 16 }, (_, index) => index + 4);

function hourValue(label) {
  const text = String(label ?? "").trim();
  const meridiem = text.match(/^(\d{1,2})\s*(AM|PM)$/i);
  if (meridiem) {
    const hour = Number(meridiem[1]) % 12;
    return /PM/i.test(meridiem[2]) ? hour + 12 : hour;
  }
  const military = text.match(/^(\d{1,2})(?::00(?::00)?)?$/);
  if (military) return Number(military[1]) % 24;
  return null;
}

function formatHour(hour) {
  return `${String(hour).padStart(2, "0")}:00`;
}

function hoursCountLabel(count) {
  if (locale === "en") return `${count} ${count === 1 ? "hour" : "hours"}`;
  if (count === 1) return "ساعة واحدة";
  if (count === 2) return "ساعتان";
  if (count <= 10) return `${count} ساعات`;
  return `${count} ساعة`;
}

function reportsCountLabel(count) {
  if (locale === "en") return `${formatNumber(count)} ${count === 1 ? "report" : "reports"}`;
  if (count === 1) return "بلاغ واحد";
  if (count === 2) return "بلاغان";
  if (count >= 3 && count <= 10) return `${formatNumber(count)} بلاغات`;
  return `${formatNumber(count)} بلاغ`;
}

function unitsCountLabel(count) {
  if (locale === "en") return `${formatNumber(count)} ${count === 1 ? "unit" : "units"}`;
  if (count === 1) return "قطعة واحدة";
  return `${formatNumber(count)} قطعة`;
}

let chartCounter = 0;
let chartTooltip;
let warehouseSort = { index: null, direction: 1 };
let heatmapMode = "batch";

function motionReduced() {
  return typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getChartTooltip() {
  if (chartTooltip) return chartTooltip;
  if (typeof document.createElement !== "function") return null;
  chartTooltip = document.createElement("div");
  chartTooltip.className = "chart-tooltip";
  chartTooltip.setAttribute("aria-hidden", "true");
  document.body.appendChild(chartTooltip);
  return chartTooltip;
}

function positionTooltip(event) {
  const tooltip = getChartTooltip();
  if (!tooltip) return;
  const gap = 15;
  const width = tooltip.offsetWidth || 170;
  const height = tooltip.offsetHeight || 78;
  const viewportWidth = window.innerWidth || 1400;
  const viewportHeight = window.innerHeight || 900;
  const x = Math.max(8, Math.min((event.clientX || 0) + gap, viewportWidth - width - 10));
  const y = Math.max(8, Math.min((event.clientY || 0) + gap, viewportHeight - height - 10));
  tooltip.style.transform = `translate(${x}px, ${y}px)`;
}

function showChartTooltip(target, event) {
  const tooltip = getChartTooltip();
  if (!tooltip) return;
  tooltip.innerHTML = target.dataset.tip || "";
  tooltip.classList.add("visible");
  positionTooltip(event);
}

function hideChartTooltip() {
  if (chartTooltip) chartTooltip.classList.remove("visible");
}

function niceCeiling(value) {
  if (value <= 0) return 1;
  const magnitude = 10 ** Math.floor(Math.log10(value));
  const scaled = value / magnitude;
  const step = scaled <= 1 ? 1 : scaled <= 2 ? 2 : scaled <= 5 ? 5 : 10;
  return step * magnitude;
}

function smoothPath(points) {
  if (!points.length) return "";
  let path = `M ${points[0].x} ${points[0].y}`;
  for (let index = 1; index < points.length; index += 1) {
    const previous = points[index - 1];
    const current = points[index];
    const midX = (previous.x + current.x) / 2;
    path += ` C ${midX} ${previous.y}, ${midX} ${current.y}, ${current.x} ${current.y}`;
  }
  return path;
}

function chartTip(title, entries) {
  const rows = entries.filter(([, value]) => value !== null && value !== undefined && value !== "")
    .map(([label, value]) => `<span><i>${escapeHtml(label)}</i><b>${escapeHtml(value)}</b></span>`).join("");
  return `<strong>${escapeHtml(title)}</strong>${rows}`;
}

function barCell(value, max, color) {
  const raw = parseNumber(value);
  const percent = max > 0 ? Math.max(2, Math.round((raw / max) * 100)) : 0;
  return `<td class="numeric bar-cell" style="--bar:${percent}%;--bar-color:${color}">${escapeHtml(value || "0")}</td>`;
}

function sortWarehouseRows(rows) {
  if (warehouseSort.index === null) return rows;
  const { index, direction } = warehouseSort;
  return [...rows].sort((left, right) => (index === 1
    ? textAt(left, 1).localeCompare(textAt(right, 1))
    : parseNumber(textAt(left, index)) - parseNumber(textAt(right, index))) * direction);
}

function countUpElements(container) {
  if (!container || motionReduced() || typeof window.requestAnimationFrame !== "function") return;
  container.querySelectorAll("[data-count]").forEach((element) => {
    const target = parseNumber(element.dataset.count);
    if (!target || element.dataset.counted === "1") return;
    element.dataset.counted = "1";
    const suffix = element.dataset.suffix || "";
    const finalText = element.dataset.final || element.textContent;
    const duration = 850;
    const clock = () => (typeof performance?.now === "function" ? performance.now() : Date.now());
    const started = clock();
    const step = (time) => {
      const progress = Math.min(1, (time - started) / duration);
      const eased = 1 - (1 - progress) ** 3;
      element.textContent = progress < 1 ? `${formatNumber(target * eased)}${suffix}` : finalText;
      if (progress < 1) window.requestAnimationFrame(step);
    };
    window.requestAnimationFrame(step);
  });
}

function heatColor(intensity) {
  const palette = [[19, 31, 52], [46, 92, 130], [214, 217, 28], [255, 233, 0]];
  const scaled = Math.max(0, Math.min(1, intensity)) * (palette.length - 1);
  const low = Math.min(palette.length - 2, Math.floor(scaled));
  const mix = scaled - low;
  const channel = (index) => Math.round(palette[low][index] + (palette[low + 1][index] - palette[low][index]) * mix);
  return `rgb(${channel(0)}, ${channel(1)}, ${channel(2)})`;
}

function renderHeatmap(data) {
  const container = $("#heatmapContent");
  if (!container) return;
  const table = heatmapMode === "batch" ? data.batchHourly : data.crossdockHourly;
  const headers = table?.headers || [];
  const records = hourlyView(table)?.records || [];
  const warehouses = headers
    .map((header, index) => ({ header: String(header ?? "").trim(), index }))
    .filter(({ header, index }) => header && index >= 2 && !header.startsWith("إجمالي"));
  const totalIndex = headers.findIndex((header) => String(header ?? "").includes("إجمالي المنجز"));
  if (!records.length || !warehouses.length) {
    container.innerHTML = `<div class="empty-state">${t("heatmapEmpty")}</div>`;
    return;
  }
  const maxValue = Math.max(1, ...records.flatMap((row) => warehouses.map(({ index }) => parseNumber(textAt(row, index)))));
  const hourCells = records.map((row) => `<th scope="col">${escapeHtml(textAt(row, 1))}</th>`).join("");
  const body = warehouses.map(({ header, index }) => {
    const cells = records.map((row) => {
      const value = parseNumber(textAt(row, index));
      const ratio = value / maxValue;
      const classes = ["heat-cell"];
      if (value === 0) classes.push("is-empty");
      else if (ratio > .58) classes.push("on-bright");
      const tip = chartTip(`${header} · ${textAt(row, 1)}`, [[t("totalCompleted"), formatNumber(value)]]);
      return `<td class="${classes.join(" ")}" style="--heat:${heatColor(value > 0 ? .14 + ratio * .86 : 0)}" data-tip="${escapeHtml(tip)}">${formatNumber(value)}</td>`;
    }).join("");
    const rowTotal = records.reduce((sum, row) => sum + parseNumber(textAt(row, index)), 0);
    const totalTip = chartTip(header, [[t("totalCompleted"), formatNumber(rowTotal)]]);
    return `<tr><th scope="row" class="heat-label">${escapeHtml(header)}</th>${cells}<td class="heat-total-cell" data-tip="${escapeHtml(totalTip)}">${formatNumber(rowTotal)}</td></tr>`;
  }).join("");
  const hourTotals = records.map((row) => {
    const value = totalIndex >= 0 ? parseNumber(textAt(row, totalIndex)) : 0;
    return `<td class="heat-total-cell" data-tip="${escapeHtml(chartTip(textAt(row, 1), [[t("totalCompleted"), formatNumber(value)]]))}">${formatNumber(value)}</td>`;
  }).join("");
  const grandTotal = totalIndex >= 0 ? records.reduce((sum, row) => sum + parseNumber(textAt(row, totalIndex)), 0) : 0;
  container.innerHTML = `<div class="heatmap-wrap"><table class="heat-table"><thead><tr><th class="heat-corner-cell"></th>${hourCells}</tr></thead><tbody>${body}</tbody><tfoot><tr><th class="heat-label heat-total-label">${t("overallTotal")}</th>${hourTotals}<td class="heat-total-cell">${formatNumber(grandTotal)}</td></tr></tfoot></table></div><div class="heat-legend"><span>${t("heatmapLegend")}</span><span class="heat-scale"><i>0</i><i class="heat-gradient"></i><i class="heat-max">${formatNumber(maxValue)}</i></span><span class="heat-hint">${t("heatmapHint")}</span></div>`;
}

function reportPeriodText() {
  if (!availableHours.length || hourRange.from === null || hourRange.to === null) return "—";
  const start = formatHour(hourRange.from);
  const end = formatHour(hourRange.to);
  const count = availableHours.filter((hour) => hour >= hourRange.from && hour <= hourRange.to).length;
  return isHourFilterActive() ? `${start} — ${end} · ${hoursCountLabel(count)}` : `${t("periodAllHours")} · ${start} — ${end}`;
}

function stagingValue(data, phrase) {
  const section = data.stagingMetrics;
  if (!section) return "—";
  const index = section.labels.findIndex((label) => String(label ?? "").includes(phrase));
  return index >= 0 ? textAt(section.values, index) : "—";
}

// Arabic reports keep their spaces unbreakable, so a long note would run off the page; each sentence gets its own line.
function footnoteLines(text) {
  return String(text).split(/(?<=\.)\s+/).map((sentence) => `<p class="report-footnote">${escapeHtml(sentence)}</p>`).join("");
}

function reportStat(label, value, accent = "") {
  return `<div class="report-stat"${accent ? ` style="--accent:${accent}"` : ""}><small>${escapeHtml(label)}</small><strong>${escapeHtml(value || "—")}</strong></div>`;
}

function reportBar(value, color) {
  const percent = percentValue(value);
  return `<div class="report-bar"><span><i style="width:${percent}%;background:${color}"></i></span><b>${escapeHtml(value || "0%")}</b></div>`;
}

function reportTable(headers, rows, className = "") {
  const cell = (value) => (value && typeof value === "object" && "html" in value ? value.html : escapeHtml(value ?? "—"));
  return `<table class="report-table${className ? ` ${className}` : ""}"><thead><tr>${headers.map((header) => `<th>${escapeHtml(header)}</th>`).join("")}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((value, index) => `<td${index === 0 ? ' class="report-strong"' : ""}>${cell(value)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
}

function buildReportDocument(data) {
  const picking = hourlyView(data.pickingHourly)?.records || [];
  const met = picking.filter((row) => parseNumber(textAt(row, 3)) >= parseNumber(textAt(row, hourTargetIndex(data.pickingHourly))) && parseNumber(textAt(row, hourTargetIndex(data.pickingHourly))) > 0).length;
  const peak = picking.reduce((best, row) => (best === null || parseNumber(textAt(row, 3)) > parseNumber(textAt(best, 3)) ? row : best), null);
  const periodTarget = picking.reduce((sum, row) => sum + parseNumber(textAt(row, 2)), 0);
  const periodDone = picking.reduce((sum, row) => sum + parseNumber(textAt(row, 3)), 0);
  const generatedAt = new Intl.DateTimeFormat(locale === "ar" ? "ar-EG" : "en-US", { dateStyle: "medium", timeStyle: "short" }).format(new Date());
  const warehouseRows = data.warehouses.map((row) => [
    textAt(row, 1), textAt(row, 2), textAt(row, 3), textAt(row, 4), textAt(row, 5),
    { html: reportBar(textAt(row, 7), colors.teal) },
  ]);
  const hotspotRows = data.hotspots.slice(0, 5).map((row) => [textAt(row, 1), textAt(row, 2), textAt(row, 5), textAt(row, 7)]);
  const stagingRows = [
    [t("pendingStaging"), stagingValue(data, "حاويات بانتظار الاستيج")],
    [t("stagedRelease"), stagingValue(data, "حاويات تم استيجها")],
    [t("readyDispatch"), stagingValue(data, "حاويات جاهزة للشحن")],
    [t("closedPallets"), stagingValue(data, "بالتات مقفلة للشحن")],
  ];
  const sortingRows = [[t("batches"), data.batch], [t("crossDock"), data.crossdock]].flatMap(([label, section]) => {
    const total = section?.table?.total || [];
    const figures = (row) => [3, 4, 5].map((index) => reportCell(textAt(row, index)));
    const warehouses = (section?.table?.records || [])
      .filter((row) => [3, 4, 5].some((index) => parseNumber(textAt(row, index)) > 0))
      .map((row) => [{ html: `<span class="report-sub">${escapeHtml(textAt(row, 1))}</span>` }, ...figures(row)]);
    return [[label, ...figures(total).map((value) => ({ html: `<b>${typeof value === "object" ? value.html : escapeHtml(value)}</b>` }))], ...warehouses];
  });
  const issueStats = [
    reportStat(t("skippedPieces"), textAt(data.issueKpis, 1), colors.red),
    reportStat(t("issueReports"), textAt(data.issueKpis, 3), colors.amber),
    reportStat(t("missingPieces"), textAt(data.issueKpis, 5), "#ff9c67"),
    reportStat(t("damagedPieces"), textAt(data.issueKpis, 7), colors.red),
    reportStat(t("expiredPieces"), textAt(data.issueKpis, 9), colors.violet),
    reportStat(t("affectedLocations"), textAt(data.issueKpis, 11), colors.blue),
  ].join("");
  return `<div class="report-doc" lang="${locale}" dir="${locale === "en" ? "ltr" : "rtl"}">
    <header class="report-head">
      <img src="assets/noon-minutes-logo.png" alt="noon minutes">
      <div class="report-head-copy"><strong>noon minutes</strong><h1>${locale === "ar" ? "تقرير الأداء التشغيلي" : "Operations Performance Report"}</h1><p>${t("reportGenerated")}: ${escapeHtml(data.date || t("unknownDate"))} · ${t("dailyShift")} 04:00 — 19:00</p></div>
      <div class="report-period"><small>${t("hourFilterTitle")}</small><strong>${escapeHtml(reportPeriodText())}</strong></div>
    </header>
    <section class="report-block"><h2>${t("reportKpiSection")}</h2><div class="report-stats">
      ${reportStat(t("kpiRequired"), data.main.target, colors.blue)}
      ${reportStat(t("kpiCompleted"), data.main.completed, colors.green)}
      ${reportStat(t("kpiRemaining"), data.main.remaining, colors.amber)}
      ${reportStat(t("kpiCompletion"), data.main.completion, colors.teal)}
      ${reportStat(t("productivityPerHour"), data.main.iph, colors.violet)}
      ${reportStat(t("totalShortages"), data.main.shortages, colors.red)}
    </div></section>
    <section class="report-block"><h2>${t("reportHourlySection")} <em>${escapeHtml(reportPeriodText())}</em></h2><div class="report-stats report-stats-5">
      ${reportStat(t("completed"), formatNumber(periodDone), colors.green)}
      ${reportStat(t("target"), formatNumber(periodTarget), colors.blue)}
      ${reportStat(t("kpiCompletion"), periodTarget > 0 ? `${((periodDone / periodTarget) * 100).toFixed(1)}%` : "—", colors.teal)}
      ${reportStat(t("reportMetTarget"), `${met}`, colors.amber)}
      ${reportStat(peak ? `${t("reportPeak")} · ${translateCell(textAt(peak, 1), "الساعة")}` : t("reportPeak"), peak ? formatNumber(textAt(peak, 3)) : "—", "#c9a227")}
    </div></section>
    <section class="report-block"><h2>${t("reportWarehouseSection")}</h2>
      ${reportTable([t("warehouse"), t("totalRequired"), t("actualCompleted"), t("remaining"), t("shortages"), t("completionRate")], warehouseRows)}
      <p class="report-note">${t("overallTotal")}: ${escapeHtml(textAt(data.warehouseTotal, 2))} ${t("required")} · ${escapeHtml(textAt(data.warehouseTotal, 3))} ${t("done")}</p>
    </section>
    <div class="report-split">
      <section class="report-block"><h2>${t("reportStagingSection")}</h2>${reportTable([t("stagingKpisTitle"), t("reportValue")], stagingRows)}</section>
      <section class="report-block report-sorting-block"><h2>${t("reportSortingSection")}</h2><p class="report-explainer">${t("sortingExplanation")}</p>${reportTable([t("sectionCol"), t("done"), t("inProgress"), t("pending")], sortingRows, "report-sorting-table")}</section>
    </div>
    <section class="report-block"><h2>${t("reportIssuesSection")}</h2><div class="report-stats">${issueStats}</div></section>
    <section class="report-block"><h2>${t("reportHotspotsSection")}</h2>
      ${reportTable([t("location"), t("warehouse"), t("totalQuantity"), t("share")], hotspotRows)}
    </section>
    <footer class="report-foot"><span>noon minutes · ${t("dashboard")}</span><span>${escapeHtml(t("designCredit"))} · ${escapeHtml(generatedAt)}</span></footer>
  </div>`;
}

function reportCell(value) {
  const text = String(value ?? "").trim();
  if (!text || text === "-" || text === "#N/A") return "—";
  if (/^0(?:\.0+)?%?$/.test(text)) return { html: `<span class="report-zero">${escapeHtml(text)}</span>` };
  return text;
}

function reportDataTable({ headers, rows, foot = null, current = -1, className = "", groups = null }) {
  const cell = (value) => (value && typeof value === "object" && "html" in value ? value.html : escapeHtml(value ?? "—"));
  const line = (row) => row.map((value, index) => `<td${index === 0 ? ' class="report-strong"' : ""}>${cell(value)}</td>`).join("");
  const body = rows.length
    ? rows.map((row, index) => `<tr${index === current ? ' class="is-current"' : ""}>${line(row)}</tr>`).join("")
    : `<tr><td colspan="${headers.length}" class="report-empty">${escapeHtml(t("reportNoData"))}</td></tr>`;
  const groupRow = groups ? `<tr class="report-group-row">${groups.map((group) => `<th colspan="${group.span}">${escapeHtml(group.label)}</th>`).join("")}</tr>` : "";
  return `<table class="report-table report-data${className ? ` ${className}` : ""}"><thead>${groupRow}<tr>${headers.map((header) => `<th>${escapeHtml(header)}</th>`).join("")}</tr></thead><tbody>${body}</tbody>${foot && rows.length ? `<tfoot><tr>${line(foot)}</tr></tfoot>` : ""}</table>`;
}

function lastHeaderIndex(table) {
  const headers = table?.headers || [];
  for (let index = headers.length - 1; index >= 0; index -= 1) {
    if (String(headers[index] ?? "").trim()) return index;
  }
  return -1;
}

function latestReportHour(data) {
  const records = hourlyView(data.pickingHourly)?.records || [];
  const active = records.filter((row) => parseNumber(textAt(row, 3)) > 0);
  const row = active[active.length - 1] || records[0];
  return row ? hourValue(textAt(row, 1)) : null;
}

function hourSnapshot(table, valueIndex, reportHour) {
  const records = hourlyView(table)?.records || [];
  if (!records.length || valueIndex < 0 || reportHour === null) return { current: null, previous: null, cumulative: null };
  const at = (hour) => {
    const row = records.find((record) => hourValue(textAt(record, 1)) === hour);
    return row ? parseNumber(textAt(row, valueIndex)) : null;
  };
  const cumulative = records.reduce((sum, row) => {
    const hour = hourValue(textAt(row, 1));
    return hour !== null && hour <= reportHour ? sum + parseNumber(textAt(row, valueIndex)) : sum;
  }, 0);
  return { current: at(reportHour), previous: at(reportHour - 1), cumulative };
}

// Picking lists warehouses as ID01 while sorting and issues use CAIID01; both name the same site.
function warehouseKey(code) {
  return String(code ?? "").trim().replace(/^CAI/i, "");
}

function warehouseHourFigures(table, reportHour) {
  const figures = new Map();
  const totalIndex = lastHeaderIndex(table);
  (table?.headers || []).forEach((header, index) => {
    const key = warehouseKey(header);
    if (!key || index < 2 || index >= totalIndex) return;
    figures.set(key, hourSnapshot(table, index, reportHour));
  });
  return figures;
}

function reportDelta(snapshot, inverse = false) {
  if (snapshot.current === null || snapshot.previous === null) return "—";
  const delta = snapshot.current - snapshot.previous;
  if (delta === 0) return reportCell("0");
  const good = inverse ? delta < 0 : delta > 0;
  return { html: `<span class="report-delta is-${good ? "up" : "down"}">${delta > 0 ? "+" : "−"}${formatNumber(Math.abs(delta))}</span>` };
}

function buildHourlyReportDocument(data) {
  const reportHour = latestReportHour(data);
  const hourText = reportHour === null ? "—" : formatHour(reportHour);
  const now = new Date();
  const issuedAt = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  const dateText = data.date || t("unknownDate");
  const heading = t("hourlyReportHeading");
  const chip = (label, value, key = false) => `<div class="report-chip${key ? " is-key" : ""}"><small>${escapeHtml(label)}</small><strong>${escapeHtml(value)}</strong></div>`;
  const block = (title, content) => `<section class="report-block"><h2>${escapeHtml(title)}</h2>${content}</section>`;
  const stats = (items, className = "") => `<div class="report-stats${className ? ` ${className}` : ""}">${items.map(([label, value, accent]) => reportStat(label, value, accent)).join("")}</div>`;
  const number = (value) => (value === null || value === undefined ? "—" : reportCell(formatNumber(value)));

  const pickingRecords = hourlyView(data.pickingHourly)?.records || [];
  const hourTarget = hourTargetIndex(data.pickingHourly);
  const toDate = pickingRecords.filter((row) => {
    const hour = hourValue(textAt(row, 1));
    return hour !== null && reportHour !== null && hour <= reportHour;
  });
  const targetToDate = toDate.reduce((sum, row) => sum + parseNumber(textAt(row, 2)), 0);
  const doneToDate = toDate.reduce((sum, row) => sum + parseNumber(textAt(row, 3)), 0);
  const gap = doneToDate - targetToDate;
  const met = toDate.filter((row) => parseNumber(textAt(row, hourTarget)) > 0 && parseNumber(textAt(row, 3)) >= parseNumber(textAt(row, hourTarget))).length;
  const currentRow = pickingRecords.find((row) => hourValue(textAt(row, 1)) === reportHour) || [];
  const nextRow = pickingRecords.find((row) => hourValue(textAt(row, 1)) === reportHour + 1) || [];

  const sectionRows = [
    [t("pickingSection"), data.pickingHourly, 3, false],
    [t("batches"), data.batchHourly, lastHeaderIndex(data.batchHourly), false],
    [t("crossDock"), data.crossdockHourly, lastHeaderIndex(data.crossdockHourly), false],
    [t("skippedPieces"), data.issueHourly, lastHeaderIndex(data.issueHourly), true],
  ].map(([label, table, index, inverse]) => {
    const snapshot = hourSnapshot(table, index, reportHour);
    return [label, number(snapshot.current), number(snapshot.previous), reportDelta(snapshot, inverse), number(snapshot.cumulative)];
  });

  const sortingProgress = (label, section) => {
    const total = section?.table?.total || [];
    return [label, ...[2, 3, 4, 5, 7].map((index) => reportCell(textAt(total, index)))];
  };
  const progressRows = [
    [t("pickingSection"), reportCell(data.main.target), reportCell(data.main.completed), "—", reportCell(data.main.remaining), reportCell(data.main.completion)],
    sortingProgress(t("batches"), data.batch),
    sortingProgress(t("crossDock"), data.crossdock),
  ];

  const pickingByWarehouse = new Map(data.warehouses.map((row) => [warehouseKey(textAt(row, 1)), row]));
  const batchFigures = warehouseHourFigures(data.batchHourly, reportHour);
  const issueFigures = warehouseHourFigures(data.issueHourly, reportHour);
  const crossdockByWarehouse = new Map((data.crossdock?.table?.records || []).map((row) => [warehouseKey(textAt(row, 1)), row]));
  const warehouseKeys = [...new Set([...pickingByWarehouse.keys(), ...batchFigures.keys(), ...crossdockByWarehouse.keys(), ...issueFigures.keys()])].sort();
  const warehouseRows = warehouseKeys.map((key) => {
    const row = pickingByWarehouse.get(key);
    const crossdock = crossdockByWarehouse.get(key);
    return [
      key,
      row ? reportCell(textAt(row, 3)) : "—",
      row ? { html: reportBar(textAt(row, 7), colors.teal) } : "—",
      number(batchFigures.get(key)?.current), number(batchFigures.get(key)?.cumulative),
      ...[3, 4, 5].map((index) => (crossdock ? reportCell(textAt(crossdock, index)) : "—")),
      number(issueFigures.get(key)?.current), number(issueFigures.get(key)?.cumulative),
    ];
  });
  const warehouseGroups = [
    { label: "", span: 1 }, { label: t("pickingSection"), span: 2 }, { label: t("batches"), span: 2 },
    { label: t("crossDock"), span: 3 }, { label: t("skippedPieces"), span: 2 },
  ];
  const warehouseHeaders = [
    t("warehouse"), t("completed"), t("completionRate"), t("lastHourCol"), t("toDateCol"),
    t("statusClosed"), t("statusInProgress"), t("statusPending"), t("lastHourCol"), t("toDateCol"),
  ];

  const issueStats = stats([
    [t("skippedPieces"), textAt(data.issueKpis, 1), colors.red],
    [t("issueReports"), textAt(data.issueKpis, 3), colors.amber],
    [t("missingPieces"), textAt(data.issueKpis, 5), "#ff9c67"],
    [t("damagedPieces"), textAt(data.issueKpis, 7), colors.red],
    [t("expiredPieces"), textAt(data.issueKpis, 9), colors.violet],
    [t("affectedLocations"), textAt(data.issueKpis, 11), colors.blue],
  ], "report-stats-3");

  const branchLine = (row, first) => [first, ...[3, 4, 5, 6].map((index) => reportCell(textAt(row, index)))];
  const branchRows = data.branchStaging.records.map((row) => branchLine(row, textAt(row, 2) || textAt(row, 1)));
  const branchTotal = data.branchStaging.total;
  const branchHeaders = [t("branchCol"), t("pendingStaging"), t("stagedRelease"), t("onPallet"), t("palletCount")];
  const branchHalf = Math.ceil(branchRows.length / 2);
  const branchTables = `<div class="report-split report-branches">${reportDataTable({ headers: branchHeaders, rows: branchRows.slice(0, branchHalf) })}${branchRows.length > 1 ? reportDataTable({ headers: branchHeaders, rows: branchRows.slice(branchHalf), foot: branchTotal.length ? branchLine(branchTotal, t("overallTotal")) : null }) : ""}</div>`;

  return `<div class="report-doc report-hourly" lang="${locale}" dir="${locale === "en" ? "ltr" : "rtl"}">
    <header class="report-head">
      <img src="assets/noon-minutes-logo.png" alt="noon minutes">
      <div class="report-head-copy"><strong>noon minutes</strong><h1>${escapeHtml(heading)}</h1></div>
      <div class="report-chips">${chip(t("reportDateLabel"), dateText)}${chip(t("reportHourLabel"), hourText, true)}${chip(t("reportIssuedLabel"), issuedAt)}${isHourFilterActive() ? chip(t("reportPeriodLabel"), `${formatHour(hourRange.from)} — ${formatHour(hourRange.to)}`) : ""}</div>
    </header>
    ${block(t("mainKpis"), `${stats([
      [t("kpiRequired"), data.main.target, colors.blue],
      [t("kpiCompleted"), data.main.completed, colors.green],
      [t("kpiRemaining"), data.main.remaining, colors.amber],
      [t("kpiCompletion"), data.main.completion, colors.teal],
      [t("productivityPerHour"), data.main.iph, colors.violet],
      [t("totalShortages"), data.main.shortages, colors.red],
    ])}${stats([
      [t("hourlyTargetShort"), data.main.targetHourly, colors.blue],
      [t("totalWorkforce"), data.main.workers, colors.violet],
      [t("shortageRate"), data.main.shortageRate, colors.red],
      [t("targetToDate"), formatNumber(targetToDate), colors.blue],
      [t("gapToDate"), `${gap > 0 ? "+" : gap < 0 ? "−" : ""}${formatNumber(Math.abs(gap))}`, gap < 0 ? colors.red : colors.green],
      [t("hoursOnTarget"), `${met} / ${toDate.length}`, colors.amber],
    ])}`)}
    ${block(t("lastHourSection"), stats([
      [t("lastHourDone"), textAt(currentRow, 3), colors.green],
      [t("lastHourTarget"), textAt(currentRow, hourTarget), colors.blue],
      [t("lastHourRate"), textAt(currentRow, 6), colors.teal],
      [t("activeStaff"), textAt(currentRow, 4), colors.violet],
      [t("productivityPerHour"), textAt(currentRow, 5), colors.amber],
      [t("nextHourTarget"), textAt(nextRow, hourTarget), colors.red],
    ]))}
    ${block(t("allSectionsHour"), reportDataTable({ headers: [t("sectionCol"), t("lastHourCol"), t("prevHourCol"), t("changeCol"), t("cumulativeCol")], rows: sectionRows }))}
    <div class="report-split">
      ${block(t("sectionsProgress"), reportDataTable({ headers: [t("sectionCol"), t("totalRequired"), t("done"), t("inProgress"), t("remaining"), t("completionRate")], rows: progressRows, className: "report-compact" }))}
      ${block(t("reportIssuesSection"), issueStats)}
    </div>
    ${block(t("warehouseOutput"), reportDataTable({ headers: warehouseHeaders, rows: warehouseRows, groups: warehouseGroups, className: "report-compact" }))}
    ${block(t("branchStatus"), branchTables)}
    <footer class="report-foot"><span>noon minutes · ${escapeHtml(heading)}</span><span>${escapeHtml(t("designCredit"))}</span></footer>
  </div>`;
}

function reportPill(label, tone) {
  return { html: `<span class="report-pill is-${tone}">${escapeHtml(label)}</span>` };
}

function shiftLabel(value) {
  return ({ morning: t("shiftMorning"), night: t("shiftNight"), between: t("shiftBetween") })[String(value).toLowerCase()] || value || "—";
}

// Each warehouse is scored on its own hourly target, shared across the pickers active in it
// that hour. The latest hour is usually still running, so it is listed but kept out of the scoring.
// The hourly report's target for each picker: units in one hour.
const PICKER_HOUR_TARGET = 200;
const PICKING_TYPES = [["batch_dynamic", "Batch Dynamic"], ["batch_static", "Batch Static"], ["multi_store_picking", "Multi Store Picking"]];
const PICKING_TYPE_SHORT = { batch_dynamic: "Batch Dynamic", batch_static: "Batch Static", multi_store_picking: "Multi Store" };
// The short codes Minutes Central puts at the end of job numbers, for narrow report columns.
const PICKING_TYPE_CODE = { batch_dynamic: "BD", batch_static: "BS", multi_store_picking: "MSP" };
// The site's card breakdowns use their own names for each picking type.
const PICKING_TYPE_METRIC = { batch_dynamic: "batch_dynamic", batch_static: "batch_static", multi_store_picking: "multi_store" };

// Picking types a set of units came from, largest first, such as "Batch Dynamic + Multi Store".
function typeLabel(types, short = false) {
  if (!types || !types.size) return "—";
  const names = short ? PICKING_TYPE_CODE : PICKING_TYPE_SHORT;
  return [...types.entries()].sort((left, right) => right[1] - left[1]).map(([type]) => names[type] || type).join(short ? "+" : " + ");
}

function addTypes(target, source) {
  source?.forEach((units, type) => target.set(type, (target.get(type) || 0) + units));
  return target;
}

// Rebuilds the sheet's picker and warehouse pivots from the LiveJobs rows, keeping only the chosen
// picking types, so every figure on the page can follow the type filter. Names and shifts still come
// from the sheet, which matches users against the attendance list.
function jobPivots(data) {
  if (!liveJobs) return null;
  const types = pickerFilter.types;
  const rows = liveJobs.rows.filter((row) => !types || types.includes(row.type));
  const nameIndex = data.pickers.headers.findIndex((header) => String(header ?? "").trim() === "الاسم");
  const shiftIndex = data.pickers.headers.findIndex((header) => String(header ?? "").trim() === "الشيفت");
  const people = new Map(data.pickers.records.map((record) => [textAt(record, 1).toLowerCase(), [nameIndex >= 0 ? textAt(record, nameIndex) : "", shiftIndex >= 0 ? textAt(record, shiftIndex) : ""]]));
  const hourList = [...new Set(liveJobs.rows.map((row) => row.hour))].sort((left, right) => left - right);
  const perPicker = new Map();
  const perWarehouse = new Map();
  rows.forEach((row) => {
    const pickerKey = `${row.user}|${row.warehouse}`;
    if (!perPicker.has(pickerKey)) perPicker.set(pickerKey, { user: row.user, warehouse: row.warehouse, units: new Map(), types: new Map() });
    const picker = perPicker.get(pickerKey);
    picker.units.set(row.hour, (picker.units.get(row.hour) || 0) + row.picked);
    if (!picker.types.has(row.hour)) picker.types.set(row.hour, new Map());
    addTypes(picker.types.get(row.hour), new Map([[row.type, row.picked]]));
    if (!perWarehouse.has(row.warehouse)) perWarehouse.set(row.warehouse, { units: new Map(), staff: new Map() });
    const warehouse = perWarehouse.get(row.warehouse);
    warehouse.units.set(row.hour, (warehouse.units.get(row.hour) || 0) + row.picked);
    if (!warehouse.staff.has(row.hour)) warehouse.staff.set(row.hour, new Set());
    warehouse.staff.get(row.hour).add(row.user);
  });
  const hours = hourList.map((hour, position) => ({ hour, index: position + 5 }));
  const pickerRecords = [...perPicker.values()].filter((picker) => [...picker.units.values()].some((units) => units > 0)).map((picker) => {
    const [name, shift] = people.get(picker.user.toLowerCase()) || ["", ""];
    return ["", picker.user, picker.warehouse, name, shift, ...hourList.map((hour) => Math.round(picker.units.get(hour) || 0))];
  });
  const pivot = (pick) => ({ headers: [], hours: hours.map(({ hour }, position) => ({ hour, index: position + 2 })), records: [...perWarehouse.entries()].map(([code, warehouse]) => ["", code, ...hourList.map((hour) => pick(warehouse, hour))]) });
  return {
    pickers: { headers: ["", "العامل", "المخزن", "الاسم", "الشيفت", ...hourList.map(String)], hours, records: pickerRecords },
    warehouseHourly: pivot((warehouse, hour) => Math.round(warehouse.units.get(hour) || 0)),
    warehouseStaff: pivot((warehouse, hour) => warehouse.staff.get(hour)?.size || 0),
    typeHours: new Map([...perPicker.values()].map((picker) => [`${picker.user.split("@")[0]}|${warehouseKey(picker.warehouse)}`, picker.types])),
  };
}

// A warehouse's hourly target belongs to all its picking; with some types chosen, the target is
// scaled to those types' share of the warehouse's work today, from the site's own cards.
function typeShare(code) {
  const types = pickerFilter.types;
  if (!types || !liveData) return 1;
  const workOf = (type) => ["picked", "in_progress", "pending"].reduce((total, stage) => total + liveData.value(`${stage}_${PICKING_TYPE_METRIC[type]}`, code), 0);
  const all = PICKING_TYPES.reduce((total, [type]) => total + workOf(type), 0);
  return all ? types.reduce((total, type) => total + workOf(type), 0) / all : 1;
}

// The day's picking plan is spread over 12 hours, 3 AM to 3 PM; other hours only carry what is still short.
const PLAN_START_HOUR = 3;
const PLAN_END_HOUR = 15;

function pickerProductivity(data, { allHours = false, from = null, to = null } = {}) {
  const reportHour = latestReportHour(data);
  const hourRows = ((allHours ? data.pickingHourly : hourlyView(data.pickingHourly))?.records || []).filter((row) => {
    const hour = hourValue(textAt(row, 1));
    return hour !== null && reportHour !== null && hour <= reportHour && (from === null || hour >= from) && (to === null || hour <= to);
  });
  const hours = hourRows.map((row) => hourValue(textAt(row, 1)));
  const isOpen = (hour) => hours.length > 1 && hour === reportHour;
  const source = jobPivots(data) || { pickers: data.pickers, warehouseHourly: data.warehouseHourly, warehouseStaff: data.warehouseStaff, typeHours: null };
  const pivotValues = (section, key) => {
    const row = section.records.find((record) => warehouseKey(textAt(record, 1)) === key);
    return new Map(section.hours.map(({ hour, index }) => [hour, row ? parseNumber(textAt(row, index)) : 0]));
  };
  // Targets roll forward: an hour's target is the warehouse's base hourly target plus whatever the hour
  // before fell short by, capped at what could still be picked when the hour began (pending without OOS
  // now, plus what has been picked since). The carry runs over the whole day, whatever range is shown.
  const dayHours = (data.pickingHourly?.records || []).map((row) => hourValue(textAt(row, 1))).filter((hour) => hour !== null && reportHour !== null && hour <= reportHour);
  const dayOpen = (hour) => dayHours.length > 1 && hour === reportHour;
  const pickableNow = (code) => {
    if (!liveData) return null;
    if (pickerFilter.types) return pickerFilter.types.reduce((total, type) => total + liveData.value(`pending_${PICKING_TYPE_METRIC[type]}`, code), 0);
    return Math.max(0, liveData.value("pending_qty", code) - liveData.value("oos", code));
  };
  // When a sync ran early in the hour, its snapshot says what was pickable then; otherwise it is
  // estimated as what is pickable now plus everything picked since the hour began.
  const pickableAt = (code, hour) => {
    if (pickerFilter.types) return null;
    const snapshot = liveHistory.filter((item) => item.code === code && item.hour === hour && item.minute <= hour * 60 + 20).sort((left, right) => left.minute - right.minute)[0];
    return snapshot ? Math.max(0, snapshot.pending - snapshot.oos) : null;
  };
  const rollTargets = (code, base, units) => {
    const targets = new Map();
    if (!base) return targets;
    const pickable = pickableNow(code);
    let carry = 0;
    dayHours.forEach((hour) => {
      const pickedSince = dayHours.filter((later) => later >= hour).reduce((total, later) => total + (units.get(later) || 0), 0);
      const estimate = pickable === null ? Infinity : pickable + pickedSince;
      const planned = hour >= PLAN_START_HOUR && hour < PLAN_END_HOUR ? base : 0;
      const hourTarget = Math.min(planned + carry, pickableAt(code, hour) ?? estimate);
      targets.set(hour, hourTarget);
      if (!dayOpen(hour)) carry = Math.max(0, hourTarget - (units.get(hour) || 0));
    });
    return targets;
  };
  // Warehouses without a plan in the sheet (such as cross-dock ones) still show their output, with no target.
  const planned = new Set(data.warehouses.map((warehouse) => warehouseKey(textAt(warehouse, 1))));
  const unplanned = source.warehouseHourly.records.map((record) => textAt(record, 1)).filter((code) => code && !planned.has(warehouseKey(code)));
  const warehouses = [...data.warehouses, ...unplanned.map((code) => [null, code])].map((warehouse) => {
    const key = warehouseKey(textAt(warehouse, 1));
    // The sheet names warehouses "ID01" while the site's figures use "CAIID01".
    const siteCode = liveData?.codes.find((code) => warehouseKey(code) === key) || textAt(warehouse, 1);
    const target = planned.has(key) ? parseNumber(textAt(warehouse, 6)) * typeShare(siteCode) : 0;
    const units = pivotValues(source.warehouseHourly, key);
    const staff = pivotValues(source.warehouseStaff, key);
    const targets = rollTargets(siteCode, target, units);
    const shares = new Map();
    hours.forEach((hour) => {
      if (!isOpen(hour) && staff.get(hour) && targets.get(hour)) shares.set(hour, targets.get(hour) / staff.get(hour));
    });
    return { row: planned.has(key) ? warehouse : null, code: textAt(warehouse, 1), key, target, targets, units, staff, shares };
  });
  const sharesOf = new Map(warehouses.map((warehouse) => [warehouse.key, warehouse.shares]));
  const headerIndex = (label) => source.pickers.headers.findIndex((header) => String(header ?? "").trim() === label);
  const nameIndex = headerIndex("الاسم");
  const shiftIndex = headerIndex("الشيفت");
  const pickers = source.pickers.records.map((row) => {
    const warehouse = warehouseKey(textAt(row, 2));
    const shares = sharesOf.get(warehouse) || new Map();
    const typesByHour = source.typeHours?.get(`${textAt(row, 1).split("@")[0]}|${warehouse}`) || new Map();
    const types = new Map();
    const byHour = new Map(source.pickers.hours.map(({ hour, index }) => [hour, parseNumber(textAt(row, index))]));
    let units = 0;
    let worked = 0;
    let share = 0;
    let openUnits = 0;
    const cells = hours.map((hour) => {
      const picked = byHour.get(hour) || 0;
      if (!picked) return null;
      const cellTypes = typesByHour.get(hour) || new Map();
      addTypes(types, cellTypes);
      if (isOpen(hour)) {
        openUnits += picked;
        return { hour, picked, required: 0, open: true, types: cellTypes };
      }
      const required = shares.get(hour) || 0;
      units += picked;
      worked += 1;
      share += required;
      return { hour, picked, required, open: false, met: picked >= required, types: cellTypes };
    });
    const fullName = nameIndex >= 0 ? textAt(row, nameIndex) : "";
    const shiftKey = (shiftIndex >= 0 ? textAt(row, shiftIndex) : "").toLowerCase();
    return {
      user: textAt(row, 1).split("@")[0], fullName, name: fullName.split(/\s+/).slice(0, 2).join(" "),
      shiftKey, shift: shiftLabel(shiftKey), warehouse, cells, units, worked, share, openUnits, types,
      iph: worked ? units / worked : 0, rate: share > 0 ? units / share : 0, met: share > 0 && units >= share,
    };
  });
  return { reportHour, hourRows, hours, isOpen, closedRows: hourRows.filter((row) => !isOpen(hourValue(textAt(row, 1)))), warehouses, pickers };
}

function buildProductivityReportDocument(data) {
  const { reportHour, hourRows, hours, isOpen, closedRows, warehouses, pickers: allPickers } = pickerProductivity(data);
  const hourText = reportHour === null ? "—" : formatHour(reportHour);
  const now = new Date();
  const issuedAt = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  const heading = t("productivityReportHeading");
  const chip = (label, value, key = false) => `<div class="report-chip${key ? " is-key" : ""}"><small>${escapeHtml(label)}</small><strong>${escapeHtml(value)}</strong></div>`;
  const status = (met) => reportPill(met ? t("metStatus") : t("missStatus"), met ? "good" : "bad");
  const openPill = () => reportPill(t("hourOpen"), "muted");
  const signed = (value) => `${value > 0 ? "+" : value < 0 ? "−" : ""}${formatNumber(Math.abs(value))}`;
  const figure = (value) => (value ? formatNumber(value) : { html: '<span class="report-zero">0</span>' });

  let hoursMet = 0;
  const hourlyTable = hourRows.map((row) => {
    const hour = hourValue(textAt(row, 1));
    const target = parseNumber(textAt(row, 2));
    const done = parseNumber(textAt(row, 3));
    const met = target > 0 && done >= target;
    if (met && !isOpen(hour)) hoursMet += 1;
    return [
      formatHour(hour), reportCell(textAt(row, 2)), reportCell(textAt(row, 3)),
      { html: `<span class="report-delta is-${done >= target ? "up" : "down"}">${signed(done - target)}</span>` },
      reportCell(textAt(row, 4)), reportCell(textAt(row, 5)),
      isOpen(hour) ? openPill() : target > 0 ? status(met) : "—",
    ];
  });

  const warehouseBlocks = warehouses.map(({ row: warehouse, target, units, staff }) => {
    const line = (label, cell) => [label, ...hours.map(cell)];
    const rows = [
      line(t("completed"), (hour) => figure(units.get(hour) || 0)),
      line(t("activeStaff"), (hour) => figure(staff.get(hour) || 0)),
      line(t("actualPerPicker"), (hour) => (staff.get(hour) ? formatNumber((units.get(hour) || 0) / staff.get(hour)) : "—")),
      line(t("requiredPerPicker"), (hour) => (staff.get(hour) && !isOpen(hour) ? formatNumber(target / staff.get(hour)) : "—")),
      line(t("statusCol"), (hour) => (isOpen(hour) ? openPill() : target > 0 ? status((units.get(hour) || 0) >= target) : "—")),
    ];
    const summary = [
      [t("hourlyTarget"), textAt(warehouse, 6)], [t("totalRequired"), textAt(warehouse, 2)], [t("actualCompleted"), textAt(warehouse, 3)],
      [t("remaining"), textAt(warehouse, 4)], [t("completionRate"), textAt(warehouse, 7)],
    ].map(([label, value]) => `<span><small>${escapeHtml(label)}</small><b>${escapeHtml(value || "—")}</b></span>`).join("");
    return `<section class="report-block report-warehouse"><h2>${escapeHtml(textAt(warehouse, 1))}</h2><div class="report-summary">${summary}</div>${reportDataTable({ headers: [t("time"), ...hours.map(formatHour)], rows, className: "report-hours" })}</section>`;
  }).join("");

  // Each hour's cell is coloured by whether the picker covered their share of that hour.
  const hitCell = (cell) => {
    if (!cell) return "";
    if (cell.open) return { html: `<span class="report-hit is-open"><b>${formatNumber(cell.picked)}</b><small>${escapeHtml(t("hourOpenShort"))}</small></span>` };
    return { html: `<span class="report-hit is-${cell.met ? "good" : "bad"}"><b>${formatNumber(cell.picked)}</b><small>${cell.required ? formatNumber(cell.required) : "—"}</small></span>` };
  };
  const pickers = allPickers.filter((picker) => picker.worked > 0)
    .map((picker) => ({ ...picker, cells: picker.cells.map(hitCell) }))
    .sort((left, right) => left.warehouse.localeCompare(right.warehouse) || right.units - left.units);
  const onTarget = pickers.filter((picker) => picker.met).length;
  // A full shift has too many hour columns for "04:00" to fit, so the label drops the minutes.
  const hourLabel = (hour) => (hours.length > 12 ? String(hour).padStart(2, "0") : formatHour(hour));
  const pickerHeaders = [t("warehouseShort"), t("userCol"), t("nameCol"), t("shiftCol"), ...hours.map(hourLabel), t("totalShort"), t("statusCol")];
  const pickerLine = (picker) => [
    picker.warehouse, picker.user, picker.name || "—", picker.shift, ...picker.cells,
    { html: `<span class="report-hit is-${picker.met ? "good" : "bad"}"><b>${formatNumber(picker.units)}</b><small>${picker.share > 0 ? formatNumber(picker.share) : "—"}</small></span>` }, picker.share > 0 ? status(picker.met) : "—",
  ];
  const sum = (index) => closedRows.reduce((total, row) => total + parseNumber(textAt(row, index)), 0);
  const warehouseLine = (row, first) => [first, ...[2, 3, 5, 4].map((index) => reportCell(textAt(row, index))), { html: reportBar(textAt(row, 7), colors.teal) }];

  return `<div class="report-doc report-hourly report-productivity" lang="${locale}" dir="${locale === "en" ? "ltr" : "rtl"}">
    <header class="report-head">
      <img src="assets/noon-minutes-logo.png" alt="noon minutes">
      <div class="report-head-copy"><strong>noon minutes</strong><h1>${escapeHtml(heading)}</h1></div>
      <div class="report-chips">${chip(t("reportDateLabel"), data.date || t("unknownDate"))}${chip(t("reportHourLabel"), hourText, true)}${chip(t("reportIssuedLabel"), issuedAt)}</div>
    </header>
    <section class="report-block"><h2>${escapeHtml(t("reportKpiSection"))}</h2><div class="report-stats">${[
      [t("hourlyTargetShort"), data.main.targetHourly, colors.blue],
      [t("hoursOnTarget"), `${hoursMet} / ${closedRows.length}`, colors.amber],
      [t("ippActualAvg"), sum(4) > 0 ? formatNumber(sum(3) / sum(4)) : "—", colors.green],
      [t("ippRequiredAvg"), sum(4) > 0 ? formatNumber(sum(2) / sum(4)) : "—", colors.violet],
      [t("pickersOnTarget"), `${onTarget} / ${pickers.length}`, colors.teal],
      [t("pickersBelow"), `${pickers.length - onTarget}`, colors.red],
    ].map(([label, value, accent]) => reportStat(label, value, accent)).join("")}</div></section>
    <section class="report-block"><h2>${escapeHtml(t("requiredRemainingSection"))}</h2>${reportDataTable({
      headers: [t("warehouse"), t("totalRequired"), t("actualCompleted"), t("shortages"), t("remaining"), t("completionRate")],
      rows: data.warehouses.map((row) => warehouseLine(row, textAt(row, 1))),
      foot: data.warehouseTotal.length ? warehouseLine(data.warehouseTotal, t("overallTotal")) : null,
    })}</section>
    <section class="report-block"><h2>${escapeHtml(t("hourlyTargetsSection"))}</h2>${reportDataTable({
      headers: [t("time"), t("targetLabel"), t("completed"), t("gapCol"), t("activeStaff"), "IPP", t("statusCol")],
      rows: hourlyTable,
    })}</section>
    <div class="report-section-title">${escapeHtml(t("warehouseBreakdown"))}</div>
    ${warehouseBlocks}
    <section class="report-block report-pickers"><h2>${escapeHtml(t("pickersSection"))}</h2>${pickers.length
      ? `<div class="report-branches report-matrix">${reportDataTable({ headers: pickerHeaders, rows: pickers.map(pickerLine) })}</div>`
      : reportDataTable({ headers: pickerHeaders, rows: [] })}</section>
    <p class="report-footnote">${escapeHtml(t("productivityNote"))}</p>
    <footer class="report-foot"><span>noon minutes · ${escapeHtml(heading)}</span><span>${escapeHtml(t("designCredit"))}</span></footer>
  </div>`;
}

// Remaining work is a snapshot of now, so it ignores the hour range. It comes from the site's own
// cards: the Pending quantity only (in-progress units already have a picker). Total minus picked
// would also count cancelled units, which never get picked. The sheet's plan is the fallback.
function warehouseRemaining(view, keys = null) {
  const inScope = (key) => !keys || keys.includes(key);
  if (liveData) {
    return liveData.codes.filter((code) => liveData.value("total_qty", code) > 0 && inScope(warehouseKey(code))).map((code) => {
      const required = liveData.value("total_qty", code);
      const done = liveData.value("picked_qty", code);
      const oos = liveData.value("oos", code);
      const active = liveData.value("active_pickers", code);
      const remaining = liveData.value("pending_qty", code);
      return { key: warehouseKey(code), code, required, done, remaining, oos, active, perActive: active ? Math.max(0, remaining - oos) / active : 0 };
    });
  }
  return view.warehouses.filter((item) => item.row && inScope(item.key)).map(({ row, key, code, staff }) => {
    const remaining = parseNumber(textAt(row, 4));
    const active = view.reportHour === null ? 0 : staff.get(view.reportHour) || 0;
    return { key, code, required: parseNumber(textAt(row, 2)), done: parseNumber(textAt(row, 3)), remaining, oos: parseNumber(textAt(row, 5)), active, perActive: active ? remaining / active : 0 };
  });
}

// One line per hour, adding up the chosen warehouses (all of them when keys is null) against their hourly targets.
function hourLines(view, keys = null) {
  const scope = view.warehouses.filter((item) => !keys || keys.includes(item.key));
  return view.hours.map((hour) => {
    const byWarehouse = new Map(view.warehouses.map((item) => [item.key, item.units.get(hour) || 0]));
    const target = scope.reduce((total, item) => total + (item.targets?.get(hour) ?? item.target), 0);
    const done = scope.reduce((total, item) => total + (item.units.get(hour) || 0), 0);
    const staff = scope.reduce((total, item) => total + (item.staff.get(hour) || 0), 0);
    return { hour, open: view.isOpen(hour), target, done, staff, ipp: staff ? done / staff : 0, byWarehouse, met: target > 0 && done >= target };
  });
}

// The sheet has one row per picker and warehouse, so a picker who moved between warehouses
// appears twice; across all warehouses those rows are merged into one person.
function mergePickers(pickers) {
  const byUser = new Map();
  pickers.forEach((picker) => {
    const key = picker.user.toLowerCase();
    byUser.set(key, [...(byUser.get(key) || []), picker]);
  });
  return [...byUser.values()].map((group) => {
    if (group.length === 1) return group[0];
    const cells = group[0].cells.map((_, index) => {
      const parts = group.map((picker) => picker.cells[index]).filter(Boolean);
      if (!parts.length) return null;
      const picked = parts.reduce((total, cell) => total + cell.picked, 0);
      const types = parts.reduce((total, cell) => addTypes(total, cell.types), new Map());
      if (parts.some((cell) => cell.open)) return { hour: parts[0].hour, picked, required: 0, open: true, types };
      const required = parts.reduce((total, cell) => total + cell.required, 0);
      return { hour: parts[0].hour, picked, required, open: false, met: picked >= required, types };
    });
    const closed = cells.filter((cell) => cell && !cell.open);
    const units = closed.reduce((total, cell) => total + cell.picked, 0);
    const share = closed.reduce((total, cell) => total + cell.required, 0);
    const named = group.find((picker) => picker.fullName) || group[0];
    return {
      ...named, warehouse: group.map((picker) => picker.warehouse).join(" / "), warehouses: group.map((picker) => picker.warehouse), cells, units, share,
      types: group.reduce((total, picker) => addTypes(total, picker.types), new Map()),
      worked: closed.length, openUnits: group.reduce((total, picker) => total + picker.openUnits, 0),
      iph: closed.length ? units / closed.length : 0, rate: share > 0 ? units / share : 0, met: share > 0 && units >= share,
    };
  });
}

function pickerScope(view, { keys = null, shift = "all" } = {}) {
  const pickers = view.pickers.filter((picker) => (picker.worked > 0 || picker.openUnits > 0)
    && (!keys || keys.includes(picker.warehouse))
    && (shift === "all" || picker.shiftKey === shift));
  return keys && keys.length === 1 ? pickers : mergePickers(pickers);
}

// The hour the hourly report covers: the latest finished hour up to the page's "to" hour.
function reportHourChoice(view) {
  const closed = view.hours.filter((hour) => !view.isOpen(hour));
  const capped = closed.filter((hour) => pickerFilter.to === null || hour <= pickerFilter.to);
  return capped[capped.length - 1] ?? closed[closed.length - 1] ?? view.hours[view.hours.length - 1] ?? null;
}

// Yesterday's plan picked in one hour of today, per picker: units, zones and types, for the page's warehouses and types.
function carriedInHour(hour, keys) {
  const people = new Map();
  carryRows.filter((row) => row.kind === "picked" && row.hour === hour && (!keys || keys.includes(row.key)) && (!pickerFilter.types || pickerFilter.types.includes(row.type))).forEach((row) => {
    const person = people.get(row.user) || { user: row.user, units: 0, zones: new Map(), types: new Map(), keys: new Set() };
    const short = row.zone.replace(/^STOCK-S-/i, "");
    const zone = short.startsWith(`${row.key}-`) ? short.slice(row.key.length + 1) : short;
    person.units += row.qty;
    person.zones.set(zone, (person.zones.get(zone) || 0) + row.qty);
    person.types.set(row.type, (person.types.get(row.type) || 0) + row.qty);
    person.keys.add(row.key);
    people.set(row.user, person);
  });
  return people;
}

// The latest hour with picks, and the site update it runs to ("16:07"); `over` once that update is past the hour.
function currentHourSpan(view) {
  const hour = view.hours[view.hours.length - 1] ?? null;
  const stamp = String(dashboardData?.siteUpdatedAt || liveData?.updated || "").match(/(\d{1,2}):(\d{2})(?!.*\d:\d)/);
  const minute = stamp ? Number(stamp[1]) * 60 + Number(stamp[2]) : null;
  const over = hour !== null && minute !== null && minute >= (hour + 1) * 60;
  return { hour, over, until: over || !stamp ? null : `${stamp[1].padStart(2, "0")}:${stamp[2]}` };
}

// One hour in full: what was picked against target, each warehouse, who worked and who fell short.
// With `current` it covers the hour in progress, from its start to the last site update.
function buildHourReportDocument(data, { current = false } = {}) {
  const view = pickerProductivity(data, { allHours: true });
  const span = currentHourSpan(view);
  const hour = current ? span.hour : reportHourChoice(view);
  const index = view.hours.indexOf(hour);
  const keys = selectedKeys();
  const now = new Date();
  const issuedAt = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  const heading = t("rptPickHourHeading");
  const chip = (label, value, key = false) => `<div class="report-chip${key ? " is-key" : ""}"><small>${escapeHtml(label)}</small><strong>${escapeHtml(value)}</strong></div>`;
  const status = (met) => reportPill(met ? t("metStatus") : t("missStatus"), met ? "good" : "bad");
  const signed = (value) => `${value > 0 ? "+" : value < 0 ? "−" : ""}${formatNumber(Math.abs(value))}`;
  const delta = (value) => ({ html: `<span class="report-delta is-${value >= 0 ? "up" : "down"}">${signed(value)}</span>` });
  const figure = (value) => (value ? formatNumber(value) : { html: '<span class="report-zero">0</span>' });
  const percent = (part, whole) => (whole ? `${Math.round((part / whole) * 100)}%` : "—");
  const sum = (items, pick) => items.reduce((total, item) => total + pick(item), 0);
  const nextHour = hour === null ? null : (hour + 1) % 24;

  const lines = hourLines(view, keys);
  const line = lines[index] || { done: 0, target: 0, staff: 0, open: false };
  const previous = index > 0 ? lines[index - 1] : null;
  const running = hour === span.hour && !span.over && (current || view.isOpen(hour));
  // While the hour runs, a target already reached shows as met; the rest are still in progress, not missed.
  const hourStatus = (met) => (running && !met ? reportPill(t("hourOpen"), "muted") : status(met));
  const pickers = pickerScope(view, { keys });
  const cellAt = (picker) => (index >= 0 ? picker.cells[index] : null);
  // Fewest units first across every shift and picking type, so the pickers who need a word are at the top.
  // Every picker in this report is held to the same fixed hourly target.
  const metHour = (units) => units >= PICKER_HOUR_TARGET;
  // Work left from yesterday's plan counts toward the picker's hour as well, and carries its own mark.
  const carried = carriedInHour(hour, keys);
  const userOf = (picker) => picker.user.toLowerCase().split("@")[0];
  const carriedBy = (picker) => Math.round(carried.get(userOf(picker))?.units || 0);
  const pickedToday = pickers.filter((picker) => cellAt(picker)?.picked > 0);
  const known = new Set(pickedToday.map(userOf));
  const onlyCarried = [...carried.values()].filter((person) => Math.round(person.units) > 0 && !known.has(person.user)).map((person) => {
    const picker = pickers.find((item) => userOf(item) === person.user) || { user: person.user, name: staffNames.get(staffKey(person.user)) || "", shift: shiftLabel(staffShifts.get(staffKey(person.user))) };
    return { ...picker, warehouse: [...person.keys].join(" / "), hourCell: { picked: 0, types: new Map(), open: running } };
  });
  const hourCell = (picker) => picker.hourCell || cellAt(picker);
  const hourTotal = (picker) => hourCell(picker).picked + carriedBy(picker);
  const worked = [...pickedToday, ...onlyCarried].sort((left, right) => hourTotal(left) - hourTotal(right));
  const stopped = previous ? pickers.filter((picker) => picker.cells[index - 1]?.picked > 0 && !(cellAt(picker)?.picked > 0) && !carriedBy(picker)) : [];
  const workers = pickedToday.length;
  const carriedUnits = Math.round(sum([...carried.values()], (person) => person.units));

  const statItems = [
    [t("rptHourDone"), formatNumber(line.done), colors.green],
    [t("rptHourTarget"), line.target ? formatNumber(line.target) : "—", colors.blue],
    [t("rptHourGap"), line.target ? signed(line.done - line.target) : "—", line.done >= line.target ? colors.teal : colors.red],
    [t("pkRate"), line.target ? percent(line.done, line.target) : "—", line.done >= line.target ? colors.teal : colors.red],
    [t("rptHourWorkers"), formatNumber(worked.length), colors.violet],
    [t("rptHourPerPicker"), worked.length ? formatNumber((line.done + carriedUnits) / worked.length) : "—", colors.amber],
    [t("rptHourMet"), `${worked.filter((picker) => metHour(hourTotal(picker))).length} / ${worked.length}`, colors.green],
    [t("rptVsPrevious"), previous && !running ? `${signed(line.done - previous.done)}` : "—", !running && previous && line.done < previous.done ? colors.red : colors.green],
  ];

  const remainingOf = new Map(warehouseRemaining(view, keys).map((item) => [item.key, item]));
  const warehouses = view.warehouses.filter((item) => (!keys || keys.includes(item.key)) && (item.units.get(hour) || item.target || remainingOf.has(item.key)));
  const warehouseLine = (label, done, target, staff, remaining) => [
    label, { html: `<b>${formatNumber(done)}</b>` }, target ? formatNumber(target) : "—", target ? delta(done - target) : "—",
    figure(staff), staff ? formatNumber(done / staff) : "—", staff && target ? formatNumber(target / staff) : "—",
    target ? hourStatus(done >= target) : running ? reportPill(t("hourOpen"), "muted") : "—", remaining === null ? "—" : formatNumber(remaining),
  ];
  const warehouseRows = warehouses.map((item) => warehouseLine(item.key, item.units.get(hour) || 0, item.targets?.get(hour) ?? item.target, item.staff.get(hour) || 0, remainingOf.get(item.key)?.remaining ?? null));
  const warehouseTable = reportDataTable({
    headers: [t("warehouse"), t("rptPicked"), t("targetLabel"), t("gapCol"), t("rptHourWorkers"), t("rptHourPerPicker"), t("rptRequiredEach"), t("statusCol"), t("rptRemainingNow")],
    rows: warehouseRows,
    // "Required per picker" only means something inside one warehouse, so the total leaves it out.
    foot: warehouses.length > 1 ? warehouseLine(t("overallTotal"), line.done, line.target, workers, sum([...remainingOf.values()], (item) => item.remaining)).map((cell, position) => (position === 6 ? "—" : cell)) : null,
  });

  // Each picking type's part of the hour, from the pickers who worked it.
  const byType = new Map();
  pickedToday.forEach((picker) => cellAt(picker).types?.forEach((units, type) => {
    const entry = byType.get(type) || { units: 0, pickers: 0 };
    entry.units += units;
    entry.pickers += 1;
    byType.set(type, entry);
  }));
  const typeTable = byType.size
    ? reportDataTable({
      headers: [t("pkTypeCol"), t("rptPicked"), t("rptHourWorkers"), t("rptHourPerPicker"), t("rptShare")],
      rows: [...byType.entries()].sort((left, right) => right[1].units - left[1].units).map(([type, entry]) => [PICKING_TYPE_SHORT[type] || type, { html: `<b>${formatNumber(entry.units)}</b>` }, formatNumber(entry.pickers), formatNumber(entry.units / entry.pickers), percent(entry.units, line.done)]),
    })
    : "";

  const person = (picker) => ({ html: `<span class="report-person"><b>${escapeHtml(picker.name || picker.user)}</b><small>${escapeHtml(picker.user)}</small></span>` });
  // The warehouse with the zones under it; three at most, so a picker who moved a lot keeps the row short.
  const placeAt = (picker, at) => {
    const old = at === hour ? [...(carried.get(userOf(picker))?.zones || new Map()).entries()].filter(([, units]) => Math.round(units) > 0).sort((left, right) => right[1] - left[1]).map(([zone]) => `${CARRY_MARK} ${zone}`) : [];
    const zones = [...(picker.hourCell ? [] : pickerZonesAt(picker, at, keys)), ...old];
    if (!zones.length) return picker.warehouse;
    const shown = `${zones.slice(0, 3).join(" · ")}${zones.length > 3 ? ` +${zones.length - 3}` : ""}`;
    return { html: `<span class="report-person"><b>${escapeHtml(picker.warehouse)}</b><small dir="ltr">${escapeHtml(shown)}</small></span>` };
  };
  // What is still waiting in each picking type, from the site's Pending card for the chosen warehouses.
  const chosenCodes = keys ? (liveData?.codes || []).filter((code) => keys.includes(warehouseKey(code))) : null;
  const siteValue = (metric) => (chosenCodes ? chosenCodes.reduce((total, code) => total + liveData.value(metric, code), 0) : liveData.value(metric, "ALL"));
  const pendingAll = liveData ? siteValue("pending_qty") : 0;
  const pendingTable = liveData
    ? reportDataTable({
      headers: [t("pkTypeCol"), "Pending", t("rptOfPending")],
      rows: PICKING_TYPES.map(([type]) => {
        const pending = siteValue(`pending_${PICKING_TYPE_METRIC[type]}`);
        return [PICKING_TYPE_SHORT[type], { html: `<b>${formatNumber(pending)}</b>` }, percent(pending, pendingAll)];
      }),
      foot: [t("overallTotal"), formatNumber(pendingAll), pendingAll ? "100%" : "—"],
    })
    : "";

  // OOS through the day from the sync snapshots: the last one taken in each hour, set against the one before.
  // The snapshot just after the hour ends is the one that describes it, so that row is highlighted.
  const snapshotTimes = new Map();
  liveHistory.filter((item) => (chosenCodes ? chosenCodes.includes(item.code) : item.code === "ALL")).forEach((item) => {
    if (!snapshotTimes.has(item.minute)) snapshotTimes.set(item.minute, { time: item.time, hour: item.hour, oos: 0, pending: 0 });
    const entry = snapshotTimes.get(item.minute);
    entry.oos += item.oos;
    entry.pending += item.pending;
  });
  const lastPerHour = new Map();
  [...snapshotTimes.entries()].sort((left, right) => left[0] - right[0]).forEach(([, entry]) => lastPerHour.set(entry.hour, entry));
  const oosRows = [...lastPerHour.values()];
  const oosChange = (value) => ({ html: `<span class="report-delta is-${value > 0 ? "down" : "up"}">${signed(value)}</span>` });
  const oosCurrent = oosRows.findIndex((entry) => entry.hour === nextHour);
  const oosTable = oosRows.length
    ? reportDataTable({
      headers: [t("rptSnapshotAt"), "OOS", t("rptOosChange"), "Pending"],
      rows: oosRows.map((entry, position) => [entry.time, { html: `<b>${formatNumber(entry.oos)}</b>` }, position ? oosChange(entry.oos - oosRows[position - 1].oos) : "—", formatNumber(entry.pending)]),
      current: oosCurrent >= 0 ? oosCurrent : oosRows.findIndex((entry) => entry.hour === hour),
    })
    : `<p class="report-footnote">${escapeHtml(t("rptOosEmpty"))}</p>`;

  const pickerLine = (picker, position) => {
    const cell = hourCell(picker);
    const total = hourTotal(picker);
    const old = carriedBy(picker);
    const types = addTypes(addTypes(new Map(), cell.types), old ? carried.get(userOf(picker)).types : null);
    const tenure = pickerTenure(picker, data.date);
    return [String(position + 1), person(picker), tenure ? { html: `<bdi dir="ltr">${escapeHtml(tenure.date)}</bdi>` } : "—", tenure ? formatNumber(tenure.days) : "—",
      placeAt(picker, hour), picker.shift || "—", typeLabel(types), { html: `<span class="report-person"><b>${formatNumber(total)}</b>${old ? `<small class="report-carry">${CARRY_MARK} ${formatNumber(old)}</small>` : ""}</span>` },
      formatNumber(PICKER_HOUR_TARGET), percent(total, PICKER_HOUR_TARGET),
      hourStatus(metHour(total))];
  };
  const workedTable = reportDataTable({
    headers: ["#", t("nameCol"), t("rptHiredCol"), t("rptTenureCol"), t("rptWarehouseZone"), t("shiftCol"), t("pkTypeCol"), t("rptPicked"), t("pkRequired"), t("pkRate"), t("statusCol")],
    rows: worked.map(pickerLine),
    className: "report-workers",
  });
  const stoppedBlock = stopped.length
    ? `<section class="report-block"><h2>${escapeHtml(t("rptStopped"))}</h2>${reportDataTable({
      headers: ["#", t("nameCol"), t("userCol"), t("rptWarehouseZone"), `${t("rptPicked")} ${formatHour(previous.hour)}`],
      rows: stopped.map((picker, position) => [String(position + 1), picker.name || picker.user, picker.user, placeAt(picker, previous.hour), formatNumber(picker.cells[index - 1].picked)]),
    })}</section>`
    : "";

  // The hour split by plan day, per warehouse, with what is still left of yesterday's.
  const carryIn = (kind, key, at = null) => sum(carryRows.filter((row) => row.kind === kind && row.key === key && (at === null || row.hour === at) && (!pickerFilter.types || kind === "oos" || pickerFilter.types.includes(row.type))), (row) => row.qty);
  const splitLine = (label, today, old, oldDay, left) => [label, formatNumber(today), { html: `<b class="report-carry">${formatNumber(old)}</b>` }, { html: `<b>${formatNumber(today + old)}</b>` }, formatNumber(oldDay), formatNumber(left)];
  const splitKeys = [...new Set([...view.warehouses.map((item) => item.key), ...carryRows.map((row) => row.key)])].filter((key) => key && (!keys || keys.includes(key)));
  const splitData = splitKeys.map((key) => [key, view.warehouses.find((item) => item.key === key)?.units.get(hour) || 0, Math.round(carryIn("picked", key, hour)), Math.round(carryIn("picked", key)), Math.round(carryIn("left", key))]).filter((row) => row.slice(1).some((value) => value > 0));
  const splitTotal = (position) => sum(splitData, (row) => row[position]);
  const splitTable = carryRows.length
    ? reportDataTable({
      headers: [t("warehouse"), t("rptTodayWork"), `${CARRY_MARK} ${t("rptOldWork")}`, t("rptBothWork"), `${CARRY_MARK} ${t("rptOldDay")}`, `${CARRY_MARK} ${t("rptOldLeft")}`],
      rows: splitData.map((row) => splitLine(...row)),
      foot: splitData.length > 1 ? splitLine(t("overallTotal"), line.done, carriedUnits, splitTotal(3), splitTotal(4)) : null,
    })
    : `<p class="report-footnote">${escapeHtml(t("rptOldMissing"))}</p>`;
  const openLine = lines.find((item) => item.open && item.hour !== hour);
  const runningNote = openLine ? `<p class="report-footnote">${escapeHtml(`${t("rptRunningNote")} ${formatHour(openLine.hour)}: ${formatNumber(openLine.done)}`)}</p>` : "";
  const hourText = hour === null ? "—" : `${formatHour(hour)} – ${running && span.until ? span.until : formatHour(nextHour)}`;
  const banner = `<div class="report-hour-banner"><div><small>${escapeHtml(t("rptHourBanner"))}</small><strong>${escapeHtml(hourText)}</strong></div><span>${escapeHtml(t(running ? "rptHourRunning" : "rptHourClosed"))} · <bdi dir="ltr">${escapeHtml(data.date || "")}</bdi></span></div>`;
  const chips = `${chip(t("reportHourLabel"), hourText, true)}${chip(t("rptWarehouse"), selectionLabel())}${chip(t("pkTypeCol"), typesLabel())}${chip(t("reportIssuedLabel"), issuedAt)}${chip(t("pkSiteUpdate"), data.siteUpdatedAt || "—")}`;

  return `<div class="report-doc report-hourly report-productivity" lang="${locale}" dir="${locale === "en" ? "ltr" : "rtl"}">
    <header class="report-head">
      <img src="assets/noon-minutes-logo.png" alt="noon minutes">
      <div class="report-head-copy"><strong>noon minutes</strong><h1>${escapeHtml(heading)}</h1></div>
      <div class="report-chips">${chips}</div>
    </header>
    ${banner}
    <section class="report-block"><h2>${escapeHtml(t("reportKpiSection"))}</h2><div class="report-stats report-stats-4">${statItems.map(([label, value, accent]) => reportStat(label, value, accent)).join("")}</div></section>
    <section class="report-block"><h2>${escapeHtml(t("rptBothTitle"))}</h2>${splitTable}</section>
    <section class="report-block"><h2>${escapeHtml(t("rptHourWarehouses"))}</h2>${warehouseTable}</section>
    ${typeTable ? `<section class="report-block"><h2>${escapeHtml(t("rptByType"))}</h2>${typeTable}</section>` : ""}
    ${pendingTable ? `<section class="report-block"><h2>${escapeHtml(t("rptPendingByType"))}</h2>${pendingTable}</section>` : ""}
    <section class="report-block"><h2>${escapeHtml(t("rptOosByHour"))}</h2>${oosTable}</section>
    ${stoppedBlock}
    <section class="report-block"><h2>${escapeHtml(`${t("rptHourPickers")} (${worked.length})`)}</h2>${workedTable}</section>
    ${runningNote}
    ${footnoteLines(t("rptNote"))}
    ${carryRows.length ? footnoteLines(t("rptOldNote")) : ""}
    ${footnoteLines(t("rptPickerTargetNote").replace("{target}", formatNumber(PICKER_HOUR_TARGET)))}
    <footer class="report-foot"><span>noon minutes · ${escapeHtml(heading)} · ${escapeHtml(hourText)}</span><span>${escapeHtml(t("designCredit"))}</span></footer>
  </div>`;
}

// People only: each picker's units in every hour of the page's range, and the team's total per hour.
// Work left from yesterday's plan counts, as it does in the hourly report.
function buildTeamReportDocument(data) {
  const view = pickerProductivity(data, { allHours: true });
  const span = currentHourSpan(view);
  const keys = selectedKeys();
  const inRange = (hour) => (pickerFilter.from === null || hour >= pickerFilter.from) && (pickerFilter.to === null || hour <= pickerFilter.to);
  const isOpen = (hour) => hour === span.hour && !span.over;
  const userOf = (picker) => picker.user.toLowerCase().split("@")[0];
  const sum = (items, pick) => items.reduce((total, item) => total + pick(item), 0);

  const people = new Map();
  pickerScope(view, { keys }).forEach((picker) => {
    const units = new Map();
    picker.cells.forEach((cell, index) => { if (cell?.picked) units.set(view.hours[index], cell.picked); });
    people.set(userOf(picker), { user: picker.user, name: picker.name, shiftKey: picker.shiftKey, places: new Set(picker.warehouses || [picker.warehouse]), units });
  });
  let hasOld = false;
  [...new Set(carryRows.filter((row) => row.kind === "picked").map((row) => row.hour))].filter((hour) => hour !== null && inRange(hour)).forEach((hour) => {
    carriedInHour(hour, keys).forEach((old) => {
      // Kept unrounded, so the team's totals agree with the hourly report.
      const units = old.units;
      if (!Math.round(units)) return;
      const person = people.get(old.user) || { user: old.user, name: staffNames.get(staffKey(old.user)) || "", shiftKey: String(staffShifts.get(staffKey(old.user)) || "").toLowerCase(), places: new Set(), units: new Map() };
      old.keys.forEach((key) => person.places.add(key));
      person.units.set(hour, (person.units.get(hour) || 0) + units);
      people.set(old.user, person);
      hasOld = true;
    });
  });

  const team = [...people.values()].filter((person) => pickerFilter.shift === "all" || person.shiftKey === pickerFilter.shift).map((person) => {
    const worked = [...person.units].filter(([hour]) => inRange(hour));
    const closed = worked.filter(([hour]) => !isOpen(hour));
    return { ...person, units: new Map(worked), total: sum(worked, ([, units]) => units), average: closed.length ? sum(closed, ([, units]) => units) / closed.length : null };
  }).filter((person) => person.total > 0)
    .sort((left, right) => (left.average ?? Infinity) - (right.average ?? Infinity) || left.total - right.total);
  const hours = [...new Set(team.flatMap((person) => [...person.units.keys()]))].sort((left, right) => left - right);

  const hit = (units, hour) => ({ html: `<span class="report-hit is-${units >= PICKER_HOUR_TARGET ? "good" : isOpen(hour) ? "open" : "bad"}"><b>${formatNumber(units)}</b></span>` });
  const teamAt = hours.map((hour) => {
    const units = team.map((person) => person.units.get(hour) || 0).filter(Boolean);
    return { hour, total: sum(units, (value) => value), pickers: units.length, met: units.filter((value) => value >= PICKER_HOUR_TARGET).length };
  });
  const closedAt = teamAt.filter((line) => !isOpen(line.hour));
  const closedShifts = sum(closedAt, (line) => line.pickers);
  const teamAverage = closedShifts ? formatNumber(sum(closedAt, (line) => line.total) / closedShifts) : "—";
  const grandTotal = formatNumber(sum(teamAt, (line) => line.total));
  const hourName = (hour) => `${formatHour(hour)} – ${isOpen(hour) && span.until ? span.until : formatHour((hour + 1) % 24)}`;
  const teamTable = reportDataTable({
    headers: [t("time"), t("rptHourWorkers"), t("rptPicked"), t("rptHourPerPicker"), t("rptHourMet")],
    rows: teamAt.map((line) => [hourName(line.hour), formatNumber(line.pickers), { html: `<b>${formatNumber(line.total)}</b>` }, hit(line.total / line.pickers, line.hour), `${line.met} / ${line.pickers}`]),
    foot: [t("rptTeamTotal"), formatNumber(team.length), grandTotal, teamAverage, `${sum(teamAt, (line) => line.met)} / ${sum(teamAt, (line) => line.pickers)}`],
    current: teamAt.findIndex((line) => isOpen(line.hour)),
  });
  // Many hour columns leave no room for "04:00", so the label drops the minutes.
  const hourLabel = (hour) => (hours.length > 10 ? String(hour).padStart(2, "0") : formatHour(hour));
  const peopleTable = reportDataTable({
    headers: ["#", t("nameCol"), t("warehouseShort"), t("shiftCol"), ...hours.map(hourLabel), t("totalShort"), t("rptTeamAvg")],
    rows: team.map((person, position) => [
      String(position + 1), { html: `<span class="report-person"><b>${escapeHtml(person.name || person.user)}</b><small>${escapeHtml(person.user)}</small></span>` },
      { html: [...person.places].sort().map((place) => escapeHtml(place)).join("<br>") }, shiftLabel(person.shiftKey),
      ...hours.map((hour) => (person.units.has(hour) ? hit(person.units.get(hour), hour) : "")),
      { html: `<b>${formatNumber(person.total)}</b>` }, person.average === null ? "—" : hit(person.average, null),
    ]),
    foot: ["", t("rptTeamTotal"), "", "", ...teamAt.map((line) => formatNumber(line.total)), grandTotal, teamAverage],
    className: "report-team",
  });

  const now = new Date();
  const issuedAt = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  const heading = t("rptTeamHeading");
  const last = hours[hours.length - 1];
  const period = hours.length ? `${formatHour(hours[0])} – ${isOpen(last) && span.until ? span.until : formatHour((last + 1) % 24)}` : "—";
  const chip = (label, value, key = false) => `<div class="report-chip${key ? " is-key" : ""}"><small>${escapeHtml(label)}</small><strong>${escapeHtml(value)}</strong></div>`;
  const chips = `${chip(t("reportDateLabel"), data.date || t("unknownDate"))}${chip(t("rptPeriod"), period, true)}${chip(t("rptWarehouse"), selectionLabel())}${chip(t("rptShift"), pickerFilter.shift === "all" ? t("pkAllShifts") : shiftLabel(pickerFilter.shift))}${chip(t("pkTypeCol"), typesLabel())}${chip(t("reportIssuedLabel"), issuedAt)}`;
  return `<div class="report-doc report-hourly report-productivity" lang="${locale}" dir="${locale === "en" ? "ltr" : "rtl"}">
    <header class="report-head">
      <img src="assets/noon-minutes-logo.png" alt="noon minutes">
      <div class="report-head-copy"><strong>noon minutes</strong><h1>${escapeHtml(heading)}</h1></div>
      <div class="report-chips">${chips}</div>
    </header>
    <section class="report-block"><h2>${escapeHtml(t("rptTeamByHour"))}</h2>${teamTable}</section>
    <section class="report-block"><h2>${escapeHtml(`${t("rptTeamPeople")} (${team.length})`)}</h2>${peopleTable}</section>
    ${footnoteLines(t("rptTeamNote").replace("{target}", formatNumber(PICKER_HOUR_TARGET)))}
    ${hasOld ? footnoteLines(t("rptTeamOldNote")) : ""}
    <footer class="report-foot"><span>noon minutes · ${escapeHtml(heading)}</span><span>${escapeHtml(t("designCredit"))}</span></footer>
  </div>`;
}

// Incident reports: "hour" lists every report in the last finished hour; "day" sums the page's hour range.
function buildIncidentReportDocument(data, mode) {
  const hourMode = mode === "hour";
  const view = pickerProductivity(data, { allHours: true });
  const hour = hourMode ? reportHourChoice(view) : null;
  const items = incidentsInScope(hourMode ? { hour } : {});
  const names = pickerNames(data);
  const total = incidentTotals(items);
  const previous = hourMode && hour !== null ? incidentTotals(incidentsInScope({ hour: hour - 1 })) : null;
  const now = new Date();
  const issuedAt = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  const heading = t(hourMode ? "icHourHeading" : "icDayHeading");
  const chip = (label, value, key = false) => `<div class="report-chip${key ? " is-key" : ""}"><small>${escapeHtml(label)}</small><strong>${escapeHtml(value)}</strong></div>`;
  const signed = (value) => `${value > 0 ? "+" : value < 0 ? "−" : ""}${formatNumber(Math.abs(value))}`;
  const figure = (value) => (value ? formatNumber(value) : { html: '<span class="report-zero">0</span>' });
  const stacked = (main, sub) => ({ html: `<span class="report-person"><b class="report-break">${escapeHtml(main)}</b><small class="report-break">${escapeHtml(sub)}</small></span>` });
  const rangeHours = view.hours.filter((item) => (pickerFilter.from === null || item >= pickerFilter.from) && (pickerFilter.to === null || item <= pickerFilter.to));
  const period = hourMode
    ? (hour === null ? "—" : `${formatHour(hour)} – ${formatHour((hour + 1) % 24)}`)
    : (rangeHours.length ? `${formatHour(rangeHours[0])} – ${formatHour(rangeHours[rangeHours.length - 1])}` : "—");

  const statItems = [
    [t("icReports"), formatNumber(total.reports), colors.amber],
    [t("icUnits"), formatNumber(total.units), colors.red],
    ...INCIDENT_REASONS.map((reason, index) => [reasonLabel(reason), formatNumber(total.reasons.get(reason) || 0), [colors.violet, colors.red, colors.amber][index]]),
    [t("icPickers"), formatNumber(new Set(items.map((item) => item.user)).size), colors.blue],
    [t("icLocations"), formatNumber(new Set(items.map((item) => `${item.key}|${item.location}`)).size), colors.teal],
    hourMode ? [t("rptVsPrevious"), previous ? signed(total.units - previous.units) : "—", previous && total.units > previous.units ? colors.red : colors.green] : [t("icSkus"), formatNumber(new Set(items.map((item) => item.sku)).size), colors.green],
  ];

  const reasonHeads = INCIDENT_REASONS.map(reasonLabel);
  const groupLine = (label, group) => [label, formatNumber(group.reports), { html: `<b>${formatNumber(group.units)}</b>` }, ...INCIDENT_REASONS.map((reason) => figure(group.reasons.get(reason) || 0))];
  const groupTable = (firstHeader, groups, labelOf) => reportDataTable({
    headers: [firstHeader, t("icReports"), t("icUnits"), ...reasonHeads],
    rows: groups.map((group) => groupLine(labelOf(group), group)),
    foot: groups.length > 1 ? groupLine(t("overallTotal"), total) : null,
  });
  const block = (title, content) => `<section class="report-block"><h2>${escapeHtml(title)}</h2>${content}</section>`;
  const byWarehouse = incidentGroups(items, (item) => item.key).sort((left, right) => right.units - left.units);
  const byType = incidentGroups(items, (item) => item.type).sort((left, right) => right.units - left.units);
  const nameOf = (user) => names.get(user.toLowerCase()) || user.split("@")[0];
  const topTable = (keyOf, headers, line, limit = 15) => reportDataTable({
    headers: ["#", ...headers, t("icReports"), t("icUnits"), t("icMainReason")],
    rows: incidentGroups(items, keyOf).sort((left, right) => right.units - left.units || right.reports - left.reports).slice(0, limit)
      .map((group, position) => [String(position + 1), ...line(group), formatNumber(group.reports), { html: `<b>${formatNumber(group.units)}</b>` }, topReason(group)]),
  });

  let details;
  if (hourMode) {
    const list = items.slice().sort((left, right) => left.key.localeCompare(right.key) || left.location.localeCompare(right.location) || left.time.localeCompare(right.time));
    details = block(`${t("icAllList")} (${formatNumber(list.length)})`, reportDataTable({
      // The picking type is left to the table above so the list keeps to the page width.
      headers: ["#", t("icTime"), t("warehouseShort"), t("icLocation"), "SKU", t("icReason"), t("icQty"), t("pkPicker")],
      rows: list.map((item, position) => [String(position + 1), item.time, item.key, stacked(item.location, item.zone), stacked(item.sku, item.barcode), REASON_SHORT[item.reason] || item.reason, { html: `<b>${formatNumber(item.qty)}</b>` }, stacked(nameOf(item.user), item.user.split("@")[0])]),
    }));
  } else {
    details = [
      block(t("icByHour"), groupTable(t("time"), incidentGroups(items, (item) => item.hour).sort((left, right) => left.key - right.key), (group) => formatHour(group.key))),
      block(t("icTopLocations"), topTable((item) => `${item.key}|${item.location}`, [t("icLocation"), t("warehouseShort")], (group) => [stacked(group.items[0].location, group.items[0].zone), group.items[0].key])),
      block(t("icTopSkus"), topTable((item) => item.sku, ["SKU", t("icLocations")], (group) => [stacked(group.key, group.items[0].barcode), formatNumber(new Set(group.items.map((item) => item.location)).size)])),
      block(t("icTopPickers"), topTable((item) => item.user.toLowerCase(), [t("pkPicker"), t("warehouseShort")], (group) => [stacked(nameOf(group.items[0].user), group.items[0].user.split("@")[0]), [...new Set(group.items.map((item) => item.key))].join(" / ")])),
    ].join("");
  }

  const chips = `${chip(hourMode ? t("reportHourLabel") : t("rptPeriod"), period, true)}${chip(t("rptWarehouse"), selectionLabel())}${chip(t("pkTypeCol"), typesLabel())}${chip(t("reportIssuedLabel"), issuedAt)}${chip(t("pkSiteUpdate"), data.siteUpdatedAt || "—")}`;
  const banner = `<div class="report-hour-banner"><div><small>${escapeHtml(t(hourMode ? "icHourBanner" : "icDayBanner"))}</small><strong>${escapeHtml(period)}</strong></div><span><bdi dir="ltr">${escapeHtml(data.date || "")}</bdi></span></div>`;
  return `<div class="report-doc report-hourly report-productivity" lang="${locale}" dir="${locale === "en" ? "ltr" : "rtl"}">
    <header class="report-head">
      <img src="assets/noon-minutes-logo.png" alt="noon minutes">
      <div class="report-head-copy"><strong>noon minutes</strong><h1>${escapeHtml(heading)}</h1></div>
      <div class="report-chips">${chips}</div>
    </header>
    ${banner}
    <section class="report-block"><h2>${escapeHtml(t("reportKpiSection"))}</h2><div class="report-stats report-stats-4">${statItems.map(([label, value, accent]) => reportStat(label, value, accent)).join("")}</div></section>
    ${items.length ? `${block(t("icByWarehouse"), groupTable(t("warehouse"), byWarehouse, (group) => group.key))}${block(t("icByType"), groupTable(t("pkTypeCol"), byType, (group) => PICKING_TYPE_SHORT[group.key] || group.key))}${details}` : `<p class="report-footnote">${escapeHtml(t("icNone"))}</p>`}
    ${hourMode ? "" : `<p class="report-footnote">${escapeHtml(t("icExcelNote"))}</p>`}
    <footer class="report-foot"><span>noon minutes · ${escapeHtml(heading)} · ${escapeHtml(period)}</span><span>${escapeHtml(t("designCredit"))}</span></footer>
  </div>`;
}

// The end-of-shift report follows the picker page's hour range, warehouses and shift.
function buildShiftReportDocument(data) {
  const view = pickerProductivity(data, { allHours: true, from: pickerFilter.from, to: pickerFilter.to });
  const { hours } = view;
  const scopeKeys = selectedKeys();
  const now = new Date();
  const issuedAt = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  const heading = t("rptShiftHeading");
  const chip = (label, value, key = false) => `<div class="report-chip${key ? " is-key" : ""}"><small>${escapeHtml(label)}</small><strong>${escapeHtml(value)}</strong></div>`;
  const status = (met) => reportPill(met ? t("metStatus") : t("missStatus"), met ? "good" : "bad");
  const signed = (value) => `${value > 0 ? "+" : value < 0 ? "−" : ""}${formatNumber(Math.abs(value))}`;
  const figure = (value) => (value ? formatNumber(value) : { html: '<span class="report-zero">0</span>' });
  const sum = (items, pick) => items.reduce((total, item) => total + pick(item), 0);

  const lines = hourLines(view, scopeKeys);
  const closed = lines.filter((line) => !line.open);
  const hoursScored = closed.filter((line) => line.target > 0).length;
  const hoursMet = closed.filter((line) => line.met).length;
  // With more than one warehouse chosen, each gets its own column next to the total.
  const inScope = view.warehouses.filter((item) => (!scopeKeys || scopeKeys.includes(item.key)) && lines.some((line) => line.byWarehouse.get(item.key)));
  const keys = inScope.length > 1 ? inScope.map((item) => item.key) : [];
  const hourHeaders = [t("time"), ...keys, keys.length ? t("totalShort") : t("completed"), t("targetLabel"), t("gapCol"), t("activeStaff"), "IPP", t("statusCol")];
  const hourRows = lines.map((line) => [
    formatHour(line.hour), ...keys.map((key) => figure(line.byWarehouse.get(key))), { html: `<b>${formatNumber(line.done)}</b>` },
    line.target ? formatNumber(line.target) : "—",
    line.open || !line.target ? "—" : { html: `<span class="report-delta is-${line.done >= line.target ? "up" : "down"}">${signed(line.done - line.target)}</span>` },
    figure(line.staff), line.staff ? formatNumber(line.ipp) : "—",
    line.open ? reportPill(t("hourOpen"), "muted") : line.target ? status(line.met) : "—",
  ]);
  const closedTarget = sum(closed, (line) => line.target);
  const closedDone = sum(closed, (line) => line.done);
  const closedStaff = sum(closed, (line) => line.staff);
  const hourFoot = [
    t("overallTotal"), ...keys.map((key) => formatNumber(sum(lines, (line) => line.byWarehouse.get(key)))), formatNumber(sum(lines, (line) => line.done)),
    formatNumber(closedTarget), closedTarget ? signed(closedDone - closedTarget) : "—", "—", closedStaff ? formatNumber(closedDone / closedStaff) : "—", `${hoursMet} / ${hoursScored}`,
  ];

  const remaining = warehouseRemaining(view, scopeKeys);
  const remainingLine = (label, item) => [label, formatNumber(item.required), formatNumber(item.done), { html: `<b>${formatNumber(item.remaining)}</b>` }, figure(item.oos), { html: reportBar(item.required ? `${Math.round((item.done / item.required) * 100)}%` : "0%", colors.teal) }, figure(item.active), item.active ? formatNumber(item.perActive) : "—"];
  const remainingTotal = { required: sum(remaining, (item) => item.required), done: sum(remaining, (item) => item.done), remaining: sum(remaining, (item) => item.remaining), oos: sum(remaining, (item) => item.oos), active: sum(remaining, (item) => item.active) };
  remainingTotal.perActive = remainingTotal.active ? Math.max(0, remainingTotal.remaining - remainingTotal.oos) / remainingTotal.active : 0;
  const remainingTable = reportDataTable({
    headers: [t("warehouse"), t("totalRequired"), t("actualCompleted"), t("remaining"), "OOS", t("completionRate"), t("pkStatusActive"), t("pkPerActive")],
    rows: remaining.map((item) => remainingLine(item.key, item)),
    foot: remaining.length > 1 ? remainingLine(t("overallTotal"), remainingTotal) : null,
  });

  const pickers = pickerScope(view, { keys: scopeKeys, shift: pickerFilter.shift });
  const scored = pickers.filter((picker) => picker.share > 0);
  const met = scored.filter((picker) => picker.met).length;
  const units = sum(pickers, (picker) => picker.units);
  const openUnits = sum(pickers, (picker) => picker.openUnits);
  const pickerHours = sum(pickers, (picker) => picker.worked);
  const active = remainingTotal.active;
  const statItems = [
    [t("pkKpiActive"), formatNumber(active), colors.blue],
    [t("pkKpiUnits"), formatNumber(units + openUnits), colors.green],
    [t("pkKpiIph"), pickerHours ? formatNumber(units / pickerHours) : "—", colors.violet],
    [t("pkKpiMet"), `${met} / ${scored.length}`, colors.teal],
    [t("pkKpiMissed"), formatNumber(scored.length - met), colors.red],
    [t("rptHoursMet"), `${hoursMet} / ${hoursScored}`, colors.amber],
  ];

  const hitCell = (cell) => {
    if (!cell) return "";
    if (cell.open) return { html: `<span class="report-hit is-open"><b>${formatNumber(cell.picked)}</b><small>${escapeHtml(t("hourOpenShort"))}</small></span>` };
    return { html: `<span class="report-hit is-${cell.met ? "good" : "bad"}"><b>${formatNumber(cell.picked)}</b><small>${cell.required ? formatNumber(cell.required) : "—"}</small></span>` };
  };
  const hourLabel = (hour) => (hours.length > 12 ? String(hour).padStart(2, "0") : formatHour(hour));
  const pickerMatrix = reportDataTable({
    headers: [t("warehouseShort"), t("nameCol"), t("shiftCol"), t("pkTypeCol"), ...hours.map(hourLabel), t("totalShort"), t("statusCol")],
    rows: pickers.slice().sort((left, right) => left.warehouse.localeCompare(right.warehouse) || right.units + right.openUnits - left.units - left.openUnits).map((picker) => [
      picker.warehouse, { html: `<span class="report-person"><b>${escapeHtml(picker.name || picker.user)}</b><small>${escapeHtml(picker.user)}</small></span>` }, picker.shift, typeLabel(picker.types, true), ...picker.cells.map(hitCell),
      { html: `<span class="report-hit is-${picker.met ? "good" : "bad"}"><b>${formatNumber(picker.units + picker.openUnits)}</b><small>${picker.share > 0 ? formatNumber(picker.share) : "—"}</small></span>` },
      picker.share > 0 ? status(picker.met) : picker.openUnits ? reportPill(t("hourOpenShort"), "muted") : "—",
    ]),
  });

  const period = hours.length ? `${formatHour(hours[0])} – ${formatHour(hours[hours.length - 1])}` : "—";
  const chips = `${chip(t("reportDateLabel"), data.date || t("unknownDate"))}${chip(t("rptPeriod"), period, true)}${chip(t("rptWarehouse"), selectionLabel())}${chip(t("rptShift"), pickerFilter.shift === "all" ? t("pkAllShifts") : shiftLabel(pickerFilter.shift))}${chip(t("pkTypeCol"), typesLabel())}${chip(t("reportIssuedLabel"), issuedAt)}`;

  return `<div class="report-doc report-hourly report-productivity" lang="${locale}" dir="${locale === "en" ? "ltr" : "rtl"}">
    <header class="report-head">
      <img src="assets/noon-minutes-logo.png" alt="noon minutes">
      <div class="report-head-copy"><strong>noon minutes</strong><h1>${escapeHtml(heading)}</h1></div>
      <div class="report-chips">${chips}</div>
    </header>
    <section class="report-block"><h2>${escapeHtml(t("reportKpiSection"))}</h2><div class="report-stats">${statItems.map(([label, value, accent]) => reportStat(label, value, accent)).join("")}</div></section>
    <section class="report-block"><h2>${escapeHtml(t("rptHoursSection"))}</h2>${reportDataTable({ headers: hourHeaders, rows: hourRows, foot: hourFoot, current: lines.findIndex((line) => line.open), className: keys.length > 3 ? "report-compact" : "" })}</section>
    <section class="report-block"><h2>${escapeHtml(t("rptRemainingSection"))}</h2>${remainingTable}</section>
    <section class="report-block report-pickers"><h2>${escapeHtml(t("rptPickersSection"))}</h2><div class="report-branches report-matrix">${pickerMatrix}</div></section>
    ${footnoteLines(t("rptNote"))}
    <footer class="report-foot"><span>noon minutes · ${escapeHtml(heading)}</span><span>${escapeHtml(t("designCredit"))}</span></footer>
  </div>`;
}

const PDF_LIBRARY_URL = "https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js";
let pdfLibraryPromise;

function ensurePdfLibrary() {
  if (window.html2pdf) return Promise.resolve(window.html2pdf);
  if (pdfLibraryPromise) return pdfLibraryPromise;
  pdfLibraryPromise = new Promise((resolve, reject) => {
    if (typeof document.createElement !== "function") {
      reject(new Error("PDF generator unavailable"));
      return;
    }
    const script = document.createElement("script");
    script.src = PDF_LIBRARY_URL;
    script.onload = () => (window.html2pdf ? resolve(window.html2pdf) : reject(new Error("PDF generator missing")));
    script.onerror = () => {
      pdfLibraryPromise = null;
      reject(new Error("PDF generator failed to load"));
    };
    document.body.appendChild(script);
  });
  return pdfLibraryPromise;
}

const XLSX_LIBRARY_URL = "https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js";
let xlsxLibraryPromise;

function ensureXlsxLibrary() {
  if (window.XLSX) return Promise.resolve(window.XLSX);
  if (xlsxLibraryPromise) return xlsxLibraryPromise;
  xlsxLibraryPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = XLSX_LIBRARY_URL;
    script.onload = () => (window.XLSX ? resolve(window.XLSX) : reject(new Error("Excel writer missing")));
    script.onerror = () => {
      xlsxLibraryPromise = null;
      reject(new Error("Excel writer failed to load"));
    };
    document.body.appendChild(script);
  });
  return xlsxLibraryPromise;
}

// Saves the picker table exactly as filtered and sorted on the page, plus the hour-by-warehouse output.
async function exportPickersExcel() {
  const button = $("#pickerExcelButton");
  if (!pickerExport || button.disabled) return;
  const label = button.querySelector(".report-button-label");
  button.disabled = true;
  button.classList.add("is-loading");
  label.textContent = t("reportPreparing");
  try {
    const XLSX = await ensureXlsxLibrary();
    const { list, hours, lines, columns } = pickerExport;
    const period = hours.length ? `${formatHour(hours[0])} – ${formatHour(hours[hours.length - 1])}` : "—";
    const intro = [
      [t("pkTableTitle")],
      [t("reportDateLabel"), dashboardData?.date || ""],
      [t("rptPeriod"), period],
      [t("rptWarehouse"), selectionLabel()],
      [t("pkTypeCol"), typesLabel()],
      [t("pkSiteUpdate"), dashboardData?.siteUpdatedAt || ""],
      [],
    ];
    const status = (picker) => (picker.share > 0 ? t(picker.met ? "metStatus" : "missStatus") : picker.openUnits ? t("hourOpen") : "");
    const header = ["#", t("nameCol"), t("userCol"), t("warehouse"), t("shiftCol"), t("pkTypeCol"), t("pkHours"), t("pkDone"), t("pkRequired"), t("pkRate"), t("pkPerHour"), t("statusCol"),
      ...hours.flatMap((hour) => [`${formatHour(hour)} ${t("pkDone")}`, `${formatHour(hour)} ${t("pkRequired")}`])];
    const rows = list.map((picker, index) => [
      index + 1, picker.fullName || picker.name || "", picker.user, picker.warehouse, picker.shift === "—" ? "" : picker.shift, typeLabel(picker.types), picker.worked,
      Math.round(picker.units + picker.openUnits), picker.share > 0 ? Math.round(picker.share) : "", picker.share > 0 ? picker.rate : "",
      picker.worked ? Math.round(picker.iph) : "", status(picker),
      ...picker.cells.flatMap((cell) => (cell ? [Math.round(cell.picked), cell.open ? t("hourOpen") : cell.required ? Math.round(cell.required) : ""] : ["", ""])),
    ]);
    const pickerSheet = XLSX.utils.aoa_to_sheet([...intro, header, ...rows]);
    // The achievement column is stored as a fraction so Excel can sort and chart it; it shows as a percentage.
    rows.forEach((row, index) => {
      const cell = pickerSheet[XLSX.utils.encode_cell({ r: intro.length + 1 + index, c: 9 })];
      if (cell && typeof cell.v === "number") cell.z = "0%";
    });
    pickerSheet["!cols"] = [{ wch: 4 }, { wch: 30 }, { wch: 14 }, { wch: 10 }, { wch: 10 }, { wch: 26 }, { wch: 7 }, { wch: 9 }, { wch: 9 }, { wch: 9 }, { wch: 9 }, { wch: 10 }, ...hours.flatMap(() => [{ wch: 9 }, { wch: 9 }])];

    const hourHeader = [t("time"), ...columns, t("totalShort"), t("targetLabel"), t("gapCol"), t("activeStaff"), "IPP", t("statusCol")];
    const hourRows = lines.map((line) => [
      formatHour(line.hour), ...columns.map((key) => Math.round(line.byWarehouse.get(key) || 0)), Math.round(line.done), line.target ? Math.round(line.target) : "",
      line.open || !line.target ? "" : Math.round(line.done - line.target), line.staff, line.staff ? Math.round(line.ipp) : "",
      line.open ? t("hourOpen") : line.target ? t(line.met ? "metStatus" : "missStatus") : "",
    ]);
    const hourSheet = XLSX.utils.aoa_to_sheet([[t("rptHoursSection")], [t("rptWarehouse"), selectionLabel()], [], hourHeader, ...hourRows]);
    hourSheet["!cols"] = hourHeader.map((_, index) => ({ wch: index ? 10 : 8 }));

    const book = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(book, pickerSheet, locale === "ar" ? "البيكرز" : "Pickers");
    XLSX.utils.book_append_sheet(book, hourSheet, locale === "ar" ? "كل ساعة" : "Hourly");
    if (locale === "ar") book.Workbook = { Views: [{ RTL: true }] };
    const pad = (hour) => String(hour ?? "").padStart(2, "0");
    XLSX.writeFile(book, `noon-pickers-${reportStamp()}-${pad(hours[0])}00-${pad(hours[hours.length - 1])}00.xlsx`);
  } catch (error) {
    console.error("Excel export failed:", error);
    alert(t("pkExcelFailed"));
  } finally {
    label.textContent = t("pkExcel");
    button.disabled = false;
    button.classList.remove("is-loading");
  }
}

// Every incident in the page's filters with all its details, plus the warehouse and hour summaries.
async function exportIncidentsExcel() {
  const button = $("#incidentExcelButton");
  if (!dashboardData || !liveIncidents || button.disabled) return;
  const label = button.querySelector(".report-button-label");
  button.disabled = true;
  button.classList.add("is-loading");
  label.textContent = t("reportPreparing");
  try {
    const XLSX = await ensureXlsxLibrary();
    const items = incidentsInScope().slice().sort((left, right) => left.hour - right.hour || left.time.localeCompare(right.time));
    const names = pickerNames(dashboardData);
    const intro = [[t("icTitle")], [t("reportDateLabel"), dashboardData.date || ""], [t("rptWarehouse"), selectionLabel()], [t("pkTypeCol"), typesLabel()], [t("pkSiteUpdate"), dashboardData.siteUpdatedAt || ""], []];
    const header = [t("icTime"), t("time"), t("warehouse"), t("icZone"), t("icLocation"), "SKU", t("icBarcode"), "WMS barcode", "Partner", t("icReason"), t("icQty"), t("nameCol"), t("userCol"), t("pkTypeCol"), t("icJob"), t("icReportedBy")];
    const rows = items.map((item) => [item.time, formatHour(item.hour), item.key, item.zone, item.location, item.sku, item.barcode, item.wmsBarcode, item.partner, reasonLabel(item.reason), item.qty,
      names.get(item.user.toLowerCase()) || "", item.user.split("@")[0], PICKING_TYPE_SHORT[item.type] || item.type, item.job, item.by]);
    const listSheet = XLSX.utils.aoa_to_sheet([...intro, header, ...rows]);
    listSheet["!cols"] = [7, 7, 8, 18, 18, 28, 16, 16, 9, 12, 7, 24, 14, 14, 28, 9].map((wch) => ({ wch }));
    const summary = (keyOf, labelOf, sortBy) => incidentGroups(items, keyOf).sort(sortBy).map((group) => [labelOf(group), group.reports, group.units, ...INCIDENT_REASONS.map((reason) => group.reasons.get(reason) || 0)]);
    const summaryHeader = (first) => [first, t("icReports"), t("icUnits"), ...INCIDENT_REASONS.map(reasonLabel)];
    const summarySheet = XLSX.utils.aoa_to_sheet([
      [t("icByWarehouse")], summaryHeader(t("warehouse")), ...summary((item) => item.key, (group) => group.key, (left, right) => right.units - left.units), [],
      [t("icByHour")], summaryHeader(t("time")), ...summary((item) => item.hour, (group) => formatHour(group.key), (left, right) => left.key - right.key), [],
      [t("icByType")], summaryHeader(t("pkTypeCol")), ...summary((item) => item.type, (group) => PICKING_TYPE_SHORT[group.key] || group.key, (left, right) => right.units - left.units),
    ]);
    summarySheet["!cols"] = [16, 10, 10, 12, 12, 12].map((wch) => ({ wch }));
    const book = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(book, listSheet, locale === "ar" ? "البلاغات" : "Incidents");
    XLSX.utils.book_append_sheet(book, summarySheet, locale === "ar" ? "الملخص" : "Summary");
    if (locale === "ar") book.Workbook = { Views: [{ RTL: true }] };
    XLSX.writeFile(book, `noon-incidents-${reportStamp()}.xlsx`);
  } catch (error) {
    console.error("Excel export failed:", error);
    alert(t("pkExcelFailed"));
  } finally {
    label.textContent = t("icExcel");
    button.disabled = false;
    button.classList.remove("is-loading");
  }
}

function getReportContainer() {
  let container = $("#reportDocument");
  if (!container) {
    if (typeof document.createElement !== "function") return null;
    container = document.createElement("div");
    container.id = "reportDocument";
    container.className = "report-host";
    document.body.appendChild(container);
  }
  return container;
}

// html2canvas drops the space before the last word of right-to-left text; non-breaking spaces keep each run in one piece.
function keepReportSpaces(root) {
  if (!root || typeof document.createTreeWalker !== "function") return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    // Branch column headers are narrow and must stay free to wrap onto two lines.
    if (node.parentElement?.closest(".report-branches thead")) continue;
    node.nodeValue = node.nodeValue.replace(/(\S) (?=\S)/g, "$1 ");
  }
}

function printReport() {
  document.body.classList.add("printing-report");
  window.addEventListener("afterprint", () => document.body.classList.remove("printing-report"), { once: true });
  window.print();
}

function numberReportPages(pdf) {
  const pages = pdf.internal.getNumberOfPages();
  if (pages < 2) return;
  const width = pdf.internal.pageSize.getWidth();
  const height = pdf.internal.pageSize.getHeight();
  pdf.setFontSize(7.5);
  pdf.setTextColor(125, 140, 165);
  for (let page = 1; page <= pages; page += 1) {
    pdf.setPage(page);
    pdf.text(`${page} / ${pages}`, width / 2, height - 3.5, { align: "center" });
  }
}

// Margins chosen so the printable area is exactly 750 x 1065 CSS px. With the old [6, 6, 9, 6] html2pdf
// placed page breaks on a rounded page height but sliced the image on an unrounded one, so each page
// drifted by about a pixel and rows near the page edge were cut, worse on every later page.
const REPORT_MARGIN_MM = [6, 5.78125, 9.2, 5.78125];
let reportBusy = false;

// Wraps each section title in a box that reaches over the table's header and first row, so a page
// break never leaves a title alone at the foot of a page.
function keepTitlesWithTables(root) {
  root.querySelectorAll(".report-block > h2").forEach((title) => {
    const box = document.createElement("div");
    box.className = "report-keep";
    title.before(box);
    box.append(title);
  });
}

// Splits a long table at each page end and repeats its header, so the hour columns stay readable on every page.
const REPORT_PAGE_PX = 1065;
function repeatTableHeaders(root) {
  const page = root.firstElementChild;
  root.querySelectorAll("table.report-team").forEach((first) => {
    const headHeight = first.tHead.offsetHeight;
    const footHeight = first.tFoot?.offsetHeight || 0;
    const rows = [...first.tBodies[0].rows].map((row) => ({ row, height: row.getBoundingClientRect().height }));
    // The spare pixels cover the small difference between this layout and the one the PDF is drawn from.
    const limit = REPORT_PAGE_PX - 24;
    let used = ((first.getBoundingClientRect().top - page.getBoundingClientRect().top) % REPORT_PAGE_PX) + headHeight;
    let table = first;
    rows.forEach(({ row, height }, index) => {
      const needed = height + (index === rows.length - 1 ? footHeight : 0);
      if (used + needed > limit && index) {
        const next = first.cloneNode(false);
        next.append(first.tHead.cloneNode(true), document.createElement("tbody"));
        const pageEnd = document.createElement("div");
        pageEnd.className = "html2pdf__page-break";
        table.after(pageEnd, next);
        if (table.tFoot) next.append(table.tFoot);
        table = next;
        used = headHeight;
      }
      if (table !== first) table.tBodies[0].append(row);
      used += height;
    });
  });
}

async function exportReport({ buttonSelector, labelKey, buildDocument, filename, pagebreak }) {
  const button = $(buttonSelector);
  if (!dashboardData || reportBusy || !button) return;
  const container = getReportContainer();
  if (!container) return;
  const label = button.querySelector(".report-button-label");
  const previousLabel = label?.textContent || "";
  reportBusy = true;
  button.disabled = true;
  button.classList.add("is-loading");
  if (label) label.textContent = t("reportPreparing");
  container.innerHTML = buildDocument(dashboardData);
  if (locale === "ar") keepReportSpaces(container);
  if (pagebreak?.avoid?.includes(".report-keep")) keepTitlesWithTables(container);
  repeatTableHeaders(container);
  try {
    const html2pdf = await ensurePdfLibrary();
    await html2pdf().set({
      margin: REPORT_MARGIN_MM,
      filename,
      image: { type: "jpeg", quality: .96 },
      html2canvas: { scale: 2, backgroundColor: "#ffffff", useCORS: true, logging: false, scrollX: 0, scrollY: 0 },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
      pagebreak,
    }).from(container.firstElementChild).toPdf().get("pdf").then(numberReportPages).save();
  } catch (error) {
    console.error("PDF report failed:", error);
    printReport();
  } finally {
    if (label) label.textContent = previousLabel || t(labelKey);
    reportBusy = false;
    button.disabled = false;
    button.classList.remove("is-loading");
  }
}

function reportStamp() {
  return (dashboardData?.date || "").replace(/[^\w-]/g, "") || "latest";
}

function generatePdfReport() {
  return exportReport({
    buttonSelector: "#reportButton",
    labelKey: "reportButton",
    buildDocument: buildReportDocument,
    filename: `noon-operations-report-${reportStamp()}.pdf`,
    pagebreak: { mode: ["avoid-all", "css", "legacy"] },
  });
}

function generateHourlyReport() {
  const hour = dashboardData ? latestReportHour(dashboardData) : null;
  return exportReport({
    buttonSelector: "#hourlyReportButton",
    labelKey: "hourlyReportButton",
    buildDocument: buildHourlyReportDocument,
    filename: `noon-hourly-report-${reportStamp()}-${hour === null ? "latest" : `${String(hour).padStart(2, "0")}00`}.pdf`,
    pagebreak: { mode: ["css", "legacy"], avoid: ["tr", ".report-stats", ".report-block h2", ".report-footnote", ".report-hour-banner"] },
  });
}

function generateProductivityReport() {
  const hour = dashboardData ? latestReportHour(dashboardData) : null;
  return exportReport({
    buttonSelector: "#productivityReportButton",
    labelKey: "productivityReportButton",
    buildDocument: buildProductivityReportDocument,
    filename: `noon-productivity-report-${reportStamp()}-${hour === null ? "latest" : `${String(hour).padStart(2, "0")}00`}.pdf`,
    pagebreak: { mode: ["css", "legacy"], avoid: ["tr", ".report-stats", ".report-block h2", ".report-warehouse", ".report-footnote", ".report-hour-banner"] },
  });
}

const HOUR_REPORT_BREAKS = { mode: ["css", "legacy"], avoid: ["tr", ".report-stats", ".report-keep", ".report-footnote", ".report-hour-banner"] };

function generatePickerHourReport() {
  const hour = dashboardData ? reportHourChoice(pickerProductivity(dashboardData, { allHours: true })) : null;
  return exportReport({
    buttonSelector: "#pickerHourReportButton",
    labelKey: "pkHourReport",
    buildDocument: buildHourReportDocument,
    filename: `noon-picking-hour-${reportStamp()}-${hour === null ? "latest" : `${String(hour).padStart(2, "0")}00`}.pdf`,
    pagebreak: HOUR_REPORT_BREAKS,
  });
}

// Reads the figures again before a report that runs to the latest sync; false when the button is not free.
async function refreshForReport(selector, labelKey) {
  const button = $(selector);
  if (!dashboardData || reportBusy || button.disabled) return false;
  const label = button.querySelector(".report-button-label");
  button.disabled = true;
  button.classList.add("is-loading");
  label.textContent = t("reportPreparing");
  try {
    await loadDashboard();
  } finally {
    label.textContent = t(labelKey);
    button.disabled = false;
    button.classList.remove("is-loading");
  }
  return true;
}

async function generateTeamReport() {
  if (!await refreshForReport("#pickerTeamReportButton", "pkTeamReport")) return undefined;
  return exportReport({
    buttonSelector: "#pickerTeamReportButton",
    labelKey: "pkTeamReport",
    buildDocument: buildTeamReportDocument,
    filename: `noon-team-productivity-${reportStamp()}.pdf`,
    pagebreak: HOUR_REPORT_BREAKS,
  });
}

// The hour in progress so far.
async function generateCurrentHourReport() {
  if (!await refreshForReport("#pickerCurrentHourButton", "pkCurrentHour")) return undefined;
  const { hour, until } = currentHourSpan(pickerProductivity(dashboardData, { allHours: true }));
  const start = hour === null ? "latest" : `${String(hour).padStart(2, "0")}00`;
  return exportReport({
    buttonSelector: "#pickerCurrentHourButton",
    labelKey: "pkCurrentHour",
    buildDocument: (data) => buildHourReportDocument(data, { current: true }),
    filename: `noon-picking-hour-${reportStamp()}-${start}${until ? `-to-${until.replace(":", "")}` : ""}.pdf`,
    pagebreak: HOUR_REPORT_BREAKS,
  });
}

function generateIncidentHourReport() {
  const hour = dashboardData ? reportHourChoice(pickerProductivity(dashboardData, { allHours: true })) : null;
  return exportReport({
    buttonSelector: "#incidentHourReportButton",
    labelKey: "icHourReport",
    buildDocument: (data) => buildIncidentReportDocument(data, "hour"),
    filename: `noon-incidents-hour-${reportStamp()}-${hour === null ? "latest" : `${String(hour).padStart(2, "0")}00`}.pdf`,
    pagebreak: { mode: ["css", "legacy"], avoid: ["tr", ".report-stats", ".report-block h2", ".report-footnote", ".report-hour-banner"] },
  });
}

function generateIncidentDayReport() {
  return exportReport({
    buttonSelector: "#incidentDayReportButton",
    labelKey: "icDayReport",
    buildDocument: (data) => buildIncidentReportDocument(data, "day"),
    filename: `noon-incidents-day-${reportStamp()}.pdf`,
    pagebreak: { mode: ["css", "legacy"], avoid: ["tr", ".report-stats", ".report-block h2", ".report-footnote", ".report-hour-banner"] },
  });
}

function generatePickerShiftReport() {
  const pad = (hour) => (hour === null ? "" : String(hour).padStart(2, "0"));
  return exportReport({
    buttonSelector: "#pickerShiftReportButton",
    labelKey: "pkShiftReport",
    buildDocument: buildShiftReportDocument,
    filename: `noon-shift-report-${reportStamp()}-${pad(pickerFilter.from)}00-${pad(pickerFilter.to)}00.pdf`,
    pagebreak: { mode: ["css", "legacy"], avoid: ["tr", ".report-stats", ".report-block h2", ".report-footnote", ".report-hour-banner"] },
  });
}

function hourColumnValues(table) {
  return (table?.records || []).map((row) => hourValue(textAt(row, 1))).filter((hour) => hour !== null);
}

function syncHourOptions() {
  const hours = [...new Set([
    ...hourColumnValues(dashboardData?.pickingHourly),
    ...hourColumnValues(dashboardData?.dispatchHourly),
    ...hourColumnValues(dashboardData?.issueHourly),
    ...hourColumnValues(dashboardData?.batchHourly),
    ...hourColumnValues(dashboardData?.crossdockHourly),
  ])].sort((left, right) => left - right);
  availableHours = hours.length ? hours : FALLBACK_HOURS;
  const min = availableHours[0];
  const max = availableHours[availableHours.length - 1];
  const from = hourRange.from === null ? min : Math.min(Math.max(hourRange.from, min), max);
  const to = hourRange.to === null ? max : Math.min(Math.max(hourRange.to, min), max);
  hourRange.from = Math.min(from, to);
  hourRange.to = Math.max(from, to);
  const signature = availableHours.join(",");
  const options = availableHours.map((hour) => `<option value="${hour}">${formatHour(hour)}</option>`).join("");
  ["#timeFrom", "#timeTo"].forEach((selector) => {
    const select = $(selector);
    if (!select) return;
    if (select.dataset.hours !== signature) {
      select.innerHTML = options;
      select.dataset.hours = signature;
    }
    select.value = String(selector === "#timeFrom" ? hourRange.from : hourRange.to);
  });
}

function isHourFilterActive() {
  if (!availableHours.length || hourRange.from === null || hourRange.to === null) return false;
  return hourRange.from > availableHours[0] || hourRange.to < availableHours[availableHours.length - 1];
}

function buildPeriodTotal(table, records) {
  const headers = table.headers.map((header) => String(header ?? "").trim());
  const total = headers.map(() => "");
  const findColumn = (phrases) => headers.findIndex((header) => phrases.some((phrase) => header.includes(phrase)));
  const targetIndex = findColumn(["المستهدف"]);
  const completedIndex = findColumn(["المنجز"]);
  const workersIndex = findColumn(["العمالة النشطة"]);
  const sumColumn = (index) => (index < 0 ? 0 : records.reduce((sum, row) => sum + parseNumber(textAt(row, index)), 0));
  headers.forEach((header, index) => {
    if (index <= 1) return;
    const values = records.map((row) => textAt(row, index));
    if (header.includes("المستهدف المعد")) {
      // Carried shortfalls repeat across hours, so the period's target stays the base plan.
      total[index] = formatNumber(sumColumn(targetIndex));
      return;
    }
    if (header.includes("نسبة الإنجاز")) {
      const target = sumColumn(targetIndex);
      const completed = sumColumn(completedIndex);
      total[index] = target > 0 ? `${((completed / target) * 100).toFixed(1)}%` : "0.0%";
      return;
    }
    if (header.includes("معدل IPH")) {
      const workers = sumColumn(workersIndex);
      total[index] = formatNumber(workers > 0 ? sumColumn(completedIndex) / workers : 0);
      return;
    }
    if (header.includes("حالة")) {
      const target = sumColumn(targetIndex);
      const completed = sumColumn(completedIndex);
      total[index] = target > 0 && completed >= target ? t("targetMet") : t("belowTarget");
      return;
    }
    const numeric = values.every((value) => value === "" || /^-?[\d,]+(?:\.\d+)?$/.test(value));
    total[index] = numeric ? formatNumber(values.reduce((sum, value) => sum + parseNumber(value), 0)) : "—";
  });
  total[1] = t("filteredTotal");
  return total;
}

// The sheet rolls each hour's shortfall into the next hour's target in its own column; older layouts only have the base target.
function hourTargetIndex(table) {
  const index = (table?.headers || []).findIndex((header) => String(header ?? "").includes("المستهدف المعد"));
  return index >= 0 ? index : 2;
}

function hourlyView(table) {
  if (!table?.records?.length || !isHourFilterActive()) return table;
  const records = table.records.filter((row) => {
    const hour = hourValue(textAt(row, 1));
    if (hour === null) return true;
    return hour >= hourRange.from && hour <= hourRange.to;
  });
  if (records.length === table.records.length) return table;
  return { ...table, records, total: records.length ? buildPeriodTotal(table, records) : [] };
}

function updateTimeFilterLabel() {
  const label = $("#timeFilterPeriod");
  if (!label || !availableHours.length) return;
  const start = formatHour(hourRange.from ?? availableHours[0]);
  const end = formatHour(hourRange.to ?? availableHours[availableHours.length - 1]);
  const active = isHourFilterActive();
  const count = availableHours.filter((hour) => hour >= hourRange.from && hour <= hourRange.to).length;
  label.classList.toggle("is-active", active);
  document.querySelector(".global-time-filter")?.classList.toggle("is-active", active);
  label.textContent = active
    ? `${start} — ${end} · ${hoursCountLabel(count)}`
    : `${t("periodAllHours")} · ${start} — ${end}`;
}

function refreshTimeFilter() {
  syncHourOptions();
  updateTimeFilterLabel();
  if (dashboardData) renderDashboard(dashboardData);
}

function t(key) {
  return messages[locale][key] || messages.ar[key] || key;
}

function localizedErrorDetail(detail) {
  for (const language of ["ar", "en"]) {
    if (detail === messages[language].parseFailed) return t("parseFailed");
    if (detail === messages[language].layoutChanged) return t("layoutChanged");
  }
  return detail;
}

function applyLocale() {
  const isEnglish = locale === "en";
  document.documentElement.lang = locale;
  document.documentElement.dir = isEnglish ? "ltr" : "rtl";
  document.body.classList.toggle("is-en", isEnglish);
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAria));
  });
  document.querySelectorAll("[data-i18n-title]").forEach((element) => {
    element.title = t(element.dataset.i18nTitle);
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    element.alt = t(element.dataset.i18nAlt);
  });
  syncThemeButton();
  $("#autoRefresh").setAttribute("aria-label", t("autoRefresh"));
  document.title = isEnglish ? "noon minutes | Operations Dashboard" : "نون مينتس | لوحة العمليات";
  document.querySelector('meta[name="description"]').content = t("pageIntro");
  $("#lastSynced").textContent = lastSyncError
    ? (dashboardData ? t("syncFailed") : t("syncUnavailable"))
    : lastSyncAt
      ? new Intl.DateTimeFormat(locale === "ar" ? "ar-EG" : "en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" }).format(lastSyncAt)
      : t("syncing");
  $("#connectionBanner").textContent = lastSyncError ? `${t("syncError")} ${localizedErrorDetail(lastSyncError)} ${t("checkPermissions")}` : "";
  $("#connectionBanner").hidden = !lastSyncError;
  if (dashboardData) renderDashboard(dashboardData);
  updateTimeFilterLabel();
}

function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;

  for (let index = 0; index < text.length; index += 1) {
    const character = text[index];
    if (quoted) {
      if (character === '"' && text[index + 1] === '"') {
        cell += '"';
        index += 1;
      } else if (character === '"') {
        quoted = false;
      } else {
        cell += character;
      }
    } else if (character === '"') {
      quoted = true;
    } else if (character === ",") {
      row.push(cell.trim());
      cell = "";
    } else if (character === "\n") {
      row.push(cell.trim().replace(/\r$/, ""));
      rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += character;
    }
  }

  if (cell.length || row.length) {
    row.push(cell.trim().replace(/\r$/, ""));
    rows.push(row);
  }
  return rows;
}

function textAt(row, index) {
  return String(row?.[index] ?? "").trim();
}

function findRow(rows, predicate, startAt = 0) {
  return rows.findIndex((row, index) => index >= startAt && predicate(row));
}

function rowHas(row, phrase) {
  return row.some((cell) => cell.includes(phrase));
}

function parseNumber(value) {
  const cleaned = String(value ?? "").replace(/[,\s%]/g, "").replace(/[٠-٩]/g, (digit) => "٠١٢٣٤٥٦٧٨٩".indexOf(digit));
  const number = Number(cleaned);
  return Number.isFinite(number) ? number : 0;
}

function formatNumber(value) {
  return numberFormat.format(Math.round(parseNumber(value)));
}

function percentValue(value) {
  const parsed = parseNumber(value);
  return Math.max(0, Math.min(parsed, 100));
}

function progressCell(value, color = colors.teal) {
  const percent = percentValue(value);
  return `<div class="percent-cell"><div class="percent-label"><span>${escapeHtml(value || "0%")}</span></div><div class="percent-track"><div class="percent-fill" style="width:${percent}%;background:${color}"></div></div></div>`;
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}

// The sheet says "حاويات"; the floor calls them totes.
function toteWording(text) {
  return String(text).replace(/الحاويات/g, "التوتات").replace(/حاويات/g, "توتات");
}

function translateHeader(header) {
  const mappings = [
    ["الساعة", "time"], ["المستهدف المعد", "adjustedTarget"], ["المستهدف", "targetLabel"], ["المنجز", "actual"],
    ["العمالة النشطة", "activeWorkers"], ["معدل IPH", "iph"],
    ["نسبة الإنجاز", "completionRate"], ["حالة التارجت", "targetStatus"],
    ["المستودع", "warehouse"], ["إجمالي المطلوب", "warehouseTotalRequired"],
    ["Closed", "closed"], ["قيد الفرز", "sortingInProgress"],
    ["المتبقي (Pending)", "pendingUnits"], ["إجمالي المهام", "totalTasks"],
    ["إجمالي المنجز", "totalCompleted"], ["بانتظار الاستيج", "pendingStaging"],
    ["تم الاستيج", "stagedRelease"], ["جاهزة للشحن", "readyDispatch"],
    ["بالتات مقفلة", "closedPallets"], ["إجمالي القطع", "totalPieces"],
    ["إجمالي حركة الحاويات", "totalContainerFlow"], ["كود الوجهة", "destinationCode"],
    ["اسم الدارك ستور", "darkStore"], ["باركود البالتة", "palletBarcode"],
    ["موقع الاستيج", "stagingLocation"], ["عدد بالتات الوجهة", "destinationPallets"],
    ["عدد الحاويات بالبالتة", "containersPerPallet"], ["نسبة من إجمالي الحاويات", "percentOfContainers"],
    ["إجمالي البلاغات", "issueReportsHeader"], ["غير موجود", "missingHeader"],
    ["تالف", "damagedHeader"], ["منتهي الصلاحية", "expiredHeader"],
    ["إجمالي القطع المتخطاة", "skippedHeader"], ["نسبة المشاكل", "issueShare"],
    ["موقع التخزين", "location"], ["منطقة التخزين", "zone"],
    ["عدد البلاغات", "reportsHeader"], ["إجمالي القطع", "totalQuantity"],
    ["أكثر منتج متأثر", "topSku"], ["نسبة من النواقص", "percentOfShortages"],
  ];
  const normalized = String(header || "").trim();
  const mapping = mappings.find(([phrase]) => normalized === phrase || normalized.includes(phrase));
  if (!mapping) return toteWording(normalized);
  if (locale === "ar") {
    if (normalized.includes("المنجز (Closed)")) return "المنجز (Closed)";
    if (normalized.includes("المتبقي (Pending)")) return "المتبقي (Pending)";
    if (normalized.includes("بانتظار الاستيج")) return "بانتظار الاستيج (Pending)";
    if (normalized.includes("تم الاستيج")) return "تم الاستيج (Release)";
    if (normalized.includes("جاهزة للشحن")) return "جاهزة للشحن (Dispatch)";
    return toteWording(normalized);
  }
  return t(mapping[1]);
}

function translateCell(value, header = "") {
  const normalized = String(value || "").trim();
  if (normalized.startsWith("الإجمالي العام")) return t("overallTotal");
  if (normalized.startsWith("إجمالي أعلى")) return t("topLocations");
  if (normalized === "عجز ⚠️") return t("belowTarget");
  if (normalized === "محقق ✅") return t("targetMet");
  if (normalized === "-") return t("noTarget");
  const hourMatch = normalized.match(/^(\d{1,2})(?::00(?::00)?)? (AM|PM)$/i);
  const timeMatch = normalized.match(/^(\d{1,2}):00(?::00)?$/);
  if (hourMatch) return `${hourMatch[1]} ${locale === "ar" ? (hourMatch[2].toUpperCase() === "AM" ? "ص" : "م") : hourMatch[2].toUpperCase()}`;
  if (timeMatch) {
    const hour = Number(timeMatch[1]);
    if (locale === "ar") return `${hour % 12 || 12} ${hour < 12 ? "ص" : "م"}`;
    return `${hour % 12 || 12} ${hour < 12 ? "AM" : "PM"}`;
  }
  if (header === "كود الوجهة" || header === "اسم الدارك ستور" || header === "باركود البالتة" || header === "موقع الاستيج" || header === "المستودع" || header.includes("موقع التخزين") || header.includes("Warehouse") || header.includes("SKU") || header.includes("Location") || header.includes("Zone") || header.includes("Barcode")) {
    return normalized;
  }
  return normalized;
}

function renderDataTable(target, title, sourceTable, { hourly = false, subtitle = "" } = {}) {
  const container = typeof target === "string" ? $(target) : target;
  const table = hourlyView(sourceTable);
  if (!table?.headers?.length) {
    container.innerHTML = `<article class="panel table-panel detail-panel"><div class="empty-state">${t("noChartData")}</div></article>`;
    return;
  }
  const columns = table.headers
    .map((header, index) => ({ header: String(header || "").trim(), index }))
    .filter(({ header }) => header);
  const headerCells = columns.map(({ header }) => `<th>${escapeHtml(translateHeader(header))}</th>`).join("");
  const bodyRows = table.records.map((row) => `<tr>${columns.map(({ header, index }) => {
    const value = translateCell(textAt(row, index), header);
    const identifier = ["الساعة", "المستودع", "كود الوجهة", "باركود البالتة", "موقع التخزين (Location)"].includes(header);
    const numeric = !identifier && !["حالة التارجت"].includes(header);
    return `<td class="${identifier ? "code-cell" : numeric ? `numeric${/^0(?:\.0+)?%?$/.test(value) ? " is-zero" : ""}` : ""}">${escapeHtml(value)}</td>`;
  }).join("")}</tr>`).join("");
  const totalRow = table.total?.length
    ? `<tfoot><tr>${columns.map(({ header, index }) => {
      const value = translateCell(textAt(table.total, index), header);
      const identifier = ["الساعة", "المستودع", "كود الوجهة", "باركود البالتة", "موقع التخزين (Location)"].includes(header);
      return `<td class="${identifier ? "code-cell" : "numeric"}">${escapeHtml(value)}</td>`;
    }).join("")}</tr></tfoot>`
    : "";
  container.innerHTML = `<article class="panel table-panel detail-panel${hourly ? " hourly-detail-panel" : ""}"><div class="panel-heading detail-heading"><div><span class="panel-icon ${hourly ? "amber" : "blue"}">${hourly ? "◷" : "▤"}</span><div><h3>${title}</h3><p>${subtitle || (hourly ? t("hourlyDetails") : t("sheetDataNote"))}</p></div></div></div><div class="table-scroll detail-table-scroll"><table><thead><tr>${headerCells}</tr></thead><tbody>${bodyRows || `<tr><td colspan="${columns.length}" class="empty-state">${t("noChartData")}</td></tr>`}</tbody>${totalRow}</table></div></article>`;
}

function dateFromRows(rows) {
  for (const row of rows) {
    const text = row.find((cell) => cell.includes("تاريخ التحديث"));
    if (text) return text.replace(/^.*?تاريخ التحديث\s*:\s*/, "").trim();
  }
  return "";
}

function locateSection(rows, title) {
  return findRow(rows, (row) => rowHas(row, title));
}

function valuesAfterHeader(rows, headerIndex) {
  if (headerIndex < 0) return [];
  for (let index = headerIndex + 1; index < Math.min(headerIndex + 4, rows.length); index += 1) {
    if (rows[index].some((value) => value !== "")) return rows[index];
  }
  return [];
}

function netRemaining(remaining, shortages) {
  if (!remaining) return "";
  return formatNumber(Math.max(0, parseNumber(remaining) - parseNumber(shortages)));
}

function mainMetrics(rows) {
  const header = findRow(rows, (row) => rowHas(row, "إجمالي المطلوب") && rowHas(row, "نسبة الإنجاز العامة"));
  const values = valuesAfterHeader(rows, header);
  if (header < 0 || values.length < 8) throw new Error(t("parseFailed"));
  const annotations = valuesAfterHeader(rows, header + 1);
  const shortages = textAt(values, 11);
  return {
    target: textAt(values, 1),
    completed: textAt(values, 3),
    remaining: netRemaining(textAt(values, 5), shortages),
    completion: textAt(values, 7),
    iph: textAt(values, 9),
    targetHourly: (textAt(annotations, 1).match(/\d[\d,]*/) || [])[0] || "",
    workers: (textAt(annotations, 9).match(/\d[\d,]*/) || [])[0] || "",
    shortages,
    shortageRate: (textAt(annotations, 11).match(/\d+(?:\.\d+)?%/) || [])[0] || "",
    headerIndex: header,
  };
}

function readTable(rows, headerIndex, keyColumn = 1, endPhrase = "الإجمالي العام") {
  if (headerIndex < 0) return { headers: [], records: [], total: [] };
  const headers = rows[headerIndex];
  const records = [];
  let total = [];
  for (let index = headerIndex + 1; index < rows.length; index += 1) {
    const row = rows[index];
    const label = textAt(row, keyColumn);
    if (label === endPhrase || label.startsWith("الإجمالي العام")) {
      total = row;
      break;
    }
    if (label && !label.startsWith("متوسط")) records.push(row);
  }
  return { headers, records, total };
}

function tableAtHeader(rows, headerIndex, keyColumn = 1) {
  if (headerIndex < 0) return { headers: [], records: [], total: [] };
  const headers = rows[headerIndex];
  const records = [];
  let total = [];
  for (let index = headerIndex + 1; index < rows.length; index += 1) {
    const row = rows[index];
    const label = textAt(row, keyColumn);
    if (label.startsWith("الإجمالي العام") || label.startsWith("إجمالي أعلى")) {
      total = row;
      break;
    }
    if (label) records.push(row);
  }
  return { headers, records, total };
}

// The sheet pivots these tables by hour: one row per key, one column per hour of the day.
function pivotSection(rows, label) {
  const header = findRow(rows, (row) => textAt(row, 1) === label);
  if (header < 0) return { headers: [], hours: [], records: [] };
  const hours = rows[header].map((cell, index) => ({ hour: hourValue(cell), index })).filter(({ hour, index }) => index >= 2 && hour !== null);
  const records = [];
  for (let index = header + 1; index < rows.length && textAt(rows[index], 1); index += 1) records.push(rows[index]);
  return { headers: rows[header], hours, records };
}

// Branches are keyed by name: a branch with no code yet still has a row.
function branchSection(rows) {
  const header = findRow(rows, (row) => textAt(row, 1) === "كود الفرع" && textAt(row, 2) === "اسم الفرع");
  const records = [];
  let total = [];
  if (header < 0) return { records, total };
  for (let index = header + 1; index < rows.length; index += 1) {
    if (textAt(rows[index], 1).startsWith("الإجمالي العام")) {
      total = rows[index];
      break;
    }
    if (textAt(rows[index], 2)) records.push(rows[index]);
  }
  return { records, total };
}

function findTable(rows, predicate, startAt = 0) {
  const header = findRow(rows, predicate, startAt);
  return tableAtHeader(rows, header);
}

function warehouseSection(rows) {
  const header = findRow(rows, (row) => textAt(row, 1) === "المستودع" && textAt(row, 2) === "إجمالي المطلوب");
  return readTable(rows, header);
}

function hourlySection(rows) {
  return findTable(rows, (row) => textAt(row, 1) === "الساعة" && textAt(row, 2) === "المستهدف");
}

function workflowData(rows, title, warehouseHeader = "المستودع") {
  const sectionStart = locateSection(rows, title);
  if (sectionStart < 0) return null;
  const nextSection = rows.findIndex((row, index) => index > sectionStart && row[1]?.startsWith("📊") && !row[1].includes(title));
  const sectionEnd = nextSection >= 0 ? nextSection : rows.length;
  const sectionRows = rows.slice(sectionStart, sectionEnd);
  const metricsHeader = sectionRows.findIndex((row) => row.some((cell) => cell.includes("كمية الفرز المنجز") || cell.includes("حاويات بانتظار الاستيج")));
  const metricLabels = metricsHeader >= 0 ? sectionRows[metricsHeader] : [];
  const metricValues = metricsHeader >= 0 ? sectionRows[metricsHeader + 1] || [] : [];
  const tableHeader = sectionRows.findIndex((row) => textAt(row, 1) === warehouseHeader && textAt(row, 2) === "إجمالي المطلوب");
  const table = tableHeader >= 0 ? readTable(sectionRows, tableHeader) : null;
  return { sectionRows, metricLabels, metricValues, table };
}

function getLabelMetric(section, phrase) {
  if (!section) return "";
  const index = section.metricLabels.findIndex((cell) => cell.includes(phrase));
  return index >= 0 ? textAt(section.metricValues, index) : "";
}

function parseDashboard(rows) {
  const main = mainMetrics(rows);
  const warehouses = warehouseSection(rows);
  const pickingHourly = hourlySection(rows);
  const batch = workflowData(rows, "مؤشرات أداء فرز الباتشات");
  const crossdock = workflowData(rows, "مؤشرات أداء فرز الكروس دوك");
  const batchHourly = batch ? findTable(batch.sectionRows, (row) => textAt(row, 1) === "الساعة" && row.some((cell) => cell === "إجمالي المنجز")) : null;
  const crossdockHourly = crossdock ? findTable(crossdock.sectionRows, (row) => textAt(row, 1) === "الساعة" && row.some((cell) => cell === "إجمالي المنجز")) : null;
  const pipelineHeader = findRow(rows, (row) => textAt(row, 1) === "المرحلة التشغيلية" && textAt(row, 2) === "الشيت المصدر");
  const pipeline = pipelineHeader >= 0 ? rows.slice(pipelineHeader + 1, pipelineHeader + 4).filter((row) => textAt(row, 1) && !textAt(row, 1).startsWith("الإجمالي")) : [];
  const dispatchHourly = findTable(rows, (row) => textAt(row, 1) === "الساعة" && textAt(row, 2) === "بانتظار الاستيج (Pending)");
  const stagingLabelsIndex = findRow(rows, (row) => row.some((cell) => cell.includes("حاويات بانتظار الاستيج")));
  const stagingMetrics = stagingLabelsIndex >= 0 ? { labels: rows[stagingLabelsIndex], values: rows[stagingLabelsIndex + 1] || [] } : null;
  const issueHeader = findRow(rows, (row) => textAt(row, 1) === "المستودع" && textAt(row, 2) === "إجمالي البلاغات");
  const issueWarehouses = readTable(rows, issueHeader);
  const issueHourly = findTable(rows, (row) => textAt(row, 1) === "الساعة" && row.some((cell) => cell === "إجمالي القطع المتخطاة"));
  const issueKpiHeader = findRow(rows, (row) => rowHas(row, "إجمالي القطع المتخطاة") && rowHas(row, "إجمالي بلاغات المشاكل"));
  const issueKpis = issueKpiHeader >= 0 ? rows[issueKpiHeader + 1] : [];
  const hotspotHeader = findRow(rows, (row) => textAt(row, 1).includes("موقع التخزين") && textAt(row, 2).includes("المستودع"));
  const hotspotTable = tableAtHeader(rows, hotspotHeader);
  const hotspots = hotspotTable.records;
  const palletHeader = findRow(rows, (row) => textAt(row, 1) === "كود الوجهة" && textAt(row, 2) === "اسم الدارك ستور");
  const palletTable = tableAtHeader(rows, palletHeader);
  const branchStaging = branchSection(rows);
  const pickers = pivotSection(rows, "العامل");
  const siteUpdateRow = rows.find((row) => row.some((cell) => cell === "آخر تحديث من الموقع")) || [];
  const siteUpdatedAt = textAt(siteUpdateRow, siteUpdateRow.indexOf("آخر تحديث من الموقع") + 1);
  const warehouseHourly = pivotSection(rows, "مخزن التجهيز");
  const warehouseStaff = pivotSection(rows, "عمالة المخزن");
  const pickIssueSection = locateSection(rows, "مؤشرات مشاكل ونواقص تجهيز الطلبات");
  const expirySection = locateSection(rows, "منتهية الصلاحية (Expired)");
  const issueTotalLine = rows.find((row) => row.some((cell) => cell === "إجمالي أعلى 8 مواقع"));
  const hotspotTotal = issueTotalLine || [];

  if (  !warehouses.records.length || !pickingHourly.records.length) {
    throw new Error(t("layoutChanged"));
  }

  return {
    main,
    warehouses: warehouses.records.map((row) => row.map((cell, index) => (index === 4 ? netRemaining(textAt(row, 4), textAt(row, 5)) : cell))),
    warehouseTotal: warehouses.total.map((cell, index) => (index === 4 ? netRemaining(textAt(warehouses.total, 4), textAt(warehouses.total, 5)) : cell)),
    pickingHourly,
    batch,
    batchHourly,
    crossdock,
    crossdockHourly,
    pipeline,
    stagingMetrics,
    dispatchHourly,
    issueKpis,
    issueWarehouses: issueWarehouses.records,
    issueWarehouseTotal: issueWarehouses.total,
    issueHourly,
    hotspots,
    hotspotTable,
    palletTable,
    branchStaging,
    pickers,
    siteUpdatedAt,
    warehouseHourly,
    warehouseStaff,
    issueSectionFound: pickIssueSection >= 0 && expirySection >= 0,
    date: dateFromRows(rows),
  };
}

function renderKpis(data) {
  const metrics = [
    { label: t("kpiRequired"), value: data.main.target, sub: `${t("hourlyTargetShort")} ${data.main.targetHourly || "—"}`, icon: "Σ", accent: colors.blue },
    { label: t("kpiCompleted"), value: data.main.completed, sub: t("completedThisShift"), icon: "✓", accent: colors.green },
    { label: t("kpiRemaining"), value: data.main.remaining, sub: t("toCompletePlan"), icon: "◷", accent: colors.amber },
    { label: t("kpiCompletion"), value: data.main.completion, sub: t("dailyPlan"), icon: "%", accent: colors.teal },
    { label: t("averageProductivity"), value: data.main.iph, sub: `${t("piecePerHour")} · ${data.main.workers || "—"} ${t("worker")}`, icon: "⌁", accent: colors.violet },
    { label: t("totalShortages"), value: data.main.shortages, sub: `${t("shortageRate")} ${data.main.shortageRate || "—"}`, icon: "!", accent: colors.red },
  ];
  $("#kpiGrid").innerHTML = metrics.map((metric, index) => {
    const raw = metric.value || "—";
    const suffix = String(raw).trim().endsWith("%") ? "%" : "";
    return `<article class="kpi-card" style="--accent:${metric.accent};--i:${index}"><div class="kpi-top"><span>${metric.label}</span><span class="kpi-icon">${metric.icon}</span></div><div class="kpi-value" data-count="${escapeHtml(raw)}" data-suffix="${suffix}" data-final="${escapeHtml(raw)}">${escapeHtml(raw)}</div><div class="kpi-sub">${metric.sub}</div></article>`;
  }).join("");
  countUpElements($("#kpiGrid"));

  const progress = percentValue(data.main.completion);
  $("#progressContent").innerHTML = `<div class="donut" style="background:conic-gradient(${colors.teal} ${progress}%, #26364b ${progress}% 100%)"><div class="donut-label"><strong>${escapeHtml(data.main.completion)}</strong><small>${t("complete")}</small></div></div><div class="progress-copy"><strong>${t("shiftProgress")}</strong><span>${t("progressSentence")} <b>${escapeHtml(data.main.completed)}</b> ${t("ofTotal")} <b>${escapeHtml(data.main.target)}</b> ${t("requiredUnits")}</span><span>${t("remaining")} <b>${escapeHtml(data.main.remaining)}</b> ${t("remainingUnits")}</span></div>`;
  $("#progressStats").innerHTML = [
    { label: t("workforce"), value: data.main.workers, icon: "♙", color: colors.blue },
    { label: t("productivityPerHour"), value: data.main.iph, icon: "⌁", color: colors.violet },
  ].map((item) => `<div class="mini-stat" style="--accent:${item.color}"><span class="mini-stat-icon">${item.icon}</span><div><small>${item.label}</small><strong>${escapeHtml(item.value || "—")}</strong></div></div>`).join("");
}

function renderWarehouseTable(data) {
  const search = $("#warehouseSearch").value.trim().toLowerCase();
  const filtered = sortWarehouseRows(data.warehouses.filter((row) => textAt(row, 1).toLowerCase().includes(search)));
  const maxima = [2, 3, 4, 5, 6].map((index) => Math.max(1, ...data.warehouses.map((row) => parseNumber(textAt(row, index)))));
  const barColors = [colors.blue, colors.green, colors.amber, colors.red, colors.violet];
  $("#warehouseRows").innerHTML = filtered.length ? filtered.map((row) => `<tr>
    <td class="warehouse-name">${escapeHtml(textAt(row, 1))}</td>
    ${[2, 3, 4, 5, 6].map((index, position) => barCell(textAt(row, index), maxima[position], barColors[position])).join("")}
    <td>${progressCell(textAt(row, 7))}</td></tr>`).join("") : `<tr><td colspan="7" class="empty-state">${t("noMatches")}</td></tr>`;
  $("#warehouseCount").textContent = locale === "ar"
    ? `${filtered.length} ${locale === "ar" ? "من" : "of"} ${data.warehouses.length} ${t("warehouseCount")}`
    : `${filtered.length} of ${data.warehouses.length} ${t("warehouseCount")}`;
  $("#warehouseTotal").textContent = `${t("overallTotal")}: ${textAt(data.warehouseTotal, 2)} ${t("required")} · ${textAt(data.warehouseTotal, 3)} ${t("done")}`;
}

function renderBarChart(rows, { labelIndex, actualIndex, targetIndex, activeIndex = -1, compact = false }) {
  if (!rows.length) return `<div class="empty-state">${t("noChartData")}</div>`;
  const id = `chart${(chartCounter += 1)}`;
  const width = 760;
  const height = compact ? 190 : 226;
  const margin = { top: 26, right: 10, bottom: 30, left: 10 };
  const chartHeight = height - margin.top - margin.bottom;
  const chartWidth = width - margin.left - margin.right;
  const baseline = margin.top + chartHeight;
  const peakIndex = rows.reduce((best, row, index) => (parseNumber(textAt(row, actualIndex)) > parseNumber(textAt(rows[best], actualIndex)) ? index : best), 0);
  const maxValue = niceCeiling(Math.max(1, ...rows.flatMap((row) => [parseNumber(textAt(row, actualIndex)), parseNumber(textAt(row, targetIndex))])));
  const average = rows.reduce((sum, row) => sum + parseNumber(textAt(row, actualIndex)), 0) / rows.length;
  const groupWidth = chartWidth / rows.length;
  const barWidth = Math.min(compact ? 14 : 17, groupWidth * .36);
  const yFor = (value) => baseline - chartHeight * (value / maxValue);
  const gridLines = [0, .25, .5, .75, 1].map((ratio) => {
    const y = margin.top + chartHeight * (1 - ratio);
    return `<line class="chart-grid" x1="${margin.left}" y1="${y}" x2="${width - margin.right}" y2="${y}"/><text class="chart-tick" x="${width - margin.right}" y="${y - 4}">${formatNumber(maxValue * ratio)}</text>`;
  }).join("");
  const averageLine = average > 0 ? `<line class="chart-avg" x1="${margin.left}" y1="${yFor(average)}" x2="${width - margin.right}" y2="${yFor(average)}"/><text class="chart-avg-label" x="${margin.left + 3}" y="${yFor(average) - 5}">${t("avgShort")} ${formatNumber(average)}</text>` : "";
  const bars = rows.map((row, index) => {
    const actual = parseNumber(textAt(row, actualIndex));
    const target = parseNumber(textAt(row, targetIndex));
    const label = escapeHtml(textAt(row, labelIndex));
    const center = margin.left + groupWidth * (index + .5);
    const actualY = yFor(actual);
    const targetY = yFor(target);
    const targetBar = target > 0 ? `<rect class="bar-target" x="${center + 1}" y="${targetY}" width="${barWidth}" height="${Math.max(1.5, baseline - targetY)}" rx="4"><title>${label} · ${t("targetLabel")} ${formatNumber(target)}</title></rect>` : "";
    const tipEntries = [[t("actual"), formatNumber(actual)]];
    if (target > 0) tipEntries.push([t("targetLabel"), formatNumber(target)], [t("completionRate"), `${((actual / target) * 100).toFixed(1)}%`]);
    if (activeIndex >= 0) tipEntries.push([t("activeStaff"), textAt(row, activeIndex)]);
    const peak = index === peakIndex && actual > 0 ? `<text class="chart-peak" x="${center}" y="${actualY - 7}">★ ${t("peakHour")}</text>` : "";
    return `<g class="bar-group${index === peakIndex ? " is-peak" : ""}" data-tip="${escapeHtml(chartTip(textAt(row, labelIndex), tipEntries))}"><rect class="bar-hit" x="${center - groupWidth / 2}" y="${margin.top}" width="${groupWidth}" height="${chartHeight}"/>${targetBar}<rect class="bar-actual" style="animation-delay:${index * 32}ms" x="${center - barWidth - 1}" y="${actualY}" width="${barWidth}" height="${Math.max(1.5, baseline - actualY)}" rx="4" fill="url(#${id})"><title>${label} · ${t("actual")} ${formatNumber(actual)}</title></rect>${peak}<text class="chart-label" x="${center}" y="${height - 10}">${label}</text></g>`;
  }).join("");
  return `<svg class="chart-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${compact ? t("chartContainerLabel") : t("chartHourlyLabel")}"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe900"/><stop offset="1" stop-color="#dfb400"/></linearGradient></defs>${gridLines}${averageLine}${bars}</svg>`;
}

function renderAreaChart(rows, { labelIndex, valueIndex }) {
  if (!rows.length) return `<div class="empty-state">${t("noChartData")}</div>`;
  const id = `chart${(chartCounter += 1)}`;
  const width = 760;
  const height = 200;
  const margin = { top: 18, right: 10, bottom: 30, left: 10 };
  const chartHeight = height - margin.top - margin.bottom;
  const chartWidth = width - margin.left - margin.right;
  const baseline = margin.top + chartHeight;
  const maxValue = niceCeiling(Math.max(1, ...rows.map((row) => parseNumber(textAt(row, valueIndex)))));
  const groupWidth = chartWidth / rows.length;
  const points = rows.map((row, index) => ({
    x: margin.left + groupWidth * (index + .5),
    y: baseline - chartHeight * (parseNumber(textAt(row, valueIndex)) / maxValue),
    value: parseNumber(textAt(row, valueIndex)),
    label: textAt(row, labelIndex),
  }));
  const line = smoothPath(points);
  const area = `${line} L ${points[points.length - 1].x} ${baseline} L ${points[0].x} ${baseline} Z`;
  const gridLines = [0, .5, 1].map((ratio) => {
    const y = margin.top + chartHeight * (1 - ratio);
    return `<line class="chart-grid" x1="${margin.left}" y1="${y}" x2="${width - margin.right}" y2="${y}"/><text class="chart-tick" x="${width - margin.right}" y="${y - 4}">${formatNumber(maxValue * ratio)}</text>`;
  }).join("");
  const dots = points.map((point, index) => `<circle class="area-dot" style="animation-delay:${index * 34}ms" cx="${point.x}" cy="${point.y}" r="3.4"/>`).join("");
  const hits = points.map((point) => `<rect class="bar-hit" x="${point.x - groupWidth / 2}" y="${margin.top}" width="${groupWidth}" height="${chartHeight}" data-tip="${escapeHtml(chartTip(point.label, [[t("totalContainerFlow"), formatNumber(point.value)]]))}"/>`).join("");
  const labels = points.map((point) => `<text class="chart-label" x="${point.x}" y="${height - 10}">${escapeHtml(point.label)}</text>`).join("");
  return `<svg class="chart-svg area-chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="${t("chartContainerLabel")}"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#62d087" stop-opacity=".4"/><stop offset="1" stop-color="#62d087" stop-opacity="0"/></linearGradient></defs>${gridLines}<path class="area-fill" d="${area}" fill="url(#${id})"/><path class="area-line" d="${line}"/>${dots}${hits}${labels}</svg>`;
}

function renderHourly(data) {
  const rows = hourlyView(data.pickingHourly)?.records || [];
  const dispatchRows = hourlyView(data.dispatchHourly)?.records || [];
  $("#hourlyChart").innerHTML = renderBarChart(rows, { labelIndex: 1, actualIndex: 3, targetIndex: hourTargetIndex(data.pickingHourly), activeIndex: 4 });
  const met = rows.filter((row) => parseNumber(textAt(row, 3)) >= parseNumber(textAt(row, hourTargetIndex(data.pickingHourly))) && parseNumber(textAt(row, hourTargetIndex(data.pickingHourly))) > 0).length;
  $("#hourlyNote").textContent = `${met} ${t("metHours")}`;
  $("#dispatchChart").innerHTML = renderAreaChart(dispatchRows, { labelIndex: 1, valueIndex: 7 });
  renderDataTable("#pickingHourlyTable", t("pickingHourlyDetails"), data.pickingHourly, { hourly: true });
  renderDataTable("#dispatchHourlyTable", t("dispatchHourlyDetails"), data.dispatchHourly, { hourly: true });
  renderDataTable("#issueHourlyTable", t("issuesHourlyDetails"), data.issueHourly, { hourly: true });
  renderDataTable("#hotspotFullTable", t("hotspotDetails"), data.hotspotTable);
  renderPalletTable(data);
  renderStagingMetrics(data);
  renderSortingTables(data);
}

// Branches with closed pallets come first; the per-branch tote breakdown stays in the hourly report.
function renderPalletTable(data) {
  const rows = (data.branchStaging.records.length
    ? data.branchStaging.records.map((row) => [textAt(row, 2), textAt(row, 6)])
    : data.palletTable.records.map((row) => [textAt(row, 2), textAt(row, 3)]))
    .sort((left, right) => parseNumber(right[1]) - parseNumber(left[1]) || left[0].localeCompare(right[0]));
  const total = rows.reduce((sum, row) => sum + parseNumber(row[1]), 0);
  const body = rows.map(([name, count]) => `<tr><td class="code-cell">${escapeHtml(name)}</td><td class="numeric${parseNumber(count) ? "" : " is-zero"}">${escapeHtml(count || "0")}</td></tr>`).join("")
    || `<tr><td colspan="2" class="empty-state">${t("noChartData")}</td></tr>`;
  $("#palletTable").innerHTML = `<article class="panel table-panel detail-panel"><div class="panel-heading detail-heading"><div><span class="panel-icon blue">▤</span><div><h3>${t("closedPalletsByBranch")}</h3><p>${t("sheetDataNote")}</p></div></div></div><div class="table-scroll detail-table-scroll"><table><thead><tr><th>${t("branchCol")}</th><th>${t("closedPallets")}</th></tr></thead><tbody>${body}</tbody><tfoot><tr><td>${t("overallTotal")}</td><td class="numeric">${formatNumber(total)}</td></tr></tfoot></table></div></article>`;
}

// One table per sorting type; the hour-by-hour breakdown per warehouse lives in the heatmap right below.
function renderSortingTables(data) {
  const sections = [
    { title: t("batchWarehouseSummary"), summary: data.batch?.table },
    { title: t("crossdockWarehouseSummary"), summary: data.crossdock?.table },
  ];
  $("#sortingTables").innerHTML = sections.map(() => '<div class="embedded-table"></div>').join("");
  const embedded = $("#sortingTables").querySelectorAll(".embedded-table");
  sections.forEach((section, index) => renderDataTable(embedded[index], section.title, section.summary));
}

function renderStagingMetrics(data) {
  const section = data.stagingMetrics;
  if (!section) {
    $("#stagingKpis").innerHTML = "";
    return;
  }
  const metricDefinitions = [
    { header: "حاويات بانتظار الاستيج", label: t("pendingStaging"), color: colors.amber },
    { header: "إجمالي قطع بانتظار الاستيج", label: t("pendingPieces"), color: colors.blue },
    { header: "حاويات تم استيجها (Release)", label: t("stagedRelease"), color: colors.teal },
    { header: "سجلات الاستيج للإفراج", label: t("stagingRecords"), color: colors.violet },
    { header: "حاويات جاهزة للشحن", label: t("readyDispatch"), color: colors.green },
    { header: "بالتات مقفلة للشحن", label: t("closedPallets"), color: colors.red },
  ];
  $("#stagingKpis").innerHTML = `<div class="section-heading logistics-heading"><h3>${t("stagingKpisTitle")}</h3></div><div class="logistics-kpi-grid">${metricDefinitions.map((metric) => {
    const index = section.labels.findIndex((header) => header.includes(metric.header));
    return `<div class="logistics-kpi" style="--accent:${metric.color}"><small>${metric.label}</small><strong>${escapeHtml(index >= 0 ? textAt(section.values, index) : "—")}</strong></div>`;
  }).join("")}</div>`;
}

function renderWorkflowCard({ title, description, section, icon, accent, metrics, progress }) {
  if (!section) return "";
  const percent = parseNumber(progress || "0");
  return `<article class="workflow-card">
    <div class="workflow-card-top"><div class="workflow-title"><span class="panel-icon" style="background:color-mix(in srgb, ${accent} 16%, transparent);color:${accent}">${icon}</span><div><h3>${title}</h3><p>${description}</p></div></div><span class="workflow-status">${t("sheetConnected")}</span></div>
    <div class="workflow-metrics">${metrics.map((metric) => `<div class="workflow-metric"><small>${metric.label}</small><strong>${escapeHtml(metric.value || "—")}</strong></div>`).join("")}</div>
    <div class="workflow-card-bottom"><span>${t("progressRate")}</span><div class="workflow-progress"><div class="percent-track"><div class="percent-fill" style="width:${Math.min(Math.max(percent, 0), 100)}%;background:${accent}"></div></div><strong>${escapeHtml(progress || "—")}</strong></div></div>
  </article>`;
}

function renderWorkflows(data) {
  const batch = data.batch;
  const crossdock = data.crossdock;
  $("#workflowCards").innerHTML = [
    renderWorkflowCard({
      title: t("batches"),
      description: t("batchSubtitle"),
      section: batch,
      icon: "✓",
      accent: colors.teal,
      metrics: [
        { label: t("done"), value: getLabelMetric(batch, "كمية الفرز المنجز") },
        { label: t("inProgress"), value: getLabelMetric(batch, "كمية قيد الفرز") },
        { label: t("pending"), value: getLabelMetric(batch, "كمية المعلق") },
      ],
      progress: batch?.table?.total ? textAt(batch.table.total, 7) : "",
    }),
    renderWorkflowCard({
      title: t("crossDock"),
      description: t("crossDockSubtitle"),
      section: crossdock,
      icon: "⇄",
      accent: colors.violet,
      metrics: [
        { label: t("done"), value: getLabelMetric(crossdock, "كمية الفرز المنجز") },
        { label: t("inProgress"), value: getLabelMetric(crossdock, "كمية قيد الفرز") },
        { label: t("pending"), value: getLabelMetric(crossdock, "كمية المعلق") },
      ],
      progress: crossdock?.table?.total ? textAt(crossdock.table.total, 7) : "",
    }),
  ].join("");

  const stageColors = [colors.amber, colors.blue, colors.green];
  const pipelineTotal = data.pipeline.reduce((sum, row) => sum + parseNumber(textAt(row, 4)), 0);
  const stageNames = [t("pendingStaging"), t("stagedRelease"), t("readyDispatch")];
  $("#pipelineContent").innerHTML = data.pipeline.length ? `<div class="pipeline-stages">${data.pipeline.map((row, index) => {
    const percent = parseNumber(textAt(row, 6));
    const stageName = stageNames[index] || textAt(row, 1).replace(/^\d+\.\s*/, "");
    return `<div class="pipeline-stage" style="--accent:${stageColors[index]}"><div class="pipeline-stage-title"><i class="stage-dot"></i>${escapeHtml(stageName)}</div><span class="pipeline-stage-value">${escapeHtml(textAt(row, 3))} ${t("containers")}</span><small>${escapeHtml(textAt(row, 4))} ${index === 1 ? t("recordsWord") : t("units")}</small><div class="pipeline-track"><div class="pipeline-fill" style="width:${Math.max(0, Math.min(percent, 100))}%;background:${stageColors[index]}"></div></div></div>`;
  }).join("")}<div class="table-foot"><span>${t("totalUnitsRecorded")}</span><span>${formatNumber(pipelineTotal)}</span></div></div>` : `<div class="empty-state">${t("noPipelineData")}</div>`;
}

function renderIssues(data) {
  const issueKpis = [
    { label: t("skippedPieces"), value: textAt(data.issueKpis, 1), icon: "!", accent: colors.red },
    { label: t("issueReports"), value: textAt(data.issueKpis, 3), icon: "▤", accent: colors.amber },
    { label: t("missingPieces"), value: textAt(data.issueKpis, 5), icon: "⌕", accent: "#ff9c67" },
    { label: t("damagedPieces"), value: textAt(data.issueKpis, 7), icon: "×", accent: colors.red },
    { label: t("expiredPieces"), value: textAt(data.issueKpis, 9), icon: "◷", accent: colors.violet },
    { label: t("affectedLocations"), value: textAt(data.issueKpis, 11), icon: "⌖", accent: colors.blue },
  ];
  $("#issueKpis").innerHTML = issueKpis.map((metric) => `<div class="issue-kpi" style="--accent:${metric.accent}"><span class="issue-kpi-icon">${metric.icon}</span><div><small>${metric.label}</small><strong>${escapeHtml(metric.value || "—")}</strong></div></div>`).join("");
  const issueMax = [2, 3, 4, 6].map((index) => Math.max(1, ...data.issueWarehouses.map((row) => (index === 4
    ? parseNumber(textAt(row, 4)) + parseNumber(textAt(row, 5))
    : parseNumber(textAt(row, index))))));
  $("#issueWarehouseRows").innerHTML = data.issueWarehouses.map((row) => `<tr><td class="warehouse-name">${escapeHtml(textAt(row, 1))}</td>${barCell(textAt(row, 2), issueMax[0], colors.amber)}${barCell(textAt(row, 3), issueMax[1], "#ff9c67")}${barCell(formatNumber(parseNumber(textAt(row, 4)) + parseNumber(textAt(row, 5))), issueMax[2], colors.red)}${barCell(textAt(row, 6), issueMax[3], colors.violet)}<td>${progressCell(textAt(row, 7), colors.red)}</td></tr>`).join("");
  const issueTotalFoot = $("#issueWarehouseRows").closest("table").tFoot || $("#issueWarehouseRows").closest("table").createTFoot();
  issueTotalFoot.replaceChildren();
  const issueTotalRow = issueTotalFoot.insertRow();
  [
    [1, t("overallTotal")], [2, textAt(data.issueWarehouseTotal, 2)],
    [3, textAt(data.issueWarehouseTotal, 3)],
    [4, formatNumber(parseNumber(textAt(data.issueWarehouseTotal, 4)) + parseNumber(textAt(data.issueWarehouseTotal, 5)))],
    [5, textAt(data.issueWarehouseTotal, 6)], [6, progressCell(textAt(data.issueWarehouseTotal, 7), colors.red)],
  ].forEach(([index, value]) => {
    const cell = issueTotalRow.insertCell();
    cell.className = index === 1 ? "warehouse-name" : "numeric";
    if (index === 6) cell.innerHTML = value;
    else cell.textContent = value;
  });
  $("#hotspotRows").innerHTML = data.hotspots.length ? data.hotspots.map((row, index) => {
    const location = escapeHtml(textAt(row, 1));
    const context = `${escapeHtml(textAt(row, 2))} · ${escapeHtml(textAt(row, 3))}`;
    return `<div class="hotspot-row"><span class="hotspot-rank">${index + 1}</span><span class="hotspot-location" title="${location}">${location}</span><span class="hotspot-meta"><strong title="${context}">${context}</strong><span>${reportsCountLabel(parseNumber(textAt(row, 4)))} · ${escapeHtml(textAt(row, 6))}</span></span><span class="hotspot-qty"><strong>${unitsCountLabel(parseNumber(textAt(row, 5)))}</strong><small>${t("share")} ${escapeHtml(textAt(row, 7))}</small></span></div>`;
  }).join("") : `<div class="empty-state">${t("noLocations")}</div>`;
}

const pickerFilter = { types: null, shift: "all", status: "all", sort: "units", search: "", from: null, to: null };
try {
  const savedTypes = JSON.parse(localStorage.getItem("pickerTypes") || "null");
  if (Array.isArray(savedTypes)) {
    const valid = savedTypes.filter((type) => PICKING_TYPES.some(([key]) => key === type));
    pickerFilter.types = valid.length && valid.length < PICKING_TYPES.length ? valid : null;
  }
} catch (error) {
  // Private windows can refuse storage; every type is shown then.
}

function fillSelect(select, options, value) {
  select.innerHTML = options.map(([key, label]) => `<option value="${escapeHtml(key)}"${key === value ? " selected" : ""}>${escapeHtml(label)}</option>`).join("");
}

function pickerStatusPill(picker) {
  if (picker.share > 0) return `<span class="picker-pill is-${picker.met ? "good" : "bad"}">${escapeHtml(t(picker.met ? "metStatus" : "missStatus"))}</span>`;
  if (picker.openUnits) return `<span class="picker-pill is-open" title="${escapeHtml(t("pkNowOnly"))}">${escapeHtml(t("hourOpen"))}</span>`;
  return "—";
}

function pickerRateBar(picker) {
  if (!(picker.share > 0)) return `<span class="picker-muted">—</span>`;
  const percent = Math.round(picker.rate * 100);
  const tone = picker.met ? colors.green : percent >= 75 ? colors.amber : colors.red;
  return `<span class="picker-rate"><span class="picker-rate-track"><i style="width:${Math.min(100, percent)}%;background:${tone}"></i></span><b>${percent}%</b></span>`;
}

// Reads a search box that takes one name or user, or several: separated by commas or lines, or users pasted with spaces.
// `has` tests a picker; `missing` lists the terms that match nobody, when more than one was asked for.
function pickerSearch(text) {
  const parts = String(text).toLowerCase().split(/[,;،\n\t]+/).map((part) => part.trim().replace(/\s+/g, " ")).filter(Boolean);
  // A name can hold spaces, so words are split only when every one of them looks like a user (letters and digits).
  const terms = [...new Set(parts.flatMap((part) => { const words = part.split(" "); return words.every((word) => /\d/.test(word)) ? words : [part]; }).map((term) => (/\d.*@/.test(term) ? term.split("@")[0] : term)))];
  const hit = (term, user, name) => user.toLowerCase().includes(term) || String(name || "").toLowerCase().includes(term);
  return {
    has: (user, name) => !terms.length || terms.some((term) => hit(term, user, name)),
    missing: (people) => (terms.length > 1 ? terms.filter((term) => !people.some(({ user, name }) => hit(term, user, name))) : []),
  };
}

// A search box drops line breaks from pasted text and would glue the users together, so they become commas first.
function pasteAsList(event) {
  const text = event.clipboardData?.getData("text") || "";
  if (!/[\r\n\t]/.test(text.trim())) return;
  event.preventDefault();
  const box = event.target;
  box.setRangeText(text.trim().split(/[\r\n\t]+/).map((part) => part.trim()).filter(Boolean).join(", "), box.selectionStart, box.selectionEnd, "end");
  box.dispatchEvent(new Event("input"));
}

function pickerNameCell(picker, rank) {
  return `<a class="picker-name picker-link" href="${pickerHref(picker.user)}" title="${escapeHtml(picker.fullName || picker.user)}">${rank ? `<span class="picker-rank-no">${rank}</span>` : ""}<span><strong>${escapeHtml(picker.name || picker.user)}</strong><small>${escapeHtml(picker.user)}</small></span></a>`;
}

const WAREHOUSE_STORAGE_KEY = "pickerWarehouses";
let selectedCodes = null;
// "All" clicked while every warehouse was ticked: the menu shows nothing ticked and waits for a pick;
// the page keeps every warehouse until then, and closing the menu with nothing picked changes nothing.
let warehouseMenuCleared = false;
let planMenuCleared = false;
let pickerExport = null;
let offeredCodes = [];
const openSummaries = new Set();

// The warehouse filter offers the site's warehouses that have work today, or the sheet's when the site figures are missing.
function availableCodes(view) {
  const live = liveData ? liveData.codes.filter((code) => liveData.value("total_qty", code) > 0) : [];
  if (live.length) return live;
  return [...new Set(view.warehouses.map((item) => item.code).filter(Boolean))].sort();
}

function syncSelection(codes) {
  offeredCodes = codes;
  if (!selectedCodes) {
    let saved = null;
    try {
      saved = JSON.parse(localStorage.getItem(WAREHOUSE_STORAGE_KEY) || "null");
    } catch (error) {
      saved = null;
    }
    selectedCodes = new Set(Array.isArray(saved) ? saved : codes);
  }
  [...selectedCodes].forEach((code) => {
    if (!codes.includes(code)) selectedCodes.delete(code);
  });
  if (!selectedCodes.size) codes.forEach((code) => selectedCodes.add(code));
}

function saveSelection() {
  try {
    localStorage.setItem(WAREHOUSE_STORAGE_KEY, JSON.stringify([...selectedCodes]));
  } catch (error) {
    // Private windows can refuse storage; the choice then lasts until the page closes.
  }
}

// null means every offered warehouse is chosen, so the site's own "all" figures can be used as they are.
function selectedKeys() {
  if (!selectedCodes || offeredCodes.every((code) => selectedCodes.has(code))) return null;
  return [...selectedCodes].map(warehouseKey);
}

function selectionLabel() {
  return selectedKeys() ? [...selectedCodes].join(", ") : t("pkAllWarehouses");
}

// Sums the site's per-warehouse cards for the chosen warehouses. IPH cannot be added up, so for
// several warehouses it is rebuilt from each one's units and IPH, which is close to the site's figure.
function liveSelection() {
  if (!liveData) return null;
  const codes = selectedKeys() ? [...selectedCodes] : null;
  const value = (metric) => (codes ? codes.reduce((total, code) => total + liveData.value(metric, code), 0) : liveData.value(metric, "ALL"));
  const iph = (pickedMetric, iphMetric) => {
    if (!codes) return { value: liveData.value(iphMetric, "ALL"), approx: false };
    if (codes.length === 1) return { value: liveData.value(iphMetric, codes[0]), approx: false };
    const hours = codes.reduce((total, code) => {
      const rate = liveData.value(iphMetric, code);
      return total + (rate ? liveData.value(pickedMetric, code) / rate : 0);
    }, 0);
    return { value: hours ? value(pickedMetric) / hours : 0, approx: true };
  };
  return { value, iph };
}

function summaryPercent(part, total, tone) {
  const percent = total ? (part / total) * 100 : 0;
  return `<span class="summary-pill is-${tone}">${percent > 0 && percent < 1 ? "<1%" : `${Math.round(percent)}%`}</span>`;
}

// The four cards copy Minutes Central's Picking Summary, including what each one opens up to show.
function renderSiteSummary(data) {
  const live = liveSelection();
  const day = /^\d{4}-\d{2}-\d{2}$/.test(data.date || "") ? new Date(`${data.date}T12:00:00`) : null;
  $("#summaryDate").textContent = day ? new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" }).format(day) : data.date || "—";
  if (!live) {
    $("#pickerSummary").innerHTML = `<div class="empty-state">${t("pkNoLive")}</div>`;
    return;
  }
  const number = (metric) => formatNumber(live.value(metric));
  const rate = ({ value, approx }) => (value ? `${approx ? "≈" : ""}${formatNumber(value)}` : "—");
  const types = (prefix) => [["Multi Store Picking", number(`${prefix}_multi_store`)], ["Batch Dynamic", number(`${prefix}_batch_dynamic`)], ["Batch Static", number(`${prefix}_batch_static`)]];
  const total = live.value("total_qty");
  const cards = [
    { key: "pending", title: "Qty Pending for assignment", value: live.value("pending_qty"), pill: summaryPercent(live.value("pending_qty"), total, "warn"), chip: "", details: [["Pending Reservation", number("pending_reservation")], ["OOS", number("oos")], ...types("pending")] },
    { key: "progress", title: "Qty in Progress", value: live.value("in_progress_qty"), pill: summaryPercent(live.value("in_progress_qty"), total, "info"), chip: `Active Pickers: ${number("active_pickers")}`, details: types("in_progress") },
    { key: "completed", title: "Qty Completed", value: live.value("picked_qty"), pill: summaryPercent(live.value("picked_qty"), total, "good"), chip: `IPH:${rate(live.iph("picked_qty", "iph"))}`, details: [...types("picked"), ["IPH Multi Store", rate(live.iph("picked_multi_store", "iph_multi_store"))], ["IPH Batch Dynamic", rate(live.iph("picked_batch_dynamic", "iph_batch_dynamic"))], ["IPH Batch Static", rate(live.iph("picked_batch_static", "iph_batch_static"))]] },
    { key: "total", title: "Total Qty", value: total, pill: "", chip: "ATS/Manual", details: [["ATS", number("ats_qty")], ["Manual", number("manual_qty")], ["Cancelled", number("cancelled_qty")]] },
  ];
  $("#pickerSummary").innerHTML = cards.map((card) => {
    const open = openSummaries.has(card.key);
    return `<article class="summary-card${open ? " is-open" : ""}">
      <button class="summary-head" type="button" data-summary="${card.key}" aria-expanded="${open}"><span>${escapeHtml(card.title)}</span><span class="summary-chevron" aria-hidden="true">⌄</span></button>
      <div class="summary-value"><strong>${formatNumber(card.value)}</strong>${card.pill}</div>
      ${card.chip ? `<span class="summary-chip">${escapeHtml(card.chip)}</span>` : ""}
      <dl class="summary-details">${card.details.map(([label, value]) => `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`).join("")}</dl>
    </article>`;
  }).join("");
}

function typesLabel() {
  return pickerFilter.types ? pickerFilter.types.map((type) => PICKING_TYPE_SHORT[type]).join(", ") : t("pkAllTypes");
}

// The type filter needs the per-job rows; without them the page falls back to the sheet's totals and hides it.
function renderTypePicker() {
  $("#typePicker").hidden = !liveJobs;
  $("#typeButtonLabel").textContent = typesLabel();
  const chosen = pickerFilter.types || PICKING_TYPES.map(([type]) => type);
  $("#typeMenu").innerHTML = `<label class="wh-option wh-option-all"><input type="checkbox" data-type="all"${pickerFilter.types ? "" : " checked"}><span>${escapeHtml(t("pkAllTypes"))}</span></label>${PICKING_TYPES.map(([type, label]) => `<label class="wh-option"><input type="checkbox" data-type="${type}"${chosen.includes(type) ? " checked" : ""}><span>${escapeHtml(label)}</span></label>`).join("")}`;
}

function renderWarehousePicker() {
  const all = offeredCodes.every((code) => selectedCodes.has(code));
  $("#warehouseButtonLabel").textContent = all ? offeredCodes.join(", ") : [...selectedCodes].join(", ");
  const ticked = (code) => !warehouseMenuCleared && selectedCodes.has(code);
  const qty = (code) => (liveData ? formatNumber(liveData.value("total_qty", code)) : "");
  $("#warehouseMenu").innerHTML = `<label class="wh-option wh-option-all"><input type="checkbox" data-code="all"${all && !warehouseMenuCleared ? " checked" : ""}><span>${escapeHtml(t("pkAllWarehouses"))}</span></label>${offeredCodes.map((code) => `<label class="wh-option"><input type="checkbox" data-code="${escapeHtml(code)}"${ticked(code) ? " checked" : ""}><span>${escapeHtml(code)}</span><small>${qty(code)}</small></label>`).join("")}`;
}

// Every part of the page follows the warehouse choice; the hour range applies to picker output only.
function renderPickersPage(data, { animate = true } = {}) {
  // Shifts and the hour range come from the whole day so a narrow range never hides its own options.
  const day = pickerProductivity(data, { allHours: true });
  const dayHours = day.hours;
  if (!dayHours.includes(pickerFilter.from)) pickerFilter.from = dayHours[0] ?? null;
  if (!dayHours.includes(pickerFilter.to)) pickerFilter.to = dayHours[dayHours.length - 1] ?? null;
  if (pickerFilter.from !== null && pickerFilter.to !== null && pickerFilter.from > pickerFilter.to) pickerFilter.to = pickerFilter.from;
  const view = pickerProductivity(data, { allHours: true, from: pickerFilter.from, to: pickerFilter.to });
  const { hours, isOpen } = view;
  syncSelection(availableCodes(day));
  const keys = selectedKeys();
  renderWarehousePicker();
  renderSiteSummary(data);
  renderTypePicker();

  const shiftKeys = [...new Set(day.pickers.filter((picker) => picker.worked > 0 || picker.openUnits > 0).map((picker) => picker.shiftKey).filter(Boolean))].sort();
  const hourOptions = dayHours.map((hour) => [String(hour), formatHour(hour)]);
  fillSelect($("#pickerFrom"), hourOptions, String(pickerFilter.from));
  fillSelect($("#pickerTo"), hourOptions, String(pickerFilter.to));

  const remaining = warehouseRemaining(view, keys);
  const soleKey = keys && keys.length === 1 ? keys[0] : null;
  $("#pickerRemaining").innerHTML = remaining.length ? remaining.map((item) => {
    const percent = item.required ? Math.min(100, Math.round((item.done / item.required) * 100)) : 0;
    return `<button class="remaining-card${soleKey === item.key ? " active" : ""}" type="button" data-warehouse="${escapeHtml(item.code || item.key)}">
      <span class="remaining-top"><strong>${escapeHtml(item.key)}</strong><span>${percent}%</span></span>
      <span class="remaining-value">${formatNumber(item.remaining)}</span>
      <span class="remaining-sub">${escapeHtml(t("remaining"))} · ${escapeHtml(t("pkOfRequired"))} ${formatNumber(item.required)}${item.oos ? ` · OOS ${formatNumber(item.oos)}` : ""}</span>
      <span class="remaining-track"><i style="width:${percent}%"></i></span>
      <span class="remaining-foot">${item.active ? `${formatNumber(item.active)} ${escapeHtml(t("pkStatusActive"))} · <b>${formatNumber(item.perActive)}</b> ${escapeHtml(t("pkPerActive"))}` : escapeHtml(t("pkNoneActive"))}</span>
    </button>`;
  }).join("") : `<div class="empty-state">${t("pkNoData")}</div>`;

  const inScope = pickerScope(view, { keys });
  const scored = inScope.filter((picker) => picker.share > 0);
  const onTarget = scored.filter((picker) => picker.met).length;
  const closedUnits = inScope.reduce((total, picker) => total + picker.units, 0);
  const openUnits = inScope.reduce((total, picker) => total + picker.openUnits, 0);
  const pickerHours = inScope.reduce((total, picker) => total + picker.worked, 0);
  // The site's Active Pickers cover every picking type, so a type filter counts from the jobs instead.
  const siteActive = liveData && !pickerFilter.types;
  const activeNow = siteActive ? remaining.reduce((total, item) => total + item.active, 0) : inScope.filter((picker) => picker.openUnits > 0).length;
  const metrics = [
    { label: t("pkKpiActive"), value: formatNumber(activeNow), sub: keys ? escapeHtml(keys.join(" · ")) : t("pkKpiPickersSub"), icon: "◉", accent: colors.teal },
    { label: t("pkKpiUnits"), value: formatNumber(closedUnits + openUnits), sub: `<strong>${formatNumber(openUnits)}</strong> ${t("pkKpiUnitsSub")}`, icon: "✓", accent: colors.green },
    { label: t("pkKpiIph"), value: pickerHours ? formatNumber(closedUnits / pickerHours) : "—", sub: t("pkKpiIphSub"), icon: "⌁", accent: colors.violet },
    { label: t("pkKpiMet"), value: formatNumber(onTarget), sub: `${t("pkOfScored")} <strong>${formatNumber(scored.length)}</strong>`, icon: "▲", accent: colors.green },
    { label: t("pkKpiMissed"), value: formatNumber(scored.length - onTarget), sub: t("pkKpiMissedSub"), icon: "!", accent: colors.red },
  ];
  $("#pickerKpis").innerHTML = metrics.map((metric, index) => `<article class="kpi-card" style="--accent:${metric.accent};--i:${index}"><div class="kpi-top"><span>${metric.label}</span><span class="kpi-icon">${metric.icon}</span></div><div class="kpi-value" data-count="${escapeHtml(metric.value)}" data-final="${escapeHtml(metric.value)}">${escapeHtml(metric.value)}</div><div class="kpi-sub">${metric.sub}</div></article>`).join("");
  if (animate) countUpElements($("#pickerKpis"));

  fillSelect($("#pickerShift"), [["all", t("pkAllShifts")], ...shiftKeys.map((key) => [key, shiftLabel(key)])], pickerFilter.shift);
  fillSelect($("#pickerStatus"), [["all", t("pkAllStatus")], ["met", t("metStatus")], ["missed", t("missStatus")], ["active", t("pkStatusActive")]], pickerFilter.status);
  fillSelect($("#pickerSort"), [["units", t("pkSortUnits")], ["iph", t("pkSortIph")], ["rate", t("pkSortRate")], ["low", t("pkSortLow")], ["name", t("pkSortName")]], pickerFilter.sort);

  const list = inScope.filter((picker) => {
    if (pickerFilter.shift !== "all" && picker.shiftKey !== pickerFilter.shift) return false;
    if (pickerFilter.status === "met" && !(picker.share > 0 && picker.met)) return false;
    if (pickerFilter.status === "missed" && !(picker.share > 0 && !picker.met)) return false;
    if (pickerFilter.status === "active" && !picker.openUnits) return false;
    return true;
  });
  const unscoredLast = (picker) => (picker.share > 0 ? 0 : 1);
  const sorters = {
    units: (left, right) => right.units + right.openUnits - left.units - left.openUnits,
    iph: (left, right) => right.iph - left.iph,
    rate: (left, right) => unscoredLast(left) - unscoredLast(right) || right.rate - left.rate,
    low: (left, right) => unscoredLast(left) - unscoredLast(right) || left.rate - right.rate,
    name: (left, right) => (left.name || left.user).localeCompare(right.name || right.user),
  };
  list.sort(sorters[pickerFilter.sort] || sorters.units);
  const lines = hourLines(view, keys);
  const columns = view.warehouses.filter((item) => (!keys || keys.includes(item.key)) && lines.some((line) => line.byWarehouse.get(item.key))).map((item) => item.key);
  // The search narrows the table and its Excel file only; each picker keeps their place in the full order.
  const search = pickerSearch(pickerFilter.search);
  const shown = list.map((picker, index) => ({ picker, rank: index + 1 })).filter(({ picker }) => search.has(picker.user, `${picker.name} ${picker.fullName}`));
  pickerExport = { list: shown.map(({ picker }) => picker), hours, lines, columns };

  const rankItem = (picker, index, value, unit, tone) => `<div class="picker-rank-item">${pickerNameCell(picker, index + 1)}<span class="picker-rank-meta">${escapeHtml(picker.warehouse)}</span><span class="picker-rank-value" style="--tone:${tone}"><strong>${value}</strong><small>${escapeHtml(unit)}</small></span></div>`;
  const top = list.filter((picker) => picker.worked > 0).sort(sorters.iph).slice(0, 5);
  const bottom = list.filter((picker) => picker.share > 0).sort(sorters.low).slice(0, 5);
  $("#pickerTop").innerHTML = top.length ? top.map((picker, index) => rankItem(picker, index, formatNumber(picker.iph), t("pkPerHour"), colors.green)).join("") : `<div class="empty-state">${t("pkNoData")}</div>`;
  $("#pickerBottom").innerHTML = bottom.length ? bottom.map((picker, index) => rankItem(picker, index, `${Math.round(picker.rate * 100)}%`, `${formatNumber(picker.units)} / ${formatNumber(picker.share)}`, picker.met ? colors.green : colors.red)).join("") : `<div class="empty-state">${t("pkNoData")}</div>`;

  // "Working now" comes from the site's Active Pickers when its figures are loaded.
  const activeOf = new Map(remaining.map((item) => [item.key, item.active]));
  const tableKeys = [...new Set(view.pickers.filter((picker) => (picker.worked > 0 || picker.openUnits > 0) && (!keys || keys.includes(picker.warehouse))).map((picker) => picker.warehouse))].sort();
  const summaryLine = (label, group, active) => {
    const groupScored = group.filter((picker) => picker.share > 0);
    const groupMet = groupScored.filter((picker) => picker.met).length;
    const groupHours = group.reduce((total, picker) => total + picker.worked, 0);
    const groupUnits = group.reduce((total, picker) => total + picker.units, 0);
    return `<td class="warehouse-name">${escapeHtml(label)}</td><td>${formatNumber(active)}</td><td>${formatNumber(groupUnits + group.reduce((total, picker) => total + picker.openUnits, 0))}</td><td>${groupHours ? formatNumber(groupUnits / groupHours) : "—"}</td><td class="picker-good">${formatNumber(groupMet)}</td><td class="picker-bad">${formatNumber(groupScored.length - groupMet)}</td>`;
  };
  const warehouseActive = (key, group) => (siteActive ? activeOf.get(key) || 0 : group.filter((picker) => picker.openUnits > 0).length);
  $("#pickerWarehouses").innerHTML = tableKeys.length
    ? `<table class="picker-summary"><thead><tr><th>${t("warehouse")}</th><th>${t("pkStatusActive")}</th><th>${t("pkDone")}</th><th>${t("pkPerHour")}</th><th>${t("pkMetCol")}</th><th>${t("pkMissedCol")}</th></tr></thead><tbody>${tableKeys.map((key) => {
      const group = pickerScope(view, { keys: [key] });
      return `<tr>${summaryLine(key, group, warehouseActive(key, group))}</tr>`;
    }).join("")}</tbody><tfoot><tr>${summaryLine(t("overallTotal"), inScope, activeNow)}</tr></tfoot></table>`
    : `<div class="empty-state">${t("pkNoData")}</div>`;

  const hourCell = (cell) => {
    if (!cell) return `<td class="picker-hour"></td>`;
    if (cell.open) return `<td class="picker-hour"><span class="picker-hit is-open"><b>${formatNumber(cell.picked)}</b><small>${escapeHtml(t("hourOpenShort"))}</small></span></td>`;
    return `<td class="picker-hour"><span class="picker-hit is-${cell.met ? "good" : "bad"}"><b>${formatNumber(cell.picked)}</b><small>${cell.required ? formatNumber(cell.required) : "—"}</small></span></td>`;
  };
  const head = `<thead><tr><th class="picker-sticky">${t("pkPicker")}</th><th>${t("warehouseShort")}</th><th>${t("shiftCol")}</th><th>${t("pkTypeCol")}</th><th>${t("pkHours")}</th><th>${t("pkDone")}</th><th>${t("pkRequired")}</th><th>${t("pkRate")}</th><th>${t("pkPerHour")}</th><th>${t("statusCol")}</th>${hours.map((hour) => `<th class="picker-hour${isOpen(hour) ? " is-open" : ""}">${formatHour(hour)}</th>`).join("")}</tr></thead>`;
  const body = shown.map(({ picker, rank }) => `<tr><td class="picker-sticky">${pickerNameCell(picker, rank)}</td><td>${escapeHtml(picker.warehouse)}</td><td>${escapeHtml(picker.shift)}</td><td class="picker-type">${escapeHtml(typeLabel(picker.types))}</td><td>${formatNumber(picker.worked)}</td><td><b>${formatNumber(picker.units + picker.openUnits)}</b></td><td>${picker.share > 0 ? formatNumber(picker.share) : "—"}</td><td>${pickerRateBar(picker)}</td><td>${picker.worked ? formatNumber(picker.iph) : "—"}</td><td>${pickerStatusPill(picker)}</td>${picker.cells.map(hourCell).join("")}</tr>`).join("");
  $("#pickerTable").innerHTML = `${head}<tbody>${body || `<tr><td colspan="${10 + hours.length}" class="empty-state">${t(inScope.length ? "pkNoMatch" : "pkNoData")}</td></tr>`}</tbody>`;
  const missing = search.missing(list.map((picker) => ({ user: picker.user, name: `${picker.name} ${picker.fullName}` })));
  $("#pickerMissing").hidden = !missing.length;
  $("#pickerMissing").textContent = missing.length ? t("pkMissing").replace("{list}", missing.join(", ")) : "";
  $("#pickerCount").textContent = `${shown.length} ${t("pkOf")} ${inScope.length} ${t("pkShowing")}`;
  $("#pickersUpdated").textContent = data.siteUpdatedAt || data.date || "—";
  renderPickingHours(data);
  renderIncidents(data);
}

const INCIDENT_REASONS = ["missing", "damaged", "expired"];
const REASON_SHORT = { missing: "Missing", damaged: "Damaged", expired: "Expired" };

function reasonLabel(reason) {
  const key = { missing: "rsMissing", damaged: "rsDamaged", expired: "rsExpired" }[reason];
  return key ? t(key) : reason;
}

// Picker names come from the sheet's attendance match, keyed by the full login.
function pickerNames(data) {
  const nameIndex = data.pickers.headers.findIndex((header) => String(header ?? "").trim() === "الاسم");
  return new Map(data.pickers.records.map((record) => [textAt(record, 1).toLowerCase(), nameIndex >= 0 ? textAt(record, nameIndex).split(/\s+/).slice(0, 2).join(" ") : ""]));
}

// Today's incidents that match the page's warehouses, picking types and, unless one hour is given, its hour range.
function incidentsInScope({ hour = null } = {}) {
  if (!liveIncidents) return [];
  const keys = selectedKeys();
  return liveIncidents.rows.filter((item) => (!keys || keys.includes(item.key))
    && (!pickerFilter.types || pickerFilter.types.includes(item.type))
    && (hour !== null ? item.hour === hour : (pickerFilter.from === null || item.hour >= pickerFilter.from) && (pickerFilter.to === null || item.hour <= pickerFilter.to)));
}

// Adds incidents up by any key: report rows, skipped units and units per reason.
function incidentGroups(items, keyOf) {
  const groups = new Map();
  items.forEach((item) => {
    const key = keyOf(item);
    if (!groups.has(key)) groups.set(key, { key, reports: 0, units: 0, reasons: new Map(), items: [] });
    const group = groups.get(key);
    group.reports += 1;
    group.units += item.qty;
    group.reasons.set(item.reason, (group.reasons.get(item.reason) || 0) + item.qty);
    group.items.push(item);
  });
  return [...groups.values()];
}

function incidentTotals(items) {
  const total = incidentGroups(items, () => "all")[0] || { reports: 0, units: 0, reasons: new Map(), items: [] };
  return total;
}

function topReason(group) {
  const [reason] = [...group.reasons.entries()].sort((left, right) => right[1] - left[1])[0] || [];
  return reason ? reasonLabel(reason) : "—";
}

// Names by username without the domain: today's pickers, then the sheet's list, then the staff list.
function shortNames(data) {
  const names = new Map([...pickerNames(data)].map(([user, name]) => [user.split("@")[0], name]));
  pickerProductivity(data, { allHours: true }).pickers.forEach((picker) => { if (picker.name) names.set(picker.user.toLowerCase().split("@")[0], picker.name); });
  return { get: (user) => names.get(user) || staffNames.get(staffKey(user)) || "" };
}

// Pickers with no job open now. After three hours without one the picker is taken to have finished for the day.
const IDLE_ALERT_MINUTES = 15;
const JOB_ALERT_MINUTES = 60;
const IDLE_GONE_MINUTES = 180;
function idlePickers() {
  const asOf = stampMinutes(followUpTime());
  if (asOf === null) return [];
  let list;
  if (liveNow.length) list = liveNow.filter((row) => row.state === "idle").map((row) => ({ ...row, closed: row.created }));
  else {
    const busy = new Set(openJobTimes().map((job) => job.user));
    list = (liveJobs?.lastClosed || []).filter((row) => !busy.has(row.user));
  }
  return list.map((row) => ({ ...row, minutes: Math.max(0, asOf - (stampMinutes(row.closed) ?? -Infinity)) })).filter((row) => Number.isFinite(row.minutes)).sort((left, right) => right.minutes - left.minutes);
}

// The follow-up page: every picker as of the last update, on a job or without one, and for how long.
// Its filters are its own. Idle come first and longest first, as they need someone to act; then the open jobs.
// A warehouse menu that takes several choices, remembered on the device. `prefix` names its elements
// (liveWarehousePicker, liveWarehouseButton…); `redraw` draws the page that follows the choice.
function createWarehouseMenu(prefix, storageKey, redraw) {
  const part = (name) => $(`#${prefix}Warehouse${name}`);
  let keys = [];
  // null stands for every warehouse; otherwise the chosen keys (ID01, ID02…).
  let chosen = null;
  // True after "All" is unticked: every box is empty and the next tick starts a fresh choice.
  let cleared = false;
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(saved) && saved.length) chosen = saved.map(String);
  } catch (error) {
    // Nothing usable saved: start with every warehouse.
  }
  const label = () => (chosen ? chosen.join(", ") : t("pkAllWarehouses"));
  const has = (key) => !chosen || chosen.includes(key);
  const toggle = (open) => {
    if (!open && cleared) {
      cleared = false;
      if (dashboardData) redraw(dashboardData);
    }
    part("Menu").hidden = !open;
    part("Button").setAttribute("aria-expanded", String(open));
  };
  // Lists the picking warehouses plus any with rows; a chosen one stays listed while it has none.
  const render = (rowKeys, counts) => {
    keys = [...new Set([...rowKeys, ...offeredCodes.map(warehouseKey), ...(chosen || [])])].filter(Boolean).sort();
    const option = (key, text, checked, count) => `<label class="wh-option${key === "all" ? " wh-option-all" : ""}"><input type="checkbox" data-key="${escapeHtml(key)}"${checked ? " checked" : ""}><span>${escapeHtml(text)}</span>${count}</label>`;
    part("Label").textContent = label();
    part("Menu").innerHTML = option("all", t("pkAllWarehouses"), !chosen && !cleared, "") + keys.map((key) => option(key, key, !cleared && has(key), `<small>${formatNumber(Math.round(counts.get(key) || 0))}</small>`)).join("");
  };
  part("Button").addEventListener("click", () => toggle(part("Menu").hidden));
  part("Menu").addEventListener("change", (event) => {
    const box = event.target.closest("[data-key]");
    if (!box || !dashboardData) return;
    const { key } = box.dataset;
    if (key === "all") {
      cleared = !box.checked;
      chosen = null;
    } else {
      const next = new Set(cleared ? [] : chosen || keys);
      cleared = false;
      if (box.checked) next.add(key);
      else if (next.size > 1) next.delete(key);
      chosen = next.size < keys.length ? keys.filter((item) => next.has(item)) : null;
    }
    try {
      localStorage.setItem(storageKey, JSON.stringify(chosen));
    } catch (error) {
      // Storage can be blocked; the choice then lasts until the page closes.
    }
    redraw(dashboardData);
    part("Menu").querySelector(`[data-key="${key}"]`)?.focus();
  });
  document.addEventListener("click", (event) => {
    if (event.target.isConnected && !event.target.closest(`#${prefix}WarehousePicker`)) toggle(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") toggle(false);
  });
  return { label, has, render };
}
const liveWarehouses = createWarehouseMenu("live", "liveWarehouses", (data) => renderLivePage(data));
const carryWarehouses = createWarehouseMenu("carry", "carryWarehouses", (data) => renderCarryPage(data));

// The live table's rows as last drawn, with its filters, for the Excel file.
let liveExport = [];

async function exportLiveExcel() {
  const button = $("#liveExcelButton");
  if (button.disabled || !liveExport.length) return;
  const label = button.querySelector(".report-button-label");
  // A sync can redraw the page while the Excel library loads, so the rows are taken now.
  const list = liveExport;
  const updated = followUpTime() || "";
  const filters = [liveWarehouses.label(), $("#liveState").selectedOptions[0]?.textContent || ""];
  const search = liveFilter.search.trim();
  const picked = [["shift", "shiftCol"], ["type", "pkTypeCol"], ["zone", "ojZone"], ["start", "lvStart"]].filter(([field]) => liveFilter[field] !== "all")
    .map(([field, title]) => [t(title), $(`#live${field[0].toUpperCase()}${field.slice(1)}`).selectedOptions[0]?.textContent.replace(/ \(\d+\)$/, "") || ""]);
  button.disabled = true;
  button.classList.add("is-loading");
  label.textContent = t("reportPreparing");
  try {
    const XLSX = await ensureXlsxLibrary();
    const intro = [
      [t("lvTable")],
      [t("pkSiteUpdate"), updated],
      [t("rptWarehouse"), filters[0]],
      [t("statusCol"), filters[1]],
      ...(search ? [[t("lvSearched"), search]] : []),
      ...picked,
      [],
    ];
    const header = ["#", t("nameCol"), t("userCol"), t("statusCol"), t("lvMinutes"), t("ojStarted"), t("lvStart"), t("warehouse"), t("ojZone"), t("pkTypeCol"), t("shiftCol"), t("ojPicked"), t("lvPace"), t("lvToday"), t("lvPlan")];
    const rows = list.map((row, index) => [
      index + 1, staffNames.get(staffKey(row.user)) || row.name, row.user, row.statusText, Math.round(row.minutes), row.since.slice(11, 16), startText(row.start), row.key, row.zoneText,
      PICKING_TYPE_SHORT[row.type] || row.type, row.shift === "—" ? "" : row.shift, row.state === "job" ? Math.round(row.picked) : "", row.pace === null ? "" : Math.round(row.pace),
      typeof row.today === "number" ? Math.round(row.today) : "", row.state === "job" ? t(row.carried ? "rptOldWork" : "rptTodayWork") : "",
    ]);
    const sheet = XLSX.utils.aoa_to_sheet([...intro, header, ...rows]);
    sheet["!cols"] = [18, 32, 15, 13, 10, 8, 13, 11, 26, 16, 10, 12, 13, 12, 17].map((wch) => ({ wch }));
    sheet["!autofilter"] = { ref: XLSX.utils.encode_range({ s: { r: intro.length, c: 0 }, e: { r: intro.length + rows.length, c: header.length - 1 } }) };
    const book = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(book, sheet, "Pickers now");
    XLSX.writeFile(book, `noon-live-pickers-${updated.slice(0, 10)}-${updated.slice(11, 16).replace(":", "")}.xlsx`);
  } catch (error) {
    console.error("Live Excel export failed:", error);
    alert(t("pkExcelFailed"));
  } finally {
    label.textContent = t("pkExcel");
    button.disabled = !liveExport.length;
    button.classList.remove("is-loading");
  }
}

// When each picker started today: their first job. Jobs of yesterday's plan reach the site as units per hour only,
// so when those came first the start is known to the hour and marked `about`.
function workStarts() {
  const starts = new Map();
  const add = (user, minutes, about) => {
    if (minutes === null || !Number.isFinite(minutes)) return;
    const known = starts.get(user);
    if (!known || minutes < known.minutes) starts.set(user, { minutes, about });
  };
  (liveJobs?.jobs || []).forEach((job) => add(job.user, job.start, false));
  liveNow.filter((row) => row.state === "job").forEach((row) => add(row.user, stampMinutes(row.created), false));
  const day = stampMinutes(`${followUpTime()?.slice(0, 10)} 00:00`);
  if (day !== null) carryRows.filter((row) => row.kind === "picked" && row.qty > 0).forEach((row) => {
    // The hour of a job already known to start inside it adds nothing.
    const known = starts.get(row.user);
    if (!known || known.minutes >= day + (row.hour + 1) * 60) add(row.user, day + row.hour * 60, true);
  });
  return starts;
}
const startText = (start) => (start ? `${start.about ? "~" : ""}${clockOf(start.minutes)}` : "—");

// Every picker as of the last update: on a job, idle, or gone after three hours without one.
function livePeople(data) {
  const starts = workStarts();
  const names = shortNames(data);
  const shifts = new Map(pickerProductivity(data, { allHours: true }).pickers.map((picker) => [picker.user.toLowerCase().split("@")[0], picker.shift]));
  return [
    ...idlePickers().map((row) => ({ ...row, state: row.minutes > IDLE_GONE_MINUTES ? "gone" : "idle", since: row.closed, limit: IDLE_ALERT_MINUTES })),
    ...openJobTimes().map((row) => ({ ...row, state: "job", since: row.created, limit: JOB_ALERT_MINUTES })),
  ].map((row) => ({ ...row, name: names.get(row.user) || row.user, shift: shifts.get(row.user) || "—", start: starts.get(row.user) || null, late: row.state !== "gone" && row.minutes >= row.limit }));
}

// Units per picker and hour of today: `today` from today's plan and `old` from yesterday's.
function unitsByPickerHour() {
  const people = new Map();
  const add = (user, hour, field, units) => {
    if (!people.has(user)) people.set(user, new Map());
    const hours = people.get(user);
    if (!hours.has(hour)) hours.set(hour, { today: 0, old: 0 });
    hours.get(hour)[field] += units;
  };
  (liveJobs?.rows || []).forEach((row) => add(row.user.toLowerCase().split("@")[0], row.hour, "today", row.picked));
  carryRows.filter((row) => row.kind === "picked").forEach((row) => add(row.user, row.hour, "old", row.qty));
  return people;
}

const FOLLOW_UP_MAX = 10;
// A job is judged slow after this long, when its pace is under half of the usual pace for its picking type.
const SLOW_JOB_MINUTES = 20;
const AWAY_MINUTES = 90;
const zoneShort = (zone) => String(zone || "").replace(/^STOCK-S-/i, "");

// Who needs someone to go to them, most urgent first, with the reasons. Two cases are not about one picker and are
// kept out: a shift that went home while another works, and a warehouse where nearly everyone is without a job.
function followUps(people) {
  const present = people.filter((row) => row.state !== "gone");
  const count = (rows) => new Set(rows.map((row) => row.user)).size;
  const working = present.filter((row) => row.state === "job");
  // A shift has finished when a later one has started and many of its own pickers have no job.
  const firstJob = new Map();
  (liveJobs?.jobs || []).forEach((job) => { if (!(firstJob.get(job.user) <= job.start)) firstJob.set(job.user, job.start); });
  const shifts = [...new Set(present.map((row) => row.shift))].filter((shift) => shift !== "—").map((shift) => {
    const mine = present.filter((row) => row.shift === shift);
    const starts = [...new Set(mine.map((row) => row.user))].map((user) => firstJob.get(user)).filter(Number.isFinite).sort((a, b) => a - b);
    return { shift, size: count(mine), late: count(mine.filter((row) => row.state === "idle" && row.late)), start: starts[Math.floor(starts.length / 2)] };
  });
  const finishedShifts = new Set(shifts.filter((item) => item.late >= item.size * .4 && shifts.some((other) => other.size >= 5 && other.start - item.start >= 120)).map((item) => item.shift));
  const left = (row) => row.state === "idle" && row.late && finishedShifts.has(row.shift);
  const onShift = present.filter((row) => !left(row));
  const idleShare = (key, here) => {
    const idle = here.filter((row) => row.state === "idle" && row.late);
    return { key, idle: count(idle), total: count(here), minutes: Math.max(0, ...idle.map((row) => row.minutes)) };
  };
  const isStopped = (item) => item.idle >= 4 && item.idle >= item.total * .7;
  const places = [...new Set(onShift.map((row) => row.key))];
  const team = idleShare("ALL", onShift);
  const stopped = places.length > 1 && isStopped(team) ? [team] : places.map((key) => idleShare(key, onShift.filter((row) => row.key === key))).filter(isStopped);
  const stoppedKeys = new Set(stopped[0]?.key === "ALL" ? places : stopped.map((item) => item.key));

  const pace = (row) => (row.picked / row.minutes) * 60;
  const usual = new Map(PICKING_TYPES.map(([type]) => {
    const paces = working.filter((row) => row.type === type && row.minutes >= PACE_MIN_MINUTES).map(pace).sort((a, b) => a - b);
    return [type, paces.length >= 4 ? paces[Math.floor(paces.length / 2)] : 0];
  }));
  // The last finished hour against the one before, allowing for how much the whole team moved between them.
  const units = unitsByPickerHour();
  const asOf = stampMinutes(followUpTime());
  const nowHour = asOf === null ? null : Math.floor((asOf % 1440) / 60);
  const unitsAt = (user, hour) => { const cell = units.get(user)?.get(hour); return cell ? cell.today + cell.old : 0; };
  const both = nowHour >= 2 ? [...units.keys()].filter((user) => unitsAt(user, nowHour - 2) > 0) : [];
  const teamBefore = both.reduce((total, user) => total + unitsAt(user, nowHour - 2), 0);
  const teamShift = teamBefore ? Math.min(1, both.reduce((total, user) => total + unitsAt(user, nowHour - 1), 0) / teamBefore) : 1;

  const persons = new Map();
  onShift.filter((row) => !(row.state === "idle" && stoppedKeys.has(row.key))).forEach((row) => {
    const reasons = [];
    let score = 0;
    if (row.state === "idle" && row.late) {
      // This long without a job usually means the picker left or was moved to other work, so it ranks low.
      const away = row.minutes >= AWAY_MINUTES;
      reasons.push(t(away ? "fuAway" : "fuIdle").replace("{time}", formatDuration(row.minutes)));
      score += away ? 1 : 1 + Math.min(4, row.minutes / IDLE_ALERT_MINUTES);
    }
    if (row.state === "job" && row.late) {
      reasons.push(t("fuJob").replace("{time}", formatDuration(row.minutes)).replace("{units}", formatNumber(Math.round(row.picked))));
      score += 1 + Math.min(4, row.minutes / JOB_ALERT_MINUTES);
    }
    const peers = usual.get(row.type) || 0;
    if (row.state === "job" && row.minutes >= SLOW_JOB_MINUTES && peers && pace(row) < peers / 2) {
      reasons.push(t("fuSlow").replace("{pace}", formatNumber(Math.round(pace(row)))).replace("{peers}", formatNumber(Math.round(peers))));
      score += 1.5 - pace(row) / peers;
    }
    const before = nowHour >= 2 ? unitsAt(row.user, nowHour - 2) : 0;
    const after = nowHour >= 2 ? unitsAt(row.user, nowHour - 1) : 0;
    // When the whole team slowed to under half (a break), the hour says nothing about one picker.
    if (row.state === "job" && teamShift >= .5 && before >= 100 && before - after >= 60 && after < before * teamShift * .5) {
      reasons.push(t("fuDrop").replace("{before}", formatNumber(Math.round(before))).replace("{after}", formatNumber(Math.round(after))).replace("{hour}", `${formatHour(nowHour - 1)}–${formatHour(nowHour)}`));
      score += 1;
    }
    if (reasons.length && (persons.get(row.user)?.score || 0) < score) persons.set(row.user, { ...row, reasons, score });
  });
  return { list: [...persons.values()].sort((a, b) => b.score - a.score || b.minutes - a.minutes), stopped, finished: count(present.filter(left)), leftUsers: new Set(present.filter(left).map((row) => row.user)) };
}

function renderFollowUps(people) {
  const { list, stopped, finished } = followUps(people.filter((row) => liveWarehouses.has(row.key)));
  $("#followSub").textContent = t("fuSub").replace("{max}", FOLLOW_UP_MAX);
  const teams = stopped.map((item) => `<div class="follow-item is-team"><span class="picker-rank-no">!</span><span class="follow-who"><strong>${escapeHtml(t("fuStopped").replace("{key}", item.key === "ALL" ? t("fuAll") : item.key).replace("{idle}", item.idle).replace("{total}", item.total))}</strong><small>${escapeHtml(t("fuStoppedSub").replace("{time}", formatDuration(item.minutes)))}</small></span></div>`);
  const cards = list.slice(0, FOLLOW_UP_MAX).map((row, index) => `<a class="follow-item" href="${pickerHref(row.user)}"><span class="picker-rank-no">${index + 1}</span><span class="follow-who"><strong>${escapeHtml(row.name)}</strong><small>${escapeHtml(row.user)}</small></span><span class="follow-place"><strong>${escapeHtml((row.zones || [row.zone]).filter(Boolean).map(zoneShort).join(" / ") || row.key)}</strong><small>${escapeHtml(PICKING_TYPE_SHORT[row.type] || row.type || "")}</small></span><span class="follow-why">${row.reasons.map((reason) => `<span>${escapeHtml(reason)}</span>`).join("")}</span></a>`);
  $("#followList").innerHTML = [...teams, ...cards].join("") || `<div class="empty-state">${escapeHtml(t(!liveData ? "ojNoSync" : people.length ? "fuNone" : "lvWriting"))}</div>`;
  const notes = [];
  if (list.length > FOLLOW_UP_MAX) notes.push(t("fuMore").replace("{count}", list.length - FOLLOW_UP_MAX));
  if (finished) notes.push(t("fuFinished").replace("{count}", finished));
  $("#followNote").textContent = notes.join(" ");
}

// Alerts: one sound and one message per update, only for pickers who crossed a limit since the update before.
const liveAlerts = { on: false, known: null, audio: null };
try {
  liveAlerts.on = localStorage.getItem("liveAlerts") === "on";
} catch (error) {
  // Storage can be blocked: alerts start switched off.
}

function alertSound() {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return;
  liveAlerts.audio = liveAlerts.audio || new Audio();
  const { audio } = liveAlerts;
  const play = () => [0, .22, .44].forEach((delay, index) => {
    const tone = audio.createOscillator();
    const volume = audio.createGain();
    const at = audio.currentTime + delay;
    tone.frequency.value = [880, 660, 880][index];
    volume.gain.setValueAtTime(.0001, at);
    volume.gain.exponentialRampToValueAtTime(.35, at + .02);
    volume.gain.exponentialRampToValueAtTime(.0001, at + .2);
    tone.connect(volume).connect(audio.destination);
    tone.start(at);
    tone.stop(at + .21);
  });
  if (audio.state === "suspended") audio.resume().then(play).catch(() => {});
  else play();
}

function showAlert(title, lines) {
  const box = $("#liveAlert");
  delete box.dataset.hint;
  box.innerHTML = `<div><strong>${escapeHtml(title)}</strong>${lines.map((line) => (line.user ? `<a href="${pickerHref(line.user)}">${escapeHtml(line.text)}</a>` : `<span>${escapeHtml(line.text)}</span>`)).join("")}</div><button type="button" aria-label="${escapeHtml(t("alClose"))}">×</button>`;
  box.hidden = false;
}

function checkAlerts(people) {
  // Between two saves the tab can be empty for a moment; that is not an update.
  if (!people.length) return;
  const { list, stopped } = followUps(people);
  const items = [
    ...stopped.map((item) => ({ id: `stop|${item.key}`, key: item.key, text: t("fuStopped").replace("{key}", item.key === "ALL" ? t("fuAll") : item.key).replace("{idle}", item.idle).replace("{total}", item.total) })),
    ...list.filter((row) => row.late).map((row) => ({ id: `${row.user}|${row.state}|${row.since}`, key: row.key, user: row.user, text: `${row.name} · ${(row.zones || [row.zone]).filter(Boolean).map(zoneShort).join(" / ") || row.key} · ${row.reasons[0]}` })),
  ];
  const before = liveAlerts.known;
  // A warehouse that starts again and stops later is news again, so only what holds now is remembered for warehouses.
  liveAlerts.known = new Set([...[...(before || [])].filter((id) => !id.startsWith("stop|")), ...items.map((item) => item.id)]);
  // The first update after opening only sets the starting point: everything late is already in the list.
  if (!before || !liveAlerts.on) return;
  const fresh = items.filter((item) => !before.has(item.id) && (item.key === "ALL" || liveWarehouses.has(item.key)));
  if (!fresh.length) return;
  const lines = [...fresh.slice(0, 5), ...(fresh.length > 5 ? [{ text: t("alMore").replace("{count}", fresh.length - 5) }] : [])];
  showAlert(`${t("alHead")} (${fresh.length})`, lines);
  alertSound();
  if (document.hidden && window.Notification?.permission === "granted") {
    try {
      new Notification(`${t("alHead")} (${fresh.length})`, { body: lines.map((line) => line.text).join("\n"), tag: "noon-follow-up" });
    } catch (error) {
      // Some phones refuse page notifications; the message and sound still work.
    }
  }
}

function syncAlertButton() {
  const button = $("#alertButton");
  button.classList.toggle("is-on", liveAlerts.on);
  button.setAttribute("aria-pressed", String(liveAlerts.on));
  button.title = t("alTitle").replace("{idle}", IDLE_ALERT_MINUTES).replace("{job}", JOB_ALERT_MINUTES);
  button.querySelector(".report-button-label").textContent = t(liveAlerts.on ? "alOn" : "alOff");
}

// One picker's day, opened from their name anywhere on the site: #picker=mak01234abc.
const pickerHref = (user) => `#picker=${encodeURIComponent(String(user).toLowerCase().split("@")[0])}`;
const pickerInHash = () => (location.hash.startsWith("#picker=") ? decodeURIComponent(location.hash.slice(8)) : "");
const clockOf = (minutes) => `${String(Math.floor((((minutes % 1440) + 1440) % 1440) / 60)).padStart(2, "0")}:${String(((minutes % 60) + 60) % 60).padStart(2, "0")}`;

// Tells whether nearly the whole team was without a job at a minute, as in a break: under a third of the usual number on jobs.
function teamQuiet() {
  const jobs = liveJobs?.jobs || [];
  const asOf = stampMinutes(followUpTime()) ?? 0;
  const busy = (at) => jobs.reduce((total, job) => total + (job.start <= at && (job.end ?? asOf) > at ? 1 : 0), 0);
  if (jobs.length < 20) return () => false;
  const samples = [];
  for (let at = Math.min(...jobs.map((job) => job.start)); at < asOf; at += 10) samples.push(busy(at));
  samples.sort((a, b) => a - b);
  const usual = samples[Math.floor(samples.length * .6)] || 0;
  return (at) => usual >= 6 && busy(at) < usual / 3;
}

// What every picker's day is worked out from; built once and shared when many days are drawn together.
function dayContext(people) {
  const jobs = new Map();
  (liveJobs?.jobs || []).forEach((job) => jobs.set(job.user, [...(jobs.get(job.user) || []), job]));
  const quiet = teamQuiet();
  const known = new Map();
  const quietAt = (at) => {
    if (!known.has(at)) known.set(at, quiet(at));
    return known.get(at);
  };
  const rows = new Map();
  people.forEach((row) => { if (!rows.has(row.user) || row.state === "job") rows.set(row.user, row); });
  return { jobs, quietAt, units: unitsByPickerHour(), people: rows, leftUsers: followUps(people).leftUsers, asOf: stampMinutes(followUpTime()) };
}

// The jobs in order and the stops between them. A stop in an hour where the picker also picked yesterday's
// work may be that work, whose jobs are not in the list, so it is marked and not counted as idle time.
function pickerDay(user, context) {
  const { asOf } = context;
  const person = context.people.get(user);
  const hours = context.units.get(user) || new Map();
  const jobs = (context.jobs.get(user) || []).filter((job) => (asOf === null || job.start <= asOf)).map((job) => ({ ...job, open: job.end === null, until: Math.max(job.start, job.end ?? asOf ?? job.start) })).sort((a, b) => a.start - b.start);
  // An open job of yesterday's plan, or one with nothing picked yet, is only in the live rows.
  if (person?.state === "job" && asOf !== null && !jobs.some((job) => job.open)) jobs.push({ id: "", user, key: person.key, type: person.type, start: asOf - person.minutes, end: null, picked: person.picked, open: true, until: asOf });
  const maybeOld = (from, to) => {
    for (let hour = Math.floor(from / 60); hour * 60 < to; hour += 1) if (hours.get(((hour % 24) + 24) % 24)?.old > 0) return true;
    return false;
  };
  const stops = [];
  let reached = null;
  jobs.forEach((job) => {
    if (reached !== null && job.start - reached >= IDLE_ALERT_MINUTES) stops.push({ from: reached, to: job.start, now: false });
    reached = Math.max(reached ?? 0, job.until);
  });
  if (person?.state === "idle" && person.late && asOf !== null) stops.push({ from: asOf - person.minutes, to: asOf, now: true });
  stops.forEach((stop) => { stop.minutes = stop.to - stop.from; stop.old = !stop.now && maybeOld(stop.from, stop.to); });
  // Time when the whole team had stopped is not this picker's own idle time.
  stops.forEach((stop) => {
    let shared = 0;
    stop.quiet = [];
    for (let at = stop.from; at < stop.to; at += 1) {
      if (!context.quietAt(at)) continue;
      shared += 1;
      const last = stop.quiet[stop.quiet.length - 1];
      if (last && last.to === at) last.to = at + 1;
      else stop.quiet.push({ from: at, to: at + 1 });
    }
    stop.shared = shared;
    stop.own = stop.minutes - shared;
    stop.team = stop.own < IDLE_ALERT_MINUTES;
    // Gone home, or left and came back hours later: not a stop during work.
    stop.away = !stop.team && !stop.old && (stop.now ? context.leftUsers.has(user) || stop.own >= AWAY_MINUTES : stop.own > IDLE_GONE_MINUTES);
  });
  // Two jobs can overlap for a moment, so time on jobs is counted once.
  const spans = [];
  jobs.forEach((job) => {
    const last = spans[spans.length - 1];
    if (last && job.start <= last.to) last.to = Math.max(last.to, job.until);
    else spans.push({ from: job.start, to: job.until });
  });
  const counted = stops.filter((stop) => !stop.old && !stop.team && !stop.away);
  const add = (items, pick) => items.reduce((total, item) => total + pick(item), 0);
  const between = stops.filter((stop) => !stop.now);
  const busy = add(spans, (span) => span.to - span.from);
  const totals = {
    busy, stopped: add(counted, (stop) => stop.own),
    short: spans.length ? spans[spans.length - 1].to - spans[0].from - busy - add(between, (stop) => stop.minutes) : 0,
    team: add(stops, (stop) => (stop.old || stop.away ? 0 : stop.team ? stop.minutes : stop.shared)),
    old: add(stops.filter((stop) => stop.old), (stop) => stop.minutes), away: add(stops.filter((stop) => stop.away), (stop) => stop.minutes),
  };
  return { hours, jobs, stops, counted, spans, asOf, totals, person };
}

const stopClass = (stop) => (stop.team || stop.away ? "is-team" : stop.old ? "is-old" : "is-stop");
// Stops and jobs as coloured pieces of a bar that runs from `from` to `to`.
function dayPieces(day, from, to) {
  const place = (start, end) => `left:${(((start - from) / (to - from)) * 100).toFixed(2)}%;width:${((Math.max(1, end - start) / (to - from)) * 100).toFixed(2)}%`;
  const line = (start, end) => `${clockOf(start)}–${clockOf(end)}`;
  return `${day.stops.map((stop) => `<i class="${stopClass(stop)}" style="${place(stop.from, stop.to)}" title="${line(stop.from, stop.to)} · ${formatDuration(stop.minutes)}"></i>${stop.quiet.map((part) => `<i class="is-team" style="${place(part.from, part.to)}" title="${line(part.from, part.to)}"></i>`).join("")}`).join("")}${day.jobs.map((job) => `<i class="is-job" style="${place(job.start, job.until)}" title="${line(job.start, job.until)} · ${formatNumber(Math.round(job.picked))}"></i>`).join("")}`;
}

function renderPickerDay(data) {
  const user = pickerInHash();
  if (!user) return;
  const day = pickerDay(user, dayContext(livePeople(data)));
  const { hours, jobs, stops, counted: realStops, spans, asOf, person } = day;
  const view = pickerProductivity(data, { allHours: true });
  const records = view.pickers.filter((picker) => picker.user.toLowerCase().split("@")[0] === user);
  const name = shortNames(data).get(user) || user;
  const shift = records.find((picker) => picker.shift && picker.shift !== "—")?.shift || shiftLabel(staffShifts.get(staffKey(user)));
  const tenure = pickerTenure({ user }, data.date);
  const start = workStarts().get(user);
  const places = [...new Set([...jobs.map((job) => job.key), ...carryRows.filter((row) => row.kind === "picked" && row.user === user).map((row) => row.key), ...(person ? [person.key] : [])])].filter(Boolean).sort();
  $("#pdName").textContent = name;
  $("#pdUser").textContent = [user, places.join(" / "), shift === "—" ? "" : shift, start ? `${t("lvStart")} ${startText(start)}` : "", tenure ? `${t("ppHired")} ${tenure.date} (${formatNumber(tenure.days)} ${t("ppDays")})` : ""].filter(Boolean).join(" · ");
  $("#pdUpdated").textContent = followUpTime()?.slice(11, 16) || "—";
  const statusTone = !person || person.state === "gone" ? "is-open" : person.late ? "is-bad" : person.state === "job" ? "is-good" : "is-open";
  $("#pdStatus").innerHTML = person ? `<span class="picker-pill ${statusTone}">${escapeHtml(`${t({ job: "ojOnJob", idle: "ojIdle", gone: "lvGone" }[person.state])} · ${formatDuration(person.minutes)}`)}</span>${person.zone ? ` <span class="plan-location">${escapeHtml(zoneShort(person.zone))}</span>` : ""}` : "";
  const hourList = [...hours.keys()].filter((hour) => hours.get(hour).today + hours.get(hour).old > 0).sort((a, b) => a - b);
  const any = hourList.length > 0 || jobs.length > 0;
  $("#pdEmpty").hidden = any;
  $("#pdBody").hidden = !any;
  $("#pdEmpty").textContent = t(liveData ? "ppNone" : "ojNoSync");
  if (!any) return;

  const totalAt = (hour) => hours.get(hour).today + hours.get(hour).old;
  const sum = (items, pick) => items.reduce((total, item) => total + pick(item), 0);
  const nowHour = asOf === null ? -1 : Math.floor((asOf % 1440) / 60);
  const closed = hourList.filter((hour) => hour !== nowHour);
  const total = sum(hourList, totalAt);
  const old = sum(hourList, (hour) => hours.get(hour).old);
  const met = closed.filter((hour) => totalAt(hour) >= PICKER_HOUR_TARGET).length;
  const count = (value) => formatNumber(Math.round(value));
  const kpis = [
    { label: t("ppTotal"), value: count(total), sub: old >= 1 ? `${CARRY_MARK} ${count(old)} ${t("ppOld")}` : "—", icon: "✓", accent: colors.green },
    { label: t("ppAvg"), value: closed.length ? count(sum(closed, totalAt) / closed.length) : "—", sub: t("ppAvgSub"), icon: "⌁", accent: colors.violet },
    { label: t("ppMet").replace("{target}", PICKER_HOUR_TARGET), value: formatNumber(met), sub: t("ppMetSub").replace("{count}", closed.length), icon: "▲", accent: colors.teal },
    { label: t("ppBusy"), value: formatDuration(sum(spans, (span) => span.to - span.from)), sub: t("ppBusySub").replace("{count}", jobs.length), icon: "◉", accent: colors.blue },
    { label: t("ppIdle"), value: formatDuration(sum(realStops, (stop) => stop.own)), sub: t("ppIdleSub").replace("{count}", realStops.length).replace("{min}", IDLE_ALERT_MINUTES), icon: "◷", accent: colors.red },
  ];
  $("#pdKpis").innerHTML = kpis.map((metric, index) => `<article class="kpi-card" style="--accent:${metric.accent};--i:${index}"><div class="kpi-top"><span>${escapeHtml(metric.label)}</span><span class="kpi-icon">${metric.icon}</span></div><div class="kpi-value">${escapeHtml(metric.value)}</div><div class="kpi-sub">${escapeHtml(metric.sub)}</div></article>`).join("");

  // The day bar runs in whole hours from the first job to the last thing known.
  $("#pdDaySub").textContent = t("ppDaySub").replace("{min}", IDLE_ALERT_MINUTES);
  if (jobs.length) {
    const from = Math.floor(jobs[0].start / 60) * 60;
    const to = Math.max(from + 60, Math.ceil(Math.max(...spans.map((span) => span.to), ...stops.map((stop) => stop.to)) / 60) * 60);
    const step = to - from > 480 ? 120 : 60;
    const ticks = [];
    for (let at = from; at <= to; at += step) ticks.push(`<span style="left:${((at - from) / (to - from)) * 100}%">${clockOf(at)}</span>`);
    $("#pdLine").innerHTML = `<div class="day-line">${dayPieces(day, from, to)}</div><div class="day-ticks">${ticks.join("")}</div>`;
  } else $("#pdLine").innerHTML = "";

  const onJob = (hour) => sum(spans, (span) => {
    const day = Math.floor((asOf ?? span.to) / 1440) * 1440;
    return Math.max(0, Math.min(span.to, day + (hour + 1) * 60) - Math.max(span.from, day + hour * 60));
  });
  const zonesAt = (hour) => {
    const zones = new Map();
    (pickerZones.get(`${hour}|${user}`) || []).forEach((item) => zones.set(zoneShort(item.zone), (zones.get(zoneShort(item.zone)) || 0) + item.picked));
    const fresh = [...zones].filter(([, units]) => units > 0).sort((a, b) => b[1] - a[1]).map(([zone, units]) => `${zone} (${count(units)})`);
    const carriedZones = new Map();
    carryRows.filter((row) => row.kind === "picked" && row.user === user && row.hour === hour).forEach((row) => carriedZones.set(zoneShort(row.zone), (carriedZones.get(zoneShort(row.zone)) || 0) + row.qty));
    return [...fresh, ...[...carriedZones].map(([zone, units]) => `${CARRY_MARK} ${zone} (${count(units)})`)].join(" · ") || "—";
  };
  $("#pdHours").innerHTML = `<thead><tr><th>${t("time")}</th><th>${t("rptPicked")}</th><th>${CARRY_MARK} ${t("rptOldWork")}</th><th>${t("pkRate")}</th><th>${t("ppOnJob")}</th><th>${t("ppZones")}</th></tr></thead><tbody>${hourList.map((hour) => {
    const units = totalAt(hour);
    const tone = units >= PICKER_HOUR_TARGET ? "is-good" : hour === nowHour ? "is-open" : "is-bad";
    return `<tr><td>${formatHour(hour)}${hour === nowHour ? ` <small>${t("ppNow")}</small>` : ""}</td><td><span class="picker-pill ${tone}">${count(units)}</span></td><td>${hours.get(hour).old >= .5 ? count(hours.get(hour).old) : "—"}</td><td>${Math.round((units / PICKER_HOUR_TARGET) * 100)}%</td><td>${count(onJob(hour))}</td><td>${escapeHtml(zonesAt(hour))}</td></tr>`;
  }).join("")}</tbody>`;
  $("#pdStopsSub").textContent = t("ppStopsSub").replace("{min}", IDLE_ALERT_MINUTES);
  $("#pdStops").innerHTML = stops.length
    ? `<thead><tr><th>${t("ppFrom")}</th><th>${t("ppTo")}</th><th>${t("ppLength")}</th></tr></thead><tbody>${[...stops].sort((a, b) => b.minutes - a.minutes).map((stop) => `<tr><td>${clockOf(stop.from)}</td><td>${stop.now ? escapeHtml(t("ppNow")) : clockOf(stop.to)}</td><td><span class="picker-pill ${stop.old || stop.team || stop.away ? "is-open" : "is-bad"}">${formatDuration(stop.minutes)}</span>${stop.shared >= 5 ? ` <small>${escapeHtml(t("ppTeamStop").replace("{time}", formatDuration(stop.shared)))}</small>` : ""}${stop.old ? ` <small>${escapeHtml(t("ppMaybeOld"))}</small>` : ""}${stop.away ? ` <small>${escapeHtml(t("ppAway"))}</small>` : ""}</td></tr>`).join("")}</tbody>`
    : `<tbody><tr><td class="empty-state">${escapeHtml(t("ppNoStops").replace("{min}", IDLE_ALERT_MINUTES))}</td></tr></tbody>`;
  $("#pdJobs").innerHTML = `<thead><tr><th>${t("ppFrom")}</th><th>${t("ppTo")}</th><th>${t("ppLength")}</th><th>${t("warehouseShort")}</th><th>${t("pkTypeCol")}</th><th>${t("rptPicked")}</th><th>${t("lvPace")}</th></tr></thead><tbody>${[...jobs].reverse().map((job) => {
    const minutes = job.until - job.start;
    return `<tr><td>${clockOf(job.start)}</td><td>${job.open ? escapeHtml(t("ppNow")) : clockOf(job.until)}</td><td>${minutes >= JOB_ALERT_MINUTES ? `<span class="picker-pill is-bad">${formatDuration(minutes)}</span>` : formatDuration(minutes)}</td><td>${escapeHtml(job.key)}</td><td>${escapeHtml(PICKING_TYPE_SHORT[job.type] || job.type)}</td><td>${count(job.picked)}</td><td>${minutes >= PACE_MIN_MINUTES ? count((job.picked / minutes) * 60) : "—"}</td></tr>`;
  }).join("") || `<tr><td colspan="7" class="empty-state">—</td></tr>`}</tbody>`;
}

// The work and stops page: every picker's time on jobs and without one since their first job today.
const workWarehouses = createWarehouseMenu("work", "workWarehouses", (data) => renderWorkPage(data));
const workFilter = { shift: "all", state: "all", sort: "stop", search: "" };
let workExport = [];

function workPeople(data) {
  const people = livePeople(data);
  const context = dayContext(people);
  const names = shortNames(data);
  const shifts = new Map(pickerProductivity(data, { allHours: true }).pickers.filter((picker) => picker.shift && picker.shift !== "—").map((picker) => [picker.user.toLowerCase().split("@")[0], picker.shift]));
  const starts = workStarts();
  return [...new Set([...context.jobs.keys(), ...context.units.keys()])].map((user) => {
    const day = pickerDay(user, context);
    const { totals, counted, person } = day;
    const units = [...day.hours.values()].reduce((total, cell) => total + cell.today + cell.old, 0);
    const jobUnits = day.jobs.reduce((total, job) => total + job.picked, 0);
    const measured = totals.busy + totals.stopped;
    return {
      user, day, ...totals, units, name: names.get(user) || user, shift: shifts.get(user) || shiftLabel(staffShifts.get(staffKey(user))), start: starts.get(user) || null,
      keys: [...new Set([...day.jobs.map((job) => job.key), ...carryRows.filter((row) => row.kind === "picked" && row.user === user).map((row) => row.key)])].filter(Boolean).sort(),
      state: person && person.state !== "gone" && !context.leftUsers.has(user) ? person.state : "gone", minutes: person?.minutes ?? null, last: day.spans.length ? day.spans[day.spans.length - 1].to : null,
      count: counted.length, longest: Math.max(0, ...counted.map((stop) => stop.own)), share: measured ? totals.busy / measured : null, pace: totals.busy >= PACE_MIN_MINUTES ? (jobUnits / totals.busy) * 60 : null,
    };
  }).filter((row) => row.units >= .5 || row.day.jobs.length);
}

// What was left out of a picker's stopped time, and why.
const workOther = (row) => [["team", row.team], ["old", row.old], ["away", row.away]].filter(([, minutes]) => minutes >= 5).map(([kind, minutes]) => ({ minutes, text: `${formatDuration(minutes)} ${t(`wkOther_${kind}`)}` }));

function renderWorkPage(data) {
  // Every picker's day is worked out here, so it is drawn only while the page is open.
  if (location.hash !== "#work") return;
  const everyone = workPeople(data);
  const counts = new Map();
  everyone.forEach((row) => row.keys.forEach((key) => counts.set(key, (counts.get(key) || 0) + 1)));
  workWarehouses.render(everyone.flatMap((row) => row.keys), counts);
  $("#workUpdated").textContent = followUpTime()?.slice(11, 16) || "—";
  const inWarehouse = everyone.filter((row) => row.keys.some((key) => workWarehouses.has(key)));
  const shiftNames = [...new Set([...inWarehouse.map((row) => row.shift).filter((shift) => shift !== "—"), ...(workFilter.shift === "all" ? [] : [workFilter.shift])])].sort();
  fillSelect($("#workShift"), [["all", t("lvAnyShift")], ...shiftNames.map((shift) => [shift, `${shift} (${inWarehouse.filter((row) => row.shift === shift).length})`])], workFilter.shift);
  fillSelect($("#workState"), [["all", t("wkAllState")], ["job", t("wkNowJob")], ["idle", t("wkNowIdle")], ["hour", t("wkHourPlus")]], workFilter.state);
  fillSelect($("#workSort"), [["stop", t("wkSortStop")], ["share", t("wkSortShare")], ["units", t("wkSortUnits")], ["late", t("wkSortLate")], ["name", t("wkSortName")]], workFilter.sort);
  const scope = inWarehouse.filter((row) => workFilter.shift === "all" || row.shift === workFilter.shift);

  const timed = scope.filter((row) => row.day.jobs.length);
  const sum = (pick) => timed.reduce((total, row) => total + pick(row), 0);
  const each = (minutes) => (timed.length ? formatDuration(Math.round(minutes / timed.length)) : "—");
  const kpis = [
    { label: t("wkPeople"), value: formatNumber(scope.length), sub: t("wkPeopleSub").replace("{job}", scope.filter((row) => row.state === "job").length), icon: "♙", accent: colors.blue },
    { label: t("wkBusy"), value: each(sum((row) => row.busy)), sub: t("wkBusySub"), icon: "✓", accent: colors.green },
    { label: t("wkStop"), value: each(sum((row) => row.stopped)), sub: t("wkStopSub").replace("{min}", IDLE_ALERT_MINUTES), icon: "◷", accent: colors.red },
    { label: t("wkShare"), value: sum((row) => row.busy + row.stopped) ? `${Math.round((sum((row) => row.busy) / sum((row) => row.busy + row.stopped)) * 100)}%` : "—", sub: t("wkShareSub"), icon: "⌁", accent: colors.teal },
    { label: t("wkHour"), value: formatNumber(scope.filter((row) => row.stopped >= 60).length), sub: t("wkHourSub"), icon: "!", accent: colors.amber },
  ];
  $("#workKpis").innerHTML = kpis.map((metric, index) => `<article class="kpi-card" style="--accent:${metric.accent};--i:${index}"><div class="kpi-top"><span>${escapeHtml(metric.label)}</span><span class="kpi-icon">${metric.icon}</span></div><div class="kpi-value">${escapeHtml(metric.value)}</div><div class="kpi-sub">${escapeHtml(metric.sub)}</div></article>`).join("");

  const search = pickerSearch(workFilter.search);
  const states = { all: () => true, job: (row) => row.state === "job", idle: (row) => row.state === "idle", hour: (row) => row.stopped >= 60 };
  const byName = (left, right) => left.name.localeCompare(right.name);
  const sorters = {
    stop: (left, right) => right.stopped - left.stopped || right.count - left.count || byName(left, right),
    share: (left, right) => (left.share ?? 2) - (right.share ?? 2) || right.stopped - left.stopped,
    units: (left, right) => left.units - right.units,
    late: (left, right) => (right.start?.minutes ?? -Infinity) - (left.start?.minutes ?? -Infinity),
    name: byName,
  };
  const list = scope.filter((row) => states[workFilter.state](row) && search.has(row.user, row.name)).sort(sorters[workFilter.sort]);
  workExport = list;
  if (!$("#workExcelButton").classList.contains("is-loading")) $("#workExcelButton").disabled = !list.length;
  const missing = search.missing(scope);
  $("#workMissing").hidden = !missing.length;
  $("#workMissing").textContent = missing.length ? t("pkMissing").replace("{list}", missing.join(", ")) : "";

  // Every bar shares one scale, so the same hour sits at the same place in each row.
  const drawn = list.filter((row) => row.day.spans.length);
  const from = drawn.length ? Math.floor(Math.min(...drawn.map((row) => row.day.spans[0].from)) / 60) * 60 : 0;
  const to = drawn.length ? Math.max(from + 60, Math.ceil(Math.max(...drawn.map((row) => Math.max(row.last, ...row.day.stops.map((stop) => stop.to)))) / 60) * 60) : 60;
  const ticks = drawn.length ? [0, .25, .5, .75, 1].map((part) => `<span style="left:${part * 100}%">${clockOf(Math.round(from + (to - from) * part))}</span>`).join("") : "";
  const now = (row) => (row.state === "gone" ? `<span class="picker-pill is-open">${row.last === null ? "—" : `${t("lvGoneShort")} ${clockOf(row.last)}`}</span>` : `<span class="picker-pill ${row.state === "job" ? "is-good" : "is-bad"}">${t(row.state === "job" ? "ojOnJob" : "ojIdle")} · ${formatDuration(row.minutes)}</span>`);
  const body = list.map((row, index) => {
    const known = row.day.jobs.length > 0;
    const time = (minutes) => (known && minutes >= 1 ? formatDuration(Math.round(minutes)) : "—");
    const other = workOther(row);
    const tone = row.stopped >= 60 ? "is-bad" : row.stopped > 0 ? "is-open" : "is-good";
    return `<tr><td>${index + 1}</td><td><a class="picker-name picker-link" href="${pickerHref(row.user)}"><span><strong>${escapeHtml(row.name)}</strong><small>${escapeHtml(row.user)}</small></span></a></td><td>${escapeHtml(row.keys.join(" / "))}</td><td>${escapeHtml(row.shift)}</td><td><b>${startText(row.start)}</b></td><td>${now(row)}</td><td><b>${time(row.busy)}</b></td><td>${known ? `<span class="picker-pill ${tone}">${row.stopped >= 1 ? formatDuration(row.stopped) : "0 min"}</span>` : `<small>${escapeHtml(t("wkOnlyOld"))}</small>`}</td><td>${known ? row.count : "—"}</td><td>${time(row.longest)}</td><td>${row.share === null ? "—" : `${Math.round(row.share * 100)}%`}</td><td>${time(row.short)}</td><td class="work-other">${other.map((item) => `<small>${escapeHtml(item.text)}</small>`).join("") || "—"}</td><td>${formatNumber(Math.round(row.units))}</td><td>${row.pace === null ? "—" : formatNumber(Math.round(row.pace))}</td><td class="work-day">${known ? `<div class="day-line">${dayPieces(row.day, from, to)}</div>` : "—"}</td></tr>`;
  }).join("");
  $("#workTable").innerHTML = `<thead><tr><th>#</th><th>${t("pkPicker")}</th><th>${t("warehouseShort")}</th><th>${t("shiftCol")}</th><th>${t("lvStart")}</th><th>${t("wkNow")}</th><th>${t("wkBusy")}</th><th>${t("wkStop")}</th><th>${t("wkStops")}</th><th>${t("wkLongest")}</th><th>${t("wkShare")}</th><th>${t("wkShort")}</th><th>${t("wkOther")}</th><th>${t("wkUnits")}</th><th>${t("wkPace")}</th><th class="work-day">${t("wkDay")}<div class="day-ticks">${ticks}</div></th></tr></thead><tbody>${body || `<tr><td colspan="16" class="empty-state">${escapeHtml(t(everyone.length ? "pkNoMatch" : "wkFail"))}</td></tr>`}</tbody>`;
  $("#workNote").textContent = t("wkNote").replaceAll("{min}", IDLE_ALERT_MINUTES);
}

async function exportWorkExcel() {
  const button = $("#workExcelButton");
  if (button.disabled || !workExport.length) return;
  const list = workExport;
  const label = button.querySelector(".report-button-label");
  const updated = followUpTime() || "";
  const filters = [[t("rptWarehouse"), workWarehouses.label()], [t("shiftCol"), workFilter.shift === "all" ? t("lvAnyShift") : workFilter.shift], [t("statusCol"), $("#workState").selectedOptions[0]?.textContent || ""]];
  button.disabled = true;
  button.classList.add("is-loading");
  label.textContent = t("reportPreparing");
  try {
    const XLSX = await ensureXlsxLibrary();
    const intro = [[`${t("wkMain")} ${t("wkAccent")}`], [t("pkSiteUpdate"), updated], ...filters, []];
    const minutes = (name) => `${name} (min)`;
    const header = ["#", t("nameCol"), t("userCol"), t("warehouse"), t("shiftCol"), t("lvStart"), t("wkNow"), minutes(t("wkBusy")), minutes(t("wkStop")), t("wkStops"), minutes(t("wkLongest")), `${t("wkShare")} %`, minutes(t("wkShort")), t("wkOther"), t("wkUnits"), t("wkPace"), t("wkDetail")];
    const rows = list.map((row, index) => {
      const known = row.day.jobs.length > 0;
      const time = (value) => (known ? Math.round(value) : "");
      return [index + 1, row.name, row.user, row.keys.join(" / "), row.shift === "—" ? "" : row.shift, row.start ? startText(row.start) : "", row.state === "gone" ? (row.last === null ? "" : `${t("lvGoneShort")} ${clockOf(row.last)}`) : `${t(row.state === "job" ? "ojOnJob" : "ojIdle")} ${formatDuration(row.minutes)}`,
        time(row.busy), time(row.stopped), known ? row.count : "", time(row.longest), row.share === null ? "" : Math.round(row.share * 100), time(row.short), known ? workOther(row).map((item) => item.text).join(", ") : t("wkOnlyOld"), Math.round(row.units), row.pace === null ? "" : Math.round(row.pace),
        row.day.counted.map((stop) => `${clockOf(stop.from)}–${stop.now ? t("ppNow") : clockOf(stop.to)} (${stop.own} min)`).join(", ")];
    });
    const sheet = XLSX.utils.aoa_to_sheet([...intro, header, ...rows]);
    sheet["!cols"] = [16, 26, 15, 14, 10, 13, 20, 17, 14, 8, 14, 15, 16, 38, 13, 18, 60].map((wch) => ({ wch }));
    sheet["!autofilter"] = { ref: XLSX.utils.encode_range({ s: { r: intro.length, c: 0 }, e: { r: intro.length + rows.length, c: header.length - 1 } }) };
    const book = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(book, sheet, "Work and stops");
    XLSX.writeFile(book, `noon-work-stops-${updated.slice(0, 10)}-${updated.slice(11, 16).replace(":", "")}.xlsx`);
  } catch (error) {
    console.error("Work Excel export failed:", error);
    alert(t("pkExcelFailed"));
  } finally {
    label.textContent = t("pkExcel");
    button.disabled = !workExport.length;
    button.classList.remove("is-loading");
  }
}

// The tote page. Two sources are put together: LiveTotes and LiveToteItems come with every sync, and the PICKING tab
// (the items file) knows what went into each tote, from which location and when, but trails them. Either works alone.
const TOTES_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=640251227`;
const TOTE_ITEMS_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=640251228`;
const pickingQuery = (query) => `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?gid=388051399&headers=1&tqx=out:csv&tq=${encodeURIComponent(query)}`;
const TOTE_LIST_MAX = 200;
const TOTE_CARDS_MAX = 10;
const toteStore = { live: [], items: new Map(), file: [], details: new Map(), loading: false, fileReady: false, loadedAt: 0, stamp: "", failed: false, search: "" };

const readToteTable = async (url) => {
  const reply = await fetch(`${url}&_=${Date.now()}`, { cache: "no-store" });
  const text = reply.ok ? await reply.text() : "";
  if (!reply.ok || text.includes("<!DOCTYPE html")) throw new Error(`HTTP ${reply.status}`);
  const [header = [], ...rows] = parseCsv(text);
  const at = new Map(header.map((name, index) => [String(name).replace(/^\uFEFF/, "").trim(), index]));
  return rows.map((row) => (name) => (at.has(name) ? textAt(row, at.get(name)).replace(/^'/, "") : ""));
};
// "2027-1-2 6:22:0.0" and "2027-01-02 6:22" both become "2027-01-02 06:22".
const plainStamp = (text) => {
  const parts = String(text || "").match(/^(\d{4})-(\d{1,2})-(\d{1,2})[ T](\d{1,2}):(\d{1,2})/);
  return parts ? `${parts[1]}-${parts[2].padStart(2, "0")}-${parts[3].padStart(2, "0")} ${parts[4].padStart(2, "0")}:${parts[5].padStart(2, "0")}` : "";
};
const toteDay = () => liveJobs?.today || (dashboardData?.date || "").replace(/-/g, "");
// A time of today is shown alone; one of another day keeps its date.
const toteTime = (stamp) => (!stamp ? "—" : stamp.slice(0, 10).replace(/-/g, "") === toteDay() ? stamp.slice(11) : stamp);
const toteUser = (text) => text.toLowerCase().split("@")[0];

async function loadTotes() {
  if (toteStore.loading) return;
  toteStore.loading = true;
  toteStore.stamp = liveData?.updated || "";
  toteStore.loadedAt = Date.now();
  const day = toteDay();
  const draw = () => { if (dashboardData) renderTotePage(dashboardData); };
  const live = Promise.all([readToteTable(TOTES_URL), readToteTable(TOTE_ITEMS_URL).catch(() => null)]).then(([totes, items]) => {
    toteStore.live = totes.filter((cell) => cell("date_key") === day && cell("tote")).map((cell) => ({
      tote: cell("tote").toUpperCase(), state: cell("status"), job: cell("job_nr"), user: toteUser(cell("picker")), key: warehouseKey(cell("warehouse")), zones: [cell("zone")].filter(Boolean), type: cell("picking_type"), wave: cell("cluster_rank"), dests: cell("destinations").split(" ").filter(Boolean),
      created: plainStamp(cell("job_created_at")), closed: plainStamp(cell("job_closed_at")), jobUnits: parseNumber(cell("job_picked")) || 0, skipped: parseNumber(cell("job_skipped")) || 0, totes: parseNumber(cell("totes_in_job")) || 1,
    }));
    if (items) {
      toteStore.items = new Map();
      items.filter((cell) => cell("date_key") === day).forEach((cell) => {
        const list = toteStore.items.get(cell("job_nr")) || [];
        list.push({ barcode: cell("barcode"), title: cell("title"), location: "", dest: "", units: parseNumber(cell("picked")) || 0, at: "" });
        toteStore.items.set(cell("job_nr"), list);
      });
    }
    draw();
  });
  const file = readToteTable(pickingQuery("select D, B, C, E, A, L, F, count(H), min(O), max(O), max(U), max(V) where D is not null group by D, B, C, E, A, L, F")).then((rows) => {
    const groups = new Map();
    rows.filter((cell) => cell("picking_container")).forEach((cell) => {
      const tote = cell("picking_container").toUpperCase();
      const id = `${tote}|${cell("job_nr")}`;
      const group = groups.get(id) || { tote, job: cell("job_nr"), user: toteUser(cell("username")), key: warehouseKey(cell("src_warehouse")), type: cell("picking_type"), zones: [], dests: [], units: 0, first: "", last: "", created: plainStamp(cell("max job_created_at")), closed: plainStamp(cell("max job_closed_at")) };
      const add = (list, value) => { if (value && !list.includes(value)) list.push(value); };
      add(group.zones, cell("zone_code"));
      add(group.dests, cell("destination_partner_warehouse_code"));
      group.units += parseNumber(cell("count sku")) || 0;
      const first = plainStamp(cell("min picked_at"));
      const last = plainStamp(cell("max picked_at"));
      if (first && (!group.first || first < group.first)) group.first = first;
      if (last > group.last) group.last = last;
      groups.set(id, group);
    });
    toteStore.file = [...groups.values()];
    toteStore.fileReady = true;
    toteStore.details.clear();
    draw();
  });
  const results = await Promise.allSettled([live, file]);
  results.filter((result) => result.status === "rejected").forEach((result) => console.error("Totes could not be loaded:", result.reason));
  toteStore.failed = results.some((result) => result.status === "rejected");
  toteStore.loading = false;
  draw();
}

// One row per tote and job, newest first. The live row wins where both sources know something.
function toteRows() {
  const rows = new Map(toteStore.file.map((row) => [`${row.tote}|${row.job}`, { ...row, state: "", wave: "", jobUnits: null, skipped: 0, totes: null, live: false }]));
  toteStore.live.forEach((row) => {
    const id = `${row.tote}|${row.job}`;
    const file = rows.get(id);
    rows.set(id, { units: null, first: "", last: "", ...file, ...row, dests: file?.dests.length ? file.dests : row.dests, zones: file?.zones.length ? file.zones : row.zones, live: true });
  });
  const inFile = new Map();
  toteStore.file.forEach((row) => inFile.set(row.job, (inFile.get(row.job) || 0) + row.units));
  const list = [...rows.values()];
  list.forEach((row) => {
    row.siblings = list.filter((other) => other.job === row.job && other.tote !== row.tote).map((other) => other.tote);
    row.complete = row.units !== null && (!row.live || (inFile.get(row.job) || 0) >= row.jobUnits);
    // A job with one tote has all its units in it, so the live number is right even before the items file.
    if (row.live && row.totes === 1) row.units = Math.max(row.units || 0, row.jobUnits);
    row.sortBy = row.last || row.closed || row.created;
  });
  return list.sort((left, right) => right.sortBy.localeCompare(left.sortBy));
}

const toteTerms = (text) => [...new Set(String(text).toUpperCase().split(/[\s,;،]+/).map((term) => term.replace(/_V\d+$/, "").replace(/[^A-Z0-9-]/g, "")).filter(Boolean))];

// What is inside the given totes, item by item, from the items file. Each tote is asked for once per load.
async function loadToteDetails(codes) {
  const wanted = codes.filter((code) => !toteStore.details.has(code));
  if (!wanted.length) return;
  const { details } = toteStore;
  const marks = new Map(wanted.map((code) => [code, { state: "loading", rows: [] }]));
  marks.forEach((mark, code) => details.set(code, mark));
  try {
    const rows = await readToteTable(pickingQuery(`select D, A, J, I, N, F, count(H), max(O), max(P) where ${wanted.map((code) => `D = '${code}'`).join(" or ")} group by D, A, J, I, N, F`));
    rows.forEach((cell) => marks.get(cell("picking_container").toUpperCase())?.rows.push({ job: cell("job_nr"), barcode: cell("pbarcode_canonical"), title: cell("title"), location: cell("location_code"), dest: cell("destination_partner_warehouse_code"), units: parseNumber(cell("count sku")) || 0, at: plainStamp(cell("max picked_at")), received: plainStamp(cell("max putaway_or_missing_in_ds_at")) }));
    marks.forEach((mark) => { mark.state = "ready"; });
  } catch (error) {
    console.error("Tote items could not be loaded:", error);
    marks.forEach((mark) => { mark.state = "failed"; });
  }
  if (dashboardData) renderTotePage(dashboardData);
}

const toteState = (row) => (["picking", "dropped", "closed"].includes(row.state) ? row.state : "picked");
const toteStatePill = (row) => `<span class="picker-pill ${toteState(row) === "picking" ? "is-open" : "is-good"}">${t(`ttState_${toteState(row)}`)}</span>`;
const typeText = (type) => (type ? PICKING_TYPE_SHORT[type] || type : "—");

function toteCard(row, names) {
  const detail = toteStore.details.get(row.tote);
  const exact = (detail?.rows || []).filter((item) => item.job === row.job);
  const jobItems = (toteStore.items.get(row.job) || []).filter((item) => item.units > 0);
  const useLive = !row.complete && jobItems.length > 0;
  const items = (useLive ? jobItems : exact).slice().sort((left, right) => left.at.localeCompare(right.at) || left.title.localeCompare(right.title));
  const waiting = !useLive && (!detail || detail.state === "loading") && (row.complete || !toteStore.fileReady || row.units !== null);
  const note = useLive ? (row.totes > 1 ? t("ttJobItems").replace("{n}", row.totes) : t("ttLiveItems")) : items.length && !row.complete ? t("ttPartItems") : "";
  const received = exact.map((item) => item.received).filter(Boolean).sort().pop();
  const name = names.get(row.user);
  const facts = [
    [t("ttFirst"), toteTime(row.first)], [t("ttLast"), toteTime(row.last)], [t("ttUnits"), row.units === null ? "—" : formatNumber(row.units)], [t("warehouse"), row.key || "—"],
    [t("ttZone"), row.zones.map(zoneShort).join(", ") || "—"], [t("ttType"), typeText(row.type)], [t("ttDest"), row.dests.join(", ") || "—"], ...(row.wave ? [[t("ttWave"), row.wave]] : []),
    [t("ttStart"), toteTime(row.created)], [t("ttEnd"), row.closed ? toteTime(row.closed) : row.live ? t("ttOpen") : "—"], ...(row.jobUnits === null ? [] : [[t("ttJobUnits"), formatNumber(row.jobUnits)]]), ...(row.skipped ? [[t("ttSkipped"), formatNumber(row.skipped)]] : []), ...(received ? [[t("ttReceived"), toteTime(received)]] : []),
  ];
  const table = items.length ? `<div class="table-scroll tote-items"><table class="picker-table plan-table"><thead><tr><th>#</th><th>${t("ttItem")}</th><th>${t("ttBarcode")}</th><th>${t("ttUnits")}</th>${useLive ? "" : `<th>${t("ttLocation")}</th><th>${t("ttWhen")}</th>`}</tr></thead><tbody>${items.map((item, index) => `<tr><td>${index + 1}</td><td>${escapeHtml(item.title || "—")}</td><td>${escapeHtml(item.barcode || "—")}</td><td><b>${formatNumber(item.units)}</b></td>${useLive ? "" : `<td>${escapeHtml(item.location || "—")}</td><td>${toteTime(item.at)}</td>`}</tr>`).join("")}</tbody></table></div>`
    : `<p class="picker-note">${t(waiting ? "ttLoadingItems" : detail?.state === "failed" ? "ttItemsFailed" : "ttNoItems")}</p>`;
  return `<article class="panel tote-card"><div class="tote-head"><div><small>${t("ttTote")}</small><h3>${escapeHtml(row.tote)}</h3></div>${toteStatePill(row)}<div class="tote-who"><small>${t("ttPickedBy")}</small>${row.user ? `<a class="picker-link" href="${pickerHref(row.user)}"><strong>${escapeHtml(name || row.user)}</strong></a><span>${escapeHtml([name ? row.user : "", shiftLabel(staffShifts.get(staffKey(row.user)))].filter((part) => part && part !== "—").join(" · "))}</span>` : "<strong>—</strong>"}</div></div>
    <dl class="tote-facts">${facts.map(([label, value]) => `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`).join("")}</dl>
    <p class="tote-job">${t("ttJob")}: <b>${escapeHtml(row.job)}</b>${row.siblings.length ? `<br>${t("ttOthers")}: ${row.siblings.map((code) => `<button type="button" data-tote="${escapeHtml(code)}">${escapeHtml(code)}</button>`).join(" ")}` : ""}</p>
    ${note ? `<p class="picker-note tote-note">${escapeHtml(note)}</p>` : ""}${table}</article>`;
}

function renderTotePage(data) {
  if (location.hash !== "#tote") return;
  // The page's tables are read only while it is open: when a sync has come since, or after five minutes.
  const stale = (liveData?.updated || "") !== toteStore.stamp || Date.now() - toteStore.loadedAt >= 290000;
  if (stale && !toteStore.loading) loadTotes();
  const names = shortNames(data);
  const everything = toteRows();
  const terms = toteTerms(toteStore.search);
  const hit = (row, term) => row.tote.includes(term) || row.job.toUpperCase() === term;
  const list = terms.length ? everything.filter((row) => terms.some((term) => hit(row, term))) : everything;
  const missing = terms.filter((term) => !everything.some((row) => hit(row, term)));
  const cards = terms.length && list.length <= TOTE_CARDS_MAX ? list : [];
  $("#toteUpdated").textContent = (toteStore.live.length ? toteStore.stamp.slice(11, 16) : "") || followUpTime()?.slice(11, 16) || "—";
  const message = toteStore.failed && !everything.length ? t("ttFailed") : missing.length && everything.length ? t(toteStore.fileReady || toteStore.failed ? "ttMissing" : "ttMissingWait").replace("{list}", missing.join(", ")) : "";
  $("#toteMissing").hidden = !message;
  $("#toteMissing").textContent = message;
  $("#toteMany").hidden = !(terms.length && list.length > TOTE_CARDS_MAX);
  $("#toteMany").textContent = t("ttMany").replace("{n}", formatNumber(list.length));
  $("#toteCards").innerHTML = cards.map((row) => toteCard(row, names)).join("");
  const shown = list.slice(0, TOTE_LIST_MAX);
  $("#totePanel").hidden = cards.length > 0 || (terms.length > 0 && !list.length);
  $("#toteTable").innerHTML = `<thead><tr><th>#</th><th>${t("ttTote")}</th><th>${t("ttPicker")}</th><th>${t("ttState")}</th><th>${t("ttUnits")}</th><th>${t("ttFirst")}</th><th>${t("ttLast")}</th><th>${t("warehouseShort")}</th><th>${t("ttZone")}</th><th>${t("ttType")}</th><th>${t("ttDest")}</th></tr></thead><tbody>${shown.map((row, index) => `<tr><td>${index + 1}</td><td><button type="button" class="tote-code" data-tote="${escapeHtml(row.tote)}">${escapeHtml(row.tote)}</button></td><td>${row.user ? `<a class="picker-name picker-link" href="${pickerHref(row.user)}"><span><strong>${escapeHtml(names.get(row.user) || row.user)}</strong><small>${escapeHtml(row.user)}</small></span></a>` : "—"}</td><td>${toteStatePill(row)}</td><td><b>${row.units === null ? "—" : formatNumber(row.units)}</b></td><td>${toteTime(row.first)}</td><td>${toteTime(row.last)}</td><td>${escapeHtml(row.key)}</td><td>${escapeHtml(row.zones.map(zoneShort).join(", ") || "—")}</td><td>${escapeHtml(typeText(row.type))}</td><td>${escapeHtml(row.dests.join(", ") || "—")}</td></tr>`).join("") || `<tr><td colspan="11">${t(toteStore.loading ? "ttLoading" : "ttFailed")}</td></tr>`}</tbody>`;
  $("#toteNote").textContent = `${list.length > shown.length ? `${t("ttShown").replace("{n}", formatNumber(shown.length)).replace("{total}", formatNumber(list.length))} ` : ""}${t("ttSource")}`;
  // Short codes wait for more letters, so typing does not ask for the items of every tote on the way.
  if (cards.length && terms.every((term) => term.length >= 6)) {
    window.clearTimeout(toteStore.timer);
    toteStore.timer = window.setTimeout(() => loadToteDetails([...new Set(cards.filter((row) => row.complete || row.units !== null || !toteStore.fileReady).map((row) => row.tote))]), 350);
  }
}

function searchTote(text) {
  toteStore.search = text;
  $("#toteSearch").value = text;
  if (dashboardData) renderTotePage(dashboardData);
  window.scrollTo({ top: 0 });
}

function renderLivePage(data) {
  const everyone = livePeople(data);
  renderFollowUps(everyone);
  const counts = new Map();
  everyone.filter((row) => row.state !== "gone").forEach((row) => counts.set(row.key, (counts.get(row.key) || 0) + 1));
  liveWarehouses.render(everyone.map((row) => row.key), counts);
  fillSelect($("#liveState"), [["all", t("lvAll")], ["late", t("ojIdleLong").replace("{min}", IDLE_ALERT_MINUTES)], ["idle", t("ojIdle")], ["job", t("ojOnJob")], ["long", t("lvLongJob")], ["gone", t("lvGone")]], liveFilter.state);
  const search = liveFilter.search.trim();
  const wanted = pickerSearch(search);
  const scope = everyone.filter((row) => liveWarehouses.has(row.key));
  const found = (row) => wanted.has(row.user, row.name);
  const matches = {
    all: (row) => row.state !== "gone", idle: (row) => row.state === "idle", job: (row) => row.state === "job", gone: (row) => row.state === "gone",
    late: (row) => row.state === "idle" && row.late, long: (row) => row.state === "job" && row.late,
  };
  const people = (state) => new Set(scope.filter(matches[state]).map((row) => row.user)).size;
  $("#liveUpdated").textContent = followUpTime()?.slice(11, 16) || "—";
  // The bookmark repeats every five minutes; past ten the times shown no longer hold.
  const cairoNow = new Intl.DateTimeFormat("sv-SE", { timeZone: "Africa/Cairo", dateStyle: "short", timeStyle: "short" }).format(new Date());
  const age = liveData ? stampMinutes(cairoNow) - stampMinutes(followUpTime()) : 0;
  $("#liveStale").hidden = age <= 10;
  $("#liveStale").textContent = age > 10 ? t("lvStale").replace("{time}", formatDuration(age)) : "";
  const worst = scope.find(matches.idle);
  const longest = scope.find(matches.job);
  const kpis = [
    { state: "job", label: t("ojOnJob"), value: people("job"), sub: longest ? t("lvLongest").replace("{time}", formatDuration(longest.minutes)) : "—", icon: "✓", accent: colors.green },
    { state: "idle", label: t("ojIdle"), value: people("idle"), sub: worst ? t("lvLongest").replace("{time}", formatDuration(worst.minutes)) : "—", icon: "◷", accent: colors.amber },
    { state: "late", label: t("ojIdleLong").replace("{min}", IDLE_ALERT_MINUTES), value: people("late"), sub: t("lvLateSub"), icon: "!", accent: colors.red },
    { state: "long", label: t("lvLongJob"), value: people("long"), sub: t("lvLongSub"), icon: "▲", accent: colors.violet },
  ];
  $("#liveKpis").innerHTML = kpis.map((metric, index) => `<article class="kpi-card" style="--accent:${metric.accent};--i:${index}"><div class="kpi-top"><span>${escapeHtml(metric.label)}</span><span class="kpi-icon">${metric.icon}</span></div><div class="kpi-value">${formatNumber(metric.value)}</div><div class="kpi-sub">${escapeHtml(metric.sub)}</div></article>`).join("");
  fillSelect($("#liveSort"), [["idle", t("lvSortIdle")], ["slow", t("lvSortSlow")], ["start", t("lvSortStart")]], liveFilter.sort);
  $("#liveTableSub").textContent = t({ slow: "lvSlowSub", start: "lvStartSub" }[liveFilter.sort] || "lvTableSub").replace("{min}", PACE_MIN_MINUTES);
  // Slowest first: fewest units per hour inside the open job, so few units over a long time comes on top;
  // on a tie the longer time leads. Then jobs that just started, then idle pickers.
  const pace = (row) => (row.state === "job" && row.minutes >= PACE_MIN_MINUTES ? (row.picked / row.minutes) * 60 : null);
  const group = (row) => (row.state !== "job" ? 2 : pace(row) === null ? 1 : 0);
  const zonesOf = (row) => (row.zones || [row.zone]).filter(Boolean).map(zoneShort);
  const startHour = (row) => (row.start ? clockOf(row.start.minutes).slice(0, 2) : "");
  // The table's own filters. Each menu counts the pickers the other filters leave, so no choice leads nowhere by surprise.
  const fields = {
    shift: { all: "lvAnyShift", values: (row) => (row.shift === "—" ? [] : [row.shift]), text: (value) => value },
    type: { all: "lvAnyType", values: (row) => (row.type ? [row.type] : []), text: (value) => PICKING_TYPE_SHORT[value] || value },
    zone: { all: "lvAnyZone", values: zonesOf, text: (value) => value },
    start: { all: "lvAnyStart", values: (row) => (startHour(row) ? [startHour(row)] : []), text: (value) => `${value}:00 – ${value}:59` },
  };
  const passes = (row, except) => Object.entries(fields).every(([field, item]) => field === except || liveFilter[field] === "all" || item.values(row).includes(liveFilter[field]));
  const inState = scope.filter((row) => matches[liveFilter.state](row) && found(row));
  Object.entries(fields).forEach(([field, item]) => {
    const users = new Map(liveFilter[field] === "all" ? [] : [[liveFilter[field], new Set()]]);
    inState.filter((row) => passes(row, field)).forEach((row) => item.values(row).forEach((value) => users.set(value, (users.get(value) || new Set()).add(row.user))));
    const options = [...users].sort((left, right) => left[0].localeCompare(right[0], "en", { numeric: true })).map(([value, set]) => [value, `${item.text(value)} (${set.size})`]);
    fillSelect($(`#live${field[0].toUpperCase()}${field.slice(1)}`), [["all", t(item.all)], ...options], liveFilter[field]);
  });
  $("#liveClear").hidden = !search && liveFilter.state === "all" && Object.keys(fields).every((field) => liveFilter[field] === "all");
  const listed = inState.filter((row) => passes(row));
  if (liveFilter.sort === "start") listed.sort((left, right) => (right.start?.minutes ?? -Infinity) - (left.start?.minutes ?? -Infinity));
  if (liveFilter.sort === "slow") listed.sort((left, right) => group(left) - group(right) || (pace(left) ?? 0) - (pace(right) ?? 0) || right.minutes - left.minutes);
  liveExport = listed.map((row) => ({
    ...row,
    pace: pace(row),
    zoneText: (row.zones || [row.zone]).filter(Boolean).map((name) => name.replace(/^STOCK-S-/i, "")).join(" / "),
    statusText: t({ job: "ojOnJob", idle: "ojIdle", gone: "lvGone" }[row.state]),
  }));
  if (!$("#liveExcelButton").classList.contains("is-loading")) $("#liveExcelButton").disabled = !liveExport.length;
  const rows = liveExport.map((row, index) => {
    const onJob = row.state === "job";
    return `<tr><td>${index + 1}</td><td><a class="picker-name picker-link" href="${pickerHref(row.user)}"><span><strong>${escapeHtml(row.name)}</strong><small>${escapeHtml(row.user)}</small></span></a></td><td><span class="picker-pill ${onJob ? "is-good" : row.late ? "is-bad" : "is-open"}">${escapeHtml(row.statusText)}</span>${row.carried && onJob ? ` <small>${t("ojCarried")}</small>` : ""}</td><td><span class="picker-pill ${row.late ? "is-bad" : onJob ? "is-good" : "is-open"}">${formatDuration(row.minutes)}</span></td><td>${escapeHtml(row.since.slice(11, 16))}</td><td><b>${startText(row.start)}</b></td><td>${escapeHtml(row.key)}</td><td>${escapeHtml(row.zoneText || "—")}</td><td>${escapeHtml(PICKING_TYPE_SHORT[row.type] || row.type)}</td><td>${escapeHtml(row.shift)}</td><td>${onJob ? formatNumber(Math.round(row.picked)) : "—"}</td><td>${row.pace === null ? "—" : `<b>${formatNumber(Math.round(row.pace))}</b>`}</td><td>${row.today === undefined || typeof row.today === "boolean" ? "—" : formatNumber(Math.round(row.today))}</td></tr>`;
  }).join("");
  $("#liveTable").innerHTML = `<thead><tr><th>#</th><th>${t("pkPicker")}</th><th>${t("statusCol")}</th><th>${t("ojTime")}</th><th>${t("ojStarted")}</th><th>${t("lvStart")}</th><th>${t("warehouseShort")}</th><th>${t("ojZone")}</th><th>${t("pkTypeCol")}</th><th>${t("shiftCol")}</th><th>${t("ojPicked")}</th><th>${t("lvPace")}</th><th>${t("lvToday")}</th></tr></thead><tbody>${rows || `<tr><td colspan="13" class="empty-state">${t(everyone.length ? "pkNoMatch" : liveData ? "lvWriting" : "ojNoSync")}</td></tr>`}</tbody>`;
  const notes = [];
  if (people("gone")) notes.push(t("lvGoneNote").replace("{count}", formatNumber(people("gone"))));
  if (liveData && everyone.length && !liveNow.length) notes.push(t("lvOldNote"));
  $("#liveNote").textContent = notes.join(" ");
}

// Picking by hour, laid out like the incidents table: pickers, units, the rolled target, and units per picking type.
function renderPickingHours(data) {
  const keys = selectedKeys();
  const types = pickerFilter.types;
  const inHours = (hour) => (pickerFilter.from === null || hour >= pickerFilter.from) && (pickerFilter.to === null || hour <= pickerFilter.to);
  const rows = (liveJobs?.rows || []).filter((row) => (!keys || keys.includes(warehouseKey(row.warehouse))) && (!types || types.includes(row.type)) && inHours(row.hour));
  const productivity = pickerProductivity(data, { allHours: true });
  const targetAt = (hour) => productivity.warehouses.filter((warehouse) => !keys || keys.includes(warehouse.key)).reduce((sum, warehouse) => sum + (warehouse.targets.get(hour) || 0), 0);
  const groups = new Map();
  const blank = () => ({ users: new Set(), units: 0, types: new Map() });
  const total = blank();
  rows.forEach((row) => {
    if (!groups.has(row.hour)) groups.set(row.hour, blank());
    [groups.get(row.hour), total].forEach((group) => {
      group.users.add(row.user);
      group.units += row.picked;
      group.types.set(row.type, (group.types.get(row.type) || 0) + row.picked);
    });
  });
  const hours = [...groups.keys()].sort((left, right) => left - right);
  const typeList = PICKING_TYPES.filter(([type]) => !types || types.includes(type));
  // The total holds the shown hours to the plan itself (the hourly base, without the shortfall each hour carries on),
  // and gives units per picker as the average over picker-hours.
  const base = productivity.warehouses.filter((warehouse) => !keys || keys.includes(warehouse.key)).reduce((sum, warehouse) => sum + (warehouse.target || 0), 0);
  const totalTarget = base * hours.filter((hour) => hour >= PLAN_START_HOUR && hour < PLAN_END_HOUR).length;
  const pickerHours = hours.reduce((sum, hour) => sum + groups.get(hour).users.size, 0);
  const openHour = hours.length > 1 && productivity.isOpen(hours[hours.length - 1]) ? hours[hours.length - 1] : null;
  const rate = (units, target, open) => (open ? t("hourOpen") : target ? `${Math.round((units / target) * 100)}%` : "—");
  const cells = (group, target, open = false, perPicker = group.users.size) => `<td>${formatNumber(group.users.size)}</td><td><b>${formatNumber(Math.round(group.units))}</b></td><td>${target ? formatNumber(Math.round(target)) : "—"}</td><td>${rate(group.units, target, open)}</td>${typeList.map(([type]) => `<td>${formatNumber(Math.round(group.types.get(type) || 0))}</td>`).join("")}<td>${perPicker ? formatNumber(Math.round(group.units / perPicker)) : "—"}</td>`;
  const head = `<th>${t("time")}</th><th>${t("pkByHourPickers")}</th><th>${t("pkByHourUnits")}</th><th>${t("pkByHourTarget")}</th><th>${t("pkByHourRate")}</th>${typeList.map(([type]) => `<th>${escapeHtml(PICKING_TYPE_SHORT[type])}</th>`).join("")}<th>${t("pkByHourPerPicker")}</th>`;
  $("#pickingHours").innerHTML = hours.length
    ? `<table class="picker-summary"><thead><tr>${head}</tr></thead><tbody>${hours.map((hour) => `<tr><td class="warehouse-name">${formatHour(hour)}</td>${cells(groups.get(hour), targetAt(hour), hour === openHour)}</tr>`).join("")}</tbody>${hours.length > 1 ? `<tfoot><tr><td class="warehouse-name">${escapeHtml(t("overallTotal"))}</td>${cells(total, totalTarget, false, pickerHours)}</tr></tfoot>` : ""}</table>`
    : `<div class="empty-state">${t("pkNoData")}</div>`;
}

function renderIncidents(data) {
  const section = $("#incidents");
  section.hidden = !liveIncidents;
  if (!liveIncidents) return;
  const items = incidentsInScope();
  const names = pickerNames(data);
  const total = incidentTotals(items);
  const picked = pickerScope(pickerProductivity(data, { allHours: true, from: pickerFilter.from, to: pickerFilter.to }), { keys: selectedKeys() }).reduce((sum, picker) => sum + picker.units + picker.openUnits, 0);
  const share = picked + total.units ? (total.units / (picked + total.units)) * 100 : 0;
  const kpis = [
    { label: t("icReports"), value: formatNumber(total.reports), sub: t("icReportsSub"), icon: "⚑", accent: colors.amber },
    { label: t("icUnits"), value: formatNumber(total.units), sub: `${share.toFixed(1)}% ${t("icOfPicked")}`, icon: "!", accent: colors.red },
    ...INCIDENT_REASONS.map((reason, index) => ({ label: reasonLabel(reason), value: formatNumber(total.reasons.get(reason) || 0), sub: total.units ? `${Math.round(((total.reasons.get(reason) || 0) / total.units) * 100)}% ${t("icOfUnits")}` : "—", icon: ["?", "✕", "⌛"][index], accent: [colors.violet, colors.red, colors.amber][index] })),
    { label: t("icPickers"), value: formatNumber(new Set(items.map((item) => item.user)).size), sub: t("icPickersSub"), icon: "♙", accent: colors.blue },
  ];
  $("#incidentKpis").innerHTML = kpis.map((metric, index) => `<article class="kpi-card" style="--accent:${metric.accent};--i:${index}"><div class="kpi-top"><span>${escapeHtml(metric.label)}</span><span class="kpi-icon">${metric.icon}</span></div><div class="kpi-value">${escapeHtml(metric.value)}</div><div class="kpi-sub">${escapeHtml(metric.sub)}</div></article>`).join("");

  const reasonCells = (group) => INCIDENT_REASONS.map((reason) => `<td>${formatNumber(group.reasons.get(reason) || 0)}</td>`).join("");
  const reasonHeads = INCIDENT_REASONS.map((reason) => `<th>${escapeHtml(reasonLabel(reason))}</th>`).join("");
  const table = (headers, rows, foot = "") => (rows ? `<table class="picker-summary"><thead><tr>${headers}</tr></thead><tbody>${rows}</tbody>${foot}</table>` : `<div class="empty-state">${t("icNone")}</div>`);
  const totalLine = (label) => `<tfoot><tr><td class="warehouse-name">${escapeHtml(label)}</td><td>${formatNumber(total.reports)}</td><td>${formatNumber(total.units)}</td>${reasonCells(total)}</tr></tfoot>`;
  const byWarehouse = incidentGroups(items, (item) => item.key).sort((left, right) => right.units - left.units);
  $("#incidentWarehouses").innerHTML = table(`<th>${t("warehouse")}</th><th>${t("icReports")}</th><th>${t("icUnits")}</th>${reasonHeads}`,
    byWarehouse.map((group) => `<tr><td class="warehouse-name">${escapeHtml(group.key)}</td><td>${formatNumber(group.reports)}</td><td><b>${formatNumber(group.units)}</b></td>${reasonCells(group)}</tr>`).join(""), byWarehouse.length > 1 ? totalLine(t("overallTotal")) : "");
  const byHour = incidentGroups(items, (item) => item.hour).sort((left, right) => left.key - right.key);
  $("#incidentHours").innerHTML = table(`<th>${t("time")}</th><th>${t("icReports")}</th><th>${t("icUnits")}</th>${reasonHeads}`,
    byHour.map((group) => `<tr><td class="warehouse-name">${formatHour(group.key)}</td><td>${formatNumber(group.reports)}</td><td><b>${formatNumber(group.units)}</b></td>${reasonCells(group)}</tr>`).join(""), byHour.length > 1 ? totalLine(t("overallTotal")) : "");

  const top = (keyOf) => incidentGroups(items, keyOf).sort((left, right) => right.units - left.units || right.reports - left.reports).slice(0, 10);
  $("#incidentLocations").innerHTML = table(`<th>${t("icLocation")}</th><th>${t("warehouseShort")}</th><th>${t("icReports")}</th><th>${t("icUnits")}</th><th>${t("icMainReason")}</th>`,
    top((item) => `${item.key}|${item.location}`).map((group) => `<tr><td class="warehouse-name">${escapeHtml(group.items[0].location)}<small class="ic-sub">${escapeHtml(group.items[0].zone)}</small></td><td>${escapeHtml(group.items[0].key)}</td><td>${formatNumber(group.reports)}</td><td><b>${formatNumber(group.units)}</b></td><td>${escapeHtml(topReason(group))}</td></tr>`).join(""));
  $("#incidentSkus").innerHTML = table(`<th>SKU</th><th>${t("icReports")}</th><th>${t("icUnits")}</th><th>${t("icLocations")}</th><th>${t("icMainReason")}</th>`,
    top((item) => item.sku).map((group) => `<tr><td class="warehouse-name">${escapeHtml(group.key)}<small class="ic-sub">${escapeHtml(group.items[0].barcode)}</small></td><td>${formatNumber(group.reports)}</td><td><b>${formatNumber(group.units)}</b></td><td>${formatNumber(new Set(group.items.map((item) => item.location)).size)}</td><td>${escapeHtml(topReason(group))}</td></tr>`).join(""));
  $("#incidentPickers").innerHTML = table(`<th>${t("pkPicker")}</th><th>${t("warehouseShort")}</th><th>${t("icReports")}</th><th>${t("icUnits")}</th><th>${t("icMainReason")}</th>`,
    top((item) => item.user.toLowerCase()).map((group) => `<tr><td>${pickerNameCell({ name: names.get(group.key) || "", user: group.items[0].user.split("@")[0], fullName: names.get(group.key) || "" })}</td><td>${escapeHtml([...new Set(group.items.map((item) => item.key))].join(" / "))}</td><td>${formatNumber(group.reports)}</td><td><b>${formatNumber(group.units)}</b></td><td>${escapeHtml(topReason(group))}</td></tr>`).join(""));
}

// warehouses is null for every warehouse, or the keys picked in the plan's warehouse menu.
const planFilter = { warehouses: null, type: "all", limit: 50, search: "" };

function planWarehouseLabel() {
  return planFilter.warehouses ? planFilter.warehouses.join(", ") : t("pkAllWarehouses");
}

function renderPlanWarehousePicker(keys) {
  if (planFilter.warehouses) planFilter.warehouses = planFilter.warehouses.filter((key) => keys.includes(key));
  if (planFilter.warehouses && (!planFilter.warehouses.length || planFilter.warehouses.length === keys.length)) planFilter.warehouses = null;
  $("#planWarehouseLabel").textContent = planWarehouseLabel();
  const chosen = planMenuCleared ? [] : planFilter.warehouses || keys;
  $("#planWarehouseMenu").innerHTML = `<label class="wh-option wh-option-all"><input type="checkbox" data-plan-key="all"${planFilter.warehouses || planMenuCleared ? "" : " checked"}><span>${escapeHtml(t("pkAllWarehouses"))}</span></label>${keys.map((key) => `<label class="wh-option"><input type="checkbox" data-plan-key="${escapeHtml(key)}"${chosen.includes(key) ? " checked" : ""}><span>${escapeHtml(key)}</span></label>`).join("")}`;
}

function planInScope(item) {
  const search = planFilter.search.trim().toLowerCase();
  return (!planFilter.warehouses || planFilter.warehouses.includes(item.key))
    && (planFilter.type === "all" || item.type === planFilter.type)
    && (!search || item.zone.toLowerCase().includes(search) || (item.location || "").toLowerCase().includes(search));
}

// One row per zone for the plan's filters, biggest left first: what Zone Level View shows left, and the pickers who
// picked in the zone in the latest synced hour or the one before it, with their units. Left is also given as a share of everything left in
// the chosen warehouses, whatever the type or search filter.
function clockHour(hour) {
  return `${hour % 12 || 12} ${hour < 12 ? "AM" : "PM"}`;
}

function planZoneBoard() {
  const allLeft = planZones.filter((zone) => !planFilter.warehouses || planFilter.warehouses.includes(zone.key)).reduce((sum, zone) => sum + zone.pending, 0);
  const hours = [...pickerZones.keys()].map((key) => Number(key.split("|")[0]));
  const hour = hours.length ? Math.max(...hours) : null;
  const names = new Map();
  if (dashboardData) pickerProductivity(dashboardData, { allHours: true }).pickers.forEach((picker) => names.set(picker.user.toLowerCase().split("@")[0], picker.name || picker.fullName || picker.user));
  const jobTimes = new Map();
  openJobTimes().forEach((job) => job.zones.forEach((zone) => {
    const id = `${job.user}|${job.key}|${zone}`;
    if (!jobTimes.has(id)) jobTimes.set(id, job.minutes);
  }));
  // Where each picker is now: the zones of their open jobs, or the zone of the last job they closed.
  // A picker who moved on is left out of the zone they came from. The older bookmark does not send this.
  const placeNow = new Map();
  liveNow.filter((row) => row.zone).forEach((row) => {
    const place = placeNow.get(row.user) || { job: new Set(), idle: new Set() };
    place[row.state === "job" ? "job" : "idle"].add(`${row.key}|${row.zone}`);
    placeNow.set(row.user, place);
  });
  const idleTimes = new Map(idlePickers().map((row) => [row.user, row.minutes]));
  const isHere = (user, id) => {
    const place = placeNow.get(user);
    return !place || (place.job.size ? place.job : place.idle).has(id);
  };
  const board = new Map();
  const entry = (key, zone) => {
    const id = `${key}|${zone}`;
    if (!board.has(id)) board.set(id, { key, zone, types: new Map(), pending: 0, batch: 0, multi: 0, live: 0, people: new Map() });
    return board.get(id);
  };
  planZones.filter(planInScope).forEach((zone) => {
    const item = entry(zone.key, zone.zone);
    item.pending += zone.pending;
    item.live += zone.pickers;
    item.types.set(zone.type, (item.types.get(zone.type) || 0) + zone.pending + zone.inProgress);
    // Left split by picking type: batch (dynamic and static together) and multi store.
    if (String(zone.type).startsWith("batch")) item.batch += zone.pending;
    else item.multi += zone.pending;
  });
  pickerZones.forEach((items, id) => {
    const [itemHour, user] = id.split("|");
    // The hour in progress and the one before it, so the start of an hour still shows who is on each zone.
    if (hour === null || Number(itemHour) < hour - 1) return;
    items.filter((item) => (item.picked > 0 || item.open) && planInScope(item) && isHere(user, `${item.key}|${item.zone}`)).forEach((item) => {
      const zone = entry(item.key, item.zone);
      if (!zone.types.has(item.type)) zone.types.set(item.type, 0);
      const person = zone.people.get(user) || { units: 0, open: false };
      zone.people.set(user, { units: person.units + item.picked, open: person.open || item.open });
    });
  });
  if (liveNow.length) openJobTimes().map((job) => ({ ...job, location: "" })).filter((job) => job.zone && planInScope(job)).forEach((job) => {
    const zone = entry(job.key, job.zone);
    if (!zone.people.has(job.user)) zone.people.set(job.user, { units: Math.round(job.picked), open: true });
  });
  const rows = [...board.values()].map((item) => {
    const people = [...item.people.entries()].sort((left, right) => right[1].units - left[1].units).map(([user, person]) => ({ user, name: names.get(user) || user, units: Math.round(person.units), open: person.open, minutes: jobTimes.get(`${user}|${item.key}|${item.zone}`) ?? null, idle: placeNow.has(user) && !placeNow.get(user).job.size ? idleTimes.get(user) ?? null : null }));
    const onJob = people.filter((person) => person.idle === null).length;
    return { ...item, people, working: Math.max(onJob, item.live), unnamed: Math.max(0, item.live - onJob), leftShare: allLeft ? item.pending / allLeft : null };
  }).filter((item) => item.pending > 0 || item.people.length).sort((left, right) => right.pending - left.pending || right.working - left.working);
  return { rows, hour };
}

// The plan lists the locations holding the most units still to pick, so the floor can clear the big ones first.
function renderPlanPage(data) {
  const locations = planLocations ? planLocations.rows.filter(planInScope) : [];
  const zones = planZones.filter(planInScope).sort((left, right) => right.pending - left.pending);
  const allKeys = [...new Set([...(planLocations?.rows || []), ...planZones].map((item) => item.key))].filter(Boolean).sort();
  renderPlanWarehousePicker(allKeys);
  fillSelect($("#planType"), [["all", t("pkAllTypes")], ...PICKING_TYPES.map(([type, label]) => [type, label])], planFilter.type);
  fillSelect($("#planLimit"), [["20", "20"], ["50", "50"], ["100", "100"], ["10000", t("plAll")]], String(planFilter.limit));

  const today = data.date || "";
  const imported = planLocations?.importedAt || "";
  $("#planUpdated").textContent = imported || "—";
  const stale = planLocations && imported && today && !imported.startsWith(today);
  $("#planStale").hidden = !stale && !!planLocations;
  $("#planStale").textContent = planLocations ? t("plStale").replace("{time}", imported) : t("plMissing");

  const total = locations.reduce((sum, item) => sum + item.pending, 0);
  const top20 = locations.slice(0, 20).reduce((sum, item) => sum + item.pending, 0);
  const zonePending = zones.reduce((sum, item) => sum + item.pending, 0);
  const kpis = [
    { label: t("plKpiPending"), value: formatNumber(total), sub: `${formatNumber(locations.length)} ${t("plLocationsWord")}`, icon: "⌖", accent: colors.red },
    { label: t("plKpiTop20"), value: total ? `${Math.round((top20 / total) * 100)}%` : "—", sub: `${formatNumber(top20)} ${t("plUnitsWord")}`, icon: "▲", accent: colors.amber },
    { label: t("plKpiBig"), value: formatNumber(locations.filter((item) => item.pending >= 30).length), sub: t("plKpiBigSub"), icon: "!", accent: colors.violet },
    { label: t("plKpiZones"), value: formatNumber(zonePending), sub: `${formatNumber(zones.filter((item) => item.pending > 0).length)} ${t("plZonesWord")} · ${formatNumber(zones.reduce((sum, item) => sum + item.pickers, 0))} ${t("pkStatusActive")}`, icon: "▦", accent: colors.blue },
  ];
  $("#planKpis").innerHTML = kpis.map((metric, index) => `<article class="kpi-card" style="--accent:${metric.accent};--i:${index}"><div class="kpi-top"><span>${escapeHtml(metric.label)}</span><span class="kpi-icon">${metric.icon}</span></div><div class="kpi-value">${escapeHtml(metric.value)}</div><div class="kpi-sub">${escapeHtml(metric.sub)}</div></article>`).join("");

  // One card per warehouse: pending units in its locations, and how many locations hold them.
  const byWarehouse = allKeys.map((key) => {
    const rows = (planLocations?.rows || []).filter((item) => item.key === key && (planFilter.type === "all" || item.type === planFilter.type));
    return { key, pending: rows.reduce((sum, item) => sum + item.pending, 0), count: rows.length, top: rows[0] };
  }).filter((item) => item.count).sort((left, right) => right.pending - left.pending);
  $("#planWarehouses").innerHTML = byWarehouse.length ? byWarehouse.map((item) => `<button class="remaining-card${planFilter.warehouses?.length === 1 && planFilter.warehouses[0] === item.key ? " active" : ""}" type="button" data-plan-warehouse="${escapeHtml(item.key)}">
      <span class="remaining-top"><strong>${escapeHtml(item.key)}</strong><span>${formatNumber(item.count)} ${escapeHtml(t("plLocationsWord"))}</span></span>
      <span class="remaining-value">${formatNumber(item.pending)}</span>
      <span class="remaining-sub">${escapeHtml(t("plWarehouseSub"))}</span>
      <span class="remaining-foot">${escapeHtml(t("plBiggest"))} <b>${escapeHtml(item.top?.location || "—")}</b> (${formatNumber(item.top?.pending || 0)})</span>
    </button>`).join("") : `<div class="empty-state">${t("plNone")}</div>`;

  const { rows: boardRows, hour: boardHour } = planZoneBoard();
  const boardMax = Math.max(1, ...boardRows.map((item) => item.pending));
  $("#planBoardSubtitle").textContent = t("plBoardSubtitle").replace("{hour}", boardHour === null ? "—" : `${clockHour(Math.max(0, boardHour - 1))} to now`);
  const zoneRows = boardRows.slice(0, planFilter.limit).map((item, index) => `<tr><td>${index + 1}</td><td><span class="plan-location">${escapeHtml(item.zone.replace(/^STOCK-S-/i, ""))}</span></td><td class="warehouse-name">${escapeHtml(item.key)}</td><td class="plan-qty"><span class="plan-bar"><b>${formatNumber(item.pending)}</b><i style="width:${Math.max(4, Math.round((item.pending / boardMax) * 90))}px"></i></span></td><td>${formatNumber(item.batch)}</td><td>${formatNumber(item.multi)}</td><td>${item.leftShare === null ? "—" : `${Math.round(item.leftShare * 100)}%`}</td><td><b>${formatNumber(item.working)}</b></td><td class="zone-people">${item.people.map((person) => `<span class="zone-person"><strong>${escapeHtml(person.name)}</strong><small>${escapeHtml(person.user)} · ${person.units ? formatNumber(person.units) : t("plJustStarted")}</small>${person.idle !== null ? `<small class="zone-time is-idle">${t("ojIdle")} ${formatDuration(person.idle)}</small>` : person.minutes === null ? "" : `<small class="zone-time">◷ ${formatDuration(person.minutes)} ${t("ojOn")}</small>`}</span>`).join("")}${item.unnamed ? `<span class="zone-nobody">${t("plNotPickedYet").replace("{count}", formatNumber(item.unnamed))}</span>` : ""}${!item.working && !item.people.length ? `<span class="zone-nobody">${t("plNobody")}</span>` : ""}</td></tr>`).join("");
  $("#planZones").innerHTML = `<thead><tr><th>#</th><th>${t("icZone")}</th><th>${t("warehouseShort")}</th><th>${t("plPendingCol")}</th><th>${t("plBatchLeft")}</th><th>${t("plMultiLeft")}</th><th>${t("plShareLeft")}</th><th>${t("plWorking")}</th><th>${t("plPickersNames")}</th></tr></thead><tbody>${zoneRows || `<tr><td colspan="9" class="empty-state">${t("plNoZones")}</td></tr>`}</tbody>`;
  $("#planZonesUpdated").textContent = planZones[0]?.updated ? `${t("pkSiteUpdate")} ${planZones[0].updated}` : "";
}

// The zones board as a sheet, the share as a real percentage so Excel can sort and sum it.
function planZonesNowSheet(XLSX) {
  const { rows, hour } = planZoneBoard();
  const sheet = XLSX.utils.aoa_to_sheet([[t("plBoardTitle")], [t("pkSiteUpdate"), planZones[0]?.updated || "", "", t("plPickersNames"), hour === null ? "" : `${clockHour(Math.max(0, hour - 1))} to now`], [],
    ["#", t("icZone"), t("warehouse"), t("plPendingCol"), t("plBatchLeft"), t("plMultiLeft"), t("plShareLeft"), t("plWorking"), t("plPickersNames")],
    ...rows.map((item, index) => [index + 1, item.zone, item.key, item.pending, item.batch, item.multi, item.leftShare === null ? "" : Math.round(item.leftShare * 1000) / 1000, item.working,
      [...item.people.map((person) => `${person.name} (${person.units || t("plJustStarted")}${person.idle !== null ? `, ${t("ojIdle")} ${formatDuration(person.idle)}` : person.minutes === null ? "" : `, ${formatDuration(person.minutes)} ${t("ojOn")}`})`), ...(item.unnamed ? [t("plNotPickedYet").replace("{count}", item.unnamed)] : [])].join(", ")])]);
  rows.forEach((_, index) => {
    const cell = sheet[`G${index + 5}`];
    if (cell && cell.t === "n") cell.z = "0%";
  });
  sheet["!cols"] = [5, 24, 10, 10, 12, 12, 12, 10, 70].map((wch) => ({ wch }));
  return sheet;
}

// Just the zones-now table, for the button on that table.
async function exportZonesNowExcel(event) {
  const button = event?.currentTarget || $("#planZonesNowExcelButton");
  if (!dashboardData || button.disabled) return;
  const label = button.querySelector(".report-button-label");
  const idle = label.textContent;
  button.disabled = true;
  label.textContent = t("reportPreparing");
  try {
    const XLSX = await ensureXlsxLibrary();
    const book = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(book, planZonesNowSheet(XLSX), "Zones");
    if (locale === "ar") book.Workbook = { Views: [{ RTL: true }] };
    XLSX.writeFile(book, `noon-picking-plan-${reportStamp()}.xlsx`);
  } catch (error) {
    console.error("Excel export failed:", error);
    alert(t("pkExcelFailed"));
  } finally {
    label.textContent = idle;
    button.disabled = false;
  }
}

// Yesterday's plan on its own page: what was left when today began is what was picked of it today plus what is still open.
function renderCarryPage(data) {
  const leftBy = new Map();
  carryRows.filter((row) => row.kind === "left").forEach((row) => leftBy.set(row.key, (leftBy.get(row.key) || 0) + row.qty));
  carryWarehouses.render(carryRows.map((row) => row.key), leftBy);
  const rows = carryRows.filter((row) => carryWarehouses.has(row.key));
  const sum = (kind) => rows.filter((row) => row.kind === kind).reduce((total, row) => total + row.qty, 0);
  const has = carryRows.length > 0;
  $("#carryUpdated").textContent = carryRows[0]?.updated || "—";
  $("#carryStale").hidden = has;
  $("#carryStale").textContent = has ? "" : t("cyNoSync");
  $("#carryBody").hidden = !has;
  if (!has) return;

  const picked = sum("picked");
  const left = sum("left");
  const oos = sum("oos");
  const start = picked + left + oos;
  const todayPicked = liveData ? liveData.codes.filter((code) => code !== "ALL" && carryWarehouses.has(warehouseKey(code))).reduce((total, code) => total + liveData.value("picked_qty", code), 0) : null;
  const count = (value) => formatNumber(Math.round(value));
  const percent = (part, whole) => (whole ? `${Math.round((part / whole) * 100)}%` : "—");
  const kpis = [
    { label: t("cyStart"), value: count(start), sub: t("cyStartSub").replace("{plan}", count(sum("plan"))), icon: "↺", accent: colors.blue },
    { label: t("cyDone"), value: count(picked), sub: t("cyDoneSub").replace("{pct}", percent(picked, start)), icon: "✓", accent: colors.green },
    { label: t("cyLeft"), value: count(left), sub: t("cyLeftSub").replace("{oos}", count(oos)), icon: "!", accent: colors.red },
    { label: t("cyAll"), value: todayPicked === null ? "—" : count(todayPicked + picked), sub: todayPicked === null ? "" : t("cyAllSub").replace("{today}", count(todayPicked)).replace("{carry}", count(picked)), icon: "▦", accent: colors.amber },
  ];
  $("#carryKpis").innerHTML = kpis.map((metric, index) => `<article class="kpi-card" style="--accent:${metric.accent};--i:${index}"><div class="kpi-top"><span>${escapeHtml(metric.label)}</span><span class="kpi-icon">${metric.icon}</span></div><div class="kpi-value">${escapeHtml(metric.value)}</div><div class="kpi-sub">${escapeHtml(metric.sub)}</div></article>`).join("");

  const names = shortNames(data);
  const zones = new Map();
  const hours = new Map();
  rows.filter((row) => row.kind === "picked" || row.kind === "left").forEach((row) => {
    const id = `${row.key}|${row.zone}`;
    if (!zones.has(id)) zones.set(id, { key: row.key, zone: row.zone, picked: 0, left: 0, people: new Map() });
    const zone = zones.get(id);
    zone[row.kind] += row.qty;
    if (row.kind !== "picked") return;
    zone.people.set(row.user, (zone.people.get(row.user) || 0) + row.qty);
    const hour = hours.get(row.hour) || { users: new Set(), units: 0 };
    hour.users.add(row.user);
    hour.units += row.qty;
    hours.set(row.hour, hour);
  });
  const day = carryRows[0].day.replace(/^(\d{4})(\d{2})(\d{2})$/, "$1-$2-$3") || "";
  $("#carryZonesSub").textContent = t("cyZonesSub").replace("{day}", day);
  const body = [...zones.values()].sort((a, b) => b.left - a.left || b.picked - a.picked).map((zone, index) => `<tr><td>${index + 1}</td><td><span class="plan-location">${escapeHtml(zone.zone.replace(/^STOCK-S-/i, ""))}</span></td><td class="warehouse-name">${escapeHtml(zone.key)}</td><td><b>${count(zone.left)}</b></td><td>${count(zone.picked)}</td><td>${percent(zone.picked, zone.picked + zone.left)}</td><td class="zone-people">${[...zone.people.entries()].sort((a, b) => b[1] - a[1]).map(([user, units]) => `<span class="zone-person"><strong>${escapeHtml(names.get(user) || user)}</strong><small>${escapeHtml(user)} · ${count(units)}</small></span>`).join("") || "—"}</td></tr>`).join("");
  $("#carryZones").innerHTML = `<thead><tr><th>#</th><th>${t("icZone")}</th><th>${t("warehouseShort")}</th><th>${t("cyLeft")}</th><th>${t("cyPicked")}</th><th>${t("cyRate")}</th><th>${t("plPickersNames")}</th></tr></thead><tbody>${body || `<tr><td colspan="7" class="empty-state">${t("cyNoZones")}</td></tr>`}</tbody>`;
  const hourRows = [...hours.entries()].sort((a, b) => a[0] - b[0]);
  $("#carryHours").innerHTML = hourRows.length
    ? `<table class="picker-summary"><thead><tr><th>${t("time")}</th><th>${t("pkByHourPickers")}</th><th>${t("pkByHourUnits")}</th></tr></thead><tbody>${hourRows.map(([hour, item]) => `<tr><td class="warehouse-name">${formatHour(hour)}</td><td>${formatNumber(item.users.size)}</td><td><b>${count(item.units)}</b></td></tr>`).join("")}</tbody><tfoot><tr><td class="warehouse-name">${escapeHtml(t("overallTotal"))}</td><td>${formatNumber(new Set(rows.filter((row) => row.kind === "picked").map((row) => row.user)).size)}</td><td><b>${count(picked)}</b></td></tr></tfoot></table>`
    : `<div class="empty-state">${t("cyNoHours")}</div>`;
}

// #live shows the picker follow-up, #plan the picking plan and #carry yesterday's work; anything else shows the picker page.
function applyView() {
  const plan = location.hash === "#plan";
  const carry = location.hash === "#carry";
  const live = location.hash === "#live";
  const picker = Boolean(pickerInHash());
  const work = location.hash === "#work";
  const tote = location.hash === "#tote";
  document.body.classList.toggle("view-plan", plan);
  document.body.classList.toggle("view-carry", carry);
  document.body.classList.toggle("view-live", live);
  document.body.classList.toggle("view-picker", picker);
  document.body.classList.toggle("view-work", work);
  document.body.classList.toggle("view-tote", tote);
  document.querySelectorAll(".main-nav .nav-link").forEach((link) => link.classList.toggle("active", link.getAttribute("href") === (tote ? "#tote" : work ? "#work" : plan ? "#plan" : carry ? "#carry" : live || picker ? "#live" : "#pickers")));
}

function renderDashboard(data) {
  dashboardData = data;
  // The site shows the picker page and the picking plan; the older dashboard sections are hidden and no longer drawn.
  syncHourOptions();
  renderPickersPage(data);
  renderPlanPage(data);
  renderCarryPage(data);
  renderLivePage(data);
  renderPickerDay(data);
  renderWorkPage(data);
  renderTotePage(data);
  checkAlerts(livePeople(data));
  $("#connectionBanner").hidden = !lastSyncError;
}

async function loadDashboard() {
  const button = $("#refreshButton");
  button.classList.add("is-loading");
  button.disabled = true;
  try {
    const request = (url) => fetch(`${url}&_=${Date.now()}`, { cache: "no-store", headers: { Accept: "text/csv" } });
    // Google can refuse a tab for a moment while a sync is writing the sheet, so a failed one is asked for once more.
    const requestTab = async (url) => {
      const reply = await request(url).catch(() => null);
      if (reply?.ok) return reply;
      await new Promise((resolve) => setTimeout(resolve, 1500));
      return request(url).catch(() => null);
    };
    // The site's own cards live in a separate tab; the page still works from the dashboard tab if they fail to load.
    const [response, liveResponse, jobsResponse, incidentsResponse, historyResponse, locationsResponse, zonesResponse, pickerZonesResponse, staffResponse, carryResponse, nowResponse] = await Promise.all([request(SHEET_URL), ...[LIVE_URL, LIVE_JOBS_URL, LIVE_INCIDENTS_URL, LIVE_HISTORY_URL, PLAN_LOCATIONS_URL, LIVE_PLAN_ZONES_URL, LIVE_PICKER_ZONES_URL, STAFF_URL, LIVE_CARRY_URL, LIVE_NOW_URL].map(requestTab)]);
    if (!response.ok) throw new Error(`${t("requestFailed")} (${response.status}).`);
    const csv = await response.text();
    if (!csv.trim() || csv.includes("<!DOCTYPE html")) throw new Error(t("invalidCsv"));
    const rows = parseCsv(csv);
    const data = parseDashboard(rows);
    const liveCsv = liveResponse?.ok ? await liveResponse.text().catch(() => "") : "";
    liveData = liveCsv && !liveCsv.includes("<!DOCTYPE html") ? parseLive(parseCsv(liveCsv)) : null;
    // The Live tab keeps its last numbers; on a day nothing has synced yet they belong to an earlier day, so they are not shown.
    if (liveData && data.date && !liveData.updated.startsWith(data.date)) liveData = null;
    const jobsCsv = jobsResponse?.ok ? await jobsResponse.text().catch(() => "") : "";
    // If the jobs still could not be read, today's last good ones stay on screen instead of an empty page.
    const jobsBefore = liveJobs?.today === (data.date || "").replace(/-/g, "") ? liveJobs : null;
    liveJobs = (jobsCsv && !jobsCsv.includes("<!DOCTYPE html") ? parseLiveJobs(parseCsv(jobsCsv)) : null) || jobsBefore;
    const incidentsCsv = incidentsResponse?.ok ? await incidentsResponse.text().catch(() => "") : "";
    liveIncidents = incidentsCsv && !incidentsCsv.includes("<!DOCTYPE html") ? parseIncidents(parseCsv(incidentsCsv), liveJobs?.today || (data.date || "").replace(/-/g, "")) : null;
    const historyCsv = historyResponse?.ok ? await historyResponse.text().catch(() => "") : "";
    liveHistory = historyCsv && !historyCsv.includes("<!DOCTYPE html") ? parseHistory(parseCsv(historyCsv), liveJobs?.today || (data.date || "").replace(/-/g, "")) : [];
    const csvOf = async (reply) => { const text = reply?.ok ? await reply.text().catch(() => "") : ""; return text && !text.includes("<!DOCTYPE html") ? parseCsv(text) : null; };
    const locationRows = await csvOf(locationsResponse);
    planLocations = locationRows ? parsePlanLocations(locationRows) : null;
    const zoneRows = await csvOf(zonesResponse);
    planZones = zoneRows ? parsePlanZones(zoneRows, liveJobs?.today || (data.date || "").replace(/-/g, "")) : [];
    const pickerZoneRows = await csvOf(pickerZonesResponse);
    pickerZones = pickerZoneRows ? parsePickerZones(pickerZoneRows, liveJobs?.today || (data.date || "").replace(/-/g, "")) : new Map();
    const nowCsv = await csvOf(nowResponse);
    if (nowCsv || !liveData) liveNow = nowCsv ? parseLiveNow(nowCsv, liveJobs?.today || (data.date || "").replace(/-/g, "")) : [];
    const carryCsv = await csvOf(carryResponse);
    carryRows = carryCsv ? parseCarry(carryCsv, liveJobs?.today || (data.date || "").replace(/-/g, "")) : [];
    const staffRows = await csvOf(staffResponse);
    if (staffRows) staffHired = parseStaff(staffRows);
    lastSyncAt = new Date();
    lastSyncError = "";
    renderDashboard(data);
    $("#lastSynced").textContent = new Intl.DateTimeFormat(locale === "ar" ? "ar-EG" : "en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" }).format(lastSyncAt);
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    lastSyncError = detail;
    $("#connectionBanner").textContent = `${t("syncError")} ${localizedErrorDetail(detail)} ${t("checkPermissions")}`;
    $("#connectionBanner").hidden = false;
    $("#lastSynced").textContent = dashboardData ? t("syncFailed") : t("syncUnavailable");
    console.error("Dashboard sync failed:", error);
  } finally {
    button.classList.remove("is-loading");
    button.disabled = false;
  }
}

function setAutoRefresh(enabled) {
  window.clearInterval(refreshTimer);
  if (enabled) refreshTimer = window.setInterval(loadDashboard, REFRESH_INTERVAL_MS);
}

// Day or night look, remembered per browser; the head script applies it before the first paint.
function syncThemeButton() {
  const light = document.documentElement.dataset.theme === "light";
  const label = t(light ? "themeDark" : "themeLight");
  $("#themeButton").firstElementChild.textContent = light ? "☾" : "☀";
  $("#themeButton").setAttribute("aria-label", label);
  $("#themeButton").title = label;
}
$("#themeButton").addEventListener("click", () => {
  const light = document.documentElement.dataset.theme !== "light";
  if (light) document.documentElement.dataset.theme = "light";
  else delete document.documentElement.dataset.theme;
  try {
    localStorage.setItem("dashboardTheme", light ? "light" : "dark");
  } catch (error) {
    // Storage can be blocked; the choice then lasts until the page closes.
  }
  syncThemeButton();
});
$("#refreshButton").addEventListener("click", loadDashboard);
$("#autoRefresh").addEventListener("change", (event) => setAutoRefresh(event.target.checked));
$("#warehouseSearch").addEventListener("input", () => {
  if (dashboardData) renderWarehouseTable(dashboardData);
});
$("#timeFrom").addEventListener("change", (event) => {
  hourRange.from = Number(event.target.value);
  if (hourRange.from > hourRange.to) hourRange.to = hourRange.from;
  refreshTimeFilter();
});
$("#timeTo").addEventListener("change", (event) => {
  hourRange.to = Number(event.target.value);
  if (hourRange.to < hourRange.from) hourRange.from = hourRange.to;
  refreshTimeFilter();
});
$("#resetTimeFilter").addEventListener("click", () => {
  if (!availableHours.length) return;
  hourRange.from = availableHours[0];
  hourRange.to = availableHours[availableHours.length - 1];
  refreshTimeFilter();
});

document.addEventListener("pointerover", (event) => {
  const target = event.target?.closest?.("[data-tip]");
  if (target) showChartTooltip(target, event);
});
document.addEventListener("pointermove", (event) => {
  if (chartTooltip?.classList.contains("visible")) positionTooltip(event);
});
document.addEventListener("pointerout", (event) => {
  if (event.target?.closest?.("[data-tip]")) hideChartTooltip();
});

document.querySelectorAll("#warehouseTable thead th").forEach((header, index) => {
  header.dataset.sortable = "1";
  header.setAttribute("title", t("sortHint"));
  header.addEventListener("click", () => {
    if (warehouseSort.index === index) warehouseSort.direction *= -1;
    else {
      warehouseSort.index = index;
      warehouseSort.direction = index === 1 ? 1 : -1;
    }
    document.querySelectorAll("#warehouseTable thead th").forEach((other, otherIndex) => {
      const active = warehouseSort.index === otherIndex;
      other.classList.toggle("sorted", active);
      other.dataset.order = active ? (warehouseSort.direction === 1 ? "asc" : "desc") : "";
    });
    if (dashboardData) renderWarehouseTable(dashboardData);
  });
});

document.querySelectorAll(".heatmap-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    heatmapMode = tab.dataset.heatmap === "crossdock" ? "crossdock" : "batch";
    document.querySelectorAll(".heatmap-tab").forEach((other) => other.classList.toggle("active", other === tab));
    if (dashboardData) renderHeatmap(dashboardData);
  });
});

function setWarehouseMenu(open) {
  if (!open && warehouseMenuCleared) {
    warehouseMenuCleared = false;
    if (selectedCodes) renderWarehousePicker();
  }
  $("#warehouseMenu").hidden = !open;
  $("#warehouseButton").setAttribute("aria-expanded", String(open));
}
$("#warehouseButton").addEventListener("click", () => setWarehouseMenu($("#warehouseMenu").hidden));
function setTypeMenu(open) {
  $("#typeMenu").hidden = !open;
  $("#typeButton").setAttribute("aria-expanded", String(open));
}
$("#typeButton").addEventListener("click", () => setTypeMenu($("#typeMenu").hidden));
document.addEventListener("click", (event) => {
  if (!event.target.closest("#warehousePicker")) setWarehouseMenu(false);
  if (!event.target.closest("#typePicker")) setTypeMenu(false);
  if (!event.target.closest("#planWarehousePicker")) setPlanWarehouseMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  setWarehouseMenu(false);
  setTypeMenu(false);
  setPlanWarehouseMenu(false);
});
// Ticking every type, or "All", clears the filter; the last ticked type cannot be unticked.
$("#typeMenu").addEventListener("change", (event) => {
  const box = event.target.closest("[data-type]");
  if (!box || !dashboardData) return;
  const chosen = new Set(pickerFilter.types || PICKING_TYPES.map(([type]) => type));
  if (box.dataset.type === "all") chosen.clear();
  else if (box.checked) chosen.add(box.dataset.type);
  else if (chosen.size > 1) chosen.delete(box.dataset.type);
  pickerFilter.types = chosen.size && chosen.size < PICKING_TYPES.length ? PICKING_TYPES.map(([type]) => type).filter((type) => chosen.has(type)) : null;
  try {
    localStorage.setItem("pickerTypes", JSON.stringify(pickerFilter.types));
  } catch (error) {
    // Storage can be blocked; the choice then lasts until the page closes.
  }
  renderPickersPage(dashboardData, { animate: false });
});
$("#warehouseMenu").addEventListener("change", (event) => {
  const box = event.target.closest("[data-code]");
  if (!box || !dashboardData || !selectedCodes) return;
  const everyOne = offeredCodes.every((code) => selectedCodes.has(code));
  if (box.dataset.code === "all" && everyOne && !warehouseMenuCleared) {
    // Every warehouse was ticked: clear the boxes so the next tick starts a fresh choice.
    warehouseMenuCleared = true;
    renderWarehousePicker();
    return;
  }
  if (warehouseMenuCleared && box.dataset.code !== "all") {
    warehouseMenuCleared = false;
    selectedCodes = new Set([box.dataset.code]);
  } else if (box.dataset.code === "all") {
    warehouseMenuCleared = false;
    offeredCodes.forEach((code) => selectedCodes.add(code));
  } else if (box.checked) {
    selectedCodes.add(box.dataset.code);
  } else if (selectedCodes.size > 1) {
    selectedCodes.delete(box.dataset.code);
  }
  saveSelection();
  renderPickersPage(dashboardData, { animate: false });
});
// A warehouse card narrows the page to that warehouse; clicking it again brings every warehouse back.
$("#pickerRemaining").addEventListener("click", (event) => {
  const card = event.target.closest("[data-warehouse]");
  if (!card || !dashboardData || !selectedCodes) return;
  const code = card.dataset.warehouse;
  const alone = selectedCodes.size === 1 && selectedCodes.has(code);
  selectedCodes = new Set(alone ? offeredCodes : [code]);
  saveSelection();
  renderPickersPage(dashboardData, { animate: false });
});
$("#pickerSummary").addEventListener("click", (event) => {
  const head = event.target.closest("[data-summary]");
  if (!head || !dashboardData) return;
  const key = head.dataset.summary;
  if (openSummaries.has(key)) openSummaries.delete(key);
  else openSummaries.add(key);
  renderSiteSummary(dashboardData);
});
[["#pickerFrom", "from"], ["#pickerTo", "to"]].forEach(([selector, key]) => {
  $(selector).addEventListener("change", (event) => {
    pickerFilter[key] = Number(event.target.value);
    if (key === "from" && pickerFilter.to < pickerFilter.from) pickerFilter.to = pickerFilter.from;
    if (key === "to" && pickerFilter.from > pickerFilter.to) pickerFilter.from = pickerFilter.to;
    if (dashboardData) renderPickersPage(dashboardData, { animate: false });
  });
});
$("#pickerExcelButton").addEventListener("click", exportPickersExcel);
$("#liveExcelButton").addEventListener("click", exportLiveExcel);
$("#incidentHourReportButton").addEventListener("click", generateIncidentHourReport);
$("#incidentDayReportButton").addEventListener("click", generateIncidentDayReport);
$("#incidentExcelButton").addEventListener("click", exportIncidentsExcel);
$("#pickerHourReportButton").addEventListener("click", generatePickerHourReport);
$("#pickerCurrentHourButton").addEventListener("click", generateCurrentHourReport);
$("#pickerTeamReportButton").addEventListener("click", generateTeamReport);
$("#pickerShiftReportButton").addEventListener("click", generatePickerShiftReport);
[["#pickerShift", "shift"], ["#pickerStatus", "status"], ["#pickerSort", "sort"]].forEach(([selector, key]) => {
  $(selector).addEventListener("change", (event) => {
    pickerFilter[key] = event.target.value;
    if (dashboardData) renderPickersPage(dashboardData, { animate: false });
  });
});
["#pickerSearch", "#liveSearch", "#workSearch", "#toteSearch"].forEach((selector) => $(selector).addEventListener("paste", pasteAsList));
$("#pickerSearch").addEventListener("input", (event) => {
  pickerFilter.search = event.target.value;
  if (dashboardData) renderPickersPage(dashboardData, { animate: false });
});
[["#planType", "type"], ["#planLimit", "limit"]].forEach(([selector, key]) => {
  $(selector).addEventListener("change", (event) => {
    planFilter[key] = key === "limit" ? Number(event.target.value) : event.target.value;
    if (dashboardData) renderPlanPage(dashboardData);
  });
});
$("#planSearch").addEventListener("input", (event) => {
  planFilter.search = event.target.value;
  if (dashboardData) renderPlanPage(dashboardData);
});
// A warehouse card narrows the plan to that warehouse; clicking it again shows every warehouse.
$("#planWarehouses").addEventListener("click", (event) => {
  const card = event.target.closest("[data-plan-warehouse]");
  if (!card || !dashboardData) return;
  const key = card.dataset.planWarehouse;
  planFilter.warehouses = planFilter.warehouses?.length === 1 && planFilter.warehouses[0] === key ? null : [key];
  renderPlanPage(dashboardData);
});
$("#planExcelButton").addEventListener("click", exportZonesNowExcel);
$("#planZonesNowExcelButton").addEventListener("click", exportZonesNowExcel);
function setPlanWarehouseMenu(open) {
  if (!open && planMenuCleared) {
    planMenuCleared = false;
    if (dashboardData) renderPlanPage(dashboardData);
  }
  $("#planWarehouseMenu").hidden = !open;
  $("#planWarehouseButton").setAttribute("aria-expanded", String(open));
}
$("#planWarehouseButton").addEventListener("click", () => setPlanWarehouseMenu($("#planWarehouseMenu").hidden));
// Ticking every warehouse, or "All", clears the filter; the last ticked warehouse cannot be unticked.
// "All" with every warehouse ticked empties the boxes, and the next tick starts the choice.
$("#planWarehouseMenu").addEventListener("change", (event) => {
  const box = event.target.closest("[data-plan-key]");
  if (!box || !dashboardData) return;
  const keys = [...$("#planWarehouseMenu").querySelectorAll("[data-plan-key]")].map((input) => input.dataset.planKey).filter((key) => key !== "all");
  if (box.dataset.planKey === "all" && !planFilter.warehouses && !planMenuCleared) {
    // Every warehouse was ticked: clear the boxes so the next tick starts a fresh choice.
    planMenuCleared = true;
    renderPlanWarehousePicker(keys);
    return;
  }
  const chosen = new Set(planMenuCleared ? [] : planFilter.warehouses || keys);
  planMenuCleared = false;
  if (box.dataset.planKey === "all") chosen.clear();
  else if (box.checked) chosen.add(box.dataset.planKey);
  else if (chosen.size > 1) chosen.delete(box.dataset.planKey);
  planFilter.warehouses = chosen.size && chosen.size < keys.length ? keys.filter((key) => chosen.has(key)) : null;
  renderPlanPage(dashboardData);
});
$("#workExcelButton").addEventListener("click", exportWorkExcel);
$("#toteSearch").addEventListener("input", (event) => {
  toteStore.search = event.target.value;
  if (dashboardData) renderTotePage(dashboardData);
});
// A scanner ends with Enter: the code is selected so the next scan replaces it.
$("#toteSearch").addEventListener("keydown", (event) => { if (event.key === "Enter") event.target.select(); });
$("#toteClear").addEventListener("click", () => { searchTote(""); $("#toteSearch").focus(); });
$("#tote").addEventListener("click", (event) => {
  const code = event.target.closest("[data-tote]")?.dataset.tote;
  if (code) searchTote(code);
});
[["#workShift", "shift", "change"], ["#workState", "state", "change"], ["#workSort", "sort", "change"], ["#workSearch", "search", "input"]].forEach(([selector, field, type]) => $(selector).addEventListener(type, (event) => {
  workFilter[field] = event.target.value;
  if (dashboardData) renderWorkPage(dashboardData);
}));
$("#liveClear").addEventListener("click", () => {
  $("#liveSearch").value = "";
  Object.assign(liveFilter, { state: "all", search: "", shift: "all", type: "all", zone: "all", start: "all" });
  if (dashboardData) renderLivePage(dashboardData);
});
$("#liveSort").addEventListener("change", (event) => {
  liveFilter.sort = event.target.value;
  try {
    localStorage.setItem("liveSort", liveFilter.sort);
  } catch (error) {
    // Storage can be blocked; the order then lasts until the page closes.
  }
  if (dashboardData) renderLivePage(dashboardData);
});
[["#liveState", "state", "change"], ["#liveSearch", "search", "input"], ["#liveShift", "shift", "change"], ["#liveType", "type", "change"], ["#liveZone", "zone", "change"], ["#liveStart", "start", "change"]].forEach(([selector, field, type]) => $(selector).addEventListener(type, (event) => {
  liveFilter[field] = event.target.value;
  if (dashboardData) renderLivePage(dashboardData);
}));
$("#alertButton").addEventListener("click", () => {
  liveAlerts.on = !liveAlerts.on;
  try {
    localStorage.setItem("liveAlerts", liveAlerts.on ? "on" : "off");
  } catch (error) {
    // Storage can be blocked; the choice then lasts until the page closes.
  }
  syncAlertButton();
  if (!liveAlerts.on) {
    $("#liveAlert").hidden = true;
    return;
  }
  alertSound();
  showAlert(t("alOn"), [{ text: t("alReady") }]);
  if (window.Notification?.permission === "default") Promise.resolve(Notification.requestPermission()).catch(() => {});
});
$("#liveAlert").addEventListener("click", (event) => {
  if (event.target.closest("button, a")) $("#liveAlert").hidden = true;
});
// Browsers keep sound off until the page is clicked, so with alerts left on the first click after opening unlocks it.
document.addEventListener("pointerdown", () => {
  if (!liveAlerts.on || liveAlerts.audio) return;
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (Audio) liveAlerts.audio = new Audio();
  if ($("#liveAlert").dataset.hint) $("#liveAlert").hidden = true;
}, { once: true });
$("#pdBack").addEventListener("click", () => {
  if (pickerCameFrom === null) location.hash = "#live";
  else history.back();
});
// Whether the picker's page was opened from another page here, so Back returns to it.
let pickerCameFrom = null;
window.addEventListener("hashchange", (event) => {
  if (pickerInHash()) pickerCameFrom = event.oldURL;
  if (pickerInHash() && dashboardData) renderPickerDay(dashboardData);
  if (dashboardData) renderWorkPage(dashboardData);
  if (dashboardData) renderTotePage(dashboardData);
  applyView();
  if (location.hash === "#tote") $("#toteSearch").focus({ preventScroll: true });
  window.scrollTo({ top: 0 });
});
applyView();
syncAlertButton();
if (liveAlerts.on) {
  showAlert(t("alOn"), [{ text: t("alTap") }]);
  $("#liveAlert").dataset.hint = "1";
}
setAutoRefresh(true);
syncHourOptions();
applyLocale();
loadDashboard();
