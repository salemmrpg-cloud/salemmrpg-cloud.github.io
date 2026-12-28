
(() => {
const $ = id => document.getElementById(id);
const LS = {
  get(k, d){ try{ const v = window.YXLoginStore.getLS('exp.'+k,d); return v;}catch(e){return d;} },
  set(k, v){ try{ window.YXLoginStore.set('exp.'+k,v); }catch(e){} }
};
const toast = msg => { const t=$('toast'); t.textContent=msg; t.classList.add('show'); clearTimeout(t._h); t._h=setTimeout(()=>t.classList.remove('show'),2200); };
const esc = s => String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const I18N = {"تقرير حسب الفئة": "Report by category", "تقرير النشاط حسب الفئة": "Activity report by category", "اختر الفئات اللي تبيها في التقرير (اليوم)": "Choose the categories for the report (today)", "تحديد": "Select", "إلغاء التحديد": "Cancel selection", "حذف المحدد": "Delete selected", "حذف الكل": "Delete all", "تم حذف": "Deleted", "ما انحذف": "Not deleted", "طلب معلّق": "pending request", "الحذف نهائي، والطلبات المعلّقة ما تنحذف.": "Deletion is permanent, and pending requests are not deleted.", "تحديد الكل كمقروء": "Mark all as read", "تم تحديد الكل كمقروء": "Marked all as read", "🔔 الرسائل + ملخص 7 ص (أقل من 30 يوم)": "🔔 Alerts on: messages + 7 AM summary (under 30 days)", "🔕 تم إيقاف التنبيهات": "🔕 Alerts off", "التنبيهات مفعّلة — اضغط للإيقاف": "Alerts on — tap to turn off", "تفعيل التنبيهات": "Turn on alerts", "التنبيهات": "Alerts", "👆 اختر السوق اللي أنت فيه من القائمة": "👆 Pick the market you are in from the list", "✅ السوق المختار:": "✅ Selected market:", "تسجيل الخروج من حسابك؟": "Log out of your account?", "تنبيه الصباح": "Morning alert", "تفعيل تنبيه الصباح": "Turn on morning alert", "التنبيه مفعّل — اضغط للإيقاف": "Alert on — tap to turn off", "🔕 تم إيقاف التنبيهات": "🔕 Morning alert off", "🔔 الرسائل + ملخص 7 ص (أقل من 30 يوم)": "🔔 Alerts on: messages + 7 AM summary (under 30 days)", "يوصل طلبك لمشرفك كتنبيه للموافقة": "Your request goes to your supervisor as an alert", "تنبيه على جوالك عند وصول رسالة أو طلب جديد.": "Get an alert on your phone for new messages or requests.", "تنبيهات الرسائل": "Message alerts", "رسالة جديدة": "New message", "طلب إضافة سوق": "Request to add a market", "إرسال الطلب": "Send request", "كل مروجيّ": "All my promoters", "تصل لكل المشرفين والمروجين": "Goes to all supervisors and promoters", "تصل لكل مروجيك": "Goes to all your promoters", "تصل للمسؤول": "Goes to the admin", "اكتب رسالتك": "Write your message", "اكتب ردك": "Write your reply", "إرسال الرد": "Send reply", "لا توجد رسائل": "No messages", "غير مقروءة": "Unread", "بانتظار القرار": "Awaiting decision", "تمت الموافقة": "Approved", "تأكيد الإرسال للكل؟": "Confirm send to everyone?", "المحدد:": "Selected:", "طلب سوق جديد": "New market request", "— اختر السوق —": "— Pick a market —", "بحث بالاسم": "Search by name", "يحتاجون متابعة": "Need follow-up", "بدون سبب": "No reason", "أسواق بدون إدخال": "Markets with no entries", "➕ إضافة سوق": "➕ Add market", "➕ إضافة مروج": "➕ Add promoter", "اسم المروج الجديد": "New promoter name", "🕘 السجل": "🕘 Log", "سجل التغييرات": "Change log", "من أضاف أو حذف أو غيّر (من يوم التفعيل)": "Who added, deleted or changed (from activation)", "لا توجد تغييرات مسجّلة بعد": "No changes logged yet", "أُضيف مروج": "Promoter added", "حُذف مروج": "Promoter deleted", "تغيير اسم مروج": "Promoter renamed", "نقل مروج لمشرف": "Promoter moved to supervisor", "تغيير حالة مروج": "Promoter status changed", "تغيير مدينة مروج": "Promoter city changed", "تغيير رمز مروج": "Promoter code changed", "أُضيف سوق": "Market added", "حُذف سوق": "Market deleted", "تعديل سوق": "Market edited", "ربط سوق بمروج": "Market assigned to promoter", "فك ربط سوق من مروج": "Market unassigned from promoter", "أُضيف صنف": "Item added", "حُذف صنف": "Item deleted", "أُضيف مشرف": "Supervisor added", "حُذف مشرف": "Supervisor deleted", "تغيير اسم مشرف": "Supervisor renamed", "تعديل بيانات مشرف": "Supervisor details edited", "تعيين كلمة مرور مشرف": "Supervisor password set", "مسح كلمة مرور مشرف": "Supervisor password cleared", "تغيير رمز مشرف": "Supervisor code changed", "المزامنة / النظام": "Sync / system", "رجوع": "Back", "تنزيل Excel: اختر المشرفين": "Download Excel: choose supervisors", "تنزيل PDF: اختر المشرفين": "Download PDF: choose supervisors", "تنزيل": "Download", "اختر مشرف واحد على الأقل": "Choose at least one supervisor", "معرّف الدخول": "Login ID", "كلمات المرور": "Passwords", "معيّنة": "Set", "غير معيّنة": "Not set", "المشرفين وحسابات الدخول": "Supervisors and logins", "🔒 تعيين كلمات المرور للمشرفين": "🔒 Set supervisor passwords", "تطبيق على الكل": "Apply to all", "إغلاق": "Close", "إظهار كلمات المرور": "Show passwords", "بيانات دخول المشرفين": "Supervisor login details", "👔 متابعة المشرفين": "👔 Supervisors follow-up", "الجمعة إجازة: تُحسب يوم مكتمل ولا تُسجّل على أحد. النسبة = متوسط: دخول، متابعة، نشاط، تقارير، أسباب.": "Friday is off: it counts as a full day and is never held against anyone. Score = average of: logins, follow-up, activity, reports, reasons.", "مروجينه": "His merchandisers", "يحتاجون متابعة": "need follow-up", "أسواق بدون إدخال": "Stores with no entries", "نشاط": "Activity", "تقارير": "Reports", "أسباب": "Reasons", "يحتاج متابعة": "Follow-up", "بدون سبب": "No reason", "مسجل السبب": "Reason set", "بدون إدخال": "No entries", "مروّج": "Merchandiser", "رقم شخصي + رمز": "Personal no. + code", "رمز أو إيميل + كلمة مرور": "Code or email + password", "الرمز أو الإيميل": "Code or email", "اعرف متجرك وقلّل الهدر": "Know your store, cut the waste.", "هذا الباركود بانتظار موافقة المشرف — تقدر تكمل تسجيل الصنف الآن، ويصير معروف للكل بعد الموافقة.": "This barcode is awaiting supervisor approval — you can keep recording the item now; it becomes known to everyone after approval.", "رمز جديد\" يلغي الرمز القديم فوراً، والمروج يدخل بالرمز الجديد. \"إيقاف\" يمنعه من الدخول.": "New code\" cancels the old code immediately and the merchandiser logs in with the new one. \"Suspend\" blocks login.", "لا يوجد اتصال — تعمل الصفحة بآخر نسخة محفوظة، والإدخالات تُرسل عند عودة الإنترنت.": "No connection — the page runs on the last saved copy; entries will be sent when the internet is back.", "نفس الصنف بنفس التاريخ مسجّل في هذه الزيارة. اضغط مرة ثانية للحفظ على أي حال.": "The same item with the same date is already recorded in this visit. Tap again to save anyway.", "الرقم غلط — الباركود ناقص أو فيه رقم مكتوب خطأ. تأكد منه أو امسحه بالكاميرا.": "Wrong number — the barcode is incomplete or has a typo. Check it or scan it with the camera.", "إدخال محفوظ على الجهاز بانتظار الإرسال (ضعف الإنترنت) — يُرسل تلقائياً.": "entry saved on the device waiting to be sent (weak internet) — it will be sent automatically.", "ما قدرنا نقرأ الباركود. صوّره قريب وواضح وبدون انعكاس، أو اكتب الرقم.": "Couldn’t read the barcode. Take a close, clear photo without glare, or type the number.", "ما قدرنا نقرأ الطباعة. صوّر من قريب وبإضاءة جيدة، أو اكتبها يدوياً.": "Couldn’t read the print. Take a close photo in good light, or type it manually.", "تعذّرت القراءة (تأكد من الإنترنت)، حاول مرة أخرى أو اكتبها يدوياً.": "Reading failed (check the internet). Try again or type it manually.", "ما عندك رمز؟ اطلبه من مشرفك — الدخول للمروجين المسجلين فقط.": "No code? Ask your supervisor — login is for registered merchandisers only.", "رقم التشغيلة غير موجود في القائمة — أدخل التاريخ من العبوة": "Batch number not in the list — enter the date from the pack", "أرقام التشغيلة متوفرة — اكتب رقم التشغيلة ويتعبّى التاريخ": "Batch numbers available — type the batch and the date fills in", "الصنف غير موجود في القائمة. تأكد من الكود أو ابحث بالاسم.": "Item not in the list. Check the code or search by name.", "رقم التشغيلة مطابق لقائمة التشغيلات، والتاريخ من القائمة": "Batch number matches the batch list; date taken from the list", "الرقم الشخصي أو الرمز السري غلط — تأكد منهم أو كلّم مشرفك.": "Wrong personal number or secret code — check them or contact your supervisor.", "تمت القراءة — راجع الرقم والتاريخ مع العبوة قبل الحفظ": "Read done — check the number and date against the pack before saving", "انتهى تسجيل دخولك أو رمزك تغيّر — سجّل دخول من جديد.": "Your login expired or your code changed — log in again.", "فيه إدخالات ما انرسلت — تأكد من النت ثم أعد المحاولة": "Some entries were not sent — check the internet and try again", "العبوة فيها شهر وسنة فقط، اعتمدنا آخر يوم في الشهر)": "the pack shows month and year only; we used the last day of the month)", "تعذّر قراءة الصورة، حاول مرة أخرى أو اكتب الرقم.": "Couldn’t read the image. Try again or type the number.", "تعذّر التحميل. تأكد من الإنترنت وأعد فتح الرابط.": "Loading failed. Check the internet and reopen the link.", "هذا الباركود مسجّل لأكثر من صنف — اختر الصحيح:": "This barcode belongs to more than one item — choose the right one:", "الباركودات والأصناف اللي تضيفها تُعتمد مباشرة.": "Barcodes and items you add are approved immediately.", "تعذّر الإرسال — تأكد من النت وحاول مرة ثانية": "Sending failed — check the internet and try again", "اقرأ التشغيلة والتاريخ من نفس صورة الباركود": "Read batch and date from the same barcode photo", "محفوظ على الجهاز — يُرسل عند توفر الإنترنت": "Saved on the device — will be sent when online", "الأصناف اللي انسجلت في هذا السوق سابقاً —": "Items recorded in this market before —", "سجّله مرة ثانية فقط إذا كان بتاريخ مختلف.": "Record it again only if it has a different date.", "تم تعبئة تاريخ الانتهاء من رقم التشغيلة": "Expiry date filled from the batch number", "انتهت صلاحية الرمز — اضغط إعادة الإرسال": "The code expired — tap resend", "أو إذا الصنف نفسه غير موجود في القائمة": "or, if the item itself is not in the list", "الرقم السري غير صحيح — أعد فتح الرابط.": "Wrong PIN — reopen the link.", "امسح الصنف أولاً، بعدين صوّر التشغيلة.": "Scan the item first, then photograph the batch.", "باركود صحيح لكنه غير مسجّل في القائمة": "Valid barcode but not registered in the list", "تحتاج اتصال بالإنترنت لتسجيل الدخول.": "You need an internet connection to log in.", "تعذّر إرسال الباركود — تأكد من النت": "Couldn’t send the barcode — check the internet", "أدخل الكمية (كرتون أو أوتر أو حبة).": "Enter the quantity (carton, outer or piece).", "يُعرض أول 400 — التحميل يشمل الكل)": "showing first 400 — the download includes all)", "يختلف عن القائمة — تأكد من العبوة": "differs from the list — check the pack", "ملاحظة: التاريخ المطبوع المقروء (": "Note: the printed date read (", "متابعة صلاحيات الأصناف في الأسواق": "Item Expiry Tracking in Markets", "تم قراءة التشغيلة والتاريخ من رمز": "Batch and date read from code", "الترتيب: أقرب تاريخ انتهاء أولاً": "Sort: nearest expiry first", "الرقم السري تغيّر — أعد إدخاله.": "The PIN changed — enter it again.", "الرقم السري تغيّر — أدخل الجديد": "The PIN changed — enter the new one", "باقية. اضغط على الباقي لتسجيله.": "remaining. Tap a remaining item to record it.", "تعذّر الحذف — تأكد من الإنترنت": "Delete failed — check the internet", "ابحث بالاسم أو الرقم الشخصي…": "Search by name or personal number…", "اكتب اسم السوق في الخانة أعلاه": "Type the market name in the box above", "امسح الصنف أو ابحث عنه أولاً.": "Scan or search for the item first.", "اكتب الرمز المكوّن من 6 أرقام": "Enter the 6-digit code", "مثال: على الرف / في المستودع": "e.g. on shelf / in stockroom", "أدخل تاريخ الانتهاء من العبوة": "Enter the expiry date from the pack", "تعذّر الاتصال، حاول مرة أخرى": "Connection failed, try again", "تعذّر التحميل — تأكد من النت": "Loading failed — check the internet", "تعذّر الإرسال — تأكد من النت": "Sending failed — check the internet", "ابحث عن الصنف بالاسم واختره": "Search the item by name and choose it", "مرة في هذه الزيارة (تواريخ:": "time(s) in this visit (dates:", "تعذّر التحقق — تأكد من النت": "Verification failed — check the internet", "باركود) أو جزء من اسم الصنف": "barcode) or part of the item name", "تم إرسال تقرير السوق للمشرف": "Market report sent to the supervisor", "إرسال رمز التحقق على إيميلي": "Send verification code to my email", "أنت مشرف: يُعتمد مباشرة).": "you are a supervisor: approved immediately).", "حسابك موقوف — كلّم مشرفك.": "Your account is suspended — contact your supervisor.", "اكتب الرقم الشخصي والاسم": "Enter personal number and name", "جارِ تحميل قائمة الأصناف…": "Loading item list…", "، ويُرسل للمشرف للموافقة.": ", and it is sent to the supervisor for approval.", "أقرب الانتهاءات (90 يوم)": "Nearest expiries (90 days)", "إضافة المروج وإنشاء رمزه": "Add merchandiser and create code", "الكمية الموجودة في السوق": "Quantity in the market", "الرقم السري (من المشرف)": "PIN (from supervisor)", "يعبّي التاريخ تلقائياً": "fills the date automatically", "الترتيب: الأحدث إدخالاً": "Sort: newest entry", "رقم التشغيلة (اختياري)": "Batch number (optional)", "اكتب اسم الصنف الجديد": "Type the new item name", "هذا السوق موجود مسبقاً": "This market already exists", "لا توجد بيانات للتحميل": "No data to download", "اختر السوق من القائمة.": "Choose the market from the list.", "حفظ ومسح الصنف التالي": "Save & scan next item", "قائمة أصناف هذا السوق": "This market’s item list", "تمت الإضافة واعتمادها": "Added and approved", "متأكد؟ اضغط مرة ثانية": "Sure? Tap again", "بحث: صنف، كود، مروج…": "Search: item, code, merchandiser…", "أُرسل للمشرف للموافقة": "Sent to supervisor for approval", "أرسلنا رمز التحقق إلى": "We sent the verification code to", "رمز التحقق (6 أرقام)": "Verification code (6 digits)", "لا توجد إدخالات بعد.": "No entries yet.", "تم حذف الصنف المنتهي": "Expired item deleted", "أدخل تاريخ الانتهاء.": "Enter the expiry date.", "رجوع / إعادة الإرسال": "Back / resend", "الرقم السري غير صحيح": "Wrong PIN", "جارِ قراءة الباركود…": "Reading barcode…", "من تاريخ إلى تاريخ…": "From date to date…", "رمز المشرف غير صحيح": "Wrong supervisor code", "مو أنت؟ تغيير الرقم": "Not you? Change number", "جارِ قراءة الطباعة…": "Reading print…", "فترة الإدخال: الكل": "Entry period: all", "اسم السوق / الفرع": "Market / branch name", "ابدأ بمسح أول صنف.": "Start by scanning the first item.", "اكتب رقمك الشخصي": "Enter your personal number", "متابعة الصلاحيات —": "Expiry Tracking —", "الترتيب: حسب السوق": "Sort: by market", "اكتب رقمك الشخصي.": "Enter your personal number.", "لا يوجد سوق مطابق": "No matching market", "ينتهي خلال 90 يوم": "Expires within 90 days", "تم التعرف عليه من": "Recognized from", "أقرب تاريخ انتهاء": "Nearest expiry", "ينتهي خلال 6 أشهر": "Expires within 6 months", "أصناف هذه الزيارة": "Items in this visit", "اكتب رمزك السري.": "Enter your secret code.", "ينتهي خلال 30 يوم": "Expires within 30 days", "ينتهي خلال 60 يوم": "Expires within 60 days", "ملاحظات (اختياري)": "Notes (optional)", "تم إنهاء الزيارة": "Visit finished", "لا توجد إدخالات.": "No entries.", "اختر مشرف المروج": "Choose the merchandiser’s supervisor", "الصلاحية والكمية": "Expiry & quantity", "تفاصيل الصلاحيات": "Expiry details", "هذا الباركود على": "This barcode is on the", "ابحث باسم السوق": "Search market name", "تمت إضافة السوق:": "Market added:", "الأيام المتبقية": "Days left", "هذا الصنف مسجّل": "This item is recorded", "بانتظار الإرسال": "Waiting to send", "تم الدخول كمشرف": "Logged in as supervisor", "تم تغيير المشرف": "Supervisor changed", "حفظ رغم التكرار": "Save despite duplicate", "لا يوجد مروجين.": "No merchandisers.", "تم تسجيل الخروج": "Logged out", "اكتب اسم السوق.": "Enter the market name.", "الرمز من مشرفك": "Code from your supervisor", "أو اكتب الكود (": "or type the code (", "تعذّرت الإضافة:": "Add failed:", "إضافة مروج جديد": "Add new merchandiser", "اكتب رمز المشرف": "Enter supervisor code", "تأكيد الإنهاء؟": "Confirm finish?", "اضغط مرة ثانية": "tap again", "باركود الكرتون": "Carton barcode", "كل مدن المنطقة": "All cities in the region", "صالح 10 دقائق)": "valid 10 minutes)", "حذف المحددين (": "Delete selected (", "رمز التحقق غلط": "Wrong verification code", "تعذّر التحميل:": "Loading failed:", "الرمز غير صحيح": "Wrong code", "سجّل كصنف جديد": "Register as new item", "إضافة سوق جديد": "Add new market", "متابعة (61-90)": "Watch (61-90)", "ملخص حسب السوق": "Summary by market", "الانتهاء: الكل": "Expiry: all", "تاريخ الانتهاء": "Expiry date", "تم تجهيز الملف": "File ready", "جارِ التحميل…": "Loading…", "الرمز السري:": "Secret code:", "الرمز الجديد:": "New code:", "دخلتها اليوم،": "entered today,", "الرقم الشخصي": "Personal number", "صوّر التشغيلة": "Photo of batch", "جارِ التجهيز…": "Preparing…", "باركود الأوتر": "Outer barcode", "تاريخ الإدخال": "Entry date", "امسح الباركود": "Scan barcode", "إنهاء الزيارة": "Finish visit", "جارِ الإرسال…": "Sending…", "ابدأ الزيارة": "Start visit", "رقم التشغيلة": "Batch number", "الرمز السري": "Secret code", "متابعة 61-90": "Watch 61-90", "أعطه للمروج)": "give it to the merchandiser)", "حرج (30 يوم)": "Critical (30 days)", "مسجّل كمشرف:": "Logged in as supervisor:", "باركود الحبة": "Piece barcode", "قريب (31-60)": "Near (31-60)", "جارِ التحقق…": "Verifying…", "كل المروجين": "All merchandisers", "قائمة السوق": "Market list", "دخول المشرف": "Supervisor login", "وضع المشرف:": "Supervisor mode:", "اختر الصنف:": "Choose the item:", "اسم المشرف": "Supervisor name", "جارِ الحذف…": "Deleting…", "لم يدخل بعد": "never logged in", "باركود جديد": "New barcode", "اسم المروج": "Merchandiser name", "كل المشرفين": "All supervisors", "بدون مشرف —": "no supervisor —", "لوحة المشرف": "Dashboard", "اختر المشرف": "Choose supervisor", "إضافة السوق": "Add market", "قريب 31-60": "Near 31-60", "اختر السوق": "Choose market", "صورة+قائمة": "photo+list", "آخر 7 أيام": "Last 7 days", "آخر 30 يوم": "Last 30 days", "سليم (+90)": "Safe (+90)", "حدّد الصنف": "choose the item", "تسجيل خروج": "Log out", "كل الأسواق": "All markets", "حذف المروج": "Delete merchandiser", "آخر 3 أشهر": "Last 3 months", "حرج 30 يوم": "Critical 30 days", "متأكد؟ حذف": "Sure? Delete", "رمز المشرف": "Supervisor code", "تحديد الكل": "Select all", "أرسل الآن": "Send now", "منتهي فقط": "Expired only", "كل الفئات": "All categories", "آخر تسجيل": "Last entry", "منتهي منذ": "expired since", "تمت إضافة": "Added", "وصف الصنف": "Item description", "من الصور": "from photos", "المدينة:": "City:", "المروجين": "Merchandisers", "إدخالاتي": "My entries", "الإجمالي": "Total", "تم الحذف": "Deleted", "سليم +90": "Safe +90", "المقروء:": "Read:", "تم إيقاف": "Suspended", "رمز جديد": "New code", "التشغيلة": "Batch", "الباركود": "Barcode", "تم تفعيل": "Activated", "آخر دخول": "last login", "صنف جديد": "New item", "ما لقينا": "not found", "تم الحفظ": "Saved", "المدينة": "City", "المشرف:": "Supervisor:", "المروج:": "Merchandiser:", "نتائج (": "Results (", "ملاحظات": "Notes", "الزيارة": "Visit", "صلاحيات": "Expiry", "الحالة": "Status", "المروج": "Merchandiser", "الفئة:": "Category:", "تأكيد؟": "Confirm?", "تشغيلة": "Batch", "الرمز:": "Code:", "الدخول": "Login", "تم حذف": "Deleted", "القناة": "Channel", "المشرف": "Supervisor", "كرتون:": "Carton:", "تفعيل": "Activate", "كرتون": "Carton", "إخفاء": "Hide", "متبقي": "Left", "تحميل": "Download", "تغيير": "Change", "السوق": "Market", "منتهي": "Expired", "تأكيد": "Confirm", "إظهار": "Show", "مثال:": "e.g.", "الفئة": "Category", "تحديث": "Refresh", "موقوف": "Suspended", "أهلاً": "Hello", "رمزك": "Your code", "إدخال": "entry", "الصنف": "Item", "أوتر:": "Outer:", "إضافة": "Add", "معتمد": "Approved", "إيقاف": "Suspend", "قائمة": "list", "يدوي": "manual", "حبة:": "Piece:", "صورة": "Photo", "دخول": "Login", "أوتر": "Outer", "جديد": "New", "سابق": "previous", "مروج": "merchandiser", "حذف": "Delete", "كود": "code", "إلى": "to", "رقم": "No.", "بحث": "Search", "حبة": "Piece", "مفعل": "Active", "حرج": "Critical", "قريب": "Near", "متابعة": "Watch", "سليم": "Safe", "مكة": "Makkah", "المدينة وتبوك": "Madinah & Tabuk", "ينبع": "Yanbu", "الطائف": "Taif", "انتهت جلسة المشرف — سجّل دخول من جديد": "Supervisor session expired — log in again", "المدينة خارج منطقتك": "City is outside your region", "بيانات ناقصة": "Missing data", "الرقم الشخصي مسجّل مسبقاً": "Personal number already registered", "اسم المشرف غير معروف": "Unknown supervisor name", "يمكن حذف الأصناف المنتهية فقط": "Only expired items can be deleted", "هذا السوق مو تبعك": "This market is not yours", "هذا المروج مو تبعك": "This merchandiser is not yours", "المروج غير موجود": "Merchandiser not found", "حذف المروجين للمسؤول فقط": "Deleting merchandisers is for the admin only", "حذف المروج للمسؤول فقط": "Deleting a merchandiser is for the admin only", "تغيير المشرف للمسؤول فقط": "Changing supervisor is for the admin only", "محاولات كثيرة خاطئة — حاول بعد 15 دقيقة": "Too many wrong attempts — try again in 15 minutes", "أرسلنا رموز كثيرة — حاول بعد 10 دقائق": "Too many codes sent — try again in 10 minutes", "ما فيه إيميل مسجّل لهذا المشرف": "No email registered for this supervisor", "الإدخال غير موجود (يمكن انحذف)": "Entry not found (maybe deleted)", "اسم الصنف بالإنجليزي (الماركة + المنتج)": "Item name in English (brand + product)", "عدد الحبات في الكرتون": "Pieces per carton", "حجم الحبة": "Piece size", "اكتب الاسم بالإنجليزي فقط": "Write the name in English only", "لا تكتب الحجم في الاسم — استخدم الخانات تحت": "Don’t put the size in the name — use the boxes below", "حدد عدد الحبات في الكرتون": "Enter pieces per carton", "حدد حجم الحبة": "Enter the piece size", "الاسم قصير": "Name too short", "الاسم سيُسجّل هكذا:": "The name will be saved as:", "الصنف موجود في القائمة — اختره من البحث فوق": "Item already exists — choose it from the search above", "تسجيل صنف جديد": "Register a new item", "ويُرسل للمشرف للموافقة.": "and it is sent to the supervisor for approval.", "✎ تعديل الاسم": "✎ Edit name", "تعديل الاسم": "Edit name", "حفظ": "Save", "إلغاء": "Cancel", "تم تعديل الاسم وإشعار المشرف": "Name updated and supervisor notified", "تعديل اسم المروج للمسؤول فقط": "Editing merchandiser names is for the admin only", "الاسم فاضي": "Name is empty", "الوضع الليلي": "Night mode", "طلب سوق إضافي أو تغيير سوق": "Request an extra market or a market change", "إضافة سوق": "Add market", "تغيير سوق": "Change market", "ابحث عن السوق المطلوب": "Search the market you want", "إرسال الطلب للمشرف": "Send request to supervisor", "السوق اللي تبغى تغيّره": "The market you want to change", "اختر السوق اللي تبغى تغيّره": "Choose the market you want to change", "اختر السوق المطلوب من القائمة": "Choose the requested market from the list", "تحتاج اتصال بالإنترنت لإرسال الطلب": "You need internet to send the request", "أُرسل الطلب للمشرف — يظهر السوق عندك أول ما يوافق": "Request sent to supervisor — the market appears for you once approved", "بانتظار موافقة المشرف:": "Waiting for supervisor approval:", "أسواقك المثبتة": "Your assigned markets", "لإضافة سوق أو تغييره اطلب من مشرفك تحت.": "to add or change a market, request it from your supervisor below.", "أول سوق تبدأ فيه الزيارة يتثبت لك، وبعدها الإضافة أو التغيير يكون بموافقة المشرف.": "The first market you start a visit in is assigned to you; after that, adding or changing needs supervisor approval.", "تحتاج اتصال بالإنترنت لتثبيت أول سوق.": "You need internet to assign your first market.", "وافق المشرف — السوق صار عندك:": "Supervisor approved — market added:", "طلبات الأسواق": "Market requests", "أسواقه الحالية:": "Current markets:", "موافقة": "Approve", "رفض": "Reject", "تم رفض الطلب": "Request rejected", "تمت الموافقة — السوق ظهر عند": "Approved — market now visible to", "الأسواق:": "Markets:", "لم يثبّت سوق بعد": "no market assigned yet", "إزالة؟": "Remove?", "تمت إزالة السوق من": "Market removed from", "هذا السوق مو مثبت لك — اطلب إضافته من مشرفك": "This market is not assigned to you — ask your supervisor to add it", "السوق غير موجود": "Market not found", "هذا السوق مو تبع مشرفك": "This market is not under your supervisor", "السوق مثبت عندك مسبقاً": "The market is already assigned to you", "الطلب غير موجود أو تم البت فيه": "Request not found or already decided", "طلب خاص": "Special request", "طلب خاص جديد": "New special request", "أسواق موجودة": "Existing markets", "أسواق خارج التغطية": "Out-of-coverage markets", "(غير موجودة في القائمة)": "(not in the list)", "اكتب اسم السوق / الفرع": "Type the market / branch name", "المروجين اللي بيجردون": "Merchandisers doing the count", "تحديد الظاهر": "Select shown", "إرسال الطلب للمسؤول": "Send request to admin", "الطلبات": "Requests", "فريق مشرف آخر": "Another supervisor’s team", "إنهاء الطلب": "Close request", "تحميل Excel": "Download Excel", "اختر الخانات اللي تبغاها في الملف:": "Choose the columns you want in the file:", "لا شيء": "None", "لا توجد طلبات.": "No requests.", "خارج التغطية": "Out of coverage", "الفترة:": "Period:", "طُلب": "requested", "أُرسل الطلب للمسؤول — يوصلك إيميل بعد القرار": "Request sent to the admin — you’ll get an email after the decision", "اختر سوق واحد على الأقل (موجود أو خارج التغطية)": "Choose at least one market (existing or out of coverage)", "اختر المروجين اللي بيجردون": "Choose the merchandisers doing the count", "تاريخ النهاية قبل البداية": "End date is before start date", "تمت الموافقة — الأسواق ظهرت عند المروجين": "Approved — markets now visible to the merchandisers", "تم إنهاء الطلب": "Request closed", "لا يوجد مروجين في هذه المدينة": "No merchandisers in this city", "هذا السوق موجود في القائمة — اختره من فوق": "This market is in the list — choose it above", "اختر خانة وحدة على الأقل": "Choose at least one column", "طلب خاص: صار عندك": "Special request: you now have", "سوق للجرد": "market(s) to count", "متأكد؟ الأسواق تختفي عند المروجين": "Sure? Markets disappear for the merchandisers", "الموافقة للمسؤول فقط": "Approval is for the admin only", "اختر المدينة والأسواق والمروجين": "Choose the city, markets and merchandisers", "نوع الطلب": "Request type", "جرد": "Count", "حتى": "until", "محدد)": "selected)", "كل العملاء": "All customers", "كل أسواق": "All markets of", "اليوم لازم يكون من 1 إلى 31": "Day must be 1–31", "الشهر لازم يكون من 1 إلى 12": "Month must be 1–12", "السنة لازم تكون من": "Year must be from", "هذا الشهر فيه": "This month has", "الملف يطلع حسب الفلاتر: عميل، سوق، أو الكل": "The file follows the filters: customer, market, or all", "أدخل تاريخ الانتهاء (اليوم / الشهر / السنة).": "Enter the expiry date (day / month / year).", "Day": "Day", "تعديل الكمية الموجودة الحين": "Edit current quantity", "حفظ الكمية": "Save quantity", "الصنف نفد ✓": "Sold out ✓", "لو الصنف خلص من الرف قبل ما ينتهي، اضغط «الصنف نفد».": "If the item ran out before expiry, tap “Sold out”.", "تحتاج اتصال بالإنترنت لتعديل الكمية": "You need internet to update the quantity", "الكمية صفر؟ اضغط «الصنف نفد» بدالها": "Zero? Tap “Sold out” instead", "✓ تم تعديل الكمية": "✓ Quantity updated", "✓ تم تسجيل إن الصنف نفد — انشال من التقرير": "✓ Marked sold out — removed from the report", "متابعة صلاحيات الأصناف": "Product Expiry Tracking", "المشرفين": "Supervisors", "ما عندك رمز؟ اطلبه من مشرفك — الدخول للمروجين المسجلين فقط": "No code? Ask your supervisor — registered merchandisers only", "أو اكتب الكود": "or type the code", "أو": "or", "يوم": "days", "اليوم": "Today", "شهر": "month", "الشهر": "Month", "سنة": "year", "السنة": "Year", "الأصناف اللي انسجلت في هذا السوق سابقاً": "Items previously recorded in this store", "باقية. اضغط على الباقي لتسجيله": "pending. Tap a pending item to record it", "الأصناف الجديدة اللي سجّلها المروجين. عدّل الفئة والاسم والباركود لو فيها غلط، والتعديل ينطبق على الإدخالات المسجّلة عليها": "New items added by merchandisers. Fix the category, name or barcode if wrong; changes apply to their entries", "بحث: اسم، باركود، مروج، سوق…": "Search: name, barcode, merchandiser, store…", "المكرر فقط": "Duplicates only", "المشرفين والصلاحيات": "Supervisors & permissions", "فعّل أو أوقف دخول المشرف، وحدد وش يقدر يسوي. التغيير يطبّق على المشرف من أول تحديث للوحته": "Enable or disable supervisor access and set what they can do. Changes apply on their next refresh", "تطلب من المسؤول موافقة على جرد أسواق تختارها، بفريق تختاره من نفس المدينة (حتى لو المروج عند مشرف ثاني). بعد الموافقة تظهر الأسواق عند المروجين المختارين خلال الفترة": "Ask the admin to approve a stock check of stores you pick, with a team from the same city (even merchandisers under another supervisor). Once approved, the stores appear for the chosen merchandisers during the period", "غير موجودة في القائمة)": "not in the list)", "مثال: جرد نهاية الشهر": "e.g. month-end stock check", "متابعة المروجين والأسواق": "Merchandiser & store follow-up", "آخر 14 يوم": "Last 14 days", "عرض": "Show", "اضغط «عرض» وتطلع لك: المروجين اللي ما سجلوا سوق أو ما دخلوا أو ما أدخلوا، والأسواق اللي ما فيها إدخالات مع السبب": "Press “Show” to see merchandisers with no store, no login or no entries, and stores with no entries and the reason", "يلغي الرمز القديم فوراً، والمروج يدخل بالرمز الجديد": "cancels the old code at once; the merchandiser logs in with the new one", "يمنعه من الدخول": "blocks their login", "حسب الفلاتر": "by filters", "تقرير": "Report", "متابعة الصلاحيات": "Expiry Tracking", "اكتب رمزك السري": "Enter your PIN", "حسابك موقوف — كلّم مشرفك": "Your account is suspended — contact your supervisor", "الرقم الشخصي أو الرمز السري غلط — تأكد منهم أو كلّم مشرفك": "Wrong employee number or PIN — check them or contact your supervisor", "تحتاج اتصال بالإنترنت لتسجيل الدخول": "You need internet to log in", "وافق المشرف — السوق صار عندك": "Supervisor approved — the store is now yours", "لإضافة سوق أو تغييره اطلب من مشرفك تحت": "To add or change a store, request it from your supervisor below", "أول سوق تبدأ فيه الزيارة يتثبت لك، وبعدها الإضافة أو التغيير يكون بموافقة المشرف": "The first store you visit is assigned to you; adding or changing later needs supervisor approval", "بانتظار موافقة المشرف": "Awaiting supervisor approval", "وضع المشرف لا يُحفظ على الجهاز": "Supervisor mode is not saved on the device", "وضع المشرف": "Supervisor mode", "مسجّل كمشرف": "Logged in as supervisor", "الباركودات والأصناف اللي تضيفها تُعتمد مباشرة": "Barcodes and items you add are approved instantly", "تعذّرت الإضافة": "Could not add", "اختر السوق من القائمة": "Choose the store from the list", "تحتاج اتصال بالإنترنت لتثبيت أول سوق": "You need internet to set your first store", "اكتب اسم السوق": "Type the store name", "مرة في هذه الزيارة (تواريخ": "time(s) in this visit (dates", "سجّله مرة ثانية فقط إذا كان بتاريخ مختلف": "Record it again only if the date is different", "هذا الباركود مسجّل لأكثر من صنف — اختر الصحيح": "This barcode belongs to more than one item — choose the right one", "الرقم غلط — الباركود ناقص أو فيه رقم مكتوب خطأ. تأكد منه أو امسحه بالكاميرا": "Invalid number — the barcode is incomplete or mistyped. Check it or scan with the camera", "أنت مشرف: يُعتمد مباشرة)": "you are a supervisor: approved instantly)", ", ويُرسل للمشرف للموافقة": ", and sent to the supervisor for approval", "، ويُرسل للمشرف للموافقة": ", and sent to the supervisor for approval", "مثال": "Example", "هذا الباركود بانتظار موافقة المشرف — تقدر تكمل تسجيل الصنف الآن، ويصير معروف للكل بعد الموافقة": "This barcode is awaiting supervisor approval — you can record the item now; it becomes known to everyone once approved", "الاسم سيُسجّل هكذا": "The name will be saved as", "الصنف غير موجود في القائمة. تأكد من الكود أو ابحث بالاسم": "Item not in the list. Check the code or search by name", "نتائج": "results", "اختر الصنف": "Choose the item", "ما قدرنا نقرأ الباركود. صوّره قريب وواضح وبدون انعكاس، أو اكتب الرقم": "Couldn't read the barcode. Take a close, clear photo without glare, or type the number", "تعذّر قراءة الصورة، حاول مرة أخرى أو اكتب الرقم": "Couldn't read the photo; try again or type the number", "امسح الصنف أولاً، بعدين صوّر التشغيلة": "Scan the item first, then photograph the batch", "ملاحظة: التاريخ المطبوع المقروء": "Note: the printed date read", "ما قدرنا نقرأ الطباعة. صوّر من قريب وبإضاءة جيدة، أو اكتبها يدوياً": "Couldn't read the print. Shoot closer in good light, or type it in", "المقروء": "read", "الرقم السري غير صحيح — أعد فتح الرابط": "Wrong PIN — reopen the link", "تعذّرت القراءة (تأكد من الإنترنت)، حاول مرة أخرى أو اكتبها يدوياً": "Couldn't read it (check the internet); try again or type it in", "إدخال محفوظ على الجهاز بانتظار الإرسال (ضعف الإنترنت) — يُرسل تلقائياً": "entries saved on the device waiting to send (weak internet) — will send automatically", "الرقم السري تغيّر — أعد إدخاله": "The PIN changed — enter it again", "اليوم لازم يكون من 1 إلى": "Day must be from 1 to", "الشهر لازم يكون من 1 إلى": "Month must be from 1 to", "يوم بس": "days only", "امسح الصنف أو ابحث عنه أولاً": "Scan or search for the item first", "أدخل تاريخ الانتهاء (اليوم / الشهر / السنة)": "Enter the expiry date (day / month / year)", "أدخل الكمية (كرتون أو أوتر أو حبة)": "Enter the quantity (case, outer or piece)", "نفس الصنف بنفس التاريخ مسجّل في هذه الزيارة. اضغط مرة ثانية للحفظ على أي حال": "Same item with the same date is already recorded in this visit. Press again to save anyway", "انتهى تسجيل دخولك أو رمزك تغيّر — سجّل دخول من جديد": "Your session ended or your code changed — log in again", "الكمية": "Quantity", "الصنف نفد": "Sold out", "لو الصنف خلص من الرف قبل ما ينتهي، اضغط «الصنف نفد»": "If the item sold out before expiring, press “Sold out”", "تم تسجيل إن الصنف نفد — انشال من التقرير": "Marked as sold out — removed from the report", "تم تعديل الكمية": "Quantity updated", "ابدأ بمسح أول صنف": "Start by scanning the first item", "لا توجد إدخالات بعد": "No entries yet", "تعديل الأصناف": "Edit items", "حذف الأصناف": "Delete items", "تعذّر التحميل": "Couldn't load", "مشرف": "supervisor", "ما فيه مشرفين": "No supervisors", "بدون رمز": "no code", "باركود مكرر)": "duplicate barcodes)", "ما فيه أصناف جديدة": "No new items", "مكرر": "Duplicate", "اسم الصنف": "Item name", "حفظ التعديل": "Save changes", "الباركود لازم يكون أرقام": "Barcode must be digits", "اسم الصنف قصير": "Item name is too short", "تم حفظ التعديل": "Changes saved", "وتحدّث": "and updated", "الإدخالات صارت على": "entries moved to", "أسواقه الحالية": "Current stores", "انتهت جلسة": "Session ended", "الأسواق": "Stores", "بدون مشرف": "No supervisor", "الرمز": "Code", "لا يوجد مروجين": "No merchandisers", "الرمز الجديد": "New code", "حذف المحددين": "Delete selected", "مروج يحتاج متابعة من": "merchandisers need follow-up out of", "سوق بدون إدخالات من": "stores with no entries out of", "سوق مطلوب سببه": "stores need a reason", "إرسال للمشرفين": "Send to supervisors", "سوق": "store", "أبداً": "ever", "آخر إدخال": "Last entry", "إدخالات الفترة": "Entries in period", "كل المروجين تمام": "All merchandisers are fine", "اختر السبب": "Choose a reason", "بدون مروج": "No merchandiser", "ما فيه أبداً": "Never", "السبب": "Reason", "ملاحظة (اختياري)": "Note (optional)", "كل الأسواق فيها إدخالات": "All stores have entries", "أسواق بدون إدخالات": "Stores with no entries", "تأكيد الإرسال؟": "Confirm send?", "انرسل لـ": "Sent to", "بدون إيميل": "no email", "تم الإرسال": "Sent", "أخرى": "Other", "اكتب السبب في الملاحظة": "Write the reason in the note", "تم حفظ السبب": "Reason saved", "الرقم": "No.", "الملاحظة": "Issue", "ملاحظة": "Note", "بواسطة": "By", "مطلوب السبب": "Reason needed", "والأسواق": "and stores", "لا توجد إدخالات": "No entries", "تعديل": "Edit", "اكتب تاريخ انتهاء صحيح": "Enter a valid expiry date", "معلق": "Pending", "موافق": "Approved", "مرفوض": "Rejected", "غيرها": "others", "الفترة": "Period", "اختر الخانات اللي تبغاها في الملف": "Choose the columns you want in the file", "الكل": "All", "لا توجد طلبات": "No requests", "عدد الإدخالات": "Entries", "معلومات الطلب": "Request info", "رقم الطلب": "Request no.", "النوع": "Type", "طلب": "Request", "خاص": "special", "لا توجد أصناف حسب الفلاتر": "No items match the filters", "لا توجد أصناف منتهية حسب الفلاتر": "No expired items match the filters", "لا توجد أصناف تنتهي خلال": "No items expiring within", "يوم حسب الفلاتر": "days for these filters", "تعذّر تجهيز": "Couldn't prepare", "تأكد من النت": "check the internet", "تم تجهيز التقرير": "Report ready", "كل": "All", "لا يوجد اتصال — تعمل الصفحة بآخر نسخة محفوظة، والإدخالات تُرسل عند عودة الإنترنت": "Offline — the page runs on the last saved copy; entries send when the internet is back", "تعذّر التحميل. تأكد من الإنترنت وأعد فتح الرابط": "Couldn't load. Check the internet and reopen the link", "ما سجل سوق": "No store", "ما دخل أبداً": "Never logged in", "ما دخل من": "No login for", "بدون إدخالات": "No entries", "إجازة المروج": "Merchandiser on leave", "السوق مغلق أو صيانة": "Store closed / maintenance", "ما فيه أصناف قريبة الانتهاء": "No near-expiry items", "لم تتم الزيارة": "Not visited", "مشكلة في التطبيق": "App problem", "السوق ما يتبعنا": "Not our store", "المسؤول": "Admin", "الإرسال للمسؤول فقط": "Sending is for the admin only", "تقرير Excel": "Excel report", "سوق بدون إدخالات": "stores with no entries", "لغة الملف": "File language", "اختر اللغة قبل التنزيل": "Choose the language before downloading", "العناوين والحالات بالعربي": "Headers and statuses in Arabic", "اللغتين مع بعض": "Both languages together", "صفحة المروج": "Merchandiser page", "كل اللي في السوق": "Everything in the store", "الخطر": "Danger", "اسحب الحين": "Pull now", "30 يوم": "30 days", "شهرين": "2 months", "90 يوم": "90 days", "صنف منتهي أو باقي له أقل من 30 يوم — لازم يُسحب من الرف": "items expired or under 30 days — must be pulled from the shelf", "(أنا)": "(me)", "لا توجد أصناف في هذا الاختيار": "No items for this filter", "ما فيه إدخالات مسجّلة في هذا السوق": "No entries recorded in this store", "— اختر السوق —": "— Choose store —", "أسواقي": "My stores", "أسواق ثانية (تغطية)": "Other stores (cover)", "تعذّر التحميل — تأكد من الإنترنت": "Couldn't load — check the internet", "حتى 30 يوم": "up to 30 days", "31 إلى 60": "31 to 60", "61 إلى 90": "61 to 90", "ما عندك أسواق مثبتة — كلّم مشرفك": "No assigned stores — contact your supervisor", "المتابعة": "Follow-up", "نشاط المروجين اليوم": "Merchandiser activity today", "دخلوا اليوم": "Logged in today", "ما دخلوا": "Not logged in", "الأكثر تسجيلاً": "Top recorders", "دخل اليوم": "Logged in today", "فتح وسجّل اليوم": "Opened & recorded today", "إدخالات اليوم": "Entries today", "الأكثر تسجيلاً (7 أيام)": "Top recorder (7 days)", "دخل": "Logged in", "الأسبوع": "Week", "دخل بدون إدخالات": "Logged in, no entries", "الكل دخل اليوم": "Everyone logged in today", "ما فيه أحد": "Nobody", "تقرير النشاط PDF": "Activity report PDF", "إرسال للمشرف": "Send to supervisor", "شهادات التميّز": "Certificates of excellence", "أفضل الأسبوع": "Best of the week", "أفضل الشهر": "Best of the month", "شهادة": "Certificate", "تأكيد الإرسال لكل المشرفين؟": "Confirm sending to all supervisors?", "تأكيد الإرسال لـ": "Confirm sending to", "ما فيه إدخالات في هذي الفترة": "No entries in this period", "تعذّر تجهيز الشهادة — تأكد من النت": "Couldn't prepare the certificate — check the internet", "تعذّر تجهيز الملف — تأكد من النت": "Couldn't prepare the file — check the internet", "النشاط": "Activity", "التميّز": "Excellence", "التميّز والتقييم": "Excellence & ranking", "ما دخل": "Not logged in", "فتح وسجّل": "Opened & recorded", "سجّلوا اليوم (حسب عدد الإدخالات)": "Recorded today (by entries)", "الأكثر تسجيلاً — آخر 7 أيام": "Top recorders — last 7 days", "ما دخلوا اليوم": "Not logged in today", "عرض أقل ▲": "Show less ▲", "عرض الكل": "Show all", "مروج يحتاج متابعة": "merchandisers need follow-up", "مطلوب سببه": "need a reason", "أسواق بدون مروج": "Stores with no merchandiser", "بدون إدخالات:": "No entries:", "الترتيب حسب عدد الإدخالات": "Ranked by number of entries", "الحسابات": "Accounts", "الإضافات": "Additions", "نشاط المروجين": "Merchandiser activity", "نشاط المشرفين": "Supervisor activity", "سوق ومروج": "Store & merchandiser", "أبطال يلا شيك": "Yalla Check champions", "مشرف دخل اليوم": "supervisors logged in today", "مروجين سجّلوا اليوم": "merchandisers recorded today", "أسباب سجّلوها (7 أيام)": "reasons entered (7 days)", "فريقه:": "Team:", "سجّل اليوم": "recorded today", "أسباب سجّلها": "reasons entered", "دخل التطبيق": "Opened the app", "فتح المتابعة": "Opened follow-up", "فتح النشاط": "Opened activity", "سجّل أسباب": "Entered reasons", "متابع ✓": "Following ✓", "متوسط": "Average", "غير متابع": "Not following", "متابع فريقه": "Following team", "أيام دخول": "login days", "إرسال له": "Send to him", "ما له إيميل مسجّل": "No email on file", "أسباب هالأسبوع": "reasons this week", "الأبطال 🏆": "Champions 🏆", "بدون فئة": "No category", "تم تسجيل السبب": "Reason entered", "مطلوب سببهم": "Need a reason", "مروجين عندهم أسواق بدون إدخالات": "Merchandisers with stores without entries", "ما فيه أحد في هذا الاختيار": "Nobody in this filter", "المروجين اللي يحتاجون متابعة": "Merchandisers needing follow-up", "🔑 عندي رمز تحقق": "🔑 I have a verification code", "اكتب رمز المشرف أول": "Enter the supervisor code first", "اكتب رمز التحقق اللي وصلك من المشرف (صالح 10 دقائق)": "Enter the verification code from the admin (valid 10 minutes)", "🔑 رمز دخول": "🔑 Login code", "نسخ": "Copy", "واتساب": "WhatsApp", "صالح 10 دقائق — أرسله على الخاص": "Valid 10 minutes — send it privately", "تم النسخ ✓": "Copied ✓", "👁 إظهار": "👁 Show", "🙈 إخفاء": "🙈 Hide", "نسخ الرمز": "Copy code", "تم نسخ الرمز ✓": "Code copied ✓", "🔒 دخول بكلمة المرور (المسؤول)": "🔒 Sign in with password (admin)", "كلمة المرور": "Password", "رجوع": "Back", "اكتب كلمة المرور": "Enter the password", "❌ الرمز أو كلمة المرور غلط": "❌ Wrong code or password", "🔒 كلمة مرور دخولي": "🔒 My login password", "تدخل فيها بدل رمز التحقق: تكتب رمزك ثم «🔒 دخول بكلمة المرور». 8 خانات على الأقل.": "Use it instead of the verification code: enter your code, then «🔒 Sign in with password». At least 8 characters.", "كلمة المرور الجديدة": "New password", "أعد كتابتها": "Repeat it", "حفظ كلمة المرور": "Save password", "لازم 8 خانات على الأقل": "At least 8 characters", "الكلمتين مو متطابقة": "Passwords don't match", "✓ تم حفظ كلمة المرور": "✓ Password saved", "تم حفظ كلمة المرور ✓": "Password saved ✓"};
Object.assign(I18N,{'أصناف سوق التغطية':'Coverage stock','ابحث عن صنف أو تشغيلة':'Search by item or lot','بحث في الأصناف':'Search stock','تقدر تطلب تعديل الكمية أو حذف السجل أو تسجيل النفاد أو الإخراج. ما يتغيّر المخزون قبل موافقة المشرف.':'Request a quantity change, deletion, stockout or withdrawal. Stock does not change before supervisor approval.'});
const YXMI_PATHS={'user': '<circle cx="12" cy="8" r="3"/><path d="M5 20v-2a7 5 0 0 1 14 0v2"/>', 'clock': '<circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/>', 'box': '<rect x="4" y="6" width="16" height="13" rx="2"/><path d="M4 10h16m-8 3v3m0-9v1"/>', 'check': '<circle cx="12" cy="12" r="8"/><path d="m8 12 3 3 5-6"/>', 'cal': '<rect x="4" y="6" width="16" height="14" rx="2"/><path d="M8 4v4m8-4v4M4 11h16m-11 4 2 2 4-4"/>', 'refresh': '<path d="M20 9a8 8 0 1 0 .2 6M20 4v5h-5"/>', 'menu': '<path d="M5 6h14M5 12h14M5 18h14"/>', 'msg': '<path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5 8 8 0 0 1-3-.6L5 20l1.2-4.2A7.6 7.6 0 1 1 20 11.5Z"/>', 'market': '<path d="M3 9h18l-2-5H5L3 9Zm2 0v11h14V9m-9 11v-6h4v6"/>', 'chart': '<path d="M4 4v16h16M8 15v-4m4 4V6m4 9v-6"/>', 'scan': '<path d="M3 8V4h4m10 0h4v4M3 16v4h4m10 0h4v-4M8 8v8m3-8v8m3-8v8m2-8v8"/>', 'warn': '<path d="M12 4l9 15H3L12 4Zm0 6v4m0 2v.2"/>', 'entry': '<rect x="5" y="4" width="14" height="16" rx="2"/><path d="M8 9h8m-8 4h8m-8 4h5"/>', 'arrow': '<path d="m14 7-5 5 5 5"/>'};
const yxmiSVG=(k)=>`<svg class="yxmi-svg" data-yxmi="${k}" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${YXMI_PATHS[k]}</svg>`;
const yxmiText=(el,k,text)=>{el.innerHTML=text?`<span class="yxmi-inline">${yxmiSVG(k)}</span>`:"";if(text)el.append(document.createTextNode(text));};
let LANG = 'ar';
const ARX = /[؀-ۿ]/;
Object.assign(I18N,{"بدون تاريخ صلاحية":"No expiry date","حتى 30 يوم":"Up to 30 days","حرج أو منتهي":"Critical or expired","حرج أو منتهي (حتى 30 يوم)":"Critical or expired (up to 30 days)","حرج (حتى 30 يوم)":"Critical (up to 30 days)"});
const I18RE = new RegExp('(?<![\ء-\ي])(' + Object.keys(I18N).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|') + ')(?![\ء-\ي])','g');
const TRM = new Map();
const trS = v => { if(!ARX.test(v)) return v; let t=TRM.get(v); if(t===undefined){ t=v.replace(I18RE, m=>I18N[m]).replace(/،/g,',').replace(/؟/g,'?'); if(TRM.size>4000) TRM.clear(); TRM.set(v,t); } return t; };
const noTr = n => { const e=n.nodeType===1?n:n.parentElement; return !!(e&&e.closest&&e.closest('[translate="no"]')); };
const ORIG = new Map(), ORIGA = new Map(); let OBS = null;
function trText(n){ const v=n.nodeValue; if(ARX.test(v) && !noTr(n)){ const t=trS(v); if(t!==v){ if(!ORIG.has(n)) ORIG.set(n,v); n.nodeValue=t; } } }
function trAttr(el){ ['placeholder','title'].forEach(a=>{ const v=el.getAttribute&&el.getAttribute(a); if(v && ARX.test(v)){ const t=trS(v); if(t===v) return; const o=ORIGA.get(el)||{}; if(!(a in o)) o[a]=v; ORIGA.set(el,o); el.setAttribute(a,t); } }); }
function trEl(root){
  if(!root) return;
  if(root.nodeType===3) return trText(root);
  if(root.nodeType!==1 || root.tagName==='SCRIPT' || root.tagName==='STYLE') return;
  trAttr(root);
  const w=document.createTreeWalker(root, NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT); let n;
  while((n=w.nextNode())){ if(n.nodeType===3) trText(n); else if(n.tagName!=='SCRIPT'&&n.tagName!=='STYLE') trAttr(n); }
}
const TITLE0 = document.title;
function setLang(l){
  LANG = l==='en' ? 'en' : 'ar'; LS.set('lang', LANG);
  const btn=document.getElementById('langBtn');
  if(LANG==='en'){
    document.documentElement.lang='en'; document.documentElement.dir='ltr';
    trEl(document.body); { const ys=document.querySelector('header .ysub'); document.title='YCheck — '+(ys?ys.textContent:'Expiry Tracking'); }
    if(!OBS){ OBS=new MutationObserver(ms=>{ if(LANG!=='en') return; ms.forEach(m=>{ if(m.type==='childList') m.addedNodes.forEach(trEl); else if(m.type==='characterData') trText(m.target); else trAttr(m.target); }); if(ORIG.size>6000) ORIG.forEach((v,n)=>{ if(!n.isConnected) ORIG.delete(n); }); }); }
    OBS.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['placeholder','title']});
    btn.textContent='AR';
  } else {
    if(OBS) OBS.disconnect();
    ORIG.forEach((v,n)=>{ if(n.isConnected) n.nodeValue=v; }); ORIG.clear();
    ORIGA.forEach((o,el)=>{ Object.keys(o).forEach(a=>el.setAttribute(a,o[a])); }); ORIGA.clear();
    document.documentElement.lang='ar'; document.documentElement.dir='rtl';
    const ys=document.querySelector('header .ysub'); document.title=ys? 'YCheck — '+ys.textContent : TITLE0;
    btn.textContent='EN';
  }
}
document.getElementById('langBtn').addEventListener('click',()=>setLang(LANG==='en'?'ar':'en'));
const TH_SUN='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="5" fill="#FFC21A"/><g stroke="#FFB000" stroke-width="2" stroke-linecap="round"><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1"/></g></svg>',TH_MOON='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" fill="#C9D4F2"/></svg>';function setTheme(t){ const d=t==='dark'; document.documentElement.classList.toggle('dark',d); LS.set('theme',d?'dark':'light'); const b=document.getElementById('themeBtn'); b.innerHTML=d?TH_SUN:TH_MOON; const m=document.querySelector('meta[name=theme-color]'); if(m) m.content=d?'#0a101b':'#1f2f4f'; }
document.getElementById('themeBtn').addEventListener('click',()=>setTheme(document.documentElement.classList.contains('dark')?'light':'dark'));
if(LS.get('theme','light')==='dark') setTheme('dark');
if(LS.get('lang','ar')==='en') setLang('en');
const norm = s => String(s||'').toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/\s+/g,' ').trim();

// ---------- status helpers ----------
const todayStr = () => { const d=new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); };
function daysLeft(exp){ if(!exp) return null; const a=new Date(todayStr()+'T00:00:00'), b=new Date(exp+'T00:00:00'); return Math.round((b-a)/86400000); }
// One Riyadh-calendar classification for display and expiry reports. Withdrawal rules are separate.
const expiryDisplayDays = (value, now=Date.now()) => {
  const m=/^(\d{4})-(\d{2})-(\d{2})(?:$|[T ])/.exec(String(value??''));
  if(!m) return null;
  const expiry=Date.UTC(+m[1],+m[2]-1,+m[3]);
  if(!Number.isFinite(expiry)||new Date(expiry).toISOString().slice(0,10)!==m[0].slice(0,10)) return null;
  const local=new Date(now+10800000);
  return (expiry-Date.UTC(local.getUTCFullYear(),local.getUTCMonth(),local.getUTCDate()))/86400000;
};
const expiryBand = d => !Number.isFinite(d)?'missing':d<0?'exp':d<=30?'30':d<=60?'60':d<=90?'90':'ok';
const expiryAlert30 = d => ['exp','30'].includes(expiryBand(d));
const BUCKETS = [
  {k:'exp', name:'منتهي', cls:'s-exp', col:'red', test:d=>d<0},
  {k:'30',  name:'حرج (30 يوم)', cls:'s-30', col:'orange', test:d=>d>=0&&d<=30},
  {k:'60',  name:'قريب (31-60)', cls:'s-60', col:'amber', test:d=>d>30&&d<=60},
  {k:'90',  name:'متابعة (61-90)', cls:'s-90', col:'grey', test:d=>d>60&&d<=90},
  {k:'ok',  name:'سليم (+90)', cls:'s-ok', col:'green', test:d=>d>90},
];
const expiryMissing={k:'missing',name:'بدون تاريخ صلاحية',cls:'s-missing',col:'grey'};
const bucketOf = d => BUCKETS.find(b=>b.k===expiryBand(d)) || expiryMissing;
const badge = d => { const b=bucketOf(d); return `<span class="badge ${b.cls}">${b.name}</span>`; };
const fmtDT = iso => { try{ const d=new Date(iso); return d.toLocaleDateString('en-GB')+' '+d.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});}catch(e){return iso;} };
const isToday = iso => { try{ const d=new Date(iso); return d.toDateString()===new Date().toDateString(); }catch(e){ return false; } };

// ---------- server bridge ----------
const run = (fn,...args) => window.BR.call(fn,args);
const isPinErr = e => /PIN/.test(String(e&&e.message||e));
const isEmpErr = e => /EMP/.test(String(e&&e.message||e));
const EC = () => (LS.get('empOk',null)||{}).code||'';
let PIN = LS.get('pin','');
let DEVICE = LS.get('device','');
if(!DEVICE){ DEVICE='D'+Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4); LS.set('device',DEVICE); }

// ---------- master data ----------
const arFmt=a=>esc(a).replace(/\d+(?:\.\d+)?(?:\s?[×x+]\s?\d+(?:\.\d+)?)*/g,m=>'<bdi dir="ltr">'+m+'</bdi>');

/*f4js*/
var IMGM={"12026716":"6f1a8c918cc5","12029918":"81b7eff35dc8","12029935":"e151c88b5038","12031142":"6c8dc639e86a","12031945":"85379607cfb5","12034846":"c5cfbc0159e6","12112811":"b38881774aa3","12137613":"7e375983c6fd","12151583":"2108c5e632cb","12161214":"2d97bfff5a31","12179056":"3f8cf2d55f15","12187681":"5605483c85c5","12227425":"29ccdfc068f1","12255162":"9199a39e5c6d","12319611":"61a4e4184a72","12335222":"eb276db619ae","12336268":"1261af027623","12336858":"96f6bbfe0905","12336859":"48da95884143","12362622":"2e5b744a7241","12363201":"0f18a7c8f918","12363202":"cfd0513ef208","12372528":"5d854f2d97b7","12378314":"5d64c6a391fe","12382313":"c25436dcdc72","12384928":"f6ebf2322c99","12391514":"ef3bb86ec4a3","12393265":"42d459cdad61","12395600":"577f2f6b3293","12395710":"99d97a62a461","12395977":"ba57ece20a74","12399497":"defd0d84abe6","12407218":"5e5d1b0875b7","12409789":"f406488eb6d3","12409790":"b91ee174bc64","12410056":"397030564138","12410138":"ac1d580394c5","12412505":"d8e404ad6f3d","12413261":"61fda3a3afcc","12414333":"11da84bb3f8c","12417129":"41d1fae096d5","12423672":"567dfc065847","12425083":"59671f131b71","12426158":"d578745c85e8","12428864":"952b7f5e171a","12429078":"3ff33ef90d7a","12430598":"11ffa93fab1a","12432879":"36f2b27c5431","12432886":"2510739ac6da","12445922":"f024111806ac","12446174":"2452200abfcf","12446175":"e0c9fdbbd488","12448917":"2830d2a9ae58","12449205":"2243f9097c84","12450134":"a155c1ba2927","12454545":"f64c9b693702","12454549":"02a3d7047976","12454555":"baa872386c53","12454557":"cfc6f2c471d4","12454559":"3047cbb26da7","12454563":"6285ada2bee1","12456742":"ee73261408bc","12458786":"55a4889c2463","12459673":"cf8d6b4ebf05","12460500":"96eb186b7d08","12462294":"74bac6b6079b","12463123":"42f23d5c4311","12463124":"44837e4aacf8","12463128":"f69f5585547e","12467229":"e9307a40f6d9","12467235":"f8110e35fb15","12467256":"b212e28bf50b","12471644":"46caea0f6403","12472434":"adbaeece4a84","12473847":"064150826b4e","12475079":"c0e0fc3a549c","12475694":"528ff7c722e2","12475734":"2030af6b355f","12476048":"6417f853a117","12477287":"d4c457d3ee22","12482109":"7478db6c929f","12482117":"a287f152db4d","12482126":"2d76a65980df","12485653":"ec3f682bba17","12486523":"3089705c5292","12487832":"2395573e50c3","12488954":"47d4a7867822","12495835":"ccdd997a4cb8","12496466":"eda803ed098a","12496476":"2ad35b4f3733","12496478":"f599caa5ad78","12496974":"099bcb2c0140","12496976":"e64592cbce35","12496977":"76bd42be6d97","12500123":"39c1238feb54","12500124":"b20caf6d2602","12500135":"cd3025409dc4","12500187":"812fb78740c0","12500651":"942d33e00efc","12500907":"bd88cdafc822","12502969":"9ca92bc55816","12503499":"fd4386a74dd3","12503510":"25c8930f8bc0","12503511":"4cda33779827","12506085":"bd416440b019","12506442":"ccb906fc3571","12506444":"cde4b1b5425e","12506451":"34546aad1d24","12506452":"126c08c7d2da","12507605":"b9a54b65d778","12507606":"38b50a293c81","12508366":"216a181589da","12514877":"7651c96fefd9","12517935":"66ba8deb1dd8","12517940":"a5462019c9fb","12518160":"308875fbcb38","12518161":"008308726dc9","12518162":"5b5eaa3d161f","12518174":"202695a47d3a","12518177":"3ac95746ee3c","12518183":"18afefa5d7fe","12518184":"59623b1379dc","12518185":"73a8e29bd980","12518490":"b4fcba6fd09f","12519298":"315f24a24dc5","12519949":"768a7923723e","12520128":"003bb9d6e1c3","12520129":"d8359172cced","12520137":"79098adb1eac","12520138":"00acfe5e283b","12520140":"14982006d240","12520141":"28a168e1f259","12520143":"f2c5ca7f408f","12520146":"a765d35cfb12","12520152":"305d09f3fc9a","12520294":"db5c59447237","12521444":"ef6eec30ee6d","12523115":"95f36be9fe99","12523116":"e63d5a6be169","12523272":"af6f1c9b50d0","12523815":"08517c33bcb1","12523816":"aa90564f2545","12523817":"070eb1265b4b","12523818":"019c55ea4c79","12523819":"174001972443","12523821":"79634b7bd373","12523822":"ed6b368d7566","12523823":"489bbaa47c95","12523824":"3c6287216d49","12523874":"f0421055e5eb","12525811":"70acf42553db","12525813":"2c8ee51606c4","12525932":"385f3f6b55c4","12527566":"eb2010fe2cea","12527929":"a832392f5f9d","12528260":"5f32a4c73f18","12529102":"a2efe930f9b8","12530343":"be8f731dc283","12530350":"a1d70506222b","12530355":"d87afc1eff83","12530871":"fbfc34d66236","12532581":"d352f3a14619","12534832":"1bcddddf0364","12535427":"faf317d57ac3","12535461":"4071b995d1c0","12535462":"ab1903ca4149","12536251":"33595f18bf90","12536909":"8cf39f690d99","12537303":"5f62bd08b274","12549729":"feb3742df0ca","12549737":"41582b9b83f2","12549742":"77a91bd7c9e4","12551772":"2bdb3ac9fe46","12552576":"6b608fe3f3f5","12552798":"8587bce91725","12552799":"03e4d55fa59f","12552803":"19a65c2dc4ac","12552998":"0bd8874b08c2","12553005":"d9377c99efe0","12553007":"be2828cbdd2b","12553014":"7ae327d6a709","12553016":"05e325192687","12553021":"e2f79dc345ea","12553033":"f16031e510b3","12553274":"c280fa835980","12553996":"a5147ca187c6","12554481":"77692ea78611","12554492":"fc3718cdcf11","12554836":"80870f042812","12554837":"6199e0c61caa","12554838":"058e543db06c","12554856":"ac6ca7a8844d","12554857":"19ce8ffa6ac8","12554863":"6ed86a004ba0","12554866":"51084426a332","12554871":"340473ff511b","12554872":"dff6a4556823","12554873":"f72c220c3a44","12554928":"e9115b7ca257","12554936":"204ff2a71e67","12554956":"a962cf20c3d4","12555821":"40f19b2c08a4","12555976":"6999725cc90b","12555989":"14cf45eb1b5e","12555998":"d2391c2a6e25","12556025":"4d7ae5aeef24","12559907":"0d18193f06ba","12560064":"00a3425d2ac9","12560072":"633feedcd1dd","12560073":"fb615c0dcd44","12560076":"28bf58740e00","12561438":"f74b1bc2895a","12562215":"b1fedce52ca9","12562330":"6e3e6e0b6ea3","12562331":"5a8ddf0a5be5","12562669":"d368cdf1f295","12562673":"426916d08320","12562674":"c1c844a10663","12562698":"fbfc571f01ea","12563158":"604bb79fc138","12563202":"9fce20b645d3","12563228":"c419491b8170","12564753":"607be1086e8a","12564754":"5eddc3f6cea6","12564755":"7e1d5a349a67","12564757":"f7a1ba4fc078","12564776":"2d46866b5a5c","12564778":"81d231f5526c","12564781":"15b92cb91ec3","12564782":"ff8ae22c5ee0","12564783":"e6ef865281d9","12564784":"e68621a64c8e","12565599":"15df8e837b08","12565652":"26fdc24d772c","12570588":"4003ee5e67c9","12570596":"736e0396f71c","12570646":"d3cbc0bd13c8","12571009":"50be2c1a010f","12571023":"c7ea53b574b0","12571041":"7837b3bf69bc","12571106":"7cbb13da3cd5","12571124":"6dd7d547d5d2","12571781":"04f25981a092","12571792":"c62fd8659d27","12575867":"6535d09c379b","12575869":"7ad21c2adb08","12575876":"b09b3a13d17e","12575877":"35bc2056da5f","12575886":"8d885304ba59","12575893":"8bcf426e7ba8","12577241":"6a6cb0821aa9","12577438":"1f7662e2782c","12577439":"eb4c22daccd6","12578201":"1d470f0fd3ad","12578457":"c160ee259946","12578777":"75b49dd50a95","12579076":"98263030b648","12579364":"316b283f358a","12579376":"121e83fa5ead","12579385":"7b1b9d592338","12581027":"b8be7ae3f367","12582381":"b03289cd3af1","12582778":"00cdba3eb991","12582799":"26c6e32442c0","12583264":"6140d861a6b0","12583280":"bf7a7a0be513","12583281":"d217a947c787","12583290":"9da4daec1c31","12583380":"20af9459b669","12583381":"7c3f6460b93e","12583441":"cfbb1d8073cd","12583461":"952361d824fa","12583471":"8baff34c3840","12583624":"f4d69727d481","12584947":"3f0f8f6e7c7e","12584949":"81b6d5160d7b","12584951":"552081bf0412","12584952":"c936a0aae928","12584964":"8f497871c2c9","12584969":"3fb9c7735895","12584976":"b7c0187f2db0","12584981":"39c1c25adafb","12584982":"554093f03503","12584998":"c7e4e490ecb7","12585028":"b43ec36b622e","12585039":"0c6c308c7dbc","12585523":"f601f860ed08","12591106":"7cf31f88b5c4","12591118":"0c0470899de7","12591127":"fc4363c6386e","12591280":"80a48ee35bfb","12591973":"7aa50ad99d65","12591978":"983f7f7ee66d","12591983":"94c52ec73227","12591984":"46b11ad2e2d6","12592001":"e910a5f767be","12592853":"b1be186af048","12593481":"ac4904d86b74","12593549":"514c12f6c094","12593566":"af04b7876fb7","12593568":"77d06c855210","12593574":"137f678e44e6","12593580":"eedee0e13c31","12593953":"ee37df3418ec","12594962":"a522624bd470","12595910":"b9ca1aee482c","12595988":"70a4ab84fcc5","12595997":"36399b7a0671","12595998":"03727b0642eb","12596010":"26d46624e255","12596286":"0bfddc928850","12596289":"c46633a7ee1c","12596769":"5c870961c665","12596935":"9739710854a3","12597041":"4769d72372bd","12597065":"074c3a0b839e","12598287":"2999f2eaa85f","12598326":"2b79cb300677","12599574":"760c618e1d38","12601022":"405b191c0411","12602374":"ed2d290e50c6","12602447":"ee37df3418ec","12602454":"ee37df3418ec","12602707":"339f00231974","12602709":"448579f8027e","12602710":"7698b7d0fcdb","12602904":"0790d36d2099","12604523":"9b6917113cff","12604524":"406c4b240112","12604759":"60d85ec208c5","12604769":"312d6f1ac715","12604809":"9efcf1c068fc","12604811":"be2828cbdd2b","12604832":"ee37df3418ec","12604984":"e6acc13bc0e3","12605014":"4d32b7bb986f","12605174":"a0f5a8ed0aab","12605431":"73251267765f","12605897":"ab19853cfa70","12606021":"d435815595a2","12606325":"9632b550a378","12606847":"aa14972de69f","12606881":"10aa89e41fec","12606922":"f62041ce801e","12607285":"cfb6f2ed78b2","12607303":"9981874a6021","12608189":"26ad7ece4680","12608447":"eba988bce533","12608925":"50c1112978ff","12608980":"4b74eada0b92","12608990":"05a2f85ef0d2","12613295":"4db65339324f","12613297":"dfbd600ed022","12613298":"1518e8281a21","12613299":"bacf92053961","12613301":"c84c2636d3a3","12613304":"32347016b95c","12613330":"314efacf63dd","12613331":"3f28b4c62a88","12613332":"a63d8cbf1a0f","12613333":"cf9e9ccdc702","12613334":"ae8b24be067f","12613336":"651eb6dbda61","12613337":"6b2df0adcf6a","12613338":"e7362b71eb8b","12614151":"d352aab39605","12614874":"4fd6d10bb48f","12614875":"62c03adb8257","12615233":"7590e8313e45","12615246":"64ee8df7af70","12615250":"70c0cc974541","12616614":"0e6db6216856","12616699":"7079fe36d443","12616730":"38bc47179dd9","12618597":"2ee79a4c4d90","12618657":"a85f9586f7ca","12618967":"f06c0118a681","12618968":"f53437b620d6","12618998":"b5fc17833fc7","12619010":"cfd032baa7f7","12619235":"76a47434b319","12619236":"5b9bc9dd520b","12619237":"406d9f0c9d75","12619671":"b6149b07ee95","12619672":"17a638590db9","12623248":"81ed39392ce7","12623632":"2e4db9bbe333","12624243":"f8f9456decee","12624258":"518708e57da2","12624262":"70b1fcbb629e","12624731":"6218bdfc86ba","12624899":"24a8289c0750","12624951":"0becd197591a","12625238":"485365df0166","12625250":"6ea27de94f01","12625261":"4064c50c19c9","12625262":"d8e74efa652b","12626839":"3f6e0e27fa3b","12626856":"7fb3dc708737","12627097":"dadf09eafcff","12627104":"649ae7baf9ef","12627105":"89b72369a573","12627923":"07f7be225b5f","12628098":"acbefe629135","12628251":"fa69558a973f","12628945":"69f99c650024","12629555":"f000318ed3f6","12629564":"05e023cf9ec8","12629725":"a52cce1b69e3","12630019":"f5030e17f9d7","12656223":"c846e3741999","12656224":"0bb31ae6e1e3","12661487":"0bb31ae6e1e3","12675258":"d25a62fb0370","12854949":"d2d91e7e61d0","12855342":"a915c3c844dd","12855593":"37a1bb38cd23","12855597":"b11239ecd08e","12855742":"2cb4d6f9b249","12855747":"bb3032a243a5","12864832":"7142255f5f76","12920108":"ef96e5537939","12920250":"037bcc552211","12921042":"5e216d8bdcd2","12923377":"e3cd24de8b83","13101085":"605201338a3d","13101112":"42dd904c2280","13116849":"3c51bf771ec5","13121243":"9bf4405475a1","13121375":"df1cb3098f9c","13279899":"5edfaf1e5aee","13280135":"0a2c62e7604a","13411423":"32d409b8297a","13463319":"8ed77f20034c","13543342":"dee7ea2f7671","13579930":"c06d742b041d","13588013":"4833e1091397","13588015":"04e1c9a58b24","13588017":"04e1c9a58b24","13588018":"0ae2a7485c1f","13589903":"580e588c643e","13590175":"87685be2524a","13590185":"99b5f906620e","13596773":"7c799e4079c4","13610467":"ef22457e5446","13610615":"cb2dd236c7a3","13610685":"bc9d256748e6","13610735":"76bab81b4573","13610927":"f714887d797a","13612262":"f510c843a5b0","13613494":"016b43bb3211","13613625":"550d44e5a50b","13613843":"9d1ca872060b","13613861":"237917cc815c","13613865":"8850cf92afed","13622773":"03f2501b023b","13756986":"e27d717d6ac5","13914078":"afbb5fccc9da","14013040":"e8e416ac122b","14157699":"991d27cadb63","14175325":"8d4bc0d272dd","14205070":"86e9dbb2e847","14350149":"a832392f5f9d","14369784":"bc4f3a03c2e6","14369795":"1cbb16eae455","14502661":"6dd24d1d9fac","14502662":"1cc2457c0c16","14502663":"4783f01c10fb","14503685":"7a4a11699475","14508840":"2edf04197edd","1666686":"86e9dbb2e847","6220016":"9632bc49b3ec","6220216":"e60d56d786d4","6220416":"26cf00412dfd","6220516":"45e62d5e569d","6220716":"d3c6ae6e64e7","6220916":"2e1c9b536e07","6221016":"8a9082f179bf","6221216":"4c2cf97ca5f3","6222916":"3c75ec835a18","6223116":"6950940be787","6223516":"05fd03adf6f0","6230716":"999df74b7686","6233116":"1da74866933e","6621016":"00dee7b659f5","6621216":"b25c4755b0b3","6621316":"97be64d90c23","6621416":"eeaac49114d7","9123275":"4a6e08ae83a9","NEW-6294017118450":"b50041311d30","NEW-6294017134931":"f0ab329096e5","NEW-6294017147467":"eeabbafcb9db","NEW-6294017147498":"38cbb0f1d48e","NEW-7613036601344":"664dacaf1939","NEW-8445290994486":"8e228911f4bd"};
var PH={};
const phTag=sku=>{ const u=PH[String(sku)]||(IMGM[String(sku)]?'/img/'+IMGM[String(sku)]+'.webp':''); return u?`<img class="phimg" loading="lazy" fetchpriority="low" referrerpolicy="no-referrer" alt="" src="${esc(u)}" onerror="this.remove()">`:''; };
async function loadPhotos(){ try{ const m=await run('getPhotos'); if(m&&typeof m==='object') PH=m; }catch(_){} }
const TIERS=[['t30','حتى 30 يوم','حرج أو منتهي','r',expiryAlert30],['t60','31 – 60 يوم','تابع بسرعة','o',d=>expiryBand(d)==='60'],['t90','61 – 90 يوم','للعلم','g',d=>expiryBand(d)==='90']];
let TSRC=[];
const tierRows=(src,fn)=>src.filter(e=>!e._pending&&(+e.cs||0)+(+e.ou||0)+(+e.pc||0)>0&&fn(expiryDisplayDays(e.expiry))).sort((a,b)=>String(a.expiry).localeCompare(String(b.expiry)));
const tilesHtml=src=>`<div class="tiers">${TIERS.map(([k,t,sub,c,fn])=>`<button class="tier ${c}" data-k="${k}"><b>${tierRows(src,fn).length}</b><span class="tt">${t}</span><span class="ts">${sub}</span></button>`).join('')}</div>`;
const TYPES=[["طعام الحيوانات الأليفة",/FELIX|FLX ?AG|FNCY ?FS|FANCY ?F|FRISKIES|GOURMET|CAT CHOW|DOG CHOW|PURINA|ALPO|PEDIGREE|PRO ?PLAN|BENEFUL|DENTALIFE|ONE (ADULT|INDOOR|SENSITIVE|STERIL|URINARY|KITTEN|HLY|HEALTHY)|KITTEN|فيليكس|فانسي|فريسكيز|قطط|قطة|كلاب|كلب|بيورينا/i],["تغذية علاجية وبروتين",/PEPTAMEN|RESOURCE|RESO |ISOSOURCE|OPTIFAST|NOVASOURCE|BENEPROTEIN|ALTHERA|ASCENDA|VITAL ?PROT|VITLPRT|COLLAGEN|NUTREN|MODULEN|ALFAMINO|ALFARE|BOOST|GLUCERNA|RESOFRUIT|DIABETIC/i],["حليب أطفال وحليب بودرة",/NAN(?![A-Z])|S-?26|LACTOGEN|NESTOGEN|PELARGON|GUIGOZ|NIDO|BEBA|(^|[^A-Z])GOLD [1-4]|^- ?26|جولد|حليب أطفال/i],["أغذية الأطفال",/CERELAC|CERL|CERE ?LAC|GERBER|GRBR|سيريلاك|جربر/i],["قهوة ومشروبات ساخنة",/NESCAFE|NESC |NESC[A-Z]|NDG|NESPRESSO|SBUX|STARBUCKS|COFFEE|CMATE|MILO|NESTEA|CAPS|نسكافيه|ستاربكس|قهوة|كابتشينو|ميلو|كوفي|NESCAF|DOLCE|ESPR|BLUE BOTTLE/i],["حبوب الإفطار",/CEREAL|CORNFLAKES|CORN FLAKES|[ _]CER|GRANOLA|TRIX|CHEERIOS|CINI-?MINIS|FITNESS|FIT |FIBRE|SHREDDED|CLUSTERS|COCO POPS|HONEY STARS|MUESLI|OATS|حبوب|جرانولا/i],["شوكولاتة وحلويات",/KIT ?KAT|LION|AERO|SMARTIES|QUALITY STREET|TOBLERONE|MUNCH|TOLA|TOFFO|MINIS|CHOCO|NESQUIK|MAXIBON|WAFER|MILKYBAR|MACKINTOSH|CRUNCH|BUENO|ROLO|AFTER EIGHT|MINIATURES|MINI MIX|MINIMIX|POLO|BARS?\b|كيت كات|شوكولاتة|MINTS?\b|JELLY|CANDY|GUM/i],["حليب مكثف وقشطة",/SCM|SWT COND|SWEETENED|CONDENSED|DULCE|MILK CREAM|CREAM CAN|NESTLE MILK|EVAPORATED|CREAMER|CREEM|قشطة|حليب مركز|مكثف|MILKMAID/i],["ماجي وأطعمة الطبخ",/MAGGI|CHEF|BOUILLON|STOCK|NOODLE|SOUP|SAUCE|KETCHUP|KET |TOMKET|LIBBY|PASTA|SOLIS|COOKING|ماجي|مرق|شوربة|صلصة|معكرونة|كاتشب/i]];
const typeOf=e=>{ const s=String(e.desc||'')+' '+String(ARN.get(String(e.sku))||e.ar||''); for(const [l,rx] of TYPES) if(rx.test(s)) return l; return 'أخرى'; };
function openTier(k){
  const T=TIERS.find(x=>x[0]===k); const all=tierRows(TSRC,T[4]);
  const catOf=typeOf;
  const cc={}; all.forEach(e=>{const t=catOf(e); cc[t]=(cc[t]||0)+1;}); const cats=Object.keys(cc).sort((a,b)=>(a==='أخرى')-(b==='أخرى')||cc[b]-cc[a]);
  const ov=document.createElement('div'); ov.className='rsn-ov'; let CF='';
  const dl=e=>{const d=expiryDisplayDays(e.expiry); return d<0?`منتهي منذ ${-d} يوم`:d===0?'ينتهي اليوم':`باقي ${d} يوم`;};
  const draw=()=>{ const rows=all.filter(e=>!CF||catOf(e)===CF);
    ov.innerHTML=`<div class="rsn tsheet"><h3>${T[1]} — ${T[2]} <span class="hint">(${rows.length}${CF?' من '+all.length:''})</span></h3>${cats.length>1?`<select class="tcat"><option value="">🏷️ كل الأنواع (${cats.length})</option>${cats.map(c=>`<option value="${esc(c)}"${c===CF?' selected':''}>${esc(c)} (${all.filter(e=>catOf(e)===c).length})</option>`).join('')}</select>`:''}<div class="tlist">${rows.length?rows.slice(0,300).map(e=>`<div class="tr"><div class="tn">${itn(e.desc,e.sku)}</div><div class="tm"><span class="mk">${esc(e.market||'')}</span><span class="ex ${T[3]}">${esc(String(e.expiry||''))} · ${dl(e)}</span></div></div>`).join(''):'<div class="empty">لا توجد أصناف في هذه الفترة 👌</div>'}</div><div class="act"><button class="no" data-a="no">إغلاق</button></div></div>`;
    ov.querySelector('[data-a=no]').onclick=()=>ov.remove();
    const sel=ov.querySelector('.tcat'); if(sel) sel.onchange=()=>{ CF=sel.value; draw(); };
  };
  document.body.appendChild(ov); draw(); ov.addEventListener('click',e=>{ if(e.target===ov) ov.remove(); });
}
function bindTiles(box){ box.querySelectorAll('.tier').forEach(b=>b.onclick=()=>openTier(b.dataset.k)); }
const BANDS=[['b30','أقل من 30'],['b60','30 – 60'],['b90','60 – 90'],['b120','90 – 120']];
const wkHtml=rows=>{ if(!rows||!rows.length) return ''; const s=k=>rows.reduce((a,r)=>a+(+r[k]||0),0); const mx=Math.max(1,...BANDS.map(([k])=>s(k)));
  const over=BANDS.map(([k,t],i)=>`<div class="row"><div class="lb">${t}</div><div class="bar"><i class="bc${i}" style="width:${Math.round(s(k)/mx*100)}%"></i></div><div class="n">${s(k)}</div></div>`).join('');
  const city=rows.map(r=>{ const t=BANDS.reduce((a,[k])=>a+(+r[k]||0),0)||1; return `<div class="row"><div class="lb">${esc(r.city)}</div><div class="bar">${BANDS.map(([k],i)=>+r[k]?`<i class="bc${i}" style="width:${(+r[k])/t*100}%">${+r[k]}</i>`:'').join('')}</div></div>`; }).join('');
  return `<div class="wkb"><h4>إجمالي الأصناف حسب الفترة</h4>${over}<h4>حسب المدينة</h4>${city}<div class="lg">${BANDS.map(([k,t],i)=>`<span style="color:${['#B8322E','#E08A1E','#C9B037','#4F79C4'][i]}"><em style="color:#445;font-style:normal">${t}</em></span>`).join('')}</div></div>`; };
const PUSH_PUB='BBsI__NOQecqiVZHJW8MRIv-OyF7Oanju6NMg6vG7EL4txDOuNDdoX27tKq7w-9D8TkS09EQqQFdkmNxJWniNlE';
const pushOk=()=>('serviceWorker' in navigator)&&('PushManager' in window)&&('Notification' in window);
const pushU8=b=>{ const p='='.repeat((4-b.length%4)%4), r=atob((b+p).replace(/-/g,'+').replace(/_/g,'/')); return Uint8Array.from([...r].map(c=>c.charCodeAt(0))); };
function pushCardHtml(){
  const ios=/iphone|ipad|ipod/i.test(navigator.userAgent), std=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone;
  if(!pushOk()) return ios&&!std?'<div class="pushc"><b>🔔 تنبيه الصباح</b><div class="hint">لتفعيله على الآيفون: افتح الموقع في سفاري ← زر المشاركة ← «إضافة إلى الشاشة الرئيسية»، ثم افتح التطبيق من الأيقونة.</div></div>':'';
  return '<div class="pushc"><b>🔔 تنبيه الصباح</b><div class="hint">إشعار يومي الساعة 7 صباحاً بعدد الأصناف المنتهية أو القريبة (أقل من 30 يوم).</div><button class="btn" data-a="push">تفعيل التنبيه</button></div>';
}
const BELL_='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 3a6 6 0 0 0-6 6v3.5L4.5 16h15L18 12.5V9a6 6 0 0 0-6-6zm-2 15a2 2 0 0 0 4 0z" fill="#C9D4F2"/></svg>', BELLOFF_='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 3a6 6 0 0 0-6 6v3.5L4.5 16h15L18 12.5V9a6 6 0 0 0-6-6zm-2 15a2 2 0 0 0 4 0z" fill="none" stroke="#C9D4F2" stroke-width="1.6"/><path d="M4 4l16 16" stroke="#C9D4F2" stroke-width="1.8" stroke-linecap="round"/></svg>';
function syncHdr(){ const L=LS.get('empOk',null), on=!!(L&&L.emp)&&!SUP&&!window.SUPMODE; $('empOut').classList.toggle('hidden',!on); $('hdrBell').classList.toggle('hidden',!on||(!pushOk()&&!/iphone|ipad|ipod/i.test(navigator.userAgent))); if(on) bellPaint(); }
let yxBellReg=null,yxBellBusy=false,yxBellError=false,yxBellEpoch=0;
const bellKey='yx.push.owner.v1';
const bellActor=()=>{if(typeof VA==='function'&&VA())return '';if(SUP)return SUP.region==='all'?'admin':SUP.name?'s:'+SUP.name:'';const x=LS.get('empOk',null);return x?.emp?'p:'+String(x.emp):'';};
function bellLocal(){try{return JSON.parse(localStorage.getItem(bellKey)||'null')||null;}catch(_){return null;}}
function bellKeep(v){try{if(v)localStorage.setItem(bellKey,JSON.stringify(v));else localStorage.removeItem(bellKey);}catch(_){}}
function bellLabel(key){const en=document.documentElement.lang==='en';return (en?{active:'Enabled for this account',disabled:'Notifications off',off:'Enable notifications',blocked:'Blocked in device settings',down:'Could not check notifications',link:'Link notifications to this account',unsupported:'Push is not supported here',home:'Open from the Home Screen icon',busy:'Checking notifications…'}:{active:'مفعّلة لهذا الحساب',disabled:'غير مفعّلة',off:'تفعيل التنبيهات',blocked:'التنبيهات محظورة من إعدادات الجهاز',down:'ما قدرنا نتحقق من التنبيهات',link:'اربط التنبيهات بهذا الحساب',unsupported:'التنبيهات غير مدعومة هنا',home:'افتح التطبيق من أيقونة الشاشة الرئيسية',busy:'جارِ التحقق من التنبيهات…'})[key];}
function bellState(key){const b=$('hdrBell');if(!b)return;const label=bellLabel(key==='off'?'disabled':key);b.dataset.yxPush=key;b.classList.toggle('on',key==='active');b.innerHTML=key==='active'?BELL_:BELLOFF_;b.title=label;b.setAttribute('aria-label',label);document.querySelectorAll('[data-yx-push-status]').forEach(x=>x.textContent=label);document.querySelectorAll('[data-yx-enable-push]').forEach(x=>{x.textContent=key==='active'?(document.documentElement.lang==='en'?'Turn off on this device':'أوقفها على هذا الجهاز'):bellLabel(key);x.disabled=yxBellBusy||['blocked','unsupported','home','busy'].includes(key);});}
const bellIsHome=()=>/iphone|ipad|ipod/i.test(navigator.userAgent)&&!(window.matchMedia?.('(display-mode: standalone)').matches||navigator.standalone);
function bellRegistration(){if(!yxBellReg){yxBellReg=navigator.serviceWorker.register('/sw.js').then(()=>Promise.race([navigator.serviceWorker.ready,new Promise((_,no)=>setTimeout(()=>no(Error('worker not ready')),8000))])).catch(e=>{yxBellReg=null;throw e;});}return yxBellReg;}
async function bellPaint(){
 const face=bellActor(),epoch=yxBellEpoch;
 if(!face)return;
 if(!pushOk()){bellState(bellIsHome()?'home':'unsupported');return;}
 if(Notification.permission==='denied'){bellState('blocked');return;}
 if(yxBellBusy)return;
 try{const r=await bellRegistration(),s=await r.pushManager.getSubscription();if(epoch!==yxBellEpoch||face!==bellActor()||yxBellBusy)return;const cache=bellLocal();bellState(yxBellError?'down':!s?'off':cache?.actor===face&&cache?.endpoint===s.endpoint?'active':'link');}catch(_){if(epoch===yxBellEpoch&&face===bellActor())bellState('down');}
}
async function bellToggle(){
 const face=bellActor(),epoch=yxBellEpoch;if(!face||yxBellBusy)return;
 if(!pushOk()){const x=bellIsHome()?'home':'unsupported';bellState(x);toast(bellLabel(x));return;}
 if(Notification.permission==='denied'){bellState('blocked');toast(bellLabel('blocked'));return;}
 yxBellBusy=true;yxBellError=false;bellState('busy');const b=$('hdrBell');b.disabled=true;
 const live=()=>epoch===yxBellEpoch&&face===bellActor();
 try{const r=await bellRegistration();let s=await r.pushManager.getSubscription();const cache=bellLocal();if(!live())return;
  if(s&&cache?.actor===face&&cache?.endpoint===s.endpoint){const gone=await run('pushOff',s.endpoint);if(gone!==true)throw Error('unlink not confirmed'); await s.unsubscribe();if(!live())return;bellKeep(null);toast(document.documentElement.lang==='en'?'Notifications turned off':'تم إيقاف التنبيهات');}
  else{const p=Notification.permission==='granted'?'granted':await Notification.requestPermission();if(!live())return;if(p!=='granted'){toast(bellLabel(p==='denied'?'blocked':'off'));return;}
   s=s||await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:pushU8(PUSH_PUB)});if(!live())return;
   const linked=await run('pushSave',s.toJSON());if(!live())return;if(linked!==true)throw Error('link not confirmed');bellKeep({actor:face,endpoint:s.endpoint});toast(bellLabel('active'));}
 }catch(_){if(live()){yxBellError=true;toast(bellLabel('down'));}}
 finally{yxBellBusy=false;b.disabled=false;if(live())void bellPaint();}
}
async function bellSignOut(){yxBellEpoch++;yxBellError=false;bellKeep(null);if(!pushOk())return;
 try{const r=await navigator.serviceWorker.getRegistration('/'),s=r&&await r.pushManager.getSubscription();if(!s)return;await Promise.race([Promise.allSettled([run('pushOff',s.endpoint),s.unsubscribe()]),new Promise(r=>setTimeout(r,700))]);}catch(_){}
}
$('hdrBell').addEventListener('click',bellToggle);
function bindPush(box){const b=box.querySelector('[data-a=push],[data-yx-enable-push]');if(b){b.onclick=bellToggle;void bellPaint();}}
new MutationObserver(()=>void bellPaint()).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});

$('empOut').addEventListener('click',()=>{ if(confirm('تسجيل الخروج من حسابك؟')) $('logoutBtn').click(); });
let yxVisitMineFilter=null;
const yxVisitEnglish=()=>document.documentElement.lang==='en';
const yxVisitEnglishTiers=[['Up to 30 days','Critical or expired'],['31 – 60 days','Check soon'],['61 – 90 days','For reference']];
function visitCountLabel(count){count.setAttribute('aria-label',(yxVisitEnglish()?'Entry count: ':'عدد الإدخالات: ')+count.textContent);}
let yxEA60={key:'',sig:'',state:'idle',n:0,request:0};
let yxEA60Scope=null;
const yxA60Text=(a,b)=>yxVisitEnglish()?b:a;
const yxA60Title=()=>yxA60Text('أصناف تنتهي خلال ٦٠ يوم','Items expiring within 60 days');
function yxA60Key(){const v=visit(),who=yxVisitOwner();return who&&v?JSON.stringify([yxVisitKey(v),who,yxDGDay(Date.now())]):'';}
function yxA60Now(){const s=yxEA60Scope;return s&&s.key===yxA60Key()&&s.coverage===covVisit()?s:null;}
async function yxA60Matches(s,scopeRole,mid){
 if(!navigator.onLine||s!==yxA60Now())throw Error('scope');
 const p=await run('yxMarketExpiryAlert60Matches',s.market);
 if(s!==yxA60Now()||!navigator.onLine||p?.market!==s.market||p.day!==yxDGDay(Date.now())||p.role!==scopeRole||typeof p.mid!=='string'||!p.mid||(mid&&p.mid!==mid)||!Number.isSafeInteger(p.count)||p.count<0||!Array.isArray(p.ids)||p.ids.length>10000||p.count>p.ids.length||!p.ids.every(x=>typeof x==='string'&&/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(x))||new Set(p.ids).size!==p.ids.length)throw Error('matching stock');
 return p.ids;
}
function yxA60Clear(){yxEA60Scope=null;$('yxMineNew').removeAttribute('data-expiry-alert');$('yxMine60Scope').hidden=true;$('cv60Scope').hidden=true;}
function yxA60Focus(id){const x=$(id);x.focus({preventScroll:true});x.scrollIntoView({block:'start'});}
function yxA60Open(){
 const v=visit(),key=yxA60Key();if(!v||!key||!navigator.onLine||curTab!=='entry'||yxEA60.key!==key||yxEA60.state!=='ready'||!yxEA60.n)return;
 const s={key,market:v.market,coverage:covVisit()};yxEA60Scope=s;yxVisitMineFilter=null;
 if(s.coverage){$('cvSearch').value='';void cvLoad();yxA60Focus('cv60Heading');}
 else{showTab('mine');yxA60Focus('yxMine60Heading');}
}
$('yxDayAlertOpen').onclick=yxA60Open;
$('yxMine60Exit').onclick=()=>{yxA60Clear();showTab('entry');$('yxDayAlertOpen').focus({preventScroll:true});$('dayAlert').scrollIntoView({block:'nearest'});};
$('cv60Exit').onclick=()=>{yxA60Clear();void cvLoad();$('yxDayAlertOpen').focus({preventScroll:true});$('dayAlert').scrollIntoView({block:'nearest'});};

function yxEA60Text(box,n){
 const en=yxVisitEnglish(),fmt=new Intl.NumberFormat(en?'en-GB':'ar-SA-u-nu-arab');const count=fmt.format(n),days=fmt.format(60);
 const msg=en?`${count} ${n===1?'item expires':'items expire'} within ${days} days`:
 n===1?`صنف ينتهي خلال ${days} يوم`:n===2?`صنفان ينتهيان خلال ${days} يوم`:
 n<=10?`${count} أصناف تنتهي خلال ${days} يوم`:`${count} صنفًا تنتهي خلال ${days} يوم`;
 if(box.textContent!==msg)box.textContent=msg;
}
function showDayAlert(all,force=false){
 const box=$('dayAlert'),text=$('yxDayAlertText'),button=$('yxDayAlertOpen'),v=visit(),owner=yxVisitOwner(),localDay=yxDGDay(Date.now());
 $('yxDayAlertOpenLabel').textContent=yxA60Text('عرض','View');button.setAttribute('aria-label',yxA60Text('عرض أصناف التنبيه لهذا السوق','View alert items for this store'));
 const clear=()=>{box.classList.add('hidden');if(text.textContent)text.textContent='';};
 if(!v||!owner||!navigator.onLine){if(yxEA60.key)yxEA60={key:'',sig:'',state:'idle',n:0,request:yxEA60.request+1};clear();return;}
 const key=JSON.stringify([yxVisitKey(v),owner,localDay]);
 const sig=JSON.stringify(Array.isArray(all)?all.map(e=>[e.id,e.sku,e.expiry,e.cs,e.ou,e.pc]):[]);
 const draw=s=>{if(s.state!=='ready'||!s.n){clear();return;}yxEA60Text(text,s.n);box.classList.remove('hidden');};
 if(!force&&yxEA60.key===key&&yxEA60.sig===sig){draw(yxEA60);return;}
 const seq=yxEA60.request+1;
 yxEA60={key,sig,state:'loading',n:0,request:seq};clear();
 const current=()=>yxEA60.request===seq&&navigator.onLine&&yxVisitOwner()===owner&&JSON.stringify([yxVisitKey(visit()),owner,yxDGDay(Date.now())])===key;
 void run('yxMarketExpiryAlert60',v.market).then(r=>{
  if(!current())return;
  if(r?.market!==v.market||r.day!==localDay||!Number.isSafeInteger(r.count)||r.count<0)throw Error('invalid market expiry count');
  yxEA60.state='ready';yxEA60.n=r.count;draw(yxEA60);
 }).catch(()=>{if(current()){yxEA60.state='error';clear();}});
}
window.addEventListener('online',()=>showDayAlert(visitEntries().filter(e=>!e._pending),true));
window.addEventListener('offline',()=>showDayAlert([]));
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&yxVisitOwner())showDayAlert(visitEntries().filter(e=>!e._pending),true);});
function yxRenderVisitMineScope(){
  const v=visit(), f=yxVisitMineFilter, en=yxVisitEnglish(), i=TIERS.findIndex(x=>x[0]===f?.k);
  const active=!!(v&&yxVisitOwner()&&f&&f.scope===yxVisitKey(v)&&i>=0);
  $('v-mine').toggleAttribute('data-visit-filter',active);
  $('yxMineExpiryScope').classList.toggle('hidden',!active);
  if(!active){yxVisitMineFilter=null;return false;}
  const rows=tierRows(visitEntries(),TIERS[i][4]);
  $('yxMineExpiryTitle').textContent=en?yxVisitEnglishTiers[i][0]:TIERS[i][1];
  $('yxMineExpiryTitle').tabIndex=-1;
  const meta=$('yxMineExpiryMeta'),market=document.createElement('bdi');market.textContent=v.market;
  meta.replaceChildren(market,document.createTextNode(en?' · Today\'s entries':' · إدخالات اليوم'));
  $('yxMineExpiryClear').textContent=en?'Clear filter':'إزالة الفلتر';
  $('mineCount').textContent=`(${rows.length})`;
  $('mineWarn').className='hidden';
  yxDrawPersonalEntries(rows,en?'No entries in this expiry range for this market today.':'ما فيه إدخالات في هذه الفترة لهذا السوق اليوم.');
  return true;
}
$('yxMineExpiryClear').addEventListener('click',()=>{yxVisitMineFilter=null;renderMine();void yxMineOpen(true);});
new MutationObserver(()=>{if(!$('v-entry').classList.contains('hidden'))renderVisitList();else if(yxVisitMineFilter&&!$('v-mine').classList.contains('hidden'))renderMine();}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
function yxFinishAsk(market){
  if(document.querySelector('.yxvf-dialog'))return Promise.resolve(false);
  const en=yxVisitEnglish();
  const d=document.createElement('dialog');d.className='yxvf-dialog';d.dir=en?'ltr':'rtl';d.translate=false;d.setAttribute('aria-labelledby','yxFinishTitle');d.setAttribute('aria-describedby','yxFinishText');
  d.innerHTML='<form method="dialog"><h3 id="yxFinishTitle"></h3><bdi translate="no"></bdi><p id="yxFinishText"></p><div class="yxvf-actions"><button class="btn sec" type="submit" value="cancel" autofocus></button><button class="btn" type="submit" value="confirm"></button></div></form>';
  d.querySelector('h3').textContent=en?'Finish this visit?':'تأكيد إنهاء الزيارة';
  d.querySelector('bdi').textContent=market;
  d.querySelector('p').textContent=en?'You’ll return to market selection.':'بعد الإنهاء ترجع لاختيار السوق.';
  d.querySelector('[value=cancel]').textContent=en?'Cancel':'إلغاء';
  d.querySelector('[value=confirm]').textContent=en?'Finish visit':'إنهاء الزيارة';
  return new Promise(resolve=>{d.addEventListener('close',()=>{const ok=d.returnValue==='confirm';d.remove();resolve(ok);},{once:true});document.body.append(d);d.showModal();});
}

const todayRows=()=>(mine||[]).filter(e=>isToday(e.createdAt)&&!e._bad&&!e._pending);
function openToday(){
  const all=todayRows().slice().sort((a,b)=>String(b.createdAt).localeCompare(String(a.createdAt)));
  const v=visit(); const mks=[...new Set(all.map(e=>String(e.market||'').trim()).filter(Boolean))];
  let MF2=(v&&mks.includes(v.market))?v.market:'';
  const ov=document.createElement('div'); ov.className='rsn-ov';
  const dl=e=>{const d=daysLeft(e.expiry); return d===null?'':d<0?`منتهي منذ ${-d} يوم`:d===0?'ينتهي اليوم':`باقي ${d} يوم`;};
  const draw=()=>{ const rows=all.filter(e=>!MF2||String(e.market||'').trim()===MF2);
    ov.innerHTML=`<div class="rsn tsheet"><h3>أصناف اليوم <span class="hint">(${rows.length}${MF2?' من '+all.length:''})</span></h3>${mks.length>1?`<select class="tcat"><option value="">🏪 كل الأسواق (${mks.length})</option>${mks.map(m=>`<option value="${esc(m)}"${m===MF2?' selected':''}>${esc(m)}</option>`).join('')}</select>`:''}<div class="tlist">${rows.length?rows.slice(0,300).map(e=>`<div class="tr"><div class="tn">${itn(e.desc,e.sku)}</div><div class="tm"><span class="mk">${esc(e.market||'')}</span><span class="ex">${esc(String(e.expiry||''))} · ${dl(e)}</span></div><div class="tm"><span class="mk">كرتون ${e.cs||0} · أوتر ${e.ou||0} · حبة ${e.pc||0}</span><span class="mk">${fmtDT(e.createdAt)}</span></div></div>`).join(''):'<div class="empty">ما دخلت أي صنف اليوم بعد.</div>'}</div><div class="act"><button class="no" data-a="no">إغلاق</button></div></div>`;
    ov.querySelector('[data-a=no]').onclick=()=>ov.remove();
    const sel=ov.querySelector('.tcat'); if(sel) sel.onchange=()=>{ MF2=sel.value; draw(); };
  };
  document.body.appendChild(ov); draw(); ov.addEventListener('click',e=>{ if(e.target===ov) ov.remove(); });
}
async function loadWeekly(){
  const c=$('wkCard'); if(!c||!SUP) return; c.classList.remove('hidden'); $('wkBody').innerHTML='<div class="empty">جارِ التحميل…</div>';
  try{ TSRC=await run('getSupEntries',PIN,SUP.code)||[]; let W=[]; try{ W=await run('weekly',PIN,SUP.code); }catch(e){} $('wkBody').innerHTML=tilesHtml(TSRC)+wkHtml(W)+pushCardHtml(); bindTiles($('wkBody')); bindPush($('wkBody')); }catch(e){ $('wkBody').innerHTML='<div class="empty">تعذّر التحميل</div>'; }
}
const RSN_OPTS=[['damaged','تالف'],['returned','مرتجع'],['expired','منتهي'],['other','أخرى']];
const rsnHtml=(title,opts)=>`<div class="rsn"><h3>${title}</h3><div class="sub">اختر السبب</div><div class="opts">${opts.map(([k,t])=>`<button data-k="${k}">${t}</button>`).join('')}</div><input id="rsnNote" class="hidden" placeholder="اكتب السبب (اختياري)" maxlength="150"><div class="act"><button class="ok" data-a="ok" disabled>تأكيد</button><button class="no" data-a="no">إلغاء</button></div></div>`;
function askReason(title){ return new Promise(res=>{
  const ov=document.createElement('div'); ov.className='rsn-ov'; ov.innerHTML=rsnHtml(title||'سبب الحذف',RSN_OPTS); document.body.appendChild(ov);
  let k=''; const ok=ov.querySelector('[data-a=ok]'), note=ov.querySelector('#rsnNote');
  const done=v=>{ ov.remove(); res(v); };
  ov.querySelectorAll('.opts button').forEach(b=>b.onclick=()=>{ k=b.dataset.k; ov.querySelectorAll('.opts button').forEach(x=>x.classList.toggle('on',x===b)); ok.disabled=false; note.classList.toggle('hidden',k!=='other'); });
  ok.onclick=()=>done({reason:k,note:note.value.trim()});
  ov.querySelector('[data-a=no]').onclick=()=>done(null);
  ov.addEventListener('click',e=>{ if(e.target===ov) done(null); });
}); }
$('phSave')&&$('phSave').addEventListener('click',async()=>{
  const sku=$('phSku').value.trim(), url=$('phUrl').value.trim(); if(!sku){ toast('اكتب SKU الصنف'); return; }
  const b=$('phSave'); b.disabled=true;
  try{ const ok=await run('setPhoto',PIN,SUP.code,sku,url); if(!ok) toast('ما فيه صنف بهذا SKU'); else { await loadPhotos(); toast(url?'تم حفظ رابط الصورة ✓':'تم حذف الرابط ✓'); } }
  catch(e){ toast(String(e&&e.message||e).replace(/^Error:\s*/,'').slice(0,70)); }
  finally{ b.disabled=false; }
});

const ARN=new Map(); const itn=(desc,sku,includePhoto=true)=>{ const a=ARN.get(String(sku))||''; return `<span class="itn">${includePhoto?phTag(sku):''}<span class="en">${esc(desc)}</span>${a?`<span class="ar" translate="no">${arFmt(a)}</span>`:''}</span>`; };
let ITEMS=[], CODE=new Map(), BATCH={}, MARKETS=[], BOOT=null;
let readyResolve; const ready = new Promise(r=>readyResolve=r);
window.__reboot=async()=>{ const b=await run('getBoot',''); yxGoalCatalogCached=false; applyBoot(b); yxVisitDraw(); };
function applyBoot(b){
  BOOT=b;
  ITEMS=b.items.map(([cat,sku,desc,cs,ou,pc,ar])=>({cat,sku,desc,cs,ou,pc,ar:ar||''})); ARN.clear(); ITEMS.forEach(i=>{ if(i.ar) ARN.set(String(i.sku),i.ar); }); loadPhotos();
  CODE=new Map();
  ITEMS.forEach((it,i)=>[it.sku,it.cs,it.ou,it.pc].forEach(c=>{ if(c){ if(!CODE.has(c)) CODE.set(c,[]); if(!CODE.get(c).includes(i)) CODE.get(c).push(i);} }));
  BATCH=b.batches||{}; MARKETS=b.markets||[];
  (b.extra||[]).forEach(([code,sku,desc,newName,ncat])=>{
    if(!code || CODE.has(code)) return;
    let i = sku ? ITEMS.findIndex(it=>it.sku===sku) : -1;
    if(i<0 && newName){ ITEMS.push({cat:ncat||'جديد',sku:'NEW-'+code,desc:newName,cs:'',ou:'',pc:code}); i=ITEMS.length-1; }
    if(i>=0) CODE.set(code,[i]);
  });
  if(b.ocr) $('ocrBtn').classList.remove('hidden');
  if(b.regionName){ const ys=document.querySelector('header .ysub'); if(ys) ys.textContent='متابعة الصلاحيات — '+b.regionName; document.title='YCheck — متابعة الصلاحيات — '+b.regionName; }
}

// ---------- tabs ----------
let curTab='entry';
function showView(t){
  curTab=t;
  if(t!=='mine'){yxVisitMineFilter=null;yxMineHide();}if(yxEA60Scope&&!(yxEA60Scope.coverage?t==='entry':t==='mine'))yxA60Clear();
  try{ if(t==='follow') ping('follow'); else if(t==='act'||t==='supact') ping('activity'); }catch(_){}
  ['v-sup','v-admin','v-prom','v-act','v-star','v-supact','v-follow','v-spec','v-sups','v-msl','v-allmsl','v-rep','v-log','v-msgs'].forEach(id=>$(id).classList.toggle('hidden', id!=='v-'+t));
  document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('on',x.dataset.tab===t));
  $('v-sup').classList.toggle('hidden', t!=='sup');
  $('v-admin').classList.toggle('hidden', t!=='admin');
  $('v-prom').classList.toggle('hidden', t!=='prom');
  $('v-follow').classList.toggle('hidden', t!=='follow');
  $('v-act').classList.toggle('hidden', t!=='act');
  $('v-supact').classList.toggle('hidden', t!=='supact');
  if(t==='supact'){ ['v-setup','v-entry','visitBar','v-mine'].forEach(id=>$(id).classList.add('hidden')); loadSupAct(); return; }
  if(t==='act'||t==='star'){ ['v-setup','v-entry','visitBar','v-mine'].forEach(id=>$(id).classList.add('hidden')); loadAct(); return; }
  if(t==='msgs'){ ['v-setup','v-entry','visitBar','v-mine'].forEach(id=>$(id).classList.add('hidden')); loadMsgs(); return; }
  if(t==='log'){ ['v-setup','v-entry','visitBar','v-mine'].forEach(id=>$(id).classList.add('hidden')); loadLog(true); return; }
  if(t==='rep'){ ['v-setup','v-entry','visitBar','v-mine'].forEach(id=>$(id).classList.add('hidden')); window.scrollTo(0,0); if(window.__openRep) window.__openRep(); return; }
  if(t==='follow'){ ['v-setup','v-entry','visitBar','v-mine'].forEach(id=>$(id).classList.add('hidden')); return; }
  $('v-spec').classList.toggle('hidden', t!=='spec');
  $('v-sups').classList.toggle('hidden', t!=='sups');
  $('v-msl').classList.toggle('hidden', t!=='msl');
  $('v-allmsl').classList.toggle('hidden', t!=='allmsl');
  if(t==='allmsl'){ ['v-setup','v-entry','visitBar','v-mine'].forEach(id=>$(id).classList.add('hidden')); if(!SUP||SUP.region!=='all') return; AMN=60; renderAm(); return; }
  if(t==='msl'){ ['v-setup','v-entry','visitBar','v-mine'].forEach(id=>$(id).classList.add('hidden')); loadMsl(); return; }
  if(t==='sups'){ ['v-setup','v-entry','visitBar','v-mine'].forEach(id=>$(id).classList.add('hidden')); loadSups(); return; }
  if(t==='spec'){ ['v-setup','v-entry','visitBar','v-mine'].forEach(id=>$(id).classList.add('hidden')); spOpen(); return; }
  if(t==='prom'){ ['v-setup','v-entry','visitBar','v-mine'].forEach(id=>$(id).classList.add('hidden')); if(!PR.length) loadProm(); else renderProm(); return; }
  if(t==='admin'){ ['v-setup','v-entry','visitBar','v-mine'].forEach(id=>$(id).classList.add('hidden')); renderSup(); return; }
  if(t==='sup'){ ['v-setup','v-entry','visitBar','v-mine'].forEach(id=>$(id).classList.add('hidden')); if(!SD.length) loadSupDash(); return; }
  const v=visit();
  if(!booted){ ['v-setup','v-entry','visitBar','v-mine'].forEach(id=>$(id).classList.add('hidden')); return; }
  const canResume=!!(v&&yxVisitOwner());
  $('v-setup').classList.toggle('hidden', !(t==='entry' && !canResume));
  $('v-entry').classList.toggle('hidden', !(t==='entry' && canResume));
  if(t==='entry'){yxVisitResumePaint();yxVisitDraw();}
  $('visitBar').classList.toggle('hidden', !(t==='entry' && canResume));
  $('v-mine').classList.toggle('hidden', t!=='mine');
  if(t==='mine'){renderMine();loadMine();void yxMineOpen(true);}
  if(t!=='setup'&&!$('v-setup').classList.contains('hidden'))renderMkReq();
  if(t!=='setup'&&$('v-setup').classList.contains('hidden')&&yxMkReqScope.state!=='idle'){ $('mkReqBox').classList.add('hidden');yxMkReqClear();}
}

/* ===== قوائم مجمّعة (الحسابات / النشاط / الإضافات) ===== */

/* ===== الرسائل ===== */
var MG=null, MGT=null, MGF='', MGMODE='', MGSEL=new Set(), MGDEL=false, MGDS=new Set();
const mgTok=()=>SUP?SUP.code:'';
const mgRole=()=>SUP?(SUP.region==='all'?'m':'s'):'p';
async function mgUnread(){ try{ if(document.hidden||(!SUP&&!LS.get('empOk',null))) return; const n=await run('msgUnread',mgTok()); const b=$('msgN'); if(b){ b.textContent=n; b.classList.toggle('hidden',!n); } }catch(_){} }
setInterval(mgUnread,90000); document.addEventListener('visibilitychange',()=>{ if(!document.hidden) mgUnread(); });
let mxReq=0,mxErr=false,mxReadBusy=new Set();
const mxEN=()=>document.documentElement.lang==='en';
const mxT=(ar,en)=>mxEN()?en:ar;
const mxIcon=(k)=>{const paths={inbox:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',unread:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="17" cy="8" r="1.5" fill="currentColor"/>',work:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',done:'<circle cx="12" cy="12" r="8"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',market:'<path d="M3 9h18l-2-5H5L3 9Zm2 0v11h14V9M10 20v-6h4v6"/>',barcode:'<path d="M3 5v14m4-14v14m4-14v14m2-14v14m4-14v14m4-14v14"/>',bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-2 7-2 8h16c0-1-2-1-2-8M10 20h4"/>',info:'<circle cx="12" cy="12" r="8"/><path d="M12 10v5m0-8v.1"/>'};return `<svg class="mx-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[k]||paths.info}</svg>`;};
const mxCov=r=>r?.kind==='sys'&&r?.payload?.yx_cov===1&&['qty','delete','out','withdraw'].includes(r.payload.act);
const mxCovLabel=k=>({qty:mxT('تعديل الكمية','Change quantity'),delete:mxT('حذف السجل','Delete record'),out:mxT('نفاد الصنف','Sold out'),withdraw:mxT('إخراج الصنف','Withdraw item')})[k];
const mxCovQty=q=>Array.isArray(q)&&q.length===3?q.map((n,i)=>`${[mxT('كرتون','Cartons'),mxT('أوتر','Outers'),mxT('حبة','Units')][i]} <bdi>${esc(n)}</bdi>`).join(' · '):mxT('غير متاحة','Unavailable');
function mxCovBody(r){const p=r.payload;return `<strong>${mxCovLabel(p.act)} · <bdi translate="no">${esc(p.item||p.sku)}</bdi></strong><div class="hint"><bdi translate="no">${esc(p.market)}</bdi> · SKU <bdi>${esc(p.sku)}</bdi>${p.lot?' · '+mxT('تشغيلة ','Lot ')+'<bdi>'+esc(p.lot)+'</bdi>':''} · <bdi>${esc(p.expiry)}</bdi></div><div class="hint">${mxT('الكمية قبل الطلب:','Quantity before request:')} ${mxCovQty(p.before)}</div>${p.act==='qty'?`<div class="hint">${mxT('الكمية المطلوبة:','Requested quantity:')} ${mxCovQty(p.after)}</div>`:''}${p.decision_note?`<div class="hint">${mxT('سبب الرفض:','Rejection reason:')} <bdi>${esc(p.decision_note)}</bdi></div>`:''}${r.status==='pending'?`<div class="hint">${mxT('المخزون ما يتغيّر قبل الموافقة.','Stock does not change before approval.')}</div>`:r.status==='stale'?`<div class="hint">${mxT('لم يُطبّق الطلب. حدّث الأصناف قبل طلب جديد.','Not applied. Refresh stock before sending a new request.')}</div>`:''}`;}
const mxIsRequest=r=>r?.kind==='mreq'||r?.kind==='breq'||mxCov(r);
const mxWaiting=r=>mxIsRequest(r)&&r.status==='pending';
const mxMinutes=(r)=>typeof r.at==='string'?lgTime(r.at):'';
function mxToolbar(){const icons={mgSel:['تحديد الرسائل','Select messages','<rect x="4" y="4" width="16" height="16" rx="3"/><path d="m8 12 3 3 5-6"/>'],mgReload:['تحديث الرسائل','Refresh messages','<path d="M20 9a8 8 0 1 0 .2 6M20 4v5h-5"/>']};for(const [id,[ar,en,g]] of Object.entries(icons)){const b=$(id),t=mxT(ar,en);b.title=t;b.setAttribute('aria-label',t);b.classList.add('mx-tool');b.innerHTML='<svg class="mx-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+g+'</svg>';}}
new MutationObserver(mxToolbar).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
const mxScope=()=>JSON.stringify([mgTok(),mgRole(),typeof VA==='function'?VA():null,LS.get('empOk',null)?.emp||'']);
const mxOwn=()=>!(typeof VA==='function'&&VA())&&(!!SUP||!!LS.get('empOk',null)?.emp);
const mxWaitingLabel=()=>mgRole()==='p'?mxT('بانتظار القرار','Awaiting decision'):mxT('يحتاج إجراء','Needs action');
const mxCanDecide=r=>mxWaiting(r)&&mxOwn()&&mgRole()!=='p'&&(SUP?.region==='all'||PERMS.req!==false);
function mxFilters(){
 const rows=MG||[],c=k=>rows.filter(r=>mxMatches(k,r)).length;
 const options=[['',mxT('الكل','All'),'inbox'],['pending',mxWaitingLabel(),'work'],['unread',mxT('غير مقروء','Unread'),'unread'],['done',mxT('تم','Done'),'done']];
 return options.map(([k,l,i])=>`<button type="button" data-k="${k}" class="${k===MGF?'on':''}" aria-pressed="${k===MGF}">${mxIcon(i)}<span>${l}</span>${k&&c(k)?`<bdi>${c(k)}</bdi>`:''}</button>`).join('')+(mgVis().some(r=>!r.read)&&mxOwn()?`<button class="mx-mark-all" type="button" data-k="__all">${mxIcon('done')}${mxT('تحديد المعروض كمقروء','Mark shown messages read')}</button>`:'');
}
function mxMatches(k,r){return k==='unread'?!r.read:k==='pending'?mxWaiting(r):k==='done'?mxIsRequest(r)&&['approved','rejected','stale'].includes(r.status):true;}
function mxKind(r){if(r.kind==='breq')return ['barcode',mxT('باركود أو صنف جديد','Barcode or new item')];if(mxCov(r))return ['work',mxT('طلب تعديل سوق التغطية','Coverage stock request')];if(r.kind==='mreq')return ['market',(r.payload||{}).cover==='1'?mxT('طلب تغطية سوق','Store coverage request'):mxT('طلب سوق','Store request')];return r.kind==='sys'?['info',mxT('تحديث طلب','Request update')]:['inbox',mxT('رسالة','Message')];}
function mxHead(r){const [k,kind]=mxKind(r),name=typeof r.fn==='string'?r.fn:'';return `<div class="lgT mx-head"><span class="mx-type mx-${k}">${mxIcon(k)}</span><div><strong>${kind}</strong>${!mxIsRequest(r)&&name?`<small><bdi>${esc(name)}</bdi></small>`:''}</div><time datetime="${esc(r.at||'')}">${esc(mxMinutes(r))}</time></div>`;}
function mxEmpty(){const k=MGF;return k==='pending'?mxT('ما فيه طلبات بانتظار قرار','No requests awaiting a decision'):k==='unread'?mxT('ما فيه رسائل غير مقروءة','No unread messages'):k==='done'?mxT('ما فيه طلبات محسومة في القائمة','No decided requests in this list'):mxT('ما فيه رسائل','No messages');}
function mxLoadError(){const el=$('mgList');el.innerHTML=`<div class="mx-load" role="status">${mxIcon('info')}<strong>${mxT('ما قدرنا نحدّث الرسائل','Could not refresh messages')}</strong><button type="button" class="btn ghost" data-mx-retry>${mxT('جرّب مرة ثانية','Try again')}</button></div>`;}
function mxLinkFor(path){const u=new URL(location.href),mid=u.searchParams.get('yxMessage');return u.hash==='#msgs'&&/^[1-9][0-9]{0,15}$/.test(mid||'')?path+'?yxMessage='+mid+'#msgs':path;}
async function mxOpenTarget(){if(!mxOwn()||!Array.isArray(MG))return;const u=new URL(location.href),id=u.searchParams.get('yxMessage');if(u.hash!=='#msgs'||!/^[1-9][0-9]{0,15}$/.test(id||''))return;
 const scope=mxScope(),g=mxReq,live=()=>g===mxReq&&scope===mxScope()&&mxOwn();let item=MG.find(x=>String(x.id)===id);
 if(!item){try{item=await run('msgOpen',mgTok(),id);}catch(_){if(live())toast(mxT('تعذّر فتح الرسالة. جرّب تحديث الصندوق.','Could not open this message. Try refreshing the inbox.'));return;}if(!live())return;if(item&&String(item.id)===id)MG=[item,...MG];else{u.searchParams.delete('yxMessage');history.replaceState(history.state,'',u.toString());toast(mxT('الرسالة غير متاحة لهذا الحساب','This message is unavailable for this account'));return;}}
 if(!live())return;MGF='';renderMsgs();const el=[...$('mgList').querySelectorAll('[data-id]')].find(x=>x.dataset.id===id);if(!el)return;el.classList.add('mx-target');el.tabIndex=-1;el.scrollIntoView({block:'center'});el.focus({preventScroll:true});u.searchParams.delete('yxMessage');history.replaceState(history.state,'',u.toString());}
async function mxRead(r,row){if(!r||r.read||!mxOwn())return;const scope=mxScope(),key=scope+'/'+r.id;if(mxReadBusy.has(key))return;mxReadBusy.add(key);try{await run('msgRead',mgTok(),[r.id]);if(mxScope()!==scope)return;r.read=true;row.classList.remove('un');$('mgChips').innerHTML=mxFilters();mgUnread();}catch(_){if(mxScope()===scope)toast(mxT('ما تأكّد تحديث حالة القراءة','Read status could not be saved'));}finally{mxReadBusy.delete(key);}}
function mxToPreview(){const T=MGT||{},mode=MGMODE;
 if(T.role&&T.role!==mgRole())return null;
 if(mode==='all')return [mxT('كل المستلمين المتاحين','All eligible recipients'),(T.proms||[]).length+(T.sups||[]).length];
 if(mode==='team')return [mxT('فريقك','Your team'),(T.proms||[]).length];
 if(mode==='m')return [mxT('المسؤول','Admin'),1];
 const s=[...MGSEL];return [mode==='market'?($('mgMk')?.selectedOptions[0]?.textContent||mxT('السوق المحدد','Selected store')):s.map(mgNm).slice(0,4).join('، ')+(s.length>4?'…':''),s.length];
}
function mxToPaint(){const h=$('mxSendPreview');if(!h)return;const a=mxToPreview();h.textContent=a&&a[1]?`${mxT('إلى','To')}: ${a[0]} · ${a[1]} ${mxT('مستلم','recipient(s)')}`:mxT('اختر المستلمين أولاً','Select recipients first');}
$('mgPick').addEventListener('change',()=>queueMicrotask(mxToPaint));
$('mgModes').addEventListener('click',()=>queueMicrotask(mxToPaint));
$('mgList').addEventListener('click',e=>{if(e.target.closest('[data-mx-retry]'))void loadMsgs();});


let yxDGInboxSeq=0;
async function yxDGInbox(){
 const el=$('yxDGNotice'),seq=++yxDGInboxSeq,scope=mxScope(),role=mgRole();el.hidden=true;el.replaceChildren();
 if(!mxOwn()||!['p','s'].includes(role))return;
 try{
  const got=await run('yxGoalInbox',mgTok());if(seq!==yxDGInboxSeq||scope!==mxScope()||!mxOwn()||got?.role!==role||!Array.isArray(got.rows)||!got.rows.length)return;
  const en=document.documentElement.lang==='en',fmt=new Intl.NumberFormat(en?'en-GB':'ar-SA-u-nu-latn'), txt=(a,b)=>en?b:a;
  const arEntries=n=>n===0?'0 إدخال':n===1?'إدخال واحد':n===2?'إدخالان':n<=10?`${fmt.format(n)} إدخالات`:`${fmt.format(n)} إدخالًا`;
  const create=(tag,text,cls)=>{const n=document.createElement(tag);if(cls)n.className=cls;n.textContent=text;return n;};
  el.append(create('h3',role==='p'?txt('هدف اليوم ما اكتمل','Today’s target is incomplete'):txt('ملخص إدخالات الفريق','Team entry summary')));
  el.append(create('p',role==='p'?txt('حتى 4 م بتوقيت الرياض','As of 4 PM Riyadh'):txt('حتى 4 م · من الأقل إدخالًا إلى الأكثر','As of 4 PM · lowest to highest')));
  const list=create('div','','list');
  for(const r of got.rows){
   if(!r||!Number.isSafeInteger(r.count)||r.count<0)continue;
   if(role==='p'&&(!Number.isSafeInteger(r.goal)||r.goal<=r.count||typeof r.market!=='string')||role==='s'&&typeof r.name!=='string')continue;
   const item=create('div','','rank'+(!r.count?' zero':''));item.append(create('bdi',role==='p'?r.market:r.name),create('span',role==='p'?txt(`${fmt.format(r.goal-r.count)} صنف باقي`,`${fmt.format(r.goal-r.count)} items left`):txt(arEntries(r.count),`${fmt.format(r.count)} ${r.count===1?'entry':'entries'}`)));list.append(item);
  }
  if(!list.childElementCount){el.replaceChildren();return;}el.append(list);
  if(role==='s'){
   el.append(create('p',txt('تذكير: افتح المتابعة وسجّل أسباب عدم الإدخال أو انخفاضه.','Reminder: open Follow-up and record reasons for missing or low entries.')));
   const b=create('button',txt('افتح المتابعة','Open Follow-up'),'btn ghost');b.type='button';b.onclick=()=>{if(mxOwn()&&mgRole()==='s'&&mxScope()===scope)showTab('follow');};el.append(b);
  }
  el.hidden=false;
 }catch(_){if(seq===yxDGInboxSeq){el.hidden=true;el.replaceChildren();}}
}

async function loadMsgs(){
 void yxDGInbox();
 const generation=++mxReq,scope=mxScope(),live=()=>generation===mxReq&&scope===mxScope();MGT=null;mxErr=false;mxToolbar();
 if(!mxOwn()){$('mgNew').classList.add('hidden');$('mgReq').classList.add('hidden');$('mgCompose').classList.add('hidden');MG=[];MGF='';$('mgRqMk').innerHTML='<option value="">— اختر السوق —</option>';renderMsgs();return;}
 const r=mgRole();
 const reqPicker=$('mgRqMk'),reqButton=$('mgRqGo');reqPicker.replaceChildren(new Option(mxT('اختر السوق','Select store'),''));reqPicker.disabled=true;reqButton.disabled=true;
 $('mgNew').classList.toggle('hidden',r==='p');$('mgReq').classList.toggle('hidden',r!=='p');$('mgCompose').classList.add('hidden');$('mgChips').replaceChildren();MG=null;
 $('mgList').innerHTML='<div class="empty">'+mxT('جارِ تحميل الرسائل…','Loading messages…')+'</div>';
 try{const list=await run('msgInbox',mgTok());if(!live())return;if(!Array.isArray(list))throw Error('malformed inbox');MG=list;renderMsgs();mxOpenTarget();mgUnread();}
 catch(_){if(live()){mxErr=true;mxLoadError();}return;}
 try{const targets=await run('msgTargets',mgTok());if(!live())return;if(targets?.role&&targets.role!==r)throw Error('role mismatch');MGT=targets;
 if(r==='p'&&Array.isArray(MGT?.markets)&&MGT.markets.every(m=>typeof m==='string'&&m)){
  const markets=MGT.markets;
  reqPicker.replaceChildren(new Option(markets.length?mxT('اختر السوق','Select store'):mxT('ما فيه أسواق متاحة','No eligible stores'),''),...markets.map(m=>new Option(m,m)));reqPicker.disabled=!markets.length;
 }
 if(!$('mgCompose').classList.contains('hidden')){mgPick();mxToPaint();}}
 catch(_){}
}
function renderMsgs(){ try{ mgBar(); }catch(_){}
  if(mxErr){mxLoadError();return;}const L=mgVis(), role=mgRole();
  $('mgChips').innerHTML=mxFilters();
  const stL={approved:['تمت الموافقة','s-ok'],rejected:['مرفوض','s-exp'],pending:['بانتظار القرار','s-60']};
  $('mgList').innerHTML=L.length?L.map(r=>{ const st=mxCov(r)?({approved:[mxT('تمت الموافقة','Approved'),'s-ok'],rejected:[mxT('مرفوض','Rejected'),'s-exp'],stale:[mxT('لم يُطبّق','Not applied'),'s-exp'],pending:[mxT('بانتظار القرار','Awaiting decision'),'s-60']})[r.status]:stL[r.status], isR=mxIsRequest(r), dec=mxCanDecide(r);
    return `<div class="mgRow ${r.read?'':'un'}" data-id="${r.id}">${MGDEL?`<input type="checkbox" class="mgCk" ${MGDS.has(r.id)?'checked':''} ${mgLocked(r)?'disabled':''}>`:''}${mxHead(r)}
     <div class="mgB">${mxCov(r)?mxCovBody(r):r.kind==='breq'?esc(r.fn)+' · '+esc((r.payload||{}).name||(r.payload||{}).desc||'')+' · '+esc((r.payload||{}).kind||'')+' <span dir="ltr">'+esc((r.payload||{}).code||'')+'</span>':r.kind==='mreq'?esc(r.fn)+' · '+esc((r.payload||{}).market||'')+((r.payload||{}).cover==='1'?' <span class="badge s-60" style="padding:0 8px">تغطية</span>':' <span class="badge s-ok" style="padding:0 8px">سوقي</span>'):esc(r.body)}</div>
     ${st&&isR?`<span class="badge ${st[1]}" style="padding:0 8px">${st[0]}</span>`:''}
     ${mxCov(r)?'':dec?(r.kind==='mreq'&&r.payload?.market_id&&!r.payload?.newmarket?'<label class="hint" style="display:block;margin-top:8px">نوع السوق عند الموافقة<select class="cvDecision" style="width:100%;margin-top:4px"><option value="">اختر: تغطية أو أساسي</option><option value="cover">تغطية</option><option value="own">أساسي</option></select></label><label class="cvReasonChoice hidden" style="display:block;margin-top:6px">سبب التغطية<input class="cvDecisionReason" maxlength="160" placeholder="مثال: تغطية إجازة"></label>':'')+'<div class="mgAct"><button class="btn mgOk">&#10003; موافقة</button><button class="btn sec mgNo">&#10007; رفض</button></div>':''}
     ${r.can_reply?'<div class="mgRp hidden"><textarea maxlength="500" rows="2" placeholder="اكتب ردك"></textarea><button class="btn mgSend">إرسال الرد</button></div>':''}</div>`; }).join(''):'<div class="empty">'+mxEmpty()+'</div>';
}
{const c=$('mgChips'); if(c) c.addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return; if(b.dataset.k==='__all'){ mgReadAll(); return; } MGF=b.dataset.k; renderMsgs(); });}
async function mgReadAll(){if(!mxOwn())return;const scope=mxScope(),g=mxReq,ids=mgVis().filter(r=>!r.read).map(r=>r.id);if(!ids.length)return;try{await run('msgRead',mgTok(),ids);}catch(_){if(scope===mxScope())toast(mxT('ما تأكّد تحديث حالة القراءة','Read status could not be saved'));return;}if(scope!==mxScope()||g!==mxReq)return;for(const r of MG||[])if(ids.includes(r.id))r.read=true;renderMsgs();mgUnread();}

{const l=$('mgList'); if(l) l.addEventListener('click',async e=>{
  const row=e.target.closest('.mgRow'); if(!row) return; const id=+row.dataset.id, r=(MG||[]).find(x=>x.id===id); if(!r) return;
  const ok=e.target.closest('.mgOk'), no=e.target.closest('.mgNo');
  if(ok&&r.kind==='mreq'&&r.payload?.market_id&&!r.payload?.newmarket){const kind=row.querySelector('.cvDecision')?.value;if(!kind){toast('اختر نوع السوق قبل الموافقة');return;}const reason=(row.querySelector('.cvDecisionReason')?.value||'').trim();if(kind==='cover'&&!reason){toast('اكتب سبب التغطية قبل الموافقة');return;}row.querySelectorAll('button').forEach(x=>x.disabled=true);try{await run('decideCoverageMarket',mgTok(),id,kind,reason);toast(kind==='cover'?'تمت الموافقة كسوق تغطية':'تمت الموافقة كسوق أساسي');await loadMsgs();if(typeof PR!=='undefined')PR=[];}catch(err){toast(errMsg(err));row.querySelectorAll('button').forEach(x=>x.disabled=false);}return;}
  if(ok||no){ row.querySelectorAll('button').forEach(x=>x.disabled=true);
    try{ await run('msgDecide',mgTok(),id,!!ok); toast(ok?'✓ تمت الموافقة':'تم رفض الطلب'); await loadMsgs(); if(typeof PR!=='undefined') PR=[]; }catch(err){ toast(errMsg(err)); row.querySelectorAll('button').forEach(x=>x.disabled=false); } return; }
  if(e.target.closest('.mgSend')){ const t=row.querySelector('textarea'), v=t.value.trim(); if(!v) return; const b=e.target.closest('.mgSend'); b.disabled=true;
    try{ await run('msgReply',mgTok(),id,v); toast('✓ أُرسل الرد'); t.value=''; row.classList.remove('open'); row.querySelector('.mgRp').classList.add('hidden'); }catch(err){ toast(errMsg(err)); } b.disabled=false; return; }
  if(e.target.closest('textarea')) return;
  if(e.target.closest('.lgT')||e.target.closest('.mgB')){ row.classList.toggle('open'); const rp=row.querySelector('.mgRp'); if(rp) rp.classList.toggle('hidden',!row.classList.contains('open'));
    if(!r.read)void mxRead(r,row); }
}); }
{const l=$('mgList');if(l)l.addEventListener('change',e=>{if(e.target.matches('.cvDecision')) e.target.closest('.mgRow').querySelector('.cvReasonChoice').classList.toggle('hidden',e.target.value!=='cover');});}
{const b=$('mgReload'); if(b) b.addEventListener('click',()=>loadMsgs());}
const mgLocked=r=>mxIsRequest(r)&&r.status==='pending';
const mgVis=()=>(MG||[]).filter(r=>mxMatches(MGF,r));
function mgBar(){ const bar=$('mgSelBar'), sb=$('mgSel'); if(!bar) return; if(sb) sb.classList.toggle('on',!!MGDEL);
  bar.classList.toggle('hidden',!MGDEL); bar.style.display=MGDEL?'flex':'none'; if(!MGDEL) return;
  bar.innerHTML=`<button class="btn sec" data-a="all" style="padding:6px 10px">&#9745; تحديد الكل</button><button class="btn" data-a="del" style="padding:6px 10px;background:#c0392b" ${MGDS.size?'':'disabled'}>&#128465; حذف المحدد (${MGDS.size})</button><button class="btn sec" data-a="delall" style="padding:6px 10px">&#128465; حذف الكل</button><button class="btn ghost" data-a="x" style="padding:6px 10px">إلغاء التحديد</button>`; }
const MGWARN='الحذف نهائي، والطلبات المعلّقة ما تنحذف.';
async function mgDelFin(r){ r=r||{}; toast('✓ تم حذف '+(r.deleted||0)+(r.kept_pending?' · ما انحذف '+r.kept_pending+' طلب معلّق':'')); MGDEL=false; MGDS=new Set(); await loadMsgs(); mgUnread(); }
async function mgDelete(ids){
  const live=new Set((MG||[]).filter(r=>!mgLocked(r)).map(r=>r.id));
  ids=(Array.isArray(ids)?ids:[]).map(Number).filter(i=>live.has(i));
  if(!ids.length){ toast('حدّد رسالة أولاً'); return; }
  if(!confirm(MGWARN+'\nحذف '+ids.length+' رسالة محددة؟')) return;
  let r; try{ r=await run('msgDelete',mgTok(),ids); }catch(e){ toast(errMsg(e)); return; }
  await mgDelFin(r); }
async function mgDeleteAll(){
  const n=(MG||[]).filter(r=>!mgLocked(r)).length;
  if(!n){ toast('لا توجد رسائل للحذف'); return; }
  if(!confirm(MGWARN+'\nحذف كل الرسائل ('+n+(n>=100?'+':'')+' رسالة)؟')) return;
  let r; try{ r=await run('msgDeleteAll',mgTok()); }catch(e){ toast(errMsg(e)); return; }
  await mgDelFin(r); }
{const b=$('mgSel'); if(b) b.addEventListener('click',()=>{ MGDEL=!MGDEL; MGDS=new Set(); renderMsgs(); });}
{const bar=$('mgSelBar'); if(bar) bar.addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return; const a=b.dataset.a;
  if(a==='all'){ mgVis().filter(r=>!mgLocked(r)).forEach(r=>MGDS.add(r.id)); renderMsgs(); }
  else if(a==='del'){ if(MGDS.size) mgDelete([...MGDS]); }
  else if(a==='delall'){ mgDeleteAll(); }
  else if(a==='x'){ MGDEL=false; MGDS=new Set(); renderMsgs(); } });}
{const l=$('mgList'); if(l) l.addEventListener('click',e=>{ if(!MGDEL) return; const row=e.target.closest('.mgRow'); e.stopPropagation(); if(!row) return; const id=+row.dataset.id, r=(MG||[]).find(x=>x.id===id); if(!r||mgLocked(r)) return; if(MGDS.has(id)) MGDS.delete(id); else MGDS.add(id); renderMsgs(); },true);}
{const b=$('mgRqGo'),picker=$('mgRqMk');let pending=false;
 const valid=()=>!pending&&navigator.onLine&&mxOwn()&&mgRole()==='p'&&!picker.disabled&&Array.isArray(MGT?.markets)&&MGT.markets.includes(picker.value);
 picker.addEventListener('change',()=>{b.disabled=!valid();});
 b.addEventListener('click',async()=>{if(!valid())return;const v=picker.value,who=mxScope();pending=true;b.disabled=true;
 try{await run('msgReqMarket',mgTok(),v,($('mgRqKind')||{}).value||'own');if(mxScope()===who){toast('✓ أُرسل الطلب لمشرفك');picker.value='';void loadMsgs();}}
 catch(e){if(mxScope()===who){toast(errMsg(e));if(e?.rpcCode==='42501')void loadMsgs();}}
 finally{pending=false;b.disabled=!valid();}});
 window.addEventListener('offline',()=>{b.disabled=true;});window.addEventListener('online',()=>{if(!$('v-msgs').classList.contains('hidden')&&mgRole()==='p')void loadMsgs();});
}
const mgModeSets={m:[['all','الكل'],['market','سوق'],['people','أشخاص']],s:[['team','كل مروجيّ'],['m','المسؤول'],['people','أشخاص']]};
function mgModes(){ $('mgModes').innerHTML=mgModeSets[mgRole()].map(([k,l])=>`<button data-k="${k}" class="${k===MGMODE?'on':''}">${l}</button>`).join(''); }
const mgNm=w=>{ const T=MGT||{}; const x=(T.proms||[]).concat(T.sups||[]).find(q=>q.who===w); return x?x.name:w; };
function mgList(ws){ return `<div class="mgBox">`+ws.map(w=>`<label class="mgPl"><input type="checkbox" data-w="${esc(w)}" ${MGSEL.has(w)?'checked':''}> <b>${esc(mgNm(w))}</b></label>`).join('')+`</div><div class="hint" id="mgCnt">المحدد: <b>${MGSEL.size}</b></div>`; }
function mgPick(){
  const box=$('mgPick'), T=MGT||{}, M=MGMODE;
  if(M==='all') box.innerHTML='<div class="hint">تصل لكل المشرفين والمروجين (<b>'+((T.sups||[]).length+(T.proms||[]).length)+'</b>)</div>';
  else if(M==='team') box.innerHTML='<div class="hint">تصل لكل مروجيك (<b>'+(T.proms||[]).length+'</b>)</div>';
  else if(M==='m') box.innerHTML='<div class="hint">تصل للمسؤول</div>';
  else if(M==='market') box.innerHTML='<select id="mgMk" style="width:100%"><option value="">— اختر السوق —</option>'+(T.markets||[]).map(m=>`<option value="${esc(m.id)}">${esc(m.name)} (${(m.proms||[]).length})</option>`).join('')+'</select><div id="mgMkP"></div>';
  else { const ws=(mgRole()==='m'?(T.sups||[]).map(x=>x.who):[]).concat((T.proms||[]).map(x=>x.who)); box.innerHTML='<input id="mgQ" placeholder="بحث بالاسم" style="width:100%"><div id="mgPP">'+mgList(ws)+'</div>'; box._ws=ws; }
}
function mgOpen(){ MGSEL=new Set(); MGMODE='people'; $('mgCompose').classList.remove('hidden'); $('mgText').value=''; $('mgMsg').textContent=''; mgModes(); mgPick(); mxToPaint(); $('mgCompose').scrollIntoView({behavior:'smooth'}); }
{const b=$('mgNew'); if(b) b.addEventListener('click',mgOpen); const c=$('mgClose'); if(c) c.addEventListener('click',()=>$('mgCompose').classList.add('hidden'));}
{const m=$('mgModes'); if(m) m.addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return; MGMODE=b.dataset.k; MGSEL=new Set(); mgModes(); mgPick(); mxToPaint(); });}
{const p=$('mgPick'); if(p){
  p.addEventListener('change',e=>{ const t=e.target;
    if(t.id==='mgMk'){ const m=((MGT||{}).markets||[]).find(x=>x.id===t.value); MGSEL=new Set(m?m.proms||[]:[]); $('mgMkP').innerHTML=m?mgList(m.proms||[]):''; mxToPaint(); return; }
    if(t.dataset&&t.dataset.w){ t.checked?MGSEL.add(t.dataset.w):MGSEL.delete(t.dataset.w); const c=$('mgCnt'); if(c) c.innerHTML='المحدد: <b>'+MGSEL.size+'</b>'; mxToPaint(); } });
  p.addEventListener('input',e=>{ if(e.target.id!=='mgQ') return; const q=e.target.value.trim(); const ws=(p._ws||[]).filter(w=>!q||mgNm(w).includes(q)); $('mgPP').innerHTML=mgList(ws); });
} }
{const b=$('mgSendNew'); if(b) b.addEventListener('click',async()=>{
  const msg=$('mgMsg'); msg.className='hint err'; const v=$('mgText').value.trim(); if(!v) return msg.textContent='اكتب الرسالة';
  let scope=MGMODE, ids=null; if(MGMODE==='market'||MGMODE==='people'){ scope='people'; ids=[...MGSEL]; if(!ids.length) return msg.textContent='اختر المستلمين'; } else if(MGMODE==='m'){ scope='people'; ids=['m']; }
  const audience=mxToPreview();if(!MGT||!audience||!audience[1]){msg.textContent=mxT('ما تأكدت قائمة المستلمين. حدّثها وحاول مرة ثانية.','Recipients are unverified. Refresh and try again.');return;}
  if((MGMODE==='all'||MGMODE==='team')&&!confirm(`${mxT('تأكيد الإرسال إلى','Confirm sending to')} ${audience[0]} (${audience[1]})؟`))return;
  b.disabled=true; try{ const r=await run('msgSend',mgTok(),scope,ids,v); b.classList.remove('arm'); toast(mxT('حُفظت في صندوق الرسائل لـ ','Saved in inboxes for ')+r.sent); $('mgCompose').classList.add('hidden'); loadMsgs(); }catch(e){ msg.textContent=errMsg(e); } b.disabled=false; });}

/* ===== سجل التغييرات ===== */
let LG=null,LGK='';
const LG_SETS={log:[['promoter','مروجين'],['supervisor','مشرفين']],log2:[['market','أسواق'],['item','أصناف']]};
const lgHub=()=>window.__lgHub==='log2'?'log2':'log';
const LG_L={promoter:{add:'أُضيف مروج',delete:'حُذف مروج',rename:'تغيير اسم مروج',move:'نقل مروج لمشرف',status:'تغيير حالة مروج',city:'تغيير مدينة مروج',code:'تغيير رمز مروج'},market:{add:'أُضيف سوق',delete:'حُذف سوق',edit:'تعديل سوق',assign:'ربط سوق بمروج',unassign:'فك ربط سوق من مروج'},item:{add:'أُضيف صنف',delete:'حُذف صنف'},supervisor:{add:'أُضيف مشرف',delete:'حُذف مشرف',rename:'تغيير اسم مشرف',edit:'تعديل بيانات مشرف',password:'تعيين كلمة مرور مشرف',pwclear:'مسح كلمة مرور مشرف',code:'تغيير رمز مشرف'}};
const lgTime=t=>{ try{ return new Date(t).toLocaleString('en-GB',{timeZone:'Asia/Riyadh',day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false}).replace(',',''); }catch(_){ return ''; } };
async function loadLog(force){
  if(!SUP||SUP.region!=='all') return; LGK=''; lgChips();
  if(LG&&!force){ renderLog(); return; }
  $('lgList').innerHTML='<div class="empty">جارِ التحميل…</div>';
  try{ LG=await run('changeLog',PIN,SUP.code,''); renderLog(); }catch(e){ $('lgList').innerHTML='<div class="empty">تعذّر التحميل: '+esc(errMsg(e))+'</div>'; }
}
function lgChips(){ $('lgF').innerHTML=LG_SETS[lgHub()].map(([k,l])=>`<button data-k="${k}" class="${k===LGK?'on':''}">${l}</button>`).join(''); }
function renderLog(){
  const ok=LG_SETS[lgHub()].map(x=>x[0]); const L=(LG||[]).filter(r=>LGK?r.kind===LGK:ok.includes(r.kind));
  $('lgList').innerHTML=L.length?L.map(r=>`<div class="lgRow"><div class="lgT"><b>${esc((LG_L[r.kind]||{})[r.action]||r.action)}</b><span dir="ltr">${esc(lgTime(r.at))}</span></div><div class="lgX">${esc(r.target||'')}${r.detail?' · '+esc(r.detail):''}</div><div class="lgW">${esc(r.who||'')}</div></div>`).join(''):'<div class="empty">لا توجد تغييرات مسجّلة بعد</div>';
}
{const f=$('lgF'); if(f) f.addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return; LGK=(LGK===b.dataset.k)?'':b.dataset.k; lgChips(); renderLog(); });}
{const r=$('lgReload'); if(r) r.addEventListener('click',()=>loadLog(true));}
const HUBS={acc:[['prom','👤 المروجين'],['sups','👔 المشرفين',1],['log','🕘 السجل',1]],act:[['act','👤 نشاط المروجين'],['supact','👔 نشاط المشرفين',1]],add:[['admin','➕ إضافة سوق'],['msl','🆕 MSL (New)',1],['allmsl','📋 All MSL',1],['log2','🕘 السجل',1]]};
const HUBSUB={acc:'prom',act:'act',add:'admin'};
const hubOf=t=>Object.keys(HUBS).find(h=>HUBS[h].some(x=>x[0]===t));
function showTab(t){
  let hub=HUBS[t]?t:(SUP&&hubOf(t)); if(hub&&!HUBS[t]) HUBSUB[hub]=t;
  const sn=$('subNav');
  if(!hub){ sn.classList.add('hidden'); return showView(t); }
  const adm=!!(SUP&&SUP.region==='all'); const subs=HUBS[hub].filter(x=>!x[2]||adm);
  if(!subs.some(x=>x[0]===HUBSUB[hub])) HUBSUB[hub]=subs[0][0];
  sn.innerHTML=subs.length>1?subs.map(([k,l])=>`<button data-s="${k}" class="${k===HUBSUB[hub]?'on':''}">${l}</button>`).join(''):'';
  sn.classList.toggle('hidden',subs.length<2);
  sn.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{ HUBSUB[hub]=b.dataset.s; showTab(hub); }));
  window.__lgHub=HUBSUB[hub];
  showView(HUBSUB[hub]==='log2'?'log':HUBSUB[hub]);
  document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('on',x.dataset.tab===hub));
}
document.querySelectorAll('.tab').forEach(b=>b.addEventListener('click',()=>showTab(b.dataset.tab)));
document.querySelectorAll('.bkBtn').forEach(b=>b.addEventListener('click',()=>{ showTab('sup'); window.scrollTo(0,0); }));
{const sb=document.getElementById('sdStar'); if(sb) sb.addEventListener('click',()=>showTab('star'));}
{const fb=document.getElementById('sdFollow'); if(fb) fb.addEventListener('click',()=>showTab('follow'));}
{const rb=document.getElementById('sdReports'); if(rb) rb.addEventListener('click',()=>showTab('rep'));}

// ---------- visit setup ----------
const visit = () => LS.get('visit', null);
let booted=false;
let pickedMarket=null;
$('emp').value = '';
$('emp').addEventListener('input',()=>{ $('loginErr').textContent=''; });

$('emp').addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); $('empCode').focus(); }});
const regionCities = () => [...new Set(MARKETS.map(m=>m.c).filter(Boolean))].sort();
function yxVisitResumePaint(){
 const el=$('yxVisitResume'),needsSignIn=!!(visit()&&!LS.get('empOk',null)?.emp);
 el.hidden=!needsSignIn;
 el.textContent=needsSignIn?(yxVisitEnglish()?'To continue or finish your saved visit, sign in again with the same promoter account.':'عندك زيارة مفتوحة على هذا الجهاز. سجّل دخولك بنفس حساب المروّج عشان تكمّلها أو تنهيها.') : '';
}
function yxVisitRequireSignIn(){
 window.BR.logout();window.YXLoginStore.clear();
 renderLogin();showTab('entry');window.scrollTo(0,0);$('emp').focus({preventScroll:true});
}
new MutationObserver(yxVisitResumePaint).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
function renderLogin(){
  renderQueue();
  let L=LS.get('empOk',null);
  if(L && !L.emp) L=null;
  $('loginCard').classList.toggle('hidden',!!L); syncHdr(); $('tabMsgs').classList.toggle('hidden',!L);
  $('marketCard').classList.toggle('hidden',!L);yxVisitResumePaint();
  if(!L) return;
  const cs=regionCities();
  if(L.city && !cs.includes(L.city)) L.city='';
  yxmiText($('whoName'),'user','أهلاً '+L.name);
  $('whoCity').textContent=(L.city? 'المدينة: '+L.city : (cs.length>1?'كل مدن المنطقة':(cs[0]||'')))+(L.sup?' · المشرف: '+L.sup:'')+' · رقم '+L.emp;
  renderMarkets();
}
const yxULCopy={
 ar:{yxULTag:'اعرف متجرك وقلّل الهدر',yxULTitle:'تسجيل الدخول',yxULAudience:'ادخل ببياناتك الحالية',yxULIdLabel:'سجّل رمزك',yxULSecretLabel:'الرمز السري',yxULKeepText:'أبقني مسجّلًا على هذا الجهاز',loginBtn:'دخول',yxULHelp:'ما عندك رمز؟ اطلبه من مشرفك',yxULOtpTitle:'عندي رمز تحقق للمشرف',yxULOtpIdLabel:'رمز المشرف أو البريد الإلكتروني',yxULOtpSecretLabel:'رمز التحقق',yxULOtpGo:'تحقّق',id:'رقمك الشخصي أو رمز المشرف',secret:'اكتب رمزك أو كلمة المرور',otpBad:'رمز التحقق غير صحيح أو انتهت صلاحيته.',show:'إظهار الرمز السري',hide:'إخفاء الرمز السري',invalid:'الرقم الشخصي أو الرمز السري غير صحيح',blocked:'حسابك موقوف. تواصل مع المسؤول',locked:'حاول مرة ثانية بعد 15 دقيقة.',offline:'تعذّر تسجيل الدخول. تأكد من الاتصال وحاول مرة ثانية.',busy:'جارٍ التحقق…'},
 en:{yxULTag:'Know your store. Reduce waste.',yxULTitle:'Sign in',yxULAudience:'Use your existing sign-in details',yxULIdLabel:'Enter your code',yxULSecretLabel:'Passcode',yxULKeepText:'Keep me signed in on this device',loginBtn:'Sign in',yxULHelp:'No code? Ask your supervisor',yxULOtpTitle:'I have a supervisor verification code',yxULOtpIdLabel:'Supervisor code or email address',yxULOtpSecretLabel:'Verification code',yxULOtpGo:'Verify',id:'Personal number or supervisor code',secret:'Enter your passcode or password',otpBad:'The verification code is incorrect or expired.',show:'Show secret code',hide:'Hide secret code',invalid:'The personal number or secret code is incorrect.',blocked:'Your account is suspended. Contact the administrator.',locked:'Try again in 15 minutes.',offline:'Could not sign in. Check your connection and try again.',busy:'Checking…'}
};
const yxULFields=['yxULTag','yxULTitle','yxULAudience','yxULIdLabel','yxULSecretLabel','yxULKeepText','yxULHelp','loginBtn','yxULOtpTitle','yxULOtpIdLabel','yxULOtpSecretLabel','yxULOtpGo'];
const yxULLang=()=>yxULCopy[document.documentElement.lang==='en'?'en':'ar'];
let yxULStatus='',yxULBusy=false,yxULOtpEligible=false;
const yxULExtra={Otp:{status:'',busy:false}};
function yxULPaint(){ const s=yxULLang();for(const k of yxULFields)$(k).textContent=((k==='loginBtn'&&yxULBusy)||(k==='yxULOtpGo'&&yxULExtra.Otp.busy))?s.busy:s[k];
 for(const [key,v] of Object.entries(yxULExtra)){const e=$('yxUL'+key+'Err');e.hidden=!v.status;e.textContent=v.status?s[v.status]:'';}
 $('emp').placeholder=s.id;$('empCode').placeholder=s.secret;
 $('yxULEye').setAttribute('aria-label',$('empCode').type==='password'?s.show:s.hide);
 $('loginErr').textContent=yxULStatus?s[yxULStatus]:'';$('loginErr').hidden=!yxULStatus;
 const otp=$('yxULOtp');otp.hidden=!yxULOtpEligible;if(!yxULOtpEligible&&otp.open){otp.open=false;for(const k of ['yxULOtpId','yxULOtpSecret'])$(k).value='';}
 for(const k of ['emp','empCode'])$(k).setAttribute('aria-invalid',yxULStatus==='invalid'?'true':'false');}
new MutationObserver(yxULPaint).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
yxULPaint();
$('yxULEye').addEventListener('click',()=>{const el=$('empCode');el.type=el.type==='password'?'text':'password';$('yxULEye').setAttribute('aria-pressed',String(el.type==='text'));yxULPaint();});
for(const k of ['emp','empCode'])$(k).addEventListener('input',()=>{if(yxULStatus||yxULOtpEligible){yxULStatus='';yxULOtpEligible=false;yxULPaint();}});
$('yxULForm').addEventListener('submit',async ev=>{
 ev.preventDefault();if(yxULBusy||Object.values(yxULExtra).some(v=>v.busy))return;yxULStatus='';yxULOtpEligible=false;
 const id=$('emp').value, el=$('empCode'), secret=el.value, keep=$('yxULKeep').checked;
 if(!id.trim()||!secret.length){yxULStatus='invalid';yxULPaint();(id.trim()?el:$('emp')).focus();return;}
 const b=$('loginBtn');yxULBusy=true;b.disabled=true;el.value='';el.type='password';$('yxULEye').setAttribute('aria-pressed','false');yxULPaint();
 try{
   const prior=LS.get('emp','');
   const r=await run('unifiedLogin',id,secret,keep);
   if(!r||!r.ok){yxULStatus=r?.reason==='blocked'?'blocked':r?.reason==='locked'?'locked':'invalid';yxULOtpEligible=yxULStatus==='invalid';return;}
   if(r.role==='supervisor'||r.role==='manager'){location.replace(mxLinkFor('/sup'));return;}
   if(r.role!=='promoter'||!r.emp)throw new Error('Unexpected sign-in outcome');
   LS.set('mkReqs',[]);
   if(String(prior)!==String(r.emp)){LS.set('visit',null);pickedMarket=null;LS.set('emp',r.emp);mine=[];}
   try{await window.__reboot()}catch(_){}
   loadMine();renderLogin();renderVisitBar();showTab('entry');refreshMyMk();void yxQResume().catch(()=>{});
 }catch(_){yxULStatus='offline';}
 finally{yxULBusy=false;b.disabled=false;yxULPaint();if(yxULStatus==='invalid')el.focus();}
});
function yxULPanelSetup(mode,first,second,method,bad){
 const panel=$('yxUL'+mode),form=$('yxUL'+mode+'Form'),btn=$('yxUL'+mode+'Go'),state=yxULExtra[mode],input=$(first),password=$(second);
 panel.addEventListener('toggle',()=>{if(!panel.open&&!state.busy){password.value='';state.status='';yxULPaint();}});
 form.addEventListener('input',()=>{if(state.status){state.status='';yxULPaint();}});
 form.addEventListener('submit',async ev=>{
   ev.preventDefault();if(yxULBusy||Object.values(yxULExtra).some(v=>v.busy))return;
   const id=input.value.trim(),secret=password.value;state.status='';
   if(!id||!secret||(mode==='Otp'&&!/^[0-9٠-٩۰-۹]{6}$/.test(secret))){state.status=bad;yxULPaint();return;}
   state.busy=true;btn.disabled=true;password.value='';yxULPaint();
   try{const r=await run(method,id,secret);if(!r?.ok){state.status=bad;return;}location.replace(mxLinkFor('/sup'));}
   catch(_){state.status='offline';}
   finally{state.busy=false;btn.disabled=false;yxULPaint();}
 });
}
yxULPanelSetup('Otp','yxULOtpId','yxULOtpSecret','unifiedOtpLogin','otpBad');
window.addEventListener('pagehide',()=>{for(const k of ['empCode','yxULOtpSecret'])$(k).value='';});

$('logoutBtn').addEventListener('click',async()=>{ await bellSignOut(); window.BR.logout(); window.YXLoginStore.clear(); $('yxULKeep').checked=false; LS.set('mkReqs',[]); SUP=null; renderSup(); LS.set('empOk',null); LS.set('visit',null); pickedMarket=null; $('emp').value=''; mine=[]; renderMine(); renderLogin(); showTab('entry'); $('emp').focus(); });
function supList(){ return [...new Set(MARKETS.map(m=>m.s).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'ar')); }
function buildSetup(){
  const hasList = MARKETS.length>0;
  $('supWrap').classList.add('hidden');
  $('supFree').classList.toggle('hidden', hasList);
  if(hasList){
    const last=LS.get('supervisor','');
    $('supervisor').innerHTML = '<option value="">كل المشرفين</option>'+supList().map(s=>`<option ${s===last?'selected':''}>${esc(s)}</option>`).join('');
  } else {
    $('supervisorTxt').value = LS.get('supervisor','');
  }
  renderMarkets();
}
function updPick(){ const e=$('mkPick'); if(!e) return; const on=!!(pickedMarket&&pickedMarket.m); e.className='mkpick '+(on?'ok':'no'); yxmiText(e,on?'check':'market',on?'السوق المختار: '+pickedMarket.m:'اختر السوق اللي أنت فيه من القائمة'); $('startVisit').classList.toggle('dim',!on); }
function renderMarkets(){
  const box=$('mkList');
  const q=norm($('mkSearch').value);
  if(!MARKETS.length){
    // free mode: previous markets as quick picks
    const prev=LS.get('markets',[]).filter(m=>!q||norm(m).includes(q)).slice(0,15);
    box.innerHTML = prev.map((m,i)=>`<div class="mk ${pickedMarket&&pickedMarket.m===m?'on':''}" data-i="${i}">${esc(m)} <small>· سابق</small></div>`).join('') ||
      `<div class="mk" style="cursor:default;color:var(--muted)">اكتب اسم السوق في الخانة أعلاه</div>`;
    box.querySelectorAll('.mk[data-i]').forEach(el=>el.addEventListener('click',()=>{ pickedMarket={m:prev[+el.dataset.i]}; $('mkSearch').value=pickedMarket.m; renderMarkets(); }));
    updPick(); return;
  }
  const sup=''; let LC=String((LS.get('empOk',null)||{}).city||'').trim().toLowerCase(); const rc_=regionCities().map(c=>String(c).trim().toLowerCase()); if(!rc_.includes(LC)) LC='';
  const LSUP=String((LS.get('empOk',null)||{}).sup||'').trim().toLowerCase();
  if(LSUP && LC && !MARKETS.some(m=>String(m.s).trim().toLowerCase()===LSUP&&String(m.c).trim().toLowerCase()===LC)) LC='';
  const LMK=mkLocked()?myMk():null;
  const list=(LMK? MARKETS.filter(m=>LMK.includes(m.m)&&(!q||norm([m.m,m.c,m.cu,m.ch,m.s].join(' ')).includes(q)))
    : MARKETS.filter(m=>(!LSUP||String(m.s).trim().toLowerCase()===LSUP)&&(!LC||String(m.c).trim().toLowerCase()===LC)&&(!sup||m.s===sup)&&(!q||norm([m.m,m.c,m.cu,m.ch,m.s].join(' ')).includes(q)))).slice(0,60);
  const SPO=spMarketObjs().filter(m=>!q||norm([m.m,m.c,m.cu,m.ch,m.s].join(' ')).includes(q)).filter(m=>!list.some(x=>x.m===m.m));
  list.push(...SPO);
  if(pickedMarket && !list.some(x=>x.m===pickedMarket.m)) pickedMarket=null;
  if(LMK && LMK.length===1 && !pickedMarket && list.length===1) pickedMarket=list[0];
  const profile=LS.get('empOk',null);
  const assigned=Array.isArray(profile?.mk)?profile.mk:[];
  const covers=Array.isArray(profile?.cov)?profile.cov:[];
  box.innerHTML = list.map((m,i)=>{
    const selected=pickedMarket?.m===m.m, isCoverage=covers.includes(m.m); const kind=isCoverage?'coverage':assigned.includes(m.m)?'primary':'';
    const role=kind==='coverage'?(LANG==='en'?'I cover for a colleague':'أغطيه عن زميل'):kind==='primary'?(LANG==='en'?'My primary market':'سوقي الأساسي'):'';
    const parts=[m.c,m.ch,m.s,m.sp&&m.sp.out?'خارج التغطية':''].filter(Boolean);
    return `<div class="mk yxVisitMarket ${selected?'on':''}" data-i="${i}" role="button" tabindex="0" aria-pressed="${Boolean(selected)}"><div><b class="yw-market-name" title="${esc(m.m)}">${esc(m.m)}</b><small class="yw-meta" title="${esc([...parts,role].filter(Boolean).join(' · '))}">${role?`<span data-role="${kind}">${role}</span>${parts.length?' · ':''}`:''}${parts.map(esc).join(' · ')}</small>${m.sp?` <span class="badge s-60" style="padding:0 8px">🧾 ${esc(m.sp.title)} حتى ${esc(m.sp.to)}</span>`:''}</div><span class="yw-market-radio" aria-hidden="true"></span></div>`;
  }).join('') ||
    `<div class="mk" style="cursor:default;color:var(--muted)">لا يوجد سوق مطابق</div>`;
  box.querySelectorAll('.mk[data-i]').forEach(el=>{
    el.addEventListener('click',()=>{pickedMarket=list[+el.dataset.i];renderMarkets();});
    el.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;e.preventDefault();const i=+el.dataset.i;el.click();box.querySelectorAll('.mk[data-i]')[i]?.focus();});
  });
  renderMkReq(); updPick();
}
$('mkSearch').addEventListener('input',()=>{ if(!MARKETS.length) pickedMarket=null; renderMarkets(); });
$('supervisor').addEventListener('change',()=>{ pickedMarket=null; renderMarkets(); });
// ---------- markets lock (first market sticks; add/change by supervisor approval) ----------
const myMk = () => { const L=LS.get('empOk',null); return L&&Array.isArray(L.mk)?L.mk:null; };
const mkLocked = () => { const mk=myMk(); return !!(MARKETS.length && mk && mk.length); };
const mySp = () => { const L=LS.get('empOk',null); return L&&Array.isArray(L.sp)?L.sp:[]; };
function spMarketObjs(){ return mySp().map(x=>{ const m=MARKETS.find(y=>y.m===x.m); return Object.assign({}, m||{m:x.m,c:x.c||'',s:x.s||'',ch:'',cu:''}, {sp:x}); }); }
let mkReqPick=null, mkPollT=null;
function setMyMk(mk, reqs, sp, cov){
  const L=LS.get('empOk',null); if(!L) return; if(Array.isArray(cov)) L.cov=cov;
  const before=Array.isArray(L.mk)?L.mk:[]; L.mk=Array.isArray(mk)?mk:[]; LS.set('empOk',L);
  if(reqs) LS.set('mkReqs',reqs);
  if(sp){ const bs=(L.sp||[]).map(x=>x.m); L.sp=sp; LS.set('empOk',L); const nw=sp.filter(x=>!bs.includes(x.m)).map(x=>x.m); if(nw.length) toast('🧾 طلب خاص: صار عندك '+nw.length+' سوق للجرد'); }
  const added=L.mk.filter(m=>!before.includes(m));
  if(before.length && added.length) toast('✓ وافق المشرف — السوق صار عندك: '+added.join('، '));
}
async function refreshMyMk(){
  const L=LS.get('empOk',null); if(!L||!L.code||!navigator.onLine||window.SUPMODE) return;
  try{ const r=await run('myMarkets',PIN,L.emp,L.code); const prev=covVisit();setMyMk(r.mk,r.reqs,r.sp||[],r.cov); renderMarkets();if(prev!==covVisit()){CHK=[];chkFor='';loadChecklist();} }catch(e){}
  startMkPoll();
}
function startMkPoll(){
  clearInterval(mkPollT); mkPollT=null;
  if(LS.get('mkReqs',[]).length) mkPollT=setInterval(()=>{ if(!document.hidden) refreshMyMk(); },45000);
}
document.addEventListener('visibilitychange',()=>{ if(!document.hidden && booted) refreshMyMk(); });
// The additional-market choices come only from the authenticated request catalog.
let yxMkReqScope={seq:0,state:'idle',items:[],key:''},yxMkReqSending=false;
const yxMkReqText=(ar,en)=>document.documentElement.lang==='en'?en:ar;
const yxMkReqKey=()=>{const l=LS.get('empOk',null);return !l||window.SUPMODE?'':JSON.stringify([l.emp,window.YXLoginStore.get('ycx.ptok')||'']);};
const yxMkReqOpen=()=>!$('mkReqBox').classList.contains('hidden')&&!$('v-setup').classList.contains('hidden');
function yxMkReqClear(){yxMkReqScope={seq:yxMkReqScope.seq+1,state:'idle',items:[],key:''};mkReqPick=null;}
async function yxMkReqLoad(){
 const key=yxMkReqKey(),seq=yxMkReqScope.seq+1;
 mkReqPick=null;
 yxMkReqScope={seq,key,state:navigator.onLine&&key?'loading':'offline',items:[]};renderMkReq();
 if(yxMkReqScope.state!=='loading')return;
 try{
  const result=await run('additionalMarketOptions');
  if(seq!==yxMkReqScope.seq||!yxMkReqOpen()||key!==yxMkReqKey())return;
  if(!result||!['ready','profile'].includes(result.status)||!Array.isArray(result.markets)||(result.status==='profile'&&result.markets.length)||!result.markets.every(m=>m&&typeof m.m==='string'&&m.m&&typeof m.c==='string'&&m.c&&typeof m.ch==='string'&&typeof m.cu==='string')||new Set(result.markets.map(m=>m.m)).size!==result.markets.length)throw Error('invalid market choices');
  yxMkReqScope={seq,key,state:result.status,items:result.markets};
 }catch(_){if(seq!==yxMkReqScope.seq||!yxMkReqOpen()||key!==yxMkReqKey())return;yxMkReqScope={seq,key,state:navigator.onLine?'error':'offline',items:[]};}
 renderMkReq();
}
function renderMkReq(){
  const L=LS.get('empOk',null), lk=mkLocked();
  $('mkReqWrap').classList.toggle('hidden',!L||!MARKETS.length);
  yxmiText($('mkHint'),'market',(!MARKETS.length||!L)? '' : lk? 'أسواقك المثبتة ('+L.mk.length+') — لإضافة سوق أو تغييره اطلب من مشرفك تحت.' : 'ابدأ في سوق بدون موظف أساسي، أو اطلب تغطية السوق من المشرف.');
  const reqs=LS.get('mkReqs',[]);
  $('mkPending').innerHTML=reqs.map(r=>`<div class="hint" style="color:var(--orange);font-weight:700">⏳ بانتظار موافقة المشرف: ${r.type==='change'?esc(r.old)+' ← ':''}${esc(r.market)}</div>`).join('');
  if(!L||!MARKETS.length||!yxMkReqOpen()){yxMkReqClear();$('mkReqList').replaceChildren();$('mkReqSend').disabled=true;return;}
  if(yxMkReqScope.key&&yxMkReqScope.key!==yxMkReqKey())yxMkReqClear();
  if(!lk)$('mkReqType').value='add';
  $('mkReqType').querySelector('[value=change]').disabled=!lk;
  const t=$('mkReqType').value; $('mkReqOld').classList.toggle('hidden', t!=='change');
  const cur=$('mkReqOld').value;
  $('mkReqOld').innerHTML='<option value="">السوق اللي تبغى تغيّره</option>'+(L.mk||[]).map(m=>`<option ${m===cur?'selected':''}>${esc(m)}</option>`).join('');
  const q=norm($('mkReqSearch').value),pend=reqs.map(r=>r.market),ready=yxMkReqScope.state==='ready'&&navigator.onLine;
  const choices=ready?yxMkReqScope.items.filter(m=>!(L.mk||[]).includes(m.m)&&!pend.includes(m.m)):[];
  const list=choices.filter(m=>!q||norm([m.m,m.c,m.cu,m.ch].join(' ')).includes(q)).slice(0,40);
  $('mkReqSearch').disabled=!ready;
  const status=ready?(choices.length?yxMkReqText('لا يوجد سوق مطابق للبحث','No store matches your search'):yxMkReqText('ما فيه أسواق إضافية متاحة عند مشرفك في مدينتك','No additional stores are available under your supervisor in your city')):yxMkReqScope.state==='loading'?yxMkReqText('جارٍ تحميل أسواق مدينتك…','Loading stores in your city…'):yxMkReqScope.state==='profile'?yxMkReqText('بيانات المدينة أو المشرف غير مكتملة. راجع مشرفك.','City or supervisor information is incomplete. Check with your supervisor.'):!navigator.onLine?yxMkReqText('اتصل بالإنترنت لعرض الأسواق المتاحة','Connect to see available stores'):yxMkReqText('تعذّر تحميل الأسواق. أغلق الطلب وافتحه مرة ثانية.','Could not load available stores. Close the request and reopen it.');
  if(mkReqPick && !list.some(m=>m.m===mkReqPick.m)) mkReqPick=null;
  $('mkReqList').innerHTML=list.map((m,i)=>`<div class="mk ${mkReqPick&&mkReqPick.m===m.m?'on':''}" data-i="${i}"><b>${esc(m.m)}</b><br><small>${[m.c,m.ch].filter(Boolean).map(esc).join(' · ')}</small></div>`).join('')
    || `<div class="mk" role="status" style="cursor:default;color:var(--muted)">${esc(status)}</div>`;
  $('mkReqSend').disabled=yxMkReqSending||!ready||!mkReqPick;
  $('mkReqList').querySelectorAll('.mk[data-i]').forEach(el=>el.addEventListener('click',()=>{ mkReqPick=list[+el.dataset.i]; $('mkReqMsg').textContent=''; renderMkReq(); }));
}
$('mkReqToggle').addEventListener('click',()=>{ $('mkReqBox').classList.toggle('hidden');$('mkReqMsg').textContent='';if(yxMkReqOpen())void yxMkReqLoad();else renderMkReq(); });
window.addEventListener('offline',()=>{if(yxMkReqOpen()){yxMkReqClear();renderMkReq();}});
window.addEventListener('online',()=>{if(yxMkReqOpen())void yxMkReqLoad();});
['mkReqType','mkReqOld','mkReqSearch'].forEach(id=>$(id).addEventListener('input',renderMkReq));
$('mkReqSend').addEventListener('click',async()=>{
  const L=LS.get('empOk',null), msg=$('mkReqMsg'); if(!L) return; msg.className='hint err';
  const t=$('mkReqType').value, old=$('mkReqOld').value;
  if(t==='change'&&!old) return msg.textContent='اختر السوق اللي تبغى تغيّره';
  if(yxMkReqSending||yxMkReqScope.state!=='ready'||yxMkReqScope.key!==yxMkReqKey()||!mkReqPick||!yxMkReqScope.items.some(m=>m.m===mkReqPick.m)) return msg.textContent='اختر السوق المطلوب من القائمة';
  if(!navigator.onLine) return msg.textContent='تحتاج اتصال بالإنترنت لإرسال الطلب';
  yxMkReqSending=true;$('mkReqSend').disabled=true;
  try{ await run('requestMarket',PIN,L.emp,L.code,t,mkReqPick.m,old,$('mkReqKind').value); mkReqPick=null; $('mkReqSearch').value=''; await refreshMyMk(); $('mkReqBox').classList.add('hidden'); msg.className='hint ok'; msg.textContent='✓ أُرسل الطلب للمشرف — يظهر السوق عندك أول ما يوافق'; toast('✓ أُرسل الطلب لمشرفك'); }
  catch(e){msg.textContent=errMsg(e);if(e?.rpcCode==='42501'&&yxMkReqOpen())void yxMkReqLoad();}
  finally{yxMkReqSending=false;renderMkReq();}
});
// ---------- supervisor mode ----------
let SUP=null; LS.set('sup',null); // وضع المشرف لا يُحفظ على الجهاز
if(window.SUPMODE){ $('supCard').classList.remove('hidden'); $('supBox').classList.remove('hidden'); }
function renderSup(){
  $('tabSup').classList.toggle('hidden',!SUP);
  if(!SUP && curTab==='sup') showTab('entry');
  $('supToggle').textContent = SUP? '👤 وضع المشرف: '+SUP.name : '👤 دخول المشرف';
  $('supLogin').classList.toggle('hidden',!!SUP); $('supPanel').classList.toggle('hidden',!SUP);
  if(!SUP) return;
  $('supWho').textContent='✓ مسجّل كمشرف: '+SUP.name+' — الباركودات والأصناف اللي تضيفها تُعتمد مباشرة.';
  const cities=[...new Set(MARKETS.filter(m=>SUP.region==='all'||m.s===SUP.name).map(m=>m.c).filter(Boolean))].sort();
  $('nmCity').innerHTML=cities.map(c=>`<option>${esc(c)}</option>`).join('');
  const sups=supList(), mySup=SUP.region==='all'?'':SUP.name;
  $('pSup').innerHTML=(mySup?'':'<option value="">اختر المشرف</option>')+sups.filter(s=>!mySup||s===mySup).map(s=>`<option ${s===mySup?'selected':''}>${esc(s)}</option>`).join('');
  $('pSup').disabled=!!mySup; fillPCity();
  $('nmSup').innerHTML=supList().map(s=>`<option ${s===SUP.name?'selected':''}>${esc(s)}</option>`).join('');
  $('nmSup').disabled=SUP.region!=='all';
}
function fillPCity(){
  const sp=$('pSup').value;
  const cities=[...new Set(MARKETS.filter(m=>!sp||m.s===sp).map(m=>m.c).filter(Boolean))].sort();
  $('pCity').innerHTML=cities.map(c=>`<option>${esc(c)}</option>`).join('');
}
$('pSup').addEventListener('change',fillPCity);
$('supToggle').addEventListener('click',()=>{ $('supBox').classList.toggle('hidden'); renderSup(); });
$('supLoginBtn').addEventListener('click',async()=>{
  $('supErr').textContent='';
  try{ const r=await run('checkSup',$('supCode').value.trim(),PIN);
    if(!r){ $('supErr').textContent='الرمز غير صحيح'; return; }
    SUP={code:$('supCode').value.trim(),name:r.name,region:r.region}; $('supCode').value=''; SD=[]; renderSup(); toast('تم الدخول كمشرف ✓'); showTab('sup');
  }catch(e){ $('supErr').textContent='تعذّر التحقق — تأكد من النت'; }
});
$('pAdd').addEventListener('click',async()=>{
  const p={emp:$('pNum').value.replace(/\s/g,''), name:$('pName').value.trim(), city:$('pCity').value, sup:$('pSup').value};
  if(!p.sup){ $('pMsg').className='hint err'; $('pMsg').textContent='اختر مشرف المروج'; return; }
  if(!p.emp||!p.name){ $('pMsg').className='hint err'; $('pMsg').textContent='اكتب الرقم الشخصي والاسم'; return; }
  $('pAdd').disabled=true;
  try{ const r=await run('addPromoter',p,PIN,SUP.code); PR=[]; try{ loadProm(); }catch(_){} $('pMsg').className='hint ok'; $('pMsg').innerHTML='✓ تمت إضافة '+esc(p.name)+' — <b style="font-size:18px">الرمز السري: '+esc(r.code)+'</b> (أعطه للمروج)'; $('pNum').value=''; $('pName').value=''; }
  catch(e){ $('pMsg').className='hint err'; $('pMsg').textContent='تعذّرت الإضافة: '+String(e&&e.message||e).replace(/^Error:\s*/,'').slice(0,80); }
  finally{ $('pAdd').disabled=false; }
});
$('supOut').addEventListener('click',()=>supLogout());
$('nmAdd').addEventListener('click',async()=>{
  const m={m:$('nmName').value.trim(), c:$('nmCity').value, ch:$('nmCh').value, s:$('nmSup').value, cu:''};
  if(!m.m){ $('nmName').focus(); return; }
  if(MARKETS.some(x=>norm(x.m)===norm(m.m))){ $('nmMsg').className='hint err'; $('nmMsg').textContent='هذا السوق موجود مسبقاً'; return; }
  $('nmAdd').disabled=true;
  try{ await run('addMarket',m,PIN,SUP.code); MARKETS.push(m); $('nmName').value=''; buildSetup(); $('supervisor').value=m.s; $('mkSearch').value=m.m; renderMarkets(); renderSup(); $('nmMsg').className='hint ok'; $('nmMsg').textContent='✓ تمت إضافة السوق: '+m.m; }
  catch(e){ $('nmMsg').className='hint err'; $('nmMsg').textContent='تعذّرت الإضافة: '+String(e&&e.message||e).slice(0,80); }
  finally{ $('nmAdd').disabled=false; }
});

$('startVisit').addEventListener('click',async()=>{
  const err=$('setupErr'); err.textContent='';
  if($('startVisit').disabled)return;
  const previousVisit=yxVisitKey(visit());
  const L=LS.get('empOk',null); if(!L){ renderLogin(); return; }
  const emp=L.emp, promoter=L.name;
  let v;
  if(MARKETS.length){
    if(!pickedMarket) return err.textContent='اختر السوق من القائمة.';
    if(!pickedMarket.sp && (!mkLocked() || !myMk().includes(pickedMarket.m))){
      const sb=$('startVisit'); sb.disabled=true;
      try{ const r=await run('claimMarket',PIN,L.emp,L.code,pickedMarket.m); setMyMk(r.mk); }
      catch(e){ err.textContent=navigator.onLine? errMsg(e) : 'تحتاج اتصال بالإنترنت لتثبيت أول سوق.'; refreshMyMk(); return; }
      finally{ sb.disabled=false; }
    }
    v={promoter, market:pickedMarket.m, supervisor:pickedMarket.s||'', supCode:pickedMarket.sv||'', city:pickedMarket.c||'', channel:pickedMarket.ch||'', chain:pickedMarket.cu||''};
  } else {
    const market=$('mkSearch').value.trim(), sup=$('supervisorTxt').value.trim();
    if(!market) return err.textContent='اكتب اسم السوق.';
    v={promoter, market, supervisor:sup, supCode:'', city:'', channel:'', chain:''};
    const ms=LS.get('markets',[]); if(!ms.includes(market)){ ms.unshift(market); LS.set('markets',ms.slice(0,40)); }
  }
  v.startedAt=new Date().toISOString(); v.emp=emp;
  const startBtn=$('startVisit');startBtn.disabled=true;
  try{await yxVaPrepare(v);}finally{startBtn.disabled=false;}
  if(String(LS.get('empOk',null)?.emp||'')!==String(emp)||previousVisit!==yxVisitKey(visit()))return;
  if(LS.get('emp','')!==emp){ LS.set('emp',emp); mine=[]; loadMine(); }
  LS.set('promoter',promoter); LS.set('supervisor',v.supervisor); LS.set('visit',v);
  void yxVaRefresh(v,true);
  renderVisitBar(); showTab(location.hash==='#msgs'&&LS.get('empOk',null)?'msgs':'entry'); loadChecklist(); mgUnread(); setTimeout(()=>$('code').focus(),50);
});
$('finishVisit').addEventListener('click',async()=>{
  const b=$('finishVisit'); const v=visit(); if(!v) return;
  if(b.disabled)return;
  if(!yxVisitOwner()){yxVisitRequireSignIn();return;}
  if(!await yxFinishAsk(v.market))return;
  const active=visit(); if(!active||active.market!==v.market||active.startedAt!==v.startedAt||active.emp!==v.emp)return;
  if(!yxVisitOwner()){yxVisitRequireSignIn();return;}
  b.disabled=true; b.textContent=yxVisitEnglish()?'Finishing…':'جارِ الإرسال…';let closing=false;const vkey=yxVisitKey(v);
  try{
    if(!navigator.onLine||!await yxQInit()){toast(yxQStr().net);return;}
    await flushQueue(true);await yxQRefresh();
    if(!yxVisitOwner()){yxVisitRequireSignIn();return;}
    if(yxVisitKey(visit())!==vkey||!yxVisitOwner())return;closing=await yxOutbox.beforeFinish(yxVisitOwner(),vkey,e=>yxQSameVisit(e,v));if(!closing){toast('فيه إدخالات ما انرسلت — راجعها قبل إنهاء الزيارة');return;}if(yxVisitKey(visit())!==vkey||!yxVisitOwner())return;
    if(!v.yxFinishKey){const a=crypto.getRandomValues(new Uint8Array(16));a[6]=(a[6]&15)|64;a[8]=(a[8]&63)|128;const h=Array.from(a,x=>x.toString(16).padStart(2,'0')).join('');v.yxFinishKey=[h.slice(0,8),h.slice(8,12),h.slice(12,16),h.slice(16,20),h.slice(20)].join('-');LS.set('visit',v);}
    const r=await run('finishVisit',{finishKey:v.yxFinishKey,_yxVisitAudit:v._yxVisitAudit,market:v.market, city:v.city||'', supervisor:v.supervisor||'', promoter:v.promoter, device:DEVICE, emp:v.emp||LS.get('emp',''), code:EC()}, PIN);
    if(r?.ok!==true)throw Error('Finish not confirmed');
    toast(r.sent? 'تم إرسال تقرير السوق للمشرف ✓' : 'تم إنهاء الزيارة ✓');
    LS.set('visit',null); yxVisitMineFilter=null; showDayAlert([]); pickedMarket=null; $('mkSearch').value=''; buildSetup(); renderLogin(); showTab('entry'); window.scrollTo({top:0});
  }catch(e){
    if(isEmpErr(e)&&(e.rpcCode==='42501'||e.status===401||e.status===403)){yxVisitRequireSignIn();return;}
    toast(isPinErr(e)?'الرقم السري غير صحيح':'تعذّر الإرسال — تأكد من النت وحاول مرة ثانية');
  }
  finally{ if(closing)try{await yxOutbox.afterFinish(vkey);}catch(_){}b.disabled=false; b.textContent=yxVisitEnglish()?'Finish visit':'إنهاء الزيارة'; }
});
function renderVisitBar(){
  const v=visit(); if(!v) return;
  $('vbMarket').textContent=v.market;
  renderVisitList();
}

// ---------- item lookup ----------
let current=null;
function qtyUnits(it){
  // show only the unit boxes the item has a barcode for; all three if it has none
  const has={qCs:!!it.cs,qOu:!!it.ou,qPc:!!it.pc};
  const any=has.qCs||has.qOu||has.qPc;
  Object.keys(has).forEach(id=>{ const b=$(id)&&$(id).closest('.qbox'); if(!b) return; const show=!any||has[id]; b.classList.toggle('hidden',!show); if(!show) $(id).value=''; });
  const q=document.querySelector('.qty'); if(q) q.style.gridTemplateColumns='repeat('+(any?Object.values(has).filter(Boolean).length:3)+',1fr)';
}
let fourSelection=0,fourAutoLotDate='';
function fourRenderItem(it,via){
 const box=$('itemBox'),make=(tag,cls,text)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(text!=null)el.textContent=text;return el;};
 const base=make('div','desc');base.innerHTML=itn(it.desc,it.sku);
 const a=base.querySelector('.ar'),e=base.querySelector('.en');if(a&&e&&a.textContent.trim()===e.textContent.trim()){base.classList.add('sameName');(yxEntryEn()?a:e).setAttribute('data-four-hide','');}
 const cat=make('span','metaCat',it.cat);cat.title=it.cat;
 const meta=make('div','itemMeta');const sku=make('span','metaSku','SKU ');sku.dir='ltr';sku.append(make('bdi','',it.sku));
 const unit={'باركود الحبة':['حبة','piece'],'باركود الأوتر':['أوتر','outer'],'باركود الكرتون':['كرتون','carton']}[via];
 const matches=unit?yxEntryText('تم التعرّف '+unit[0],'Matched '+unit[1]+' barcode'):via==='كود SKU'?yxEntryText('تم التعرّف عبر SKU','Matched by SKU'):'';
 if(matches){meta.append(sku);}else{const dot=make('span','itemDot','·');dot.setAttribute('aria-hidden','true');meta.append(cat,dot,sku);}
 const open=box.querySelector('.itemCodes')?.open;
 box.replaceChildren(base,meta);
 if(matches){const row=make('div','itemRecognitionRow'),m=make('div','itemMatch'),check=make('span','','✓');check.setAttribute('aria-hidden','true');m.append(check,make('span','',matches));row.append(m,cat);box.append(row);}
 const codes=[[it.cs,'كرتون','Carton'],[it.ou,'أوتر','Outer'],[it.pc,'حبة','Piece']].filter(x=>x[0]);
 if(codes.length){const det=make('details','itemCodes'),summary=make('summary','',yxEntryText('باركود الوحدات','Unit barcodes')),rows=make('dl','codeRows');summary.append(make('span','itemCount','('+codes.length+')'));det.append(summary,rows);for(const [value,ar,en] of codes){const row=make('div','codeRow'),dd=make('dd',''),n=make('bdi','',value);n.dir='ltr';dd.append(n);row.append(make('dt','',yxEntryText(ar,en)),dd);rows.append(row);}det.open=!!open;box.append(det);}
 box.append(make('div','hint yxDupDateHint',yxEntryText('أدخل تاريخ الانتهاء من العبوة','Enter the expiry date from the pack')));
}
function fourOcrLabel(){return [document.createTextNode(yxEntryText('صوّر تاريخ الانتهاء','Photograph expiry date'))];}
function fourLocalize(){
 $('batch').placeholder=yxEntryText('يعبّي التاريخ تلقائيًا','Fills expiry automatically');
 $('batch').setAttribute('aria-label',yxEntryText('رقم التشغيلة (اختياري)','Lot number (optional)'));
 $('fourManual').textContent=yxEntryText('إدخال يدوي أو بحث','Manual entry or search');
 $('code').placeholder=yxEntryText('باركود أو SKU أو اسم الصنف','Barcode, SKU or name');
 const gallery=yxEntryText('تحميل من الاستديو','Choose barcode photo');$('fourGallery').title=gallery;$('scanGal').setAttribute('aria-label',gallery);
 $('scanFile').setAttribute('aria-label',yxEntryText('افتح الكاميرا لتصوير الباركود','Take a barcode photo'));
 for(const [id,ar,en] of [['qCs','كرتون','Carton'],['qOu','أوتر','Outer'],['qPc','حبة','Piece']])$(id).setAttribute('aria-label',yxEntryText(ar,en));
}

function showItem(it, via){
  fourSelection++; $('batch').value=''; fourAutoLotDate=''; batchSrc='';
  // Switching products must not reuse a hidden lot or its automatically filled expiry.
  $('expiry').value=''; $('fourPresetCheck').hidden=true;
  lastScanFile=null; $('ocrSame').classList.add('hidden');
  current=it;
  yxl.reset();
  $('results').innerHTML='';
  $('itemBox').classList.remove('hidden');
  fourRenderItem(it,via);
  $('codeHint').textContent=''; $('ocrHint').textContent='';
  qtyUnits(it);
  checkBatch();
  yxDupStart(it);
}
function viaName(it, c){ return c===it.sku?'كود SKU':c===it.cs?'باركود الكرتون':c===it.ou?'باركود الأوتر':c===it.pc?'باركود الحبة':''; }
function lookupDigits(digits){
  const tries=[digits, digits.replace(/^0+/,''), digits.length===12?'0'+digits:null].filter(Boolean);
  for(const t of tries){ const h=CODE.get(t); if(h&&h.length) return {hits:h, code:t}; }
  return {hits:[], code:digits};
}
let yxEntryMethod='manual';
async function find(method='manual'){
  await ready;
  yxEntryMethod=['live','photo','gallery'].includes(method)?method:'manual';
  const q=$('code').value.trim();
  yxDupReset();current=null; $('itemBox').classList.add('hidden'); $('results').innerHTML='';
  if(!q){ $('codeHint').textContent=''; return; }
  const digits=q.replace(/\s/g,'');
  if(/^\d+$/.test(digits)){
    const {hits,code}=lookupDigits(digits);
    if(hits.length===1){ const it=ITEMS[hits[0]]; showItem(it, viaName(it,code)); return; }
    let list = hits.map(i=>ITEMS[i]);
    if(list.length){ renderResults(list,'هذا الباركود مسجّل لأكثر من صنف — اختر الصحيح:'); return; }
    if([8,12,13,14].includes(digits.length)){
      if(validGTIN(digits)) return newBarcode(digits);
      $('codeHint').className='hint err';
      $('codeHint').textContent='❌ الرقم غلط — الباركود ناقص أو فيه رقم مكتوب خطأ. تأكد منه أو امسحه بالكاميرا.';
      return;
    }
    list = ITEMS.filter(it=>[it.sku,it.cs,it.ou,it.pc].some(c=>c && c.includes(digits))).slice(0,8);
    renderResults(list,'');
    return;
  }
  const words=q.toLowerCase().split(/\s+/).filter(Boolean);
  renderResults(ITEMS.filter(it=>words.every(w=>(it.desc+' '+(it.ar||'')).toLowerCase().includes(w))).slice(0,10),'');
}
function validGTIN(d){
  const n=d.split('').map(Number), chk=n.pop(); let s=0;
  n.reverse().forEach((x,i)=>{ s+= x*(i%2===0?3:1); });
  return (10-(s%10))%10===chk;
}
function newBarcode(code){
  $('codeHint').className='hint';
  $('codeHint').innerHTML='🆕 <b>باركود صحيح لكنه غير مسجّل في القائمة</b> — حدّد الصنف' + (SUP?' (أنت مشرف: يُعتمد مباشرة).':'، ويُرسل للمشرف للموافقة.');
  $('results').innerHTML=`<div class="item" style="background:var(--warn2);border-color:var(--bd5)">
    <div class="row"><div><label>الباركود</label><input value="${esc(code)}" disabled style="direction:ltr;text-align:right"></div>
      <div><label for="nbKind">هذا الباركود على</label><select id="nbKind"><option value="حبة">حبة</option><option value="أوتر">أوتر</option><option value="كرتون">كرتون</option></select></div></div>
    <label for="nbSearch">ابحث عن الصنف بالاسم واختره</label>
    <input id="nbSearch" placeholder="مثال: nescafe gold 200" autocomplete="off">
    <div id="nbRes"></div>
    <div class="or">أو إذا الصنف نفسه غير موجود في القائمة</div>
    <div class="nbx"><b>تسجيل صنف جديد</b>
      <label for="nbEn">اسم الصنف بالإنجليزي (الماركة + المنتج)</label>
      <input id="nbEn" placeholder="NESCAFE GOLD" autocomplete="off" autocapitalize="characters" spellcheck="false" style="direction:ltr;text-align:left;text-transform:uppercase">
      <div class="row"><div><label for="nbCnt">عدد الحبات في الكرتون</label><input id="nbCnt" type="number" inputmode="numeric" min="1" max="999" placeholder="12" style="direction:ltr"></div>
        <div><label for="nbSz">حجم الحبة</label><div style="display:flex;gap:6px"><input id="nbSz" type="number" inputmode="decimal" min="0" step="any" placeholder="95" style="direction:ltr;flex:1;min-width:0"><select id="nbU" style="width:74px;direction:ltr"><option>g</option><option>kg</option><option>ml</option><option>L</option></select></div></div></div>
      <div id="nbMsg" class="hint"></div><div id="nbPrev" class="prev" style="display:none"></div>
      <button class="btn sec" id="nbNew" disabled style="margin-top:8px;width:100%">سجّل كصنف جديد</button></div>
  </div>`;
  const report = async (it, newName)=>{
    const v=visit()||{};
    try{
      const r=await run('reportBarcode',{code, kind:$('nbKind').value, sku: newName?'':it.sku, desc: newName?'':it.desc, newName: newName||'', cnt:newName?($('nbCnt').value||''):'', size:newName?(($('nbSz').value||'')+($('nbU').value||'')):'', promoter:v.promoter||'', market:v.market||'', city:v.city||''}, PIN, SUP?SUP.code:'');
      if(r && r.status==='معتمد') toast('تمت الإضافة واعتمادها ✓');
      else { toast('أُرسل للمشرف للموافقة ⏳'); $('codeHint').className='hint'; $('codeHint').textContent='⏳ هذا الباركود بانتظار موافقة المشرف — تقدر تكمل تسجيل الصنف الآن، ويصير معروف للكل بعد الموافقة.'; }
    }catch(e){ toast('تعذّر إرسال الباركود — تأكد من النت'); }
  };
  $('nbSearch').addEventListener('input',()=>{
    const w=$('nbSearch').value.toLowerCase().split(/\s+/).filter(Boolean);
    const list = w.length? ITEMS.filter(it=>w.every(x=>(it.desc+' '+(it.ar||'')).toLowerCase().includes(x)||it.sku.includes(x))).slice(0,8) : [];
    $('nbRes').innerHTML=list.map((it,i)=>`<div class="res" data-i="${i}"><div style="font-weight:700">${itn(it.desc,it.sku)}</div><small>${esc(it.cat)} · SKU ${esc(it.sku)}</small></div>`).join('');
    $('nbRes').querySelectorAll('.res').forEach(el=>el.addEventListener('click',()=>{
      const it=list[+el.dataset.i]; const i=ITEMS.indexOf(it); CODE.set(code,[i]); report(it,''); showItem(it,'باركود جديد'); }));
  });
  const nbCheck=()=>{
    const raw=$('nbEn').value; const nm=raw.toUpperCase().replace(/\s+/g,' ').trim();
    const cnt=$('nbCnt').value.trim(), sz=$('nbSz').value.trim(), u=$('nbU').value;
    let err='';
    if(ARX.test(raw)) err='اكتب الاسم بالإنجليزي فقط';
    else if(/[^A-Z0-9 &\x27.\-+\/%()]/.test(nm)) err='اكتب الاسم بالإنجليزي فقط';
    else if(/\d+\s*[xX*]\s*\d|\d\s*(G|KG|ML|L|GM|GR)\b/.test(nm)) err='لا تكتب الحجم في الاسم — استخدم الخانات تحت';
    else if(nm.replace(/[^A-Z]/g,'').length<3) err=nm?'الاسم قصير':'';
    else if(!/^\d{1,3}$/.test(cnt)||+cnt<1) err='حدد عدد الحبات في الكرتون';
    else if(!/^\d{1,5}(\.\d{1,2})?$/.test(sz)||+sz<=0) err='حدد حجم الحبة';
    const full = err ? '' : nm+' '+(+cnt)+'x'+(+sz)+u;
    const dup = full && ITEMS.some(it=>String(it.desc).toUpperCase().replace(/\s+/g,' ').trim()===full);
    $('nbMsg').className = err||dup ? 'hint err' : 'hint ok';
    $('nbMsg').textContent = dup ? 'الصنف موجود في القائمة — اختره من البحث فوق' : (err || 'الاسم سيُسجّل هكذا:');
    $('nbPrev').style.display = full ? '' : 'none'; $('nbPrev').textContent = full;
    $('nbNew').disabled = !full || dup;
    return full && !dup ? full : '';
  };
  ['nbEn','nbCnt','nbSz','nbU'].forEach(id=>$(id).addEventListener('input',nbCheck));
  $('nbNew').addEventListener('click',()=>{
    const name=nbCheck(); if(!name){ $('nbEn').focus(); return; }
    const kd=$('nbKind').value; const it={cat:'جديد',sku:'NEW-'+code,desc:name,cs:kd==='كرتون'?code:'',ou:kd==='أوتر'?code:'',pc:kd==='حبة'?code:''}; ITEMS.push(it); CODE.set(code,[ITEMS.length-1]);
    report(it,name); showItem(it,'صنف جديد');
  });
  setTimeout(()=>$('nbSearch').focus(),50);
}
function renderResults(list, title){
  if(!list.length){ $('codeHint').className='hint err'; $('codeHint').textContent='الصنف غير موجود في القائمة. تأكد من الكود أو ابحث بالاسم.'; return; }
  $('codeHint').className='hint';
  $('codeHint').textContent = title || `نتائج (${list.length}) — اختر الصنف:`;
  $('results').innerHTML = list.map((it,i)=>`<div class="res" data-i="${i}"><div style="font-weight:700">${itn(it.desc,it.sku)}</div><small>${esc(it.cat)} · SKU ${esc(it.sku)}</small></div>`).join('');
  $('results').querySelectorAll('.res').forEach(el=>el.addEventListener('click',()=>showItem(list[+el.dataset.i],'')));
}
$('findBtn').addEventListener('click',find);
$('code').addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); find(); }});

// ---------- barcode scanning (photo) ----------
let zxingP=null;
function loadZXing(){
  if(window.ZXing) return Promise.resolve();
  if(!zxingP) zxingP=new Promise((res,rej)=>{ const s=document.createElement('script'); s.src='/lib/index.min.js'; s.onload=res; s.onerror=()=>{zxingP=null;rej();}; document.head.appendChild(s); });
  return zxingP;
}
// warm up the decoder in the background
setTimeout(()=>{ if(!('BarcodeDetector' in window)) loadZXing().catch(()=>{}); },1500);
function loadImg(file){ return new Promise((res,rej)=>{ const u=URL.createObjectURL(file); const im=new Image(); im.onload=()=>{res(im);}; im.onerror=rej; im.src=u; }); }
function canvasOf(img, maxSide, rotate, crop){
  crop=crop||1;
  const sw=img.naturalWidth*crop, sh=img.naturalHeight*crop, sx=(img.naturalWidth-sw)/2, sy=(img.naturalHeight-sh)/2;
  const s=Math.min(1, maxSide/Math.max(sw,sh));
  const w=Math.round(sw*s), h=Math.round(sh*s);
  const c=document.createElement('canvas'); const ctx=c.getContext('2d',{willReadFrequently:true});
  if(rotate){ c.width=h; c.height=w; ctx.translate(h,0); ctx.rotate(Math.PI/2); } else { c.width=w; c.height=h; }
  ctx.drawImage(img,sx,sy,sw,sh,0,0,w,h); return c;
}
async function decodeImage(img){
  if('BarcodeDetector' in window){
    try{
      const det=new BarcodeDetector({formats:['ean_13','ean_8','upc_a','upc_e','itf','code_128','code_39','data_matrix','qr_code']});
      const r=await det.detect(canvasOf(img,1600,false));
      if(r && r.length) return r[0].rawValue;
    }catch(e){}
  }
  await loadZXing();
  const Z=window.ZXing;
  const hints=new Map();
  hints.set(Z.DecodeHintType.POSSIBLE_FORMATS,[Z.BarcodeFormat.EAN_13,Z.BarcodeFormat.EAN_8,Z.BarcodeFormat.UPC_A,Z.BarcodeFormat.UPC_E,Z.BarcodeFormat.ITF,Z.BarcodeFormat.CODE_128,Z.BarcodeFormat.CODE_39,Z.BarcodeFormat.DATA_MATRIX,Z.BarcodeFormat.QR_CODE]);
  hints.set(Z.DecodeHintType.TRY_HARDER,true);
  const reader=new Z.MultiFormatReader(); reader.setHints(hints);
  const plans=[[1400,1],[1400,0.55],[1400,0.3],[900,1],[2200,1]];
  for(const [size,crop] of plans){
    for(const rot of [false,true]){
      const c=canvasOf(img,size,rot,crop); const {data,width,height}=c.getContext('2d').getImageData(0,0,c.width,c.height);
      const lum=new Uint8ClampedArray(width*height);
      for(let i=0,j=0;i<lum.length;i++,j+=4) lum[i]=(data[j]*299+data[j+1]*587+data[j+2]*114)/1000;
      const src=new Z.RGBLuminanceSource(lum,width,height);
      for(const Bin of [Z.HybridBinarizer,Z.GlobalHistogramBinarizer]){
        try{ return reader.decode(new Z.BinaryBitmap(new Bin(src))).getText(); }catch(e){ reader.reset(); }
      }
    }
  }
  return null;
}
let lastScanFile=null;
async function onScanPick(e){
  const f=e.target.files&&e.target.files[0]; e.target.value='';
  if(!f) return;
  lastScanFile=null; $('ocrSame').classList.add('hidden');
  const txt=$('scanTxt'); const old=txt.textContent; txt.innerHTML='<span class="busy"></span> جارِ قراءة الباركود…';
  try{
    await ready;
    const img=await loadImg(f);
    const code=await decodeImage(img);
    URL.revokeObjectURL(img.src);
    if(!code){ $('codeHint').className='hint err'; $('codeHint').textContent='ما قدرنا نقرأ الباركود. صوّره قريب وواضح وبدون انعكاس، أو اكتب الرقم.'; return; }
    if(navigator.vibrate) try{navigator.vibrate(60);}catch(_){}
    const g=parseGS1(code);
    if(g && g.gtin){
      $('code').value=g.gtin.replace(/^0/,'');
      await find(e.target.id==='scanGal'?'gallery':'photo');
      if(current && !g.batch && !g.expiry) offerSame(f);
      if(current){
        if(g.batch){ $('batch').value=g.batch; batchSrc='GS1'; }
        if(g.expiry){ $('expiry').value=g.expiry; }
        if(g.batch||g.expiry){ if((BATCH[current.sku]||{})[g.batch]) checkBatch(); else updateExpHint('✓ تم قراءة التشغيلة والتاريخ من رمز GS1'); }
      }
      return;
    }
    $('code').value=code.replace(/\D/g,'')||code;
    await find(e.target.id==='scanGal'?'gallery':'photo');
    if(current) offerSame(f);
  }catch(err){ $('codeHint').className='hint err'; $('codeHint').textContent='تعذّر قراءة الصورة، حاول مرة أخرى أو اكتب الرقم.'; }
  finally{ txt.textContent=old; }
}
$('scanFile').addEventListener('change',onScanPick);
$('scanGal').addEventListener('change',onScanPick);
// View-only camera controller: never submits or stores frames. The existing lookup and file scan remain available.
const yxEntryScanLimit=20000;
const yxEC={attempt:0,key:'',stream:null,reader:null,timer:0,deadline:0,busy:false,requesting:false,fromCamera:false,receipt:''};
const yxEntryEn=()=>document.documentElement.lang==='en';
const yxEntryText=(ar,en)=>yxEntryEn()?en:ar;
const yxEntryVideo=$('yxEntryCam').querySelector('video');
function yxEntryAllowed(){return !document.hidden&&!$('v-entry').classList.contains('hidden')&&!!yxVisitOwner()&&!covVisit();}
function yxEntryCameraButton(){
 const on=!!(yxEC.busy||yxEC.stream),b=$('yxEntryLive');
 b.querySelector('.fourLiveText').textContent=on?yxEntryText('إيقاف الكاميرا','Stop camera'):yxEntryText('مسح سريع','Quick scan');
 b.setAttribute('aria-label',on?yxEntryText('إيقاف الكاميرا','Stop camera'):yxEntryText('مسح سريع للباركود بالكاميرا المباشرة','Live barcode scan'));
 b.setAttribute('aria-expanded',String(!!yxEC.stream));
}
function yxEntryCloseCamera(){
 yxEC.attempt++;clearTimeout(yxEC.timer);clearTimeout(yxEC.deadline);yxEC.timer=0;yxEC.deadline=0;
 const r=yxEC.reader;yxEC.reader=null;if(r)try{r.reset()}catch(_){}
 if(yxEC.stream)yxEC.stream.getTracks().forEach(t=>t.stop());yxEC.stream=null;
 yxEC.busy=false;yxEntryVideo.pause();yxEntryVideo.srcObject=null;$('yxEntryCam').hidden=true;yxEntryStatus('','');yxEntryCameraButton();
}
function yxEntryStatus(ar,en){$('yxEntryCameraStatus').textContent=yxEntryText(ar,en);}
function yxEntryManualFocus(){yxEntryCloseCamera();yxEntryStatus('','');$('code').focus();$('code').scrollIntoView({block:'center'});}
function yxEntryShowReceipt(r){
 if(!r||covVisit()||r.market!==visit()?.market||r.emp!==yxVisitOwner())return;
 if(r.state==='sent'||r.state==='queued'){
  yxEC.receipt=r.key;$('yxEntrySaved').hidden=false;$('yxEntrySaved').dataset.state=r.state;
  $('yxEntrySavedText').textContent=r.state==='sent'?yxEntryText('تم الإرسال','Sent'):yxEntryText('محفوظ على الجهاز، بانتظار الإرسال','Saved on this device, waiting to send');
 }else if(r.key===yxEC.receipt){$('yxEntrySaved').hidden=true;yxEC.receipt='';}
}
async function yxEntryApplyBarcode(raw){
 const data=String(raw||'').trim();if(!data)return;
 yxEntryCloseCamera();yxEC.fromCamera=true;yxEntryStatus('','');lastScanFile=null;$('ocrSame').classList.add('hidden');
 const g=parseGS1(data);$('code').value=g?.gtin?g.gtin.replace(/^0/,''):(data.replace(/\D/g,'')||data);
 await find('live');
 if(current&&g?.gtin){if(g.batch){$('batch').value=g.batch;batchSrc='GS1';}if(g.expiry)$('expiry').value=g.expiry;
 if(g.batch||g.expiry){if((BATCH[current.sku]||{})[g.batch])checkBatch();else updateExpHint('✓ تم قراءة التشغيلة والتاريخ من رمز GS1');}}
}
async function yxEntryOpenCamera(){
 if(!yxEntryAllowed()||yxEC.busy||yxEC.stream||yxEC.requesting)return;
 if(!navigator.mediaDevices?.getUserMedia){yxEntryStatus('استخدم التصوير أو الإدخال اليدوي.','Use a photo or enter the barcode manually.');return;}
 const key=yxVisitKey(visit()),mark=++yxEC.attempt;
 yxEC.busy=true;yxEntryCameraButton();yxEntryStatus('جارٍ فتح الكاميرا…','Opening camera…');
 const valid=()=>mark===yxEC.attempt&&yxEntryAllowed()&&key===yxVisitKey(visit());
 try{
  let stream;yxEC.requesting=true;
  try{stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false});}finally{yxEC.requesting=false;}
  if(!valid()){stream.getTracks().forEach(t=>t.stop());return;}
  yxEC.stream=stream;$('yxEntryCam').hidden=false;yxEntryCameraButton();
  for(const track of stream.getVideoTracks())track.addEventListener('ended',()=>{if(valid())yxEntryCloseCamera();},{once:true});
  yxEC.deadline=setTimeout(()=>{if(!valid())return;yxEntryCloseCamera();yxEntryStatus('توقّفت الكاميرا لتوفير البطارية. افتحها إذا تبي تحاول مرة ثانية.','Camera turned off to save battery. Open it to try again.');},yxEntryScanLimit);
  yxEntryVideo.srcObject=stream;await yxEntryVideo.play();
  if(!valid())return;
  yxEntryStatus('وجّه الكاميرا نحو الباركود.','Point the camera at the barcode.');
  let native=null;
  if('BarcodeDetector' in window){try{const supported=await BarcodeDetector.getSupportedFormats();const formats=['ean_13','ean_8','upc_a','upc_e','itf','code_128','code_39','data_matrix','qr_code'].filter(x=>supported.includes(x));if(formats.length)native=new BarcodeDetector({formats});}catch(_){}}
  if(!valid())return;
  async function fallback(){
   try{await loadZXing();if(!valid())return;const Z=window.ZXing;const reader=new Z.BrowserMultiFormatReader(null,300);yxEC.reader=reader;
    yxEntryVideo.pause();yxEntryVideo.srcObject=null;await reader.decodeFromStream(stream,yxEntryVideo,(result)=>{if(valid()&&result)void yxEntryApplyBarcode(result.getText()).catch(()=>yxEntryStatus('القراءة تعذّرت. جرّب الإدخال اليدوي.','Could not read it. Try manual entry.'));});
   }catch(_){if(valid()){yxEntryCloseCamera();yxEntryStatus('المسح المباشر غير متاح؛ صوّر الباركود أو اكتبه.','Live scanning is unavailable. Take a photo or enter the barcode.');}}
  }
  async function tick(){if(!valid())return;try{const results=await native.detect(yxEntryVideo);if(!valid())return;if(results[0]?.rawValue){await yxEntryApplyBarcode(results[0].rawValue);return;} }catch(_){if(valid())await fallback();return;}yxEC.timer=setTimeout(tick,210);}
  if(native)void tick();else void fallback();
 }catch(_){if(valid()){yxEntryCloseCamera();yxEntryStatus('تعذّر فتح الكاميرا. تقدر تصوّر الباركود أو تكتبه يدويًا.','Camera unavailable. Take a photo or enter the barcode manually.');}}
 finally{if(mark===yxEC.attempt){yxEC.busy=false;yxEntryCameraButton();}}
}
function yxEntryCameraView(){
 if(!yxEntryAllowed()){yxEntryCloseCamera();yxEC.key='';return;}
 const key=yxVisitKey(visit());if(yxEC.key===key)return;yxEntryCloseCamera();yxEC.key=key;
 $('yxEntrySaved').hidden=true;yxEC.receipt='';$('yxEntrySelected').hidden=$('itemBox').classList.contains('hidden');
}
$('yxEntryManual').onclick=yxEntryManualFocus;
$('yxEntryLive').onclick=()=>{if(yxEC.busy||yxEC.stream)yxEntryCloseCamera();else void yxEntryOpenCamera();};
$('yxEntryNext').onclick=()=>{$('yxEntrySaved').hidden=true;const n=$('yxEntryScanCard'),title=n.querySelector('h2');n.scrollIntoView({block:'start'});if(title){title.tabIndex=-1;title.focus({preventScroll:true});}};
$('code').addEventListener('pointerdown',()=>{if(yxEC.stream||yxEC.busy)yxEntryCloseCamera();});
for(const id of ['scanFile','scanGal'])$(id).addEventListener('click',()=>yxEntryCloseCamera());
new MutationObserver(yxEntryCameraView).observe($('v-entry'),{attributes:true,attributeFilter:['class']});
function yxEntryItemLabel(){const h=$('itemBox'),n=$('yxEntrySelected'),desc=h.querySelector('.desc');n.hidden=h.classList.contains('hidden');n.textContent=(desc?.querySelector(yxEntryEn()?'.en':'.ar')||desc?.querySelector('.en')||desc)?.textContent||'';}
new MutationObserver(()=>{yxEntryItemLabel();if(!$('yxEntrySelected').hidden)$('yxEntrySaved').hidden=true;}).observe($('itemBox'),{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
window.addEventListener('pagehide',yxEntryCloseCamera);
document.addEventListener('visibilitychange',()=>{if(document.hidden)yxEntryCloseCamera();});
function yxEntryLabels(){
 for(const [id,ar,en] of [['yxEntryManual','إدخال يدوي','Manual entry'],['yxEntryNext','إدخال صنف آخر','Enter another item']])$(id).textContent=yxEntryText(ar,en);
 yxEntryCameraButton();yxEntryItemLabel();
 $('scanTxt').textContent=yxEntryText('افتح الكاميرا','Open camera');
 fourLocalize();
 const n=document.querySelector('.yxDatePresets');n.setAttribute('aria-label',yxEntryText('اختصارات التاريخ','Date shortcuts'));
 const labels=[['بعد شهر','+1 month'],['بعد 3 أشهر','+3 months'],['بعد 6 أشهر','+6 months']];n.querySelectorAll('button').forEach((b,i)=>b.textContent=yxEntryText(...labels[i]));n.querySelector('p').textContent=yxEntryText('اختصارات تعبئة. طابق التاريخ مع العبوة قبل الحفظ.','These fill in the date only. Check the date printed on the pack.');
}
yxEntryLabels();
new MutationObserver(yxEntryLabels).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
for(const id of ['expD','expM','expY'])$(id).addEventListener('input',()=>{fourAutoLotDate='';});
document.querySelector('.yxDatePresets').addEventListener('click',e=>{
 const b=e.target.closest('[data-yx-months]');if(!b||!current)return;
 const [y,m,d]=yxDGDay(Date.now()).split('-').map(Number),target=new Date(Date.UTC(y,m-1+Number(b.dataset.yxMonths),1)),yy=target.getUTCFullYear(),mm=target.getUTCMonth()+1;
 const dd=Math.min(d,new Date(Date.UTC(yy,mm,0)).getUTCDate());$('expiry').value=[yy,String(mm).padStart(2,'0'),String(dd).padStart(2,'0')].join('-');fourAutoLotDate='';updateExpHint();$('fourPresetCheck').hidden=false;
});

function offerSame(f){ lastScanFile=f; if(sampleFn && !$('ocrBtn').classList.contains('hidden')) $('ocrSame').classList.remove('hidden'); }

// ---------- GS1 (DataMatrix / GS1-128) ----------
function gs1Date(s){ if(!/^\d{6}$/.test(s)) return ''; let y=2000+ +s.slice(0,2), m=+s.slice(2,4), d=+s.slice(4,6); if(m<1||m>12) return '';
  if(d===0) d=new Date(Date.UTC(y,m,0)).getUTCDate(); return y+'-'+String(m).padStart(2,'0')+'-'+String(d).padStart(2,'0'); }
function parseGS1(raw){
  let s=String(raw||'').replace(/^\]([dCQe])\d/,'');
  const out={};
  if(/\(\d{2,4}\)/.test(s)){ // human readable form (01)...(17)...(10)...
    const re=/\((\d{2,4})\)([^(]*)/g; let m; while((m=re.exec(s))){ out[m[1]]=m[2].trim(); }
  } else {
    if(!/^(01|02)\d{14}/.test(s) && !s.includes('\x1d')) return null;
    const FIX={'00':18,'01':14,'02':14,'11':6,'12':6,'13':6,'15':6,'16':6,'17':6,'20':2};
    let i=0, guard=0;
    while(i<s.length && guard++<20){
      if(s[i]==='\x1d'){ i++; continue; }
      const ai=s.slice(i,i+2);
      if(FIX[ai]){ out[ai]=s.slice(i+2,i+2+FIX[ai]); i+=2+FIX[ai]; continue; }
      if(/^(10|21|22|240|241|90)/.test(s.slice(i))){ const a=s.slice(i).match(/^(240|241|10|21|22|90)/)[1]; let j=s.indexOf('\x1d',i+a.length); if(j<0) j=s.length; out[a]=s.slice(i+a.length,j); i=j; continue; }
      break;
    }
  }
  const gtin=out['01']||out['02']; if(!gtin) return null;
  return {gtin, batch:(out['10']||'').trim(), expiry:gs1Date(out['17']||out['15']||'')};
}

// ---------- read batch / expiry from a photo (Claude API via the server) ----------
let batchSrc='';
const sampleFn = true;
function lastDay(ym){ const [y,m]=ym.split('-').map(Number); return ym+'-'+String(new Date(Date.UTC(y,m,0)).getUTCDate()).padStart(2,'0'); }
async function toJpegB64(file){
  const img=await loadImg(file);
  const c=canvasOf(img,1400,false); URL.revokeObjectURL(img.src);
  return c.toDataURL('image/jpeg',0.85).split(',')[1];
}
async function onOcrPick(e){
  const f=e.target.files&&e.target.files[0]; e.target.value='';
  readBatch(f);
}
async function readBatch(f){
  if(!f || !BOOT || !BOOT.ocr) return;
  $('ocrSame').classList.add('hidden');
  const hint=$('ocrHint'); hint.className='hint';
  if(!current){ hint.className='hint err'; hint.textContent='امسح الصنف أولاً، بعدين صوّر التشغيلة.'; return; }
  const scope=current, selected=fourSelection, visitKey=yxVisitKey(visit());
  const valid=()=>scope===current&&selected===fourSelection&&visitKey===yxVisitKey(visit());
  const known=BATCH[scope.sku]||{}; const keys=Object.keys(known);
  const txt=$('ocrTxt'), old=txt.textContent; txt.innerHTML='<span class="busy"></span> جارِ قراءة الطباعة…';
  try{
    const b64=await toJpegB64(f);
    if(!valid())return;
    const r=await run('readBatch', b64, 'image/jpeg', scope.desc, keys, PIN) || {};
    if(!valid())return;
    let b=String(r.batch||'').replace(/\s+/g,'').toUpperCase();
    let match=keys.find(k=>k.toUpperCase()===b) || (b.length>=6 ? keys.find(k=>k.length>=6 && (b.includes(k.toUpperCase())||k.toUpperCase().includes(b))) : null);
    let exp=String(r.expiry||'');
    if(/^\d{4}-\d{2}$/.test(exp)) exp=lastDay(exp);
    if(!/^\d{4}-\d{2}-\d{2}$/.test(exp)) exp='';
    const msgs=[];
    if(match){ $('batch').value=match; $('expiry').value=known[match]; batchSrc='صورة+قائمة'; msgs.push('✓ رقم التشغيلة مطابق لقائمة التشغيلات، والتاريخ من القائمة');
      if(exp && exp!==known[match]) msgs.push('ملاحظة: التاريخ المطبوع المقروء ('+exp+') يختلف عن القائمة — تأكد من العبوة'); }
    else {
      if(b){ $('batch').value=b; batchSrc='صورة'; }
      if(exp){ $('expiry').value=exp; }
      if(b||exp) msgs.push('تمت القراءة — راجع الرقم والتاريخ مع العبوة قبل الحفظ'+(String(r.expiry||'').length===7?' (العبوة فيها شهر وسنة فقط، اعتمدنا آخر يوم في الشهر)':''));
    }
    if(!b && !exp){ hint.className='hint err'; hint.textContent='ما قدرنا نقرأ الطباعة. صوّر من قريب وبإضاءة جيدة، أو اكتبها يدوياً.'; }
    else { hint.className = match?'hint ok':'hint'; hint.textContent=msgs.join(' · ') + (r.raw?'  |  المقروء: '+String(r.raw).slice(0,80):''); if(r.confident===false && !match) hint.className='hint err'; }
    updateExpHint();
  }catch(err){
    if(!valid())return;
    hint.className='hint err';
    hint.textContent = isPinErr(err) ? 'الرقم السري غير صحيح — أعد فتح الرابط.' : 'تعذّرت القراءة (تأكد من الإنترنت)، حاول مرة أخرى أو اكتبها يدوياً.';
  }finally{ if(txt.querySelector('.busy'))txt.replaceChildren(...fourOcrLabel()); }
}
$('ocrFile').addEventListener('change',onOcrPick);
$('ocrGal').addEventListener('change',onOcrPick);
$('ocrSame').addEventListener('click',()=>readBatch(lastScanFile));

// ---------- batch & expiry ----------
function checkBatch(){
  const b=$('batch').value.trim();
  const d = current&&b ? (BATCH[current.sku]||{})[b] : '';
  if(d){$('expiry').value=d;fourAutoLotDate=d;if(!batchSrc||batchSrc==='يدوي')batchSrc='قائمة';updateExpHint('✓ تم تعبئة تاريخ الانتهاء من رقم التشغيلة');}
  else{if(fourAutoLotDate&&$('expiry').value===fourAutoLotDate)$('expiry').value='';fourAutoLotDate='';updateExpHint();}
}
function updateExpHint(extra){
  const d=daysLeft($('expiry').value);
  $('expHint').innerHTML = (extra?esc(extra)+'<br>':'') + (d==null?'':`${badge(d)} &nbsp; ${d<0?'منتهي منذ '+(-d)+' يوم':'متبقي '+d+' يوم'}`);
}
$('batch').addEventListener('input',()=>{ const e=$('batch'), p=e.selectionStart, u=e.value.toUpperCase(); if(u!==e.value){ e.value=u; try{ e.setSelectionRange(p,p); }catch(x){} } });
$('batch').addEventListener('input',()=>{ batchSrc='يدوي'; checkBatch(); });
$('expiry').addEventListener('change',()=>updateExpHint());
document.querySelectorAll('.qbtns button').forEach(b=>b.addEventListener('click',()=>{
  const inp=$(b.dataset.q); inp.value=Math.max(0,(parseInt(inp.value||'0',10)||0)+(+b.dataset.d)); }));

// ---------- storage: Google Sheet + offline queue ----------
let mine=[];
/* Real per-visit capture. No additional promoter action or visual controls. */
// Market baseline is distinct from the current-visit supervisor/Admin metric.
let yxMvRead={seq:0,key:'',state:'idle',prior:null};
async function yxMvLoad(v,force=false){
 const key=yxVisitKey(v),owner=yxVisitOwner();if(!key||!owner)return;
 if(!force&&yxMvRead.key===key&&['loading','ready'].includes(yxMvRead.state))return;
 const seq=yxMvRead.seq+1;
 yxMvRead={seq,key,state:'loading',prior:null};yxVisitDraw();
 const current=()=>seq===yxMvRead.seq&&yxVisitKey(visit())===key&&yxVisitOwner()===owner;
 try{
  const got=await run('yxMarketBefore',v.market,v.startedAt||null);
  if(!current())return;
  if(!Array.isArray(got)||got.length>10000||got.some(x=>typeof x!=='string'||!x))throw Error('Unknown baseline');
  yxMvRead={seq,key,state:'ready',prior:new Set(got)};
 }catch(_){if(!current())return;yxMvRead={seq,key,state:'error',prior:null};}
 yxVisitDraw();
}
let yxVaRead={seq:0,key:'',own:null,state:'idle'};
const yxVaRefresh=async(v=visit(),start=false)=>{
 if(!v?._yxVisitAudit||!yxVisitOwner())return;
 const meta=v._yxVisitAudit,key=yxVisitKey(v),seq=yxVaRead.seq+1;
 yxVaRead={seq,key,own:yxVaRead.key===key?yxVaRead.own:null,state:'loading'};
 try{
  if(start)await run('yxVaStart',v.market,meta);
  if(seq!==yxVaRead.seq||key!==yxVisitKey(visit())||!yxVisitOwner())return;
  const r=await run('yxVaOwn',meta.id);
  if(seq!==yxVaRead.seq||key!==yxVisitKey(visit())||!yxVisitOwner())return;
  const set=Array.isArray(v._yxVisitSkus)?new Set(v._yxVisitSkus):null;
  if(r?.id===meta.id&&r.digest===meta.digest&&set&&set.size===r.total&&Array.isArray(r.checked)&&r.checked.length<=r.total&&r.checked.every(x=>set.has(x)))yxVaRead.own=new Set(r.checked);
  else yxVaRead.own=null;
  yxVaRead.state=yxVaRead.own?'ready':'error';yxVisitDraw();
 }catch(_){if(seq===yxVaRead.seq&&key===yxVisitKey(visit())&&yxVisitOwner()){yxVaRead.state=yxVaRead.own?'ready':'error';yxVisitDraw();}}
};
async function yxVaPrepare(v){
 try{
  if(!globalThis.crypto?.subtle||!crypto.randomUUID)return;
  const items=Array.isArray(BOOT?.items)?BOOT.items:[];
  const cmp=(x,y)=>{const aa=Array.from(x,z=>z.codePointAt(0)),bb=Array.from(y,z=>z.codePointAt(0));for(let i=0;i<Math.min(aa.length,bb.length);i++){if(aa[i]!==bb[i])return aa[i]-bb[i];}return aa.length-bb.length;};
  const skus=[...new Set(items.filter(r=>Array.isArray(r)&&r[1]!=null&&String(r[1]).trim()!=='').map(r=>String(r[1])))].sort(cmp);
  const usable=skus.length&&skus.length<=4000&&skus.every(s=>s.length<=120&&!/[\r\n]/.test(s));
  const digest=usable?await crypto.subtle.digest('SHA-256',new TextEncoder().encode(skus.join('\n'))):null;
  v._yxVisitAudit={id:crypto.randomUUID(),start:v.startedAt,digest:digest?Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join(''):null};
  if(usable)v._yxVisitSkus=skus;
 }catch(_){}
}

/* Promoter active-visit shortcut. The history list is not a target assortment. */
let yxVisitHistory={key:'',state:'idle'},yxVisitHistoryRequest=0,yxVisitPending=null,yxVisitMineOwner='',yxGoalCatalogCached=false,yxGoalListKey='',yxGoalMax=24,yxGoalView=null;
const yxVisitOwner=()=>{ const v=visit(),p=LS.get('empOk',null); return !SUP&&v&&p&&String(v.emp||'')&&String(p.emp||'')===String(v.emp||'')?String(p.emp):''; };
const yxVisitKey=v=>v?JSON.stringify([String(v.emp||''),v.market,v.startedAt||'']):'';
const yxVisitReceiptStore=()=>{const r=LS.get('visitReceiptsV1',[]);return Array.isArray(r)?r:[];};
const yxVisitReceiptRecord=(e,state,why='')=>{
  if(!e?.emp||!e?.market||!e?._tmp)return;
  if(state==='sent'&&e.market===visit()?.market&&String(e.emp)===yxVisitOwner())yxDGPromCache.at=0;
  const emp=String(e.emp),goodTime=Number.isFinite(Date.parse(e.createdAt))?e.createdAt:'',key=String(e._tmp);
  const rows=yxVisitReceiptStore(),old=rows.find(x=>x.emp===emp&&x.market===e.market);
  if(old&&old.key!==key&&String(old.at)>goodTime)return;
  const row={emp,market:String(e.market),key,at:goodTime,sku:String(e.sku||''),name:String(e.desc||'').slice(0,240),state,why:String(why).slice(0,180)};
  LS.set('visitReceiptsV1',[row,...rows.filter(x=>x.emp!==emp||x.market!==e.market)].slice(0,50));
  yxEntryShowReceipt(row);
};
const yxVisitCopy={ar:{heading:'كمّل الزيارة',last:'آخر صنف',noLast:'ما فيه حفظ جديد من هالجهاز في الزيارة الحالية',sc:'ارجع للمسح',list:'باقي للمراجعة',prior:'من الأصناف المسجّلة سابقًا',noHist:'ما فيه قائمة أصناف سابقة لهذا السوق',loading:'جار تحميل قائمة السوق',error:'ما قدرنا نحمّل قائمة السوق',reload:'حدّث القائمة',coverage:'أصناف التغطية من القائمة أدناه',unknown:'مو كل أصناف السوق',sent:'وصل',queued:'محفوظ بالجهاز وينتظر الإرسال',bad:'يحتاج تصحيح',sending:'جار الإرسال',retry:'أرسل هذا الإدخال الآن',offline:'بانتظار اتصال بالإنترنت'},en:{heading:'Continue visit',last:'Last item',noLast:'No new save from this device in this visit',sc:'Return to scan',list:'Left to review',prior:'Previously recorded items',noHist:'No previous item list for this store',loading:'Loading store history',error:'Could not load store history',reload:'Refresh list',coverage:'See coverage items below',unknown:'Not the full assortment',sent:'Received',queued:'Saved on device, waiting to send',bad:'Needs correction',sending:'Sending',retry:'Send this entry now',offline:'Waiting for an internet connection'}};
let yxDGPromCache={key:'',at:0,seq:0,v:null};
const yxDGDay=t=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Riyadh',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(t));
function yxDGProm(v,owner){
 const el=$('yxDGProm');if(!owner||!v){el.hidden=true;el.replaceChildren();delete el.dataset.draw;yxDGPromCache={key:'',at:0,seq:yxDGPromCache.seq+1,v:null};return;}
 const en=document.documentElement.lang==='en', day=yxDGDay(Date.now()), key=JSON.stringify([yxVisitKey(v),day]);
 if(yxDGPromCache.key!==key)yxDGPromCache={key,at:0,seq:yxDGPromCache.seq+1,v:null};
 const q=yxDGPromCache,fmt=new Intl.NumberFormat(en?'en-GB':'ar-SA-u-nu-latn'),label=en?'Today’s target':'هدف اليوم',sub=en?'Your target today':'مطلوب منك اليوم',n=q.v;
 const value=n?(en?`${fmt.format(n.count)} of ${fmt.format(n.goal)}`:`${fmt.format(n.count)} من ${fmt.format(n.goal)}`):'—';
 const fill=n?Math.max(0,Math.min(100,Math.round(100*n.count/n.goal))):0;
 const ring=n?`<span class="yxEntryGoalRing" style="--yx-ring:${fill}%" role="progressbar" aria-label="${label}" aria-valuemin="0" aria-valuemax="${n.goal}" aria-valuenow="${Math.min(n.count,n.goal)}" aria-valuetext="${esc(value)}"><span>${fill}%</span></span>`:'';
 const draw=`<div><strong>${label}</strong><small>${sub}</small></div><div class="yxEntryGoalValue">${ring}<bdi>${value}</bdi></div>`;if(el.dataset.draw!==draw){el.innerHTML=draw;el.dataset.draw=draw;}el.hidden=false;
 if(!navigator.onLine||Date.now()-q.at<25000)return;q.at=Date.now();const version=++q.seq;
 void run('yxGoalMine',v.market).then(r=>{if(q!==yxDGPromCache||version!==q.seq||key!==JSON.stringify([yxVisitKey(visit()),yxDGDay(Date.now())])||!yxVisitOwner())return;
 if(r?.market!==v.market||r.day!==day||!Number.isSafeInteger(r.count)||r.count<0||!Number.isSafeInteger(r.goal)||r.goal<1||r.goal>999)throw Error('bad goal');q.v=r;yxDGProm(visit(),yxVisitOwner());
 }).catch(()=>{if(q===yxDGPromCache&&version===q.seq){q.v=null;yxDGProm(visit(),yxVisitOwner());}});
}
function yxVisitDraw(){
  const box=$('yxVisitContinue'); if(!box)return;
  const v=visit(),owner=yxVisitOwner();yxDGProm(v,owner);if(!owner||!v){box.classList.add('hidden');box.textContent='';delete box.dataset.draw;return;}
  const en=document.documentElement.lang==='en',t=yxVisitCopy[en?'en':'ar'],key=yxVisitKey(v),start=Date.parse(v.startedAt||''),sameVisit=x=>Number.isFinite(start)?Date.parse(x.at)>=start:isToday(x.at);
  const cv=covVisit(),activeHistory=yxVisitHistory.key!==key?'loading':yxVisitHistory.state,historyOK=activeHistory==='ready'&&chkFor===v.market;
  const checked=new Set(mine.filter(x=>x.market===v.market&&!x._pending&&(yxVisitMineOwner===owner||String(x.emp||'')===owner)&&sameVisit({at:x.createdAt})).map(x=>String(x.sku)));
  if(historyOK) for(const x of CHK)if(x.mine===true&&x.ts&&sameVisit({at:x.ts}))checked.add(String(x.sku));
  const catalog=new Map((Array.isArray(BOOT?.items)?BOOT.items:[]).filter(r=>Array.isArray(r)&&r[1]!=null&&String(r[1]).trim()!=='').map(r=>[String(r[1]),r]));
  if(yxVaRead.key===key&&yxVaRead.own&&Array.isArray(v._yxVisitSkus)){
   const rows=new Map(v._yxVisitSkus.map(sku=>[sku,catalog.get(sku)||['',sku,sku]]));
   catalog.clear();for(const [sku,r] of rows)catalog.set(sku,r);
   checked.clear();for(const sku of yxVaRead.own)checked.add(sku);
  }
  const mb=yxMvRead.key===key?yxMvRead.state:'idle';
  if(mb==='ready')for(const sku of yxMvRead.prior)checked.add(sku);
  const ownTracked=!!v._yxVisitAudit, ownReady=yxVaRead.key===key&&yxVaRead.own instanceof Set, ownFailed=ownTracked&&yxVaRead.key===key&&yxVaRead.state==='error';
  const goalKnown=mb==='ready'&&(ownTracked?ownReady:historyOK);
  const todo=goalKnown?[...catalog].filter(([sku])=>!checked.has(sku)):[];
  const left=todo.length;
  const gText=en?{title:'Stock count: full catalog',about:'Confirmed saves since this visit began. An unreviewed item is not necessarily absent.',empty:'No catalog items loaded',cache:'Last catalog saved on this device',start:'Reviewed',remaining:'Unreviewed',hint:'Search items',more:'Show more',none:'No matching unreviewed items',close:'Close list'}:{title:'هدف الجرد: كل الأصناف',about:'تنحسب الإدخالات المؤكدة من بداية الزيارة. اللي ما راجعناه مو معناته غير موجود.',empty:'ما تحمّلت أصناف الدليل',cache:'آخر دليل أصناف محفوظ على الجهاز',start:'تمت مراجعة',remaining:'ما راجعناه',hint:'ابحث عن صنف',more:'عرض المزيد',none:'ما فيه أصناف مطابقة ما راجعناها',close:'إغلاق القائمة'};
  yxGoalView={key,cv,todo,gText};

  if(yxGoalListKey!==key)$('yxGoalList').classList.add('hidden');
  const marketMatch=(x)=>String(x.emp||'')===owner&&x.market===v.market;
  // Keep pending & rejected markers attached to the original owner and market, never another account's queue.
  const receipts=[...yxVisitReceiptStore().filter(marketMatch),...queue().filter(x=>marketMatch(x)&&x._tmp).map(x=>({emp:owner,market:x.market,key:String(x._tmp),at:x.createdAt,name:x.desc,sku:x.sku,state:x._bad?'bad':'queued',why:x._bad||''}))];
  if(yxVisitPending&&marketMatch(yxVisitPending))receipts.push(yxVisitPending);
  const r=receipts.filter(sameVisit).sort((a,b)=>String(b.at||'').localeCompare(String(a.at||''))||({bad:3,queued:2,sending:1,sent:0}[b.state]??0)-({bad:3,queued:2,sending:1,sent:0}[a.state]??0))[0];
  const pending=r?.state==='queued'?queue().find(x=>marketMatch(x)&&String(x._tmp)===r.key&&!x._bad):null;
  const goalReady=goalKnown&&catalog.size;
  const name=r?(en?r.name:(ARN.get(String(r.sku))||r.name))||r.sku:'';
  const reviewed=catalog.size-left,percent=goalReady?Math.floor(reviewed*100/catalog.size):null;
  const fmtPct=new Intl.NumberFormat(en?'en-GB':'ar-SA-u-nu-latn',{style:'percent'});
  const pct=percent===null?'—':fmtPct.format(percent/100);
  const title=en?'Store completion':'نسبة إنجاز السوق';
  const label=goalReady?(en?'Includes items already recorded in this store':'يشمل المسجّل سابقًا بهذا السوق'):!catalog.size?gText.empty:mb==='error'?(en?'Previous counts unavailable':'ما قدرنا نحمّل سجل السوق'):ownFailed?(en?'Confirmed counts unavailable':'ما قدرنا نحمّل الجرد المؤكّد'):activeHistory==='error'?t.error:t.loading;
  const content=`<div class="yx-vp-top"><strong id="yxVisitProgressTitle">${title}</strong><bdi class="yx-vp-percent" data-visit-percent="${percent??''}">${pct}</bdi></div>${goalReady?`<progress class="yx-vp-track" aria-labelledby="yxVisitProgressTitle" max="100" value="${percent}"></progress>`:'<div class="yx-vp-track yx-vp-unavailable" aria-hidden="true"></div>'}<div class="yx-vp-meta"><span>${label}${goalReady&&yxGoalCatalogCached?`<small>${gText.cache}</small>`:''}</span>${goalReady&&left?`<button class="btn ghost" type="button" data-vh="list" aria-controls="yxGoalList">${t.list}</button>`:''}${activeHistory==='error'||mb==='error'||ownFailed?`<button class="btn ghost" type="button" data-vh="refresh">${t.reload}</button>`:''}</div>${r?`<div class="yx-vh-status" role="status" aria-live="polite"><span>${t.last}: <bdi>${esc(name)}</bdi></span></div>`:''}`;
  box.setAttribute('aria-label',title);
  box.classList.remove('hidden');if(box.dataset.draw!==content){box.innerHTML=content;box.dataset.draw=content;}
  if(yxGoalListKey===key){if(goalReady&&left)yxRenderGoalList();else yxGoalClosePane();}
  box.querySelector('[data-vh=list]')?.setAttribute('aria-expanded',String(yxGoalListKey===key));
}
function yxRenderGoalList(){
 const a=yxGoalView;if(!a||yxGoalListKey!==a.key||yxGoalListKey!==yxVisitKey(visit())||!yxVisitOwner())return;
 const inp=$('yxGoalSearch'),f=norm(inp.value),list=a.todo.filter(([sku,r])=>norm([sku,r[2],r[6]].join(' ')).includes(f));
 $('yxGoalList').classList.remove('hidden');$('yxGoalTitle').textContent=yxVisitEnglish()?'Left to review':'باقي للمراجعة';$('yxGoalRows').setAttribute('aria-label',yxVisitEnglish()?'Unreviewed items':'الأصناف المتبقية');inp.placeholder=a.gText.hint;inp.setAttribute('aria-label',a.gText.hint);$('yxGoalClose').textContent=a.gText.close;
 $('yxGoalRows').innerHTML=list.slice(0,yxGoalMax).map(([sku,r])=>`<div class="yx-goal-row"><bdi>${esc(r[6]||r[2]||sku)}</bdi>${a.cv?`<bdi>${esc(sku)}</bdi>`:`<button class="btn ghost" type="button" data-goal-sku="${esc(sku)}" aria-label="${esc((r[6]||r[2]||'')+' '+sku)}"><bdi>${esc(sku)}</bdi></button>`}</div>`).join('')||`<p class="hint">${a.gText.none}</p>`;
 $('yxGoalMore').classList.toggle('hidden',list.length<=yxGoalMax);$('yxGoalMore').textContent=a.gText.more;
}
$('yxGoalSearch').addEventListener('input',()=>{yxGoalMax=24;yxRenderGoalList();});
$('yxGoalMore').addEventListener('click',()=>{yxGoalMax+=24;yxRenderGoalList();});
function yxGoalClosePane(focus=false){yxGoalListKey='';$('yxGoalList').classList.add('hidden');const b=$('yxVisitContinue').querySelector('[data-vh=list]');b?.setAttribute('aria-expanded','false');if(focus)b?.focus({preventScroll:true});}
$('yxGoalClose').addEventListener('click',()=>yxGoalClosePane(true));
$('yxGoalList').addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();yxGoalClosePane(true);}});
$('yxGoalRows').addEventListener('click',ev=>{
 const b=ev.target.closest('[data-goal-sku]'),a=yxGoalView;if(!b||!a||!yxVisitOwner()||covVisit()||a.key!==yxVisitKey(visit())||!a.todo.some(([sku])=>sku===b.dataset.goalSku))return;
 const it=ITEMS.find(x=>String(x.sku)===b.dataset.goalSku);if(!it)return;
 yxGoalClosePane();$('code').value=it.sku;showItem(it,document.documentElement.lang==='en'?'Stock count':'هدف الجرد');$('itemBox').scrollIntoView({block:'center'});
});
$('yxVisitContinue').addEventListener('click',ev=>{
 const b=ev.target.closest('[data-vh]'),v=visit(),owner=yxVisitOwner();if(!b||!owner||!v||b.disabled)return;
 if(b.dataset.vh==='scan'&&!covVisit()){const el=$('code');el.scrollIntoView({block:'center'});el.focus({preventScroll:true});}
 if(b.dataset.vh==='list'&&yxGoalView?.key===yxVisitKey(v)&&yxGoalView.todo.length){if(yxGoalListKey===yxVisitKey(v)){yxGoalClosePane();return;}yxGoalMax=24;yxGoalListKey=yxVisitKey(v);$('yxGoalSearch').value='';yxRenderGoalList();$('yxGoalRows').scrollTop=0;b.setAttribute('aria-expanded','true');}
 if(b.dataset.vh==='refresh'){void yxVaRefresh(visit(),true);void loadChecklist(true);}
 if(b.dataset.vh==='retry'){
  const ctx=queue().find(e=>String(e.emp||'')===owner&&e.market===v.market&&String(e._tmp||'')===b.dataset.key&&!e._bad);
  if(ctx)flushQueue(true,String(ctx._tmp));
 }
});
new MutationObserver(yxVisitDraw).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
window.addEventListener('online',()=>{yxVisitDraw();void yxVaRefresh(visit(),true);void yxMvLoad(visit(),true);});window.addEventListener('offline',yxVisitDraw);document.addEventListener('visibilitychange',()=>{if(!document.hidden)yxVisitDraw();});setInterval(()=>{if(!document.hidden&&yxVisitOwner())yxDGProm(visit(),yxVisitOwner());},30000);

function setBanner(html){ const b=$('modeBanner'); b.innerHTML=html; b.classList.toggle('hidden',!html); }
const visitEntries = () => { const v=visit(),owner=yxVisitOwner(); return v&&owner?mine.filter(e=>e.market===v.market&&isToday(e.createdAt)&&(!e._pending||(String(e.emp)===owner&&yxQVisitOK(e)&&(!e._visit||e._visit===yxVisitKey(v))))) : []; };
/* Device outbox. No queue data, entry notes or login secrets leave this browser except existing authorized save RPCs. */
const yxOutbox = (()=>{
 const database='yx-promoter-outbox-v1',drafts='entries',locks='locks',maxLock=20000,clock=()=>Date.now();
 const tab=crypto.randomUUID?.()||String(clock())+'-'+Math.random(); let dbp=null;
 const fields=['promoter','market','supervisor','city','channel','cat','sku','desc','caseBc','outerBc','pieceBc','batch','batchSrc','expiry','cs','ou','pc','locations','notes','createdAt','device','emp','_tmp','_yxVisitAudit','_visit','_bad','_yxqReview'];
 const id=(emp,tmp)=>JSON.stringify([String(emp??''),String(tmp??'')]);
 const slim=e=>Object.fromEntries(fields.filter(k=>Object.hasOwn(e,k)).map(k=>[k,e[k]]));
 const stock=e=>JSON.stringify([String(e.emp??''),e.market,String(e.sku),e.expiry]);
 const legacyKey=e=>e._tmp?id(e.emp,e._tmp):JSON.stringify(['unidentified',e.market,e.sku,e.expiry,e.createdAt]);
 const record=(e,k=id(e.emp,e._tmp))=>({id:k,emp:String(e.emp??''),stock:stock(e),e:slim(e),status:e._bad?'blocked':e._yxqReview?'review':'pending',attempt:0,at:clock()});
 function open(){if(dbp)return dbp; dbp=new Promise((res,rej)=>{let req,t,settled=false;const fail=e=>{if(settled)return;settled=true;clearTimeout(t);dbp=null;rej(e);};try{req=indexedDB.open(database,1);}catch(e){queueMicrotask(()=>fail(e));return;}
  t=setTimeout(()=>fail(Error('outbox open deadline')),2400);
  req.onblocked=()=>fail(Error('outbox unavailable'));req.onerror=()=>fail(req.error);
  req.onupgradeneeded=()=>{const d=req.result;d.createObjectStore(drafts,{keyPath:'id'}).createIndex('stock','stock');d.createObjectStore(locks,{keyPath:'id'});};
  req.onsuccess=()=>{const d=req.result;if(settled){d.close();return;}settled=true;clearTimeout(t);d.onversionchange=()=>{d.close();dbp=null;};d.onclose=()=>{dbp=null;};res(d);};
 });return dbp;}
 function tx(d,stores,mode,work){return new Promise((res,rej)=>{let result,err,t;try{try{t=d.transaction(stores,mode,{durability:'strict'});}catch(_){t=d.transaction(stores,mode);} }catch(e){rej(e);return;}
  const stop=e=>{err=e;try{t.abort();}catch(_){}};const timer=setTimeout(()=>stop(Error('outbox transaction deadline')),3400);
  t.oncomplete=()=>{clearTimeout(timer);res(result);};t.onabort=()=>{clearTimeout(timer);rej(err||t.error||Error('outbox transaction aborted'));};
  const rq=(r,fn)=>{r.onsuccess=()=>{try{fn(r.result);}catch(e){stop(e);}};};
  try{work(n=>t.objectStore(n),rq,r=>{result=r;});}catch(e){stop(e);}
 });}
 const transact=async (...a)=>tx(await open(),...a);
 async function migrate(list){if(!list.length)return;await transact([drafts],'readwrite',(s,r)=>{const a=s(drafts);for(const e of list){if(!e||typeof e!=='object')continue;const k=legacyKey(e);r(a.get(k),old=>{if(!old)a.put(record(e,k));});}});}
 const list=()=>transact([drafts],'readonly',(s,r,z)=>r(s(drafts).getAll(),x=>z(x)));
 const closingId=v=>'finish:'+v;
 async function add(e){if(!e.emp||!e._tmp||!e._visit)throw Error('outbox missing scope');return transact([drafts,locks],'readwrite',(s,r,z)=>{const a=s(drafts),d=record(e);r(s(locks).get(closingId(e._visit)),v=>{if(v&&v.until>clock()){z('closing');return;}r(a.index('stock').getAll(d.stock),aRows=>{if(aRows.some(x=>['pending','review','auth'].includes(x.status))){z('duplicate');return;}a.add(d);z('saved');});});});}
 const beforeFinish=(emp,visit,match)=>transact([drafts,locks],'readwrite',(s,r,z)=>{const a=s(locks),k=closingId(visit);r(a.get(k),v=>{if(v&&v.until>clock()&&v.tab!==tab){z(false);return;}r(s(drafts).getAll(),rows=>{if(rows.some(x=>x.emp===emp&&x.e&&match(x.e))){z(false);return;}a.put({id:k,tab,until:clock()+maxLock});z(true);});});});
 const afterFinish=visit=>transact([locks],'readwrite',(s,r)=>{const a=s(locks),k=closingId(visit);r(a.get(k),v=>{if(v?.tab===tab)a.delete(k);});});
 const claim=()=>transact([locks],'readwrite',(s,r,z)=>{const a=s(locks);r(a.get('upload'),v=>{if(v&&v.until>clock()&&v.tab!==tab){z(false);return;}a.put({id:'upload',tab,until:clock()+maxLock});z(true);});});
 const release=()=>transact([locks],'readwrite',(s,r)=>{const a=s(locks);r(a.get('upload'),v=>{if(v?.tab===tab)a.delete('upload');});});
 const get=k=>transact([drafts],'readonly',(s,r,z)=>r(s(drafts).get(k),z));
 async function change(k,status,why='',receipt=''){return transact([drafts],'readwrite',(s,r,z)=>{const a=s(drafts);r(a.get(k),v=>{if(!v||v.status==='sent'||v.status==='discarded'){z(false);return;}const n={...v,status,why,at:clock()};if(status==='sent'){n.receipt=receipt;n.summary=Object.fromEntries(['emp','market','sku','desc','_tmp','_visit','createdAt'].map(k=>[k,v.e?.[k]]));delete n.e;delete n.stock;}a.put(n);z(true);});});}
 const remember=(k,proof)=>transact([drafts],'readwrite',(s,r)=>{const a=s(drafts);r(a.get(k),v=>{if(v&&v.e&&['pending','review'].includes(v.status))a.put({...v,proof});});});
 async function discard(k,emp){return transact([locks,drafts],'readwrite',(s,r,z)=>{r(s(locks).get('upload'),lk=>{if(lk&&lk.until>clock()){z(false);return;}const a=s(drafts);r(a.get(k),v=>{if(!v||v.emp!==emp||v.status==='sent'||v.status==='discarded'){z(false);return;}a.put({id:k,emp,status:'discarded',at:clock()});z(true);});});});}
 const prune=()=>transact([drafts],'readwrite',(s,r)=>{const a=s(drafts);r(a.getAll(),vs=>{for(const v of vs)if((v.status==='sent'||v.status==='discarded')&&clock()-v.at>30*86400000)a.delete(v.id);});});
 return {legacyKey,migrate,list,add,beforeFinish,afterFinish,claim,release,get,change,remember,discard,prune};
})();

/* The server remains the only source of confirmed saves. Never turn a review item into a receipt. */
let yxQRows=[],flushing=false,yxQReady=false,yxQFail=false,yxQSyncing=false,yxQBoot=null,yxQRefreshSeq=0,yxQNext=0,yxQDrawTimer=0,yxQFailures=0,yxQChan=null,yxQMineOwner=null;
const qEmp=()=>!SUP?String(LS.get('empOk',null)?.emp||''):'';
const qOwn=e=>!!qEmp()&&String(e.emp||'')===qEmp();
const yxQActive=r=>r.status!=='sent'&&r.status!=='discarded';
const queue=()=>yxQRows.filter(yxQActive).map(r=>({...r.e,_bad:r.status==='blocked'?(r.why||r.e?._bad):'',_yxqReview:r.status==='review'}));
const yxQSay=(a,b)=>document.documentElement.lang==='en'?b:a;
const yxQStr=()=>({pending:yxQSay('محفوظ على الجهاز، بانتظار الإرسال','Saved on this device, waiting to send'),sent:yxQSay('تم الإرسال','Sent'),failed:yxQSay('ما انحفظ الإدخال على الجهاز. خلك على نفس النموذج وحاول مرة ثانية.','Not saved on this device. Stay on this form and try again.'),retry:yxQSay('أرسل الآن','Send now'),none:yxQSay('ما فيه شي للإرسال','Nothing to send'),net:yxQSay('الإدخال محفوظ. نعيد الإرسال لما يتحسّن الاتصال.','Entry saved on this device. We’ll retry when the connection improves.'),auth:yxQSay('مسوداتك محفوظة. سجّل الدخول بنفس الحساب لإرسالها.','Your drafts are saved. Sign in again with the same account to send them.'),qty:yxQSay('تحتاج مراجعة سبب زيادة الكمية','Review the reason for the quantity increase'),denied:yxQSay('صلاحية التسجيل في السوق ما تأكّدت. المسودة محفوظة للمراجعة.','Could not verify permission to save in this market. The draft is saved for review.'),old:yxQSay('ما قدرنا نربط المسودة بزيارتها الأصلية. ما أرسلناها.','Could not match this draft to its original visit. It was not sent.'),invalid:yxQSay('النظام ما قبل بيانات الإدخال. المسودة محفوظة للمراجعة.','The server rejected the entry data. The draft is saved for review.'),discard:yxQSay('حذف المسودة','Discard draft'),ask:yxQSay('حذف المسودة من الجهاز؟','Discard the draft from this device?'),askBody:yxQSay('تنحذف المسودة من هذا الجهاز فقط. ما ينحذف أي سجل سبق ووصل للسيرفر.','This only discards the local draft. It does not delete anything already received by the server.'),cancel:yxQSay('إلغاء','Cancel'),outbox:yxQSay('قائمة الإرسال','Send queue'),other:yxQSay('فيه إرسال قيد التنفيذ. جرّب بعد لحظة.','Sending is in progress. Try again in a moment.'),closing:yxQSay('الزيارة قيد الإنهاء. ما انحفظ الإدخال.','The visit is closing. This entry was not saved.'),sign:yxQSay('سجّل الدخول من جديد','Sign in again'),review:yxQSay('مراجعة','Review'),needsReview:yxQSay('يحتاج مراجعة','Needs review'),view:yxQSay('عرض','View'),detail:yxQSay('تفاصيل','Details'),back:yxQSay('رجوع','Back'),close:yxQSay('إغلاق','Close'),reviewQty:yxQSay('سبب زيادة الكمية','Quantity reason'),reviewVisit:yxQSay('الزيارة الأصلية','Original visit'),reviewDup:yxQSay('نفس تاريخ الانتهاء','Same expiry'),reviewPerm:yxQSay('صلاحية السوق','Market access'),blocked:yxQSay('يحتاج مراجعة، ما تأكّد الإرسال','Needs review, sending not confirmed')});
const yxQPing=()=>{try{yxQChan?.postMessage('refresh');}catch(_){};};
async function yxQRefresh(){const seq=++yxQRefreshSeq, rows=await yxOutbox.list();if(seq===yxQRefreshSeq){yxQRows=rows;yxQFail=false;renderQueue();}return rows;}
async function yxQInit(){if(yxQReady)return true;if(yxQBoot)return yxQBoot;
 yxQBoot=(async()=>{try{const l=LS.get('queue',[]);if(Array.isArray(l)&&l.length){await yxOutbox.migrate(l);const copied=new Set(l.filter(e=>e&&typeof e==='object').map(yxOutbox.legacyKey));const rest=LS.get('queue',[]);if(Array.isArray(rest))LS.set('queue',rest.filter(e=>!e||typeof e!=='object'||!copied.has(yxOutbox.legacyKey(e))));}await yxQRefresh();yxQReady=true;try{void yxOutbox.prune().catch(()=>{});}catch(_){}return true;}catch(_){yxQFail=true;renderQueue();return false;}finally{yxQBoot=null;}})();return yxQBoot;}
const yxQTag=(tag,text)=>{const e=document.createElement(tag);if(text)e.textContent=text;return e;};
function yxQButton(text,fn){const b=yxQTag('button',text);b.type='button';b.className='btn ghost';b.onclick=fn;return b;}
function yxQPaintMine(){
 const owner=qEmp();if(yxQMineOwner===null)yxQMineOwner=owner;if(owner!==yxQMineOwner){mine=[];yxQMineOwner=owner;if(owner)void loadMine();}
 mine=mine.filter(e=>!e._pending||e._yxCoverageSending);const v=visit();if(owner){
  const own=yxQRows.filter(r=>r.emp===owner);for(const r of own.filter(r=>['pending','review','auth'].includes(r.status)))mine.unshift({...r.e,_pending:true});
  if(v&&yxVisitOwner()===owner&&!covVisit()){
   const last=own.filter(r=>yxQSameVisit(r.e||r.summary,v)).sort((a,b)=>String(b.e?.createdAt||b.summary?.createdAt).localeCompare(String(a.e?.createdAt||a.summary?.createdAt)))[0];
   if(last&&$('itemBox').classList.contains('hidden')){const e=last.e||last.summary;yxEntryShowReceipt({emp:owner,market:e.market,key:e._tmp,state:last.status==='sent'?'sent':last.status==='blocked'?'bad':'queued'});}
  }
 }renderMine();renderVisitList();
}
const yxQOwnRows=()=>{const emp=qEmp();return emp?yxQRows.filter(r=>r.emp===emp&&yxQActive(r)):[];};
const yxQReviewRows=rows=>rows.filter(r=>r.status==='blocked'||r.status==='review');
function yxQShortReason(r,t){if(r.status==='review')return t.reviewQty;if(r.why===yxDupText().duplicate)return t.reviewDup;if(r.why===t.denied)return t.reviewPerm;return r.why===t.invalid?t.needsReview:t.reviewVisit;}
function yxQFullReason(r,t){return r.status==='review'?t.qty:(r.why||r.e?._bad||t.blocked);}
function yxQDrawer(selected=''){
 const owner=qEmp(),t=yxQStr();if(!owner)return;const old=$('yxQDrawer');if(old){old.close();old.remove();}
 const rows=yxQOwnRows(),pending=rows.filter(r=>r.status==='pending'),auth=rows.filter(r=>r.status==='auth'),review=yxQReviewRows(rows),picked=review.find(r=>r.id===selected);
 const d=yxQTag('dialog');d.id='yxQDrawer';d.className='yxvf-dialog yxQDrawer';d.dir=document.documentElement.dir||'rtl';d.translate=false;d.setAttribute('aria-labelledby','yxQDrawerTitle');d.dataset.owner=owner;
 const head=yxQTag('div'),title=yxQTag('h3',picked?t.detail:review.length?t.needsReview:t.outbox);head.className='yxQDrawerHead';title.id='yxQDrawerTitle';const x=yxQButton(picked?t.back:t.close,()=>picked?yxQDrawer():d.close());x.autofocus=true;head.append(title,x);d.append(head);
 if(picked){const box=yxQTag('section');box.className='yxQDetail';const reason=yxQTag('strong',yxQFullReason(picked,t));box.append(reason,yxQTag('p',picked.e?.desc||picked.e?.sku),yxQTag('small',[picked.e?.market,picked.e?.expiry].filter(Boolean).join(' · ')));
  const actions=yxQTag('div');actions.className='yxQDrawerActions';if(picked.status==='review')actions.append(yxQButton(t.review,()=>{d.close();void flushQueue(true,picked.e._tmp);}));
  actions.append(yxQButton(t.discard,async()=>{if(await yxQDiscard(picked.id,true))yxQDrawer();}));box.append(actions);d.append(box);
 }else{
  if(pending.length){const line=yxQTag('div');line.className='yxQLine';line.append(yxQTag('span',t.outbox+' ('+pending.length+')'),yxQButton(t.retry,()=>{d.close();void flushQueue(true);}));d.append(line);}
  if(auth.length){const line=yxQTag('div');line.className='yxQLine';line.append(yxQTag('span',t.auth),yxQButton(t.sign,()=>{if(owner===qEmp()){d.close();yxVisitRequireSignIn();}}));d.append(line);}
  if(review.length){const list=yxQTag('div');list.className='yxQDrawerList';for(const r of review){const button=yxQTag('button');button.type='button';button.className='yxQReviewRow';button.onclick=()=>{if(owner===qEmp())yxQDrawer(r.id);};const reason=yxQTag('strong',yxQShortReason(r,t)),item=yxQTag('span',r.e?.desc||r.e?.sku),date=yxQTag('bdi',r.e?.expiry);reason.className='yxQReviewReason';item.className='yxQItemName';date.className='yxQItemDate';button.append(reason,item,date);button.setAttribute('aria-label',[reason.textContent,item.textContent,date.textContent].join(' · '));list.append(button);}d.append(list);}
  if(!rows.length)d.append(yxQTag('p',t.none));
 }
 d.addEventListener('close',()=>d.remove(),{once:true});document.body.append(d);d.showModal();
}
function renderQueue(){const b=$('queueBanner');if(!b)return;const emp=qEmp(),rows=yxQOwnRows(),t=yxQStr(),saved=$('yxEntrySaved'),link=$('yxQReceiptLink');b.setAttribute('translate','no');const shownReceipt=saved&&!saved.hidden;
 const d=$('yxQDrawer');if(d&&d.dataset.owner!==emp)d.close();
 const review=yxQReviewRows(rows), auth=rows.some(r=>r.status==='auth');const label=review.length?t.needsReview+' ('+review.length+')':auth?t.sign:t.outbox+' ('+rows.length+')';
 if(link){link.hidden=!rows.length||review.length>0||auth;link.textContent=t.outbox+' ('+rows.length+')';link.onclick=()=>yxQDrawer();}
 const compact=!!(rows.length&&(review.length||auth||!shownReceipt));const key=JSON.stringify([emp,yxQFail,compact,rows.length,review.length,auth,document.documentElement.lang]);if(b.dataset.key===key)return;b.dataset.key=key;b.replaceChildren();b.classList.toggle('hidden',!compact&&!(emp&&yxQFail));
 if(yxQFail&&emp)b.append(yxQTag('div',t.failed));
 if(compact){const open=yxQButton(label,()=>yxQDrawer());open.id='yxQOpen';open.className='yxQOpen';open.setAttribute('aria-haspopup','dialog');const view=yxQTag('span',t.view);view.className='yxQViewHint';view.setAttribute('aria-hidden','true');open.append(view);b.append(open);}
}
new MutationObserver(renderQueue).observe($('yxEntrySaved'),{attributes:true,attributeFilter:['hidden']});
function yxQAskDiscard(){return new Promise(resolve=>{
 if($('yxQDiscardDialog')){resolve(false);return;}const t=yxQStr(),d=yxQTag('dialog'),form=yxQTag('form'),title=yxQTag('h3',t.ask),body=yxQTag('p',t.askBody),actions=yxQTag('div');
 d.id='yxQDiscardDialog';d.className='yxvf-dialog';d.dir=document.documentElement.dir||'rtl';d.translate=false;d.setAttribute('aria-labelledby','yxQDiscardTitle');d.setAttribute('aria-describedby','yxQDiscardText');form.method='dialog';title.id='yxQDiscardTitle';body.id='yxQDiscardText';actions.className='yxvf-actions';
 const ok=yxQTag('button',t.discard),cancel=yxQTag('button',t.cancel);ok.className='btn ghost';cancel.className='btn';ok.value='discard';cancel.value='cancel';cancel.autofocus=true;actions.append(cancel,ok);form.append(title,body,actions);d.append(form);
 d.addEventListener('close',()=>{const yes=d.returnValue==='discard';d.remove();resolve(yes);},{once:true});document.body.append(d);d.showModal();
});}
async function yxQDiscard(k,ask=false){const emp=qEmp();if(!emp||!await yxQInit()||emp!==qEmp()||(ask&&!await yxQAskDiscard()))return false;
 try{const row=await yxOutbox.get(k);if(!row||row.emp!==emp||emp!==qEmp())return false;if(!await yxOutbox.discard(k,emp)){toast(yxQStr().other);return false;}
  LS.set('visitReceiptsV1',yxVisitReceiptStore().filter(x=>!(x.emp===emp&&x.key===row.e?._tmp)));await yxQRefresh();yxQPaintMine();yxQPing();return true;
 }catch(_){toast(yxQStr().failed);return false;}}
async function yxQResume(){if(!await yxQInit())return;const owner=qEmp();if(!owner)return;const rows=await yxQRefresh();for(const r of rows)if(r.emp===owner&&r.status==='auth'&&qEmp()===owner)await yxOutbox.change(r.id,'pending');await yxQRefresh();yxQPaintMine();yxQPing();yxQWake();}
function yxQWake(delay=0){clearTimeout(yxQDrawTimer);if(document.hidden)return;yxQDrawTimer=setTimeout(()=>void flushQueue(),delay);}
function yxQBackoff(){yxQFailures=Math.min(5,yxQFailures+1);const delay=Math.min(60000,2500*2**(yxQFailures-1))+Math.floor(Math.random()*700);yxQNext=Date.now()+delay;yxQWake(delay);}
function yxQSameVisit(e,v){return !!e&&!!v&&e.market===v.market&&String(e.emp)===String(v.emp)&&(!e._visit?Number.isFinite(Date.parse(v.startedAt))&&Date.parse(e.createdAt)>=Date.parse(v.startedAt):e._visit===yxVisitKey(v));}
function yxQVisitOK(e){return !!(e._yxVisitAudit?.id&&e._yxVisitAudit?.start);}
function yxQErr(e){const m=String(e?.message||'').toLowerCase(),code=e?.rpcCode,status=e?.status,t=yxQStr();
 if(yxDupConflict(e))return ['blocked',yxDupText().duplicate];
 if(e?.message==='YX_WEAK_VISIT_UNKNOWN')return ['blocked',t.old];
 if(e?.message==='YX_WEAK_VISIT_CLOSED')return ['blocked',yxQSay('زيارتها الأصلية انتهت. المسودة محفوظة وما انرسلت.','The original visit is closed. This draft is saved and was not sent.')];
 if(yxqFailure(e))return ['review',t.qty];
 if(code==='PGRST202'||code==='PGRST000'||code==='57014'||status===408||status===429||status===503||status>=500||!status)return ['pending',t.net];
 if(m==='emp'||m.startsWith('employee suspended')||status===401||code==='PGRST301'||code==='PGRST303'||isPinErr(e))return ['auth',t.auth];
 if(status===403||code==='42501'||/market not yours|denied|market access|coverage/.test(m))return ['blocked',t.denied];
 if(status===400||status===422)return ['blocked',t.invalid];return ['pending',t.net];}
async function flushQueue(manual=false,target=''){
 const emp=qEmp(),t=yxQStr();if(yxQSyncing||!emp||!booted||(!manual&&(document.hidden||Date.now()<yxQNext)))return;
 if(!navigator.onLine){if(manual===true)toast(t.net);return;}yxQSyncing=true;flushing=true;let locked=false,n=0,last='';
 try{if(!await yxQInit()||emp!==qEmp())return;const all=await yxQRefresh(),list=all.filter(r=>r.emp===emp&&(r.status==='pending'||(manual===true&&target&&r.status==='review'))&&(!target||r.e?._tmp===target)).sort((a,b)=>String(a.e.createdAt).localeCompare(String(b.e.createdAt)));
  if(!list.length){if(manual===true)toast(t.none);return;}
  for(const item of list.slice(0,20)){
   if(emp!==qEmp()||!navigator.onLine)break;locked=await yxOutbox.claim();if(!locked){yxQWake(3500);break;}
   const r=await yxOutbox.get(item.id);if(!r||r.emp!==emp||!['pending','review'].includes(r.status)||emp!==qEmp())continue;
   const e=r.e;
   if(!yxQVisitOK(e)){await yxOutbox.change(r.id,'blocked',t.old);if(emp===qEmp())yxVisitReceiptRecord(e,'bad',t.old);continue;}
   try{const sent=await yxqCall(async proof=>{if(qEmp()!==emp||!await yxOutbox.claim()||qEmp()!==emp)throw Error('YXQ_CANCEL');if(proof){await yxOutbox.remember(r.id,proof);if(qEmp()!==emp)throw Error('YXQ_CANCEL');}return run('saveQueuedEntry',e,emp,proof);},e.desc,e.market,manual===true&&!!target,r.proof||null);
    if(!sent?.id)throw Error('Save not confirmed');await yxOutbox.change(r.id,'sent','',String(sent.id));
    if(emp===qEmp()){yxVisitReceiptRecord(e,'sent');if(!mine.some(x=>String(x.id)===String(sent.id)))mine.unshift({...e,id:sent.id});}n++;yxQFailures=0;yxQNext=0;
   }catch(err){const [status,why]=yxQErr(err);if(status==='pending'){await yxOutbox.change(r.id,'pending');yxQBackoff();last=why;break;}
    await yxOutbox.change(r.id,status,why);last=why;if(emp===qEmp()&&status==='blocked')yxVisitReceiptRecord(e,'bad',why);if(status==='auth')break;
   }
  }
  if(list.length>20&&!last)yxQWake(500);
 }catch(_){yxQFail=true;last=t.failed;yxQBackoff();}
 finally{if(locked)try{await yxOutbox.release();}catch(_){}yxQSyncing=false;flushing=false;try{await yxQRefresh();yxQPaintMine();yxQPing();}catch(_){yxQFail=true;renderQueue();}if(emp===qEmp()){if(n){if(manual===true)toast(t.sent);void yxVaRefresh();if(yxMineActive())void yxMineFetch();}else if(manual===true&&last)toast(last);}}
}
try{if(window.BroadcastChannel){yxQChan=new BroadcastChannel('yx-promoter-outbox-v1');yxQChan.onmessage=()=>{if(!yxQReady)return;void yxQRefresh().then(yxQPaintMine).catch(()=>{});};}}catch(_){}
window.addEventListener('online',()=>{yxQNext=0;yxQWake();});window.addEventListener('pageshow',()=>{if(booted)yxQWake();});
document.addEventListener('visibilitychange',()=>{if(!document.hidden){if(yxQReady)void yxQRefresh().then(yxQPaintMine).catch(()=>{});yxQNext=0;yxQWake();}});
window.addEventListener('storage',e=>{if(e.key==='exp.empOk'||e.key==='ycx.unified.role'){if(yxQReady){yxQPaintMine();void yxQRefresh().then(yxQPaintMine).catch(()=>{});}}});
new MutationObserver(renderQueue).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
setInterval(()=>{if(!document.hidden&&!yxQSyncing){if(yxQReady&&qEmp())void yxQRefresh().then(yxQPaintMine).catch(()=>{});if(!yxQNext||Date.now()>=yxQNext)yxQWake();}},25000);

async function loadMine(){
  const owner=String(LS.get('empOk',null)?.emp||'');
  try{
    const list=await run('getMyEntries', DEVICE, PIN, LS.get('emp',''), EC());
    if(owner!==String(LS.get('empOk',null)?.emp||''))return;
    yxVisitMineOwner=owner;
    const pend=mine.filter(e=>e._pending&&String(e.emp||'')===owner);
    mine=pend.concat(list||[]);
    renderMine(); renderVisitList(); covDefault();if(owner&&visit()?._yxVisitAudit)void yxVaRefresh(visit(),true);
  }catch(e){}
}
function covDefault(){ try{ if(yxVisitMineFilter)return; const L=LS.get('empOk',null), v=visit(); if(!L||!v||!v.market||!(L.cov||[]).includes(v.market)||window.__covSet===v.market) return; window.__covSet=v.market; MINE_SRC='mk'; MKS_M=v.market; fillMineMk(); loadMkStock(); }catch(e){} }

// ---------- expiry date boxes (day / month / year) ----------
(function(){
  const ex=$('expiry'), D=$('expD'), M=$('expM'), Y=$('expY'), er=$('expErr');
  const desc=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value');
  const Y0=new Date().getFullYear(), Y1=Y0+3;
  let inner=false;
  const dim=(y,m)=>new Date(y,m,0).getDate();
  function check(silent){
    const dv=D.value.trim(), mv=M.value.trim(), yv=Y.value.trim(), d=+dv, mo=+mv, y=+yv; let msg='', bad='';
    if(dv && !(d>=1&&d<=31)){ msg='اليوم لازم يكون من 1 إلى 31'; bad='D'; }
    else if(mv && !(mo>=1&&mo<=12)){ msg='الشهر لازم يكون من 1 إلى 12'; bad='M'; }
    else if(yv.length===4 && !(y>=Y0&&y<=Y1)){ msg='السنة لازم تكون من '+Y0+' إلى '+Y1; bad='Y'; }
    else if(dv&&mv&&yv.length===4 && d>dim(y,mo)){ msg='هذا الشهر فيه '+dim(y,mo)+' يوم بس'; bad='D'; }
    D.classList.toggle('bad',bad==='D'); M.classList.toggle('bad',bad==='M'); Y.classList.toggle('bad',bad==='Y');
    er.textContent=msg;
    const ok=!msg && dv && mv && yv.length===4;
    const val=ok? y+'-'+String(mo).padStart(2,'0')+'-'+String(d).padStart(2,'0') : '';
    const changed=desc.get.call(ex)!==val;
    inner=true; desc.set.call(ex,val); inner=false;
    if(!silent && changed) ex.dispatchEvent(new Event('change'));
  }
  Object.defineProperty(ex,'value',{configurable:true,get(){ return desc.get.call(ex); },set(v){
    desc.set.call(ex,v); if(inner) return;
    const m=String(v||'').match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
    D.value=m?String(+m[3]):''; M.value=m?String(+m[2]):''; Y.value=m?m[1]:'';
    check(true);
    ex.dispatchEvent(new Event('change'));
  }});
  const dig=(el,n)=>{ const v=el.value.replace(/\D/g,'').slice(0,n); if(v!==el.value) el.value=v; };
  D.addEventListener('input',()=>{ dig(D,2); if(D.value.length===2||+D.value>3) M.focus(); check(); });
  M.addEventListener('input',()=>{ dig(M,2); if(M.value.length===2||+M.value>1) Y.focus(); check(); });
  Y.addEventListener('input',()=>{ dig(Y,4); check(); });
  Y.addEventListener('blur',()=>{ if(Y.value.length===2){ Y.value='20'+Y.value; check(); } });
  [D,M].forEach(el=>el.addEventListener('blur',()=>{ if(el.value.length===1 && el.value!=='0') el.value='0'+el.value; check(); }));
})();
/* Quantity integrity: shown only after the server identifies a comparable increase. */
function yxqErr(e){return e?.message==='YXQ_INCREASE'&&e?.yxq&&/^\d+$/.test(e.yxq.ref)&&[e.yxq.prior,e.yxq.now].every(a=>Array.isArray(a)&&a.length===3&&a.every(x=>Number.isSafeInteger(x)&&x>=0));}
const yxqText=(tag,value,cls)=>{const node=document.createElement(tag);if(cls)node.className=cls;if(value!=null)node.textContent=value;return node;};
function yxqFmt(q,L){const units=L==='en'?['carton','outer','piece']:['كرتون','أوتر','حبة'],n=new Intl.NumberFormat(L==='en'?'en-GB':'ar-SA-u-nu-latn');return q.map((x,i)=>x?n.format(x)+' '+units[i]+(L==='en'&&x!==1?'s':''):null).filter(Boolean).join(' · ')||n.format(0);}
function yxqAsk(data,item,market){return new Promise(resolve=>{
 const t=yxqText,L=document.documentElement.lang==='en'?'en':'ar',ar=L==='ar';
 if(document.querySelector('.yxq-dialog')){resolve(null);return;}
 const d=t('dialog',null,'yxq-dialog'), box=t('section',null,'yxq-card');d.dir=ar?'rtl':'ltr';d.setAttribute('aria-labelledby','yxq-title');
 const title=t('h3',ar?'زادت الكمية؟ اختر السبب':'Quantity increased? Pick a reason');title.id='yxq-title';
 box.append(title,t('p',ar?'هذا يظهر فقط إذا زاد العدّ على رقم سابق قابل للمقارنة لنفس التشغيلة.':'Only shown when this count exceeds a comparable count for the same batch.','hint'));
 box.append(t('strong',item||''),t('p',[market,(ar?'التشغيلة ':'Batch ')+data.lot].filter(Boolean).join(' · '),'hint'));
 const cmp=t('div',null,'yxq-compare');
 for(const [label,q] of [[ar?'آخر عدّ مؤكّد':'Previous confirmed count',data.prior],[ar?'العدّ الآن':'New count',data.now]]){const tile=t('div');tile.append(t('p',label,'hint'),t('strong',yxqFmt(q,L)));cmp.append(tile);}box.append(cmp);
 const delta=data.now.map((x,i)=>x-data.prior[i]);box.append(t('p',(ar?'زيادة ':'Increase: ')+yxqFmt(delta,L)+(ar?'. اختيار السبب يحفظ العدّ بضغطة واحدة.':'. Pick a reason to save the count.'),'yxq-delta'));
 let done=false;const end=(value)=>{if(done)return;done=true;d.close();d.remove();resolve(value);};d.addEventListener('cancel',e=>{e.preventDefault();end(null);});
 box.append(t('h4',ar?'سبب الزيادة':'Reason for increase'));
 for(const [reason,label] of (ar?[['supply','توريد لنفس التشغيلة'],['count','تصحيح العدّ'],['other','سبب آخر']]:[['supply','New supply for the same batch'],['count','Count correction'],['other','Other reason']])){const b=t('button',label,'yxq-reason');b.type='button';b.onclick=()=>end({reason,ref:data.ref,qty:data.now});box.append(b);}
 const back=t('button',ar?'الرجوع لتعديل الكمية':'Go back to edit quantity','yxq-back');back.type='button';back.autofocus=true;back.onclick=()=>end(null);box.append(back);d.append(box);document.body.append(d);d.showModal();
 });}
async function yxqCall(call,item,market,manual=true,proof=null){
 const who=String(LS.get('empOk',null)?.emp||LS.get('emp','')||'');
 for(let i=0;i<4;i++){try{return await call(proof);}catch(e){if(!yxqErr(e)||!manual||i===3)throw e;proof=await yxqAsk(e.yxq,item,market);if(!proof||who!==String(LS.get('empOk',null)?.emp||LS.get('emp','')||''))throw Error('YXQ_CANCEL');}}
}
function yxqFailure(e){return e?.message==='YXQ_CANCEL'||e?.message==='YXQ_INCREASE';}

// Location tag for each existing positive quantity; no additional step in Save.
const yxl=(()=>{
 const unit={qCs:['cs','store','كرتون','Carton'],qOu:['ou','shelf','أوتر','Outer'],qPc:['pc','shelf','حبة','Each']};
 const T=(a,b)=>LANG==='en'?b:a, place=k=>k==='store'?T('مستودع','Back-store'):T('رف','Shelf');
 let picked=Object.create(null), controls=Object.create(null), hint=null;
 const state=k=>picked[k]||unit[k][1];
 function reset(){picked=Object.create(null);paint();}
 function paint(){if(!hint)return;const item=!!current;hint.hidden=!item;hint.firstElementChild.textContent=T('الموقع حسب الوحدة. اضغط عليه إذا كان المكان مختلف.','Location follows the unit. Tap to change it.');for(const k in unit){const b=controls[k];if(!b)continue;const v=state(k);b.hidden=!item;b.classList.toggle('yxl-override',!!picked[k]);b.firstElementChild.textContent=place(v);b.setAttribute('aria-label',T(`موقع ${unit[k][2]}: ${place(v)}. اضغط للتغيير.`,`${unit[k][3]} location: ${place(v)}. Tap to change.`));b.title=T('اضغط لتبديل الموقع','Tap to switch location');}}
 function init(){const qty=$('qCs')?.closest('.qty');if(!qty)return;hint=document.createElement('div');hint.className='yxl';hint.hidden=true;hint.translate=false;hint.innerHTML='<p class="yxl-cap"></p>';qty.before(hint);
  for(const k in unit){const b=document.createElement('button');const p=$(k).closest('.qbox');b.type='button';b.className='yxl-btn';b.dataset.yxl=k;b.hidden=true;b.translate=false;b.innerHTML='<span></span><span aria-hidden="true">⇄</span>';p.append(b);controls[k]=b;b.onclick=()=>{if(!current)return;const next=state(k)==='store'?'shelf':'store';if(next===unit[k][1])delete picked[k];else picked[k]=next;paint();};}
  $('langBtn').addEventListener('click',()=>queueMicrotask(paint));paint();
 }
 function params(cs,ou,pc){const qtys={qCs:cs,qOu:ou,qPc:pc};return Object.fromEntries(Object.entries(unit).filter(([k])=>qtys[k]>0).map(([k,v])=>[v[0],state(k)]));}
 return {init,reset,params};
})();
yxl.init();

// Scan-time existing stock review. Only the authenticated server may name editable rows.
let yxD={seq:0, v:null, rows:[], read:'idle', decision:'idle', editor:null, timer:null, forced:''};
const yxDupBox=()=>$('itemBox');
function yxDupText(){return document.documentElement.lang==='en'?{
 check:'Checking records in this store…',unverified:'Store records not verified',later:'Entry will be checked when it syncs.',registered:'Previously recorded · expires ',multiple:'Previously recorded · ',others:' + more',confirm:'Confirm',edit:'Edit quantity',pick:'Choose the existing record',sole:'Choose a record in My Entries',noEdit:'You cannot edit this record',online:'Connect to edit quantity',stale:'The record changed. Scan again or reload.',again:'Refresh',duplicate:'This item and expiry are already recorded.',pending:'Same item and expiry already awaiting sync.',save:'Save quantity change',cancel:'Back',title:'Edit quantity on the existing record',batch:'Lot',expiry:'Expiry',pcs:'Each',cartons:'Cartons',outers:'Outers',ok:'Quantity updated',units:'Use the sold-out action for zero stock.',notSaved:'Quantity was not updated.',busy:'Saving…'
 }:{check:'جارِ التحقق من سجل السوق…',unverified:'سجل السوق ما تأكّد',later:'يُراجع الإدخال عند المزامنة.',registered:'مسجّل سابقًا · انتهاء ',multiple:'مسجّل سابقًا · ',others:' + أخرى',confirm:'تأكيد',edit:'تعديل الكمية',pick:'اختر السجل الموجود',sole:'اختر السجل من «إدخالاتي»',noEdit:'ما عندك صلاحية لتعديل هذا السجل',online:'اتصل بالإنترنت لتعديل الكمية',stale:'السجل تغيّر. حدّثه قبل التعديل.',again:'تحديث',duplicate:'هذا الصنف بنفس التاريخ مسجّل في السوق.',pending:'نفس الصنف والتاريخ بانتظار المزامنة.',save:'حفظ تعديل الكمية',cancel:'رجوع',title:'تعديل كمية السجل',batch:'التشغيلة',expiry:'الانتهاء',pcs:'حبة',cartons:'كرتون',outers:'أوتر',ok:'تم تعديل الكمية',units:'إذا الكمية صفر، استخدم «الصنف نفد».',notSaved:'ما تعدّلت الكمية.',busy:'جارِ الحفظ…'};}
function yxDupScope(it=current){const v=visit(),emp=yxVisitOwner();return v&&emp&&it?{emp, market:v.market, sku:String(it.sku), start:v._yxVisitAudit?.id||v.yxFinishKey||v.startedAt||v._start||''}:null;}
function yxDupSame(v){const x=yxDupScope();return !!(x&&v&&x.emp===v.emp&&x.market===v.market&&x.sku===v.sku&&x.start===v.start&&curTab==='entry');}
function yxDupPanel(){let n=$('yxDupPanel');if(!n){n=document.createElement('section');n.id='yxDupPanel';n.translate=false;yxDupBox().append(n);}return n;}
function yxDupForm(block){const det=$('detCard');det.classList.toggle('yx-dup-hide',block);det.classList.toggle('yx-dup-flow',!!yxD.v);const hint=yxDupBox().querySelector('.yxDupDateHint');if(hint)hint.hidden=block;}
function yxDupReset(){const seq=yxD.seq+1;clearTimeout(yxD.timer);yxD={seq,v:null,rows:[],read:'idle',decision:'idle',editor:null,timer:null,forced:''};$('yxDupPanel')?.remove();$('yxDupEditor')?.remove();yxDupForm(false);}
function yxDupTag(tag,txt,cls=''){const n=document.createElement(tag);if(txt!==null)n.textContent=txt;if(cls)n.className=cls;return n;}
function yxDupBtn(text,fn,ghost=false){const b=yxDupTag('button',text,ghost?'btn ghost':'btn');b.type='button';b.addEventListener('click',fn);return b;}
function yxDupDate(s){const x=yxDupTag('bdi',s.split('-').reverse().join('/'));x.dir='ltr';return x;}
function yxDupMsg(n,txt,role='status'){const p=yxDupTag('p',txt,'yxDupNote');p.setAttribute('role',role);n.append(p);return p;}
function yxDupLine(panel,t){const b=yxDupTag('div',null,'yxDupLine');const mark=yxDupTag('span','⚠','yxDupMark');mark.setAttribute('aria-hidden','true');const msg=yxDupTag('span',yxD.read==='check'?t.check:yxD.read==='unknown'?t.unverified:t.registered);const expiry=yxD.rows[0]?.expiry||yxD.forced;
 if(yxD.read==='ready'&&expiry){msg.append(yxDupDate(expiry));if(new Set(yxD.rows.map(x=>x.expiry)).size>1){msg.append(t.others);}}
 b.append(mark,msg);b.setAttribute('role','status');panel.append(b);}
function yxDupDraw(){if(!yxDupSame(yxD.v)||yxDupBox().classList.contains('hidden'))return;const t=yxDupText(),panel=yxDupPanel();panel.replaceChildren();
 if(yxD.read==='ready'&&!yxD.rows.length&&!yxD.forced){yxDupForm(false);return;}
 yxDupLine(panel,t);
 if(yxD.read==='check'){yxDupForm(true);return;}
 if(yxD.read==='unknown'){yxDupForm(false);yxDupMsg(panel,t.later);if(navigator.onLine)panel.append(yxDupBtn(t.again,()=>yxDupStart(current,false,yxD.forced),true));return;}
 if(yxD.forced)yxDupMsg(panel,t.duplicate,'alert');
 if(yxD.decision==='new'&&!yxD.forced){yxDupForm(false);return;}
 if(yxD.decision==='edit'||yxD.decision==='qty'){yxDupForm(true);return;}
 yxDupForm(true);
 const actions=yxDupTag('div',null,'yxDupActions');actions.append(yxDupBtn(t.confirm,()=>{if(!yxDupSame(yxD.v))return;yxD.decision='new';yxD.forced='';yxDupDraw();$('expD').focus({preventScroll:true});$('detCard').scrollIntoView({behavior:'smooth',block:'start'});}));
 const edit=yxDupBtn(t.edit,()=>yxDupPick(panel),true);actions.append(edit);panel.append(actions);
 edit.disabled=covVisit()||!navigator.onLine||!yxD.rows.some(r=>r.canEdit)||yxD.more;
 if(edit.disabled)yxDupMsg(panel,!navigator.onLine?t.online:yxD.more?t.sole:t.noEdit);
}
function yxDupParse(res,scope){if(!res||typeof res.market!=='string'||!res.market||res.sku!==scope.sku||!Number.isFinite(Date.parse(res.asOf))||typeof res.more!=='boolean'||!Array.isArray(res.rows)||res.rows.length>200)throw Error('history');
 const idOk=x=>typeof x==='string'&&/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(x);for(const r of res.rows){if(!r||!/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(r.expiry)||!Number.isFinite(Date.parse(r.at))||!(r.batch===null||typeof r.batch==='string')||typeof r.canEdit!=='boolean'||(r.canEdit&&(!idOk(r.id)||!/^[0-9a-f]{32}$/i.test(r.revision)||![r.cs,r.ou,r.pc].every(n=>Number.isInteger(n)&&n>=0))))throw Error('history');}
 return res;}
function yxDupStart(it,scroll=true,force=''){yxDupReset();const v=yxDupScope(it);if(!v)return;const seq=yxD.seq;yxD.v=v;yxD.forced=force;yxD.deniedExpiry=force;yxD.read=navigator.onLine?'check':'unknown';yxDupDraw();
 if(scroll){const card=$('yxEntryScanCard');setTimeout(()=>{if(yxDupSame(v)&&yxD.seq===seq)(yxD.read==='ready'&&!yxD.rows.length?$('detCard'):card).scrollIntoView({behavior:'smooth',block:'start'});},60);}
 if(!navigator.onLine)return;
 let timedOut=false;yxD.timer=setTimeout(()=>{if(yxD.seq!==seq||!yxDupSame(v))return;timedOut=true;yxD.read='unknown';yxDupDraw();},2500);
 void (async()=>{try{const res=yxDupParse(await run('yxDupHistory',v.market,v.sku),v);if(yxD.seq!==seq||!yxDupSame(v)||timedOut)return;
  yxD.rows=res.rows;yxD.mid=res.market;yxD.more=res.more;yxD.read='ready';yxDupDraw();if(scroll&&!yxD.rows.length&&!force&&document.activeElement===$('code'))$('detCard').scrollIntoView({behavior:'smooth',block:'start'});
 }catch(_){if(yxD.seq===seq&&yxDupSame(v)&&!timedOut){yxD.read='unknown';yxDupDraw();}}finally{if(yxD.seq===seq)clearTimeout(yxD.timer);}})();
}
function yxDupPick(){if(!yxDupSame(yxD.v)||yxD.read!=='ready'||!navigator.onLine||yxD.more)return;const t=yxDupText(),p=yxDupPanel();const editable=yxD.rows.filter(r=>r.canEdit);if(!editable.length)return;
 if(yxD.rows.length===1){yxDupOpenQty(editable[0]);return;}
 yxD.decision='edit';p.replaceChildren();yxDupLine(p,t);yxDupMsg(p,t.pick);const options=yxDupTag('div',null,'yxDupChoices');
 for(const r of yxD.rows){const detail=yxDupTag('span',null);detail.append(yxDupDate(r.expiry));if(r.batch)detail.append(' · ',yxDupTag('bdi',r.batch));detail.append(' · ',yxDupTag('bdi',fmtDT(r.at)));const b=yxDupBtn('',()=>yxDupOpenQty(r),true);b.append(detail);b.disabled=!r.canEdit;options.append(b);}
 p.append(options,yxDupBtn(t.cancel,()=>{yxD.decision='idle';yxDupDraw();},true));
}
const yxEditLocationKeys=['cs','ou','pc'];
const yxEditLocationText=(ar,en)=>document.documentElement.lang==='en'?en:ar;
function yxEditLocationMount(form,entry,picker,before,message){
 const host=document.createElement('div');host.className='yx-qty-location';host.hidden=true;form.insertBefore(host,before);
 const labels=[yxEditLocationText('موقع الكرتون المضاف','Location for newly added cartons'),yxEditLocationText('موقع الأوتر المضاف','Location for newly added outers'),yxEditLocationText('موقع الحبات المضافة','Location for newly added units')];
 const boxes=new Map();
 function clearPrompt(){if(message&&message.dataset.yxLocationPrompt==='yes'&&[...boxes.values()].every(({input})=>['shelf','store'].includes(input.value))){delete message.dataset.yxLocationPrompt;message.textContent='';}}
 function sync(){
  for(const [i,k] of yxEditLocationKeys.entries()){
   const add=!(Number(entry[k])>0)&&Number(picker(k)?.value)>0;
   if(!add){boxes.get(k)?.label.remove();boxes.delete(k);continue;}
   if(boxes.has(k))continue;
   const label=document.createElement('label');label.textContent=labels[i];
   const input=document.createElement('select');input.dataset.qtyLocation=k;input.setAttribute('aria-required','true');
   for(const [key,title] of [['',yxEditLocationText('اختر الموقع','Choose location')],['shelf',yxEditLocationText('على الرف','Shelf')],['store',yxEditLocationText('في المخزن','Backroom')]]){
    const item=document.createElement('option');item.value=key;item.textContent=title;input.append(item);
   }
   input.addEventListener('change',clearPrompt);label.append(input);host.append(label);boxes.set(k,{label,input});
  }
  host.hidden=!boxes.size;clearPrompt();
 }
 for(const k of yxEditLocationKeys){const input=picker(k);input?.addEventListener('input',sync);input?.addEventListener('change',sync);}
 sync();
 return q=>{
  sync();const result={};
  for(const [i,k] of yxEditLocationKeys.entries())if(!(Number(entry[k])>0)&&q[i]>0){
   const input=boxes.get(k)?.input,v=input?.value;if(v!=='shelf'&&v!=='store'){input?.focus();return null;}result[k]=v;
  }
  return result;
 };
}
function yxEditLocationProof(proof,locations){return Object.keys(locations).length?{...(proof||{}),location:locations}:proof;}
function yxEditLocationError(err,fallback){
 const raw=String(err?.message||'');
 if(raw.includes('YX_LOCATION_REQUIRED'))return yxEditLocationText('اختر موقع كل وحدة تضيف لها كمية. حدّث التطبيق إذا لم تظهر الخيارات.','Choose a location for each newly added pack level. Refresh the app if the choices do not appear.');
 if(raw.includes('YX_LOCATION_REFRESH'))return yxEditLocationText('تغيّر السجل. حدّث القائمة وحاول من جديد.','The record changed. Refresh the list and try again.');
 return fallback;
}

function yxEditLocationPrompt(msg){msg.dataset.yxLocationPrompt='yes';msg.textContent=yxEditLocationText('اختر موقع كل وحدة مضافة.','Choose a location for each newly added pack level.');}

function yxDupOpenQty(row){if(covVisit()||!row?.canEdit||!navigator.onLine||!yxDupSame(yxD.v))return;const t=yxDupText(),v=yxD.v;
 yxD.decision='qty';yxD.editor=row;const panel=yxDupPanel();panel.replaceChildren();const mini=yxDupTag('div',null,'yxDupLine');const text=yxDupTag('span',t.title+' · ');text.append(yxDupDate(row.expiry));mini.append(text);panel.append(mini);
 const e=yxDupTag('section',null,'card yxDupEditor');e.id='yxDupEditor';e.translate=false;const h=yxDupTag('h2',t.title);const meta=yxDupTag('p',t.expiry+' ','yxDupMeta');meta.append(yxDupDate(row.expiry));if(row.batch)meta.append(' · '+t.batch+' ',yxDupTag('bdi',row.batch));e.append(h,meta);
 const grid=yxDupTag('div',null,'yxDupUnits');for(const [name,key] of [[t.cartons,'cs'],[t.outers,'ou'],[t.pcs,'pc']]){const label=yxDupTag('label',name),input=yxDupTag('input',null);input.type='number';input.min='0';input.max='999999';input.inputMode='numeric';input.value=String(row[key]);input.dataset.unit=key;label.append(input);grid.append(label);}e.append(grid);
 const p=yxDupMsg(e,'');p.id='yxDupQtyErr';e.yxLocation= yxEditLocationMount(e,row,k=>e.querySelector('[data-unit="'+k+'"]'),p,p);const bar=yxDupTag('div',null,'yxDupActions');bar.append(yxDupBtn(t.save,()=>yxDupSaveQty()),yxDupBtn(t.cancel,()=>{if(yxD.saving)return;e.remove();yxD.editor=null;yxD.decision='idle';yxDupDraw();},true));e.append(bar);$('detCard').after(e);yxDupForm(true);
 requestAnimationFrame(()=>{if(yxDupSame(v)&&yxD.editor===row){e.scrollIntoView({block:'start',behavior:'smooth'});(e.querySelector('[data-unit="'+(row.pc?'pc':row.ou?'ou':'cs')+'"]')||e.querySelector('input')).focus({preventScroll:true});}});
}
function yxDupEditing(){return !!(yxD.editor&&yxDupSame(yxD.v));}
async function yxDupSaveQty(){if(!yxDupEditing()||yxD.saving)return;const t=yxDupText(),row=yxD.editor,v=yxD.v,state=yxD,box=$('yxDupEditor'),msg=$('yxDupQtyErr');if(!box||!msg)return;
 if(!navigator.onLine){msg.textContent=t.online;return;}const values=['cs','ou','pc'].map(k=>box.querySelector('[data-unit="'+k+'"]').value);
 if(!values.every(x=>/^\d{1,6}$/.test(x))){msg.textContent=t.notSaved;return;}const q=values.map(Number);if(q.every(x=>x===0)){msg.textContent=t.units;return;}
 const locations=box.yxLocation(q);if(!locations){yxEditLocationPrompt(msg);return;}
 state.saving=true;const buttons=[...box.querySelectorAll('button,input,select')];buttons.forEach(b=>b.disabled=true);msg.textContent=t.busy;
 try{const result=await yxqCall(proof=>{if(yxD!==state||!yxDupSame(v))throw Error('YXQ_CANCEL');return run('yxDupQty',state.mid,row.id,row.revision,...q,yxEditLocationProof(proof,locations));},current.desc,v.market);if(result?.ok!==true)throw Error('not saved');
  if(yxD!==state||!yxDupSame(v))return;toast(t.ok);void loadMine();yxDupStart(current,false);
 }catch(e){if(yxD===state&&yxDupSame(v)){if(e?.message==='YX_DUP_STALE'){msg.textContent=t.stale;box.append(yxDupBtn(t.again,()=>yxDupStart(current,false),true));buttons[0].hidden=true;}else msg.textContent=e?.message==='YXQ_CANCEL'?'':yxEditLocationError(e,t.notSaved);}}
 finally{state.saving=false;buttons.forEach(b=>b.disabled=false);}
}
function yxDupConflict(err){return err?.message==='YX_DUP_EXISTS';}
function yxDupRejected(exp){$('formErr').textContent=yxDupText().duplicate;if(current)yxDupStart(current,false,exp);}
function yxDupAllowNew(exp){const t=yxDupText(),v=yxDupScope();if(!v)return false;
 const scoped=yxDupSame(yxD.v);if(scoped&&(yxD.read==='check'||yxD.editor||(yxD.read==='ready'&&(yxD.rows.length||yxD.forced)&&yxD.decision!=='new')))return false;
 if(scoped&&(yxD.deniedExpiry===exp||yxD.rows.some(r=>r.expiry===exp))){yxDupRejected(exp);return false;}
 if(queue().some(r=>!r._bad&&qOwn(r)&&r.market===v.market&&String(r.sku)===v.sku&&r.expiry===exp)){$('formErr').textContent=t.pending;return false;}
 return true;
}
window.addEventListener('offline',()=>{if(!yxDupSame(yxD.v))return;if(yxD.editor){const note=$('yxDupQtyErr');if(note)note.textContent=yxDupText().online;return;}if(yxD.read==='check'){yxDupStart(current,false,yxD.forced);return;}yxDupDraw();});

let yxRecoveryAttempt=null;
function yxRecoveryNotice(err,ar,en){err.setAttribute('role','status');err.textContent=yxEntryText(ar,en);requestAnimationFrame(()=>err.scrollIntoView({block:'center',behavior:'instant'}));}
async function saveEntry(intent='only'){
  const err=$('formErr'); err.textContent='';
  const v=visit(); if(!v){ showTab('entry'); return; }
  if(yxDupEditing())return yxDupSaveQty();
  const acting=yxVisitOwner(),start=yxVisitKey(v);if(!acting){yxVisitRequireSignIn();return;}if($('saveBtn').disabled)return;
  const exp=$('expiry').value;
  const n = id => Math.max(0, parseInt($(id).value||'0',10)||0);
  const cs=n('qCs'), ou=n('qOu'), pc=n('qPc');
  if(!current) return err.textContent='امسح الصنف أو ابحث عنه أولاً.';
  if(!exp){$('expD').focus();return err.textContent=$('expErr').textContent||'أدخل تاريخ الانتهاء (اليوم / الشهر / السنة).';}
  if(cs+ou+pc===0){document.querySelector('#fourQuantity .qbox:not(.hidden) input')?.focus();return err.textContent='أدخل الكمية (كرتون أو أوتر أو حبة).';}
  const isCoverage=covVisit();
  const audit=v._yxVisitAudit,hasOfflineVisit=!!audit&&/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(audit.id||'')&&Number.isFinite(Date.parse(audit.start));
  if(!navigator.onLine&&(isCoverage||!hasOfflineVisit)){
    if(isCoverage)return err.textContent='تحتاج اتصال بالإنترنت لإضافة صنف إلى سوق تغطية.';
    yxRecoveryNotice(err,'هذا الإدخال ما انحفظ. الزيارة القديمة تحتاج اتصال بالنت للحفظ.','This entry was not saved. This older visit needs a connection to save.');return;
  }
  if(!yxDupAllowNew(exp))return;
  const btn=$('saveBtn'),secondary=$('yxSaveOnly'),item=current,method=yxEntryMethod;
  const after=()=>yxQClearForm(intent,method);
  const entry = {promoter:v.promoter, market:v.market, supervisor:v.supervisor||'', city:v.city||'', channel:v.channel||'',
    cat:current.cat, sku:current.sku, desc:current.desc, caseBc:current.cs, outerBc:current.ou, pieceBc:current.pc,
    batch:$('batch').value.trim(), batchSrc: $('batch').value.trim()?(batchSrc||'يدوي'):'', expiry:exp, cs, ou, pc, locations:yxl.params(cs,ou,pc), notes:$('notes').value.trim(),
    createdAt:new Date().toISOString(), device:DEVICE, emp:acting, _visit:start, _tmp:'L'+(window.crypto?.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2))};
  btn.disabled=secondary.disabled=true;
  if(v._yxVisitAudit)entry._yxVisitAudit=v._yxVisitAudit;
  if(!isCoverage&&hasOfflineVisit){
    try{
      if(!await yxQInit())throw Error('storage');
      if(yxVisitOwner()!==acting||yxVisitKey(visit())!==start)return;
      const stored=await yxOutbox.add(entry);if(stored!=='saved'){if(current===item)err.textContent=stored==='closing'?yxQStr().closing:yxDupText().pending;return;}
      if(yxVisitOwner()===acting){yxVisitReceiptRecord(entry,'queued');if(current===item&&yxVisitKey(visit())===start)after();}
      try{await yxQRefresh();yxQPaintMine();yxQPing();}catch(_){yxQFail=true;renderQueue();}yxQWake();
    }catch(e){if(current===item&&yxVisitOwner()===acting)err.textContent=yxQStr().failed;}
    finally{btn.disabled=secondary.disabled=false;yxVisitDraw();}
    return;
  }
  let retryKey='';
  if(!isCoverage){
    const {createdAt,_tmp,...payload}=entry;retryKey=JSON.stringify(payload);
    if(yxRecoveryAttempt?.key===retryKey){entry._tmp=yxRecoveryAttempt.tmp;entry.createdAt=yxRecoveryAttempt.at;}
    else if(yxRecoveryAttempt?.owner===acting&&yxRecoveryAttempt?.visit===start){
      btn.disabled=secondary.disabled=false;yxRecoveryNotice(err,'ما تأكد إرسال الإدخال السابق. راجع إدخالاتك قبل محاولة تسجيل بيانات مختلفة.','The previous send was not confirmed. Check your entries before trying to save different details.');return;
    }else{yxRecoveryAttempt={key:retryKey,tmp:_tmp,at:createdAt,owner:acting,visit:start};}
  }
  const local={...entry,_pending:true,_yxCoverageSending:true};
  yxVisitPending={emp:entry.emp,market:entry.market,key:entry._tmp,at:entry.createdAt,name:entry.desc,sku:entry.sku,state:'sending'};
  mine.unshift(local); renderMine(); renderVisitList();
  try{
    const r=await yxqCall(proof=>run('saveEntry',entry,PIN,proof),entry.desc,entry.market);
    if(!r?.id)throw Error('Save not confirmed');
    if(retryKey&&yxRecoveryAttempt?.key===retryKey)yxRecoveryAttempt=null;
    yxVisitReceiptRecord(entry,'sent');void yxVaRefresh();
    local.id=r.id; delete local._pending;delete local._yxCoverageSending;
    if(isCoverage)cvLoad();
    toast('تم الحفظ ✓');
  }catch(e){
    if(yxDupConflict(e)){if(retryKey&&yxRecoveryAttempt?.key===retryKey)yxRecoveryAttempt=null;mine=mine.filter(x=>x!==local);renderMine();renderVisitList();yxDupRejected(entry.expiry);return;}
    if(yxqFailure(e)){if(retryKey&&yxRecoveryAttempt?.key===retryKey)yxRecoveryAttempt=null;mine=mine.filter(x=>x!==local);renderMine();renderVisitList();if(e.message==='YXQ_INCREASE')err.textContent='العدّ السابق تغيّر. راجع الكمية وحاول مرة ثانية.';return;}
    if(isPinErr(e)){ mine=mine.filter(x=>x!==local); renderMine(); renderVisitList(); err.textContent='الرقم السري غير صحيح — أعد فتح الرابط.'; btn.disabled=false; return; }
    if(isEmpErr(e)){ mine=mine.filter(x=>x!==local); renderMine(); renderVisitList(); err.textContent='انتهى تسجيل دخولك أو رمزك تغيّر — سجّل دخول من جديد.'; LS.set('empOk',null); LS.set('visit',null); btn.disabled=false; return; }
    mine=mine.filter(x=>x!==local);renderMine();renderVisitList();
    if(isCoverage){err.textContent=errMsg(e);return;}
    yxRecoveryNotice(err,'ما تأكد الإرسال. الإدخال ما انحفظ على الجهاز. أعد المحاولة بنفس البيانات أو راجع إدخالاتك.','Send was not confirmed. This entry was not saved to this device. Retry with the same details or check your entries.');return;
  }finally{ yxVisitPending=null; btn.disabled=secondary.disabled=false; yxVisitDraw(); }
  renderMine(); renderVisitList();
  if(current===item&&yxVisitOwner()===acting&&yxVisitKey(visit())===start)after();
}
function yxQClearForm(intent,method){
  const visitKey=yxVisitKey(visit()),owner=yxVisitOwner();
  const focus=document.activeElement;if(focus&&$('v-entry').contains(focus))focus.blur();
  ['code','batch','expiry','qCs','qOu','qPc','notes'].forEach(id=>$(id).value='');$('fourPresetCheck').hidden=true;fourAutoLotDate='';
  yxDupReset();current=null; yxl.reset(); batchSrc=''; $('itemBox').classList.add('hidden'); $('results').innerHTML=''; $('expHint').innerHTML=''; $('codeHint').textContent=''; $('ocrHint').textContent=''; $('ocrSame').classList.add('hidden'); lastScanFile=null;
  yxEntryMethod='manual';
  requestAnimationFrame(()=>{
    if(current||!owner||yxVisitOwner()!==owner||yxVisitKey(visit())!==visitKey||$('v-entry').classList.contains('hidden')||document.hidden)return;
    const card=$('yxEntryScanCard'),title=card.querySelector('h2');
    window.scrollTo({top:0,behavior:'instant'});
    $('yxEntrySaved').classList.toggle('yxReceiptContinuing',intent==='next');
    if(intent!=='next'){if(title){title.tabIndex=-1;title.focus({preventScroll:true});}return;}
    if(method==='live'&&yxEntryAllowed()){void yxEntryOpenCamera();return;}
    if(method==='photo'||method==='gallery'){
      // A native picker cannot be reopened reliably without a new user tap after async save.
      const control=$(method==='photo'?'scanFile':'scanGal');control.focus({preventScroll:true});
      yxEntryStatus(method==='photo'?'اضغط «افتح الكاميرا» للصنف التالي.':'اختر صورة الصنف التالي.',method==='photo'?'Tap Open camera for the next item.':'Choose a photo for the next item.');return;
    }
    $('code').focus({preventScroll:true});
  });
}
$('saveBtn').addEventListener('click',()=>saveEntry('next'));
$('yxSaveOnly').addEventListener('click',()=>saveEntry('only'));
function yxSaveLabels(){ $('saveBtn').textContent=yxEntryText('حفظ والتالي','Save and next');$('yxSaveOnly').textContent=yxEntryText('حفظ فقط','Save only'); }
yxSaveLabels();new MutationObserver(yxSaveLabels).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});

function armDelete(btn, fn){
  btn.addEventListener('click',async()=>{
    if(!btn.classList.contains('arm')){ btn.classList.add('arm'); btn.textContent='تأكيد'; setTimeout(()=>{btn.classList.remove('arm');btn.textContent='حذف';},3000); return; }
    btn.disabled=true; try{ await fn(); toast('تم الحذف'); }catch(e){ if(!(e&&e.message==='cancel')) toast('تعذّر الحذف — تأكد من الإنترنت'); btn.disabled=false; btn.classList.remove('arm'); btn.textContent='حذف'; }
  });
}
async function deleteMine(e){
  if(e._pending){const r=yxQRows.find(r=>r.e?._tmp===e._tmp&&r.emp===qEmp());if(!r||!await yxQDiscard(r.id,true))throw Error('cancel');}
  else { const rs=await askReason('سبب حذف الصنف'); if(!rs) throw new Error('cancel'); const ok=await run('deleteEntry', e.id, DEVICE, PIN, LS.get('emp',''), EC(), rs.reason, rs.note); if(!ok) throw new Error('nf'); }
  mine=mine.filter(x=>x!==e); renderMine(); renderVisitList();
  if(!e._pending&&visit()?.market===e.market&&yxVisitOwner()){void yxVaRefresh();void loadChecklist(true);}
}
/* Withdrawal flow, scoped to the existing signed-in role. */
var WD=[];
function wdBind(box,list){box.querySelectorAll('.wdout').forEach(b=>b.onclick=()=>wdConfirm(list[+b.dataset.i],b));}
async function wdConfirm(e,b){
 const ov=document.createElement('div');ov.className='rsn-ov';ov.innerHTML=`<div class="rsn"><h3>إخراج الصنف من السوق</h3><div class="sub">${itn(e.desc,e.sku)} · ${daysLeft(e.expiry)} يوم</div><div class="sub" style="margin-top:6px">يتسجل «تم إخراج الصنف» ويدخل تقرير المسحوبات، ويطلع من قائمة الأصناف القريبة.</div><div class="sub">كرتون ${+e.cs||0} · أوتر ${+e.ou||0} · حبة ${+e.pc||0}</div><div class="act"><button class="ok" style="background:#1E9E6A">تأكيد الإخراج</button><button class="no">إلغاء</button></div></div>`;
 document.body.appendChild(ov);ov.querySelector('.no').onclick=()=>ov.remove();ov.querySelector('.ok').onclick=async()=>{const ok=ov.querySelector('.ok');ok.disabled=true;try{if(e._yxMid&&(!yxMineActive()||e._yxWho!==yxMineWho()||e._yxMid!==yxMineState.market))throw Error(yxMineText().roll);if(!await run('withdrawEntry',e.id))throw Error('not_saved');mine=mine.filter(x=>x.id!==e.id);renderMine();renderVisitList();if(e._yxMid&&yxMineActive())void yxMineFetch();void yxVaRefresh();void yxMvLoad(visit(),true);ov.remove();toast('تم إخراج الصنف ✓');}catch(err){ok.disabled=false;toast('تعذّر الإخراج، حدّث الصفحة وتأكد من الإنترنت');}};
}
function wdInit(){const parent=$('repApp');if(!parent)return;if($('wdPanel')){WD=[];$('wdRows').textContent='جارِ التحميل';wdLoad();return;}const p=document.createElement('div');p.id='wdPanel';p.className='card';p.style.marginTop='12px';p.innerHTML=`<h2 style="margin:0 0 6px">تقرير المسحوبات</h2><div class="hint">أصناف تم إخراجها قبل الانتهاء (باقي أقل من 30 يوم). أرقام وأسماء فقط</div><div class="toolbar" style="gap:6px;flex-wrap:wrap;margin-top:10px"><button class="btn sec" id="wdWeek">هذا الأسبوع</button><button class="btn sec" id="wdMonth">هذا الشهر</button><select id="wdMarket"><option value="">كل الأسواق</option></select><select id="wdEmp"><option value="">كل الموظفين</option></select></div><div class="toolbar" style="gap:6px;flex-wrap:wrap"><input style="width:auto;flex:1;min-width:135px" id="wdFrom" type="date" aria-label="من تاريخ"><input style="width:auto;flex:1;min-width:135px" id="wdTo" type="date" aria-label="إلى تاريخ"><select id="wdLang" aria-label="لغة التقرير"><option value="ar">العربية</option><option value="en">English</option></select><button class="btn" id="wdLoad">تحديث</button></div><div id="wdRows" class="hint">اضغط تحديث لعرض المسحوبات</div><div style="display:flex;gap:6px;margin-top:10px"><button class="btn" id="wdPDF">PDF ↓</button><button class="btn" id="wdExcel">Excel ↓</button></div>`;parent.after(p);
 const dt=new Date(todayStr()+'T12:00:00');dt.setDate(dt.getDate()-6);$('wdFrom').value=dt.toISOString().slice(0,10);$('wdTo').value=todayStr();
 $('wdLoad').onclick=wdLoad;['wdMarket','wdEmp','wdFrom','wdTo'].forEach(id=>$(id).onchange=wdRender);$('wdWeek').onclick=()=>{const d=new Date(todayStr()+'T12:00:00');d.setDate(d.getDate()-6);$('wdFrom').value=d.toISOString().slice(0,10);$('wdTo').value=todayStr();wdRender();};$('wdMonth').onclick=()=>{$('wdFrom').value=todayStr().slice(0,7)+'-01';$('wdTo').value=todayStr();wdRender();};$('wdPDF').onclick=()=>wdPdf();$('wdExcel').onclick=()=>wdExcel();wdLoad();}
async function wdLoad(){if(!SUP)return;try{WD=await run('withdrawnEntries',SUP.code)||[];for(const [id,k,all] of [['wdMarket','market','كل الأسواق'],['wdEmp','promoter','كل الموظفين']]){const s=$(id),v=s.value;s.innerHTML='<option value="">'+all+'</option>'+[...new Set(WD.map(e=>e[k]||'').filter(Boolean))].sort().map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join('');s.value=v;}wdRender();}catch(e){$('wdRows').textContent='تعذّر التحميل، تأكد من الإنترنت';}}
function wdDate(e){const p=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Riyadh',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date(e.withdrawnAt));const v=k=>p.find(x=>x.type===k).value;return v('year')+'-'+v('month')+'-'+v('day');}
function wdFiltered(){return WD.filter(e=>(!$('wdMarket').value||e.market===$('wdMarket').value)&&(!$('wdEmp').value||e.promoter===$('wdEmp').value)&&(!$('wdFrom').value||wdDate(e)>=$('wdFrom').value)&&(!$('wdTo').value||wdDate(e)<=$('wdTo').value));}
function wdRender(){const a=wdFiltered();$('wdRows').innerHTML=a.length?`<div style="overflow:auto"><table style="width:100%;font-size:12px;border-collapse:collapse"><thead><tr>${['تاريخ ووقت الإخراج','السوق','الصنف','الموظف','الكمية','الانتهاء'].map(x=>'<th style="padding:6px;white-space:nowrap">'+x+'</th>').join('')}</tr></thead><tbody>${a.map(e=>`<tr><td style="white-space:nowrap;padding:7px">${esc(wdDateTime(e))}</td><td style="white-space:nowrap">${esc(e.market)}</td><td style="min-width:160px">${itn(e.desc,e.sku)}</td><td style="white-space:nowrap">${esc(e.promoter)}</td><td style="white-space:nowrap">${+e.cs||0} / ${+e.ou||0} / ${+e.pc||0}</td><td style="white-space:nowrap">${+e.days} يوم</td></tr>`).join('')}</tbody></table></div>`:'لا توجد مسحوبات في هذه الفترة';}
function wdDateTime(e){return wdDate(e)+' '+new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Riyadh',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date(e.withdrawnAt));}
function wdHeaders(ar){return ar?['#','تاريخ ووقت الإخراج','السوق','الباركود','الصنف','الموظف','كرتون','أوتر','حبة','الأيام المتبقية']:['#','Withdrawal date & time','Market','Barcode','Item','Employee','Carton','Outer','Piece','Days left'];}
function wdValues(e,i,ar){return [i+1,wdDateTime(e),e.market||'',e.barcode||e.sku||'',ar?(e.name_ar||e.desc||e.sku):(e.desc||e.sku),e.promoter||'',+e.cs||0,+e.ou||0,+e.pc||0,+e.days];}
async function wdExcel(){const a=wdFiltered();if(!a.length)return toast('ما فيه مسحوبات في هذه الفترة');try{await loadExcelJS();const ar=$('wdLang').value==='ar',wb=new ExcelJS.Workbook(),ws=wb.addWorksheet(ar?'المسحوبات':'Withdrawals',{views:[{rightToLeft:ar,state:'frozen',ySplit:1}]});ws.addRow(wdHeaders(ar));a.forEach((e,i)=>ws.addRow(wdValues(e,i,ar)));ws.columns.forEach((c,i)=>c.width=[5,26,28,18,40,26,10,10,10,16][i]);ws.getRow(1).eachCell(c=>{c.font={bold:true,color:{argb:'FFFFFFFF'},name:'Arial'};c.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FF1F2F4F'}};});ws.autoFilter='A1:J'+ws.rowCount;ws.eachRow((r,n)=>{if(n>1)r.getCell(10).fill={type:'pattern',pattern:'solid',fgColor:{argb:'FFF8CBAD'}};});const b=await wb.xlsx.writeBuffer();wdDownload(b,'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','Withdrawals-'+todayStr()+'.xlsx');}catch(e){toast('تعذّر تجهيز Excel');}}
function wdDownload(data,type,name){const u=URL.createObjectURL(new Blob([data],{type})),a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),5000);}
async function wdPdf(){if(!SUP||!(PERMS&&PERMS.pdf))return toast('لا توجد صلاحية PDF');const a=wdFiltered();if(!a.length)return toast('ما فيه مسحوبات في هذه الفترة');try{await loadPdfLib();await loadH2C();const ar=$('wdLang').value==='ar',wrap=document.createElement('div');wrap.style.cssText='position:fixed;left:-12000px;top:0;width:1123px;background:white;color:#1f2f4f;font-family:Cairo,Arial,sans-serif';document.body.appendChild(wrap);const {jsPDF}=window.jspdf,doc=new jsPDF({unit:'pt',format:'a4',orientation:'landscape'});for(let j=0;j<a.length;j+=12){wrap.innerHTML=wdPage(a.slice(j,j+12),j,ar,a.length);await document.fonts.ready;const can=await html2canvas(wrap.firstElementChild,{scale:1.7,backgroundColor:'#ffffff',logging:false});if(j)doc.addPage();doc.addImage(can.toDataURL('image/jpeg',.94),'JPEG',0,0,841.89,595.28);}wrap.remove();doc.save('Withdrawals-'+todayStr()+'.pdf');}catch(e){toast('تعذّر تجهيز PDF');}}
function wdPage(a,start,ar,total){const h=wdHeaders(ar);return `<div dir="${ar?'rtl':'ltr'}" style="width:1123px;height:794px;padding:38px 42px;background:white;color:#1f2f4f"><div style="display:flex;align-items:center;justify-content:space-between"><h1 style="font-size:30px;margin:0">${ar?'تقرير المسحوبات':'Withdrawals Report'}</h1><img src="/icon-192-k.png" style="width:52px;height:52px"></div><div style="color:#666;font-size:14px;margin:18px 0 26px">${ar?'الفترة':'Period'}: ${esc($('wdFrom').value)} ${ar?'إلى':'to'} ${esc($('wdTo').value)} | ${ar?'التوقيت: الرياض (UTC+3) | تاريخ التقرير':'Timezone: Riyadh (UTC+3) | Report date'}: ${todayStr()} | ${ar?'عدد الأصناف':'Items'}: ${total}</div><table style="width:100%;border-collapse:collapse;font-size:12px;table-layout:fixed"><colgroup>${[3,18,14,11,21,12,5,5,5,9].map(n=>'<col style="width:'+n+'%">').join('')}</colgroup><thead><tr>${h.map(x=>'<th style="padding:10px 3px;background:#20315e;color:white;border:1px solid #ccd1df;white-space:nowrap;font-size:11px">'+x+'</th>').join('')}</tr></thead><tbody>${a.map((e,i)=>'<tr>'+wdValues(e,start+i,ar).map((v,k)=>'<td style="height:36px;padding:5px 3px;border:1px solid #ccd1df;text-align:center;direction:ltr;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;background:'+(k===9?'#f8cbad':i%2?'#f4f4fa':'white')+'">'+esc(v)+'</td>').join('')+'</tr>').join('')}</tbody></table><p style="font-size:12px;color:#777;margin-top:16px">${ar?'الأيام المتبقية = الأيام الباقية للانتهاء يوم إخراج الصنف (دائماً أقل من 30).':'Days left = days until expiry on withdrawal date (always under 30).'}</p><div style="font-size:11px;color:#888;text-align:center;margin-top:22px">YCheck X · ${Math.floor(start/12)+1} / ${Math.ceil(total/12)}</div></div>`;}

window.__wdInit=wdInit;
const entHtml = (e,i,showMarket) => { const d=daysLeft(e.expiry); return `
  <div class="ent"><div class="main">
    <div class="d">${itn(e.desc,e.sku)}</div>
    <div class="m">${showMarket?esc(e.market)+' · ':''}SKU ${esc(e.sku)} · ${fmtDT(e.createdAt)}${e._pending?' · <b style="color:var(--orange)">بانتظار الإرسال</b>':''}</div>
    <div class="m">${badge(expiryDisplayDays(e.expiry))} ${expiryDisplayDays(e.expiry)===null?'':esc(e.expiry)} · كرتون ${e.cs} · أوتر ${e.ou} · حبة ${e.pc}${e.batch?' · تشغيلة '+esc(e.batch):''}</div>
  </div><div style="display:flex;flex-direction:column;gap:6px">${!(LS.get('empOk',null)?.cov||[]).includes(e.market)&&!e._pending&&e.id?`<button class="qed" data-i="${i}">الكمية</button>${d!==null&&d<30?`<button class="wdout" data-i="${i}" style="background:#1e9e6a;color:white;border:0;border-radius:8px;padding:5px 9px;font:inherit;font-size:12px;white-space:nowrap">إخراج</button>`:""}`:''}${!(LS.get('empOk',null)?.cov||[]).includes(e.market)||e._pending?`<button class="del" data-i="${i}">حذف</button>`:''}</div></div>`; };
function bindQty(box,list){
  box.querySelectorAll('.qed').forEach(b=>b.addEventListener('click',()=>{
    const e=list[+b.dataset.i], ent=b.closest('.ent'); const nx=ent.nextElementSibling;
    if(nx&&nx.classList.contains('qedit')){ nx.remove(); return; }
    box.querySelectorAll('.qedit').forEach(x=>x.remove());
    const ed=document.createElement('div'); ed.className='qedit';
    ed.innerHTML=`<div style="font-weight:800;font-size:13px;margin-bottom:6px">تعديل الكمية الموجودة الحين</div>
      <div class="qrow"><div>كرتون<input type="number" min="0" inputmode="numeric" value="${+e.cs||0}" data-k="cs"></div><div>أوتر<input type="number" min="0" inputmode="numeric" value="${+e.ou||0}" data-k="ou"></div><div>حبة<input type="number" min="0" inputmode="numeric" value="${+e.pc||0}" data-k="pc"></div></div>
      <div style="display:flex;gap:6px;margin-top:8px"><button class="btn" data-a="save" style="flex:1;padding:8px">حفظ الكمية</button><button class="btn" data-a="out" style="flex:1;padding:8px;background:var(--orange,#d9620b)">الصنف نفد ✓</button></div>
      <div class="hint" data-a="msg">لو الصنف خلص من الرف قبل ما ينتهي، اضغط «الصنف نفد».</div>`;
    ent.after(ed);
    const v=k=>Math.max(0,parseInt(ed.querySelector(`[data-k="${k}"]`).value||'0',10)||0), msg=ed.querySelector('[data-a="msg"]');
    const choose=yxEditLocationMount(ed,e,k=>ed.querySelector('[data-k="'+k+'"]'),ed.querySelector('[data-a="save"]').parentElement,msg);
    const go=async(cs,ou,pc,btn)=>{
      if(e._yxMid&&(!yxMineActive()||e._yxWho!==yxMineWho()||e._yxMid!==yxMineState.market)){msg.textContent=yxMineText().roll;return;}
      if(!navigator.onLine){ msg.className='hint err'; msg.textContent='تحتاج اتصال بالإنترنت لتعديل الكمية'; return; }
      const locations=cs+ou+pc===0?{}:choose([cs,ou,pc]);if(!locations){msg.hidden=false;msg.className='hint err';yxEditLocationPrompt(msg);return;}
      ed.querySelectorAll('button,input,select').forEach(x=>x.disabled=true);
      try{ const r=await yxqCall(proof=>{if(e._yxMid){if(!yxMineActive()||e._yxWho!==yxMineWho()||e._yxMid!==yxMineState.market)throw Error(yxMineText().roll);return run('yxMineQty',e._yxMid,e.id,cs,ou,pc,yxEditLocationProof(proof,locations));}return run('updateEntryQty',e.id,PIN,LS.get('emp',''),EC(),cs,ou,pc,yxEditLocationProof(proof,locations));},e.desc,e.market);
        if(r&&r.soldOut){ mine=mine.filter(x=>x.id!==e.id); toast('✓ تم تسجيل إن الصنف نفد — انشال من التقرير'); }
        else { mine.forEach(x=>{ if(x.id===e.id){ x.cs=cs; x.ou=ou; x.pc=pc; } }); toast('✓ تم تعديل الكمية'); }
        if(e._yxMid&&yxMineActive()){void yxMineFetch();void loadMine();if(visit()?.market===e.market)void yxVaRefresh();}
        renderMine(); renderVisitList(); }
      catch(err){ msg.className='hint err'; msg.hidden=false;msg.textContent=err.message==='YXQ_CANCEL'?'':err.message==='YXQ_INCREASE'?'العدّ السابق تغيّر. راجع الكمية وحاول مرة ثانية.':yxEditLocationError(err,errMsg(err)); ed.querySelectorAll('button,input,select').forEach(x=>x.disabled=false); }
    };
    ed.querySelector('[data-a="save"]').addEventListener('click',ev=>{ const cs=v('cs'),ou=v('ou'),pc=v('pc'); if(cs+ou+pc===0){ msg.className='hint err'; msg.textContent='الكمية صفر؟ اضغط «الصنف نفد» بدالها'; return; } go(cs,ou,pc,ev.target); });
    const ob=ed.querySelector('[data-a="out"]');
    if(e._yxMid&&(!e.mine||yxMineMarket()?.role==='coverage')){ob.hidden=true;ed.querySelector('[data-a="msg"]').hidden=true;}
    ob.addEventListener('click',()=>{ if(!ob.classList.contains('arm')){ ob.classList.add('arm'); ob.textContent='متأكد؟ اضغط مرة ثانية'; setTimeout(()=>{ if(!ob.disabled){ ob.classList.remove('arm'); ob.textContent='الصنف نفد ✓'; } },3500); return; } go(0,0,0,ob); });
  }));
}
let CHK=[], chkFor='';
const covVisit=()=>{const v=visit(),l=LS.get('empOk',null);return !!(v&&l&&v.emp===l.emp&&Array.isArray(l.cov)&&l.cov.includes(v.market));};
let cvGeneration=0, cvFor='', cvRows=[];
function cvLayout(){const on=covVisit(); $('v-entry').classList.toggle('cv-active',on);return on;}
async function cvLoad(){
 const v=visit(), who=LS.get('empOk',null);if(!cvLayout())return;
 const gen=++cvGeneration; cvFor=v.market; cvRows=[];const scope=yxA60Now();$('cv60Scope').hidden=!scope?.coverage;$('cv60Heading').textContent=yxA60Title();$('cv60Exit').textContent=yxA60Text('كل أصناف السوق','All store items');
 $('cvMarket').textContent=v.market; $('cvStatus').textContent='جارٍ تحميل أصناف السوق…'; $('cvItems').replaceChildren();
 try{const ids=scope?.coverage?new Set(await yxA60Matches(scope,'coverage')):null;const rows=await run('coverageStock',v.market);if(scope&&scope!==yxA60Now()||gen!==cvGeneration||!covVisit()||visit()?.market!==v.market||LS.get('empOk',null)?.emp!==who.emp)return;
 if(!Array.isArray(rows))throw Error('stock');if(ids&&rows.filter(x=>ids.has(x.id)).length!==ids.size)throw Error('matching stock changed');cvRows=ids?rows.filter(x=>ids.has(x.id)):rows;cvRender();}
 catch(_){if(gen===cvGeneration&&covVisit()&&visit()?.market===v.market)$('cvStatus').textContent='تعذّر تحميل الأصناف. تأكد من الاتصال ثم اضغط تحديث.';}
}
const cvT=(a,b)=>document.documentElement.lang==='en'?b:a;
const cvLabel={qty:['تعديل الكمية','Change quantity'],delete:['حذف السجل','Delete record'],out:['نفد','Sold out'],withdraw:['إخراج الصنف','Withdraw item']};
function cvRender(){
 const zone=$('cvItems'), needle=norm($('cvSearch').value), a=cvRows.filter(x=>norm([x.desc,x.ar,x.sku,x.batch].join(' ')).includes(needle));
 $('cvStatus').textContent=a.length?cvT(`عرض ${a.length} من ${cvRows.length}`,`${a.length} of ${cvRows.length}`):(cvRows.length?cvT('ما فيه أصناف تطابق البحث.','No matching items.'):cvT('ما فيه أصناف مسجلة لهذا السوق.','No current stock in this store.'));
 zone.innerHTML=a.map((x,i)=>`<article class="cv-item"><strong dir="auto">${esc(x.ar||x.desc||x.sku)}</strong><div class="hint">SKU <bdi>${esc(x.sku)}</bdi>${x.batch?' · '+cvT('تشغيلة ','Lot ')+esc(x.batch):''}</div><div class="hint">${cvT('انتهاء','Expiry')}: <bdi>${esc(x.expiry||'–')}</bdi>${x.days==null?'':' · '+esc(x.days)+cvT(' يوم',' days')}</div><div class="hint">${cvT('كرتون','Cartons')} ${esc(x.cs)} · ${cvT('أوتر','Outers')} ${esc(x.ou)} · ${cvT('حبة','Units')} ${esc(x.pc)}</div>${x.pending?`<p class="badge s-60" role="status">${cvT('بانتظار موافقة المشرف','Awaiting supervisor approval')}</p>`:x.canRequest?`<div class="cv-actions">${Object.entries(cvLabel).map(([k,v])=>`<button type="button" class="btn sec" data-cv-row="${i}" data-cv-action="${k}">${cvT(...v)}</button>`).join('')}</div><p class="hint">${cvT('ما يتغيّر شيء قبل موافقة المشرف.','Stock does not change until the supervisor approves.')}</p>`:`<span class="badge s-60">${cvT('الطلب غير متاح الآن','Request unavailable')}</span>`}</article>`).join('');
 zone.querySelectorAll('[data-cv-action]').forEach(b=>b.onclick=()=>cvAsk(a[+b.dataset.cvRow],b));
}
function cvAsk(x,b){
 if(!covVisit()||visit()?.market!==cvFor||!x?.canRequest)return;
 const market=cvFor, who=LS.get('empOk',null)?.emp, generation=cvGeneration, art=b.closest('article'), act=b.dataset.cvAction;
 if(!Object.hasOwn(cvLabel,act)||art.querySelector('form'))return;const f=document.createElement('form');f.className='cv-edit';
 const labels=[[cvT('كرتون','Cartons'),'cs'],[cvT('أوتر','Outers'),'ou'],[cvT('حبة','Units'),'pc']];
 const review={delete:cvT('يحذف السجل نهائيًا إذا وافق المشرف، بدون تسجيل نفاد أو إخراج.','If approved, this deletes the record without marking it sold out or withdrawn.'),out:cvT('يسجّل أن الكمية نفدت بعد الموافقة، بدون إدخاله في سجل المسحوبات.','If approved, this marks the lot sold out without recording a withdrawal.'),withdraw:cvT('يسجّل إخراج الصنف في سجل المسحوبات بعد الموافقة.','If approved, this adds the item to the withdrawal log.')};
 f.innerHTML=`<strong>${cvT(...cvLabel[act])}</strong>${act==='qty'?`<div class="qrow">${labels.map(([l,k])=>`<label>${l}<input required name="${k}" type="number" min="0" max="999999" step="1" inputmode="numeric" value="${Number(x[k])||0}"></label>`).join('')}</div>`:`<p class="hint">${review[act]}</p>`}<p class="hint">${cvT('يبقى المخزون كما هو لين يوافق المشرف.','Stock stays as it is until approval.')}</p><div class="row"><button class="btn" type="submit">${cvT('إرسال طلب للمشرف','Request approval')}</button><button class="btn sec" type="button">${cvT('إلغاء','Cancel')}</button></div><p class="hint err" role="status"></p>`;
 const choose=act==='qty'?yxEditLocationMount(f,x,k=>f.elements[k],f.querySelector('.qrow').nextElementSibling,f.lastElementChild):null;
 art.appendChild(f);f.querySelector('[type=button]').onclick=()=>f.remove();
 const current=()=>!!who&&covVisit()&&visit()?.market===market&&LS.get('empOk',null)?.emp===who&&generation===cvGeneration&&f.isConnected;
 f.onsubmit=async ev=>{ev.preventDefault();if(!current())return;const msg=f.lastElementChild,save=f.querySelector('[type=submit]'),q=act==='qty'?labels.map(([,k])=>Number(f.elements[k].value)):[null,null,null];
 if(act==='qty'&&(q.some(n=>!Number.isInteger(n)||n<0||n>999999)||!q.some(n=>n>0))){msg.textContent=cvT('اكتب كمية أكبر من صفر في خانة واحدة على الأقل.','Enter a quantity greater than zero in at least one field.');return;}
 if(act==='qty'&&q.every((n,i)=>n===Number(x[labels[i][1]]))){msg.textContent=cvT('الكمية ما تغيّرت.','The quantity has not changed.');return;}
 if(!navigator.onLine){msg.textContent=cvT('تحتاج اتصال لإرسال الطلب.','Connect to send this request.');return;}
 const locations=choose?choose(q):{};if(!locations){yxEditLocationPrompt(msg);return;}
 const controls=[...f.querySelectorAll('input,select,button')];controls.forEach(c=>c.disabled=true);
 try{const send=proof=>{if(!current())throw Error('YXQ_CANCEL');return run('requestCoverageStock',market,x.id,(act==='qty'?x.locationRev:x.rev),act,...q,yxEditLocationProof(proof,locations)||null)};
 const got=act==='qty'?await yxqCall(send,x.ar||x.desc||x.sku,market):await send(null);if(got?.status!=='pending'||!Number.isSafeInteger(got.id)||got.id<=0)throw Error('not confirmed');
 if(current()){toast(cvT('تم إرسال الطلب. المخزون ما تغيّر.','Request sent. Stock has not changed.'));await cvLoad();}}
 catch(e){if(current())msg.textContent=e?.message==='YXQ_CANCEL'?'':yxEditLocationError(e,cvT('ما تأكّد إرسال الطلب. حدّث الأصناف أو شيّك الرسائل قبل المحاولة مرة ثانية.','Request not confirmed. Refresh stock or check Messages before trying again.'));}
 finally{if(current())controls.forEach(c=>c.disabled=false);}};
}
$('cvReload').onclick=cvLoad; $('cvSearch').oninput=cvRender;

async function loadChecklist(force=false){
  const seq=++yxVisitHistoryRequest;
  if(cvLayout()){if(!force)void cvLoad();}else ++cvGeneration;
  const v=visit(),owner=yxVisitOwner(),key=yxVisitKey(v); if(!v||!owner){yxVisitDraw();return;}
  void yxMvLoad(v,force);
  if(!force&&chkFor===v.market&&yxVisitHistory.key===key&&yxVisitHistory.state==='ready'){renderChecklist();yxVisitDraw();return;}
  chkFor=v.market; CHK=[]; yxVisitHistory={key,state:'loading'}; $('chkList').innerHTML='<div class="empty">جارِ التحميل…</div>';yxVisitDraw();
  const current=()=>seq===yxVisitHistoryRequest&&owner===yxVisitOwner()&&key===yxVisitKey(visit());
  try{const list=await run('getMarketHistory',v.market,PIN);if(!current())return;if(!Array.isArray(list))throw Error('No market history');CHK=list;yxVisitHistory={key,state:'ready'};}
  catch(_){if(!current())return;CHK=[];yxVisitHistory={key,state:'error'};}
  if(!covVisit())renderChecklist();yxVisitDraw();
}
function renderChecklist(){
  const v=visit();
  const done=new Set(visitEntries().filter(e=>!e._pending).map(e=>e.sku));
  const prior={};
  mine.filter(e=>v&&e.market===v.market&&!e._pending&&!isToday(e.createdAt)).forEach(e=>{
    const p=prior[e.sku]||(prior[e.sku]={cs:0,ou:0,pc:0,exp:''});
    p.cs+=+e.cs||0; p.ou+=+e.ou||0; p.pc+=+e.pc||0;
    if(e.expiry&&(!p.exp||String(e.expiry)<p.exp)) p.exp=String(e.expiry); });
  const stOf=x=>done.has(x.sku)?2:(x.ts&&isToday(x.ts)?2:(x.ts||prior[x.sku]?1:0));
  const pOf=x=>x.ts?{cs:x.cs,ou:x.ou,pc:x.pc,exp:x.exp||''}:prior[x.sku];
  $('chkCard').classList.toggle('hidden', !CHK.length);
  if(!CHK.length) return;
  const n=CHK.filter(x=>stOf(x)===2).length, np=CHK.filter(x=>stOf(x)===1).length;
  $('chkCount').textContent=`(اليوم ${n} · مسجّل سابقاً ${np} من ${CHK.length})`;
  const sorted=[...CHK].sort((a,b)=>stOf(a)-stOf(b));
  const qtxt=p=>[['كرتون',p.cs],['أوتر',p.ou],['حبة',p.pc]].filter(z=>z[1]).map(z=>z[0]+' '+z[1]).join(' · ')||'—';
  $('chkList').innerHTML=sorted.map((x,i)=>{ const s=stOf(x), p=pOf(x), by=(x.ts&&x.mine===false)?(' · سجّله زميل'+(x.by?' #'+x.by:'')):'';
    return `<div class="ent chk" data-i="${i}" style="cursor:${s===2?'default':'pointer'};opacity:${s===2?.55:(s===1?.9:1)}">
    <span style="font-size:18px;color:${s===2?'var(--green)':(s===1?'#d98a00':'var(--muted)')}">${s?'✓':'○'}</span>
    <div class="main"><div class="d">${itn(x.desc,x.sku)}</div><div class="m">SKU ${esc(x.sku)}${x.last?' · آخر تسجيل '+esc(x.last):''}</div>${s===1?`<div class="m" style="color:#b36f00">موجود: ${esc(qtxt(p))}${p.exp?' · انتهاء '+esc(p.exp):''}${by}</div>`:(s===2&&by?`<div class="m" style="color:#2e7d32">اليوم${by}</div>`:'')}</div></div>`; }).join('');
  $('chkList').querySelectorAll('.chk').forEach(el=>el.addEventListener('click',()=>{
    const x=sorted[+el.dataset.i]; if(done.has(x.sku)) return;
    const it=ITEMS.find(t=>t.sku===x.sku) || {cat:'',sku:x.sku,desc:x.desc,cs:'',ou:'',pc:''};
    $('code').value=x.sku; showItem(it,'قائمة السوق'); }));
}
function renderVisitList(){
  yxVisitDraw();
  if(!cvLayout()&&CHK.length) renderChecklist();
  const list=visitEntries(),confirmed=list.filter(e=>!e._pending); showDayAlert(confirmed);
  const count=$('vbCount'); count.textContent=confirmed.length; visitCountLabel(count); $('visitCount').textContent=confirmed.length?`(${confirmed.length})`:'';
  $('visitList').innerHTML = list.length? list.map((e,i)=>entHtml(e,i,false)).join('') : `<div class="empty">${yxVisitEnglish()?'Start by scanning your first item.':'ابدأ بمسح أول صنف.'}</div>`;
  $('visitList').querySelectorAll('.del').forEach(b=>armDelete(b,()=>deleteMine(list[+b.dataset.i])));
  bindQty($('visitList'),list);wdBind($('visitList'),list);
}
var MINE_TODAY=false, MINE_MKSET=false, MINE_F='all', MINE_SRC='me', MKS=[], MKS_M='', MINE_MKF='', MINE_CATF='';
const MF=[['all','الكل','',d=>true],['dg','الخطر','اسحب الحين',d=>d!==null&&d<30],['d30','30 يوم','حتى 30 يوم',d=>d!==null&&d>=0&&d<=30],['d60','شهرين','31 إلى 60',d=>d!==null&&d>30&&d<=60],['d90','90 يوم','61 إلى 90',d=>d!==null&&d>60&&d<=90]];
function mfOk(e){ const f=MF.find(x=>x[0]===MINE_F)||MF[0]; return f[3](daysLeft(e.expiry)); }
function renderMineF(src){
  $('mineF').innerHTML=MF.map(([k,t,sub,fn])=>{ const n=src.filter(e=>fn(daysLeft(e.expiry))).length; return `<button data-f="${k}" class="${k===MINE_F?'on':''} ${k==='dg'?'dg':''}"><b>${n}</b>${t}${sub?`<span>${sub}</span>`:''}</button>`; }).join('');
  $('mineF').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{ MINE_F=b.dataset.f; renderMine(); }));
  const dn=src.filter(e=>{const d=daysLeft(e.expiry); return d!==null&&d<30;}).length;
  $('mineWarn').className=MINE_F==='dg'&&dn?'mwarn':'hidden';
  $('mineWarn').textContent=dn?'⚠️ '+dn+' صنف منتهي أو باقي له أقل من 30 يوم — لازم يُسحب من الرف':'';
}
const mkEntHtml=(e)=>{ const d=daysLeft(e.expiry); return `
  <div class="ent"><div class="main">
    <div class="d">${itn(e.desc,e.sku)}</div>
    <div class="m"><span class="mby" translate="no">${esc(e.promoter||'')}</span>${e.mine?' (أنا)':''} · SKU ${esc(e.sku)} · ${fmtDT(e.createdAt)}</div>
    <div class="m">${badge(expiryDisplayDays(e.expiry))} ${expiryDisplayDays(e.expiry)===null?'':esc(e.expiry)} · كرتون ${e.cs} · أوتر ${e.ou} · حبة ${e.pc}${e.batch?' · تشغيلة '+esc(e.batch):''}</div>
  </div></div>`; };
function renderMine(){
  if(yxVisitMineFilter)$('v-mine').classList.remove('yxMineScoped');
  if(yxRenderVisitMineScope())return;
  if(yxMineDraw())return;
  const isMk=MINE_SRC==='mk';
  $('mineSrc').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.s===MINE_SRC));
  $('mineMk').classList.toggle('hidden',!isMk);
  const raw=isMk?MKS:mine;
  const catOf=e=>String(e.cat||'').trim()||'بدون فئة';
  const mks=[...new Set(raw.map(e=>String(e.market||'').trim()).filter(Boolean))].sort(), cats=[...new Set(raw.map(catOf))].sort();
  if(isMk||!mks.includes(MINE_MKF)) MINE_MKF=isMk?'':(mks.includes(MINE_MKF)?MINE_MKF:'');
  { const vv=visit(); if(!isMk&&!MINE_MKSET&&vv&&mks.includes(vv.market)) MINE_MKF=vv.market; }
  if(!cats.includes(MINE_CATF)) MINE_CATF='';
  $('mineMkF').classList.toggle('hidden',isMk||mks.length<2);
  $('mineMkF').innerHTML='<option value="">🏪 كل الأسواق ('+mks.length+')</option>'+mks.map(m=>`<option value="${esc(m)}">${esc(m)}</option>`).join(''); $('mineMkF').value=MINE_MKF;
  $('mineCatF').classList.toggle('hidden',cats.length<2);
  $('mineCatF').innerHTML='<option value="">🏷️ كل الفئات</option>'+cats.map(c=>`<option value="${esc(c)}">${esc(c)}</option>`).join(''); $('mineCatF').value=MINE_CATF;
  const src0=raw.filter(e=>(!MINE_MKF||String(e.market||'').trim()===MINE_MKF)&&(!MINE_CATF||catOf(e)===MINE_CATF));
  const nToday=src0.filter(e=>isToday(e.createdAt)).length;
  const src=MINE_TODAY?src0.filter(e=>isToday(e.createdAt)):src0;
  renderMineF(src);
  { const b=document.createElement('button'); b.className=MINE_TODAY?'on tdy':'tdy'; b.innerHTML='<b>'+nToday+'</b>📋 أصناف اليوم'; b.onclick=()=>{ MINE_TODAY=!MINE_TODAY; renderMine(); }; $('mineF').appendChild(b); }
  let list=src.filter(mfOk);
  if(MINE_F!=='all') list=list.slice().sort((a,b)=>String(a.expiry).localeCompare(String(b.expiry)));
  $('mineCount').textContent = src.length?`(${list.length}${MINE_F!=='all'?' من '+src.length:''})`:'';
  if(isMk){
    if(!MKS_M){ $('mineList').innerHTML='<div class="empty">اختر السوق</div>'; return; }
    $('mineList').innerHTML = list.length? list.slice(0,300).map(mkEntHtml).join('') : '<div class="empty">'+(src.length?'لا توجد أصناف في هذا الاختيار':'ما فيه إدخالات مسجّلة في هذا السوق')+'</div>';
    return;
  }
  if(!mine.length){ $('mineList').innerHTML='<div class="empty">لا توجد إدخالات بعد.</div>'; return; }
  yxDrawPersonalEntries(list,'لا توجد أصناف في هذا الاختيار');
}
function yxDrawPersonalEntries(list,empty){
  list=list.slice(0,300);
  $('mineList').innerHTML = list.length? list.map((e,i)=>entHtml(e,i,true)).join('') : `<div class="empty">${empty}</div>`;
  $('mineList').querySelectorAll('.del').forEach(b=>armDelete(b,()=>deleteMine(list[+b.dataset.i])));
  bindQty($('mineList'),list);wdBind($('mineList'),list);
}
function fillMineMk(){
  const sel=$('mineMk'); const v=visit();
  const ok=[...new Set([].concat(myMk()||[], mySp().map(x=>x.m)).filter(Boolean))];
  const first=v&&v.market&&ok.includes(v.market)?[v.market].concat(ok.filter(m=>m!==v.market)):ok;
  if(!first.includes(MKS_M)) MKS_M=first[0]||'';
  sel.innerHTML=first.length?first.map(m=>`<option value="${esc(m)}">${esc(m)}${mySp().some(x=>x.m===m)?' 🧾':''}</option>`).join(''):'<option value="">ما عندك أسواق مثبتة — كلّم مشرفك</option>';
  sel.value=MKS_M;
}
async function loadMkStock(){
  if(!MKS_M){ MKS=[]; renderMine(); return; }
  $('mineList').innerHTML='<div class="empty">جارِ التحميل…</div>';
  try{ MKS=await run('getMarketStock', PIN, LS.get('emp',''), EC(), MKS_M)||[]; }
  catch(e){ MKS=[]; if(!yxVisitMineFilter)$('mineList').innerHTML='<div class="empty">تعذّر التحميل — تأكد من الإنترنت</div>'; return; }
  renderMine();
}
$('mineSrc').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{ MINE_SRC=b.dataset.s; if(MINE_SRC==='mk'){ fillMineMk(); loadMkStock(); } else renderMine(); }));
$('mineMk').addEventListener('change',e=>{ MKS_M=e.target.value; loadMkStock(); });
$('mineMkF').addEventListener('change',e=>{ MINE_MKF=e.target.value; MINE_MKSET=true; renderMine(); });
$('mineCatF').addEventListener('change',e=>{ MINE_CATF=e.target.value; renderMine(); });
$('reloadMine').addEventListener('click',()=>{ if(yxMineActive()){void yxMineOpen(true);return;} if(!yxVisitMineFilter&&MINE_SRC==='mk') loadMkStock(); else loadMine(); });


/* My Entries: assigned-market view, separate from the visit checklist. */
const yxMineText = () => document.documentElement.lang==='en'
 ? {view:'View',market:'Store',category:'Category',me:'My entries',allMarket:'Whole store',all:'All',risk:'At risk',d30:'30 days',d60:'2 months',d90:'90 days',today:'Today’s items',owner:'My store · all items',coverage:'Coverage / support',restricted:'Own entries only',other:'Logged by a colleague',edit:'Quantity',del:'Delete',out:'Remove',wait:'Loading store entries…',error:'Could not load store entries. Refresh to try again.',empty:'No entries match.',noMarket:'No store assigned.',more:'Show more',queued:'Waiting to send',cancelPending:'Remove pending',reason:'Reason for deleting this entry',deleted:'Entry deleted',roll:'Session has changed. Refresh and try again.'}
 : {view:'العرض',market:'السوق',category:'الفئة',me:'إدخالاتي',allMarket:'كل اللي في السوق',all:'الكل',risk:'الخطر',d30:'30 يوم',d60:'شهرين',d90:'90 يوم',today:'أصناف اليوم',owner:'سوقي · كل أصناف السوق',coverage:'تغطية / دعم',restricted:'إدخالاتي فقط',other:'سجّله زميل',edit:'الكمية',del:'حذف',out:'إخراج',wait:'جارِ تحميل إدخالات السوق…',error:'ما قدرنا نحمّل إدخالات السوق. حدّث الصفحة وحاول مرة ثانية.',empty:'ما فيه أصناف في هذا الاختيار.',noMarket:'ما عندك سوق مثبت.',more:'إظهار المزيد',queued:'بانتظار الإرسال',cancelPending:'إزالة المعلّق',reason:'سبب حذف الصنف',deleted:'تم الحذف',roll:'تغيّر تسجيل دخولك. حدّث الصفحة وحاول مرة ثانية.'};
let yxMineState={seq:0,who:'',market:'',markets:[],all:false,rows:[],state:'idle',cat:'',tier:'all',today:false,limit:10};
const yxMineWho=()=>SUP?'':String(LS.get('empOk',null)?.emp||'');
const yxMineOn=()=>!$('v-mine').classList.contains('hidden')&&!!yxMineWho();
const yxMineActive=()=>yxMineOn()&&!yxVisitMineFilter&&yxMineState.who===yxMineWho()&&!['idle','legacy'].includes(yxMineState.state);
const yxMineMarket=()=>yxMineState.markets.find(m=>m.id===yxMineState.market);
const yxMineSame=(seq,who)=>yxMineOn()&&seq===yxMineState.seq&&who===yxMineWho();
function yxMineHide(){
 const s=yxMineState;yxMineState={...s,seq:s.seq+1,who:'',markets:[],market:'',rows:[],state:'idle'};
 const view=$('v-mine');view.classList.remove('yxMineScoped');$('yxMineBody').replaceChildren();
}
function yxMineOptions(el,list,v){
 const k=JSON.stringify(list);if(el.dataset.yxopts!==k){el.replaceChildren(...list.map(([value,label])=>new Option(label,value)));el.dataset.yxopts=k;}el.value=v;
}
function yxMineCard(e,i,m,t){
 const risk=expiryDisplayDays(e.expiry), stamp=fmtDT(e.createdAt), own=e.mine===true;
 const bits=[['كرتون','cs'],['أوتر','ou'],['حبة','pc']].filter(([,k])=>Number(e[k])>0).map(([ar,k])=>`${esc(String(e[k]))} ${document.documentElement.lang==='en'?({cs:'case',ou:'outer',pc:'pc'})[k]:ar}`).join(' · ');
 const lab=(ar,en)=>yxA60Text(ar,en);
 const actions=[];
 if(m?.role!=='coverage'&&e.can_qty===true)actions.push(`<button type="button" class="qed" data-i="${i}"><span>${lab('تعديل الكمية','Edit quantity')}</span></button>`);
 if(m?.role!=='coverage'&&e.can_withdraw===true)actions.push(`<button type="button" class="wdout" data-i="${i}"><span>${t.out}</span></button>`);
 if((m?.role!=='coverage'&&e.can_del===true)||e._pending)actions.push(`<button type="button" class="del" data-i="${i}"><span>${e._pending?t.cancelPending:t.del}</span></button>`);
 const code=typeof e.entrant==='string'&&/^\d{4}$/.test(e.entrant)?e.entrant:'';

 const fact=(name,title,value,extra='')=>`<div class="yxMineFact${name==='expiry'?' '+bucketOf(risk).cls:''}" data-yxm-fact="${name}"><span class="yxMineFactLabel">${title}</span>${value}${extra}</div>`;
 const thumb=phTag(e.sku);
 const facts=`<div class="yxMineFacts">${fact('expiry',lab('تاريخ الانتهاء','Expiry date'),`<bdi dir="ltr">${esc(e.expiry||'')}</bdi>`,badge(risk))}${fact('qty',lab('الكمية الحالية','Current quantity'),`<strong>${bits.replace(/(\d) /g,'$1 ')||'—'}</strong>`)}${fact('sku',lab('رقم الصنف','Item number'),`<bdi dir="ltr">${esc(e.sku)}</bdi>`)}${fact('entered',lab('وقت الإدخال','Entry time'),`<bdi dir="ltr">${esc(stamp)}</bdi>`)}${thumb?`<span class="yxMineFactPhoto">${thumb}</span>`:''}${e.batch?fact('lot',lab('التشغيلة','Lot'),`<bdi title="${esc(e.batch)}">${esc(e.batch)}</bdi>`):''}</div>`;
 return `<article class="ent yxMineRow"><div class="yxMineRowHead"><strong title="${esc(e.desc||e.sku)}">${itn(e.desc,e.sku,false)}</strong>${e._pending?`<span class="yxMineBy">${t.queued}</span>`:own?'':`<span class="yxMineBy">${t.other}${code?` <bdi>${code}</bdi>`:''}</span>`}</div>${facts}${actions.length?`<div class="yxMineActions" style="--yx-actions:${actions.length}">${actions.join('')}</div>`:''}</article>`;
}
function yxMineDraw(){
 const on=yxMineActive(),view=$('v-mine');view.classList.toggle('yxMineScoped',on);if(!on)return false;
 const s=yxMineState,t=yxMineText(),m=yxMineMarket(),root=$('yxMineNew'),market=$('yxMineMarket'),category=$('yxMineCat'),source=$('yxMineSource'),scope=yxA60Now();
 root.toggleAttribute('data-expiry-alert',!!scope&&!scope.coverage);$('yxMine60Scope').hidden=!scope||scope.coverage;$('yxMine60Heading').textContent=yxA60Title();$('yxMine60Market').textContent=scope?.market||'';$('yxMine60Exit').textContent=yxA60Text('رجوع للزيارة','Back to visit');
 const mRole=m?.role||'';root.dataset.role=mRole;root.dataset.mode=s.all?'all':'me';root.querySelector('[data-yxm-source-box]').dataset.short=s.all?(document.documentElement.lang==='en'?'Whole store':'كل السوق'):t.me;
 root.querySelector('[data-yxm-view]').textContent=t.view;root.querySelector('[data-yxm-market]').textContent=t.market;root.querySelector('[data-yxm-cat]').textContent=t.category;
 yxMineOptions(market,s.markets.map(z=>[z.id,z.name]),s.market);market.disabled=!s.markets.length;
 yxMineOptions(source,[['me',t.me],['all',t.allMarket]],s.all?'all':'me');
 const sent=new Set(s.rows.map(e=>e.own_tmp).filter(Boolean));
 const local=!scope&&m&&s.state==='ready'?queue().filter(e=>String(e.emp||'')===s.who&&e.market===m.name&&e._tmp&&!sent.has(e._tmp)).map(e=>({...e,mine:true,_pending:true})):[];
 const rows=[...local,...s.rows];
 const cats=[...new Set(rows.map(e=>e.cat).filter(Boolean))].sort((a,b)=>a.localeCompare(b));
 if(!cats.includes(s.cat))s.cat='';yxMineOptions(category,[['',t.all],...cats.map(x=>[x,x])],s.cat);category.disabled=s.state!=='ready';
 const q=rows.filter(e=>!s.cat||e.cat===s.cat), today=e=>isToday(e.createdAt), base=s.today?q.filter(today):q;
 const filt=[t.all,t.risk,t.d30,t.d60,t.d90];
 $('yxMineTiles').innerHTML=MF.map(([k,_a,sub,fn],i)=>`<button type="button" data-tier="${k}" aria-pressed="${s.tier===k}" title="${esc(sub||t.all)}"><b>${s.state==='ready'?base.filter(e=>fn(daysLeft(e.expiry))).length:'—'}</b>${filt[i]}</button>`).join('');
 $('yxMineToday').textContent=`${t.today} ${s.state==='ready'?q.filter(today).length:'—'}`;$('yxMineToday').setAttribute('aria-pressed',String(s.today));
 $('yxMineRole').textContent=mRole==='owner'?t.owner:mRole==='coverage'?t.coverage:mRole==='unverified'?t.restricted:'';
 const display=s.state==='ready'?base.filter(e=>mfForMine(e,s.tier)).slice(0,s.limit):[];
 $('mineCount').textContent=s.state==='ready'?`(${base.filter(e=>mfForMine(e,s.tier)).length})`:'';
 const body=$('yxMineBody');
 body.innerHTML=display.length?display.map((e,i)=>yxMineCard(e,i,m,t)).join(''):`<div class="empty" role="status">${s.state==='error'?t.error:s.state==='ready'?(m?t.empty:t.noMarket):t.wait}</div>`;
 $('yxMineMore').hidden=s.state!=='ready'||display.length>=base.filter(e=>mfForMine(e,s.tier)).length;$('yxMineMore').textContent=t.more;
 for(const b of body.querySelectorAll('.del'))armDelete(b,async()=>{
  const e=display[+b.dataset.i],k=s.seq,who=s.who;if(!e||!yxMineSame(k,who))throw Error('cancel');
  if(e._pending){await deleteMine(e);return;}
  if(!e.can_del)throw Error('cancel');
  const rs=await askReason(t.reason);if(!rs||!yxMineSame(k,who))throw Error('cancel');
  if(!await run('yxMineRemove',s.market,e.id,rs.reason,rs.note))throw Error('nf');
  if(yxMineWho()===who){void yxMineFetch();void loadMine();if(visit()?.market===e.market){void yxVaRefresh();void loadChecklist(true);}}
 });
 bindQty(body,display);wdBind(body,display);
 return true;
}
const mfForMine=(e,k)=>(MF.find(x=>x[0]===k)||MF[0])[3](daysLeft(e.expiry));
async function yxMineFetch(){
 const s=yxMineState,who=s.who,mid=s.market,all=s.all,key=s.seq+1,scope=yxA60Now();yxMineState={...s,seq:key,rows:[],state:'loading'};yxMineDraw();
 if(!mid){if(yxMineSame(key,who)){yxMineState.state='ready';yxMineDraw();}return;}
 let cur=null,rows=[],ids=new Set();
 try{
  if(yxEA60Scope&&!scope)throw Error('stale alert');const matches=scope&&!scope.coverage?await yxA60Matches(scope,'owner',mid):null; if(!yxMineSame(key,who)||scope&&scope!==yxA60Now())return;const wanted=matches?new Set(matches):null;
  for(let i=0;i<60;i++){
   const r=await run('yxMineRows',mid,all,cur);if(!yxMineSame(key,who))return;
   if(r?.role!==yxMineMarket()?.role||!Array.isArray(r.rows)||r.rows.length>200||!r.rows.every(x=>x&&typeof x.id==='string'&&typeof x.sku==='string'))throw Error('invalid entries');
   for(const e of r.rows){if(ids.has(e.id))throw Error('duplicate entry');ids.add(e.id);if(!wanted||wanted.has(e.id))rows.push({...e,_yxMid:mid,_yxWho:who});}
   if(wanted&&rows.length===wanted.size){cur=null;break;}
   if(!r.next){cur=null;break;}
   if(!r.rows.length||r.next.id===cur?.id||typeof r.next.id!=='string'||!Number.isFinite(Date.parse(r.next.at)))throw Error('invalid page');cur=r.next;
  }
  if(cur||wanted&&rows.length!==wanted.size)throw Error('matching stock changed');
  if(yxMineSame(key,who)&&(!scope||scope===yxA60Now()))yxMineState={...yxMineState,state:'ready',rows};
 }catch(_){if(yxMineSame(key,who))yxMineState={...yxMineState,state:'error',rows:[]};}
 yxMineDraw();
}
async function yxMineOpen(keep=false){
 const who=yxMineWho();if(!who||!yxMineOn()||yxVisitMineFilter)return;
 const prev=yxMineState,seq=prev.seq+1, old=keep&&who===prev.who?prev.market:'',scope=yxA60Now();
 yxMineState={seq,who,market:old,markets:keep?prev.markets:[],all:keep&&prev.all,rows:[],state:'loading',cat:keep?prev.cat:'',tier:keep?prev.tier:'all',today:keep&&prev.today,limit:10};yxMineDraw();
 try{
  const list=await run('yxMineMarkets');if(!yxMineSame(seq,who))return;
  if(!Array.isArray(list)||list.some(m=>typeof m.id!=='string'||typeof m.name!=='string'||!['owner','coverage','unverified'].includes(m.role)))throw Error('invalid markets');
  const exact=scope&&!scope.coverage?list.filter(m=>m.name===scope.market&&m.role==='owner'):null;if(exact&&exact.length!==1)throw Error('no exact market');
  const current=exact?exact[0]:list.find(m=>m.id===old)||list.find(m=>m.name===visit()?.market)||list[0];
  yxMineState={...yxMineState,markets:list,market:current?.id||'',all:yxMineState.all&&current?.role==='coverage'};void yxMineFetch();
 }catch(e){if(!yxMineSame(seq,who))return;yxMineState={...yxMineState,state:!scope&&e?.rpcCode==='PGRST202'?'legacy':'error',rows:[]};if(!yxMineDraw())renderMine();}
}
$('yxMineMarket').onchange=e=>{if(!yxMineActive())return;yxMineState={...yxMineState,market:e.target.value,all:false,tier:'all',cat:'',today:false,limit:10};void yxMineFetch();};
$('yxMineSource').onchange=e=>{if(!yxMineActive()||yxMineMarket()?.role!=='coverage')return;yxMineState={...yxMineState,all:e.target.value==='all',cat:'',tier:'all',today:false,limit:10};void yxMineFetch();};
$('yxMineCat').onchange=e=>{yxMineState={...yxMineState,cat:e.target.value,limit:10};yxMineDraw();};
$('yxMineToday').onclick=()=>{yxMineState={...yxMineState,today:!yxMineState.today,limit:10};yxMineDraw();};
$('yxMineMore').onclick=()=>{yxMineState={...yxMineState,limit:yxMineState.limit+10};yxMineDraw();};
$('yxMineTiles').onclick=e=>{const k=e.target.closest('button')?.dataset.tier;if(k){yxMineState={...yxMineState,tier:k,limit:10};yxMineDraw();}};
new MutationObserver(()=>{if(yxMineOn())yxMineDraw();}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});

// ---------- boot ----------
function showPin(msg){ $('v-loading').classList.add('hidden'); $('v-pin').classList.remove('hidden'); $('pinErr').textContent=msg||''; }
$('pinBtn').addEventListener('click',async()=>{
  const p=$('pinIn').value.trim(); if(!p) return;
  $('pinBtn').disabled=true;
  try{ await run('checkAccess', p); PIN=p; LS.set('pin',p); $('v-pin').classList.add('hidden'); start(); }
  catch(e){ $('pinErr').textContent = isPinErr(e)?'الرقم السري غير صحيح':'تعذّر الاتصال، حاول مرة أخرى'; }
  finally{ $('pinBtn').disabled=false; }
});
async function start(){
  if(BOOT && BOOT.pin && !PIN) return showPin();
  if(BOOT && BOOT.pin){ try{ await run('checkAccess', PIN); }catch(e){ if(isPinErr(e)){ LS.set('pin',''); PIN=''; return showPin('الرقم السري تغيّر — أدخل الجديد'); } } }
  if(window.SUPMODE){ booted=true; $('v-loading').classList.add('hidden'); readyResolve(); return supStart(); }
  const vv=visit(); if(!yxGoalCatalogCached&&vv && MARKETS.length && !MARKETS.some(m=>m.m===vv.market)) LS.set('visit',null);
  booted=true; $('v-loading').classList.add('hidden');
  readyResolve();
  buildSetup(); renderSup(); renderLogin(); renderVisitBar(); showTab(location.hash==='#msgs'&&LS.get('empOk',null)?'msgs':'entry'); loadChecklist(); mgUnread();renderQueue();void yxQInit().then(ok=>{if(ok){yxQPaintMine();yxQWake();}});loadMine(); refreshMyMk();
}

// ---------- supervisor mode (login with OTP) ----------
function supStart(){
  ['tabEntry','tabMine'].forEach(id=>$(id).classList.add('hidden'));
  ['v-setup','v-entry','visitBar','v-mine'].forEach(id=>$(id).classList.add('hidden'));
  $('v-admin').appendChild($('supCard')); $('supCard').classList.remove('hidden');
  $('supBox').classList.remove('hidden'); $('supToggle').classList.add('hidden'); $('supLogin').classList.add('hidden');
  const t=LS.get('supTok',null);
  if(t && t.exp>Date.now()+60000){ SUP={code:t.token,name:t.name,region:t.region}; supEnter(); }
  else { LS.set('supTok',null); supShowLogin(); }
}
function supShowLogin(){
  SUP=null; SD=[];
  ['tabSup','tabStar','tabAcc','tabAct','tabFollow','tabSpec','tabAdd','tabProm','tabAdmin','tabSups','tabMsl','tabMsgs'].forEach(id=>$(id).classList.add('hidden')); $('sdLogout').classList.add('hidden'); $('subNav').classList.add('hidden');
  ['v-sup','v-admin','v-prom','v-act','v-star','v-supact','v-follow','v-spec','v-sups','v-msl','v-allmsl','v-rep','v-log','v-msgs'].forEach(id=>$(id).classList.add('hidden')); PERMS={}; PR=[]; SPT=null; SPR=[];
  $('v-suplogin').classList.remove('hidden'); $('slStep1').classList.remove('hidden'); $('slStep2').classList.add('hidden'); $('slErr').textContent='';
}
function supEnter(){
  $('v-suplogin').classList.add('hidden');
  try{ const RGx=String(window.REGION||'').replace(/[^a-z]/g,''); const PLU=location.origin+'/';  }catch(_){}
  ['tabSup','tabAcc','tabAct','tabSpec','tabAdd','tabMsgs','sdLogout'].forEach(id=>$(id).classList.remove('hidden')); try{ run('supSeen',PIN,SUP.code).catch(()=>{}); }catch(_){} ping('login'); PR=[]; SPT=null; ACT=null;
 loadPerms();
  $('supWho').textContent='✓ مسجّل كمشرف: '+SUP.name;
  yxmiText($('sdWho'),'user',SUP.name);
  renderSup(); showTab(location.hash==='#msgs'?'msgs':'sup'); loadMkReqs(); spLoad(); mgUnread();
}
function supLogout(){ LS.set('supTok',null); supShowLogin(); }

// ---------- permissions + supervisors (admin) ----------
var PERMS={};
async function loadPerms(){
  try{ PERMS=await run('myPerms',PIN,SUP.code)||{}; }
  catch(e){ PERMS= SUP&&SUP.region==='all' ? {pdf:true,edit:true,del:true,excel:true,admin:true} : {excel:true}; }
  $('sdPdf').classList.toggle('hidden',!PERMS.pdf); $('sdPdfDays').classList.toggle('hidden',!PERMS.pdf);
  $('sdExport').classList.toggle('hidden',PERMS.excel===false);
  if(SD.length) renderSupDash();
}
const SU_PERMS=[['active','الدخول'],['excel','Excel'],['pdf','PDF'],['edit','تعديل الأصناف'],['del','حذف الأصناف']];
let SU=[];
async function loadSups(){
  if(!SUP||SUP.region!=='all') return;
  $('suCount').textContent='جارِ التحميل…';
  try{ SU=await run('listSups',PIN,SUP.code)||[]; renderSups(); }
  catch(e){ $('suCount').textContent='تعذّر التحميل: '+String(e&&e.message||e).replace(/^Error:\s*/,'').slice(0,70); }
}
function cityList(u){ const a=new Set(MARKETS.map(m=>m.c).filter(Boolean)); if(u&&u.city) a.add(u.city); return [...a].sort((x,y)=>String(x).localeCompare(String(y),'ar')); }
function curCity(u){ if(u.city) return u.city; const n={}; MARKETS.forEach(m=>{ if(m.s===u.name&&m.c) n[m.c]=(n[m.c]||0)+1; }); const t=Object.entries(n).sort((a,b)=>b[1]-a[1])[0]; return t?t[0]:''; }
function acctSheet(title,fields,okText,danger,extraBtn,bodyHtml){ return new Promise(res=>{
  const ov=document.createElement('div'); ov.className='rsn-ov';
  ov.innerHTML=`<div class="rsn"><h3>${esc(title)}</h3>${bodyHtml||''}${fields.map(([k,l,v,t,opts])=>t==='sel'?`<label class="hint" style="display:block;margin-top:8px">${esc(l)}</label><select data-k="${k}" style="width:100%"><option value="">— اختر —</option>${(opts||[]).map(o=>`<option${o===v?' selected':''}>${esc(o)}</option>`).join('')}</select>`:`<label class="hint" style="display:block;margin-top:8px">${esc(l)}</label><input data-k="${k}" type="${t}" value="${esc(v)}" autocomplete="${t==='password'?'new-password':'off'}" style="${t==='password'||t==='email'||t==='tel'?'direction:ltr;text-align:right;':''}width:100%">`).join('')}<div class="act"><button class="${danger?'ok':'go2'}" data-a="ok">${okText}</button><button class="no" data-a="no">إلغاء</button></div>${extraBtn?`<div style="text-align:center;margin-top:8px"><button class="btn ghost" data-a="clr" style="color:#B8322E">${extraBtn}</button></div>`:''}</div>`;
  document.body.appendChild(ov); const f=ov.querySelector('input'); if(f) f.focus();
  const done=v=>{ ov.remove(); res(v); };
  ov.querySelector('[data-a=ok]').onclick=()=>{ const o={}; ov.querySelectorAll('input,select').forEach(i=>o[i.dataset.k]=i.value); done(o); };
  ov.querySelector('[data-a=no]').onclick=()=>done(null);
  const c=ov.querySelector('[data-a=clr]'); if(c) c.onclick=()=>done({clear:true});
  ov.addEventListener('click',e=>{ if(e.target===ov) done(null); });
}); }
function renderSups(){
  $('suCount').textContent=SU.length+' مشرف';
  if(!SU.length){ $('suList').innerHTML='<div class="empty">ما فيه مشرفين.</div>'; return; }
  $('suList').innerHTML=SU.map((u,i)=>`<div class="item" style="display:block">
    <div style="display:flex;justify-content:space-between;gap:8px;align-items:center;flex-wrap:wrap"><b>${esc(u.name)}</b><span class="hint">${u.hasCode?'':'بدون رمز'}${u.hasPw?' 🔒 كلمة مرور':''}</span></div>
    <div class="suc"><div><span class="k">📍 المدينة</span><span class="v">${u.city||u.regionName?esc(u.city||u.regionName):'<i>لم تُضف</i>'}</span></div><div><span class="k">📞 الجوال</span><span class="v">${u.phone?'<a href="tel:'+esc(u.phone)+'"><bdi dir="ltr">'+esc(u.phone)+'</bdi></a>':'<i>لم يُضف</i>'}</span></div><div><span class="k">✉️ الإيميل</span><span class="v">${u.email?'<a href="mailto:'+esc(u.email)+'"><bdi dir="ltr">'+esc(u.email)+'</bdi></a>':'<i>لم يُضف</i>'}</span></div></div>
    ${u.code?`<div style="margin-top:8px;display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span class="hint">الرمز السري:</span><b class="suCode" data-c="${esc(u.code)}" dir="ltr" style="letter-spacing:3px">••••</b><button class="btn ghost suShow" style="padding:4px 10px">👁 إظهار</button><button class="btn ghost suCpc" data-c="${esc(u.code)}" style="padding:4px 10px">نسخ الرمز</button></div>`:''}
    ${u.hasCode?`<div style="margin-top:8px"><button class="btn ghost suOtp" data-i="${i}" style="padding:6px 12px"><span class="yx2-action-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="10" r="4"/><path d="m11 13 7 7m-2-2 2-2m-4 0 2-2"/></svg></span><span class="yx2-past-icon" aria-hidden="true">🔑 </span>رمز دخول</button> <button class="btn ghost suEdit" data-i="${i}" style="padding:6px 12px"><span class="yx2-action-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m5 16 11-11 3 3-11 11-4 1 1-4Zm10-10 3 3"/></svg></span><span class="yx2-past-icon" aria-hidden="true">✏️ </span>بيانات التواصل</button> <button class="btn ghost suPw" data-i="${i}" style="padding:6px 12px"><span class="yx2-action-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="10" r="4"/><path d="m11 13 7 7m-2-2 2-2m-4 0 2-2"/></svg></span><span class="yx2-past-icon" aria-hidden="true">🔒 </span>${u.hasPw?'تغيير كلمة المرور':'كلمة مرور'}</button> <button class="btn ghost suDel" data-i="${i}" style="padding:6px 12px;color:#B8322E;border-color:#E9A5A2">🗑 حذف</button><span class="suOtpBox" id="suOtp${i}"></span></div>`:''}
    <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">${SU_PERMS.map(([k,l])=>`<label class="chip" style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;padding:5px 10px;border:1px solid var(--line);border-radius:999px;${u.perms[k]?'background:#E3F4EA;border-color:#1E9E6A':''}"><input type="checkbox" data-i="${i}" data-k="${k}" ${u.perms[k]?'checked':''} style="width:auto;margin:0">${l}</label>`).join('')}</div></div>`).join('');
  $('suList').querySelectorAll('input[type=checkbox]').forEach(cb=>cb.addEventListener('change',async()=>{
    const u=SU[+cb.dataset.i], k=cb.dataset.k, v=cb.checked; cb.disabled=true;
    try{ u.perms=await run('setSupPerm',PIN,SUP.code,u.name,k,v); renderSups(); toast((v?'تم تفعيل ':'تم إيقاف ')+(SU_PERMS.find(p=>p[0]===k)||['',''])[1]+' — '+u.name+' ✓'); }
    catch(e){ cb.checked=!v; cb.disabled=false; toast(String(e&&e.message||e).replace(/^Error:\s*/,'').slice(0,70)); }
  }));
}

/* تصدير قائمة المشرفين + تعيين كلمات المرور دفعة واحدة (الكلمات لا تُحفظ ولا تُسجّل في المتصفح) */
const suRows=(rows,status=false)=>rows.map((u,i)=>[i+1,u.name,u.email||'—',curCity(u)||'—',status?'تم التعيين':u.hasPw?'معيّنة':'غير معيّنة']);
async function suXlsx(rows=SU,status=false){
  if(!rows||!rows.length) return toast('ما فيه مشرفين');
  try{ await loadExcelJS(); }catch(e){ toast('تعذّر التحميل — تأكد من النت'); return; }
  const wb=new ExcelJS.Workbook(); wb.creator='YCheck';
  const a=wb.addWorksheet('المشرفين',{views:[{rightToLeft:true,state:'frozen',ySplit:1}]});
  a.columns=[{header:'#',width:6},{header:'اسم المشرف',width:30},{header:'معرّف الدخول',width:32},{header:'المدينة',width:16},{header:'حالة كلمة المرور',width:18}];
  suRows(rows,status).forEach(r=>a.addRow(r));
  const h=a.getRow(1); h.height=26; h.eachCell(c=>{ c.font={bold:true,color:{argb:'FFFFFFFF'},name:'Arial'}; c.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FF192E5D'}}; c.alignment={vertical:'middle',horizontal:'center'}; });
  a.eachRow((row,n)=>{ if(n>1) row.eachCell({includeEmpty:true},(c,k)=>{ c.font={name:'Arial',size:11}; c.alignment={vertical:'middle',horizontal:k===3?'left':'center'}; c.border={bottom:{style:'thin',color:{argb:'FFE3E6EC'}}}; }); });
  if(!status){ const XL=await xlLang(); if(!XL) return; xlBi(wb,XL); }
  const buf=await wb.xlsx.writeBuffer();
  const url=URL.createObjectURL(new Blob([buf],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}));
  const el=document.createElement('a'); el.href=url; el.download=(status?'YCheck_نتائج_تعيين_كلمات_المرور_':'YCheck_المشرفين_')+new Date().toISOString().slice(0,10)+'.xlsx'; document.body.appendChild(el); el.click(); el.remove(); setTimeout(()=>URL.revokeObjectURL(url),4000);
}
async function suPdf(source=SU,status=false){
  if(!source||!source.length) return toast('ما فيه مشرفين');
  const host=pdfHost(); const st=document.createElement('style'); st.textContent=PDF_CSS+'.rw>div{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}.rw{font-size:13px}';
  host.appendChild(st);
  try{
    const rows=suRows(source,status), per=24, pages=[], cols='30px minmax(0,1.6fr) minmax(0,1.8fr) minmax(0,1fr)'+' 106px';
    const heads=['#','المشرف','معرّف الدخول','المدينة','حالة كلمة المرور'];
    for(let s=0;s<rows.length;s+=per){ const pg=document.createElement('div'); pg.className='pg';
      pg.innerHTML=`<div class="ph"><div><p class="t">${status?'نتائج تعيين كلمات مرور المشرفين':'المشرفين وحسابات الدخول'}</p><div class="s">${rows.length} مشرف · ${new Date().toISOString().slice(0,10)}${status?' · التقرير لا يحتوي على كلمات المرور':''}</div></div><div class="lg"><img class="y" src="${LOGO_Y}"></div></div><div class="pb"><div class="sh" style="background:#192E5D">المشرفين</div><div class="rw hd" style="grid-template-columns:${cols}">${heads.map(x=>`<div>${x}</div>`).join('')}</div>${rows.slice(s,s+per).map(r=>`<div class="rw" style="grid-template-columns:${cols}">${r.map((c,i)=>`<div class="${i===1?'n':'c'}">${i===2?'<bdi dir="ltr">'+esc(c)+'</bdi>':esc(c)}</div>`).join('')}</div>`).join('')}</div><div class="pf"><b>يلا شيك ✓</b><span>YCheck · ${pages.length+1}</span></div>`;
      host.appendChild(pg); pages.push(pg); }
    const doc=await pagesToPdf(pages,false); doc.save((status?'YCheck_نتائج_تعيين_كلمات_المرور_':'YCheck_المشرفين_')+new Date().toISOString().slice(0,10)+'.pdf');
  } finally{ host.remove(); }
}
function suPick(kind){
  if(!SU||!SU.length) return toast('ما فيه مشرفين');
  const ov=document.createElement('div'); ov.className='rsn-ov';
  ov.innerHTML=`<div class="rsn" style="max-height:88vh;overflow:auto"><h3>${kind==='x'?'تنزيل Excel':'تنزيل PDF'}: اختر المشرفين</h3>
    <label class="hint" style="display:flex;gap:6px;align-items:center;margin:8px 0"><input type="checkbox" id="spAll" checked style="width:auto;margin:0"> تحديد الكل</label>
    ${SU.map((u,i)=>`<label style="display:flex;gap:8px;align-items:center;margin-top:8px"><input type="checkbox" class="spC" data-i="${i}" checked style="width:auto;margin:0"><b>${esc(u.name)}</b></label>`).join('')}
    <div class="row" style="display:flex;gap:8px;margin-top:12px"><button class="btn" id="spGo" type="button" style="flex:1">تنزيل</button><button class="btn ghost" id="spX" type="button" style="flex:1">إغلاق</button></div></div>`;
  document.body.appendChild(ov);
  ov.querySelector('#spX').onclick=()=>ov.remove(); ov.addEventListener('click',e=>{ if(e.target===ov) ov.remove(); });
  ov.querySelector('#spAll').onchange=e=>ov.querySelectorAll('.spC').forEach(c=>c.checked=e.target.checked);
  ov.querySelectorAll('.spC').forEach(c=>c.addEventListener('change',()=>{ ov.querySelector('#spAll').checked=[...ov.querySelectorAll('.spC')].every(x=>x.checked); }));
  ov.querySelector('#spGo').onclick=async e=>{ const sel=[...ov.querySelectorAll('.spC')].filter(c=>c.checked).map(c=>SU[+c.dataset.i]); if(!sel.length){ toast('اختر مشرف واحد على الأقل'); return; }
    const b=e.currentTarget, keep=SU; b.disabled=true; SU=sel;
    try{ if(kind==='x') await suXlsx(); else { await suPdf(); toast('تم تجهيز الملف ✓'); } ov.remove(); }
    catch(err){ toast('تعذّر تجهيز الملف — تأكد من النت'); } finally{ SU=keep; b.disabled=false; } };
}
$('suXl').addEventListener('click',()=>suPick('x'));
$('suPd').addEventListener('click',()=>suPick('p'));
function suBulk(){
  if(!SU||!SU.length) return toast('ما فيه مشرفين');
  const miss=SU.filter(u=>!u.email); const ov=document.createElement('div'); ov.className='rsn-ov';
  ov.innerHTML=`<div class="rsn" style="max-height:88vh;overflow:auto"><h3>🔒 تعيين كلمات المرور للمشرفين</h3>
    <div class="hint" style="line-height:1.7">اكتب كلمة مرور لكل مشرف (8 أحرف على الأقل). اختر المشرفين اللي تبيهم (علّم ✓)، واترك الخانة فاضية لتجاهل أي واحد. تُطبَّق كلها مرة واحدة وتستبدل كلمة المرور الحالية. بعد التطبيق تقدر تنزّل الأسماء وحالة التعيين فقط. لا يتضمن الملف كلمات المرور.</div>
    <label class="hint" style="display:flex;gap:6px;align-items:center;margin:8px 0"><input type="checkbox" id="sbShow" style="width:auto;margin:0"> إظهار كلمات المرور</label>
    <label class="hint" style="display:flex;gap:6px;align-items:center;margin:8px 0"><input type="checkbox" id="sbAll" checked style="width:auto;margin:0"> تحديد الكل</label>
    ${SU.map((u,i)=>`<div style="margin-top:8px"><label style="display:flex;gap:8px;align-items:center"><input type="checkbox" class="sbC" data-i="${i}" ${u.email?'checked':'disabled'} style="width:auto;margin:0"><b>${esc(u.name)}</b> <span class="hint"><bdi dir="ltr">${esc(u.email||'بدون معرّف دخول')}</bdi></span></label>
      <input class="sbPw" data-i="${i}" type="password" autocomplete="new-password" placeholder="كلمة المرور الجديدة" ${u.email?'':'disabled'} style="direction:ltr;text-align:right;width:100%;margin-top:4px"></div>`).join('')}
    <div id="sbMsg" class="hint" style="margin-top:8px"></div>
    <div id="sbDl" style="display:none;gap:8px;margin-top:8px"></div>
    <div class="row" style="display:flex;gap:8px;margin-top:12px"><button class="btn" id="sbGo" type="button" style="flex:1">تطبيق على الكل</button><button class="btn ghost" id="sbX" type="button" style="flex:1">إغلاق</button></div></div>`;
  document.body.appendChild(ov);
  const close=()=>{ ov.querySelectorAll('.sbPw').forEach(i=>i.value=''); ov.remove(); };
  ov.querySelector('#sbX').onclick=close; ov.addEventListener('click',e=>{ if(e.target===ov) close(); });
  const syncC=()=>{ ov.querySelectorAll('.sbC').forEach(c=>{ const i=ov.querySelector('.sbPw[data-i="'+c.dataset.i+'"]'); if(i&&!c.disabled){ i.disabled=!c.checked; if(!c.checked) i.value=''; } }); ov.querySelector('#sbAll').checked=[...ov.querySelectorAll('.sbC:not(:disabled)')].every(x=>x.checked); };
  ov.querySelector('#sbAll').onchange=e=>{ ov.querySelectorAll('.sbC:not(:disabled)').forEach(c=>c.checked=e.target.checked); syncC(); };
  ov.querySelectorAll('.sbC').forEach(c=>c.addEventListener('change',syncC));
  ov.querySelector('#sbShow').onchange=e=>ov.querySelectorAll('.sbPw').forEach(i=>i.type=e.target.checked?'text':'password');
  ov.querySelector('#sbGo').onclick=async e=>{
    const btn=e.currentTarget, msg=ov.querySelector('#sbMsg'); const todo=[];
    for(const i of ov.querySelectorAll('.sbPw')){ const v=i.value; if(i.disabled||!v) continue; if(v.length<8){ msg.textContent='كلمة المرور لازم 8 أحرف على الأقل: '+SU[+i.dataset.i].name; i.focus(); return; } todo.push([SU[+i.dataset.i],v]); }
    if(!todo.length){ msg.textContent='ما كتبت أي كلمة مرور'; return; }
    if(!btn.classList.contains('arm')){ btn.classList.add('arm'); btn.textContent='تأكيد: تطبيق على '+todo.length+' من المختارين؟'; setTimeout(()=>{ if(!btn.disabled){ btn.classList.remove('arm'); btn.textContent='تطبيق على الكل'; } },4000); return; }
    btn.disabled=true; btn.textContent='جارِ التطبيق…'; const ok=[]; let bad=0;
    for(const [u,v] of todo){ try{ await run('setSupPw',PIN,SUP.code,u.name,v); ok.push({name:u.name,email:u.email,city:curCity(u),hasPw:true}); }catch(err){ bad++; } }
    const n=ok.length; msg.textContent='تم تعيين '+n+' من '+todo.length+(bad?' (تعذّر '+bad+')':' ✓')+'. التقرير يعرض حالة التعيين فقط.';
    const dl=ov.querySelector('#sbDl'); dl.style.display='flex'; dl.innerHTML='<button class="btn sec" id="sbXl" type="button" style="flex:1">⬇ Excel</button><button class="btn sec" id="sbPd" type="button" style="flex:1">⬇ PDF</button>';
    if(!n)dl.style.display='none';
    dl.querySelector('#sbXl').onclick=async ev=>{const b=ev.currentTarget;b.disabled=true;try{await suXlsx(ok,true);}catch(_){toast('تعذّر تجهيز الملف — تأكد من النت');}finally{b.disabled=false;}};
    dl.querySelector('#sbPd').onclick=async ev=>{const b=ev.currentTarget;b.disabled=true;try{await suPdf(ok,true);}catch(_){toast('تعذّر تجهيز الملف — تأكد من النت');}finally{b.disabled=false;}};
    btn.classList.remove('arm'); btn.textContent='تم'; ov.querySelectorAll('.sbPw').forEach(i=>{ i.value=''; i.disabled=true; }); ov.querySelectorAll('.sbC,#sbAll').forEach(c=>c.disabled=true); loadSups();
  };
}
$('suBulk').addEventListener('click',suBulk);
$('suList').addEventListener('click',async ev=>{
  const sh=ev.target.closest('.suShow'); if(sh){ const c=sh.parentNode.querySelector('.suCode'); const on=c.textContent==='••••'; c.textContent=on?c.dataset.c:'••••'; sh.textContent=on?'🙈 إخفاء':'👁 إظهار'; return; }
  const cp=ev.target.closest('.suCpc'); if(cp){ try{ navigator.clipboard.writeText(cp.dataset.c); toast('تم نسخ الرمز ✓'); }catch(e){} return; }
  const ed=ev.target.closest('.suEdit'); if(ed){ const u=SU[+ed.dataset.i];
    const v=await acctSheet('بيانات التواصل — '+u.name,[['city','المدينة',curCity(u),'sel',cityList(u)],['phone','الجوال',u.phone||'','tel'],['email','الإيميل (للدخول بكلمة المرور)',u.email||'','email']],'حفظ');
    if(!v) return; try{ await run('editSup2',PIN,SUP.code,u.name,v.city.trim(),v.phone.trim(),v.email.trim()); toast('تم الحفظ ✓'); loadSups(); }catch(e){ toast(String(e&&e.message||e).replace(/^Error:\s*/,'').slice(0,70)); } return; }
  const pw=ev.target.closest('.suPw'); if(pw){ const u=SU[+pw.dataset.i];
    if(!u.email){ toast('أضف إيميل للمشرف أول (✏️ بيانات التواصل)'); return; }
    const v=await acctSheet('كلمة مرور — '+u.name,[['p1','كلمة المرور (8 أحرف على الأقل)','','password'],['p2','أعد كتابتها','','password']],'حفظ',false,u.hasPw?'إلغاء كلمة المرور':'' );
    if(!v) return;
    try{ if(v.clear){ await run('clearSupPw',PIN,SUP.code,u.name); toast('تم إلغاء كلمة المرور'); }
      else{ if(v.p1.length<8) return toast('كلمة المرور 8 أحرف على الأقل'); if(v.p1!==v.p2) return toast('الكلمتان غير متطابقتين'); await run('setSupPw',PIN,SUP.code,u.name,v.p1); toast('تم حفظ كلمة المرور ✓ (يدخل بإيميله من صفحة المشرف)'); }
      loadSups(); }catch(e){ toast(String(e&&e.message||e).replace(/^Error:\s*/,'').slice(0,70)); } return; }
  const dl=ev.target.closest('.suDel'); if(dl){ const u=SU[+dl.dataset.i];
    let c; try{ c=await run('deleteSup',PIN,SUP.code,u.name,true); }catch(e){ toast('تعذّر التحقق'); return; }
    const v=await acctSheet('حذف المشرف',[],'نعم، احذف',true,'',`<div class="hint" style="line-height:1.7;color:#334">سيتم حذف حساب <b>${esc(u.name)}</b> ويخرج من التطبيق فوراً.<br>المروجون (<b>${c.promoters}</b>) والأسواق (<b>${c.markets}</b>) المرتبطة به <b>لا تُحذف</b>، تبقى بدون مشرف ويراها المسؤول ويمكنك تعيين مشرف آخر لها.</div>`);
    if(!v) return;
    try{ const r=await run('deleteSup',PIN,SUP.code,u.name,false); toast('تم حذف المشرف ✓'); loadSups(); }catch(e){ toast(String(e&&e.message||e).replace(/^Error:\s*/,'').slice(0,70)); } return; }
  const bt=ev.target.closest('.suOtp'); if(!bt) return;
  const u=SU[+bt.dataset.i], box=$('suOtp'+bt.dataset.i); bt.disabled=true; box.textContent=' جارِ…';
  try{ const r=await run('adminSupOtp',PIN,SUP.code,u.name);
    const msg='رمز التحقق لدخول YCheck: '+r.otp+' (صالح 10 دقائق). افتح صفحة المشرف، اكتب رمزك واضغط «عندي رمز تحقق».';
    box.innerHTML=` <b dir="ltr" style="font-size:22px;letter-spacing:4px;color:var(--navy,#192E5D)">${r.otp}</b> <button class="btn ghost suCp" style="padding:6px 10px">نسخ</button> <a class="btn ghost" style="padding:6px 10px" target="_blank" href="${'https:'+'/'+'/wa.me/?text='+encodeURIComponent(msg)}">واتساب</a> <span class="hint">صالح 10 دقائق — أرسله على الخاص</span>`;
    box.querySelector('.suCp').onclick=()=>{ try{ navigator.clipboard.writeText(msg); toast('تم النسخ ✓'); }catch(e){} };
  }catch(e){ box.textContent=' '+String(e&&e.message||e).replace(/^Error:\s*/,'').slice(0,70); }
  finally{ bt.disabled=false; }
});
$('suReload').addEventListener('click',loadSups);
$('suAddBtn').addEventListener('click',async()=>{
  const nm=$('suNewName').value.trim(); if(!nm){ toast('اكتب اسم المشرف'); return; }
  const b=$('suAddBtn'); b.disabled=true;
  try{ const r=await run('addSup',PIN,SUP.code,nm,$('suNewCity').value.trim(),$('suNewPhone').value.trim()); $('suNewName').value=''; $('suNewCity').value=''; $('suNewPhone').value='';
    $('suAddRes').innerHTML='تمت الإضافة ✓ الرمز السري (يظهر مرة واحدة): <b dir="ltr" style="font-size:20px;letter-spacing:3px">'+esc(r.code)+'</b> <button class="btn ghost" id="suAddCp" style="padding:4px 10px">نسخ</button>';
    $('suAddCp').onclick=()=>{ try{ navigator.clipboard.writeText(r.code); toast('تم النسخ ✓'); }catch(e){} };
    loadSups(); }
  catch(e){ toast(String(e&&e.message||e).replace(/^Error:\s*/,'').slice(0,70)); }
  finally{ b.disabled=false; }
});

// ---------- MSL (New): new items (admin) ----------
let MS=[];
async function loadMsl(){
  if(!SUP||SUP.region!=='all') return;
  $('msCount').textContent='جارِ التحميل…';
  try{ MS=await run('listNewItems',PIN,SUP.code)||[]; renderMsl(); }
  catch(e){ $('msCount').textContent='تعذّر التحميل: '+String(e&&e.message||e).replace(/^Error:\s*/,'').slice(0,70); }
}
function renderMsl(){
  const q=norm($('msQ').value);
  const cnt={}; MS.forEach(x=>{ cnt[x.code]=(cnt[x.code]||0)+1; });
  const dupN=Object.values(cnt).filter(n=>n>1).length; $('msDupN').textContent=dupN?'('+dupN+' باركود مكرر)':'';
  const list=MS.filter(x=>(!q||norm([x.name,x.code,x.promoter,x.market,x.city,x.cat].join(' ')).includes(q))&&(!$('msDup').checked||cnt[x.code]>1)).sort((a,b)=>$('msDup').checked?String(a.code).localeCompare(String(b.code)):0);
  $('msCount').textContent=MS.length+' صنف جديد';
  if(!list.length){ $('msList').innerHTML='<div class="empty">ما فيه أصناف جديدة.</div>'; return; }
  const cats=[...new Set(ITEMS.map(it=>it.cat).concat(MS.map(x=>x.cat)).filter(Boolean))].sort((a,b)=>String(a).localeCompare(String(b)));
  $('msList').innerHTML=list.map(x=>{ const i=MS.indexOf(x); return `<div class="item" style="display:block">
    <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap"><span class="hint">${esc(x.time)} · ${esc(x.promoter||'—')} · ${esc(x.market||'')}</span><span>${cnt[x.code]>1?`<span class="badge s-exp" style="padding:0 8px;margin-inline-end:4px">مكرر ×${cnt[x.code]}</span>`:''}<span class="badge ${x.status==='معتمد'?'s-ok':'s-60'}" style="padding:0 8px">${esc(x.status||'جديد')}</span></span></div>
    <div class="row" style="margin-top:6px"><div><label class="hint">الفئة</label><select data-f="cat" data-i="${i}">${cats.map(c=>`<option ${c===x.cat?'selected':''}>${esc(c)}</option>`).join('')}</select></div>
      <div><label class="hint">الباركود (${esc(x.kind||'حبة')})</label><input data-f="code" data-i="${i}" value="${esc(x.code)}" inputmode="numeric" style="direction:ltr;text-align:left"></div></div>
    <label class="hint">اسم الصنف</label><input data-f="name" data-i="${i}" value="${esc(x.name)}" style="direction:ltr;text-align:left;text-transform:uppercase">
    <div style="display:flex;gap:8px;margin-top:8px"><button class="btn" data-save="${i}">حفظ التعديل</button><button class="del" data-mdel="${i}" style="padding:6px 14px;font-size:14px">حذف</button></div></div>`; }).join('');
  $('msList').querySelectorAll('[data-save]').forEach(b=>b.addEventListener('click',async()=>{
    const i=+b.dataset.save, x=MS[i], g=k=>$('msList').querySelector(`[data-f=${k}][data-i="${i}"]`).value;
    const f={cat:g('cat'),code:g('code').replace(/\s/g,''),name:g('name').toUpperCase().replace(/\s+/g,' ').trim()};
    if(!/^\d{6,14}$/.test(f.code)){ toast('الباركود لازم يكون أرقام'); return; }
    if(f.name.length<3){ toast('اسم الصنف قصير'); return; }
    b.disabled=true; b.textContent='…';
    try{ const r=await run('updateNewItem',PIN,SUP.code,x.id,f); Object.assign(x,f,{status:'معتمد'}); renderMsl(); toast('تم حفظ التعديل ✓'+(r&&r.entries?' — وتحدّث '+r.entries+' إدخال':'')); }
    catch(e){ b.disabled=false; b.textContent='حفظ التعديل'; toast(String(e&&e.message||e).replace(/^Error:\s*/,'').slice(0,70)); }
  }));
  $('msList').querySelectorAll('[data-mdel]').forEach(b=>b.addEventListener('click',async()=>{
    if(!b.classList.contains('arm')){ b.classList.add('arm'); b.textContent='متأكد؟ حذف'; setTimeout(()=>{ if(!b.disabled){ b.classList.remove('arm'); b.textContent='حذف'; } },3000); return; }
    const x=MS[+b.dataset.mdel]; b.disabled=true; b.textContent='…';
    try{ const r=await run('deleteNewItem',PIN,SUP.code,x.id); MS=MS.filter(y=>y!==x); renderMsl(); toast('تم حذف الباركود ✓'+(r&&r.kept?' — الإدخالات صارت على: '+r.kept:'')); }
    catch(e){ b.disabled=false; b.classList.remove('arm'); b.textContent='حذف'; toast(String(e&&e.message||e).replace(/^Error:\s*/,'').slice(0,70)); }
  }));
}
$('msReload').addEventListener('click',loadMsl);
let AMF='all',AMN=60;
let AMC='';
function amEdit(sku){ AMEd=AMEd===sku?'':sku; renderAm(); }
let AMEd='';
function amEditor(it){
  const cats=[...new Set(ITEMS.map(x=>x.cat).filter(Boolean))].sort((a,b)=>String(a).localeCompare(String(b)));
  const a=ARN.get(String(it.sku))||it.ar||'', ph=PH[String(it.sku)]||'';
  return `<div class="ame" data-sku="${esc(it.sku)}">
    <label class="hint">اسم الصنف (English)</label><input data-f="name" value="${esc(it.desc)}" style="direction:ltr;text-align:left">
    <label class="hint">الاسم بالعربي</label><input data-f="ar" value="${esc(a)}">
    <label class="hint">الفئة</label><select data-f="cat">${cats.map(c=>`<option ${c===it.cat?'selected':''}>${esc(c)}</option>`).join('')}</select>
    <div class="row"><div><label class="hint">باركود الحبة</label><input data-f="pc" value="${esc(it.pc||'')}" inputmode="numeric" style="direction:ltr;text-align:left"></div>
    <div><label class="hint">باركود الكرتون</label><input data-f="cs" value="${esc(it.cs||'')}" inputmode="numeric" style="direction:ltr;text-align:left"></div>
    <div><label class="hint">باركود الأوتر</label><input data-f="ou" value="${esc(it.ou||'')}" inputmode="numeric" style="direction:ltr;text-align:left"></div></div>
    <label class="hint">رابط الصورة (https، اتركه فاضي لحذف الصورة المضافة)</label><input data-f="ph" value="${esc(ph)}" placeholder="https://…" dir="ltr" style="text-align:left">
    <div style="display:flex;gap:8px;margin-top:8px"><button class="btn" data-amsave="${esc(it.sku)}">حفظ التعديل</button><button class="btn ghost" data-amcancel="1">إلغاء</button></div></div>`;
}

function amHas(it){ const k=String(it.sku); return !!(PH[k]||IMGM[k]); }
function renderAm(){
  const q=norm($('amQ').value), all=ITEMS.filter(it=>!String(it.sku).startsWith('NEW-'));
  { const cc={}; all.forEach(it=>{ cc[it.cat]=(cc[it.cat]||0)+1; }); const sel=$('amCat'); const keys=Object.keys(cc).sort((x,y)=>cc[y]-cc[x]);
    sel.innerHTML='<option value="">كل الفئات ('+all.length+')</option>'+keys.map(k=>`<option value="${esc(k)}" ${k===AMC?'selected':''}>${esc(k)} (${cc[k]})</option>`).join(''); }
  const base=all.filter(it=>!AMC||it.cat===AMC), nP=base.filter(amHas).length;
  $('amChips').innerHTML=[['all','الكل '+base.length],['ph','بصورة '+nP],['no','بدون صورة '+(base.length-nP)]].map(([k,l])=>`<button data-k="${k}" class="${k===AMF?'on':''}">${l}</button>`).join('');
  const L=all.filter(it=>(!AMC||it.cat===AMC)&&(AMF==='all'||(AMF==='ph')===amHas(it))&&(!q||norm([it.desc,it.ar,it.sku,it.cs,it.ou,it.pc,it.cat].join(' ')).includes(q)));
  $('amCount').textContent=L.length+' صنف';
  if(!L.length){ $('amList').innerHTML='<div class="empty">ما فيه أصناف مطابقة.</div>'; return; }
  $('amList').innerHTML=L.slice(0,AMN).map(it=>{ const a=ARN.get(String(it.sku))||it.ar||''; return `<div class="amr"><div class="amp">${phTag(it.sku)||'بدون صورة'}</div><div class="amt"><b>${esc(it.desc)}</b>${a?`<span translate="no">${arFmt(a)}</span>`:''}</div><i>${esc(it.sku)}</i><button class="btn ghost" data-amedit="${esc(it.sku)}" style="padding:4px 9px;flex:none" aria-label="تعديل">✏️</button></div>${AMEd===String(it.sku)?amEditor(it):''}`; }).join('')+(L.length>AMN?`<button class="btn sec" id="amMore" style="margin-top:10px;width:100%">عرض المزيد (${L.length-AMN})</button>`:'');
  const m=$('amMore'); if(m) m.addEventListener('click',()=>{ AMN+=60; renderAm(); });
  $('amList').querySelectorAll('[data-amedit]').forEach(b=>b.addEventListener('click',()=>amEdit(b.dataset.amedit)));
  $('amList').querySelectorAll('[data-amcancel]').forEach(b=>b.addEventListener('click',()=>amEdit('')));
  $('amList').querySelectorAll('[data-amsave]').forEach(b=>b.addEventListener('click',async()=>{
    const box=b.closest('.ame'), g=k=>box.querySelector('[data-f='+k+']').value.trim(), sku=b.dataset.amsave, it=ITEMS.find(x=>String(x.sku)===sku);
    const f={name:g('name').replace(/\s+/g,' '),ar:g('ar'),cat:g('cat'),pc:g('pc').replace(/\s/g,''),cs:g('cs').replace(/\s/g,''),ou:g('ou').replace(/\s/g,'')}, ph=g('ph');
    if(f.name.length<3){ toast('اسم الصنف قصير'); return; }
    if(ph&&!/^https:\/\/\S{4,}$/.test(ph)){ toast('رابط الصورة لازم يبدأ بـ https://'); return; }
    b.disabled=true; b.textContent='…';
    try{
      await run('itemEdit',PIN,SUP.code,sku,f);
      if(ph!==(PH[sku]||'')){ await run('setPhoto',PIN,SUP.code,sku,ph); if(ph) PH[sku]=ph; else delete PH[sku]; }
      Object.assign(it,{desc:f.name,ar:f.ar,cat:f.cat,pc:f.pc,cs:f.cs,ou:f.ou}); if(f.ar) ARN.set(sku,f.ar); else ARN.delete(sku);
      AMEd=''; renderAm(); toast('تم حفظ التعديل ✓');
    }catch(e){ b.disabled=false; b.textContent='حفظ التعديل'; toast(String(e&&e.message||e).replace(/^Error:\s*/,'').slice(0,80)); }
  }));
}
$('amCat').addEventListener('change',()=>{ AMC=$('amCat').value; AMN=60; AMEd=''; renderAm(); });
$('amQ').addEventListener('input',()=>{ AMN=60; renderAm(); });
$('amChips').addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return; AMF=b.dataset.k; AMN=60; renderAm(); });

$('msDup').addEventListener('change',renderMsl);
$('msQ').addEventListener('input',renderMsl);
$('sdLogout').addEventListener('click',()=>{ supLogout(); toast('تم تسجيل الخروج'); });
let slCodeV='';
const MAIL_CODE_ON=false;
if(!MAIL_CODE_ON) $('slSend').classList.add('hidden');
$('slSend').addEventListener('click',async()=>{
  if(!MAIL_CODE_ON) return;
  const code=$('slCode').value.replace(/\s/g,''); $('slErr').textContent='';
  if(!code) return $('slErr').textContent='اكتب رمز المشرف';
  const b=$('slSend'); b.disabled=true; b.textContent='جارِ الإرسال…';
  try{ const r=await run('supOtpStart',PIN,code);
    if(!r||!r.ok){ $('slErr').textContent='❌ رمز المشرف غير صحيح'; return; }
    slCodeV=code; $('slSentTo').textContent='✓ أرسلنا رمز التحقق إلى '+r.to+' (صالح 10 دقائق)';
    $('slStep1').classList.add('hidden'); $('slStep2').classList.remove('hidden'); $('slOtp').value=''; $('slOtp').focus();
  }catch(e){ $('slErr').textContent=String(e&&e.message||e).replace(/^Error:\s*/,'').slice(0,90)||'تعذّر الإرسال — تأكد من النت'; }
  finally{ b.disabled=false; b.textContent='إرسال رمز التحقق على إيميلي'; }
});
$('slOtp').addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); $('slVerify').click(); }});
$('slCode').addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); (MAIL_CODE_ON?$('slSend'):$('slHave')).click(); }});
$('slHave').addEventListener('click',()=>{
  const code=$('slCode').value.replace(/\s/g,''); $('slErr').textContent='';
  if(!code) return $('slErr').textContent='اكتب رمز المشرف أول';
  slCodeV=code; $('slSentTo').textContent='اكتب رمز التحقق اللي وصلك من المشرف (صالح 10 دقائق)';
  $('slStep1').classList.add('hidden'); $('slStep2').classList.remove('hidden'); $('slOtp').value=''; $('slOtp').focus();
});
$('slPassGo').addEventListener('click',()=>{
  const code=$('slCode').value.replace(/\s/g,''); $('slErr').textContent='';
  if(!code) return $('slErr').textContent='اكتب رمز المشرف أول';
  slCodeV=code; $('slStep1').classList.add('hidden'); $('slStep3').classList.remove('hidden'); $('slPass').value=''; $('slPass').focus();
});
$('slBack3').addEventListener('click',()=>{ $('slStep3').classList.add('hidden'); $('slStep1').classList.remove('hidden'); $('slErr').textContent=''; });
$('slPass').addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); $('slPassBtn').click(); }});
$('slPassBtn').addEventListener('click',async()=>{
  const pw=$('slPass').value; $('slErr').textContent='';
  if(!pw) return $('slErr').textContent='اكتب كلمة المرور';
  const b=$('slPassBtn'); b.disabled=true;
  try{ const r=await run('supPassLogin',PIN,slCodeV,pw);
    if(!r||!r.ok){ $('slErr').textContent='❌ الرمز أو كلمة المرور غلط'; return; }
    LS.set('supTok',{token:r.token,name:r.name,region:r.region,exp:r.exp}); $('slCode').value=''; $('slPass').value='';
    $('slStep3').classList.add('hidden'); $('slStep1').classList.remove('hidden');
    SUP={code:r.token,name:r.name,region:r.region}; SD=[]; try{ await window.__reboot(); }catch(e){} supEnter(); toast('أهلاً '+r.name+' ✓');
  }catch(e){ $('slErr').textContent=String(e&&e.message||e).replace(/^Error:\s*/,'').slice(0,90)||'تعذّر الدخول — تأكد من النت'; }
  finally{ b.disabled=false; }
});
$('apSave').addEventListener('click',async()=>{
  const a=$('apNew').value, b2=$('apNew2').value; $('apMsg').textContent='';
  if(a.length<8) return $('apMsg').textContent='لازم 8 خانات على الأقل';
  if(a!==b2) return $('apMsg').textContent='الكلمتين مو متطابقة';
  const bt=$('apSave'); bt.disabled=true;
  try{ await run('adminSetPass',PIN,SUP.code,a); $('apNew').value=''; $('apNew2').value=''; $('apMsg').textContent='✓ تم حفظ كلمة المرور'; toast('تم حفظ كلمة المرور ✓'); }
  catch(e){ $('apMsg').textContent=String(e&&e.message||e).replace(/^Error:\s*/,'').slice(0,80); }
  finally{ bt.disabled=false; }
});
$('slBack').addEventListener('click',()=>{ $('slStep2').classList.add('hidden'); $('slStep1').classList.remove('hidden'); $('slErr').textContent=''; });
$('slVerify').addEventListener('click',async()=>{
  const otp=$('slOtp').value.replace(/\s/g,''); $('slErr').textContent='';
  if(otp.length!==6) return $('slErr').textContent='اكتب الرمز المكوّن من 6 أرقام';
  const b=$('slVerify'); b.disabled=true;
  try{ const r=await run('supOtpVerify',PIN,slCodeV,otp);
    if(!r||!r.ok){ $('slErr').textContent= r&&r.reason==='expired' ? 'انتهت صلاحية الرمز — اضغط إعادة الإرسال' : '❌ رمز التحقق غلط'; return; }
    LS.set('supTok',{token:r.token,name:r.name,region:r.region,exp:r.exp}); $('slCode').value='';
    SUP={code:r.token,name:r.name,region:r.region}; SD=[]; try{ await window.__reboot(); }catch(e){} supEnter(); toast('أهلاً '+r.name+' ✓');
  }catch(e){ $('slErr').textContent='تعذّر التحقق — تأكد من النت'; }
  finally{ b.disabled=false; }
});

// ---------- promoters management ----------
let PR=[];
const errMsg=e=>String(e&&e.message||e).replace(/^Error:\s*/,'').slice(0,80);
let MKR=[];
async function loadMkReqs(){ if(!SUP) return; try{ MKR=await run('listMarketReqs',PIN,SUP.code)||[]; }catch(e){ MKR=[]; } renderMkReqs(); }
function renderMkReqs(){
  const n=MKR.length; $('prReqN').textContent=n; $('prReqN').classList.toggle('hidden',!n);
  const box=$('mkReqsBox'); if(!n){ box.innerHTML=''; return; }
  box.innerHTML=`<div style="border:2px solid var(--orange);border-radius:12px;padding:10px;margin:8px 0"><b>📥 طلبات الأسواق (${n})</b>`+MKR.map(r=>`<div class="ent" data-id="${esc(r.id)}" style="display:block">
    <div class="d"><b>${esc(r.name)}</b> <span class="hint">رقم ${esc(r.emp)} · ${esc(r.city)}${SUP&&SUP.region==='all'?' · '+esc(r.sup):''}</span></div>
    <div class="m">${r.type==='change'?'تغيير سوق: <s>'+esc(r.old)+'</s> ← <b>'+esc(r.market)+'</b>':'إضافة سوق: <b>'+esc(r.market)+'</b>'} · ${esc(r.date)}</div>
    <div class="m">أسواقه الحالية: ${(r.mk||[]).length?r.mk.map(esc).join('، '):'—'}</div>
    <div style="display:flex;gap:6px;margin-top:6px"><button class="btn mkOk" style="padding:6px 16px">✓ موافقة</button><button class="btn sec mkNo" style="padding:6px 16px">✗ رفض</button></div>
  </div>`).join('')+'</div>';
  box.querySelectorAll('.ent[data-id]').forEach(el=>{
    const r=MKR.find(x=>x.id===el.dataset.id);
    const go=async(ok,b)=>{ el.querySelectorAll('button').forEach(x=>x.disabled=true);
      try{ const res=await run('decideMarketReq',PIN,SUP.code,r.id,ok); MKR=MKR.filter(x=>x!==r);
        const p=PR.find(x=>x.emp===r.emp); if(p) p.mk=(res.mk||[]).join(' | ');
        toast(ok?'✓ تمت الموافقة — السوق ظهر عند '+r.name:'تم رفض الطلب'); renderMkReqs(); if(PR.length) renderProm(); }
      catch(e){ toast(errMsg(e)); el.querySelectorAll('button').forEach(x=>x.disabled=false); } };
    el.querySelector('.mkOk').addEventListener('click',e=>go(true,e.target));
    el.querySelector('.mkNo').addEventListener('click',e=>go(false,e.target));
  });
}
async function loadProm(){
  $('prCount').textContent='جارِ التحميل…';
  loadMkReqs();
  try{ PR=await run('listPromoters',PIN,SUP.code)||[]; renderProm(); }
  catch(e){ const m=errMsg(e); $('prCount').textContent='تعذّر التحميل: '+m; if(/انتهت جلسة/.test(m)) supLogout(); }
}
function fillPrFlt(){
  const set=(id,vals,all)=>{ const el=$(id), cur=el.value; const arr=[...new Set(vals.filter(Boolean))].sort((a,b)=>String(a).localeCompare(String(b),'ar'));
    if(el.dataset.n===arr.join('|')) return; el.dataset.n=arr.join('|'); el.innerHTML='<option value="">'+all+'</option>'+arr.map(v=>`<option value="${esc(v)}">${esc(v)}</option>`).join(''); el.value=arr.includes(cur)?cur:''; };
  set('prFSup',PR.map(p=>p.sup),'كل المشرفين'); set('prFCity',PR.map(p=>p.city),'كل المدن');
}
function renderProm(){
  const q=norm($('prSearch').value);
  fillPrFlt(); const fs=$('prFSup').value, fc=$('prFCity').value;
  const list=PR.filter(p=>(!q||norm([p.name,p.emp,p.city,p.sup].join(' ')).includes(q))&&(!fs||p.sup===fs)&&(!fc||p.city===fc)).sort((a,b)=>String(a.name).localeCompare(String(b.name),'ar'));
  $('prCount').textContent='('+list.length+')';
  const isAll=SUP&&SUP.region==='all', sups=supList();
  $('prBulk').classList.toggle('hidden',!isAll); PRV=list;
  $('prList').innerHTML=list.map(p=>{ const off=p.status==='موقوف'; return `<div class="ent" data-emp="${esc(p.emp)}" style="${off?'opacity:.6':''}">
    ${isAll?`<input type="checkbox" class="prChk" ${PRSEL.has(p.emp)?'checked':''} style="width:22px;height:22px;flex:none;margin-top:4px">`:''}
    <div style="flex:1;min-width:0">
      <div class="d"><b class="prName" translate="no">${esc(p.name)}</b> ${off?'<span class="badge s-exp">موقوف</span>':''} ${isAll?'<button class="btn ghost prRen" style="padding:2px 8px;font-size:12px">✎ تعديل الاسم</button>':''}</div>
      ${isAll?`<div class="prRenBox hidden" style="display:flex;gap:6px;margin-top:6px"><input class="prRenIn" value="${esc(p.name)}" maxlength="80" style="flex:1;min-width:0"><button class="btn prRenOk" style="padding:6px 12px">حفظ</button><button class="btn sec prRenNo" style="padding:6px 12px">إلغاء</button></div>`:''}
      <div class="m">رقم <b>${esc(p.emp)}</b> · ${esc(p.city)}${isAll?'':' '}</div>
      <div class="m">آخر تسجيل دخول: <b dir="ltr">${p.last?esc(p.last):'لم يدخل بعد'}</b></div>
      <div class="m">آخر استخدام: <b dir="ltr">${p.seen?esc(p.seen):'—'}</b></div>
      <div class="chips" style="margin-top:4px">${(()=>{ const pm=String(p.mk||'').split('|').map(x=>x.trim()).filter(Boolean); return pm.length? '<span class="hint">الأسواق:</span>'+pm.map(m=>`<span class="chip">${esc(m)} <button class="prMkX" data-m="${esc(m)}" style="border:0;background:none;color:var(--red);cursor:pointer;font-weight:900;padding:0 2px">×</button></span>`).join('') : '<span class="hint">الأسواق: لم يثبّت سوق بعد</span>'; })()}</div>
      ${isAll?`<select class="prSup" style="margin-top:6px;padding:6px;font-size:13px">${['',...sups].map(s=>`<option value="${esc(s)}" ${s===p.sup?'selected':''}>${s?esc(s):'— بدون مشرف —'}</option>`).join('')}</select>`:''}
      <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-top:6px">
        <span>الرمز: <b class="prCode" style="font-size:18px;letter-spacing:2px;direction:ltr;display:inline-block">••••</b></span>
        <button class="btn ghost prShow" style="padding:4px 10px">إظهار</button>
        <button class="btn sec prNew" style="padding:4px 10px">رمز جديد</button>
        <button class="btn ghost prSt" style="padding:4px 10px;color:${off?'var(--green, #2e7d32)':'var(--red)'}">${off?'تفعيل':'إيقاف'}</button>
        ${isAll?'<button class="del prDel">حذف المروج</button>':''}
      </div>
    </div></div>`; }).join('') || '<div class="empty">لا يوجد مروجين.</div>';
  $('prList').querySelectorAll('.ent').forEach(el=>{
    const p=PR.find(x=>x.emp===el.dataset.emp); const codeEl=el.querySelector('.prCode');
    el.querySelector('.prShow').addEventListener('click',e=>{ const b=e.target; const shown=b.textContent==='إخفاء'; codeEl.textContent=shown?'••••':p.code; b.textContent=shown?'إظهار':'إخفاء'; });
    const nb=el.querySelector('.prNew');
    nb.addEventListener('click',async()=>{
      if(!nb.classList.contains('arm')){ nb.classList.add('arm'); nb.textContent='تأكيد؟'; setTimeout(()=>{ if(!nb.disabled){nb.classList.remove('arm'); nb.textContent='رمز جديد';} },3000); return; }
      nb.disabled=true;
      try{ const c=await run('resetPromCode',PIN,SUP.code,p.emp); p.code=c; codeEl.textContent=c; el.querySelector('.prShow').textContent='إخفاء'; toast('الرمز الجديد: '+c); }
      catch(e){ toast(errMsg(e)); }
      finally{ nb.disabled=false; nb.classList.remove('arm'); nb.textContent='رمز جديد'; }
    });
    el.querySelector('.prSt').addEventListener('click',async e=>{
      const b=e.target; b.disabled=true;
      try{ p.status=await run('setPromStatus',PIN,SUP.code,p.emp,p.status==='موقوف'); renderProm(); toast(p.status==='موقوف'?'تم إيقاف '+p.name:'تم تفعيل '+p.name); }
      catch(err){ toast(errMsg(err)); b.disabled=false; }
    });
    const ck=el.querySelector('.prChk');
    if(ck) ck.addEventListener('change',()=>{ ck.checked?PRSEL.add(p.emp):PRSEL.delete(p.emp); prBulkUI(); });
    const rb=el.querySelector('.prRen');
    if(rb){ const box=el.querySelector('.prRenBox'), inp=el.querySelector('.prRenIn');
      rb.addEventListener('click',()=>{ box.classList.toggle('hidden'); if(!box.classList.contains('hidden')){ inp.value=p.name; inp.focus(); inp.select(); } });
      el.querySelector('.prRenNo').addEventListener('click',()=>box.classList.add('hidden'));
      inp.addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); el.querySelector('.prRenOk').click(); } });
      el.querySelector('.prRenOk').addEventListener('click',async e=>{
        const nm=inp.value.replace(/\s+/g,' ').trim(); if(!nm){ inp.focus(); return; }
        if(nm===p.name){ box.classList.add('hidden'); return; }
        const b=e.target; b.disabled=true;
        try{ p.name=await run('renamePromoter',PIN,SUP.code,p.emp,nm); renderProm(); toast('تم تعديل الاسم وإشعار المشرف ✓'); }
        catch(err){ toast(errMsg(err)); b.disabled=false; }
      });
    }
    el.querySelectorAll('.prMkX').forEach(x=>x.addEventListener('click',async()=>{
      if(!x.classList.contains('arm')){ x.classList.add('arm'); x.textContent='إزالة؟'; setTimeout(()=>{ if(!x.disabled){ x.classList.remove('arm'); x.textContent='×'; } },3000); return; }
      x.disabled=true;
      try{ const mk=await run('removePromMarket',PIN,SUP.code,p.emp,x.dataset.m); p.mk=(mk||[]).join(' | '); renderProm(); toast('تمت إزالة السوق من '+p.name); }
      catch(e){ toast(errMsg(e)); x.disabled=false; }
    }));
    const db=el.querySelector('.prDel');
    if(db) db.addEventListener('click',async()=>{
      if(!db.classList.contains('arm')){ db.classList.add('arm'); db.textContent='متأكد؟ اضغط مرة ثانية'; setTimeout(()=>{ if(!db.disabled){db.classList.remove('arm'); db.textContent='حذف المروج';} },4000); return; }
      db.disabled=true;
      try{ await run('deletePromoter',PIN,SUP.code,p.emp); PR=PR.filter(x=>x!==p); renderProm(); toast('تم حذف '+p.name); }
      catch(e){ toast(errMsg(e)); db.disabled=false; db.classList.remove('arm'); db.textContent='حذف المروج'; }
    });
    const ss=el.querySelector('.prSup');
    if(ss) ss.addEventListener('change',async()=>{
      ss.disabled=true;
      try{ p.sup=await run('setPromSup',PIN,SUP.code,p.emp,ss.value); toast('تم تغيير المشرف ✓'); }
      catch(e){ toast(errMsg(e)); ss.value=p.sup; }
      finally{ ss.disabled=false; }
    });
  });
  prBulkUI();
}
$('prSearch').addEventListener('input',()=>{ renderProm(); });
$('prFSup').addEventListener('change',renderProm); $('prFCity').addEventListener('change',renderProm);
let PRSEL=new Set(), PRV=[];
function prBulkUI(){
  const b=$('prDelSel'); const n=[...PRSEL].filter(e=>PR.some(p=>p.emp===e)).length;
  if(!b.classList.contains('arm')) b.textContent='حذف المحددين ('+n+')'; b.disabled=!n;
  $('prAll').checked=PRV.length>0 && PRV.every(p=>PRSEL.has(p.emp));
}
$('prAll').addEventListener('change',()=>{ PRV.forEach(p=>$('prAll').checked?PRSEL.add(p.emp):PRSEL.delete(p.emp)); renderProm(); });
$('prDelSel').addEventListener('click',async()=>{
  const b=$('prDelSel'); const emps=[...PRSEL].filter(e=>PR.some(p=>p.emp===e)); if(!emps.length) return;
  if(!b.classList.contains('arm')){ b.classList.add('arm'); b.textContent='متأكد؟ حذف '+emps.length+' — اضغط مرة ثانية'; setTimeout(()=>{ if(!b.disabled){ b.classList.remove('arm'); prBulkUI(); } },4000); return; }
  b.disabled=true; b.textContent='جارِ الحذف…';
  try{ const r=await run('deletePromoters',PIN,SUP.code,emps); const done=new Set((r&&r.deleted)||[]);
    PR=PR.filter(p=>!done.has(p.emp)); done.forEach(e=>PRSEL.delete(e)); toast('تم حذف '+done.size+' مروج'+(r&&r.missing&&r.missing.length?' — ما لقينا '+r.missing.length:''));
  }catch(e){ toast(errMsg(e)); }
  finally{ b.classList.remove('arm'); b.disabled=false; renderProm(); }
});
$('prReload').addEventListener('click',loadProm);
/* ===== نشاط المروجين اليوم ===== */
var ACT=null, ACT_S='in', ACT_R=null, ACTV=null, ACT_RK='most', ACT_RM='days'; const actWd=()=>{ const v=AV(); let n=0; if(!v||!v.from) return 1; for(let d=new Date(v.from+'T12:00:00'),e=new Date(v.date+'T12:00:00'); d<=e; d.setDate(d.getDate()+1)) if(d.getDay()!==5) n++; return Math.max(n,1); }; const AV=()=>(ACT_R&&ACTV)?ACTV:ACT;
async function loadAct(force){
  if(!SUP) return; loadWeekly(); if(ACT&&!force){ renderAct(); return; }
  $('actList').innerHTML='<div class="empty">جارِ التحميل…</div>';
  try{ ACT=await run('promActivity',PIN,SUP.code); ACTV=ACT_R?await run('promActivityR',PIN,SUP.code,ACT_R[0],ACT_R[1]):null; renderAct(); }
  catch(e){ $('actList').innerHTML='<div class="empty">تعذّر التحميل: '+esc(errMsg(e))+'</div>'; }
}
var ACT_MORE=false;
const SHOW_N=5;
function moreBtn(box,total,open,cb){ box.innerHTML= total>SHOW_N? `<button class="btn ghost moreB">${open?'عرض أقل ▲':'عرض الكل ('+total+') ▼'}</button>`:''; const b=box.querySelector('.moreB'); if(b) b.addEventListener('click',cb); }
function renderAct(){
  const P=AV().proms||[], isAll=SUP&&SUP.region==='all';
  const FRI=!!AV().date&&new Date(AV().date+'T12:00:00').getDay()===5&&(!AV().from||AV().from===AV().date); const inn=P.filter(p=>p.loggedToday||p.today>0), out=FRI?[]:P.filter(p=>!p.loggedToday&&!p.today), rec=P.filter(p=>p.today>0), tot=P.reduce((a,p)=>a+p.today,0);
  const K=ACT_R?'days':'week'; const top=P.slice().sort((a,b)=>b[K]-a[K]||b.today-a.today)[0];
  $('actDate').textContent=AV().date?'('+(ACT_R?AV().from+' ← '+AV().date:AV().date)+')':''; $('actTtl').textContent=ACT_R?'':'اليوم';
  const T=[['in','<span dir="ltr">'+inn.length+' / '+P.length+'</span>','دخل اليوم','#2F6FD0'],['out',out.length,'ما دخل','#D9443F'],['rec',rec.length,'فتح وسجّل','#1E9E6A'],['ent',tot,'إدخالات اليوم',''],['top',top&&top[K]?'<span translate="no">'+esc(top.name)+'</span>':'—',ACT_R?'الأكثر والأقل':'الأكثر تسجيلاً','#8A6400']];
  $('actTiles').innerHTML=T.map(([k,v,l,c])=>`<div class="tile ${k===ACT_S?'on':''}" data-k="${k}"><div class="n" style="${c?'color:'+c+';':''}${k==='top'?'font-size:14px;line-height:1.35':''}">${v}</div><div class="l">${l}</div></div>`).join('');
  $('actTiles').querySelectorAll('.tile').forEach(t=>t.addEventListener('click',()=>{ ACT_S=t.dataset.k; ACT_MORE=false; renderAct(); }));
  let L, title;
  if(ACT_S==='in'){ L=inn.slice().sort((a,b)=>b.today-a.today||String(b.login).localeCompare(String(a.login))); title='✅ دخلوا اليوم'; }
  else if(ACT_S==='out'){ L=out.slice().sort((a,b)=>String(a.sup+a.name).localeCompare(String(b.sup+b.name))); title='⏳ ما دخلوا اليوم'; }
  else if(ACT_S==='rec'||ACT_S==='ent'){ L=rec.slice().sort((a,b)=>b.today-a.today); title='📝 سجّلوا اليوم (حسب عدد الإدخالات)'; }
  else if(ACT_R){ const m=ACT_RM==='ent'?'today':'days', o=ACT_RM==='ent'?'days':'today', lst=ACT_RK==='least'; L=P.slice().sort((a,b)=>lst?(a[m]-b[m]||a[o]-b[o]||String(a.name).localeCompare(String(b.name))):(b[m]-a[m]||b[o]-a[o])).slice(0,20); if(!lst) L=L.filter(p=>p[m]>0); title=lst?'🔻 الأقل نشاطاً — في الفترة':'🏆 الأكثر نشاطاً — في الفترة'; }
  else { L=P.filter(p=>p[K]>0).sort((a,b)=>b[K]-a[K]).slice(0,20); title='🏆 الأكثر تسجيلاً — آخر 7 أيام'; }
  $('actHd').innerHTML=`<b>${title}</b> <span class="hint">(${L.length})</span>`;
  const rank=ACT_S==='top';
  const row=(p,i)=>`<div class="ent" style="display:block"><div class="d">${rank?(['🥇','🥈','🥉'][i]||(i+1)+'.')+' ':''}<b translate="no">${esc(p.name)}</b> <span class="hint">${esc(p.emp)} · ${esc(p.city)}${isAll&&p.sup?' · '+esc(p.sup):''}</span></div>
    <div class="m">${ACT_S==='out'?'آخر دخول: '+(p.login?esc(p.login):'ما دخل أبداً'):rank?(ACT_R?'أيام النشاط: <b>'+p.days+'</b> من '+actWd()+' · إدخالات: <b>'+p.today+'</b>'+(p.days?'':' · ما نشط'):'الأسبوع: <b>'+p.week+'</b> · الشهر: '+(p.month||0)+' · اليوم: '+p.today):(p.login&&p.loggedToday?'دخل '+esc(p.login)+' · ':'')+'إدخالات اليوم: <b>'+p.today+'</b>'+(p.lastEntry?' · آخر إدخال '+esc(p.lastEntry):'')}</div>
    ${!rank&&ACT_S!=='out'&&p.mkToday.length?`<div class="m">🏪 ${p.mkToday.map(esc).join('، ')}</div>`:''}
    ${ACT_S==='in'&&!p.today?'<div class="m" style="color:var(--orange,#d9620b);font-weight:800">دخل بدون إدخالات</div>':''}</div>`;
  let sw=document.getElementById('actSw'); if(!sw){ sw=document.createElement('div'); sw.id='actSw'; $('actHd').after(sw); }
  sw.style.cssText='display:flex;flex-wrap:wrap;gap:6px;margin:6px 0'; sw.classList.toggle('hidden',!(ACT_R&&ACT_S==='top'));
  if(ACT_R&&ACT_S==='top'){ const bt=(g,v,l,cur)=>`<button type="button" class="btn ghost" data-g="${g}" data-v="${v}" style="flex:1;padding:8px 6px;white-space:nowrap;font-size:13px;border:1px solid ${cur===v?'var(--accent)':'var(--bd1)'};border-radius:999px;${cur===v?'color:var(--accent);font-weight:800;background:rgba(47,111,214,.10)':''}">${l}</button>`; sw.innerHTML=bt('k','most','الأكثر',ACT_RK)+bt('k','least','الأقل',ACT_RK)+bt('m','days','أيام النشاط',ACT_RM)+bt('m','ent','الإدخالات',ACT_RM); sw.querySelectorAll('button').forEach(x=>x.onclick=()=>{ if(x.dataset.g==='k') ACT_RK=x.dataset.v; else ACT_RM=x.dataset.v; ACT_MORE=false; renderAct(); }); }
  const vis=ACT_MORE?L:L.slice(0,SHOW_N);
  $('actList').innerHTML=vis.length?vis.map(row).join(''):'<div class="empty">'+(ACT_S==='out'?(FRI?'🕌 اليوم الجمعة إجازة — لا يُتوقع دخول':'✓ الكل دخل اليوم'):'ما فيه أحد')+'</div>';
  moreBtn($('actMore'),L.length,ACT_MORE,()=>{ ACT_MORE=!ACT_MORE; renderAct(); });
  if(ACT_R){ [$('actTiles'),$('actHd'),$('actList')].forEach(el=>{ const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT); let n; while(n=w.nextNode()) if(n.nodeValue.indexOf('اليوم')>=0) n.nodeValue=n.nodeValue.replace(/اليوم/g,'في الفترة'); }); } actFillSup(); renderCert();
}
(function(){ const tdy=()=>new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Riyadh'}), F=$('actFrom'), T2=$('actTo'), B=$('actRngBtn');
  const apply=()=>{ const t=tdy(); let a=F.value||t, b=T2.value||t; if(b>t) b=t; if(a>b) a=b; const lim=new Date(b+'T12:00:00'); lim.setDate(lim.getDate()-92); const ls=lim.toLocaleDateString('en-CA'); if(a<ls) a=ls; F.value=a; T2.value=b; ACT_R=(a===t&&b===t)?null:[a,b]; B.classList.toggle('hidden',!ACT_R); ACT_MORE=false; loadAct(true); };
  F.addEventListener('change',apply); T2.addEventListener('change',apply); B.addEventListener('click',()=>{ ACT_R=null; F.value=T2.value=tdy(); B.classList.add('hidden'); ACT_MORE=false; loadAct(true); }); F.value=T2.value=tdy(); F.max=T2.max=tdy(); })();
$('actReload').addEventListener('click',()=>loadAct(true));
/* ===== نشاط المشرفين ===== */
var SA=null, SA_MORE=false, SA_FU=null, SA_SF=null;
async function loadSupAct(force){
  if(!SUP||SUP.region!=='all') return; if(SA&&!force){ renderSupAct(); return; }
  $('saList').innerHTML='<div class="empty">جارِ التحميل…</div>';
  try{ SA=await run('supActivity',PIN,SUP.code); try{ SA_FU=await run('followUp',PIN,SUP.code,'7'); if(SA_FU&&SA_FU.proms) SA_FU.proms=SA_FU.proms.filter(p=>p&&String(p.name||'').trim()); SA_SF=await run('supFollow',PIN,SUP.code,'7'); }catch(_){ SA_FU=null; SA_SF=null; } renderSupAct(); }catch(e){ $('saList').innerHTML='<div class="empty">تعذّر التحميل: '+esc(errMsg(e))+'</div>'; }
}
const SA_ACTS=[['دخول','دخل التطبيق'],['المتابعة','فتح المتابعة'],['النشاط','فتح النشاط'],['سبب','سجّل أسباب']];
function saLast7(){ const out=[]; const t=new Date(); for(let i=6;i>=0;i--){ const d=new Date(t); d.setDate(d.getDate()-i); out.push(d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')); } return out; }
const saLbl=sc=>sc>=70?['متابع ✓','#1E9E6A','s-ok']:sc>=40?['متوسط','#C8961E','s-60']:['غير متابع','#D9443F','s-exp'];
function saCalc(x){
  if(!SA_FU||!SA_SF) return null; const y=(SA_SF.sups||[]).find(q=>q.name===x.name); if(!y) return null;
  const L=[]; for(let d=new Date(SA_SF.from+'T12:00:00'), b=new Date(SA_SF.to+'T12:00:00'); d<=b; d.setDate(d.getDate()+1)) L.push(d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'));
  const m=k=>{ const st=new Set((y.days||{})[k]||[]); let ok=0; L.forEach(dt=>{ if(new Date(dt+'T12:00:00').getDay()===5||st.has(dt)) ok++; }); return ok/(L.length||1); };
  const P=SA_FU.proms.filter(p=>p.sup===x.name), K=SA_FU.markets.filter(q=>q.sup===x.name);
  const fl=P.length+K.length, dn=P.filter(p=>p.reason).length+K.filter(q=>q.reason).length;
  const r=[m('login'),m('follow'),m('activity'),m('reports'),fl?dn/fl:1];
  return {sc:Math.round(100*r.reduce((a,b)=>a+b,0)/r.length),need:P.length,noR:P.filter(p=>!p.reason).length,mk:K.length};
}
function renderSupAct(){
  (SA.sups||[]).forEach(x=>{ const c=saCalc(x); if(c){ x.score=c.sc; x.fx=c; } });
  const S=SA.sups||[]; $('saDate').textContent=SA.date?'('+SA.date+')':'';
  const inn=S.filter(x=>x.seenToday||(x.todayAct||{})['دخول']).length, good=S.filter(x=>x.score>=70).length, bad=S.filter(x=>x.score<40).length;
  const tile=(v,l,c)=>`<div class="tile" style="cursor:default"><div class="n" style="${c?'color:'+c:''}">${v}</div><div class="l">${l}</div></div>`;
  $('saTiles').innerHTML=tile('<span dir="ltr">'+inn+' / '+S.length+'</span>','دخل اليوم','#2F6FD0')+tile(good,'متابع فريقه','#1E9E6A')+tile(bad,'غير متابع','#D9443F');
  { const ab=document.getElementById('saAllPdf'); if(ab) ab.classList.toggle('hidden',!saAdm()); } 
  const days=saLast7();
  const L=SA_MORE?S:S.slice(0,SHOW_N);
  $('saList').innerHTML=L.length?L.map((x,ix)=>{ const pc=x.team?Math.round(x.teamRec*100/x.team):0, col=pc>=70?'#1E9E6A':pc>=40?'#F4B731':'#D9443F', [lb,lc,bc]=saLbl(x.score||0), T=x.todayAct||{}, dset=new Set(x.days7||[]);
    return `<div class="ent saCard" style="display:block;border-right:5px solid ${lc}"><div class="d"><b translate="no">${esc(x.name)}</b> ${x.region?'<span class="hint">'+esc(x.region)+'</span>':''} <span class="badge ${bc}" style="padding:0 8px">${lb} · <span dir="ltr">${x.score||0}%</span></span></div>
      <div class="saDays">${days.map((d,i)=>`<span class="${dset.has(d)?'on':''}" title="${d}">${['ح','ن','ث','ر','خ','ج','س'][new Date(d+'T12:00:00').getDay()]}</span>`).join('')}<em>${dset.size}/7 أيام دخول</em></div>
      <div class="saChk">${SA_ACTS.map(([k,l])=>`<span class="${T[k]?'y':'n'}">${T[k]?'✓':'✗'} ${l}${k==='دخول'&&x.first?' '+esc(x.first):''}${k==='سبب'&&T[k]?' ('+T[k]+')':''}</span>`).join('')}</div>
      <div class="sabar"><div style="width:${pc}%;background:${col}"></div></div>
      <div class="m">فريقه: دخل <b>${x.teamIn}</b> من ${x.team} · سجّل اليوم <b>${x.teamRec}</b> (${pc}%) · إدخالات اليوم ${x.entries} · الأسبوع ${x.week} · أسباب هالأسبوع ${x.reasons}</div>${x.fx?`<div class="m">يحتاجون متابعة <b>${x.fx.need}</b> · بدون سبب <b>${x.fx.noR}</b> · أسواق بدون إدخال <b>${x.fx.mk}</b></div>`:''}
      <div class="saBtns"><button class="btn sec saPdf" data-i="${S.indexOf(x)}">⬇ تقرير PDF</button><button class="btn saMail" data-i="${S.indexOf(x)}" style="background:#1E9E6A">✉ إرسال له</button></div></div>`; }).join(''):'<div class="empty">ما فيه مشرفين</div>';
  moreBtn($('saMore'),S.length,SA_MORE,()=>{ SA_MORE=!SA_MORE; renderSupAct(); });
  $('saList').querySelectorAll('.saPdf').forEach(b=>b.addEventListener('click',async()=>{ const x=S[+b.dataset.i]; b.disabled=true; const t=b.textContent; b.textContent='…';
    try{ const doc=await supPdfDoc(x); doc.save(supPdfName(x)); toast('تم تجهيز التقرير ✓'); }catch(e){ toast('تعذّر تجهيز الملف — تأكد من النت'); } finally{ b.disabled=false; b.textContent=t; } }));
  $('saList').querySelectorAll('.saMail').forEach(b=>b.addEventListener('click',async()=>{ const x=S[+b.dataset.i];
    b.dataset.t=b.dataset.t||b.textContent; b.disabled=true; b.textContent='جارِ تجهيز الملف…';
    try{ const doc=await wt(supPdfDoc(x)); const r=await shareFiles([[doc,supPdfName(x)]],'تقرير نشاطك في YCheck — '+x.name+' — '+(SA.date||'')); toast(shareMsg(r)); }catch(e){ toast(shareErr(e)); } finally{ b.disabled=false; b.classList.remove('arm'); b.textContent=b.dataset.t||'✉ إرسال له'; } }));
}
const wt=(p,ms)=>Promise.race([p,new Promise((_,rj)=>setTimeout(()=>rj(new Error('timeout')),ms||30000))]);
async function shareFiles(items,text){
  const files=items.map(([d,n])=>new File([d.output('blob')],n,{type:'application/pdf'}));
  if(navigator.canShare&&navigator.canShare({files})){ try{ await navigator.share({files,title:files[0].name,text}); return 'shared'; }catch(e){ if(e&&e.name==='AbortError') return 'cancel'; } }
  items.forEach(([d,n])=>d.save(n)); try{ window.open('https://wa.me/?text='+encodeURIComponent(text),'_blank'); }catch(_){}
  return 'saved';
}
const shareMsg=r=>r==='shared'?'✓ تم فتح المشاركة — اختر محادثة الواتساب':r==='cancel'?'أُلغيت المشاركة':'📥 نُزّل الملف — أرفقه في واتساب';
const shareErr=e=>e&&e.message==='timeout'?'تأخر تجهيز الملف — حاول مرة ثانية':errMsg(e);
const supPdfName=x=>'YCheck_نشاط_المشرف_'+String(x.name).replace(/\s+/g,'_')+'_'+(SA.date||'').replace(/\D+/g,'-')+'.pdf';
async function supPdfDoc(x){
  if(!ACT) await loadAct(true);
  const team=((ACT&&ACT.proms)||[]).filter(p=>String(p.sup).trim().toLowerCase()===String(x.name).trim().toLowerCase()).sort((a,b)=>b.today-a.today||b.week-a.week);
  const host=pdfHost(); const st=document.createElement('style'); st.textContent=PDF_CSS+`.ck{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:6px 0 12px}.ck div{border-radius:10px;padding:8px;text-align:center;font-weight:800;font-size:13px}.ck .y{background:#E7F5EE;color:#1C7A48}.ck .n{background:#FDECEB;color:#B8322E}
  .dy{display:flex;gap:6px;align-items:center;margin:2px 0 10px;font-size:12px;font-weight:700;color:#3D4A63}.dy span{width:28px;height:28px;border-radius:50%;background:#E3E6EC;display:flex;align-items:center;justify-content:center;font-weight:800}.dy span.on{background:#1E9E6A;color:#fff}
  .sc{display:flex;align-items:center;gap:14px;margin:8px 0 6px}.sc .big{font-size:42px;font-weight:900}.sc .lb{font-size:18px;font-weight:800;border-radius:30px;padding:4px 16px;color:#fff}`; host.appendChild(st);
  const pages=[]; let body; const [lb,lc]=saLbl(x.score||0), T=x.todayAct||{}, pc=x.team?Math.round(x.teamRec*100/x.team):0, days=saLast7(), dset=new Set(x.days7||[]);
  const newPage=()=>{ const pg=document.createElement('div'); pg.className='pg';
    pg.innerHTML=`<div class="ph"><div><p class="t">تقرير نشاط المشرف</p><div class="s">${esc(x.name)}${x.region?' · '+esc(x.region):''} · ${esc(SA.date||'')}</div></div><div class="lg"><img class="y" src="${LOGO_Y}"></div></div><div class="pb"></div><div class="pf"><b>يلا شيك ✓</b><span>YCheck · ${pages.length+1}</span></div>`;
    host.appendChild(pg); pages.push(pg); body=pg.querySelector('.pb'); };
  const put=(html)=>{ const d=document.createElement('div'); d.innerHTML=html; const el=d.firstElementChild; body.appendChild(el); if(body.scrollHeight>body.clientHeight+1){ el.remove(); newPage(); body.appendChild(el); } return el; };
  newPage();
  put(`<div class="sc"><span class="big" style="color:${lc}">${x.score||0}%</span><span class="lb" style="background:${lc}">${lb}</span><span style="font-size:13px;color:#3D4A63;font-weight:700">مؤشر متابعة الفريق اليوم</span></div>`);
  put(`<div class="ti"><div style="border-top-color:#2F6FD0"><b style="color:#2F6FD0">${x.first||x.seen||'—'}</b><span>${x.seenToday||T['دخول']?'دخل اليوم':'آخر دخول'}</span></div><div style="border-top-color:#1E9E6A"><b style="color:#1E9E6A">${dset.size}/7</b><span>أيام دخول هالأسبوع</span></div><div style="border-top-color:${pc>=70?'#1E9E6A':pc>=40?'#F4B731':'#D9443F'}"><b>${pc}%</b><span>فريقه سجّل اليوم</span></div><div style="border-top-color:#C8961E"><b style="color:#8A6400">${x.reasons}</b><span>أسباب سجّلها (7 أيام)</span></div></div>`);
  put(`<div class="dy">${days.map(d=>`<span class="${dset.has(d)?'on':''}">${['ح','ن','ث','ر','خ','ج','س'][new Date(d+'T12:00:00').getDay()]}</span>`).join('')}<em style="margin-right:8px">آخر 7 أيام</em></div>`);
  put(`<div class="ck">${SA_ACTS.map(([k,l])=>`<div class="${T[k]?'y':'n'}">${T[k]?'✓':'✗'} ${l}</div>`).join('')}</div>`);
  const cols='34px 1.8fr 90px 80px 80px 1.6fr', head=['#','المروج','الدخول','اليوم','الأسبوع','أسواق اليوم'];
  const hdr=t=>{ put(`<div class="sh" style="background:#192E5D">${t}</div>`); put(`<div class="rw hd" style="grid-template-columns:${cols}">${head.map(h=>`<div>${h}</div>`).join('')}</div>`); };
  hdr('فريق المشرف ('+team.length+') · دخل '+x.teamIn+' · سجّل '+x.teamRec);
  if(!team.length) put('<div class="rw" style="grid-template-columns:1fr;color:#878080">لا يوجد</div>');
  team.forEach((p,i)=>{ const before=pages.length; put(`<div class="rw" style="grid-template-columns:${cols}"><div class="c">${i+1}</div><div class="n">${esc(p.name)}</div><div class="c">${p.loggedToday?esc(p.login):'<span style="color:#D9443F">ما دخل</span>'}</div><div class="c"><span class="k" style="color:${p.today?'#1E9E6A':'#D9443F'}">${p.today}</span></div><div class="c">${p.week}</div><div class="c">${esc((p.mkToday||[]).join('، '))||'—'}</div></div>`);
    if(pages.length!==before){ const last=body.lastElementChild; last.remove(); hdr('فريق المشرف (تابع)'); body.appendChild(last); } });
  try{ return await pagesToPdf(pages,false); } finally{ host.remove(); }
}
$('saReload').addEventListener('click',()=>loadSupAct(true));
const saAdm=()=>!!(SUP&&SUP.region==='all'&&!(typeof VA==='function'&&VA()));
const saSorted=()=>[...(SA.sups||[])].sort((a,b)=>String(a.name).localeCompare(String(b.name),'ar'));
async function allSupPdfDoc(list){ list=list||saSorted();
  if(!ACT) await loadAct(true);
  const host=pdfHost(); const st=document.createElement('style'); st.textContent=PDF_CSS; host.appendChild(st);
  const pages=[]; let body;
  const newPage=()=>{ const pg=document.createElement('div'); pg.className='pg';
    pg.innerHTML=`<div class="ph"><div><p class="t">تقرير المشرفين</p><div class="s">${list.length} مشرفين · ${esc(SA.date||'')}</div></div><div class="lg"><img class="y" src="${LOGO_Y}"></div></div><div class="pb"></div><div class="pf"><b>يلا شيك ✓</b><span>YCheck · ${pages.length+1}</span></div>`;
    host.appendChild(pg); pages.push(pg); body=pg.querySelector('.pb'); };
  const put=(html)=>{ const d=document.createElement('div'); d.innerHTML=html; const el=d.firstElementChild; body.appendChild(el); if(body.scrollHeight>body.clientHeight+1){ el.remove(); newPage(); body.appendChild(el); } return el; };
  newPage();
  const cols='30px 1.7fr 56px 1fr 70px 56px 56px 56px', head=['#','المشرف','المتابعة','الحالة','فريقه سجّل','اليوم','الأسبوع','أسباب'];
  const hdr=t=>{ put(`<div class="sh" style="background:#192E5D">${t}</div>`); put(`<div class="rw hd" style="grid-template-columns:${cols}">${head.map(h=>`<div>${h}</div>`).join('')}</div>`); };
  if(list.length>1&&list.length===(SA.sups||[]).length){
    const star=c=>`<svg width="22" height="22" viewBox="0 0 24 24" style="vertical-align:middle"><path fill="${c}" d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.3 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z"/></svg>`;
    const cols3=['#D4A017','#9AA3AF','#B87333'], hts=[180,136,104];
    const podium=(title,sub,arr,val)=>{ const top=arr.slice(0,3), order=[1,0,2].filter(i=>top[i]);
      put(`<div class="sh" style="background:#192E5D">${title}</div>`);
      put(`<div style="text-align:center;color:#3D4A63;font-weight:700;font-size:13px;margin:4px 0 10px">${sub}</div>`);
      put(`<div style="display:flex;align-items:flex-end;justify-content:center;gap:14px;margin:6px 0 26px;direction:rtl">${order.map(i=>{ const x=top[i]; return `<div style="flex:1;max-width:220px;text-align:center"><div style="margin-bottom:6px">${i===0?star('#D4A017'):''}</div><div style="font-weight:900;font-size:${i===0?20:17}px;color:#192E5D;line-height:1.3;">${esc(x.name)}</div><div style="font-weight:900;font-size:${i===0?24:20}px;color:${cols3[i]};margin:4px 0 8px">${val(x)}</div><div style="height:${hts[i]}px;border-radius:14px 14px 0 0;background:${cols3[i]};color:#fff;font-weight:900;font-size:${i===0?54:42}px;display:flex;align-items:center;justify-content:center">${i+1}</div></div>`; }).join('')}</div>`); };
    put(`<div style="text-align:center;margin:2px 0 14px"><div style="font-size:26px;font-weight:900;color:#192E5D">أبطال المشرفين</div><div style="font-size:13px;color:#3D4A63;font-weight:700;margin-top:4px">شكراً لكل مشرف على جهده · ${esc(SA.date||'')}</div></div>`);
    podium('الأفضل متابعة','متابعة المشرف لفريقه (مؤشر المتابعة)',[...list].sort((a,b)=>(b.score||0)-(a.score||0)||(b.teamRec||0)-(a.teamRec||0)),x=>(x.score||0)+'%');
    podium('الأكثر تسجيلاً لفريقه','عدد إدخالات الفريق هذا الأسبوع',[...list].sort((a,b)=>(b.week||0)-(a.week||0)||(b.entries||0)-(a.entries||0)),x=>(x.week||0)+' إدخال');
    newPage();
  }
  hdr('المشرفون ('+list.length+')');
  list.forEach((x,i)=>{ const [lb,lc]=saLbl(x.score||0); const before=pages.length;
    put(`<div class="rw" style="grid-template-columns:${cols}"><div class="c">${i+1}</div><div class="n">${esc(x.name)}</div><div class="c"><span class="k" style="color:${lc}">${x.score||0}%</span></div><div class="c">${lb}</div><div class="c">${x.teamRec||0} / ${x.team||0}</div><div class="c">${x.entries||0}</div><div class="c">${x.week||0}</div><div class="c">${x.reasons||0}</div></div>`);
    if(pages.length!==before){ const last=body.lastElementChild; last.remove(); hdr('المشرفون (تابع)'); body.appendChild(last); } });
  try{ return await pagesToPdf(pages,false); } finally{ host.remove(); }
}
var SA_PICK=new Set(), SA_CITY='';
function saFiltered(){ const S=SA.sups||[]; if(typeof SA_F==='undefined'||SA_F==='all') return S.slice(); const FS={in:x=>x.seenToday||(x.todayAct||{})['دخول'],good:x=>x.score>=70,bad:x=>x.score<40}; return S.filter(FS[SA_F]||(()=>true)); }
function renderSaPick(){
  let el=document.getElementById('saPick'); if(!el) return;
  const S=saSorted(), cities=[...new Set(S.map(x=>x.region).filter(Boolean))].sort(), vis=S.filter(x=>!SA_CITY||x.region===SA_CITY);
  const n=S.filter(x=>SA_PICK.has(x.name)).length;
  el.innerHTML=`<div style="font-weight:800;margin-bottom:6px">⬇ تقرير المشرفين — اختر</div>
  <div class="toolbar" style="margin:0 0 6px;flex-wrap:wrap;gap:6px">${cities.length>1?`<select id="saPickCity" style="padding:6px"><option value="">كل المدن</option>${cities.map(c=>`<option value="${esc(c)}"${c===SA_CITY?' selected':''}>${esc(c)}</option>`).join('')}</select>`:''}<button type="button" class="btn ghost" id="saPickAll" style="padding:4px 10px">الكل</button><button type="button" class="btn ghost" id="saPickNone" style="padding:4px 10px">مسح</button>${(typeof SA_F!=='undefined'&&SA_F!=='all')?'<button type="button" class="btn ghost" id="saPickFl" style="padding:4px 10px">حسب الفلتر</button>':''}</div>
  <div style="max-height:260px;overflow:auto">${vis.map(x=>`<label class="ent" style="display:flex;align-items:center;gap:10px;cursor:pointer"><input type="checkbox" class="saPk" data-n="${esc(x.name)}" ${SA_PICK.has(x.name)?'checked':''} style="width:22px;height:22px;flex:none"><b translate="no">${esc(x.name)}</b><span class="hint" style="margin-inline-start:auto">${esc(x.region||'')}</span></label>`).join('')||'<div class="empty">لا أحد</div>'}</div>
  <div style="display:flex;gap:8px;margin-top:8px"><button type="button" class="btn" id="saPickGo" style="flex:1" ${n?'':'disabled'}>تجهيز ومشاركة (${n})</button><button type="button" class="btn ghost" id="saPickX">إغلاق</button></div>`;
  const q=id=>el.querySelector('#'+id);
  el.querySelectorAll('.saPk').forEach(c=>c.addEventListener('change',()=>{ c.checked?SA_PICK.add(c.dataset.n):SA_PICK.delete(c.dataset.n); renderSaPick(); }));
  const ci=q('saPickCity'); if(ci) ci.addEventListener('change',()=>{ SA_CITY=ci.value; renderSaPick(); });
  q('saPickAll').addEventListener('click',()=>{ vis.forEach(x=>SA_PICK.add(x.name)); renderSaPick(); });
  q('saPickNone').addEventListener('click',()=>{ SA_PICK.clear(); renderSaPick(); });
  const f=q('saPickFl'); if(f) f.addEventListener('click',()=>{ SA_PICK=new Set(saFiltered().map(x=>x.name)); renderSaPick(); });
  q('saPickX').addEventListener('click',()=>{ el.classList.add('hidden'); });
  const go=q('saPickGo'); go.addEventListener('click',async()=>{ const list=saSorted().filter(x=>SA_PICK.has(x.name)); if(!list.length) return toast('اختر مشرف واحد على الأقل');
    go.disabled=true; go.textContent='جارِ تجهيز الملف…';
    try{ const doc=await wt(allSupPdfDoc(list),45000); const nm=list.length===1?String(list[0].name).replace(/\s+/g,'_'):'كل_المشرفين'; const r=await shareFiles([[doc,'YCheck_تقرير_'+nm+'_'+(SA.date||'').replace(/\D+/g,'-')+'.pdf']],'تقرير المشرفين ('+list.length+') — YCheck — '+(SA.date||'')); toast(shareMsg(r)); }
    catch(e){ toast(shareErr(e)); } finally{ renderSaPick(); } });
}
{ const b=$('saAllPdf'); if(b) b.addEventListener('click',()=>{ let el=document.getElementById('saPick'); if(!el){ el=document.createElement('div'); el.id='saPick'; el.className='card'; el.style.cssText='margin:8px 0;padding:10px;border:1px solid var(--line)'; $('saTiles').before(el); }
  if(!el.classList.contains('hidden')&&el.dataset.open==='1'){ el.classList.add('hidden'); el.dataset.open='0'; return; }
  el.classList.remove('hidden'); el.dataset.open='1'; SA_PICK=new Set(saFiltered().map(x=>x.name)); SA_CITY=''; renderSaPick(); }); }



/* ===== ملفات PDF: تقرير النشاط وشهادات التميّز ===== */
const LOGO_Y="data:image\/png;base64,iVBORw0KGgoAAAANSUhEUgAAALQAAAC0CAYAAAA9zQYyAABCjklEQVR42u2dd2Ac5dHGf++WK9KpS+6yjbuNG2CMbaoLbkCoNiV0QiAJLYQvoQSMk1BCKKGFEkqCSSimd9OLMSYYDG4YF9ybejnp2u6+3x+7ezo1S7IlI8n3wvmk05Xd22dnn5l5ZkawD5aUUgEUIYRR5\/EsYBgwEhgN9Af6ABlAANABjeRqT8sAYkAQKAc2AeuBb4FlwCohRGmd46wBlhDCauuNE20MZBWQ7o5IKQVwCDAJOMYBcs8kRjrV2uYA+2PgQ+BrIYRMMGxCCGF2KEA7QLYSdmQEcDrwM2BEAy+xAOlsj9gXJ1ty7f1hTrh3j53SwPOWA68CzwkhViQYNqUtgC3agFqQYJFnAr8GptWhDkbCF5AEbucDumug6h7zd4CHhBBvNYSXdgNo54xTXY4spfwZ8Hvg8Do7pDRyFidX512Wc0sE90Lgb0KI1xI4tule0X9SQEsplQSLPAb4EzCjDpVIWuLkci13IjV5C5gjhFhSF0s\/CaCllJoQwpBS+oEbgWucyIS7UUlrnFyNWW0XHzHgb8BfhBAhF1P7FNCJpN6xyo8ABzt\/NgE1ecySqxkrESvfAJcIIZbUDSq0ZCl7CGbhgPmXwGcOmA3nspIEc3I1d6kOZgwHQ59JKS92oh\/CwVrbWeg6fPle4IqkVU6uNrDW9wkhrtwTXi1aCmYppQ94BjjJObPUpMOXXK3oOJpORORl4CwhRLgloBYtBHMa8Ap2pi\/mOIDJlVytvVxsfQicJISobC6oRXM5M+B1wizHJMGcXPsQ1B8BM4GoI6OQe+wUutEM51LwXBLMybUPl+5gbSLwvGOdlaYcxaaiHKrjcT4InJAEc3L9RKA+QUr5oINFdY8oh5RSdUJzlwIPOQ5gUsqZXPxEklUNuFQI8YiLzWYDOgHMBwOLEzQYyWhGcv2UaXMTGCeEWNqYkyh2w5s14CtsuWcyzpxctIN0uYItRz3Usdr1sokNcWhXp3qTA2YjCebkagdLcbA4ArjRwaiyWwudQDVGAkuSVCO52in1sIBDhBDL6\/LpxqIcdyVEM5JgTq72skRC9OPu3YbtEqzzDGBKkjcnF+1X0GQCU6SUMxzMqvUoh1MOI4EvgMOSgE4u2r+Q6UtgQmIZl5JgnS3gWAfMVhLMydXOrbTlYHWKozNSEymHG\/q4OqGKN7mSq707iBL4bSKGRYKSbgh2jC8pB02ujiY3PVAIsUZKqSRWYZ+DnUwxk99TcnUgLq1h93yxcyhuCwJgJTAoISOTXMlFB8kergJGAabipA5HO2CWSTAnFx0reyhx+iMKIaQL3qkJJjy5kquj0Q6wq6ji1ngiyaxgctGhs4dTcCoAMqlpoJikG8nVEWkHwMFSymzNAXOXhA6SyUU7aOspZUIyQCYcHOdfASJ5uNwvRAK5wDDN6dEskqnunzA7ICUufBUEQggQiXBtHLiWtLCkDfD4a\/fPr1EBRmrA8CSsfgoQW3abKaE4IKwBYtQyKI9UUxIOEjENYpaBYZl4VA1d0UjVvWT7AqTpfhShoIhaEmAsKRFCoOw\/4HYvZsM1oF\/SIdxX37oNNhvEStzC\/lC6g6WFG\/iuaBPrynays7qc0kiQYCyCYZlYDvgVbJB6VZ00j59sX4C+aXkMz8lnZG5vRuX2oUtKBqoDZCklFhJFKJ394Lq7119IKb8HhiQ59L4BsgviL3au5Z1N37Jw+2rWl+2iIhoCQFNU56bYwEfg\/B\/n1hYS07IwpEXMNDGlia5odElJZ2hWT47uNYxpvUcxOKtHfBtMaXVmYLvYXS2klDuBrklAt1F5hbTiQC4MVTB\/7WJeXP8lK4q3EDFieDUdn6qjKkojTp5EOhfUGgYhGuDSkphlEDZixCyTDE8K47sPZPbA8Rx3wMH4VD0ObHd7OiGgdwkpZRWQkoRf6y7LsYgukJ9Y9RHzVn\/GlspifKpOiu5BEQLpOHRSgmGZRCyDmGlgSrs3uHDwqyCwkNj\/SwQCTVHwqDq6Y9FBIKVECDAsi2AsgiUtDszJ5xcHTuSsQUfgUTWbY9sa4s72tVcJKWUs2W+jdZdrBQ3L5LGVH\/LgsgVsriwmTffh1TQ7KuFQkbARI2RGURBk+VLpHcjlgIwu9EnLo1tqBumeFLwOaCOmQdiIUhiqYHtVKZsri1hfvoud1WUEo2GEEKRoXrxq7cNZbUQIGzFG5\/XlmoNP4PgDDu6s1toQUsqk9rn1hiY5fFfw5c513Lj4Wb7cuZ6A7sWnebCkhUBgSJPKaBhNUeif0Y0jewzhyJ5DGJnTh\/y0nBaBrCoW5seKAr7atZ7FO9eyeMdatgSLUIVKwONDQSAdxzAYCxMzDU7qP5a542aRH8jpbNxaJgHdylZZAnd+8xr3LH2LmGWQ7kmxQYMgZplURkNk+VKZ2nsUswaOY0L3QaRo3gZjy7V5cw1blDQedy4KV\/LhlhU8t2YRn+\/4gahpkO5NcciLTVVKI1V0S8nk9sPP4sR+Y+wYuOwcFCQJ6FYEc3G4kss+foI3NnxDji\/N5shOiLQsUk22L8DpA8dz\/rBjGJTZvdbrcRizEC3L\/0nHaXQ\/J9G6L965lsdWfsjrG77GkhbpHj+mZaEqCmHDIGRE+O1Bx3Pj2FPijmVHj10nAd1KYP6hdDvnvvsga8p2kOMLELNMNEWhOhbFsExmDxrP1QcdT\/+MrnErLKHJy71lWfHsrqIozQ4RKkLEoyYLt6\/m9q9f5bNt35PhSUFVVJuGICgMVXDqgMP4xzEXkaJ7Ozyok4BuBTAvLdzIWQvuoyhUSbrHj2GZaEKhJBKkX0ZXbhl\/BtP7jI6\/RrBvsniWEylRhMCSkgeXLeCub16n2oiS5vFhWBa6olIYquDInkOZN\/UysrypHRrUSXXdXoJ5edFmTn\/775SGg6TrPkzLQhGC4kiQk\/uPZcGJNzC9z2hMacWTK80Bi+WQ6Gde\/oSJJ13Lawu+TLDYzTy4zmeZ0kIIweWjpvPGz65leE4+xeEgmqIQs0zy\/Oks3L6aM9+5l7JIdfwESFpo9pcYs23B1pbt4KQ37qQ4XEmK5sVCIqUkGAtz49hTuGr0cbXAb9lkF0URTURLbKcvZpiMnf5bvv12LUdMGMlnr\/01\/rfmnBC2xqnmyYZloSl2tOPKT\/7F\/HWLyfOnxS11cbiSI3oMZf6Mq\/CoeodU9CUt9B6AWQgoi1Rx\/nv\/oCBUTqpug9myLKKmwT+OuYirRh9XyypL5yRQFDv50azPsix0TSM9Kw1VFQ1HPRoJHyqK7WAmfpSmKJjSIqD7eHzKpVw+ajpFoUpUYVvqHF8an2xbxZWf\/jtupWWSctDJG0HYh\/jyT55kZclWOyxn2ZY5bMZ4eNIvOH3QBAzLjNML6YTEtu8sZs36bQ7QZLNj26Zp0dzrqHSUdqvWbKGgqCyehSQ+kkGJK\/JuGX8GVx90PEXhGlB38afz3x8WcvfSN52ripUEdGdOZ6tC4d5v3+aV9V+R60vDsEyEsBMcDx5zESf2O9R2ChW1Fhdet2E7k067gbEzf8e7Hy9FCIHZDD7sUobmxIhNy+bKL765iLHTf8u0M25i247imqRPwnsKYVOhOYedxq9HTKU4XImmqMQsk1x\/Grd+9TKfbFuFKpR4WDEJ6E4I5iUFP3L7klfI8afFQ3PF4SB\/HHsqswaOqwXmGosJJWVBduwqRVMUbrjtKapDEQRNW+pINFbrfreWGUFZeZCb\/vo0fp+HLdsKqaisdqy0rKO3FHGH0U6wHEqJ4ygC6IrKNQvnURapsrezg5CPJKCbrR4XREyDaz\/\/b1zcoykKJeEqzhp0OFeNnolhWahK7aIfVVWwLMmYUQOZNvEgLGnx\/bot\/ONfb6IoIm7Ba1tl27J7PDqHjx1GqDrMUeOH7zbKYTm8+a6HX2HztkJihslJM8YzdFA+lmU1GMMWzn8SyQPHXMiQrB5UxSIApOpefijdwW1LXulQUY9klKMFIbqHl7\/H7z9\/mjx\/BpZlEbZi9EjJ4oNTbiTDk+IkSkSDzp2iKKz8YTOTT7seoQi8us5HL93GAb27Nhj3jUc6Ygar123lwMG9URSlwShH4vsfO\/uPSAmapvLZq7fTN78rliV3G1lx9++bgg0c\/\/pf0RXVVuMhCJlR3vzZtRzSpV+HEDMlLXRzIgbCzqjd993bjhNogbDlnncccTaZ3lSnMqRh0CiKgmlaHDi4Nxf9fCrlFdUUFJfzz6cXNGp13bfSdY0RQ\/vGLWxDH+GapAeffIOKymrKKoJcftHx9M3vimlaTYYJbWWgxcFdDuCq0TMpi1TZ+mxh609uX\/Jq3KInKUeH7zVlc9NHV3zAtmAJXlVDEbbA5\/SBE5icP7xZlsulF9f86hQOGTkABcGIYX2bdPikbH4y5aDh\/TAMk6PHD+eyC45v0jLXArVi04rLR01nRE5vqmIRJJIMTwofbl3Bh1tXxjl3knJ04NIpgaAoVMlRL86hIhJCV1VMaaEJlY9OvYneablICc3J\/rkhtYrKanbsKmHwgF6tvs3fr91Cn15dSPF745\/XUmr15oZvOOfdB8j0pgJQEa1mYq8DmT\/z6nafFk9a6N0eYPtcf27tIts6a7Z1roiEOH\/YMfRJy4tn\/wzDbDJi4caf09NSGDygF61tS6SEoQPzHTA3HeqzpMQwzLhj6mYzZ\/Y9iCN6DKEyFgIkaR4\/n21fzTcFG9q9lU4CugluGbNMXlj3pSPQh5hpkuMLcOGwiU4hm5390zTVji2b1m4DXC6o7dR061o6Nzrihgqb1nrY251ISyT2dl08fDKGVSNuChsx\/rtmYZJDt6ZzZprWXt1aYhFtVRws2bWelcVbSNE8CKAyFmZ639H0CmRjWiaKEKz8YRMP\/\/ttCorKUFVbDrq7pIlwUuBtckCV2qJ\/KWUti2pKC9Oyv4u1P27n0afeZu2P2+PPtYsUJNN6j2J4Tj7VRgQp7TDeu5uWURapjj8nCeg9dcwca6aqyl7dRAviqe7T3ty4lKhpxMX6uqJy9uAj41rmispqTr\/kDi6\/4WGOPvk6Hvr3W8RiBqqi8FO7J27DmUSHVRUKqqIQM03uePBFLrn0Ds674h4ikZhTZGu\/zqNqnNx\/LCEjihDgVXW2Bov5bPv38fduj0vrEGEzxXakFn65ilAkSsuu1PYlPpDq48jDDkzgl018MYpd5Lpw+2p8mo6UEDaiDMrqziFd+sUDWKqqkBbw49E1ysqD\/P5PT\/Lsy58y55qzmHTEyBY7Zq1ddb69qpQHly3gq13rMaXFmC79uPjAyQzI7MY9f\/oFa37clhDak\/F0C8DxBxzM35e+GVfpWUje37ycEw44JBnl2FPLrCiC5as3cfav\/8a6DTvtNC4tGGvkNGkB22H69\/1XM3RgfvxE2Z089PvSbUx75RYUoaAJO8V96Ygp3DbhrFpC\/c3bCpl75395+e3F8Ut+LGbw9jNzGX\/IkEYzdW2dCFpZvIXT37mXTRWFdt2igJARJccXYN7UyziixxDWbdyBrqn06dWl1snnUorjX\/sr\/9u1nnSPj+pYlAMyuvDRKXPwqlq7bOSitPcGT5Zl8Yc\/P8ma9dvJy0knKzNAdmaA7Kxm3jIDZGUGyM1OZ9mqDfzx9nnUaSXX6ErT\/YAgasbsLkWWyYw+B9VyqqSE3j3zePyeK3nx8es4aHg\/wpEo0ahBNBKrRV\/2Fc1QhcKWYDE\/X3A\/BdXldEvJJEX3kKJ56OrPIBgLc\/Vn86iMhhjQtzt9enWpFw83LTtkeXiPIURNm454VI3NlUX8WL6rnuApSTmamaErKq1kzfptZGUGiDUjNLY7a5+dlcby7zdSXFpJTlZao3TA1S70CmRzw5iTuP3rVzEsi8tGTuPwHoPjzpMbWXDlmBMPH8kxE0Yw\/7WFZKSncvSEEUhp05J9WXhQFqnmnAUPsLWqmAxPKlHLiD8nKu1K9HVlO1i0Yw3H9h6JaVnoqtpgpnJs1\/7oihbf5\/JoiOXFmxma3bNWk98koJvJfdMDKeRkpVFcWklGegqmaTX5Fbpfs5WQZZNSoqgKJaWVrNuwnZyswbvlt7YTCJeMOJYT+x9KxIzRJy2v0aiF6shBVUVh9olH1gPGPukJAkRNg4vef4jvijaR7QtgWGaD35AlJVuDJfbJ28BGujx6SFYPMr2pRMwYHlVDSovVpdtrrjwiaaFbFFP1eDSuvWIW519xDwWFZXYct5kdsL0ePZ4xcz38UDjKyh82c9jBg22L1sT7WFLSLSWzVqav8fSxUitVva8ss3RS9KpQuOLTJ3l\/y3Ly\/OnELLPRPVOEoFcgu9GTzt3PrimZdE\/NZG3ZDjyqhioUNpQXOCd9MsrRwpiqHfo6ecZ4ej6fw0tvLSISiTVZ8eECb92GHXyxZDVer+483044LFu1sdliG8X5rMaUdA2diPsKyInCfk1RuGnx8\/xn9UK6pGQ0CmZVKASjYfpndrPpkxN+bOxk1hWV7qlZrCrZ6khmVXZVl8WLcJOAbrGltvns2IMGMfagQS167Zff\/MDU02\/E5\/PEea6ua3y\/dkv8hGnuNrRX9YJbUPDgsgXc++1b5PnTG6EZ9n6Y0kQIwV1HnkNA9+1Wm+Fy5K7+jHgplioUSiNVRMwYXlWP612SUY6WbKQQWJaFYZqYpoXRREYwFrOf16t7LjlZ6RiGEa+t83p0NmzeRXFJZYOVHB1p2fFhlflrF3PjF8+R7Qs0WgPoBnYqo2EeOOYCjuox1Olr1zQYs3yp8dZkihBUG1HCRiyZKdxb+qGpKqqqoDWREdR1+3ndu2bTu2cu0agRpym6plJUUsG6jdvbdcareWBW+HjrKq745EkCHn98mntjVKM4HOTP40\/ntAHj4kW8zcmWBnRf3F4rQhAxY0TMWO1hEPsToKV0BuO0wW13vFJRBEMG5hOJGXEnR1EUwo5jaIuErH22Ta2ZONEUheXFm7no\/YdQFDvK0thna053pKtGz+Q3I6fFLXtLrpCNVb\/vdxzaDWW1ZXynoUyce3BHDO2DtGp4nnSuv8u\/34gQAl3T2jTL2VbFulsqizl7wQNUGRFSNG+jkk631ddZg4\/gT+Nm21nEFmYtQ0a0VvRIV1R0RWuXk3m0to6NqopCzDApLqloE01D17zMeDQk8f1dAA8f0hePR4tzSyktvB6d5d9vZFdhWas7NUJAl9zMeEOZ1txn24FTKItUcfa797MtWEKG1+\/IPBu2zMXhIJPzR3Df0RckNHFs\/r64gHZfZUmJV9XwqNr+ZaHdL2\/+awu57f75lFdUtcnn9OyWw603nMcRY4fVsoru\/cB+PcjODFAdisQrsP0+D6vWbGHC8dfUSsS01urXpxt3zrmQUQf2azVLHU+cWAYXvv8wy4o27yZxYourKiLVjMztzRNTLk0YRdHybSmNVNVoPKTEq+p4XAu9P2QKXZqx+OvVXHT1vWiaisejO70jWjek982KHzn3srv49NW\/0rNbbtwqugegW14W+T3zWP79RlI0by2eWVUdbpMw4+f\/W8W5l9\/Nxy\/dTmZG6l5baomMJ04u\/+gJPmgicaIKhapYhB6BLOZNvYxMbyqmlPFxby3lztuCJfF+HYY0yfWl2VnDdhayazOn0AXNK28vxjQt0gMpqIpwohStd1MUQW52OjsLyvjg0+\/sbkAJl19XFjlkQH480lG7Z8befL6Cqqp4dB2Pp+amaxpd87JYv3Enn3\/1vR1Ht+ReGggbzDcufo5nflhE7m7ArAhB1DRI0bzMm3oZvdNyHfWd2IOxUnYvkoJQOZpQ49EVN8PYHiNEbRrl8Hr1hFKjtjiXnUELUuL16o0kBmDksD52myxEgyfenkx4dHl7aXmQouIKiksrKSqpoKSsMt7lqKFt2rPEicIDyxZw77dvk+tP223ixJISQ1o8PuVSRuba+70nvTTc72ZrsJhd1eXojlzUkhZ90vP2uYrwJ6Ucbkr09BOP5NF571BYXI7fyda17uVdoaikgmGD8jn26IPiTmh9x7APXl1vMOkQicYSVDayeUOlhSASjRFI9XPCtLGMPXgQ3bpkUVpexfKVG3jj3a84eGR\/Dh8zdLe66+ZmAZ9f+wU3ffEcOc1InFREQzw86WIm9jqwXluyltIcECwv3kxZpIosb8BR3KmMyOm9T4VXPz2gnR4Pwwb15oXHruPW++azq7DUttSy9bTSUkoGHtCTub8\/i5ystHpp3BrHsCfZWa5jqMZPLIGtZVYVpdmOoRCCaCxG3\/yuzLnmTA4a3r\/ec6759U68uk5KineP+bMbK\/5o60qu+ORfpDUjcVIYruTW8Wcwe+D4vQJzopJuya718VKumGmQ5UtheE5+u208o7VlulpKyeFjh\/Hm03OIRo02cYg9ulZLP92QYizuGK7aSEqKGi\/xD0ei3H\/rpRw6eiCWaaE0Q1QknBizSyfKw9W8tXEp68t30cWfztQ+I+nXu1uz1HlNJU6WFdmJE01RdttfTlNUCqvLuXL0TC4bNb3FiZPdl6D9gE\/zIJFELIMBmd3o6XDo9tifQ2tzYZHT4tXjabsERqI1rgcO00JVFYYM6MWS79aRKuw0rqoohEJR1qzfxuGHDsXSWt5A5bNtq7nqs3+xrmxXfJDm7d+kcf2Yk\/nF8El2e7AW2jE3cbK5soiz372faiParMTJGYMP58\/jT9+jxElj9YjLijazunQ7ftWueI8YMSZ0HxRvsavuj2o7N4NnWU6aufWrtJz3d0YIK7VnmLiO4YihfZEJjqF0pKTfrvzR1jCbFkJt2qrZoSrYEizmwg8eoixSRZ4\/Lc45o6bB1QufosqIcOXoGRjSQmvmgXcTJ6WRKs5Z8AA7gqWkNyNxMil\/OPcffWGLEyeNb4etdf5o6wrCZpRU3aZOHlVjWp9RtOel7cvKbWUvL4MtTeok8rwRQ\/rg8egJGUO7EeL3a7bENczNMdCmJdEUhXmrP2NXVRldUzOJmkYtkX+uL405i59HcQb1uEKipp0wu+LkwvceYllx8xInI3J788SUX+Hdi8RJY0tXdcJGzJaMRqvID2Qzpkv\/dquF3ieAdnlkYVE5ryxYTFl5EKXVG5U4rQpSfBx37KH07plXk2BxHcP+PcnKDBAKRVFV+\/lej87GLQUUl1SQk53eLM7rnigrijfjUfV6DWWklFjYkssbv3gOIQSXOYIgVWl4JqFMKG697OMn+HDrimYlTrqnZvG0M4qtNSmAqthVQWcNOpw3N3zNkoIfCeg+rj\/0ZPyap133t9P2RYOYtT9u55QLb2HNj9tqRRlaOyJtWRZ3PPgi8x+7ljGjBtYSLXXLy6R3zzyWfb+RVM2LZSVKSXeQk53ugErU4+DuDG+kXerk0bR4pqxRayvtYfR\/XPQsAhJUbkqjFSd\/\/OI5nlm7iC5NJU4sA7\/mYd7U39A7NZdILIaqKBjSbDlfcxzkxCobuwk65PrTeP2EP\/B1wY\/kp+XSK5DtzA0X+yflcHf+tvvns2b9Nnp2z8EwrLaRADjV1QVFZcy96xle+\/eN8Q9JdAy\/\/m4dIsUXn8waDkdZ4dQYNnSiNVROJaVkYq\/hvLjuS1RFYJq7B\/UNi56FRkDthtfu\/+4d7vvubbo0J3FimTx17G8YldcXAK+it0UHCSQ2bx7ffVCHGZ3cpoB2ve31G3eQlpZCJGYgLdmmUtW0gJ\/NWwuJRGP4vB6nHrDGMbSsRJ5pO4bLV21oMK4qpeSJZ95jZ0EpXo9OOBKjd69czp01mVkDxvHcmkUs3rmGHF9agxa1Fqi\/eBYJXDZyGqa0iEUNVE1FV1WeW7uIOYufJ8cXaNQBTEyc\/GPiL5iUP5xQJMojT71NOByNZy5bGoUyTYvUFB+XnjcjHgKta6mtfTj9tl0D2rWMQwfms+ir7+nVIxezLSy0rLGmO8sqmXDoULweT1zplpgx9HjUeDzXchzDVWvq1xi62\/7lN2v45+OvE8hOxzBs0PbN78pR44bz2KRLOHPBvaws2UqmN7VByxoHtdemHyC5bOR0DE2gqyofJiZO5O6jRUWhSv4y7nTOGDQBieSqPz7Ko\/PeIcXvbbmuwhlbESyp4LxzZ6BraoJ2vfaJ1N7HUOyzVmDucJ1NWws57aJbWb56k5OVaysOLemb34Xn\/\/kHRg47IM6hXWdv+84SDj\/h\/wiFo84gS4FhmGSkp7Lojb+Rm+AYuoBe+L9VnHjen0lL9QMQDkfJzAjw6lM3Mrh\/T7YHSznjnXtZWbKlUVDHB\/QIKA1XcfO4WVw1eiZLCzdyypt3EjNNdFVtInFSweWjpnPLhDMAuPGvT\/O3f7xEty6Zdix+DzWwpmnx0Uu3Mahfj33esqxD9rZzAVJWUcXr735JaVlVi6apNj+BYzdkPG7KoXTNy2wwYmFZkomnXudkDG3HUBGC6nCEt\/47l3EHD044CWytQigc4fATfs\/mbYV4PTqKEFSFwnTvks0LT1zP0AG92BEs5YwF97KiuGlQA1TGQlwxagbvbl7GmrIdpOm+JhInlcwaOI5HJ16Moig8+OQb\/N\/cJ8jJTsc096z5uKoqlJZXccrM8Tx1\/9WdAsz7JGznFqdmpqdyzmmT9nkcun7GMJ+vEzKGiqIQjsRYuXqTDWin+YwQ9mv8Pi\/HTBjBI0+9TYrPi2GaBFL8bN9VwqkX3MJLT97AkAG9eG76VZzxzr0sL968W\/ohgHSPn3u\/fQu\/5iWgN54FdBMnE3sN476jzkdRFOa\/vpBr\/\/JvsjPT9kqWKiVoqsIl50xvt8o52muRrAtqwzQxDNO+393N2POba3UbS1yMGNanjmNor+Xfb2xUcDNz8hg0rSbcaJgmaQE\/OwtKOeWCW\/h+7Ra6pWby7PQrGZHTm7JIVaNaCjfmnOlNbYJmOImTnHwem3QpKbqXjxYt59d\/+AeBVN9eNUtUFIXKYDVHjB3GhEOH2uFKVUkCuqWg1lQVTVPt+0ZuqmK3ItA0dY9urqaj3uRUkZgxrKkxtKSFpxHH0H2v8WOG0De\/K+FINP4+hmESSPWxo6CUUy68tT6ow1Xou8mMmrLxiQLxxEkgi6eO\/Q25KWks+34j519+txMzVvdKXO9efS4+e1qrFCAk+3I01aVICIxYjNie3KLRWleFuoAe2M\/OGBqGVav5zMYtBRSVVNRqPuPO405N8XH0+OFUh6KoCSIow7RIS\/Wzq6CUUy6ssdTPTb+Kkbm9KQ1XtVj15iZOUjQvTx37G\/pmdGHTtgLOuvQOglVhp2jC2itpb1V1hFEHHsCMyWNsjbPaeUbtaO2pfa4QgvKyMt596y127djR4j4mrkTf5\/Mx4cgjOXBkTQd9JUFK2rtnHstWbSTVcQw1J2O4fuMOcutmDJ0NmDnlUP717Pv1tscwTQKpfnYVlHHKhbfy0hPXM3RgPs9Mv5IzF9zLsqLNu3UU67fqsmegPHbsJYzO60tJeSVn\/+pOtmwvIiM9NR463Jvii3A4wgVnHItH1xzfQiQtdFusWCzGC888w7KlS6moqKC8vJyKFtzKy8uprKhg544dzH\/mGX5ct67WXJV485kBvYgmNJ9RFYVwJMrK1Zvr0RWXdhx+6FD65Hch7DSLbAjUOx36scqlH9OuZGRuH0oju6cfiYmTYDTM3486n0n5wwlHY1x45b0sXfFjq4BZCEEoEqV\/3+7M+tkRe1VNkwR0E41ihBBs3bKFrVu2kJ6RgaqqaJrW4puqqvj8fgTw3Tff1Opp5QJ15LAGpKTAsgYcQ5d2pAX8HDluONWhSIMgMEwzTj9OveAWVq3ZTFcH1KNy+zRJPxShUBIO8qdxp3P6oPFYSC6\/7mEWfPwNOVlpew1mN1QXrApx1inHkJGW0iaj5ZKArhNLEgkUxC05atHN7jtGnCAn5BviGcPBfR0pqawlJV21ZnODXUldg33c5DG7Tf\/GLXVhGac6lrpragbPTruCEbl29KMhS60rKkXhCq4cNZPLRk0D4Kbbn2beCx+Sl5NBrBXALAREowbd8rI4b\/YkOw\/TyaxzuwG0m83rmZ9Pt+7dqaiosGWYptnim5SSSCSCZZqMGD26Fg+P1xj27+E4hmbceUyUktbtSuo6gkccNoz8nrnxHtWNgTot1c+uwjJOSbDUz0y7ggNz8ikMVaIpKpqioCkqqlDYUVXGWYOO4ObDZgFw32Ovc9fDL5OXk9EqltneB5WKYDUnzxxPj245diJFJAHdpsvj8XDaWWcxZNgwfD4ffr+\/xTevz0dWdjYnz57NgMGDHZ6o1Ksx7N2zC9FoLA7eRClpXR7t0o6M9FSOGHtgo7SjrqUuSLDU3QNZPDv1Sib1OpDScJCiUJDiUCUV0RDnDD2Ke444D0URPPfqp9xw21PkZKbtVTSjwRMt4Ofis6fhqmE749LaU7gOIDsnh5+ffz6hUGiPOi1JKfH5\/Q32u6svJV1bO2O4u3EVDgWaOWUM\/33p42YByKUfp110Ky88dh3DBvXm5eOu4f3Ny\/m64Ec0RWVC90GM72HLMxd8\/A2\/ue5hAqk+hz61znerqgpl5VWcPHM8Qwfmd5o0d4fo4O9aRr\/f3yphwMabz\/Rl3nyrjgPY+LgKxak2OWrccHp1z6WkvBJd03abrauJfpRx4nl\/4fYbz+fUmROY0mcEU\/qMiD8vHIny5LPvM\/fO\/8Z7X7dmssONNcfT3HTepbXHxMrezsBL7G3XmEBoeJ0aQ0tadcZViAYr2LMzA0wYO5TnX\/2MrEwd05RNqNlMUvxeyiuruPDKv\/PoU28zYewwDujdFcM0WffjDj5ZtJzvVm4gLWBfWVoTzKqiUBGs5sjDDqxJc3dS69zOp2C1DcsTCV1J7RpDuytprXEVpRXkZNWvMXTPsZmTxzD\/tYUJ87ybHjTn8+j4vB6WfLuOz\/\/3fa2JrX6vxy4Bc5qvi1bTH9uj7ExLcvE50+2T0rRAFUlAdxovuE7GMFFKGncMN+wgJ6t+jaFrtY8ZP4LsrABFpRVN0o6GUs8+rydOfYTD69ui3bCb5j5oeD9mTDqkloOcBHQnWvFKmgH5tZrP1HUMGxI4SSnJzUnn7FMn8unilQRSfe1W3OM6g1de\/DM7zW1ZtbQoSUB3klW7xrBxx7AhKuFShVuuO7fD7bfaya3zfgvouGM4tA\/eWo5h7TmGuwNARxsHJ4TYL47tfgno+uMq6jaf2dXkgPv9BSBJQHcga2V3Je3C8u83kKIlSEmLK1j74zYyRg\/EMmWzupJ2BGdYUUQS0J3dMYxnDFNqupJWhyOs3bCDcYcMAbXz7HNbjZpLArodOYYjh\/ZhXoJjaDm049V3FuPRtU6QJrbj2oeOHsgBvbu2+qi5JKDbm2M4pG\/tjKFTcvXR58t464MlzRxU0Z730\/43kOrjvlsu4fQTj+zUlrrN+3K028uv0+pg+64Sjjjh\/xzHsKadlpLQubQz8Oeq6jCBVD+L376LbnlZndZS77cWuiZjmEmvHnmsXL0JTfPE09uWlGB2jnPdBFJSfJRVVLF6zRa65WVhWbJT1RLu94BOdAwPGn4AX37zAxnpqcQMo10Ow9nbapWYYeL1aPTu1aVThx33a0DbqWy4\/KKfseDjpfy4aSe6pnaaLkIuiRbYgJ7zuzPp16dbkkN36miHwyU3bS3gvy99Qml5sMYRlDhzYZy5qu04lmsr9WosspIwLUAIwVHjhzPT6cPRmaMc+z2g92b8WnI\/k5Sj3VIPS8q4UMm07PZg1aEIny5ewfqNO\/B6dA4e0Z+DRw4A5xKuCNEmrYFbMoJD1zUsS\/L5V6tY+cNmpDPw9Iixw1BVhWjMiFvrztQhKWmhW3DpVhSFjxYu4w9\/+Rer123BMC0E4Pd5mT7pYO6eezFdcjN+Uovnhh1Xr9vKb2\/8J198vZpozIgPIz109EDu+dPFDB\/Sp0OMkkgCuo1GWqiKwqdfrOCkC26xJ2ul+mplEQuLyxl38GBen3cTgYDd0GZfg9puEAObthYw7fSb2LazmKzMQK3GOWXlVXTJzWDBs3+mf9\/unbJLEh2hWeNP2OMGxRmXfO0t\/0ZKSXrAj2la8Ta\/lmXRo2s2X3y9mvsef90eV\/yTiPvtK8PNd\/6XzdsLyc1Jr7WdpmmRk5XGjoJSbrrjaWf+4v5ht5KArtOO7H9L17Dyh00EUn0NdiyKxQzS01J49e3FRKKxeD3ivnTsFEVh285iPlq4jMz0ALGoUe950ZhBZnoqn36xgk1bClq9+DYJ6A4iVlq\/cafdUamR5IpEoql27WFRcUWt1+4r7gyweWshlVWh+JDMRmsKQxE2bS3okEUJSUC3gljJ59Vht9ELO0qtagq6R2uTkYvNmW3u8+rOAKamIzgej84+39AkoNuH6P\/gEf1JTfE1as0URRCOxBh4QA\/ymjlOuS22c2C\/nnTrmk0sZjQYwRBCEIuZdM3NZMjAXrX0K0lA7ydlWZZlMXhAL06afhi7CsvtqVeKPY4tcXxwOBLlNxcc95OMc3BHzgVSfVx01lRKSiudURxKvMGOoijomkZRaQUXnDmFzPRUTNPaL5JHycRKA20Kbr\/hfDZsLuCTRctJS\/PbvTewCFfFiEaj3HDV6Rx\/7FhHsab8JN1aLUty2QXHseqHTfzruQ8IpPjwOBQoGjOoDIY559SJXPXLEx3thpKMQ+\/PafDqUIT7HnuNV95ZTGFROZqqMKBfTy49dzonTD3sJxf4uC2wAZ545j2efuEjNm8rBKBXj1zOOuUYLv751LgAa3+p6U0CugnNg2FaFBaXoWsaudnp7XqI+67CMgC65mU2CPwkoPdzUNelFA09RjvSdTf1WBLQyeUkTWSHEMUnjqPbb\/2gJKCTKxnlaIcZvvopkobHEtfVNDT0bHvukDuGqCZs15y2YO3ROjY2VTdpoen8leCyEY7cXvlzcnUiQJuWRUUshKbYg+WllAQ8PhShNGilY5ZJdSxiJyAAQ1pkelPiYnk3VmsYJpu2FlBZFcKj63TJySA3J71BnhozTEKhSDyG7fN64vHg9mKdg1XhWqMp7C5RScrR7i6jhjS55INHWV68hTSPj\/JINVN6j+DBYy6qFVqTUmIh+fmC+1hRvIU03UdJuIrjDjiYe446l5hpoqsqG7fs4rH\/vMsHn33Hlm2FRGMGqqqQFvAzbHBvzp89mZNmjI+DXtNU3vt4Kb+57iFystIoLK5gzjVncuGZx2KYJpqq\/uShx6KSCo77+c2EIzHCkSgjhx3AC49dRzL13d7oARKvqnPx8MlsryphR1UZVbEIz635gq92rUdx52ZLO+W7YNN3vLPpOyqjYbYGSwjGwlw8fDJIga6qvPD65xx10rXc9fDLrNuwHSEEXo+OpqoEq8J8tHAZZ\/36Ts674h6qqsNxCx2KRNm+s5idhWVs31lMVXW4AS7efBC6A0dbEoWxX9d4McDOwjJ2FJSyfWdJXCGYBHQ7W6pQsKTFsb1HMnvgeKpiEVJ1LxLJPd++GXf4BHa94IPL3sWn6vg1D1WxCJeMmMKB2b0QAt76YAkXXPV3IpEY3fKyUBSFkvIgweowFcFqKoMhMtJSyMvJ4D8vfszl1z8SzxIqjprNo2t4PDqqatMfWzvhpNOduHBjjqppWvExxS4dsh+zdku3Ej9DCBu8pmnVA7dH1+Lbp+tag3LUzgRooyOLPiVw3ZiTSPf6CZlRMjwpvLd5OYt2\/GC3kBWCD7YsZ\/GONaR5\/FTFwuSn5XD5yOlIKSkqqeCamx\/H69Xx+TyUV1aTl5POHTdewGv\/vpH5j13HRWdNpToUxTRN8nvk8vxrn\/HGe1\/FR7fFLWscyLZ1j8YMglWhRgtU3TmMqqqgKIJIJEawKoxlWc5jSoOgdidZqaqCaVoEq0K26k6xBVR1J+Embl\/tx+sr8GKtNLn2J1qGBkQ7Kpd2aUW\/jK5cOvxYbl3yMt1SMrCkxT1L32JC98FIJA8sW2Cr0ISgMhbmz+NPJ8efBsDTL37Mj5t30a1LJlVVYXp0y+aNeTfRN79r\/HOmHn0Q3btm8cfb55GdlUYkavDo0+9wwtSxtUJglrTw+XSCVWFu\/Os8Fn65iphhkpOVxtmnTeSCM6bENSAux5US\/vPSR7y+4H9s2LILI2aSmupl+JC+\/OLnUzlk5IBauhHp+Abvf\/otz7zyKavXbqGqOozP66F3zzx+Nu0wzjrlmCbFSG4m8f\/+9AQLv1xFRnoqhcXlnDxjPDdcNdsGe8erQYxqQCWQEg+6dkBQW1Jy2ahpvLj+S7ZWFpPpTeX9LctZWrgRKS0+3fY9Ob4AFZFqDu3Sn7MHH4lEIhAs+PBrW9QvoToU5brLZ9E3vyuRaAxdU+NguvS8mXy0cBmhSBTLrJmTrWuqM\/VVoqoqVdURfvl\/D\/DMy5\/QNTcDS0o2bS3g40XL2bK9iJuuPgPTmbNdGQxx4W\/v5bUFX+L3eeIWX9c0lq74kede\/ZTbrj+PS86d4Vhqm1r84c9P8sATbyAUBb9Xx3C2Z\/W6rby64Evmv76QJ\/9+FdlZaQ1SCjf8+MATb\/D3R18jKzOV8opqhg3K5+Kzp8Wb1XSodISN3QoNKAO6duRKEwuLgO7jujEnceH7DxHw+JBIHl7+XkLyRWBIi+sPPRmPal+QSsuCbNiyC69HJxKN0SUvg0lHjkJKiUfXHG2x\/TkZaSm88+yfaq5tzqXZsmzaYFoWGWkpPPnMe6xZv428nAzCkRher05aqp\/UFC9\/f\/QVTp4xjhFD+yKl5KobH+WVt7+gV49cyiuq6d4liy65GWzYvItwJIqqqvz2pn\/Sp1cXpk86BIC\/Pfgidz70Mr2652BaFqFwlJ7dsimvrCYSNcjJSuedD7\/mulv\/zSN\/u6yeU2oYJooi+HjRcv54+zy6dcnEMEx6dsth\/mPX0TUvsyO3CitTgK21Emkd1kGUnNx\/LJN7Dac0HCTbG2DBpm9ZsOlbsr0BSsJBjut7EJPzh2NYNhhLyioJVoXRNJVYzKBLbiY5WWkOjRANZBnrz2mpe7XYtLWA315yEm\/Mu4lH77yczPRUwlEbnOFwjPc+WQrAp4tXMv+1hfTsnkNpWZDjJo\/hk5dv58MXb+WdZ\/9E967ZmKaFz+fhjgdfBGDbzmLue\/wNuuRmYloWkajB3XN\/wcLX\/8Yb8+bQu2cuBUVlpKT4ePy\/77J63VbSUn2YVk3v6\/Q0P9t2FHPx7+5H1+0Zi6FwhIf\/9hsG9O2OaVodEczu4dmmAOs7OqBdKyyAG8eeiq5oWAlJcVNapOgerhtzcq09NQzT6ZYElrSjAfHYsahfy2eaVvxmGFa9kWmVwRDTjjmYW68\/l7EHDWL2z47gt788iWBV2AaJgB0FpQC88d7\/MC07uuHRNa69YhY52elUhyIMGdCL80+fTEWwmkCqnxWrN1FQVMYXS1ZTWFyOz6dTXlHFidMO47zZk8lIS2HUgQdw0+\/OJL9nLsdNGcPvfnWyPZvQtLtBSWnPjyktr+IXv7uPXYVlpPq9VFSG+PMfzmHq0QdhmGZHzYS6h3qdBizrDOEaVSiY0mJ0Xl\/OHXoUjyx\/nxxfAAQUhYJcPmo6Q7N7YkoLxRk97Pd50TWVmGGiKnZT8Egkit\/vbVBInHiw6x54IQTRmMHIYX2xLEk4EsXr0el\/QHc0TUXWKdVav2EHqmpzdI9H4\/wr70lIBEE0FiM7M2BHP6Ixtmwv4sdNO+MUwjQlR40bjmVZToMcleMmH8rUow+2fQJn7SwojTuhfp+XH9ZvxbIkWRmplJQFmXLUaC6\/6AQM0\/pJE0GttJa7gJadob5QYFdrXzl6Jq+s\/4qQEQWge2oml4+aFncEXZzm5aSTnZnG1p3FeDw623eVsGVHEQP6dkdCfCyyC6Il366lOhy1ra2EIw4bVlvoI4h3KFJVO6xmOaG5usKgKidd7kYcvluxoZ7QStdUVE0lWFROaVmQUDgat0eKKggEfCiKkhCRqKl7jEZjaJpWZ1a5xKNpIOzChdQUL0uXr2f56k2MGNKnI8+TUR0Mf6cBy4ECxzGUHbnYXQgb1JneFDK8KQRjEUCS4fwuECBkXLvh93sZPrQP6zbuIDXFR1lRGc+8\/ClzfndmnFpY0p4Bvn7jDqadeRNIiMQMevfMZdWnD9sgbkbbgbrKt7RUfzwu7PV6+Ofdl5Oa4rMB6NADXdOIGgaVwWqGD+3Dl0vX2FZcgGValJYFsSyJYZrx4t2t24vo1SM3rteorQSEWMyMg9zj0SgqKef\/bn6cN\/5zs92gQXbYCEcBsEIRQpQl0A6rM9APU1q1wlWWlJjSakC4D7NPPBLTspDSIj0tlYf+9SbPvvJp3MLqmsqOXSX87ubHkRKyMgMg4bjJhzoAMVpkAVzqMXhAT1vvoalUVFYxZtRATjv+cE49bgKnHn84J04fx5jRAzhp+jjOOW0S3fKyGNivh22BJWiaxnuffoui2EkcVVV48c1FHDL1Kiaecj1TT7+Rb1f8SGqKF9PJQhqGXS3+n39cw6D+PakIVpOTncEnX6zgoX+9aV9RLKvjqSDs9a0QosxNqHwEHNtZGqA1pHGu+5h98CQzJ41hypGj+eCzb+mSm0koHOVXv3+QJ599j4H9ehIKRVi0ZDXbd5aQmZFKZVWInOw0fn3BcXvU68K1jidMHcsDT74R37ZfXnM\/9\/zpYvr16UZBURm\/m\/M4Xy79gT69utKnVx7zHriaqUfZCZ6KyhCZ6am89\/FS\/nLPc8z62eGsWb+dv97\/AikpXjZuKSC8LkJWZlo8rCiEIBSJcuCQ3kx2QpOnXHgrpmmSmZnKbffNZ+rRBzF4QK+ORj1czL6fqOV4N4GL0FmcxMRbY3xAVRUevO1SBhzQg11FZXg8GhnpqSz5bh3\/fu4DXnjjc8rKq8jODBAMhohEYtx\/yyX069PNOTFUNFVFVRU0Va0X8hJC1Pq7pttf8bhDhnDhGceydXsRaQE\/azds56Tz\/8Lk065nxpk3s2TZOgKpfr79dg29e+YRSPWTmZHKtZfPpqSsEtOyre2dD73EpFNv4Lwr7qGkrJIUn5eSsgquuvhE+vTKo6o6jK7bn6+rKqpip8unHDWac06bSElpJQG\/j3DYblLZAbMqLmY\/BFCklAL4FljtcBGrM1SxlEaqKAkHKQkHKY1UNXjpcbuH5vfM4\/V5NzFz0iGUV1RRWFyOZUm8XldtF2JXURn5PfOY\/8\/rOHH6uHgv5mg0RnlJOSWllQRLyqmujlC3aWJJSQUlpZVUlpRT5fzdMEz++scL+NV5MygsriAUihIKR1m\/aSel5ZWEw1FKy4JcfslJ3D33F3FB0kVnHcsdN11INBqjsLgCRRFUh8JIKakMhiksqeCis6Zyw1Wn27RKCEpKKykpraSopILyiur41enma86iR7ccNm4twJKSV179lL8+8IItKTCtjkI3BLAKWCalFJrtzAtDSvkC8EfnSR064qErGmcOOpyySDUgyfKlogt1Nx2TJL175vHC49fzyRcreOv9r1i9bivBqjBej07P7jkcPX44J80YTyDVh2XVhLj69+3OxRccR1oghfKKKsYePCgelwbo0zOPS86fQYrfR0UwxOFjhyb0nFN54LZfcdKM8bz6zmLWrN+GKSWZ6akM7NeDmZPGcOS4AxOuOnaa\/7e\/PJFjjxrNMy9\/wsrVmwlWh0nxexlwQHdOmDqWiYePjL8mkOLj\/DOmEIuZRGNGXKMikeTlZvDAbZcy\/7WFpKelEI0alJRWUlUddtqhtXtj7WL1GQfDmpBSKkIIS0o5GFjhmHCxP7YtaE69XWvyS7eivMl6RVHbA2hqGxp6TSeduSKdMYzDhBBrpZQ24UsA9dvAdOdJakePdNTl1M0t68KJ67plVW7\/OvexuqAwndksEokilFo8uqm\/k6CVdmPIliWxnMIEtRHgus9RnZ528e0U1HuN+\/5ufCsxKWRZlhMrt7dvd5\/ZDueJKsACIcQMF8MuoFUhhCmlnAos6Ay0I7no7A3qLcW+TE0TQrzrYlgkWBIXwIuAwzqDlU6uju7cO2xf2pw\/zuklpmqD+X\/ABIcqWrUSWQlWegbw1t4AOt7\/QiYGthuulWuqAqhZFK\/W5+zd+wnq5\/dEvYcaelZytbifinPcXGTUGhyK2B2\/N2PSUoWwZupCf9vFLiRUqjhgVoUQb0sp3wemuKBOPFMSgZnoBbsaCbuKr2Ymr2g0CUzrdZUX7ePA1D1p656sDR2fRk+ghn\/4SU8iWfcnWf\/xhva\/BiMuThyUiDr7L+r7QeWRanZWl7GlsphNlYVsqig0N8XK1YrK8k9eP+Hat+fIOYoL5t21Mbga+NrCUgCpYGsfRV1T1ci3GzENomaMaiNKtREhYsYIGVFCRtT5m0Ek4e9hI4ohLQzLwnLu7YptM\/5zYipbODFkIRQURLx2UHEbfqPEf1eFgq5oeFQVXdHQFRWPat+7v+uKiuY87lE0vKpm\/01V6z1PVRQ0Yd+rQmn4wOwj9Ml6V8EGYdcCe9DQlakmWlLveaKJ0203+18Vi1AZC1EeqaY4HKQ4XMmOqjJ2Vpexs6qMXdVlFIUr43mEkBHFsEyJEHg9XlNDXi2AufNXid1+ZAL1uAW4HjBMKbXKaDUV0VA8WVEQqqAoVEFhqJLSSBVlkSrKo9VUxyJUGRGqYxEiDnCjlmED1LLiPTIsKRMOSO0mXaKZl3bJ7iT4dd9P1KIO7mFSHGvh1hy6J4gqFFRFRVMUNPdnodjAdoDvUW3we1Udv+rBp+n4VB2f5sGv2b\/7VQ8pujf+d69qP8er6vHXexLeT1NUdGGfYJqiOPdqPOP5U7bxdTUxhmUStQxipn0fNQ1CRjR+3KuMCMFoOA5YGxshyqPVlEeqqYhWUxapJhgLUxWLEDVjxCwT02m\/pjj76u5\/PNsrpaGmp2iBMHd\/d\/bffnfa87PU+bPnm00BWsyeP195ftYsfc7i+V9\/X7VzWEFZsVkaqVaDsRAhI0bUjGFIy4nd2pZbrWUtlRpr6QImQbZZN0La1DFqjGe39Ng29j6Jp1MirZIJDol74iU+5p6UNU5L4u+1T7JalMz5TtwTRxEKqiISDqR98sRBLex7XdHQFAVVuGCv+bnmdWq8FULNyVr\/Ui8dcFpSOjcrfm9K6VwdTWKWDWDDMjGkRdSMEbVMYqZBzDKdm4GR8DzT+S6seOhUxHmxu4\/2FS4BKwn4SPz+ar5\/aeHVFY8pVk\/KGnbIo+H3I8x63kIIudvOSUIIyfOzEGJ2mLtOuqBrdrfPpWkJDSFVoQj7kqw7gpfaQKnFI2VtXiVJbIYiacK4tpTU0TY9HlwuoVD3uiuakEPVPdmkbMSDd\/4oHQtoWTZdcwtvGz+x6vs1spGzVjaXboja+1XPL4qfiLVPECHsk8er6fjQa7woUX\/\/62LENQy79ewlUiqK1BFGnjf93Ed\/dkk1z89S64J5tyzn6DlztM\/mzjXG\/Ofay4o9xv2xYCgmpNSTnR3ZB2Pb6vspotkxmdYPmzX4uGzqWa26HTE94NfTwlz+3bl3PXD0nDnaJ3PnGi2ODxz90Rztk4lzjQPn\/e6RKi+\/NIOhmAA9Cbvk2oeRlZga8OupEevRlefcc8nuwNz0yS0RzJ+lyFnPW0Of\/t0bYY+caQbDhhAiOT0rufaFvsZQAz7NFxVvfX\/2XceL+bMVZs23aHx4bhPpbYFk5TApEBzXZfRsnyE+VwI+TUpiya87udp4FEhMCfg0ryE+P67L6NkCASuHyd2BGZqTCfzkEwlzlC9+cVX08HOmvlQajhwt\/VofK2bGRDI1nlxtRjO8utdQFg1NSTv+yeOvqoQ5CnPnWq3TfXTuXGvOnDnKqyfPLTsi0G2azxDvqwGfLqU09unk9uTq9Plwh2bo\/pjy3hGpXaa\/evLcsjlzmgfmljvIzhs\/8sgj+n1pax+p1uQFRmW1FLaoN6nOS6694RiWBKGlpYiUGE880OP4SyZOnGjQAjDvWcRnzhyFm+dKIZAj\/vP7q4MycochLVVGjaSzmFx77PwJr6ZpKGZAeH+\/\/Od33C0lgpvniJaAec9DmE70g9nzzfHP3nBUsVn9UFQXw8zKkBQIC5Hk1snVLByZEqmoAb\/wGHJVjpryqy\/OuOVTnp+lNhXNaN0O\/gLJ7Pkmc+ZoX5xxy6dHpHYbl2apd2seXQq\/rkopTaS0kkcsuRqlF1Kawq+rmkeXqaZ69xGp3cZ9ccYtnzJnjsbs+eaegLl1kkzPz1JxBCITnr9xfLFR\/eeYYk02DBMZiZmOdiBpsZPLtcgIr65qmopuKR\/kaCk3Lpr95y\/qYomfVEmcQEEUYPRz180OxsL\/F1MZY0kLKxRFgIFAgaTzuJ+h2BZXgqb4PShCQTdZEtB9f\/v29Nuet1wg7yHFaFtpvJyjwFxpd2+VyqEvXH9SZTTyq6gRmyx9mrCiBjJqSMAUttJFSRZ+dMpiFMuRTanCownFoyHChvRonvfTPJ6Hvzrt1leEEJbdAXmOQMy1WlcL08prVoJOVQDj5v\/xoIpoeFZEGqeYQg6Wuoo0TGTUQNr9i01nDKhACpGscOpAU6mFlEjhav5UoSoIj4bQVETMQpX84FW1l9I13\/zFs\/6yVDaAEVpd3NVGa9bzs9T5CZeSJUuW6JdtfHVsVSR0TESaUwzTGGkJstFU+9uxJNKyau4RSVS308JVoSigiJp7u0cviqREU7VlXqG+n+r1f\/xA3xP\/N2bMmJj7slnzZyltAeR9W6Im5yh8jMLEGpWUACa\/8tceJdGKITErNtIyzVGGNPMtw8o3kdkKZJtSKmYyWEL76xkoLAtKVESJoihbNFXdoqjqd7qiL8vOTF\/9wdQ\/bK9Fhj+ao3EMVmtSi8bW\/wP+GXqKISZ1CAAAAABJRU5ErkJggg==";
let h2cP=null;
const loadH2C=()=>{ if(window.html2canvas) return Promise.resolve(); if(!h2cP) h2cP=new Promise((res,rej)=>{ const s=document.createElement('script'); s.src='\/lib\/html2canvas.min.js'; s.onload=res; s.onerror=()=>{h2cP=null;rej(new Error('net'));}; document.head.appendChild(s); }); return h2cP; };
const pz=(n)=>String(n).padStart(2,'0');
function pdfHost(){ const h=document.createElement('div'); h.style.cssText='position:fixed;left:-12000px;top:0;z-index:-1;direction:rtl;font-family:Cairo,Tahoma,sans-serif;color:#192E5D'; document.body.appendChild(h); return h; }
async function pagesToPdf(pages,landscape){
  await loadPdfLib(); await loadH2C(); if(document.fonts&&document.fonts.ready) await document.fonts.ready;
  const {jsPDF}=window.jspdf; const doc=new jsPDF({unit:'pt',format:'a4',orientation:landscape?'landscape':'portrait'});
  const W=doc.internal.pageSize.getWidth(), H=doc.internal.pageSize.getHeight();
  for(let i=0;i<pages.length;i++){ const c=await html2canvas(pages[i],{scale:2,backgroundColor:'#ffffff',logging:false}); const du=c.toDataURL('image/jpeg',0.9); doc._img=du; (doc._imgs=doc._imgs||[]).push(du); if(i) doc.addPage(); doc.addImage(du,'JPEG',0,0,W,H); }
  return doc;
}
const PDF_CSS=`.pg{width:794px;height:1123px;background:#fff;position:relative;box-sizing:border-box;padding:34px 38px 70px;overflow:hidden;margin-bottom:10px}
.pg *{box-sizing:border-box}.ph{display:flex;align-items:center;justify-content:space-between;border-bottom:4px solid #192E5D;padding-bottom:10px}
.ph .t{font-size:26px;font-weight:800;margin:0;line-height:1.3}.ph .s{font-size:13px;color:#878080;font-weight:700}
.ph .lg{display:flex;gap:10px;align-items:center}.ph .lg img{height:54px}.ph .lg img.y{border-radius:12px}
.pb{height:calc(1123px - 34px - 70px - 80px);overflow:hidden;padding-top:12px}
.pf{position:absolute;left:38px;right:38px;bottom:22px;display:flex;justify-content:space-between;align-items:center;border-top:1px solid #E3E6EC;padding-top:8px;font-size:12px;color:#878080;font-weight:700}
.pf b{color:#1E9E6A;font-size:15px}
.ti{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:14px}
.ti div{border-radius:12px;padding:10px 8px;text-align:center;background:#F4F6FA;border-top:6px solid #192E5D}
.ti b{display:block;font-size:24px;font-weight:800;line-height:1.3}.ti span{font-size:12px;font-weight:700;color:#3D4A63}
.sh{color:#fff;font-weight:800;font-size:16px;padding:7px 14px;border-radius:10px 10px 0 0;margin-top:10px}
.rw{display:grid;align-items:center;font-size:13px;padding:7px 10px;border-bottom:1px solid #E3E6EC;line-height:1.4}
.rw.hd{font-weight:800;background:#F4F6FA;font-size:12px;color:#3D4A63}.rw:nth-child(even){background:#FBFBF8}
.rw .n{font-weight:800;color:#192E5D}.rw .c{text-align:center}.rw .k{font-weight:800}`;
function actPreview(doc,fname){
  const old=document.getElementById('actPv'); if(old) old.remove();
  const o=document.createElement('div'); o.id='actPv';
  o.style.cssText='position:fixed;inset:0;z-index:99999;background:rgba(15,25,50,.88);display:flex;flex-direction:column;align-items:center;padding:12px;box-sizing:border-box;direction:rtl;font-family:Cairo,Tahoma,sans-serif';
  o.innerHTML='<div style="display:flex;gap:10px;width:100%;max-width:420px;margin-bottom:10px"><button type="button" id="actPvDl" style="flex:2;padding:12px;border:0;border-radius:12px;background:#1E9E6A;color:#fff;font:800 16px Cairo,Tahoma,sans-serif">⬇ تحميل PDF</button><button type="button" id="actPvX" style="flex:1;padding:12px;border:0;border-radius:12px;background:rgba(255,255,255,.18);color:#fff;font:800 16px Cairo,Tahoma,sans-serif">إغلاق</button></div><div style="flex:1;min-height:0;width:100%;max-width:700px;overflow-y:auto;-webkit-overflow-scrolling:touch;display:flex;flex-direction:column;gap:10px">'+(doc._imgs||[]).map(u=>'<img alt="" src="'+u+'" style="width:100%;height:auto;background:#fff;border-radius:8px">').join('')+'</div>';
  document.body.appendChild(o);
  const close=()=>o.remove();
  o.querySelector('#actPvX').addEventListener('click',close); o.addEventListener('click',e=>{ if(e.target===o) close(); });
  o.querySelector('#actPvDl').addEventListener('click',()=>{ doc.save(fname); });
}
const rngLbl=()=>ACT_R?AV().from+' ← '+AV().date:(AV().date||'');
function actPages(scope){
  const P=(AV().proms||[]).filter(p=>!scope||p.sup===scope), isAll=SUP&&SUP.region==='all'&&!scope;
  const inn=P.filter(p=>p.loggedToday||p.today>0).sort((a,b)=>b.today-a.today), out=P.filter(p=>!p.loggedToday&&!p.today), top=P.filter(p=>ACT_R?p.days>0:p.week>0).sort((a,b)=>ACT_R?(b.days-a.days||b.today-a.today):b.week-a.week).slice(0,15), low=ACT_R?P.slice().sort((a,b)=>a.days-b.days||a.today-b.today||String(a.name).localeCompare(String(b.name))).slice(0,15):[];
  const tot=P.reduce((a,p)=>a+p.today,0), rec=P.filter(p=>p.today>0).length;
  const host=pdfHost(); const st=document.createElement('style'); st.textContent=PDF_CSS; host.appendChild(st);
  const pages=[]; let body;
  const who=scope?('المشرف: '+scope):(SUP&&SUP.region==='all'?'كل المشرفين':'المشرف: '+(SUP&&SUP.name||''));
  const newPage=()=>{ const pg=document.createElement('div'); pg.className='pg';
    pg.innerHTML=`<div class="ph"><div><p class="t">تقرير نشاط المروجين</p><div class="s">${esc(who)} · ${esc(rngLbl())}</div></div><div class="lg"><img class="y" src="${LOGO_Y}"></div></div><div class="pb"></div><div class="pf"><b>يلا شيك ✓</b><span>YCheck · ${pages.length+1}</span></div>`;
    host.appendChild(pg); pages.push(pg); body=pg.querySelector('.pb'); };
  const put=(html)=>{ const d=document.createElement('div'); d.innerHTML=ACT_R?html.replace(/اليوم/g,'في الفترة'):html; const el=d.firstElementChild; body.appendChild(el); if(body.scrollHeight>body.clientHeight+1){ el.remove(); newPage(); body.appendChild(el); } return el; };
  newPage();
  put(`<div class="ti"><div style="border-top-color:#2F6FD0"><b style="color:#2F6FD0" dir="ltr">${inn.length} / ${P.length}</b><span>دخل اليوم</span></div><div style="border-top-color:#1E9E6A"><b style="color:#1E9E6A">${rec}</b><span>فتح وسجّل اليوم</span></div><div><b>${tot}</b><span>إدخالات اليوم</span></div><div style="border-top-color:#F4B731"><b style="color:#8A6400;font-size:17px">${top[0]?esc(top[0].name)+' · '+(ACT_R?top[0].days+' أيام':top[0].week):'—'}</b><span>${ACT_R?'الأكثر تسجيلاً':'الأكثر تسجيلاً (7 أيام)'}</span></div></div>`);
  const sec=(title,color,cols,head,rows)=>{ const hdr=()=>put(`<div class="sh" style="background:${color}">${title}</div>`); hdr(); const hd=()=>put(`<div class="rw hd" style="grid-template-columns:${cols}">${head.map(h=>`<div>${h}</div>`).join('')}</div>`); hd();
    if(!rows.length){ put(`<div class="rw" style="grid-template-columns:1fr;color:#878080">لا يوجد</div>`); return; }
    rows.forEach(r=>{ const before=pages.length; put(`<div class="rw" style="grid-template-columns:${cols}">${r.map((c,i)=>`<div class="${i===1?'n':'c'}">${c}</div>`).join('')}</div>`); if(pages.length!==before){ const last=body.lastElementChild; last.remove(); put(`<div class="sh" style="background:${color}">${title} (تابع)</div>`); hd(); body.appendChild(last); } }); };
  const S=isAll;
  sec('دخلوا اليوم ('+inn.length+')','#1E9E6A',S?'34px 1.4fr 1fr 70px 70px 1.6fr':'34px 1.6fr 70px 70px 1.8fr',['#','المروج'].concat(S?['المشرف']:[],['وقت الدخول','إدخالات','الأسواق']),inn.map((p,i)=>[i+1,esc(p.name)].concat(S?[esc(p.sup)]:[],[p.loggedToday?esc(p.login):'—','<span class="k" style="color:'+(p.today?'#1E9E6A':'#D9443F')+'">'+p.today+'</span>',esc(p.mkToday.join('، '))||'—'])));
  sec('ما دخلوا اليوم ('+out.length+')','#D9443F',S?'34px 1.6fr 1.2fr 1fr':'34px 2fr 1fr',['#','المروج'].concat(S?['المشرف']:[],['آخر دخول']),out.map((p,i)=>[i+1,esc(p.name)].concat(S?[esc(p.sup)]:[],[p.login?esc(p.login):'ما دخل أبداً'])));
  if(ACT_R){ const NW=actWd(); sec('الأكثر نشاطاً — في الفترة','#C8961E',S?'44px 1.6fr 1.2fr 80px 80px':'44px 2fr 90px 90px',['المركز','المروج'].concat(S?['المشرف']:[],['أيام النشاط','إدخالات']),top.map((p,i)=>[i+1,esc(p.name)].concat(S?[esc(p.sup)]:[],['<span class="k">'+p.days+' / '+NW+'</span>',p.today]))); sec('الأقل نشاطاً — في الفترة','#D9443F',S?'44px 1.6fr 1.2fr 80px 80px':'44px 2fr 90px 90px',['المركز','المروج'].concat(S?['المشرف']:[],['أيام النشاط','إدخالات']),low.map((p,i)=>[i+1,esc(p.name)].concat(S?[esc(p.sup)]:[],['<span class="k">'+p.days+' / '+NW+'</span>',p.today]))); } else sec('الأكثر تسجيلاً — آخر 7 أيام','#C8961E',S?'44px 1.6fr 1.2fr 80px 80px':'44px 2fr 90px 90px',['المركز','المروج'].concat(S?['المشرف']:[],['الأسبوع','الشهر']),top.map((p,i)=>[i+1,esc(p.name)].concat(S?[esc(p.sup)]:[],['<span class="k">'+p.week+'</span>',p.month||0])));
  return {host,pages};
}
async function actPdfDoc(scope){ const {host,pages}=actPages(scope); try{ return await pagesToPdf(pages,false); } finally{ host.remove(); } }
const actFname=(scope)=>'YCheck_نشاط_المروجين_'+(scope?scope.replace(/\s+/g,'_')+'_':'')+(ACT_R?AV().from+'_'+AV().date:(AV().date||'')).replace(/\D+/g,'-')+'.pdf';
function actFillSup(){
  const sel=$('actSupSel'), isAll=SUP&&SUP.region==='all'; sel.classList.toggle('hidden',!isAll); $('actMailBtn').classList.toggle('hidden',!isAll);
  if(!isAll||!ACT) return; const cur=sel.value; const names=[...new Set((AV().proms||[]).map(p=>p.sup).filter(Boolean))].sort();
  sel.innerHTML='<option value="">كل المشرفين</option>'+names.map(n=>`<option value="${esc(n)}">${esc(n)}</option>`).join(''); sel.value=names.includes(cur)?cur:'';
}
$('actPdfBtn').addEventListener('click',async e=>{ if(!ACT) return; const b=e.currentTarget; b.disabled=true; const t=b.textContent; b.textContent='جارِ التجهيز…';
  try{ const sc=$('actSupSel').value; const doc=await actPdfDoc(sc); if(ACT_R){ actPreview(doc,actFname(sc)); } else { doc.save(actFname(sc)); toast('تم تجهيز التقرير ✓'); } }
  catch(err){ toast('تعذّر تجهيز الملف — تأكد من النت'); } finally{ b.disabled=false; b.textContent=t; } });
$('actMailBtn').addEventListener('click',async e=>{ if(!ACT) return; const b=e.currentTarget;
  b.dataset.t=b.dataset.t||b.textContent; b.disabled=true; b.textContent='جارِ تجهيز الملف…';
  try{ const sc=$('actSupSel').value; const list=sc?[sc]:[...new Set((AV().proms||[]).map(p=>p.sup).filter(Boolean))]; const items=[];
    for(const n of list){ const doc=await wt(actPdfDoc(n)); items.push([doc,actFname(n)]); }
    const r=await shareFiles(items,'تقرير نشاط المروجين — '+(sc||'كل المشرفين')+' ('+rngLbl()+')'); toast(shareMsg(r)); }
  catch(err){ toast(shareErr(err)); } finally{ b.disabled=false; b.classList.remove('arm'); b.textContent=b.dataset.t||'✉ إرسال للمشرف'; } });
/* تقرير النشاط حسب الفئة */
const ACT_CATS=[['g','🟢','ممتاز','20+'],['a','🟠','قليل','1-19'],['r','🔴','بلا إدخال','0']];
const catVF=l=>(typeof VF==='function'?VF(l):l);
function catList(k){ const P=catVF((ACT&&ACT.proms)||[]); const FRI=!!(ACT&&ACT.date)&&new Date(ACT.date+'T12:00:00').getDay()===5;
  if(k==='g') return P.filter(p=>p.today>=ACT_LOW).sort((a,b)=>b.today-a.today||String(a.name).localeCompare(String(b.name),'ar'));
  if(k==='a') return P.filter(p=>p.today>0&&p.today<ACT_LOW).sort((a,b)=>b.today-a.today||String(a.name).localeCompare(String(b.name),'ar'));
  return FRI?[]:P.filter(p=>!p.today).sort((a,b)=>String(a.sup+a.name).localeCompare(String(b.sup+b.name),'ar')); }
const catAdd=(d,n)=>{ const x=new Date(d+'T12:00:00'); x.setDate(x.getDate()+n); return x.toLocaleDateString('en-CA'); };
const catKey=p=>String(p.emp||p.name);
const catWeek=()=>{ const d=ACT.date, g=new Date(d+'T12:00:00').getDay(), st=catAdd(d,-((g+1)%7)); return [0,1,2,3,4,5,6].map(i=>catAdd(st,i)); };
async function catPrev(){ const d=ACT&&ACT.date; if(!d||!SUP) return null; const W=catWeek(), past=W.filter(x=>x<d);
  const rs=await Promise.allSettled(past.map(x=>run('promActivityR',PIN,SUP.code,x,x))); const days={};
  rs.forEach((r,i)=>{ if(r.status==='fulfilled'&&r.value&&r.value.proms){ const o={}; r.value.proms.forEach(p=>{ o[catKey(p)]=p.today||0; }); days[past[i]]=o; } }); return days; }
const catLogin=p=>{ const s=String(p.login||''); if(!s) return 'ما دخل أبداً'; return s; };
async function catDoc(keys){
  const prev=await catPrev(), W0=catWeek();
  const host=pdfHost(); const st=document.createElement('style'); st.textContent=PDF_CSS; host.appendChild(st);
  const pages=[]; let body; const who=(typeof VA==='function'&&VA())?'العرض: '+VA().n:(SUP&&SUP.region==='all'?'كل المشرفين':'المشرف: '+(SUP&&SUP.name||''));
  const newPage=()=>{ const pg=document.createElement('div'); pg.className='pg';
    pg.innerHTML=`<div class="ph"><div><p class="t">تقرير نشاط المروجين حسب المشرف والفئة</p><div class="s">${esc(who)} · ${esc(ACT.date||'')}</div></div><div class="lg"><img class="y" src="${LOGO_Y}"></div></div><div class="pb"></div><div class="pf"><b>يلا شيك ✓</b><span>YCheck · ${pages.length+1}</span></div>`;
    host.appendChild(pg); pages.push(pg); body=pg.querySelector('.pb'); };
  const put=(html)=>{ const d=document.createElement('div'); d.innerHTML=html; const el=d.firstElementChild; body.appendChild(el); if(body.scrollHeight>body.clientHeight+1){ el.remove(); newPage(); body.appendChild(el); } return el; };
  newPage();
  const COL={g:'#1E9E6A',a:'#E8A317',r:'#D9443F'}, NM={g:'ممتاز',a:'قليل',r:'بلا إدخال'};
  const rows=[]; keys.forEach(k=>catList(k).forEach(p=>rows.push({k,p})));
  const ent=rows.reduce((a,x)=>a+(x.p.today||0),0);
  const bySup={}; rows.forEach(x=>{ const s=String(x.p.sup||'—'); (bySup[s]=bySup[s]||[]).push(x); });
  const sups=Object.keys(bySup).sort((a,b)=>a.localeCompare(b,'ar')); const ord={g:0,a:1,r:2};
  put(`<div class="ti">${ACT_CATS.filter(c=>keys.includes(c[0])).map(c=>`<div style="border-top-color:${COL[c[0]]}"><b style="color:${COL[c[0]]}">${rows.filter(x=>x.k===c[0]).length}</b><span>${c[2]} (${c[3]})</span></div>`).join('')}<div><b>${ent}</b><span>إدخالات اليوم (للمشمولين)</span></div></div>`);
  const W=catWeek(), DL=['ح','ن','ث','ر','خ','ج','س'], cols='22px 1.35fr 50px repeat(7,32px) 46px 1.35fr';
  const head=['#','المروج','الفئة'].concat(W.map(x=>DL[new Date(x+'T12:00:00').getDay()]+'<br><span style="font-weight:600;font-size:9px">'+x.slice(8)+'</span>'),['المجموع','آخر دخول']);
  const hd=()=>put(`<div class="rw hd" style="grid-template-columns:${cols}">${head.map(h=>`<div>${h}</div>`).join('')}</div>`);
  const dash=v=>v==null?'—':v;
  sups.forEach(s=>{ const L=bySup[s].sort((a,b)=>ord[a.k]-ord[b.k]||b.p.today-a.p.today||String(a.p.name).localeCompare(String(b.p.name),'ar'));
    const tally=ACT_CATS.filter(c=>keys.includes(c[0])).map(c=>c[2]+' '+L.filter(x=>x.k===c[0]).length).join(' · ');
    const title='المشرف: '+esc(s)+' · '+L.length+' مروج · '+tally, again='المشرف: '+esc(s)+' (تابع)';
    put(`<div class="sh" style="background:#192E5D">${title}</div>`); hd();
    L.forEach((x,i)=>{ const p=x.p, before=pages.length, kk=catKey(p);
      const cell=x=>{ const v=x===ACT.date?p.today:(prev&&prev[x]?prev[x][kk]:null); const fri=new Date(x+'T12:00:00').getDay()===5; const txt=x>ACT.date?'':(v==null?'—':(fri&&!v?'·':v)); const col=fri?'#8A93A6':(v?'#192E5D':'#B8322E'); return `<div class="c" style="${x===ACT.date?'background:#EEF3FB;font-weight:900;':''}${fri?'background:#F1F2F5;':''}color:${x>ACT.date?'#192E5D':col}">${txt}</div>`; };
      const tot=W.reduce((a,x)=>a+(x>ACT.date?0:(x===ACT.date?p.today:((prev&&prev[x]&&prev[x][kk])||0))),0);
      put(`<div class="rw" style="grid-template-columns:${cols}"><div class="c">${i+1}</div><div class="n">${esc(p.name)}</div><div class="c" style="color:${COL[x.k]};font-weight:800">${NM[x.k]}</div>${W.map(cell).join('')}<div class="c"><span class="k" style="color:${COL[x.k]}">${tot}</span></div><div class="c">${esc(catLogin(p))}</div></div>`);
      if(pages.length!==before){ const last=body.lastElementChild; last.remove(); put(`<div class="sh" style="background:#192E5D">${again}</div>`); hd(); body.appendChild(last); } }); });
  if(!rows.length) put(`<div class="rw" style="grid-template-columns:1fr;color:#878080">لا يوجد</div>`);
  if(prev&&W0.some(x=>x<ACT.date&&!prev[x])) put(`<div class="rw" style="grid-template-columns:1fr;color:#878080">بعض الأيام السابقة ما انحمّلت (—)</div>`);
  try{ return await pagesToPdf(pages,false); } finally{ host.remove(); } }
const catFname=keys=>'YCheck_نشاط_المروجين_'+keys.map(k=>({g:'ممتاز',a:'قليل',r:'بلا_إدخال'}[k])).join('+')+'_'+String((ACT&&ACT.date)||'').replace(/\D+/g,'-')+'.pdf';
function openCatDlg(){ if(!ACT) return; const o=document.createElement('div'); o.id='catDlg';
  o.style.cssText='position:fixed;inset:0;z-index:99999;background:rgba(15,25,50,.78);display:flex;align-items:center;justify-content:center;padding:14px;box-sizing:border-box;direction:rtl;font-family:Cairo,Tahoma,sans-serif';
  o.innerHTML='<div style="background:var(--card,#fff);color:var(--ink,#192E5D);border-radius:16px;padding:16px;width:100%;max-width:380px"><div style="font-weight:900;font-size:17px;margin-bottom:4px">تقرير النشاط حسب الفئة</div><div style="font-size:12px;opacity:.75;margin-bottom:10px">اختر الفئات اللي تبيها في التقرير (اليوم)</div><div id="catBox"></div><div style="display:flex;gap:8px;margin-top:12px"><button type="button" class="btn" id="catDl" style="flex:1;background:#1E9E6A">⬇ تحميل PDF</button><button type="button" class="btn sec" id="catSh" style="flex:1">📤 مشاركة</button></div><button type="button" class="btn ghost" id="catX" style="width:100%;margin-top:8px">إغلاق</button></div>';
  document.body.appendChild(o); const sel=new Set(ACT_CATS.map(c=>c[0]));
  const draw=()=>{ o.querySelector('#catBox').innerHTML=ACT_CATS.map(c=>`<label style="display:flex;align-items:center;gap:10px;padding:10px 8px;border:1px solid var(--line,#dde);border-radius:12px;margin-bottom:6px;cursor:pointer"><input type="checkbox" data-k="${c[0]}" ${sel.has(c[0])?'checked':''} style="width:20px;height:20px;margin:0;padding:0;flex:none"><span style="flex:1;font-weight:800">${c[1]} ${c[2]} <span style="font-weight:600;opacity:.7">(${c[3]})</span></span><b dir="ltr">${catList(c[0]).length}</b></label>`).join(''); o.querySelectorAll('#catBox input').forEach(i=>i.addEventListener('change',()=>{ if(i.checked) sel.add(i.dataset.k); else sel.delete(i.dataset.k); draw(); }));
    const n=ACT_CATS.filter(c=>sel.has(c[0])).reduce((a,c)=>a+catList(c[0]).length,0); o.querySelector('#catDl').disabled=o.querySelector('#catSh').disabled=!sel.size; o.querySelector('#catDl').textContent='⬇ تحميل PDF ('+n+')'; };
  draw(); const close=()=>o.remove(); o.querySelector('#catX').addEventListener('click',close); o.addEventListener('click',e=>{ if(e.target===o) close(); });
  const keys=()=>ACT_CATS.map(c=>c[0]).filter(k=>sel.has(k));
  o.querySelector('#catDl').addEventListener('click',async e=>{ const k=keys(); if(!k.length) return; const b=e.currentTarget, t=b.textContent; b.disabled=true; b.textContent='جارِ التجهيز…'; try{ const d=await wt(catDoc(k)); d.save(catFname(k)); toast('تم تجهيز التقرير ✓'); }catch(err){ toast(shareErr(err)); } finally{ draw(); } });
  o.querySelector('#catSh').addEventListener('click',async e=>{ const k=keys(); if(!k.length) return; const b=e.currentTarget; b.disabled=true; b.textContent='جارِ التجهيز…'; try{ const d=await wt(catDoc(k)); const r=await shareFiles([[d,catFname(k)]],'تقرير نشاط المروجين حسب الفئة — '+(ACT.date||'')); toast(shareMsg(r)); }catch(err){ toast(shareErr(err)); } finally{ b.textContent='📤 مشاركة'; draw(); } });
}
{const b=$('actCatBtn'); if(b) b.addEventListener('click',openCatDlg);}
/* شهادات التميّز */
var CERT_P='week';
var CERT_MORE=false;
function renderCert(){
  if(!ACT) return; const adm=!!(SUP&&SUP.region==='all');
  $('certPer').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.p===CERT_P));
  const k=CERT_P==='week'?'week':'month'; const all=(ACT.proms||[]).filter(p=>p[k]>0).sort((a,b)=>b[k]-a[k]).slice(0,20);
  $('certHint').textContent=(k==='week'?'من '+(ACT.wkFrom||''):'من '+(ACT.moFrom||''))+' إلى '+(ACT.date||'')+' · الترتيب حسب عدد الإدخالات';
  if(!all.length){ $('certList').innerHTML='<div class="empty">ما فيه إدخالات في هذي الفترة</div>'; $('certMore').innerHTML=''; return; }
  const med=['🥇','🥈','🥉'];
  const AV=`<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="24" r="12" fill="currentColor"/><path d="M10 58c2-13 11-20 22-20s20 7 22 20z" fill="currentColor"/></svg>`;
  const pod=[1,0,2].filter(i=>all[i]).map(i=>{ const p=all[i]; return `<div class="pod p${i}"><div class="av"><div class="ring">${AV}</div><span class="md">${i+1}</span></div><b translate="no">${esc(p.name)}</b><div class="pv"><span dir="ltr">${p[k]}</span> إدخال</div>${adm&&p.sup?`<div class="pl" translate="no">${esc(p.sup)}</div>`:''}${adm?`<button class="btn cb" data-i="${i}" style="padding:3px 12px;min-height:0;font-size:12px;line-height:1.5;margin-top:6px;border-radius:999px;white-space:nowrap">🏅 شهادة</button>`:''}<div class="stand">${i+1}</div></div>`; }).join('');
  const rest=all.slice(3), R=CERT_MORE?rest:rest.slice(0,2);
  $('certList').innerHTML=`<div class="podium">${pod}</div>`+R.map((p,j)=>{ const i=j+3; return `<div class="ent certRow"><span class="rk">${i+1}</span><span class="miniav">${AV}</span><div class="nm"><b translate="no">${esc(p.name)}</b><div class="m">${p[k]} إدخال${adm&&p.sup?' · '+esc(p.sup):''}</div></div>${adm?`<button class="btn cb" data-i="${i}" style="padding:3px 12px;min-height:0;font-size:12px;line-height:1.5;margin-top:6px;border-radius:999px;white-space:nowrap">🏅 شهادة</button>`:''}</div>`; }).join('');
  $('certMore').innerHTML= rest.length>2?`<button class="btn ghost moreB">${CERT_MORE?'عرض أقل ▲':'عرض الكل ('+all.length+') ▼'}</button>`:''; const mb=$('certMore').querySelector('.moreB'); if(mb) mb.addEventListener('click',()=>{ CERT_MORE=!CERT_MORE; renderCert(); });
  $('certList').querySelectorAll('.cb').forEach(b=>b.addEventListener('click',async()=>{ const p=all[+b.dataset.i]; b.disabled=true; const t=b.textContent; b.textContent='…';
    const show=async lang=>{ const doc=await certDoc(p,+b.dataset.i,k,lang); certPreview(doc,(lang==='en'?'certificate_':'شهادة_تميز_')+String(p.name).replace(/\\s+/g,'_')+'.pdf',lang,l2=>show(l2).catch(()=>toast('تعذّر تجهيز الشهادة'))); };
    try{ await show('ar'); }catch(e){ toast('تعذّر تجهيز الشهادة — تأكد من النت'); } finally{ b.disabled=false; b.textContent=t; } }));
}
function certPreview(doc,fname,lang,onLang){
  const old=document.getElementById('certPv'); if(old) old.remove();
  const o=document.createElement('div'); o.id='certPv';
  o.style.cssText='position:fixed;inset:0;z-index:99999;background:rgba(15,25,50,.85);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:14px;box-sizing:border-box;direction:rtl;font-family:Cairo,Tahoma,sans-serif';
  const chip=(l,t)=>`<button type="button" data-l="${l}" style="flex:1;padding:8px 14px;border:0;border-radius:999px;font:800 14px Cairo,Tahoma,sans-serif;background:${lang===l?'#F4B731':'rgba(255,255,255,.14)'};color:${lang===l?'#192E5D':'#fff'}">${t}</button>`;
  o.innerHTML='<div style="width:100%;max-width:900px;display:flex;flex-direction:column;align-items:center;gap:12px"><div style="display:flex;gap:8px;width:100%;max-width:300px">'+chip('ar','عربي')+chip('en','English')+'</div><img alt="" style="max-width:100%;width:auto;height:auto;max-height:calc(100vh - 160px);background:#fff;border-radius:10px;box-shadow:0 8px 30px rgba(0,0,0,.45)"><div style="display:flex;gap:10px;width:100%;max-width:420px"><button type="button" id="certPvDl" style="flex:2;padding:12px;border:0;border-radius:12px;background:#1E9E6A;color:#fff;font:800 16px Cairo,Tahoma,sans-serif">⬇ تحميل PDF</button><button type="button" id="certPvX" style="flex:1;padding:12px;border:0;border-radius:12px;background:#fff;color:#192E5D;font:800 16px Cairo,Tahoma,sans-serif">إغلاق</button></div></div>';
  o.querySelector('img').src=doc._img||'';
  document.body.appendChild(o);
  const close=()=>o.remove();
  o.querySelector('#certPvX').addEventListener('click',close);
  o.addEventListener('click',e=>{ if(e.target===o) close(); });
  o.querySelector('#certPvDl').addEventListener('click',()=>{ doc.save(fname); });
  o.querySelectorAll('[data-l]').forEach(b=>b.addEventListener('click',()=>{ if(b.dataset.l!==lang&&onLang) onLang(b.dataset.l); }));
}
async function certDocEn(p,rank,k){
  try{ await document.fonts.load('800 54px Inter'); await document.fonts.load('600 21px Inter'); }catch(e){}
  const host=pdfHost(); const pg=document.createElement('div');
  const place=['1st','2nd','3rd','4th','5th'][rank]||(rank+1)+'th';
  const from=k==='week'?ACT.wkFrom:ACT.moFrom, per=k==='week'?'week':'month';
  const adm=SUP&&SUP.region==='all';
  const scope=adm?'at the region level':'in the team of '+esc(p.sup||SUP.name||'');
  const fs=String(p.name).length>26?30:(String(p.name).length>22?40:54);
  pg.style.cssText='width:1123px;height:794px;background:#fff;position:relative;box-sizing:border-box;padding:30px;overflow:hidden;font-family:Inter,Cairo,Arial,sans-serif;direction:ltr;color:#192E5D';
  pg.innerHTML=`<div style="position:absolute;inset:22px;border:10px solid #192E5D;border-radius:22px"></div>
   <div style="position:absolute;inset:40px;border:3px solid #1E9E6A;border-radius:14px"></div>
   <div style="position:absolute;inset:43px;border-radius:11px;overflow:hidden"><div style="position:absolute;top:0;left:0;width:230px;height:230px;border-radius:0 0 230px 0;background:#E7F5EE;opacity:.7"></div><div style="position:absolute;bottom:0;right:0;width:230px;height:230px;border-radius:230px 0 0 0;background:#E6EBF4;opacity:.8"></div></div>
   <div style="position:relative;height:100%;display:flex;flex-direction:column;align-items:center;padding:42px 90px 0;text-align:center">
    <div style="display:flex;align-items:center"><img src="${LOGO_Y}" style="height:100px;border-radius:22px"></div>
    <div style="font-size:54px;font-weight:800;margin-top:14px;line-height:1.4;letter-spacing:1px">Certificate</div>
    <div style="font-size:22px;margin-top:22px;font-weight:600;line-height:1.6">This certificate is proudly presented to</div>
    <div style="font-size:${fs}px;${fs<=30?'white-space:nowrap;':''}font-weight:800;color:#1E9E6A;margin-top:10px;line-height:1.4;border-bottom:3px solid #F4B731;padding:0 40px 6px" translate="no">${esc(p.name)}</div>
    <div style="font-size:21px;line-height:1.8;margin-top:20px;max-width:900px;font-weight:600">In recognition of outstanding work in expiry-date checking through the YCheck app, ranking <b style="color:#C8961E">${place} place</b> ${scope}<br>during the ${per} from ${esc(from||'')} to ${esc(ACT.date||'')} with <b>${p[k]}</b> entries</div>
    <div style="position:absolute;bottom:70px;left:110px;right:110px;display:flex;justify-content:space-between;align-items:center">
      <div style="text-align:center;width:240px"><div style="border-top:2px solid #192E5D;padding-top:6px;font-size:18px;font-weight:700">Regional Admin</div><div style="font-size:15px;color:#878080">${esc(SUP&&SUP.region!=='all'?SUP.name:'')||'&nbsp;'}</div></div>
      <div style="width:120px;height:120px;border-radius:50%;background:#192E5D;color:#3DDC97;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:18px;white-space:nowrap;line-height:1.2;border:6px solid #F4B731">YCheck ✓</div>
      <div style="text-align:center;width:240px"><div style="border-top:2px solid #192E5D;padding-top:6px;font-size:18px;font-weight:700">Date</div><div style="font-size:15px;color:#878080">${esc(ACT.date||'')}</div></div>
    </div></div>`;
  host.appendChild(pg);
  try{ return await pagesToPdf([pg],true); } finally{ host.remove(); }
}
async function certDoc(p,rank,k,lang){
  if(lang==='en') return certDocEn(p,rank,k);
  const host=pdfHost(); const pg=document.createElement('div');
  const place=['الأول','الثاني','الثالث','الرابع','الخامس'][rank]||'';
  const per=k==='week'?'الأسبوع':'الشهر', from=k==='week'?ACT.wkFrom:ACT.moFrom;
  const scope=SUP&&SUP.region==='all'?'على مستوى المنطقة':'في فريق '+esc(p.sup||SUP.name||'');
  pg.style.cssText='width:1123px;height:794px;background:#fff;position:relative;box-sizing:border-box;padding:30px;overflow:hidden;font-family:Cairo,Tahoma,sans-serif;direction:rtl;color:#192E5D';
  pg.innerHTML=`<div style="position:absolute;inset:22px;border:10px solid #192E5D;border-radius:22px"></div>
   <div style="position:absolute;inset:40px;border:3px solid #1E9E6A;border-radius:14px"></div>
   <div style="position:absolute;inset:43px;border-radius:11px;overflow:hidden"><div style="position:absolute;top:0;left:0;width:230px;height:230px;border-radius:0 0 230px 0;background:#E7F5EE;opacity:.7"></div><div style="position:absolute;bottom:0;right:0;width:230px;height:230px;border-radius:230px 0 0 0;background:#E6EBF4;opacity:.8"></div></div>
   <div style="position:relative;height:100%;display:flex;flex-direction:column;align-items:center;padding:42px 90px 0;text-align:center">
    <div style="display:flex;align-items:center;gap:26px"><img src="${LOGO_Y}" style="height:100px;border-radius:22px"></div>
    <div style="font-size:58px;font-weight:800;margin-top:8px;line-height:1.7">شهادة تميّز</div>
    <div style="font-size:17px;color:#878080;font-weight:700;letter-spacing:3px;font-family:Arial;margin-top:10px;line-height:1.5">CERTIFICATE</div>
    <div style="font-size:24px;margin-top:30px;font-weight:600;line-height:1.7">تُمنح هذه الشهادة إلى</div>
    <div style="font-size:${String(p.name).length>22?40:54}px;font-weight:800;color:#1E9E6A;margin-top:6px;line-height:1.3;border-bottom:3px solid #F4B731;padding:0 40px 6px">${esc(p.name)}</div>
    <div style="font-size:21px;line-height:1.8;margin-top:18px;max-width:960px;font-weight:600">تقديراً لتميّزه في جرد الصلاحيات عبر تطبيق YCheck وحصوله على <b style="color:#C8961E">المركز ${place}</b> ${scope}<br>خلال ${per} من ${esc(from||'')} إلى ${esc(ACT.date||'')} بعدد <b>${p[k]}</b> إدخال</div>
    <div style="position:absolute;bottom:70px;left:110px;right:110px;display:flex;justify-content:space-between;align-items:center">
      <div style="text-align:center;width:240px"><div style="border-top:2px solid #192E5D;padding-top:6px;font-size:18px;font-weight:700">${SUP&&SUP.region==='all'?'مسؤول المنطقة':'المشرف'}</div><div style="font-size:15px;color:#878080">${esc(SUP&&SUP.region!=='all'?SUP.name:'')||'&nbsp;'}</div></div>
      <div style="width:120px;height:120px;border-radius:50%;background:#192E5D;color:#3DDC97;display:flex;flex-direction:column;align-items:center;justify-content:center;font-weight:800;font-size:18px;white-space:nowrap;line-height:1.2;border:6px solid #F4B731">يلا شيك ✓</div>
      <div style="text-align:center;width:240px"><div style="border-top:2px solid #192E5D;padding-top:6px;font-size:18px;font-weight:700">التاريخ</div><div style="font-size:15px;color:#878080">${esc(ACT.date||'')}</div></div>
    </div></div>`;
  host.appendChild(pg);
  try{ return await pagesToPdf([pg],true); } finally{ host.remove(); }
}
$('certPer').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{ CERT_P=b.dataset.p; CERT_MORE=false; renderCert(); }));
$('starReload').addEventListener('click',()=>loadAct(true));


/* ===== متابعة المروجين والأسواق ===== */
var FU=null;
/* ===== متابعة المشرفين (للمسؤول) ===== */
var SF=null;
function ping(a){ try{ if(!SUP) return; const k='ping.'+a, t=Date.now(); if((+LS.get(k,0)||0)>t-600000) return; LS.set(k,t); run('supPing',PIN,SUP.code,a).catch(()=>{}); }catch(_){} }
function sfDays(){ const out=[]; if(!SF) return out; const a=new Date(SF.from+'T12:00:00'), b=new Date(SF.to+'T12:00:00'); for(let d=new Date(a); d<=b; d.setDate(d.getDate()+1)) out.push(d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')); return out; }
function sfCalc(x){
  const L=sfDays(), isFri=dt=>new Date(dt+'T12:00:00').getDay()===5;
  const m=k=>{ const st=new Set((x.days||{})[k]||[]); let ok=0; L.forEach(dt=>{ if(isFri(dt)||st.has(dt)) ok++; }); return [ok,L.length]; };
  const P=FU.proms.filter(p=>p.sup===x.name), K=FU.markets.filter(q=>q.sup===x.name);
  const fl=P.length+K.length, dn=P.filter(p=>p.reason).length+K.filter(q=>q.reason).length;
  const M=[['دخول',...m('login')],['متابعة',...m('follow')],['نشاط',...m('activity')],['تقارير',...m('reports')],['أسباب',dn,fl]];
  const r=M.map(([k,a,b])=>b?a/b:1), sc=Math.round(100*r.reduce((s,v)=>s+v,0)/r.length);
  return {M,r,sc,need:P.length,noR:P.filter(p=>!p.reason).length,mk:K.length};
}
function sfHtml(){
  if(!SF||!(SF.sups||[]).length) return '';
  const rows=SF.sups.map(x=>({x,c:sfCalc(x)})).sort((a,b)=>a.c.sc-b.c.sc);
  const body=rows.map(({x,c})=>{ const [lb,lc,bc]=saLbl(c.sc);
    return `<div class="ent saCard" style="display:block;border-right:5px solid ${lc}"><div class="d"><b translate="no">${esc(x.name)}</b> <span class="badge ${bc}" style="padding:0 8px">${lb} · <span dir="ltr">${c.sc}%</span></span></div>
      <div class="saChk sfChk">${c.M.map(([k,a,b],i)=>`<span class="${c.r[i]>=.7?'y':'n'}">${k} <bdi dir="ltr">${a}/${b}</bdi></span>`).join('')}</div>
      <div class="m">مروجينه <b>${x.team}</b> · يحتاجون متابعة <b>${c.need}</b> · بدون سبب <b>${c.noR}</b> · أسواق بدون إدخال <b>${c.mk}</b> · آخر دخول ${x.last?esc(x.last):'ما دخل'}</div></div>`; }).join('');
  return `<h3 style="margin:14px 0 4px">👔 متابعة المشرفين (${rows.length})</h3><div class="hint" style="margin:0 0 6px">الجمعة إجازة: تُحسب يوم مكتمل ولا تُسجّل على أحد. النسبة = متوسط: دخول، متابعة، نشاط، تقارير، أسباب.</div><div class="list">${body}</div>`;
}
async function fuLoad(){
  const b=$('fuGo'); b.disabled=true; $('fuOut').innerHTML='<div class="hint">جارِ التحميل…</div>';
  try{ FU=await run('followUp',PIN,SUP.code,$('fuDays').value); if(FU&&FU.proms) FU.proms=FU.proms.filter(p=>p&&String(p.name||'').trim()); SF=null; fuRender(); }
  catch(e){ $('fuOut').innerHTML='<div class="hint">تعذّر التحميل: '+esc(errMsg(e))+'</div>'; }
  finally{ b.disabled=false; }
}
var FU_MORE={p:false,m:false};
function fuReasonBox(cur,opts){ return `${cur?`<div class="chips fuCur" style="margin-top:6px"><span class="badge s-ok">السبب: ${esc(cur.reason)}${cur.note?' — '+esc(cur.note):''}</span><span class="hint">${esc(cur.by)} · ${esc(cur.at)}</span> <button class="btn ghost fuEdit" style="padding:2px 8px;font-size:12px">تغيير</button></div>`:''}
  <div class="fuBox ${cur?'hidden':''}"><select class="fuR">${opts}</select><input class="fuN" placeholder="ملاحظة (اختياري)" maxlength="300"><button class="btn fuSave">حفظ</button></div>`; }
var FU_F='all', FU_SUP='';
function fuView(){
  const d=FU, sc=p=>!FU_SUP||p.sup===FU_SUP;
  const P=d.proms.filter(sc), O=d.markets.filter(m=>!m.proms.length&&sc(m));
  const MK=d.markets.filter(sc);
  return {P,O,MK,need:P.filter(p=>!p.reason).length+O.filter(m=>!m.reason).length,done:P.filter(p=>p.reason).length+O.filter(m=>m.reason).length};
}
function fuRender(){
  const d=FU, isAll=SUP&&SUP.region==='all';
  const sups=[...new Set(d.proms.map(p=>p.sup).concat(d.markets.map(m=>m.sup)).filter(Boolean))].sort();
  if(FU_SUP&&!sups.includes(FU_SUP)) FU_SUP='';
  const V=fuView();
  const opts=['<option value="">— اختر السبب —</option>'].concat(d.reasons.map(r=>`<option value="${esc(r)}">${esc(r)}</option>`)).join('');
  const T=[['all',V.P.length,'يحتاج متابعة','#D9443F'],['need',V.need,'بدون سبب','#C8961E'],['done',V.done,'مسجل السبب','#1E9E6A'],['mk',V.MK.length,'بدون إدخال','#2F6FD0']];
  const sum=`${isAll&&sups.length>1?`<select id="fuSupSel" style="margin-top:8px"><option value="">👔 كل المشرفين</option>${sups.map(n=>`<option value="${esc(n)}">${esc(n)}</option>`).join('')}</select>`:''}
    <div class="fuSum">${T.map(([k,v,l,c])=>`<div class="tile ${k===FU_F?'on':''}" data-f="${k}"><div class="n" style="color:${c}">${v}</div><div class="l">${l}</div></div>`).join('')}</div>
    <div class="hint" style="margin:4px 0 8px">${esc(d.from)} ← ${esc(d.to)}</div>
    <div class="fuBtns"><button class="btn sec" id="fuXl">⬇ Excel</button><button class="btn" id="fuPdf">⬇ تقرير PDF</button>${isAll?'<button class="btn" id="fuSend" style="background:#1E9E6A">✉ إرسال للمشرف</button>':''}</div>`;
  let PL=V.P.slice(), showO=true;
  if(FU_F==='need'){ PL=PL.filter(p=>!p.reason); }
  else if(FU_F==='done'){ PL=PL.filter(p=>p.reason); }
  else if(FU_F==='mk'){ PL=PL.filter(p=>p.mkNo&&p.mkNo.length); }
  PL.sort((a,b)=>(a.reason?1:0)-(b.reason?1:0));
  let OL=V.O.filter(m=>FU_F==='need'?!m.reason:FU_F==='done'?!!m.reason:true);
  const pv=FU_MORE.p?PL:PL.slice(0,SHOW_N);
  const pr=pv.map(p=>`<div class="ent fuP ${p.reason?'done':''}" data-emp="${esc(p.emp)}" style="display:block">
      <div class="d"><b translate="no">${esc(p.name)}</b> <span class="hint">${esc(p.emp)} · ${esc(p.city)}${isAll&&p.sup?' · '+esc(p.sup):''}</span></div>
      <div class="chips" style="margin-top:4px">${p.issues.map(x=>`<span class="badge ${/سجل سوق|أبداً/.test(x)?'s-exp':'s-30'}">${esc(x)}</span>`).join('')}</div>
      <div class="m">آخر دخول: ${p.login?esc(p.login):'—'} · آخر إدخال: ${p.lastEntry?esc(p.lastEntry):'—'} · إدخالات الفترة: ${p.count}</div>
      ${p.mkNo&&p.mkNo.length?`<div class="m">🏪 بدون إدخالات: ${p.mkNo.map(esc).join('، ')}</div>`:''}
      ${fuReasonBox(p.reason,opts)}</div>`).join('')||'<div class="empty">✓ ما فيه أحد في هذا الاختيار</div>';
  const mv=FU_MORE.m?OL:OL.slice(0,SHOW_N);
  const mk=mv.map(m=>`<div class="ent fuMk" data-i="${d.markets.indexOf(m)}" style="display:block">
      <div class="d"><b>${esc(m.market)}</b> <span class="hint">${esc(m.city)}${isAll&&m.sup?' · '+esc(m.sup):''}</span></div>
      <div class="m"><span style="color:var(--red)">بدون مروج</span> · آخر إدخال: ${m.lastEntry?esc(m.lastEntry):'ما فيه أبداً'}</div>
      ${fuReasonBox(m.reason,opts)}</div>`).join('');
  const ttl={all:'👤 المروجين',need:'⏳ مطلوب سببهم',done:'✅ تم تسجيل السبب',mk:'🏪 مروجين عندهم أسواق بدون إدخالات'}[FU_F];
  $('fuOut').innerHTML=sum+''+`<h3 style="margin:10px 0 4px">${ttl} (${PL.length})</h3><div class="list">${pr}</div><div id="fuMoreP"></div>`
    +(OL.length?`<h3 style="margin:14px 0 4px">🏪 أسواق بدون مروج (${OL.length})</h3><div class="list">${mk}</div><div id="fuMoreM"></div>`:'');
  moreBtn($('fuMoreP'),PL.length,FU_MORE.p,()=>{ FU_MORE.p=!FU_MORE.p; fuRender(); });
  if($('fuMoreM')) moreBtn($('fuMoreM'),OL.length,FU_MORE.m,()=>{ FU_MORE.m=!FU_MORE.m; fuRender(); });
  $('fuOut').querySelectorAll('.fuSum .tile').forEach(t=>t.addEventListener('click',()=>{ FU_F=t.dataset.f; FU_MORE={p:false,m:false}; fuRender(); }));
  const ss=$('fuSupSel'); if(ss){ ss.value=FU_SUP; ss.addEventListener('change',()=>{ FU_SUP=ss.value; FU_MORE={p:false,m:false}; fuRender(); }); }
  $('fuXl').addEventListener('click',fuXlsx);
  $('fuPdf').addEventListener('click',async e=>{ const b=e.currentTarget; b.disabled=true; const t=b.textContent; b.textContent='جارِ التجهيز…';
    try{ const doc=await fuPdfDoc(FU_SUP); doc.save(fuPdfName(FU_SUP)); toast('تم تجهيز التقرير ✓'); }catch(err){ toast('تعذّر تجهيز الملف — تأكد من النت'); } finally{ b.disabled=false; b.textContent=t; } });
  const sb=$('fuSend'); if(sb) sb.addEventListener('click',async()=>{
    sb.disabled=true; sb.textContent='جارِ تجهيز الملف…';
    try{ const list=FU_SUP?[FU_SUP]:sups; const items=[];
      for(const n of list){ const doc=await wt(fuPdfDoc(n)); items.push([doc,fuPdfName(n)]); }
      const r=await shareFiles(items,'متابعة المروجين والأسواق — '+(FU_SUP||'كل المشرفين')+' ('+d.from+' - '+d.to+')'); toast(shareMsg(r)); }
    catch(err){ toast(shareErr(err)); } finally{ sb.disabled=false; sb.classList.remove('arm'); sb.textContent='✉ إرسال للمشرف'; } });
  const bindBox=(el,save)=>{ const box=el.querySelector('.fuBox'); const ed=el.querySelector('.fuEdit'); if(ed) ed.addEventListener('click',()=>box.classList.toggle('hidden'));
    el.querySelector('.fuSave').addEventListener('click',async e=>{ const r=el.querySelector('.fuR').value, n=el.querySelector('.fuN').value.trim();
      if(!r){ toast('اختر السبب'); return; } if(r==='أخرى'&&!n){ toast('اكتب السبب في الملاحظة'); el.querySelector('.fuN').focus(); return; }
      const b=e.target; b.disabled=true; try{ await save(r,n); toast('✓ تم حفظ السبب'); fuRender(); }catch(err){ toast(errMsg(err)); b.disabled=false; } }); };
  $('fuOut').querySelectorAll('.fuP').forEach(el=>{ const p=FU.proms.find(x=>x.emp===el.dataset.emp); bindBox(el,async(r,n)=>{ p.reason=await run('setPromReason',PIN,SUP.code,p.emp,r,n,FU.days); }); });
  $('fuOut').querySelectorAll('.fuMk').forEach(el=>{ const m=FU.markets[+el.dataset.i]; bindBox(el,async(r,n)=>{ m.reason=await run('setNoEntryReason',PIN,SUP.code,m.market,r,n,FU.days); }); });
}
const fuPdfName=sc=>'YCheck_متابعة_المروجين_'+(sc?String(sc).replace(/\s+/g,'_')+'_':'')+String(FU.to||'').replace(/\D+/g,'-')+'.pdf';
async function fuPdfDoc(scope){
  const d=FU, isAll=!scope&&SUP&&SUP.region==='all', sc=p=>!scope||p.sup===scope;
  const P=d.proms.filter(sc).sort((a,b)=>(a.reason?1:0)-(b.reason?1:0)), O=d.markets.filter(m=>!m.proms.length&&sc(m)), MK=d.markets.filter(sc);
  const need=P.filter(p=>!p.reason).length+O.filter(m=>!m.reason).length;
  const host=pdfHost(); const st=document.createElement('style'); st.textContent=PDF_CSS+'.rs{color:#1C7A48;font-weight:800}.rq{color:#B26A00;font-weight:800}.is{color:#B8322E;font-weight:700}.rw>div{white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;min-width:0}.rw{font-size:11.5px}'; host.appendChild(st);
  const pages=[]; let body; const who=scope?('المشرف: '+scope):(SUP&&SUP.region==='all'?'كل المشرفين':'المشرف: '+(SUP&&SUP.name||''));
  const newPage=()=>{ const pg=document.createElement('div'); pg.className='pg';
    pg.innerHTML=`<div class="ph"><div><p class="t">متابعة المروجين والأسواق</p><div class="s">${esc(who)} · ${esc(d.from)} - ${esc(d.to)} (آخر ${Math.round((new Date(d.to+'T12:00:00')-new Date(d.from+'T12:00:00'))/864e5)+1} يوم)</div></div><div class="lg"><img class="y" src="${LOGO_Y}"></div></div><div class="pb"></div><div class="pf"><b>يلا شيك ✓</b><span>YCheck · ${pages.length+1}</span></div>`;
    host.appendChild(pg); pages.push(pg); body=pg.querySelector('.pb'); };
  const put=(html)=>{ const x=document.createElement('div'); x.innerHTML=html; const el=x.firstElementChild; body.appendChild(el); if(body.scrollHeight>body.clientHeight+1){ el.remove(); newPage(); body.appendChild(el); } return el; };
  newPage();
  put(`<div class="ti"><div style="border-top-color:#D9443F"><b style="color:#D9443F">${P.length}</b><span>مروج يحتاج متابعة</span></div><div style="border-top-color:#C8961E"><b style="color:#8A6400">${need}</b><span>مطلوب سببه</span></div><div style="border-top-color:#1E9E6A"><b style="color:#1E9E6A">${P.length+O.length-need}</b><span>تم تسجيل السبب</span></div><div style="border-top-color:#2F6FD0"><b style="color:#2F6FD0">${MK.length}</b><span>سوق بدون إدخالات</span></div></div>`);
  const sec=(title,color,cols,head,rows)=>{ let o1,o2; const hd=()=>{ o1=put(`<div class="sh" style="background:${color}">${title}</div>`); o2=put(`<div class="rw hd" style="grid-template-columns:${cols}">${head.map(h=>`<div>${h}</div>`).join('')}</div>`); }; hd();
    if(!rows.length){ put('<div class="rw" style="grid-template-columns:1fr;color:#878080">لا يوجد</div>'); return; }
    rows.forEach((r,ri)=>{ const before=pages.length; put(`<div class="rw" style="grid-template-columns:${cols}">${r.map((c,i)=>`<div class="${i===1?'n':'c'}">${c}</div>`).join('')}</div>`); if(pages.length!==before){ const last=body.lastElementChild; last.remove(); const first=ri===0; if(first){ o1.remove(); o2.remove(); } put(`<div class="sh" style="background:${color}">${title}${first?'':' (تابع)'}</div>`); put(`<div class="rw hd" style="grid-template-columns:${cols}">${head.map(h=>`<div>${h}</div>`).join('')}</div>`); body.appendChild(last); } }); };
  const rsn=x=>x.reason?`<span class="rs">${esc(x.reason.reason)}${x.reason.note?' — '+esc(x.reason.note):''}</span>`:'<span class="rq">مطلوب السبب</span>';
  const S=isAll;
  const shortIs=t=>String(t).replace('ما سجّل أي إدخال خلال الفترة','بدون إدخال').replace('ما دخل التطبيق أبداً','ما دخل').replace('أسواق بدون إدخالات','أسواق بدون إدخال');
  const fuDt=v=>{ const m=String(v||'').match(/(\d{4})[-\/](\d{2})[-\/](\d{2})[ T]?(\d{2}:\d{2})?|(\d{1,2})\/(\d{1,2})\s*(\d{2}:\d{2})?/); if(!m) return v||'—'; return '<bdi dir="ltr">'+(m[1]?(m[3]+'-'+m[2]+(m[4]?' '+m[4]:'')):(m[5].padStart(2,'0')+'-'+m[6].padStart(2,'0')+(m[7]?' '+m[7]:'')))+'</bdi>'; };
  sec('المروجين اللي يحتاجون متابعة ('+P.length+')','#192E5D',S?'24px minmax(0,1.5fr) minmax(0,1.3fr) minmax(0,1.35fr) 78px minmax(0,1.3fr) minmax(0,1.3fr)':'24px minmax(0,1.6fr) minmax(0,1.6fr) 78px minmax(0,1.5fr) minmax(0,1.5fr)',['#','المروج'].concat(S?['المشرف']:[],['الملاحظة','آخر إدخال','أسواق بدون إدخالات','السبب']),
    P.map((p,i)=>[i+1,esc(p.name)].concat(S?[esc(p.sup)]:[],['<span class="is">'+esc(p.issues.map(shortIs).join(' · '))+'</span>',fuDt(p.lastEntry),esc((p.mkNo||[]).join('، '))||'—',rsn(p)])));
  if(O.length) sec('أسواق بدون مروج ('+O.length+')','#D9443F',S?'24px minmax(0,2fr) minmax(0,1.3fr) 90px minmax(0,1.6fr)':'24px minmax(0,2.4fr) 90px minmax(0,2fr)',['#','السوق'].concat(S?['المشرف']:[],['آخر إدخال','السبب']),O.map((m,i)=>[i+1,esc(m.market)].concat(S?[esc(m.sup)]:[],[m.lastEntry?fuDt(m.lastEntry):'ما فيه أبداً',rsn(m)])));
  try{ return await pagesToPdf(pages,false); } finally{ host.remove(); }
}
/* ملفات Excel باللغتين: كل نص عربي له ترجمة يطلع "عربي / English" */
function xlEn_(v){ const t=String(v).replace(I18RE, m=>I18N[m]).replace(/،/g,',').replace(/؟/g,'?'); return (t!==v && !ARX.test(t)) ? t : ''; }
function xlLang(){
  return new Promise(res=>{
    const last=LS.get('xlLang','bi');
    const ov=document.createElement('div');
    ov.style.cssText='position:fixed;inset:0;background:rgba(10,16,27,.55);z-index:9999;display:flex;align-items:flex-end;justify-content:center';
    const opt=(k,t,e)=>`<button class="btn ${k===last?'':'sec'}" data-k="${k}" style="width:100%;margin-top:8px;padding:12px;font-size:16px">${t}<div style="font-size:12px;opacity:.8;font-weight:400">${e}</div></button>`;
    ov.innerHTML=`<div style="background:var(--card,#fff);color:inherit;width:100%;max-width:460px;border-radius:18px 18px 0 0;padding:18px 16px 22px;box-shadow:0 -10px 30px rgba(0,0,0,.25)">
      <div style="font-weight:800;font-size:17px">لغة الملف</div><div class="hint">اختر اللغة قبل التنزيل</div>
      ${opt('ar','عربي','العناوين والحالات بالعربي')}${opt('en','English','Headers and statuses in English')}${opt('bi','عربي + English','اللغتين مع بعض')}
      <button class="btn ghost" data-k="" style="width:100%;margin-top:10px">إلغاء</button></div>`;
    ov.addEventListener('click',e=>{ const b=e.target.closest('[data-k]'); if(!b && e.target!==ov) return; const k=b?b.dataset.k:''; if(k) LS.set('xlLang',k); ov.remove(); res(k||null); });
    document.body.appendChild(ov);
  });
}
function xlBi(wb,mode){
  mode=mode||'bi'; if(mode==='ar') return;
  const two=(v,e)=>mode==='en'?e:v+' / '+e;
  const ren=[];
  wb.eachSheet(ws=>{ const en=xlEn_(ws.name); if(en){ const n=(mode==='en'?en:ws.name+' | '+en).replace(/[\\\/\?\*\[\]:]/g,'-').slice(0,mode==='en'?31:99); if(n.length<=31) ren.push([ws,ws.name,n]); } });
  const biF=f=>{ f=f.replace(/"([^"]*[؀-ۿ][^"]*)"/g,(m,x)=>{ const e=xlEn_(x); return e?'"'+two(x,e)+'"':m; });
    ren.forEach(([,o,n])=>{ f=f.split("'"+o+"'!").join("'"+n+"'!").split(o+'!').join("'"+n+"'!"); }); return f; };
  wb.eachSheet(ws=>{
    const hdr=ws.views && ws.views[0] && ws.views[0].ySplit===1;
    if(mode==='en' && ws.views) ws.views=ws.views.map(v=>Object.assign({},v,{rightToLeft:false}));
    ws.eachRow((row,rn)=>{ row.eachCell(c=>{ const v=c.value;
      if(v && typeof v==='object' && v.formula){ let r=v.result; if(typeof r==='string' && ARX.test(r)){ const e=xlEn_(r); if(e) r=two(r,e); } c.value={formula:biF(v.formula),result:r}; return; }
      if(typeof v!=='string' || !ARX.test(v)) return; const e=xlEn_(v); if(!e) return;
      if(rn===1 && hdr && mode==='bi'){ c.value=v+'\n'+e; c.alignment=Object.assign({},c.alignment||{},{wrapText:true,vertical:'middle',horizontal:'center'}); row.height=Math.max(row.height||0,40); }
      else c.value=two(v,e); }); });
  });
  ren.forEach(([ws,,n])=>{ ws.name=n; });
}
async function fuXlsx(){
  if(!FU) return;
  try{ await loadExcelJS(); }catch(e){ toast('تعذّر التحميل — تأكد من النت'); return; }
  const wb=new ExcelJS.Workbook(); wb.creator='YCheck';
  const hdr=ws=>{ const h=ws.getRow(1); h.height=26; h.eachCell(c=>{ c.font={bold:true,color:{argb:'FFFFFFFF'},name:'Arial'}; c.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FF192E5D'}}; c.alignment={vertical:'middle',horizontal:'center',wrapText:true}; }); };
  const body=ws=>ws.eachRow((row,n)=>{ if(n>1) row.eachCell({includeEmpty:true},c=>{ c.font={name:'Arial',size:10}; c.alignment={vertical:'middle',horizontal:'center',wrapText:true}; c.border={bottom:{style:'thin',color:{argb:'FFE3E6EC'}}}; }); });
  const a=wb.addWorksheet('المروجين',{views:[{rightToLeft:true,state:'frozen',ySplit:1}]});
  a.columns=[{header:'المروج',width:24},{header:'الرقم',width:12},{header:'المدينة',width:12},{header:'المشرف',width:22},{header:'الملاحظة',width:34},{header:'السبب',width:30},{header:'آخر دخول',width:18},{header:'آخر إدخال',width:14},{header:'إدخالات الفترة',width:12},{header:'الأسواق',width:40}];
  FU.proms.forEach(p=>a.addRow([p.name,p.emp,p.city,p.sup,p.issues.join(' · '),p.reason?p.reason.reason+(p.reason.note?' — '+p.reason.note:''):'مطلوب السبب',p.login||'—',p.lastEntry||'—',p.count,p.mk.join('، ')||'—']));
  body(a); hdr(a); a.autoFilter={from:{row:1,column:1},to:{row:1,column:10}};
  const b=wb.addWorksheet('أسواق بدون إدخالات',{views:[{rightToLeft:true,state:'frozen',ySplit:1}]});
  b.columns=[{header:'السوق',width:30},{header:'المدينة',width:12},{header:'المشرف',width:22},{header:'المروج',width:30},{header:'آخر إدخال',width:14},{header:'السبب',width:28},{header:'ملاحظة',width:30},{header:'بواسطة',width:18}];
  FU.markets.forEach(m=>{ const r=b.addRow([m.market,m.city,m.sup,m.proms.join('، ')||'بدون مروج',m.lastEntry||'ما فيه أبداً',m.reason?m.reason.reason:'مطلوب السبب',m.reason?m.reason.note:'',m.reason?m.reason.by:'']); if(!m.reason) r.getCell(6).font={bold:true,color:{argb:'FFB26A00'},name:'Arial',size:10}; });
  body(b); hdr(b); b.autoFilter={from:{row:1,column:1},to:{row:1,column:8}};
  b.eachRow((row,n)=>{ if(n>1&&!FU.markets[n-2].reason) row.getCell(6).font={bold:true,color:{argb:'FFB26A00'},name:'Arial',size:10}; });
  const XL=await xlLang(); if(!XL) return; xlBi(wb,XL); const buf=await wb.xlsx.writeBuffer();
  const url=URL.createObjectURL(new Blob([buf],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}));
  const el=document.createElement('a'); el.href=url; el.download=('متابعة_المروجين_والأسواق_'+FU.to.replace(/\D+/g,'-')+'.xlsx'); document.body.appendChild(el); el.click(); el.remove(); setTimeout(()=>URL.revokeObjectURL(url),4000);
}
$('fuGo').addEventListener('click',fuLoad);

setInterval(()=>{ if(SUP && !document.hidden) loadMkReqs(); },60000);

// ---------- supervisor dashboard ----------
let SD=[], sdBucket='';
const sdOpt=(sel,vals,label)=>{ const cur=$(sel).value; $(sel).innerHTML=`<option value="">${label}</option>`+[...new Set(vals)].filter(Boolean).sort((a,b)=>String(a).localeCompare(String(b),'ar')).map(v=>`<option>${esc(v)}</option>`).join(''); $(sel).value=cur; };
async function loadSupDash(){
  if(!SUP) return;
  $('sdCount').textContent='جارِ التحميل…';
  try{
    SD = await run('getSupEntries', PIN, SUP.code) || [];
    $('sdPdf').classList.toggle('hidden', !PERMS.pdf); $('sdPdfDays').classList.toggle('hidden', !PERMS.pdf);
    sdOpt('sdSup', SD.map(e=>e.supervisor),'كل المشرفين');
    sdOpt('sdCust', SD.map(e=>custOf(e.market)),'كل العملاء'); $('sdCust').classList.toggle('hidden', !SD.some(e=>custOf(e.market)));
    sdMkOpts();
    sdOpt('sdCat', SD.map(e=>e.cat),'كل الفئات');
    sdOpt('sdProm', SD.map(e=>e.promoter),'كل المروجين');
    renderSupDash();
  }catch(e){ const msg=String(e&&e.message||e).replace(/^Error:\s*/,''); $('sdCount').textContent='تعذّر التحميل: '+msg.slice(0,80); if(/رمز المشرف غير صحيح|انتهت جلسة/.test(msg) && window.SUPMODE) supLogout(); }
}
const custOf=m=>{ const x=MARKETS.find(y=>y.m===m); return x? String(x.cu||'').trim() : ''; };
function sdMkOpts(){ const cu=$('sdCust').value; sdOpt('sdMarket', SD.filter(e=>!cu||custOf(e.market)===cu).map(e=>e.market), cu? 'كل أسواق '+cu : 'كل الأسواق'); }
function sdBase(){
  const cu=$('sdCust').value, s=$('sdSup').value, m=$('sdMarket').value, c=$('sdCat').value, p=$('sdProm').value, t=norm($('sdText').value);
  const per=$('sdPeriod').value; let from='', to='';
  if(per==='custom'){ from=$('sdFrom').value; to=$('sdTo').value; }
  else if(per){ const d=new Date(); d.setDate(d.getDate()-Number(per)); from=d.toISOString().slice(0,10); }
  const within=$('sdWithin').value;
  let r=SD.filter(e=>(!cu||custOf(e.market)===cu)&&(!s||e.supervisor===s)&&(!m||e.market===m)&&(!c||e.cat===c)&&(!p||e.promoter===p)
    &&(!from||String(e.createdAt).slice(0,10)>=from)&&(!to||String(e.createdAt).slice(0,10)<=to)
    &&(!within||((d)=>Number.isFinite(d)&&(within==='0'?d<0:d<=Number(within)))(expiryDisplayDays(e.expiry)))
    &&(!t||norm([e.desc,e.sku,e.promoter,e.market,e.batch,e.pieceBc,e.city].join(' ')).includes(t)));
  const so=$('sdSort').value;
  r.sort(so==='new'? (a,b)=>String(b.createdAt).localeCompare(String(a.createdAt))
        : so==='market'? (a,b)=>String(a.market).localeCompare(String(b.market),'ar')||String(a.expiry).localeCompare(String(b.expiry))
        : (a,b)=>String(a.expiry).localeCompare(String(b.expiry)));
  return r;
}
const sdFiltered=()=>sdBase().filter(e=>!sdBucket||expiryBand(expiryDisplayDays(e.expiry))===sdBucket);
function renderSupDash(){
  $('sdDates').classList.toggle('hidden',$('sdPeriod').value!=='custom');
  const base=sdBase();
  $('sdTiles').innerHTML=BUCKETS.map(b=>`<div class="tile ${sdBucket===b.k?'on':''}" data-k="${b.k}"><div class="n" style="color:var(--${b.col})">${base.filter(e=>expiryBand(expiryDisplayDays(e.expiry))===b.k).length}</div><div class="l">${b.name}</div></div>`).join('');
  $('sdTiles').querySelectorAll('.tile').forEach(t=>t.addEventListener('click',()=>{ sdBucket=sdBucket===t.dataset.k?'':t.dataset.k; renderSupDash(); }));
  const f=sdFiltered();
  $('sdCount').textContent=f.length+' إدخال'+(f.length>400?' (يُعرض أول 400 — التحميل يشمل الكل)':'');
  if(!f.length){ $('sdBody').innerHTML='<tr><td colspan="12" class="empty">لا توجد إدخالات.</td></tr>'; return; }
  $('sdBody').innerHTML=f.slice(0,400).map(e=>{ const d=expiryDisplayDays(e.expiry); return `<tr>
    <td>${badge(d)}</td><td>${d??'–'}</td><td>${d===null?'–':esc(e.expiry)}</td><td>${esc(e.market)}</td><td>${esc(e.supervisor)}</td>
    <td class="ltr">${itn(e.desc,e.sku)}</td><td>${esc(e.sku)}</td><td>${esc(e.batch)}</td><td>${e.cs}</td><td>${e.ou}</td><td>${e.pc}</td>
    <td>${esc(e.promoter)}</td><td>${fmtDT(e.createdAt)}</td><td style="white-space:nowrap">${e.id&&PERMS.edit?`<button class="del edt" data-id="${esc(e.id)}" style="color:var(--nt);border-color:var(--line);margin-inline-end:4px">تعديل</button>`:''}${e.id&&(d<0||PERMS.del)?`<button class="del" data-id="${esc(e.id)}">حذف</button>`:''}</td></tr>`; }).join('');
  $('sdBody').querySelectorAll('.edt').forEach(btn=>btn.addEventListener('click',()=>sdEditRow(btn)));
  $('sdBody').querySelectorAll('.del:not(.edt)').forEach(btn=>btn.addEventListener('click',async()=>{
    if(!btn.classList.contains('arm')){ btn.classList.add('arm'); btn.textContent='تأكيد'; setTimeout(()=>{ if(!btn.disabled){btn.classList.remove('arm');btn.textContent='حذف';} },3000); return; }
    const rs=await askReason('سبب حذف الصنف'); if(!rs){ btn.classList.remove('arm'); btn.textContent='حذف'; return; }
    btn.disabled=true; btn.textContent='…';
    try{ await run(PERMS.del?'supDeleteEntry':'deleteExpired',PIN,SUP.code,btn.dataset.id,rs.reason,rs.note); SD=SD.filter(x=>x.id!==btn.dataset.id); renderSupDash(); toast('تم حذف الصنف ✓'); }
    catch(e){ const msg=String(e&&e.message||e).replace(/^Error:\s*/,''); toast(msg.slice(0,70)); btn.disabled=false; btn.classList.remove('arm'); btn.textContent='حذف'; if(/انتهت جلسة/.test(msg)) supLogout(); }
  }));
}
function sdEditRow(btn){
  const tr=btn.closest('tr'); const nx=tr.nextElementSibling; if(nx&&nx.classList.contains('edrow')){ nx.remove(); return; }
  document.querySelectorAll('#sdBody .edrow').forEach(x=>x.remove());
  const e=SD.find(x=>x.id===btn.dataset.id); if(!e) return;
  const r=document.createElement('tr'); r.className='edrow';
  r.innerHTML=`<td colspan="14" style="background:var(--bg2,#F4F6FA)"><div style="display:flex;flex-wrap:wrap;gap:8px;align-items:flex-end;position:sticky;right:8px;max-width:calc(100vw - 70px)">
    <div><label class="hint">تاريخ الانتهاء</label><input type="date" data-f="expiry" value="${esc(e.expiry)}" style="width:auto"></div>
    <div><label class="hint">التشغيلة</label><input data-f="batch" value="${esc(e.batch)}" style="width:130px"></div>
    <div><label class="hint">كرتون</label><input type="number" min="0" data-f="cs" value="${e.cs}" style="width:70px"></div>
    <div><label class="hint">أوتر</label><input type="number" min="0" data-f="ou" value="${e.ou}" style="width:70px"></div>
    <div><label class="hint">حبة</label><input type="number" min="0" data-f="pc" value="${e.pc}" style="width:70px"></div>
    <div><label class="hint">سبب التعديل</label><select data-f="why" style="width:auto"><option value="خطأ إدخال">خطأ إدخال</option><option value="تصحيح كمية">تصحيح كمية</option><option value="تصحيح تاريخ">تصحيح تاريخ</option><option value="أخرى">أخرى</option></select></div>
    <button class="btn" data-a="save">حفظ التعديل</button><button class="btn ghost" data-a="x">إلغاء</button></div></td>`;
  tr.after(r);
  r.querySelector('[data-a=x]').addEventListener('click',()=>r.remove());
  r.querySelector('[data-a=save]').addEventListener('click',async ev=>{
    const g=k=>r.querySelector(`[data-f=${k}]`).value; const f={expiry:g('expiry'),batch:g('batch'),cs:g('cs'),ou:g('ou'),pc:g('pc')};
    if(!/^\d{4}-\d{2}-\d{2}$/.test(f.expiry)){ toast('اكتب تاريخ انتهاء صحيح'); return; }
    const b=ev.target; b.disabled=true; b.textContent='…';
    try{ await run('supUpdateEntry',PIN,SUP.code,e.id,f,g('why')); Object.assign(e,{expiry:f.expiry,batch:f.batch,cs:+f.cs||0,ou:+f.ou||0,pc:+f.pc||0}); renderSupDash(); toast('تم حفظ التعديل ✓'); }
    catch(x){ b.disabled=false; b.textContent='حفظ التعديل'; toast(String(x&&x.message||x).replace(/^Error:\s*/,'').slice(0,70)); }
  });
}
['sdText','sdSup','sdMarket','sdCat','sdProm','sdPeriod','sdFrom','sdTo','sdWithin','sdSort'].forEach(id=>$(id).addEventListener('input',renderSupDash));
$('sdCust').addEventListener('input',()=>{ sdMkOpts(); renderSupDash(); });
$('sdReload').addEventListener('click',loadSupDash);
let xlP=null;
const loadExcelJS=()=>{ if(window.ExcelJS) return Promise.resolve(); if(!xlP) xlP=new Promise((res,rej)=>{ const s=document.createElement('script'); s.src='\/lib\/exceljs.min.js'; s.onload=res; s.onerror=()=>{xlP=null;rej();}; document.head.appendChild(s); }); return xlP; };
$('sdExport').addEventListener('click',async()=>{
  const rows=sdFiltered(); if(!rows.length){ toast('لا توجد بيانات للتحميل'); return; }
  const b=$('sdExport'); b.disabled=true; b.textContent='جارِ التجهيز…';
  try{ await loadExcelJS(); await sdXlsx(rows); }catch(e){ toast('تعذّر التحميل — تأكد من النت'); }
  finally{ b.disabled=false; b.textContent='تحميل Excel'; }
});
// ---------- special requests (supervisor) ----------
let SPT=null, SPR=[], SPM=new Set(), SPE=new Set(), SPO=[];
const SPCOLS=[['market','السوق',26],['city','المدينة',11],['supervisor','المشرف',16],['promoter','المروج',16],['emp','الرقم الشخصي',11],['cat','الفئة',13],['sku','SKU',11],['desc','وصف الصنف',42],['pieceBc','باركود الحبة',16],['caseBc','باركود الكرتون',16],['batch','رقم التشغيلة',13],['expiry','تاريخ الانتهاء',13],['days','الأيام المتبقية',11],['status','الحالة',14],['cs','كرتون',8],['ou','أوتر',8],['pc','حبة',8],['notes','ملاحظات',22],['createdAt','تاريخ الإدخال',16]];
async function spOpen(){
  const cs=regionCities(), cur=$('spCity').value;
  if(!$('spCity').options.length || cur && !cs.includes(cur)) $('spCity').innerHTML=cs.map(c=>`<option>${esc(c)}</option>`).join('');
  if(!cur && SUP && SUP.region!=='all'){ const mine=MARKETS.find(m=>String(m.s).trim().toLowerCase()===String(SUP.name).trim().toLowerCase()); if(mine) $('spCity').value=mine.c; }
  if(!$('spFrom').value){ $('spFrom').value=todayStr(); $('spTo').value=todayStr(); }
  spRenderForm();
  if(!SPT){ $('spPrList').innerHTML='<div class="empty">جارِ التحميل…</div>'; try{ SPT=await run('spTeam',PIN,SUP.code)||[]; }catch(e){ SPT=null; $('spPrList').innerHTML='<div class="empty">'+esc(errMsg(e))+'</div>'; return; } spRenderForm(); }
  spLoad();
}
function spRenderForm(){
  const city=$('spCity').value, q=norm($('spMkQ').value), pq=norm($('spPrQ').value);
  const mks=MARKETS.filter(m=>m.c===city);
  [...SPM].forEach(m=>{ if(!mks.some(x=>x.m===m)) SPM.delete(m); });
  const vis=mks.filter(m=>!q||norm([m.m,m.s,m.ch,m.cu].join(' ')).includes(q)).sort((a,b)=>(SPM.has(b.m)-SPM.has(a.m))||String(a.m).localeCompare(String(b.m),'ar')).slice(0,120);
  $('spMkN').textContent='('+SPM.size+' محدد)';
  $('spMkList').innerHTML=vis.map((m,i)=>`<div class="mk ${SPM.has(m.m)?'on':''}" data-i="${i}">${SPM.has(m.m)?'☑':'☐'} <b>${esc(m.m)}</b><br><small>${[m.ch,m.s].filter(Boolean).map(esc).join(' · ')}</small></div>`).join('')||'<div class="mk" style="cursor:default;color:var(--muted)">لا يوجد سوق مطابق</div>';
  $('spMkList').querySelectorAll('.mk[data-i]').forEach(el=>el.addEventListener('click',()=>{ const m=vis[+el.dataset.i].m; SPM.has(m)?SPM.delete(m):SPM.add(m); spRenderForm(); }));
  $('spMkAll').onclick=()=>{ vis.forEach(m=>SPM.add(m.m)); spRenderForm(); };
  $('spOutList').innerHTML=SPO.map((m,i)=>`<span class="chip">${esc(m)} <button data-i="${i}" style="border:0;background:none;color:var(--red);cursor:pointer;font-weight:900">×</button></span>`).join('');
  $('spOutList').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{ SPO.splice(+b.dataset.i,1); spRenderForm(); }));
  if(!SPT) return;
  const team=SPT.filter(p=>p.city===city);
  [...SPE].forEach(e=>{ if(!team.some(p=>p.emp===e)) SPE.delete(e); });
  const me=String(SUP&&SUP.name||'').trim().toLowerCase();
  const pv=team.filter(p=>!pq||norm([p.name,p.emp,p.sup].join(' ')).includes(pq)).sort((a,b)=>(SPE.has(b.emp)-SPE.has(a.emp))||((a.sup.trim().toLowerCase()===me?0:1)-(b.sup.trim().toLowerCase()===me?0:1))||String(a.name).localeCompare(String(b.name),'ar'));
  $('spPrN').textContent='('+SPE.size+' محدد)';
  $('spPrList').innerHTML=pv.map((p,i)=>{ const other=SUP.region!=='all'&&p.sup.trim().toLowerCase()!==me; return `<div class="mk ${SPE.has(p.emp)?'on':''}" data-i="${i}">${SPE.has(p.emp)?'☑':'☐'} <b>${esc(p.name)}</b> ${other?'<span class="badge s-90" style="padding:0 8px">فريق مشرف آخر</span>':''}<br><small>رقم ${esc(p.emp)} · المشرف: ${esc(p.sup||'—')}</small></div>`; }).join('')||'<div class="mk" style="cursor:default;color:var(--muted)">لا يوجد مروجين في هذه المدينة</div>';
  $('spPrList').querySelectorAll('.mk[data-i]').forEach(el=>el.addEventListener('click',()=>{ const e=pv[+el.dataset.i].emp; SPE.has(e)?SPE.delete(e):SPE.add(e); spRenderForm(); }));
}
['spMkQ','spPrQ'].forEach(id=>$(id).addEventListener('input',spRenderForm));
$('spCity').addEventListener('change',()=>{ SPM.clear(); SPE.clear(); spRenderForm(); });
const spAddOut=()=>{ const v=$('spOutIn').value.replace(/\s+/g,' ').trim(); if(!v) return; if(MARKETS.some(m=>norm(m.m)===norm(v))){ toast('هذا السوق موجود في القائمة — اختره من فوق'); return; } if(!SPO.some(x=>norm(x)===norm(v))) SPO.push(v); $('spOutIn').value=''; spRenderForm(); };
$('spOutAdd').addEventListener('click',spAddOut);
$('spOutIn').addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); spAddOut(); } });
$('spSend').addEventListener('click',async()=>{
  const msg=$('spMsg'); msg.className='hint err';
  if(!SPM.size && !SPO.length) return msg.textContent='اختر سوق واحد على الأقل (موجود أو خارج التغطية)';
  if(!SPE.size) return msg.textContent='اختر المروجين اللي بيجردون';
  if($('spTo').value < $('spFrom').value) return msg.textContent='تاريخ النهاية قبل البداية';
  const b=$('spSend'); b.disabled=true; b.textContent='جارِ الإرسال…';
  try{ await run('spCreate',PIN,SUP.code,{city:$('spCity').value,title:$('spTitle').value,from:$('spFrom').value,to:$('spTo').value,markets:[...SPM],out:SPO,emps:[...SPE],note:$('spNote').value});
    SPM.clear(); SPE.clear(); SPO=[]; $('spNote').value=''; spRenderForm(); msg.className='hint ok'; msg.textContent='✓ أُرسل الطلب للمسؤول — يوصلك إيميل بعد القرار'; spLoad(); }
  catch(e){ msg.textContent=errMsg(e); }
  finally{ b.disabled=false; b.textContent='إرسال الطلب للمسؤول'; }
});
async function spLoad(){ if(!SUP) return; try{ SPR=await run('spList',PIN,SUP.code)||[]; }catch(e){ SPR=[]; } spRenderList(); }
$('spReload').addEventListener('click',spLoad);
const spStCls={'معلق':'s-60','موافق':'s-ok','مرفوض':'s-exp','منتهي':'s-90'};
function spRenderList(){
  const isAll=SUP&&SUP.region==='all', pend=SPR.filter(r=>r.status==='معلق').length;
  $('spReqN').textContent=pend; $('spReqN').classList.toggle('hidden',!(isAll&&pend));
  $('spCount').textContent='('+SPR.length+')';
  const sel=LS.get('spCols',null)||SPCOLS.map(c=>c[0]);
  const few=(a,n)=>a.length<=n?a.map(esc).join('، '):a.slice(0,n).map(esc).join('، ')+' و'+(a.length-n)+' غيرها';
  $('spList').innerHTML=SPR.map(r=>`<div class="ent" data-id="${esc(r.id)}" style="display:block">
    <div class="d"><b>${esc(r.title)}</b> · ${esc(r.city)} <span class="badge ${spStCls[r.status]||''}">${esc(r.status)}</span> <span class="hint">${esc(r.id)}</span></div>
    <div class="m">${isAll?'المشرف: <b>'+esc(r.sup)+'</b> · ':''}الفترة: ${esc(r.from)} ← ${esc(r.to)} · طُلب ${esc(r.created)}</div>
    <div class="m">الأسواق (${r.markets.length}): ${r.markets.length?few(r.markets,4):'—'}</div>
    ${r.out&&r.out.length?`<div class="m">خارج التغطية (${r.out.length}): ${few(r.out,4)}</div>`:''}
    <div class="m">المروجين (${r.names.length}): ${few(r.names,6)}</div>
    ${r.note?`<div class="m">ملاحظات: ${esc(r.note)}</div>`:''}
    <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px">
      ${isAll&&r.status==='معلق'?'<button class="btn spOk" style="padding:6px 16px">✓ موافقة</button><button class="btn sec spNo" style="padding:6px 16px">✗ رفض</button>':''}
      ${r.status==='موافق'?'<button class="btn ghost spEnd" style="padding:4px 12px;color:var(--red)">إنهاء الطلب</button>':''}
      ${r.status==='موافق'||r.status==='منتهي'?'<button class="btn sec spXl" style="padding:4px 12px">تحميل Excel</button>':''}
    </div>
    <div class="spCols hidden" style="border:1px solid var(--line);border-radius:10px;padding:8px;margin-top:6px">
      <div class="hint" style="margin-bottom:4px">اختر الخانات اللي تبغاها في الملف:</div>
      <div class="chips">${SPCOLS.map(c=>`<label class="chip" style="display:inline-flex;gap:4px;align-items:center;margin:0;font-weight:400"><input type="checkbox" value="${c[0]}" ${sel.includes(c[0])?'checked':''} style="width:16px;height:16px"> ${esc(c[1])}</label>`).join('')}</div>
      <div style="display:flex;gap:6px;margin-top:8px"><button class="btn spGo" style="padding:6px 16px">⬇ تحميل</button><button class="btn ghost spAllC" style="padding:4px 10px">الكل</button><button class="btn ghost spNoneC" style="padding:4px 10px">لا شيء</button></div>
    </div>
  </div>`).join('')||'<div class="empty">لا توجد طلبات.</div>';
  $('spList').querySelectorAll('.ent[data-id]').forEach(el=>{
    const r=SPR.find(x=>x.id===el.dataset.id), q=c=>el.querySelector(c);
    const dec=async ok=>{ el.querySelectorAll('button').forEach(x=>x.disabled=true);
      try{ r.status=await run('spDecide',PIN,SUP.code,r.id,ok); toast(ok?'✓ تمت الموافقة — الأسواق ظهرت عند المروجين':'تم رفض الطلب'); spRenderList(); }
      catch(e){ toast(errMsg(e)); el.querySelectorAll('button').forEach(x=>x.disabled=false); } };
    if(q('.spOk')){ q('.spOk').addEventListener('click',()=>dec(true)); q('.spNo').addEventListener('click',()=>dec(false)); }
    const eb=q('.spEnd');
    if(eb) eb.addEventListener('click',async()=>{
      if(!eb.classList.contains('arm')){ eb.classList.add('arm'); eb.textContent='متأكد؟ الأسواق تختفي عند المروجين'; setTimeout(()=>{ if(!eb.disabled){ eb.classList.remove('arm'); eb.textContent='إنهاء الطلب'; } },4000); return; }
      eb.disabled=true; try{ r.status=await run('spClose',PIN,SUP.code,r.id); toast('تم إنهاء الطلب'); spRenderList(); }catch(e){ toast(errMsg(e)); eb.disabled=false; }
    });
    const xb=q('.spXl'); if(!xb) return;
    const box=q('.spCols'), boxes=()=>[...box.querySelectorAll('input[type=checkbox]')];
    xb.addEventListener('click',()=>box.classList.toggle('hidden'));
    q('.spAllC').addEventListener('click',()=>boxes().forEach(c=>c.checked=true));
    q('.spNoneC').addEventListener('click',()=>boxes().forEach(c=>c.checked=false));
    q('.spGo').addEventListener('click',async e=>{
      const cols=boxes().filter(c=>c.checked).map(c=>c.value); if(!cols.length){ toast('اختر خانة وحدة على الأقل'); return; }
      LS.set('spCols',cols); const b=e.target; b.disabled=true; b.textContent='جارِ التجهيز…';
      try{ const rows=await run('spData',PIN,SUP.code,r.id)||[]; if(!rows.length){ toast('لا توجد بيانات للتحميل'); return; } await loadExcelJS(); await spXlsx(r,rows,cols); toast('تم تجهيز الملف ✓'); }
      catch(err){ toast(errMsg(err)||'تعذّر التحميل — تأكد من النت'); }
      finally{ b.disabled=false; b.textContent='⬇ تحميل'; }
    });
  });
}
async function spXlsx(r,rows,cols){
  const wb=new ExcelJS.Workbook(); wb.creator='Expiry Tracker';
  const NAVY='FF1F2F4F', defs=SPCOLS.filter(c=>cols.includes(c[0]));
  const hdr=ws=>{ const h=ws.getRow(1); h.height=26; h.eachCell(c=>{ c.font={bold:true,color:{argb:'FFFFFFFF'},name:'Arial'}; c.fill={type:'pattern',pattern:'solid',fgColor:{argb:NAVY}}; c.alignment={vertical:'middle',horizontal:'center',wrapText:true}; }); };
  const ws=wb.addWorksheet(String(r.title||'جرد').slice(0,28),{views:[{rightToLeft:true,state:'frozen',ySplit:1}]});
  ws.columns=defs.map(c=>({header:c[1],key:c[0],width:c[2]}));
  const statName=d=>d==null?'':bucketOf(d).name;
  rows.forEach(e=>{ const d=daysLeft(e.expiry); const o={};
    defs.forEach(([k])=>{ o[k]= k==='expiry'? (e.expiry?new Date(e.expiry+'T00:00:00Z'):'') : k==='createdAt'? (e.createdAt?new Date(e.createdAt):'') : k==='days'? d : k==='status'? statName(d) : (e[k]==null?'':e[k]); });
    ws.addRow(o); });
  if(cols.includes('expiry')) ws.getColumn('expiry').numFmt='dd/mm/yyyy';
  if(cols.includes('createdAt')) ws.getColumn('createdAt').numFmt='dd/mm/yyyy hh:mm';
  ws.eachRow((row,n)=>{ if(n>1) row.eachCell({includeEmpty:true},c=>{ c.font={name:'Arial',size:10}; c.alignment={vertical:'middle',horizontal:'center'}; c.border={bottom:{style:'thin',color:{argb:'FFE3E6EC'}}}; }); });
  hdr(ws); ws.autoFilter={from:{row:1,column:1},to:{row:1,column:defs.length}};
  const sm=wb.addWorksheet('ملخص حسب السوق',{views:[{rightToLeft:true,state:'frozen',ySplit:1}]});
  sm.columns=[{header:'السوق',width:30},{header:'عدد الإدخالات',width:14},{header:'كرتون',width:10},{header:'أوتر',width:10},{header:'حبة',width:10},{header:'منتهي',width:10},{header:'حرج 30 يوم',width:12}];
  const all=[...r.markets,...(r.out||[])];
  all.forEach(m=>{ const x=rows.filter(e=>e.market===m), n=k=>x.reduce((a,e)=>a+(+e[k]||0),0);
    sm.addRow([m,x.length,n('cs'),n('ou'),n('pc'),x.filter(e=>daysLeft(e.expiry)<0).length,x.filter(e=>{const d=daysLeft(e.expiry);return d>=0&&d<=30;}).length]); });
  hdr(sm);
  const info=wb.addWorksheet('معلومات الطلب',{views:[{rightToLeft:true}]});
  info.columns=[{width:22},{width:70}];
  [['رقم الطلب',r.id],['النوع',r.title],['المدينة',r.city],['المشرف',r.sup],['الفترة',r.from+' ← '+r.to],['الأسواق',r.markets.join('، ')],['خارج التغطية',(r.out||[]).join('، ')],['المروجين',r.names.join('، ')],['ملاحظات',r.note||''],['الحالة',r.status]].forEach(a=>info.addRow(a));
  info.getColumn(1).font={bold:true,name:'Arial'};
  const XL=await xlLang(); if(!XL) return; xlBi(wb,XL); const buf=await wb.xlsx.writeBuffer();
  const url=URL.createObjectURL(new Blob([buf],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}));
  const a=document.createElement('a'); a.href=url; a.download=('طلب_خاص_'+r.title+'_'+r.city+'_'+r.id+'.xlsx').replace(/\s+/g,'_'); document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(url),4000);
}
setInterval(()=>{ if(SUP && SUP.region==='all' && !document.hidden) spLoad(); },90000);
let pdfP=null;
const loadPdfLib=()=>{ if(window.jspdf&&window.jspdf.jsPDF&&window.jspdf.jsPDF.API.autoTable) return Promise.resolve(); if(!pdfP) pdfP=new Promise((res,rej)=>{ const one=src=>new Promise((ok,no)=>{ const s=document.createElement('script'); s.src=src; s.onload=ok; s.onerror=no; document.head.appendChild(s); });
  one('\/lib\/jspdf.umd.min.js').then(()=>one('\/lib\/jspdf.plugin.autotable.min.js')).then(res).catch(()=>{pdfP=null;rej();}); }); return pdfP; };
$('sdPdf').addEventListener('click',async()=>{
  if(!SUP||!PERMS.pdf) return;
  const NDv=$('sdPdfDays').value, ND=NDv===''?null:Number(NDv);
  const rows=sdFiltered().filter(e=>{ const d=expiryDisplayDays(e.expiry); return d!==null&&(ND===null||(ND<0?d<0:d<=ND)); });
  if(!rows.length){ toast(ND===null?'لا توجد أصناف حسب الفلاتر':ND<0?'لا توجد أصناف منتهية حسب الفلاتر':'لا توجد أصناف تنتهي خلال '+ND+' يوم حسب الفلاتر'); return; }
  const b=$('sdPdf'); b.disabled=true; b.textContent='جارِ التجهيز…';
  try{ await loadPdfLib(); sdPdfMake(rows,ND); }catch(e){ toast('تعذّر تجهيز PDF — تأكد من النت'); }
  finally{ b.disabled=false; b.textContent='تقرير PDF'; }
});
const YC_LOGO='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAYAAACtWK6eAACn6UlEQVR42ux9d5xdVbX/d+29z7n9Ti/pvYcUEnoTFFRQwZJYQH7P7uNhRQVEM3MRBUQsgPr0YeEpCIkKojRFMPQWAum9t5lk6q2n7L1+f5xzJ5MwE5IQIPjm8DnMZGZuO2evvdp3fb/AwDFwDBz9HjRwCQaOfQ4GAXzwy4cO+o8HjoHjrWIETMxMTU0smpgFM4umpibBYDp0e2JqamoS3NTU8zxNTU0CzBQY24AHGTjeAl6BwWgGqBlgIuID/K1C2xfig2sSluoabpKwqE7ERQwWFeHxUte47TWsged94GYPBHOgxTWvqUkAQKa5mXGg1x0wkIHjjTaKpuYmam5ufqVBrLkwfZZ9/NDJum6UIpmI+la19EW9cLxhZKiRPL+GNdtMJCFY+kTKMAsQwAKeJOVLSxSFlK06KlpgyQ4Sosu1dHve9ne2RQotj8e3bN+OK1pA8PY6rsBD0VvIUAYM5N8uemJqBuhqItOzCvmM6Hvx1YoxO8z4eBEn2zmcrD1/bL6ze2zJdS1fayr6LoqeA8OMfCEPx3XBAvDZwCOGzwZMBKUklJSIWjaiykbEsmAJiYp4ErayEI9FnXg8uUekYivdCvlCt/Kf3ZoqvvSXjmc6UH19Vzksmzt/gZg/Z4452o1lwED+jQxDkGAu58wM6/3P/3jChOjg99rSOt0pOiNL2cLwvOvEc04R3cUCWjv2wPF9FH2XHd9lnxnMDCMYhgyYAMOAQfhzBDm5JAFJBAkBMgwyBhFlI6osisfiVJ2qRF1FDVKRKBLRWCmZTG6RRm92pfevVbLl3rsnf3nZ3gVIMGzoaDWUAQP5NzCMoJgULLDTXvrOqBNjE0+MFcV7UPBP3p3rHLmz0Ik9uQ7sbGtDVynPhsDCkpBCEikJZdsklIQBwFrDitggSwIMEAPCMMAMYoA1Q4arho2B0RpaG0BrGK3hej6zYUgitkhSKhKj2mQatclKDErVIJ1MbKR07DGjaOETXav+sfDEK7b15CvcJDLI8NFUGRswkLdyJaqXYZy/8Tcjp3RGP6zyfHFnPjd5dyGLre0t2N69h3PwmGwFSEmQRMwEQYBSCkQEIgLCk4jAQa4BMoAwgGCGZEAwICBQLgMb5p5TCsBoDc/VYIT1MAZgDGvfZ6EJSWHToKoaaqypQ4WKoiFevVTH7PvXNlq/nz/8vcuORkMZMJC3omEAREQGAC5eeuuZI9z0R3XePbszlxu5Yfd2bOxoRTc5psA+pKVE1I5AKAVLWZBKgInADGjfA2kG+xqe1jAw0EQw2gezD2ICMZgYEOFiESSICWBmQAgIKUBSIKJsUBiiSUuBlIJhgjEavtZwSiV4RQektbGF4pSIirHVQ2lkTSNS6fRWOxV7tD1u/vTTsT+6H7TQp8AA3/TQa8BA3kpVKTRRhjIGAM54tqnxtNjUz5gO99Id2T31a1u2YWd3B3frIiOihJ2MwrIjwa6vDWAArQ0YBkJKgAiu4zEbA/Y1tDHB90ZDCUVKEDEYggSEQOBZGPC1ZmM0TNjlMGDWrBGLxkkJiwwMWAgygkBSQigJAuC7HtgYSAYUC4CBYrZgLCOpLpGmcQ1DMbJ+UCFaX/O/rap4x393XLMIsxcVuKlJ0JtYIh4wkLdIntGzky6bk/xG57s/q4r4RFshO3VN2w5szO4xBfKJFRGkhB2xYFlWkEwbhjAG2vXhFBy4jsNsDCsSsFVURG0bFYkUqtJVSMXisIVEIhKFkiqMkTRDMECSiSCYBHxj4PkeXN9FySmiWCygrbsbBcdBoVRCt1MwJfYBKcmKR8iKRCClQixiQ5KAdjwUSw58KWCMAZU8jrA0o6sa5YTGYaiKJrvsqvRflo+0r/1z+l2rAKCpqUlkMhkzYCADxz73p6mpiTKZjMHvjk9/ccalZ9dw8vOtezresXjjaqzfs42NIKiITYmKNFgwDBswGNrz4Tou2NcQgFFMiMGiqniK6lOVqIwlEZMRE5fKjVr2Hjsa3QSFtSyw2Uh7pzE6y2TIg+dBShhBLJUUER1JWprT7HgVpN0aeKaRWafzpeJYbbiu5LkxR8DqLOXRku/CnmKWu92S0TBESgrLjsC2LbAksBCQIAhPwy960CWXja+5Jlklpo+fjBFDh67nuuStf/JX3Laq/nM7m5hFJtgoeMBABtwGUVi2fc/u2yfO3hb9bmdr+3vXd7ZYq9p2mD1uDhSxRDwWgy0lJIkgh2AD+AbseKxdl6NaitpEBRorq1GXrkZlOt0ZrUgsMxH1vJP0X3BzpZbt2bZdD29/YEfXe+7rOMx3Ky5ad0OtJZKDUpwYm/Ljx9kFPqOYdyZ25XOVe3Jd2NnRhl1dbVwiwzIaIbIVsSIIQVAkAc1wPQ+u68PXPisheVTtYDFr+FjUJCsfWoXub9w57WNLCIR5TfPeMG8yYCBH4dHETSJDGQOG+uqWuy+KtfHlm3dun7h442rscXOGLSnIVrDicaiIhGTAKZbglkrwSg7bhrgxVSVG1TWgUaWRjMTWRlOJTaiOPb6t2n/mjzWrXsrRVbtfuRiCnkTzQa6LZoCFEIy93ZeefGnCqqZBp2DUhHo3Oj3iyVN9x5+ZzedH7+hqx/qWbWgtdBmHPEJEkhWLIxqNwhISbAiu76JYdOA7rqkWEZwwcqIYUzdkY8nma78/68O3gsBvVMg1YCBHWSLOYBAR12evbPjczhMvK+7o+OrzG9fKVe3bDGIRiiTjpKSEIIKnNVzfg+97IFezZZirrYQYWzcYIyrr/IqK1PMF5f/veqv9gT+n1rdi+I+Ke1+KqbmpmdAcrPQQK4XDCF8o9Hhoam6m5uZm3qdhGTyj/MD620ePtarPineZj2XbOk7dle8Uq3auR4ub1SX2BdkWxewILBJBd5IBbQAnXwAVXTNl2GgxpWEEV1RV3PlMfEvmoUlfWc1vQJVrwECOIuMIC0WY0/77YyZtS3yvfXvre57dsBI73awxCVtQ1IJQFiQQlGaLJfiOx8IYro9XiClDRmJ4bWM+koo8kLfcBQ8Vn1y4bNpNLb2T/ebmZnoDgINUNhgAuDqT6YG9jC7cNvz8tqHvrHD51GL7njk7cx2x5ZvWYXvXHsNSkm0rilgRiBAFqQ3DKZagPddUyiidPn4GDW6sf3xDQ+6rvxv8/15gZqLXEXY/YCBHU77BFyb+q2Xu+TXbvKu37Nwx5rm1S01RMIl4hKAkRMSCD6BQLMJ3XAjXM0MS1WLKkBEYXFmbTybji9vSzk9vGnn5PaDNpbJR9NzoN6unEAInAaAnLOIm8YWNUz9UXZBzne7iWbuynVUvb16HlkK7YSmFtCxEIzZs24Y2BrliAU6+yBUcMbNGjJcTh43Y0ZXib/9k0od/TSAwG3o9Pt+AgRwVnoOYmcVlG/5yub0r/60X16+Or+vYaYpkhBWPwFI2BAHQgOc48D2fIxo8rn6wmDRopJOsrfxde8K/64969cu7xge5RROzyATPzodvtwHwEc3NOGLxftDohCBiBoAXYP1n3W+nNXSnPptr7bp42Y5N0dWtW9mzJGTUImkrCKkACqAupuTD7c7rCbWD5eyxk7PuyPhXfzj4/bcRwQtgN0fWSAYM5E32HIwA/v3llQs+H9/t/eip1UuiaztbNKciEraCVBKKCcZzQSUfVolNYywtpg0bg5qqihc7I/qGm46/+M7ei/pIhBz7x/dHPN4PvUpP+NUEcel5v/pYrar4r+0trScu3bUJW7v3GE+wSCQTUEpCax+AQDFfgF8omvFVQ8XJ46cWZX3k2usmfPh6IrhHuvs+YCBHQc5x2ar5l8htheufW70sud3NGjcqhIkGcA1mA9Y+jOMiUjRmWvUIMblhaNaKqR89kt96yxPnXrWbQJjH5jV7jN6GCyI+/3PXjpw8JH3sjtbOFbfdctUqECF4x0c4/AL3wPMH8/dqLl4x7mvU7X9hyfaNiSXb1hkdlSISjQJAUJCgACjpdBXMmFS9OHXcdGMNSv/4e0MeuJbSv9xzJD3JgIG8ac6DBaFZfW3DrM+IbV03PL5scWxTZ4upqK8TZEn4gqHZwHUcsO8hQsLMqB8lptaP2NoeKX35luM/+eeeUCrEZR2h90VExJ+7cv7Ztcn2m7vadk9IVVRsz2lx5c1XX/q717FyRE1NTJkMGRDw5Y3zz0t3yBs3te6Y8OyGFSZrPFIRixLxKHytQSTglRyg6HO1jOH0iTMoOaT+p99JP3o5D/pBIURyvub3KQaW6ht/zJ8/XxKR+ULbye+Tu/M3PrV+eWyz32VQlRAmEuCkhKtBhRJEtsiVxjJnHXO8mDJx0lMbK7o/cMvxn/wzN7EAMx1J40C4+M84/+7K+jRdvWzJmgl3zf+b9/yzi4dURKzMeZ/44Wgi4qZwjPZI7xmZDBkwExumH4+ce9+yyu0XjB405KFzph4nGqIpcnJFU8wVIBlgo6HZgOMW7XS7sHDVYi7uaLvkax0nf5WYBINxJGbiBwzkDT6amprE3Llz9Zceu/WCqlXtP35p9YrI5u4WI9JxYVUk4Rof+WIOXtEBCh4PTdbSWVOOF4OHDP3jvybTRb+b9vkXmpgFZcgc6YS0XJadcHL16PZs+zFLV20yuSLJFau3ceuutpEThjdODf6y+fW7QERMRGhiFn8e9cVVf6pY/dGKxsbvnznqODM+PVTkcyUu+D4cbWAsG8ayQKkktRkXz65fDtrSceXXnvyfzxIRHw4JxYCBvLlhFWUyGfOppXeekjaxm5ZuXjtkfft2wzFbGIugJWAEQUGAXM+Mrmqk0ybP6Koc0dD0w5GLLnmczt/YT0hFTcxizvz5EvzaF0U0lSTXsCRpCyuaJiGj5PhMsMURWC9Mc+bPl3Pmz5fc/3vlDJFpYhZLR1zZcc2265usiurvnjZp9u6pDaNIOMb4joYgCcMMZVmAJWm3k+NVLVtiMde69osv3nIuEZmmJn5N71kNLNs3yHNwkxBE5gPLbx0xJKd+vnLPlmGLd27UfkxKEYvAA8EtlBAnCeVpM7ZykDh2xNg2b5D9me+MPvfuXvmB6SOP5MwRrDhpHXctS2klJYjAUkpSyoJm23mtxgEQL5gL3fPGD/BeMxSGXIBDzdT8+U8tfPJkf+Lt6W1WzZKdm4wWniBFiFoWXAMYQWJZ21ZTMG7FiekZP/1Y4fcXZeL05Gu5HgMG8gaVc68mYZjPUFOer2jesrvlmJe2b9CI2VLGLEipUCqVwCUHUlhmdFWjmDFifHuuWnzq5rFz/xIk9H3R9QQLDkO/Evv6F8a+r6oqmb/78eeeJqK28vo7rEXh+77PzMHseTB/LhgM/VryneC9Tj+/qfKj580+gaRlPbN+9yIi2vmqIRczcQZMmTMe+q8Vd3xmuhz7SwOuXbp7i/ElCUDBtmwY1igqFktbt+iq7dUjp0RH/+iU7dd9SBBtOVzs1kCI9fofAT57/iT78sVf+Fq2revjz69faRwFYSdiiCob0gMszyBpyAyLVYrjxk3J+0NT19w85aN/4SYWBOqrfEsA8ax3XF5x5Wcm//eeLdvvXPrcy389c9zEBy76yv+MBfAakukcwJrZcMjawGBmMq6hw74GDLzvk7em3nV8w+0rly5+cMmLz/11XNK979Pf+O2Ucm52YCMJKnY/nfyxu1sG0WenjxrfNr5qkEDeMcZxIZUEWQqRdAoqlZCL1q3Sbbvajjtr98hLGKDm5sPLmwYM5PVPyomI+DNjv/F2lS01vbhtrczqElkRm0hJMAi+48AquDwqWi1OGTPVd+oiV9+YvOdWZiZqRp+z2eX4/ayTJ7+ro33XxXfd9Ve+6w/3++vWbD9uVH3FtcALVq8Q7ND2+kLeYu0LNi6M78H4GuwbWGTUa7kGMyZb12zf0XruH/98n77j9j/629ZunDk4ThcAwJQpUw78PinIS5hZ/GLU3LuzCfzXccPGdU2pGSJQ8tnVHlzBIFtBRW0UtSsWbVzNTpvzpS88+78fo+CxNGAgR1VoBWpububj/nFFTYOf+K/VbTuj67O7jUxGSRNQ9H24vge3O88VbPGsYWNdStuZH446/wdU9+ssEb1q48+OcHVnZzfHolVcXTNKPvvMKr1149YPfq2pY04mkzFNTYe+KGSxnYXxGMYDkQ/AB+CzdvP6cKp2mUzGfCnz55Pa9nR++plnlxihkiIaSWH37g7t+5wEgDlz5hxUOEgIYDk/OWbuXYWIuHTa0NHdNZEkF3NF1mxC8gnASsRoTymHla1bolUcbbpw5e8mHE6JesBAXk/vgSA5fIc94QvZzq7zXt6x3ngxJRBT8MjAMT6MpxEnxceNmSISg2t/ev0zc68XB7HblUOG9vau5+obGvPDho+iWLwG+YLA0mXrKEKdl73//X+qb24mPtSd0/G7ihFbeGRc0925RzN7JpmMkiVKnYdW5mVqbm7msy/6U31FCj9YvX5bfPeePEsVo+EjR4vRY8ZI2PHVALBgwYKDe48EDr2B+NFJH/u9XZu64cRxU0VCWqwdD6wNIARU1IaOClq6a4PZ2t0xboxf+S1s/H/R5uZmPpT+yICBvH6hlcgQmY8s+ek01vj0oi1rOAefjE1w2Ie0JeAbiJJnThw7RQxpqH/87+Ll79Pn4JmmeeLVPEcmkzHMTD+/cfmSiqrGuydMmEieq5lZyZ272s2ulm3HTpnuNtEhdJMzmQwzg/61ftsWOxb9+8knHyemHTPJOvmk40QqlX5y8fZNa4K/a+aDuwbNRER8/DHRS3bvaj1546ZdWtkxCRZm1PDhoq5uyOOPLc3eBwBz5845pASampvBzPRs2/O/TtekHzlh1EQRdY0pdmdhjIZQBM9oFIjppe3rTL6ze+6XSu/9SNgfGfAgb3bVqrm5mWtWfjI1XjfO29bVMWTlri2sLSLbtmHYQPs+bM08tm4IjRoydOvqEbmvPj81s2seNwkcZLWlubmZgF96q7bXNo0eO37l8JGNJCxmQ8Cil5ZwobjnY5d+5efTDyG0YAJjxYKM+8LKHV9sGDzmW+993/kPjRo95eoVa7wL//m769qIqFx3OKjQas4nHqtzi3s+vujFJdyVzRGz4YbaSpowdmw2V6j/6hMLPrU7eG+HWIYNr9HD59yw4+lBrV8aWd+4cmrDCEEFl+H7ICWhIjZkzKaduXas3rXFrsjJS6atu6Fe0MF71QEs1utiH0Fo9eWV8z9L23M/fWTNS3Kb14VIZZKkJaEdBybnocFO8znTTiQzuCJz4/B3f4fB5lCRuPPnzJdzF8zV3/rRk5/cvO75X/3j4SeM0UZ4Tqc54+Tp4pipE+bff8/fPvHCor8WCYc1MfhargFdlbmzeUfL5m/f/4/HTMk3QgqjzzrtVDlx7JRfXfOtD3y6qYlFJnP45ePy4y9d8fsPJHfz7Y+sWhTZ6naBkhGKRiIwPlDozKGKLX739JM4NqT629eOfe91JMjwQQAvBzzI62QcZ675yZh0t/jC6l2bVYdX4GRFipQQMI4L4RvEDMz0oaMpUVf5978N7/wtUdA8O1SA3fLJy5nBtHqXeXjoyCGbpkwbKxwvZ/KFHK1au5aLhew5xx57wgwCcVNTEx3CBwl0Pxjh14PPY5qamgQR8dvPu3YkOP/RDRs3ciGfhVvImnEjh4mxo0ftbmlVv+AjgJXKNAfe8Za7LrpXReWvjxs9kVJksV8sQRsDAmBJhYL2ePX2zULuKV7ykQ13TGVmNPGre9UBAznCR8C3Nkcel558fmc+O2Xdru1sBEgJBdYmwFi5nhmeqBLDkzU7ViWy81bTRzfNCxfVIS+QTMaAgQXXn7almBz25alTxxYTCSHcUtYjQWAD47p+4ZA/CBFnMhlDhPDrob+3eDzBvnEjrlOgYr7bZ7/AUyaPp0h0yDf+56b3Pd/c3ESvxXv0lH+bmxkZ+Asjy39Qm6pYOraqUUQ0GRFsWEjE4lCxiFixY4PZ3dE2ZBQSZ4NBB1NrGAixjmRiHvI2XdTyq2kjNiYefGHTqsaV2zcZExHCqkzAB6HQlUWdivE5Y2dq245/+wenXfh9DtzOawl/iDkge7js+tvmtW/Z1LR543YxYfwEJBOJ797w3c/PC1/jDRu5DT0pvvqd//m88Yo/WvryikhNVTVGjhj3h+9nPnFh+H6PWMhX9txfWX3nZbSt8IN/rl7MbRGDoleidDQBBiO/p91MrxslTho/df2LDa0fvG/0F19+NRjKgAc5kkewI/HQQvWZncVs4+b2XWwnbGFZCtrzoV0PpI0ZVd2IylTFkvt3Lv4tgcrt6deyUDiYvmK68fL/d01l7eD3vuOss65Opodd/Nu7l1wHwISL8Q07wkXHP/z29b/2U7UffNvZZ1057pjpn3120aYv9vqsR3Tyj8H0SGzdnemK9IOT6ocTFV0mZvjswTUeVDwmduXbOZvPjplaHPR+MEi8yqYx4EGOYOUKRDxzZdPg9zrTFixavfykF7au5lRlhSAiuMaD9jQSsMw7J88WybrKb3xvyodu6OHAOqIL5f+oBw8rZ5/edeeJ6SW5hxauX5bewwU2NpFPhKiyYbryZnLFIDpu4jFL7x+79T0v1HxtKw4wgTjgQY7YjikYAM50x88pdWZP2Na6Cz4b4bOGtBUkFMgzZuLgkaKmsmrti4nt9wEHFwcfkp0CmDNnvpw/f76cM2e+PAo2QWpqahLz5wfvCUdgRqP/hD3DzEy3NjyyKJ5OPj9+yHAoYxieRkQqSKXgkBGb2lqRKxSmnNY28pxXc2MDHuQIeo8RHU2V/7Fm4p/X79x55jObV5m89IUVjyASicDNO4iWNN4580QvOmHQ175f9+6be5pWzDR/wQIxZ84c0wzQEZst/zfch+bMmS/mzAkreMuX8/4I3XJOcdmaP10iO0o/+cdLz8g2L0+RVAqQAtl8DpZjzKkjp4hxNUMe/evmxy5a/LGf7ujPiwzA3Y+Ea29upgzApxbGHuM5Ztq2Pa3QRBSJxqAloeh6gO+ZwdUNIp5MrnyoruOPIHAPlxMRzwV077h8b94+YCi91/+CBXP1ggWv3Jz23/EfGLfz73PXD39uZG3DyR1b1xp2fYGYDRmNwHUKtGHndgyPVJ8wa8j0iYuBnU0I7uGAgbwOx9WZqw0YYtiWynM6vNbqndkOhg1KxOPocPIoFouoFVGMaxgGknhoMX1sRw89D4BTP/GTutPG2h9TtpztU+S5XW11dxLRbiCYX587Z475d/coPRxcvSoeGZQZIIPMqnrsu9KfufC8ubGoPctHZNOGLYUFdxBt4ACiyGUTIQArcOnmvP3He4ZX1Mxev3Or1eW6YEGABZCtaE++mzuKufigusHHA3gEaCYgc7TnIOXmFO9zNvFewXvmpsM493uuAHZBR+rGMhgT8PPh0RK9Y1ehg7p1kVkAllKANiBtzJCqBlGfrmpZ5+28CwDmLlggQOBBs5riZx5Tc1O+kP/x0iWrLtq+YfNNlWrbk9/60V9vOOY/l1TNnTtX4/UjSjgqwlMCgYg4Q2T2nhnT87nZEDA09tkLz76mvbPlfx577qnPb23ddN3wkdaf51z+i+HUe/aFwCbQbfQWtT77z4pEfPWw2gZio43jO9DGwI5G4QjDO/OdICPeVc0/SV8dTi8etR4kqECQyWTAmUym7yTs8NO3A1Y9jsT7P3Nz42nFXGHazu52sCXIh0GxUITQjDgkRlTXg+LqvgV7vvQyM9PcME6Y++Hp03dtX/n+e/58n25vK7AVScqRo0aOO/XUk752wSQ++T2/fvh//7iu/W+ZzNztfBRIkh1prxGwSoLOXHfd5Gk0dEJcJm1XGbfby7bdt3vlsswJmTbKXA1uqBeKxOBsNoeF/3qsxLRQzL3oY9MnTzn2fQBu6T1PElCRMtECWnbC6N8sHFbXeMyqPTtQNAxbKWjNMIJoR7YDk5zSsR/YMuZdtwLzuY9dUx09xpExY991f+TD7zWzTNGdzqRI+OwzaxbG9dkwM9kRiirL+MZQOUInZiZJTGAYDQgZTAwQEWtmaSHNTDkwl8Bekjyvq+jZi//6VGxVJnOu85oXXXhFa/PWjD3dbfG2bKehiC1YCrieC+EZrpRxUSmjfjGh7sUx8JsZYvLy5QwAXr5QtISl47FkJGuTicUqKZfV5pFHn0ZNw/KTp00fd/KFo4c+tu1nf7qciJ7pGbP9NzGOMduuGnbBmulzU1n+j66OzklZ5CQJQoW0uz+Vmv1i2+q7b/jZhPffTy0t+bUbO782YdxE611n5973xDPPsDAGMF4OABbse0+4mZsF5sLt2oL70m7800kZiXa6eS43MFkJanPyprNYSA3OV52P7U1/I6LC/jmNOlqM4ys3/vX4iNnzw90bd89yPB0lIrAJh+mMDhj9hAzOUNR+/xSW9ym7Bj/QMIHOHgi+74NgkIzHu+ecUrG8cMKd3yeie8oXDYdB/S9CxQKx2Bvc3tkB1/FYpSKABHzHg2XAg5PVlLIjLav9PWt74utMhomAn2UuWnrF9+748fs/8IErnnv2ZbF69Vbd3d0tKM+0s3Wb2bJ1PY6ffczpU6ZM/OOnr/rlxbd+lx55q3uSEKtl3r3j1tnH76i8rnt3+9sXd+zAhj07kGeXpVIUV7H0mOpBbxtbPfiEy59a8MPrOx/7zl3nZjadc85Vl84+8ZjEmNGjT7Gi0We37crdCwDz58zZdx44LJ+/nNy04ix7/JrGVPW0lrY8G98nIglpW/C1j50de9BYUz/tDDO2eiFQ2N+LqKNgFzFfztx9miq03PXYU88MWrp8NbSRDA7kiEWg3g0BJm3APlOYhnGvLZwRomCDH4dfGYAhsFSSJBN8z2MpQHHbSo8cOfik00856favffuPFxPRn0JDPbRFx2FVf9MZEd9x67q7s9C+R0LFAEXwckXEfMKQyhoI23p6QcU9W4KAL8MIhWIB6Ou++Yumy3/wrfWnnRq/oaaqtvqlpcvhGd+kI9WiWOzCA3/7u6dzzpBZs2Z/Dmj6lxBk8BbtCZZpi9758s8mnLS99r+37tg668llL3DWNswJizxFxPA5Z7Jo3dJltmzfETt93Iyrrmh4h/z9gyNv+Pu7Ltu6bdun5n78U2cPe/ShlVv//vevtgcb4r4bRiaTYQLhyap/7TjLHv/M8Nr6aRuye9DleBA2wbYj8IqaWtt2o9iQqxs+srEOwLZmNO9zXd9EAwl2wbMv+t/6hNV9y3MvLB70/AtLfWnHpR1LE4dC3UENw4CYIUiQ6mXf5WAj1Avv+b5sNwSAhCDDAUg2mlDEvkaxmOPFS9ZqIa342848/Uf/8a0/LslkPrT20HfmwBobumZL0pz0PNdobQLtcaHgaWbBAikVNXlRfBQNC3J9vAYRLfSv/9rCX//n1Y+/PPO4uovGjh3xybUb1qdfWvIyl3J59rty2Lppu5k+adpYoN1ihvNW9BzlDfG4Zy9pPK678rtb9mye9cTaZbpL+MKuSAqyFRgeNBvShqFjkFuyHea5jSvojNixl32obsiOHwM3r1jxq/YrL/tV+z47ZB8vN69pnshQxs8tvfi5ykjq01WRFHUX9wBsYCkFz2i0dXXAdZ3Kal8MA7B4/8atevMuVkDePHWKPK2ra+e0tes3m1RFjYqn66DsOJgFmAPKe5ABGdMjdr/v8gwE7ZnLGhhBfBUO9gQ/MwYQBEkK2mi4TpGiTqVat6VFj2vZNWzU+KlzAXy3ufkQd2UiJgAtM27Mi6X3L5k0ZuIJ67vadXtHTrMlSfjGDK8foZLVVcv+Wr/1L+i7dMYhpJwy805bBGDR1759z2Ozp8Wah9ZWTtu4cROxgZg0cQo8N3o7cLPzZim+vsa4Sggic+Kypup3tY/7xZ7W3e97cetKjUpbxqMxGDYQnoFlBDxBKElApWOwYkbs2N2mV25fa81ITf3oMStv/fvSSZ9eM3/+fBFMIfa/oTU3N3Mmk8HKuHn+hETlxspoYsyGbKuJKClIMIzUlNNFkzWFyOCseyYYf7s6kL6j8tjBm2Yg5RnkqKLhO/a0seP5iKcrwRBwHQ0TEokHIZYGWAchDfexaQiCIBHGLAwDAiOo2pFhBC5EgsgL/15ARaLwSy5lcwUmeOODCwrOHGKprEy3v8Fp+91oEZ95zsjps5du34hi0cOYwePF2LrB3VkbP3t5+GXbKRio7nO3y2QyPaXKTOaCu6ed1PTk+84Ze3ptTdVcQdIuFBIP/OD7Xb8uhw9vuVIukWH+QuTtS2dc25rd+b7nW9fr7riQOgqEIu5BtCAEhCIoASghoQjQksX2XBsmGG/q8VVjjlvKZ6z/MM31D7J+ggfT7RuP72pcWRVNjCHfwGgNwxpKSXgKyHoFKG1mjsh/v34zvrFr79Z7FCTprBUDggBmpRQABd+EeQaHPoAJIAkhqJcD4b3/p8BATGhBbBhMEmDA97zQ6xiY8JIKKWAJBcfX6GjvIO2Wxo1+x3UVRNSFQ6TOL4dLt8/++OOn/eLL7zut/pgPv61+3LsNUB2rSK7ZYbJ3/PL6zz0YBHkHftqyVwhDkdYlT+OPAP4S9qsc9F2POOqNgwmgRy9JXrXk7ddm2zo+++im5aZF54VKJSAB2J6G8DU0CNq24MLAeD5iEIhAoCAldXoOcr6XqjfWVLTOiQILc696r6hcz6SsXvG351N27D3KEJFvwMwQSoJIUEd3F0y3M/5Ue9i4zcCu3on6m2Ygy5cHNC9dTnLx0GHDSxWp1faWHTs5kaohacUC4gkOYzGY0COYPvQpCEwMYgKL3nl6WOWCgFIKUigYAnzDECCANTzfo9272+E7pZEnHj961IaH8VIZNnKY8fXOx4Ef4wzc8o6PXZ54+CPX5wDoEIqNQzM6pqYm0NVXkwcG5u0tIryFjAOhCgHx5Y0PfLmwveXSJ9Yv5axiQiQSNEDCWEYDYGJIJggDsM+AJBiS0ELAApi1IXIdC7HdB/0WmsMlUVJmsS2ljlu2LDGzpCCeMEqgq1hAySnWVXN6eBia9YQob5qBZDJBPv3zB3LPzftw3QOzZ898/8YFf9W783nE4ilhIIINgnWwSTD3yi36XFWBown/JlSnoXgsDkIETAZCWJBSQAgBwz4MA925HArFUkNDZXoagJcOux1CxGCmJoAyRP7DC6/vol4h2GE8I2cye339Wy7nCDYFoibC1y786+e5tfObT2xcxjuKXVCpGCWUBDwfKrydvhQol/ZsCLCwwULA1Qa+NhyzIhSDcnPGX42FmWJQhTmY6xpk3VllWtOxRCERjaeKOgdjgsBFKEUl12HHcVXME1U4ehqFIbMEUfGFY//4lWNHjStd9LEPfHTlqnXo7M4BFBCVB1qngUsMSrnlkGtvms7MMGESX66dlr8WXc1gQ4Z9aE0QwgpUm8AgJclxfOM6rqiotEf3TuwO00o4s/dNgQND5de8zt6CR6iBoj+/Yf777JbCDY+sfTm2qdDB0Yo4SSbYHmBcAykFWBEMBDQbQAf3mhlgA0AzyDdcm0ghKqx1T8s9D2Mu9LymeQdXqAirUrsrdL7KVrlYxE7pnIbjOZBSQCkJx3PZ15qSmpLlh2SOikZhuOveT7T5fsz/+OXXjnn69PqG812ncLwgIZhhAu1G02MIwaA/7WNohlgGvRChGUYivL5ESGzb1UpLl69DR3sBggA7FgFLglcyIARNx7a2DjTUFWcCwU09Aj0GBv3fnSRo4iYxl+bqz7z4izOqd/g3Ltq8JrExu9vomBJaScDx4Xs+bCFBxPB4b+RIggBIsDbQrg+UXCTZ4nGDRghExD+eGPGRDf2w3B+wktXiZ4uT7URnKp4chNxu1r5PlhUBSwXP8VB0HVRpr6KXTR0dSXo5kRJE+vorcTPQ9Kv//Pa0KVJocj0yZYJZIzVpHde+NvssXKEVy4Rr2zFbGV+WIlGOa2NpdnKUSqopU2pqr961q72xZcdutmwRJDY68DiCBAwb7N7dAX+0N6phWm20ZQnyvasYA8fhNQI/8tLPZg4upH+xbOuGsevadxorFRcQgNY+DGsIQUEz1dfwGCDLhpICnufBGB/xSAxwNNyco6cOHy8bGupffjHeedshL6/w6y6zO6tkRXciHocUIlgGxIAAPBg42gNpk9o/ijgqsFhhGEJN3EQZyhR+/h08f4Se+qlv33T3lIaG6i8tXeIbAktfe/C1hhACth2BW/TQ2ZFFoVCMzTyjLv7gEuQH7ONw/WbAJjmZmxonvNxw47pdGycs3rZGm2RU2oKgDMM1GqQoKOezgScBXxKUDIosPgMkJIxhSM+YCY0j5LihI3dsGyo/de/gTy8+XJjNBu+5LGFMZ1QoqKD1DALBiCCI94wGWMSDroE4erBY+/QCKBNWb5pf8/LcOXiwHLRjh/Yt61nLIgiwEGBIEDRTIK8sI/CcArW1d6JQKNQfM7Q07EFg9+FWsv5P20YY9py6/nvjz1l1zPc3bd9w5nNbVxo/bkkQEDGA5/qw2AARC4YYHhiwZZgrOiAAERWFLRVKHd1mZKyWZk+Y2p2vUZffOvj9iw7POEJg0rAFjt/+kV22siDCuqg2BkSAAaPoewCbRKjqU3Y+fBQOTPVUb16bq29iZDJkvvzTe3OxqIVYNEIcTO+RVBJSCoAIthWlXD7LjlNKWyjOAPDivmnawHEwvY6AD+wn6bNWDL+mZVfL+QvXvGwKERLxVAzwNbTnAb4HJSSMBjxiGGlAhiBAiAgBYQhCG3jZHNeKGJ04fgrx4Mqrbxp9zu/LIkKHvpyCbhqIDS9Dp6UUQIDWDCiGFBIGYM91Ac1JGEgm6HIU8W9P2mBraklVpt3q6ir4vg/XdQEiGBNcJKkUfF9zR2cXpJU9GQBdfXUPGHDgOAjjCMqz16e+uXbs9zt2tn3w8VUvmZwFYadj0DIQpvLJB9kS2iK48KBhoA0HEBMNxFkiaSTsnMdVWuL0iTMoPqLu5utHPvkL4rBtfJgVQYMA6EuWdIQQMIbhGx3koSJo4HqeBxht73/f/20NpLk52G22FKu2JaIVO+rr6mCMZt/zgNC9+r4PpqCJ192dhWB/6nEX3FbNjD4akgNHPzXogCRh7diPF3fs+dzjq1+mPaZIImpB+z58x4PRDC0IbFswloSPAEElQIgKC1Em6LwDnS8hxcrMHj6BK2vSf7g5ff88UCZnyrP7r/Ewhk1P4ZwRtgXCW80M1kxYPln8nzCQcpX1ztsqu22renV1dTWkFCAJSBHEvUJKCEkQkqm9swMlx5k0a+rwk4CBBOTgwthgruNLz/z0gviO7LUvbVrB24rtMHFJJAl+0YV0CUpYYGHBYYZmQEkLkiQsKMSEDWkIuuRBeNAnTpkhB48ZcfvN/NdLuqt+0gnGa559EQiTbt+LsA74eqWyoGwb2gAEoohlg4QgVM1RPab/akl6U1OTaG5uxl55t+Y+t+oDczs1H0m/ELxcM/DqnK5lNs4peaa2ValE4p3a96BZIBJ25YUk+I6B1qBcLo98oZhOJVR9U1OT+Ne//iWamprelO51c3MzFixYQHPmzOHwsx51EJNyOfcrK/734uge/smzW1alN+V2s5WKkmVHwvhdQXDQvyIRYG7KCDohBGJKQvsa2tewIfTxYyfJ+rqqh562Vs7rmnZb5xEaDOvpaRHICrwFgY0JMXvBH0hSICYHg5/VvQvE/RhI8MYymYx51a5y5o1MZjM9L3cwtDjNzU0EkCn4zz4VS0QulZaQruMEqpgkeqgwlLThazZOyRW1jfaI5isz5s2EdvR1zY+mKcL5PF/OJdKf23TnKfGd5ubnt69Kv9S21VA8ImLRKAgEbYJpTg5cACgQfoIvyrxGAJugGSgM6Wkjx8kRjYNefr5q06ceGn7l9rJ3OhIxYDAoBCWWU1obHWIzgo49GJBEsJQEwDngQa93l1gdYPfFV5t+fXLMjpyutamCEhCkEMymSoDZsGY2hg2RJpJ9t45NPx+RpCBS0jrYII9ApI12pFHZfCH6HBE9vP8O0cdOzJlMBttKVYuGJhKt6VRkUL6YDWyDAWM0lLIQiyfAJGj9uk2oqqi6ZN7376723EJJCEEAmXJFwxAM8aHt5OH1p1deYcFMMnwuHwzNRD4HqGO3RKwZim3P4zU/mPdfdxKRezQYSVNT0CX/6PbfTKzdIX764ubV6RVtOzRVJqRUCjAi6IATwh4DQwQy0pAGIBbwKRilLmVLoJJrZo6YICcPH71pd6rw+fuGX7a97J2O6BtfPlkIHylPa5jQWk04b0REsKUCA1kQjMHe66z6sowZb/ttxXnvjFyXz7ZfvHbj5lhbR1cw/ipET1RH6LUVHKCz1p9ICRPA+0yOUs+SYsN9Ph2BkUokMHzYcPfbP3jwxvv/5V7zwl/fVyTq20jKwMa7/HGbL4+9uKK+rmbQrtZOGO2BSUEbhiUtSEvD+B6tWbMB7W3ttdVVqUuDVlKQzFBfyc3+Xpypz2vQr0gLlRG+DMD0YM6C3U6DtYFlS4wZPRJNN9xxzrqOIV8PNMXfPNKGcq9j7s6/Th233fn96u2bpy/fucn4cUtalg1iBHP/DBAJSCGDO6sZghGgdIGgiw4Ge8ZMrBsupg0dvae12v3EL8Z94pkjbxyhJGHVaEW7UFXyXGgE708zQ3JgwFIqQFB2r9fpw4OUKfTn/egv1+7eufVz9//tn+jsLGiDMH5k0/No6lkQvHfFH9ICMaGB9JVg921sUggYbVBbvdJ+73vOvvKc04b5RJjXi3Shj5dnIiLf+sH8TVWVSYA1u74DqQhEAsYYaM2IqMCZbdiwlVf5rgkwQWXR1L2fNfg8+8/EB2dvIomeceBw1HH/RwSIl5APjk2PowIZKBJgYyDI4KWlG+iUU0++cOLU1NiLrlr40d9/lza+GROFZe81i28bPmmNuGV9687pz25apf2oJROJBLTWML4PYQAIgjEGbII5HWkIMjQQEKCY4DueaYhViePGTm7vSvuX/mLcx//FzOL18pAj4jW2NibqaC+YBREiGJMI+zCKBAjBRF2fcPemJhZEZK74zq/e0dm29ZN/vvd+09lRQlV1nVRWJCyH6nDzop49TAChkDf1HwP2YyD9/ZKE6CvEgtY+tOdhd3ubufdvf8P7L3jnpZdc/Ze7iGj5ARYNAWAh/K01NZWIJWwqFAuIJxSUisD4DCKJ4L4SkpWVJCwpgXDkl17F0Mu+rRx70b4GQkQwIdqYiCAoWDyAgKUiYPbBRoeTwgQhAONpRCIxuJ6LzvZ2/sfDz/jpykEnjBqVvBDANc3Nzci8kbkfB+OyFZuvqDpvafrmzds2nvH0huXaj9tS2BKe1kCo5iRIhNFBEF8LIWCTgNEaQkkYbeBmC9wQTYkTR03yizGRuWXKR+8KjeOIG30ZFTFp25QaXXLr8vnC3rEJDjZ9KSRitg3fku3lslJm/zJvuW+gRPFjO1t32z6Dk5VpoSIxsFQwABDiZYwwMIJ7fW/AAn2fsp9TCLCQfZ4mhINopp7vfTCkZSNZUYF0ZaXo6OxEe/uequpo5weAQI/8QDU0j82Oiso0EokYad9FmVwhtEhoQ/B8AyFsCGkBSgJKgmX4vqTs//0KAS0JRgbYHt3rq0cMnxisBFgJaCXAloSRAp7WYJKQdgTKtiEtC0w2hBWDUFFYdgoVVfUEsmndhq3GlDrehhFnRIOFxG9MI5NBRBnDDPGf2ZlfLXXm3rd0+3pTgC8oIoMNwNM98zqmXK0SgUclZnjah8cGmoB8NstJSD5xzBTPbqz8xo9e/tkvm5oOs0t+CEeDXZnS2q8slIogEAkR0ErBN4gKRYoEXOG37195VXujGuIa1KS0W5rW0dHJ6VSaXBcQQkFz0FiTgnt2yCC2473UN4f6+Vgc+B6Xd+5ymmIC8h9AImLH4dtxFPIOw/hTANhCkNNnwh7WqHOO2RqPRYuVqXSsrS0fEEf3eL7wYYKCqUN/35mS8lcSAqKPUI4JYCP67b0HuT71+reAlATj+fBdD0Xfge85gZdBcF0EFNLpCsTjSRTyecp2dQuvVBx5xrFvq124eeG2cD2+7sbBzUw0f4p1+ZJ533Bbu698asMKs9vNEtuSCAyhDQQLGJggiyLA9CLM8AAoJcHEKOaLiBgyp06dJStGNvz46vHv/RGBkAnYR18fAwndQSXSadfLJfNuCUJKKCGhjQEMcyoap6gV8Urk7g6bCa9sFBIR2tBWsuzohuqqCuru7IBbciBFML9tSRsB/Vpw84LTgoQFyQoC8tBOkhCkICEhy1/3/36f/wQIEsYFSgUX2mckYgmCiKwE4BrDB5zhWLx2/ZpoPLmxprYqqCGFE4g9k73hIBaBIMPPJ2m/EzL83LLXNQj+LdmCNH2dCvAFyCMILSG1AruAV3ThlQpwSlkuFbPG94tGkWciNowSbLRXMqViN3d3tSKf3c1Rm1laonVXy9auA+VpRzY8YaIMmW9MvvqzssOb9/yGlWJ7ro08i0nZEsIwyDcQBhAhbVvZOHrFy2BLQrs+bM+YM6fMknVD6++4e9yya5iZ5jXNE6+bcfTaIGNGTMw7pUjBKbK0JAkhQMaAtOHKRAqxZLyl1SpuLVc/9/cgPG/ePJHJZLycr35RV1v1PmMcq1jw2BJRgrDCQo0Okkk2IBYIOEcC+hFDuqevQL1L0OjvZ70rP338BfVK/sOgXiig6JbQ3tZmKtMKFem0m3fjDwDg5uZm0ZeBlBkMn/hNZsuZP/nTc1VVVZOFFOFgzr5/boggmcBGl2OLHqYUCr0dw9+/0LH3s9B+7i9M8lXIuGI8D67nwXEceF6Rk3FBQwfX0ciRw6m6pgLRSBRCEPLZEtp278HmLVuwbetmAxR4zJhBpKKR+1c/9evs61IGfWVSLojIfL7t4Xfz8l3NT69bZu3wuo2qSAhpBd6SvYCvjHqXKsLrIMIUkyTDzRch8o4+cewxcujQwQ/cNLnlkg66sov4CsLrWWxg0NVEBssm21YRJxW1C8f4bIkYERHIZ8DXqEqmIBLR9U/z+u1AP8yKmUwmrPg0P3rF9SPvevc7Tr/4iScW6VyhC57PQZggqSfmISNAUKET0jBCQ/C+RUjeL2HdP4ntj8qASGB/5kRQONyvDRoGVdKZpx8vUlUNd177UNWLr9If4Lvumi/nzp3rUyTxYiKR+A/mcik5aGz0vLlwzNlzCmDfgzFsmJk5HFEEyvxbVC4eYi89RO+iBPdYR7liAgCO44CIkEgkaOSEsWLGjElIV6XbYxW1z3DEflpL2a00ke+Who4sZY8fPbZx1o5t9YlIVIghw1IbN7bsuDNol76+8Xq5Sff5rQ9+sHFr8b8f37y6ZnXHThOtTAplCXA4cGZAgJLwwxssOFxQBgij8WAR5h0zY9h4OX70mJUvNu7+Wgd9ruuNMPJyiXds7u31knlitlAIct8wN2JtIIxBzLLBUbFx6+jb9vRs3n00CgP4FmXMpsI9V46dGB+WTKXPXL9+G7q7cmEIwnvj5J7FK8AwgQcJ6ULDQtdeb9Gn0ZTnzPvwH9RPSsKMqqoKTBg/CtV1jX987iXv61h4ph8GS/0umrLgClN8iRBwIpaKGF8z+wEHtgYgwWBo+L4Hy7IRT6eRikcEw4cgDSlCL2DwCq/HAecKOMySeqp7HOQ1UoiernF1ZQXGTZqAysb6tXZF43fb2p3lN/xo5FKsG78vW+JnX4hfNoMmHTOo6hjJ+YoNrbue+v11TeuI+uXWOqIQkk9u/PNJDXtK1y7btL52Q/uuYCJQCfi+CapwzICUAfOIYQhNIVsMQ8jQwxiGdDwztX6EmDp01LYtFaWv31v7qRVN4WDV6x8iBhWs09XEcV6uOK6jkANLIsMGZAQsIWERKCYj8CJmI2iF27tJ+Io+SJmZ406iHdUXPnPBZ2fH/qO+ftBZnqOjHJQlQAYGgsOSL8BkiEkIFor2cvXst7RF2AMLc3MyAAuNIFHuy7331fQDkynKWFS1l9i697tf++/5wMJS2GQ/4IJZMH+OAQFb1urVlcn0ntqqyiG72orsOh7Z0Qh8+AF7I1wUCnmMGT0ZJx5/nJ9KVy52S13dkvKsyHfBwhArZrLE3vTNANKQZ6koK1bCsIbre9KwMYIl7MD3ciGvyXE8OxLPUWXDspW+fe+fPnPG4vJ7fP/vvjB0QsXEQSWpU7tr2tbcfuLsbTcCixCc5QtDb4RxnLfrZ6NH7OL/Wbd147glm1cZjkohIxY8E45JCNGzaWntg4mgIIP7ygy2BIzvQ+eLZlTFIDFr1OTdO4bS53497EP3NzUdWdHSA+fnzcggg0YveWq2kKtpc7qNESx834OwLESFzRVxm1J2tJhNuitfETv3CTUJjaSdqPu623ETgJsO0p0dRtbY3+Rgcz+LYK4AFuh9X/MgFkz4KoXC7lxDWnak06khLXuK0H7AMimFhAAHWBLjm2RciIbG+lV/3nLme5bcqFoDBNGr7Xgs8VkI/BIGIL33lecLzOoQWHSJv4+Xmw95jvPX6cdv1Reg05nlZPNTu0tOjZC2Giomb5+36q9Lc7b/rwf5pb8sH5PZOnf+fLGASL+OSQdliMzonU31szuG/mDr7q1Tnt20UjtRIdkSQb9AyrCHA5ievCOIJwQQoKVJwnc8iKLD49IN4tjBY7qyVuGyXw37fw8cCtnCkcg/BJEBz7HlC9aMPW6BC8aDsBWUsmAcDeH6XFdTS5Go3bbO6drR19OoflrZPaOvzc2ZYFb1VQBHfHjwh34e028TTDMzNTeDAoTrwb5mkCcs+Nnc/FXf//2WQY2NU9dv2sOe54EMQUGAhIJmHXBldbUin9seH2aetpZAlz0a7dcL37/7r/HLQGeQ9kZhDMzVvCjUHyTC/LvuknPnztWz5vxx3EmbIj/t2LXzlA3bt6CzVEBnIQ8IgUg0Mm5odf248bWDPvDB5IzTx7145SXrjp27+0hLRvfukgsiPu6Z74w6d9eUW3bt2XXu46uXmDavIO1YAoIAi2jfbIteOTKjpILWPvxsgUckq3Hi6MnFfMxkfnz8xb87ANrhdcw+CO9b//ZpvmeO39axhwqsmSJRSJLwux3EDGNodR1kwl76Qv1LG/os0R9gUXEmkzFh6kEHPLFvIeP1PAOU8QHa8P1cL8NNAgALZS+tr6tGxBLk+26AgyKCgARYQJAUuXwOpWzbiCm1m84Nm5Bh6E/hiVecvQFZjL3XZZ9rYwx9eO5cfdrSPwx79xLrmpY1G0955Mkn9MsrV+gdu3aaro4O7uzq4K27d5mnlr+kH3z2Ce7Y1vqhi/SxN1Us/lJlhjKmiY+wFBuDBAlmnmW9MzHj262tbecuXLbI5NmnZFUFpGWBGJCgoCzau3QSfmIGw4pE4BuNYlcWlXaEjxs3hXRD8uYfm2/+dy89xjccQzahWH1mwfGG7sp3syOF0ErBCILreZxUUVEVT3udKTy0Bd/bTa8suRwUlpb3O9/soz/jeZVyeFAPd7R8KZWMIRpRgo0fJM/GBMhOEhDSQj5X1J2dORmx6biwhMwHd52I+7hePWcgN9akTtMVmdZtuz746LLndd4yMlZTIRNVaVFRW0XxqkqqGlQv7NqU3O7n8M+VL5qW3W0f+aI4/VfnbPvpsAxlzBHTK2QQByAZ+sbaeV/p3tN28RNrXtbd2iUrEqFYJArbEKThHmiGDPQEw64U9Ug9uJ6PbEc3kmSZ0ybOEsmhdb/5+eCV19HJ24qhR+U30H0EM/LzT4zFHMzIugUUjc/CUjBE8DRDG82V6QpE0onNK6rzT4Dgh9qGfKgGgiDcYtFLhemoO0PxTzpwSxXo3FPcoSxViEQVAMNAUJkLlokECQUmC/miBwi7DmgSgug1EwFxOLv9/q2zZpLrnrN42zrulD5xZRSctMFxCyIZhUsGRe1BxWNI1VdTt9T0z5WLdHt39gMnFkfcWNF5RVUmkzEH/qwHt9FwULExX3rptrnY2Z15eu0y2QlXxKqSRAT4RQfwfEgOWqNlHykCOqng5ADD5jolkKvNyeOmi4ahg++9Y8jWK7oqr+wwh0gGfuQCLCCZnJRkx68vdudZgRCRNiSLAF2sGZXRJIRSW/4eX7oJ/dxgcTA3Ngi3yISQCwXAAs6IArAByPBUr/NpAe+KBK97RjT4Hlb5PQThYP9qsJnmQDJg0aJtL9tW/PnqygoQG2btQykZJOzMiETiMJrQumcPcoVc3eSmZsU4ctHB5G3ZD+cLnUO6TIF1RAhfEFzB6PRKaCvl4AsDt1gAOQ7ipBCNRsm1SPxzyQt646r1c760+fhfT1l61TAi4ibmw/YkTU2BcVzy2C3vSnfIm17avC7a4mYNxSPkSYIvw4EnSWAJuMaHoaCCJUGQJkDlSsPwCwXA9fUZM2eLkaOGPvVIdNW3NqQuaW3iJvGmzK+E+VIul2svptU/GlLVZJcMy2zRWDkXXnvWNMSqeFT9UJOTeAa4N0v95Jbq1YyDiHj0nOsq5p467QTL6/oIGVMf2INRwOc0DPkgZs0sDy9aOpTDCAiAwpCWzMc1Q5OEKrlu/MmNLYW7MpmP7WhqYvGKkVzqgb53nfP2BYsrUokzLEVg+CCosB5GEELBI6LubA5au0NOjD9ZuwLYcaSwT0o76XwxD489JimgjQYpCZKEMgOnLQQsn0HaC6SkpaCc74pnN680yVj8grnDTszdxF+/JEOUPZzEvVxN+vj6X51auz1284qdm+o3dbYYxCzBkqCJwZJQLsJzGbWmgwarUgFdp2CGkhJeyTXTho2X44cM37FqWPZrj1VctrSpid+QXkf/OachItIvrTz9gZMT9Z84fvj4icu2bkR3toBaOy5OGTMV0WTy4YX2tj+AVrj9kYyrVzOOj119+6xRSX1Ly7ZVx7fubhOe44PDmV5BgXsFCfjm8FzhIf99KMsWrPmgAWcrC7VVFR8cWlP1mS998w+XZTL0QF/d9QULFggA2iJrRWVlGrGYDW18aOMHwz0m6JAbzZTLFuA7paEp1TodwI7eMwKHBwkKHq81O/B8CK0hFMCsQYbC3gLBaA1FQU9BGx8UsQApoAWow3excN0ScyrMRV+gU5OPrx51WYYu2XAoXelyl/wDLb85Zcz2yl8t37l67AtbVhtKxwQTw9UaYb0Cvty7jclwg6CwpGdFLJiCA+H7ZmL9MDFj+LjdbVXmij9UXPj0G1rO7deJBJXYhyfR0sEv3HrJqOEjv91QWTuz5LnphB3L2tUVf308sfuahWMvWc0HIIZQ/dXEiYjPbfpN44ik/7NFLyw+fuETz7OvhRbSJu1zqKHGEGRACGDahxMFH1pGGVIjhZgVEeJ+iBlOIYspE0dNOucdb/vdpZffMZfolWqw5Y66ZUW3JhIxpJMJauvOA1LBkhIsGAISviHK5z3jljxVWUOzATxwkKzv1NTURM3NzWXgAZqbmynT3MzNAZwHLP3tcakQZ0F534dl2VBCwDNBh5qEgGHAC/sNQvsABCwIWIk4ZR2XHln2gjlbnXjBqYOGyxa+4zMZohY6CIGe8sJ995Ybj5m2veLHqzZvHP/ijg2aUzFpxWNw3RIYBkKqvVtBubHLgE0CSghAG5ABTNE1Q2saxQljp+bbU/IrP7v1/X+YP3++bG5uZmZGc3NzzxhCuEHsv2nwfhvIwWw0TOUueab5VUr9we/+d/anH63YfMVLH6qfPbnKt0btMU7Lr5K3P4HhC4p4lTFmOsCFpKt+uuC6XRvXfv2uBfdpz9giVVFLIBWqMmsIMiGkguCzwOvLtdaLAZxFT3ejrEGY7+4ATMF/26mz1bEzZz714u66sx66+VyHe0Hgy0NVl3zzoRk2bXrsiWcWp9Zt3MoyFqdYNAHNwZRhd3sHJHv6XW8/SY6fMH7+d75hPkaYq/k1sL4Hmi1Cf/2pn84RWXXnIytfpJ2iBCsdJ5ISboD9gpQygOAYhmDRM0glKQBY+lrDyTtIi4g+ecIUOWzksPv+lt7xpUVdN2zjcWvd/m52uddx7KYfDjpvz4hbt27ddu4TG5drN6GkSsbAvkGxUIAVUSAp4BkdgDXLZUIGJBMiJMC+gZ/N85BkFZ08eXrJNEau/MHYj/xYhMNhR9vRH1bvYGb8VV8VKyLiY069tpKzuXM2bdjBUStFVclaUpEkjM9B7adsIBQMUR1+Dbh/vO++vw++N0QgE2DAekbR2SAWi8D4Bblu4xYeOmLQrElDBs18EHimqamJypp+ZS+wbn2h7dipse5o1Er52mOhDQlB4RCVBEjC8Uq0u60Do407fvAF0cod96ANr5qIzEm+64J3NNhRt9i+TRYjFZGqmhOGpNaLWGswTw48Xalffoeoe3ZwVd1JLa3rjdAxMiIgbBY9Kloh/D5MiIkBrTXgMyKWDUoSunIF+a8li8w7WJ53/piR/q5x35pHa8etZuY+jIQgiJj5Y1XvXjG6qXNXy7kvrl+pfZuliNpwtIb2S5AqGI1lbWBBgMLFbnrtx67rwRSK3BhP84mTpztmUOyqH4yeewsAGGZ57iV/HEqJiK237DDSU6yskicTDcJUxiKwgyjD08xWl2/yHTkDRBAFYCxJlnJJSJulp1lImwHAWG7PBfdEQeSKrmfsbU6l71atW7OkfcnTd7ceVLjFTE29PBrh4LRbVJ8bNQGjxk+K+d7uinyhQJYdYc/X0ORCkIXyaLrPDBlyrGrjgw7Fg9BekbT9TaufQVwwiUCMs5yDlDXTNQOGIUiR5xfhuE5kcNwbAeCZFVOm7AWhk2Bm0Mi3de4+blp0UU1FxRBhADIU5lUAS4a0FHxP0p72TpQKuZEfOjkx5KZ70NYPqTUB4EGzPlt70XtmXW0Rv8MpSV+NiedkzI4VeWflsJi95+0/v+ehu9a7P35i0ty1M9b847/HDxk7Y3uxO7a7WGBfg9iWsCwL2nEApkAJK9RdZGNQll71AUBI2NEofL8kXlyzQkvPnP/J3BDngapLv0NEy/bZGZlJkGBz9/TKy5ed//Xcjt3/8fT6pcaxSahIBL7W0DDwKRxs8gxkYJYwgqHZQIaDYtr4cF0HERJm9uTpMjGo9rbM6PN+AoKe+8U7p44dLL7peO2zpVJCVNo+jAFkjEE5SaKoAkBesJtyNQwNhw5GqgBIEgHXQ5G1ccmAKSCzECASIBYMZkFGlLRucAUKteNHnflCVU3dpxf+7Zd78GrePRQ3OtRRZdVf0LXLyeaOiUc6E/E4u/5O2NEERIhMJRnwmxoTGIgUAUMh9bHj9+0ReqpS4a/FXtwCUUgO0YeB9DylCI0jGOFCcO3g+y4LC4hGE7ooI60AMDnUQiybXjOaaPPCT5TonHv+VVtV+b6IsIiMBLQEGw2jDYSlIC1Fnd3dXHBKlUPrMRjAkt7G1ivppUwmw+9/98zjLel86sUXltrtewqIxFMwkQiyTgHCoqGnnTJ7xocnTWz/PuH79/y19M+LJ4z52YlKXPbosue503PBCuQZhhAKwgRMIEboUOKaA41FBkq+D6UUhFKQyTgKnhbPrFpiToWY+x45KvfCzsuuJKJWAoF5niAiYxj09Rcvu5R25q9YtHkNtZHHiCgiwTBGg2RArqBDaL7lB97DFTKU4A5yTc8tIaYsc/K0Y+WgocNXvOgW5oOg53y8afjo+tIdGzdvP2b58uWIxaKQUkF7HoQMdIoD8Bb3wLWD+6fACMRWtQi7F+RDkw/DBgQNQRLEKlhjWsIiBRgfsZjBzBkT0iNGjxgMYE/vSOFIHqqvxCbcgbrPnvmHu8aMGj5j0aIlOlvyKJ6qIZAFYoJB0IWWCDTIGYde5WWBfYdGQj/ek4f3gjRRCKsPcV8gliBDkACIDVwvB9/L60mzJqm6+ro1S9bLpUFYtZ+0c9AvRN6VqyO27dm2ZTnaZxHatzYGQkgIIVB0SpzPF6hQ5EoAmANgQT+fxXW8LFvI72zdrVau2Mgk44RIFMaS5LlZk8120gfPj13+nz997Nmfv/f0hf+95pmr/7OqLvH2SbM+/+TGpWaHk4WjQYlEBFIzfMcBa0BKCRWyubCvQyYWDVYSnpQoCZ/ge3h09UvmTGvWxRl1Zmrh+hE/eGTMF58nyhjePij+5S03fY5Kzjce2bgMLV6erYo4FUpFSCGggwrZ3v1KAFpyMPMBwIrYcN0SSoUiEmyZE8cfI8YOHvnc0qT99bu3FF/46I23Hz+G3R88+8zSY55ftMLP53NCSgmA4PseiASUFOD9pucCzEEwQk0ccvcS7x2dIA4ILDQDBlAyAkkSbq4bglxzyskzlRWJrd/Z3rmrd/j8BhhIKAPITOec84ObZ5/ZcOopJx573t8ffsI4pZKRKkplDTlAM4HJcMCWHmDZ+dUdCIct2L1CJf25nX2SEhIc9j+C0Io4ROGyBrODCeOHq+nTJncV/OQ3//bDM/f0lYSVL2TrzkGLa6taNyXTiXGFtiwbNiRCMjElFYxUKBZzaG9rx7BR3kRgrzLvPg3IsKtNRE98+4d33DlxypT/3LRlj4nGq0SiogYdxRw8kZTbW9vNE089VX36iXTd+V+6+91/GX9i5+8e/9k3P1E1gk42Uz/3zzWL0OEU2EgmCAES5ZKq6ZlBkUpBkITLPlztBfmYRVCpCHVkHXpszct0mqA5bxs8qkG693zjH9Y/V35x69suSuxwr164ZllyY6HNiHhUaM+DbQcw//KtKA84MQEO/ED0FAKSJXzHAbm+nj56shwzeMSLi2XxC/fUv/u5OU1PVY+tzf1s8YsrZi1askpbdkpVRdI9Qqkcsrf3BVKkHuqo0DYDYj4wNEgAUskATu/5MD6glA1LCuQFOJWUcvKkyVlXVHzzH7//fOsRY2E86DJvuKX/4x9fzw85/g//OX3azFvr6+vPaWntgOeZnk5lMEvogY0ECXkIiPe9hIX9GlAfE7ia/LCUKcIbKkCGIQVQW1OBxsa6Ta6s/NpN3/rAX/qrUJTv1e2/nNV65bw122trKse1tnWx1n4QtoTpv5IKRV9ze3sHhC4dj7FfiGQyfRNDNDcHtBIF2firuoY9H6+urU36nsURK0YVyoKIW+jOtYsXXlpmUso68fgpx/3GPmP+xxecNrcj8+hvvvzN6sbs28fN/PJTa15UO9r2sEjFSUQtMAWew2U/UOilILQVQsBihkaAH7OjFgwptHbl8NDSZ82p/szTT0+M/ckp8fcv5Za297+8YV1y3c6tHKmvFCoagS46sEmADKDMvpPChggOGDISzIuWsjlwtmCOH32MnDpi3OYVce+L94z50HPAo2p8ZPv1a5esmfX4ky/74JhKJhJQllXmVwtGyExIWtHH/HXPGHN5ujTEoAbAtUCu20iG8UMiOjKIxaNmyqQxsqqm/snvXPHRB4KXyrxupTP1apn/b4m2YkTT+d/6winnDB3a9VE2uoagNMMwDPsgrQBWJIipzLa2TyktGPMRr0zgfRaCwzHWckWx5/tw2LA8tUqC2RiFKIRQrNkErkQwPM2C2AMiD2/pLs3/bdNHth64fBfAUTIZ0sq+a2NtdeXbpNgCz3FgC4VQYwdCKQihqKOjC16xNPGD5xwz9k/rsLyvWDckl8ZfHigtm3Na7dIhg4actGrlVjYmRxS1YXwHQlqIJSrF4089ZxIydsHUt0+94wMTf33Zn8/8xNrvMb5x+XN/2nLaiEk3Pr9tldrFefbAFNDnlJGO5RjIQLCETUH+ZXzA91wwAaoiQV2dWXpy7VJ2bXFCTTxxwsbNm7GpbSdH0ykiqULZJBkk3xxARsqL1A+DABkJ4k3jaUjXNzOGjhfTR07YuLEKl8wf9aGngTnyqqY917VsXv/phY8+oy2VkJYdD1SjtA/P84LScEitw713OaaejFIE5FkhIhg9RIJcTuQ54NkCA0Yb6FIeScunESOGwPHtR7lnQI/eeAMpZ/7hYitd8zXcC+Be4CcRIE1AwgArfGCnBDqC5xnax3NsizNQoFf8bltr+KE2ARgZfkX4fayPD1wkTJ6iqmLDJXUVGdXVQDvQLrcxVm/ygQXF3p3ig8qBFLVUVKagFOBoBxaiMJpAsoeOkop5B57rNQxtrBwDYPkBinJY9+C5jnrbH9cObmw8aeXKLey7HpS0oH0DEZFIxquQd7V47PlFPiu8d9KUqbHPfvaF839JswvX44M3f/upu1InRKZ+95HNL5s234FWFHCkKwtGB3wAUgloxwcxQUkZjEFrHxQNOu5WRQpFY+jpdctYGWbt+yQiiqJ2BI7RKJRKEIJAJGGFoRU47JoTwRgN25LwCyW4uaKZUDlYTBsxobW1Al+4bdQHHwSAK+ZdeGF315avPP7E81xyScTjSRKWhGENz3MDkjghIUkGqCTdq5/XM3uNgA+gTB8V4kHDue9Qt4NAUkKSgKNLKDlFc8yEUaKyuu6fT6zN/1IEc1yv65DJq0qwUc/wVKC8xPwlZ3+AFMq1um0HeKID/Q6b+/l+v2PFQnQcAEJRzgkO9sOXSrytIh3nVDIm3KzLQghS0obnB+QKvqepWNImly/EG9JVpwC4t59kkOfNC/BfLquFQ4cP/ni6Mik7OksclWlSxPBdD4IJqXQ1CsWceuSp533N+h3Txuo7zjv19k/c98SFHd/p/M2NVw3//KjTUsd/+h8rntNtxbyAkqQiKug36QBmY6tgss9lDyAJGY1AizK4MCBt09oEIKCYCqtGPowAmCQ0Aa4xEBSEa8YYkGXBIFB7ooIL057lUZWDxCkTjzW5mmTzz8e/9z4A+GbTnRe7pR2/eOLJZ6ilPYt0bSMJOwrHLYWeIeCcAgEcCmoTyT5iafTSuu8d5wVsg8wcNEeNgLIUSr6BEkTDhw4xhqp/tvC293S+EXivg+VWD9G8ZcAz9+bs6XVyr6/cx+94v7871JP7OUGhVMMhXazuorc0ErVzdkSR55Rg3KAyp5SCpSzYKgJfM3d15SCEGQecoYToD/oelMdW77AXxiqr1tQ01qBkXPaMC2gDoRnkE1gLKCsGFatQTz+/xLy8avn5M95Bv//s5fcOx7kPOj+bkvha5aAhPz9j1HRZxzHEjGLjA4Y5pO7UQeKrJETEhlaEknZDqYEwlg/jVCmCXJEpYDvUVMZTBbu0BsOBBkctFLUL33NhGULUIR6THkQnj5qqdUXF9xb47fMB4PPX3H+iz90/eOKpZ6PbW9o5XV1LRiqUXHcvPdL+YzEccg/v85X3A0cEt5HDWI8NYPyggkUQ8FwXruuYUSOHUV1d3Y7N27peCh7U/Lp34Q8VLl0ekutnOIh437/Z/3e0398d6kn9nIfWxA8wPMCiDfmX7Xh8VTqVgFMqsG/8kGw6iMEtywYbQS2726CNP3bsnHOq+pNny2SCab97bj53vUmk/1w/tB5aGHjahWENMgEFDhkBaSwoEYVDlnjk+Rf0c6sXn1tZk7/3czcuHtJBZ3d9x9rwtbrKQbecPfYE1HMSXneRQQLCskBKwGMDV/vwTUD5KmQZx8k9MgNKBwBDFSbiPVsJBz+XAakgfEsgzx6KrgPhM3R3gRNa8QljZniqquqq6/5x0zU7Jv+/tkt/+vAFFZH2u55+4cW6JavXGbIjwoonwhlj6sUzdrCn2VvP4pDdOfxajpsECShiFPLdIHYxbdpkxFP1t9/x8ws3MjPeCALvN1TlNpgnb37dB5MDsOCBQWxl6Pt7TlnwQk1d1XEBriIIObyQIl9JC1pKtLW1o1gs1Z0xc2rFugX9y0SvWBA0EimSfLKuoRqpiihp34chCascdvjlhFUhlq5F0cnKfzz1rHa0N/2UWfKOT37yno/+esgFO64BvnDl0/e2nDxi6tX+5iXYWSiwF2WyiCBkQJupfR9CCERkIOUQ6rlCMPXblaKg8wBjNHxiSFvB91xElAUq+lylYuaEsdOkXVV983ePe9/1APDp7ywclShu/cFjjz85fOWaDTpZ0yBjsQRKvtcziRlsGoeyXikURmOwMEGPi/Zug1JZsKWCMQ48N2+GDWsQ9YPqd6xrVb/FAYgC36oGUtZDe0PGdjOZDHqRBPT5enND6Dtb9qJUKoloNCLKjB0BZ6uBrWxo36L29g7kc9mqwYPqhgBY159M9OTlyxkAOkzVyuqaql0jRw1r3LhmK7uaSNqJIPn0DVgzpG1D2hY0gHQlycefX6ShzemnzT7x1jmfmn/Rgl/Nbb/2ihuv++ZPrtCnKnz372te5M5cESoeIaEkpJTwtQ9jGKQ1iEUgUNOrlL13Zrwsmhn2OziArZAUgcosCMpnUNYxs6ZNk9WDBv3xz218LQCc9ak7Ghoj23+16KUlY15autqPxVIqlkpDa4TVKgHHdWApgiQ6RPHTkKatV3oS6IcAlggUwDzHQTIWwzFTJnMsWffAH646O4SnvzHUQW+MgQSEBzj++NNGTZs2bUplJGb5Xsll4UtAwoeGCvc8HxqBstN+sSAzWSIqLRElQMMYw74psbKYmJmEZUktIbKd3Z3rV61bRUQbD/SWyhCUbKdel4jFTCRiC9/z2RhDllLwPA9SKUgpqasrZzzHiwjoYQAwZcoC6scwmQD8/FPjN337v9e+MGbEsPesX7nOlLSWkVgCUiowdEAT5mu4OQexWARQGspKyGeXLtPxZPTdM8ZO+uMFH79tzj2/+39t35te//2rVnxq6Dsj1iWPrVzEXV6JSRB5BLAql0A1pPFBLCAgenIOloHCE0Lj6M14CAKUCLBXnCvBdqFPnDRNDh7UuPDROv3VZTPf33LqJ+bXnT7J3PXi4hfOePzJ50wyXa0sKwnH9SFE0OH3tA+lAqwW9240veqOGQJOy8DMXg3EAKIZGEepUMDgwTU0YtgwypaiCwHi5uYmAWT438FAykiR5H/M/egpYydP+rJS1skwxjbGMPWz3fTHD0MIKUX2JqNMFGYMAsI3RlSla4ujRoxdd+zs2X+4/kc/+hmI8uC+mBeDBC8K02KS8WxdTU3F9pYsSm4Rth0Jur8iwED5PnNHZx5DjDwewO+Xh56iryhyXtBjMfni3X8aVJU8uyJm2dmcZsFMbsmB1oRoJAr2GMZxIaRCxCjUxKuh2ZFPP/2ihqPPnDlj9m3RK5/+1J10UsvvOi/41sWFlPu20cd8+cltK7k138UiosjzdbjQA3I+TT40BFgEMgSGBBDSGikfUCHxggcNZQcdeVP0EHFhjh0yVo4eNvzJRY0dFz8+5HNbJ3+ls/qMoY/9bMWal894ZvFybdlJqSgKoQmsGSQDvmLFIsBb9U6+D/owYNKBrh0F8BQDAUgLDAHHyYGNayaOHSri0ch9z65c+yADRJnMG4apf11loMOQir7ymUsunDxj2o1SiHcV87m04xSjvufEjOvH+zq9YinW1+kUi1GnWIiWioVoqViMOqVSrFQsRUulUtQtubZ2PeU6bsrXemZ1bd13Lv/SVy4Bs30g8ZuNLW5HIhpvq6urAcOw67lBkhhYXgAXEgq5bAlgfdzg426uCZLDvmEDZTj104+tuz9qy7VDGmrJFsQy9BrgQFeFJEEYQBc9WJCIUgQ2R2GrtFz08mq9dMXy80bVbf/zh6/7+6QtlRd2XHPLBVemBlV9/8SRk6kaEVhFn+OkEFUqSJ/KHkMZeILhUnD6YRWURDC1KCQFrJgwUJqgCp6ZOWiMmDh4zMaV8c4v/m3I57YATB8cu+6aHS3bP/TPJ57VjlEyXVmLiIqAPYbkkPhZc2AgPkOYw5gOhQ7hJeUuvgCTBa05kNzQHicTthg6qNrp7Cp9/8HffGp3cxO/psnOo8ZAQpYRvPe0s0fWDxt0ieM4Uzo6OowxhoWULIRiqSSLPk47Gj3gGd3vtCyLweBYLMaWZXFbW5vu7OyM1NTXffGzc+Yc3xeZQzkcuvMvD3XZVmx9dVUVDPtgCoaWRMjFCxCkVCKby8H3SsPPPKVyMtD/ZkmhetHTd399TySSWD5oUCOUEqxDcghlSWjtw7CGUAKQwayH9g0ME6SKgiki//noE/qFZ548eXy8487P3vTgRNyG0jVTHp2Xqqn82Vmjp1Mj4hAFzRaFgj8kQZAQRoE4YN33QfAAuJKRFz66yUHRNtAWwK6PWN4zMyqHi2OqR7Ttgrh0/uTPvQgAV93y2OUtWxZ9/oH77tNu0RURZUN7PrSvX4Gr6lXcfW2BRjhwFwhTafieByGMGTt6BOKJ6if+sWbtM8xMZdTCv4UHAYAxk8fNYmBcsVjkdDpNiUSClLJISkEkBIk+Tmbu+0TfPwOBlK2IhKBIJELJZFJwQKte1zhixDsBRDJXX23261+wYSZsvq3EIvpCbXUFlAgk0ogAKQiGAUEKtrLQ3tGNQj47eHBtZMKrbY3z5pkgzYB6tqG+BtFYVDhOEcZoCEIoNsMgFXSTdbinB0xTFpSMIJ6olM8+97J+5rEnp9UUW35/0Xf+Mgp0s/PT3MvfjtbX//D48dOQRgSF9iwH6sMqTNQllJawtQVlBJQGlA5KqJoNXOPBaB8olszQaFrMHD6uvctRl/3i1A89CMyxL7/p3iu6WlY2P/zIP9HV1S1SiSRFLAswDN/3+kR19JSQD8OH7G0gBtkHhYuylM8iHouISZMnGhaV/7tiQcbFa5joPGoNJBqP1UshZDQWI8uyAtp8vVeT71BO9PczIUBE8DwPWmtEIhGK2DYRYNt2dNjkNBJ9bfnlknNXKfJsJBopJRMxQazZcMAUGvBlAcqOUDZXMB0dXbBtGn0QhWYAwLpduYcqq6q3NTbUklMqGaN1gDcqi3dSGINDByYTCoZaVhTpihpYkZR88qkX9UvPL5o1kjt+fc6n/qe6++RM+/fqtl8TGzPixydPnmkqZAxOd4HLSS/C3kfEJ8Q8gYRHSGmJChVBSlqQrg/kS1xvxenYkRPcQsyad9N7P3wbAPP1H3/y/GLHtu/8c+HjkfbOHKqr68iSNrTjw1YWotEoDJu+W7WHU/anvd6DWAasMkxg7aNY6NYjhg9Cbd2ghQ88HvvTgYgV3tIG0pnLtzBRUXs+F4tFeDpA5Gou75yvPFlQn2eQOO97UtjU0yFDoqc1HM9j1/eZQVwolTau6Eb3gXhht2xPLo1FE23JRAy+V2Lte0Ery5hgnsGKouR43NbRCaF4BACIA9ysMgR+wY2fWmFFa/42bPBgBJq2PsrqE1IGNTtBBkIYCBEQUjAMDAdyZpFkEpFESj791GK9cvnyt504Ut153hevH4cRl3R8b2xlJjl69C/OmnoC1Yg4m7zL0IEMAwiQxIgSIQoJSwOWz1Cehsy73Ggn+eRxx5CoSf70B133/g4ALv3hQ2cJp/Wmfz7+tFq/ZZuJxhMUiyUQYqZhzF5NFca+PY/XHF6VPQgTZOh7EwmbxoweTjKWvHPJP96ZX7BgvsCbwOz5uhvIjq07Vmpfb4tEbPK1z1JKllKGNQ/u89TG9HNq1vqVp681a2NYWRYDYNd1jR2JkGGztaVl50IA/rx5815xgcuo3OcWy50gsToZj0A7pcBzcNDRRdiYMwxq78jCc51Bsz77C4t7oYn6OkKKIXi+eCiZjOh43BKCNBMCsk9C0PkmcDD7IQwCPK2PYjEPz/cAYSESS0FFk/KZZ5folctXnD2truLmcz51YzVodtev4t7VldWD/udtY2eKWo6AHJ9ZGBiLoRWDhQ9SBF8AJcdBKZtHxDFm9vDxorKx5s5f0pIbce7t3Z/+1m+nJLzWWx59/MnGjVt2mHiyUkBKeG6QG0mlwL4Pz3OxP8Wuea3qmyEfGYc9HON5YO3y6NHDRH1D1Z5tu7qfAfqexXlLl3kD6TPCvQ/eu27w4IZrRo0e1ZROpycWi0X4fihj5nO/iW4/rfhX3IzyPmaYoXUgY5NMJqUUcte2zVuv/dXttz9+APg7h1JjxcgH73mxtrb6LGVtZjahUoGQQR4iFYRU6OjohlMqjRleO7x2EbDzQCQO5VLw6lXFJWNHVbcMHlI3ePuOdtbGBwkFXxtIBHBUaN7H2kgQHMeFtC0oFUUsaUHni/LJpxZpRumdx02YPD/6kVsvvrfxHTu+M/8XX79qeEP328ZN++pzW1bSus6duqQgtARZlkRMRMAecymX44ZYik+bOl02DKt/aEHjqm+1V35v+/mf+9HIwXG+/bnnX5i0avl6HU9USBWNQ/saJc+HRQIE0Qvrtbf5+NoqnHvzD8MGxjBsZaOruxvgEmZOm4JYuvG/f/Xtc5e8mTxbr6cHKcM53P/+9f/MX/rykv9yXffBaMTusm2727LtDmXbBcu2c/ufyrb6Oe2std9p23bWsq2uiGV3SEsV7Wik1TA/tnXT5itv+cXPfktE+kAd9QULgqafEqK1Mp1CMhEL9Ni1CW6iCGrzDEn5YgmO69YMqS1MAgJuplfDe21esq4tEo2sGzq4Hr7vsesWg7FiCtlaWYUVnL3hRhmOzkbAGAkNCyKagJWskk8+v0S/uHTJ26dMkn/4+BfvHY65n+v67uUXXCHT6S+ePHJy4di6kbLSE2SVHKO0Mez62vaZRqVrxFlTjpWNQ4f84Z+p9s8ur/j2hoazb0hMH1f/45Wr105/cfEqnY7VyLhMAZ6AYBUMwYXUCaYXk/veS3n4wAjmQE7P9zUCzXgFAkMKNoMaayldkdq8ekPsVwBAbwA86c1qFJaNxPx+wZ2PzFo6ceXpp505XlmWKrHnSykl6Vfu7H5/bSVhWBixL/u2MKS11lqTjiQi8d0dHbmnHnts48aNG1vK+K8D3cXyjHnBUxsrK1NIJWIi15aHVB5sKwZABUk0CyoUHeM6bqKOzOkAHjnwHPRevNfb58xfMGRww6lKvUxd+TyisTQgVTA3QeXkWvdo9CgRTBMyl1GuASJRE8PRMfnYC0u0iMRPnzZ1xh/ef+H9H7779nO3ff/kD91y6aN3tM0aPfWSsUNHTM+xl8q6edjCQmUkZVKxxGrB9OjfNm24ZtG7v7oTY38SueQLw25dt2bl+Q8/8bxmbUvLWCBPQEpAkwmYTcIq295tv69p6MNeHmGOp8DaoFTKQwnwxHGjEImn/nlX05mb3khYyZsFNeEwuyAi2rlo1aqdeGNe9IBYrP3xU5273a3pdDyXSMaTpqWLjTHh4wMyOSEkjAG6urswRDXOxolzYkRUPJDKVbjz8cu7nD/NqEt9qa6ucmxb9y7DYGEphZJnAuMgPxBADSb8IVTAB84GQdUIgE+AJoJKVcNTlnz46UXahTj5xGNPWDBy7N+/8qPMOc/ccubH/oAtN97zJT1uRoPD7xic96bBUNFNRf7+7JDoPx5JvaMFAM44d37j6afRNevWrf3I3594VpekJWuq6iEcAI4J6IZEYBDlpB99dD/KAcjh15YIUkkoJVAoFpDPdvPwYbVi5MgRhWLJviu4hE30RsFK+ishvKGv19TU9Lq/Zph88yEYEr/jk7cOPmli4h9PPfP85GeeX2EiiUoRj6fC4R2CU8zB97rMjGkjxcknT1+zZNvus/920xVbXo2drzxCfNWP7/zNkhdf/o9/PbFYR2PV0o4n4bgeJDME/LDVFhiDkBJgCZggxzLM8OEHunqxGFyniGK+E26x2xw/a5qYPXNGW7JqxOVrW3N/+UPmfXv6/7Rz5JVXfm6KZbXevGbzmtMXPrdIl6SSrGzEVRxRI8ElDZ81jBQwimBYw7APQQRBjH1RCUFzTzAFaNxDzkOCDSKiYsh1d6GQ79LvPOc0OeXY2bd954vv/kR5rgVvoi6NeoNfjzOZzFHFTUmhvPnDj+XbTp1au6myIjVZiHBmmhDCuQlSWfBcoj1t7XCcUn1tRVUDgC2vTmodeBhB1ssN9bVIxCNUcj0Izwt7IGEfutfC8z03hOzJoMIVsqv7jgefFRJ2HHaC0OVrseil5aYz110zfcrEW4c1NHyh6QcL/l7odJ/avd5ZXsqt7ZZqlFU/sXJMokKdzH7p7NaWZTM3b95SuXTFGuOAZDJVgZLvI1fIAyoKK1SnRdi645CXT4B7lI73dya0n0Ddwe7NRBKO40JwAIFJpRKivq7ay3LqbgDc3CP/+uYdCv/nD+KQ+t5x6Z6nUsnkuVIAJmR991kGpVhiCKnQlS2ivT1fkR4xNb23Kdg/H1MobIXO7sKKmsoKZ2h9XWTt+p3MQlGqIgnXdRFWk0HEPfy8RCKkxyzPcAA+G8B14BsNZo1ULAVGQrRu7+a/b32SRgwdPH3U8KHTU4m4rhiVbB+UmFbwDcl8IV+9e3s2vmXLNmzYvAXd2byxraiIRCMwGhAkEbEiQSinKJRxpnCBSEghQYEqOngfZxly2xCH7/cg9FTLfL9MYChEbBu+W4DrdJuZ08aLqprUkn89v+Rp4PXXgx8wkIM8yl6gVLCeE5KceDQaKfiGtTbEIlyhwkBIIsfxTMnRYnBEjgXwz/6g73vDvaDH/fcHdjx94dyxfx8xdPB7163ZzBKaItKCId3TBCWiIDner3Rc/ldUCYCDHo0QATMhEQEyQiWnhI2bWs3mra2IxqIyHo/VRSJReBroyhWRy+WM57qsLEvEE5VCWiqkNTaQRLCk6sUOX2auLBsB9irAUz99vn7WMjP3CGru9dih8ZEN2xLoKHQhHlU0cfwIrRH9+dO/v7g1kIt+cyUUBgxkr4FwJpNBS1d8ZVU0vqeyOjWksCfP2hgSQvbsfEIIeK7LJacE8gonAU3/8+EPz301aWaeFwj6ZIsffOiOVDL2HiJNvuegkM/B9/29cX0YwgRUOX3UiijghwKFPc9eFK0kJEgaUXJK6OzKsue5MMYwICCkIsu2RCQSgSUAQQbQHhzHwV46nl7rnxQOWZG2H7xJmTp1//4WAbCED89jdHa0munHjKXKmsZnfnVH6c4gqm3mA3nmAQN5Q/OQ4Ma5G9/WGp++ZU9NdfWQlrY8tPEhKGAUISGgieD5HnV2dIK90tRB7xlcvfNv2INX0eHLhNislu7EY4lkbFtVRWxIW2fWQJDQJnz93tzE2LdxuNdYqIf8uad8xOWF6AcQEymQTMYAxBCMIonQqAJPxsaHWwqkFvrf9d0j1lLjfbxOqJFJIWM9DPxSEUppM27sCEV25R9alpyXRzMfhC79gIG84eW8BQvIvXLWndtqaqqni7Vb2PM8iEgMFO7UQggYzdTVmYWTz48895jU4F/9DXv6m1HvFWcFKKbMqTuuuu43L84+dvKwRYtXwggFqaweaD2Hgpj9dw34lfob5fCGFUgIKCkhpQh4bk3wngUJaF+D2fQUHYAgvOqL8VAbs7f38RoLoj2g0v02I4FgYlBHLUwYd6waPnzIro1big8AoOY3gK1kwEAOMUAw3CSIMsZW0W3JZBREOiBOZvQwdsiAhJk6OruRLxSqqqrrxwFY8mqJOgA0NzURMhne05n/5ZhxY4c0NA4dYshKkJAuBbxiMlyjhpkl9cywlhdWOD+5fyzTQ75GJpgjDJ+HNGsNlkKyAJExwXwrgTiEbRhThi3vv84FWYEgMjGXMbd7SQS5d3m8rLZLAWNz6BuAXt9Tr0/CHD6eGGQ0RwnGT6Ur1hVLdNMdP/7QJqKjq9I5YCDYW4sCAMfzX4xFLLYsKUqODmloGIGeTVDuzRdKJl8oiepGnvDqdaye3owBgF9cd+n9DWf/78JPfWhi2sqZRLyisSDsSp91SbhukUhEjCJXel6pb/Uv4wnLeuX4nh9La8spkityEgAsK8I2lPYcosLuLbZKpdmybPZ8w3akXnua2fOyjEQCyOfR+2s8IoVbykrLj+zzOp7nkGUFP+v9fXAU4SmHyo8pf+8ph3zPpRilDAD4dvm9x9CxO1shLMv77cPW9p1/m10I+0ZH1TFgID0G0swZZLBmu/3YqPqqXRWp5KBcvtOAWfjGhwpD7Gg0Cl873NnRjRGuOzF87CH1XVr+cXH+e/9AfuCqY3uvatebMu8xYCCHsHABYPmW1u0Thse3VqSTg7ZsbwMj4OnV2oMkhiAJbQjZbB6OZ2oApquvJoODnHbjkD6wLPDZW8iyj9LzPpW2A3GK9fX7gxXQfLXXfj2qhr1fJ5N5NR6zNzc3HTj228W+9cMFN7/w/AuXPvHUSzqVrpckFYx2oSRD+z6KhbwZ3FgjzjzzjCXbcmed8ZefjOp8tUrWwPHWPMTAJXjlhuGL6OqaqkpELEVaB7MhIpxgZClAUlFbewdcpzBqZMPWCcCBoe8Dx4CB/HtdFGNvTiaSJplIkud6YFNm8wgIoaW0kM8Xke3uSlkqOy2kVB3wHv+Gx0AOsk9sHFaypLUjFosUk4looqu7g41vE0uCIgJBQkpNvu+zU3IpFqVRYblTvHL2pPlADOQc/L7vksH/hbII0NzrGjSjubn5kJDYAwbyptw0YNXGnR0zB8e2Dm6omtiyq43ZZ7JVHDAMKRi+caAswYVSkSxhzjvvsofuIKJlfRvBAQvA/SyEzP+R653pdQ32fuZAASxzVHTSB+LmfddrAEw6vik978OTFyx7eek5j/7rBWNZFSKZroLr+2BoaFNAId+BESMH48wzTkNNVd3Lvkd/Y+0z9xKLp4CMRcGwYCISvQJaE0wkGUAGhLnh7BRMucaFvUDvMui7lxrtPkDwfn8v9pLyHnLUbQ7zNfd9GuKQNv8VK08AwgeBGOzHyRcdnk49cu1VC58GeoRRB9C8R1mOHs7oZLrNhfe9mEjGz9HaB0kXEAzNGkwMZUchnRj2tHfjiSeeQV1t/fSayrrpr1QlpVffnTjQIt/nYSHPF8o9NRF+X+b0Ln//qr8nQOhDjFho7wo/rNfs9fsQLayN7uNKMCBcaKOhQjh9PBa96pvfnfTQztY7vkdEzw6EWEdlHhKMeDp+4vF4IvENOyqFpz1mMsSkocGwlYIVi8L1PGzevhtr1281juP3uQzZGO6PG1gA+0pnv8KuXqGE3evnfJC/L08z0T76gAcQ2+6FEzzc13z13wf4TEPGMMdiMfiOS5Y0kdNPnf2+qVMnzvyPr//uwt/e8PHH3+xwa8BA+jlyTEvjidi2mpr08J0t3dDGg2FAGx+uTyCpYEsLRhsYQ0JEQlneQyEy4P5pjw4Zbn6gqBEHWLt9/UwcqciG+/2YDII2AkrZkELAL5UA7fCTzy72LVsMmzZz2qUAHj8wMcZADvKm5SEjmh6NfjS66Z//evTxk1es2WYSqRohrRgYQNFzwEYjYllQ0gJgIGXfxRci0a9khukPeHQ0F4zp0G2kZx6k13MYCHgMSGlBsIAkANpBW+tWU1sZoQvOf9fOPFWc9MvM/9vyZnqRAQ/SxwoI8pAzS9aN/7sjXZFmQcTGN7AiMmBZNAyfPPQS+Ibr9zM3RfpV1lof4dCRpGg+HFGvHo3VQzCQfm09nLfvNfPCoeSVpwiudiBDA7FIw7KilC8WKJvPxuI1wdz/QA5ylLmQsoIRGXtNbVVV4APCXJcNw7YjiMCG0aFqKwHCsvt5OnMAhOoBPMgR8+2HYWkHCO/2KcUd1FPRXtsImTHLY7iQBmwQ6KlrPyDutiXbZMFWkVLJEdmBJP0oPjo6I/fVVzV8MRVPxFta200FCyEsBcM6uMHGgExQLCJb9hNrH0B5id+IqIEOLy46VI4SEv2+vBCihymlh4EZDBYCAgpCKRAb5HKdKBY6zMypY1RlZeWOPz29bTtQZql8c/KQgRyk3/w5BC5+74Fvb9q45Oq7//KAZlJkR2wyRvdofodrnF3RN6eHCOhKqC8fQWzegCTkcG8xH6CSdWgvFJbxXqGsF6jjBrU8MgZaF83YkYPVmW87ke1kzedvnHfxL9/sfsiAgfR/V4kBnDR3a/SsGS/+YvfuzR9fu3YdCsViWPoPPQgTmAWCKW7RZ7TySvsgICRkewM+yBFdFqIfT/HKUvZeozJlSTvQPhU6Zh14E0OwJGHw4AaMHTOyAzJ+7Q3NH/8hM5s3mzhuwEAOoqIFsPzmDf/8jETbZ7RfGAbDHhsmGASyHywNy0CrtTyCGsbfHIgb8F7phVBiI/grrY/Sz723WBBw1vEB47Vg6Fb0vm57jQDMbEB7+YMIgBCB1othhs+GfUlUVHZ8UUu3uOW/v/eRZw5ZUXrAQN5sIwEmfvy2mukj7Hqn4GpLCkIWEHnFpuQZmVKFtMqyUja3t/ucSCQgpRY5T8RKJUeCShoAPC/PloZxolIqTQaIAii9zp8hehiPKcGkJBmtSBUc0/9TRSGrbAGnCygBxpIkoikRUSSVEqRd5aii5/jSV7BJak8rowQpqSliWVaxpP2c6zndOwre43/52tbe4e3A2nvrHLS/COirHANjBIdzkSkAKh5V72ngthxaXrLfYJTIZDI+MCd2xQ0fn2oZfRxT4XTtOoOEsIpKxZf4SD3/7KrCkw//+oIdTU1NYsWKKbRg/hzz7zhgNWXKCpo7d4HGhFtTV35m+PEWZ9/BujBV+54tpSgIFV1krPTTf325cclLvzl2Nzc1iebwsc3Nzfxm5xsDBnIEjzlz5ssFC+bqT17+s5lDqlJXd3cW39bZ0ZVsaW1FPl9EJGIjmYgjnU5i0NDBq5iqrvv+t997W9nQ/t3Gc8vd7q9859l3xa1t32zZufXkPe0dspjPw3dcSCWQSieQrqwyjUPHLvGjw35+w5dm/fJoD6cGDOQ1LIYvfGvBzIS1e8GKFevGLFu2HXvau02xVGIpJTGYjXEhBdO0YyaJE0+YoStqBt360D+3fuP5h77UzfOaBI6SmYcjdT0u/8GT/6XzG25YvPil2EsvL0e2O2+Usphg4PsuDDRFYzExfeZMzJo9A9Fk1Teuv+x9NzQF1KxH1aDUgIEcdpQV7HifvuIP42ti2b88/eSTE59/cYUfSw6WUkZJRSyAAa1dKEvAdUtwSzlTmY7S2WefRo3DRvzyu5et/K+mJpijbXrutVyPy3/45HnF9lV/vP+B+6K7d3fpWCItiBVJIUCSABNIYJc8h31tTEU6Lt799pNMVf3Qj1379Q/PP5qGpAYM5LVdLz71vJ9Vve3k5D0vv/zS6Y88+pSOxCpkVcNQaAakIDAztNGIRmwYY1AsZNHRvouTcckf+MB7EBs69aIfXnrOH9761ZqgwnfahX8adNo051//fOSR8c8++YxuGDpaxpJpwATag572IJghLQmGQWc2iz0t283UCcPF+847Z8PaPeKdC370mXVHY+g5UG05pFAi6F6cenzdh1t37Tp9ydJ1urp6sEykquH4LkpeATknh4JbQMl30JXLo+D4UHYc6YoGyheAZcvWCLu057sfvuK+8b2pO9+SRadgMdMpEzuaV65YNn7z1hZdM2iElHYCridQcg0KJQ3HBUoukC/6KDoMoeKorh8qWts69cpVq0aPrsE8oEmUn2/AQN6iR3NzEA7Ztjlj6/YWzhc8ROMVsCIJeCaYNgxmk8pfCYYFfF9CijgikQrauauLcx35UUMHxaeFz/kWNZCAbPv4C3+X0to5fdPmHWzYomSqBiAbTDYYEXhaghH828CGYQWSEcTiFYCwae2GTez7pZPmXDKyPiT9xYCBvIVj7dMu/NMg1y0d09bRSa6nyTcEoaxeUs69ojEWICj4vgA4AttKUjGvTVtbN6eoOAUAXk2A5+j1pkGZesbQyIhctljZ3t1FJc8n3xBIqEA2WhAgVKDYC4RicwIGBI8BVxO1d+SoUHKGNA5S04Cjj19swEAO2nsEN278UDPBaH9INlcESUEGgPZ0gKPoMZIw9yYAMGBjQIJgWQqFQh4dHW0Er9D473BdknFrsOOWajrbO+BrF0IShCwLkppwfNeE0m0G4QRVqBMiqbO7gEK+FIvaYmx4nY8qFzIAdz/EQyLiG0EcaHUAzAYaBoBEQEZiwinXYBEYX4MEgYSB8T0wuyD4gHD9f4fr4RnJYGGkEPANg+EBrCCYepR7e8gsRCgvR+UkRkJICxAWK0p4ANCM5iM5LjbgQd5AD8IAsKMjtkUoq13ZCoZ9Jsmh2MX/b+9Lw+SqqrXftfeZauiqrp6npDOPhIQESBhDkEEG7+dwO36giOj94CoyCSKCUF2IoIIMgqIRFFDwmqAXZBAEDAHClAQSyDx1Op3uTs9d86kz7PX9qOoQMAwq3isxK08/9TydOqf32Wevvdf4vgCxLCkKocTn9NauKhiel4duMqwAsRKqa3+Yl0LOGtQ1KxMOhGAKUWygdLlIjasEBBMkCJIJQhWRVqQSkBBQitkwAjCtoPJEqHvE0TtgYn00QzYgAN5Ot0fT5bZYeYhJ+KzYgWK3WM9IVITxKS4JABKCBCQA9gtwvTwMQ4poRYR8QxsEgCUf0flIlDaMbLKnM2gaA7FohDWhsVAMSUXudI0JQkmwx3tak4v/iqcp3AKiQYMDut4/OKxvK21FBxTko+qnK2bxxBOnFpiMhyZNGEVSeMhkB6FpClZAQje1ImWyMgBlgZSGgBmEaUrYTgbZbJJrG2rR1Dy2t9s23gCAaevW8Ud0xwAz0/2LzuoOB/VlE8Y3k+M6yOeyCJgGLEOHoUloWokQVABSlzACEkIHHCcNKqTVrInjKGqFnrv7uuM2EhH+mdilDijI36AkALBrd/aZuvqG7TOmTZL5bNLPZ5LFFlLlQ5VomokBjQjsu1BeAY6dZkNjdcis6eQHK378i0s+/RIzU+KjW26yh49kqK9wb3Nzc6q+vkoMDHSrVGoQrBx4ygGzC5JF0D0SDN93YNsZOHZGNdVUignjxyYHh8UiAHzNNdcI/JNVFhxQkL/OzGJmpl/dfPZmTzacc+jhhw41NdTIvt5OLznUDzuXhoSCpUvowoeAC7eQRk/3TvYKWXXCx46W9Y2Njz2+y/zRXr7qR1YSiYSKx+PijjsuXG6Vjb10wXFHor6+QgwMdqrhZC8U2yBRAMiBJn0QbGRT/UgN96pQUBfHLjiWNLPiO3fc9LmnD5Sa7EcyUsl72fcePNPN7V60dt3G0Nr1bX6h4BcddQb5ngddSmZ2UV1VJufNnY2mMaMeWblt4LwnF329u0Q2uz9U9JbwWiG+deMfvpceaL/klRUr5fbt7UpBsoJAkQhUgQjs+wVMnDROHjb7UL8yUnfTDVfdeDXzSu+fsdT9gIL8HTKy411640PHhjXn4t3d3Z/aubMTnbs6kUllYBg66mprUVdbjcamur5wuPb6n/76hZ/3vPHD7P7YMTei8N/8wSOfEm7/D7q7Oye07diJgaEheJ4HIkZFZQzNo5vQPH7cThlpOv+6c098lIq+zD+v9h9Y6n+/kqD5l9ZVl1V+Dfn03FQyHfUcJ6BpUgaDZQOWGdjW1ePf//Mf/t8VpZW0v1K1UQkfjlu++vMJ08ZHT/cKubnZXL5asW+QYDMYCrSZkbLXN3bk//hfN3zxjb0p2w+spv1WSd5ZY8KE+axNa1lrvFOZ/oLj/F9jPgTOZX1+fKn13t87IPtzcIsWL14s31mZW0TmiIt/tj7r/4mTdV/zwVycp4/SfBwwsf7xc8oH5uPAXByQA3JADsgBOSAH5IAckANyQA7I/uyk0x5SliLDwFsosn+t7Im0vO3jr7gP09uQa/HPmRE+IP8iwsx7sNJLnTV7lLwUPvxASh+PxwXvIy/xTgDqfSlnPM6CmcV7kC0RM4tirP+9cx/MTCPPNBL+JALizB/4WT7qEo/HRXEeQCPzwcz0rxYe/3DPPb4x9NYqOzcInqP/Tccm32Y28eIAeLHE+yCM7Cu5FV/K1vnXr6/8/KXLa8793spoy2KW+1oAB17aARPrH3tylPJuX374lx9vKCs7BwaCZOmDDB/K86o0QxQGDe93t9s3LqZDV7n8rg9M4DiLcz/2y5NqAxUtPqmxShdERBk4ti+y+fzuVPuv7n7kmqewCF7RhCt2VBfrp1qMb173qRMtSxyTt73JPvsTfdcPs/Kh65oDKXsgqdcKmNuzvnzmlh/94Vm032szxwXR3kBxRUypT389PmVSfcPXlKvVeWSm4BUqLE25Bcd+5oE/PHlf96pHc/vt4ivVYf2/y39ySnVV2RmeSxpB2srzyITHmWTqmVtvvug3KDaz/6+I9hHRjmLl67mnB5s08/Lh/r4FOwd7YEZD8NhHwS3A1DRMqG06/ZLyyxpu4TNuKjom9Da/ZKRI8NxT7/pMLCkXbdy9pbzXyQG6hPQ8yHwBkyvq0RSoqa+fc9TabiwvMqwSKQLwzTse/T+Gnb5wsL/n2Lb2pNbR2Y3+/hRcx4fruAgELASC5kQrYKCpqRajGusuuerSf/ud7Zz5A6KTVxEBrJhABCLBPLrZmlpfe21f9+6W19ZsghkoQyaVQmVFCIfNOejfW047If+jVY/e+89aCv53m8pE/Mnz762sKLNv2rj2zWld3YPQdQOOU0BtZQRTJo79zBfPvX3DPYsueO1/aw4+GgpCYAYT1ZPtVp+3vGAPH7uhdyfnBxRRQEfBd4l8Vq5G+iFV08451L77dxSg7UXbfg9POAkSDL7ArFtZds6GZHv5s9vedFUkKA3LhDOU5LDDPCpWKULlgae700O7Fy9eLBcuXOjPv+B3TcfNDH1797YtX960aZu2efM2pLMFX5EGKCJdsyAgkXdcqGEbru/wpq27UB4NykkTxyyccdDUE6+8+ckrrv/6i3eBSAFMzAS0H05EVtXGTR3+a6s3q2AoKnK5DGJRgyeOH6uV19RUAMUm1MT+dnqUPnUREPl8Rr6xdrPf0TWopDSEnUtzXXWUmhoaghWNTbH/zXF+hGpiBCMB9cxhoYcaJ09YM2XyFM0zBXF5UKI6IpyIoW0Y7FQDmdSUk3fVXQCeowsSI/EtxMHEYFy8ctYn8sPZ47f1dikRCmgiaApp6iJgWpg5cao2avyol+6b13EzLdzgtLS0KExbaxxdz4u2vb72vEcfeVa+umKjn86ADTMqI5EKGQxGBIOEZpgkdVMYVkhYwYjUzYjsHyrw0udW+Y8+9ufYcF/bT799y6E/mjY/HuaRyMKcswh61AmEYjIcrpLlsTpZXlEvyiJVmjRMuGQOAUDrPxmQwYcprtKUIE1ZoagsK6+R5ZUNsrKqXkailVIaASfjBTL/m+P7CMH+FNf6K1i/6ejo5AfH1zXO2j68m7rdLDhogi0dg5k8Nna20zwr9JlTBy5c9DjO3hi/Jk6J1gS3Apx4/ONmJKef05bqM4edvG9EAsIXApwtoM4K0aTKWi8lCr/qpkRu8eLFkojUVVf993Vtm7ec8uSzL3kFl2VFZZ0MBUMYTg+ikMszlGI3nyO/kCPFzELXlWUFhNANigWrqWCXyc6uQfX00y/g5JOPOv+006e3E9GNggAOlwlwFoABZgOsDIALZOg6NGmCNC1WOkG4lZla3wGqVuLU+GtDyhSPx/fpe/6N99tjMr01vhGFLn4WWWr3fd+AqZECBLOAIglFBJ80+AAUMwl/n5zU7/oMHzYg+EcKF4uL3HeZu4ZuufPimgkzZuXGn9G9cQUrSRQMBuHYrtjS0cYTymtGHVzdcPLjwAYAFC9ep85f/YvjUruyx7/RvpUL0hehoAnP9sC5gjp4wiQRjgZ+3br06nuYWRCRf+U3f/eFdG73JUufe1Xlc76MVlRT0AzCsW3Y6aSqqa0UM2dMp4BlQrEPJZjyeUdua2tHR2cPazJGsVgFJEHs7OhSf176HJ962vHnnxa//3ePJT63HdE6It7BrAjFH4B9hut6rBSTDhl+y58l9c4Xn0gkRmx5fJBFEY/HxbWJhHo3YISR+7W2tn7gXvl4PC72UqzSfd9pECbw7j5EGYCu4vbHRTLQkb5+ZgVPfyd8WDG48T8F7vARA44jvoZZJIiGt3Xfd31TWfmC5lBF3Y7ckJKGIULBIAq5JG/v6aS5lZVfnN9x24OJURft4tZW+mn3paGq3ZGvrLW3WN1+RolQWHgFF34mz3V6iCqt0GBbrX0LLtpaEBcTzvr6Y5M8q//6519cpWVdX1XV1pNhGEgmh+DkkjxrxkQxc9b0fHms8RElQk960u83TYThZ04d01yz8OWXX9M3bm5neC6FAgGgvFx0dHSqzp3tzXOmT7n0McQvQJPPLFHaXBkYWRhFhmkwApkSS65qOW9x4+QxRo2vXJ991s2gyL6xNTdIRL2lLfzdG7HeisIpAPTVq3492mC/2jLD5JKpwlGRN4PC2dKrkkTUB4A/gFNM8XicEkWFwznffby6MZQrz7tGuTK0oC/h68LKq2EnecvPXtqVSCRsAnDNX9w3XYpRllAYiUHwAfZA5LNe8N23uy7EAIz/vPTWSeFwSIQi0ZxVUe2JfNLctnUrLbr5kR3AMvtfVEGAhCAVj8dFov4La6987Tf3HTZm8uXpza8jl8lDC4Wgh4JiW2+XGl9ZP/NIUX/hsrXTvk1EziXrHzgzm8qctmWomykaImFo8PMFhCF5zqRpIlhX/sS9jZ9Zw/G4oERCjZ5ofr59Y1/jm1u3q0hZjQgEg8imk8hlh9Vhs6eIo4484lVP1X392sv9V4Dj9t7mHvjWHY8/dNxx+o9ct1C3ceNOJWM1ImBaSA/7tHLF66ivr/rCxdeO/cmt10xfT7dt9wSpItqiUiDFTIqJPSgnr3UzA5d99w9nSr8v0dvb3+TaLvu+kqFQyJlSF+u68voH77n+yj/dBCJ3X628e0fhLv7O744Py8zX8rnU3LxtV/YP7hS6pqnkEHlSEldXVu5uXfTQ73ek+I7EZZ/qKJ2kf2mylJQxkUjwl7551yH1ddbZTrbj9OFeuyaby5kFx5OaYahQIORbgUDm6gunv5FzH735h1ec/lgikVB7J3uLCuLv9aOKn0yA8sDkKQB4FhDMcXXoiXbk4/PH/cR17FPtQlq3+9Ku2r2TPNfWKmLh/KWJT9/5w/iyawnw+H2I3fdLBQEXbeVEIoHlsY13LlAHfXJKdeOk1zu2KkdqwghayOfz2Ny1E0eWRVoWNH/tt0t5aGfZGvOMVd1btd58ShnVFcK3XdjJNE+sahK1lVUdm6pyvylGhRPq5Iv/WO9lez+ztb2NjaAF3TRgF3IoFLI8dnS9OOzw2Zluu/yiuxLHvszM1AoW6xcuoZYWoKWlhYnowavu/JN+1BGHPbBzR6dKJge9UCBAASvAw4NJDPUPhevGNk4AaB3wIIgUiBkEBfY9SClhmqZvhMpqv3XLk625vi1XLn9lld7Z3QMmDa7rIWgEjFisbNKsmdOuv+b7J85+7Pn5XyGi/r1ZeUdOgdPP/UPVrCn5RLJv1xffaOsMdnb2IZcvYCiZgvJdGJZuSp1RVR2bMGXKxMsb62s/e8l1911DRPeVchV7FtoeJZxwgfntcw+/LJ8ZumTH+vbKbe1dGBzOIpPOwXYd6HpABgMBPRyyrKb66uObm2qPuvp7v/791o39cSLa0rJ4sVxS1AhAlKxHwQD5RYhSKDB7pIy8AQDPtrb6RMTX3Lzkuh2b3jxz2bIXYIUiYAUkU0MwdML/+beTQ9HKagdFDLMPpe//I4nNS0RMICwbm9gxY/1/3TauovHGzv7+QJdns6cLQsAQ3ekBzji5UUfI0Z+eZk9st/O9s3b0dDIZGkkmeBkblVoQk+uaVSoq7nqg7uFnOc5ECeKDGtNTh7q7J/V07KawGYJgQjI9DA0FzDhkktKiZT++68KbXy/usCP2AbBkyZ6yCdHwidaHzz568pKPnzC/pat7AJGyKKRUcAspRMqiyNo2l8I4NopIv4AEyDQJehlSedZG8dDlnTt3NDz/3HLs2rlb6YEAGQEJw4rA9oF123bzju4BzD/K/vfjDhsXrq1cfM5j91IPgUv94aS+fMl9E+pqM7/Y8uamY15Z8TqSWdcXZAlfAZpmwYfG+bxHhmcgtTPNb65fypPH1TcvOGbuT6/83gMV119x5u3MrKiIeQQhiMfNWRw989O4s2dX+xkvvPQyurp7fejlpBlBYl+H8jXYHgO+h1RyGFu27FTlZaY5Z/bUM6ZOnTTjjG88+OnfLPz3LQAgy6oEvJTkIuc8hAA0FkARypUMRAwwE01fGLrie7++oGNn+3lPPP2yn0oXKOp7lMulwVzwjzrqGC1SVffnV9+Qt1BR8T6UJPhHtgSCWRGD6Y7cn+8vD0dfmNY0nuAqdn0PImQhI1xqT/ZKa7Dwn6O63dbuzEAsyx4MwyC2HYhsQU1vHEd1VXWvPJF/85dESzKteFYAgMVU6RVszc06rHmC4Cl4rqPCEYuqG8r7tit5N/BEoRh+pXc6zooI3P1oIvfQ0u0XjW6efOERRxx53cEzZn/noOmHXHvwrENvIyt61upNW/8EgODAJgA+KVZSQA+GkFeETds76eVXVzc8s/RF7Gjv9p2CYqfgMjOTx4KEESQzFBN5X6PnXlrtDw8Pf3zmjOhnCODFi5cIAJh85PfLGuqsO7ds3n7M408856UyPgstIB1fUd7Os+s7ZAZMoZgplbG54EghzZjc3jGo/vTM84Fssv+Wb1xzz9dKeGCleb/A/FyLdWv/wOAZTz69wu/qTivdjEjIgMgXmDLZgmKlQL4H33EAFhSOVEmHDX7q2Ve9NWs3HTS+AXe3XPJ0IwBEg1UayJCsiri+5CsIlhDQIckCISRAxJd9eeEnC3b6+hdeXKUrGRS1daOFYiJNaur44+ZrB8+c88qmHe6FT/36C1n1IaLGfHTR3Ym4aAsvSna9cNRPGiNVh1UZofKebJ61SIhcS0Nbqg9ql16hGTra+nvgWRp5yofm+VwTLqemWLXTZ3k/XDfj6o44x8X0JX0MAEr4dflCAQXHYU0PE2kSUmioqqyEFQh1dWxK9QMlfNpEYp/BBAC08clvd3/3Sdy+7+EDQItkIl2xKv6mlPh3nQJ27doJ186wUD4OPWyWrIjGkEqnsWt3NyczOSIhES2PIJslSg/30+aNm1V9TcVnp8275Def/exnBxcuXIgrf3D/xR2du0740wsrPN8wtYqKCFzPRnlUw+QJE0VdTSWbAcstuJ7R3tEj1m7YzGYgSq5niU1t7Up77hVx+snHx7965eJlRLQaAC6/9qFPDQ7s+uIfn3zOT6UKIhyuoEDYhAcFXUqMHj1BVsUqQYrR0bELHZ09bAXKyGefnIKtLVv2sheLxI6ZNHnWZQAuAfKAYJZSAFQkTfAVQ0gTQg+6vf1NHZf88MUKym+8ctmzL/Durn6uqqoXyi/AdXLqyCNmy1mzZr25qV0763c/OXdLPB4XpWAE/rUVBKW6KjDRUfToNRsee3hmfsIXl25do9xMjogIGXhY29nGShBgGCRCBvx0DpYveHrzOFEWizx1bXDZoyWnkePrWkvHqlufymRRcF1olgARQeoSwVAYJM2BF14dl9lrlb+Ht8Q0spuPSEtLCy9cuISWLF6oQNMkCEaRVamY5xECyOVzcGwH9VVRHDnvcKpvGPeyQHg9q8zM7t4dc55fvooHkhnSA+UwLQ0p9mn37h7KZ5Ozjj5mysz1L/PSL8d/PsHJJ7/y0orVsJUU1bUNcPIpaOTwcUcdSU1NDQ8XhPxpxvayTeWRhtHNzV8rjwaPXv7yaoawKFpeI7p2D/rt7btiY8dO/iKAiy+I/yqim5lLVi5bjc7uHqqpaSShA6lsCrFyk48/7nCuGzXx9w5iiy3Pj0wY33nVytdeG7t23RblOCzCVhBJO0evvrTKb6prOHHOnJW6K+HoQqiirwMolmCWEJoJqQX8WNPo8UH1/HkrVr8xdev2Tt+0KqTjOshnh3n82FHikFkzevqGQhf85kf/tqWlZbFMJBb6/8Jh3r8sQSmVXPlb+/n+8YXG0yYO9lZv6mpno8wkXdMwaOfIJ0LAMsAeQLbLddFaaqyoTnZV43aMu73QGq8oUjKXkk9SN6I5x4HrM5MUUMxQILYCFoiMFFYd6pa8Vn6/sPTChdjHCxshz5hLzBliLt2plOrwPRvRsMFHH3M4jR538C13/fGQa9sfjg2f9JU3Rx07w/hpLpc/9ck/v8i5TIqCgQDKwmXk+4rtfKGsvKJ2HICldRXhT/Z2dNb39A0rXYsIz1VIpdJq/hGHiMbmadclvv6pq982pPlLH77ilGmvtLfvPnjLlk4VLY+JQtbH2jfWcnV15QwACOihKcPDHbPbdu6AETTIDJvIZFPwPFtNP2iaqGtsuD/+1ZO/WPS0gYviS7fNmD7xod7e7uiaNeu9pqbRcsqEsTIaCUNAmePGPUJDdLIKKF8xVAkAXkBoBpGwkMnaZc11r9315tr1o19esZYDgQppGGUYGujjysoA5h52SM71q8++84ZTlrUsXiyXLPxwleOjryClU4QAPFC5afm3CgcvOnhwzFVD/f3I+x58x4UUAkJKkOtD2A7KWPDBjWOFWRV57K6xDy6jfZhKSkooRQAJCCFQ8Hx4rgtAgOhtmau/M4yYYSF1xUKAiaFUMUmma0JNnz5R1DU2rbz5GT8x9HAsuXRpXFuwYEZHffyFqxobm+ZWV5dXdvUMsGWapGkalALbBY8iQgYBgDz/2O6eARAJhu8il3EQDJSJhsaxMMtm77r21o6JQ0PbY4VCmnQ9Ag6MUeEySjePmoD2nQMgv0jekM1kCT5XAptNXVs/3S7Ymqt8DoWj5Pou8m6eJ08eKyZNnNK1qc2/FSD/3J+t1M+YlOYFCxY8e/l37r/k+PmH3jZ1cnNZIBBCJBjKBk19MO94i5YsSThnVh3GqHBdKAXlK5AuIDQNPiQ2b2uXHV3do3d07WRpRQgyCM9RqIxV8okfmyfKKxpuuv7KU54cSeweSBS+yylScsryf+64896PB2KfnFo7evrq3u0qk88LLWhCahqU7UPmPR4XrRFVgUjvZn33PaB77X06dFpQCamDhACIoJQCwOQUCmDPiaGFJS/5IC+EKR4HTZ++hFpaWnjJkiIf4ZIlC/Hgg/CZ1ylFM7lYjclF+mjfhyRCQ30dYJmvDC05MRmPx8WCZ1HMH4x/uu2qr4bW19VUHdO5u4893yPPc+FDA0EAynIAIG/bjX19fVC+R5owYOgmhAQ2b9sFTX/+x77r5ISypdSAnM1CFrZiS0/B6tzdD8sKCyk1KM8BSQJJWfOpi/uOgokjM9k8XA9sBC0qOB4KBZcbautJyNhTD/xwyboiWuKh3qKRZOPVn/vl+d+8vW38lMkzfFv1ptLJ3jc3dLY9/NvEDgBIIolqVsRK7XHOSGqwCy627diJgmuzNHUKhMvh2ArK99S8ww8RTaOnPXnnH2M/KPoc/7gOzv2Cgm0EdZ1aaduslntaxzU13bV1qDs66KfYFESSCIW8zeUeaEbzBKdQZ/zgv3queKFUurKP2J7IlUWiEILIdT0IIaHrGvL5PJTv1rY0dRhLgHzJLnpPEyuR2PfLK/7Z6UVUZwBEAlIIFFwfphQwNQ2k7ALA1NoKTpSeExN+xeCQJ2hPlTKUYhBEkZpGiAJAgCThg+E6NkwrADNgQQFYu3E7Vr62Vrr5VJluatB1AnPxhPQVQVpBJtbJ1A1kh/vJkgr5gl82ZYJ2pA5jgucbUGzCcQDLsmBZZQiGIoCrDQL3ukK8NSl7koJEzxZzfW+v3SIi9lPKVxGfWTE0TYJIQPmEnGvD82wYlk5CGigohqcUDBJsWhZ81tt7npqVbf0TUyLxj2tr2m84CgkAJUj9rPX2h69ec2XL6Nq6hR0dw+z4PvnM8H2PayvqKBgMbv1T5brfYvKufMl/2bOAW1tbkUgk4Lv6rkgoAEPXIIQCkUDB9zAwMIhcOlMdjdiVzNxJra2EfSoAIR6/Rtz9EsrPPHHmXF2WTWAHBMfJST9rDO0eWHPHz76yvPTVvZg/aa8eYgYczytGxHhP1T7S7IP90qk28uQCVGKSVQwfLW8avvdC0HFcSKmDFYonk9TgOg6UcpWUgOflQcQEVvCVCzBIOS6ZVoShFJx8WukmkYAXDop8I3scUIohpUaCBDzHAzHDMgyQUN6+rE4iQjy+VGto2EzAHACr0NXVxURFRs+2ti6eUG+pkY2KCPB8F5qQCFgWFDx4XgGQOjRDopBNiw3r16F5TPUnz71q6a+I6IVSQpQPKMj7hH1VsWvP5bW8OhYoW6grgicILAlSClSURSFMWvdqdWIXlV7e3jJSVe7neGvIslQkaAnb91jqGpEgMTQ0yNlMurZ+bPfHiSbdtXjxYrHwL/yQYm81EalvXPfr1qFd2y7o2T0EywhCIx/s5jCqqX7wwm/ctfBHN372GciHjOLFggAJwUW2XPYBdvfh4Is8MweKcS9VRKwQxe2hNAoF1BkEVkKxgtT1Ih0cA5ogTJ7QjIMOmiwEHHhOEpI8ECuwFMX9gjRoehmxT8ilkzKgE8qj0WVbtg08M6YJ41g50AVYCpDvOYDvgj0HzAW5R8/fvnFxIrFgH4SlJZ+vqhJSOEwk91CkSwFIUlDKhevmuaA8WKEolYXKMJhKU9vOHWrDhnU1B8+ccf3BJz55SmvrSblEopXerWL4gILsWeGll2K7ugSgSQlPMUgAUkhIIsDxgWugcQLeOy2kRKJ4g407rDXTasNttdWxcZu2dbIZAkXCQTg289q160RVVXni3MSjby5cePor8fhSDa3HqfVLltC0lhZuBZiI1DfuWPWx1I7l//Hg7/+IdCrnlwVD5BWy5Ltp/vznWyoaxtU3lZhw325BsyjCpDMAn7zSyUbA2+mRS5R/xS1XvKWjgkjH7ZMK+vfvTkfKwmA1BIaCnc+xcpimzj1YTZ4y96ZCNvWaUt3Kyw8q+HnoZohlsEwZVk0+b3NIekJoyJteIU0vb+x7+vF7vzR8zQ8e+EzAJAAOBFwICTgFB/0DuzGqoboZOFtX6h41chiUsvni69fed1Y0pM0vFMRmXRpvZjPJoSV/2LGufU1ieGzzscT6UmJR5P1kKEgh4LsuQkGJcWPH0mByED39Q3AlIRS2UMj59MILL6po1DrmtNMP+QIR3RmPs3g3c/aAgrxTDB1conDyHQesNAi/aMP6UDo+Adp3i94em7nr4OuX/GbShLHf3rZ9J3t2HpFwGIZGYvPmraqqKtJw2OGH33LZbc+clbhowba975UAU3zR+nm5/nW/WP3GlgDLkKptqJbsOUh5OTV+3DiKVsY6tnallgMgJUYyICM86wJgBVIC7Ot/aVzLGIMkmEs85KVIHhiQJCF9BAHACkfW19bUzFq3YRdLIpBgMFw2DeLOTv93dySOfvWvmdJ4HMJXYnM0UsaaEMSeghUIwClI6tixE9MnNR991gXHTCWi15cuXar19fUx0UL/su/86qu5dM9tK17eRMFACA11tYhFygpnfGr0o78pP/vzZY2SYOuSSRRj9kTwXR/sOZg4bioOP2LuQCo9bD33/HPB7W0diERiFI6EaHfXIFauWs2NzY3x/7x+cWfiSnrkH8G7ou2HBwiga5YLBZ+LJwcxwVNesYzP1Amz3+MexaYf7k2aP6+rrfmPhvqaup27epWdt0U4aMEyQ2L16nXK0MQRo0Y1PHf1D+//E8jY4rM5LEivZH708P6OgWNef21tdFfXMFdUNYiAaWBoqAvCJBxy2CFkVVTf9+vrztyKCY+bRA6XEu+lQ4BKSiLe/mAlJayd2i4gxuo+K7AaScYQFDOEENBAAQAgI7CqLBL5HJEi0giGoZNr26pt+1Z5xNyq286/4rGzf/y90zbvlQjRrr7hnC/ZTvrsbN7WAlaoO2gaNjEXuvpydyYSF738pW/WPVRmpC8Q0GKe66tQLCycfJ56ugfVti3baw86ePbXgKXnL1iwwAaAS697/BPS7/zOsudeoXUbtnixWKUgrEZVRbl58skfO2HBCZ+sbguPG2r0XiaCLHI7guB5DgzJaGys4wKmnheqylrzDsv8ur+3V6UzaVTEqqiqupY6u3rV+rUbamfNPeTq+nN/9jRA+b2LNQ8oyF8ubk4kEmBIs4iNUCwRgSCQBUDTIHRDAPMlsMzd5xnyVuRl5xXfW/zTIw4/tDU5tFylhrLCtyU0vRKeb4sXXlnPFVt3NkycNOaLkUgZCCbAOpLJNLZs2YGBgTRbRoC8go1UPo1MalBNGNssapsaOzYP0C9Lf85kpZh8H+R70InhCQUSPlgoQJQ88da3xtfjZAoAZ01Nh4TOkkxIoQDyoARDGRQGgJ6U9ueaikhvU11ldVt7vxLKEpoUYs3adWxa+rwZs2Y9dsN9K2/NuYHtphBBN73j7Pbtaz/x6oqVGBhKojwagSkJs6ZNRtPo8RaAz64Z2rT25Ibw8hmTmk9fsXoDpzMmhG4BmhBrN2znWHXVF665NdAE6/mX4ReaMgNdn3ztzS3RdIZ5zOipmpQCXZ3tvllTpoLBqt5VbTQ8b1zacvvJLBQUDBGCRgZ85DgYNMgypZN1ezruuPTIV79960OfP3jmtI8//efVKmspqqyohwsSL65406+sqZv9hdmzziHCj+NxfKim1n5pYilJtkRROUjXwaLYHeAqBV/x+z5zkdeDqW7mr2467/PNs+cdlv23Pz6x3MtzXotWVMIMhlHwAtQ/nOK+FW8q3dRIowA8F/BcxZKlMHWLLFNHPpvC0GCPamqIiaOPPkLBiH3vt1ct3FZUwgsL5B6XNTQJXTCk8CEFQ9MAoQNk4C8wtrAMoNPIM0mDQRp0kvBJQDc0kEZQghUA/OzSj6+56ke/ufuw2Qd9q7/nJeX7HodCZWQLQStXr1cp25/QPCZ5R7EKTGJocADrN2zgoWGbnQLQ09vFKKTd5lGjrWY9PAAAqxad5x590X13H3zQuJO379iu7R7oVuXVo4RulCHrJmn5y2u0UZ1DJ0XLYyf5irGjbRcGBwbZMMsIvkI2k+JIqAxHzDtC6IGxv33xF/PSh87dFpMQwtBMGBLQIMFSQ9CUMKTn234mQAB6OXDD5CmTj9iybSiyu2eIc5ZNwUAEg8N5WrV6rTi5tv6Kc+7YtDLxNXqFDxQrvrd5RLbLynYhCh48U8DXCH6hgHwmCy54OhB43xIRIibgC9nNfX/6yvhJ4xpPUu6cl1e+4SeTnQRNF7plQgqNHNeQuYILUAbKZwhIGJoBgo/k0DB7bt6fMnmMduS82Y5ZXn/Fjd9ouTMejwshSAEoAEcqpVw4Tp5z2TRsxwabKCbphAq9dTKWhhbrDpE7Pmzn0rDzadKljkIhC0szwH4BcPKqlGcQh573/e+fOH7SQSceH/zEU0894w0PJIXUNWHbjnh9xRtqxSuvQ+q68BWz47jKNE0ZDoeJdI+tqMWHH3KYNXXatO7eAbpn5J5E9Mi3Er+66YQT5n/r8SeXYWCgWxlmUEAQksNZbN7cpZTy2bRMSCmFaZpkSg3DgwMsyPNPO+VErbp+9IO/f2Ts9wEg19ZvlQVcqQkFx04BSodys7DzAo6T00wnaTKARZec9PwVP1524/yj/esefuRJv2d3m4xVxGBpQmzeuF7VVZU1zTuCfjj/ov8+nYiGPyyqu/0S8Y8zrivzDnOmoNxkVnnprKKc4wvHV5TzHOAJ9wPEjTkej4v/uvGkrq5B+tT0WVMeOeWUI+X4CTWCvRSnh3qV7zosWLKAZI3AliFYk4pdO62cXFIRbDpsznTtpBOO6wrExrbc+M2WW5i5CCzApQ3Kz4XtfFrls8OcTPUrO59U2eywsvMZJmUHinlL8daLHjJtKM/3PVt5dloV7KTy3azKZ4eV62RZiLxWzNYvoVWLrkjuGJ75/8Y0T3/8hOOO0crDQWFnMj75SgUMkwK6SaaQKqhLDlm6EOwqOzusAgbopOOPlkccc8wraa/+33/2g0+/WgzOgYnIv+Hnvd+pqh9z46mnfozHNtcIp5D2fddTkiyORMqpIlYlAlZASCng2nmVzQz5sZhBp54yX5s0ZeLydcnq/9ywrDYDAJGqFHw3a2bSgyqXG+RMuk9lUn2qkEsrpRwhRVIvKifw1JpRd9SNanzh0NnjpesMe8nhblWwh5Vy8nj1pZfc9i1rj5rXMHg58OGhNuxnJlbRm03nU9trglGaM3qiNiQcsC5gKSEmldfCV97aok/7/sfwCA94InFGB5rPXnjFVz72HyefXHPOzIN7DtnV2S96eoeQThfg+g6IHJiWAV1KBC2Lmkc3oaa6erisLPZkTzpywy+//4k1byvFLtpxPiR6J04cI4aH0yIYisBXCoZJoq6uErlCtg0AlFJERKVLbneIfj4wcfxokcnZIlIWg+vYCIU0UVNZhny6fysArFvXUuorH98z76S1Z31s/qzLa6rLz+nu6qxp79iFVDYDx/EgZPHGuqmjqrqSqmqqUF1d7lVU1y1Z0dH49cdvmrt777liZsIuyn/3Clz+rR/8YfVpp1e29nT3Tmzb2YvUcA65fBZ2IQdAoKysHNFwiBobqlFfVzUcrar8/bqtw9996M65AyOYY2s73+ifXRHpO2j62Jra6goYuo5cegj1tVGUR0PD27p72kunqFy1KJGcc8Oyq2bOmvp74lxlR2c3TMtEOBCAnUuLTHIQZl3VqbW1J36XiLL4EFpu9y9w5NKxOveBC2sX1My+PhiOzHCFHwVDl0oNu+nM1jd7Nl79h7Nu3PTXIPXt/d0jv3RX2bHTqk83hHNOLpubls8XwgxlgT2NBGwBZAOB4LARjC6zvYY7brr8iDeAIhh1Yq8+hZFF95lzrzt06tja61hpY0mzcgwvLKTyXeUtf2nF2huWLbll68h3Rz4//9Ub545piN2oWKsjWENAIaxJz89nM08/88RT169a9eie1tu9F/dXL39melXl4H8U8oMnZvPpUcr3NQVyQSDLshCKlnfroYrnUwXt4ZsvvvuPwBL/XeapxI1O/Ln4403jYnymctJn23ahJpfP6G6hEJACWiAYTAYtq1s3g8uSeXnXrd/+zGt7v6eRsZ1/1Y/PqYpGL/V8aQhQ3slnNEO6TtZO//bmG+65GVjv4K0uSZybuP/0uoh3gZ2zJxCJgmmYjpfPAcqO2AX7vpuvv+I7zPA/DAbd/Rc9/PefrJx47DFWkx4NW/15oy/XNrzyxWUpnLcq+TdqH8UZtGeRT4uHv3bOkdWVRiCQ9ygSCCrl2rZj5wr2xiF7+PGbFvYU9QDU2hp/Txid2JxvRo+ZNzO0JjM1NyfYWTHgDjnL7nq6H7j3XdE5ps2/rG7imDnWw09M7Tvt5NXlvf1t/orHE/0AvH2NnbmViIpjOPrMn8QOn+KOKY/Ve44WsA32RX//cHhDb2rwqTsubHunEr/rxrGX0p923j2No0eHKkc1jbYthj7Q3xXN2Nnc2u5gxzM//vTAntMHIxjHb5d5LXc2VpRVa32D0UxtIE/Pv/iMl2y/LfnOBT7Cx47ms63Pfn5+tWNHCzvT/Ur3haqngeB/33VFDwAXB+RvVHz+e6mYPxgsP9EHQ3V/N6oF+luuofe+dIRm4AOO+wPN0wehKXi/77xb3xm9y3/8T6Ll778nSGkhcCm61drayu8Es/77FWXfSIIlILW/4ngvmQ97XfC+1+/Buio6sPTWSuO/buxvzyP9deN+uxK8HfmxFUBrsdfmA0ST9pwub1uZ73ldEZer9a0SnHgR8O5DRVY8IAfkgLyH/H9776SYrtJcJAAAAABJRU5ErkJggg==',YC_FT='data:image/png;base64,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';
function sdPdfMake(rows,ND){
  const {jsPDF}=window.jspdf; const doc=new jsPDF({unit:'pt',format:'a4'});
  const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const fd=s=>{ const p=String(s||'').split('-'); return p.length===3? p[2]+'-'+MON[Number(p[1])-1]+'-'+p[0] : String(s||''); };
  const asc=v=>String(v==null?'':v).replace(/[^\x20-\x7E]/g,'').trim();
  const NAVY=[31,47,79], COL=d=>({exp:[240,190,190],'30':[248,203,173],'60':[252,228,214],'90':[255,242,204],ok:[226,239,218],missing:[238,241,244]})[expiryBand(d)];
  const n0=v=>Number(v)||0;
  // one section per supervisor: all of his stores together, stores in order, then by expiry
  const supOf=e=>asc(e.supervisor)||'Unassigned';
  const bySup=new Map(); rows.slice().sort((a,b)=>String(a.market).localeCompare(String(b.market))||String(a.expiry).localeCompare(String(b.expiry))).forEach(e=>{ const k=supOf(e); if(!bySup.has(k)) bySup.set(k,[]); bySup.get(k).push(e); });
  const sups=[...bySup.keys()].sort((a,b)=>a==='Unassigned'?1:b==='Unassigned'?-1:a.localeCompare(b));
  const today=fd(todayStr()); let first=true; const TW={};
  sups.forEach(sn=>{
    const list=bySup.get(sn); if(!first) doc.addPage(); first=false;
    const nSt=new Set(list.map(e=>e.market)).size;
    doc.setFont('helvetica','bold'); doc.setFontSize(16); doc.setTextColor(31,47,79);
    const T1='Nestlé Expiry Report'+(ND===null?'':' - '+(ND<0?'Expired Items':'Items Expiring Within '+ND+' Days')); doc.text(T1,40,48); TW[doc.internal.getCurrentPageInfo().pageNumber]=doc.getTextWidth(T1);
    doc.setFont('helvetica','normal'); doc.setFontSize(10); doc.setTextColor(90,90,90);
    const tot=[0,0,0]; let prev=null, band=0;
    const body=list.map((e,i)=>{ const d=expiryDisplayDays(e.expiry), q=[n0(e.cs),n0(e.ou),n0(e.pc)]; q.forEach((v,j)=>tot[j]+=v); if(e.market!==prev){ band^=1; prev=e.market; } e._b=band; return [i+1, asc(e.market), asc(e.cat)||'New', asc(e.pieceBc||e.caseBc||e.sku), asc(e.desc), fd(e.expiry), d<0?'Expired':d, q[0]||'-', q[1]||'-', q[2]||'-']; });
    doc.text('Regional Manager: '+sn+'   |   Report date: '+today+'   |   Stores: '+nSt+'   |   Items: '+list.length,40,66);
    doc.autoTable({startY:80, margin:{left:40,right:40,top:44,bottom:75},
      head:[['#','Store','Category','Barcode','Item Description','Expiry Date','Days Left','Case','Outer','Piece']], body,
      styles:{font:'helvetica',fontSize:8,cellPadding:3.5,valign:'middle',halign:'center',lineColor:[210,214,222],lineWidth:0.5,textColor:[20,20,20]},
      headStyles:{fillColor:NAVY,textColor:255,fontStyle:'bold'},
      columnStyles:{0:{cellWidth:20},1:{halign:'left',cellWidth:92,fontStyle:'bold'},2:{cellWidth:52},3:{cellWidth:62},4:{halign:'left',cellWidth:'auto'},5:{cellWidth:56},6:{cellWidth:34},7:{cellWidth:28},8:{cellWidth:28},9:{cellWidth:28}},
      didParseCell:h=>{ if(h.section!=='body') return; const e=list[h.row.index]; if(e._b) h.cell.styles.fillColor=[244,246,250]; if(h.column.index===5||h.column.index===6){ const d=expiryDisplayDays(e.expiry); h.cell.styles.fillColor=COL(d); if(d<0){h.cell.styles.textColor=[155,28,28];h.cell.styles.fontStyle='bold';} } }
    });
    let y=doc.lastAutoTable.finalY+20; if(y>765){ doc.addPage(); y=50; }
    doc.setFontSize(10); doc.setTextColor(30,30,30); doc.setFont('helvetica','normal'); doc.text('Total quantity: ',40,y);
    let x=40+doc.getTextWidth('Total quantity: '); const tt='Case '+tot[0]+'  Outer '+tot[1]+'  Piece '+tot[2]; doc.setFont('helvetica','bold'); doc.text(tt,x,y); x+=doc.getTextWidth(tt)+8;
    doc.setFont('helvetica','normal'); doc.text('|   Colour key:',x,y); x+=doc.getTextWidth('|   Colour key:')+8;
    [['Expired',-1],['<= 30 days',10],['31-60 days',45],['61-90 days',75],['> 90 days',120]].forEach(k=>{ if((k[1]<0&&!list.some(e=>expiryDisplayDays(e.expiry)<0))||(k[1]>90&&!list.some(e=>expiryDisplayDays(e.expiry)>90))||(ND!==null&&k[1]>ND)) return; const w=doc.getTextWidth(k[0])+10; doc.setFillColor(...COL(k[1])); doc.rect(x,y-10,w,14,'F'); doc.text(k[0],x+5,y); x+=w+6; });
  });

  const NP=doc.internal.getNumberOfPages(),PW=doc.internal.pageSize.getWidth(),PH=doc.internal.pageSize.getHeight(),RR=PW-40;
  doc.setDrawColor(30,41,84); doc.setLineWidth(1.2);
  const arr=(x1,x2,y,h)=>{ doc.line(x1,y,x2,y); if(h){ doc.line(x2,y,x2-7,y-4); doc.line(x2,y,x2-7,y+4); } };
  for(let p=1;p<=NP;p++){ doc.setPage(p);
    if(TW[p]!==undefined){ const s=30,yc=44; doc.addImage(YC_LOGO,'PNG',RR-s,yc-s/2,s,s); arr(40+TW[p]+18,RR-s-8,yc,true); }
    else if(p<NP){ const s=26,yc=21; doc.addImage(YC_LOGO,'PNG',RR-s,yc-s/2,s,s); arr(40,RR-s-8,yc,true); }
    else arr(40,RR,21,false);
    if(p===NP){ const fw=86.3,fh=22.1,ls=28; doc.addImage(YC_FT,'PNG',(PW-fw)/2,PH-8-fh,fw,fh); doc.addImage(YC_LOGO,'PNG',(PW-ls)/2,PH-8-fh-ls,ls,ls); }
  }
  const nm=$('sdMarket').value||$('sdCust').value||'All_Markets';
  doc.save((asc(nm)||'Report').replace(/[\\/:*?"<>|]/g,'').replace(/\s+/g,'_')+(ND===null?'_Expiry_Report.pdf':ND<0?'_Expired_Items.pdf':'_Expiry_'+ND+'_Days.pdf'));
  toast('تم تجهيز التقرير ✓');
}
async function sdXlsx(rows){
  const wb=new ExcelJS.Workbook(); wb.creator='Expiry Tracker'; wb.calcProperties.fullCalcOnLoad=true;
  const NAVY='FF1F2F4F';
  const hdr=ws=>{ const r=ws.getRow(1); r.height=26; r.eachCell(c=>{ c.font={bold:true,color:{argb:'FFFFFFFF'},name:'Arial'}; c.fill={type:'pattern',pattern:'solid',fgColor:{argb:NAVY}}; c.alignment={vertical:'middle',horizontal:'center',wrapText:true}; }); };
  const body=(ws,leftCol)=>ws.eachRow((row,n)=>{ if(n>1) row.eachCell({includeEmpty:true},c=>{ c.border={bottom:{style:'thin',color:{argb:'FFE3E6EC'}}}; c.alignment={vertical:'middle',horizontal:c.col===leftCol?'left':'center'}; if(!c.font||!c.font.bold) c.font={name:'Arial',size:10}; }); });
  const labels=['منتهي','حرج 30 يوم','قريب 31-60','متابعة 61-90','سليم +90'];
  const colors=['FFF8C9C9','FFFFD9B8','FFFFF1B3','FFE6E9EE','FFD9F0DC'];
  const statName=d=>d<0?labels[0]:d<=30?labels[1]:d<=60?labels[2]:d<=90?labels[3]:labels[4];
  const STAT=r=>`IF(K${r}<0,"${labels[0]}",IF(K${r}<=30,"${labels[1]}",IF(K${r}<=60,"${labels[2]}",IF(K${r}<=90,"${labels[3]}","${labels[4]}"))))`;
  const dt=s=>new Date(s+'T00:00:00Z');
  const ws=wb.addWorksheet('تفاصيل الصلاحيات',{views:[{rightToLeft:true,state:'frozen',ySplit:1}]});
  ws.columns=[{header:'السوق',key:'market',width:26},{header:'المشرف',key:'sup',width:16},{header:'الفئة',key:'cat',width:13},{header:'SKU',key:'sku',width:11},
    {header:'وصف الصنف',key:'desc',width:42},{header:'باركود الحبة',key:'pcb',width:16},{header:'باركود الكرتون',key:'csb',width:16},
    {header:'رقم التشغيلة',key:'batch',width:13},{header:'تاريخ الإدخال',key:'created',width:16},
    {header:'تاريخ الانتهاء',key:'expiry',width:13},{header:'الأيام المتبقية',key:'days',width:11},{header:'الحالة',key:'status',width:14},
    {header:'كرتون',key:'cs',width:8},{header:'أوتر',key:'ou',width:8},{header:'حبة',key:'pc',width:8},
    {header:'المروج',key:'promoter',width:16},{header:'المدينة',key:'city',width:11},{header:'القناة',key:'ch',width:11},{header:'ملاحظات',key:'notes',width:22}];
  rows.forEach((e,i)=>{ const r=i+2, d=daysLeft(e.expiry);
    ws.addRow({market:e.market,sup:e.supervisor||'',cat:e.cat,sku:e.sku,desc:e.desc,pcb:e.pieceBc,csb:e.caseBc,batch:e.batch,
      created:e.createdAt?new Date(e.createdAt):'', expiry:dt(e.expiry), days:{formula:`J${r}-TODAY()`,result:d}, status:{formula:STAT(r),result:statName(d)},
      cs:e.cs,ou:e.ou,pc:e.pc,promoter:e.promoter,city:e.city||'',ch:e.channel||'',notes:e.notes||''}); });
  ws.getColumn('created').numFmt='dd/mm/yyyy hh:mm'; ws.getColumn('expiry').numFmt='dd/mm/yyyy';
  body(ws,5); hdr(ws); const last=rows.length+1; ws.autoFilter={from:'A1',to:`S${last}`};
  const fill=c=>({type:'pattern',pattern:'solid',bgColor:{argb:c}});
  ws.addConditionalFormatting({ref:`J2:L${last}`,rules:[
    {type:'expression',priority:1,formulae:['$K2<0'],style:{fill:fill(colors[0]),font:{color:{argb:'FF9B1C1C'},bold:true}}},
    {type:'expression',priority:2,formulae:['AND($K2>=0,$K2<=30)'],style:{fill:fill(colors[1]),font:{color:{argb:'FF9A4100'},bold:true}}},
    {type:'expression',priority:3,formulae:['AND($K2>30,$K2<=60)'],style:{fill:fill(colors[2])}},
    {type:'expression',priority:4,formulae:['AND($K2>60,$K2<=90)'],style:{fill:fill(colors[3])}},
    {type:'expression',priority:5,formulae:['$K2>90'],style:{fill:fill(colors[4])}}]});
  const D="'تفاصيل الصلاحيات'";
  const colorHdr=(sheet,firstCol)=>colors.forEach((c,j)=>{ const cell=sheet.getRow(1).getCell(firstCol+j); cell.fill={type:'pattern',pattern:'solid',fgColor:{argb:c}}; cell.font={bold:true,color:{argb:'FF1D2433'},name:'Arial'}; });
  const markets=[...new Set(rows.map(e=>e.market))].sort((a,b)=>String(a).localeCompare(String(b),'ar'));
  const sm=wb.addWorksheet('ملخص حسب السوق',{views:[{rightToLeft:true,state:'frozen',ySplit:1}]});
  sm.columns=[{header:'السوق',width:26},{header:'المشرف',width:16},{header:'المدينة',width:11},...labels.map(l=>({header:l,width:13})),{header:'الإجمالي',width:10},{header:'أقرب تاريخ انتهاء',width:16}];
  markets.forEach((m,i)=>{ const r=i+2, mr=rows.filter(e=>e.market===m);
    sm.addRow([m,mr[0].supervisor||'',mr[0].city||'',...labels.map(l=>({formula:`COUNTIFS(${D}!$A:$A,$A${r},${D}!$L:$L,"${l}")`,result:mr.filter(e=>statName(daysLeft(e.expiry))===l).length})),
      {formula:`SUM(D${r}:H${r})`,result:mr.length},{formula:`_xlfn.MINIFS(${D}!$J:$J,${D}!$A:$A,$A${r})`,result:dt(mr.map(e=>e.expiry).sort()[0])}]); });
  sm.getColumn(10).numFmt='dd/mm/yyyy'; body(sm,0); hdr(sm); colorHdr(sm,4);
  if(markets.length) sm.autoFilter={from:'A1',to:`J${markets.length+1}`};
  const soon=rows.filter(e=>daysLeft(e.expiry)<=90).sort((a,b)=>String(a.expiry).localeCompare(String(b.expiry)));
  const ws4=wb.addWorksheet('أقرب الانتهاءات (90 يوم)',{views:[{rightToLeft:true,state:'frozen',ySplit:1}]});
  ws4.columns=[{header:'الحالة',width:14},{header:'الأيام المتبقية',width:11},{header:'تاريخ الانتهاء',width:13},{header:'المشرف',width:16},{header:'السوق',width:26},{header:'وصف الصنف',width:42},{header:'SKU',width:11},{header:'كرتون',width:8},{header:'أوتر',width:8},{header:'حبة',width:8},{header:'المروج',width:16}];
  soon.forEach(e=>{ const d=daysLeft(e.expiry); const row=ws4.addRow([statName(d),d,dt(e.expiry),e.supervisor||'',e.market,e.desc,e.sku,e.cs,e.ou,e.pc,e.promoter]);
    const c=d<0?colors[0]:d<=30?colors[1]:d<=60?colors[2]:colors[3]; [1,2,3].forEach(k=>row.getCell(k).fill={type:'pattern',pattern:'solid',fgColor:{argb:c}}); });
  ws4.getColumn(3).numFmt='dd/mm/yyyy'; body(ws4,6); hdr(ws4);
  if(soon.length) ws4.autoFilter={from:'A1',to:`K${soon.length+1}`};
  const XL=await xlLang(); if(!XL) return; xlBi(wb,XL); const buf=await wb.xlsx.writeBuffer();
  const mk=$('sdMarket').value||$('sdCust').value;
  const fname='صلاحيات_'+(mk||'كل_الأسواق').replace(/[\\/:*?"<>|]/g,'')+'_'+todayStr()+'.xlsx';
  const url=URL.createObjectURL(new Blob([buf],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}));
  const a=document.createElement('a'); a.href=url; a.download=fname; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),60000); toast('تم تجهيز الملف ✓');
}

(async function boot(){
  if(['supervisor','manager'].includes(window.YXLoginStore.role())){location.replace(mxLinkFor('/sup'));return;}

  const RG=String(window.REGION||'').replace(/[^a-z]/g,'');
  const cached=LS.get('boot_'+RG,null), active=!!yxVisitOwner()&&!!window.YXLoginStore.get('ycx.ptok'), wb=yxVisitKey(visit());
  const use=b=>{if(!b||!Array.isArray(b.items))throw Error('catalog');applyBoot(b);};
  const fetchFresh=async()=>{const b=await run('getBoot',RG);if(!b||!Array.isArray(b.items))throw Error('catalog');return b;};
  if(active&&Array.isArray(cached?.items)){
    yxGoalCatalogCached=true;use(cached);void start();
    if(navigator.onLine)void fetchFresh().then(b=>{if(!yxVisitOwner()||yxVisitKey(visit())!==wb)return;LS.set('boot_'+RG,b);yxGoalCatalogCached=false;use(b);yxVisitDraw();}).catch(()=>{});
  }else{
    try{const b=await fetchFresh();use(b);LS.set('boot_'+RG,b);}
    catch(_){if(Array.isArray(cached?.items)){yxGoalCatalogCached=true;use(cached);}else{$('v-loading').innerHTML='<div class="card empty">تعذّر التحميل. تأكد من الإنترنت وأعد فتح الرابط.</div>';return;}}
    void start();
  }

  // تحديث بيانات المروج المسجّل سابقاً (لإضافة المشرف)
  try{ const L=LS.get('empOk',null); if(L&&L.emp&&L.code&&L.sup===undefined){ const r=await run('checkEmp',L.emp,L.code,PIN); if(r&&r.ok){ LS.set('empOk',{...L,name:r.name,city:r.city||'',sup:r.sup||''}); renderLogin(); } } }catch(e){}
})();

/* ===== تقارير داخل اللوحة ===== */
(function(){
const loadScr=u=>new Promise((res,rej)=>{const s=document.createElement('script');s.src=u;s.onload=res;s.onerror=()=>rej(new Error('net'));document.head.appendChild(s)});
const loadLibs=async()=>{if(!window.html2canvas)await loadScr('/lib/html2canvas.min.js');if(!(window.jspdf&&window.jspdf.jsPDF))await loadScr('/lib/jspdf.umd.min.js')};
const SB='https://demo.ycheck.local',KEY='demo-publishable-key';
const g=k=>{try{return window.YXLoginStore.get('ycx.'+k)}catch(e){return null}};
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

async function post(n,body,bearer){const r=await fetch(SB+'/rest/v1/rpc/'+n,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json',Authorization:'Bearer '+(bearer||KEY)},body:JSON.stringify(body)});const j=await r.json().catch(()=>null);if(!r.ok){const e=new Error((j&&j.message)||'err');e.status=r.status;throw e}return j}
async function rpc(n,a){const t=g('supTokB');if(!t)throw new Error('سجّل دخولك من لوحة المشرف أولاً');
 if(String(t).startsWith('eyJ')){const jwt=g('mgr')?.jwt||t;try{return await post(n,{...a,tok:''},jwt)}catch(e){if(e.status===401&&g('mgr')?.rt){const current=await window.BR.call('refreshManagerSession',[jwt]);return await post(n,{...a,tok:''},current)}throw e}}
 return await post(n,{...a,tok:t})}
const DAY=864e5;
const riy=()=>{const d=new Date(Date.now()+3*36e5);return Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate())};
const dleft=e=>expiryDisplayDays(e)??NaN;
const dstr=t=>new Date(t).toLocaleDateString('en-GB',{timeZone:'Asia/Riyadh'});
let E=[],M=[];
const ARN=new Map();let CF='',MF='',MKV=false;
const arFmt=a=>esc(a).replace(/\d+(?:\.\d+)?(?:\s?[×x+]\s?\d+(?:\.\d+)?)*/g,m=>'<bdi dir="ltr">'+m+'</bdi>');
const itn=(d,sku)=>{const a=ARN.get(String(sku))||'';return `<span class="itn"><span class="en">${esc(d)}</span>${a?`<span class="ar">${arFmt(a)}</span>`:''}</span>`};
const qty=x=>{const p=[];[['كرتون',x.cs],['أوتر',x.ou],['حبة',x.pc]].forEach(([l,v])=>{v=+v||0;if(v)p.push(l+' <bdi dir="ltr">'+v+'</bdi>')});return p.join(' · ')||'—'};
function st(d){return ({exp:['منتهي','exp'],'30':['حرج','cri'],'60':['قريب','near'],'90':['للعلم','ok90']})[expiryBand(d)]||null}
async function init(){
 try{const [e,b]=await Promise.all([rpc('y_sup_entries',{}),rpc('y_boot',{})]);E=e||[];M=(b&&b.markets)||[];ARN.clear();((b&&b.items)||[]).forEach(r=>{if(r&&r[6])ARN.set(String(r[1]),r[6])})}
 catch(x){$('repSt').innerHTML='<span class="err">'+esc(x.message)+'</span>';return}
 const sups=[...new Set(E.map(x=>x.supervisor).filter(Boolean))].sort();
 if(sups.length) M=M.filter(m=>sups.includes(m.s));
 render(sups);
}
function render(sups){
 const app=$('repApp');
 app.innerHTML=`
 <div class="card"><h2><svg class="yxmi-svg" data-yxmi="warn" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4l9 15H3L12 4Zm0 6v4m0 2v.2"/></svg> تنبيه الأصناف (حتى 90 يوم)</h2><div class="kpi k4" id="k1"></div><div class="row" style="margin-top:8px"><select id="fs"><option value="">كل المشرفين</option>${sups.map(s=>`<option>${esc(s)}</option>`).join('')}</select></div><div id="crit"></div></div>
 <div class="card"><h2>📍 أسواق ما انزارت</h2><div class="row"><span class="hint">آخر إدخال قبل أكثر من</span><select id="th"><option>3</option><option>7</option><option>14</option></select><span class="hint">أيام</span></div><div id="unv"></div></div>
 <div class="card"><h2>📄 تقرير أسبوعي (PDF)</h2><div class="row"><select id="ws">${sups.map(s=>`<option>${esc(s)}</option>`).join('')}</select><button class="btn" id="dl">⬇️ تحميل PDF</button><button class="btn" id="pr" style="background:#e8ecf4;color:#1f2f4f">طباعة</button></div><div class="hint noprint" id="dlst">يحمّل ملف PDF مباشرة على جهازك.</div><div id="wk"></div></div>`;
 const draw=()=>{
  const sf=$('fs').value;const L0=E.filter(x=>(!sf||x.supervisor===sf)&&dleft(x.expiry)<=90).map(x=>({...x,d:dleft(x.expiry)})).sort((a,b)=>a.d-b.d);
  const BD={cri:x=>expiryAlert30(x.d),b60:x=>expiryBand(x.d)==='60',b90:x=>expiryBand(x.d)==='90'},BC={},BM={};Object.keys(BD).forEach(k=>{const a=L0.filter(BD[k]);BC[k]=a.length;BM[k]=new Set(a.map(x=>x.market)).size});const NX=L0.filter(x=>x.d<0).length;const nM=new Set(L0.map(x=>x.market)).size;const tl=(k,n,t)=>`<div class="tile c-${k} ${CF===k?'on':''}" data-k="${k}"><b>${n}<small> صنف</small></b><span>${t}</span><i>${'<bdi dir="ltr">'+BM[k]+'</bdi> '+(BM[k]===1?'سوق':'أسواق')}</i></div>`;
  $('k1').innerHTML=tl('cri',BC.cri,'حرج أو منتهي')+tl('b60',BC.b60,'<bdi dir="ltr">31–60</bdi> يوم')+tl('b90',BC.b90,'<bdi dir="ltr">61–90</bdi> يوم');
  const L1=L0.filter(x=>!CF||BD[CF](x));
  const L=L1.filter(x=>!MF||x.market===MF);
  let mkh='';
  if(MKV){const cnt={};L1.forEach(x=>{cnt[x.market]=(cnt[x.market]||0)+1});mkh='<div class="chips">'+Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a]).map(k=>`<button class="chip ${MF===k?'on':''}" data-m="${esc(k)}">${esc(k)} <bdi dir="ltr">${cnt[k]}</bdi></button>`).join('')+'</div>'}
  const fl=(CF||MF)?`<div class="hint" style="margin:6px 0">${({cri:'حرج أو منتهي (حتى 30 يوم)'+(NX?' · منهم '+NX+' منتهي':''),b60:'باقي 31 إلى 60 يوم',b90:'باقي 61 إلى 90 يوم'})[CF]||''}${CF&&MF?' · ':''}${MF?esc(MF):''} <button class="chip" id="clrf">✕ إلغاء الفلتر</button></div>`:'';
  $('crit').innerHTML=mkh+fl+(L.length?L.slice(0,300).map(x=>{const s=x.d>60?['للعلم','ok90']:st(x.d);return `<div class="crow"><div class="cit">${itn(x.desc,x.sku)}</div><div class="meta"><span class="b ${s[1]}">${s[0]}</span><span>${x.d<0?'منتهي منذ <bdi dir="ltr">'+(-x.d)+'</bdi> يوم':'باقي <bdi dir="ltr">'+x.d+'</bdi> يوم'}</span><span>📍 ${esc(x.market)}</span><span>📅 <bdi dir="ltr">${esc(String(x.expiry).slice(0,10))}</bdi></span></div><div class="q">${qty(x)}</div></div>`}).join('')+(L.length>300?'<div class="hint">يعرض أول 300</div>':''):'<div class="hint">لا يوجد أصناف 👍</div>');
  const th=+$('th').value,last={};E.forEach(x=>{const t=Date.parse(x.createdAt);if(!last[x.market]||t>last[x.market])last[x.market]=t});
  const U=M.map(m=>({m:m.m,c:m.c,s:m.s,n:last[m.m]?Math.floor((Date.now()-last[m.m])/DAY):null})).filter(u=>(sf?u.s===sf:true)&&(u.n===null||u.n>=th)).sort((a,b)=>(b.n==null?9999:b.n)-(a.n==null?9999:a.n));
  $('unv').innerHTML=U.length?`<div class="hint">${U.length} سوق</div><table><tr><th>السوق</th><th>المدينة</th><th>المشرف</th><th>آخر إدخال</th></tr>`+U.map(u=>`<tr><td>${esc(u.m)}</td><td>${esc(u.c)}</td><td>${esc(u.s)}</td><td>${u.n==null?'ما انزار':'قبل '+u.n+' يوم'}</td></tr>`).join('')+'</table>':'<div class="hint">كل الأسواق انزارت 👍</div>';
 };
 $('fs').onchange=()=>{MF='';draw()};$('th').onchange=draw;
 $('k1').onclick=e=>{const t=e.target.closest('.tile');if(!t)return;const k=t.dataset.k;if(k==='mk'){MKV=!MKV;if(!MKV)MF=''}else CF=(CF===k?'':k);draw()};
 $('crit').onclick=e=>{const c=e.target.closest('.chip');if(!c)return;if(c.id==='clrf'){CF='';MF='';}else if(c.dataset.m!=null){MF=(MF===c.dataset.m?'':c.dataset.m)}draw()};
 draw();
 const wk=()=>{
  const s=$('ws').value;if(!s){$('wk').innerHTML='';return}
  const from=Date.now()-7*DAY,mine=E.filter(x=>x.supervisor===s),wkE=mine.filter(x=>Date.parse(x.createdAt)>=from);
  const mk=M.filter(m=>m.s===s),vis=new Set(wkE.map(x=>x.market)),pr=new Set(wkE.map(x=>x.promoter));
  const crit=mine.map(x=>({...x,d:dleft(x.expiry)})).filter(x=>x.d<=30).sort((a,b)=>a.d-b.d);
  const byM={};crit.forEach(x=>{(byM[x.market]=byM[x.market]||[]).push(x)});
  $('wk').innerHTML=`<div class="only-print" style="display:block"><h2 style="margin-top:14px">تقرير أسبوعي - ${esc(s)}</h2><div class="hint">${dstr(from)} إلى ${dstr(Date.now())}</div>
  <div class="kpi" style="margin:8px 0"><div><b>${mk.length}</b>أسواقه</div><div><b>${vis.size}</b>زارها هذا الأسبوع</div><div><b>${wkE.length}</b>إدخالات</div><div><b>${pr.size}</b>مروجين سجّلوا</div><div><b>${crit.length}</b>حرج/منتهي</div></div>
  <h3>الأصناف الحرجة حسب السوق</h3>${Object.keys(byM).length?Object.keys(byM).sort().map(k=>`<b>${esc(k)}</b><table><tr><th>الصنف</th><th>الانتهاء</th><th>الأيام</th></tr>${byM[k].map(x=>`<tr><td style="width:62%">${itn(x.desc,x.sku)}</td><td>${esc(String(x.expiry).slice(0,10))}</td><td>${x.d}</td></tr>`).join('')}</table>`).join(''):'<div class="hint">لا يوجد</div>'}
  <h3>أسواق ما سجّل فيها أحد هذا الأسبوع</h3><div>${mk.filter(m=>!vis.has(m.m)).map(m=>esc(m.m)).join('، ')||'لا يوجد'}</div></div>`;
 };
 $('ws').onchange=wk;$('pr').onclick=()=>{wk();document.body.classList.add('printrep');setTimeout(()=>{window.print();setTimeout(()=>document.body.classList.remove('printrep'),800)},50)};$('dl').onclick=dlpdf;window.__wk=wk;wk();
}

const YC_LOGO='data:image/png;base64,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',YC_FT='data:image/png;base64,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';
async function dlpdf(){
 const b=$('dl'),m=$('dlst');b.disabled=true;m.textContent='جاري تجهيز الملف...';
 try{
  await loadLibs();window.__wk();const src=$('wk').firstElementChild;if(!src)throw new Error('اختر مشرفاً');
  await document.fonts.ready;
  const box=document.createElement('div');box.style.cssText='position:fixed;left:-10000px;top:0;width:794px;background:#fff;padding:28px;direction:rtl;font-family:Cairo,system-ui,sans-serif;color:#1d2433';
  const cl=src.cloneNode(true),h2=cl.querySelector('h2'),ttl=h2?h2.textContent:'';if(h2)h2.remove();
  box.innerHTML='<div style="display:flex;align-items:baseline;gap:12px;border-bottom:3px solid #1f2f4f;padding-bottom:8px;margin-bottom:8px"><b style="font-size:22px;color:#1f2f4f;white-space:nowrap">YCheck <span style="color:#10b981">X</span></b><span style="color:#b6bccb;font-size:20px">|</span><span style="font-size:19px;font-weight:700;color:#1d2433">'+esc(ttl)+'</span></div>'+cl.innerHTML;
  box.querySelectorAll('table').forEach(t=>{t.style.fontSize='11px'});
  document.body.appendChild(box);
  const cv=await html2canvas(box,{scale:2,backgroundColor:'#fff',useCORS:true});
  document.body.removeChild(box);
  const {jsPDF}=window.jspdf,pdf=new jsPDF({unit:'pt',format:'a4'}),W=pdf.internal.pageSize.getWidth(),H=pdf.internal.pageSize.getHeight();
  const TOP=0,BOT=75;const ph=Math.floor(cv.width*(H-TOP-BOT)/W);const NPG=Math.ceil(cv.height/ph);let y=0,first=true,pg=0;
  while(y<cv.height){
   const h=Math.min(ph,cv.height-y),pc=document.createElement('canvas');pc.width=cv.width;pc.height=h;
   pc.getContext('2d').drawImage(cv,0,y,cv.width,h,0,0,cv.width,h);
   if(!first)pdf.addPage();first=false;
   pdf.addImage(pc.toDataURL('image/jpeg',0.92),'JPEG',0,TOP,W,h*W/cv.width);y+=ph;pg++;
  }
  {const RR=W-40;pdf.setDrawColor(30,41,84);pdf.setLineWidth(1.2);const arr=(x1,x2,yy,hd)=>{pdf.line(x1,yy,x2,yy);if(hd){pdf.line(x2,yy,x2-7,yy-4);pdf.line(x2,yy,x2-7,yy+4)}};
   for(let p=1;p<=NPG;p++){pdf.setPage(p);
    if(p===NPG){const fw=86.3,fh=22.1,ls=28;pdf.addImage(YC_FT,'PNG',(W-fw)/2,H-8-fh,fw,fh);pdf.addImage(YC_LOGO,'PNG',(W-ls)/2,H-8-fh-ls,ls,ls)}}}
  pdf.save('YCheck-X-weekly-'+($('ws').value||'report').replace(/[^\w\u0600-\u06FF]+/g,'_')+'-'+new Date().toISOString().slice(0,10)+'.pdf');
  m.textContent='تم تحميل الملف ✓';
 }catch(e){m.innerHTML='<span class="err">تعذّر التجهيز: '+esc(e.message)+'</span>'}
 b.disabled=false;
}
try{const k='ycx.ping.reports',t=Date.now();if(+(localStorage.getItem(k)||0)<t-600000&&g('supTokB')){localStorage.setItem(k,String(t));rpc('y_sup_ping',{act:'reports'}).catch(()=>{})}}catch(e){}
window.__openRep=()=>{try{window.__wdInit();}catch(e){}const a=$('repApp');if(a)a.innerHTML='<div class="card hint" id="repSt">جاري التحميل...</div>';CF='';MF='';MKV=false;init()};
})();
})();
