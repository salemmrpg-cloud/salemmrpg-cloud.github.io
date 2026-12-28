
(() => {
const $ = id => document.getElementById(id);
const LS = {
  get(k, d){ try{ const v = window.YXLoginStore.getLS('exp.'+k,d); return v;}catch(e){return d;} },
  set(k, v){ try{ window.YXLoginStore.set('exp.'+k,v); }catch(e){} }
};
const toast = msg => { const t=$('toast'); t.textContent=msg; t.classList.add('show'); clearTimeout(t._h); t._h=setTimeout(()=>t.classList.remove('show'),2200); };
const esc = s => String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const I18N = {"جارٍ فتح لوحة حسابك…":"Opening your dashboard…","كل المدن": "All cities", "التحميل يشمل نتائج الفلاتر المحددة": "Downloads include the filtered results","الحسابات":"Accounts","السجلات":"Logs","سجل الحسابات":"Account log","سجل الإضافات":"Additions log","نشاط المروجين":"Merchandiser activity","نشاط المشرفين":"Supervisor activity","تقرير حسب الفئة": "Report by category", "تقرير النشاط حسب الفئة": "Activity report by category", "اختر الفئات اللي تبيها في التقرير (اليوم)": "Choose the categories for the report (today)", "تحديد": "Select", "إلغاء التحديد": "Cancel selection", "حذف المحدد": "Delete selected", "حذف الكل": "Delete all", "تم حذف": "Deleted", "ما انحذف": "Not deleted", "طلب معلّق": "pending request", "الحذف نهائي، والطلبات المعلّقة ما تنحذف.": "Deletion is permanent, and pending requests are not deleted.", "تحديد الكل كمقروء": "Mark all as read", "تم تحديد الكل كمقروء": "Marked all as read", "طباعة": "Print", "عرض المزيد": "Show more", "ما انزار": "Not visited", "كل القنوات": "All channels", "المتابعة: الكل": "Follow-up: all", "لم تتم المتابعة": "Not followed up", "تمت المتابعة": "Followed up", "ملخص": "Summary", "أسبوع": "Week", "إدخالات": "Entries", "أسواق زارها": "Markets visited", "مروجين": "Merchandisers", "حرج/منتهي": "Critical/expired", "فتح الكل": "Expand all", "طي الكل": "Collapse all", "هذا الأسبوع": "This week", "كل القنوات": "All channels", "اختر مين تبي ثم عدّل الصلاحيات": "Choose who, then edit permissions", "المشرف": "Supervisor", "المدينة": "City", "الحالة": "Status", "الكل": "All", "تحديد الكل": "Select all", "مسح": "Clear", "معدّلة عن الوضع الحالي": "Changed from current", "على الوضع الحالي": "On current setup", "التعديل مفعّل": "Edit is on", "الحذف مفعّل": "Delete is on", "الدخول مقفل": "Login is off", "مختلف": "Mixed", "تغيير": "Changed", "تطبيق على المحددين": "Apply to selected", "إرجاع الوضع الحالي": "Reset to current setup", "اختر مشرفاً أو مدينة أو حالة من فوق.": "Pick a supervisor, city or status above.", "بدون مدينة": "No city", "التغييرات تنتظر زر «تطبيق». ": "Changes wait for the Apply button. ", "عند اختيار مشرف واحد يُحفظ التغيير مباشرة. كل تغيير يسري فوراً ويظهر في سجل التغييرات. الوضع الحالي: التعديل والحذف مقفلان والباقي مفعّل.": "With one supervisor selected, changes save at once. Every change takes effect immediately and appears in the change log. Current setup: edit and delete are off, everything else is on.", "🛡 الصلاحيات": "🛡 Permissions", "تحكّم بما يقدر كل مشرف يسويه": "Control what each supervisor can do", "🔐": "🔐", "الدخول والتصدير": "Access & export", "الدخول للتطبيق": "App login", "يقدر يسجّل دخول ويستخدم التطبيق": "Can sign in and use the app", "تصدير Excel": "Excel export", "زر تصدير الإدخالات إلى Excel": "Export button for entries to Excel", "تصدير PDF": "PDF export", "التقارير بصيغة PDF": "Reports as PDF", "الأصناف": "Items", "تعديل الأصناف": "Edit items", "تعديل التاريخ والباتش والكمية لفريقه": "Edit expiry, batch and quantity for his team", "حذف الأصناف": "Delete items", "حذف إدخال من فريقه مع السبب": "Delete an entry of his team, with a reason", "المتابعة والنشاط": "Follow-up & activity", "المتابعة": "Follow-up", "تعليم الأصناف أنها تمت متابعتها": "Mark items as followed up", "نشاط المروجين": "Promoter activity", "يشوف مين دخل وزار وأدخل": "See who logged in, visited and entered", "الرسائل والطلبات": "Messages & requests", "الرسائل": "Messages", "يرسل ويرد على رسائل فريقه": "Send and reply to his team's messages", "طلبات المروجين": "Promoter requests", "يوافق أو يرفض طلبات الأسواق والأصناف": "Approve or reject market and item requests", "حسّاس": "Sensitive", "⚙️ صلاحيات معدّلة عن الوضع الحالي": "⚙️ Changed from the current setup", "📋 تطبيق هذه الصلاحيات على كل المشرفين": "📋 Apply these permissions to all supervisors", "↩️ إرجاع الوضع الحالي لهذا المشرف": "↩️ Reset this supervisor to the current setup", "أي تغيير يُحفظ مباشرة ويسري فوراً ويظهر في سجل التغييرات. الوضع الحالي: الدخول والتصدير والمتابعة والنشاط والرسائل والطلبات مفعّلة، والتعديل والحذف مقفلان.": "Every change saves at once, takes effect immediately and appears in the change log. Current setup: login, export, follow-up, activity, messages and requests are on; edit and delete are off.", "🛡 صلاحيات المشرفين": "🛡 Supervisor permissions", "إدارة الصلاحيات": "Manage permissions", "تطبيق على كل المشرفين": "Apply to all supervisors", "تطبيق": "Apply", "تم التطبيق على الكل ✓": "Applied to all ✓", "رجعت للوضع الحالي ✓": "Reset to current setup ✓", "🔔 الرسائل + ملخص 7 ص (أقل من 30 يوم)": "🔔 Alerts on: messages + 7 AM summary (under 30 days)", "🔕 تم إيقاف التنبيهات": "🔕 Alerts off", "التنبيهات مفعّلة — اضغط للإيقاف": "Alerts on — tap to turn off", "تفعيل التنبيهات": "Turn on alerts", "التنبيهات": "Alerts", "يوصل طلبك لمشرفك كتنبيه للموافقة": "Your request goes to your supervisor as an alert", "تنبيه على جوالك عند وصول رسالة أو طلب جديد.": "Get an alert on your phone for new messages or requests.", "تنبيهات الرسائل": "Message alerts", "رسالة جديدة": "New message", "طلب إضافة سوق": "Request to add a market", "إرسال الطلب": "Send request", "كل مروجيّ": "All my promoters", "تصل لكل المشرفين والمروجين": "Goes to all supervisors and promoters", "تصل لكل مروجيك": "Goes to all your promoters", "تصل للمسؤول": "Goes to the admin", "اكتب رسالتك": "Write your message", "اكتب ردك": "Write your reply", "إرسال الرد": "Send reply", "لا توجد رسائل": "No messages", "غير مقروءة": "Unread", "بانتظار القرار": "Awaiting decision", "تمت الموافقة": "Approved", "تأكيد الإرسال للكل؟": "Confirm send to everyone?", "المحدد:": "Selected:", "طلب سوق جديد": "New market request", "— اختر السوق —": "— Pick a market —", "بحث بالاسم": "Search by name", "يحتاجون متابعة": "Need follow-up", "بدون سبب": "No reason", "أسواق بدون إدخال": "Markets with no entries", "➕ إضافة سوق": "➕ Add market", "➕ إضافة مروج": "➕ Add promoter", "اسم المروج الجديد": "New promoter name", "🕘 السجل": "🕘 Log", "سجل التغييرات": "Change log", "من أضاف أو حذف أو غيّر (من يوم التفعيل)": "Who added, deleted or changed (from activation)", "لا توجد تغييرات مسجّلة بعد": "No changes logged yet", "أُضيف مروج": "Promoter added", "حُذف مروج": "Promoter deleted", "تغيير اسم مروج": "Promoter renamed", "نقل مروج لمشرف": "Promoter moved to supervisor", "تغيير حالة مروج": "Promoter status changed", "تغيير مدينة مروج": "Promoter city changed", "تغيير رمز مروج": "Promoter code changed", "أُضيف سوق": "Market added", "حُذف سوق": "Market deleted", "تعديل سوق": "Market edited", "ربط سوق بمروج": "Market assigned to promoter", "فك ربط سوق من مروج": "Market unassigned from promoter", "أُضيف صنف": "Item added", "حُذف صنف": "Item deleted", "أُضيف مشرف": "Supervisor added", "حُذف مشرف": "Supervisor deleted", "تغيير اسم مشرف": "Supervisor renamed", "تعديل بيانات مشرف": "Supervisor details edited", "تعيين كلمة مرور مشرف": "Supervisor password set", "مسح كلمة مرور مشرف": "Supervisor password cleared", "تغيير رمز مشرف": "Supervisor code changed", "المزامنة / النظام": "Sync / system", "رجوع": "Back", "تنزيل Excel: اختر المشرفين": "Download Excel: choose supervisors", "تنزيل PDF: اختر المشرفين": "Download PDF: choose supervisors", "تنزيل": "Download", "اختر مشرف واحد على الأقل": "Choose at least one supervisor", "معرّف الدخول": "Login ID", "كلمات المرور": "Passwords", "معيّنة": "Set", "غير معيّنة": "Not set", "المشرفين وحسابات الدخول": "Supervisors and logins", "🔒 تعيين كلمات المرور للمشرفين": "🔒 Set supervisor passwords", "تطبيق على الكل": "Apply to all", "إغلاق": "Close", "إظهار كلمات المرور": "Show passwords", "بيانات دخول المشرفين": "Supervisor login details", "👔 متابعة المشرفين": "👔 Supervisors follow-up", "الجمعة إجازة: تُحسب يوم مكتمل ولا تُسجّل على أحد. النسبة = متوسط: دخول، متابعة، نشاط، تقارير، أسباب.": "Friday is off: it counts as a full day and is never held against anyone. Score = average of: logins, follow-up, activity, reports, reasons.", "مروجينه": "His merchandisers", "يحتاجون متابعة": "need follow-up", "أسواق بدون إدخال": "Stores with no entries", "نشاط": "Activity", "تقارير": "Reports", "أسباب": "Reasons", "يحتاج متابعة": "Follow-up", "بدون سبب": "No reason", "مسجل السبب": "Reason set", "بدون إدخال": "No entries", "مروّج": "Merchandiser", "رقم شخصي + رمز": "Personal no. + code", "رمز أو إيميل + كلمة مرور": "Code or email + password", "الرمز أو الإيميل": "Code or email", "اعرف متجرك وقلّل الهدر": "Know your store, cut the waste.", "هذا الباركود بانتظار موافقة المشرف — تقدر تكمل تسجيل الصنف الآن، ويصير معروف للكل بعد الموافقة.": "This barcode is awaiting supervisor approval — you can keep recording the item now; it becomes known to everyone after approval.", "رمز جديد\" يلغي الرمز القديم فوراً، والمروج يدخل بالرمز الجديد. \"إيقاف\" يمنعه من الدخول.": "New code\" cancels the old code immediately and the merchandiser logs in with the new one. \"Suspend\" blocks login.", "لا يوجد اتصال — تعمل الصفحة بآخر نسخة محفوظة، والإدخالات تُرسل عند عودة الإنترنت.": "No connection — the page runs on the last saved copy; entries will be sent when the internet is back.", "نفس الصنف بنفس التاريخ مسجّل في هذه الزيارة. اضغط مرة ثانية للحفظ على أي حال.": "The same item with the same date is already recorded in this visit. Tap again to save anyway.", "الرقم غلط — الباركود ناقص أو فيه رقم مكتوب خطأ. تأكد منه أو امسحه بالكاميرا.": "Wrong number — the barcode is incomplete or has a typo. Check it or scan it with the camera.", "إدخال محفوظ على الجهاز بانتظار الإرسال (ضعف الإنترنت) — يُرسل تلقائياً.": "entry saved on the device waiting to be sent (weak internet) — it will be sent automatically.", "ما قدرنا نقرأ الباركود. صوّره قريب وواضح وبدون انعكاس، أو اكتب الرقم.": "Couldn’t read the barcode. Take a close, clear photo without glare, or type the number.", "ما قدرنا نقرأ الطباعة. صوّر من قريب وبإضاءة جيدة، أو اكتبها يدوياً.": "Couldn’t read the print. Take a close photo in good light, or type it manually.", "تعذّرت القراءة (تأكد من الإنترنت)، حاول مرة أخرى أو اكتبها يدوياً.": "Reading failed (check the internet). Try again or type it manually.", "ما عندك رمز؟ اطلبه من مشرفك — الدخول للمروجين المسجلين فقط.": "No code? Ask your supervisor — login is for registered merchandisers only.", "رقم التشغيلة غير موجود في القائمة — أدخل التاريخ من العبوة": "Batch number not in the list — enter the date from the pack", "أرقام التشغيلة متوفرة — اكتب رقم التشغيلة ويتعبّى التاريخ": "Batch numbers available — type the batch and the date fills in", "الصنف غير موجود في القائمة. تأكد من الكود أو ابحث بالاسم.": "Item not in the list. Check the code or search by name.", "رقم التشغيلة مطابق لقائمة التشغيلات، والتاريخ من القائمة": "Batch number matches the batch list; date taken from the list", "الرقم الشخصي أو الرمز السري غلط — تأكد منهم أو كلّم مشرفك.": "Wrong personal number or secret code — check them or contact your supervisor.", "تمت القراءة — راجع الرقم والتاريخ مع العبوة قبل الحفظ": "Read done — check the number and date against the pack before saving", "انتهى تسجيل دخولك أو رمزك تغيّر — سجّل دخول من جديد.": "Your login expired or your code changed — log in again.", "فيه إدخالات ما انرسلت — تأكد من النت ثم أعد المحاولة": "Some entries were not sent — check the internet and try again", "العبوة فيها شهر وسنة فقط، اعتمدنا آخر يوم في الشهر)": "the pack shows month and year only; we used the last day of the month)", "تعذّر قراءة الصورة، حاول مرة أخرى أو اكتب الرقم.": "Couldn’t read the image. Try again or type the number.", "تعذّر التحميل. تأكد من الإنترنت وأعد فتح الرابط.": "Loading failed. Check the internet and reopen the link.", "هذا الباركود مسجّل لأكثر من صنف — اختر الصحيح:": "This barcode belongs to more than one item — choose the right one:", "الباركودات والأصناف اللي تضيفها تُعتمد مباشرة.": "Barcodes and items you add are approved immediately.", "تعذّر الإرسال — تأكد من النت وحاول مرة ثانية": "Sending failed — check the internet and try again", "اقرأ التشغيلة والتاريخ من نفس صورة الباركود": "Read batch and date from the same barcode photo", "محفوظ على الجهاز — يُرسل عند توفر الإنترنت": "Saved on the device — will be sent when online", "الأصناف اللي انسجلت في هذا السوق سابقاً —": "Items recorded in this market before —", "سجّله مرة ثانية فقط إذا كان بتاريخ مختلف.": "Record it again only if it has a different date.", "تم تعبئة تاريخ الانتهاء من رقم التشغيلة": "Expiry date filled from the batch number", "انتهت صلاحية الرمز — اضغط إعادة الإرسال": "The code expired — tap resend", "أو إذا الصنف نفسه غير موجود في القائمة": "or, if the item itself is not in the list", "الرقم السري غير صحيح — أعد فتح الرابط.": "Wrong PIN — reopen the link.", "امسح الصنف أولاً، بعدين صوّر التشغيلة.": "Scan the item first, then photograph the batch.", "باركود صحيح لكنه غير مسجّل في القائمة": "Valid barcode but not registered in the list", "تحتاج اتصال بالإنترنت لتسجيل الدخول.": "You need an internet connection to log in.", "تعذّر إرسال الباركود — تأكد من النت": "Couldn’t send the barcode — check the internet", "أدخل الكمية (كرتون أو أوتر أو حبة).": "Enter the quantity (carton, outer or piece).", "يُعرض أول 400 — التحميل يشمل الكل)": "showing first 400 — the download includes all)", "يختلف عن القائمة — تأكد من العبوة": "differs from the list — check the pack", "ملاحظة: التاريخ المطبوع المقروء (": "Note: the printed date read (", "متابعة صلاحيات الأصناف في الأسواق": "Item Expiry Tracking in Markets", "تم قراءة التشغيلة والتاريخ من رمز": "Batch and date read from code", "الترتيب: أقرب تاريخ انتهاء أولاً": "Sort: nearest expiry first", "الرقم السري تغيّر — أعد إدخاله.": "The PIN changed — enter it again.", "الرقم السري تغيّر — أدخل الجديد": "The PIN changed — enter the new one", "باقية. اضغط على الباقي لتسجيله.": "remaining. Tap a remaining item to record it.", "تعذّر الحذف — تأكد من الإنترنت": "Delete failed — check the internet", "ابحث بالاسم أو الرقم الشخصي…": "Search by name or personal number…", "اكتب اسم السوق في الخانة أعلاه": "Type the market name in the box above", "امسح الصنف أو ابحث عنه أولاً.": "Scan or search for the item first.", "اكتب الرمز المكوّن من 6 أرقام": "Enter the 6-digit code", "مثال: على الرف / في المستودع": "e.g. on shelf / in stockroom", "أدخل تاريخ الانتهاء من العبوة": "Enter the expiry date from the pack", "تعذّر الاتصال، حاول مرة أخرى": "Connection failed, try again", "تعذّر التحميل — تأكد من النت": "Loading failed — check the internet", "تعذّر الإرسال — تأكد من النت": "Sending failed — check the internet", "ابحث عن الصنف بالاسم واختره": "Search the item by name and choose it", "مرة في هذه الزيارة (تواريخ:": "time(s) in this visit (dates:", "تعذّر التحقق — تأكد من النت": "Verification failed — check the internet", "باركود) أو جزء من اسم الصنف": "barcode) or part of the item name", "تم إرسال تقرير السوق للمشرف": "Market report sent to the supervisor", "إرسال رمز التحقق على إيميلي": "Send verification code to my email", "أنت مشرف: يُعتمد مباشرة).": "you are a supervisor: approved immediately).", "حسابك موقوف — كلّم مشرفك.": "Your account is suspended — contact your supervisor.", "اكتب الرقم الشخصي والاسم": "Enter personal number and name", "جارِ تحميل قائمة الأصناف…": "Loading item list…", "، ويُرسل للمشرف للموافقة.": ", and it is sent to the supervisor for approval.", "أقرب الانتهاءات (90 يوم)": "Nearest expiries (90 days)", "إضافة المروج وإنشاء رمزه": "Add merchandiser and create code", "الكمية الموجودة في السوق": "Quantity in the market", "الرقم السري (من المشرف)": "PIN (from supervisor)", "يعبّي التاريخ تلقائياً": "fills the date automatically", "الترتيب: الأحدث إدخالاً": "Sort: newest entry", "رقم التشغيلة (اختياري)": "Batch number (optional)", "اكتب اسم الصنف الجديد": "Type the new item name", "هذا السوق موجود مسبقاً": "This market already exists", "لا توجد بيانات للتحميل": "No data to download", "اختر السوق من القائمة.": "Choose the market from the list.", "حفظ ومسح الصنف التالي": "Save & scan next item", "قائمة أصناف هذا السوق": "This market’s item list", "تمت الإضافة واعتمادها": "Added and approved", "متأكد؟ اضغط مرة ثانية": "Sure? Tap again", "بحث: صنف، كود، مروج…": "Search: item, code, merchandiser…", "أُرسل للمشرف للموافقة": "Sent to supervisor for approval", "أرسلنا رمز التحقق إلى": "We sent the verification code to", "رمز التحقق (6 أرقام)": "Verification code (6 digits)", "لا توجد إدخالات بعد.": "No entries yet.", "تم حذف الصنف المنتهي": "Expired item deleted", "أدخل تاريخ الانتهاء.": "Enter the expiry date.", "رجوع / إعادة الإرسال": "Back / resend", "الرقم السري غير صحيح": "Wrong PIN", "جارِ قراءة الباركود…": "Reading barcode…", "من تاريخ إلى تاريخ…": "From date to date…", "رمز المشرف غير صحيح": "Wrong supervisor code", "مو أنت؟ تغيير الرقم": "Not you? Change number", "جارِ قراءة الطباعة…": "Reading print…", "فترة الإدخال: الكل": "Entry period: all", "اسم السوق / الفرع": "Market / branch name", "ابدأ بمسح أول صنف.": "Start by scanning the first item.", "اكتب رقمك الشخصي": "Enter your personal number", "متابعة الصلاحيات —": "Expiry Tracking —", "الترتيب: حسب السوق": "Sort: by market", "اكتب رقمك الشخصي.": "Enter your personal number.", "لا يوجد سوق مطابق": "No matching market", "ينتهي خلال 90 يوم": "Expires within 90 days", "تم التعرف عليه من": "Recognized from", "أقرب تاريخ انتهاء": "Nearest expiry", "ينتهي خلال 6 أشهر": "Expires within 6 months", "أصناف هذه الزيارة": "Items in this visit", "اكتب رمزك السري.": "Enter your secret code.", "ينتهي خلال 30 يوم": "Expires within 30 days", "ينتهي خلال 60 يوم": "Expires within 60 days", "ملاحظات (اختياري)": "Notes (optional)", "تم إنهاء الزيارة": "Visit finished", "لا توجد إدخالات.": "No entries.", "اختر مشرف المروج": "Choose the merchandiser’s supervisor", "الصلاحية والكمية": "Expiry & quantity", "تفاصيل الصلاحيات": "Expiry details", "هذا الباركود على": "This barcode is on the", "ابحث باسم السوق": "Search market name", "تمت إضافة السوق:": "Market added:", "الأيام المتبقية": "Days left", "هذا الصنف مسجّل": "This item is recorded", "بانتظار الإرسال": "Waiting to send", "تم الدخول كمشرف": "Logged in as supervisor", "تم تغيير المشرف": "Supervisor changed", "حفظ رغم التكرار": "Save despite duplicate", "لا يوجد مروجين.": "No merchandisers.", "تم تسجيل الخروج": "Logged out", "اكتب اسم السوق.": "Enter the market name.", "الرمز من مشرفك": "Code from your supervisor", "أو اكتب الكود (": "or type the code (", "تعذّرت الإضافة:": "Add failed:", "إضافة مروج جديد": "Add new merchandiser", "اكتب رمز المشرف": "Enter supervisor code", "تأكيد الإنهاء؟": "Confirm finish?", "اضغط مرة ثانية": "tap again", "باركود الكرتون": "Carton barcode", "كل مدن المنطقة": "All cities in the region", "صالح 10 دقائق)": "valid 10 minutes)", "حذف المحددين (": "Delete selected (", "رمز التحقق غلط": "Wrong verification code", "تعذّر التحميل:": "Loading failed:", "الرمز غير صحيح": "Wrong code", "سجّل كصنف جديد": "Register as new item", "إضافة سوق جديد": "Add new market", "متابعة (61-90)": "Watch (61-90)", "ملخص حسب السوق": "Summary by market", "الانتهاء: الكل": "Expiry: all", "تاريخ الانتهاء": "Expiry date", "تم تجهيز الملف": "File ready", "جارِ التحميل…": "Loading…", "الرمز السري:": "Secret code:", "الرمز الجديد:": "New code:", "دخلتها اليوم،": "entered today,", "الرقم الشخصي": "Personal number", "صوّر التشغيلة": "Photo of batch", "جارِ التجهيز…": "Preparing…", "باركود الأوتر": "Outer barcode", "تاريخ الإدخال": "Entry date", "امسح الباركود": "Scan barcode", "إنهاء الزيارة": "Finish visit", "جارِ الإرسال…": "Sending…", "ابدأ الزيارة": "Start visit", "رقم التشغيلة": "Batch number", "الرمز السري": "Secret code", "متابعة 61-90": "Watch 61-90", "أعطه للمروج)": "give it to the merchandiser)", "حرج (30 يوم)": "Critical (30 days)", "مسجّل كمشرف:": "Logged in as supervisor:", "باركود الحبة": "Piece barcode", "قريب (31-60)": "Near (31-60)", "جارِ التحقق…": "Verifying…", "كل المروجين": "All merchandisers", "قائمة السوق": "Market list", "دخول المشرف": "Supervisor login", "وضع المشرف:": "Supervisor mode:", "اختر الصنف:": "Choose the item:", "اسم المشرف": "Supervisor name", "جارِ الحذف…": "Deleting…", "لم يدخل بعد": "never logged in", "باركود جديد": "New barcode", "اسم المروج": "Merchandiser name", "كل المشرفين": "All supervisors", "بدون مشرف —": "no supervisor —", "لوحة المشرف": "Dashboard", "اختر المشرف": "Choose supervisor", "إضافة السوق": "Add market", "قريب 31-60": "Near 31-60", "اختر السوق": "Choose market", "صورة+قائمة": "photo+list", "آخر 7 أيام": "Last 7 days", "آخر 30 يوم": "Last 30 days", "سليم (+90)": "Safe (+90)", "حدّد الصنف": "choose the item", "تسجيل خروج": "Log out", "كل الأسواق": "All markets", "حذف المروج": "Delete merchandiser", "آخر 3 أشهر": "Last 3 months", "حرج 30 يوم": "Critical 30 days", "متأكد؟ حذف": "Sure? Delete", "رمز المشرف": "Supervisor code", "تحديد الكل": "Select all", "أرسل الآن": "Send now", "منتهي فقط": "Expired only", "كل الفئات": "All categories", "آخر تسجيل": "Last entry", "منتهي منذ": "expired since", "تمت إضافة": "Added", "وصف الصنف": "Item description", "من الصور": "from photos", "المدينة:": "City:", "المروجين": "Merchandisers", "إدخالاتي": "My entries", "الإجمالي": "Total", "تم الحذف": "Deleted", "سليم +90": "Safe +90", "المقروء:": "Read:", "تم إيقاف": "Suspended", "رمز جديد": "New code", "التشغيلة": "Batch", "الباركود": "Barcode", "تم تفعيل": "Activated", "آخر دخول": "last login", "صنف جديد": "New item", "ما لقينا": "not found", "تم الحفظ": "Saved", "المدينة": "City", "المشرف:": "Supervisor:", "المروج:": "Merchandiser:", "نتائج (": "Results (", "ملاحظات": "Notes", "الزيارة": "Visit", "صلاحيات": "Expiry", "الحالة": "Status", "المروج": "Merchandiser", "الفئة:": "Category:", "تأكيد؟": "Confirm?", "تشغيلة": "Batch", "الرمز:": "Code:", "الدخول": "Login", "تم حذف": "Deleted", "القناة": "Channel", "المشرف": "Supervisor", "كرتون:": "Carton:", "تفعيل": "Activate", "كرتون": "Carton", "إخفاء": "Hide", "متبقي": "Left", "تحميل": "Download", "تغيير": "Change", "السوق": "Market", "منتهي": "Expired", "تأكيد": "Confirm", "إظهار": "Show", "مثال:": "e.g.", "الفئة": "Category", "تحديث": "Refresh", "موقوف": "Suspended", "أهلاً": "Hello", "رمزك": "Your code", "إدخال": "entry", "الصنف": "Item", "أوتر:": "Outer:", "إضافة": "Add", "معتمد": "Approved", "إيقاف": "Suspend", "قائمة": "list", "يدوي": "manual", "حبة:": "Piece:", "صورة": "Photo", "دخول": "Login", "أوتر": "Outer", "جديد": "New", "سابق": "previous", "مروج": "merchandiser", "حذف": "Delete", "كود": "code", "إلى": "to", "رقم": "No.", "بحث": "Search", "حبة": "Piece", "مفعل": "Active", "حرج": "Critical", "قريب": "Near", "متابعة": "Watch", "سليم": "Safe", "مكة": "Makkah", "المدينة وتبوك": "Madinah & Tabuk", "ينبع": "Yanbu", "الطائف": "Taif", "انتهت جلسة المشرف — سجّل دخول من جديد": "Supervisor session expired — log in again", "المدينة خارج منطقتك": "City is outside your region", "بيانات ناقصة": "Missing data", "الرقم الشخصي مسجّل مسبقاً": "Personal number already registered", "اسم المشرف غير معروف": "Unknown supervisor name", "يمكن حذف الأصناف المنتهية فقط": "Only expired items can be deleted", "هذا السوق مو تبعك": "This market is not yours", "هذا المروج مو تبعك": "This merchandiser is not yours", "المروج غير موجود": "Merchandiser not found", "حذف المروجين للمسؤول فقط": "Deleting merchandisers is for the admin only", "حذف المروج للمسؤول فقط": "Deleting a merchandiser is for the admin only", "تغيير المشرف للمسؤول فقط": "Changing supervisor is for the admin only", "محاولات كثيرة خاطئة — حاول بعد 15 دقيقة": "Too many wrong attempts — try again in 15 minutes", "أرسلنا رموز كثيرة — حاول بعد 10 دقائق": "Too many codes sent — try again in 10 minutes", "ما فيه إيميل مسجّل لهذا المشرف": "No email registered for this supervisor", "الإدخال غير موجود (يمكن انحذف)": "Entry not found (maybe deleted)", "اسم الصنف بالإنجليزي (الماركة + المنتج)": "Item name in English (brand + product)", "عدد الحبات في الكرتون": "Pieces per carton", "حجم الحبة": "Piece size", "اكتب الاسم بالإنجليزي فقط": "Write the name in English only", "لا تكتب الحجم في الاسم — استخدم الخانات تحت": "Don’t put the size in the name — use the boxes below", "حدد عدد الحبات في الكرتون": "Enter pieces per carton", "حدد حجم الحبة": "Enter the piece size", "الاسم قصير": "Name too short", "الاسم سيُسجّل هكذا:": "The name will be saved as:", "الصنف موجود في القائمة — اختره من البحث فوق": "Item already exists — choose it from the search above", "تسجيل صنف جديد": "Register a new item", "ويُرسل للمشرف للموافقة.": "and it is sent to the supervisor for approval.", "✎ تعديل الاسم": "✎ Edit name", "تعديل الاسم": "Edit name", "حفظ": "Save", "إلغاء": "Cancel", "تم تعديل الاسم وإشعار المشرف": "Name updated and supervisor notified", "تعديل اسم المروج للمسؤول فقط": "Editing merchandiser names is for the admin only", "الاسم فاضي": "Name is empty", "الوضع الليلي": "Night mode", "طلب سوق إضافي أو تغيير سوق": "Request an extra market or a market change", "إضافة سوق": "Add market", "تغيير سوق": "Change market", "ابحث عن السوق المطلوب": "Search the market you want", "إرسال الطلب للمشرف": "Send request to supervisor", "السوق اللي تبغى تغيّره": "The market you want to change", "اختر السوق اللي تبغى تغيّره": "Choose the market you want to change", "اختر السوق المطلوب من القائمة": "Choose the requested market from the list", "تحتاج اتصال بالإنترنت لإرسال الطلب": "You need internet to send the request", "أُرسل الطلب للمشرف — يظهر السوق عندك أول ما يوافق": "Request sent to supervisor — the market appears for you once approved", "بانتظار موافقة المشرف:": "Waiting for supervisor approval:", "أسواقك المثبتة": "Your assigned markets", "لإضافة سوق أو تغييره اطلب من مشرفك تحت.": "to add or change a market, request it from your supervisor below.", "أول سوق تبدأ فيه الزيارة يتثبت لك، وبعدها الإضافة أو التغيير يكون بموافقة المشرف.": "The first market you start a visit in is assigned to you; after that, adding or changing needs supervisor approval.", "تحتاج اتصال بالإنترنت لتثبيت أول سوق.": "You need internet to assign your first market.", "وافق المشرف — السوق صار عندك:": "Supervisor approved — market added:", "طلبات الأسواق": "Market requests", "أسواقه الحالية:": "Current markets:", "موافقة": "Approve", "رفض": "Reject", "تم رفض الطلب": "Request rejected", "تمت الموافقة — السوق ظهر عند": "Approved — market now visible to", "الأسواق:": "Markets:", "لم يثبّت سوق بعد": "no market assigned yet", "إزالة؟": "Remove?", "تمت إزالة السوق من": "Market removed from", "هذا السوق مو مثبت لك — اطلب إضافته من مشرفك": "This market is not assigned to you — ask your supervisor to add it", "السوق غير موجود": "Market not found", "هذا السوق مو تبع مشرفك": "This market is not under your supervisor", "السوق مثبت عندك مسبقاً": "The market is already assigned to you", "الطلب غير موجود أو تم البت فيه": "Request not found or already decided", "طلب خاص": "Special request", "طلب خاص جديد": "New special request", "أسواق موجودة": "Existing markets", "أسواق خارج التغطية": "Out-of-coverage markets", "(غير موجودة في القائمة)": "(not in the list)", "اكتب اسم السوق / الفرع": "Type the market / branch name", "المروجين اللي بيجردون": "Merchandisers doing the count", "تحديد الظاهر": "Select shown", "إرسال الطلب للمسؤول": "Send request to admin", "الطلبات": "Requests", "فريق مشرف آخر": "Another supervisor’s team", "إنهاء الطلب": "Close request", "تحميل Excel": "Download Excel", "اختر الخانات اللي تبغاها في الملف:": "Choose the columns you want in the file:", "لا شيء": "None", "لا توجد طلبات.": "No requests.", "خارج التغطية": "Out of coverage", "الفترة:": "Period:", "طُلب": "requested", "أُرسل الطلب للمسؤول — يوصلك إيميل بعد القرار": "Request sent to the admin — you’ll get an email after the decision", "اختر سوق واحد على الأقل (موجود أو خارج التغطية)": "Choose at least one market (existing or out of coverage)", "اختر المروجين اللي بيجردون": "Choose the merchandisers doing the count", "تاريخ النهاية قبل البداية": "End date is before start date", "تمت الموافقة — الأسواق ظهرت عند المروجين": "Approved — markets now visible to the merchandisers", "تم إنهاء الطلب": "Request closed", "لا يوجد مروجين في هذه المدينة": "No merchandisers in this city", "هذا السوق موجود في القائمة — اختره من فوق": "This market is in the list — choose it above", "اختر خانة وحدة على الأقل": "Choose at least one column", "طلب خاص: صار عندك": "Special request: you now have", "سوق للجرد": "market(s) to count", "متأكد؟ الأسواق تختفي عند المروجين": "Sure? Markets disappear for the merchandisers", "الموافقة للمسؤول فقط": "Approval is for the admin only", "اختر المدينة والأسواق والمروجين": "Choose the city, markets and merchandisers", "نوع الطلب": "Request type", "جرد": "Count", "حتى": "until", "محدد)": "selected)", "كل العملاء": "All customers", "كل أسواق": "All markets of", "اليوم لازم يكون من 1 إلى 31": "Day must be 1–31", "الشهر لازم يكون من 1 إلى 12": "Month must be 1–12", "السنة لازم تكون من": "Year must be from", "هذا الشهر فيه": "This month has", "الملف يطلع حسب الفلاتر: عميل، سوق، أو الكل": "The file follows the filters: customer, market, or all", "أدخل تاريخ الانتهاء (اليوم / الشهر / السنة).": "Enter the expiry date (day / month / year).", "Day": "Day", "تعديل الكمية الموجودة الحين": "Update the quantity on shelf now", "حفظ الكمية": "Save quantity", "الصنف نفد ✓": "Sold out ✓", "لو الصنف خلص من الرف قبل ما ينتهي، اضغط «الصنف نفد».": "If the item ran out before expiry, tap “Sold out”.", "تحتاج اتصال بالإنترنت لتعديل الكمية": "You need internet to update the quantity", "الكمية صفر؟ اضغط «الصنف نفد» بدالها": "Zero? Tap “Sold out” instead", "✓ تم تعديل الكمية": "✓ Quantity updated", "✓ تم تسجيل إن الصنف نفد — انشال من التقرير": "✓ Marked sold out — removed from the report", "متابعة صلاحيات الأصناف": "Product Expiry Tracking", "المشرفين": "Supervisors", "ما عندك رمز؟ اطلبه من مشرفك — الدخول للمروجين المسجلين فقط": "No code? Ask your supervisor — registered merchandisers only", "أو اكتب الكود": "or type the code", "أو": "or", "يوم": "days", "اليوم": "Today", "شهر": "month", "الشهر": "Month", "سنة": "year", "السنة": "Year", "الأصناف اللي انسجلت في هذا السوق سابقاً": "Items previously recorded in this store", "باقية. اضغط على الباقي لتسجيله": "pending. Tap a pending item to record it", "الأصناف الجديدة اللي سجّلها المروجين. عدّل الفئة والاسم والباركود لو فيها غلط، والتعديل ينطبق على الإدخالات المسجّلة عليها": "New items added by merchandisers. Fix the category, name or barcode if wrong; changes apply to their entries", "بحث: اسم، باركود، مروج، سوق…": "Search: name, barcode, merchandiser, store…", "المكرر فقط": "Duplicates only", "المشرفين والصلاحيات": "Supervisors & permissions", "فعّل أو أوقف دخول المشرف، وحدد وش يقدر يسوي. التغيير يطبّق على المشرف من أول تحديث للوحته": "Enable or disable supervisor access and set what they can do. Changes apply on their next refresh", "تطلب من المسؤول موافقة على جرد أسواق تختارها، بفريق تختاره من نفس المدينة (حتى لو المروج عند مشرف ثاني). بعد الموافقة تظهر الأسواق عند المروجين المختارين خلال الفترة": "Ask the admin to approve a stock check of stores you pick, with a team from the same city (even merchandisers under another supervisor). Once approved, the stores appear for the chosen merchandisers during the period", "غير موجودة في القائمة)": "not in the list)", "مثال: جرد نهاية الشهر": "e.g. month-end stock check", "متابعة المروجين والأسواق": "Merchandiser & store follow-up", "آخر 14 يوم": "Last 14 days", "عرض": "Show", "اضغط «عرض» وتطلع لك: المروجين اللي ما سجلوا سوق أو ما دخلوا أو ما أدخلوا، والأسواق اللي ما فيها إدخالات مع السبب": "Press “Show” to see merchandisers with no store, no login or no entries, and stores with no entries and the reason", "يلغي الرمز القديم فوراً، والمروج يدخل بالرمز الجديد": "cancels the old code at once; the merchandiser logs in with the new one", "يمنعه من الدخول": "blocks their login", "حسب الفلاتر": "by filters", "تقرير": "Report", "متابعة الصلاحيات": "Expiry Tracking", "اكتب رمزك السري": "Enter your PIN", "حسابك موقوف — كلّم مشرفك": "Your account is suspended — contact your supervisor", "الرقم الشخصي أو الرمز السري غلط — تأكد منهم أو كلّم مشرفك": "Wrong employee number or PIN — check them or contact your supervisor", "تحتاج اتصال بالإنترنت لتسجيل الدخول": "You need internet to log in", "وافق المشرف — السوق صار عندك": "Supervisor approved — the store is now yours", "لإضافة سوق أو تغييره اطلب من مشرفك تحت": "To add or change a store, request it from your supervisor below", "أول سوق تبدأ فيه الزيارة يتثبت لك، وبعدها الإضافة أو التغيير يكون بموافقة المشرف": "The first store you visit is assigned to you; adding or changing later needs supervisor approval", "بانتظار موافقة المشرف": "Awaiting supervisor approval", "وضع المشرف لا يُحفظ على الجهاز": "Supervisor mode is not saved on the device", "وضع المشرف": "Supervisor mode", "مسجّل كمشرف": "Logged in as supervisor", "الباركودات والأصناف اللي تضيفها تُعتمد مباشرة": "Barcodes and items you add are approved instantly", "تعذّرت الإضافة": "Could not add", "اختر السوق من القائمة": "Choose the store from the list", "تحتاج اتصال بالإنترنت لتثبيت أول سوق": "You need internet to set your first store", "اكتب اسم السوق": "Type the store name", "مرة في هذه الزيارة (تواريخ": "time(s) in this visit (dates", "سجّله مرة ثانية فقط إذا كان بتاريخ مختلف": "Record it again only if the date is different", "هذا الباركود مسجّل لأكثر من صنف — اختر الصحيح": "This barcode belongs to more than one item — choose the right one", "الرقم غلط — الباركود ناقص أو فيه رقم مكتوب خطأ. تأكد منه أو امسحه بالكاميرا": "Invalid number — the barcode is incomplete or mistyped. Check it or scan with the camera", "أنت مشرف: يُعتمد مباشرة)": "you are a supervisor: approved instantly)", ", ويُرسل للمشرف للموافقة": ", and sent to the supervisor for approval", "، ويُرسل للمشرف للموافقة": ", and sent to the supervisor for approval", "مثال": "Example", "هذا الباركود بانتظار موافقة المشرف — تقدر تكمل تسجيل الصنف الآن، ويصير معروف للكل بعد الموافقة": "This barcode is awaiting supervisor approval — you can record the item now; it becomes known to everyone once approved", "الاسم سيُسجّل هكذا": "The name will be saved as", "الصنف غير موجود في القائمة. تأكد من الكود أو ابحث بالاسم": "Item not in the list. Check the code or search by name", "نتائج": "results", "اختر الصنف": "Choose the item", "ما قدرنا نقرأ الباركود. صوّره قريب وواضح وبدون انعكاس، أو اكتب الرقم": "Couldn't read the barcode. Take a close, clear photo without glare, or type the number", "تعذّر قراءة الصورة، حاول مرة أخرى أو اكتب الرقم": "Couldn't read the photo; try again or type the number", "امسح الصنف أولاً، بعدين صوّر التشغيلة": "Scan the item first, then photograph the batch", "ملاحظة: التاريخ المطبوع المقروء": "Note: the printed date read", "ما قدرنا نقرأ الطباعة. صوّر من قريب وبإضاءة جيدة، أو اكتبها يدوياً": "Couldn't read the print. Shoot closer in good light, or type it in", "المقروء": "read", "الرقم السري غير صحيح — أعد فتح الرابط": "Wrong PIN — reopen the link", "تعذّرت القراءة (تأكد من الإنترنت)، حاول مرة أخرى أو اكتبها يدوياً": "Couldn't read it (check the internet); try again or type it in", "إدخال محفوظ على الجهاز بانتظار الإرسال (ضعف الإنترنت) — يُرسل تلقائياً": "entries saved on the device waiting to send (weak internet) — will send automatically", "الرقم السري تغيّر — أعد إدخاله": "The PIN changed — enter it again", "اليوم لازم يكون من 1 إلى": "Day must be from 1 to", "الشهر لازم يكون من 1 إلى": "Month must be from 1 to", "يوم بس": "days only", "امسح الصنف أو ابحث عنه أولاً": "Scan or search for the item first", "أدخل تاريخ الانتهاء (اليوم / الشهر / السنة)": "Enter the expiry date (day / month / year)", "أدخل الكمية (كرتون أو أوتر أو حبة)": "Enter the quantity (case, outer or piece)", "نفس الصنف بنفس التاريخ مسجّل في هذه الزيارة. اضغط مرة ثانية للحفظ على أي حال": "Same item with the same date is already recorded in this visit. Press again to save anyway", "انتهى تسجيل دخولك أو رمزك تغيّر — سجّل دخول من جديد": "Your session ended or your code changed — log in again", "الكمية": "Quantity", "الصنف نفد": "Sold out", "لو الصنف خلص من الرف قبل ما ينتهي، اضغط «الصنف نفد»": "If the item sold out before expiring, press “Sold out”", "تم تسجيل إن الصنف نفد — انشال من التقرير": "Marked as sold out — removed from the report", "تم تعديل الكمية": "Quantity updated", "ابدأ بمسح أول صنف": "Start by scanning the first item", "لا توجد إدخالات بعد": "No entries yet", "تعديل الأصناف": "Edit items", "حذف الأصناف": "Delete items", "تعذّر التحميل": "Couldn't load", "مشرف": "supervisor", "ما فيه مشرفين": "No supervisors", "بدون رمز": "no code", "باركود مكرر)": "duplicate barcodes)", "ما فيه أصناف جديدة": "No new items", "مكرر": "Duplicate", "اسم الصنف": "Item name", "حفظ التعديل": "Save changes", "الباركود لازم يكون أرقام": "Barcode must be digits", "اسم الصنف قصير": "Item name is too short", "تم حفظ التعديل": "Changes saved", "وتحدّث": "and updated", "الإدخالات صارت على": "entries moved to", "أسواقه الحالية": "Current stores", "انتهت جلسة": "Session ended", "الأسواق": "Stores", "بدون مشرف": "No supervisor", "الرمز": "Code", "لا يوجد مروجين": "No merchandisers", "الرمز الجديد": "New code", "حذف المحددين": "Delete selected", "مروج يحتاج متابعة من": "merchandisers need follow-up out of", "سوق بدون إدخالات من": "stores with no entries out of", "سوق مطلوب سببه": "stores need a reason", "إرسال للمشرفين": "Send to supervisors", "سوق": "store", "أبداً": "ever", "آخر إدخال": "Last entry", "إدخالات الفترة": "Entries in period", "كل المروجين تمام": "All merchandisers are fine", "اختر السبب": "Choose a reason", "بدون مروج": "No merchandiser", "ما فيه أبداً": "Never", "السبب": "Reason", "ملاحظة (اختياري)": "Note (optional)", "كل الأسواق فيها إدخالات": "All stores have entries", "أسواق بدون إدخالات": "Stores with no entries", "تأكيد الإرسال؟": "Confirm send?", "انرسل لـ": "Sent to", "بدون إيميل": "no email", "تم الإرسال": "Sent", "أخرى": "Other", "اكتب السبب في الملاحظة": "Write the reason in the note", "تم حفظ السبب": "Reason saved", "الرقم": "No.", "الملاحظة": "Issue", "ملاحظة": "Note", "بواسطة": "By", "مطلوب السبب": "Reason needed", "والأسواق": "and stores", "لا توجد إدخالات": "No entries", "تعديل": "Edit", "اكتب تاريخ انتهاء صحيح": "Enter a valid expiry date", "معلق": "Pending", "موافق": "Approved", "مرفوض": "Rejected", "غيرها": "others", "الفترة": "Period", "اختر الخانات اللي تبغاها في الملف": "Choose the columns you want in the file", "الكل": "All", "لا توجد طلبات": "No requests", "عدد الإدخالات": "Entries", "معلومات الطلب": "Request info", "رقم الطلب": "Request no.", "النوع": "Type", "طلب": "Request", "خاص": "special", "لا توجد أصناف حسب الفلاتر": "No items match the filters", "لا توجد أصناف منتهية حسب الفلاتر": "No expired items match the filters", "لا توجد أصناف تنتهي خلال": "No items expiring within", "يوم حسب الفلاتر": "days for these filters", "تعذّر تجهيز": "Couldn't prepare", "تأكد من النت": "check the internet", "تم تجهيز التقرير": "Report ready", "كل": "All", "لا يوجد اتصال — تعمل الصفحة بآخر نسخة محفوظة، والإدخالات تُرسل عند عودة الإنترنت": "Offline — the page runs on the last saved copy; entries send when the internet is back", "تعذّر التحميل. تأكد من الإنترنت وأعد فتح الرابط": "Couldn't load. Check the internet and reopen the link", "ما سجل سوق": "No store", "ما دخل أبداً": "Never logged in", "ما دخل من": "No login for", "بدون إدخالات": "No entries", "إجازة المروج": "Merchandiser on leave", "السوق مغلق أو صيانة": "Store closed / maintenance", "ما فيه أصناف قريبة الانتهاء": "No near-expiry items", "لم تتم الزيارة": "Not visited", "مشكلة في التطبيق": "App problem", "السوق ما يتبعنا": "Not our store", "المسؤول": "Admin", "الإرسال للمسؤول فقط": "Sending is for the admin only", "تقرير Excel": "Excel report", "سوق بدون إدخالات": "stores with no entries", "لغة الملف": "File language", "اختر اللغة قبل التنزيل": "Choose the language before downloading", "العناوين والحالات بالعربي": "Headers and statuses in Arabic", "اللغتين مع بعض": "Both languages together", "صفحة المروج": "Merchandiser page", "كل اللي في السوق": "Everything in the store", "الخطر": "Danger", "اسحب الحين": "Pull now", "30 يوم": "30 days", "شهرين": "2 months", "90 يوم": "90 days", "صنف منتهي أو باقي له أقل من 30 يوم — لازم يُسحب من الرف": "items expired or under 30 days — must be pulled from the shelf", "(أنا)": "(me)", "لا توجد أصناف في هذا الاختيار": "No items for this filter", "ما فيه إدخالات مسجّلة في هذا السوق": "No entries recorded in this store", "— اختر السوق —": "— Choose store —", "أسواقي": "My stores", "أسواق ثانية (تغطية)": "Other stores (cover)", "تعذّر التحميل — تأكد من الإنترنت": "Couldn't load — check the internet", "حتى 30 يوم": "up to 30 days", "31 إلى 60": "31 to 60", "61 إلى 90": "61 to 90", "ما عندك أسواق مثبتة — كلّم مشرفك": "No assigned stores — contact your supervisor", "المتابعة": "Follow-up", "نشاط المروجين اليوم": "Merchandiser activity today", "دخلوا اليوم": "Logged in today", "ما دخلوا": "Not logged in", "الأكثر تسجيلاً": "Top recorders", "دخل اليوم": "Logged in today", "فتح وسجّل اليوم": "Opened & recorded today", "إدخالات اليوم": "Entries today", "الأكثر تسجيلاً (7 أيام)": "Top recorder (7 days)", "دخل": "Logged in", "الأسبوع": "Week", "دخل بدون إدخالات": "Logged in, no entries", "الكل دخل اليوم": "Everyone logged in today", "ما فيه أحد": "Nobody", "تقرير النشاط PDF": "Activity report PDF", "إرسال للمشرف": "Send to supervisor", "شهادات التميّز": "Certificates of excellence", "أفضل الأسبوع": "Best of the week", "أفضل الشهر": "Best of the month", "شهادة": "Certificate", "تأكيد الإرسال لكل المشرفين؟": "Confirm sending to all supervisors?", "تأكيد الإرسال لـ": "Confirm sending to", "ما فيه إدخالات في هذي الفترة": "No entries in this period", "تعذّر تجهيز الشهادة — تأكد من النت": "Couldn't prepare the certificate — check the internet", "تعذّر تجهيز الملف — تأكد من النت": "Couldn't prepare the file — check the internet", "النشاط": "Activity", "التميّز": "Excellence", "التميّز والتقييم": "Excellence & ranking", "ما دخل": "Not logged in", "فتح وسجّل": "Opened & recorded", "سجّلوا اليوم (حسب عدد الإدخالات)": "Recorded today (by entries)", "الأكثر تسجيلاً — آخر 7 أيام": "Top recorders — last 7 days", "ما دخلوا اليوم": "Not logged in today", "عرض أقل ▲": "Show less ▲", "عرض الكل": "Show all", "مروج يحتاج متابعة": "merchandisers need follow-up", "مطلوب سببه": "need a reason", "أسواق بدون مروج": "Stores with no merchandiser", "بدون إدخالات:": "No entries:", "الترتيب حسب عدد الإدخالات": "Ranked by number of entries", "الحسابات": "Accounts", "الإضافات": "Additions", "نشاط المروجين": "Merchandiser activity", "نشاط المشرفين": "Supervisor activity", "سوق ومروج": "Store & merchandiser", "أبطال يلا شيك": "Yalla Check champions", "مشرف دخل اليوم": "supervisors logged in today", "مروجين سجّلوا اليوم": "merchandisers recorded today", "أسباب سجّلوها (7 أيام)": "reasons entered (7 days)", "فريقه:": "Team:", "سجّل اليوم": "recorded today", "أسباب سجّلها": "reasons entered", "دخل التطبيق": "Opened the app", "فتح المتابعة": "Opened follow-up", "فتح النشاط": "Opened activity", "سجّل أسباب": "Entered reasons", "متابع ✓": "Following ✓", "متوسط": "Average", "غير متابع": "Not following", "متابع فريقه": "Following team", "أيام دخول": "login days", "إرسال له": "Send to him", "ما له إيميل مسجّل": "No email on file", "أسباب هالأسبوع": "reasons this week", "الأبطال 🏆": "Champions 🏆", "بدون فئة": "No category", "تم تسجيل السبب": "Reason entered", "مطلوب سببهم": "Need a reason", "مروجين عندهم أسواق بدون إدخالات": "Merchandisers with stores without entries", "ما فيه أحد في هذا الاختيار": "Nobody in this filter", "المروجين اللي يحتاجون متابعة": "Merchandisers needing follow-up", "🔑 عندي رمز تحقق": "🔑 I have a verification code", "اكتب رمز المشرف أول": "Enter the supervisor code first", "اكتب رمز التحقق اللي وصلك من المشرف (صالح 10 دقائق)": "Enter the verification code from the admin (valid 10 minutes)", "🔑 رمز دخول": "🔑 Login code", "نسخ": "Copy", "واتساب": "WhatsApp", "صالح 10 دقائق — أرسله على الخاص": "Valid 10 minutes — send it privately", "تم النسخ ✓": "Copied ✓", "👁 إظهار": "👁 Show", "🙈 إخفاء": "🙈 Hide", "نسخ الرمز": "Copy code", "تم نسخ الرمز ✓": "Code copied ✓", "🔒 دخول بكلمة المرور (المسؤول)": "🔒 Sign in with password (admin)", "كلمة المرور": "Password", "رجوع": "Back", "اكتب كلمة المرور": "Enter the password", "❌ الرمز أو كلمة المرور غلط": "❌ Wrong code or password", "🔒 كلمة مرور دخولي": "🔒 My login password", "تدخل فيها بدل رمز التحقق: تكتب رمزك ثم «🔒 دخول بكلمة المرور». 8 خانات على الأقل.": "Use it instead of the verification code: enter your code, then «🔒 Sign in with password». At least 8 characters.", "كلمة المرور الجديدة": "New password", "أعد كتابتها": "Repeat it", "حفظ كلمة المرور": "Save password", "لازم 8 خانات على الأقل": "At least 8 characters", "الكلمتين مو متطابقة": "Passwords don't match", "✓ تم حفظ كلمة المرور": "✓ Password saved", "تم حفظ كلمة المرور ✓": "Password saved ✓"};
const YXMI_PATHS={'user': '<circle cx="12" cy="8" r="3"/><path d="M5 20v-2a7 5 0 0 1 14 0v2"/>', 'clock': '<circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/>', 'box': '<rect x="4" y="6" width="16" height="13" rx="2"/><path d="M4 10h16m-8 3v3m0-9v1"/>', 'check': '<circle cx="12" cy="12" r="8"/><path d="m8 12 3 3 5-6"/>', 'cal': '<rect x="4" y="6" width="16" height="14" rx="2"/><path d="M8 4v4m8-4v4M4 11h16m-11 4 2 2 4-4"/>', 'refresh': '<path d="M20 9a8 8 0 1 0 .2 6M20 4v5h-5"/>', 'menu': '<path d="M5 6h14M5 12h14M5 18h14"/>', 'msg': '<path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5 8 8 0 0 1-3-.6L5 20l1.2-4.2A7.6 7.6 0 1 1 20 11.5Z"/>', 'market': '<path d="M3 9h18l-2-5H5L3 9Zm2 0v11h14V9m-9 11v-6h4v6"/>', 'chart': '<path d="M4 4v16h16M8 15v-4m4 4V6m4 9v-6"/>', 'scan': '<path d="M3 8V4h4m10 0h4v4M3 16v4h4m10 0h4v-4M8 8v8m3-8v8m3-8v8m2-8v8"/>', 'warn': '<path d="M12 4l9 15H3L12 4Zm0 6v4m0 2v.2"/>', 'entry': '<rect x="5" y="4" width="14" height="16" rx="2"/><path d="M8 9h8m-8 4h8m-8 4h5"/>', 'arrow': '<path d="m14 7-5 5 5 5"/>'};
const yxmiSVG=(k)=>`<svg class="yxmi-svg" data-yxmi="${k}" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${YXMI_PATHS[k]}</svg>`;
const yxmiText=(el,k,text)=>{el.innerHTML=text?`<span class="yxmi-inline">${yxmiSVG(k)}</span>`:"";if(text)el.append(document.createTextNode(text));};
let LANG = 'ar';
const ARX = /[؀-ۿ]/;
Object.assign(I18N,{'ملخص الإدخالات':'Entries summary','الإدخالات':'Entries','أسواق فيها إدخالات':'Stores with entries','المروّجون':'Merchandisers'});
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
  window.YAC?.lang();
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
const phTag=sku=>{ const u=PH[String(sku)]||(IMGM[String(sku)]?'/img/'+IMGM[String(sku)]+'.webp':''); return u?`<img class="phimg" loading="lazy" referrerpolicy="no-referrer" alt="" src="${esc(u)}" onerror="this.remove()">`:''; };
async function loadPhotos(){ try{ const m=await run('getPhotos'); if(m&&typeof m==='object') PH=m; }catch(_){} }
const TIERS=[['t30','حتى 30 يوم','حرج أو منتهي','r',expiryAlert30],['t60','31 – 60 يوم','تابع بسرعة','o',d=>expiryBand(d)==='60'],['t90','61 – 90 يوم','للعلم','g',d=>expiryBand(d)==='90']];
let TSRC=[];
const tierRows=(src,fn)=>src.filter(e=>!e._pending&&(+e.cs||0)+(+e.ou||0)+(+e.pc||0)>0&&fn(expiryDisplayDays(e.expiry))).sort((a,b)=>String(a.expiry).localeCompare(String(b.expiry)));
const tilesHtml=src=>`<div class="tiers">${TIERS.map(([k,t,sub,c,fn])=>`<button class="tier ${c}" data-k="${k}"><b>${tierRows(src,fn).length}</b><span class="tt">${t}</span><span class="ts">${sub}</span></button>`).join('')}</div>`;
const TYPES=[["طعام الحيوانات الأليفة",/FELIX|FLX ?AG|FNCY ?FS|FANCY ?F|FRISKIES|GOURMET|CAT CHOW|DOG CHOW|PURINA|ALPO|PEDIGREE|PRO ?PLAN|BENEFUL|DENTALIFE|ONE (ADULT|INDOOR|SENSITIVE|STERIL|URINARY|KITTEN|HLY|HEALTHY)|KITTEN|فيليكس|فانسي|فريسكيز|قطط|قطة|كلاب|كلب|بيورينا/i],["تغذية علاجية وبروتين",/PEPTAMEN|RESOURCE|RESO |ISOSOURCE|OPTIFAST|NOVASOURCE|BENEPROTEIN|ALTHERA|ASCENDA|VITAL ?PROT|VITLPRT|COLLAGEN|NUTREN|MODULEN|ALFAMINO|ALFARE|BOOST|GLUCERNA|RESOFRUIT|DIABETIC/i],["حليب أطفال وحليب بودرة",/NAN(?![A-Z])|S-?26|LACTOGEN|NESTOGEN|PELARGON|GUIGOZ|NIDO|BEBA|(^|[^A-Z])GOLD [1-4]|^- ?26|جولد|حليب أطفال/i],["أغذية الأطفال",/CERELAC|CERL|CERE ?LAC|GERBER|GRBR|سيريلاك|جربر/i],["قهوة ومشروبات ساخنة",/NESCAFE|NESC |NESC[A-Z]|NDG|NESPRESSO|SBUX|STARBUCKS|COFFEE|CMATE|MILO|NESTEA|CAPS|نسكافيه|ستاربكس|قهوة|كابتشينو|ميلو|كوفي|NESCAF|DOLCE|ESPR|BLUE BOTTLE/i],["حبوب الإفطار",/CEREAL|CORNFLAKES|CORN FLAKES|[ _]CER|GRANOLA|TRIX|CHEERIOS|CINI-?MINIS|FITNESS|FIT |FIBRE|SHREDDED|CLUSTERS|COCO POPS|HONEY STARS|MUESLI|OATS|حبوب|جرانولا/i],["شوكولاتة وحلويات",/KIT ?KAT|LION|AERO|SMARTIES|QUALITY STREET|TOBLERONE|MUNCH|TOLA|TOFFO|MINIS|CHOCO|NESQUIK|MAXIBON|WAFER|MILKYBAR|MACKINTOSH|CRUNCH|BUENO|ROLO|AFTER EIGHT|MINIATURES|MINI MIX|MINIMIX|POLO|BARS?\b|كيت كات|شوكولاتة|MINTS?\b|JELLY|CANDY|GUM/i],["حليب مكثف وقشطة",/SCM|SWT COND|SWEETENED|CONDENSED|DULCE|MILK CREAM|CREAM CAN|NESTLE MILK|EVAPORATED|CREAMER|CREEM|قشطة|حليب مركز|مكثف|MILKMAID/i],["ماجي وأطعمة الطبخ",/MAGGI|CHEF|BOUILLON|STOCK|NOODLE|SOUP|SAUCE|KETCHUP|KET |TOMKET|LIBBY|PASTA|SOLIS|COOKING|ماجي|مرق|شوربة|صلصة|معكرونة|كاتشب/i]];
const typeOf=e=>{ const s=String(e.desc||'')+' '+String(ARN.get(String(e.sku))||e.ar||''); for(const [l,rx] of TYPES) if(rx.test(s)) return l; return 'أخرى'; };
var FUD={};
async function fdLoad(){ try{ const token=SUP?.code, epoch=yxEpoch;if(!token)return false; const r=await run('fuList',PIN,token); if(yxEpoch!==epoch||SUP?.code!==token)return false; if(r&&r.ok&&Array.isArray(r.rows)){ const m={}; (r.rows||[]).forEach(x=>{(m[x.k]=m[x.k]||[]).push({s:x.s,at:x.at,reason:x.reason,sales:x.sales===true});}); FUD=m; return true; } }catch(_){} return false; }
const FU_WHY={promo_1plus1:'عرض 1+1',weekly_promo:'عرض أسبوعي',manager_refused:'رفض مدير السوق'};
const fuUrgent=e=>{const d=daysLeft(e.expiry);return d!==null&&Number.isFinite(d)&&d<30};
const fuTracked=(e,k)=>(FUD[k]||[]).filter(x=>!fuUrgent(e)||(FU_WHY[x.reason]&&x.sales));
const fuMeta=(e,k)=>{const x=fuTracked(e,k).find(x=>FU_WHY[x.reason]&&x.sales);return x?`<span class="fby">${FU_WHY[x.reason]} · تم تأكيد الإرسال للمبيعات</span>`:''};
function fuAskItem(e){return new Promise(resolve=>{
 const o=document.createElement('div');o.className='rsn-ov';o.innerHTML=`<section class="rsn" role="dialog" aria-modal="true" aria-label="سبب عدم السحب"><h3>ليش الصنف ما انسحب؟</h3><div class="hint">${esc(e.desc||e.sku)} · ${esc(e.market||'')}</div><p class="hint">الأصناف المنتهية أو اللي باقي عليها أقل من 30 يوم. الصنف اللي باقي له 30 يوم بالضبط ما يتغير.</p><form><label for="fu-item-reason">السبب</label><select id="fu-item-reason" required><option value="">اختر السبب</option>${Object.entries(FU_WHY).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select><label style="display:flex;align-items:center;gap:8px;margin:12px 0"><input type="checkbox" required style="width:auto"> أؤكد أني أرسلت الصنف للمبيعات</label><div class="hint">التأكيد للتوثيق فقط. التطبيق لا يرسل للمبيعات.</div><div class="act"><button class="ok" type="submit" disabled>حفظ المتابعة</button><button class="no" type="button">إلغاء</button></div></form></section>`;
 document.body.appendChild(o);const f=o.querySelector('form'),r=f.querySelector('select'),c=f.querySelector('input'),b=f.querySelector('[type=submit]');const close=v=>{o.remove();resolve(v)}; const ready=()=>b.disabled=!Object.hasOwn(FU_WHY,r.value)||!c.checked;f.onchange=ready;f.onsubmit=ev=>{ev.preventDefault();if(!b.disabled)close({reason:r.value,sales:true})};f.querySelector('.no').onclick=()=>close(null);o.onclick=ev=>{if(ev.target===o)close(null)};o.onkeydown=ev=>{if(ev.key==='Escape')close(null)};r.focus();
});}
async function fuToggleItem(e,k,on,draw){
 if(!SUP||VA()||(SUP.region!=='all'&&PERMS.follow===false)){toast('لا توجد صلاحية للمتابعة');return}
 const result=on&&fuUrgent(e)?await fuAskItem(e):{reason:null,sales:false};if(!result)return;
 try{const r=await run('fuSet',PIN,SUP.code,k,on,result.reason,result.sales);if(!r||!r.ok)throw Error(r&&r.reason||'');
 if(on){const n=SUP.region==='all'?'المسؤول':SUP.name;FUD[k]=[...(FUD[k]||[]).filter(x=>x.s!==n),{s:n,at:new Date().toISOString(),...result}];}else delete FUD[k];draw();yxDailyDraw();
 }catch(_){toast('تعذّر حفظ المتابعة. حدّث الصفحة وجرّب مرة أخرى.');}
}
function yxqFollow(allowed,token){
 const t=yxqText,root=t('section',null,'yxco yxq-follow');root.setAttribute('translate','no');
 let rows=[],info=null,wanted=0,busy=false;
 const L=()=>LANG==='en'?'en':'ar';const label=(a,b)=>L()==='ar'?a:b;
 const draw=()=>{
  root.replaceChildren(t('h4',label('التحقق عند 120 يوم','Quantity verification at 120 days')),t('p',label('يدخل الصنف المتابعة عند 120 يوم. التأكيد من العدّ الفعلي، مو من الرقم القديم.','Batches join verification at 120 days. Only a new physical count confirms them.'),'hint'));
  if(!info){const msg=t('p',busy?label('جارٍ التحميل…','Loading…'):label('تعذّر تحميل قائمة الكميات','Could not load quantity checks'),'hint');msg.setAttribute('role','status');root.append(msg);if(!busy){const b=t('button',label('إعادة المحاولة','Retry'),'yxco-choice');b.type='button';b.onclick=()=>load();root.append(b);}return;}
  const n=new Intl.NumberFormat(L()==='ar'?'ar-SA-u-nu-latn':'en-GB'),fm=x=>n.format(Number(x)||0);
  root.append(t('p',label(`بانتظار التحقق: ${fm(info.pending)} · فوق 120 يوم: ${fm(info.later)}`,`Needs verification: ${fm(info.pending)} · Above 120 days: ${fm(info.later)}`),'hint'));
  if(info.unknown)root.append(t('p',label(`إدخالات بدون تشغيلة مؤكدة: ${fm(info.unknown)}`,`Records without a confirmed batch: ${fm(info.unknown)}`),'yxq-delta'));
  if(!rows.length)root.append(t('p',label('ما فيه تشغيلات معروفة ضمن 120 يوم','No known batches within 120 days'),'hint'));
  for(const x of rows){const p=t('article',null,'yxco-card'),line=t('div',null,'yxco-row'),s=t('span',x.state==='checked'?label('العدّ مؤكّد','Count confirmed'):x.state==='review'?label('راجع تاريخ التشغيلة','Check batch expiry'):label('بانتظار العدّ','Awaiting count'),'yxq-state');s.dataset.state=x.state;
   line.append(t('strong',x.name),s);p.append(line,t('p',[x.market,x.lot, fm(x.days)+label(' يوم',' days')].join(' · '),'hint'));
   if(x.state==='checked'&&Array.isArray(x.qty)){const when=new Intl.DateTimeFormat(L()==='ar'?'ar-SA-u-ca-gregory-nu-latn':'en-GB',{timeZone:'Asia/Riyadh',month:'short',day:'numeric',year:'numeric'}).format(new Date(x.at));p.append(t('p',label('آخر عدّ: ','Last count: ')+when+' · '+yxqFmt(x.qty,L()),'hint'));}
   if(x.mixed)p.append(t('p',label('الوحدات مختلفة، تعذّرت مقارنة الزيادة أو النقص.','Unit mix changed, so the increase or decrease could not be confirmed.'),'hint'));
   root.append(p);
  }
  const b=t('button',rows.length<info.total?label('عرض المزيد','Show more'):label('تحديث','Refresh'),'yxco-choice yxq-more');b.type='button';b.disabled=busy;b.onclick=()=>load(rows.length<info.total?rows.length:0);root.append(b);
 };
 async function load(next=0){if(!allowed()||busy)return;busy=true;draw();try{const r=await run('quantityFollow',token,next);if(!allowed())return;if(!Array.isArray(r?.rows)||!Number.isInteger(r.total))throw Error('unavailable');info=r;rows=next?rows.concat(r.rows):r.rows;wanted=next;}catch(_){if(!next)info=null;}finally{busy=false;if(allowed())draw();}}
 draw();return {root,load,draw};
}

// Loaded in the existing supervisor follow-up dialog only. No promoter controls.
const yxOutcomeView=(getCopy,records,save,reload,more)=>{
 const L=getCopy(), n=new Intl.NumberFormat(document.documentElement.lang==='en'?'en-GB':'ar-SA-u-nu-latn');
 const copy=L==='en'?{
  header:'Case outcomes',hint:'A confirmation records what you verified. It does not change stock or send a message.',none:'No cases with a known batch',unknown:'Findings without a confirmed batch',owner:'Owner',age:'Days since first record',batch:'Batch',noguess:'Not confirmed',unassigned:'No clear owner',needsreview:'Batch details conflict',older:'Earlier outcome',listing:'Could not load cases',reload:'Retry',next:'Show more',updating:'Saving…',changed:'The case changed. Refresh before confirming.',saved:'Saved',failed:'Not saved. Try again.',verify:'Pending: needs verification',withdrawn:'Withdrawal confirmed',transferred:'Transfer confirmed',sold:'Sale confirmed',pending:'Pending',actionNeeded:'Record an outcome',correct:'Correct outcome',close:'Hide outcomes', choices:{withdrawn:'Log withdrawal',transferred:'Log transfer',sold:'Log sale',pending:'Awaiting check'}, total:'Cases', loadmore:'Load more cases'
 }:{
  header:'نتائج الحالات',hint:'سجّل الإجراء اللي تأكدت منه. التأكيد ما يغيّر الكمية ولا يرسل رسالة.',none:'ما فيه حالات بتشغيلة معروفة',unknown:'إدخالات بدون تشغيلة مؤكدة',owner:'المسؤول',age:'يوم من أول تسجيل',batch:'التشغيلة',noguess:'ما تأكّد الإجراء',unassigned:'ما له مسؤول واضح',needsreview:'بيانات التشغيلة متعارضة',older:'النتيجة السابقة',listing:'تعذّر تحميل الحالات',reload:'جرّب مرة ثانية',next:'عرض المزيد',updating:'جارٍ الحفظ…',changed:'الحالة تغيّرت. حدّثها قبل التأكيد.',saved:'انحفظ التأكيد',failed:'ما انحفظ. جرّب مرة ثانية.',verify:'معلّق: بانتظار التحقق',withdrawn:'تأكد السحب',transferred:'تأكد النقل',sold:'تأكد البيع',pending:'معلّق',actionNeeded:'سجّل الإجراء',correct:'صحّح النتيجة',close:'إخفاء النتائج', choices:{withdrawn:'تأكيد السحب',transferred:'تأكيد النقل',sold:'تأكيد البيع',pending:'بانتظار التحقق'}, total:'الحالات', loadmore:'تحميل حالات إضافية'
 };
 const root=document.createElement('section');root.className='yxco';root.setAttribute('translate','no');root.setAttribute('aria-label',copy.header);
 const t=(tag,str,cls)=>{let el=document.createElement(tag);if(str!=null)el.textContent=str;if(cls)el.className=cls;return el;};
 root.append(t('h4',copy.header),t('p',copy.hint,'hint'));
 const status=t('p','', 'hint yxco-result');status.setAttribute('role','status');const contents=t('div');root.append(status,contents);
 let count=5,inflight=new Set(),state=records;
 const button=(label,handler,cls='yxco-choice')=>{let b=t('button',label,cls);b.type='button';b.addEventListener('click',handler);return b;};
 const live=()=>root.isConnected;
 const draw=()=>{
  contents.replaceChildren();
  if(state?.error){contents.append(t('p',copy.listing),button(copy.reload,async()=>{if(!live())return;const r=await reload();if(live()){state=r;draw();}}));return;}
  const rows=Array.isArray(state?.rows)?state.rows:[];
  if(Number.isInteger(state?.total))contents.append(t('p',`${copy.total}: ${n.format(state.total)}`,'hint')); 
  if(state?.unknown)contents.append(t('p',`${copy.unknown}: ${n.format(state.unknown)}`,'hint'));
  if(!rows.length)contents.append(t('p',copy.none,'hint'));
  for(const c of rows.slice(0,count)){
   const box=t('article',null,'yxco-card');box.dataset.key=c.id;const header=t('div',null,'yxco-row');const outcome=t('span',c.conflict?copy.needsreview:copy[c.action]||copy.noguess,'yxco-badge');outcome.dataset.state=c.conflict?'conflict':c.action||'unconfirmed';header.append(t('strong',c.product||c.sku));box.append(header);
   const meta=t('dl');for(const [name,val] of [[copy.batch,c.batch],[copy.owner,c.owner||copy.unassigned],[copy.age,Number.isInteger(c.age)?n.format(c.age):'–']]){const r=t('div');r.append(t('dt',name),t('dd',val));meta.append(r);}const place=t('div',null,'yxco-place');place.append(t('p',c.market||'–','yxco-market'),outcome);box.append(place,meta);
   if(c.previous&&c.previous!==c.action)box.append(t('p',`${copy.older}: ${copy[c.previous]||copy.noguess}`,'hint'));
   if(c.action==='pending'&&c.reason==='needs_verification')box.append(t('p',copy.verify,'hint'));
   if(c.writable&&!c.conflict){
    const main=t('div',null,'yxco-actions');main.setAttribute('aria-label',c.action?copy.correct:copy.actionNeeded);
    for(const action of ['withdrawn','transferred','sold','pending']){
     const key=c.id, b=button(copy.choices[action],async()=>{
      if(!live()||inflight.has(key))return;
      inflight.add(key);[...main.children].forEach(x=>x.disabled=true);status.textContent=copy.updating;
      const result=await save(c,action,action==='pending'?'needs_verification':null).catch(()=>null);
      inflight.delete(key);if(!live())return;
      if(result?.ok&&result.row?.id===key){state={...state,rows:state.rows.map(x=>x.id===key?result.row:x)};status.textContent=copy.saved;draw();}
      else if(result?.stale){status.textContent=copy.changed;const fresh=await reload();if(live()&&!fresh?.error){state=fresh;draw();}}
      else {status.textContent=copy.failed;[...main.children].forEach(x=>x.disabled=false);}
     });
     if(c.action===action)b.setAttribute('aria-pressed','true');main.append(b);
    }
    box.append(main);
   }
   contents.append(box);
  }
  if(rows.length>count)contents.append(button(copy.next,()=>{count+=5;draw();}));
  else if(Number.isInteger(state?.next))contents.append(button(copy.loadmore,async(e)=>{e.currentTarget.disabled=true;const page=await more(state.next);if(!live())return;if(page?.error){status.textContent=copy.listing;draw();return;}state={...page,rows:[...state.rows,...page.rows.filter(r=>!state.rows.some(x=>x.id===r.id))]};count+=5;draw();}));
 };
 draw();return root;
};

function openTier(k,src,mount,initialMarket="",initialItem=""){
  const T=k==='fuUrgent'?['fuUrgent','متابعة الأصناف','المنتهية وأقل من 30 يوم','s-exp',d=>d!==null&&d<30]:TIERS.find(x=>x[0]===k); const all=k==='fuUrgent'?(src||TSRC).filter(e=>!e._pending&&(+e.cs||0)+(+e.ou||0)+(+e.pc||0)>0&&T[4](daysLeft(e.expiry))).sort((a,b)=>String(a.expiry).localeCompare(String(b.expiry))):tierRows(src||TSRC,T[4]); const catOf=e=>String(e.cat||'').trim()||'بدون فئة'; const mkObj=n=>MARKETS.find(y=>y.m===n)||{}; const chOf=e=>String(mkObj(e.market).ch||'').trim()||'—'; const cuOf=e=>String(mkObj(e.market).cu||'').trim()||'—'; let CH='', CU=''; const CATAR={'Nutrition':'تغذية','Coffee':'قهوة','Pet Care':'العناية بالحيوانات الأليفة','Food':'أغذية','Confectionery':'حلويات وشوكولاتة','CPW':'حبوب الإفطار','Dairy':'ألبان','Pharma':'صيدلية','NHS':'تغذية علاجية'}; const catLbl=c=>LANG==='ar'?(CATAR[c]||c):c;
  const cc={}; all.forEach(e=>{const t=catOf(e); cc[t]=(cc[t]||0)+1;}); const cats=Object.keys(cc).sort((a,b)=>(a==='أخرى')-(b==='أخرى')||cc[b]-cc[a]);
  const mkc={}; all.forEach(e=>{const m=e.market||'—'; mkc[m]=(mkc[m]||0)+1;}); const mks=Object.keys(mkc).sort((a,b)=>mkc[b]-mkc[a]||a.localeCompare(b));
  const chc={}, cuc={}; all.forEach(e=>{ const a=chOf(e), b=cuOf(e); chc[a]=(chc[a]||0)+1; cuc[b]=(cuc[b]||0)+1; }); const chs=Object.keys(chc).sort((a,b)=>chc[b]-chc[a]||a.localeCompare(b)), cus=Object.keys(cuc).sort((a,b)=>cuc[b]-cuc[a]||a.localeCompare(b));
  const mkOpts=()=>{ const g={}; mks.forEach(m=>{ const o=mkObj(m); const c=String(o.cu||'').trim()||'—', h=String(o.ch||'').trim()||'—'; if((!CH||h===CH)&&(!CU||c===CU)) (g[c]=g[c]||[]).push(m); }); return Object.keys(g).sort((a,b)=>g[b].reduce((x,m)=>x+mkc[m],0)-g[a].reduce((x,m)=>x+mkc[m],0)||a.localeCompare(b)).map(c=>`<optgroup label="${esc(c)}">${g[c].map(m=>`<option value="${esc(m)}"${m===MF?' selected':''}>${esc(m)} (${mkc[m]})</option>`).join('')}</optgroup>`).join(''); };
  const host=mount||(SUP?$('v-sup'):($('dayAlert').closest('section')||$('dayAlert').parentElement)); const ov=document.createElement('div'); ov.className='rsn-ov inl'; const closeOv=()=>{ yxcoObserver?.disconnect(); ov.remove(); host.classList.remove('tr-open'); window.scrollTo(0,0); }; let CF='', MF=mks.includes(initialMarket)?initialMarket:'', SD0=false; const OPEN=new Set();
  const key=e=>String(e.id||[e.sku,e.market,e.expiry,e.batch].join('|'));
  const isDone=e=>!!fuTracked(e,key(e)).length; const isMgrV=()=>SUP&&SUP.region==='all'; const doneBy=e=>(FUD[key(e)]||[]).map(x=>x.s).join('، ');
  const dl=e=>{const d=k==='fuUrgent'?daysLeft(e.expiry):expiryDisplayDays(e.expiry); return d<0?`منتهي منذ ${-d} يوم`:d===0?'ينتهي اليوم':`باقي ${d} يوم`;};
  const qt=e=>[['كرتون',e.cs],['أوتر',e.ou],['حبة',e.pc]].filter(x=>+x[1]).map(x=>x[0]+' '+(+x[1])).join(' · ');
  const share=(rows,mk)=>{ const L=rows.slice(0,25).map(e=>'• '+e.desc+(ARN.get(String(e.sku))?'\n  '+ARN.get(String(e.sku)):'')+'\n  '+String(e.expiry).slice(0,10)+' · '+dl(e)+(qt(e)?' · '+qt(e):'')).join('\n');
    const msg='متابعة YCheck X — '+T[1]+(mk?'\n📍 '+mk:'')+' ('+rows.length+' صنف)\n\n'+L+(rows.length>25?'\n… و'+(rows.length-25)+' أصناف أخرى':''); window.open('https:'+'/'+'/wa.me/?text='+encodeURIComponent(msg),'_blank'); };
  const yxcoToken=k==='fuUrgent'&&SUP?.code&&!VA()?(SUP.region==='all'||PERMS.follow!==false?SUP.code:null):null;
  const yxcoEpoch=yxEpoch;
  const yxcoGuard=()=>!!(yxcoToken&&ov.isConnected&&SUP?.code===yxcoToken&&yxcoEpoch===yxEpoch&&!VA()&&curTab==='follow');
  let yxcoObserver=null,yxcoRoot=null,yxcoCache=null;
  const yxqPanel=yxcoToken?yxqFollow(yxcoGuard,yxcoToken):null;
  const yxcoLang=()=>LANG;
  const yxcoFetch=async(i=0)=>{if(!yxcoGuard())return {error:true};try{const result=await run('caseOutcomes',yxcoToken,i);if(!yxcoGuard()||!Array.isArray(result?.rows)||!Number.isInteger(result.total))throw Error('unverified');if(i)yxcoCache={...result,rows:[...yxcoCache.rows,...result.rows.filter(x=>!yxcoCache.rows.some(y=>y.id===x.id))]};else yxcoCache=result;return result;}catch(_){return {error:true};}};
  const yxcoSave=async(c,a,why)=>{
    if(!yxcoGuard()||SUP.region==='all'||!c.writable||!c.eid||!c.revision)return null;
    const res=await run('caseOutcomeSave',yxcoToken,c.eid,c.revision,c.last,a,why,crypto.randomUUID());
    if(!yxcoGuard())return null;
    if(res?.ok&&res.row?.id===c.id&&Array.isArray(yxcoCache?.rows))yxcoCache={...yxcoCache,rows:yxcoCache.rows.map(x=>x.id===c.id?res.row:x)};
    return res;
  };
  const yxcoInsert=()=>{const slot=ov.querySelector('[data-yxco-slot]');if(slot&&yxcoGuard()){if(yxcoRoot)slot.append(yxcoRoot);if(yxqPanel){slot.before(yxqPanel.root);yxqPanel.draw();}}};
  const yxcoPaint=()=>{if(!yxcoGuard())return;yxcoRoot?.remove();yxcoRoot=yxOutcomeView(yxcoLang,yxcoCache??{error:true},yxcoSave,yxcoFetch,yxcoFetch);yxcoInsert();};
  let VIS=[];
  const draw=()=>{
    const base=all.filter(e=>(!CF||catOf(e)===CF)&&(!CH||chOf(e)===CH)&&(!CU||cuOf(e)===CU)&&(!MF||(e.market||'—')===MF)); const act=base.filter(e=>!isDone(e)), dn=base.filter(isDone);
    const g={}; act.forEach(e=>{const m=e.market||'—'; (g[m]=g[m]||[]).push(e);}); const gk=Object.keys(g).sort((a,b)=>String(g[a][0].expiry).localeCompare(String(g[b][0].expiry))||g[b].length-g[a].length);
    if(gk.length===1) OPEN.add(gk[0]);
    VIS=gk.map(m=>g[m]);
    const grp=m=>{ const L=g[m], o=OPEN.has(m); return `<div class="fg"><div class="fgh" data-g="${esc(m)}"><span class="fgt">${o?'▾':'▸'} 📍 ${esc(m)}</span><span class="fnx">${dl(L[0])}</span><span class="fgn">${L.length}</span><button class="fsh" data-sh="${esc(m)}" type="button">📲</button></div>${o?L.slice(0,200).map(e=>`<div class="tr ftr"><div class="tn">${itn(e.desc,e.sku)}<div class="tm"><span class="ex ${T[3]}">${esc(String(e.expiry||'').slice(0,10))} · ${dl(e)}</span><span class="mk">${esc(qt(e))}</span></div></div><button class="fdn" data-d="${esc(key(e))}" type="button" title="تمت المتابعة">✓</button></div>`).join(''):''}</div>`; };
    const doneHtml=SD0?dn.map(e=>`<div class="tr ftr fdone"><div class="tn">${itn(e.desc,e.sku)}<div class="tm"><span class="mk">${esc(e.market||'')}</span><span>${esc(String(e.expiry||'').slice(0,10))}</span>${isMgrV()&&doneBy(e)?`<span class="fby">✓ ${esc(doneBy(e))}</span>`:''}${fuMeta(e,key(e))}</div></div><button class="fdn on" data-u="${esc(key(e))}" type="button" title="تراجع">↩</button></div>`).join(''):'';
    ov.innerHTML=`<div class="rsn tsheet"><div class="tbk"><button class="pm-x" data-a="no" type="button">→ رجوع</button></div><h3>${T[1]} — ${T[2]} <span class="hint">(${act.length}${act.length!==all.length?' من '+all.length:''})</span></h3>
      ${yxcoToken?'<div data-yxco-slot></div>':''}<div class="ffl"><div class="ffr">${chs.length>1?`<select class="tcat" data-f="h"><option value="">🏬 كل القنوات</option>${chs.map(c=>`<option value="${esc(c)}"${c===CH?' selected':''}>${esc(c)} (${chc[c]})</option>`).join('')}</select>`:''}${cus.length>1?`<select class="tcat" data-f="u"><option value="">👥 كل العملاء</option>${cus.map(c=>`<option value="${esc(c)}"${c===CU?' selected':''}>${esc(c)} (${cuc[c]})</option>`).join('')}</select>`:''}</div>${cats.length>1?`<select class="tcat" data-f="c"><option value="">🏷️ كل الفئات</option>${cats.map(c=>`<option value="${esc(c)}"${c===CF?' selected':''}>${esc(catLbl(c))} (${cc[c]})</option>`).join('')}</select>`:''}${mks.length>1?`<select class="tcat" data-f="m"><option value="">📍 كل الأسواق</option>${mkOpts()}</select>`:''}</div>
      <div class="fbar"><button class="fsh all" data-sh="*" type="button">📲 مشاركة القائمة واتساب</button>${dn.length?`<button class="fsh" data-sd="1" type="button">${SD0?'إخفاء':'تمت'} (${dn.length})</button>`:''}</div>
      <div class="tlist">${gk.length?gk.map(grp).join(''):'<div class="empty">لا توجد أصناف للمتابعة 👌</div>'}${doneHtml}</div><div class="act"><button class="no" data-a="no">→ رجوع</button></div></div>`;
    yxcoInsert();
    ov.querySelectorAll('[data-a=no]').forEach(b=>b.onclick=closeOv);
    ov.querySelectorAll('.tcat').forEach(sel=>sel.onchange=()=>{ const f=sel.dataset.f; if(f==='c') CF=sel.value; else if(f==='h') CH=sel.value; else if(f==='u') CU=sel.value; else MF=sel.value; if(MF){ const o=mkObj(MF); if((CH&&(String(o.ch||'').trim()||'—')!==CH)||(CU&&(String(o.cu||'').trim()||'—')!==CU)) MF=''; } OPEN.clear(); draw(); });
  };
  ov.addEventListener('click',e=>{
    const t=e.target; if(t===ov) return;
    const sh=t.closest('[data-sh]'); if(sh){ const m=sh.dataset.sh; if(m==='*'){ const rows=[].concat(...VIS); if(rows.length) share(rows,MF||''); } else { const rows=(VIS.find(L=>(L[0].market||'—')===m))||[]; share(rows,m); } return; }
    const dn=t.closest('[data-d],[data-u]'); if(dn){const k=dn.dataset.d||dn.dataset.u;const row=all.find(x=>key(x)===k);if(row)fuToggleItem(row,k,!!dn.dataset.d,draw);return;}
    if(t.closest('[data-sd]')){ SD0=!SD0; draw(); return; }
    const gh=t.closest('.fgh'); if(gh){ const m=gh.dataset.g; const was=OPEN.has(m); OPEN.clear(); if(!was) OPEN.add(m); draw(); }
  });
  host.insertBefore(ov,host.firstChild); host.classList.add('tr-open'); window.scrollTo(0,0); draw(); if(yxcoToken){void yxqPanel?.load();yxcoFetch().then(yxcoPaint);yxcoObserver=new MutationObserver(()=>{if(yxcoGuard()&&yxcoCache)yxcoPaint();else if(!ov.isConnected){yxcoObserver?.disconnect();}});yxcoObserver.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});} if(initialItem){const b=[...ov.querySelectorAll('[data-d]')].find(x=>x.dataset.d===initialItem),r=b?.closest('.ftr');if(r){r.classList.add('yx-jump-target');r.scrollIntoView({block:'center'});r.tabIndex=-1;r.focus({preventScroll:true});}} if(!initialItem)fdLoad().then(ok=>{ if(ok) draw(); });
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
let yxBellReg=null,yxBellBusy=false,yxBellError=false,yxBellEpoch=0;
const bellKey='yx.push.owner.v1';
const bellActor=()=>{if(typeof VA==='function'&&VA())return '';if(SUP)return SUP.region==='all'?'admin':SUP.name?'s:'+SUP.name:'';const x=LS.get('empOk',null);return x?.emp?'p:'+String(x.emp):'';};
function bellLocal(){try{return JSON.parse(localStorage.getItem(bellKey)||'null')||null;}catch(_){return null;}}
function bellKeep(v){try{if(v)localStorage.setItem(bellKey,JSON.stringify(v));else localStorage.removeItem(bellKey);}catch(_){}}
function bellLabel(key){const en=document.documentElement.lang==='en';return (en?{active:'Enabled for this account',disabled:'Notifications off',off:'Enable notifications',blocked:'Blocked in device settings',down:'Could not check notifications',link:'Link notifications to this account',unsupported:'Push is not supported here',home:'Open from the Home Screen icon',busy:'Checking notifications…'}:{active:'مفعّلة لهذا الحساب',disabled:'غير مفعّلة',off:'تفعيل التنبيهات',blocked:'التنبيهات محظورة من إعدادات الجهاز',down:'ما قدرنا نتحقق من التنبيهات',link:'اربط التنبيهات بهذا الحساب',unsupported:'التنبيهات غير مدعومة هنا',home:'افتح التطبيق من أيقونة الشاشة الرئيسية',busy:'جارِ التحقق من التنبيهات…'})[key];}
function bellState(key){const b=$('hdrBell');if(!b)return;const label=bellLabel(key==='off'?'disabled':key);b.dataset.yxPush=key;b.classList.toggle('on',key==='active');b.innerHTML=key==='active'?BELL_:BELLOFF_;b.title=label;b.setAttribute('aria-label',label);document.querySelectorAll('[data-yx-push-status]').forEach(x=>x.textContent=label);document.querySelectorAll('[data-yx-enable-push]').forEach(x=>{x.textContent=key==='active'?(document.documentElement.lang==='en'?'Turn off on this device':'أوقفها على هذا الجهاز'):bellLabel(key);x.disabled=yxBellBusy||['blocked','unsupported','home','busy'].includes(key);});}
const bellIsHome=()=>/iphone|ipad|ipod/i.test(navigator.userAgent)&&!(window.matchMedia?.('(display-mode: standalone)').matches||navigator.standalone);
function bellRegistration(){if(!yxBellReg){yxBellReg=navigator.serviceWorker.register('/sw.js').then(()=>Promise.race([navigator.serviceWorker.ready,new Promise((_,no)=>setTimeout(()=>no(Error('worker not ready')),8000))])).catch(e=>{yxBellReg=null;throw e;});}return yxBellReg;}
let yxContactCheck=null;
async function yxCheckPermissionContact(reg,sub,face,epoch){
 if(!face.startsWith('s:')||!sub||Notification.permission!=='granted'||!reg.active)return;
 const active=reg.active;
 if(active.state!=='activated')return;
 if(yxContactCheck?.worker===active&&yxContactCheck?.endpoint===sub.endpoint&&yxContactCheck?.actor===face&&(yxContactCheck.busy||Date.now()-yxContactCheck.at<900000))return;
 const mark={worker:active,endpoint:sub.endpoint,actor:face,busy:true,at:0};yxContactCheck=mark;
 try{
  const accepted=await new Promise(resolve=>{
   const ch=new MessageChannel(),kind='yx-permission-contact-v1';
   const finish=v=>{clearTimeout(t);ch.port1.close();resolve(v);};
   const t=setTimeout(()=>finish(false),450);
   ch.port1.onmessage=e=>finish(e.data?.kind===kind&&e.data?.dismissOnly===true);
   try{active.postMessage({kind},[ch.port2]);}catch(_){finish(false);}
  });
  if(!accepted||reg.active!==active||active.state!=='activated'||epoch!==yxBellEpoch||face!==bellActor()||yxBellBusy||Notification.permission!=='granted')return;
  const cur=await reg.pushManager.getSubscription();
  if(cur?.endpoint!==sub.endpoint||reg.active!==active||epoch!==yxBellEpoch||face!==bellActor()||yxBellBusy)return;
  await run('permissionContactCheck',SUP?.code,sub.toJSON());
 }catch(_){}finally{mark.at=Date.now();mark.busy=false;}
}
async function bellPaint(){
 const face=bellActor(),epoch=yxBellEpoch;
 if(!face)return;
 if(!pushOk()){bellState(bellIsHome()?'home':'unsupported');return;}
 if(Notification.permission==='denied'){bellState('blocked');return;}
 if(yxBellBusy)return;
 try{const r=await bellRegistration(),s=await r.pushManager.getSubscription();if(epoch!==yxBellEpoch||face!==bellActor()||yxBellBusy)return;const cache=bellLocal();if(!yxBellError&&cache?.actor===face&&cache?.endpoint===s?.endpoint)void yxCheckPermissionContact(r,s,face,epoch);bellState(yxBellError?'down':!s?'off':cache?.actor===face&&cache?.endpoint===s.endpoint?'active':'link');}catch(_){if(epoch===yxBellEpoch&&face===bellActor())bellState('down');}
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
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')void bellPaint();});
function bindPush(box){const b=box.querySelector('[data-a=push],[data-yx-enable-push]');if(b){b.onclick=bellToggle;void bellPaint();}}
new MutationObserver(()=>void bellPaint()).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});

function showDayAlert(){
  const box=$('dayAlert'); if(!box||SUP) return;
  TSRC=mine||[]; box.innerHTML=tilesHtml(TSRC)+pushCardHtml(); box.classList.remove('hidden'); bindTiles(box); bindPush(box);
}
async function loadWeekly(){
  const c=$('wkCard'); if(!c||!SUP) return; c.classList.remove('hidden'); $('wkBody').innerHTML='<div class="empty">جارِ التحميل…</div>';
  try{ TSRC=await run('getSupEntries',PIN,SUP.code)||[]; let W=[]; try{ W=await run('weekly',PIN,SUP.code); }catch(e){} $('wkBody').innerHTML=tilesHtml(TSRC)+wkHtml(W); bindTiles($('wkBody')); }catch(e){ $('wkBody').innerHTML='<div class="empty">تعذّر التحميل</div>'; }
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

const ARN=new Map(); const itn=(desc,sku)=>{ const a=ARN.get(String(sku))||''; return `<span class="itn">${phTag(sku)}<span class="en">${esc(desc)}</span>${a?`<span class="ar" translate="no">${arFmt(a)}</span>`:''}</span>`; };
let ITEMS=[], CODE=new Map(), BATCH={}, MARKETS=[], BOOT=null;
let readyResolve; const ready = new Promise(r=>readyResolve=r);
window.__reboot=async()=>{ const b=await run('getBoot',''); applyBoot(b); };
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
let yxStoresEpoch=0, yxStores=[];
const yxStoresOpen=()=>!!(SUP&&!VA()&&PERMS.req!==false);
const yxAdminStoreFilter=()=>yxStoresOpen()&&SUP.region==='all';
const yxStoreFilterKey='ycx.admin.storeSupervisorFilter';
function yxRememberStoreFilter(value){try{if(value)sessionStorage.setItem(yxStoreFilterKey,value);else sessionStorage.removeItem(yxStoreFilterKey);}catch(_){}}
$('sdLogout').addEventListener('click',()=>yxRememberStoreFilter(''));
const yxStoreTeam=m=>String(m.team||'').trim();
function yxRefreshStoreTeams(){
 const sel=$('yxStoreTeam'), wrap=$('yxStoreTeamWrap'), admin=yxAdminStoreFilter();
 wrap.classList.toggle('hidden',!admin);
 if(!admin){sel.replaceChildren(new Option('كل المشرفين',''));return;}
 let last='';try{last=sessionStorage.getItem(yxStoreFilterKey)||'';}catch(_){};
 const names=[...new Set(yxStores.map(yxStoreTeam).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'ar'));
 sel.replaceChildren(new Option('كل المشرفين',''),...names.map(n=>new Option(n,'s:'+n)));
 if(yxStores.some(m=>!yxStoreTeam(m)))sel.add(new Option('بدون مشرف','unassigned'));
 if([...sel.options].some(o=>o.value===last))sel.value=last;else yxRememberStoreFilter('');
}
/* Admin Markets only. Existing supervisor view and RPC operation semantics are unchanged. */
const yxmWords={
 title:['الأسواق','Markets'],sub:['التعيين والتغطية','Assignments & coverage'],all:['كل الأسواق','All markets'],none:['بلا أساسي','No primary'],review:['تعيين للمراجعة','Review needed'],coverage:['فيها تغطية','With coverage'],team:['المشرف','Supervisor'],everyTeam:['كل المشرفين','All supervisors'],noTeam:['بدون مشرف','No supervisor'],emp:['الموظف','Employee'],everyEmp:['كل الموظفين','All employees'],search:['ابحث باسم السوق أو المدينة','Search market or city'],reload:['تحديث','Refresh'],download:['تحميل التقرير','Download report'],city:['المدينة','City'],market:['السوق','Market'],owner:['الأساسي','Primary'],cover:['التغطية','Coverage'],ownerLabel:['المروّج الأساسي:','Primary promoter:'],coverLabel:['المكلّف بالتغطية:','Assigned to cover:'],missing:['غير محدد','Not assigned'],noCover:['لا توجد','None'],single:['أساسي محدد','Primary set'],pair:['أساسيان معتمدان','Two approved primaries'],state:['حالة التعيين','Assignment status'],assign:['تحديد الأساسي','Set primary'],change:['تغيير الأساسي','Change primary'],detail:['التفاصيل','Details'],close:['إغلاق','Close'],more:['عرض المزيد','Show more'],loading:['جارٍ تحميل الأسواق…','Loading markets…'],failed:['ما قدرنا نحمّل الأسواق. اضغط تحديث.','Could not load markets. Select Refresh.'],empty:['ما فيه أسواق مطابقة','No matching markets'],scope:['نطاق التقرير','Report scope'],generated:['وقت إنشاء التقرير (الرياض)','Generated (Riyadh time)'],tile:['بطاقة التصفية','Status filter'],text:['البحث','Search'],matches:['عدد الأسواق المطابقة','Matching markets'],set:['تأكيد التعيين','Confirm assignment'],cancel:['إلغاء','Cancel'],pick:['اختر الموظف','Select an employee'],reason:['سبب التغطية','Coverage reason'],rExample:['مثال: تغطية إجازة','Example: leave coverage'],saving:['جارٍ الحفظ…','Saving…'],saved:['تم الحفظ','Saved'],saveError:['ما تم الحفظ. حدّث القائمة وراجع حالة السوق.','Could not save. Refresh and check the market.'],changeNote:['تعديل التصنيف','Edit classification'],setNote:['تصنيف الموظف الثاني','Classify the second employee'],second:['موظف أساسي ثانٍ','Second primary'],leave:['تغطية إجازة','Leave coverage'],support:['دعم','Support'],pickReason:['اختر السبب','Choose a reason'],saveNote:['حفظ التصنيف','Save classification'],inProgress:['جارٍ تجهيز التقرير…','Preparing report…'],dlFailed:['تعذّر تنزيل التقرير. جرّب مرة ثانية.','Could not download the report. Try again.']
};
const yxmLang=()=>LANG==='en'?'en':'ar';
const yxmW=(id,l=yxmLang())=>yxmWords[id]?.[l==='en'?1:0]||id;
const yxmT=(a,b,l=yxmLang())=>l==='en'?b:a;
const yxmNum=(n,l=yxmLang())=>new Intl.NumberFormat(l==='en'?'en-GB':'ar-SA-u-nu-latn').format(n);
const yxmRoot=$('yxm');
let yxmTile='all',yxmTeam='',yxmEmp='',yxmBusy=false,yxmReady=false,yxmFailed=false,yxmLimit=30,yxmRun=0;
function yxmNode(tag,value,cls){const e=document.createElement(tag);if(value!==null&&value!==undefined)e.textContent=value;if(cls)e.className=cls;return e;}
const yxmButton=(label,fn,cls='')=>{const e=yxmNode('button',label,`yxm-btn ${cls}`);e.type='button';e.onclick=fn;return e;};
const yxmArray=x=>Array.isArray(x)?x:[];
const yxmOwners=m=>Array.isArray(m.owners)?m.owners:yxmArray(m.people).filter(p=>p.primary);
const yxmCovers=m=>yxmArray(m.coverage);
const yxmName=x=>String(x?.name||'').trim();
const yxmState=m=>{const p=yxmOwners(m);return !p.length?'none':p.length===1?'single':p.length===2&&p.some(o=>String(o.id)===String(m.second_primary??''))?'pair':'review';};
const yxmTeamMatches=(m,t)=>!t||(t==='unassigned'?!yxStoreTeam(m):'s:'+yxStoreTeam(m)===t);
const yxmPersonID=x=>String(x?.id??'');
const yxmAssigned=m=>[...yxmOwners(m),...yxmCovers(m)];
const yxmGuard=(token,epoch)=>curTab==='stores'&&yxAdminStoreFilter()&&SUP?.code===token&&yxStoresEpoch===epoch;
const yxmHasFormat=f=>yxAdminStoreFilter()&&!!PERMS&&(f==='excel'?PERMS.excel===true:PERMS.pdf===true);
function yxmListName(m){return String(m.name??'').trim()||'–';}
function yxmInfo(m,l=yxmLang()){
 const status=yxmState(m),p=yxmOwners(m).map(yxmName).filter(Boolean),c=yxmCovers(m).map(yxmName).filter(Boolean),join=l==='en'?', ':'، ';
 return {name:yxmListName(m),city:String(m.city||'').trim()||'–',team:yxStoreTeam(m)||yxmW('noTeam',l),owner:p.join(join)||yxmW('missing',l),cover:c.join(join)||yxmW('noCover',l),status,label:yxmW(status,l)};
}
function yxmScope(){
 const q=norm($('yxmSearch').value);const base=yxStores.filter(m=>yxmTeamMatches(m,yxmTeam)&&(!yxmEmp||yxmAssigned(m).some(p=>yxmPersonID(p)===yxmEmp))&&(!q||norm([m.name,m.city].join(' ')).includes(q)));
 const tests={all:()=>true,none:m=>yxmState(m)==='none',review:m=>yxmState(m)==='review',coverage:m=>yxmCovers(m).length>0};
 return {base,tests,rows:base.filter(tests[yxmTile]||tests.all)};
}
function yxmChoices(){
 const a=$('yxmTeam'),b=$('yxmEmp'),dict=new Map(),collator=new Intl.Collator(yxmLang());
 const teams=[...new Set(yxStores.map(yxStoreTeam).filter(Boolean))].sort(collator.compare);
 a.replaceChildren(new Option(yxmW('everyTeam'),''),...teams.map(n=>new Option(n,'s:'+n)));
 if(yxStores.some(m=>!yxStoreTeam(m)))a.add(new Option(yxmW('noTeam'),'unassigned'));
 if(![...a.options].some(o=>o.value===yxmTeam)){yxmTeam='';yxmEmp='';yxRememberStoreFilter('');}a.value=yxmTeam;
 for(const m of yxStores.filter(x=>yxmTeamMatches(x,yxmTeam))){for(const p of [...yxmArray(m.people),...yxmAssigned(m)]){const id=yxmPersonID(p),name=yxmName(p);if(id&&name&&!dict.has(id))dict.set(id,{id,name,team:yxStoreTeam(m)});}}
 const roster=[...dict.values()].sort((x,y)=>collator.compare(x.name,y.name)||collator.compare(x.team,y.team)||x.id.localeCompare(y.id));
 const duplicates=new Map();for(const x of roster)duplicates.set(x.name,(duplicates.get(x.name)||0)+1);
 b.replaceChildren(new Option(yxmW('everyEmp'),''),...roster.map(x=>new Option(duplicates.get(x.name)>1&&x.team?`${x.name} · ${x.team}`:x.name,x.id)));
 if(!dict.has(yxmEmp))yxmEmp='';b.value=yxmEmp;
}
function yxmLabels(){
 for(const [id,k] of [['yxmTitle','title'],['yxmSubtitle','sub'],['yxmTeamLabel','team'],['yxmEmpLabel','emp'],['yxmExportLabel','download']])$(id).textContent=yxmW(k);
 $('yxmSearch').placeholder=yxmW('search');$('yxmSearch').setAttribute('aria-label',yxmW('search'));
 $('yxmReload').title=yxmW('reload');$('yxmReload').setAttribute('aria-label',yxmW('reload'));
}
function yxmOpenModal(m,fill){
 const active=document.activeElement;const t=SUP?.code,epoch=yxStoresEpoch;const old=yxmRoot.querySelector('dialog');if(old){old.close();old.remove();}
 const d=yxmNode('dialog',null,'yxm-modal'), h=yxmNode('h3',yxmListName(m));h.id='yxmDialogTitle';d.setAttribute('aria-labelledby',h.id);d.append(h);
 const valid=()=>d.isConnected&&d.open&&yxmGuard(t,epoch);
 d.addEventListener('close',()=>{d.remove();if(active?.isConnected)active.focus();});
 fill(d,valid,t);yxmRoot.append(d);d.showModal();
}
function yxmDetail(m){
 yxmOpenModal(m,(d)=>{
  const x=yxmInfo(m);d.append(yxmNode('p',`${x.city} · ${x.team}`),yxmNode('p',`${yxmW('state')}: ${x.label}`),yxmNode('p',`${yxmW('owner')}: ${x.owner}`));
  const c=yxmCovers(m);if(!c.length)d.append(yxmNode('p',`${yxmW('cover')}: ${x.cover}`));else for(const p of c){const reason=String(p.reason||'').trim();d.append(yxmNode('p',`${yxmW('cover')}: ${yxmName(p)}${reason?' · '+yxmW(reason):''}`));}
  const actions=yxmNode('div',null,'yxm-actions');
  if(yxmOwners(m).length===2)actions.append(yxmButton(yxmW(x.status==='pair'?'changeNote':'setNote'),()=>{d.close();yxmEdit(m,true);},'yxm-primary'));
  const edit=yxmButton(yxmW(x.status==='single'||x.status==='pair'?'change':'assign'),()=>{d.close();yxmEdit(m);},'yxm-primary');edit.disabled=!yxmArray(m.people).length; actions.append(edit,yxmButton(yxmW('close'),()=>d.close()));d.append(actions);
 });
}
function yxmEdit(m,note=false){
 const owners=yxmOwners(m),staff=note?owners:yxmArray(m.people);if(!staff.length||!yxAdminStoreFilter())return;
 yxmOpenModal(m,(d,valid,token)=>{
  const l=yxmLang();const f=yxmNode('form'), picker=yxmNode('select',null,'yxm-control');picker.required=true;
  picker.replaceChildren(new Option(yxmW('pick',l),''),...staff.map((p,i)=>new Option(yxmName(p),String(i))));
  const staffLabel=yxmNode('label',null);staffLabel.append(yxmNode('span',yxmW(note?'emp':'owner',l)),picker);f.append(staffLabel);
  const rl=yxmNode('label'),reason=yxmNode(note?'select':'input',null,'yxm-control');rl.append(yxmNode('span',yxmW('reason',l)),reason);f.append(rl);
  if(note)reason.replaceChildren(new Option(yxmW('pickReason',l),''),...['second','leave','support'].map(k=>new Option(yxmW(k,l),k)));
  else{reason.maxLength=160;reason.placeholder=yxmW('rExample',l);}
  const desc=yxmNode('p',null,'yxm-small'),err=yxmNode('p',null,'yxm-form-error'), buttons=yxmNode('div',null,'yxm-actions');err.setAttribute('role','status');
  const save=yxmNode('button',yxmW(note?'saveNote':'set',l),'yxm-btn yxm-primary');save.type='submit';buttons.append(save,yxmButton(yxmW('cancel',l),()=>d.close()));f.append(desc,err,buttons);d.append(f);
  if(note){const i=owners.findIndex(p=>yxmPersonID(p)===String(m.second_primary??''));if(i>=0){picker.value=String(i);reason.value='second';}}
  function refresh(){const p=picker.value===''?null:staff[+picker.value],old=owners.filter(o=>yxmPersonID(o)!==yxmPersonID(p));
   rl.hidden=!note&&(!p||!old.length);reason.required=note||!rl.hidden;save.disabled=!p||(note&&!['second','leave','support'].includes(reason.value))||(!note&&reason.required&&!reason.value.trim());
   const others=old.map(yxmName).join(yxmT('، ', ', ',l));desc.textContent=!p?'':note?(reason.value==='second'?yxmT('يبقى الموظفان أساسيين.','Both remain primary.',l):reason.value?yxmT(`${yxmName(p)} يصير تغطية وتطبق عليه قاعدة 90 يوم. الموظف الآخر يبقى أساسي.`,`${yxmName(p)} becomes coverage, subject to the 90-day rule. The other employee stays primary.`,l):''):old.length?yxmT(`بعد التعيين يصير ${others} تغطية لهذا السوق.`,`${others} moves to coverage after the assignment.`,l):yxmT(`سيُعيّن ${yxmName(p)} موظفاً أساسياً لهذا السوق.`,`${yxmName(p)} becomes primary for this market.`,l);
  }
  picker.onchange=reason.oninput=reason.onchange=refresh;refresh();let saving=false;
  f.onsubmit=async e=>{e.preventDefault();if(!valid()||saving)return;refresh();if(save.disabled||picker.value==='')return;
   saving=true;save.disabled=true;err.textContent=yxmW('saving',l);const p=staff[+picker.value];
   try{await run(note?'savePrimaryNote':'coverageSetPrimary',token,m.id,...(note?[m.rev,p.id,reason.value]:[p.id,m.rev,reason.value.trim()]));if(valid()){d.close();toast(yxmW('saved',l));await yxStoresLoad();}}
   catch(_){if(valid()){err.textContent=yxmW('saveError',l);saving=false;refresh();}}};
 });
}
function yxmPaint(){
 if(!yxAdminStoreFilter()||curTab!=='stores')return;yxmLabels();const a=yxmScope(),tiles=$('yxmTiles'),rows=$('yxmRows');
 tiles.replaceChildren(...Object.entries(a.tests).map(([k,test])=>{const b=yxmNode('button',null,'yxm-tile');b.type='button';b.setAttribute('aria-pressed',String(k===yxmTile));b.disabled=!yxmReady;b.dataset.yxmTile=k;b.append(yxmNode('span',yxmW(k),'yxm-one'),yxmNode('b',yxmReady?yxmNum(a.base.filter(test).length):'–'));b.onclick=()=>{yxmTile=k;yxmLimit=30;yxmPaint();tiles.querySelector('[aria-pressed=true]')?.focus();};return b;}));
 const isExcel=yxmHasFormat('excel'),isPDF=yxmHasFormat('pdf');$('yxmExport').hidden=!(isExcel||isPDF);$('yxmExcel').hidden=!isExcel;$('yxmPDF').hidden=!isPDF;
 $('yxmExcel').disabled=$('yxmPDF').disabled=!yxmReady||!a.rows.length||yxmBusy;
 $('yxmTeam').disabled=$('yxmEmp').disabled=$('yxmSearch').disabled=!yxmReady;
 $('yxmExportScope').textContent=yxmBusy?yxmW('inProgress'):yxmReady?yxmT(`${yxmNum(a.rows.length)} سوق حسب الفلاتر`,`${yxmNum(a.rows.length)} markets in this view`):'–';
 $('yxmStatus').textContent=yxmReady?(a.rows.length?yxmT(`عرض ${yxmNum(a.rows.length)} من ${yxmNum(a.base.length)}`,`Showing ${yxmNum(a.rows.length)} of ${yxmNum(a.base.length)}`):yxmW('empty')):yxmW(yxmFailed?'failed':'loading');
 $('yxmActive').textContent=yxmReady?yxmW(yxmTile):'';
 rows.replaceChildren();
 for(const m of a.rows.slice().sort((a,b)=>Number(yxmState(b)==='none')-Number(yxmState(a)==='none')).slice(0,yxmLimit)){
  const x=yxmInfo(m), row=yxmNode('article',null,'yxm-row yxm-panel'), head=yxmNode('div',null,'yxm-rowhead'), copy=yxmNode('div',null,'yxm-market-copy'), name=yxmNode('h3',x.name,'yxm-one');
  name.title=x.name;copy.append(name,yxmNode('p',x.city+' · '+x.team,'yxm-small yxm-one'));head.append(copy,yxmButton(yxmW('detail'),()=>yxmDetail(m)));row.append(head);
  if(x.status!=='single'){const flag=yxmNode('span',x.label,`yxm-state${x.status==='none'?' yxm-none-status':''}`);flag.dataset.status=x.status;row.append(flag);}
  const roles=yxmNode('div',null,'yxm-roles');
  for(const k of ['owner','cover']){if(k==='owner'&&x.status==='none')continue;const r=yxmNode('div',null,'yxm-role'), role=yxmNode('strong',yxmW(k+'Label')), value=yxmNode('span',x[k],'yxm-one');role.dataset.role=k==='owner'?'primary':'coverage';value.title=x[k];r.append(role,value);roles.append(r);}
  row.append(roles);rows.append(row);
 }
 if(a.rows.length>yxmLimit){const more=yxmButton(yxmW('more'),()=>{yxmLimit+=30;yxmPaint();},'yxm-more');rows.append(more);}
}
function yxmStart(admin){$('v-stores').classList.toggle('yxm-admin',admin);yxmRoot.hidden=!admin;if(!admin){yxmRoot.querySelector('dialog')?.close();return;}yxmReady=yxmFailed=false;yxmLimit=30;try{yxmTeam=sessionStorage.getItem(yxStoreFilterKey)||'';}catch(_){}yxmPaint();}
function yxmSuccess(){yxmReady=true;yxmFailed=false;yxmChoices();yxmPaint();}
function yxmError(){yxmReady=false;yxmFailed=true;yxmChoices();yxmPaint();}
$('yxmTeam').onchange=e=>{yxmTeam=e.target.value;yxmEmp='';yxmLimit=30;yxRememberStoreFilter(yxmTeam);yxmChoices();yxmPaint();};
$('yxmEmp').onchange=e=>{yxmEmp=e.target.value;yxmLimit=30;yxmPaint();};$('yxmSearch').oninput=()=>{yxmLimit=30;yxmPaint();};$('yxmReload').onclick=()=>yxStoresLoad();
new MutationObserver(()=>{if(!yxmRoot.hidden&&yxAdminStoreFilter()&&curTab==='stores'){yxmChoices();yxmPaint();}}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
$('sdLogout').addEventListener('click',()=>{yxmRun++;yxmBusy=false;yxmEmp='';yxmTeam='';yxmTile='all';$('yxmSearch').value='';yxmRoot.querySelector('dialog')?.close();$('yxmRows').replaceChildren();yxmRoot.hidden=true;});

function yxmExportSnapshot(){
 const lang=yxmLang(),a=yxmScope(),label=(k)=>yxmW(k,lang),team=$('yxmTeam'),emp=$('yxmEmp'),query=$('yxmSearch').value.trim();
 const rows=a.rows.map(m=>yxmInfo(m,lang));const ts=new Intl.DateTimeFormat(lang==='en'?'en-GB':'ar-SA-u-ca-gregory-nu-latn',{timeZone:'Asia/Riyadh',year:'numeric',month:'short',day:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date());
 const meta=[[label('generated'),ts],[label('team'),team.selectedOptions[0]?.textContent||label('everyTeam')],[label('emp'),emp.selectedOptions[0]?.textContent||label('everyEmp')],[label('tile'),label(yxmTile)],[label('text'),query||'–'],[label('matches'),rows.length]];
 const totals={all:rows.length,none:rows.filter(r=>r.status==='none').length,review:rows.filter(r=>r.status==='review').length,coverage:a.rows.filter(m=>yxmCovers(m).length).length};
 return {lang,rows,meta,totals,label};
}
async function yxmExcelData(s){
 await loadExcelJS();const w=new ExcelJS.Workbook();w.creator='YCheck X';w.created=new Date();const sh=w.addWorksheet(s.label('title'));const scope=w.addWorksheet(s.label('scope'));
 for(const x of [sh,scope])x.views=[{rightToLeft:s.lang!=='en',state:'frozen',ySplit:1}];
 const head=(sheet,num)=>{const r=sheet.getRow(num);r.height=25;r.eachCell(c=>{c.font={color:{argb:'FFF7FBFF'},bold:true};c.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FF213C62'}};});};
 sh.columns=[34,20,32,40,36,23].map(width=>({width,style:{alignment:{vertical:'middle',wrapText:false}}}));
 sh.addRow(['market','city','team','owner','cover','state'].map(s.label));head(sh,1);
 for(const r of s.rows)sh.addRow([r.name,r.city,r.team,r.owner,r.cover,r.label].map(String));
 sh.autoFilter={from:{row:1,column:1},to:{row:s.rows.length+1,column:6}};
 scope.columns=[{width:30},{width:58}];scope.addRow([s.label('scope'),s.label('title')]);head(scope,1);s.meta.forEach(r=>scope.addRow(r));Object.entries(s.totals).forEach(([k,n])=>scope.addRow([s.label(k),n]));
 return await w.xlsx.writeBuffer();
}
async function yxmPDFData(s){
 await loadPdfLib();const ar=s.lang!=='en',loc=ar?'ar-SA-u-nu-latn':'en-GB',n=x=>new Intl.NumberFormat(loc).format(x);
 await document.fonts.load('700 26px Cairo',ar?'الأسواق التعيين التغطية':'Markets');await document.fonts.ready;
 const grouped=new Map();for(const v of s.rows){if(!grouped.has(v.team))grouped.set(v.team,[]);grouped.get(v.team).push(v);}
 const groups=[...grouped.entries()].sort((a,b)=>a[0].localeCompare(b[0],loc));
 const pages=[[]];let count=0;
 for(const [team,markets] of groups){for(let i=0;i<markets.length;i++){
  if(!i||count>=18){if(count>=17){pages.push([]);count=0;}pages[pages.length-1].push({group:team});count++;}
  pages[pages.length-1].push({market:markets[i]});count++;
 }}
 const W=1584,H=1120,M=55,F=s.label,ink='#172d4c',muted='#4a6178',tint='#eef4fa',border='#c6d6e3',accent='#e2f1e9';
 const pdf=new window.jspdf.jsPDF({orientation:'landscape',unit:'mm',format:'a4',compress:true});pdf.setProperties({title:F('title')+' | YCheck X',creator:'YCheck X'});
 const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;const c=canvas.getContext('2d');if(!c)throw new Error('canvas');
 function box(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h);}
 // Fit full strings on one line, including Arabic shaped by the browser. The Excel export also preserves all text.
 function txt(str,x,y,w,size,bold=500,color=ink,direction=ar?'rtl':'ltr'){const v=String(str??'');let px=size;c.font=`${bold} ${px}px Cairo, Arial, sans-serif`;while(px>9&&c.measureText(v).width>w){px--;c.font=`${bold} ${px}px Cairo, Arial, sans-serif`;}
  c.direction=direction;c.textAlign=direction==='rtl'?'right':'left';c.textBaseline='middle';c.fillStyle=color;c.fillText(v,direction==='rtl'?x+w:x,y,w);}
 function pageTop(p,i){box(0,0,W,H,'#fff');box(M,42,W-2*M,80,'#213c62');txt('YCheck X',M+24,81,220,29,800,'#fff','ltr');txt(F('title')+' · '+F('scope'),ar?M+280:M+252,81,W-2*M-290,30,800,'#fff',ar?'rtl':'ltr');
  const widths=[.23,.23,.23,.31].map(x=>Math.floor((W-2*M)*x));let left=M;
  [s.meta[1],s.meta[2],s.meta[3],s.meta[0]].forEach(([k,v],j)=>{const w=widths[j];txt(k,left+8,146,w-16,15,700,muted);txt(v,left+8,174,w-16,19,700,ink);left+=w;});
  txt(F('text')+': '+s.meta[4][1],M+8,205,W-2*M-16,16,600,muted);
  const k=['all','none','review','coverage'];const tile=(W-2*M-24)/4;
  k.forEach((key,j)=>{const x=M+(ar?3-j:j)*(tile+8);box(x,226,tile,60,j===0?accent:tint);txt(F(key),x+8,245,tile-16,18,700);txt(n(s.totals[key]),x+8,267,tile-16,21,800);});
  txt(n(i+1)+' / '+n(p),M,1070,W-2*M,17,700,muted);box(M,1051,W-2*M,1,border);
 }
 const columns=[['market',.29],['city',.11],['owner',.23],['cover',.22],['state',.15]];
 function cells(a,y,color){const full=W-2*M;let x=M;const cols=ar?[...columns].reverse():columns;const vs=ar?[...a].reverse():a;
  box(M,y,full,35,color);for(let j=0;j<cols.length;j++){const w=full*cols[j][1]; txt(vs[j],x+8,y+18,w-16,19,color===tint?800:650);x+=w;}box(M,y+35,full,1,border);
 }
 pages.forEach((list,i)=>{if(i)pdf.addPage();pageTop(pages.length,i);cells(columns.map(([k])=>F(k)),303,tint);let y=341;
  for(const item of list){if(item.group){box(M,y,W-2*M,34,accent);txt(F('team')+': '+item.group,M+8,y+17,W-2*M-16,20,800);}else{const r=item.market;cells([r.name,r.city,r.owner,r.cover,r.label],y,'#fff');}y+=37;}
  pdf.addImage(canvas.toDataURL('image/png'),'PNG',0,0,297,210,undefined,'FAST');});
 return pdf.output('arraybuffer');
}
async function yxmDownload(format){
 if(!yxmHasFormat(format)||!yxmReady||yxmBusy)return;
 const token=SUP.code,epoch=yxStoresEpoch,seq=++yxmRun,s=yxmExportSnapshot();if(!s.rows.length)return;
 yxmBusy=true;yxmPaint();
 try{const data=await (format==='excel'?yxmExcelData(s):yxmPDFData(s));if(seq!==yxmRun||!yxmGuard(token,epoch)||!yxmHasFormat(format))return;
  const d=(new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Riyadh',year:'numeric',month:'2-digit',day:'2-digit'})).formatToParts(new Date());const k=Object.fromEntries(d.map(x=>[x.type,x.value]));
  const a=document.createElement('a'),ext=format==='excel'?'xlsx':'pdf',mime=format==='excel'?'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet':'application/pdf';
  const url=URL.createObjectURL(new Blob([data],{type:mime}));a.href=url;a.download=`YCheck-Markets-${k.year}-${k.month}-${k.day}-${s.lang}.${ext}`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
 }catch(_){if(seq===yxmRun&&yxmGuard(token,epoch))toast(yxmW('dlFailed'));}
 finally{if(seq===yxmRun){yxmBusy=false;yxmPaint();}}
}
$('yxmExcel').onclick=()=>yxmDownload('excel');$('yxmPDF').onclick=()=>yxmDownload('pdf');

window.yxStoresOpen=yxStoresOpen;
window.yxIsManagerSession=()=>SUP?.region==="all";
async function yxStoresLoad(){
 const seq=++yxStoresEpoch,t=SUP?.code; yxStores=[];const admin=yxAdminStoreFilter();yxmStart(admin);
 const list=$('yxStoresList'), status=$('yxStoresStatus');list.replaceChildren();
 if(!yxStoresOpen())return status.textContent='صفحة الأسواق للمشرف المخوّل فقط.';
 status.textContent='جارٍ تحميل الأسواق…';
 try{const d=await run('coverageStores',t);if(seq!==yxStoresEpoch||SUP?.code!==t||!yxStoresOpen())return;if(admin&&!Array.isArray(d))throw Error('invalid markets list');yxStores=Array.isArray(d)?d:[];if(admin)yxmSuccess();else{yxRefreshStoreTeams();yxStoresRender();}}
 catch(_){if(seq===yxStoresEpoch){if(admin)yxmError();else status.textContent='ما قدرنا نحمّل قائمة الأسواق. اضغط تحديث وحاول مرة ثانية.';}}
}
function yxStoresRender(){
 const status=$('yxStoresStatus'), list=$('yxStoresList'), q=norm($('yxStoresSearch').value);
 if(!yxStoresOpen()){yxStores=[]; list.replaceChildren();return;}
 const filter=yxAdminStoreFilter()?$('yxStoreTeam').value:'';
 const a=yxStores.filter(m=>(!filter||(filter==='unassigned'?!yxStoreTeam(m):'s:'+yxStoreTeam(m)===filter))&&norm([m.name,m.city,...(m.owners||(m.people||[]).filter(p=>p.primary)).map(p=>p.name)].join(' ')).includes(q)).sort((a,b)=>Number(yxmState(b)==='none')-Number(yxmState(a)==='none'));
 status.textContent=a.length?'عرض '+a.length+' من '+yxStores.length:'ما فيه أسواق مطابقة.';
 list.innerHTML=a.map((m,i)=>{const p=m.people||[], owners=m.owners||p.filter(x=>x.primary), n=owners.length;return `<article class="cv-market"><strong>${esc(m.name)}</strong><p class="hint">${esc(m.city||'')}${m.team?' · '+esc(m.team):''}</p><p>${n===1?'المروّج الأساسي: <b>'+esc(owners[0].name)+'</b>':n>1?(n===2&&m.second_primary?'<span class="badge s-ok">موظفان أساسيان</span>':'<span class="badge s-60">يحتاج تحديد الأساسي</span>'):'<span class="badge s-60">بلا أساسي</span>'}</p>${(m.coverage||[]).length?`<p class="hint">المكلّف بالتغطية: ${(m.coverage||[]).map(x=>esc(x.name)+(x.reason?' ('+esc(x.reason)+')':'')).join('، ')}</p>`:''}<button type="button" class="btn ghost yxMarketPencil" data-market="${i}" title="تحديد الموظف الأساسي" aria-label="تحديد الموظف الأساسي" ${p.length?'':'disabled'}>✎</button>${n===2?`<div class="yxStoreNote"><p class="hint">الأساسيون الحاليون: ${owners.map(x=>esc(x.name)).join('، ')}</p><button type="button" data-note="${i}" class="btn ghost">${m.second_primary?'تعديل التصنيف':'تصنيف الموظف الثاني'}</button></div>`:''}</article>`}).join('');
 list.querySelectorAll('[data-market]').forEach(b=>b.onclick=()=>yxStoreEdit(a[+b.dataset.market],b));
 list.querySelectorAll('[data-note]').forEach(b=>b.onclick=()=>yxStoreNote(a[+b.dataset.note],b));
}
const yxStoreNoteLabels={second:'موظف ثاني',leave:'تغطية إجازة',support:'دعم'};
function yxStoreNote(m,b){
 if(!yxStoresOpen()||!m)return;
 const owners=m.owners||(m.people||[]).filter(p=>p.primary);if(owners.length!==2)return;
 const el=b.closest('article'), t=SUP.code, seq=yxStoresEpoch, area=b.closest('.yxStoreNote');
 if(el.querySelector('form'))return;
 const f=document.createElement('form');f.className='yxStoreNoteForm';
 f.innerHTML=`<label>الموظف الثاني<select required name="employee"><option value="">اختر الموظف</option>${owners.map((p,i)=>`<option value="${i}">${esc(p.name)}</option>`).join('')}</select></label><label>السبب<select required name="note"><option value="">اختر السبب</option>${Object.entries(yxStoreNoteLabels).map(([k,l])=>`<option value="${k}">${l}</option>`).join('')}</select></label><p class="hint yxNoteImpact" aria-live="polite"></p><p class="hint err" aria-live="polite"></p><div class="row"><button type="submit" class="btn" disabled>حفظ التصنيف</button><button type="button" class="btn sec">إلغاء</button></div>`;
 area.appendChild(f); const picker=f.elements.employee, kind=f.elements.note, save=f.querySelector('[type=submit]'), err=f.querySelector('.err');
 const refresh=()=>{const p=picker.value===''?null:owners[+picker.value], k=kind.value;save.disabled=!p||!Object.hasOwn(yxStoreNoteLabels,k);f.querySelector('.yxNoteImpact').textContent=save.disabled?'اختر اسم الموظف الثاني والسبب.':k==='second'?'يبقى الموظفان أساسيين، ويختفي تنبيه تحديد الأساسي.':p.name+' يصير تغطية وتطبق عليه قاعدة 90 يوم. الموظف الآخر يبقى أساسي.';};
 const i=owners.findIndex(p=>p.id===m.second_primary);if(i>=0){picker.value=String(i);kind.value='second';}refresh();picker.onchange=kind.onchange=refresh;
 f.querySelector('[type=button]').onclick=()=>f.remove();
 f.onsubmit=async e=>{e.preventDefault();if(!yxStoresOpen()||SUP.code!==t||yxStoresEpoch!==seq)return;
  const reason=kind.value, who=picker.value===''?null:owners[+picker.value];if(!who||!Object.hasOwn(yxStoreNoteLabels,reason))return;
  save.disabled=true;try{await run('savePrimaryNote',t,m.id,m.rev,who.id,reason);if(SUP?.code===t&&yxStoresEpoch===seq){toast('تم حفظ تصنيف الموظف');await yxStoresLoad();}}
  catch(ex){err.textContent=errMsg(ex);save.disabled=false;}};
}
function yxStoreEdit(m,b){
 const t=SUP?.code, seq=yxStoresEpoch, el=b.closest('article');if(!yxStoresOpen()||el.querySelector('form'))return;
 const f=document.createElement('form');f.style.marginTop='8px';
 f.innerHTML=`<label>الموظف الأساسي<select name="who" required><option value="">اختر الموظف</option>${(m.people||[]).map((p,i)=>`<option value="${i}">${esc(p.name)}${p.primary?' (أساسي حالياً)':''}</option>`).join('')}</select></label><label class="cvReason hidden">سبب التغطية<input name="reason" maxlength="160" placeholder="مثال: تغطية إجازة"></label><p class="hint" aria-live="polite"></p><div class="row"><button class="btn" type="submit" disabled>تأكيد التعيين</button><button class="btn sec" type="button">إلغاء</button></div>`;
 el.appendChild(f);const sel=f.elements.who, save=f.querySelector('[type=submit]'), status=f.querySelector('p');
 f.querySelector('[type=button]').onclick=()=>f.remove();sel.onchange=()=>{const p=sel.value===''?null:m.people[+sel.value];const old=(m.owners||(m.people||[]).filter(x=>x.primary)).filter(x=>x.id!==p?.id);f.querySelector('.cvReason').classList.toggle('hidden',!old.length);f.elements.reason.required=!!old.length;save.disabled=!p;status.textContent=!p?'':old.length?'بعد التعيين يصير '+old.map(x=>x.name).join('، ')+' تغطية لهذا السوق.':'سيُعيّن '+p.name+' موظفاً أساسياً لهذا السوق.';};
 f.onsubmit=async e=>{e.preventDefault();if(!yxStoresOpen()||SUP?.code!==t||seq!==yxStoresEpoch||sel.value==='')return;
 const p=m.people[+sel.value];if(!p)return;save.disabled=true;
 try{await run('coverageSetPrimary',t,m.id,p.id,m.rev,f.elements.reason.value.trim());if(SUP?.code===t&&seq===yxStoresEpoch){toast('تم تعيين الموظف الأساسي');await yxStoresLoad();}}
 catch(_){status.textContent='ما تم التعيين. حدّث القائمة وتأكد من حالة الموظف والسوق.';save.disabled=false;}};
}
$('yxStoresReload').onclick=yxStoresLoad; $('yxStoresSearch').oninput=yxStoresRender; $('yxStoreTeam').onchange=()=>{if(yxAdminStoreFilter())yxRememberStoreFilter($('yxStoreTeam').value);yxStoresRender();};

let curTab='entry';
function showView(t){
  if(t==='goals'&&!window.yxPeriodCanOpen?.())t='sup'; if(t==='teamGoals'&&!window.yxSupervisorPeriodCanOpen?.())t='follow'; curTab=t; p1Paint(); yxAuditUpdate(); window.yxPeriodScopeChanged?.(); window.yxSupervisorPeriodScopeChanged?.(); if(t==='sup'){ try{ homeLoad(); }catch(_){} }
  try{ if(t==='follow') ping('follow'); else if(t==='act'||t==='supact') ping('activity'); }catch(_){}
  ['v-sup','v-admin','v-prom','v-act','v-star','v-supact','v-follow','v-adminWatch','v-stores','v-spec','v-sups','v-msl','v-allmsl','v-rep','v-log','v-msgs','v-goals','v-teamGoals'].forEach(id=>$(id).classList.toggle('hidden', id!=='v-'+t));
  document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('on',x.dataset.tab===t));
  $('v-sup').classList.toggle('hidden', t!=='sup');
  $('v-admin').classList.toggle('hidden', t!=='admin');
  $('v-prom').classList.toggle('hidden', t!=='prom');
  $('v-follow').classList.toggle('hidden', t!=='follow');
  $('v-act').classList.toggle('hidden', t!=='act');
  $('v-supact').classList.toggle('hidden', t!=='supact');
  window.YAC?.shown(t);
  if(t==='goals'){ ['v-setup','v-entry','visitBar','v-mine'].forEach(id=>$(id).classList.add('hidden')); return; }
  if(t==='teamGoals'){ ['v-setup','v-entry','visitBar','v-mine'].forEach(id=>$(id).classList.add('hidden')); if(!$('tabFollow').hidden)$('tabFollow').classList.add('on'); return; }
  if(t==='supact'){ ['v-setup','v-entry','visitBar','v-mine'].forEach(id=>$(id).classList.add('hidden')); loadSupAct(); return; }
  if(t==='act'||t==='star'){ ['v-setup','v-entry','visitBar','v-mine'].forEach(id=>$(id).classList.add('hidden')); loadAct(); return; }
  if(t==='msgs'){ ['v-setup','v-entry','visitBar','v-mine'].forEach(id=>$(id).classList.add('hidden')); loadMsgs(); return; }
  if(t==='log'){ ['v-setup','v-entry','visitBar','v-mine'].forEach(id=>$(id).classList.add('hidden')); loadLog(true); return; }
  if(t==='rep'){ ['v-setup','v-entry','visitBar','v-mine'].forEach(id=>$(id).classList.add('hidden')); window.scrollTo(0,0); if(window.__openRep) window.__openRep(); return; }
  if(t==='adminWatch'){ ['v-setup','v-entry','visitBar','v-mine'].forEach(id=>$(id).classList.add('hidden')); if(!SUP||SUP.region!=='all'||VA()){showTab('sup');return;} $('tabSup').classList.add('on'); adminWatchLoad();return; }
  if(t==='stores'){ ['v-setup','v-entry','visitBar','v-mine'].forEach(id=>$(id).classList.add('hidden'));if(!yxStoresOpen()){showTab('sup');return;}yxStoresLoad();return;}
  if(t==='follow'){ ['v-setup','v-entry','visitBar','v-mine'].forEach(id=>$(id).classList.add('hidden')); yxLoad(true); return; }
  $('v-spec').classList.toggle('hidden', t!=='spec');
  $('v-sups').classList.toggle('hidden', t!=='sups');
  $('v-msl').classList.toggle('hidden', t!=='msl');
  $('v-allmsl').classList.toggle('hidden', t!=='allmsl');
  if(t==='allmsl'){ ['v-setup','v-entry','visitBar','v-mine'].forEach(id=>$(id).classList.add('hidden')); if(!SUP||SUP.region!=='all') return; AMN=60; renderAm(); return; }
  if(t==='msl'){ ['v-setup','v-entry','visitBar','v-mine'].forEach(id=>$(id).classList.add('hidden')); loadMsl(); skInit(); return; }
  if(t==='sups'){ ['v-setup','v-entry','visitBar','v-mine'].forEach(id=>$(id).classList.add('hidden')); loadSups(); return; }
  if(t==='spec'){ ['v-setup','v-entry','visitBar','v-mine'].forEach(id=>$(id).classList.add('hidden')); spOpen(); return; }
  if(t==='prom'){ ['v-setup','v-entry','visitBar','v-mine'].forEach(id=>$(id).classList.add('hidden')); if(!PR.length) loadProm(); else renderProm(); return; }
  if(t==='admin'){ ['v-setup','v-entry','visitBar','v-mine'].forEach(id=>$(id).classList.add('hidden')); renderSup(); return; }
  if(t==='sup'){ ['v-setup','v-entry','visitBar','v-mine'].forEach(id=>$(id).classList.add('hidden')); if(!$('v-sup').classList.contains('tr-open')) loadWeekly(); if(!SD.length) loadSupDash(); return; }
  const v=visit();
  if(!booted){ ['v-setup','v-entry','visitBar','v-mine'].forEach(id=>$(id).classList.add('hidden')); return; }
  $('v-setup').classList.toggle('hidden', !(t==='entry' && !v));
  $('v-entry').classList.toggle('hidden', !(t==='entry' && v));
  $('visitBar').classList.toggle('hidden', !(t==='entry' && v));
  $('v-mine').classList.toggle('hidden', t!=='mine');
  if(t==='mine') loadMine();
}

/* ===== قوائم مجمّعة (الحسابات / النشاط / الإضافات) ===== */

/* ===== الرسائل ===== */
var MG=null, MGT=null, MGF='', MGMODE='', MGSEL=new Set(), MGDEL=false, MGDS=new Set();
const mgTok=()=>SUP?SUP.code:'';
const mgRole=()=>{ if(!SUP) return 'p'; const _v=(typeof VA==='function')&&VA(); if(_v) return _v.k==='p'?'p':'s'; return SUP.region==='all'?'m':'s'; };
let mgUnreadSeq=0;
async function mgUnread(){ try{ if(document.hidden||!mxOwn())return;const scope=mxScope(),seq=++mgUnreadSeq; const n=await run('msgUnread',mgTok());if(seq!==mgUnreadSeq||scope!==mxScope())return; const b=$('msgN'); window.__msgUnread=Math.max(0,Math.floor(Number(n)||0)); if(b){ b.textContent=n; b.classList.toggle('hidden',!n); } reqBadge(); }catch(_){} }
setInterval(mgUnread,90000); document.addEventListener('visibilitychange',()=>{ if(!document.hidden) mgUnread(); });
let mxReq=0,mxErr=false,mxReadBusy=new Set();
const mxEN=()=>document.documentElement.lang==='en';
const mxT=(ar,en)=>mxEN()?en:ar;
const mxIcon=(k)=>{const paths={inbox:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',unread:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="17" cy="8" r="1.5" fill="currentColor"/>',work:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',done:'<circle cx="12" cy="12" r="8"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',market:'<path d="M3 9h18l-2-5H5L3 9Zm2 0v11h14V9M10 20v-6h4v6"/>',barcode:'<path d="M3 5v14m4-14v14m4-14v14m2-14v14m4-14v14m4-14v14"/>',bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-2 7-2 8h16c0-1-2-1-2-8M10 20h4"/>',info:'<circle cx="12" cy="12" r="8"/><path d="M12 10v5m0-8v.1"/>'};return `<svg class="mx-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[k]||paths.info}</svg>`;};
const mxCov=r=>r?.kind==='sys'&&r?.payload?.yx_cov===1&&['qty','delete','out','withdraw'].includes(r.payload.act);
const mxCovLabel=k=>({qty:mxT('تعديل الكمية','Change quantity'),delete:mxT('حذف السجل','Delete record'),out:mxT('نفاد الصنف','Sold out'),withdraw:mxT('إخراج الصنف','Withdraw item')})[k];
const mxCovQty=q=>Array.isArray(q)&&q.length===3?q.map((n,i)=>`${[mxT('كرتون','Cartons'),mxT('أوتر','Outers'),mxT('حبة','Units')][i]} <bdi>${esc(n)}</bdi>`).join(' · '):mxT('غير متاحة','Unavailable');
function mxCovLocations(data){const keys={cs:mxT('كرتون','Cartons'),ou:mxT('أوتر','Outers'),pc:mxT('حبة','Units')};const places={shelf:mxT('على الرف','Shelf'),store:mxT('في المخزن','Backroom')};return Object.keys(keys).filter(k=>Object.hasOwn(places,data?.[k])).map(k=>keys[k]+': '+places[data[k]]).join(' · ');}
function mxCovBody(r){const p=r.payload,locations=p.act==='qty'?mxCovLocations(p.new_locations):'';return `<strong>${mxCovLabel(p.act)} · <bdi translate="no">${esc(p.item||p.sku)}</bdi></strong><div class="hint"><bdi translate="no">${esc(p.market)}</bdi> · SKU <bdi>${esc(p.sku)}</bdi>${p.lot?' · '+mxT('تشغيلة ','Lot ')+'<bdi>'+esc(p.lot)+'</bdi>':''} · <bdi>${esc(p.expiry)}</bdi></div><div class="hint">${mxT('الكمية قبل الطلب:','Quantity before request:')} ${mxCovQty(p.before)}</div>${p.act==='qty'?`<div class="hint">${mxT('الكمية المطلوبة:','Requested quantity:')} ${mxCovQty(p.after)}</div>`:''}${locations?`<div class="hint">${mxT('موقع الوحدات الجديدة:','Location for newly added packs:')} ${esc(locations)}</div>`:''}${p.decision_note?`<div class="hint">${mxT('سبب الرفض:','Rejection reason:')} <bdi>${esc(p.decision_note)}</bdi></div>`:''}${r.status==='pending'?`<div class="hint">${mxT('المخزون ما يتغيّر قبل الموافقة.','Stock does not change before approval.')}</div>`:r.status==='stale'?`<div class="hint">${mxT('لم يُطبّق الطلب. حدّث الأصناف قبل طلب جديد.','Not applied. Refresh stock before sending a new request.')}</div>`:''}`;}
async function mxCovDecide(r,row,ok,why){
 const scope=mxScope(),id=r.id;if(!row.isConnected||mgRole()!=='s'||!mxCanDecide(r))return;
 const buttons=[...row.querySelectorAll('button')];buttons.forEach(b=>b.disabled=true);
 try{const got=await run('decideCoverageStock',mgTok(),id,ok,why||null);if(scope!==mxScope())return;
 if(!['approved','rejected','stale'].includes(got?.status))throw Error('unconfirmed decision');
 toast(got.status==='stale'?mxT('تغيّر السجل. لم يُطبّق الطلب.','The stock changed. This request was not applied.'):got.status==='approved'?mxT('تمت الموافقة وتطبيق الطلب.','Approved and applied.'):mxT('تم رفض الطلب بدون تغيير المخزون.','Rejected. Stock is unchanged.'));
 await loadMsgs();}
 catch(e){if(scope===mxScope()&&row.isConnected)toast(mxT('ما تأكّد القرار. حدّث الرسائل قبل المحاولة مرة ثانية.','Decision not confirmed. Refresh Messages before trying again.'));}
 finally{if(scope===mxScope()&&row.isConnected)buttons.forEach(b=>b.disabled=false);}
}
function mxCovAction(e,r,row){
 const action=e.target.closest('[data-coverage-decision]');if(!action||!mxCov(r))return false;
 if(mgRole()!=='s'||!mxCanDecide(r))return true;
 const approve=action.dataset.coverageDecision==='approve',choice=row.querySelector('.mx-cov-confirm');if(choice)choice.remove();
 const box=document.createElement('form');box.className='mx-cov-confirm';
 box.innerHTML=`<label>${approve?mxT('تطبيق هذا الطلب على هذا السجل؟','Apply this exact request to this lot?'):mxT('سبب الرفض (يظهر لصاحب الطلب)','Rejection reason (shown to requester)')}${approve?'':'<textarea required maxlength="300" rows="2"></textarea>'}</label><div class="mgAct"><button class="btn" type="submit">${approve?mxT('تأكيد الموافقة','Confirm approval'):mxT('تأكيد الرفض','Confirm rejection')}</button><button class="btn sec" type="button">${mxT('إلغاء','Cancel')}</button></div>`;
 row.append(box);box.querySelector('[type=button]').onclick=()=>box.remove();box.querySelector('textarea')?.focus();
 const key=mxScope();box.onsubmit=ev=>{ev.preventDefault();if(key!==mxScope()||!box.isConnected)return;const why=(box.querySelector('textarea')?.value||'').trim();if(!approve&&!why)return;void mxCovDecide(r,row,approve,why);};return true;
}
const mxIsRequest=r=>r?.kind==='mreq'||r?.kind==='breq'||mxCov(r);
const mxWaiting=r=>mxIsRequest(r)&&r.status==='pending';
const mxMinutes=(r)=>typeof r.at==='string'?lgTime(r.at):'';
function mxToolbar(){const icons={mgSel:['تحديد الرسائل','Select messages','<rect x="4" y="4" width="16" height="16" rx="3"/><path d="m8 12 3 3 5-6"/>'],mgReload:['تحديث الرسائل','Refresh messages','<path d="M20 9a8 8 0 1 0 .2 6M20 4v5h-5"/>']};for(const [id,[ar,en,g]] of Object.entries(icons)){const b=$(id),t=mxT(ar,en);b.title=t;b.setAttribute('aria-label',t);b.classList.add('mx-tool');b.innerHTML='<svg class="mx-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+g+'</svg>';}}
new MutationObserver(()=>{mxToolbar();mxRefreshPermissionNoticeText();}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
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
const mxPermissionNotice=r=>r.kind==='sys'&&r.fr==='m'&&r.payload?.event==='sup_permissions_changed';
function mxKind(r){if(mxPermissionNotice(r))return ['info',mxT('تم تعديل صلاحياتك','Your permissions changed')];if(r.kind==='breq')return ['barcode',mxT('باركود أو صنف جديد','Barcode or new item')];if(mxCov(r))return ['work',mxT('طلب تعديل سوق التغطية','Coverage stock request')];if(r.kind==='mreq')return ['market',(r.payload||{}).cover==='1'?mxT('طلب تغطية سوق','Store coverage request'):mxT('طلب سوق','Store request')];return r.kind==='sys'?['info',mxT('تحديث طلب','Request update')]:['inbox',mxT('رسالة','Message')];}
function mxPermissionText(r){
 if(!mxEN())return r.body;
 const labels={active:'App sign-in',excel:'Excel export',pdf:'PDF export',edit:'Edit items',del:'Delete items',follow:'Follow-up',activity:'Promoter activity',msg:'Messages',req:'Promoter requests'},changes=r.payload?.changes;
 if(!changes||typeof changes!=='object')return r.body;
 return Object.entries(labels).filter(([k])=>Object.prototype.hasOwnProperty.call(changes,k)&&typeof changes[k]==='boolean').map(([k,label])=>label+': '+(changes[k]?'Enabled':'Disabled')).join('\n')||r.body;
}
function mxRefreshPermissionNoticeText(){
 for(const card of document.querySelectorAll('#mgList [data-yx-permission-notice]')){
  const record=(MG||[]).find(r=>String(r.id)===card.dataset.id);
  if(!record||!mxPermissionNotice(record))continue;
  card.querySelector('.mx-head strong').textContent=mxKind(record)[1];
  card.querySelector('.mgB').textContent=mxPermissionText(record);
 }
}
function mxHead(r){const [k,kind]=mxKind(r),name=typeof r.fn==='string'?r.fn:'';return `<div class="lgT mx-head"><span class="mx-type mx-${k}">${mxIcon(k)}</span><div><strong>${kind}</strong>${!mxIsRequest(r)&&name?`<small><bdi>${esc(name)}</bdi></small>`:''}</div><time datetime="${esc(r.at||'')}">${esc(mxMinutes(r))}</time></div>`;}
function mxEmpty(){const k=MGF;return k==='pending'?mxT('ما فيه طلبات بانتظار قرار','No requests awaiting a decision'):k==='unread'?mxT('ما فيه رسائل غير مقروءة','No unread messages'):k==='done'?mxT('ما فيه طلبات محسومة في القائمة','No decided requests in this list'):mxT('ما فيه رسائل','No messages');}
function mxLoadError(){const el=$('mgList');el.innerHTML=`<div class="mx-load" role="status">${mxIcon('info')}<strong>${mxT('ما قدرنا نحدّث الرسائل','Could not refresh messages')}</strong><button type="button" class="btn ghost" data-mx-retry>${mxT('جرّب مرة ثانية','Try again')}</button></div>`;}
function mxLinkFor(path){const u=new URL(location.href),mid=u.searchParams.get('yxMessage');return u.hash==='#msgs'&&/^[1-9][0-9]{0,15}$/.test(mid||'')?u.searchParams.get('yxPermNotice')==='1'?path:path+'?yxMessage='+mid+'#msgs':path;}
const mxPermTap=(function(){
 const bridge=navigator.serviceWorker,kind='yx-supervisor-permission-tap-v1',valid=v=>typeof v==='string'&&/^[1-9][0-9]{0,15}$/.test(v);
 let checking=false,activeId=null,lastSession=null,permissionReady=null;
 function taken(id){if(valid(id))bridge?.controller?.postMessage({kind,ask:'seen',mid:id});if(activeId===id)activeId=null;}
 function available(){return SUP&&mgRole()==='s'&&mxOwn()&&permissionReady?.token===SUP.code&&permissionReady.ok;}
 function apply(id){
  if(!valid(id)||!['/sup','/sup.html'].includes(location.pathname))return false;
  const u=new URL(location.href);if(activeId===id&&u.searchParams.get('yxMessage')===id&&curTab==='msgs')return true;
  activeId=id;lastSession=SUP?.code||null;u.searchParams.set('yxMessage',id);u.searchParams.set('yxPermNotice','1');u.hash='msgs';history.replaceState(history.state,'',u.toString());
  if(available())showTab('msgs');return true;
 }
 function check(){
  const w=bridge?.controller;if(!w||checking||document.visibilityState==='hidden'||!SUP||mgRole()!=='s'||!mxOwn())return;
  checking=true;const m=new MessageChannel(),scope=mxScope(),done=()=>{m.port1.close();checking=false;};const t=setTimeout(done,1000);
  m.port1.onmessage=e=>{clearTimeout(t);done();if(e.data?.kind===kind&&w===bridge.controller&&mxScope()===scope&&valid(e.data.mid))apply(e.data.mid);};
  try{w.postMessage({kind,ask:'pending'},[m.port2]);}catch(_){clearTimeout(t);done();}
 }
 function perms(token,ok){
  if(!SUP||token!==SUP.code||mgRole()!=='s'||!mxOwn())return;
  permissionReady={token,ok};const u=new URL(location.href);if(u.searchParams.get('yxPermNotice')==='1'){
   const id=u.searchParams.get('yxMessage');if(lastSession&&lastSession!==token){taken(id);u.searchParams.delete('yxPermNotice');u.searchParams.delete('yxMessage');u.hash='';history.replaceState(history.state,'',u.toString());return;}
   if(ok){if(curTab!=='msgs'||activeId!==id)apply(id);}else{taken(id);u.searchParams.delete('yxPermNotice');u.searchParams.delete('yxMessage');u.hash='';history.replaceState(history.state,'',u.toString());}
  }else if(ok)check();
 }
 bridge?.addEventListener('message',e=>{const info=e.data;if(e.source!==bridge.controller||info?.kind!==kind||!valid(info.mid)||SUP&&(mgRole()!=='s'||!mxOwn()))return;if(apply(info.mid))e.ports[0]?.postMessage({kind,mid:info.mid,ok:true});});
 bridge?.addEventListener('controllerchange',check);window.addEventListener('pageshow',check);window.addEventListener('focus',check);
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')check();});
 return {perms,available,taken};
})();

async function mxOpenTarget(){if(!mxOwn()||!Array.isArray(MG))return;const u=new URL(location.href),id=u.searchParams.get('yxMessage');if(u.hash!=='#msgs'||!/^[1-9][0-9]{0,15}$/.test(id||''))return;
 const typed=u.searchParams.get('yxPermNotice')==='1';if(typed&&!mxPermTap.available())return;
 const scope=mxScope(),g=mxReq,live=()=>g===mxReq&&scope===mxScope()&&mxOwn();let item=MG.find(x=>String(x.id)===id);
 if(!item){try{item=await run('msgOpen',mgTok(),id);}catch(_){if(live())toast(mxT('تعذّر فتح الرسالة. جرّب تحديث الصندوق.','Could not open this message. Try refreshing the inbox.'));return;}if(!live())return;if(item&&String(item.id)===id&&(!typed||mxPermissionNotice(item)))MG=[item,...MG];else{u.searchParams.delete('yxMessage');if(typed){u.searchParams.delete('yxPermNotice');mxPermTap.taken(id);}history.replaceState(history.state,'',u.toString());toast(mxT('الرسالة غير متاحة لهذا الحساب','This message is unavailable for this account'));return;}}
 if(!live())return;if(typed&&!mxPermissionNotice(item)){u.searchParams.delete('yxMessage');if(typed){u.searchParams.delete('yxPermNotice');mxPermTap.taken(id);}history.replaceState(history.state,'',u.toString());return;}MGF='';renderMsgs();const el=[...$('mgList').querySelectorAll('[data-id]')].find(x=>x.dataset.id===id);if(!el)return;el.classList.add('mx-target');el.tabIndex=-1;el.scrollIntoView({block:'center'});el.focus({preventScroll:true});u.searchParams.delete('yxMessage');if(typed){u.searchParams.delete('yxPermNotice');mxPermTap.taken(id);}history.replaceState(history.state,'',u.toString());}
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
 $('mgNew').classList.toggle('hidden',r==='p');$('mgReq').classList.toggle('hidden',r!=='p');$('mgCompose').classList.add('hidden');$('mgChips').replaceChildren();MG=null;
 $('mgList').innerHTML='<div class="empty">'+mxT('جارِ تحميل الرسائل…','Loading messages…')+'</div>';
 try{const list=await run('msgInbox',mgTok());if(!live())return;if(!Array.isArray(list))throw Error('malformed inbox');MG=list;renderMsgs();mxOpenTarget();mgUnread();}
 catch(_){if(live()){mxErr=true;mxLoadError();}return;}
 try{const targets=await run('msgTargets',mgTok());if(!live())return;if(targets?.role&&targets.role!==r)throw Error('role mismatch');MGT=targets;
 if(r==='p'&&MGT)$('mgRqMk').innerHTML='<option value="">— اختر السوق —</option>'+(MGT.markets||[]).map(m=>`<option>${esc(m)}</option>`).join('');
 if(!$('mgCompose').classList.contains('hidden')){mgPick();mxToPaint();}}
 catch(_){}
}
function renderMsgs(){ try{ mgBar(); }catch(_){}
  if(mxErr){mxLoadError();return;}const L=mgVis(), role=mgRole();
  $('mgChips').innerHTML=mxFilters();
  const stL={approved:['تمت الموافقة','s-ok'],rejected:['مرفوض','s-exp'],pending:['بانتظار القرار','s-60']};
  $('mgList').innerHTML=L.length?L.map(r=>{ const st=mxCov(r)?({approved:[mxT('تمت الموافقة','Approved'),'s-ok'],rejected:[mxT('مرفوض','Rejected'),'s-exp'],stale:[mxT('لم يُطبّق','Not applied'),'s-exp'],pending:[mxT('بانتظار القرار','Awaiting decision'),'s-60']})[r.status]:stL[r.status], isR=mxIsRequest(r), dec=mxCanDecide(r);
    return `<div class="mgRow ${r.read?'':'un'}" data-id="${r.id}"${mxPermissionNotice(r)?' data-yx-permission-notice="1"':''}>${MGDEL?`<input type="checkbox" class="mgCk" ${MGDS.has(r.id)?'checked':''} ${mgLocked(r)?'disabled':''}>`:''}${mxHead(r)}
     <div class="mgB">${mxCov(r)?mxCovBody(r):mxPermissionNotice(r)?esc(mxPermissionText(r)):r.kind==='breq'?esc(r.fn)+' · '+esc((r.payload||{}).name||(r.payload||{}).desc||'')+' · '+esc((r.payload||{}).kind||'')+' <span dir="ltr">'+esc((r.payload||{}).code||'')+'</span>':r.kind==='mreq'?esc(r.fn)+' · '+esc((r.payload||{}).market||'')+((r.payload||{}).cover==='1'?' <span class="badge s-60" style="padding:0 8px">تغطية</span>':' <span class="badge s-ok" style="padding:0 8px">سوقي</span>'):esc(r.body)}</div>
     ${st&&isR?`<span class="badge ${st[1]}" style="padding:0 8px">${st[0]}</span>`:''}
     ${mxCov(r)?dec&&role==='s'?`<div class="mgAct"><button class="btn" type="button" data-coverage-decision="approve">${mxT('موافقة','Approve')}</button><button class="btn sec" type="button" data-coverage-decision="reject">${mxT('رفض','Reject')}</button></div>`:'':dec?(r.kind==='mreq'&&r.payload?.market_id&&!r.payload?.newmarket?'<label class="hint" style="display:block;margin-top:8px">نوع السوق عند الموافقة<select class="cvDecision" style="width:100%;margin-top:4px"><option value="">اختر: تغطية أو أساسي</option><option value="cover">تغطية</option><option value="own">أساسي</option></select></label><label class="cvReasonChoice hidden" style="display:block;margin-top:6px">سبب التغطية<input class="cvDecisionReason" maxlength="160" placeholder="مثال: تغطية إجازة"></label>':'')+'<div class="mgAct"><button class="btn mgOk">&#10003; موافقة</button><button class="btn sec mgNo">&#10007; رفض</button></div>':''}
     ${r.can_reply?'<div class="mgRp hidden"><textarea maxlength="500" rows="2" placeholder="اكتب ردك"></textarea><button class="btn mgSend">إرسال الرد</button></div>':''}</div>`; }).join(''):'<div class="empty">'+mxEmpty()+'</div>';
}
{const c=$('mgChips'); if(c) c.addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return; if(b.dataset.k==='__all'){ mgReadAll(); return; } MGF=b.dataset.k; renderMsgs(); });}
async function mgReadAll(){if(!mxOwn())return;const scope=mxScope(),g=mxReq,ids=mgVis().filter(r=>!r.read).map(r=>r.id);if(!ids.length)return;try{await run('msgRead',mgTok(),ids);}catch(_){if(scope===mxScope())toast(mxT('ما تأكّد تحديث حالة القراءة','Read status could not be saved'));return;}if(scope!==mxScope()||g!==mxReq)return;for(const r of MG||[])if(ids.includes(r.id))r.read=true;renderMsgs();mgUnread();}

{const l=$('mgList'); if(l) l.addEventListener('click',async e=>{
  const row=e.target.closest('.mgRow'); if(!row) return; const id=+row.dataset.id, r=(MG||[]).find(x=>x.id===id); if(!r) return;
  if(mxCovAction(e,r,row))return;
  const ok=e.target.closest('.mgOk'), no=e.target.closest('.mgNo');
  if(ok&&r.kind==='mreq'&&r.payload?.market_id&&!r.payload?.newmarket){const kind=row.querySelector('.cvDecision')?.value;if(!kind){toast('اختر نوع السوق قبل الموافقة');return;}const reason=(row.querySelector('.cvDecisionReason')?.value||'').trim();if(kind==='cover'&&!reason){toast('اكتب سبب التغطية قبل الموافقة');return;}row.querySelectorAll('button').forEach(x=>x.disabled=true);try{await run('decideCoverageMarket',mgTok(),id,kind,reason);toast(kind==='cover'?'تمت الموافقة كسوق تغطية':'تمت الموافقة كسوق أساسي');await loadMsgs();if(typeof PR!=='undefined')PR=[];}catch(err){toast(errMsg(err));row.querySelectorAll('button').forEach(x=>x.disabled=false);}return;}
  if(no && !row.querySelector('.rqrs') ){ const why=r.kind==='breq'?['الباركود غير صحيح','الصنف موجود مسبقاً','الاسم غير واضح','بيانات ناقصة']:['السوق مرتبط مسبقاً','البيانات غير مكتملة','السوق غير مناسب']; const p=document.createElement('div'); p.className='rqrs'; p.style.cssText='margin-top:10px;padding:8px;border:1px solid var(--bd2);border-radius:10px';
    p.innerHTML=`<label class="hint">سبب الرفض (مطلوب، يظهر لصاحب الطلب)</label><textarea class="rqwhy" maxlength="300" rows="2" placeholder="اكتب السبب…" style="width:100%"></textarea><div class="chips">${why.map(w=>`<button type="button" class="chip" data-w="${esc(w)}">${esc(w)}</button>`).join('')}</div><div style="display:flex;gap:8px;margin-top:8px"><button type="button" class="del rqrok" style="flex:1;padding:8px 14px">تأكيد الرفض</button><button type="button" class="btn ghost rqrx" style="padding:8px 14px">إلغاء</button></div>`;
    row.appendChild(p); const ta=p.querySelector('.rqwhy'); ta.focus();
    p.querySelectorAll('[data-w]').forEach(c=>c.addEventListener('click',()=>{ ta.value=c.dataset.w; }));
    p.querySelector('.rqrx').addEventListener('click',()=>p.remove());
    p.querySelector('.rqrok').addEventListener('click',async ev=>{ const w=ta.value.trim(); if(!w){ toast('اكتب سبب الرفض'); return; } const bt=ev.currentTarget; bt.disabled=true; bt.textContent='…';
      try{ const r=await run('msgReject',mgTok(),id,w);if(r?.status!=='rejected'||r.reason_saved!==true)throw Error('ما تأكّد حفظ الرفض والسبب'); }catch(err){ toast(errMsg(err)); bt.disabled=false; bt.textContent='تأكيد الرفض'; return; }
      toast('تم الرفض وحُفظ السبب في صندوق صاحب الطلب'); await loadMsgs(); if(typeof PR!=='undefined') PR=[]; });
    return; }
  if(no) return;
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
{const b=$('mgRqGo'); if(b) b.addEventListener('click',async()=>{ const v=$('mgRqMk').value; if(!v) return toast('اختر السوق'); b.disabled=true; try{ await run('msgReqMarket',mgTok(),v); toast('✓ أُرسل الطلب لمشرفك'); $('mgRqMk').value=''; loadMsgs(); }catch(e){ toast(errMsg(e)); } b.disabled=false; });}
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
  if(!SUP||SUP.region!=='all'||VA()) return; LGK=''; lgChips();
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
const HUBS={acc:[['prom','👤 القائمة'],['act','📊 النشاط']],req:[['msgs','💬 الرسائل']],people:[['prom','<span class="prOldGlyph" aria-hidden="true">👤 </span>القائمة'],['act','<span class="prOldGlyph" aria-hidden="true">📊 </span>النشاط']],adminAccounts:[['adminProm','المروجين',1],['adminSups','المشرفين',1]],add:[['spec','⭐ طلب خاص'],['admin','➕ إضافة سوق'],['msl','🆕 MSL (New)'],['allmsl','📋 All MSL',1],['logs','🕘 السجلات',1]]};
const subOk=x=>{ if(!SUP) return true; const adm=SUP.region==='all'; if(x[0]==='act') return adm||PERMS.activity!==false; if(x[0]==='msgs') return adm||PERMS.msg!==false; if(x[0]==='spec') return adm||PERMS.req!==false; return true; };
const HUBSUB={acc:'prom',req:'msgs',people:'prom',adminAccounts:'adminProm',add:'spec'};
const logKeys=[['log','سجل الحسابات'],['log2','سجل الإضافات']];
const accountKeys={adminProm:[['prom','القائمة'],['act','النشاط']],adminSups:[['sups','القائمة'],['supact','النشاط']]};
let selectedLog='log',selectedProm='prom',selectedSups='sups';
const ownAdminTab=()=>!!(SUP&&SUP.region==='all'&&!VA());
function hubOf(t){
  if(['prom','act'].includes(t))return ownAdminTab()?'adminAccounts':(SUP?.region==='all'?'acc':'people');
  return Object.keys(HUBS).find(h=>HUBS[h].some(x=>x[0]===t));
}
function showTab(t){
  const adm=ownAdminTab(), ln=$('logNav');
  ln.classList.add('hidden'); ln.replaceChildren();
  if(t!=='stores'){++yxStoresEpoch; yxStores=[]; $('yxStoresList').replaceChildren();}
  if(!adm&&['adminAccounts','adminSups','sups','supact','logs','log','log2'].includes(t))t='sup';
  if(t==='log'||t==='log2'){selectedLog=t;t='logs';}
  if(adm&&['prom','act'].includes(t)){selectedProm=t;t='adminProm';}
  if(adm&&['sups','supact'].includes(t)){selectedSups=t;t='adminSups';}
  let hub=HUBS[t]?t:(SUP&&hubOf(t)); if(hub&&!HUBS[t]) HUBSUB[hub]=t;
  const sn=$('subNav');
  if(!hub){ sn.classList.add('hidden'); return showView(t); }
  const opts=hub==='add'&&VA()?.k==='s'?[['prom','👤 المروجين'],['act','📊 النشاط'],...HUBS[hub]]:HUBS[hub];
  const addLabels={spec:'طلب خاص',admin:'إضافة سوق',msl:'MSL (New)',allmsl:'All MSL',logs:'السجلات'};
  const subs=opts.filter(x=>(!x[2]||adm)&&subOk(x)&&!(VA()?.k==='p'&&x[0]==='spec')).map(x=>adm&&hub==='add'?[x[0],addLabels[x[0]]]:x);
  if(!subs.length){sn.classList.add('hidden');return showView('sup');}
  if(!subs.some(x=>x[0]===HUBSUB[hub])) HUBSUB[hub]=subs[0][0];
  const sub=HUBSUB[hub];
  const tabMarkup=([k,l])=>`<button data-s="${k}" class="${k===sub?'on':''}">${VA()?.k==='s'&&hub==='acc'?l.slice(l.indexOf(' ')+1):l}${k==='msgs'&&(window.__msgUnread|0)>0?' <b class="sdot">'+window.__msgUnread+'</b>':''}${k==='spec'&&(window.__spPend|0)>0?' <b class="sdot">'+window.__spPend+'</b>':''}</button>`;

  const extra=hub==='add'?subs.filter(x=>['msl','allmsl','logs'].includes(x[0])):[];
  if(extra.length){const stay=subs.filter(x=>!extra.includes(x)),activeExtra=extra.find(x=>x[0]===sub), label=LANG==='en'?'More':'المزيد';sn.innerHTML=stay.map(tabMarkup).join('')+`<details class="yxAddMore"><summary${activeExtra?' class="on"':''}>${label}${activeExtra?' · '+activeExtra[1]:''}</summary><div>${extra.map(tabMarkup).join('')}</div></details>`;}
  else sn.innerHTML=subs.length>1?subs.map(tabMarkup).join(''):'';
  sn.classList.toggle('hidden',subs.length<2);
  sn.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{ HUBSUB[hub]=b.dataset.s; showTab(hub); }));
  if(sub==='logs'||accountKeys[sub]){
    const isLog=sub==='logs', isSup=sub==='adminSups', rows=isLog?logKeys:accountKeys[sub], selected=isLog?selectedLog:isSup?selectedSups:selectedProm;
    ln.setAttribute('aria-label',isLog?'السجلات':isSup?'المشرفين':'المروجين');
    ln.innerHTML=rows.map(([k,l])=>`<button type="button" ${isLog?'data-log':'data-prom'}="${k}" class="${k===selected?'on':''}">${l}</button>`).join('');
    ln.classList.remove('hidden');
    ln.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{if(isLog)selectedLog=b.dataset.log;else if(isSup)selectedSups=b.dataset.prom;else selectedProm=b.dataset.prom;showTab(hub);}));
  }
  window.__lgHub=sub==='logs'?selectedLog:'';
  showView(sub==='logs'?'log':sub==='adminProm'?selectedProm:sub==='adminSups'?selectedSups:sub);
  document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('on',x.dataset.tab===hub));
}
document.querySelectorAll('.tab').forEach(b=>b.addEventListener('click',()=>showTab(b.dataset.tab)));
document.querySelectorAll('.bkBtn').forEach(b=>b.addEventListener('click',()=>{ showTab('sup'); window.scrollTo(0,0); }));
{const sb=document.getElementById('sdStar'); if(sb) sb.addEventListener('click',()=>showTab('star'));}
{const fb=document.getElementById('sdFollow'); if(fb) fb.addEventListener('click',()=>{if(SUP?.region==='all'&&!VA()&&window.YAC)window.YAC.openHome();else showTab(SUP?.region==='all'&&!VA()?'adminWatch':'follow');});}
{const rb=document.getElementById('sdReports'); if(rb) rb.addEventListener('click',()=>showTab('rep'));}

// ---------- visit setup ----------
const visit = () => LS.get('visit', null);
let booted=false;
let pickedMarket=null;
$('emp').value = LS.get('emp','');
$('emp').addEventListener('input',()=>{ $('loginErr').textContent=''; });
$('empCode').addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); $('loginBtn').click(); }});
$('emp').addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); $('empCode').focus(); }});
const regionCities = () => [...new Set(MARKETS.map(m=>m.c).filter(Boolean))].sort();
function renderLogin(){
  let L=LS.get('empOk',null);
  if(L && !L.emp) L=null;
  $('loginCard').classList.toggle('hidden',!!L); $('tabMsgs').classList.toggle('hidden',!L);
  $('marketCard').classList.toggle('hidden',!L);
  if(!L) return;
  const cs=regionCities();
  if(L.city && !cs.includes(L.city)) L.city='';
  yxmiText($('whoName'),'user','أهلاً '+L.name);
  $('whoCity').textContent=(L.city? 'المدينة: '+L.city : (cs.length>1?'كل مدن المنطقة':(cs[0]||'')))+(L.sup?' · المشرف: '+L.sup:'')+' · رقم '+L.emp;
  renderMarkets();
}
$('loginBtn').addEventListener('click',async()=>{
  const err=$('loginErr'); err.textContent='';
  const emp=$('emp').value.replace(/\s/g,''), code=$('empCode').value.replace(/\s/g,'');
  if(!emp) return err.textContent='اكتب رقمك الشخصي.';
  if(!code) return err.textContent='اكتب رمزك السري.';
  const b=$('loginBtn'); b.disabled=true; b.textContent='جارِ التحقق…';
  try{
    const r=await run('checkEmp', emp, code, PIN);
    if(!r || !r.ok){ err.textContent = r&&r.reason==='blocked' ? '⛔ حسابك موقوف — كلّم مشرفك.' : r&&r.reason==='locked' ? '⛔ تم قفل الدخول 15 دقيقة بعد محاولات خاطئة كثيرة.' : '❌ الرقم الشخصي أو الرمز السري غلط — تأكد منهم أو كلّم مشرفك.'; return; }
    LS.set('empOk',{emp, code:'*', name:r.name, city:r.city||'', sup:r.sup||'', mk:Array.isArray(r.mk)?r.mk:undefined}); LS.set('mkReqs',[]);
  }catch(e){ err.textContent = isPinErr(e)?'الرقم السري غير صحيح':'تحتاج اتصال بالإنترنت لتسجيل الدخول.'; return; }
  finally{ b.disabled=false; b.textContent='دخول'; }
  $('empCode').value=''; try{ await window.__reboot(); }catch(e){}
  if(LS.get('emp','')!==emp){ LS.set('emp',emp); mine=[]; }
  loadMine(); renderLogin(); refreshMyMk();
});
$('logoutBtn').addEventListener('click',async()=>{ await bellSignOut(); window.BR.logout(); LS.set('mkReqs',[]); SUP=null; renderSup(); LS.set('empOk',null); LS.set('visit',null); pickedMarket=null; $('emp').value=''; mine=[]; renderMine(); renderLogin(); $('emp').focus(); });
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
function renderMarkets(){
  const box=$('mkList');
  const q=norm($('mkSearch').value);
  if(!MARKETS.length){
    // free mode: previous markets as quick picks
    const prev=LS.get('markets',[]).filter(m=>!q||norm(m).includes(q)).slice(0,15);
    box.innerHTML = prev.map((m,i)=>`<div class="mk ${pickedMarket&&pickedMarket.m===m?'on':''}" data-i="${i}">${esc(m)} <small>· سابق</small></div>`).join('') ||
      `<div class="mk" style="cursor:default;color:var(--muted)">اكتب اسم السوق في الخانة أعلاه</div>`;
    box.querySelectorAll('.mk[data-i]').forEach(el=>el.addEventListener('click',()=>{ pickedMarket={m:prev[+el.dataset.i]}; $('mkSearch').value=pickedMarket.m; renderMarkets(); }));
    return;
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
  renderMkReq();
}
$('mkSearch').addEventListener('input',()=>{ if(!MARKETS.length) pickedMarket=null; renderMarkets(); });
$('supervisor').addEventListener('change',()=>{ pickedMarket=null; renderMarkets(); });
// ---------- markets lock (first market sticks; add/change by supervisor approval) ----------
const myMk = () => { const L=LS.get('empOk',null); return L&&Array.isArray(L.mk)?L.mk:null; };
const mkLocked = () => { const mk=myMk(); return !!(MARKETS.length && mk && mk.length); };
const mySp = () => { const L=LS.get('empOk',null); return L&&Array.isArray(L.sp)?L.sp:[]; };
function spMarketObjs(){ return mySp().map(x=>{ const m=MARKETS.find(y=>y.m===x.m); return Object.assign({}, m||{m:x.m,c:x.c||'',s:x.s||'',ch:'',cu:''}, {sp:x}); }); }
let mkReqPick=null, mkPollT=null;
function setMyMk(mk, reqs, sp){
  const L=LS.get('empOk',null); if(!L) return;
  const before=Array.isArray(L.mk)?L.mk:[]; L.mk=Array.isArray(mk)?mk:[]; LS.set('empOk',L);
  if(reqs) LS.set('mkReqs',reqs);
  if(sp){ const bs=(L.sp||[]).map(x=>x.m); L.sp=sp; LS.set('empOk',L); const nw=sp.filter(x=>!bs.includes(x.m)).map(x=>x.m); if(nw.length) toast('🧾 طلب خاص: صار عندك '+nw.length+' سوق للجرد'); }
  const added=L.mk.filter(m=>!before.includes(m));
  if(before.length && added.length) toast('✓ وافق المشرف — السوق صار عندك: '+added.join('، '));
}
async function refreshMyMk(){
  const L=LS.get('empOk',null); if(!L||!L.code||!navigator.onLine||window.SUPMODE) return;
  try{ const r=await run('myMarkets',PIN,L.emp,L.code); setMyMk(r.mk,r.reqs,r.sp||[]); renderMarkets(); }catch(e){}
  startMkPoll();
}
function startMkPoll(){
  clearInterval(mkPollT); mkPollT=null;
  if(LS.get('mkReqs',[]).length) mkPollT=setInterval(()=>{ if(!document.hidden) refreshMyMk(); },45000);
}
document.addEventListener('visibilitychange',()=>{ if(!document.hidden && booted) refreshMyMk(); });
function renderMkReq(){
  const L=LS.get('empOk',null), lk=mkLocked();
  $('mkReqWrap').classList.toggle('hidden', !lk);
  yxmiText($('mkHint'),'market',(!MARKETS.length||!L)? '' : lk? 'أسواقك المثبتة ('+L.mk.length+') — لإضافة سوق أو تغييره اطلب من مشرفك تحت.' : 'أول سوق تبدأ فيه الزيارة يتثبت لك، وبعدها الإضافة أو التغيير يكون بموافقة المشرف.');
  const reqs=LS.get('mkReqs',[]);
  $('mkPending').innerHTML=reqs.map(r=>`<div class="hint" style="color:var(--orange);font-weight:700">⏳ بانتظار موافقة المشرف: ${r.type==='change'?esc(r.old)+' ← ':''}${esc(r.market)}</div>`).join('');
  if(!lk) return;
  const t=$('mkReqType').value; $('mkReqOld').classList.toggle('hidden', t!=='change');
  const cur=$('mkReqOld').value;
  $('mkReqOld').innerHTML='<option value="">السوق اللي تبغى تغيّره</option>'+L.mk.map(m=>`<option ${m===cur?'selected':''}>${esc(m)}</option>`).join('');
  const q=norm($('mkReqSearch').value), LSUP=String(L.sup||'').trim().toLowerCase(), pend=reqs.map(r=>r.market);
  const list=MARKETS.filter(m=>!L.mk.includes(m.m)&&!pend.includes(m.m)&&(!LSUP||String(m.s).trim().toLowerCase()===LSUP)&&(!q||norm([m.m,m.c,m.cu,m.ch].join(' ')).includes(q))).slice(0,40);
  if(mkReqPick && !list.some(m=>m.m===mkReqPick.m)) mkReqPick=null;
  $('mkReqList').innerHTML=list.map((m,i)=>`<div class="mk ${mkReqPick&&mkReqPick.m===m.m?'on':''}" data-i="${i}"><b>${esc(m.m)}</b><br><small>${[m.c,m.ch].filter(Boolean).map(esc).join(' · ')}</small></div>`).join('')
    || '<div class="mk" style="cursor:default;color:var(--muted)">لا يوجد سوق مطابق</div>';
  $('mkReqList').querySelectorAll('.mk[data-i]').forEach(el=>el.addEventListener('click',()=>{ mkReqPick=list[+el.dataset.i]; $('mkReqMsg').textContent=''; renderMkReq(); }));
}
$('mkReqToggle').addEventListener('click',()=>{ $('mkReqBox').classList.toggle('hidden'); renderMkReq(); });
['mkReqType','mkReqOld','mkReqSearch'].forEach(id=>$(id).addEventListener('input',renderMkReq));
$('mkReqSend').addEventListener('click',async()=>{
  const L=LS.get('empOk',null), msg=$('mkReqMsg'); if(!L) return; msg.className='hint err';
  const t=$('mkReqType').value, old=$('mkReqOld').value;
  if(t==='change'&&!old) return msg.textContent='اختر السوق اللي تبغى تغيّره';
  if(!mkReqPick) return msg.textContent='اختر السوق المطلوب من القائمة';
  if(!navigator.onLine) return msg.textContent='تحتاج اتصال بالإنترنت لإرسال الطلب';
  const b=$('mkReqSend'); b.disabled=true;
  try{ await run('requestMarket',PIN,L.emp,L.code,t,mkReqPick.m,old); mkReqPick=null; $('mkReqSearch').value=''; await refreshMyMk(); $('mkReqBox').classList.add('hidden'); msg.className='hint ok'; msg.textContent='✓ أُرسل الطلب للمشرف — يظهر السوق عندك أول ما يوافق'; }
  catch(e){ msg.textContent=errMsg(e); }
  finally{ b.disabled=false; }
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
$('prAddToggle').addEventListener('click',()=>{ const b=$('prAddBox'), on=b.style.display==='none'; b.style.display=on?'flex':'none'; $('prAddToggle').textContent=on?'▲ إخفاء':'إضافة مروج جديد'; });
$('pAdd').addEventListener('click',async()=>{
  const p={emp:$('pNum').value.replace(/\s/g,''), name:$('pName').value.trim(), city:$('pCity').value, sup:$('pSup').value};
  if(!p.sup){ $('pMsg').className='hint err'; $('pMsg').textContent='اختر مشرف المروج'; return; }
  if(!p.emp||!p.name){ $('pMsg').className='hint err'; $('pMsg').textContent='اكتب الرقم الشخصي والاسم'; return; }
  $('pAdd').disabled=true;
  try{ const r=await run('addPromoter',p,PIN,SUP.code); PR=[]; try{ loadProm(); }catch(_){} $('pMsg').className='hint ok'; $('pMsg').innerHTML='✓ تمت إضافة '+esc(p.name)+' — <b style="font-size:18px">الرمز السري: '+esc(r.code)+'</b> (أعطه للمروج)'; $('pNum').value=''; $('pName').value=''; }
  catch(e){ $('pMsg').className='hint err'; $('pMsg').textContent='تعذّرت الإضافة: '+String(e&&e.message||e).replace(/^Error:\s*/,'').slice(0,80); }
  finally{ $('pAdd').disabled=false; }
});
$('supOut').addEventListener('click',()=>supLogout(true));
$('nmAdd').addEventListener('click',async()=>{
  const m={m:$('nmName').value.trim(), c:$('nmCity').value, ch:$('nmCh').value, s:$('nmSup').value, cu:''};
  if(!m.m){ $('nmName').focus(); return; }
  if(MARKETS.some(x=>norm(x.m)===norm(m.m))){ $('nmMsg').className='hint err'; $('nmMsg').textContent='هذا السوق موجود مسبقاً'; return; }
  $('nmAdd').disabled=true;
  try{ const ar=await run('addMarket',m,PIN,SUP.code);
    if(ar&&ar.pending){ $('nmName').value=''; $('nmMsg').className='hint ok'; $('nmMsg').textContent='✓ أُرسل الطلب للمسؤول للاعتماد: '+m.m; return; }
    MARKETS.push(m); $('nmName').value=''; buildSetup(); $('supervisor').value=m.s; $('mkSearch').value=m.m; renderMarkets(); renderSup(); $('nmMsg').className='hint ok'; $('nmMsg').textContent='✓ تمت إضافة السوق: '+m.m; }
  catch(e){ $('nmMsg').className='hint err'; $('nmMsg').textContent='تعذّرت الإضافة: '+String(e&&e.message||e).slice(0,80); }
  finally{ $('nmAdd').disabled=false; }
});

$('startVisit').addEventListener('click',async()=>{
  const err=$('setupErr'); err.textContent='';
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
  if(LS.get('emp','')!==emp){ LS.set('emp',emp); mine=[]; loadMine(); }
  LS.set('promoter',promoter); LS.set('supervisor',v.supervisor); LS.set('visit',v);
  renderVisitBar(); showTab(location.hash==='#msgs'&&LS.get('empOk',null)?'msgs':'entry'); loadChecklist(); mgUnread(); setTimeout(()=>$('code').focus(),50);
});
$('finishVisit').addEventListener('click',async()=>{
  const b=$('finishVisit'); const v=visit(); if(!v) return;
  if(!b.classList.contains('arm')){ b.classList.add('arm'); b.textContent='تأكيد الإنهاء؟'; setTimeout(()=>{ b.classList.remove('arm'); b.textContent='إنهاء الزيارة'; },3500); return; }
  b.disabled=true; b.textContent='جارِ الإرسال…';
  try{
    await flushQueue();
    if(queue().length){ toast('فيه إدخالات ما انرسلت — تأكد من النت ثم أعد المحاولة'); return; }
    if(!v.yxFinishKey){const a=crypto.getRandomValues(new Uint8Array(16));a[6]=(a[6]&15)|64;a[8]=(a[8]&63)|128;const h=Array.from(a,x=>x.toString(16).padStart(2,'0')).join('');v.yxFinishKey=[h.slice(0,8),h.slice(8,12),h.slice(12,16),h.slice(16,20),h.slice(20)].join('-');LS.set('visit',v);}
    const r=await run('finishVisit',{finishKey:v.yxFinishKey,market:v.market, city:v.city||'', supervisor:v.supervisor||'', promoter:v.promoter, device:DEVICE, emp:v.emp||LS.get('emp',''), code:EC()}, PIN);
    toast(r.sent? 'تم إرسال تقرير السوق للمشرف ✓' : 'تم إنهاء الزيارة ✓');
    LS.set('visit',null); pickedMarket=null; $('mkSearch').value=''; buildSetup(); renderLogin(); showTab('entry'); window.scrollTo({top:0});
  }catch(e){ toast(isPinErr(e)?'الرقم السري غير صحيح':'تعذّر الإرسال — تأكد من النت وحاول مرة ثانية'); }
  finally{ b.disabled=false; b.classList.remove('arm'); b.textContent='إنهاء الزيارة'; }
});
$('changeVisit').addEventListener('click',()=>{ chkFor=''; CHK=[]; LS.set('visit',null); pickedMarket=null; $('mkSearch').value=''; buildSetup(); renderLogin(); showTab('entry'); });
function renderVisitBar(){
  const v=visit(); if(!v) return;
  $('vbMarket').textContent='📍 '+v.market;
  $('vbSub').textContent=[v.city, v.supervisor?'المشرف: '+v.supervisor:'', 'المروج: '+v.promoter].filter(Boolean).join(' · ');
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
function showItem(it, via){
  current=it;
  $('results').innerHTML='';
  const hasBatch = !!BATCH[it.sku];
  $('itemBox').classList.remove('hidden');
  const dup = visitEntries().filter(e=>e.sku===it.sku);
  $('itemBox').innerHTML = `
    <div class="desc">${itn(it.desc,it.sku)}</div>
    <div class="chips">
      <span class="chip"><b>الفئة:</b> ${esc(it.cat)}</span>
      <span class="chip"><b>SKU:</b> ${esc(it.sku)}</span>
      ${it.cs?`<span class="chip"><b>كرتون:</b> ${esc(it.cs)}</span>`:''}
      ${it.ou?`<span class="chip"><b>أوتر:</b> ${esc(it.ou)}</span>`:''}
      ${it.pc?`<span class="chip"><b>حبة:</b> ${esc(it.pc)}</span>`:''}
    </div>
    ${via?`<div class="hint ok">✓ تم التعرف عليه من ${esc(via)}</div>`:''}
    ${dup.length?`<div class="hint" style="color:var(--orange)">⚠️ هذا الصنف مسجّل ${dup.length} مرة في هذه الزيارة (تواريخ: ${dup.map(e=>esc(e.expiry)).join('، ')}). سجّله مرة ثانية فقط إذا كان بتاريخ مختلف.</div>`:''}
    <div class="hint">${hasBatch?'أرقام التشغيلة متوفرة — اكتب رقم التشغيلة ويتعبّى التاريخ':'أدخل تاريخ الانتهاء من العبوة'}</div>`;
  $('codeHint').textContent=''; $('ocrHint').textContent='';
  qtyUnits(it);
  checkBatch();
  setTimeout(()=>$('detCard').scrollIntoView({behavior:'smooth',block:'start'}),60);
}
function viaName(it, c){ return c===it.sku?'كود SKU':c===it.cs?'باركود الكرتون':c===it.ou?'باركود الأوتر':c===it.pc?'باركود الحبة':''; }
function lookupDigits(digits){
  const tries=[digits, digits.replace(/^0+/,''), digits.length===12?'0'+digits:null].filter(Boolean);
  for(const t of tries){ const h=CODE.get(t); if(h&&h.length) return {hits:h, code:t}; }
  return {hits:[], code:digits};
}
async function find(){
  await ready;
  const q=$('code').value.trim();
  current=null; $('itemBox').classList.add('hidden'); $('results').innerHTML='';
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
      await find();
      if(current && !g.batch && !g.expiry) offerSame(f);
      if(current){
        if(g.batch){ $('batch').value=g.batch; batchSrc='GS1'; }
        if(g.expiry){ $('expiry').value=g.expiry; }
        if(g.batch||g.expiry){ if((BATCH[current.sku]||{})[g.batch]) checkBatch(); else updateExpHint('✓ تم قراءة التشغيلة والتاريخ من رمز GS1'); }
      }
      return;
    }
    $('code').value=code.replace(/\D/g,'')||code;
    await find();
    if(current) offerSame(f);
  }catch(err){ $('codeHint').className='hint err'; $('codeHint').textContent='تعذّر قراءة الصورة، حاول مرة أخرى أو اكتب الرقم.'; }
  finally{ txt.textContent=old; }
}
$('scanFile').addEventListener('change',onScanPick);
$('scanGal').addEventListener('change',onScanPick);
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
  const known=BATCH[current.sku]||{}; const keys=Object.keys(known);
  const txt=$('ocrTxt'), old=txt.textContent; txt.innerHTML='<span class="busy"></span> جارِ قراءة الطباعة…';
  try{
    const b64=await toJpegB64(f);
    const r=await run('readBatch', b64, 'image/jpeg', current.desc, keys, PIN) || {};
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
    hint.className='hint err';
    hint.textContent = isPinErr(err) ? 'الرقم السري غير صحيح — أعد فتح الرابط.' : 'تعذّرت القراءة (تأكد من الإنترنت)، حاول مرة أخرى أو اكتبها يدوياً.';
  }finally{ txt.textContent=old; }
}
$('ocrFile').addEventListener('change',onOcrPick);
$('ocrGal').addEventListener('change',onOcrPick);
$('ocrSame').addEventListener('click',()=>readBatch(lastScanFile));

// ---------- batch & expiry ----------
function checkBatch(){
  const b=$('batch').value.trim();
  if(!current || !b){ updateExpHint(); return; }
  const d = (BATCH[current.sku]||{})[b];
  if(d){ $('expiry').value=d; if(!batchSrc||batchSrc==='يدوي') batchSrc='قائمة'; updateExpHint('✓ تم تعبئة تاريخ الانتهاء من رقم التشغيلة'); }
  else updateExpHint('رقم التشغيلة غير موجود في القائمة — أدخل التاريخ من العبوة');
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
function setBanner(html){ const b=$('modeBanner'); b.innerHTML=html; b.classList.toggle('hidden',!html); }
const visitEntries = () => { const v=visit(); return v? mine.filter(e=>e.market===v.market && isToday(e.createdAt)) : []; };
const queue = () => LS.get('queue',[]);
function renderQueue(){ const q=queue(); const b=$('queueBanner'); b.classList.toggle('hidden',!q.length);
  b.innerHTML = q.length? `⏳ ${q.length} إدخال محفوظ على الجهاز بانتظار الإرسال (ضعف الإنترنت) — يُرسل تلقائياً. <button class="btn ghost" id="flushBtn">أرسل الآن</button>`:'';
  if(q.some(e=>e._yxqReview))b.insertAdjacentHTML('beforeend','<div role="status">فيه إدخال بانتظار سبب زيادة. اضغط «أرسل الآن» للمراجعة.</div>');
  const fb=$('flushBtn'); if(fb) fb.onclick=()=>flushQueue(true); }
let flushing=false;
async function flushQueue(manual){
  if(flushing) return; const q=queue(); if(!q.length) return; flushing=true;
  try{
    while(queue().length){
      const e=queue()[0];
      if(e._yxqReview&&manual!==true)break;
      let r;try{r=await yxqCall(proof=>run('saveEntry',e,PIN,proof),e.desc,e.market,manual===true);}
      catch(err){if(yxqFailure(err)){LS.set('queue',queue().map(x=>x._tmp===e._tmp?{...x,_yxqReview:true}:x));if(manual===true)toast('الكمية ما أرسلت. راجع سبب الزيادة من الإرسال اليدوي.');break;}throw err;}
      if(!r?.id)throw Error('Save not confirmed');
      const rest=queue().slice(1); LS.set('queue',rest);
      const loc=mine.find(x=>x._tmp===e._tmp); if(loc){ loc.id=r.id; delete loc._pending; }
    }
  }catch(err){ if(isPinErr(err)) setBanner('الرقم السري تغيّر — أعد إدخاله.'); }
  finally{ flushing=false; renderQueue(); renderMine(); renderVisitList(); }
}
window.addEventListener('online',flushQueue);
setInterval(flushQueue,30000);

async function loadMine(){
  try{
    const list=await run('getMyEntries', DEVICE, PIN, LS.get('emp',''), EC());
    const pend=mine.filter(e=>e._pending);
    mine=pend.concat(list||[]);
    renderMine(); renderVisitList(); showDayAlert();
  }catch(e){}
}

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

async function saveEntry(){
  const err=$('formErr'); err.textContent='';
  const v=visit(); if(!v){ showTab('entry'); return; }
  const exp=$('expiry').value;
  const n = id => Math.max(0, parseInt($(id).value||'0',10)||0);
  const cs=n('qCs'), ou=n('qOu'), pc=n('qPc');
  if(!current) return err.textContent='امسح الصنف أو ابحث عنه أولاً.';
  if(!exp) return err.textContent=$('expErr').textContent||'أدخل تاريخ الانتهاء (اليوم / الشهر / السنة).';
  if(cs+ou+pc===0) return err.textContent='أدخل الكمية (كرتون أو أوتر أو حبة).';
  const same = visitEntries().find(e=>e.sku===current.sku && e.expiry===exp);
  const btn=$('saveBtn');
  if(same && !btn.dataset.force){ err.textContent='⚠️ نفس الصنف بنفس التاريخ مسجّل في هذه الزيارة. اضغط مرة ثانية للحفظ على أي حال.'; btn.dataset.force='1'; btn.textContent='حفظ رغم التكرار'; return; }
  const entry = {promoter:v.promoter, market:v.market, supervisor:v.supervisor||'', city:v.city||'', channel:v.channel||'',
    cat:current.cat, sku:current.sku, desc:current.desc, caseBc:current.cs, outerBc:current.ou, pieceBc:current.pc,
    batch:$('batch').value.trim(), batchSrc: $('batch').value.trim()?(batchSrc||'يدوي'):'', expiry:exp, cs, ou, pc, notes:$('notes').value.trim(),
    createdAt:new Date().toISOString(), device:DEVICE, emp:v.emp||LS.get('emp',''), empCode:EC(), _tmp:'T'+Date.now()};
  btn.disabled=true;
  const local={...entry,_pending:true};
  mine.unshift(local); renderMine(); renderVisitList();
  try{
    const r=await yxqCall(proof=>run('saveEntry',entry,PIN,proof),entry.desc,entry.market);
    if(!r?.id)throw Error('Save not confirmed');
    local.id=r.id; delete local._pending;
    toast('تم الحفظ ✓');
  }catch(e){
    if(yxqFailure(e)){mine=mine.filter(x=>x!==local);renderMine();renderVisitList();if(e.message==='YXQ_INCREASE')err.textContent='العدّ السابق تغيّر. راجع الكمية وحاول مرة ثانية.';return;}
    if(isPinErr(e)){ mine=mine.filter(x=>x!==local); renderMine(); renderVisitList(); err.textContent='الرقم السري غير صحيح — أعد فتح الرابط.'; btn.disabled=false; return; }
    if(isEmpErr(e)){ mine=mine.filter(x=>x!==local); renderMine(); renderVisitList(); err.textContent='انتهى تسجيل دخولك أو رمزك تغيّر — سجّل دخول من جديد.'; LS.set('empOk',null); LS.set('visit',null); btn.disabled=false; return; }
    const q=queue(); q.push(entry); LS.set('queue',q); renderQueue();
    toast('محفوظ على الجهاز — يُرسل عند توفر الإنترنت');
  }finally{ btn.disabled=false; delete btn.dataset.force; btn.textContent='حفظ ومسح الصنف التالي'; }
  renderMine(); renderVisitList();
  ['code','batch','expiry','qCs','qOu','qPc','notes'].forEach(id=>$(id).value='');
  current=null; batchSrc=''; $('itemBox').classList.add('hidden'); $('results').innerHTML=''; $('expHint').innerHTML=''; $('codeHint').textContent=''; $('ocrHint').textContent=''; $('ocrSame').classList.add('hidden'); lastScanFile=null;
  window.scrollTo({top:0,behavior:'smooth'});
}
$('saveBtn').addEventListener('click',saveEntry);

function armDelete(btn, fn){
  btn.addEventListener('click',async()=>{
    if(!btn.classList.contains('arm')){ btn.classList.add('arm'); btn.textContent='تأكيد'; setTimeout(()=>{btn.classList.remove('arm');btn.textContent='حذف';},3000); return; }
    btn.disabled=true; try{ await fn(); toast('تم الحذف'); }catch(e){ if(!(e&&e.message==='cancel')) toast('تعذّر الحذف — تأكد من الإنترنت'); btn.disabled=false; btn.classList.remove('arm'); btn.textContent='حذف'; }
  });
}
async function deleteMine(e){
  if(e._pending){ LS.set('queue',queue().filter(q=>q._tmp!==e._tmp)); renderQueue(); }
  else { const rs=await askReason('سبب حذف الصنف'); if(!rs) throw new Error('cancel'); const ok=await run('deleteEntry', e.id, DEVICE, PIN, LS.get('emp',''), EC(), rs.reason, rs.note); if(!ok) throw new Error('nf'); }
  mine=mine.filter(x=>x!==e); renderMine(); renderVisitList();
}
/* Withdrawal flow, scoped to the existing signed-in role. */
var WD=[];
function wdBind(box,list){box.querySelectorAll('.wdout').forEach(b=>b.onclick=()=>wdConfirm(list[+b.dataset.i],b));}
async function wdConfirm(e,b){
 const ov=document.createElement('div');ov.className='rsn-ov';ov.innerHTML=`<div class="rsn"><h3>إخراج الصنف من السوق</h3><div class="sub">${itn(e.desc,e.sku)} · ${daysLeft(e.expiry)} يوم</div><div class="sub" style="margin-top:6px">يتسجل «تم إخراج الصنف» ويدخل تقرير المسحوبات، ويطلع من قائمة الأصناف القريبة.</div><div class="sub">كرتون ${+e.cs||0} · أوتر ${+e.ou||0} · حبة ${+e.pc||0}</div><div class="act"><button class="ok" style="background:#1E9E6A">تأكيد الإخراج</button><button class="no">إلغاء</button></div></div>`;
 document.body.appendChild(ov);ov.querySelector('.no').onclick=()=>ov.remove();ov.querySelector('.ok').onclick=async()=>{const ok=ov.querySelector('.ok');ok.disabled=true;try{if(!await run('withdrawEntry',e.id))throw Error('not_saved');mine=mine.filter(x=>x.id!==e.id);renderMine();renderVisitList();ov.remove();toast('تم إخراج الصنف ✓');}catch(err){ok.disabled=false;toast('تعذّر الإخراج، حدّث الصفحة وتأكد من الإنترنت');}};
}
function wdInit(){const parent=$('repApp');if(!parent)return;if($('wdPanel')){WD=[];$('wdRows').textContent='جارِ التحميل';wdLoad();return;}const p=document.createElement('div');p.id='wdPanel';p.className='card';p.style.marginTop='12px';p.innerHTML=`<h2 style="margin:0 0 6px">تقرير المسحوبات</h2><div class="hint">أصناف تم إخراجها قبل الانتهاء (باقي أقل من 30 يوم). أرقام وأسماء فقط</div><div class="toolbar" style="gap:6px;flex-wrap:wrap;margin-top:10px"><button class="btn sec" id="wdWeek">هذا الأسبوع</button><button class="btn sec" id="wdMonth">هذا الشهر</button><select id="wdMarket"><option value="">كل الأسواق</option></select><select id="wdEmp"><option value="">كل الموظفين</option></select></div><div class="toolbar" style="gap:6px;flex-wrap:wrap"><input style="width:auto;flex:1;min-width:135px" id="wdFrom" type="date" aria-label="من تاريخ"><input style="width:auto;flex:1;min-width:135px" id="wdTo" type="date" aria-label="إلى تاريخ"><select id="wdLang" aria-label="لغة التقرير"><option value="ar">العربية</option><option value="en">English</option></select><button class="btn" id="wdLoad">تحديث</button></div><div id="wdRows" class="hint">اضغط تحديث لعرض المسحوبات</div><div style="display:flex;gap:6px;margin-top:10px"><button class="btn" id="wdPDF">PDF ↓</button><button class="btn" id="wdExcel">Excel ↓</button></div>`;parent.after(p);
 const dt=new Date(todayStr()+'T12:00:00');dt.setDate(dt.getDate()-6);$('wdFrom').value=dt.toISOString().slice(0,10);$('wdTo').value=todayStr();
 $('wdLoad').onclick=wdLoad;['wdMarket','wdEmp','wdFrom','wdTo'].forEach(id=>$(id).onchange=wdRender);$('wdWeek').onclick=()=>{const d=new Date(todayStr()+'T12:00:00');d.setDate(d.getDate()-6);$('wdFrom').value=d.toISOString().slice(0,10);$('wdTo').value=todayStr();wdRender();};$('wdMonth').onclick=()=>{$('wdFrom').value=todayStr().slice(0,7)+'-01';$('wdTo').value=todayStr();wdRender();};$('wdPDF').onclick=()=>wdPdf();$('wdExcel').onclick=()=>wdExcel();wdLoad();}
async function wdLoad(){if(!SUP)return;try{WD=await run('withdrawnEntries',SUP.code)||[];try{const _v=(typeof VA==='function')&&VA();if(_v)WD=WD.filter(e=>_v.k==='s'?((MARKETS.find(y=>y.m===e.market)||{}).s===_v.n):e.promoter===_v.n);}catch(_){}for(const [id,k,all] of [['wdMarket','market','كل الأسواق'],['wdEmp','promoter','كل الموظفين']]){const s=$(id),v=s.value;s.innerHTML='<option value="">'+all+'</option>'+[...new Set(WD.map(e=>e[k]||'').filter(Boolean))].sort().map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join('');s.value=v;}wdRender();}catch(e){$('wdRows').textContent='تعذّر التحميل، تأكد من الإنترنت';}}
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
const entHtml = (e,i,showMarket,readOnly=false) => { const d=daysLeft(e.expiry); return `
  <div class="ent"><div class="main">
    <div class="d">${itn(e.desc,e.sku)}</div>
    <div class="m">${showMarket?esc(e.market)+' · ':''}SKU ${esc(e.sku)} · ${fmtDT(e.createdAt)}${e._pending?' · <b style="color:var(--orange)">بانتظار الإرسال</b>':''}</div>
    <div class="m">${badge(expiryDisplayDays(e.expiry))} ${expiryDisplayDays(e.expiry)===null?'':esc(e.expiry)} · كرتون ${e.cs} · أوتر ${e.ou} · حبة ${e.pc}${e.batch?' · تشغيلة '+esc(e.batch):''}</div>
  </div>${readOnly?'':`<div style="display:flex;flex-direction:column;gap:6px">${!e._pending&&e.id?`<button class="qed" data-i="${i}">الكمية</button>${d!==null&&d<30?`<button class="wdout" data-i="${i}" style="background:#1e9e6a;color:white;border:0;border-radius:8px;padding:5px 9px;font:inherit;font-size:12px;white-space:nowrap">إخراج</button>`:""}`:''}<button class="del" data-i="${i}">حذف</button></div>`}</div>`; };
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
    const go=async(cs,ou,pc,btn)=>{
      if(!navigator.onLine){ msg.className='hint err'; msg.textContent='تحتاج اتصال بالإنترنت لتعديل الكمية'; return; }
      ed.querySelectorAll('button').forEach(x=>x.disabled=true);
      try{ const r=await yxqCall(proof=>run('updateEntryQty',e.id,PIN,LS.get('emp',''),EC(),cs,ou,pc,proof),e.desc,e.market);
        if(r&&r.soldOut){ mine=mine.filter(x=>x.id!==e.id); toast('✓ تم تسجيل إن الصنف نفد — انشال من التقرير'); }
        else { mine.forEach(x=>{ if(x.id===e.id){ x.cs=cs; x.ou=ou; x.pc=pc; } }); toast('✓ تم تعديل الكمية'); }
        renderMine(); renderVisitList(); }
      catch(err){ msg.className='hint err'; msg.textContent=err.message==='YXQ_CANCEL'?'':err.message==='YXQ_INCREASE'?'العدّ السابق تغيّر. راجع الكمية وحاول مرة ثانية.':errMsg(err); ed.querySelectorAll('button').forEach(x=>x.disabled=false); }
    };
    ed.querySelector('[data-a="save"]').addEventListener('click',ev=>{ const cs=v('cs'),ou=v('ou'),pc=v('pc'); if(cs+ou+pc===0){ msg.className='hint err'; msg.textContent='الكمية صفر؟ اضغط «الصنف نفد» بدالها'; return; } go(cs,ou,pc,ev.target); });
    const ob=ed.querySelector('[data-a="out"]');
    ob.addEventListener('click',()=>{ if(!ob.classList.contains('arm')){ ob.classList.add('arm'); ob.textContent='متأكد؟ اضغط مرة ثانية'; setTimeout(()=>{ if(!ob.disabled){ ob.classList.remove('arm'); ob.textContent='الصنف نفد ✓'; } },3500); return; } go(0,0,0,ob); });
  }));
}
let CHK=[], chkFor='';
async function loadChecklist(){
  const v=visit(); if(!v) return;
  if(chkFor===v.market && CHK.length) return renderChecklist();
  chkFor=v.market; CHK=[]; $('chkList').innerHTML='<div class="empty">جارِ التحميل…</div>';
  try{ CHK=await run('getMarketHistory', v.market, PIN) || []; }catch(e){ CHK=[]; }
  renderChecklist();
}
function renderChecklist(){
  const done=new Set(visitEntries().map(e=>e.sku));
  $('chkCard').classList.toggle('hidden', !CHK.length);
  if(!CHK.length) return;
  const n=CHK.filter(x=>done.has(x.sku)).length;
  $('chkCount').textContent=`(${n} من ${CHK.length})`;
  const sorted=[...CHK].sort((a,b)=>done.has(a.sku)-done.has(b.sku));
  $('chkList').innerHTML=sorted.map((x,i)=>`<div class="ent chk" data-i="${i}" style="cursor:${done.has(x.sku)?'default':'pointer'};opacity:${done.has(x.sku)?.55:1}">
    <span style="font-size:18px;color:${done.has(x.sku)?'var(--green)':'var(--muted)'}">${done.has(x.sku)?'✓':'○'}</span>
    <div class="main"><div class="d">${itn(x.desc,x.sku)}</div><div class="m">SKU ${esc(x.sku)}${x.last?' · آخر تسجيل '+esc(x.last):''}</div></div></div>`).join('');
  $('chkList').querySelectorAll('.chk').forEach(el=>el.addEventListener('click',()=>{
    const x=sorted[+el.dataset.i]; if(done.has(x.sku)) return;
    const it=ITEMS.find(t=>t.sku===x.sku) || {cat:'',sku:x.sku,desc:x.desc,cs:'',ou:'',pc:''};
    $('code').value=x.sku; showItem(it,'قائمة السوق'); }));
}
function renderVisitList(){
  if(CHK.length) renderChecklist();
  const list=visitEntries();
  $('vbCount').textContent=list.length; $('visitCount').textContent=list.length?`(${list.length})`:'';
  $('visitList').innerHTML = list.length? list.map((e,i)=>entHtml(e,i,false)).join('') : '<div class="empty">ابدأ بمسح أول صنف.</div>';
  $('visitList').querySelectorAll('.del').forEach(b=>armDelete(b,()=>deleteMine(list[+b.dataset.i])));
  bindQty($('visitList'),list);wdBind($('visitList'),list);
}
var MINE_F='all', MINE_SRC='me', MKS=[], MKS_M='', MINE_MKF='', MINE_CATF='';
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
  const preview=VA()?.k==='p';
  const isMk=!preview&&MINE_SRC==='mk';
  $('mineSrc').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.s===MINE_SRC));
  $('mineMk').classList.toggle('hidden',!isMk);
  const raw=isMk?MKS:mine;
  const catOf=e=>String(e.cat||'').trim()||'بدون فئة';
  const mks=[...new Set(raw.map(e=>String(e.market||'').trim()).filter(Boolean))].sort(), cats=[...new Set(raw.map(catOf))].sort();
  if(isMk||!mks.includes(MINE_MKF)) MINE_MKF=isMk?'':(mks.includes(MINE_MKF)?MINE_MKF:'');
  if(!cats.includes(MINE_CATF)) MINE_CATF='';
  $('mineMkF').classList.toggle('hidden',isMk||mks.length<2);
  $('mineMkF').innerHTML='<option value="">🏪 كل الأسواق ('+mks.length+')</option>'+mks.map(m=>`<option value="${esc(m)}">${esc(m)}</option>`).join(''); $('mineMkF').value=MINE_MKF;
  $('mineCatF').classList.toggle('hidden',cats.length<2);
  $('mineCatF').innerHTML='<option value="">🏷️ كل الفئات</option>'+cats.map(c=>`<option value="${esc(c)}">${esc(c)}</option>`).join(''); $('mineCatF').value=MINE_CATF;
  const src=raw.filter(e=>(!MINE_MKF||String(e.market||'').trim()===MINE_MKF)&&(!MINE_CATF||catOf(e)===MINE_CATF));
  renderMineF(src);
  let list=src.filter(mfOk);
  if(MINE_F!=='all') list=list.slice().sort((a,b)=>String(a.expiry).localeCompare(String(b.expiry)));
  $('mineCount').textContent = src.length?`(${list.length}${MINE_F!=='all'?' من '+src.length:''})`:'';
  if(isMk){
    if(!MKS_M){ $('mineList').innerHTML='<div class="empty">اختر السوق</div>'; return; }
    $('mineList').innerHTML = list.length? list.slice(0,300).map(mkEntHtml).join('') : '<div class="empty">'+(src.length?'لا توجد أصناف في هذا الاختيار':'ما فيه إدخالات مسجّلة في هذا السوق')+'</div>';
    return;
  }
  if(preview&&!(VA()?.n)){ $('mineList').replaceChildren();return; }
  if(!mine.length){ $('mineList').innerHTML='<div class="empty">لا توجد إدخالات بعد.</div>'; return; }
  list=list.slice(0,300);
  $('mineList').innerHTML = list.length? list.map((e,i)=>entHtml(e,i,true,preview)).join('') : '<div class="empty">لا توجد أصناف في هذا الاختيار</div>';
  if(preview)return;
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
  catch(e){ MKS=[]; $('mineList').innerHTML='<div class="empty">تعذّر التحميل — تأكد من الإنترنت</div>'; return; }
  renderMine();
}
$('mineSrc').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{ MINE_SRC=b.dataset.s; if(MINE_SRC==='mk'){ fillMineMk(); loadMkStock(); } else renderMine(); }));
$('mineMk').addEventListener('change',e=>{ MKS_M=e.target.value; loadMkStock(); });
$('mineMkF').addEventListener('change',e=>{ MINE_MKF=e.target.value; renderMine(); });
$('mineCatF').addEventListener('change',e=>{ MINE_CATF=e.target.value; renderMine(); });
$('reloadMine').addEventListener('click',()=>{ if(MINE_SRC==='mk') loadMkStock(); else loadMine(); });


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
  const vv=visit(); if(vv && MARKETS.length && !MARKETS.some(m=>m.m===vv.market)) LS.set('visit',null);
  booted=true; $('v-loading').classList.add('hidden');
  readyResolve();
  buildSetup(); renderSup(); renderLogin(); renderVisitBar(); showTab(location.hash==='#msgs'&&LS.get('empOk',null)?'msgs':'entry'); loadChecklist(); mgUnread(); renderQueue(); flushQueue(); loadMine(); refreshMyMk();
}

// ---------- supervisor mode (login with OTP) ----------
function supStart(){
  ['tabEntry','tabMine'].forEach(id=>$(id).classList.add('hidden'));
  ['v-setup','v-entry','visitBar','v-mine'].forEach(id=>$(id).classList.add('hidden'));
  $('v-admin').appendChild($('supCard')); $('supCard').classList.remove('hidden');
  $('supBox').classList.remove('hidden'); $('supToggle').classList.add('hidden'); $('supLogin').classList.add('hidden');
  const t=LS.get('supTok',null);
  if(t && t.exp>Date.now()+60000){ SUP={code:t.token,name:t.name,region:t.region}; supEnter(); }
  else { LS.set('supTok',null); supShowLogin();
    run('supDeviceLogin',PIN).then(async r=>{ if(r&&r.ok&&!SUP){ LS.set('supTok',{token:r.token,name:r.name,region:r.region,exp:r.exp}); SUP={code:r.token,name:r.name,region:r.region}; SD=[]; try{ await window.__reboot(); }catch(e){} supEnter(); } }).catch(()=>{}); }
}
function supShowLogin(){
  yxAuditReset();
  if(new URLSearchParams(location.search).get('legacy')!=='1'&&!window.YXLoginStore.get('ycx.supDev')){location.replace(mxLinkFor('/'));return;}
  SUP=null; SD=[]; p1Reset(); p1Paint(); $('sdCity').replaceChildren(new Option('كل المدن','')); yxReset(); document.querySelectorAll('[data-yx-overlay]').forEach(e=>e.remove());
  ['tabSup','tabStar','tabAcc','tabAct','tabFollow','tabSpec','tabAdd','tabProm','tabAdmin','tabSups','tabMsl','tabMsgs'].forEach(id=>$(id).classList.add('hidden')); $('sdLogout').classList.add('hidden'); $('hdrBell').classList.add('hidden'); $('subNav').classList.add('hidden');
  ['v-sup','v-admin','v-prom','v-act','v-star','v-supact','v-follow','v-adminWatch','v-stores','v-spec','v-sups','v-msl','v-allmsl','v-rep','v-log','v-msgs','v-goals','v-teamGoals'].forEach(id=>$(id).classList.add('hidden')); PERMS={}; PR=[]; SPT=null; SPR=[];
  $('v-suplogin').classList.remove('hidden'); $('slStep1').classList.remove('hidden'); $('slStep2').classList.add('hidden'); $('slErr').textContent='';
}
function supEnter(){
  p1Reset();
  $('v-suplogin').classList.add('hidden');
  try{ const RGx=String(window.REGION||'').replace(/[^a-z]/g,''); const PLU=location.origin+'/';  }catch(_){}
  HUBSUB.add='spec'; HUBSUB.adminAccounts='adminProm'; selectedProm='prom'; selectedSups='sups'; selectedLog='log'; ['tabSup','tabFollow','tabSpec','tabAdd','sdLogout','hdrBell'].forEach(id=>$(id).classList.remove('hidden')); $('tabAcc').classList.add('hidden'); $('sdFollow').classList.add('hidden'); ['tabAct','tabMsgs'].forEach(id=>$(id).classList.add('hidden')); bellPaint(); try{ run('supSeen',PIN,SUP.code).catch(()=>{}); }catch(_){} ping('login'); PR=[]; SPT=null; ACT=null; try{ $('spwBar').classList.toggle('hidden',!SUP||String(SUP.code||'').startsWith('eyJ')); $('spwCard').classList.add('hidden'); }catch(_){}
 loadPerms();
  $('supWho').textContent='✓ مسجّل كمشرف: '+SUP.name;
  yxmiText($('sdWho'),'user',SUP.name);
  renderSup(); showTab(location.hash==='#msgs'?'msgs':'sup'); loadMkReqs(); spLoad(); mgUnread();
}
async function supLogout(forget){ window.yxForgetReportCartons?.(); window.yxPeriodClearForLogout?.(); window.yxSupervisorPeriodClearForLogout?.(); window.yxTeamGoalsPermissions?.(null,false); if(forget===true)await bellSignOut(); if(forget===true){window.BR.logout();window.YXLoginStore.clear();location.replace('/');return;} if(['supervisor','manager'].includes(window.YXLoginStore.role())){window.BR.logout();window.YXLoginStore.clear();} else if(window.YXLoginStore.get('ycx.mgr')){window.BR.logout();window.YXLoginStore.clear();} else LS.set('supTok',null); supShowLogin(); }

// ---------- permissions + supervisors (admin) ----------
var PERMS={};
async function loadPerms(){
  const yxTeamGoalPermToken=SUP?.code; let yxTeamGoalPermOK=false,yxPermTapReady=false;
  try{ const actual=await run('myPerms',PIN,SUP.code); PERMS=actual||{};yxPermTapReady=actual&&typeof actual==='object'&&!Array.isArray(actual)&&actual.msg===true&&actual.active===true; yxTeamGoalPermOK=actual&&typeof actual==='object'&&!Array.isArray(actual)&&actual.follow!==false&&actual.active!==false; }
  catch(e){ PERMS= SUP&&SUP.region==='all' ? {pdf:true,edit:true,del:true,excel:true,admin:true} : {excel:true}; }
  window.yxTeamGoalsPermissions?.(yxTeamGoalPermToken,!!yxTeamGoalPermOK);mxPermTap.perms(yxTeamGoalPermToken,!!yxPermTapReady);
  $('sdPdf').classList.toggle('hidden',!PERMS.pdf); $('sdPdfDays').classList.toggle('hidden',!PERMS.pdf);
  $('sdExport').classList.toggle('hidden',PERMS.excel===false);
  const tAct=$('tabAct'); if(tAct&&SUP&&SUP.region!=='all') tAct.style.display=(PERMS.activity===false)?'none':'';
  const tMs=$('tabMsgs'); if(tMs&&SUP&&SUP.region!=='all') tMs.style.display=(PERMS.msg===false&&PERMS.req===false)?'none':'';
  $('tabFollow').classList.toggle('hidden',SUP.region!=='all'&&PERMS.follow===false); $('tabSpec').classList.toggle('hidden',SUP.region!=='all'&&PERMS.msg===false);
  if(SD.length) renderSupDash(); if(SUP) yxLoad(curTab==='follow');
}
/*PERMS-PAGE*/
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
  if(!SU.length){ $('suList').innerHTML='<div class="empty">ما فيه مشرفين.</div>'; window.YAC?.list('sups'); return; }
  const ar=LANG!=='en', t=(a,e)=>ar?a:e;
  $('suList').innerHTML=SU.map((u,i)=>{const wa=waNum(u.phone),nm=esc(u.name);return `<div class="item suCardReview">
    <div class="suCardMeta"><b class="suCardName" translate="no">${nm}</b><div class="suCardInfo"><span><span class="yx2-action-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M19 10c0 5-7 10-7 10s-7-5-7-10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/></svg></span><span class="yx2-past-icon" aria-hidden="true">📍</span>${u.city||u.regionName?esc(u.city||u.regionName):'<i>لم تُضف</i>'}</span>${u.name==='سالم'?'':`<span class="hint">${pCount(u)} ${t('من','of')} ${SU_PERMS.length} ${t('مفعّلة','permissions on')}${pDefault(u)?'':t(' · معدّلة',' · customized')}</span>`}</div></div>
    <div class="suCardQuick">${wa?`<a class="btn ghost suWa" href="https://wa.me/${wa}" target="_blank" rel="noopener noreferrer" aria-label="${t('واتساب','WhatsApp')}: ${nm}"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M20.5 11.7a8.5 8.5 0 0 1-12.8 7.4L4 20l.9-3.5a8.5 8.5 0 1 1 15.6-4.8Z"/><path d="M9 8.5c0 2.7 2.1 4.9 4.9 5.5l1.3-1.4"/></svg>${t('واتساب','WhatsApp')}</a>`:`<span class="suWaUnavailable">${t('واتساب غير متاح','WhatsApp unavailable')}</span>`}<button type="button" class="btn ghost suMore" data-i="${i}" aria-controls="suMr${i}" aria-expanded="false">${t('المزيد','More')}</button></div>
    <div class="suMoreBox" id="suMr${i}" hidden>
      <div class="suCardDetails"><span><span class="yx2-action-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h3l1 5-2 2a14 14 0 0 0 5 5l2-2 5 1v3c0 2-2 3-4 3C10 19 5 14 4 7c0-2 1-4 3-4Z"/></svg></span><span class="yx2-past-icon" aria-hidden="true">📞</span>${u.phone?'<a href="tel:'+esc(u.phone)+'"><bdi dir="ltr">'+esc(u.phone)+'</bdi></a>':'<i>لم يُضف</i>'}</span>
      <div class="hint">✉️ ${t('بريد الدخول:','Sign-in email:')} ${u.email?'<a href="mailto:'+esc(u.email)+'"><bdi dir="ltr">'+esc(u.email)+'</bdi></a>':'<i>لم يُضف</i>'}</div>
        ${u.hasPw?`<span class="hint">${t('كلمة مرور معيّنة','Password set')}</span>`:''}
      </div>
    ${u.hasCode?`<div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap"><button class="btn suShare" data-i="${i}" style="padding:8px 12px;flex:1 1 auto;white-space:nowrap"><span class="yx2-action-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 0 1-8 8H5l1.5-3A8 8 0 1 1 20 11Z"/></svg></span><span class="yx2-past-icon" aria-hidden="true">📲 </span>رمز الدخول (واتساب)</button><button class="btn ghost suOtp" data-i="${i}" style="padding:8px 12px;white-space:nowrap"><span class="yx2-action-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="10" r="4"/><path d="m11 13 7 7m-2-2 2-2m-4 0 2-2"/></svg></span><span class="yx2-past-icon" aria-hidden="true">🔑 </span>رمز تحقق</button></div><div class="suCardReset"><button type="button" class="btn ghost suResetLogin" data-i="${i}">${t('تغيير رمز الدخول','Change login code')}</button></div><div class="suShareBox" id="suSh${i}"></div><span class="suOtpBox" id="suOtp${i}"></span>`:''}
      <div class="suCardActions">${u.name==='سالم'?'':`<button class="btn ghost suPerm" data-n="${esc(u.name)}" style="padding:6px 12px"><span class="yx2-action-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 5 6v5c0 5 3 8 7 10 4-2 7-5 7-10V6l-7-3Zm-3 9 2 2 4-4"/></svg></span><span class="yx2-past-icon" aria-hidden="true">🛡 </span>الصلاحيات</button>`}
      <div style="margin-top:8px"><button class="btn ghost suEdit" data-i="${i}" style="padding:6px 12px"><span class="yx2-action-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m5 16 11-11 3 3-11 11-4 1 1-4Zm10-10 3 3"/></svg></span><span class="yx2-past-icon" aria-hidden="true">✏️ </span>${t('بيانات التواصل وبريد الدخول','Contact and sign-in email')}</button> <button class="btn ghost suPw" data-i="${i}" style="padding:6px 12px"><span class="yx2-action-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="10" r="4"/><path d="m11 13 7 7m-2-2 2-2m-4 0 2-2"/></svg></span><span class="yx2-past-icon" aria-hidden="true">🔒 </span>${u.hasPw?'تغيير كلمة المرور':'كلمة مرور'}</button></div>
      </div>
      <div class="suCardDanger"><small>${t('منطقة الخطر','Danger zone')}</small><button type="button" class="btn ghost suDel" data-i="${i}">${t('حذف المشرف','Delete supervisor')}</button></div>
    </div></div>`;}).join('');
  window.YAC?.list('sups');
  $('suList').querySelectorAll('.suPerm').forEach(b=>b.addEventListener('click',()=>openPerms(b.dataset.n)));
}


const SU_PG=[
 ['🔐','الدخول والتصدير',[['active','الدخول للتطبيق','يقدر يسجّل دخول ويستخدم التطبيق',1],['excel','تصدير Excel','زر تصدير الإدخالات إلى Excel',1],['pdf','تصدير PDF','التقارير بصيغة PDF',1]]],
 ['📦','الأصناف',[['edit','تعديل الأصناف','تعديل التاريخ والباتش والكمية لفريقه',0,1],['del','حذف الأصناف','حذف إدخال من فريقه مع السبب',0,1]]],
 ['🔔','المتابعة والنشاط',[['follow','المتابعة','تعليم الأصناف أنها تمت متابعتها',1],['activity','نشاط المروجين','يشوف مين دخل وزار وأدخل',1]]],
 ['💬','الرسائل والطلبات',[['msg','الرسائل','يرسل ويرد على رسائل فريقه',1],['req','طلبات المروجين','يوافق أو يرفض طلبات الأسواق والأصناف',1]]]
];
const SU_PERMS=[].concat(...SU_PG.map(g=>g[2].map(p=>[p[0],p[1]])));
const SU_PDEF={active:1,excel:1,pdf:1,edit:0,del:0,follow:1,activity:1,msg:1,req:1};
const pCount=u=>SU_PERMS.filter(([k])=>u.perms&&u.perms[k]).length;
const pDefault=u=>SU_PERMS.every(([k])=>!!(u.perms&&u.perms[k])===!!SU_PDEF[k]);
const PSU=()=>SU.filter(x=>x.name!=='سالم');
let PMMODE='sup', PMSET=new Set(), PMDRAFT={};
const pmSel=()=>PSU().filter(u=>PMSET.has(u.name));
const pmCity=u=>curCity(u)||'بدون مدينة';
function shortName(n){ const a=String(n).trim().split(/\s+/); return a.length>1?a[0]+' '+a[1][0]+'.':a[0]; }
async function savePerms(names,p){
  const r=await run('setSupPerms',PIN,SUP.code,names,p)||{};
  names.forEach(n=>{ const u=SU.find(x=>x.name===n); if(u&&r[n]) u.perms=r[n]; });
}

function waNum(p){ let d=String(p||'').replace(/\D+/g,''); if(d.startsWith('00')) d=d.slice(2); if(d.startsWith('966')) return d.length>=11?d:''; if(d.startsWith('0')&&d.length===10) return '966'+d.slice(1); if(d.length===9&&d[0]==='5') return '966'+d; return d.length>=10?d:''; }
function openPerms(nm){
  const L=PSU(); if(!L.length) return toast('ما فيه مشرفين');
  PMSET=new Set([(L.find(x=>x.name===nm)||L[0]).name]); PMMODE='sup'; PMDRAFT={};
  let ov=document.getElementById('pmPage');
  if(!ov){ ov=document.createElement('div'); ov.id='pmPage'; ov.className='pm-page'; const sec=$('v-sups'); sec.insertBefore(ov,sec.firstChild); sec.classList.add('pm-open'); window.scrollTo(0,0); }
  drawPerms();
}
function closePerms(){ const ov=document.getElementById('pmPage'); if(ov) ov.remove(); $('v-sups').classList.remove('pm-open'); renderSups(); window.scrollTo(0,0); }
const PM_STATUS=[['mod','معدّلة عن الوضع الحالي',u=>!pDefault(u)],['def','على الوضع الحالي',u=>pDefault(u)],['edit','التعديل مفعّل',u=>!!u.perms.edit],['del','الحذف مفعّل',u=>!!u.perms.del],['nologin','الدخول مقفل',u=>!u.perms.active]];
function pmVal(k,sel){ if(k in PMDRAFT) return PMDRAFT[k]; const v=sel.map(u=>!!u.perms[k]); return v.every(x=>x===v[0])?v[0]:null; }
function drawPerms(){
  const ov=document.getElementById('pmPage'); if(!ov) return;
  const L=PSU(), sel=pmSel(), n=sel.length, tot=SU_PERMS.length;
  const cities=[...new Set(L.map(pmCity))].sort((a,b)=>String(a).localeCompare(String(b),'ar'));
  const chip=(a,v,label,on,cnt,dis)=>`<button type="button" class="pm-chip${on?' on':''}" data-a="${a}" data-v="${esc(v)}"${dis?' disabled style="opacity:.45"':''}>${label}<small>${cnt}</small></button>`;
  let chips='';
  if(PMMODE==='sup') chips=L.map(u=>chip('s',u.name,`<bdi dir="ltr">${esc(shortName(u.name))}</bdi>`,PMSET.has(u.name),pCount(u)+'/'+tot)).join('');
  else if(PMMODE==='city') chips=cities.map(c=>{ const m=L.filter(u=>pmCity(u)===c); return chip('c',c,esc(c),m.every(u=>PMSET.has(u.name)),m.length); }).join('');
  else if(PMMODE==='status') chips=PM_STATUS.map(([k,l,f])=>{ const m=L.filter(f); return chip('t',k,l,m.length&&m.every(u=>PMSET.has(u.name)),m.length,!m.length); }).join('');
  else chips=`<div class="pm-allnote">كل المشرفين (${L.length}) ${L.every(u=>PMSET.has(u.name))?'محددين ✓':''}</div>`;
  const tabs=[['sup','المشرف'],['city','المدينة'],['status','الحالة'],['all','الكل']];
  const names=sel.map(u=>shortName(u.name));
  const head=n===1?`<div style="min-width:0"><b><bdi dir="ltr">${esc(sel[0].name)}</bdi></b><span class="pm-city">${esc(pmCity(sel[0]))}</span></div><span class="pm-cnt${pDefault(sel[0])?'':' mod'}">${pCount(sel[0])} من ${tot} مفعّلة</span>`
    :`<div style="min-width:0"><b>${n} مشرفين محددين</b><span class="pm-city"><bdi dir="ltr">${esc(names.slice(0,3).join('، '))}${n>3?' …':''}</bdi></span></div>`;
  const dk=Object.keys(PMDRAFT);
  ov.innerHTML=`<div class="pm-top"><button class="pm-x" id="pmX" type="button" aria-label="رجوع">→ رجوع</button><div><b>🛡 الصلاحيات</b><div class="pm-sub">اختر مين تبي ثم عدّل الصلاحيات</div></div></div>
  <div class="pm-body">
   <div class="pm-seg">${tabs.map(([k,l])=>`<button type="button" data-m="${k}" class="${PMMODE===k?'on':''}">${l}</button>`).join('')}</div>
   <div class="pm-chips">${chips}</div>
   <div class="pm-selbar"><span>المحدد: <b>${n}</b> من ${L.length}</span><span><button type="button" class="pm-lnk" id="pmSelAll">تحديد الكل</button><button type="button" class="pm-lnk" id="pmSelNone">مسح</button></span></div>
   ${n?`<div class="pm-card">
    <div class="pm-head">${head}</div>
    ${n===1&&!pDefault(sel[0])?'<div class="pm-mod">⚙️ صلاحيات معدّلة عن الوضع الحالي</div>':''}
    ${SU_PG.map(([ic,t,ps])=>`<div class="pm-grp"><div class="pm-gt">${ic} ${t}</div>${ps.map(([k,l,d,def,sens])=>{ const v=pmVal(k,sel); return `<label class="pm-row"><span class="pm-tx"><b>${l}${sens?' <i class="pm-warn">حسّاس</i>':''}${v===null?' <i class="pm-mix">مختلف</i>':''}${(k in PMDRAFT)?' <i class="pm-chg">تغيير</i>':''}</b><small>${d}</small></span><span class="pm-sw"><input type="checkbox" data-k="${k}" data-mixed="${v===null?1:0}" ${v?'checked':''}><span class="pm-knob"></span></span></label>`; }).join('')}</div>`).join('')}
   </div>
   <div class="pm-acts">${n>1?`<button class="btn" id="pmApply" type="button"${dk.length?'':' disabled style="opacity:.5"'}>✅ تطبيق على ${n} مشرفين${dk.length?' ('+dk.length+' تغيير)':''}</button>`:''}<button class="btn ghost" id="pmReset" type="button">↩️ إرجاع الوضع الحالي ${n>1?'للمحددين':'لهذا المشرف'}</button></div>`:`<div class="pm-card"><div class="empty">اختر مشرفاً أو مدينة أو حالة من فوق.</div></div>`}
   <div class="pm-note">${n>1?'التغييرات تنتظر زر «تطبيق». ':''}عند اختيار مشرف واحد يُحفظ التغيير مباشرة. كل تغيير يسري فوراً ويظهر في سجل التغييرات. الوضع الحالي: التعديل والحذف مقفلان والباقي مفعّل.</div>
  </div>`;
  ov.querySelectorAll('input[type=checkbox]').forEach(cb=>{ if(cb.dataset.mixed==='1') cb.indeterminate=true; });
  ov.querySelector('#pmX').onclick=closePerms;
  ov.querySelectorAll('.pm-seg button').forEach(b=>b.onclick=()=>{ PMMODE=b.dataset.m; if(PMMODE==='all') L.forEach(u=>PMSET.add(u.name)); PMDRAFT={}; drawPerms(); });
  ov.querySelectorAll('.pm-chip').forEach(b=>b.onclick=()=>{
    const a=b.dataset.a, v=b.dataset.v; PMDRAFT={};
    if(a==='s'){ PMSET.has(v)?PMSET.delete(v):PMSET.add(v); }
    else { const m=a==='c'?L.filter(u=>pmCity(u)===v):PM_STATUS.find(x=>x[0]===v)[2]&&L.filter(PM_STATUS.find(x=>x[0]===v)[2]); const on=m.every(u=>PMSET.has(u.name)); m.forEach(u=>on?PMSET.delete(u.name):PMSET.add(u.name)); }
    drawPerms();
  });
  ov.querySelector('#pmSelAll').onclick=()=>{ L.forEach(u=>PMSET.add(u.name)); PMDRAFT={}; drawPerms(); };
  ov.querySelector('#pmSelNone').onclick=()=>{ PMSET.clear(); PMDRAFT={}; drawPerms(); };
  ov.querySelectorAll('input[type=checkbox]').forEach(cb=>cb.addEventListener('change',async()=>{
    const k=cb.dataset.k, v=cb.checked;
    if(n>1){ PMDRAFT[k]=v; drawPerms(); return; }
    cb.disabled=true; const u=sel[0];
    try{ await savePerms([u.name],{[k]:v}); drawPerms(); toast((v?'تم تفعيل ':'تم إيقاف ')+(SU_PERMS.find(p=>p[0]===k)||['',''])[1]+' — '+shortName(u.name)+' ✓'); }
    catch(e){ cb.checked=!v; cb.disabled=false; toast(String(e&&e.message||e).replace(/^Error:\s*/,'').slice(0,70)); }
  }));
  const ap=ov.querySelector('#pmApply');
  if(ap) ap.onclick=async()=>{
    if(!dk.length) return;
    const lines=dk.map(k=>`${(SU_PERMS.find(p=>p[0]===k)||['',k])[1]}: ${PMDRAFT[k]?'تفعيل':'إيقاف'}`).join('، ');
    const r=await acctSheet('تطبيق على المحددين',[],'تطبيق',false,null,`<div class="hint" style="margin:6px 0">${esc(lines)}<br>على ${n} مشرفين.</div>`);
    if(!r) return;
    try{ await savePerms(sel.map(u=>u.name),Object.assign({},PMDRAFT)); PMDRAFT={}; drawPerms(); toast('تم التطبيق على '+n+' ✓'); }catch(e){ toast(String(e&&e.message||e).replace(/^Error:\s*/,'').slice(0,70)); }
  };
  const rs=ov.querySelector('#pmReset');
  if(rs) rs.onclick=async()=>{
    const r=await acctSheet('إرجاع الوضع الحالي',[],'إرجاع',false,null,`<div class="hint" style="margin:6px 0">${n} مشرفين يرجعون للوضع الحالي (التعديل والحذف مقفلان والباقي مفعّل).</div>`);
    if(!r) return;
    try{ await savePerms(sel.map(u=>u.name),Object.fromEntries(SU_PERMS.map(([k])=>[k,!!SU_PDEF[k]]))); PMDRAFT={}; drawPerms(); toast('رجعت للوضع الحالي ✓'); }catch(e){ toast(String(e&&e.message||e).replace(/^Error:\s*/,'').slice(0,70)); }
  };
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
function suConfirmDelete(u,c,opener){
  if(document.querySelector('.suDeleteGuard[open]'))return Promise.resolve(false);
  const ar=LANG!=='en', t=(a,e)=>ar?a:e, name=String(u.name||'').trim(), clean=v=>String(v).trim().normalize('NFC');
  if(!name)return Promise.resolve(false);
  const d=document.createElement('dialog');d.className='suDeleteGuard';d.dir=ar?'rtl':'ltr';d.translate=false;d.setAttribute('aria-labelledby','suDGTitle');d.setAttribute('aria-describedby','suDGImpact');
  d.innerHTML=`<form method="dialog"><h3 id="suDGTitle">${t('حذف المشرف؟','Delete supervisor?')}</h3><p><bdi>${esc(name)}</bdi>${u.email?`<br><small>${t('معرّف الدخول:','Sign-in ID:')} <bdi dir="ltr">${esc(u.email)}</bdi></small>`:''}</p><p id="suDGImpact">${t(`سيُحذف الحساب ويخرج المشرف من التطبيق فورًا. المروّجون (${esc(c.promoters)}) والأسواق (${esc(c.markets)}) لن يُحذفوا، لكنهم سيبقون بلا مشرف حتى يُعاد تعيينهم.`,`The account will be deleted and the supervisor will be signed out immediately. Merchandisers (${esc(c.promoters)}) and markets (${esc(c.markets)}) will remain without a supervisor until reassigned.`)}</p><label>${t('اكتب اسم المشرف الكامل كما يظهر:','Type the full supervisor name as shown:')}<input type="text" required autocomplete="off" spellcheck="false"></label><footer><button type="button" class="btn ghost">${t('إلغاء','Cancel')}</button><button class="btn ghost" type="submit" value="confirm" disabled>${t('حذف نهائي','Delete permanently')}</button></footer></form>`;
  const f=d.querySelector('form'),input=d.querySelector('input'),[cancel,ok]=d.querySelectorAll('button'),matches=()=>clean(input.value)===clean(name);
  input.oninput=()=>{ok.disabled=!matches();};
  f.onsubmit=e=>{if(!matches()||ok.disabled||e.submitter!==ok)e.preventDefault();};cancel.onclick=()=>d.close('cancel');
  return new Promise(resolve=>{
    let outsideDown=false,pushed=false;const key=crypto.randomUUID(),back=()=>{pushed=false;if(d.open)d.close('cancel');};
    const outside=e=>{const r=d.getBoundingClientRect();return e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom);};
    d.onpointerdown=e=>{outsideDown=outside(e);};d.onclick=e=>{if(outsideDown&&outside(e))d.close('cancel');outsideDown=false;};
    d.oncancel=e=>{e.preventDefault();d.close('cancel');};
    d.addEventListener('close',()=>{const result=d.returnValue==='confirm'&&matches();window.removeEventListener('popstate',back);if(pushed&&history.state?.suDeleteGuard===key)history.back();d.remove();if(opener.isConnected)opener.focus({preventScroll:true});resolve(result);},{once:true});
    document.body.append(d);d.showModal();input.focus();
    try{history.pushState({...history.state,suDeleteGuard:key},'');pushed=true;window.addEventListener('popstate',back,{once:true});}catch(_){}
  });
}
$('suList').addEventListener('click',async ev=>{
  const mo=ev.target.closest('.suMore'); if(mo){const b=$('suMr'+mo.dataset.i),on=b.hidden;b.hidden=!on;mo.setAttribute('aria-expanded',String(on));mo.textContent=on?(LANG==='en'?'Less':'إخفاء'):(LANG==='en'?'More':'المزيد');return;}
  const reset=ev.target.closest('.suResetLogin'); if(reset){
    const u=SU[+reset.dataset.i],session=SUP;if(!u||!session||session.region!=='all'||reset.disabled)return;
    const ar=LANG!=='en',t=(a,e)=>ar?a:e;reset.disabled=true;
    try{
      const proceed=await acctSheet(t('تغيير رمز الدخول؟','Change login code?'),[],t('إنشاء رمز جديد','Generate new code'),true,null,`<p class="hint"><bdi>${esc(u.name)}</bdi><br>${t('سيتوقف رمز الدخول القديم فورًا. كلمة المرور لا تتغير، ولن يرسل التطبيق الرمز تلقائيًا.','The old login code will stop working immediately. The password stays the same, and the app will not send the new code automatically.')}</p>`);
      if(!proceed||SUP!==session||!SU.includes(u))return;
      const result=await run('supCodeReset',PIN,session.code,u.name);if(SUP!==session)return;
      if(!result?.code){toast(t('تعذر تأكيد الرمز الجديد','Could not confirm the new code'));return;}
      const box=$('suSh'+reset.dataset.i);if(box)box.replaceChildren();
      const otp=$('suOtp'+reset.dataset.i);if(otp)otp.replaceChildren();
      toast(t('تم تغيير رمز الدخول. يمكنك فتح «رمز الدخول (واتساب)» لعرضه.','Login code changed. Open “Login code (WhatsApp)” to view it.'));
    }catch(e){if(SUP===session)toast(t('تعذّر تغيير رمز الدخول','Could not change the login code'));}finally{reset.disabled=false;}
    return;
  }
  const shr=ev.target.closest('.suShare'); if(shr){ const u=SU[+shr.dataset.i], box=$('suSh'+shr.dataset.i); shr.disabled=true; box.innerHTML='<div class="hint">جارِ…</div>';
    try{ let r=await run('supCodeGet',PIN,SUP.code,u.name), fresh=false;
      if(!r||!r.code){ shr.disabled=false; box.innerHTML='';
        const v=await acctSheet('رمز دخول جديد — '+u.name,[],'نعم، أنشئ رمز جديد',true,'',`<div class="hint" style="line-height:1.7;color:#334">رمز <b>${esc(u.name)}</b> الحالي محفوظ مشفّر ولا يمكن عرضه. لإرساله لازم ننشئ رمزاً جديداً، والرمز القديم يتوقف فوراً. بعدها يبقى الرمز الجديد ظاهراً لك دائماً لتعيد إرساله.</div>`);
        if(!v) return; shr.disabled=true; r=await run('supCodeReset',PIN,SUP.code,u.name); fresh=true; }
      const ph=String(u.phone||'').replace(/[^0-9]/g,'').replace(/^00/,''); const wa=ph?(/^0\d{9}$/.test(ph)?'966'+ph.slice(1):ph):'';
      const msg='السلام عليكم '+u.name+'،\nرمز دخولك في YCheck X: '+r.code+'\nافتح الرابط وسجّل الدخول كمشرف:\nhttps://example.invalid/sup';
      box.innerHTML=`<div style="margin-top:8px;display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span class="hint">الرمز:</span><b dir="ltr" style="font-size:20px;letter-spacing:3px">${esc(r.code)}</b><button class="btn ghost suShCp" style="padding:6px 10px">نسخ</button><a class="btn" style="padding:6px 12px" target="_blank" href="${'https:'+'/'+'/wa.me/'+wa+'?text='+encodeURIComponent(msg)}">📲 أرسل واتساب</a></div>${wa?'':'<div class="hint err">ما فيه جوال للمشرف: يفتح واتساب لتختار جهة الاتصال.</div>'}`;
      box.querySelector('.suShCp').onclick=()=>{ try{ navigator.clipboard.writeText(msg); toast('تم النسخ ✓'); }catch(e){} };
      if(fresh) loadSups();
    }catch(e){ box.innerHTML='<div class="hint err">'+esc(String(e&&e.message||e).replace(/^Error:\s*/,'').slice(0,70))+'</div>'; }
    finally{ shr.disabled=false; } return; }
  const sh=ev.target.closest('.suShow'); if(sh){ const c=sh.parentNode.querySelector('.suCode'); const on=c.textContent==='••••'; c.textContent=on?c.dataset.c:'••••'; sh.textContent=on?'🙈 إخفاء':'👁 إظهار'; return; }
  const cp=ev.target.closest('.suCpc'); if(cp){ try{ navigator.clipboard.writeText(cp.dataset.c); toast('تم نسخ الرمز ✓'); }catch(e){} return; }
  const ed=ev.target.closest('.suEdit'); if(ed){ const u=SU[+ed.dataset.i];
    const ar=LANG!=='en', t=(a,e)=>ar?a:e;
    const v=await acctSheet(t('بيانات التواصل وبريد الدخول: ','Contact and sign-in email: ')+u.name,[['city',t('المدينة','City'),curCity(u),'sel',cityList(u)],['phone',t('الجوال','Mobile'),u.phone||'','tel'],['email',t('بريد دخول المشرف','Supervisor sign-in email'),u.email||'','email']],t('حفظ','Save'),false,null,`<p class="hint">${t('يغيّر هذا الحقل البريد المسجّل لدخول المشرف. لا يغيّر رمز الدخول أو كلمة المرور.','This changes the registered supervisor sign-in email. It does not change the login code or password.')}</p>`);
    if(!v) return; try{ await run('editSup2',PIN,SUP.code,u.name,v.city.trim(),v.phone.trim(),v.email.trim()); toast('تم الحفظ ✓'); loadSups(); }catch(e){ toast(String(e&&e.message||e).replace(/^Error:\s*/,'').slice(0,70)); } return; }
  const pw=ev.target.closest('.suPw'); if(pw){ const u=SU[+pw.dataset.i];
    if(!u.email){ toast('أضف إيميل للمشرف أول (✏️ بيانات التواصل)'); return; }
    const v=await acctSheet('كلمة مرور — '+u.name,[['p1','كلمة المرور (8 أحرف على الأقل)','','password'],['p2','أعد كتابتها','','password']],'حفظ',false,u.hasPw?'إلغاء كلمة المرور':'' );
    if(!v) return;
    try{ if(v.clear){ await run('clearSupPw',PIN,SUP.code,u.name); toast('تم إلغاء كلمة المرور'); }
      else{ if(v.p1.length<8) return toast('كلمة المرور 8 أحرف على الأقل'); if(v.p1!==v.p2) return toast('الكلمتان غير متطابقتين'); await run('setSupPw',PIN,SUP.code,u.name,v.p1); toast('تم حفظ كلمة المرور ✓ (يدخل بإيميله من صفحة المشرف)'); }
      loadSups(); }catch(e){ toast(String(e&&e.message||e).replace(/^Error:\s*/,'').slice(0,70)); } return; }
  const dl=ev.target.closest('.suDel'); if(dl){ const u=SU[+dl.dataset.i],session=SUP; if(!u||!session||session.region!=='all')return;
    let c; dl.disabled=true; try{ c=await run('deleteSup',PIN,session.code,u.name,true); }catch(e){ toast('تعذّر التحقق'); return; }finally{dl.disabled=false;}
    if(!c||SUP!==session||!SU.includes(u)||!await suConfirmDelete(u,c,dl)||SUP!==session||!SU.includes(u))return;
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
$('suPermBtn').addEventListener('click',()=>openPerms(''));
$('suAddToggle').addEventListener('click',()=>{ const b=$('suAddBox'), on=b.style.display==='none'; b.style.display=on?'flex':'none'; $('suAddToggle').textContent=on?'▲ إخفاء':'➕ إضافة مشرف جديد'; });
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
  if(!SUP) return; mlRole(); rqLoad(); if(SUP.region!=='all') return;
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
    <div style="display:flex;gap:8px;margin-top:8px"><button class="btn" data-save="${i}">حفظ التعديل</button><button class="btn sec" data-mimg="${i}" style="padding:6px 14px;font-size:14px">📷 صورة</button><button class="del" data-mdel="${i}" style="padding:6px 14px;font-size:14px">حذف</button></div></div>`; }).join('');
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
  mslImgBind();
}

/* ---- SKU list + image upload (admin only) ---- */
const SKQ={q:'',cat:'',no:false,n:30};
const hasImg=sku=>!!(PH[String(sku)]||IMGM[String(sku)]);
function skRender(){
  const q=norm($('skQ').value), cat=$('skCat').value, no=$('skNo').checked;
  const all=ITEMS.filter(it=>!cat||it.cat===cat);
  $('skNoN').textContent='('+all.filter(it=>!hasImg(it.sku)).length+')';
  const L=all.filter(it=>(!q||norm([it.desc,it.ar,it.sku,it.cs,it.ou,it.pc].join(' ')).includes(q))&&(!no||!hasImg(it.sku)));
  $('skCount').textContent=ITEMS.length+' صنف';
  const shown=L.slice(0,SKQ.n);
  $('skList').innerHTML=shown.length?shown.map(it=>`<div class="item sk" data-s="${esc(it.sku)}" style="cursor:pointer;padding:8px 10px"><div style="display:flex;align-items:center;gap:8px">${hasImg(it.sku)?phTag(it.sku).replace('class="phimg"','class="phimg" style="float:none;width:38px;height:38px;flex:none"'):'<span style="width:38px;height:38px;flex:none;border-radius:6px;background:#EEF1F6;display:inline-block"></span>'}<span style="min-width:0;flex:1"><span class="itn" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis"><span class="en" style="overflow:hidden;text-overflow:ellipsis">${esc(it.desc)}</span>${it.ar?`<span class="ar" translate="no" style="overflow:hidden;text-overflow:ellipsis">${arFmt(it.ar)}</span>`:''}</span><div class="hint" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">SKU ${esc(it.sku)} · ${esc(it.cat)}</div></span></div><div class="skp"></div></div>`).join('')+(L.length>shown.length?`<button class="btn sec" id="skMore" style="margin-top:10px;width:100%">عرض المزيد (${L.length-shown.length})</button>`:''):'<div class="empty">ما فيه نتائج.</div>';
  const mb=$('skMore'); if(mb) mb.addEventListener('click',()=>{ SKQ.n+=30; skRender(); });
  $('skList').querySelectorAll('.sk').forEach(el=>el.addEventListener('click',ev=>{ if(ev.target.closest('.skp')) return; skOpen(el); }));
}
function skInit(){
  const cats=[...new Set(ITEMS.map(i=>i.cat).filter(Boolean))].sort((a,b)=>String(a).localeCompare(String(b)));
  const cur=$('skCat').value; $('skCat').innerHTML='<option value="">كل الفئات</option>'+cats.map(c=>`<option ${c===cur?'selected':''}>${esc(c)}</option>`).join(''); SKQ.n=30; skRender();
}
function skOpen(el){
  const sku=el.dataset.s, it=ITEMS.find(x=>String(x.sku)===sku), p=el.querySelector('.skp');
  if(p.innerHTML){ p.innerHTML=''; return; }
  document.querySelectorAll('#skList .skp').forEach(x=>x.innerHTML='');
  p.innerHTML=imgPanel(sku,[['الفئة',it.cat],['باركود الكرتون',it.cs],['باركود الأوتر',it.ou],['باركود الحبة',it.pc]]);
  imgBind(p,sku,()=>skRender());
  if(it&&(it.cat==='جديد'||String(sku).startsWith('NEW-'))) catBind(p,it);
}
/* تعديل فئة عدّة أصناف دفعة وحدة (قائمة SKU، فئة جديد) */
var SKB=new Set(), SKB_MSG='', SKB_BUSY=false;
const _skRender0=skRender; skRender=function(){ _skRender0(); try{ skBulk(); }catch(e){} };
function skBulk(){
  let bar=document.getElementById('skBulk'); const cat=$('skCat').value;
  if(cat!=='جديد'){ if(bar) bar.remove(); return; }
  const all=ITEMS.filter(i=>i.cat==='جديد'); const have=new Set(all.map(i=>String(i.sku))); [...SKB].forEach(k=>{ if(!have.has(k)) SKB.delete(k); });
  if(!bar){ bar=document.createElement('div'); bar.id='skBulk'; bar.style.cssText='margin:8px 0;padding:10px;border:1px solid var(--bd2);border-radius:10px'; $('skList').before(bar); }
  const cats=[...new Set(ITEMS.map(i=>i.cat).filter(c=>c&&c!=='جديد'))].sort((a,b)=>String(a).localeCompare(String(b)));
  const keep=bar.querySelector('.sbsel')?bar.querySelector('.sbsel').value:'';
  bar.innerHTML=`<label style="display:flex;align-items:center;gap:8px;font-weight:700"><input type="checkbox" class="sball" style="width:22px;height:22px;flex:none"${all.length&&SKB.size===all.length?' checked':''}> تحديد الكل (${all.length})</label>
  <div style="display:flex;gap:8px;margin-top:8px"><select class="sbsel" style="flex:1"><option value="">اختر الفئة…</option>${cats.map(c=>`<option${c===keep?' selected':''}>${esc(c)}</option>`).join('')}</select><button type="button" class="btn sbgo" ${SKB.size&&keep&&!SKB_BUSY?'':'disabled'}>حفظ الفئة للمحدد (${SKB.size})</button></div>
  <div class="hint sbmsg" style="margin-top:6px;white-space:pre-line">${esc(SKB_MSG)}</div>`;
  const sel=bar.querySelector('.sbsel'), go=bar.querySelector('.sbgo');
  const upd=()=>{ go.disabled=!(SKB.size&&sel.value)||SKB_BUSY; };
  bar.querySelector('.sball').addEventListener('change',e=>{ if(e.target.checked) all.forEach(i=>SKB.add(String(i.sku))); else SKB.clear(); skRender(); });
  sel.addEventListener('change',upd);
  $('skList').querySelectorAll('.sk').forEach(r=>{ const k=r.dataset.s, row=r.firstElementChild; if(!row||row.querySelector('.sbck')) return;
    const c=document.createElement('input'); c.type='checkbox'; c.className='sbck'; c.style.cssText='width:22px;height:22px;flex:none'; c.checked=SKB.has(k);
    c.addEventListener('click',e=>e.stopPropagation()); c.addEventListener('change',()=>{ c.checked?SKB.add(k):SKB.delete(k); const b=document.getElementById('skBulk'); if(b){ b.querySelector('.sball').checked=SKB.size===all.length&&all.length>0; const g=b.querySelector('.sbgo'); g.textContent='حفظ الفئة للمحدد ('+SKB.size+')'; g.disabled=!(SKB.size&&b.querySelector('.sbsel').value)||SKB_BUSY; } });
    row.insertBefore(c,row.firstChild); });
  go.addEventListener('click',async()=>{ const nc=sel.value, keys=[...SKB]; if(!nc||!keys.length||SKB_BUSY) return; SKB_BUSY=true; go.disabled=true; const msg=bar.querySelector('.sbmsg'); let ok=0; const bad=[];
    for(let n=0;n<keys.length;n++){ const it=ITEMS.find(x=>String(x.sku)===keys[n]); if(!it) continue; msg.textContent='جارِ الحفظ '+(n+1)+' من '+keys.length+'…';
      try{ const ar=(ARN.get(keys[n])||it.ar||''); await run('itemEdit',PIN,SUP.code,keys[n],{name:String(it.desc||''),ar,cat:nc,pc:String(it.pc||''),cs:String(it.cs||''),ou:String(it.ou||'')}); it.cat=nc; SKB.delete(keys[n]); ok++; }
      catch(e){ bad.push((it.desc||keys[n])+' — '+String(e&&e.message||e).replace(/^Error:\s*/,'').slice(0,60)); } }
    SKB_BUSY=false; SKB_MSG='✓ تم تغيير الفئة إلى '+nc+' لـ '+ok+' من '+keys.length+(bad.length?'\n✗ فشل '+bad.length+':\n'+bad.join('\n'):''); toast(bad.length?'تم '+ok+' وفشل '+bad.length:'تم تغيير فئة '+ok+' ✓'); skRender(); });
}
/* تعديل فئة الصنف المضاف (من قائمة SKU) */
function catBind(p,it){
  const cats=[...new Set(ITEMS.map(i=>i.cat).filter(c=>c&&c!=='جديد'))].sort((a,b)=>String(a).localeCompare(String(b)));
  const box=document.createElement('div'); box.className='icb'; box.style.cssText='margin-top:8px;padding:8px;border:1px solid var(--bd2);border-radius:10px';
  box.innerHTML=`<label class="hint">غيّر الفئة</label><div style="display:flex;gap:8px;margin-top:4px"><select class="icsel" style="flex:1"><option value="">اختر الفئة…</option>${cats.map(c=>`<option${c===it.cat?' selected':''}>${esc(c)}</option>`).join('')}</select><button type="button" class="btn icsave" disabled>حفظ الفئة</button></div>`;
  p.insertBefore(box,p.firstChild.nextSibling||null); box.addEventListener('click',e=>e.stopPropagation());
  const sel=box.querySelector('.icsel'), b=box.querySelector('.icsave'); sel.addEventListener('change',()=>{ b.disabled=!sel.value||sel.value===it.cat; });
  b.addEventListener('click',async()=>{ const cat=sel.value; if(!cat) return; b.disabled=true; b.textContent='…';
    try{ const sku=String(it.sku), ar=(ARN.get(sku)||it.ar||'');
      await run('itemEdit',PIN,SUP.code,sku,{name:String(it.desc||''),ar,cat,pc:String(it.pc||''),cs:String(it.cs||''),ou:String(it.ou||'')});
      it.cat=cat; toast('تم تغيير الفئة إلى '+cat+' ✓'); skInit(); }
    catch(e){ b.disabled=false; b.textContent='حفظ الفئة'; const m=String(e&&e.message||e); toast(m.replace(/^Error:\s*/,'').slice(0,80)); } });
}
function imgPanel(key,rows){
  return `<div style="margin-top:8px;border-top:1px solid var(--bd2);padding-top:8px">${rows.filter(r=>r[1]).map(r=>`<div class="hint" style="display:flex;justify-content:space-between;gap:8px"><span>${r[0]}</span><b dir="ltr">${esc(r[1])}</b></div>`).join('')}
  <div style="display:flex;align-items:center;gap:10px;margin-top:8px"><span class="ipv" style="width:80px;height:80px;border-radius:10px;background:#EEF1F6;display:flex;align-items:center;justify-content:center;overflow:hidden;flex:none">${hasImg(key)?phTag(key).replace('class="phimg"','class="phimg" style="float:none;width:80px;height:80px"'):'<span class="hint">لا صورة</span>'}</span>
  <span style="flex:1"><label class="btn sec" style="display:block;text-align:center;padding:8px;cursor:pointer">📷 اختر صورة<input type="file" accept="image/*" class="ifile" style="display:none"></label><div class="hint ist" style="margin-top:6px"></div><div class="iact hidden" style="display:flex;gap:8px;margin-top:6px"><button class="btn iok" style="flex:1">اعتماد</button><button class="btn ghost icancel" style="flex:1">إلغاء</button></div></span></div></div>`;
}
async function shrinkImg(file){
  const url=URL.createObjectURL(file); const im=new Image(); await new Promise((ok,no)=>{ im.onload=ok; im.onerror=()=>no(new Error('الملف مو صورة')); im.src=url; });
  const S=160, c=document.createElement('canvas'); c.width=S; c.height=S; const x=c.getContext('2d'); x.fillStyle='#fff'; x.fillRect(0,0,S,S);
  const r=Math.min(S/im.width,S/im.height); const w=im.width*r, h=im.height*r; x.drawImage(im,(S-w)/2,(S-h)/2,w,h); URL.revokeObjectURL(url);
  let d=c.toDataURL('image/webp',.72); if(!/^data:image\/webp/.test(d)) d=c.toDataURL('image/jpeg',.7); return d;
}
function imgBind(p,key,done){
  const f=p.querySelector('.ifile'), st=p.querySelector('.ist'), act=p.querySelector('.iact'), pv=p.querySelector('.ipv'); let data='';
  f.addEventListener('change',async()=>{ const file=f.files&&f.files[0]; if(!file) return;
    try{ data=await shrinkImg(file); pv.innerHTML=`<img class="phimg" style="float:none;width:80px;height:80px;object-fit:cover" src="${data}" alt="">`; st.textContent='معاينة ('+Math.max(1,Math.round(data.length*0.75/1024))+' KB). اعتمدها لتظهر للجميع.'; act.classList.remove('hidden'); }
    catch(e){ st.textContent=String(e&&e.message||e); }
  });
  p.querySelector('.icancel').addEventListener('click',()=>{ data=''; f.value=''; act.classList.add('hidden'); st.textContent=''; pv.innerHTML=hasImg(key)?phTag(key).replace('class="phimg"','class="phimg" style="float:none;width:80px;height:80px"'):'<span class="hint">لا صورة</span>'; });
  p.querySelector('.iok').addEventListener('click',async()=>{ if(!data) return; const b=p.querySelector('.iok'); b.disabled=true; b.textContent='…';
    try{ const ok=await run('setItemImg',PIN,SUP.code,key,data); if(!ok) throw new Error('ما انحفظت الصورة'); PH[String(key)]=data; toast('تم اعتماد الصورة ✓'); done&&done(); }
    catch(e){ b.disabled=false; b.textContent='اعتماد'; toast(String(e&&e.message||e).replace(/^Error:\s*/,'').slice(0,70)); } });
}
['skQ','skNo','skCat'].forEach(id=>$(id).addEventListener(id==='skQ'?'input':'change',()=>{ SKQ.n=30; skRender(); }));
$('mlSeg').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{ $('mlSeg').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b)); $('mlSku').classList.toggle('hidden',b.dataset.k!=='sku'); $('mlNew').classList.toggle('hidden',b.dataset.k!=='new'); }));
function mslImgBind(){ $('msList').querySelectorAll('[data-mimg]').forEach(b=>b.addEventListener('click',()=>{ const x=MS[+b.dataset.mimg], card=b.closest('.item'); let p=card.querySelector('.skp'); if(p){ p.remove(); return; } p=document.createElement('div'); p.className='skp'; p.innerHTML=imgPanel('NEW-'+x.code,[]); card.appendChild(p); imgBind(p,'NEW-'+x.code,()=>{ renderMsl(); }); })); 
}

/* ---- New SKU requests (supervisor + manager) ---- */
let RQ=[], RQV='p';
const isMgr=()=>SUP&&SUP.region==='all';
function mlRole(){
  const m=isMgr(); $('mlSeg').classList.toggle('hidden',!m);
  const card=$('phSku')&&$('phSku').closest('.card'); if(card) card.classList.toggle('hidden',!m);
  $('lgTog').classList.toggle('hidden',!m); $('naBtn').classList.toggle('hidden',!m); if(!m) $('naPanel').classList.add('hidden');
  if(!m){ $('mlSku').classList.add('hidden'); $('mlNew').classList.remove('hidden'); }
}
async function rqLoad(){
  $('rqCount').textContent='جارِ التحميل…';
  try{ RQ=await run('listReqs',PIN,SUP.code)||[]; rqRender(); }
  catch(e){ $('rqCount').textContent='تعذّر التحميل: '+String(e&&e.message||e).replace(/^Error:\s*/,'').slice(0,70); }
}
function rqGroups(){
  const g=new Map(); RQ.forEach(r=>{ const k=r.code; if(!g.has(k)) g.set(k,[]); g.get(k).push(r); });
  return [...g.values()].map(L=>{ const pend=L.filter(x=>x.status==='pending'); return {code:L[0].code,L,pend,st:pend.length?'pending':(L.some(x=>x.status==='approved')?'approved':'rejected')}; });
}
function rqRender(){
  const gs=rqGroups().filter(g=>RQV==='a'||g.st==='pending');
  const np=rqGroups().filter(g=>g.st==='pending').length;
  $('rqCount').textContent=np?np+' بانتظار':'';
  if(!gs.length){ $('rqList').innerHTML='<div class="empty">ما فيه طلبات.</div>'; return; }
  const cats=[...new Set(ITEMS.map(i=>i.cat).filter(Boolean))].sort((a,b)=>String(a).localeCompare(String(b)));
  const stl={pending:'<span class="badge s-warn" style="padding:0 8px">بانتظار</span>',approved:'<span class="badge s-ok" style="padding:0 8px">معتمد</span>',rejected:'<span class="badge s-exp" style="padding:0 8px">مرفوض</span>'};
  $('rqList').innerHTML=gs.map((g,i)=>{
    const f=g.L[0], isNew=!f.sku, names=[...new Set(g.L.map(x=>x.name).filter(Boolean))].sort((a,b)=>b.length-a.length), best=names[0]||f.desc||'', who=[...new Set(g.L.map(x=>x.promoter))];
    const head=`<div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><span class="hint">${g.L.length>1?g.L.length+' تقارير · ':''}${esc(who.slice(0,3).join('، '))}${who.length>3?' …':''}</span>${stl[g.st]}</div>`;
    if(g.st!=='pending'){
      const sk=isNew?'NEW-'+g.code:f.sku;
      return `<div class="item" data-g="${i}" style="display:block;padding:10px">${head}<div style="font-weight:700;margin-top:4px;direction:ltr;text-align:right;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(best)}</div><div class="hint" dir="ltr" style="text-align:right">${esc(g.code)}${g.st==='approved'?' · SKU '+esc(sk):''}</div>${g.st==='approved'&&isMgr()?`<button class="btn sec rqimg" data-sku="${esc(sk)}" style="margin-top:6px;padding:6px 14px;font-size:14px">📷 صورة</button>`:''}</div>`;
    }
    return `<div class="item" data-g="${i}" style="display:block;padding:10px">${head}
      <div class="row" style="margin-top:6px"><div><label class="hint">الباركود</label><input value="${esc(g.code)}" readonly dir="ltr" style="text-align:left"></div><div><label class="hint">النوع</label><select data-f="kind">${['حبة','أوتر','كرتون'].map(k=>`<option ${k===(f.kind||'حبة')?'selected':''}>${k}</option>`).join('')}</select></div></div>
      ${isNew?`<label class="hint">اسم الصنف</label><input data-f="name" value="${esc(best)}" style="direction:ltr;text-align:left;text-transform:uppercase">${names.length>1?`<div class="chips">${names.slice(1,4).map(n=>`<button class="chip" data-alt="${esc(n)}" style="direction:ltr">${esc(n)}</button>`).join('')}</div>`:''}
      <div class="row" style="margin-top:6px"><div><label class="hint">الفئة</label><select data-f="cat"><option value="">جديد (بدون)</option>${cats.map(c=>`<option>${esc(c)}</option>`).join('')}</select></div><div><label class="hint">الاسم العربي</label><input data-f="ar" maxlength="80"></div></div>`:`<div class="hint" style="margin-top:6px">يضاف الباركود للصنف: <b dir="ltr">${esc(f.desc||f.sku)}</b></div>`}
      <div style="display:flex;gap:8px;margin-top:10px"><button class="btn" data-ok="${i}" style="flex:1">موافقة</button><button class="del" data-no="${i}" style="padding:6px 14px;font-size:14px">رفض</button></div></div>`;
  }).join('');
  const gv=i=>gs[+i];
  $('rqList').querySelectorAll('[data-alt]').forEach(c=>c.addEventListener('click',()=>{ c.closest('.item').querySelector('[data-f=name]').value=c.dataset.alt; }));
  $('rqList').querySelectorAll('[data-ok]').forEach(b=>b.addEventListener('click',async()=>{
    const g=gv(b.dataset.ok), card=b.closest('.item'), v=k=>{ const e=card.querySelector('[data-f='+k+']'); return e?e.value.trim():''; };
    const e={kind:v('kind'),name:v('name').toUpperCase(),cat:v('cat'),ar:v('ar')};
    if(!g.L[0].sku&&e.name.length<3){ toast('اسم الصنف قصير'); return; }
    b.disabled=true; b.textContent='…';
    try{ await run('decideReq',PIN,SUP.code,g.pend[0].id,true,e);
      if(!g.L[0].sku&&!ITEMS.some(x=>x.sku==='NEW-'+g.code)){ const it={cat:e.cat||'جديد',sku:'NEW-'+g.code,desc:e.name,cs:e.kind==='كرتون'?g.code:'',ou:e.kind==='أوتر'?g.code:'',pc:e.kind==='حبة'?g.code:'',ar:e.ar}; ITEMS.push(it); if(e.ar) ARN.set(it.sku,e.ar); }
      toast('تمت الموافقة ✓'+(g.pend.length>1?' ('+g.pend.length+' تقارير)':'')); await rqLoad(); skInit(); }
    catch(er){ b.disabled=false; b.textContent='موافقة'; toast(String(er&&er.message||er).replace(/^Error:\s*/,'').slice(0,70)); rqLoad(); }
  }));
  $('rqList').querySelectorAll('[data-no]').forEach(b=>b.addEventListener('click',()=>{
    const card=b.closest('.item'); let p=card.querySelector('.rqrs'); if(p){ p.remove(); return; }
    const g=gv(b.dataset.no); p=document.createElement('div'); p.className='rqrs'; p.style.cssText='margin-top:10px;padding:8px;border:1px solid var(--bd2);border-radius:10px';
    const why=['الباركود غير صحيح','الصنف موجود مسبقاً','الاسم غير واضح','بيانات ناقصة'];
    p.innerHTML=`<label class="hint">سبب الرفض (مطلوب، يصل للمروّج)</label><textarea class="rqwhy" maxlength="300" rows="2" placeholder="اكتب السبب…" style="width:100%"></textarea><div class="chips">${why.map(w=>`<button type="button" class="chip" data-w="${esc(w)}">${esc(w)}</button>`).join('')}</div><div style="display:flex;gap:8px;margin-top:8px"><button type="button" class="del rqrok" style="flex:1;padding:8px 14px">تأكيد الرفض</button><button type="button" class="btn ghost rqrx" style="padding:8px 14px">إلغاء</button></div>`;
    card.appendChild(p); const ta=p.querySelector('.rqwhy'); ta.focus();
    p.querySelectorAll('[data-w]').forEach(c=>c.addEventListener('click',()=>{ ta.value=c.dataset.w; }));
    p.querySelector('.rqrx').addEventListener('click',()=>p.remove());
    const ok=p.querySelector('.rqrok'); ok.addEventListener('click',async()=>{ const why=ta.value.trim(); if(!why){ toast('اكتب سبب الرفض'); return; } ok.disabled=true; ok.textContent='…';
      try{const result=await run('msgRejectBatch',SUP.code,g.pend.map(x=>x.id),why);if(result?.status!=='rejected'||result.reason_saved!==true||result.count!==g.pend.length)throw Error('ما تأكّد حفظ الرفض والسبب لكل الطلبات');}
      catch(er){ok.disabled=false;ok.textContent='تأكيد الرفض';toast(errMsg(er));return;}
      toast('تم الرفض وحُفظ السبب في صندوق كل صاحب طلب'); await rqLoad(); });
  }));
  $('rqList').querySelectorAll('.rqimg').forEach(b=>b.addEventListener('click',()=>{ const card=b.closest('.item'); let p=card.querySelector('.skp'); if(p){ p.remove(); return; } p=document.createElement('div'); p.className='skp'; p.innerHTML=imgPanel(b.dataset.sku,[]); card.appendChild(p); imgBind(p,b.dataset.sku,()=>rqRender()); }));
}
$('rqReload').addEventListener('click',rqLoad);
$('rqSeg').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{ RQV=b.dataset.k; $('rqSeg').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b)); rqRender(); }));
$('lgTog').addEventListener('click',()=>{ const h=$('mlLegacy').classList.toggle('hidden'); $('lgTog').textContent=h?'سجل قديم ▾':'سجل قديم ▴'; });


/* ---- Add a new item directly (admin) ---- */
function naCats(){ const cats=[...new Set(ITEMS.map(i=>i.cat).filter(Boolean))].sort((a,b)=>String(a).localeCompare(String(b))); $('naCat').innerHTML='<option value="">جديد (بدون)</option>'+cats.map(c=>`<option>${esc(c)}</option>`).join(''); }
function naCheck(){
  const raw=$('naEn').value, nm=raw.toUpperCase().replace(/\s+/g,' ').trim(), ar=$('naAr').value.trim();
  const pc=$('naPc').value.replace(/\D/g,''), ou=$('naOu').value.replace(/\D/g,''), cs=$('naCs').value.replace(/\D/g,'');
  let err='';
  if(!nm) err=''; else if(ARX.test(raw)) err='اكتب الاسم بالإنجليزي فقط';
  else if(/[^A-Z0-9 &\x27.\-+\/%()]/.test(nm)) err='اكتب الاسم بالإنجليزي فقط';
  else if(nm.replace(/[^A-Z]/g,'').length<3) err='الاسم قصير';
  else if([pc,ou,cs].some(x=>x&&!/^\d{6,14}$/.test(x))) err='الباركود غير صحيح (6 إلى 14 رقم)';
  else if(!pc&&!ou&&!cs) err='أدخل باركود واحد على الأقل';
  else if(ITEMS.some(it=>String(it.desc).toUpperCase().replace(/\s+/g,' ').trim()===nm)) err='الصنف موجود في القائمة';
  else { const used=[pc,ou,cs].find(x=>x&&CODE.has(x)&&CODE.get(x).length); if(used) err='الباركود مسجّل مسبقاً'; }
  const ok=!!nm&&!err;
  $('naMsg').className=err?'hint err':'hint'; $('naMsg').textContent=err; $('naGo').disabled=!ok;
  return ok?{name:nm,ar,pc,ou,cs}:null;
}
let NAIMG='';
$('naFile').addEventListener('change',async()=>{ const f=$('naFile').files&&$('naFile').files[0]; if(!f) return;
  try{ NAIMG=await shrinkImg(f); $('naPv').innerHTML=`<img class="phimg" style="float:none;width:80px;height:80px;object-fit:cover" src="${NAIMG}" alt="">`; }
  catch(e){ NAIMG=''; $('naMsg').className='hint err'; $('naMsg').textContent=String(e&&e.message||e); } });

document.querySelectorAll('.naScan').forEach(f=>f.addEventListener('change',async()=>{
  const file=f.files&&f.files[0]; f.value=''; if(!file) return; const tgt=$(f.dataset.t);
  $('naMsg').className='hint'; $('naMsg').textContent='جارِ قراءة الباركود…';
  try{
    const img=await loadImg(file); const code=await decodeImage(img); URL.revokeObjectURL(img.src);
    if(!code){ $('naMsg').className='hint err'; $('naMsg').textContent='ما قدرنا نقرأ الباركود. صوّره قريب وواضح، أو اكتب الرقم.'; return; }
    const g=parseGS1(code); const v=(g&&g.gtin)?g.gtin.replace(/^0/,''):(String(code).replace(/\D/g,'')||'');
    if(!v){ $('naMsg').className='hint err'; $('naMsg').textContent='ما قدرنا نقرأ الباركود. اكتب الرقم.'; return; }
    tgt.value=v; if(navigator.vibrate) try{navigator.vibrate(60);}catch(_){} naCheck();
  }catch(e){ $('naMsg').className='hint err'; $('naMsg').textContent='تعذّر قراءة الصورة، حاول مرة أخرى أو اكتب الرقم.'; }
}));
$('naBtn').addEventListener('click',()=>{ const h=$('naPanel').classList.toggle('hidden'); if(!h){ naCats(); naCheck(); $('naEn').focus(); } });
['naEn','naAr','naPc','naOu','naCs'].forEach(id=>$(id).addEventListener('input',naCheck));
$('naGo').addEventListener('click',async()=>{
  const v=naCheck(); if(!v) return; const cat=$('naCat').value;
  const b=$('naGo'); b.disabled=true; b.textContent='…';
  const row={name:v.name,ar:v.ar,cat,pc:v.pc,ou:v.ou,cs:v.cs};
  try{
    const d=await run('itemsImport',PIN,SUP.code,[row],false);
    if(!d||d.new!==1){ $('naMsg').className='hint err'; $('naMsg').textContent=d&&d.conflict?'الباركود مسجّل مسبقاً لصنف آخر':(d&&d.invalid?'تحقق من الاسم والباركود':'الصنف موجود مسبقاً'); b.textContent='إضافة الصنف'; return; }
    await run('itemsImport',PIN,SUP.code,[row],true);
    const sku='NEW-'+(v.pc||v.cs||v.ou), it={cat:cat||'جديد',sku,desc:v.name,cs:v.cs,ou:v.ou,pc:v.pc,ar:v.ar};
    ITEMS.push(it); if(v.ar) ARN.set(sku,v.ar); const i=ITEMS.length-1; [v.pc,v.ou,v.cs].filter(Boolean).forEach(c=>{ if(!CODE.has(c)) CODE.set(c,[]); CODE.get(c).push(i); });
    let pm=''; if(NAIMG){ try{ const ok=await run('setItemImg',PIN,SUP.code,sku,NAIMG); if(ok) PH[String(sku)]=NAIMG; else pm=' (الصورة ما انحفظت)'; }catch(e){ pm=' (الصورة ما انحفظت)'; } }
    NAIMG=''; $('naFile').value=''; $('naPv').innerHTML='<span class="hint">لا صورة</span>';
    toast('تمت إضافة الصنف ✓'+pm); ['naEn','naAr','naPc','naOu','naCs'].forEach(id=>$(id).value=''); $('naPanel').classList.add('hidden'); b.textContent='إضافة الصنف'; skInit();
  }catch(e){ $('naMsg').className='hint err'; $('naMsg').textContent=String(e&&e.message||e).replace(/^Error:\s*/,'').slice(0,70); b.textContent='إضافة الصنف'; b.disabled=false; }
});

/* ---- Excel bulk import (admin) ---- */
const IMH={sku:['sku','كود','كودالصنف','رقمالصنف'],name:['itemname','name','اسمالصنف','الصنف','وصفالصنف','description'],ar:['arabicname','namear','namear','الاسمالعربي','اسمعربي','عربي'],cat:['category','cat','الفئة','فئة'],cs:['cartonbarcode','carton','cartonbc','باركودالكرتون','الكرتون','كرتون'],ou:['outerbarcode','outer','outerbc','باركودالاوتر','باركودالأوتر','الاوتر','الأوتر','اوتر','أوتر'],pc:['piecebarcode','piece','piecebc','barcode','باركودالحبة','الحبة','حبة','الباركود','باركود'],img:['imagelink','image','link','رابطالصورة','رابط','الصورة']};
const imKey=h=>String(h||'').toLowerCase().replace(/[\s_\-.:]/g,'');
function imMap(hdr){ const m={}; hdr.forEach((h,i)=>{ const k=imKey(h); for(const f in IMH) if(m[f]===undefined&&IMH[f].includes(k)) m[f]=i; }); return m; }
const imVal=v=>{ if(v==null) return ''; if(typeof v==='object'){ if(v.text!=null) return String(v.text).trim(); if(v.result!=null) return String(v.result).trim(); if(v.richText) return v.richText.map(x=>x.text).join('').trim(); return ''; } return String(v).trim(); };
function imCsv(t){ const rows=[]; let r=[],c='',q=false; for(let i=0;i<t.length;i++){ const ch=t[i]; if(q){ if(ch==='"'){ if(t[i+1]==='"'){ c+='"'; i++; } else q=false; } else c+=ch; } else if(ch==='"') q=true; else if(ch===','||ch===';'||ch==='\t'){ r.push(c); c=''; } else if(ch==='\n'){ r.push(c); rows.push(r); r=[]; c=''; } else if(ch!=='\r') c+=ch; } if(c||r.length){ r.push(c); rows.push(r); } return rows; }
async function imRead(file){
  if(/\.csv$/i.test(file.name)) return imCsv(await file.text());
  await loadExcelJS(); const wb=new ExcelJS.Workbook(); await wb.xlsx.load(await file.arrayBuffer()); const ws=wb.worksheets[0]; const rows=[]; ws.eachRow({includeEmpty:false},row=>{ const a=[]; row.eachCell({includeEmpty:true},(c,n)=>{ a[n-1]=imVal(c.value); }); rows.push(a); }); return rows;
}
function imBuild(rows){
  const hdr=rows[0]||[], m=imMap(hdr); const need=['name','sku','cs','ou','pc'].some(f=>m[f]!==undefined);
  if(!need) return {err:'ما لقيت أعمدة معروفة في الصف الأول'};
  const out=[]; rows.slice(1).forEach(r=>{ const o={}; for(const f in m) o[f]=imVal(r[m[f]]); if(Object.values(o).some(x=>x)) out.push(o); });
  // merge rows that share a sku or barcode, keep the fullest value per field
  const keys=o=>[o.sku&&'s'+o.sku,o.cs&&'b'+o.cs,o.ou&&'b'+o.ou,o.pc&&'b'+o.pc].filter(Boolean);
  const grp=[]; const idx=new Map(); let merged=0;
  out.forEach(o=>{ let g=null; for(const k of keys(o)) if(idx.has(k)){ g=idx.get(k); break; }
    if(g){ merged++; for(const f in o) if(String(o[f]).length>String(g[f]||'').length) g[f]=o[f]; } else { g=Object.assign({},o); grp.push(g); }
    keys(g).forEach(k=>idx.set(k,g)); });
  return {rows:grp,total:out.length,merged,cols:Object.keys(m)};
}
let IM=null;
function imShow(r){
  const lst=(t,a)=>a&&a.length?`<details style="margin-top:4px"><summary class="hint">${t}</summary><div class="hint" dir="ltr" style="text-align:left;white-space:pre-wrap">${a.map(esc).join('\n')}</div></details>`:'';
  $('imOut').innerHTML=`<div style="display:flex;flex-wrap:wrap;gap:6px"><span class="chip">جديد: <b>${r.new}</b></span><span class="chip">تحديث (تعبئة فارغ): <b>${r.upd}</b></span><span class="chip">بدون تغيير: <b>${r.same}</b></span>${r.nocat?`<span class="chip" style="border-color:var(--orange)">بدون فئة: <b>${r.nocat}</b></span>`:''}${r.conflict?`<span class="chip" style="border-color:var(--red)">تعارض: <b>${r.conflict}</b></span>`:''}${r.invalid?`<span class="chip" style="border-color:var(--red)">غير صالح: <b>${r.invalid}</b></span>`:''}${IM.merged?`<span class="chip">مكرر دُمج: <b>${IM.merged}</b></span>`:''}</div>
  ${r.img?`<div class="hint" style="margin-top:6px">${r.img} رابط صورة بالملف: ما يتعالج هنا، أرسل الملف لي وأنزلها وأصغرها.</div>`:''}
  ${lst('أصناف جديدة (أول 20)',r.s_new)}${lst('تحديثات (أول 20)',r.s_upd)}${lst('بدون فئة (تنضاف بفئة «جديد»)',r.s_nocat)}${lst('تعارض باركود (تتجاهل)',r.s_conf)}${lst('غير صالح (تتجاهل)',r.s_inv)}
  ${r.new+r.upd?`<button class="btn" id="imGo" style="width:100%;margin-top:10px">تطبيق (${r.new+r.upd})</button>`:'<div class="hint" style="margin-top:8px">ما فيه شي يتطبق.</div>'}`;
  const go=$('imGo'); if(go) go.addEventListener('click',async()=>{ go.disabled=true; go.textContent='…';
    try{ const a=await run('itemsImport',PIN,SUP.code,IM.rows,true); toast('تم التطبيق ✓ جديد '+a.new+' · تحديث '+a.upd); $('imOut').innerHTML='<div class="hint">تم. جارِ تحديث القائمة…</div>'; setTimeout(()=>location.reload(),1200); }
    catch(e){ go.disabled=false; go.textContent='تطبيق'; toast(String(e&&e.message||e).replace(/^Error:\s*/,'').slice(0,70)); } });
}
$('imBtn').addEventListener('click',()=>{ $('imPanel').classList.toggle('hidden'); });
$('imFile').addEventListener('change',async()=>{
  const f=$('imFile').files&&$('imFile').files[0]; if(!f) return; $('imOut').innerHTML='<div class="hint">جارِ القراءة…</div>';
  try{ const rows=await imRead(f); const b=imBuild(rows); if(b.err){ $('imOut').innerHTML='<div class="hint">'+esc(b.err)+'</div>'; return; }
    if(b.rows.length>2000){ $('imOut').innerHTML='<div class="hint">الملف أكثر من 2000 صنف، قسّمه.</div>'; return; }
    IM=b; const r=await run('itemsImport',PIN,SUP.code,b.rows,false); imShow(r); }
  catch(e){ $('imOut').innerHTML='<div class="hint">'+esc(String(e&&e.message||e).slice(0,90))+'</div>'; }
  $('imFile').value='';
});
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
$('sdLogout').addEventListener('click',()=>{ supLogout(true); toast('تم تسجيل الخروج'); });

// ---- sign-in input cleaning (paste-safe) ----
const _ad=t=>String(t==null?'':t).replace(/[\u0660-\u0669]/g,c=>c.charCodeAt(0)-0x660).replace(/[\u06F0-\u06F9]/g,c=>c.charCodeAt(0)-0x6F0);
function cleanLogin(v){ const t=String(v==null?'':v).replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff\u00a0]/g,' '); const m=t.match(/[A-Za-z0-9._%+\-]+@[A-Za-z0-9\-]+(?:\.[A-Za-z0-9\-]+)*\.[A-Za-z]{2,}/); return m?m[0].toLowerCase():t.replace(/\s/g,''); }
function cleanOtp(v){ let t=_ad(v).replace(/(\d)[\s\-\u066c,.]+(?=\d)/g,'$1'); const m=t.match(/(?:^|\D)(\d{6})(?!\d)/); if(m) return m[1]; return t.replace(/\D/g,'').slice(0,6); }
let slCodeV='';
// Emailed-code option: set MAIL_CODE_ON=true to show the button again (backend and sender stay deployed)
const MAIL_CODE_ON=false;
if(!MAIL_CODE_ON) $('slSend').classList.add('hidden');
$('slSend').addEventListener('click',async()=>{
  if(!MAIL_CODE_ON) return;
  const code=cleanLogin($('slCode').value); $('slErr').textContent='';
  if(!code) return $('slErr').textContent='اكتب إيميلك';
  if(!/@/.test(code)) return $('slErr').textContent='اكتب إيميلك (مو الرمز) لإرسال رمز التحقق';
  const b=$('slSend'); b.disabled=true; b.textContent='جارِ الإرسال…';
  try{ const r=await run('supOtpStart',PIN,code);
    if(!r||!r.ok){ $('slErr').textContent='❌ تأكد من الإيميل'; return; }
    slCodeV=code; $('slSentTo').textContent=(r.wait?'الرمز أُرسل قبل شوي، انتظر دقيقة قبل إعادة الإرسال. ':'')+'✓ أرسلنا رمز التحقق إلى '+r.to+' (صالح 10 دقائق، شوف الرسائل غير المرغوبة)';
    $('slStep1').classList.add('hidden'); $('slStep2').classList.remove('hidden'); $('slOtp').value=''; $('slOtp').focus();
  }catch(e){ $('slErr').textContent=String(e&&e.message||e).replace(/^Error:\s*/,'').slice(0,90)||'تعذّر الإرسال — تأكد من النت'; }
  finally{ b.disabled=false; b.textContent='إرسال رمز التحقق على إيميلي'; }
});

$('slCode').addEventListener('input',()=>{ const v=$('slCode').value, c=cleanLogin(v); if(c!==v && /@/.test(c)) $('slCode').value=c; });
$('slOtp').removeAttribute('maxlength');
$('slOtp').addEventListener('input',()=>{ const v=$('slOtp').value, c=cleanOtp(v); if(c!==v) $('slOtp').value=c; });
$('slOtp').addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); $('slVerify').click(); }});
$('slCode').addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); (MAIL_CODE_ON?$('slSend'):$('slHave')).click(); }});
$('slHave').addEventListener('click',()=>{
  const code=cleanLogin($('slCode').value); $('slErr').textContent='';
  if(!code) return $('slErr').textContent='اكتب رمز المشرف أول';
  slCodeV=code; $('slSentTo').textContent='اكتب رمز التحقق اللي وصلك من المشرف (صالح 10 دقائق)';
  $('slStep1').classList.add('hidden'); $('slStep2').classList.remove('hidden'); $('slOtp').value=''; $('slOtp').focus();
});
$('slPassGo').addEventListener('click',()=>{
  const code=cleanLogin($('slCode').value); $('slErr').textContent='';
  if(!code) return $('slErr').textContent='اكتب رمز المشرف أول';
  slCodeV=code; $('slStep1').classList.add('hidden'); $('slStep3').classList.remove('hidden'); $('slPass').value=''; $('slPass').focus();
});
$('slBack3').addEventListener('click',()=>{ $('slStep3').classList.add('hidden'); $('slStep1').classList.remove('hidden'); $('slErr').textContent=''; });
$('slPassEye').addEventListener('click',()=>{ const p=$('slPass'), on=p.style.webkitTextSecurity==='none'; p.style.webkitTextSecurity=on?'disc':'none'; p.style.textSecurity=on?'disc':'none'; $('slPassEye').textContent=on?'👁 إظهار':'🙈 إخفاء'; });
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
$('spwToggle').addEventListener('click',()=>$('spwCard').classList.toggle('hidden'));
$('spwSave').addEventListener('click',async()=>{
  const o=$('spwOld').value, a=$('spwNew').value, b2=$('spwNew2').value, m=$('spwMsg'); m.textContent=''; m.className='hint';
  if(!o) return m.textContent='اكتب كلمة المرور الحالية';
  if(a.length<8) return m.textContent='لازم 8 خانات على الأقل';
  if(a!==b2) return m.textContent='الكلمتين مو متطابقة';
  const bt=$('spwSave'); bt.disabled=true;
  try{ const r=await run('supChangePw',PIN,SUP.code,o,a);
    if(r&&r.ok){ $('spwOld').value=''; $('spwNew').value=''; $('spwNew2').value=''; m.className='hint ok'; m.textContent='✓ تم تغيير كلمة المرور'; toast('تم تغيير كلمة المرور ✓'); }
    else m.textContent=r&&r.reason==='wrong'?'كلمة المرور الحالية غير صحيحة':r&&r.reason==='locked'?'محاولات كثيرة، جرّب بعد 15 دقيقة':r&&r.reason==='short'?'لازم 8 خانات على الأقل':'تعذر الحفظ، سجّل دخول من جديد';
  }catch(e){ m.textContent='تعذر الحفظ، حاول مرة ثانية'; }
  finally{ bt.disabled=false; }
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
  const otp=cleanOtp($('slOtp').value); $('slErr').textContent='';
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
const PR_OPEN=new Set(), PR_REMOVALS=new Map();
function prConfirm(title,text,action,typed='',copy=null){
  if(document.querySelector('.prGuard[open]'))return Promise.resolve(false);
  const opener=document.activeElement;
  const d=document.createElement('dialog'); d.className='prGuard';if(copy){d.classList.add('prDestructive');d.dir=LANG==='en'?'ltr':'rtl';d.translate=false;}
  const form=document.createElement('form'); form.method='dialog';
  const h=document.createElement('h2'); h.textContent=title; h.id='pr-guard-title'; d.setAttribute('aria-labelledby',h.id);
  const p=document.createElement('p'); p.textContent=text;
  const footer=document.createElement('footer');
  const cancel=document.createElement('button'); cancel.type='button'; cancel.className='btn sec'; cancel.textContent=copy?.cancel||'إلغاء';
  const ok=document.createElement('button'); ok.className='del'; ok.value='confirm'; ok.textContent=action;
  form.append(h,p); footer.append(cancel,ok);
  let input;
  const clean=v=>String(v).trim().normalize('NFC');
  const matches=()=>!typed||!!input&&(copy?.match?copy.match(clean(input.value)):clean(input.value)===clean(typed));
  if(typed){const label=document.createElement('label'); label.textContent=copy?.label||'اكتب الاسم كما يظهر:'; input=document.createElement('input'); input.type='text'; input.autocomplete='off'; input.spellcheck=false; input.maxLength=120; input.required=true; ok.disabled=true; label.append(input); form.append(label);
    input.addEventListener('input',()=>{ok.disabled=!matches();});}
  form.addEventListener('submit',e=>{if(ok.disabled||!matches())e.preventDefault();});
  cancel.addEventListener('click',()=>d.close('cancel'));
  form.append(footer); d.append(form); document.body.append(d);
  return new Promise(resolve=>{
    const mark={};let hasBack=false,backdropDown=false;
    const back=()=>{hasBack=false;if(d.open)d.close('cancel');};
    const outside=e=>{const r=d.getBoundingClientRect();return e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom);};
    if(copy){
      d.addEventListener('pointerdown',e=>{backdropDown=outside(e);});
      d.addEventListener('click',e=>{if(backdropDown&&outside(e))d.close('cancel');backdropDown=false;});
      d.addEventListener('cancel',e=>{e.preventDefault();d.close('cancel');});
      try{mark.prGuard=crypto.randomUUID();history.pushState({...history.state,...mark},'');hasBack=true;window.addEventListener('popstate',back,{once:true});}catch(_){}
    }
    d.addEventListener('close',()=>{const chosen=d.returnValue==='confirm'&&!ok.disabled&&matches();window.removeEventListener('popstate',back);
      if(hasBack&&history.state?.prGuard===mark.prGuard)history.back();
      d.remove();if(opener?.isConnected)opener.focus({preventScroll:true});resolve(chosen);
    },{once:true});d.showModal();(input||cancel).focus();
  });
}
function prUndoRemoval(p,market,button){
  const session=SUP, sessionCode=session?.code, viewing=JSON.stringify(VA()), key=JSON.stringify([p.emp,market]);
  if(!sessionCode||PR_REMOVALS.has(key))return;
  PR_REMOVALS.set(key,true);
  let shelf=document.querySelector('.prUndoShelf');
  if(!shelf){shelf=document.createElement('aside');shelf.className='prUndoShelf';shelf.setAttribute('aria-label','إجراءات قابلة للتراجع');document.body.append(shelf);}
  const row=document.createElement('div'); row.className='prUndoRow';
  const desc=document.createElement('span'); desc.setAttribute('role','status'); desc.textContent='إزالة '+market+' خلال 5 ثوانٍ';
  const undo=document.createElement('button'); undo.type='button'; undo.textContent='تراجع'; row.append(desc,undo); shelf.append(row);
  button.disabled=true; button.textContent='…';
  const restore=()=>{PR_REMOVALS.delete(key); row.remove(); if(button.isConnected){button.disabled=false;button.textContent='×';}};
  const timer=setTimeout(async()=>{row.remove();
    if(SUP!==session||SUP?.code!==sessionCode||JSON.stringify(VA())!==viewing||!PR.some(x=>x.emp===p.emp&&String(x.mk||'').split('|').map(z=>z.trim()).includes(market))){restore();if(SUP===session&&!button.isConnected)renderProm();return;}
    try{const mk=await run('removePromMarket',PIN,SUP.code,p.emp,market); const fresh=PR.find(x=>x.emp===p.emp); if(fresh)fresh.mk=(mk||[]).join(' | '); restore(); if(SUP===session){renderProm();toast('تمت إزالة السوق من '+p.name);} }
    catch(e){restore(); if(SUP===session){renderProm();toast(errMsg(e));}}
  },5000);
  undo.addEventListener('click',()=>{clearTimeout(timer);restore(); if(!button.isConnected&&SUP===session)renderProm(); if(button.isConnected)button.focus();toast('تم التراجع');},{once:true});
}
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
  const rows=VF(PR); set('prFSup',rows.map(p=>p.sup),'كل المشرفين'); set('prFCity',rows.map(p=>p.city),'كل المدن');
}
function renderProm(){
  const q=norm($('prSearch').value);
  fillPrFlt(); const fs=$('prFSup').value, fc=$('prFCity').value;
  const list=VF(PR).filter(p=>(!q||norm([p.name,p.emp,p.city,p.sup].join(' ')).includes(q))&&(!fs||p.sup===fs)&&(!fc||p.city===fc)).sort((a,b)=>String(a.name).localeCompare(String(b.name),'ar'));
  $('prCount').textContent='('+list.length+')';
  const isAll=SUP&&SUP.region==='all'&&!VA(), sups=supList();
  const ywMarkets=v=>String(v||'').split('|').map(m=>m.trim()).filter(Boolean);
  const ywPrimary=isAll?new Set(PR.flatMap(z=>{const cv=new Set(ywMarkets(z.cov));return ywMarkets(z.mk).filter(m=>!cv.has(m));})):null;
  $('prBulk').classList.toggle('hidden',!isAll); PRV=list;
  $('prList').innerHTML=list.map(p=>{ const off=p.status==='موقوف'; return `<div class="ent prCard" data-off="${off?1:0}" data-emp="${esc(p.emp)}" style="${off?'opacity:.6':''}">
    ${isAll?`<label class="prCheck"><input type="checkbox" class="prChk" aria-label="تحديد ${esc(p.name)}" ${PRSEL.has(p.emp)?'checked':''}></label>`:''}
    <div style="flex:1;min-width:0">
      <button type="button" class="prSummary" title="تفاصيل الحساب" aria-expanded="${PR_OPEN.has(p.emp)}"><span class="prSummaryTop"><b class="prName" translate="no">${esc(p.name)}</b><span class="prNow"><i aria-hidden="true"></i>${off?'موقوف':'نشط'}</span></span><span class="prLast">آخر تسجيل دخول: ${p.last?`<b dir="ltr">${esc(p.last)}</b>`:'<span class="prNever">لم يدخل بعد</span>'}</span></button>
      <div class="prSafeBar">
        <button type="button" class="btn ghost prShow">إظهار</button>
        <button type="button" class="btn sec prNew">رمز جديد</button>
      </div>
      <div class="prPanel" ${PR_OPEN.has(p.emp)?'':'hidden'}>
      <div class="m prIdentity">رقم <b>${esc(p.emp)}</b> · ${esc(p.city)}</div>
      <div class="prActivity"><div class="m">آخر استخدام: <b dir="ltr">${p.seen?esc(p.seen):'—'}</b></div></div>
      ${isAll?'<button class="btn ghost prRen" type="button">✎ تعديل الاسم</button>':''}
      ${isAll?`<div class="prRenBox hidden" style="display:flex;gap:6px;margin-top:6px"><input class="prRenIn" value="${esc(p.name)}" maxlength="80" style="flex:1;min-width:0"><button class="btn prRenOk" style="padding:6px 12px">حفظ</button><button class="btn sec prRenNo" style="padding:6px 12px">إلغاء</button></div>`:''}
      <section class="prMarkets">${(()=>{
        const pm=ywMarkets(p.mk), cvs=ywMarkets(p.cov);
        const ar=LANG!=='en', title=ar?'الأسواق المسندة':'Assigned markets';
        if(!pm.length)return `<div class="yw-heading">${title}</div><span class="hint">${ar?'لم يثبّت سوق بعد':'No assigned markets'}</span>`;
        const primary=pm.filter(m=>!cvs.includes(m)).length, qty=ar?(pm.length===1?'1 سوق':pm.length===2?'2 سوقان':pm.length+' أسواق'):(pm.length===1?'1 market':pm.length+' markets');
        const summary=primary===pm.length?(ar?'كلها أساسية':'All primary'):primary?(ar?`الأساسية: ${primary}`:`Primary: ${primary}`):'';
        const rows=pm.map(m=>{const cv=cvs.includes(m), neutral=cv&&ywPrimary&&!ywPrimary.has(m);
          const label=neutral?(ar?'مكلّف بالتغطية':'Assigned to cover'):(ar?'يغطيه عن زميل':'Covers for a colleague');
          return `<li class="yw-row"><b title="${esc(m)}">${esc(m)}</b>${cv?`<span data-role="coverage">${label}</span>`:''}</li>`;}).join('');
        const actions=pm.map(m=>{const cv=cvs.includes(m);return `<li class="yw-actions-row"><b title="${esc(m)}">${esc(m)}</b><div><button type="button" class="btn ghost prCv" data-m="${esc(m)}" data-c="${cv?1:0}">${cv?(ar?'تعيينه سوقًا أساسيًا':'Set as primary market'):(ar?'تعيينه للتغطية':'Assign for coverage')}</button><button type="button" class="btn ghost prMkX" aria-label="${ar?'إزالة':'Remove'} ${esc(m)}" data-m="${esc(m)}">${ar?'إزالة السوق':'Remove market'}</button></div></li>`;}).join('');
        return `<div class="yw-heading yw-summary"><span>${title} <small>(${qty})</small></span>${summary?`<small class="yw-primary-summary" data-role="primary">${summary}</small>`:''}</div><ul class="yw-rows">${rows}</ul><details class="yw-manage"><summary>${ar?'إدارة الأسواق':'Manage markets'}</summary><ul class="yw-rows">${actions}</ul></details>`;
      })()}</section>
      ${isAll?`<label class="prSupField"><span>${LANG==='en'?'Supervisor':'المشرف'}</span><select class="prSup">${['',...sups].map(s=>`<option value="${esc(s)}" ${s===p.sup?'selected':''}>${s?esc(s):'— بدون مشرف —'}</option>`).join('')}</select></label>`:''}
      <span class="prCodeLine">الرمز: <b class="prCode" style="font-size:18px;letter-spacing:2px;direction:ltr;display:inline-block">••••</b></span>
      <div class="prExtraActions">
        <button type="button" class="btn ghost prMore" aria-label="المزيد: ${esc(p.name)}" aria-expanded="false">المزيد</button>
        <div class="prMenuBox" hidden>
          <small class="prDangerTitle">${LANG==='en'?'Danger zone':'منطقة الخطر'}</small>
          <button type="button" class="btn ghost prSt">${off?'تفعيل':'إيقاف'}</button>
          ${isAll?'<button type="button" class="del prDel">حذف المروج</button>':''}
        </div>
      </div>
      </div>
    </div></div>`; }).join('') || '<div class="empty">لا يوجد مروجين.</div>';
  window.YAC?.list('prom');
  $('prList').querySelectorAll('.ent').forEach(el=>{
    const p=PR.find(x=>x.emp===el.dataset.emp); const codeEl=el.querySelector('.prCode');
    const panel=el.querySelector('.prPanel'), summary=el.querySelector('.prSummary'), more=el.querySelector('.prMore'), menu=el.querySelector('.prMenuBox');
    const detail=on=>{panel.hidden=!on; summary.setAttribute('aria-expanded',String(on)); on?PR_OPEN.add(p.emp):PR_OPEN.delete(p.emp);if(!on){menu.hidden=true;more.textContent='المزيد';more.setAttribute('aria-expanded','false');}};
    summary.addEventListener('click',()=>detail(panel.hidden));
    more.addEventListener('click',()=>{for(const other of $('prList').querySelectorAll('.prMenuBox:not([hidden])')){if(other!==menu){other.hidden=true;const trigger=other.parentElement.querySelector('.prMore');trigger.textContent='المزيد';trigger.setAttribute('aria-expanded','false');}}
      menu.hidden=!menu.hidden;more.textContent=menu.hidden?'المزيد':'إخفاء الإجراءات';more.setAttribute('aria-expanded',String(!menu.hidden));});
    el.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){menu.hidden=true;more.textContent='المزيد';more.setAttribute('aria-expanded','false');more.focus();}});

    if(VA()){for(const hidden of el.querySelectorAll('.prSafeBar,.prCodeLine,.prExtraActions,.yw-manage'))hidden.remove();return;}
    el.querySelector('.prShow').addEventListener('click',async e=>{ const b=e.target; const shown=b.textContent==='إخفاء';
      if(shown){ codeEl.textContent='••••'; b.textContent='إظهار'; return; }
      b.disabled=true;
      try{ if(!p.code){ const r=await run('promCodeGet',PIN,SUP.code,p.emp); if(r&&r.code) p.code=r.code; }
        if(!p.code){ b.disabled=false;
          const v=await acctSheet('رمز جديد — '+p.name,[],'نعم، أنشئ رمز جديد',true,'',`<div class="hint" style="line-height:1.7;color:#334">رمز <b>${esc(p.name)}</b> الحالي محفوظ مشفّر ولا يمكن عرضه. لإظهاره ننشئ رمزاً جديداً، والرمز القديم يتوقف فوراً ويخرج من جهازه. بعدها يظهر لك دائماً.</div>`);
          if(!v) return; b.disabled=true; p.code=await run('resetPromCode',PIN,SUP.code,p.emp); toast('تم إنشاء رمز جديد ✓'); }
        detail(true); codeEl.textContent=p.code; b.textContent='إخفاء';
      }catch(err){ toast(String(err&&err.message||err).replace(/^Error:\s*/,'').slice(0,70)); }
      finally{ b.disabled=false; } });
    const nb=el.querySelector('.prNew');
    nb.addEventListener('click',async()=>{
      if(!nb.classList.contains('arm')){ nb.classList.add('arm'); nb.textContent='تأكيد؟'; setTimeout(()=>{ if(!nb.disabled){nb.classList.remove('arm'); nb.textContent='رمز جديد';} },3000); return; }
      nb.disabled=true;
      try{ const c=await run('resetPromCode',PIN,SUP.code,p.emp); p.code=c; detail(true); codeEl.textContent=c; el.querySelector('.prShow').textContent='إخفاء'; toast('الرمز الجديد: '+c); }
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
    el.querySelectorAll('.prCv').forEach(x=>x.addEventListener('click',async()=>{
      const to=x.dataset.c!=='1'; let reason='';
      if(to){const d=await acctSheet('سبب التغطية',[['reason','سبب التغطية، مثل تغطية إجازة','','text']],'حفظ',false);if(!d)return;reason=(d.reason||'').trim();if(!reason){toast('اكتب سبب التغطية');return;}}
      x.disabled=true;
      try{ const r=await run('setMarketCoverReason',SUP.code,p.emp,x.dataset.m,to,reason); p.cov=(r||[]).filter(z=>z.cov).map(z=>z.m).join(' | '); renderProm(); toast(to?'صار تغطية لـ '+p.name:'صار سوق أساسي لـ '+p.name); }
      catch(e){ toast(errMsg(e)); x.disabled=false; }
    }));
    el.querySelectorAll('.prMkX').forEach(x=>{
      const key=JSON.stringify([p.emp,x.dataset.m]); if(PR_REMOVALS.has(key)){x.disabled=true;x.textContent='…';}
      x.addEventListener('click',async()=>{
        const session=SUP; if(!await prConfirm('إزالة السوق من هذا المروّج؟',x.dataset.m+' · '+p.name,'إزالة السوق')||SUP!==session)return;
        prUndoRemoval(p,x.dataset.m,x);
      });
    });
    const db=el.querySelector('.prDel');
    if(db) db.addEventListener('click',async()=>{
      const session=SUP, name=String(p.name||'').trim(); if(!name)return; const en=LANG==='en';
      if(!await prConfirm(en?'Delete merchandiser?':'حذف المروّج؟',en?`${name} · Employee no. ${p.emp}`:`${name} · الرقم الوظيفي ${p.emp}`,en?'Delete permanently':'حذف نهائي',name,{cancel:en?'Cancel':'إلغاء',label:en?'Type the full name exactly as shown:':'اكتب الاسم الكامل كما يظهر:'})||SUP!==session||!PR.includes(p)||p.name.trim()!==name)return;
      db.disabled=true;
      try{ await run('deletePromoter',PIN,SUP.code,p.emp); PR=PR.filter(x=>x!==p); PR_OPEN.delete(p.emp); renderProm(); toast('تم حذف '+p.name); }
      catch(e){ toast(errMsg(e)); db.disabled=false; }
    });
    const ss=el.querySelector('.prSup');
    if(ss) ss.addEventListener('change',async()=>{
      ss.disabled=true;
      try{ p.sup=await run('setPromSup',PIN,SUP.code,p.emp,ss.value); if(p.sup){const prefix=LANG==='en'?'Merchandiser moved to ':'تم نقل المروّج إلى ', name=document.createElement('bdi');name.translate=false;name.textContent=p.sup;toast(prefix);$('toast').replaceChildren(prefix,name);}else toast(LANG==='en'?'Supervisor assignment removed':'أُزيل تعيين المشرف'); }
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
  const session=SUP,en=LANG==='en',count=String(emps.length), normCount=v=>v.replace(/[٠-٩]/g,c=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(c))).replace(/[۰-۹]/g,c=>String('۰۱۲۳۴۵۶۷۸۹'.indexOf(c)));
  const title=en?`Delete ${count} selected?`:`حذف المحددين (${count})؟`;
  if(!await prConfirm(title,en?`${count} merchandiser accounts will be deleted.`:`سيتم حذف ${count} من حسابات المروّجين.`,en?'Delete permanently':'حذف نهائي',count,{cancel:en?'Cancel':'إلغاء',label:en?`Type ${count} or DELETE:`:`اكتب ${count} أو كلمة حذف:`,match:v=>normCount(v)===count||v==='حذف'||en&&v.toUpperCase()==='DELETE'})||SUP!==session||!emps.every(e=>PRSEL.has(e)&&PR.some(p=>p.emp===e)))return;
  b.disabled=true; b.textContent='جارِ الحذف…';
  try{ const r=await run('deletePromoters',PIN,SUP.code,emps); const done=new Set((r&&r.deleted)||[]);
    PR=PR.filter(p=>!done.has(p.emp)); done.forEach(e=>PRSEL.delete(e)); toast('تم حذف '+done.size+' مروج'+(r&&r.missing&&r.missing.length?' — ما لقينا '+r.missing.length:''));
  }catch(e){ toast(errMsg(e)); }
  finally{ b.classList.remove('arm'); b.disabled=false; renderProm(); }
});
$('prReload').addEventListener('click',loadProm);
/* ===== نشاط المروجين اليوم ===== */
var ACT=null, ACT_S='r', ACT_LOW=20, ACT_R=null, ACTV=null, ACT_RK='most', ACT_RM='days'; const actWd=()=>{ const v=AV(); let n=0; if(!v||!v.from) return 1; for(let d=new Date(v.from+'T12:00:00'),e=new Date(v.date+'T12:00:00'); d<=e; d.setDate(d.getDate()+1)) if(d.getDay()!==5) n++; return Math.max(n,1); }; const AV=()=>(ACT_R&&ACTV)?ACTV:ACT;
async function loadAct(force){
  if(!SUP) return; if(ACT&&!force){ yxTrendLoad(); renderAct(); return; }
  $('actList').innerHTML='<div class="empty">جارِ التحميل…</div>';
  try{ ACT=await run('promActivity',PIN,SUP.code); ACTV=ACT_R?await run('promActivityR',PIN,SUP.code,ACT_R[0],ACT_R[1]):null; yxTrendLoad(!!force); renderAct(); }
  catch(e){ $('actList').innerHTML='<div class="empty">تعذّر التحميل: '+esc(errMsg(e))+'</div>'; }
}
var ACT_MORE=false;
const SHOW_N=5;
function moreBtn(box,total,open,cb){ box.innerHTML= total>SHOW_N? `<button class="btn ghost moreB">${open?'عرض أقل ▲':'عرض الكل ('+total+') ▼'}</button>`:''; const b=box.querySelector('.moreB'); if(b) b.addEventListener('click',cb); }
function renderAct(){
  const P=VF(AV().proms||[]), isAll=SUP&&SUP.region==='all'&&!VA();
  if(!ACT_R&&!window.__tilesOpen&&!['r','a','g'].includes(ACT_S)) ACT_S='r';
  const FRI=!!AV().date&&new Date(AV().date+'T12:00:00').getDay()===5&&(!AV().from||AV().from===AV().date); const inn=P.filter(p=>p.loggedToday||p.today>0), out=FRI?[]:P.filter(p=>!p.loggedToday&&!p.today), rec=P.filter(p=>p.today>0), tot=P.reduce((a,p)=>a+p.today,0);
  const K=ACT_R?'days':'week'; const top=P.slice().sort((a,b)=>b[K]-a[K]||b.today-a.today)[0];
  $('actDate').textContent=AV().date?'('+(ACT_R?AV().from+' ← '+AV().date:AV().date)+')':''; $('actTtl').textContent=ACT_R?'':'اليوم';
  const T=[['in','<span dir="ltr">'+inn.length+' / '+P.length+'</span>','دخل اليوم','#2F6FD0'],['out',out.length,'ما دخل','#D9443F'],['rec',rec.length,'فتح وسجّل','#1E9E6A'],['ent',tot,'إدخالات اليوم',''],['top',top&&top[K]?'<span translate="no">'+esc(top.name)+'</span>':'—',ACT_R?'الأكثر والأقل':'الأكثر تسجيلاً','#8A6400']];
  $('actTiles').innerHTML=FRI?'<div class="yxFridayActivity" role="status">'+(LANG==='en'?'Friday • Day off':'الجمعة · إجازة')+'</div>':T.map(([k,v,l,c])=>`<div class="tile ${k===ACT_S?'on':''}" data-k="${k}"><div class="n" style="${c?'color:'+c+';':''}${k==='top'?'font-size:14px;line-height:1.35':''}">${v}</div><div class="l">${l}</div></div>`).join('');
  $('actTiles').querySelectorAll('.tile').forEach(t=>t.addEventListener('click',()=>{ ACT_S=t.dataset.k; ACT_MORE=false; renderAct(); }));
  let L, title;
  if(ACT_S==='r'){ L=(FRI?[]:P.filter(p=>!p.today)).sort((a,b)=>String(a.sup+a.name).localeCompare(String(b.sup+b.name))); title='🔴 بلا إدخال اليوم'; }
  else if(ACT_S==='a'){ L=P.filter(p=>p.today>0&&p.today<ACT_LOW).sort((a,b)=>a.today-b.today); title='🟠 قليل (أقل من '+ACT_LOW+' إدخالات)'; }
  else if(ACT_S==='g'){ L=P.filter(p=>p.today>=ACT_LOW).sort((a,b)=>b.today-a.today); title='🟢 ممتاز ('+ACT_LOW+' إدخالات فأكثر)'; }
  else if(ACT_S==='in'){ L=inn.slice().sort((a,b)=>b.today-a.today||String(b.login).localeCompare(String(a.login))); title='✅ دخلوا اليوم'; }
  else if(ACT_S==='out'){ L=out.slice().sort((a,b)=>String(a.sup+a.name).localeCompare(String(b.sup+b.name))); title='⏳ ما دخلوا اليوم'; }
  else if(ACT_S==='rec'||ACT_S==='ent'){ L=rec.slice().sort((a,b)=>b.today-a.today); title='📝 سجّلوا اليوم (حسب عدد الإدخالات)'; }
  else if(ACT_R){ const m=ACT_RM==='ent'?'today':'days', o=ACT_RM==='ent'?'days':'today', lst=ACT_RK==='least'; L=P.slice().sort((a,b)=>lst?(a[m]-b[m]||a[o]-b[o]||String(a.name).localeCompare(String(b.name))):(b[m]-a[m]||b[o]-a[o])).slice(0,20); if(!lst) L=L.filter(p=>p[m]>0); title=lst?'🔻 الأقل نشاطاً — في الفترة':'🏆 الأكثر نشاطاً — في الفترة'; }
  else { L=P.filter(p=>p[K]>0).sort((a,b)=>b[K]-a[K]).slice(0,20); title='🏆 الأكثر تسجيلاً — آخر 7 أيام'; }
  $('actHd').innerHTML=FRI&&!L.length?'':`<b>${title}</b> <span class="hint">(${L.length})</span>`;
  const rank=ACT_S==='top';
  const row=(p,i)=>`<div class="ent" style="display:block"><div class="d">${rank?(['🥇','🥈','🥉'][i]||(i+1)+'.')+' ':''}<b translate="no">${esc(p.name)}</b> <span class="hint">${esc(p.emp)} · ${esc(p.city)}${isAll&&p.sup?' · '+esc(p.sup):''}</span></div>
    <div class="m">${(ACT_S==='out'||ACT_S==='r')?(ACT_S==='r'&&p.loggedToday?'دخل '+esc(p.login)+' · بدون إدخالات':'آخر دخول: '+(p.login?esc(p.login):'ما دخل أبداً')):rank?(ACT_R?'أيام النشاط: <b>'+p.days+'</b> من '+actWd()+' · إدخالات: <b>'+p.today+'</b>'+(p.days?'':' · ما نشط'):'الأسبوع: <b>'+p.week+'</b> · الشهر: '+(p.month||0)+' · اليوم: '+p.today):(p.login&&p.loggedToday?'دخل '+esc(p.login)+' · ':'')+'إدخالات اليوم: <b>'+p.today+'</b>'+(p.lastEntry?' · آخر إدخال '+esc(p.lastEntry):'')}</div>
    ${yxTrendHtml(p)}
    ${!rank&&ACT_S!=='out'&&ACT_S!=='r'&&p.mkToday.length?`<div class="m">🏪 ${p.mkToday.map(esc).join('، ')}</div>`:''}
    ${ACT_S==='in'&&!p.today?'<div class="m" style="color:var(--orange,#d9620b);font-weight:800">دخل بدون إدخالات</div>':''}</div>`;
  let sw=document.getElementById('actSw'); if(!sw){ sw=document.createElement('div'); sw.id='actSw'; $('actHd').after(sw); }
  sw.style.cssText='display:flex;flex-wrap:wrap;gap:6px;margin:6px 0'; sw.classList.toggle('hidden',!(ACT_R&&ACT_S==='top'));
  if(ACT_R&&ACT_S==='top'){ const bt=(g,v,l,cur)=>`<button type="button" class="btn ghost" data-g="${g}" data-v="${v}" style="flex:1;padding:8px 6px;white-space:nowrap;font-size:13px;border:1px solid ${cur===v?'var(--accent)':'var(--bd1)'};border-radius:999px;${cur===v?'color:var(--accent);font-weight:800;background:rgba(47,111,214,.10)':''}">${l}</button>`; sw.innerHTML=bt('k','most','الأكثر',ACT_RK)+bt('k','least','الأقل',ACT_RK)+bt('m','days','أيام النشاط',ACT_RM)+bt('m','ent','الإدخالات',ACT_RM); sw.querySelectorAll('button').forEach(x=>x.onclick=()=>{ if(x.dataset.g==='k') ACT_RK=x.dataset.v; else ACT_RM=x.dataset.v; ACT_MORE=false; renderAct(); }); }
  const vis=ACT_MORE?L:L.slice(0,SHOW_N);
  $('actList').innerHTML=vis.length?vis.map(row).join(''):'<div class="empty">'+(ACT_S==='r'?(FRI?'🕌 اليوم الجمعة إجازة':'✓ الكل سجّل اليوم'):ACT_S==='out'?(FRI?'🕌 اليوم الجمعة إجازة — لا يُتوقع دخول':'✓ الكل دخل اليوم'):'ما فيه أحد')+'</div>';
  moreBtn($('actMore'),L.length,ACT_MORE,()=>{ ACT_MORE=!ACT_MORE; renderAct(); });
  if(ACT_R){ [$('actTiles'),$('actHd'),$('actList')].forEach(el=>{ const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT); let n; while(n=w.nextNode()) if(n.nodeValue.indexOf('اليوم')>=0) n.nodeValue=n.nodeValue.replace(/اليوم/g,'في الفترة'); }); } actBoard(P,FRI); actFillSup(); renderCert();
}

function VA(){ if(!(SUP&&SUP.region==='all')) return null; const v=window.__VAS; return v?{k:v[0],n:v.slice(2)}:null; }
function VF(list){ const v=VA(); if(!v) return list; return list.filter(p=>v.k==='s'?p.sup===v.n:p.name===v.n); }
function vaRefresh(){ yxReset(); $('yxPanel').classList.toggle('hidden',!!VA()); if(yxSafe()) yxLoad(curTab==='follow'); try{ if(document.getElementById('homeToday')&&ACT) homeToday(); }catch(_){} try{ if(typeof FU!=='undefined'&&FU) fuRender(); }catch(_){} try{ if(typeof ACT!=='undefined'&&ACT) renderCert(); }catch(_){} try{ if(typeof curTab!=='undefined'&&curTab==='rep'&&window.__openRep) window.__openRep(); }catch(_){} try{ const t=HUBS[curTab]?curTab:(hubOf(curTab)||curTab); showTab(t); }catch(_){} }
window.yxMsgBadgeData=()=>{
  if(!mxOwn())return {n:0,waiting:0};
  const n=Math.max(0,Number(window.__msgUnread)||0), special=ownAdminTab()?Math.max(0,Number(window.__spPend)||0):0;
  const reviewed=Array.isArray(MG)&&mgRole()!=='p'?MG.filter(r=>r.read&&mxCanDecide(r)).length:0;
  return {n,waiting:special+reviewed};
};
function reqBadge(){ const n=(window.__msgUnread|0), d=$('reqDot'); if(d){ d.textContent=n; d.classList.toggle('hidden',!n); }
  window.yxHeaderMsgBadge?.();
  const sn=$('subNav'); if(sn){ const mb=sn.querySelector('button[data-s="msgs"]'); if(mb){ let o=mb.querySelector('.sdot'); const u=window.__msgUnread|0; if(u&&!o){ o=document.createElement('b'); o.className='sdot'; mb.appendChild(o); } if(o){ if(u) o.textContent=u; else o.remove(); } } } }
var ACT_AT=0;
async function homeLoad(force){
  if(!SUP) return; const adm=SUP.region==='all'; const box=$('homeToday');
  for(let i=0;i<12&&!Object.keys(PERMS||{}).length;i++) await new Promise(r=>setTimeout(r,250));
  if(!adm&&PERMS.activity===false){ if(box) box.classList.add('hidden'); return; }
  if(force||!ACT||Date.now()-ACT_AT>60000){ try{ ACT=await run('promActivity',PIN,SUP.code); ACT_AT=Date.now(); }catch(e){ return; } }
  homeToday();
}
function homeToday(){
  let box=$('homeToday'); if(!box){ box=document.createElement('div'); box.id='homeToday'; box.className='card'; $('p1Entries').before(box); }
  if(ownAdminTab())$('yxHomeActivityHost').append(box);else if(box.parentElement===$('yxHomeActivityHost'))$('p1Entries').before(box);
  box.classList.remove('hidden'); const P=VF((ACT&&ACT.proms)||[]); const FRI=!!ACT.date&&new Date(ACT.date+'T12:00:00').getDay()===5;
  const R=FRI?0:P.filter(p=>!p.today).length, A=P.filter(p=>p.today>0&&p.today<ACT_LOW).length, G=P.filter(p=>p.today>=ACT_LOW).length;
  const C=[['r',R,'بلا إدخال','#D9443F'],['a',A,'قليل','#E8A317'],['g',G,'ممتاز','#2E9B60']];
  box.innerHTML='<div class="mh-head mh-only" translate="no"><span class="mh-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 12h4l2.6-5 4.8 10 2.3-5H21"/></svg></span><div><h2><span class="mh-ar">نشاط المروجين</span><span class="mh-en">Merchandiser activity</span></h2><p><span class="mh-ar">إدخالات اليوم. اختر فئة لعرض تفاصيلها.</span><span class="mh-en">Today’s submissions. Choose a group to see the details.</span></p></div></div>'+'<div class="mh-old-title" style="font-weight:800;margin-bottom:2px">اليوم <span class="hint">(إدخالات المروجين)</span></div><div class="yxFridayTiles" style="display:flex;gap:8px;margin:8px 0 2px">'+C.map(([k,n,l,c])=>`<button type="button" class="abc" data-k="${k}" style="flex:1;border:0;border-radius:14px;padding:12px 4px;color:#fff;background:${c};cursor:pointer;font-family:inherit"><div style="font-size:32px;font-weight:800;line-height:1.1">${n}</div><div style="font-size:14px;font-weight:700"><span class="mh-activity-legacy">${l}</span><span class="mh-activity-label" translate="no"><span class="mh-ar">${l}</span><span class="mh-en">${k==='r'?'No entries':k==='a'?'Low':'On target'}</span></span></div></button>`).join('')+'</div>'+(FRI?'<aside class="mh-old-friday yxFriday" translate="no"><span class="yxFridayIcon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="4" y="6" width="16" height="15" rx="3"/><path d="M8 3v5m8-5v5M4 11h16m-11 5 2 2 4-4"/></svg></span><div><b><span class="yxFridayAr">الجمعة إجازة</span><span class="yxFridayEn">Friday is a day off</span></b><p><span class="yxFridayAr">لا إدخالات مطلوبة من المروّجين اليوم. تنبيهات الصلاحية تبقى ظاهرة.</span><span class="yxFridayEn">Promoters do not need to submit entries today. Expiry alerts stay visible.</span></p></div></aside>':'');
  box.querySelectorAll('.abc').forEach(b=>b.addEventListener('click',()=>{ ACT_S=b.dataset.k; ACT_MORE=false; window.__tilesOpen=false; showTab('act'); window.scrollTo(0,0); }));
}
setInterval(()=>{ try{ reqBadge(); }catch(_){} },3000);
function actBoard(P,FRI){
  let bd=document.getElementById('actBoard'); if(!bd){ bd=document.createElement('div'); bd.id='actBoard'; $('actTiles').before(bd); }
  bd.classList.toggle('hidden',!!ACT_R); if(ACT_R){ $('actTiles').classList.remove('hidden'); return; }
  const R=FRI?0:P.filter(p=>!p.today).length, A=P.filter(p=>p.today>0&&p.today<ACT_LOW).length, G=P.filter(p=>p.today>=ACT_LOW).length;
  const C=[['r',R,'بلا إدخال','#D9443F'],['a',A,'قليل','#E8A317'],['g',G,'ممتاز','#2E9B60']];
  bd.innerHTML=FRI?'<div class="yxFridayActivity" role="status">'+(LANG==='en'?'Friday • Day off':'الجمعة · إجازة')+'</div>':'<div style="display:flex;gap:8px;margin:8px 0">'+C.map(([k,n,l,c])=>`<button type="button" class="abc" data-k="${k}" style="flex:1;border:0;border-radius:14px;padding:14px 4px;color:#fff;background:${c};cursor:pointer;font-family:inherit;${k===ACT_S?'outline:3px solid var(--accent,#2F6FD0);outline-offset:2px;':'opacity:.82;'}"><div style="font-size:34px;font-weight:800;line-height:1.1">${n}</div><div style="font-size:14px;font-weight:700">${l}</div></button>`).join('')+'</div><div style="text-align:center"><button type="button" class="btn ghost" id="actMoreTiles" style="padding:4px 10px;font-size:12px">'+(window.__tilesOpen?'إخفاء الإحصائيات ▲':'المزيد من الإحصائيات ▼')+'</button></div>';
  $('actTiles').classList.toggle('hidden',!window.__tilesOpen);
  bd.querySelectorAll('.abc').forEach(b=>b.addEventListener('click',()=>{ ACT_S=b.dataset.k; ACT_MORE=false; renderAct(); }));
  $('actMoreTiles')?.addEventListener('click',()=>{ window.__tilesOpen=!window.__tilesOpen; if(!window.__tilesOpen) ACT_S='r'; ACT_MORE=false; renderAct(); });
}
(function(){ const tdy=()=>new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Riyadh'}), F=$('actFrom'), T2=$('actTo'), B=$('actRngBtn');
  const apply=()=>{ const t=tdy(); let a=F.value||t, b=T2.value||t; if(b>t) b=t; if(a>b) a=b; const lim=new Date(b+'T12:00:00'); lim.setDate(lim.getDate()-92); const ls=lim.toLocaleDateString('en-CA'); if(a<ls) a=ls; F.value=a; T2.value=b; ACT_R=(a===t&&b===t)?null:[a,b]; B.classList.toggle('hidden',!ACT_R); ACT_MORE=false; loadAct(true); };
  F.addEventListener('change',apply); T2.addEventListener('change',apply); B.addEventListener('click',()=>{ ACT_R=null; F.value=T2.value=tdy(); B.classList.add('hidden'); ACT_MORE=false; loadAct(true); }); F.value=T2.value=tdy(); F.max=T2.max=tdy(); })();
$('actReload').addEventListener('click',()=>loadAct(true));
/* ===== نشاط المشرفين ===== */
var SA_F='all';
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
 runYacAfterSup();
  (SA.sups||[]).forEach(x=>{ const c=saCalc(x); if(c){ x.score=c.sc; x.fx=c; } });
  const S=SA.sups||[]; $('saDate').textContent=SA.date?'('+SA.date+')':'';
  const inn=S.filter(x=>x.seenToday||(x.todayAct||{})['دخول']).length, good=S.filter(x=>x.score>=70).length, bad=S.filter(x=>x.score<40).length;
  const tile=(k,v,l,c)=>`<div class="tile${SA_F===k?' on':''}" data-k="${k}"><div class="n" style="${c?'color:'+c:''}">${v}</div><div class="l">${l}</div></div>`;
  $('saTiles').innerHTML=tile('in','<span dir="ltr">'+inn+' / '+S.length+'</span>','دخل اليوم','#2F6FD0')+tile('good',good,'متابع فريقه','#1E9E6A')+tile('bad',bad,'غير متابع','#D9443F');
  $('saTiles').querySelectorAll('.tile').forEach(t=>t.addEventListener('click',()=>{ SA_F=(SA_F===t.dataset.k)?'all':t.dataset.k; SA_MORE=false; renderSupAct(); }));
  const FS={in:x=>x.seenToday||(x.todayAct||{})['دخول'],good:x=>x.score>=70,bad:x=>x.score<40};
  const FL=SA_F==='all'?S.slice():S.filter(FS[SA_F]);
  let sb=document.getElementById('saSel'); if(!sb){ sb=document.createElement('div'); sb.id='saSel'; sb.className='pm-selbar'; $('saTiles').after(sb); }
  const fn={in:'دخلوا اليوم',good:'متابعين فريقهم',bad:'غير متابعين'}[SA_F];
  sb.innerHTML=SA_F==='all'?`<span>الكل: <b>${S.length}</b> مشرفين</span><span class="hint">اضغط على أي مربع للفلترة</span>`:`<span>المعروض: <b>${FL.length}</b> من ${S.length} · ${fn}</span><span><button type="button" class="pm-lnk" id="saClr">مسح الفلتر</button></span>`;
  const sc=document.getElementById('saClr'); if(sc) sc.onclick=()=>{ SA_F='all'; SA_MORE=false; renderSupAct(); };
  { const ab=document.getElementById('saAllPdf'); if(ab) ab.classList.toggle('hidden',!saAdm()); } 
  const days=saLast7();
  const L=SA_MORE?FL:FL.slice(0,SHOW_N);
  $('saList').innerHTML=L.length?L.map((x,ix)=>{ const pc=x.team?Math.round(x.teamRec*100/x.team):0, col=pc>=70?'#1E9E6A':pc>=40?'#F4B731':'#D9443F', [lb,lc,bc]=saLbl(x.score||0), T=x.todayAct||{}, dset=new Set(x.days7||[]);
    return `<div class="ent saCard" style="display:block;border-right:5px solid ${lc}"><div class="d"><b translate="no">${esc(x.name)}</b> ${x.region?'<span class="hint">'+esc(x.region)+'</span>':''} <span class="badge ${bc}" style="padding:0 8px">${lb} · <span dir="ltr">${x.score||0}%</span></span></div>
      <div class="saDays">${days.map((d,i)=>`<span class="${dset.has(d)?'on':''}" title="${d}">${['ح','ن','ث','ر','خ','ج','س'][new Date(d+'T12:00:00').getDay()]}</span>`).join('')}<em>${dset.size}/7 أيام دخول</em></div>
      <div class="saChk">${SA_ACTS.map(([k,l])=>`<span class="${T[k]?'y':'n'}">${T[k]?'✓':'✗'} ${l}${k==='دخول'&&x.first?' '+esc(x.first):''}${k==='سبب'&&T[k]?' ('+T[k]+')':''}</span>`).join('')}${x.bell===undefined?'':`<span class="${x.bell?'y':'n'}">${x.bell?'✓':'✗'} فعّل الإشعارات</span>`}</div>
      <div class="sabar"><div style="width:${pc}%;background:${col}"></div></div>
      <div class="m">فريقه: دخل <b>${x.teamIn}</b> من ${x.team} · سجّل اليوم <b>${x.teamRec}</b> (${pc}%) · إدخالات اليوم ${x.entries} · الأسبوع ${x.week} · أسباب هالأسبوع ${x.reasons}</div>${x.fx?`<div class="m">يحتاجون متابعة <b>${x.fx.need}</b> · بدون سبب <b>${x.fx.noR}</b> · أسواق بدون إدخال <b>${x.fx.mk}</b></div>`:''}
      <div class="saBtns"><button class="btn sec saPdf" data-i="${S.indexOf(x)}">⬇ تقرير PDF</button><button class="btn saMail" data-i="${S.indexOf(x)}" style="background:#1E9E6A">✉ إرسال له</button></div></div>`; }).join(''):'<div class="empty">ما فيه مشرفين بهذا الفلتر</div>';
  moreBtn($('saMore'),FL.length,SA_MORE,()=>{ SA_MORE=!SA_MORE; renderSupAct(); });
  $('saList').querySelectorAll('.saPdf').forEach(b=>b.addEventListener('click',async()=>{ const x=S[+b.dataset.i]; b.disabled=true; const t=b.textContent; b.textContent='…';
    try{ const doc=await supPdfDoc(x); doc.save(supPdfName(x)); toast('تم تجهيز التقرير ✓'); }catch(e){ toast('تعذّر تجهيز الملف — تأكد من النت'); } finally{ b.disabled=false; b.textContent=t; } }));
  $('saList').querySelectorAll('.saMail').forEach(b=>b.onclick=()=>saWhatsAppDraft(S[+b.dataset.i]));
}
const saWhatsAppText=x=>`السلام عليكم ${x.name}
هذا ملخص نشاط فريقك في يلا شيك${SA.date?' بتاريخ '+SA.date:''}:
دخول الفريق: ${x.teamIn} من ${x.team}
سجلوا اليوم: ${x.teamRec}
إدخالات اليوم: ${x.entries}
إدخالات الأسبوع: ${x.week}${x.fx?'\nيحتاجون متابعة: '+x.fx.need:'\n'}
يعطيك العافية`;
async function saWhatsAppDraft(x){
 if(!x||!SUP||SUP.region!=='all'||VA())return;
 const o=document.createElement('div');o.className='rsn-ov';o.innerHTML=`<section class="rsn" role="dialog" aria-modal="true" aria-label="مسودة واتساب"><h3>مسودة واتساب</h3><p class="hint">إلى: <bdi>${esc(x.name)}</bdi></p><textarea aria-label="نص الرسالة" rows="8" style="width:100%;resize:vertical"></textarea><p class="hint saWaHint">جارِ التحقق من رقم المشرف…</p><div class="act"><button class="go2" type="button" disabled>فتح واتساب</button><button class="no" type="button">إغلاق</button></div></section>`;
 document.body.appendChild(o);const t=o.querySelector('textarea'),b=o.querySelector('.go2'),h=o.querySelector('.saWaHint');t.value=saWhatsAppText(x);o.querySelector('.no').onclick=()=>o.remove();o.onclick=ev=>{if(ev.target===o)o.remove()};o.onkeydown=ev=>{if(ev.key==='Escape')o.remove()};t.focus();
 try{ const people=await run('listSups',PIN,SUP.code);const m=(people||[]).filter(p=>p.name===x.name);const num=m.length===1?waNum(m[0].phone):'';
  if(!/^9665[0-9]{8}$/.test(num)||(people||[]).filter(p=>waNum(p.phone)===num).length!==1){h.textContent='ما فيه رقم جوال سعودي فريد للمشرف. راجع حسابه قبل الإرسال.';return;}
  h.textContent='راجع النص وعدّله. واتساب يفتحه كمسودة، والإرسال بيدك.'; b.disabled=false;
  b.onclick=()=>{const message=t.value.trim();if(!message||message.length>700){h.textContent='اكتب رسالة بين حرف و700 حرف.';return;}
   const u=new URL('https://api.whatsapp.com/send');u.searchParams.set('phone',num);u.searchParams.set('text',message);
   window.open(u.href,'_blank','noopener,noreferrer');};
 }catch(_){h.textContent='تعذّر التحقق من رقم المشرف. جرّب مرة ثانية.';}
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
  team.forEach((p,i)=>{ const before=pages.length; put(`<div class="rw" style="grid-template-columns:${cols}"><div class="c">${i+1}</div><div class="n">${esc(p.name)}</div><div class="c">${p.loggedToday?esc(p.login):'<span style="color:#D9443F">ما دخل</span>'}</div><div class="c"><span class="k" style="color:${p.today>=ACT_LOW?'#2E9B60':(p.today>0?'#E8A317':'#D9443F')}">${p.today}</span></div><div class="c">${p.week}</div><div class="c">${esc((p.mkToday||[]).join('، '))||'—'}</div></div>`);
    if(pages.length!==before){ const last=body.lastElementChild; last.remove(); hdr('فريق المشرف (تابع)'); body.appendChild(last); } });
  try{ return await pagesToPdf(pages,false); } finally{ host.remove(); }
}
$('saReload').addEventListener('click',()=>loadSupAct(true));
function runYacAfterSup(){queueMicrotask(()=>window.YAC?.supLoaded());}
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
var SA_PREP=null;
function renderSaPick(){
  let el=document.getElementById('saPick'); if(!el) return;
  const S=saSorted(), cities=[...new Set(S.map(x=>x.region).filter(Boolean))].sort(), vis=S.filter(x=>!SA_CITY||x.region===SA_CITY);
  const n=S.filter(x=>SA_PICK.has(x.name)).length;
  const pkey=S.filter(x=>SA_PICK.has(x.name)).map(x=>x.name).join('|'); const ready=!!(SA_PREP&&SA_PREP.key===pkey&&n);
  el.innerHTML=`<div style="font-weight:800;margin-bottom:6px">⬇ تقرير المشرفين — اختر</div>
  <div class="toolbar" style="margin:0 0 6px;flex-wrap:wrap;gap:6px">${cities.length>1?`<select id="saPickCity" style="padding:6px"><option value="">كل المدن</option>${cities.map(c=>`<option value="${esc(c)}"${c===SA_CITY?' selected':''}>${esc(c)}</option>`).join('')}</select>`:''}<button type="button" class="btn ghost" id="saPickAll" style="padding:4px 10px">الكل</button><button type="button" class="btn ghost" id="saPickNone" style="padding:4px 10px">مسح</button>${(typeof SA_F!=='undefined'&&SA_F!=='all')?'<button type="button" class="btn ghost" id="saPickFl" style="padding:4px 10px">حسب الفلتر</button>':''}</div>
  <div style="max-height:260px;overflow:auto">${vis.map(x=>`<label class="ent" style="display:flex;align-items:center;gap:10px;cursor:pointer"><input type="checkbox" class="saPk" data-n="${esc(x.name)}" ${SA_PICK.has(x.name)?'checked':''} style="width:22px;height:22px;flex:none"><b translate="no">${esc(x.name)}</b><span class="hint" style="margin-inline-start:auto">${esc(x.region||'')}</span></label>`).join('')||'<div class="empty">لا أحد</div>'}</div>
  <div style="display:flex;gap:8px;margin-top:8px"><button type="button" class="btn" id="saPickGo" style="flex:1" ${n?'':'disabled'}>${ready?'📤 مشاركة الملف':'⚙ تجهيز الملف'} (${n})</button>${ready?'<button type="button" class="btn sec" id="saPickDl">⬇ تنزيل</button>':''}<button type="button" class="btn ghost" id="saPickX">إغلاق</button></div>`;
  const q=id=>el.querySelector('#'+id);
  el.querySelectorAll('.saPk').forEach(c=>c.addEventListener('change',()=>{ c.checked?SA_PICK.add(c.dataset.n):SA_PICK.delete(c.dataset.n); renderSaPick(); }));
  const ci=q('saPickCity'); if(ci) ci.addEventListener('change',()=>{ SA_CITY=ci.value; renderSaPick(); });
  q('saPickAll').addEventListener('click',()=>{ vis.forEach(x=>SA_PICK.add(x.name)); renderSaPick(); });
  q('saPickNone').addEventListener('click',()=>{ SA_PICK.clear(); renderSaPick(); });
  const f=q('saPickFl'); if(f) f.addEventListener('click',()=>{ SA_PICK=new Set(saFiltered().map(x=>x.name)); renderSaPick(); });
  q('saPickX').addEventListener('click',()=>{ el.classList.add('hidden'); });
  const dl=q('saPickDl'); if(dl) dl.addEventListener('click',()=>{ try{ SA_PREP.doc.save(SA_PREP.name); toast('📥 نُزّل الملف'); }catch(e){ toast(shareErr(e)); } });
  const go=q('saPickGo'); go.addEventListener('click',async()=>{ const list=saSorted().filter(x=>SA_PICK.has(x.name)); if(!list.length) return toast('اختر مشرف واحد على الأقل');
    if(ready){ /* الخطوة 2: مشاركة بلمسة جديدة، مع مهلة 8 ثواني */
      go.disabled=true; go.textContent='جارِ فتح المشاركة…'; const P=SA_PREP; const text='تقرير المشرفين ('+list.length+') — YCheck — '+(SA.date||'');
      const tm=setTimeout(()=>{ go.disabled=false; go.textContent='📤 مشاركة الملف ('+n+')'; toast('لم تفتح المشاركة — اضغط «تنزيل» وأرفق الملف في واتساب'); },8000);
      try{ const r=await shareFiles([[P.doc,P.name]],text); toast(shareMsg(r)); if(r==='shared') SA_PREP=null; }
      catch(e){ toast(shareErr(e)); } finally{ clearTimeout(tm); renderSaPick(); }
      return; }
    go.disabled=true; go.textContent='جارِ تجهيز الملف…';
    try{ const doc=await wt(allSupPdfDoc(list),45000); const nm=list.length===1?String(list[0].name).replace(/\s+/g,'_'):'كل_المشرفين'; SA_PREP={key:pkey,doc,name:'YCheck_تقرير_'+nm+'_'+(SA.date||'').replace(/\D+/g,'-')+'.pdf'}; toast('✓ الملف جاهز — اضغط «مشاركة الملف»'); }
    catch(e){ SA_PREP=null; toast(shareErr(e)); } finally{ renderSaPick(); } });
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
const withT=(p,ms,msg)=>{let t;return Promise.race([Promise.resolve(p),new Promise((_,r)=>{t=setTimeout(()=>r(new Error(msg||'timeout')),ms)})]).finally(()=>clearTimeout(t))};
const loadJs=(src,have)=>have()?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>no(new Error('net'));document.head.appendChild(s)});
let certLibP=null;
const loadCertLibs=()=>{ if(!certLibP) certLibP=withT(Promise.all([loadJs('/lib/jspdf.umd.min.js',()=>window.jspdf&&window.jspdf.jsPDF),loadJs('/lib/html2canvas.min.js',()=>window.html2canvas)]),20000,'net').catch(e=>{certLibP=null;throw e}); return certLibP; };
async function pagesToPdf(pages,landscape){
  await loadCertLibs(); try{ if(document.fonts&&document.fonts.ready) await withT(document.fonts.ready,4000); }catch(e){}
  const {jsPDF}=window.jspdf; const doc=new jsPDF({unit:'pt',format:'a4',orientation:landscape?'landscape':'portrait'});
  const W=doc.internal.pageSize.getWidth(), H=doc.internal.pageSize.getHeight();
  for(let i=0;i<pages.length;i++){ const c=await withT(html2canvas(pages[i],{scale:2,backgroundColor:'#ffffff',logging:false}),25000,'render'); const du=c.toDataURL('image/jpeg',0.9); doc._img=du; (doc._imgs=doc._imgs||[]).push(du); if(i) doc.addPage(); doc.addImage(du,'JPEG',0,0,W,H); }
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
  sec('دخلوا اليوم ('+inn.length+')','#1E9E6A',S?'34px 1.4fr 1fr 70px 70px 1.6fr':'34px 1.6fr 70px 70px 1.8fr',['#','المروج'].concat(S?['المشرف']:[],['وقت الدخول','إدخالات','الأسواق']),inn.map((p,i)=>[i+1,esc(p.name)].concat(S?[esc(p.sup)]:[],[p.loggedToday?esc(p.login):'—','<span class="k" style="color:'+(p.today>=ACT_LOW?'#2E9B60':(p.today>0?'#E8A317':'#D9443F'))+'">'+p.today+'</span>',esc(p.mkToday.join('، '))||'—'])));
  sec('ما دخلوا اليوم ('+out.length+')','#D9443F',S?'34px 1.6fr 1.2fr 1fr':'34px 2fr 1fr',['#','المروج'].concat(S?['المشرف']:[],['آخر دخول']),out.map((p,i)=>[i+1,esc(p.name)].concat(S?[esc(p.sup)]:[],[p.login?esc(p.login):'ما دخل أبداً'])));
  if(ACT_R){ const NW=actWd(); sec('الأكثر نشاطاً — في الفترة','#C8961E',S?'44px 1.6fr 1.2fr 80px 80px':'44px 2fr 90px 90px',['المركز','المروج'].concat(S?['المشرف']:[],['أيام النشاط','إدخالات']),top.map((p,i)=>[i+1,esc(p.name)].concat(S?[esc(p.sup)]:[],['<span class="k">'+p.days+' / '+NW+'</span>',p.today]))); sec('الأقل نشاطاً — في الفترة','#D9443F',S?'44px 1.6fr 1.2fr 80px 80px':'44px 2fr 90px 90px',['المركز','المروج'].concat(S?['المشرف']:[],['أيام النشاط','إدخالات']),low.map((p,i)=>[i+1,esc(p.name)].concat(S?[esc(p.sup)]:[],['<span class="k">'+p.days+' / '+NW+'</span>',p.today]))); } else sec('الأكثر تسجيلاً — آخر 7 أيام','#C8961E',S?'44px 1.6fr 1.2fr 80px 80px':'44px 2fr 90px 90px',['المركز','المروج'].concat(S?['المشرف']:[],['الأسبوع','الشهر']),top.map((p,i)=>[i+1,esc(p.name)].concat(S?[esc(p.sup)]:[],['<span class="k">'+p.week+'</span>',p.month||0])));
  return {host,pages};
}
async function actPdfDoc(scope){ const {host,pages}=actPages(scope); try{ return await pagesToPdf(pages,false); } finally{ host.remove(); } }
const actFname=(scope)=>'YCheck_نشاط_المروجين_'+(scope?scope.replace(/\s+/g,'_')+'_':'')+(ACT_R?AV().from+'_'+AV().date:(AV().date||'')).replace(/\D+/g,'-')+'.pdf';
function actFillSup(){
  const sel=$('actSupSel'), isAll=SUP&&SUP.region==='all'&&!VA(); sel.classList.toggle('hidden',!isAll); $('actMailBtn').classList.toggle('hidden',!isAll);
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
  if(!ACT) return; const adm=!!(SUP&&SUP.region==='all'&&!(typeof VA==='function'&&VA()));
  $('certPer').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.p===CERT_P));
  const k=CERT_P==='week'?'week':'month'; const all=VF(ACT.proms||[]).filter(p=>p[k]>0).sort((a,b)=>b[k]-a[k]).slice(0,20);
  $('certHint').textContent=(k==='week'?'من '+(ACT.wkFrom||''):'من '+(ACT.moFrom||''))+' إلى '+(ACT.date||'')+' · الترتيب حسب عدد الإدخالات';
  if(!all.length){ $('certList').innerHTML='<div class="empty">ما فيه إدخالات في هذي الفترة</div>'; $('certMore').innerHTML=''; return; }
  const med=['🥇','🥈','🥉'];
  const AV=`<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="24" r="12" fill="currentColor"/><path d="M10 58c2-13 11-20 22-20s20 7 22 20z" fill="currentColor"/></svg>`;
  const pod=[1,0,2].filter(i=>all[i]).map(i=>{ const p=all[i]; return `<div class="pod p${i}"><div class="av"><div class="ring">${AV}</div><span class="md">${i+1}</span></div><b translate="no">${esc(p.name)}</b><div class="pv"><span dir="ltr">${p[k]}</span> إدخال</div>${adm&&p.sup?`<div class="pl" translate="no">${esc(p.sup)}</div>`:''}${adm?`<button class="btn cb" data-i="${i}" style="padding:3px 12px;min-height:0;font-size:12px;line-height:1.5;margin-top:6px;border-radius:999px;white-space:nowrap">🏅 شهادة</button>`:''}<div class="stand">${i+1}</div></div>`; }).join('');
  const rest=all.slice(3), R=CERT_MORE?rest:rest.slice(0,2);
  $('certList').innerHTML=`<div class="podium">${pod}</div>`+R.map((p,j)=>{ const i=j+3; return `<div class="ent certRow"><span class="rk">${i+1}</span><span class="miniav">${AV}</span><div class="nm"><b translate="no">${esc(p.name)}</b><div class="m">${p[k]} إدخال${adm&&p.sup?' · '+esc(p.sup):''}</div></div>${adm?`<button class="btn cb" data-i="${i}" style="padding:3px 12px;min-height:0;font-size:12px;line-height:1.5;margin-top:6px;border-radius:999px;white-space:nowrap">🏅 شهادة</button>`:''}</div>`; }).join('');
  $('certMore').innerHTML= rest.length>2?`<button class="btn ghost moreB">${CERT_MORE?'عرض أقل ▲':'عرض الكل ('+all.length+') ▼'}</button>`:''; const mb=$('certMore').querySelector('.moreB'); if(mb) mb.addEventListener('click',()=>{ CERT_MORE=!CERT_MORE; renderCert(); });
  $('certList').querySelectorAll('.cb').forEach(b=>b.addEventListener('click',async()=>{ if(b.disabled)return; const p=all[+b.dataset.i]; b.disabled=true; const t=b.textContent; b.textContent='…';
    const show=async (lang,keep=()=>true)=>{ const doc=await certDoc(p,+b.dataset.i,k,lang); if(!keep())return; certPreview(doc,(lang==='en'?'certificate_':'شهادة_تميز_')+String(p.name).replace(/\s+/g,'_')+'.pdf',lang,show); };
    try{ await withT(show('ar'),45000,'timeout'); }catch(e){ toast(e&&e.message==='timeout'?'الشهادة أخذت وقتاً طويلاً، حاول مرة ثانية':'تعذّر تجهيز الشهادة — تأكد من النت'); } finally{ b.disabled=false; b.textContent=t; } }));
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
  const langs=[...o.querySelectorAll('[data-l]')],download=o.querySelector('#certPvDl');
  const status=document.createElement('div');status.setAttribute('role','status');status.style.cssText='color:#fff;text-align:center;font-weight:700';status.hidden=true;
  langs[0].parentNode.after(status);
  let switching=false;
  langs.forEach(b=>{b.setAttribute('aria-pressed',String(b.dataset.l===lang));b.addEventListener('click',async()=>{
    if(switching||b.dataset.l===lang||!onLang)return;
    switching=true;let valid=true;const en=b.dataset.l==='en';langs.forEach(x=>{x.disabled=true;});download.disabled=true;download.style.opacity='.55';status.dir=en?'ltr':'rtl';
    status.hidden=false;status.textContent=en?'Preparing the English certificate…':'جارٍ تجهيز الشهادة بالعربي…';
    try{await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));if(!o.isConnected)return;await withT(onLang(b.dataset.l,()=>valid&&o.isConnected),45000,'timeout');}
    catch(e){valid=false;if(o.isConnected)status.textContent=en?'Could not prepare the English certificate. Try again.':'تعذّر تجهيز الشهادة بالعربي. حاول مرة ثانية.';}
    finally{switching=false;langs.forEach(x=>{x.disabled=false;});download.disabled=false;download.style.opacity='';}
  });});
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
$('starReload').addEventListener('click',async()=>{
  const b=$('starReload'),st=$('starReloadStatus'),en=LANG==='en',actor=SUP,range=ACT_R;if(!actor||b.disabled)return;
  if(actor.region!=='all'||(typeof VA==='function'&&VA()))return loadAct(true);
  b.disabled=true;b.setAttribute('aria-busy','true');st.hidden=false;st.textContent=en?'Updating the champions board…':'جارٍ تحديث قائمة الأبطال…';
  try{
    const [board,rangeBoard]=await withT((async()=>{
      const board=await run('promActivity',PIN,actor.code);
      const rangeBoard=range?await run('promActivityR',PIN,actor.code,range[0],range[1]):null;return [board,rangeBoard];
    })(),12000,'star-timeout');
    if(SUP!==actor||ACT_R!==range){st.hidden=true;return;}
    if(!board||!Array.isArray(board.proms))throw new Error('missing board');
    ACT=board;ACTV=rangeBoard;yxTrendLoad(true);renderAct();
    st.textContent=en?'Champions updated.':'تم تحديث قائمة الأبطال.';
  }catch(e){
    const slow=e?.message==='star-timeout'||e?.rpcCode==='57014';
    st.textContent=slow?(en?'The update took too long. Try again.':'استغرق التحديث وقتًا طويلًا. حاول مرة ثانية.'):(en?'Could not update the board. Try again.':'تعذّر تحديث قائمة الأبطال. حاول مرة ثانية.');
  }finally{b.removeAttribute('aria-busy');b.disabled=false;if(SUP!==actor)st.hidden=true;}
});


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
$('fuExpiryOpen').onclick=async()=>{const b=$('fuExpiryOpen');if(!SUP||VA()||(SUP.region!=='all'&&PERMS.follow===false)){toast('لا توجد صلاحية للمتابعة');return} b.disabled=true;try{const rows=await run('getSupEntries',PIN,SUP.code);if(!Array.isArray(rows))throw Error('invalid');openTier('fuUrgent',rows,$('v-follow'));}catch(_){toast('تعذّر تحميل الأصناف، جرّب مرة ثانية');}finally{b.disabled=false;}};
var FU_MORE={p:false,m:false};
function fuReasonBox(cur,opts){ return `${cur?`<div class="chips fuCur" style="margin-top:6px"><span class="badge s-ok">السبب: ${esc(cur.reason)}${cur.note?' — '+esc(cur.note):''}</span><span class="hint">${esc(cur.by)} · ${esc(cur.at)}</span> <button class="btn ghost fuEdit" style="padding:2px 8px;font-size:12px">تغيير</button></div>`:''}
  <div class="fuBox ${cur?'hidden':''}"><select class="fuR">${opts}</select><input class="fuN" placeholder="ملاحظة (اختياري)" maxlength="300"><button class="btn fuSave">حفظ</button></div>`; }
var FU_F='all', FU_SUP='';
function fuView(){
  const d=FU, _v=VA(), sc=p=>(!FU_SUP||p.sup===FU_SUP)&&(!_v||(_v.k==='s'?p.sup===_v.n:(p.name===_v.n||(p.proms||[]).includes(_v.n))));
  const P=d.proms.filter(sc), O=d.markets.filter(m=>!m.proms.length&&sc(m));
  const MK=d.markets.filter(sc);
  return {P,O,MK,need:P.filter(p=>!p.reason).length+O.filter(m=>!m.reason).length,done:P.filter(p=>p.reason).length+O.filter(m=>m.reason).length};
}
function fuRender(){
  const d=FU, isAll=SUP&&SUP.region==='all'&&!VA();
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
  const sb=$('fuSend'); if(sb) sb.onclick=()=>fuShareDialog(sups,FU_SUP);
  const bindBox=(el,save)=>{ if(SUP?.region!=='all'){ el.querySelector('.fuBox')?.classList.add('hidden'); el.querySelector('.fuEdit')?.classList.add('hidden'); return; } const box=el.querySelector('.fuBox'); const ed=el.querySelector('.fuEdit'); if(ed) ed.addEventListener('click',()=>box.classList.toggle('hidden'));
    el.querySelector('.fuSave').addEventListener('click',async e=>{ const r=el.querySelector('.fuR').value, n=el.querySelector('.fuN').value.trim();
      if(!r){ toast('اختر السبب'); return; } if(r==='أخرى'&&!n){ toast('اكتب السبب في الملاحظة'); el.querySelector('.fuN').focus(); return; }
      const b=e.target; b.disabled=true; try{ await save(r,n); toast('✓ تم حفظ السبب'); fuRender(); }catch(err){ toast(errMsg(err)); b.disabled=false; } }); };
  $('fuOut').querySelectorAll('.fuP').forEach(el=>{ const p=FU.proms.find(x=>x.emp===el.dataset.emp); bindBox(el,async(r,n)=>{ p.reason=await run('setPromReason',PIN,SUP.code,p.emp,r,n,FU.days); }); });
  $('fuOut').querySelectorAll('.fuMk').forEach(el=>{ const m=FU.markets[+el.dataset.i]; bindBox(el,async(r,n)=>{ m.reason=await run('setNoEntryReason',PIN,SUP.code,m.market,r,n,FU.days); }); });
}
const fuPdfName=sc=>'YCheck_متابعة_المروجين_'+(sc?String(sc).replace(/\s+/g,'_')+'_':'')+String(FU.to||'').replace(/\D+/g,'-')+'.pdf';
async function fuShareIsolated(pages,css){
 await loadCertLibs(); const doc=new window.jspdf.jsPDF({unit:'pt',format:'a4'});
 const f=document.createElement('iframe');f.setAttribute('aria-hidden','true');f.tabIndex=-1;f.style.cssText='position:fixed;left:-10000px;top:0;width:794px;height:1123px;border:0;pointer-events:none';document.body.appendChild(f);
 try{const d=f.contentDocument;d.documentElement.lang='ar';d.body.style.cssText='margin:0;direction:rtl;font-family:Cairo,Tahoma,sans-serif;color:#192E5D';
 const st=d.createElement('style');st.textContent=css;d.head.appendChild(st);const font=d.createElement('link');font.rel='stylesheet';font.href='/lib/fonts.css';const loaded=new Promise((ok,no)=>{font.onload=ok;font.onerror=no});d.head.appendChild(font);
 try{await withT(loaded,4000);if(d.fonts)await withT(d.fonts.ready,3000);}catch(_){}
 const W=doc.internal.pageSize.getWidth(),H=doc.internal.pageSize.getHeight();
 for(let i=0;i<pages.length;i++){const p=pages[i];d.body.replaceChildren(p);let c;try{c=await withT(html2canvas(p,{scale:1.5,backgroundColor:'#fff',logging:false,imageTimeout:2500,windowWidth:794,windowHeight:1123,scrollX:0,scrollY:0}),15000,'render');if(!c.width||!c.height)throw Error('render');if(i)doc.addPage();doc.addImage(c.toDataURL('image/jpeg',.85),'JPEG',0,0,W,H);}finally{if(c)c.width=c.height=0;p.remove();}}
 return doc;
 }finally{f.remove();}
}
function fuShareDialog(names,selected){
 const o=document.createElement('div');o.className='rsn-ov';o.innerHTML=`<section class="rsn" role="dialog" aria-modal="true" aria-label="مشاركة تقرير المتابعة"><h3>مشاركة تقرير المتابعة</h3><label for="fu-share-name">المشرف</label><select id="fu-share-name" style="width:100%"><option value="">اختر مشرفًا</option>${names.map(n=>`<option value="${esc(n)}">${esc(n)}</option>`).join('')}</select><label for="fu-share-message" style="display:block;margin-top:10px">الرسالة مع التقرير</label><textarea id="fu-share-message" rows="7" maxlength="850" style="width:100%;resize:vertical"></textarea><p class="hint" data-copy-note>إذا ما ظهر النص في واتساب، انسخه وألصقه مع التقرير.</p><p class="hint" aria-live="polite" data-status>يُجهّز تقرير المشرف المحدد فقط.</p><div class="act"><button type="button" class="go2" data-build>جهّز PDF</button><button type="button" class="go2 hidden" data-share>شارك PDF</button><button type="button" class="btn sec" data-copy>نسخ النص</button><a class="btn sec hidden" data-download>تحميل PDF</a><button type="button" class="no">إغلاق</button></div></section>`;
 const q=k=>o.querySelector(k),sel=q('select'),status=q('[data-status]'),prepare=q('[data-build]'),share=q('[data-share]'),dl=q('[data-download]');let file,url,closed=false;const msg=q('textarea');msg.value="السلام عليكم، هذا تقرير متابعة فريقك في يلا شيك.\nراجع التقرير يوميًا وتابع مع المروجين الأسواق اللي ما فيها إدخالات والحالات اللي ما تسجّل لها سبب. المتابعة اليومية تساعدنا نلحق الأصناف قبل انتهاء صلاحيتها ونقلّل الهدر.\nإذا الصنف منتهي أو باقي له أقل من 30 يوم وما انسحب، سجّل السبب الفعلي. بعد ما ترسل تفاصيله للمبيعات، أكّد الإرسال واحفظ المتابعة في التطبيق.\nيعطيك العافية.";const note=q('[data-copy-note]');q('[data-copy]').onclick=async()=>{try{await navigator.clipboard.writeText(msg.value);note.textContent='تم نسخ النص. ألصقه مع التقرير في واتساب.'}catch(_){msg.focus();msg.select();note.textContent='حددت لك النص. انسخه وألصقه مع التقرير.'}};
 const dispose=()=>{if(url){URL.revokeObjectURL(url);url=null}file=null;share.classList.add('hidden');dl.classList.add('hidden')};
 const close=()=>{closed=true;dispose();o.remove()};q('.no').onclick=close;o.onclick=e=>{if(e.target===o)close()};o.onkeydown=e=>{if(e.key==='Escape')close()};
 const choose=()=>{dispose();prepare.disabled=!names.includes(sel.value);status.textContent='يُجهّز تقرير المشرف المحدد فقط.'};if(names.includes(selected))sel.value=selected;sel.onchange=choose;choose();document.body.appendChild(o);sel.focus();
 prepare.onclick=async()=>{const n=sel.value;if(!names.includes(n))return;dispose();prepare.disabled=sel.disabled=true;status.textContent='جارِ تجهيز PDF…';
  try{const doc=await fuPdfDoc(n,true);if(closed)return;const blob=doc.output('blob');if(!blob.size)throw Error('render');const name=fuPdfName(n);file=new File([blob],name,{type:'application/pdf'});url=URL.createObjectURL(file);dl.href=url;dl.download=name;dl.classList.remove('hidden');
   if(navigator.canShare&&navigator.canShare({files:[file]}))share.classList.remove('hidden');status.textContent='PDF جاهز. اختر محادثة المشرف عند المشاركة، أو حمّل الملف وأرفقه بنفسك.';
  }catch(_){if(!closed)status.textContent='تعذّر تجهيز PDF. جرّب مرة أخرى أو استخدم Excel.'}
  finally{if(!closed)prepare.disabled=sel.disabled=false;}
 };
 share.onclick=async()=>{if(!file)return;try{const payload={files:[file],title:file.name,text:msg.value.trim()};if(navigator.canShare&&navigator.canShare(payload))await navigator.share(payload);else status.textContent='المشاركة مع النص غير متاحة. انسخ النص وحمّل PDF وأرفقه بنفسك.';}catch(e){if(e?.name!=='AbortError')status.textContent='المشاركة غير متاحة. انسخ النص وحمّل PDF وأرفقه بنفسك.';}};
}
async function fuPdfDoc(scope,isolated=false){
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
  try{ return await (isolated?fuShareIsolated(pages,st.textContent):pagesToPdf(pages,false)); } finally{ host.remove(); }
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
/* Durable supervisor follow-up; the legacy report and PDF stay intact. */
let yxRows=[],yxSelected='need',yxEpoch=0,yxScope=null, yxFetch=0;
const yxSafe=()=>SUP && !VA() && (SUP.region==='all'||PERMS.follow!==false);
function yxText(k){return ({need:'تحتاج سبب',saved:'السبب محفوظ',started:'بدأ العمل',closed:'مغلقة'})[k]||'';}
function yxPaintBadge(n){const b=$('yxTabCount');b.textContent=String(n||0);b.classList.toggle('hidden',!n);}
function yxReset(){yxEpoch++;yxScope=null;yxRows=[];yxDailyQueue='idle';yxDaily={token:null,state:'idle',rows:[],at:0};FUD={};yxPaintBadge(0);$('yxRows').innerHTML='';document.querySelectorAll('[data-yx-overlay]').forEach(o=>o.remove());yxDailyDraw();}
async function yxLoad(paint){
 if(!yxSafe()){yxReset();return;}
 const token=SUP.code,epoch=yxEpoch,request=++yxFetch;
 if(paint&&curTab==='follow'){yxDailyQueue='loading';yxScope=null;yxRows=[];$('yxRows').textContent='';$('yxStatus').textContent='جارِ تحميل حالات المتابعة…';yxDailyPull();yxDailyDraw();}
 try{const v=await run('yxFollowQueue',token);if(epoch!==yxEpoch||request!==yxFetch||!yxSafe()||SUP.code!==token)return;
  if(!Array.isArray(v?.cases)||v.cases.some(x=>!x||!['need','saved','started','closed'].includes(x.status)))throw Error('Invalid follow-up response');
  yxScope=token;yxRows=v.cases;yxDailyQueue='ready';yxPaintBadge(yxFri(yxToday())?0:Number(v?.need)||0);
  $('yxStatus').textContent='الأسبوع التشغيلي من السبت إلى الخميس · '+String(v.week_start||'')+' · الرقم يحسب كل حالة لمروّج في سوق واحد';if(curTab==='follow')yxDraw();yxDailyDraw();}
 catch(_){if(epoch!==yxEpoch||request!==yxFetch||SUP?.code!==token)return;yxDailyQueue='error';yxScope=null;yxRows=[];yxPaintBadge(0);$('yxRows').textContent='';$('yxStatus').textContent='ما قدرنا نحدّث حالات المتابعة. اضغط تحديث.';yxDailyDraw();}
}
function yxDraw(){
 const holder=$('yxRows');if(yxDailyQueue!=='ready'){holder.replaceChildren();return;}const list=yxRows.filter(c=>yxSelected==='all'||c.status===yxSelected);
 holder.innerHTML=list.map(c=>{const i=yxRows.indexOf(c), date=c.leave_start&&c.leave_end?'<p class="hint">إجازة: <bdi dir="ltr">'+esc(c.leave_start)+'</bdi> إلى <bdi dir="ltr">'+esc(c.leave_end)+'</bdi>'+ (c.coverage_name?' · البديل: '+esc(c.coverage_name):'')+'</p>':'';
  return '<article class="ent" tabindex="-1" data-yx-case="'+i+'" style="display:block"><div class="d"><b>'+esc(c.pn||'سوق بدون مروّج')+'</b> · '+esc(c.mn)+'</div><p><span class="badge '+(c.status==='need'?'s-exp':'s-ok')+'">'+yxText(c.status)+'</span></p>'+(c.reason?'<p class="hint">السبب: '+esc(c.reason)+(c.note?' · '+esc(c.note):'')+'</p>':'')+date+(c.status==='need'&&c.mid&&!yxFri(yxToday())?'<div class="yx-quick" aria-label="حفظ سبب بضغطة">'+yxSimple.map((r,n)=>'<button type="button" class="btn ghost" data-yxquick="'+n+'">'+esc(r)+'</button>').join('')+'</div>':'')+(c.status==='need'||c.status==='saved'?'<button type="button" class="btn sec" data-yxedit="'+i+'">'+(c.status==='need'?'تسجيل السبب':'تعديل السبب')+'</button>':'')+(c.status==='started'?'<p class="hint">أول إدخال لا يقفل الحالة.</p><button type="button" class="btn sec" data-yxclose="'+i+'">تأكيد اكتمال الجرد</button>':'')+'</article>';}).join('')||'<p class="hint">ما فيه حالات في هذا الاختيار.</p>';
}
async function yxEdit(c){
 if(!yxSafe()||yxScope!==SUP.code)return;const token=SUP.code,epoch=yxEpoch;
 const o=document.createElement('div');o.className='rsn-ov';o.setAttribute('data-yx-overlay','');o.innerHTML='<section class="rsn" role="dialog" aria-modal="true" aria-label="سبب عدم الإدخال"><h3>سبب عدم الإدخال</h3><div class="hint">'+esc(c.pn||'سوق بدون مروّج')+' · '+esc(c.mn)+'</div><form><label>السبب<select name="why" required><option value="">اختر السبب</option>'+(c.pid?'<option>إجازة</option>':'')+'<option>لم تتم الزيارة</option><option>مشكلة تقنية</option><option>أخرى</option></select></label><div class="hidden" data-leave><label>بداية الإجازة<input name="lo" type="date"></label><label>نهاية الإجازة<input name="hi" type="date"></label><label>البديل<select name="cover" aria-label="البديل"><option value="">جارِ تحميل البدلاء…</option></select></label><p class="hint">إذا ما ظهر البديل، استخدم طلب التغطية المعتاد أولاً. حفظ السبب ما يفتح صلاحية للسوق.</p></div><label>ملاحظة<input name="note" maxlength="300" value="'+esc(c.note||'')+'"></label><p class="hint" role="status" data-err></p><button type="submit" class="btn">حفظ السبب</button> <button type="button" class="btn ghost" data-cancel>إلغاء</button></form></section>';
 document.body.appendChild(o);const f=o.querySelector('form'), el=n=>f.elements.namedItem(n), leave=o.querySelector('[data-leave]'), err=o.querySelector('[data-err]'), submit=o.querySelector('[type=submit]');
 o.querySelector('[data-cancel]').onclick=()=>o.remove();o.onkeydown=e=>{if(e.key==='Escape')o.remove()};
 const show=()=>{const l=el('why').value==='إجازة';leave.classList.toggle('hidden',!l);for(const k of ['lo','hi','cover'])el(k).required=l;el('note').required=el('why').value==='أخرى';};
 el('why').value=c.reason||'';el('lo').value=c.leave_start||'';el('hi').value=c.leave_end||'';el('why').onchange=show;show();el('why').focus();
 if(c.pid)run('yxFollowOptions',token,c.mid,c.pid).then(v=>{if(!o.isConnected||epoch!==yxEpoch)return;el('cover').innerHTML='<option value="">'+(v.length?'اختر البديل':'لا يوجد بديل بصلاحية السوق')+'</option>'+v.map(x=>'<option value="'+esc(x.id)+'">'+esc(x.name)+'</option>').join('');el('cover').value=c.coverage_id||'';}).catch(()=>{el('cover').innerHTML='<option value="">تعذّر تحميل البدلاء</option>';});
 f.onsubmit=async e=>{e.preventDefault();if(epoch!==yxEpoch||!yxSafe()||SUP.code!==token)return;const l=el('why').value==='إجازة';if(el('why').value==='أخرى'&&!el('note').value.trim()){err.textContent='اكتب سبب أخرى في الملاحظة.';el('note').focus();return;}if(l&&el('hi').value<el('lo').value){err.textContent='نهاية الإجازة لازم تكون في تاريخ البداية أو بعده.';return;}submit.disabled=true;err.textContent='';try{await run('yxFollowReason',token,c.mid,c.pid,el('why').value,el('note').value,l?el('lo').value:null,l?el('hi').value:null,l?el('cover').value:null);if(!o.isConnected||epoch!==yxEpoch)return;o.remove();toast('تم حفظ السبب');await yxLoad(true);}catch(e){err.textContent=errMsg(e);submit.disabled=false;}};
}
$('yxRows').addEventListener('click',async ev=>{const b=ev.target.closest('button');if(!b||!yxSafe()||yxScope!==SUP.code)return;if(b.dataset.yxquick!==undefined){const article=b.closest('[data-yx-case]');if(article&&!yxFri(yxToday()))void yxQuick(yxRows[+article.dataset.yxCase],yxSimple[+b.dataset.yxquick],article);return;}if(b.dataset.yxedit!==undefined){yxEdit(yxRows[+b.dataset.yxedit]);return;}if(b.dataset.yxclose!==undefined){const c=yxRows[+b.dataset.yxclose];if(c?.status!=='started')return;if(!b.dataset.arm){b.dataset.arm='1';b.textContent='تأكيد: راجعت التقرير والجرد مكتمل';setTimeout(()=>{if(b.isConnected){delete b.dataset.arm;b.textContent='تأكيد اكتمال الجرد';}},5000);return;}b.disabled=true;try{await run('yxFollowComplete',SUP.code,c.id);toast('تم إغلاق الحالة');await yxLoad(true);}catch(e){toast(errMsg(e));b.disabled=false;}}});
let yxDaily={token:null,state:'idle',rows:[],at:0},yxDailyReq=0,yxDailyQueue='idle',yxQuickBusy=new Set();
const yxToday=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Riyadh',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const yxFri=date=>new Date(date+'T12:00:00Z').getUTCDay()===5;
const yxItemKey=e=>String(e.id||[e.sku,e.market,e.expiry,e.batch].join('|'));
const yxSimple=['لم تتم الزيارة','مشكلة تقنية'];
function yxDailyDraw(){
 const box=$('yxDaily');const ok=yxSafe()&&curTab==='follow';box.classList.toggle('hidden',!ok);if(!ok){$('yxDailyList').textContent='';return;}
 const s=yxDaily.token===SUP.code?yxDaily.state:'loading',error='ما قدرنا نحدّث',loading='جارِ التحديث…',fri=yxFri(yxToday());
 const need=yxDailyQueue==='ready'&&!fri?yxRows.filter(c=>c.status==='need'):[],started=yxDailyQueue==='ready'?yxRows.filter(c=>c.status==='started'):[];
 const items=s==='ready'?yxDaily.rows.filter(e=>e&&!e._pending&&fuUrgent(e)&&(+e.cs||0)+(+e.ou||0)+(+e.pc||0)>0&&!fuTracked(e,yxItemKey(e)).length).sort((a,b)=>String(a.expiry).localeCompare(String(b.expiry))):[];
 const q=yxDailyQueue==='error'?error:yxDailyQueue==='ready'?'':loading;
 const labels={need:'سوق يحتاج سبب',started:'جرد بدأ وما تقفل',item:'صنف يحتاج متابعة قبل السحب'};
 const more=(key,n)=>`<button type="button" class="btn ghost yx-daily-more" data-daily-all="${key}">عرض القائمة (${n})</button>`;
 const cases=(kind,arr,note)=>`<article class="yx-daily-group"><h3>${labels[kind]}</h3>${note?`<p class="hint">${note}</p>`:!arr.length?'<p class="hint">ما فيه حالات مفتوحة</p>':arr.slice(0,3).map(c=>`<button type="button" class="btn ghost yx-daily-jump" data-daily-case="${yxRows.indexOf(c)}"><bdi>${esc(c.mn)}</bdi>${c.pn?`<small>${esc(c.pn)}</small>`:''}</button>`).join('')+(arr.length>3?more(kind,arr.length):'')}</article>`;
 const rows=items.slice(0,3).map(e=>`<button type="button" class="btn ghost yx-daily-jump" data-daily-item="${esc(yxItemKey(e))}"><bdi>${esc(ARN.get(String(e.sku))||e.desc||e.sku)}</bdi><small>${esc(e.market||'')} · ${esc(String(e.expiry||'').slice(0,10))}</small></button>`).join('');
 const urgent=`<article class="yx-daily-group"><h3>${labels.item}</h3>${s==='error'?`<p class="hint">${error}</p>`:s!=='ready'?`<p class="hint">${loading}</p>`:!items.length?'<p class="hint">ما فيه أصناف تنتظر المتابعة</p>':rows+(items.length>3?more('item',items.length):'')}</article>`;
 $('yxDailyList').innerHTML=urgent+cases('need',need,q||(fri?'الجمعة إجازة، ما نطلب أسباب جديدة اليوم.':''))+cases('started',started,q);
 $('yxDailyRefresh').disabled=s==='loading'||yxDailyQueue==='loading';
}
async function yxDailyPull(force=false){
 if(!yxSafe()||curTab!=='follow')return;
 const token=SUP.code;if(!force&&yxDaily.token===token&&(yxDaily.state==='loading'||(yxDaily.state==='ready'&&Date.now()-yxDaily.at<120000))){yxDailyDraw();return;}
 const serial=++yxDailyReq,epoch=yxEpoch,live=()=>serial===yxDailyReq&&epoch===yxEpoch&&yxSafe()&&SUP?.code===token;
 yxDaily={token,state:'loading',rows:[],at:0};yxDailyDraw();
 try{const [rows,ok]=await Promise.all([run('getSupEntries',PIN,token),fdLoad()]);if(!live())return;if(!Array.isArray(rows)||!ok)throw Error('Unavailable');yxDaily={token,state:'ready',rows,at:Date.now()};}
 catch(_){if(!live())return;yxDaily={token,state:'error',rows:[],at:0};}yxDailyDraw();
}
function yxDailyGo(kind,index){
 if(!yxSafe()||yxScope!==SUP.code||yxDailyQueue!=='ready')return;
 yxSelected=kind;$('yxFilter').value=kind;yxDraw();
 const node=index==null?$('yxPanel'):$('yxRows').querySelector('[data-yx-case="'+index+'"]');
 if(node){node.scrollIntoView({block:'start'});node.focus({preventScroll:true});}
}
$('yxDailyRefresh').onclick=()=>{yxDailyPull(true);yxLoad(true);};
$('yxDailyList').onclick=ev=>{
 const b=ev.target.closest('button');if(!b||!yxSafe()||curTab!=='follow')return;
 if(b.dataset.dailyCase!==undefined){const i=Number(b.dataset.dailyCase),c=yxRows[i];if(c&&(c.status==='started'||c.status==='need'))yxDailyGo(c.status,i);return;}
 const k=b.dataset.dailyAll;if(k==='need'||k==='started'){yxDailyGo(k,null);return;}
 if(yxDaily.token!==SUP.code||yxDaily.state!=='ready')return;
 const row=yxDaily.rows.find(e=>yxItemKey(e)===b.dataset.dailyItem);
 if(row&&fuUrgent(row)&&!fuTracked(row,yxItemKey(row)).length)openTier('fuUrgent',yxDaily.rows,$('v-follow'),row.market,yxItemKey(row));
 else if(k==='item')openTier('fuUrgent',yxDaily.rows,$('v-follow'));
};
async function yxQuick(c,reason,article){
 if(!c||c.status!=='need'||!c.mid||!yxSimple.includes(reason)||!yxSafe()||yxScope!==SUP.code||yxDailyQueue!=='ready')return;
 const token=SUP.code,epoch=yxEpoch,key=JSON.stringify([c.mid,c.pid]);if(yxQuickBusy.has(key))return;
 yxQuickBusy.add(key);article.querySelectorAll('button').forEach(b=>b.disabled=true);
 try{const id=await run('yxFollowReason',token,c.mid,c.pid??null,reason,'',null,null,null);if(!Number.isInteger(Number(id))||Number(id)<1)throw Error('لم يتأكد الحفظ');if(epoch!==yxEpoch||SUP?.code!==token)return;toast('تم حفظ السبب');await yxLoad(true);}
 catch(e){if(epoch===yxEpoch&&SUP?.code===token)toast(errMsg(e));}
 finally{yxQuickBusy.delete(key);if(article.isConnected)article.querySelectorAll('button').forEach(b=>b.disabled=false);}
}

/* Read-only daily activity. Missing context never counts as missed work. */
let yxTrend={key:'',state:'idle',days:[],queue:null},yxTrendReq=0;
const yxTrendOK=()=>SUP&&SUP.region!=='all'&&!VA()&&PERMS.activity!==false&&curTab==='act';
const yxWeekDays=dt=>Array.from({length:7},(_,i)=>new Date(Date.parse(dt+'T12:00:00Z')-(6-i)*86400000).toISOString().slice(0,10));
function yxTrendDay(v,date,range){
 if(v?.date!==date||(range&&v.from!==date)||!Array.isArray(v.proms))return null;
 const m=new Map(),dup=new Set();for(const p of v.proms){const id=String(p?.emp??''),n=p?.today;if(!id||n===null||n===undefined||n===''||!Number.isSafeInteger(Number(n))||Number(n)<0)continue;if(m.has(id))dup.add(id);m.set(id,Number(n));}
 for(const id of dup)m.delete(id);return m;
}
function yxTrendLoad(force=false){
 if(!yxTrendOK())return;
 const token=SUP.code,date=yxToday(),key=JSON.stringify([token,date]),epoch=yxEpoch;
 if(yxTrend.key===key&&(yxTrend.state==='loading'||(!force&&Date.now()-(yxTrend.at||0)<120000)))return;
 const serial=++yxTrendReq,dates=yxWeekDays(date);yxTrend={key,state:'loading',days:[],queue:null};
 const range=dates.map(day=>day===date&&yxTrendDay(ACT,date,false)?Promise.resolve(yxTrendDay(ACT,date,false)):yxFri(day)?Promise.resolve(null):run('promActivityR',PIN,token,day,day).then(v=>yxTrendDay(v,day,true)).catch(()=>null));
 const cases=PERMS.follow!==false?run('yxFollowQueue',token).then(v=>Array.isArray(v?.cases)?v.cases:null).catch(()=>null):Promise.resolve(null);
 Promise.all([Promise.all(range),cases]).then(([rows,queue])=>{if(serial!==yxTrendReq||epoch!==yxEpoch||SUP?.code!==token)return;
  yxTrend={key,state:'ready',days:dates.map((date,i)=>({date,counts:rows[i]})),queue,at:Date.now()};if(yxTrendOK()&&ACT)renderAct();});
}
function yxTrendHtml(p){
 if(!yxTrendOK())return '';
 const name=String(p.name||''),emp=String(p.emp??''),date=yxToday(),key=JSON.stringify([SUP.code,date]);
 if(yxTrend.key!==key||yxTrend.state!=='ready')return '<div class="hint yx-trend">جارِ تحميل آخر 7 أيام…</div>';
 const q=yxTrend.queue||[],same=(ACT?.proms||[]).filter(x=>x.name===name),known=new Set(q.filter(c=>c.pn===name&&c.pid).map(c=>c.pid)),pid=same.length===1&&known.size===1?[...known][0]:null;
 const knownDates=(c,d)=>c.reason==='إجازة'&&c.leave_start&&c.leave_end&&d>=c.leave_start&&d<=c.leave_end;
 const tally=yxTrend.days.map(({date:d,counts})=>{
  const n=counts?.get(emp),l=pid&&q.some(c=>c.pid===pid&&knownDates(c,d)),c=pid&&q.some(c=>c.coverage_id===pid&&knownDates(c,d));
  const info=yxFri(d)?['fri','الجمعة إجازة','ج']:l?['leave','إجازة مسجّلة','إ']:c?['cov','تغطية مسجّلة','ت']:n===undefined?['unknown','غير متاح','؟']:n>0?['yes',n+' إدخال',n]:d===date?['open','لا إدخالات حتى الآن','0']:['zero','لا إدخال مسجّل، حالة الدوام غير مؤكدة','0'];
  const value=typeof n==='number'&&n>0&&['fri','leave','cov'].includes(info[0])?' · '+n+' إدخال':'';
  return `<span class="yx-trend-cell" data-kind="${info[0]}" title="${d}: ${info[1]}${value}" aria-label="${d}: ${info[1]}${value}"><small>${d.slice(8)}</small><b>${info[2]}</b></span>`;
 }).join('');
 return `<div class="yx-trend"><small class="hint">آخر 7 أيام · إدخالات مسجّلة</small><div class="yx-trend-days">${tally}</div><small class="hint">ج: الجمعة · إ: إجازة · ت: تغطية · ؟: غير متاح</small></div>`;
}

let adminWatchSeq=0, awData=null, awFilter='all';
const awLabels={in:'دخلوا اليوم',out:'لا دخول مسجّل',team:'فرق فيها إدخالات',pending:'فرق فيها أعضاء بلا إدخال',none:'دخلوا بلا متابعة موثّقة'};
const awSections={actions:'استخدام التطبيق',work:'المتابعة الموثّقة',team:'إدخالات الفريق',next:'المطلوب اليوم'};
const awOK=()=>!!(SUP&&SUP.region==='all'&&!VA()&&curTab==='adminWatch');
const awNum=x=>x!==null&&x!==undefined&&x!==''&&Number.isInteger(Number(x))&&Number(x)>=0?Number(x):null;
const awSeen=x=>!!(x.seenToday||(x.todayAct||{})['دخول']);
function awTeam(x){const total=awNum(x.team),done=awNum(x.teamRec);return total===null||done===null||done>total?null:{total,done,missing:total-done};}
function awWork(x){const d=x.evidence;if(!d||d.verified!==true)return null;const counts=[d.items,d.reasons,d.closed].map(awNum);return counts.includes(null)?null:counts;}
function awFlags(x){const t=awTeam(x), w=awWork(x), flags=[];
 if(!awSeen(x))flags.push('تحقّق من عدم وجود دخول مسجّل اليوم.');
 if(w&&w.every(n=>n===0))flags.push('لا توجد متابعة موثّقة اليوم. راجع الحالات المفتوحة وسجّل الإجراء.');
 if(t?.missing)flags.push('راجع '+t.missing+' من أعضاء الفريق بلا إدخال وسجّل السبب عند الحاجة.');
 if(!flags.length)flags.push('لا توجد نقطة متابعة ظاهرة في البيانات المتاحة.');return flags;
}
const awMatches={all:()=>true,in:awSeen,out:x=>!awSeen(x),team:x=>(awTeam(x)?.done||0)>0,pending:x=>(awTeam(x)?.missing||0)>0,none:x=>awSeen(x)&&!!awWork(x)?.every(n=>n===0)};
const awUsage=x=>{const a=x.todayAct||{},v=x.views||{};return [awSeen(x)?'الدخول مسجّل'+(x.first?' · أول دخول '+x.first:''):'لا دخول مسجّل اليوم',v.follow||a['المتابعة']?'فتح المتابعة':'فتح المتابعة: غير مسجّل',v.activity||a['النشاط']?'فتح النشاط':'فتح النشاط: غير مسجّل',v.reports===true?'فتح التقارير':v.reports===false?'فتح التقارير: غير مسجّل':null].filter(Boolean);};
const awEvidence=x=>{const w=awWork(x);return w?['متابعات الأصناف المحفوظة: '+w[0],'أسباب الحالات المسجّلة: '+w[1],'الحالات التي أغلقها: '+w[2]]:['بيانات المتابعة الموثّقة غير متاحة لهذا المشرف.'];};
const awDate=()=>awData?.date||'—';
const awRows=()=>awData?.sups?.filter(awMatches[awFilter]||awMatches.all)||[];
const awList=ls=>'<ul>'+ls.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul>';
function adminWatchRender(){
 if(!awOK()||!awData)return;
 const all=awData.sups, list=awRows(), teams=all.map(awTeam), complete=teams.every(Boolean),sum=k=>teams.reduce((n,t)=>n+(t?.[k]||0),0),known=all.filter(x=>awWork(x)!==null).length;
 const tile=(k,n,label,sub='')=>'<button type="button" data-aw="'+k+'" aria-pressed="'+(awFilter===k)+'"><b><bdi>'+n+'</bdi></b><span>'+label+'</span>'+(sub?'<small>'+sub+'</small>':'')+'</button>';
 $('adminWatchTiles').innerHTML=tile('in',all.filter(awSeen).length+' / '+all.length,'مشرفون دخلوا اليوم')+tile('out',all.filter(x=>!awSeen(x)).length,'بلا دخول مسجّل')+tile('team',complete?sum('done')+' / '+sum('total'):'—','أعضاء سجّلوا اليوم','يعرض الفرق التي سجّلت')+tile('pending',complete?String(sum('missing')):'—','أعضاء بلا إدخال','يعرض الفرق التي تحتاج متابعة')+(known?tile('none',all.filter(awMatches.none).length,'دخلوا بلا متابعة موثّقة',known<all.length?'للبيانات المتاحة فقط':''):'');
 const label=awFilter==='all'?'كل المشرفين':awLabels[awFilter];
 $('adminWatchScope').innerHTML='<span>المعروض: <b>'+list.length+' من '+all.length+'</b> · '+esc(label)+'</span><div>'+ (awFilter!=='all'?'<button type="button" class="btn ghost" data-aw="all">مسح الفلتر</button> ':'')+'<button type="button" class="btn" id="awReportGo" '+(list.length?'':'disabled')+'>إعداد تقرير متابعة</button></div>';
 $('adminWatchRows').innerHTML=list.length?list.map((x,i)=>{const t=awTeam(x),w=awWork(x),seen=awSeen(x);return '<article class="awCard"><div class="awHead"><h3><bdi>'+esc(x.name)+'</bdi></h3><span class="badge '+(seen?'s-ok':'s-exp')+'">'+(seen?'دخل اليوم':'لا دخول مسجّل')+'</span></div><p class="hint">'+(t?'الفريق: سجّل '+t.done+' من '+t.total+' · بلا إدخال: '+t.missing+' · إجمالي الإدخالات: '+(awNum(x.entries)??'—'):'بيانات الفريق غير متوفرة')+'</p><div class="awGrid"><div class="awPane"><strong>استخدام التطبيق</strong>'+awList(awUsage(x))+'</div><div class="awPane"><strong>المتابعة الموثّقة</strong>'+awList(awEvidence(x))+'</div></div><p class="awFlag">المطلوب: '+esc(awFlags(x).join(' '))+'</p><div class="awTail"><button class="btn sec" type="button" data-aw-row="'+i+'">إعداد تقرير له</button></div></article>';}).join(''):'<p class="empty">ما فيه مشرفين بهذا الفلتر.</p>';
 $('awReportGo').onclick=()=>awReport();
}
async function adminWatchLoad(){
 if(!awOK())return;const tk=SUP.code,seq=++adminWatchSeq;
 const ok=()=>awOK()&&SUP.code===tk&&adminWatchSeq===seq;
 $('adminWatchStatus').textContent='جارِ تحميل ملخص المشرفين…';
 $('adminWatchTiles').textContent='';$('adminWatchRows').textContent='';$('adminWatchScope').textContent='';
 try{
  let data;try{data=await run('adminWatch',tk);}catch(baseErr){if(!ok())return;data=await run('supActivity',PIN,tk);}if(!ok())return;
  if(!data||!Array.isArray(data.sups))throw Error();if(!awData||awData.date!==data.date)awFilter='all';
  awData={date:data.date,sups:data.sups.filter(x=>typeof x?.name==='string'&&x.name.trim()).sort((a,b)=>Number(awSeen(a))-Number(awSeen(b))||(awTeam(b)?.missing??-1)-(awTeam(a)?.missing??-1)||a.name.localeCompare(b.name,'ar'))};
  $('adminWatchStatus').textContent='متابعة اليوم: '+awDate()+' · توقيت الرياض. فتح الصفحة لا يعني إنجاز المتابعة.';adminWatchRender();
 }catch(_){if(ok())$('adminWatchStatus').textContent='تعذّر تحميل ملخص المشرفين. اضغط تحديث.';}
}
function awReportText(x,keys,date){const t=awTeam(x), sections={actions:awUsage(x),work:awEvidence(x),team:t?['سجّل '+t.done+' من '+t.total,'بلا إدخال: '+t.missing,'إجمالي الإدخالات: '+(awNum(x.entries)??'—')]:['بيانات الفريق غير متوفرة.'],next:awFlags(x)};
return ['تقرير متابعة المشرف · '+date,'المشرف: '+x.name,...keys.map(k=>'\n'+awSections[k]+':\n'+sections[k].map(s=>'• '+s).join('\n'))].join('\n');}
function awReport(x,snapshot=awData,canonical=null){
 const allowed=canonical||awOK;if(!allowed()||!snapshot||canonical&&(!x||!snapshot.sups?.includes(x)))return;const candidates=x?[x]:awRows();if(!candidates.length)return;const tok=SUP.code,date=snapshot.date||'—';
 const o=document.createElement('div');o.className='rsn-ov';o.dataset.yxOverlay='watch';o.innerHTML='<section class="rsn awReport wide" role="dialog" aria-modal="true" aria-label="إعداد تقرير متابعة"><h3>إعداد تقرير متابعة</h3><p class="hint">'+esc(date)+' · التقرير لمشرف واحد، ويحتوي فقط على الأقسام المحددة.</p><label for="awWho">المشرف</label><select id="awWho"></select><div class="awChecks">'+Object.entries(awSections).map(([k,v])=>'<label><input type="checkbox" value="'+k+'" checked>'+v+'</label>').join('')+'</div><b>معاينة التقرير</b><pre aria-live="polite"></pre><p class="hint">المشاركة لا ترسل التقرير تلقائيًا. راجع المعاينة واختر محادثة المشرف.</p><div class="toolbar"><button class="btn" type="button" data-a="share">مشاركة التقرير</button><button class="btn sec" type="button" data-a="copy">نسخ النص</button><button class="btn ghost" type="button" data-a="close">إغلاق</button></div><p class="hint" role="status"></p></section>';
 document.body.appendChild(o);const sel=o.querySelector('select'),p=o.querySelector('pre'),h=o.querySelector('[role=status]'),sh=o.querySelector('[data-a=share]'),cp=o.querySelector('[data-a=copy]');const close=()=>o.remove(),valid=()=>allowed()&&SUP.code===tok&&o.isConnected;
 sel.replaceChildren(...(!x?[new Option('اختر المشرف','')]:[]),...candidates.map((y,i)=>new Option(y.name,String(i))));
 const refresh=()=>{const item=sel.value===''?null:candidates[+sel.value],keys=[...o.querySelectorAll('input:checked')].map(n=>n.value);p.textContent=item&&keys.length?awReportText(item,keys,date):'اختر مشرفًا وقسمًا واحدًا على الأقل.';sh.disabled=!item||!keys.length;cp.disabled=sh.disabled;h.textContent='';};
 o.onchange=refresh;refresh();sel.focus();o.onclick=e=>{if(e.target===o||e.target.dataset.a==='close')close();};o.onkeydown=e=>{if(e.key==='Escape')close();};
 sh.onclick=async()=>{if(!valid()||sh.disabled)return;try{if(navigator.share){await navigator.share({title:'تقرير متابعة المشرف',text:p.textContent});h.textContent='تم فتح المشاركة.';}else{h.textContent='المشاركة غير متاحة على هذا الجهاز. انسخ النص ثم أرسله للمشرف.';}}catch(e){if(e.name!=='AbortError')h.textContent='تعذّرت المشاركة. جرّب نسخ النص.';}};
 cp.onclick=async()=>{if(!valid()||cp.disabled)return;try{await navigator.clipboard.writeText(p.textContent);h.textContent='تم نسخ التقرير.';}catch(_){h.textContent='تعذّر النسخ. حدّد النص في المعاينة وانسخه.';}};
}
$('v-adminWatch').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!awOK())return;if(b.dataset.aw!==undefined){awFilter=b.dataset.aw===awFilter?'all':b.dataset.aw;adminWatchRender();$('adminWatchTiles').querySelector('[data-aw="'+awFilter+'"]')?.focus();}if(b.dataset.awRow!==undefined)awReport(awRows()[+b.dataset.awRow]);});
$('adminWatchReload').onclick=adminWatchLoad;


$('yxRefresh').onclick=()=>yxLoad(true);$('yxFilter').onchange=()=>{yxSelected=$('yxFilter').value;yxDraw();};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&SUP)yxLoad(curTab==='follow');});

$('fuGo').addEventListener('click',fuLoad);

setInterval(()=>{ if(SUP && !document.hidden) loadMkReqs(); },60000);

// ---------- supervisor dashboard ----------
let SD=[], sdBucket='';
const P1COPY={
 ar:{eyebrow:'لوحة المسؤول',title:'ملخص الرئيسية',refresh:'تحديث',refreshLabel:'تحديث ملخص الرئيسية',champions:'الأبطال',supervisors:'المشرفون',reports:'التقارير',friday:'الجمعة إجازة',fridayNote:'لا إدخالات مطلوبة من المروّجين اليوم. تنبيهات الصلاحية تبقى ظاهرة.',attention:'يحتاج تحرّك',allMarkets:'كل الأسواق',expired:'منتهي',expiredNote:'انتهى قبل اليوم',critical:'حرج',criticalNote:'اليوم إلى 30 يومًا',distribution:'توزيع الصلاحيات',near:'31 إلى 60 يومًا',watch:'61 إلى 90 يومًا',healthy:'أكثر من 90 يومًا',search:'بحث وفلاتر الإدخالات',loading:'جارٍ تحميل الأرقام…',refreshing:'جارٍ التحديث. تظهر آخر الأرقام المحمّلة.',failed:'تعذّر تحميل الأرقام. حدّث من قائمة الإدخالات.',stale:'تعذّر التحديث. تظهر آخر الأرقام المحمّلة.',empty:'لا توجد إدخالات.',total:n=>`${n} إدخال`},
 en:{eyebrow:'Manager dashboard',title:'Home summary',refresh:'Refresh',refreshLabel:'Refresh home summary',champions:'Champions',supervisors:'Supervisors',reports:'Reports',friday:'Friday is a day off',fridayNote:'Promoters do not need to submit entries today. Expiry alerts stay visible.',attention:'Needs attention',allMarkets:'All markets',expired:'Expired',expiredNote:'Expired before today',critical:'Critical',criticalNote:'Due today to 30 days',distribution:'Expiry breakdown',near:'31–60 days',watch:'61–90 days',healthy:'Over 90 days',search:'Search and filter entries',loading:'Loading counts…',refreshing:'Refreshing. Showing the last loaded counts.',failed:'Could not load counts. Refresh from the entries list.',stale:'Could not refresh. Showing the last loaded counts.',empty:'No entries.',total:n=>`${n} entries`}
};
const P1ICON={trophy:'<path d="M8 4h8v6a4 4 0 0 1-8 0V4ZM12 14v4m-4 2h8M8 6H4v2a4 4 0 0 0 4 4m8-6h4v2a4 4 0 0 1-4 4"/>',team:'<path d="M16 20v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m17 0v-2a4 4 0 0 0-3-4m-3-10a4 4 0 0 1 0 8"/><circle cx="10" cy="8" r="4"/>',chart:'<path d="M4 19h16M6 15v-4m6 4V5m6 10V8"/>',calendar:'<rect x="4" y="6" width="16" height="15" rx="3"/><path d="M8 3v5m8-5v5M4 11h16m-11 5 2 2 4-4"/>',alert:'<circle cx="12" cy="12" r="9"/><path d="M12 7v6m0 4h.01"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',search:'<circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 5 5"/>'};
const p1Keys=['exp','30','60','90','ok'];
const p1Weekday=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Riyadh',weekday:'short'});
const p1Friday=now=>p1Weekday.format(now)==='Fri';
function p1Draw(root,{counts,ready,selected='',friday,state,lang}){
 const t=P1COPY[lang]||P1COPY.ar;const nf=new Intl.NumberFormat(lang==='ar'?'ar-SA-u-nu-latn':'en');const put=(n,x)=>{if(n.textContent!==x)n.textContent=x};
 root.querySelectorAll('[data-p1]').forEach(e=>put(e,t[e.dataset.p1]));
 const reload=root.querySelector('#mhfReload');reload.setAttribute('aria-label',t.refreshLabel);reload.disabled=mhBusy||state==='loading';
 root.querySelectorAll('[data-p1-icon]').forEach(e=>{if(!e.firstChild)e.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+P1ICON[e.dataset.p1Icon]+'</svg>'});
 root.querySelector('#p1Friday').hidden=!friday;
 root.querySelectorAll('[data-p1-count]').forEach(e=>put(e,ready?nf.format(counts[e.dataset.p1Count]):'—'));
 root.querySelectorAll('[data-p1-bucket]').forEach(e=>{e.disabled=!ready;e.setAttribute('aria-pressed',String(e.dataset.p1Bucket===selected));});
 const total=p1Keys.reduce((a,k)=>a+counts[k],0);put(root.querySelector('#p1Total'),ready?t.total(nf.format(total)):'');
 root.querySelectorAll('[data-p1-seg]').forEach(e=>{const n=ready?counts[e.dataset.p1Seg]:0;e.style.flexGrow=String(n);e.hidden=!n});
 put(root.querySelector('#p1Status'),state==='error'?t[ready?'stale':'failed']:state==='loading'?t[ready?'refreshing':'loading']:(!total?t.empty:''));
}

let yxAuditState={key:'',request:0,state:'empty',rows:[],limit:2,asOf:null,team:"",status:"",sort:'desc'};
const yxAuditAllowed=()=>!SUP||VA()?null:curTab==='sup'&&ownAdminTab()?{panel:'yxAuditAdmin',code:SUP.code,role:'admin'}:curTab==='follow'&&SUP.region!=='all'&&PERMS.follow!==false?{panel:'yxAuditTeam',code:SUP.code,role:'supervisor'}:null;
const yxAuditKey=a=>a?JSON.stringify([a.panel,a.code]):'';
const yxAuditDay=stamp=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Riyadh',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(stamp));
const yxAuditLang=()=>document.documentElement.lang==='en';
const yxAuditText=()=>yxAuditLang()?{title:'Visit progress',team:'Today · Your team',admin:'Today · All teams',refresh:'Refresh',working:'Loading visit progress…',fail:'Visit progress unavailable. Try refreshing.',empty:'No tracked visits today.',unknown:'No count recorded for this visit.',open:'In progress',closed:'Finished',more:'Show more visits',less:'Show fewer',done:(a,b)=>`${a} of ${b} items counted`,seen:'Updated',byTeam:'Supervisor',allTeams:'All supervisors',byState:'Status',allStates:'All statuses',noMatch:'No visits match these filters.',byOrder:'Sort',orderDesc:'Highest to lowest',orderAsc:'Lowest to highest'}:{title:'إنجاز جرد الزيارات',team:'اليوم · فريقك',admin:'اليوم · كل الفرق',refresh:'تحديث',working:'جارِ تحميل إنجاز الزيارات…',fail:'ما قدرنا نحمّل إنجاز الزيارات. جرّب التحديث.',empty:'ما فيه زيارات متابَعة اليوم.',unknown:'عدد الأصناف غير مسجّل لهذه الزيارة.',open:'جارية',closed:'منتهية',more:'عرض زيارات أكثر',less:'عرض أقل',done:(a,b)=>`${a} من ${b} صنفًا جُردت`,seen:'آخر تحديث',byTeam:'المشرف',allTeams:'كل المشرفين',byState:'حالة الزيارة',allStates:'كل الحالات',noMatch:'ما فيه زيارات تطابق الفلاتر.',byOrder:'الترتيب',orderDesc:'الأعلى إلى الأقل',orderAsc:'الأقل إلى الأعلى'};
function yxAuditReset(){const prev=yxAuditState;yxAuditState={key:'',request:prev.request+1,state:'empty',rows:[],limit:2,asOf:null,team:"",status:"",sort:prev.sort||'desc'};for(const id of ['yxAuditTeam','yxAuditAdmin']){const p=$(id);p.hidden=true;if(id==='yxAuditTeam')p.open=false;p.querySelector('[data-av-rows]').replaceChildren();p.querySelector('[data-av-status]').textContent='';}}
function yxAuditVisible(d){return d.rows.filter(x=>(!d.team||x.supervisor===d.team)&&(!d.status||x.state===d.status));}
function yxAuditMarketGroups(rows){
 const markets=new Map(),groups=[];
 for(const x of rows){
  // The existing market RPC supplies progress only for a uniquely identified market name.
  // Without that proof, do not silently merge different markets with the same display name.
  if(!x.market_progress||!x.market){groups.push([x]);continue;}
  if(!markets.has(x.market)){const set=[];markets.set(x.market,set);groups.push(set);}
  markets.get(x.market).push(x);
 }
 return groups;
}
const yxAuditVisitRatio=x=>{const n=x.reviewed,t=x.total;return Number.isSafeInteger(n)&&Number.isSafeInteger(t)&&t>0?n/t:null;};
const yxAuditMarketRatio=x=>{const m=x.market_progress;return m&&Number.isSafeInteger(m.reviewed)&&Number.isSafeInteger(m.total)&&m.total>0?m.reviewed/m.total:null;};
function yxAuditSorted(rows,sort,admin){
 if(sort!=='asc'&&sort!=='desc')return rows;
 const dir=sort==='asc'?1:-1,ratio=admin?yxAuditMarketRatio:yxAuditVisitRatio;
 return rows.map((x,i)=>[x,i]).sort((p,q)=>{const a=ratio(p[0]),b=ratio(q[0]);
  if(a===null&&b===null)return p[1]-q[1];
  if(a===null)return 1;
  if(b===null)return -1;
  if(a!==b)return (a-b)*dir;
  return p[1]-q[1];
 }).map(p=>p[0]);
}
function yxAuditDraw(a=yxAuditAllowed()){
 if(!a||yxAuditKey(a)!==yxAuditState.key)return;
 const p=$(a.panel),t=yxAuditText(),d=yxAuditState, en=yxAuditLang(), fmt=new Intl.NumberFormat(en?'en-GB':'ar-SA-u-nu-latn'), percent=new Intl.NumberFormat(en?'en-GB':'ar-SA-u-nu-latn',{style:'percent'});
 p.hidden=false;p.querySelector('summary>span').textContent=t.title;p.querySelector('[data-av-count]').textContent=d.state==='ready'?fmt.format(d.count):'—';p.querySelector('[data-av-scope]').textContent=t[a.role==='admin'?'admin':'team'];
 const r=p.querySelector('[data-av-refresh]');r.textContent=t.refresh;r.disabled=d.state==='loading';
 const xcopy=en?{visit:'Visit progress',market:'Store completion',unknown:'Not recorded',saved:n=>`${n} saved entries in this store`,num:(n,tot)=>`${n} of ${tot} items`,tiny:'Less than',start:'Visit started'}:{visit:'إنجاز الزيارة',market:'إنجاز السوق',unknown:'غير متاح',saved:n=>`${n} إدخال محفوظ في السوق`,num:(n,tot)=>`${n} من ${tot} صنف`,tiny:'أقل من',start:'بداية الزيارة'};
 const legend=p.querySelector('[data-av-legend]');
 const entryNote=document.createElement('span');entryNote.className='yxAuditSavedLegend';entryNote.textContent=en?'Saved entries: every record, including repeats.':'الإدخالات المحفوظة: كل سجل حتى لو تكرر الصنف.';
 legend.replaceChildren(entryNote);
 const dec=new Intl.NumberFormat(en?'en-GB':'ar-SA-u-nu-latn',{style:'percent',maximumFractionDigits:1});
 const metric=(kind,n,tot)=>{const ratio=n===null||n===undefined||!tot?null:n/tot;const small=ratio>0&&ratio<0.01;
  const label=ratio===null?null:small?(ratio<0.001?`${xcopy.tiny} ${dec.format(0.001)}`:dec.format(Math.floor(ratio*1000+1e-10)/1000)):percent.format(Math.floor(ratio*100+1e-10)/100);
  return `<div class="yxAuditMini" data-kind="${kind}"><strong>${xcopy[kind]}</strong><bdi class="yxAuditPct">${label??'—'}</bdi><span data-av-num>${label===null?xcopy.unknown:xcopy.num(fmt.format(n),fmt.format(tot))}</span>${label===null?'':`<progress max="100" value="${ratio*100}" aria-label="${xcopy[kind]}"></progress>`}</div>`;};
 const body=p.querySelector('[data-av-rows]'), status=p.querySelector('[data-av-status]'), controls=p.querySelector('.yxAuditFilters');body.replaceChildren();
 const time=new Intl.DateTimeFormat(en?'en-GB':'ar-SA-u-nu-latn',{timeZone:'Asia/Riyadh',hour:'2-digit',minute:'2-digit',hour12:false});
 const admin=a.role==='admin',rows=yxAuditSorted(yxAuditVisible(d),admin?d.sort:'',admin),groups=admin?yxAuditMarketGroups(rows):null,visibleCount=groups?groups.length:rows.length;
 if(controls){
  controls.hidden=d.state!=='ready'||!d.rows.length;
  controls.querySelector('[data-av-supervisor-label]').textContent=t.byTeam;controls.querySelector('[data-av-state-label]').textContent=t.byState;const sortLabel=controls.querySelector('[data-av-sort-label]');if(sortLabel)sortLabel.textContent=t.byOrder;
  const teams=[...new Set(d.rows.map(x=>x.supervisor).filter(Boolean))].sort((x,y)=>x.localeCompare(y,en?'en':'ar'));
  const opts=(el,x,v)=>{const next=JSON.stringify(x);if(el.dataset.options!==next){el.replaceChildren(...x.map(([value,text])=>new Option(text,value)));el.dataset.options=next;}el.value=v;};
  opts(controls.querySelector('[data-av-supervisor]'),[['',t.allTeams],...teams.map(x=>[x,x])],d.team);
  opts(controls.querySelector('[data-av-state]'),[['',t.allStates],['open',t.open],['closed',t.closed]],d.status);
  const sortSel=controls.querySelector('[data-av-sort]');if(sortSel)opts(sortSel,[['desc',t.orderDesc],['asc',t.orderAsc]],d.sort==='asc'?'asc':'desc');
 }
 status.textContent=d.state==='loading'?t.working:d.state==='error'?t.fail:!d.rows.length?t.empty:!rows.length?t.noMatch:`${t.seen} ${time.format(new Date(d.asOf))}`;
 legend.hidden=d.state!=='ready'||!rows.length;
 const more=p.querySelector('[data-av-more]');more.hidden=d.state!=='ready'||visibleCount<=2;more.textContent=d.limit>=visibleCount?t.less:admin?(en?'Show more stores':'عرض أسواق أكثر'):t.more;more.setAttribute('aria-expanded',String(d.limit>2));
 if(admin&&d.state==='ready'){
  const count=p.querySelector('[data-av-count]');count.setAttribute('aria-label',en?`${fmt.format(d.count)} visits`:`${fmt.format(d.count)} زيارة`);
  const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n;};
  for(const visits of groups.slice(0,d.limit)){
   const x=visits[0],m=x.market_progress,row=el('article','yxAuditRow vm-card'),title=el('h3','vm-market-title');
   title.title=x.market;title.append(el('bdi','',x.market));row.append(title);
   const tmp=el('div');tmp.innerHTML=metric('market',m?.reviewed,m?.total);const green=tmp.firstElementChild;green.classList.add('vm-market');
   green.querySelector('strong').after(green.querySelector('[data-av-num]'));row.append(green);
   if(m){const saved=el('p','',xcopy.saved(fmt.format(m.saved))); saved.setAttribute('data-av-saved','');row.append(saved);}
   row.append(el('p','vm-section-label',xcopy.visit));const list=el('ul','vm-history');
   for(const v of visits){
    const li=el('li','vm-visit'),badge=el('span','yxAuditBadge',t[v.state]);badge.dataset.state=v.state;
    tmp.innerHTML=metric('visit',v.reviewed,v.total);
    const n=tmp.querySelector('[data-av-num]');n.className='vm-count';
    const pct=tmp.querySelector('.yxAuditPct');pct.classList.add('vm-pct');
    li.append(badge,n,pct);
    const who=[v.promoter,v.supervisor].filter(Boolean).join(' · ');
    if(who){const person=el('small','vm-visit-person');person.title=who;person.append(el('bdi','',who));li.append(person);}
    list.append(li);
   }
   row.append(list);body.append(row);
  }
  return;
 }
 for(const x of d.state==='ready'?rows.slice(0,d.limit):[]){
  const row=document.createElement('article'); row.className='yxAuditRow';
  const m=x.market_progress,g=x.daily_goal,goalValid=g&&Number.isSafeInteger(g.count)&&g.count>=0&&Number.isInteger(g.goal)&&g.goal>0&&g.goal<=999;
  const target=a.role==='supervisor'?`<div class="yxAuditMini" data-kind="goal"><strong>${en?'Today’s target':'هدف اليوم'}</strong><bdi class="yxAuditPct">${goalValid?(en?`${fmt.format(g.count)} of ${fmt.format(g.goal)}`:`${fmt.format(g.count)} من ${fmt.format(g.goal)}`):'—'}</bdi></div>`:'';
  row.innerHTML=`<div class="yxAuditTop"><div><strong><bdi>${esc(x.market)}</bdi></strong><small><bdi>${esc(x.promoter)}</bdi>${a.role==='admin'&&x.supervisor?` · <bdi>${esc(x.supervisor)}</bdi>`:''}</small></div><span class="yxAuditBadge" data-state="${x.state}">${t[x.state]}</span></div><div class="yxAuditMetricPair">${target||metric('visit',x.reviewed,x.total)}${metric('market',m?.reviewed,m?.total)}</div>${target?`<p data-av-saved>${xcopy.visit}: ${x.reviewed===null?xcopy.unknown:xcopy.num(fmt.format(x.reviewed),fmt.format(x.total))}</p>`:''}${m?`<p data-av-saved>${xcopy.saved(fmt.format(m.saved))}</p>`:''}`;
  body.append(row);
 }
}
async function yxAuditLoad(a){
 const key=yxAuditKey(a),request=yxAuditState.request+1,prev=yxAuditState;yxAuditState={key,request,state:'loading',rows:[],limit:2,asOf:null,team:prev.key===key?prev.team:'',status:prev.key===key?prev.status:'',sort:prev.key===key?(prev.sort||'desc'):'desc'};yxAuditDraw(a);
 const current=()=>yxAuditState.request===request&&yxAuditKey(yxAuditAllowed())===key;
 try{
  const validMarket=m=>m==null||(Number.isSafeInteger(m.saved)&&Number.isSafeInteger(m.reviewed)&&Number.isSafeInteger(m.total)&&m.saved>=m.reviewed&&m.reviewed>=0&&m.total>0&&m.total>=m.reviewed);
  const validRow=x=>validMarket(x?.market_progress)&&x&&typeof x.market==='string'&&typeof x.promoter==='string'&&typeof x.supervisor==='string'&&typeof x.visit_day==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x.visit_day)&&['open','closed'].includes(x.state)&&(x.reviewed===null&&x.total===null||Number.isSafeInteger(x.reviewed)&&Number.isSafeInteger(x.total)&&x.total>0&&x.reviewed>=0&&x.reviewed<=x.total);
  const today=yxAuditDay(Date.now()); let rows=[],page=null,asOf=null,count=null;
  for(let i=0;i<20;i++){
   const v=await run(a.role==='supervisor'?'yxGoalVisits':'yxReadVisitProgress',a.code,page,asOf);if(!current())return;
   if(v?.role!==a.role||!Number.isFinite(Date.parse(v.as_of))||yxAuditDay(v.as_of)!==today||!Number.isSafeInteger(v.count)||v.count<0||v.count>1000||!Array.isArray(v.rows)||v.rows.length>50||!v.rows.every(validRow))throw Error('unavailable');
   if(asOf===null){asOf=v.as_of;count=v.count;}else if(asOf!==v.as_of||count!==v.count)throw Error('changed');
   rows.push(...v.rows.filter(x=>x.visit_day===today));
   if(v.next==null){page=null;break;}
   if(!Number.isFinite(Date.parse(v.next.start))||typeof v.next.id!=='string'||v.next.id.length!==36||!v.rows.length||(page&&page.id===v.next.id))throw Error('page');
   page=v.next;
  }
  if(page||rows.length!==count||yxAuditDay(Date.now())!==today)throw Error('incomplete');
  yxAuditState={...yxAuditState,state:'ready',rows,asOf,count,team:rows.some(x=>x.supervisor===yxAuditState.team)?yxAuditState.team:''};
 }catch(_){if(!current())return;yxAuditState.state='error';}
 yxAuditDraw(a);
}
let yxDGConfig=null,yxDGConfigSeq=0;
function yxDGAdminAllowed(){return curTab==='goals'&&window.yxPeriodCanOpen?.()&&$('yxPeriodDaily').open?{panel:'yxDGAdmin',role:'admin',code:SUP.code}:null;}
function yxDGConfigDraw(){
 const p=$('yxDGAdmin'),actor=yxDGAdminAllowed(),key=yxAuditKey(actor);p.hidden=!actor;
 if(!actor){p.open=false;p.querySelector('select').replaceChildren();p.querySelector('input').value='';p.querySelector('[data-dg-status]').textContent='';yxDGConfig=null;yxDGConfigSeq++;return;}
 const en=yxAuditLang(),tx=(a,b)=>en?b:a,fmt=new Intl.NumberFormat(en?'en-GB':'ar-SA-u-nu-latn'),payload=yxDGConfig?.key===key?yxDGConfig.data:null;
 p.querySelector('summary').textContent=tx('إعداد أهداف اليوم','Daily target settings');p.querySelector('[data-dg-scope]').textContent=tx('نطاق الهدف','Applies to');p.querySelector('[data-dg-goal]').textContent=tx('الهدف: عدد الأصناف','Target: items');
 const select=p.querySelector('select'),input=p.querySelector('input'),button=p.querySelector('button');button.textContent=tx('حفظ لبكرة','Save for tomorrow');select.disabled=!payload||yxDGConfig.busy;input.disabled=!payload||yxDGConfig.busy;button.disabled=!payload||yxDGConfig.busy;
 if(!payload){select.replaceChildren();input.value='';p.querySelector('[data-dg-effective]').textContent=tx('هدف السوق أولًا، ثم الفريق، ثم الافتراضي 30.','Market first, then team, then 30 by default.');return;}
 const opts=payload.options.map(x=>[JSON.stringify([x.scope,x.key]),x.scope==='default'?tx('الكل • افتراضي','All • default'):x.scope==='team'?tx('فريق: ','Team: ')+x.name:tx('سوق: ','Market: ')+x.name]);
 const old=select.value||yxDGConfig.selected,stamp=JSON.stringify(opts);if(select.dataset.stamp!==stamp||!select.options.length){select.replaceChildren(...opts.map(o=>new Option(o[1],o[0])));select.dataset.stamp=stamp;if(opts.some(o=>o[0]===old))select.value=old;}
 const x=payload.options.find(r=>JSON.stringify([r.scope,r.key])===select.value);if(!x)return;
 if(input.dataset.owner!==select.value||!input.value){input.value=x.next;input.dataset.owner=select.value;}
 p.querySelector('[data-dg-effective]').textContent=tx(`اليوم: ${fmt.format(x.today)} · من بكرة (${payload.effective}): ${fmt.format(x.next)}`,`Today: ${fmt.format(x.today)} · From tomorrow (${payload.effective}): ${fmt.format(x.next)}`);
}
async function yxDGConfigLoad(){
 const actor=yxDGAdminAllowed();if(!actor)return;const p=$('yxDGAdmin'),key=yxAuditKey(actor),seq=++yxDGConfigSeq,status=p.querySelector('[data-dg-status]');
 const selected=p.querySelector('select').value;yxDGConfig={key,data:null,busy:true,selected};yxDGConfigDraw();status.textContent=yxAuditLang()?'Loading…':'جارٍ التحميل…';
 try{const r=await run('yxGoalAdmin',actor.code);if(seq!==yxDGConfigSeq||key!==yxAuditKey(yxDGAdminAllowed()))return false;
 if(!Array.isArray(r?.options)||!/^\d{4}-\d{2}-\d{2}$/.test(r.effective)||r.options.length>5000||!r.options.every(x=>['default','team','market'].includes(x.scope)&&typeof x.key==='string'&&typeof x.name==='string'&&Number.isInteger(x.today)&&x.today>0&&Number.isInteger(x.next)&&x.next>0))throw Error('bad data');
 yxDGConfig={key,data:r,busy:false,selected};const field=p.querySelector('input');field.value='';delete field.dataset.owner;status.textContent='';yxDGConfigDraw();return true;
 }catch(_){if(seq===yxDGConfigSeq){yxDGConfig=null;status.textContent=yxAuditLang()?'Could not load. Close and reopen settings to retry.':'ما قدرنا نحمّل الأهداف. اقفل الإعداد وافتحه للمحاولة.';yxDGConfigDraw();}return false;}
}
{
 const p=$('yxDGAdmin'),form=p.querySelector('form'),select=p.querySelector('select'),input=p.querySelector('input');
 p.addEventListener('toggle',()=>{if(p.open&&yxDGAdminAllowed())void yxDGConfigLoad();});
 select.onchange=()=>{input.value='';yxDGConfigDraw();};
 form.onsubmit=async e=>{
  e.preventDefault();const a=yxDGAdminAllowed(),cfg=yxDGConfig,key=yxAuditKey(a),r=cfg?.data,x=r?.options.find(o=>JSON.stringify([o.scope,o.key])===select.value),goal=Number(input.value),status=p.querySelector('[data-dg-status]');
  if(!a||cfg?.key!==key||cfg.busy||!x||!Number.isInteger(goal)||goal<1||goal>999||!form.reportValidity())return;
  cfg.busy=true;yxDGConfigDraw();status.textContent=yxAuditLang()?'Saving…':'جارٍ الحفظ…';
  try{const ack=await run('yxGoalSet',a.code,x.scope,x.key,goal,r.effective,x.next);if(yxAuditKey(yxDGAdminAllowed())!==key||cfg!==yxDGConfig)return;if(ack?.goal!==goal||ack?.effective!==r.effective)throw Error('unknown');
   if(await yxDGConfigLoad())status.textContent=yxAuditLang()?'Saved for tomorrow. Today is unchanged.':'انحفظ لبكرة. هدف اليوم ما تغيّر.';
  }catch(_){if(cfg===yxDGConfig){const fresh=await yxDGConfigLoad();if(fresh)status.textContent=yxAuditLang()?'Save not confirmed. Check the refreshed target before retrying.':'الحفظ غير مؤكّد. راجع الهدف المحدّث قبل إعادة المحاولة.';}}
 };
}
(()=>{
'use strict';
const node=document.getElementById('yxGoalsReport');if(!node)return;
const E=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;};
const tr=(ar,en)=>document.documentElement.lang==='en'?en:ar;
const label=()=>tr('ترتيب أهداف اليوم','Today’s goal ranking');
const dateFmt=(d)=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Riyadh',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(d));
const fmt=d=>new Intl.DateTimeFormat(tr('ar-SA-u-nu-latn','en-GB'),{timeZone:'Asia/Riyadh',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date(d));
const permitted=()=>typeof curTab!=='undefined'&&curTab==='goals'&&window.yxPeriodCanOpen?.()&&$('yxPeriodDaily').open;
const canExcel=()=>permitted()&&!!PERMS&&PERMS.excel===true;
const scope=()=>permitted()?SUP.code:null;
let seq=0,identity=null,packet=null,stage='empty',sel={supervisor:'',city:'',status:'',sort:''},limit=4,shown=false,excelBusy=false;
const heading=E('h3',null,label()), box=E('div','dg-rank'), hd=E('div','dg-header'), refresh=E('button','dg-more dg-refresh');refresh.type='button';hd.append(heading,refresh);
const desc=E('p','dg-meta'), live=E('p','dg-note');live.setAttribute('role','status');
const area=E('div','dg-filter'), summary=E('div','dg-line'), n=E('p','dg-result-summary'), exp=E('button','dg-export'); exp.type='button';summary.append(n,exp);
const confirm=E('div','dg-file'), ctitle=E('strong'), cscope=E('p'), ccols=E('p'), confirmBtn=E('button','dg-export');confirmBtn.type='button';confirm.append(ctitle,cscope,ccols,confirmBtn);
const cards=E('div','dg-results'), more=E('button','dg-more');more.type='button';
const selects={};for(const key of ['supervisor','city','status']){const l=E('label'),t=E('span'),s=E('select');s.name='yxGoals-'+key;l.append(t,s);area.append(l);selects[key]={t,s};s.onchange=()=>{sel[key]=s.value;limit=4;shown=false;render();};}
box.append(hd,desc,live,area,summary,confirm,cards,more);node.append(box);
const sortWrap=E('div','dg-sort-wrap'),sortTitle=E('span','dg-sort-label'),sortBtn=E('button','dg-sort');sortBtn.type='button';sortBtn.dataset.goalSort='';sortWrap.append(sortTitle,sortBtn);area.append(sortWrap);sortBtn.onclick=()=>{sel.sort=sel.sort==='asc'?'':'asc';limit=4;shown=false;render();};
const statuses=()=>({below:tr('باقي على الهدف','Below target'),met:tr('حقق الهدف','Target met'),over:tr('تجاوز الهدف','Above target'),unknown:tr('غير متاح','Unavailable')});
const state=r=>r.n===null||r.goal===null?'unknown':r.n<r.goal?'below':r.n===r.goal?'met':'over';
const read=r=>{const a=state(r);return a==='below'?tr(`باقي ${r.goal-r.n}`,`${r.goal-r.n} remaining`):a==='over'?tr(`تجاوز بـ ${r.n-r.goal}`,`+${r.n-r.goal} over`):statuses()[a];};
const visit=v=>({started:tr('زيارة جارية','Visit in progress'),closed:tr('زيارة منتهية','Visit finished'),'no-tracked-visit':tr('لا توجد زيارة متابَعة','No tracked visit'),unknown:tr('غير متاح','Unavailable')})[v];
const sortLabel=()=>sel.sort==='asc'?tr('من الأقل إلى الأعلى','Lowest to highest'):tr('من الأعلى إلى الأقل','Highest to lowest');
const rows=()=>{if(stage!=='ready'||!packet)return [];return packet.rows.filter(r=>(!sel.supervisor||r.supervisor===sel.supervisor)&&(!sel.city||r.city===sel.city)&&(!sel.status||state(r)===sel.status)).sort((a,b)=>a.n===null?(b.n===null?0:1):b.n===null?-1:sel.sort==='asc'?a.n-b.n:b.n-a.n);};
function optionize(key,label,all,opts){const {t,s}=selects[key];t.textContent=label;const values=[['',all],...opts];if(!values.some(([v])=>v===sel[key]))sel[key]='';const sig=JSON.stringify(values);if(s.dataset.sig!==sig){s.replaceChildren(...values.map(([v,l])=>new Option(l,v)));s.dataset.sig=sig;}s.value=sel[key];}
function render(){
 if(!permitted()){node.hidden=true;return;}node.hidden=false;const data=packet?.rows||[];heading.textContent=label();refresh.textContent=tr('تحديث','Refresh');refresh.disabled=stage==='loading';
 desc.textContent=tr('الترتيب بعدد الأصناف المختلفة لكل مروّج وسوق، مو بنسبة الهدف.','Ranked by distinct items per merchandiser and market, not by goal percentage.');
 live.textContent=stage==='loading'?tr('جارٍ تحميل أهداف اليوم…','Loading today’s goals…'):stage==='error'?tr('البيانات غير متاحة الآن. جرّب التحديث.','Report unavailable. Try refreshing.'):packet?.off_day?tr('اليوم إجازة حسب قاعدة الأهداف الحالية.','Today is an off day under the current goal rule.'):packet?tr(`تحديث ${fmt(packet.as_of)} بتوقيت الرياض`,`Updated ${fmt(packet.as_of)} Riyadh time`):'';
 const distinct=k=>[...new Set(data.map(r=>r[k]).filter(Boolean))].sort((a,b)=>a.localeCompare(b,tr('ar','en'))).map(s=>[s,s]);
 if(stage==='ready'){optionize('supervisor',tr('المشرف','Supervisor'),tr('كل المشرفين','All supervisors'),distinct('supervisor'));optionize('city',tr('مدينة السوق','Market city'),tr('كل المدن','All cities'),distinct('city'));optionize('status',tr('حالة الهدف','Goal status'),tr('كل الحالات','All statuses'),Object.entries(statuses()));sortTitle.textContent=tr('الترتيب','Sort order');sortBtn.textContent=sel.sort==='asc'?tr('↑ الأقل أولًا','↑ Lowest first'):tr('↓ الأعلى أولًا','↓ Highest first');sortBtn.dataset.order=sel.sort==='asc'?'asc':'desc';sortBtn.setAttribute('aria-label',sel.sort==='asc'?tr('الترتيب الحالي: الأقل أولًا. اعكس إلى الأعلى أولًا.','Lowest first. Switch to highest first.'):tr('الترتيب الحالي: الأعلى أولًا. اعكس إلى الأقل أولًا.','Highest first. Switch to lowest first.'));}
 const r=rows(); area.hidden=stage!=='ready';summary.hidden=stage!=='ready';n.textContent=tr(`النتائج: ${r.length}`,`Results: ${r.length}`);exp.textContent=tr('تصدير Excel','Export Excel');exp.hidden=!canExcel();exp.disabled=!r.length||excelBusy;
 confirm.hidden=!shown||!canExcel()||!r.length;ctitle.textContent=tr('تصدير نتائج الفلتر فقط','Export matching results only');cscope.textContent=[packet?.day,sel.supervisor||tr('كل المشرفين','All supervisors'),sel.city||tr('كل المدن','All cities'),statuses()[sel.status]||tr('كل الحالات','All statuses'),sortLabel(),n.textContent].filter(Boolean).join(' · ');ccols.textContent=tr('المروّج والسوق والمشرف والمدينة، شريط الهدف، والأرقام التفصيلية.','Merchandiser, market, supervisor and city, goal progress and detail.');confirmBtn.textContent=tr('تنزيل Excel','Download Excel');confirmBtn.disabled=excelBusy;
 more.hidden=r.length<=4;more.textContent=limit===4?tr('عرض باقي النتائج','Show all results'):tr('عرض أول 4 نتائج','Show first four results');cards.replaceChildren();
 if(stage==='ready'&&!r.length&&!packet.off_day)cards.append(E('p','dg-note',tr('لا توجد نتائج بهذا الفلتر.','No results match these filters.')));
 for(const x of r.slice(0,limit)){
  const a=state(x),card=E('article','dg-item'), line=E('div','dg-row'), detail=E('div','dg-row'), bar=E('span','dg-track'), fill=E('i');card.dataset.g=a;
  line.append(E('bdi','dg-who',x.promoter),E('bdi','dg-value',a==='unknown'?(x.n===null?'—':`${x.n} / —`):`${x.n} / ${x.goal}`));if(a!=='unknown'){bar.setAttribute('role','progressbar');bar.setAttribute('aria-label',x.promoter);bar.setAttribute('aria-valuemin','0');bar.setAttribute('aria-valuemax',x.goal);bar.setAttribute('aria-valuenow',Math.min(x.n,x.goal));bar.setAttribute('aria-valuetext',`${x.n} / ${x.goal}`);fill.style.width=Math.min(100,100*x.n/x.goal)+'%';}else bar.setAttribute('aria-hidden','true');bar.append(fill);
  detail.append(E('bdi','dg-market',[x.market,x.city].filter(Boolean).join(' · ')),E('span','dg-chip',read(x)));card.append(line,bar,detail,E('bdi','dg-market',x.supervisor||tr('المشرف غير متاح','Supervisor unavailable')));if(x.visit==='no-tracked-visit')card.append(E('span','dg-market',visit(x.visit)));cards.append(card);
 }
}
const valid=x=>x&&typeof x.promoter==='string'&&x.promoter.trim()&&typeof x.market==='string'&&x.market.trim()&&[x.city,x.supervisor].every(v=>v===null||typeof v==='string')&&(x.n===null||Number.isSafeInteger(x.n)&&x.n>=0)&&(x.goal===null||Number.isInteger(x.goal)&&x.goal>=1&&x.goal<=999)&&['started','closed','no-tracked-visit','unknown'].includes(x.visit);
async function load(){const key=scope();if(!key)return;const t=++seq;identity=key;packet=null;shown=false;stage='loading';render();try{const x=await run('yxGoalReportToday',key);if(t!==seq||scope()!==key)return;if(x?.role!=='admin'||!Number.isFinite(Date.parse(x.as_of))||x.day!==dateFmt(x.as_of)||x.day!==dateFmt(Date.now())||typeof x.off_day!=='boolean'||!Array.isArray(x.rows)||x.rows.length!==x.count||x.rows.length>1000||!x.rows.every(valid))throw Error('Unavailable');packet=x;stage='ready';}catch(_){if(t!==seq||scope()!==key)return;stage='error';}render();}
window.yxGoalsScopeChanged=()=>{const key=scope();if(!key){if(identity){seq++;identity=null;packet=null;stage='empty';sel={supervisor:'',city:'',status:'',sort:''};limit=4;shown=false;};node.hidden=true;cards.replaceChildren();return;}if(key!==identity||packet&&packet.day!==dateFmt(Date.now()))void load();else render();};
new MutationObserver(()=>{if(permitted())render();}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
refresh.onclick=load;exp.onclick=()=>{if(canExcel()&&rows().length){shown=!shown;render();}};more.onclick=()=>{limit=limit===4?Infinity:4;render();};
confirmBtn.onclick=async()=>{if(!canExcel()||!packet||packet.day!==dateFmt(Date.now())){if(permitted())void load();return;}const key=scope(), item=packet, view=rows().slice(), snapshot=JSON.stringify(sel);if(!view.length||excelBusy)return;excelBusy=true;render();
 try{await loadExcelJS();if(!canExcel()||scope()!==key||packet!==item||JSON.stringify(sel)!==snapshot)return;
 const w=new ExcelJS.Workbook(), s=w.addWorksheet(tr('الأهداف','Goals'),{views:[{rightToLeft:document.documentElement.lang!=='en',state:'frozen',ySplit:1}]});const heads=[tr('المروّج','Merchandiser'),tr('السوق','Store'),tr('المشرف','Supervisor'),tr('مدينة السوق','Market city'),tr('المسجّل','Saved distinct'),tr('الهدف','Target'),tr('نسبة الإنجاز','Progress'),tr('حالة الهدف','Goal status'),tr('الباقي','Remaining'),tr('التجاوز','Overage'),tr('حالة الزيارة','Visit status')];const widths=[22,21,22,16,15,11,32,19,12,11,22];s.columns=heads.map((header,i)=>({header,width:widths[i]}));s.autoFilter='A1:K'+(view.length+1);s.pageSetup={orientation:'landscape',paperSize:9,fitToPage:true,fitToWidth:1,fitToHeight:1};
 const tones={below:['FFD99A3D','FFFFF1D8','FF704200'],met:['FF4C91C1','FFE2F0FB','FF18466A'],over:['FF4E9A76','FFE0F3E8','FF0E573A'],unknown:['FF9AA9BF','FFE7EDF5','FF3D506F']};const paint=(c,bg,fg,b=false)=>{c.alignment={horizontal:'center',vertical:'middle',wrapText:true};c.font={name:'Arial',size:11,bold:b,color:{argb:fg}};c.fill={type:'pattern',pattern:'solid',fgColor:{argb:bg}};};s.getRow(1).height=32;s.getRow(1).eachCell(c=>paint(c,'FF1B2D4C','FFFFFFFF',true));
 for(const x of view){const a=state(x),ok=a!=='unknown',[accent,bg,ink]=tones[a];const rr=s.addRow([x.promoter,x.market,x.supervisor??statuses().unknown,x.city??statuses().unknown,x.n,x.goal,ok?x.n/x.goal:statuses().unknown,read(x),ok?Math.max(0,x.goal-x.n):null,ok?Math.max(0,x.n-x.goal):null,visit(x.visit)]);rr.height=29;for(let i=1;i<=11;i++)paint(rr.getCell(i),rr.number%2?'FFFFFFFF':'FFEDF2F8','FF1B2D4C');paint(rr.getCell(7),ok?'FFF2F5F9':bg,ok?'FF1B2D4C':ink,true);paint(rr.getCell(8),bg,ink,true);if(ok){rr.getCell(7).numFmt='0.#%';if(x.n>0)s.addConditionalFormatting({ref:'G'+rr.number,rules:[{type:'dataBar',gradient:true,minLength:0,maxLength:100,showValue:true,cfvo:[{type:'num',value:0},{type:'num',value:1}],color:{argb:accent}}]});}}
 const m=w.addWorksheet(tr('النطاق','Scope'));m.columns=[{width:31},{width:65}];m.addRows([[tr('اليوم','Riyadh date'),item.day],[tr('وقت البيانات','Snapshot'),item.as_of],[tr('المشرف','Supervisor'),sel.supervisor||tr('الكل','All')],[tr('مدينة السوق','Market city'),sel.city||tr('الكل','All')],[tr('حالة الهدف','Goal status'),statuses()[sel.status]||tr('الكل','All')],[tr('الترتيب','Sort order'),sortLabel()],[tr('عدد النتائج','Matching rows'),view.length],[tr('وحدة الهدف','Goal unit'),tr('أصناف مختلفة لكل مروّج وسوق','Distinct items per merchandiser and market')]]);
 const buffer=await w.xlsx.writeBuffer();if(!canExcel()||scope()!==key||packet!==item||JSON.stringify(sel)!==snapshot||item.day!==dateFmt(Date.now()))return;
 const u=URL.createObjectURL(new Blob([buffer],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})),a=E('a');a.href=u;a.download=`YCheck-Goals-${item.day}.xlsx`;a.click();setTimeout(()=>URL.revokeObjectURL(u),3000);
 }catch(_){if(scope()===key){if(typeof toast==='function')toast(tr('تعذّر تجهيز Excel','Could not prepare Excel'));}}finally{excelBusy=false;if(scope()===key)render();}
};
window.yxGoalsScopeChanged();
})();

(()=>{
'use strict';
const root=document.getElementById('yxGoalsReport');if(!root)return;
const E=(tag,c,text)=>{const e=document.createElement(tag);if(c)e.className=c;if(text!=null)e.textContent=text;return e;};
const tr=(a,b)=>document.documentElement.lang==='en'?b:a;
const el=k=>root.querySelector(`select[name="yxGoals-${k}"]`);
const allowed=()=>typeof curTab!=='undefined'&&curTab==='goals'&&window.yxPeriodCanOpen?.()&&$('yxPeriodDaily').open&&PERMS?.pdf===true;
const today=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Riyadh',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const identity=()=>allowed()?[SUP.code,el('supervisor')?.value||'',el('city')?.value||'',el('status')?.value||'',today()].join('\u001e'):'';
let active=false, req=0, scope='', packet=null, chosen=new Set(), renderedFile=null, url='', busy=false, priorLang='';
const wrap=E('section','yp-root'), opener=E('button','dg-more yd-open'), body=E('div','yd-panel'), line=E('div','yd-line'), all=E('button','dg-more yd-all'), close=E('button','dg-more yd-close');
const counter=E('strong','yd-count'),note=E('p','yd-note'),notice=E('p','yd-note'),people=E('div','yd-list');notice.setAttribute('role','status');
const make=E('button','dg-export yd-make'), share=E('button','dg-export yd-share'), dl=E('a','dg-more yd-download'); const tools=E('div','yd-line'),output=E('div','yd-output');
for(const b of [opener,all,close,make,share])b.type='button';line.append(all,close);tools.append(counter,make);output.append(share,dl);body.append(tools,line,note,notice,output,people);wrap.append(opener,body);root.querySelector('.dg-line')?.after(wrap);
const stat=(n,g)=>n<g?'below':n===g?'met':'over';
const valid=r=>r&&['pid','mid','promoter','market'].every(k=>typeof r[k]==='string'&&r[k].length>0&&r[k].length<=250)&&(r.city===null||typeof r.city==='string')&&Number.isSafeInteger(r.n)&&r.n>=0&&Number.isInteger(r.goal)&&r.goal>0&&r.goal<=999&&([null,'first','second'].includes(r.pair_role))&&(r.pair_role===null?r.market_n===null:Number.isSafeInteger(r.market_n)&&r.market_n>=r.n);
const filtered=()=>{if(!packet)return [];const city=el('city')?.value||'',status=el('status')?.value||'',ascending=root.querySelector('[data-goal-sort]')?.dataset.order==='asc';return packet.rows.filter(r=>(!city||r.city===city)&&(!status||stat(r.n,r.goal)===status)&&!(r.pair_role==='second'&&r.n===0)).sort((a,b)=>ascending?a.n-b.n:b.n-a.n);};
const names=()=>{
 const m=new Map(), same=new Map();
 for(const r of filtered()){
  if(!m.has(r.pid))m.set(r.pid,{id:r.pid,name:r.promoter,entries:[]});
  m.get(r.pid).entries.push({market:r.market,city:r.city,role:r.pair_role,n:r.n});
 }
 const list=[...m.values()]; const nameKey=r=>r.name.trim().replace(/\s+/g,' ').normalize('NFC');
 for(const r of list){const k=nameKey(r);same.set(k,(same.get(k)||0)+1);}
 const actual=new Map();
 for(const r of list){
  r.duplicate=same.get(nameKey(r))>1;
  const role=x=>x==='first'?tr('أساسي أول','Primary 1'):x==='second'?tr('أساسي ثانٍ','Primary 2'):'';
  r.labels=[...new Set(r.entries.map(x=>r.duplicate?[x.market,x.city,role(x.role),tr(`${x.n} صنف`,`${x.n} items`)].filter(Boolean).join(' · '):x.market))].sort();
  r.labelKey=JSON.stringify([nameKey(r),r.labels]);actual.set(r.labelKey,(actual.get(r.labelKey)||0)+1);
 }
 for(const r of list)r.ambiguous=(actual.get(r.labelKey)||0)>1;
 return list;
};
const discard=()=>{renderedFile=null;if(url)URL.revokeObjectURL(url);url='';dl.removeAttribute('href');};
const pdfRows=()=>{const mapped=new Map();for(const r of filtered())if(chosen.has(r.pid)){const id=r.pair_role===null?JSON.stringify([r.mid,r.pid]):r.mid;let cell=mapped.get(id);if(!cell){cell={market:r.market,city:r.city,group:r.pair_role!==null,n:r.market_n??r.n,g:r.goal,people:[]};mapped.set(id,cell);}if(cell.n!==(r.market_n??r.n)||cell.g!==r.goal)throw Error('Report changed');cell.people.push({name:r.promoter,n:r.n});}return [...mapped.values()];};
function draw(){
 wrap.hidden=!allowed()||root.hidden;opener.hidden=active;body.hidden=!active;root.classList.toggle('yd-picking',active&&allowed());opener.textContent=tr('اختيار أسماء لـ PDF','Select names for PDF');opener.disabled=!el('supervisor')?.value;all.textContent=tr('تحديد الكل','Select all');close.textContent=tr('إلغاء التحديد','Cancel selection');note.textContent=tr('التحديد للأسماء المطابقة للفلاتر. هدف السوق المشترك قد يختلف عن هدف الفرد.', 'Selection follows the current filters. A shared market target can differ from an individual target.');
 const ns=names(),collisions=ns.filter(r=>r.ambiguous).length;counter.textContent=tr(`المحدد: ${chosen.size}`,`${chosen.size} selected`);all.disabled=busy||!ns.some(r=>!r.ambiguous);make.disabled=busy||!chosen.size;make.textContent=tr('تجهيز PDF','Prepare PDF');share.textContent=tr('مشاركة PDF','Share PDF');dl.textContent=tr('تنزيل PDF','Download PDF');let native=false;try{native=!!renderedFile&&typeof navigator.share==='function'&&navigator.canShare?.({files:[renderedFile]})===true;}catch(_){}share.hidden=!native;dl.hidden=!renderedFile||!url;output.hidden=!renderedFile;
 people.replaceChildren();if(packet&&!ns.length)people.append(E('p','yd-note',tr('لا توجد أسماء مؤهلة.','No eligible names.')));if(collisions)people.append(E('p','yd-note yd-ambiguous',tr(`أسماء متطابقة لم تُحدّد: ${collisions}.`,`${collisions} indistinguishable names were not selected.`)));
 for(const row of ns){const l=E('label','yd-name'),c=E('input'),meta=E('span'),who=E('strong',null,row.name),markets=E('span','yd-note');for(const x of row.labels)markets.append(E('span','yd-fact',x));c.type='checkbox';c.checked=chosen.has(row.id);c.disabled=busy||row.ambiguous;meta.append(who,markets);l.append(c,meta);people.append(l);c.onchange=()=>{if(c.checked&&!row.ambiguous)chosen.add(row.id);else chosen.delete(row.id);discard();notice.textContent='';counter.textContent=tr(`المحدد: ${chosen.size}`,`${chosen.size} selected`);make.disabled=!chosen.size;output.hidden=true;};}
}
function stop(){const was=active;req++;active=false;busy=false;scope='';packet=null;chosen.clear();discard();notice.textContent='';draw();if(was)opener.focus();}
async function open(){if(!allowed()||!el('supervisor')?.value)return;const k=identity(),t=++req;scope=k;active=true;busy=true;packet=null;chosen.clear();discard();draw();notice.textContent=tr('جارٍ تحميل الأسماء…','Loading names…');try{const data=await run('yxGoalPdfScopeToday',SUP.code,el('supervisor').value);if(t!==req||identity()!==scope)return;if(data?.role!=='admin-pdf'||data.day!==today()||data.supervisor!==el('supervisor').value||!Number.isFinite(Date.parse(data.as_of))||!Array.isArray(data.rows)||data.count!==data.rows.length||data.count>1000||!data.rows.every(valid)||data.rows.length!==new Set(data.rows.map(r=>JSON.stringify([r.pid,r.mid]))).size)throw Error('Report unavailable');packet=data;notice.textContent='';}catch(_){if(t===req&&identity()===scope)notice.textContent=tr('تعذّر تحميل الأسماء. ألغِ التحديد وحاول مرة ثانية.','Could not load names. Close and retry.');}finally{if(t===req){busy=false;draw();}}}
const printCSS=`*{box-sizing:border-box}body{margin:0;background:#fff;color:#233953} .ydp{width:794px;height:1123px;padding:52px;background:#fff;font-family:Cairo,Tahoma,sans-serif;line-height:1.5;color:#263951}.ydp h1{font-size:33px;margin:0 0 9px}.ydp header{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-bottom:11px;border-bottom:1px solid #b8c6d8}.ydp .context{margin:13px 0;color:#405976;font-weight:700}.ydp article{border:1px solid #cfdbe9;border-radius:9px;min-height:80px;margin-bottom:10px;padding:8px 13px}.ydp article h2{margin:0;font-size:19px}.ydp article div{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ydp .unit{color:#4f6a89;font-size:12px}.ydp .nums{display:flex;justify-content:space-between;gap:10px;color:#1f436e}.ydp footer{margin-top:11px;border-top:1px solid #b8c6d8;padding-top:6px;color:#5a708b;font-size:10px}`;
function pages(rows){const groups=[];for(const r of rows){const chunks=Math.max(1,Math.ceil(r.people.length/4));for(let k=0;k<chunks;k++)groups.push({...r,people:r.people.slice(k*4,(k+1)*4)});}if(groups.length>120)throw Error('Too many names');const ar=document.documentElement.lang!=='en',time=new Intl.DateTimeFormat(ar?'ar-SA-u-nu-latn':'en-GB',{timeZone:'Asia/Riyadh',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date(packet.as_of));const out=[];for(let i=0;i<groups.length;i+=5){const page=E('section','ydp');page.dir=ar?'rtl':'ltr';const header=E('header');header.append(E('h1',null,tr('تقرير أهداف اليوم','Today’s goals report')),E('div','unit','يلا شيك X'));page.append(header,E('div','context',`${packet.supervisor} · ${packet.day} · ${time} ${tr('بتوقيت الرياض','Riyadh')} · ${tr('الأسماء المحددة','Selected names')}: ${chosen.size}`));for(const row of groups.slice(i,i+5)){const card=E('article'), status=row.n<row.g?tr(`باقي ${row.g-row.n}`,`${row.g-row.n} remaining`):row.n===row.g?tr('حقق الهدف','Target met'):tr(`تجاوز بـ ${row.n-row.g}`,`${row.n-row.g} above target`);card.append(E('h2',null,[row.market,row.city].filter(Boolean).join(' · ')),E('div','unit',row.group?tr('هدف مشترك للسوق','Shared market target'):tr('هدف المروّج','Merchandiser target')));const numbers=E('div','nums'),ratio=E('bdi',null,`${row.n} / ${row.g}`);ratio.dir='ltr';numbers.append(ratio,E('strong',null,status));card.append(numbers);for(const p of row.people)card.append(E('div',null,row.group?`${p.name} · ${p.n} ${tr('صنف','items')}`:p.name));page.append(card);}page.append(E('footer',null,`${tr('الأصناف المختلفة. الصنف المشترك يُحسب مرة واحدة.','Distinct items. A shared SKU counts once.')} · ${Math.floor(i/5)+1}/${Math.ceil(groups.length/5)}`));out.push(page);}return out;}
make.onclick=async()=>{if(!allowed()||!active||scope!==identity()||!packet||busy||!chosen.size)return;const t=++req;busy=true;discard();draw();notice.textContent=tr('جارٍ تجهيز الملف…','Preparing the file…');try{const r=pdfRows();if(!r.length)throw Error('Empty');const doc=await fuShareIsolated(pages(r),printCSS);if(req!==t||!active||scope!==identity())return;const blob=doc.output('blob');if(blob.size<100)throw Error('Invalid file');renderedFile=new File([blob],`YCheck-Goals-${packet.day}.pdf`,{type:'application/pdf'});url=URL.createObjectURL(renderedFile);dl.href=url;dl.download=renderedFile.name;notice.textContent=tr('الملف جاهز. أنت تختار جهة الإرسال.','File ready. You choose where to send it.');}catch(_){if(t===req)notice.textContent=tr('تعذّر تجهيز PDF. جرّب تحديد أسماء أقل.','Could not prepare PDF. Try fewer names.');}finally{if(t===req){busy=false;draw();}}};
share.onclick=()=>{if(!allowed()||scope!==identity()||!renderedFile)return;const file=renderedFile;try{navigator.share({files:[file]}).catch(e=>{if(scope!==identity()||renderedFile!==file||e?.name==='AbortError')return;notice.textContent=tr('المشاركة غير متاحة. استخدم تنزيل PDF.','Sharing is unavailable. Download the PDF instead.');});}catch(_){notice.textContent=tr('المشاركة غير متاحة. استخدم تنزيل PDF.','Sharing is unavailable. Download the PDF instead.');}};
dl.onclick=e=>{if(!allowed()||scope!==identity()||!renderedFile)e.preventDefault();};opener.onclick=open;close.onclick=stop;all.onclick=()=>{if(!active||!allowed()||busy)return;chosen=new Set(names().filter(n=>!n.ambiguous).map(n=>n.id));discard();notice.textContent='';draw();};
root.addEventListener('change',e=>{if(e.target.matches('select[name^="yxGoals-"]')){if(active)stop();else draw();}});
root.addEventListener('click',e=>{if(e.target.closest('[data-goal-sort]')&&active){discard();draw();}else if(e.target.closest('.dg-refresh')&&active)stop();});
const base=window.yxGoalsScopeChanged;window.yxGoalsScopeChanged=()=>{base?.();if(active&&(!allowed()||scope!==identity()))stop();else draw();};
new MutationObserver(()=>{if(priorLang!==document.documentElement.lang){priorLang=document.documentElement.lang;discard();draw();}}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});draw();
})();

(()=>{
'use strict';
const node=document.getElementById('yxTeamGoals');if(!node)return;
const E=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e;};
const tr=(ar,en)=>document.documentElement.lang==='en'?en:ar;
const day=d=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Riyadh',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(d));
let permissionToken=null;
const allowed=()=>!!permissionToken&&permissionToken===SUP?.code&&typeof yxAuditAllowed==='function'&&yxAuditAllowed()?.role==='supervisor'&&PERMS?.follow!==false&&PERMS?.active!==false;
const scope=()=>allowed()?SUP?.code:null;
let generation=0,key=null,packet=null,mode='empty',criteria={city:'',status:'',ascending:false},limit=4;
const summary=E('summary','dg-team-summary'), labels=E('span','dg-team-labels'),title=E('strong','dg-team-title'),caption=E('span','dg-team-caption'),chevron=E('i');chevron.setAttribute('aria-hidden','true');labels.append(title,caption);summary.append(labels,chevron);node.append(summary);
const box=E('div','dg-rank'), head=E('div','dg-header'),refresh=E('button','dg-more dg-refresh'),info=E('p','dg-meta'),status=E('p','dg-note');status.setAttribute('role','status');head.append(info,refresh);
const f=E('div','dg-filter'),m={};for(const k of ['city','status']){const l=E('label'),s=E('select'),t=E('span');s.name='yxTeamGoals-'+k;l.append(t,s);f.append(l);m[k]={s,t};s.onchange=()=>{criteria[k]=s.value;limit=4;render();};}
const sortWrap=E('div','dg-sort-wrap'),sortTitle=E('span','dg-sort-label'),sort=E('button','dg-sort');sort.dataset.teamGoalSort='';sortWrap.append(sortTitle,sort);f.append(sortWrap);
const list=E('div','dg-results'),total=E('p','dg-result-summary'),more=E('button','dg-more');for(const b of [sort,refresh,more])b.type='button';box.append(head,status,f,total,list,more);node.append(box);
const cats=()=>({below:tr('باقي على الهدف','Below target'),met:tr('حقق الهدف','Target met'),over:tr('تجاوز الهدف','Above target'),unknown:tr('غير متاح','Unavailable')});
const state=r=>r.n===null||r.goal===null?'unknown':r.n<r.goal?'below':r.n===r.goal?'met':'over';
const phrase=r=>state(r)==='below'?tr(`باقي ${r.goal-r.n}`,`${r.goal-r.n} remaining`):state(r)==='over'?tr(`تجاوز بـ ${r.n-r.goal}`,`+${r.n-r.goal} over`):cats()[state(r)];
const opts=(k,title,options)=>{const {s,t}=m[k];t.textContent=title;const sig=JSON.stringify(options);if(s.dataset.shape!==sig){s.dataset.shape=sig;s.replaceChildren(...options.map(([v,text])=>new Option(text,v)));}if(!options.some(o=>o[0]===criteria[k]))criteria[k]='';s.value=criteria[k];};
const rowOK=r=>r&&typeof r.promoter==='string'&&r.promoter.trim()&&typeof r.market==='string'&&r.market.trim()&&(r.city===null||typeof r.city==='string')&&(r.n===null||Number.isSafeInteger(r.n)&&r.n>=0)&&(r.goal===null||Number.isInteger(r.goal)&&r.goal>=1&&r.goal<=999)&&['started','closed','no-tracked-visit','unknown'].includes(r.visit);
function render(){
 if(!allowed()){node.hidden=true;return;}node.hidden=false;title.textContent=tr('ترتيب أهداف فريقي','My team’s goal ranking');caption.textContent=tr('اليوم · فريقك وأسواقك فقط','Today · Your team and markets only');if(!node.open)return;refresh.textContent=tr('تحديث','Refresh');refresh.disabled=mode==='loading';
 info.textContent=tr('حسب عدد الأصناف المختلفة لكل مروّج وسوق في نطاق فريقك.','Distinct items per merchandiser and market in your team.');
 const ready=mode==='ready';f.hidden=total.hidden=!ready;list.replaceChildren();
 status.textContent=mode==='loading'?tr('جارٍ تحميل ترتيب الفريق…','Loading team ranking…'):mode==='error'?tr('تعذّر تحميل الترتيب. جرّب التحديث.','Could not load the ranking. Try refreshing.'):packet?.off_day?tr('اليوم إجازة حسب قاعدة الأهداف الحالية.','Today is an off day under the current goal rule.'):packet?tr(`تحديث ${new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Riyadh',hour:'2-digit',minute:'2-digit'}).format(new Date(packet.as_of))} بتوقيت الرياض`,`Updated ${new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Riyadh',hour:'2-digit',minute:'2-digit'}).format(new Date(packet.as_of))} Riyadh time`):'';
 const source=ready?packet.rows:[];const cities=[...new Set(source.map(x=>x.city).filter(Boolean))].sort((a,b)=>a.localeCompare(b,tr('ar','en')));
 opts('city',tr('مدينة السوق','Market city'),[['',tr('كل المدن','All cities')],...cities.map(x=>[x,x])]);opts('status',tr('حالة الهدف','Goal status'),[['',tr('كل الحالات','All statuses')],...Object.entries(cats())]);
 sortTitle.textContent=tr('الترتيب','Sort order');sort.textContent=criteria.ascending?tr('↑ الأقل أولًا','↑ Lowest first'):tr('↓ الأعلى أولًا','↓ Highest first');sort.dataset.order=criteria.ascending?'asc':'desc';sort.setAttribute('aria-label',criteria.ascending?tr('الأقل أولًا. اعكس الترتيب.','Lowest first. Reverse sort.'):tr('الأعلى أولًا. اعكس الترتيب.','Highest first. Reverse sort.'));
 const rows=source.filter(r=>(!criteria.city||r.city===criteria.city)&&(!criteria.status||state(r)===criteria.status)).sort((a,b)=>a.n===null?(b.n===null?0:1):b.n===null?-1:criteria.ascending?a.n-b.n:b.n-a.n);
 total.textContent=tr(`النتائج: ${rows.length}`,`Results: ${rows.length}`);more.hidden=!ready||rows.length<=4;more.textContent=limit===4?tr('عرض باقي النتائج','Show all results'):tr('عرض أول 4 نتائج','Show first four results');
 if(ready&&!packet.off_day&&!rows.length)list.append(E('p','dg-note',tr('لا توجد نتائج بهذا الفلتر.','No results match these filters.')));
 for(const r of rows.slice(0,limit)){const a=state(r),card=E('article','dg-item'),line=E('div','dg-row'),second=E('div','dg-row'),bar=E('span','dg-track');card.dataset.g=a;line.append(E('bdi','dg-who',r.promoter),E('bdi','dg-value',a==='unknown'?(r.n===null?'—':`${r.n} / —`):`${r.n} / ${r.goal}`));if(a!=='unknown'){const fill=E('i');fill.style.width=`${Math.min(100,100*r.n/r.goal)}%`;bar.append(fill);bar.setAttribute('role','progressbar');bar.setAttribute('aria-label',r.promoter);bar.setAttribute('aria-valuemin','0');bar.setAttribute('aria-valuemax',r.goal);bar.setAttribute('aria-valuenow',Math.min(r.n,r.goal));bar.setAttribute('aria-valuetext',`${r.n} / ${r.goal}`);}else bar.setAttribute('aria-hidden','true');second.append(E('bdi','dg-market',[r.market,r.city].filter(Boolean).join(' · ')),E('span','dg-chip',phrase(r)));card.append(line,bar,second);if(r.visit==='no-tracked-visit')card.append(E('span','dg-market',tr('لا توجد زيارة متابَعة','No tracked visit')));list.append(card);}
}
async function load(){const token=scope();if(!token)return;const t=++generation;key=token;packet=null;mode='loading';render();try{const x=await run('yxGoalTeamRankingToday',token);if(t!==generation||scope()!==token)return;if(x?.role!=='supervisor'||x.day!==day(Date.now())||!Number.isFinite(Date.parse(x.as_of))||x.day!==day(x.as_of)||typeof x.off_day!=='boolean'||!Number.isSafeInteger(x.count)||x.count>1000||!Array.isArray(x.rows)||x.count!==x.rows.length||!x.rows.every(rowOK))throw Error('Unavailable');packet=x;mode='ready';}catch(_){if(t!==generation||scope()!==token)return;mode='error';}render();}
window.yxTeamGoalsScopeChanged=()=>{const t=scope();if(!t){generation++;key=null;packet=null;mode='empty';criteria={city:'',status:'',ascending:false};limit=4;node.open=false;list.replaceChildren();for(const {s} of Object.values(m)){s.replaceChildren();delete s.dataset.shape;}node.hidden=true;return;}if(!node.open){render();return;}if(t!==key){criteria={city:'',status:'',ascending:false};limit=4;void load();}else if(packet&&day(Date.now())!==packet.day)void load();else render();};
window.yxTeamGoalsPermissions=(tok,permitted)=>{if(tok!==null&&tok!==SUP?.code)return;permissionToken=permitted?tok:null;window.yxTeamGoalsScopeChanged();window.yxSupervisorPeriodPermissions?.(tok,permitted);};
const jump=E('button','dg-more gp-sup-jump',tr('نظرة الفترة','Period view'));jump.type='button';jump.hidden=true;node.insertBefore(jump,box);jump.onclick=()=>window.yxSupervisorPeriodOpen?.();
window.yxSupervisorPeriodJump=()=>{jump.hidden=!window.yxSupervisorPeriodCanOpen?.();jump.textContent=tr('نظرة الفترة','Period view');};
node.addEventListener('toggle',()=>{if(node.open){window.yxTeamGoalsScopeChanged();window.yxSupervisorPeriodJump?.();}});
refresh.onclick=load;sort.onclick=()=>{criteria.ascending=!criteria.ascending;limit=4;render();};more.onclick=()=>{limit=limit===4?Infinity:4;render();};new MutationObserver(()=>{if(scope())render();}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();

(()=>{
'use strict';
const page=$('v-goals'),shortcut=$('yxPeriodShortcut');if(!page||!shortcut)return;
const $q=s=>page.querySelector(s), mk=(tag,cls,text)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(text!=null)el.textContent=text;return el;};
const en=()=>document.documentElement.lang==='en', tr=(a,b)=>en()?b:a;
const day=t=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Riyadh',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(t));
const shift=(d,n)=>new Date(Date.parse(d+'T00:00:00Z')+n*864e5).toISOString().slice(0,10);
const isDay=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s+'T00:00:00Z'))&&shift(s,0)===s;
const span=(s,e)=>Math.round((Date.parse(e)-Date.parse(s))/864e5)+1;
const allowed=()=>typeof ownAdminTab==='function'&&ownAdminTab()&&typeof VA==='function'&&!VA()&&SUP?.region==='all'&&typeof SUP?.code==='string'&&SUP.code.startsWith('eyJ');
window.yxPeriodCanOpen=allowed;
let rev=0,identity=null,data=null,error=false,busy=false,exporting=false,dayKey=null,currentPreset='week',lookup={team:'',market:'',state:''};
const names=()=>({achieved:tr('حقق الكل','Hit every goal'),partial:tr('حقق جزءًا','Hit some goals'),none:tr('لم يحقق أي هدف','Hit none'),unknown:tr('بيانات غير مكتملة','Incomplete data')});
const dname=()=>({complete:tr('موثّق','Verified'),off:tr('يوم إجازة','Off day'),live:tr('جارٍ اليوم','Today, in progress'),missing:tr('سجل غير موثّق','No verified record')});
const src=$q('[name=from]'),dst=$q('[name=to]'),detail=$q('.gp-results'),tiles=$q('.gp-tiles'),note=$q('.gp-note'),range=$q('.gp-range'),filters=$q('.gp-filters'),view=$q('.gp-data'),exportButton=$q('[data-gp-export]'),apply=$q('[data-gp-apply]');
const fixedText=()=>{for(const e of page.querySelectorAll('[data-gp-ar]'))e.textContent=en()?e.dataset.gpEn:e.dataset.gpAr;for(const e of shortcut.querySelectorAll('[data-gp-ar]'))e.textContent=en()?e.dataset.gpEn:e.dataset.gpAr;};
const isScope=t=>allowed()&&curTab==='goals'&&SUP.code===t;
function clear(){pdfDiscard();pdfStatus.textContent='';rev++;identity=null;data=null;error=false;busy=false;exporting=false;dayKey=null;currentPreset='week';lookup={team:'',market:'',state:''};detail.replaceChildren();tiles.replaceChildren();note.textContent='';range.textContent='';for(const el of filters.querySelectorAll('select'))el.replaceChildren();view.hidden=true;}
function choose(key){const d=day(Date.now());currentPreset=key;src.value=key==='today'?d:shift(d,-7);dst.value=key==='today'?d:shift(d,-1);}
function options(name,values){const el=$q(`[name=${name}]`),placeholder={team:tr('كل المشرفين','All supervisors'),market:tr('كل الأسواق','All markets'),state:tr('كل الحالات','All statuses')}[name];const all=[['',placeholder],...values];const signature=JSON.stringify(all);if(el.dataset.sig!==signature||!el.options.length){el.replaceChildren(...all.map(([v,l])=>new Option(l,v)));el.dataset.sig=signature;}if(!all.some(([v])=>v===lookup[name]))lookup[name]='';el.value=lookup[name];}
function compute(){
 const days=data?.days||[], rows=data?.rows||[], missing=days.filter(d=>d.status==='missing').length, live=days.some(d=>d.status==='live'), groups=new Map();
 const selected=rows.filter(r=>(!lookup.team||r.supervisor===lookup.team)&&(!lookup.market||r.mid===lookup.market));
 for(const r of selected){let g=groups.get(r.pid);if(!g){g={name:r.promoter,id:r.pid,total:0,met:0,known:0,rows:[]};groups.set(r.pid,g);}g.name=r.promoter;g.rows.push(r);g.total++;if(r.n!==null&&r.goal!==null){g.known++;if(r.n>=r.goal)g.met++;}}
 const list=[...groups.values()].map(g=>({...g,state:missing||g.known!==g.total?'unknown':!g.met?'none':g.met===g.total?'achieved':'partial'}));
 list.sort((a,b)=>{const k=g=>g.state==='unknown'?-1:g.met/g.total;return k(b)-k(a)||b.met-a.met||a.name.localeCompare(b.name,en()?'en':'ar');});
 const counts={achieved:0,partial:0,none:0,unknown:0};for(const x of list)counts[x.state]++;
 return {list,listShown:list.filter(x=>!lookup.state||x.state===lookup.state),counts,missing,live};
}
function draw(){
 fixedText();pdfDraw();if(!identity||!isScope(identity))return;const d=day(Date.now());src.max=dst.max=d;const o=names();exportButton.hidden=PERMS?.excel!==true;exportButton.disabled=busy||exporting||!data;apply.disabled=busy;
 for(const el of page.querySelectorAll('[data-gp-preset]'))el.setAttribute('aria-pressed',String(el.dataset.gpPreset===currentPreset));
 view.hidden=!data;tiles.replaceChildren();detail.replaceChildren();range.textContent=data?`${data.from}  →  ${data.to}`:'';
 if(!data){note.textContent=busy?tr('جارٍ تحميل الأهداف…','Loading goals…'):error?tr('تعذّر عرض الفترة. تحقق من التواريخ أو حاول مرة ثانية.','Could not load this period. Check the dates or try again.'):'';return;}
 const loc=(a,b)=>a.localeCompare(b,en()?'en':'ar');const teams=[...new Set(data.rows.map(r=>r.supervisor).filter(Boolean))].sort(loc);const stores=new Map();for(const r of data.rows)stores.set(r.mid,r.market);const dup=new Set([...stores.values()].filter((x,idx,arr)=>arr.indexOf(x)!==idx));
 options('team',teams.map(x=>[x,x]));options('market',[...stores].sort((a,b)=>loc(a[1],b[1])).map(([id,label],i)=>[id,dup.has(label)?`${label} (${i+1})`:label]));options('state',Object.entries(o));
 const {list,listShown,missing,live,counts}=compute();
 note.textContent=missing?tr(`سجل ${missing} من أيام العمل غير موثّق. ما نؤكد حالة أي مروّج عن الفترة كاملة.`,`No verified history for ${missing} workdays. No full-period result is confirmed.`):live?tr('نتيجة اليوم مؤقتة حتى ينتهي اليوم بتوقيت الرياض.','Today’s results remain provisional until the Riyadh day ends.'):tr('الحساب حسب الأيام والأسواق المستحقة في الفترة.','Results use the eligible market-days in this period.');
 $q('.gp-coverage').textContent=tr(`الأيام الموثّقة: ${data.days.filter(x=>x.status==='complete').length} · الإجازات الأسبوعية: ${data.days.filter(x=>x.status==='off').length}`,`Verified days: ${data.days.filter(x=>x.status==='complete').length} · Weekly off days: ${data.days.filter(x=>x.status==='off').length}`);
 for(const [k,l] of Object.entries(o)){const b=mk('button','gp-tile');b.type='button';b.dataset.state=k;b.setAttribute('aria-pressed',String(lookup.state===k));b.append(mk('strong','',missing&&k!=='unknown'?'—':String(counts[k])),mk('span','',l));b.onclick=()=>{lookup.state=lookup.state===k?'':k;draw();tiles.querySelector(`[data-state=${k}]`)?.focus();};tiles.append(b);}
 $q('.gp-result-count').textContent=tr(`${listShown.length} من ${list.length} مروّجًا`,`${listShown.length} of ${list.length} merchandisers`);
 if(!listShown.length){detail.append(mk('p','gp-empty',missing&&!list.length?tr('لا توجد تفاصيل موثّقة للفترة المختارة. جرّب «اليوم» لرؤية البيانات الحالية.','No verified details for this period. Try Today for current data.'):tr('لا توجد نتائج مطابقة.','No matching results.')));return;}
 for(const g of listShown){const item=mk('details','gp-person'),sum=mk('summary'),stack=mk('span','gp-personname'),score=mk('span','gp-score'),content=mk('div','gp-detail');item.dataset.state=g.state;stack.append(mk('bdi','',g.name),mk('small','',o[g.state]));const fraction=mk('bdi','',g.known?`${g.met} / ${g.known}`:'—');fraction.dir='ltr';const text=mk('strong');text.append(fraction);if(g.known&&g.state!=='unknown')text.append(mk('span','gp-percent',`${Math.round(100*g.met/g.known)}%`));score.append(text,mk('small','',g.state==='unknown'?tr('من الموثّق فقط','verified only'):tr('هدف يومي لكل سوق','market-day goals')));sum.append(stack,score);item.append(sum,content);
  item.addEventListener('toggle',()=>{if(!item.open||content.childElementCount)return;for(const r of g.rows){const row=mk('div','gp-detailrow'),label=mk('span');label.append(mk('bdi','',r.market),mk('small','',[r.day,r.supervisor].filter(Boolean).join(' · ')));row.append(label,mk('bdi','',r.n===null||r.goal===null?'—':`${r.n} / ${r.goal}`));content.append(row);}});detail.append(item);}
}
const safeRow=(r,dates)=>r&&dates.has(r.day)&&['complete','live'].includes(dates.get(r.day))&&['pid','mid','promoter','market'].every(k=>typeof r[k]==='string'&&r[k].trim()&&r[k].length<=250)&&(r.supervisor===null||typeof r.supervisor==='string')&&(r.n===null||Number.isSafeInteger(r.n)&&r.n>=0)&&(r.goal===null||Number.isSafeInteger(r.goal)&&r.goal>=1&&r.goal<=999);
async function request(){const token=identity;if(!token||!isScope(token))return;const f=src.value,t=dst.value,d=day(Date.now()),newId=++rev;data=null;error=false;busy=false;lookup={team:'',market:'',state:''};if(!isDay(f)||!isDay(t)||f>t||t>d||span(f,t)>31){error=true;draw();return;}busy=true;draw();
 try{const x=await run('yxGoalsPeriod',token,f,t);if(newId!==rev||!isScope(token))return;
  if(x?.role!=='admin'||x.from!==f||x.to!==t||x.today!==d||!Number.isFinite(Date.parse(x.as_of))||day(x.as_of)!==d||!Array.isArray(x.days)||x.days.length!==span(f,t)||!x.days.every((r,i)=>r?.day===shift(f,i)&&['complete','off','live','missing'].includes(r.status)&&(r.status!=='live'||r.day===d))||!Array.isArray(x.rows)||x.rows.length>7000)throw Error('Invalid report');
  const dates=new Map(x.days.map(r=>[r.day,r.status]));if(!x.rows.every(r=>safeRow(r,dates))||new Set(x.rows.map(r=>JSON.stringify([r.pid,r.mid,r.day]))).size!==x.rows.length)throw Error('Invalid rows');data=x;
 }catch(_){if(newId!==rev||!isScope(token))return;error=true;}finally{if(newId===rev&&isScope(token)){busy=false;draw();}}
}
window.yxPeriodClearForLogout=()=>{clear();page.classList.add('hidden');};
window.yxPeriodNavigationChanged=()=>{shortcut.hidden=!allowed();if(curTab==='goals'&&!allowed())window.yxPeriodScopeChanged();};
window.yxPeriodScopeChanged=()=>{shortcut.hidden=!allowed();if(curTab!=='goals'||!allowed()){if(identity)clear();daily.open=false;page.classList.add('hidden');if(curTab==='goals')queueMicrotask(()=>{if(curTab==='goals'&&!allowed())showView('sup');});return;}page.classList.remove('hidden');if(identity!==SUP.code||dayKey!==day(Date.now())){clear();identity=SUP.code;dayKey=day(Date.now());choose('week');request();}else draw();};
const pdfBtn=$q('[data-gp-pdf]'),pdfLink=$q('[data-gp-pdf-link]'),pdfStatus=$q('[data-gp-pdf-status]');let pdfRunning=false,pdfOut=null;
const pdfScope=()=>[rev,identity,data,JSON.stringify(lookup),en()];
const pdfCurrent=s=>!!s&&data===s[2]&&data?.today===day(Date.now())&&isScope(s[1])&&PERMS?.pdf===true&&pdfScope().every((x,i)=>x===s[i]);
function pdfDiscard(){if(pdfOut){URL.revokeObjectURL(pdfOut.url);pdfOut=null;}pdfLink.removeAttribute('href');pdfLink.hidden=true;}
function pdfDraw(){const permitted=PERMS?.pdf===true;pdfBtn.hidden=!permitted;pdfBtn.disabled=busy||!data||pdfRunning;if(pdfOut&&!pdfCurrent(pdfOut.scope)){pdfDiscard();pdfStatus.textContent='';}if(!permitted)pdfStatus.textContent='';}
const cssPeriodPdf=`.gpdf,.gpdf *{box-sizing:border-box}.gpdf{position:relative;width:794px;height:1123px;background:#fff;color:#16304d;padding:43px 47px 52px;font:16px/1.5 Cairo,Tahoma,sans-serif}.gpdf h1,.gpdf h2,.gpdf p{margin:0}.gpdf h1{font-size:32px;font-weight:800}.gpdf h2{font-size:19px}.gpdf .head{border-bottom:3px solid #256d84;padding-bottom:12px}.gpdf .kicker{color:#2b647d;font-weight:800;font-size:14px}.gpdf .range{font-size:16px;font-weight:750}.gpdf .scope{color:#455c75;font-size:12px;overflow-wrap:anywhere}.gpdf .intro{margin:14px 0 9px;padding:9px 12px;border-radius:8px;background:#edf5f8;color:#2f4d65;font-size:13px}.gpdf .content{margin-top:12px}.gpdf .foot{position:absolute;bottom:29px;left:47px;right:47px;border-top:1px solid #bed1df;padding-top:7px;color:#526884;font-size:11px;display:flex;justify-content:space-between;gap:8px}.gpdf .person{margin:0 0 10px;border:1px solid #bccddd;border-radius:9px;overflow:hidden}.gpdf .personbar{padding:9px 13px;background:#234566;color:#fff;overflow-wrap:anywhere}.gpdf .strong{font-weight:800}.gpdf .totals{font-size:12px;color:#f1f5fa}.gpdf .review{padding:8px 13px;background:#f3f6fb;font-size:13px;white-space:normal;overflow-wrap:break-word}.gpdf .row{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1.15fr) minmax(0,.56fr) minmax(0,1.1fr);align-items:center;gap:7px;border-top:1px solid #dde7ee;padding:7px 12px;overflow-wrap:anywhere;font-size:13px}.gpdf .column{font-weight:800;background:#e4edf3;color:#274562;font-size:11px}.gpdf .market{font-weight:800}.gpdf .sub{color:#48617a;font-size:11px}.gpdf .score{font-variant-numeric:tabular-nums;text-align:center;font-weight:800}.gpdf .tag{padding:4px 6px;border-radius:6px;font-weight:750;font-size:11px;background:#edf3f6}.gpdf .miss{background:#fff0cc;color:#724812}.gpdf .hit{background:#e4f3e9;color:#245747}.gpdf .live{background:#e8f2fd;color:#275982}.gpdf .unknown{background:#efe9f8;color:#533d71}`;
async function periodPdfPages(p,list,filters,still){
 const markets=exportMarketRows(list,p.days), pages=[],root=mk('div');root.style.cssText='position:fixed;top:0;left:-10000px;pointer-events:none';root.setAttribute('aria-hidden','true');root.setAttribute('translate','no');const style=mk('style',null,cssPeriodPdf);root.append(style);document.body.append(root);
 const t=(a,b)=>tr(a,b), all=p.days.reduce((a,x)=>(a[x.status]++,a),{complete:0,off:0,live:0,missing:0});
 const fmt=new Intl.DateTimeFormat(en()?'en-GB':'ar-SA-u-ca-gregory-nu-latn',{timeZone:'Asia/Riyadh',dateStyle:'short',timeStyle:'short'}).format(new Date(p.as_of));
 const labels=[t('المشرف','Supervisor'),t('السوق','Market'),t('الحالة','Status')];
 let content,active,entries=0;
 const add=(to,tag,c,txt)=>{const e=mk(tag,c,txt);to.append(e);return e;};
 const onPage=()=>{if(pages.length>=30)throw Error('period-limit');if(!still())throw Error('period-stale');const pg=mk('section','gpdf');pg.dir=en()?'ltr':'rtl';pg.setAttribute('translate','no');root.append(pg);pages.push(pg);const h=add(pg,'header','head');add(h,'p','kicker','YCheck X  /  '+t('الأهداف','Goals'));add(h,'h1',null,t('تقرير الأهداف حسب الفترة','Goals by period'));const dr=add(h,'bdi','range',`${p.from}  /  ${p.to}`);dr.dir='ltr';add(h,'p','scope',t('وقت البيانات: ','Snapshot: ')+fmt+' '+t('بتوقيت الرياض','Riyadh time'));add(h,'p','scope',labels.map((x,i)=>`${x}: ${filters[i]}`).join('   |   '));
  if(pages.length===1){const note=add(pg,'section','intro');add(note,'p','strong',t(`الأيام الموثّقة: ${all.complete}  |  الإجازات: ${all.off}  |  غير الموثّقة: ${all.missing}  |  اليوم الجاري: ${all.live}`,`Verified: ${all.complete}  |  Off days: ${all.off}  |  Unverified: ${all.missing}  |  In progress: ${all.live}`));if(all.missing||all.live)add(note,'p',null,t('السجل غير الموثّق لا يثبت نتيجة للسوق. نتائج اليوم مؤقتة حتى نهاية اليوم بتوقيت الرياض.','Unverified history does not establish a market result. Today’s results are provisional until the Riyadh day ends.'));if(all.missing)add(note,'p','scope',t('تواريخ غير موثّقة: ','Unverified dates: ')+p.days.filter(x=>x.status==='missing').map(x=>x.day).join(' · '));}
  content=add(pg,'main','content');const footer=add(pg,'footer','foot');add(footer,'span',null,t('الفترة والفلاتر المختارة فقط','Selected period and filters only'));add(footer,'span',null,`${pages.length}`);return pg;
 };
 const over=()=>content.getBoundingClientRect().bottom>pages.at(-1).querySelector('.foot').getBoundingClientRect().top-15;
 const start=(g,continuation=false)=>{active=add(content,'section','person');const bar=add(active,'header','personbar');add(bar,'h2',null,g.name+(continuation?t(' (تابع)',' (continued)'):''));add(bar,'p','totals',`${names()[g.state]}   |   ${t('المحقق','Hit')}: ${g.met}   |   ${t('الموثّق','Verified')}: ${g.known}   |   ${t('المستحق المسجّل','Recorded eligible')}: ${g.total}`);if(!continuation){const review=add(active,'div','review');for(const [i,text] of markets.summary(g,true).split('\n').entries())add(review,'p',null,(i===0?t('الأسواق للمراجعة: ','Markets to review: '):'')+text);}const h=add(active,'div','row column');for(const val of [t('السوق والمشرف','Market and supervisor'),t('التاريخ وحالة اليوم','Date and day status'),t('المحفوظ / الهدف','Saved / target'),t('حالة هدف السوق','Market goal status')])add(h,'div',null,val);};
 const insert=r=>{const row=add(active,'div','row');const market=add(row,'div');add(market,'div','market',r.market);add(market,'div','sub',r.supervisor??t('مشرف غير متاح','Supervisor unavailable'));const date=add(row,'div');add(date,'bdi',null,r.day).dir='ltr';add(date,'div','sub',dname()[markets.dateState.get(r.day)]);add(row,'bdi','score',`${r.n??'—'} / ${r.goal??'—'}`).dir='ltr';add(row,'div','tag '+(r.n===null||r.goal===null?'unknown':markets.dateState.get(r.day)==='live'?'live':r.n>=r.goal?'hit':'miss'),markets.status(r));return row;};
 try{if(document.fonts)await Promise.race([Promise.all(['400 16px Cairo','800 16px Cairo'].map(x=>document.fonts.load(x))).catch(()=>{}),new Promise(ok=>setTimeout(ok,2000))]);onPage();
  if(!list.length)add(content,'p','intro',t('لا توجد نتائج مطابقة للفلاتر.','No results match these filters.'));
  for(const g of list){start(g);let count=0;for(const r of g.rows){const row=insert(r);if(over()){row.remove();if(!count)active.remove();onPage();start(g,!!count);insert(r);if(over())throw Error('period-layout');}count++;if(++entries%250===0&&!still())throw Error('period-stale');}}
  return pages;
 }finally{root.remove();}
}
pdfBtn.onclick=async()=>{const s=pdfScope();if(!pdfCurrent(s)||pdfRunning)return;const p=data,{listShown}=compute();const labels=['team','market','state'].map(k=>filters.querySelector(`[name=${k}]`).selectedOptions[0]?.textContent||'');pdfDiscard();pdfRunning=true;pdfDraw();pdfStatus.textContent=tr('جارٍ تجهيز PDF…','Preparing PDF…');
 try{if(listShown.reduce((n,g)=>n+g.rows.length,0)>400)throw Error('period-limit');const sheets=await periodPdfPages(p,listShown,labels,()=>pdfCurrent(s));if(!pdfCurrent(s))return;const doc=await fuShareIsolated(sheets,cssPeriodPdf);if(!pdfCurrent(s))return;const blob=doc.output('blob');if(blob.size<100)throw Error('period-blank');const url=URL.createObjectURL(blob);pdfOut={scope:s,url};pdfLink.href=url;pdfLink.download=`YCheck-Goals-${p.from}_${p.to}.pdf`;pdfLink.hidden=false;pdfStatus.textContent=tr('الملف جاهز للتنزيل.','The file is ready to download.');}
 catch(e){if(pdfCurrent(s))pdfStatus.textContent=e?.message==='period-limit'?tr('التقرير كبير على PDF. قلّل الفترة أو ضيّق الفلاتر، أو استخدم Excel.','The PDF is too large. Shorten the period, narrow the filters, or use Excel.'):tr('تعذّر تجهيز PDF. حاول مرة أخرى.','Could not prepare the PDF. Try again.');}
 finally{pdfRunning=false;if(!pdfCurrent(s)&&!pdfOut)pdfStatus.textContent='';pdfDraw();}
};
pdfLink.onclick=e=>{if(!pdfOut||!pdfCurrent(pdfOut.scope)){e.preventDefault();pdfDiscard();pdfStatus.textContent='';}};

const open=()=>{if(!allowed())return;showView('goals');window.scrollTo(0,0);$q('h1').focus({preventScroll:true});};window.yxPeriodOpen=open;shortcut.onclick=open;$q('[data-gp-back]').onclick=()=>showTab('sup');
const daily=$('yxPeriodDaily');daily.addEventListener('toggle',()=>{if(typeof yxAuditUpdate==='function')yxAuditUpdate();});
page.querySelector('.gp-dateform').onsubmit=e=>{e.preventDefault();request();};for(const e of [src,dst])e.onchange=()=>{currentPreset='';rev++;data=null;error=false;busy=false;exporting=false;draw();};
for(const e of page.querySelectorAll('[data-gp-preset]'))e.onclick=()=>{choose(e.dataset.gpPreset);request();};for(const e of filters.querySelectorAll('select'))e.onchange=()=>{lookup[e.name]=e.value;draw();};
function exportMarketRows(list,days){
 const dateState=new Map(days.map(d=>[d.day,d.status])),byPromoter=new Map();
 const label=(key)=>({hit:tr('حقق الهدف','Target met'),miss:tr('لم يحقق الهدف','Target not met'),liveHit:tr('حقق الهدف حتى الآن (مؤقت)','Target met so far (provisional)'),liveBelow:tr('دون الهدف حتى الآن (مؤقت)','Below target so far (provisional)'),unknown:tr('بيانات غير مكتملة','Incomplete data')})[key];
 const status=r=>r.n===null||r.goal===null?'unknown':dateState.get(r.day)==='live'?(r.n>=r.goal?'liveHit':'liveBelow'):(r.n>=r.goal?'hit':'miss');
 for(const g of list){const stores=new Map();
  for(const r of g.rows){let x=stores.get(r.mid);if(!x){x={market:r.market,latest:r.day,team:new Set(),count:0,hit:0,miss:0,liveHit:0,liveBelow:0,unknown:0};stores.set(r.mid,x);}
   if(r.day>x.latest){x.market=r.market;x.latest=r.day;}if(r.supervisor)x.team.add(r.supervisor);x.count++;x[status(r)]++;
  }
  const rank=x=>x.miss?0:x.unknown?1:x.liveBelow?2:x.liveHit?3:4;
  byPromoter.set(g.id,[...stores.values()].sort((a,b)=>rank(a)-rank(b)||a.market.localeCompare(b.market,en()?'en':'ar')));
 }
 const summary=(g,forPdf=false)=>{const all=byPromoter.get(g.id),flagged=all.filter(x=>x.miss||x.liveBelow||x.unknown);
  if(!flagged.length)return tr('لا ملاحظات في السجلات المتاحة','No issues in available records');
  const shown=flagged.slice(0,3).map(x=>{const title=x.market.length>80?x.market.slice(0,77)+'…':x.market;const why=[x.miss?tr('لم يحقق الهدف','Target not met'):'',x.liveBelow?tr('دون هدف اليوم (مؤقت)','Below today’s target (provisional)'):'',x.unknown?tr('بيانات ناقصة','Incomplete data'):''].filter(Boolean).join(' · ');return `${title}: ${why}`;});
  return shown.concat(flagged.length>shown.length?[forPdf?tr(`+${flagged.length-shown.length} في التفاصيل أدناه`, `+${flagged.length-shown.length} in the details below`):tr(`+${flagged.length-shown.length} في ورقة الأسواق`, `+${flagged.length-shown.length} on the Markets sheet`)]:[]).join('\n');
 };
 const detail=list.flatMap(g=>byPromoter.get(g.id).map(x=>[g.name,x.market,[...x.team].sort((a,b)=>a.localeCompare(b,en()?'en':'ar')).join(' · '),x.count,x.hit,x.miss,x.liveHit,x.liveBelow,x.unknown]));
 return {dateState,status:r=>label(status(r)),summary,detail};
}

exportButton.onclick=async()=>{const token=identity,p=data,t=rev,key=JSON.stringify(lookup);if(!p||!isScope(token)||PERMS?.excel!==true||exporting||day(Date.now())!==p.today)return;const {listShown,missing}=compute(); const filterLabels=['team','market','state'].map(k=>filters.querySelector(`[name=${k}]`).selectedOptions[0]?.textContent||'');exporting=true;draw();
 const valid=()=>rev===t&&isScope(token)&&PERMS?.excel===true&&data===p&&JSON.stringify(lookup)===key&&day(Date.now())===p.today;
 try{await loadExcelJS();if(!valid())return;const w=new ExcelJS.Workbook(), marketReport=exportMarketRows(listShown,p.days), sheets=[[tr('الملخص','Summary'),[tr('المروّج','Merchandiser'),tr('الحالة','Status'),tr('المحقق','Hit'),tr('الموثّق','Verified'),tr('المستحق المسجّل','Recorded eligible'),tr('الأسواق للمراجعة','Markets to review')],listShown.map(g=>[g.name,names()[g.state],g.met,g.known,g.total,marketReport.summary(g)])],[tr('التفاصيل','Details'),[tr('التاريخ','Date'),tr('المروّج','Merchandiser'),tr('السوق','Market'),tr('المشرف','Supervisor'),tr('المحفوظ','Saved'),tr('الهدف','Target'),tr('حالة اليوم','Day status'),tr('حالة هدف السوق','Market goal status')],listShown.flatMap(g=>g.rows.map(r=>[r.day,r.promoter,r.market,r.supervisor,r.n,r.goal,dname()[marketReport.dateState.get(r.day)],marketReport.status(r)]))],[tr('التغطية والفلاتر','Coverage and filters'),[tr('التاريخ أو الإعداد','Date or setting'),tr('الحالة أو القيمة','Status or value')],[[tr('من','From'),p.from],[tr('إلى','To'),p.to],[tr('وقت البيانات','Snapshot'),p.as_of],[tr('المشرف','Supervisor'),filterLabels[0]],[tr('السوق','Market'),filterLabels[1]],[tr('الحالة','Status'),filterLabels[2]],[tr('أيام بلا سجل موثّق','Workdays without verified history'),missing],...p.days.map(r=>[r.day,dname()[r.status]]),[tr('تنبيه عن الأسواق','Market data note'),tr('الأيام بلا سجل موثّق لا تثبت إنجاز السوق أو عدمه. نتائج اليوم مؤقتة.','Unverified days do not establish a market result. Today’s results are provisional.')]]],[tr('الأسواق حسب المروّج','Markets by merchandiser'),[tr('المروّج','Merchandiser'),tr('السوق','Market'),tr('المشرف','Supervisor'),tr('أيام بسجل','Recorded days'),tr('حقق في يوم موثّق','Verified days met'),tr('لم يحقق في يوم موثّق','Verified days not met'),tr('اليوم: حقق مؤقتًا','Today: provisionally met'),tr('اليوم: دون الهدف مؤقتًا','Today: provisionally below'),tr('أيام ببيانات ناقصة','Days with incomplete data')],marketReport.detail]];
  for(const [name,headers,rows] of sheets){const s=w.addWorksheet(name,{views:[{rightToLeft:!en(),state:'frozen',ySplit:1}]});s.addRow(headers);const h=s.getRow(1);h.font={bold:true,color:{argb:'FFFFFFFF'}};h.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FF244466'}};h.alignment={vertical:'middle',horizontal:'center',wrapText:true};h.height=34;h.eachCell(c=>{c.border={left:{style:'thin',color:{argb:'FF5F7892'}}};});s.columns.forEach((c,i)=>{c.width=i<2?29:22;});s.addRows(rows);s.autoFilter={from:'A1',to:`${String.fromCharCode(64+headers.length)}1`};
   if(s.id===1){s.getColumn(6).width=66;s.getColumn(6).alignment={vertical:'middle',wrapText:true};for(let i=2;i<=s.rowCount;i++){const row=s.getRow(i),v=String(row.getCell(6).value||'');row.height=Math.min(120,Math.max(23,17*v.split('\n').reduce((n,t)=>n+Math.max(1,Math.ceil(t.length/58)),0)+6));}}
   if(s.id===2){s.getColumn(1).alignment={horizontal:'center',vertical:'middle'};for(const k of [5,6,7,8])s.getColumn(k).alignment={horizontal:'center',vertical:'middle',wrapText:true};}
   if(s.id===3){s.getColumn(2).width=66;s.getColumn(2).alignment={vertical:'middle',wrapText:true};s.getRow(s.rowCount).height=37;}
   if(s.id===4){s.getColumn(2).width=37;s.getColumn(3).width=34;for(const col of [1,2,3])s.getColumn(col).alignment={vertical:'middle',wrapText:true};for(const col of [4,5,6,7,8,9])s.getColumn(col).alignment={horizontal:'center',vertical:'middle',wrapText:true};s.pageSetup={orientation:'landscape',paperSize:9,fitToPage:true,fitToWidth:1,fitToHeight:0};for(let i=2;i<=s.rowCount;i++){const row=s.getRow(i);row.height=Math.min(175,Math.max(23,...[1,2,3].map((k)=>16*Math.ceil(String(row.getCell(k).value||'').length/(k===1?27:32))+6)));for(const k of [6,8,9])if(row.getCell(k).value){row.getCell(k).fill={type:'pattern',pattern:'solid',fgColor:{argb:k===6?'FFFFE8B5':k===8?'FFE3F0FF':'FFF1EBFA'}};row.getCell(k).font={bold:true};}}}
  }
  const b=await w.xlsx.writeBuffer();if(!valid())return;const u=URL.createObjectURL(new Blob([b],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}));const a=mk('a');a.href=u;a.download=`YCheck-Goals-${p.from}_${p.to}.xlsx`;a.click();setTimeout(()=>URL.revokeObjectURL(u),10000);
 }catch(_){if(valid())toast(tr('تعذّر تجهيز Excel.','Could not prepare Excel.'));}finally{if(rev===t&&isScope(token)){exporting=false;draw();}}
};
new MutationObserver(()=>{fixedText();if(allowed()&&curTab==='goals')draw();}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&curTab==='goals')window.yxPeriodScopeChanged();});fixedText();
})();

(()=>{
'use strict';
const page=$('v-teamGoals');if(!page)return;
const $q=s=>page.querySelector(s), mk=(tag,cls,text)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(text!=null)el.textContent=text;return el;};
const en=()=>document.documentElement.lang==='en', tr=(a,b)=>en()?b:a;
const day=t=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Riyadh',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(t));
const shift=(d,n)=>new Date(Date.parse(d+'T00:00:00Z')+n*864e5).toISOString().slice(0,10);
const isDay=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s+'T00:00:00Z'))&&shift(s,0)===s;
const span=(s,e)=>Math.round((Date.parse(e)-Date.parse(s))/864e5)+1;
let permissionToken=null;const allowed=()=>!!permissionToken&&permissionToken===SUP?.code&&SUP.region!=='all'&&!VA()&&PERMS?.follow!==false&&PERMS?.active!==false;
window.yxSupervisorPeriodCanOpen=allowed;
let rev=0,identity=null,data=null,error=false,busy=false,dayKey=null,currentPreset='week',lookup={market:'',state:''};
const names=()=>({achieved:tr('حقق الكل','Hit every goal'),partial:tr('حقق جزءًا','Hit some goals'),none:tr('لم يحقق أي هدف','Hit none'),unknown:tr('بيانات غير مكتملة','Incomplete data')});
const dname=()=>({complete:tr('موثّق','Verified'),off:tr('يوم إجازة','Off day'),live:tr('جارٍ اليوم','Today, in progress'),missing:tr('سجل غير موثّق','No verified record')});
const src=$q('[name=from]'),dst=$q('[name=to]'),detail=$q('.gp-results'),tiles=$q('.gp-tiles'),note=$q('.gp-note'),range=$q('.gp-range'),filters=$q('.gp-filters'),view=$q('.gp-data'),apply=$q('[data-gp-apply]');
const fixedText=()=>{for(const e of page.querySelectorAll('[data-gp-ar]'))e.textContent=en()?e.dataset.gpEn:e.dataset.gpAr;};
const isScope=t=>allowed()&&curTab==='teamGoals'&&SUP.code===t;
function clear(){rev++;identity=null;data=null;error=false;busy=false;dayKey=null;currentPreset='week';lookup={market:'',state:''};detail.replaceChildren();tiles.replaceChildren();note.textContent='';range.textContent='';for(const el of filters.querySelectorAll('select'))el.replaceChildren();view.hidden=true;}
function choose(key){const d=day(Date.now());currentPreset=key;src.value=key==='today'?d:shift(d,-7);dst.value=key==='today'?d:shift(d,-1);}
function options(name,values){const el=$q(`[name=${name}]`),placeholder={market:tr('كل الأسواق','All markets'),state:tr('كل الحالات','All statuses')}[name];const all=[['',placeholder],...values];const signature=JSON.stringify(all);if(el.dataset.sig!==signature||!el.options.length){el.replaceChildren(...all.map(([v,l])=>new Option(l,v)));el.dataset.sig=signature;}if(!all.some(([v])=>v===lookup[name]))lookup[name]='';el.value=lookup[name];}
function compute(){
 const days=data?.days||[], rows=data?.rows||[], missing=days.filter(d=>d.status==='missing').length, live=days.some(d=>d.status==='live'), groups=new Map();
 const selected=rows.filter(r=>(!lookup.market||r.mid===lookup.market));
 for(const r of selected){let g=groups.get(r.pid);if(!g){g={name:r.promoter,id:r.pid,total:0,met:0,known:0,rows:[]};groups.set(r.pid,g);}g.name=r.promoter;g.rows.push(r);g.total++;if(r.n!==null&&r.goal!==null){g.known++;if(r.n>=r.goal)g.met++;}}
 const list=[...groups.values()].map(g=>({...g,state:missing||g.known!==g.total?'unknown':!g.met?'none':g.met===g.total?'achieved':'partial'}));
 list.sort((a,b)=>{const k=g=>g.state==='unknown'?-1:g.met/g.total;return k(b)-k(a)||b.met-a.met||a.name.localeCompare(b.name,en()?'en':'ar');});
 const counts={achieved:0,partial:0,none:0,unknown:0};for(const x of list)counts[x.state]++;
 return {list,listShown:list.filter(x=>!lookup.state||x.state===lookup.state),counts,missing,live};
}
function paintDayChart(){
 const chart=$q('#gp-daychart'), body=$q('.gp-chart-days');
 const num=n=>new Intl.NumberFormat(en()?'en-US':'ar-SA').format(n);
 const dateLabel=s=>new Intl.DateTimeFormat(en()?'en-GB':'ar-SA-u-ca-gregory',{weekday:'short',day:'numeric',month:'short',timeZone:'UTC'}).format(new Date(s+'T12:00:00Z'));
 const items=[...data.days].reverse().map(({day,status})=>{
  const rows=data.rows.filter(r=>r.day===day&&(!lookup.market||r.mid===lookup.market));
  const assessed=rows.filter(r=>r.n!==null&&r.goal!==null);
  return {day,status,assessed:assessed.length,met:assessed.filter(r=>r.n>=r.goal).length,unassessed:rows.length-assessed.length};
 });
 const withBars=items.filter(x=>x.status==='complete'&&x.assessed>0).length>=2;
 chart.hidden=false;body.replaceChildren();
 for(const x of items){
  const li=mk('li','gp-chart-day'), label=mk('span','gp-chart-date',x.status==='live'?tr('اليوم','Today'):dateLabel(x.day)), value=mk('span','gp-chart-value');
  li.append(label,value);li.dataset.status=x.status;
  if(x.status==='missing')value.textContent=tr('غير متاح','Unavailable');
  else if(x.status==='off')value.textContent=tr('إجازة','Off day');
  else if(!x.assessed)value.textContent=x.unassessed?tr('بيانات غير مكتملة','Incomplete data'):tr('لا أهداف مستحقة','No eligible goals');
  else value.textContent=tr(`تحقّق ${num(x.met)} من ${num(x.assessed)}`,`${num(x.met)} of ${num(x.assessed)} met`);
  if(x.unassessed&&x.assessed)value.append(mk('small','',tr(`${num(x.unassessed)} غير مكتمل`, `+ ${num(x.unassessed)} incomplete`)));
  if(x.status==='live')value.append(mk('small','',tr('مؤقت','Provisional')));
  if(x.status==='complete'&&x.assessed&&withBars){const meter=mk('meter','gp-chart-meter');meter.min=0;meter.max=x.assessed;meter.value=x.met;meter.setAttribute('aria-hidden','true');li.append(meter);}
  body.append(li);
 }
}

function draw(){
 fixedText();if(!identity||!isScope(identity))return;const d=day(Date.now());src.max=dst.max=d;const o=names();apply.disabled=busy;
 for(const el of page.querySelectorAll('[data-gp-preset]'))el.setAttribute('aria-pressed',String(el.dataset.gpPreset===currentPreset));
 view.hidden=!data;if(!data)$q('.gp-chart-days').replaceChildren();tiles.replaceChildren();detail.replaceChildren();range.textContent=data?`${data.from}  →  ${data.to}`:'';
 if(!data){note.textContent=busy?tr('جارٍ تحميل الأهداف…','Loading goals…'):error?tr('تعذّر عرض الفترة. تحقق من التواريخ أو حاول مرة ثانية.','Could not load this period. Check the dates or try again.'):'';return;}
 const loc=(a,b)=>a.localeCompare(b,en()?'en':'ar');const stores=new Map();for(const r of data.rows)stores.set(r.mid,r.market);const dup=new Set([...stores.values()].filter((x,idx,arr)=>arr.indexOf(x)!==idx));
 options('market',[...stores].sort((a,b)=>loc(a[1],b[1])).map(([id,label],i)=>[id,dup.has(label)?`${label} (${i+1})`:label]));options('state',Object.entries(o));
 const {list,listShown,missing,live,counts}=compute();
 const fmt=n=>new Intl.NumberFormat(en()?'en-US':'ar-SA').format(n),available=data.days.filter(x=>x.status==='complete').length,total=data.days.length;
 note.textContent=missing?tr(`${fmt(available)} من ${fmt(total)} أيام متاحة ببيانات موثّقة. الأيام غير الموثّقة لا تُحسب صفرًا ولا نؤكد نتيجة الفترة كاملة.`,`${available} of ${total} days have verified records. Unverified days do not count as zero; the full-period result is not confirmed.`):live?tr('نتيجة اليوم مؤقتة حتى الإغلاق.','Today’s results are provisional until close.'):tr('الحساب حسب الأيام والأسواق المستحقة ضمن نطاقك الحالي والموثّق وقت الإقفال.','Results include eligible days and markets in both your current and recorded close scope.');
 paintDayChart();
 $q('.gp-coverage').textContent=tr(`الأيام الموثّقة: ${data.days.filter(x=>x.status==='complete').length} · الإجازات الأسبوعية: ${data.days.filter(x=>x.status==='off').length}`,`Verified days: ${data.days.filter(x=>x.status==='complete').length} · Weekly off days: ${data.days.filter(x=>x.status==='off').length}`);
 for(const [k,l] of Object.entries(o)){const b=mk('button','gp-tile');b.type='button';b.dataset.state=k;b.setAttribute('aria-pressed',String(lookup.state===k));b.append(mk('strong','',missing&&k!=='unknown'?'—':String(counts[k])),mk('span','',l));b.onclick=()=>{lookup.state=lookup.state===k?'':k;draw();tiles.querySelector(`[data-state=${k}]`)?.focus();};tiles.append(b);}
 $q('.gp-result-count').textContent=tr(`${listShown.length} من ${list.length} مروّجًا`,`${listShown.length} of ${list.length} merchandisers`);
 if(!listShown.length){detail.append(mk('p','gp-empty',missing&&!list.length?tr('لا توجد تفاصيل موثّقة للفترة المختارة. جرّب «اليوم» لرؤية البيانات الحالية.','No verified details for this period. Try Today for current data.'):tr('لا توجد نتائج مطابقة.','No matching results.')));return;}
 for(const g of listShown){const item=mk('details','gp-person'),sum=mk('summary'),stack=mk('span','gp-personname'),score=mk('span','gp-score'),content=mk('div','gp-detail');item.dataset.state=g.state;stack.append(mk('bdi','',g.name),mk('small','',o[g.state]));const fraction=mk('bdi','',g.known?`${g.met} / ${g.known}`:'—');fraction.dir='ltr';const text=mk('strong');text.append(fraction);if(g.known&&g.state!=='unknown')text.append(mk('span','gp-percent',`${Math.round(100*g.met/g.known)}%`));score.append(text,mk('small','',g.state==='unknown'?tr('من الموثّق فقط','verified only'):tr('هدف يومي لكل سوق','market-day goals')));sum.append(stack,score);item.append(sum,content);
  item.addEventListener('toggle',()=>{if(!item.open||content.childElementCount)return;for(const r of g.rows){const row=mk('div','gp-detailrow'),label=mk('span');label.append(mk('bdi','',r.market),mk('small','',r.day));row.append(label,mk('bdi','',r.n===null||r.goal===null?'—':`${r.n} / ${r.goal}`));content.append(row);}});detail.append(item);}
}
const safeRow=(r,dates)=>r&&dates.has(r.day)&&['complete','live'].includes(dates.get(r.day))&&['pid','mid','promoter','market'].every(k=>typeof r[k]==='string'&&r[k].trim()&&r[k].length<=250)&&(r.n===null||Number.isSafeInteger(r.n)&&r.n>=0)&&(r.goal===null||Number.isSafeInteger(r.goal)&&r.goal>=1&&r.goal<=999);
async function request(){const token=identity;if(!token||!isScope(token))return;const f=src.value,t=dst.value,d=day(Date.now()),newId=++rev;data=null;error=false;busy=false;lookup={market:'',state:''};if(!isDay(f)||!isDay(t)||f>t||t>d||span(f,t)>31){error=true;draw();return;}busy=true;draw();
 try{const x=await run('yxSupervisorGoalsPeriod',token,f,t);if(newId!==rev||!isScope(token))return;
  if(x?.role!=='supervisor'||x.from!==f||x.to!==t||x.today!==d||!Number.isFinite(Date.parse(x.as_of))||day(x.as_of)!==d||!Array.isArray(x.days)||x.days.length!==span(f,t)||!x.days.every((r,i)=>r?.day===shift(f,i)&&['complete','off','live','missing'].includes(r.status)&&(r.status!=='live'||r.day===d))||!Array.isArray(x.rows)||x.rows.length>7000)throw Error('Invalid report');
  const dates=new Map(x.days.map(r=>[r.day,r.status]));if(!x.rows.every(r=>safeRow(r,dates))||new Set(x.rows.map(r=>JSON.stringify([r.pid,r.mid,r.day]))).size!==x.rows.length)throw Error('Invalid rows');data=x;
 }catch(_){if(newId!==rev||!isScope(token))return;error=true;}finally{if(newId===rev&&isScope(token)){busy=false;draw();}}
}
window.yxSupervisorPeriodClearForLogout=()=>{permissionToken=null;clear();$q('.gp-chart-days').replaceChildren();$q('#gp-daychart').open=false;page.classList.add('hidden');window.yxSupervisorPeriodJump?.();};
window.yxSupervisorPeriodPermissions=(tok,ok)=>{if(tok!==null&&tok!==SUP?.code)return;permissionToken=ok?tok:null;window.yxSupervisorPeriodScopeChanged();};
window.yxSupervisorPeriodScopeChanged=()=>{window.yxSupervisorPeriodJump?.();if(curTab!=='teamGoals'||!allowed()){if(identity)clear();$q('.gp-chart-days').replaceChildren();$q('#gp-daychart').open=false;page.classList.add('hidden');if(curTab==='teamGoals')queueMicrotask(()=>{if(curTab==='teamGoals'&&!allowed())showView('follow');});return;}page.classList.remove('hidden');if(identity!==SUP.code||dayKey!==day(Date.now())){clear();identity=SUP.code;dayKey=day(Date.now());choose('week');void request();}else draw();};
window.yxSupervisorPeriodOpen=()=>{if(!allowed()||curTab!=='follow')return;showView('teamGoals');window.scrollTo(0,0);$q('h1').focus({preventScroll:true});};
$q('[data-gp-back]').onclick=()=>{showTab('follow');const c=$('yxTeamGoals');c.open=false;c.querySelector('summary').focus();};
page.querySelector('.gp-dateform').onsubmit=e=>{e.preventDefault();request();};for(const e of [src,dst])e.onchange=()=>{currentPreset='';rev++;data=null;error=false;busy=false;draw();};
for(const e of page.querySelectorAll('[data-gp-preset]'))e.onclick=()=>{choose(e.dataset.gpPreset);request();};for(const e of filters.querySelectorAll('select'))e.onchange=()=>{lookup[e.name]=e.value;draw();};
new MutationObserver(()=>{fixedText();if(allowed()&&curTab==='teamGoals')draw();}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&curTab==='teamGoals'){if(allowed()&&identity===SUP.code&&dayKey===day(Date.now()))void request();else window.yxSupervisorPeriodScopeChanged();}});fixedText();
})();


function yxAuditUpdate(){window.yxTeamGoalsScopeChanged?.();window.yxGoalsScopeChanged?.();yxDGConfigDraw();const a=yxAuditAllowed();if(!a){yxAuditReset();return;}if(yxAuditKey(a)!==yxAuditState.key){yxAuditReset();void yxAuditLoad(a);}else if(yxAuditState.asOf&&yxAuditDay(yxAuditState.asOf)!==yxAuditDay(Date.now()))void yxAuditLoad(a);else yxAuditDraw(a);}
for(const id of ['yxAuditTeam','yxAuditAdmin']){
 const p=$(id);p.addEventListener('toggle',()=>{if(p.open)yxAuditUpdate();});p.querySelector('[data-av-refresh]').onclick=()=>{const a=yxAuditAllowed();if(a?.panel===id)void yxAuditLoad(a);};
 p.querySelector('[data-av-more]').onclick=()=>{const a=yxAuditAllowed();if(a?.panel!==id)return;const d=yxAuditState;const rows=yxAuditVisible(d),n=a.role==='admin'?yxAuditMarketGroups(rows).length:rows.length;d.limit=d.limit>=n?2:d.limit+5;yxAuditDraw(a);};
 for(const [selector,key] of [['[data-av-supervisor]','team'],['[data-av-state]','status'],['[data-av-sort]','sort']]){const f=p.querySelector(selector);if(f)f.onchange=()=>{const a=yxAuditAllowed();if(a?.panel!==id||a.role!=='admin')return;yxAuditState[key]=f.value;yxAuditState.limit=2;yxAuditDraw(a);};}
}
new MutationObserver(()=>{yxAuditDraw();yxDGConfigDraw();}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&yxAuditAllowed())yxAuditUpdate();});

const MHF_LANG={ar:{prom:'متابعة المروّجين · 7 أيام',sup:'متابعة المشرفين · اليوم',promDetails:'المروّجون وأسبابهم',supDetails:'ملخص كل مشرف',total:'مروّجون للمتابعة',missing:'بدون سبب',recorded:'بسبب مسجّل',sups:'المشرفون',entered:'دخلوا اليوم',work:'متابعة موثّقة',none:'السبب غير مسجّل',reason:'السبب: ',by:'سجّله: ',wait:'جارٍ التحميل…',fail:'تعذّر تحميل هذا الملخص. جرّب تحديث الملخص.',pEmpty:'لا يوجد مروّجون للمتابعة في هذه الفترة.',sEmpty:'لا توجد بيانات للمشرفين اليوم.',team:'سجّل من الفريق',reasons:'أسباب سجّلها',items:'متابعات أصناف',closed:'حالات أغلقها',workUnavailable:'بيانات المتابعة الموثّقة غير متاحة.',logged:'دخل اليوم',noLogin:'لا دخول مسجّل',partial:'المتابعة الموثّقة: للمشرفين الذين تتوفر بياناتهم فقط.',of:' من ',show:'تفاصيل الإدخالات والفلاتر والتصدير',hide:'إخفاء تفاصيل الإدخالات'},en:{prom:'Merchandisers · 7 days',sup:'Supervisors · today',promDetails:'Merchandisers and reasons',supDetails:'Summary by supervisor',total:'Need follow-up',missing:'No reason',recorded:'Reason recorded',sups:'Supervisors',entered:'Signed in',work:'Documented follow-up',none:'No reason recorded',reason:'Reason: ',by:'Recorded by: ',wait:'Loading…',fail:'Could not load this summary. Try refreshing it.',pEmpty:'No merchandisers to follow up with in this period.',sEmpty:'No supervisor data for today.',team:'Team members who submitted',reasons:'Reasons recorded',items:'Item follow-ups',closed:'Cases closed',workUnavailable:'Documented follow-up data is unavailable.',logged:'Signed in today',noLogin:'No sign-in recorded',partial:'Documented follow-up counts cover only supervisors with available data.',of:' of ',show:'Entry details, filters and export',hide:'Hide entry details'}};
const mhf=$('mhFollow'); let mhTicket=0,mhKey=null,mhFetched=0,mhBusy=false,mhData={p:null,s:null},mhPaintLang='';
const mhAllowed=()=>curTab==='sup'&&ownAdminTab();
let mdEpoch=0,mdToken=null,md={};
const mdLabels={ar:{title:'قرارات اليوم',refresh:'تحديث القرارات',wait:'جارِ التحديث…',bad:'ما قدرنا نحدّث',none:'لا توجد حالات في هذا الاختيار',updated:'آخر تحديث',own:'أسواق بلا مسؤول واضح',old:'أصناف منتهية بلا إجراء مسجّل',open:'جرد بدأ ولم يُغلق',progress:'المغلقة من حالات المتابعة المسجّلة',progressNote:'حالات المتابعة الحالية، وليست كل الأسواق المطلوب جردها.',leave:'إجازة موثّقة مع تغطية',fri:'الجمعة إجازة. نعرض الحالات القائمة فقط.',scope:'تسجيل السبب وإغلاق الحالة من المتابعة، وليس من هذا الملخص.',digest:'ملخص كل مشرف اليوم',closed:'أغلق اليوم',left:'حالات مفتوحة لأسواقه',oldest:'أقدم صلاحية منتهية بلا إجراء',unknown:'غير متاح',noDate:'لا توجد صلاحية منتهية بلا إجراء',another:'السوق',show:'تفاصيل',missing:'لا موظف أساسي نشط',multi:'أكثر من موظف أساسي',noOwner:'لا مشرف محدد',partial:'بعض الحالات لا يمكن ربطها بمشرف.',week:'الأسبوع المسجّل'},en:{title:'Today’s decisions',refresh:'Refresh decisions',wait:'Updating…',bad:'Could not refresh',none:'No cases in this selection',updated:'Last updated',own:'Stores without a clear owner',old:'Expired items with no recorded action',open:'Stock count started, not closed',progress:'Closed out of recorded follow-up cases',progressNote:'Current follow-up cases, not all stores due for stock count.',leave:'Documented leave with cover',fri:'Friday is a day off. Only existing cases are shown.',scope:'Save reasons and close cases in the follow-up view, not in this summary.',digest:'Today by supervisor',closed:'Closed today',left:'Open cases in their stores',oldest:'Oldest expired item without action',unknown:'Unavailable',noDate:'No expired items without action',another:'Store',show:'Details',missing:'No active primary',multi:'Multiple active primaries',noOwner:'No supervisor assigned',partial:'Some cases could not be assigned to a supervisor.',week:'Recorded week'}};
const mdCopy=()=>mdLabels[LANG]||mdLabels.ar;
const mdState=k=>md[k]?.state||'loading';
const mdStamp=ts=>new Intl.DateTimeFormat(LANG==='ar'?'ar-SA-u-nu-latn':'en-GB',{timeZone:'Asia/Riyadh',hour:'2-digit',minute:'2-digit',hour12:false}).format(ts);
function mdReset(){mdEpoch++;mdToken=null;md={};$('mdCases').replaceChildren();$('mdDetail').hidden=true;$('mdDetail').removeAttribute('open');$('mdDigest').replaceChildren();$('mdTiles').replaceChildren();$('mdTileNotes').replaceChildren();$('mdStatus').textContent='';$('mdStamp').textContent='';}
function mdGroups(){
 const t=mdCopy(),ready=k=>mdState(k)==='ready',m=ready('stores')?md.stores.rows:[],q=ready('queue')?md.queue.rows:[],stock=ready('items')?md.items.rows:[];
 const mv=new Map(m.map(x=>[String(x.id),x])),owner=m.filter(x=>['none','review'].includes(yxmState(x))||!String(x.team||'').trim()),started=q.filter(x=>x.status==='started'),closed=q.filter(x=>x.status==='closed');
 const date=yxToday();const leave=q.filter(x=>x.leave_start&&x.leave_end&&x.coverage_id&&x.leave_start<=date&&x.leave_end>=date);
 const isFriday=yxFri(date),teamOf=c=>String(mv.get(String(c.mid))?.team||'').trim();
 const caseRows=a=>a.map(c=>({a:c.mn,b:[c.pn,c.week_start?`${t.week}: ${c.week_start}`:'',teamOf(c)].filter(Boolean).join(' · ')}));
 return {t,q,closed,leave,teamOf,isFriday,inventory:stock,groups:{own:{k:'stores',rows:owner.map(x=>({a:x.name,b:[x.city,x.team||t.noOwner,yxmState(x)==='none'?t.missing:yxmState(x)==='review'?t.multi:''].filter(Boolean).join(' · ')}))},old:{k:'items',rows:stock.map(e=>({a:ARN.get(String(e.sku))||e.desc||e.sku,b:[e.market,e.expiry,e.supervisor].filter(Boolean).join(' · ')}))},open:{k:'queue',rows:caseRows(started)},progress:{k:'queue',rows:caseRows(closed)},leave:{k:'queue',rows:caseRows(leave)}}};
}
function mdDraw(){
 if(!mhAllowed())return;
 const d=mdGroups(),t=d.t,tiles=$('mdTiles'),detail=$('mdDetail');
 $('mdTitle').textContent=t.title;$('mdScope').textContent=t.scope;
 $('mdStatus').textContent=d.isFriday?t.fri:'';
 const parts=['stores','queue','items'],states=parts.map(mdState);
 const stamp=states.includes('error')?(states.includes('ready')?(LANG==='en'?'Some counts are unavailable':'بعض الأعداد غير متاحة'):t.bad):states.includes('loading')?t.wait:`${t.updated} ${mdStamp(Math.max(...parts.map(k=>md[k].at)))}`;
 yxmiText($('mdStamp'),'clock',stamp);
 const short=(LANG==='en'?{own:'No store owner',old:'Expired, no action',open:'Open counts',progress:'Closed follow-ups',leave:'Covered leave'}:{own:'أسواق بلا مسؤول',old:'منتهي بلا إجراء',open:'جرد مفتوح',progress:'متابعات مغلقة',leave:'إجازة مع تغطية'});
 const explain=LANG==='en'?{own:'Review needed: several possible primary owners and no approved pair.',leave:'The assigned employee is on leave and someone is covering the store.'}:{own:'تعيين للمراجعة: أكثر من اسم كأساسي بدون اعتماد التعيين المشترك.',leave:'موظف السوق في إجازة وعليه بديل.'};
 const metric=(k,label,val)=>{const o=d.groups[k],state=mdState(o.k),ready=state==='ready',aria=`${label}: ${ready?val:state==='error'?t.bad:t.wait}`;
 return `<button type="button" data-md="${k}" aria-label="${esc(aria)}" title="${esc(label)}" aria-expanded="${String(detail.open&&detail.dataset.kind===k)}" aria-controls="mdDetail" class="md-tile" ${ready?'':'disabled'}><bdi>${ready?esc(val):'–'}</bdi><span class="yxmi-label">${short[k]}</span></button>`;};
 const fmt=new Intl.NumberFormat(LANG==='en'?'en-GB':'ar-SA-u-nu-latn');
 tiles.innerHTML=metric('own',t.own,fmt.format(d.groups.own.rows.length))+metric('old',t.old,fmt.format(d.groups.old.rows.length))+metric('open',t.open,fmt.format(d.groups.open.rows.length))+metric('progress',t.progress,`${fmt.format(d.closed.length)} ${LANG==='en'?'of':'من'} ${fmt.format(d.q.length)}`)+metric('leave',t.leave,fmt.format(d.leave.length));
 $('mdTileNotes').innerHTML=['own','leave'].map(k=>`<p><strong>${esc(short[k])}:</strong> ${esc(explain[k])}</p>`).join('');
 $('mdProgressNote').textContent=t.progressNote;
 if(detail.open){const k=detail.dataset.kind;if(!d.groups[k]||mdState(d.groups[k].k)!=='ready'){detail.hidden=true;detail.open=false;$('mdCases').replaceChildren();}else mdDetails(k,d);}
 const sw=mhData.s;
 $('mdDigestTitle').textContent=t.digest;
 if(sw?.error||!Array.isArray(sw?.sups)||sw.date!==yxToday()){$('mdDigest').textContent=sw?t.unknown:t.wait;return;}
 const names=[...new Set(sw.sups.map(x=>String(x?.name||'').trim()).filter(Boolean))].sort((a,b)=>a.localeCompare(b,LANG==='ar'?'ar':'en'));
 const known=mdState('stores')==='ready'&&mdState('queue')==='ready';
 const pending=d.q.filter(c=>c.status!=='closed'),unmapped=known&&pending.some(c=>!names.includes(d.teamOf(c)));
 $('mdDigest').innerHTML=names.map(n=>{const matches=sw.sups.filter(x=>x.name.trim()===n),closed=matches.length===1?awWork(matches[0])?.[2]:null;
  const all=known?pending.filter(c=>d.teamOf(c)===n):null;
  const old=d.inventory.find(e=>String(e.supervisor||'').trim()===n);
  return `<article><strong><bdi>${esc(n)}</bdi></strong><p>${t.closed}: <bdi>${closed??t.unknown}</bdi></p><p>${t.left}: <bdi>${all?all.length:t.unknown}</bdi></p><p>${t.oldest}: <bdi>${mdState('items')==='ready'?old?esc(`${old.expiry} · ${old.market}`):t.noDate:t.unknown}</bdi></p></article>`;
 }).join('')+(unmapped?`<p class="hint">${t.partial}</p>`:'')||t.none;
}
function mdDetails(kind,d=mdGroups()){
 const detail=$('mdDetail'),o=d.groups[kind];if(!o||mdState(o.k)!=='ready'||!mhAllowed())return;
 detail.dataset.kind=kind;detail.hidden=false;detail.open=true;$('mdDetailTitle').textContent=`${d.t[kind]} (${o.rows.length})`;
 $('mdCases').innerHTML=o.rows.map(x=>`<article><bdi>${esc(x.a)}</bdi>${x.b?`<small>${esc(x.b)}</small>`:''}</article>`).join('')||`<p class="hint">${d.t.none}</p>`;
}
async function mdLoad(token){
 const gen=++mdEpoch,valid=()=>mhAllowed()&&mdEpoch===gen&&SUP?.code===token;mdToken=token;md={};$('mdDetail').open=false;$('mdDetail').hidden=true;$('mdCases').replaceChildren();mdDraw();
 const load=async(k,f)=>{try{const rows=await f();if(!valid())return;if(!Array.isArray(rows))throw Error('missing');md[k]={state:'ready',rows,at:Date.now()};}catch(_){if(!valid())return;md[k]={state:'error'};}mdDraw();};
 const stock=async()=>{const [a,flags]=await Promise.all([run('getSupEntries',PIN,token),run('fuList',PIN,token)]);if(!Array.isArray(a)||flags?.ok!==true||!Array.isArray(flags?.rows))throw Error('unverified'); const resolved=new Set(flags.rows.filter(x=>x&&typeof x.k==='string'&&Object.hasOwn(FU_WHY,x.reason)&&x.sales===true).map(x=>x.k));
 return a.filter(x=>x&&x.id&&typeof x.market==='string'&&!x._pending&&(+x.cs||0)+(+x.ou||0)+(+x.pc||0)>0&&expiryBand(expiryDisplayDays(x.expiry))==='exp'&&!resolved.has(String(x.id))).sort((a,b)=>String(a.expiry).localeCompare(String(b.expiry)));};
 await Promise.all([load('stores',async()=>{const r=await run('coverageStores',token);if(!Array.isArray(r)||r.some(m=>!m||!m.id||typeof m.name!=='string'||!Array.isArray(m.owners))||new Set(r.map(m=>m.id)).size!==r.length)throw Error('ownership unavailable');return r;}),load('queue',async()=>{const r=await run('yxFollowQueue',token);if(!Array.isArray(r?.cases)||r.cases.some(c=>!c?.mid||typeof c.mn!=='string'||!['need','saved','started','closed'].includes(c.status)))throw Error('case scope unavailable');return r.cases;}),load('items',stock)]);
}
$('mdTiles').onclick=ev=>{const b=ev.target.closest('[data-md]');if(!b||b.disabled||!mhAllowed())return;mdDetails(b.dataset.md);$('mdTiles').querySelectorAll('[data-md]').forEach(x=>x.setAttribute('aria-expanded',String(x===b)));$('mdDetail').scrollIntoView({block:'start'});$('mdDetailTitle').focus({preventScroll:true});};
$('mdDetail').addEventListener('toggle',()=>{if(!$('mdDetail').open)$('mdTiles').querySelectorAll('[data-md]').forEach(x=>x.setAttribute('aria-expanded','false'));});

function mhReset(){mdReset();mhTicket++;mhKey=null;mhFetched=0;mhBusy=false;mhData={p:null,s:null};mhPaintLang='';for(const id of ['mhfPromRows','mhfSupRows','mhfPromCounts','mhfSupCounts','mhfPromDates','mhfSupDate','mhfPromStatus','mhfSupStatus']) $(id).replaceChildren(); for(const id of ['mhfPromDetails','mhfSupDetails']) $(id).open=false;mhf.hidden=true;mhf.inert=true;mhSetEntries(false);}
function mhSetEntries(open){p1Section.classList.toggle('mh-entries-open',open);const b=$('p1List');b.setAttribute('aria-expanded',String(open));const L=MHF_LANG[LANG]||MHF_LANG.ar;const span=b.querySelector('[data-mhf-entry]');if(span)span.textContent=L[open?'hide':'show'];}
function mhStat(label,v,tone=''){return '<div class="mhf-stat '+tone+'"><strong><bdi>'+esc(v)+'</bdi></strong>'+esc(label)+'</div>';}
const mhValue=x=>typeof x==='string'?x.trim():'';
function mhReason(x){return mhValue(x?.reason?.reason);}
function mhDraw(){
 if(!mhAllowed())return; const L=MHF_LANG[LANG]||MHF_LANG.ar, num=new Intl.NumberFormat(LANG==='ar'?'ar-SA-u-nu-latn':'en');const N=x=>x===null?'—':num.format(x);
 mhf.querySelectorAll('[data-mhf]').forEach(e=>e.textContent=L[e.dataset.mhf]);$('mhfReload').disabled=mhBusy||p1State==='loading';mhPaintLang=LANG;mhSetEntries(p1Section.classList.contains('mh-entries-open'));
 for(const [key,type] of [['p','Prom'],['s','Sup']]){
  const r=mhData[key], out=$('mhf'+type+'Rows'),stats=$('mhf'+type+'Counts'),status=$('mhf'+type+'Status'),details=$('mhf'+type+'Details'),date=$(key==='p'?'mhfPromDates':'mhfSupDate');
  date.textContent='';out.replaceChildren();stats.replaceChildren();details.hidden=true;
  if(!r||r.error){status.textContent=r?.error?L.fail:L.wait;continue;}status.textContent='';
  if(key==='p'){
   const list=r.proms.filter(x=>mhValue(x?.name)).slice().sort((a,b)=>Number(!!mhReason(a))-Number(!!mhReason(b))||a.name.localeCompare(b.name,LANG));const recorded=list.filter(x=>mhReason(x)).length;
   date.textContent=r.from&&r.to?r.from+' / '+r.to:'';stats.innerHTML=mhStat(L.total,N(list.length))+mhStat(L.missing,N(list.length-recorded),'mhf-alert')+mhStat(L.recorded,N(recorded),'mhf-positive');
   if(!list.length){status.textContent=L.pEmpty;continue;}
   out.innerHTML=list.map(x=>{const reason=mhReason(x),by=mhValue(x?.reason?.by);return '<article><b><bdi>'+esc(x.name)+'</bdi></b>'+(mhValue(x.sup)?'<p>'+esc(x.sup)+'</p>':'')+'<p class="'+(reason?'mhf-why':'mhf-none')+'">'+esc(reason?L.reason+reason:L.none)+'</p>'+(reason&&by?'<p>'+esc(L.by+by)+'</p>':'')+'</article>';}).join('');
  }else{
   const list=r.sups.filter(x=>mhValue(x?.name)).slice().sort((a,b)=>Number(awSeen(a))-Number(awSeen(b))||a.name.localeCompare(b.name,LANG));const known=list.filter(x=>awWork(x)!==null);const work=known.filter(x=>awWork(x).some(x=>x>0)).length;
   date.textContent=r.date||'';stats.innerHTML=mhStat(L.sups,N(list.length))+mhStat(L.entered,N(list.filter(awSeen).length))+mhStat(L.work,known.length?N(work)+L.of+N(known.length):'—','mhf-positive');
   if(!list.length){status.textContent=L.sEmpty;continue;}if(known.length<list.length)status.textContent=L.partial;
   out.innerHTML=list.map(x=>{const w=awWork(x),t=awTeam(x);return '<article><b><bdi>'+esc(x.name)+'</bdi></b><p>'+esc(awSeen(x)?L.logged:L.noLogin)+(t?' · '+esc(L.team+': ')+'<bdi>'+esc(N(t.done)+L.of+N(t.total))+'</bdi>':'')+'</p><p class="mhf-why">'+esc(w?L.reasons+': '+N(w[1])+' · '+L.items+': '+N(w[0])+' · '+L.closed+': '+N(w[2]):L.workUnavailable)+'</p></article>';}).join('');
  }
  details.hidden=false;
 }
 mdDraw();
  window.YAC?.home();
}
function mhUpdate(allowed){
 if(!allowed){if(!mhf.hidden)mhReset(); return;}
 mhf.hidden=false;mhf.inert=false;
 if(mhPaintLang!==LANG)mhDraw();
 if(!mhBusy&&(!mhFetched||Date.now()-mhFetched>60000))mhLoad();
}
async function mhLoad(){
 if(!mhAllowed()||mhBusy)return;
 const token=SUP.code,ticket=++mhTicket;mhKey=token;mhBusy=true;mhData={p:null,s:null};mhDraw();
 const valid=()=>mhAllowed()&&SUP.code===token&&mhKey===token&&mhTicket===ticket;
 const read=async(key,get,field)=>{try{const r=await get();if(!Array.isArray(r?.[field]))throw Error('report unavailable');if(valid()){mhData[key]=r;mhDraw();}}catch(_){if(valid()){mhData[key]={error:true};mhDraw();}}};
 await Promise.all([mdLoad(token),read('p',()=>run('followUp',PIN,token,'7'),'proms'),read('s',()=>run('adminWatch',token).catch(()=>{if(!valid())return null;return run('supActivity',PIN,token)}),'sups')]);
 if(valid()){mhBusy=false;mhFetched=Date.now();mhDraw();}
}
window.YAC=(()=>{
 const t=(ar,en)=>LANG==='en'?en:ar, el=id=>document.getElementById(id), can=()=>!!(SUP&&SUP.region==='all'&&!VA()), live=(tab,token)=>can()&&curTab===tab&&SUP.code===token;
 const nf=n=>new Intl.NumberFormat(LANG==='en'?'en':'ar-SA-u-nu-latn').format(n);
 const day=(date=new Date())=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Riyadh',year:'numeric',month:'2-digit',day:'2-digit'}).format(date);
 const shift=(ymd,n)=>{const d=new Date(ymd+'T12:00:00+03:00');d.setUTCDate(d.getUTCDate()+n);return day(d)};
 const stamp=(s,opt={})=>s?new Intl.DateTimeFormat(LANG==='en'?'en-GB':'ar-SA-u-nu-latn',{timeZone:'Asia/Riyadh',calendar:'gregory',...opt}).format(new Date(s)):'';
 const date=(d)=>stamp(d+'T12:00:00+03:00',{day:'numeric',month:'short',year:'numeric'});
 const last=(v)=>v?stamp(v,{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}):t('لا دخول مسجّل','No sign-in on record');
 const rows=x=>Array.isArray(x?.rows)?x.rows:null;
 const label=(a,b)=>t(a,b), btn=(id,text,cl='')=>`<button type="button" class="yac-btn ${cl}" data-ac="${id}" title="${esc(text)}">${esc(text)}</button>`;
 const field=(n,id,options,value)=>`<label><span>${esc(n)}</span><select class="yac-control" data-ac="${id}">${options.map(([v,s])=>`<option value="${esc(v)}" ${String(v)===String(value)?'selected':''}>${esc(s)}</option>`).join('')}</select></label>`;
 const opts=(items,all)=>[['',all],...items.map(a=>Array.isArray(a)?a:[a,a])];
 const tile=(id,label,cap,n,active)=>`<button type="button" class="yac-tile" data-tile="${id}" aria-pressed="${id===active}" title="${esc(label)}"><b>${n===null?'—':nf(n)}</b><span class="yac-one">${esc(label)}</span><small class="yac-one">${esc(cap)}</small></button>`;
 const metric=(a,b)=>`<div class="yac-metric"><span>${esc(a)}</span><b><bdi>${esc(b)}</bdi></b></div>`;
 const arrow=(k,a)=>`<button class="yac-btn yac-trigger" type="button" data-ac="${k}"><span class="yac-one">${esc(a)}</span><span aria-hidden="true">${t('‹','›')}</span></button>`;
 const msg=s=>`<p class="yac-meta" role="status">${esc(s)}</p>`;
 const fail=()=>t('ما قدرنا نحمّل البيانات. جرّب تحديث.','Could not load data. Try refreshing.');
 const empty=()=>t('لا توجد نتائج لهذه الفلاتر.','No results for these filters.');
 const noEvidence=()=>t('غير متاح','Unavailable');
 const isRange=v=>v.a!==v.b;
 const period=v=>v.a===v.b?date(v.a):t(`${date(v.a)} إلى ${date(v.b)}`,`${date(v.a)} to ${date(v.b)}`);
 const periodInputs=v=>`<div class="yac-fields"><label>${t('من','From')}<input class="yac-control" data-ac="from" aria-label="${t('من','From')}" type="date" max="${day()}" value="${v.a}"></label><label>${t('إلى','To')}<input class="yac-control" data-ac="to" aria-label="${t('إلى','To')}" type="date" max="${day()}" value="${v.b}"></label></div><div class="yac-actions">${btn('today',t('اليوم','Today'),v.a===day()&&v.b===day()?'yac-pick':'')}${btn('reload',t('تحديث','Refresh'))}</div>`;
 const request=(mode,v,whoId=null,employee=null,page=0)=>window.BR.call('accountsActivity',[v.token,mode,v.a,v.b,whoId,employee,page]);
 const tabs={act:{},supact:{}}, ls={prom:{kind:'all',emp:''},sups:{kind:'all',city:'',q:''}};
 let token='',homeDay='';
 const rootOf=k=>el(k==='act'?'yxAcProm':'yxAcSup');
 const exactRes=(x,v)=>rows(x)!==null&&x.from===v.a&&x.to===v.b;
 function scope(v,a,b){const end=day();a=/^\d{4}-\d\d-\d\d$/.test(a)?a:end;b=/^\d{4}-\d\d-\d\d$/.test(b)?b:end;b=b>end?end:b;a=a>b?b:a;const oldest=shift(b,-92);v.a=a<oldest?oldest:a;v.b=b;}
 function reset(){token='';for(const k of Object.keys(tabs)){const old=tabs[k];old.seq=(old.seq||0)+1;old.detail=null;old.data=null;old.token='';rootOf(k)?.replaceChildren();el('v-'+k)?.classList.remove('yac-on');const det=el('yxAcLegacyStats');if(det){det.hidden=true;const card=el('actCard');if(card.parentNode===det){card.classList.remove('yac-existing');el('v-act').appendChild(card);}}old.legacy='';}for(const k of Object.keys(ls)){ls[k].kind='all';ls[k].emp=ls[k].city=ls[k].q='';el('v-'+k)?.classList.remove('yac-list-on');const z=el('yxAcList-'+k);if(z)z.hidden=true;}homeDay='';}
 function pri(k,force=false,explicitDay=''){if(!can()){reset();return;}if(token!==SUP.code){reset();token=SUP.code;}
  const v=tabs[k], d=day();if(!v.a||v.token!==token||explicitDay){scope(v,explicitDay||(k==='act'?d:shift(d,-6)),explicitDay||d);v.tile='all';v.sup='';v.emp='';v.detail=null;v.token=token;force=true;}
  el('v-'+k).classList.add('yac-on');if(k==='act')showPromReports(v);
  if(force||!v.data){load(k,v);return;}paint(k,v);
 }
 async function load(k,v){const q=(v.seq||0)+1;v.seq=q;v.data=null;v.error=false;v.detail=null;v.asof=null;paint(k,v);const when={token:v.token,a:v.a,b:v.b};
  try{const x=await request(k==='act'?'prom':'sup',when);if(!live(k,v.token)||v.seq!==q)return;if(!exactRes(x,when))throw Error('invalid activity');v.data=x.rows;v.asof=new Date();paint(k,v);}catch(_){if(live(k,v.token)&&v.seq===q){v.error=true;paint(k,v);}}}
 function showPromReports(v){const x=el('yxAcLegacyStats');if(!x)return;x.hidden=false;const s=x.querySelector('summary');s.textContent=t('المزيد من الإحصائيات والتقارير','More statistics and reports');if(el('actCard').parentNode!==x)x.appendChild(el('actCard'));el('actCard').classList.add('yac-existing');x.ontoggle=()=>{if(!x.open||!live('act',v.token))return;syncLegacy(v);};if(x.open)syncLegacy(v);}
 function syncLegacy(v){const key=v.a+'/'+v.b;if(v.legacy===key)return;v.legacy=key;const f=el('actFrom'),b=el('actTo');f.value=v.a;b.value=v.b;b.dispatchEvent(new Event('change'));}
 function getLegacySups(){return Array.isArray(SA?.sups)?SA.sups:[];}
 function verifiedToday(v,x){const w=awData?.date===day()&&v.a<=day()&&v.b>=day()&&awData.sups?.find(z=>z.name===x.name);return w?awWork(w):null;}
 function openHome(){if(!can())return;const d=homeDay||day();selectedSups='supact';HUBSUB.adminAccounts='adminSups';tabs.supact.pending=d;showTab('adminAccounts');window.scrollTo(0,0);}
 function home(){const root=el('yxAcHome');if(!root)return;root.hidden=!can();if(root.hidden)return;const x=mhData.s,d=x?.date;homeDay=d||day();const a=Array.isArray(x?.sups)?x.sups:null;const w=a?.map(awWork).filter(Boolean)||[];const seen=a?.filter(awSeen).length;const documented=w.filter(z=>z.some(n=>n>0)).length;
  root.innerHTML=`<section class="yac-panel"><div class="yac-head"><h2>${t('متابعة المشرفين','Supervisor follow-up')}</h2></div><p class="yac-meta">${esc(date(homeDay))} · ${t('توقيت الرياض','Riyadh time')}</p>${a?metric(t('دخول مسجّل اليوم','Signed in today'),t(`${nf(seen)} من ${nf(a.length)}`,`${nf(seen)} of ${nf(a.length)}`))+metric(t('متابعة موثّقة اليوم','Documented work today'),w.length?t(`${nf(documented)} من ${nf(w.length)} بسجل موثق`,`${nf(documented)} of ${nf(w.length)} with evidence`):noEvidence()):msg(x?.error?fail():t('جارِ تحميل الملخص…','Loading summary…'))}${arrow('openhome',t('فتح نشاط المشرفين','Open supervisor activity'))}</section>`;root.querySelector('button').onclick=openHome;
 }
 function paint(k,v){if(!live(k,v.token))return;const r=rootOf(k);if(!r)return;if(v.detail){paintDetail(k,v);return;}
  const sup=k==='supact',source=v.data||[], teamOpt=opts([...new Set(source.map(x=>sup?x.name:x.sup).filter(Boolean))].sort((a,b)=>a.localeCompare(b,LANG)),t('كل المشرفين','All supervisors'));
  const members=source.filter(x=>!v.sup||x.sup===v.sup), people=opts(members.map(x=>[x.emp,x.name]),t('كل الموظفين','All employees'));
  const arr=sup?source.filter(x=>!v.sup||x.name===v.sup):members.filter(x=>!v.emp||String(x.emp)===v.emp);
  // The existing rolling snapshot knows which accounts require reasons only for its own exact seven days.
  const readDM=d=>String(d||'').replace(/^(\d{2})\/(\d{2})\/(\d{4})$/,'$3-$2-$1');
  const coverWindow=sup&&v.b===day()&&v.a===shift(v.b,-6)&&SA_SF?.from===v.a&&SA_SF?.to===v.b&&readDM(SA_FU?.from)===v.a&&readDM(SA_FU?.to)===v.b;
  const legacyR=x=>coverWindow?[...SA_FU.proms||[],...SA_FU.markets||[]].filter(y=>y.sup===x.name):null;
  const qRecorded=x=>x.reasons>0||(legacyR(x)||[]).some(y=>y.reason), qPending=x=>(legacyR(x)||[]).some(y=>!y.reason);
  let bands=sup?[['all',t('المشرفون','Supervisors'),t('ضمن العرض','In view'),()=>true],['pending',t('بانتظار سبب','Needs reason'),t('آخر 7 أيام','Last 7 days'),qPending],['reason',t('سجّل سببًا','Has reason'),t('في الفترة','In period'),qRecorded]]:isRange(v)?[['all',t('الفريق','Team'),t('مروّجون نشطون','Active staff'),()=>true],['record',t('سجّل بالفترة','With entries'),t('1 فأكثر','1+ entries'),x=>x.saved>0],['zero',t('بلا إدخال','No entries'),t('0 إدخال','0 entries'),x=>!x.saved]]:[['zero',t('بلا إدخال','No entries'),t('0 إدخال','0 entries'),x=>!x.saved],['low',t('قليل','Low'),t('من 1 إلى 19','1–19 entries'),x=>x.saved>0&&x.saved<20],['target',t('ممتاز','On target'),t('20 فأكثر','20+ entries'),x=>x.saved>=20]];
  const pick=bands.find(q=>q[0]===v.tile&&!(sup&&q[0]==='pending'&&!coverWindow));const filtered=pick?arr.filter(pick[3]):arr;v.visible=filtered;
  const isFri=!sup&&v.a===v.b&&new Date(v.a+'T12:00:00+03:00').getUTCDay()===5;
  const arNote=sup?(coverWindow?t('السبب المسجّل مو إغلاق. ممكن يظهر مشرف في بطاقتي الأسباب.','A reason is not closure. A supervisor can appear in both reason tiles.'):t('حالات انتظار السبب متاحة في نافذة آخر 7 أيام فقط.','Missing reasons are only available for the rolling 7-day window.')):isFri?t('لا يُتوقع إدخال يوم الجمعة.','Friday is a day off. Zero means no saved entries.'):t('العدد للإدخالات المحفوظة، مو تقييم للجودة.','Saved entries are volume, not a measure of quality.');
  const head=`<section class="yac-panel"><div class="yac-head"><h2>${sup?t('نشاط المشرفين','Supervisor activity'):t('نشاط المروّجين','Merchandiser activity')}</h2></div><p class="yac-meta">${t('توقيت الرياض','Riyadh time')}${v.asof?' · '+t('آخر تحديث','Updated')+' '+esc(stamp(v.asof,{hour:'2-digit',minute:'2-digit',hourCycle:'h23'})):''}</p>${periodInputs(v)}<div class="yac-fields ${sup?'yac-wide':''}">${field(t('المشرف','Supervisor'),'sup',teamOpt,v.sup)}${sup?'':field(t('الموظف','Employee'),'emp',people,v.emp)}</div><div class="yac-tiles">${isFri?`<div class="yxFridayActivity" role="status">${t('الجمعة · إجازة','Friday • Day off')}</div>`:bands.map(([id,lab,cap,f])=>tile(id,lab,cap,(!v.data||sup&&id==='pending'&&!coverWindow)?null:arr.filter(f).length,v.tile)).join('')}</div>${msg(arNote)}</section>`;
  const usage=x=>{const y=getLegacySups().find(z=>z.name===x.name);return y?.fx?.sc!=null?nf(y.fx.sc)+'%':noEvidence();};
  const board=!v.data?msg(v.error?fail():t('جارِ التحميل…','Loading…')):!filtered.length?msg(empty()):filtered.map((x,i)=>{const r=legacyR(x), sign=x.login&&day(new Date(x.login))===day()&&v.a===day()&&v.b===day()?t('دخول اليوم','Signed in today'):x.login?t('دخول مسجّل','Sign-in on record'):t('لا دخول مسجّل','No sign-in on record');const rn=r?t(`${nf(r.filter(y=>y.reason).length)} من ${nf(r.length)}`,`${nf(r.filter(y=>y.reason).length)} of ${nf(r.length)}`):nf(x.reasons);return `<article class="yac-panel yac-row" data-row="${i}"><div class="yac-line"><h3 class="yac-one" title="${esc(x.name)}">${esc(x.name)}</h3>${sup?'':`<span class="yac-pill yac-one" title="${esc(sign)}">${esc(sign)}</span>`}</div><p class="yac-meta yac-one">${esc([x.city,sup?'':x.sup].filter(Boolean).join(' · '))}</p>${sup?metric(r?t('أسباب مسجّلة من المطلوب','Reasons on record / required'):t('أسباب موثّقة في النظام','Documented reasons'),rn)+metric(t('مؤشر الاستخدام · آخر 7 أيام','Usage index · last 7 days'),usage(x)):metric(t('الإدخالات المحفوظة','Saved entries'),isFri&&!x.saved?t('إجازة','Day off'):nf(x.saved))+metric(t('آخر دخول مسجّل','Last sign-in on record'),last(x.login))}${arrow('drill',sup?t('عرض المتابعات والأسباب','View follow-ups and reasons'):t('عرض إدخالات الفترة','View entries for period'))}</article>`;}).join('');
  r.innerHTML=head+(v.data?msg(t(`المعروض: ${nf(filtered.length)} من ${nf(arr.length)}`,`Showing ${nf(filtered.length)} of ${nf(arr.length)}`)):'')+board+(sup?`<section class="yac-panel"><details><summary>${t('كيف يُحسب مؤشر الاستخدام؟','How is the usage index calculated?')}</summary>${msg(t('متوسط خمس إشارات: الدخول، فتح المتابعة، فتح النشاط، التقارير، ونسبة الأسباب المسجّلة. في الحساب الحالي الجمعة تُحسب مكتملة، وإذا ما فيه حالات يأخذ بند الأسباب كامل الدرجة. المؤشر لا يثبت الإغلاق.','Average of sign-in, opening follow-up, opening activity, reports and the share of cases with a reason. Fridays count as complete, and the reasons component gets full credit when no cases apply. The index does not verify closure.'))}</details>${btn('allpdf',t('تقرير كل المشرفين PDF','All supervisors PDF'))}${msg(t('نطاق التقرير الحالي ما يتغير بفلتر الشاشة.','This filter does not change the existing report scope.'))}</section>`:'');
  r.querySelectorAll('[data-tile]').forEach(b=>{b.disabled=!v.data||b.dataset.tile==='pending'&&!coverWindow;b.onclick=()=>{v.tile=v.tile===b.dataset.tile?'all':b.dataset.tile;paint(k,v);};});
  r.querySelectorAll('[data-row]').forEach(b=>b.onclick=()=>select(k,v,v.visible[Number(b.dataset.row)]));
  r.querySelectorAll('[data-ac]').forEach(b=>{const id=b.dataset.ac;if(id==='today'||id==='reload')b.onclick=()=>{if(id==='today'){scope(v,day(),day());v.tile='all';}if(k==='act')showPromReports(v);load(k,v);if(sup)loadSupAct(true);};else if(id==='from'||id==='to')b.onchange=()=>{scope(v,id==='from'?b.value:v.a,id==='to'?b.value:v.b);v.tile='all';if(k==='act')showPromReports(v);load(k,v);};else if(id==='sup'||id==='emp')b.onchange=()=>{v[id]=b.value;if(id==='sup')v.emp='';paint(k,v);};else if(id==='allpdf'){b.disabled=!saAdm()||!SA;b.onclick=()=>el('saAllPdf').click();}});
 }
 function select(k,v,x){if(!x||v.detail)return;v.detail={x,page:0,emp:'',members:[],data:[],pending:true,error:false};v.y=window.scrollY;window.scrollTo(0,0);if(k==='act')el('yxAcLegacyStats').hidden=true;loadDetail(k,v);}
 async function loadDetail(k,v){const d=v.detail;if(!d)return;const req=(d.seq||0)+1;d.seq=req;d.pending=true;d.error=false;paintDetail(k,v);const isSup=k==='supact',when={token:v.token,a:v.a,b:v.b};const match=()=>live(k,v.token)&&v.detail===d&&d.seq===req;
  try{const [x,p,w]=await Promise.all([request(isSup?'follow':'entries',when,isSup?d.x.id:d.x.emp,d.emp||null,d.page),isSup&&d.page===0&&!d.emp?request('prom',when).catch(()=>null):null,isSup&&d.page===0&&v.a<=day()&&v.b>=day()?run('adminWatch',v.token).catch(()=>null):null]);if(!match())return;if(!exactRes(x,when))throw Error('invalid activity detail');if(p&&exactRes(p,when))d.members=p.rows.filter(y=>y.sup===d.x.name);if(w?.date===day()&&Array.isArray(w.sups))d.watch=w;d.more=x.rows.length>40;d.data.push(...x.rows.slice(0,40));}
  catch(_){if(match())d.error=true;}finally{if(match()){d.pending=false;paintDetail(k,v);}}}
 function paintDetail(k,v){const d=v.detail,r=rootOf(k);if(!d)return;const x=d.x,sup=k==='supact',w=d.watch?.sups?.find(y=>y.name===x.name),verified=w?awWork(w):null,old=getLegacySups().find(y=>y.name===x.name);
  const header=`${btn('back',t('رجوع للنشاط','Back to activity'))}<section class="yac-panel" style="margin-top:8px"><div class="yac-head"><h2>${sup?t('تفاصيل المتابعة','Follow-up details'):t('إدخالات المروّج','Merchandiser entries')}</h2></div><div class="yac-meta">${esc(x.name)} · ${esc(period(v))} · ${t('توقيت الرياض','Riyadh time')}</div>${sup?metric(t('أسباب موثّقة في الفترة','Documented reasons in period'),nf(x.reasons))+metric(t('إغلاقات مسجلة بدليل في الفترة','Audited closures in period'),nf(x.closed))+(verified?metric(t('متابعات أصناف موثّقة اليوم','Verified item follow-ups today'),nf(verified[0])):''):metric(t('الإدخالات المحفوظة','Saved entries'),nf(x.saved))}</section>`;
  const entries=d.data.map(y=>`<div class="yac-record"><b>${esc(sup?(y.employee||t('متابعة سوق','Market follow-up')):(LANG==='en'?y.product:y.product_ar)||y.sku||'—')}</b><div class="yac-meta">${esc([y.market,last(y.at)].filter(Boolean).join(' · '))}</div>${sup?msg(y.action==='close'?t('أُغلقت بدليل مسجّل','Closed with an audit record'):y.reason?t('سبب مسجّل: ','Reason recorded: ')+y.reason:t('سُجّل سبب','Reason recorded')):msg(y.expiry?t('انتهاء: ','Expires: ')+date(y.expiry):t('لا صلاحية مسجّلة','No expiry on record'))}</div>`).join('');
  const legacy=sup&&v.a===shift(day(),-6)&&v.b===day()&&SA_SF?.from===v.a&&SA_SF?.to===v.b&&SA_FU?([...SA_FU.proms||[],...SA_FU.markets||[]].filter(y=>y.sup===x.name&&(!d.emp||String(y.emp)===d.emp))):[];
  const pending=legacy.length?`<section class="yac-panel"><h3>${t('متابعة آخر 7 أيام','Rolling 7-day follow-up')}</h3>${legacy.map(y=>`<div class="yac-record"><b>${esc(y.name||y.market||'—')}</b>${msg(y.reason?.reason?t('سبب مسجّل: ','Reason recorded: ')+y.reason.reason:t('بانتظار سبب','Missing a reason'))}</div>`).join('')}</section>`:'';
  r.innerHTML=header+`<section class="yac-panel">${sup?`<div class="yac-fields yac-wide">${field(t('الموظف في فريقه','Employee on team'),'demp',opts(d.members.map(y=>[y.emp,y.name]),t('كل موظفي الفريق','Whole team')),d.emp)}</div>${msg(t('سجل النظام للفترة. تسجيل سبب مو إغلاق.','In-app audit for the period. A recorded reason is not closure.'))}`:''}${entries}${d.pending?msg(t('جارِ التحميل…','Loading…')):d.error?msg(fail())+btn('again',t('حاول مرة ثانية','Try again')):!entries?msg(sup?t('ما فيه أحداث موثقة في هذا السجل للفترة.','No audited events in this record for the period.'):t('لا توجد إدخالات محفوظة لهذه الفترة.','No saved entries for this period.')):''}${d.more&&!d.pending&&!d.error?btn('next',t('عرض المزيد','Show more')):''}</section>`+pending+(sup?`<section class="yac-panel"><div class="yac-actions">${btn('pdf',t('تقرير المشرف PDF','Supervisor PDF'))}${btn('draft',t('مسودة واتساب له','WhatsApp draft'))}</div><div class="yac-actions yac-wide">${btn('followreport',t('إعداد تقرير متابعة اليوم','Prepare today’s follow-up report'))}</div>${msg(t('التقارير الحالية تحتفظ بنطاقها وصلاحياتها.','Existing reports keep their scope and permissions.'))}</section>`:'');
  r.querySelectorAll('[data-ac]').forEach(b=>{const id=b.dataset.ac;if(id==='demp')b.onchange=()=>{d.emp=b.value;d.page=0;d.data=[];loadDetail(k,v);};else if(id==='back')b.onclick=()=>{v.detail=null;if(k==='act')showPromReports(v);paint(k,v);window.scrollTo(0,v.y||0);};else if(id==='next'||id==='again')b.onclick=()=>{if(id==='next')d.page++;loadDetail(k,v);};else if(id==='pdf'||id==='draft'){b.disabled=!old;b.onclick=async()=>{if(!old||!live(k,v.token))return;if(id==='draft'){await saWhatsAppDraft(old);return;}b.disabled=true;try{const f=await supPdfDoc(old);if(live(k,v.token)&&v.detail===d)f.save(supPdfName(old));}catch(_){toast(fail());}finally{b.disabled=false;}};}else if(id==='followreport'){b.disabled=!w;b.onclick=()=>{if(w&&live(k,v.token))awReport(w,d.watch,()=>live(k,v.token)&&v.detail===d);};}});
 }
 function list(k){const zone=el('v-'+k),body=el(k==='prom'?'prList':'suList'),anchor=el('yxAcList-'+k);if(!body||!anchor)return;zone.classList.toggle('yac-list-on',can());anchor.hidden=!can();if(!can())return;const prom=k==='prom',s=ls[k], data=prom?PRV:SU, cards=[...body.children];if(!Array.isArray(data))return;
  const pick=prom?(x,id)=>id==='all'||(id==='one')===(x.status!=='موقوف'):(x,id)=>id==='all'||(id==='one')===!pDefault(x);
  const g=data.filter(x=>prom?(!s.emp||String(x.emp)===s.emp):(!s.city||curCity(x)===s.city)&&(!s.q||norm(x.name).includes(norm(s.q))));
  const lab=prom?[t('نشط','Active'),t('موقوف','Suspended')]:[t('مخصصة','Custom'),t('أساسية','Default')];
  const before=anchor.querySelector('[data-ac=search]')===document.activeElement;
  if(!before){anchor.innerHTML=`<div class="yac-panel yac-list-filter"><div class="yac-head"><h2>${prom?t('قائمة المروّجين','Merchandiser list'):t('قائمة المشرفين','Supervisor list')}</h2></div><p class="yac-meta">${prom?t('الحسابات والتكليفات الحالية','Current accounts and assignments'):t('الحسابات والصلاحيات الحالية','Current accounts and permissions')}</p><div class="yac-fields">${prom?field(t('المشرف','Supervisor'),'lsup',opts([...new Set(PR.map(x=>x.sup).filter(Boolean))].sort(),t('كل المشرفين','All supervisors')),el('prFSup').value)+field(t('الموظف','Employee'),'lemp',opts(PR.filter(x=>!el('prFSup').value||x.sup===el('prFSup').value).map(x=>[x.emp,x.name]),t('كل الموظفين','All employees')),s.emp):field(t('المدينة','City'),'lcity',opts([...new Set(SU.map(curCity).filter(Boolean))].sort(),t('كل المدن','All cities')),s.city)+`<label>${t('اسم المشرف','Supervisor name')}<input type="search" class="yac-control" data-ac="search" value="${esc(s.q)}"></label>`}</div><div class="yac-tiles"></div><p class="yac-meta" data-count></p></div>`;}
  const ids=['all','one','two'], names=[t('الحسابات','Accounts'),...lab];anchor.querySelector('.yac-tiles').innerHTML=ids.map((id,i)=>tile(id,names[i],i?t('الحالي','Current'):t('ضمن الفلاتر','In view'),g.filter(x=>pick(x,id)).length,s.kind)).join('');
  const shown=g.filter(x=>pick(x,s.kind));anchor.querySelector('[data-count]').textContent=t(`المعروض: ${nf(shown.length)} من ${nf(g.length)}`,`Showing ${nf(shown.length)} of ${nf(g.length)}`);
  cards.forEach((c,i)=>{if(data[i])c.hidden=!shown.includes(data[i]);});const old=body.querySelector('.yac-nohits');if(old)old.remove();if(!shown.length&&data.length){const p=document.createElement('p');p.className='yac-nohits empty';p.textContent=empty();body.append(p);}
  anchor.querySelectorAll('[data-tile]').forEach(b=>b.onclick=()=>{s.kind=b.dataset.tile;list(k);});anchor.querySelectorAll('[data-ac]').forEach(b=>{const id=b.dataset.ac;if(id==='search')b.oninput=()=>{s.q=b.value;list(k);};else b.onchange=()=>{if(id==='lcity')s.city=b.value;if(id==='lemp')s.emp=b.value;if(id==='lsup'){s.emp='';el('prFSup').value=b.value;renderProm();}else list(k);};});
 }
 function shown(k){if(!can()){reset();return;}if(k==='act'||k==='supact'){const v=tabs[k], d=v.pending;delete v.pending;pri(k,!!d,d);}if(k==='sup')home();}
 function supLoaded(){if(can()&&curTab==='supact'&&tabs.supact.token===SUP.code)paint('supact',tabs.supact);}
 return {shown,home,list,supLoaded,openHome,reset,lang(){if(!can())return;if(curTab==='act'||curTab==='supact'){const v=tabs[curTab];if(v.token===SUP.code)paint(curTab,v);if(curTab==='act'&&!v.detail)showPromReports(v);}if(curTab==='prom'||curTab==='sups')list(curTab);if(curTab==='sup')home();}};
})();

$('mhfReload').addEventListener('click',()=>{if(!mhAllowed()||mhBusy||p1State==='loading')return;void mhLoad();void loadSupDash();});

let p1Ready=false,p1Rows=null,p1Counts=null,p1Date='',p1State='loading';
const p1Root=$('p1Home'),p1Section=$('v-sup');
const UI_HOME_SECTIONS=[...document.querySelectorAll('[data-ui-home]')];
for(const panel of UI_HOME_SECTIONS){const key='yx.ui.home.v1.'+panel.dataset.uiHome;try{panel.open=localStorage.getItem(key)==='open';}catch(_){}panel.addEventListener('toggle',()=>{try{localStorage.setItem(key,panel.open?'open':'closed');}catch(_){}});}
function yxHomeLabels(){for(const panel of UI_HOME_SECTIONS){const summary=panel.firstElementChild;const b=summary.querySelector('#yxAuditAdminTitle')||summary;b.textContent=LANG==='en'?b.dataset.uiEn:b.dataset.uiAr;}}

function p1Reset(){mhReset();p1Ready=false;p1Rows=null;p1Counts=null;p1Date='';p1State='loading';}
function p1Paint(){
 const allowed=curTab==='sup'&&ownAdminTab();
 p1Section.classList.toggle('p1-on',allowed);document.documentElement.classList.toggle('yxg-admin-home',allowed);p1Root.hidden=!allowed;p1Root.inert=!allowed;mhUpdate(allowed);
 p1Root.classList.toggle('p1-glass-dark',allowed&&document.documentElement.classList.contains('dark'));
 yxHomeLabels();
 if(!allowed){
  if(p1Root.querySelector('#p1Total').textContent){p1Draw(p1Root,{counts:Object.fromEntries(p1Keys.map(k=>[k,0])),ready:false,friday:false,state:'loading',lang:LANG});}
  return;
 }
 const date=todayStr();
 if(!p1Counts||p1Rows!==SD||p1Date!==date){
  p1Counts=Object.fromEntries(p1Keys.map(k=>[k,0]));p1Rows=SD;p1Date=date;
  if(p1Ready)for(const e of SD){const k=expiryBand(expiryDisplayDays(e.expiry));if(k!=='missing')p1Counts[k]++;}
 }
 p1Draw(p1Root,{counts:p1Counts,ready:p1Ready,selected:sdBucket,friday:p1Friday(new Date()),state:p1State,lang:LANG});
}
function p1FocusList(field){const el=$(field);el.focus({preventScroll:true});el.scrollIntoView({block:'center',behavior:'instant'});}
p1Root.addEventListener('click',ev=>{
 if(!ownAdminTab()||curTab!=='sup')return;
 const b=ev.target.closest('button');if(!b)return;
 if(b.dataset.p1Go){$(b.dataset.p1Go).click();return;}
 if(b.dataset.p1Bucket&&p1Ready){const k=b.dataset.p1Bucket;sdBucket=sdBucket===k?'':k;mhSetEntries(true);renderSupDash();p1FocusList('sdCount');return;}
 if(b.id==='p1List'){const open=!p1Section.classList.contains('mh-entries-open');mhSetEntries(open);if(open)p1FocusList('sdText');}
});
const p1Prefs=new MutationObserver(()=>{const en=document.documentElement.lang,dark=document.documentElement.classList.contains('dark');if(p1Root.dataset.p1Lang!==en||p1Root.classList.contains('p1-glass-dark')!==(!p1Root.hidden&&dark)){p1Root.dataset.p1Lang=en;p1Paint();}});p1Prefs.observe(document.documentElement,{attributes:true,attributeFilter:['lang','class']});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)p1Paint()});
// Friday follows Riyadh time; refresh when a tab remains open across midnight.
setInterval(()=>{if(!document.hidden&&!p1Root.hidden&&(p1Date!==todayStr()||p1Friday(new Date())===p1Root.querySelector('#p1Friday').hidden))p1Paint();},60000);

const CATAR_G={'Nutrition':'تغذية','Coffee':'قهوة','Pet Care':'العناية بالحيوانات الأليفة','Food':'أغذية','Confectionery':'حلويات وشوكولاتة','CPW':'حبوب الإفطار','Dairy':'ألبان','Pharma':'صيدلية','NHS':'تغذية علاجية'}; const catLblG=c=>LANG==='ar'?(CATAR_G[c]||c):c;
const chOfM=m=>{ const x=MARKETS.find(y=>y.m===m); return x? String(x.ch||'').trim() : ''; };
const fuKey=e=>String(e.id||[e.sku,e.market,e.expiry,e.batch].join('|'));
const sdCityText=s=>String(s??'').trim().replace(/\s+/g,' ');
function sdCityIndex(){
  const out=new Map();
  for(const m of MARKETS){
    const key=sdCityText(m.m), city=sdCityText(m.c);if(!key||!city)continue;
    if(!out.has(key))out.set(key,[]);out.get(key).push([sdCityText(m.s),city]);
  }
  return out;
}
let sdCitiesByMarket=new Map();
function sdCityOf(e){
  const direct=sdCityText(e.city);if(direct)return direct;
  const all=sdCitiesByMarket.get(sdCityText(e.market))||[];
  const supervisor=sdCityText(e.supervisor),mine=supervisor?all.filter(([who])=>who===supervisor):[];
  const cities=new Set((mine.length?mine:all).map(([,city])=>city));
  return cities.size===1?cities.values().next().value:'';
}
function sdCityScope(e){ const v=VA();return !v||(v.k==='s'?e.supervisor===v.n:v.k==='p'&&e.promoter===v.n); }
function sdCityOpts(){ const sel=$('sdCity'),cur=sel.value,cs=[...new Set(SD.filter(sdCityScope).map(sdCityOf).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'ar'));
  sel.replaceChildren(new Option('كل المدن',''),...cs.map(c=>{const o=new Option(c,c);o.setAttribute('translate','no');return o;}));sel.value=cs.includes(cur)?cur:''; }

const sdOpt=(sel,vals,label)=>{ const cur=$(sel).value; $(sel).innerHTML=`<option value="">${label}</option>`+[...new Set(vals)].filter(Boolean).sort((a,b)=>String(a).localeCompare(String(b),'ar')).map(v=>`<option>${esc(v)}</option>`).join(''); $(sel).value=cur; };
async function loadSupDash(){
  if(!SUP) return;
  $('sdCount').textContent='جارِ التحميل…';
  p1State='loading'; p1Paint();
  const token=SUP.code;
  try{
    const rows=await run('getSupEntries', PIN, token) || [];
    if(SUP?.code!==token)return;
    SD=rows;p1Ready=true;p1State='ready';sdCitiesByMarket=sdCityIndex();sdCityOpts();
    $('sdPdf').classList.toggle('hidden', !PERMS.pdf); $('sdPdfDays').classList.toggle('hidden', !PERMS.pdf);
    sdOpt('sdSup', SD.map(e=>e.supervisor),'كل المشرفين');
    sdOpt('sdCust', SD.map(e=>custOf(e.market)),'كل العملاء'); $('sdCust').classList.toggle('hidden', !SD.some(e=>custOf(e.market)));
    sdMkOpts();
    sdOpt('sdCat', SD.map(e=>e.cat),'كل الفئات'); { const cv=$('sdCat').value; [...$('sdCat').options].forEach(o=>{ if(o.value){ const v=o.value; o.value=v; o.textContent=catLblG(v); } }); $('sdCat').value=cv; }
    sdOpt('sdCh', SD.map(e=>chOfM(e.market)),'كل القنوات'); $('sdCh').classList.toggle('hidden', !SD.some(e=>chOfM(e.market)));
    fdLoad().then(ok=>{ if(ok) renderSupDash(); });
    sdOpt('sdProm', SD.map(e=>e.promoter),'كل المروجين');
    renderSupDash();
  }catch(e){ if(SUP?.code!==token)return; p1State='error';p1Paint(); const msg=String(e&&e.message||e).replace(/^Error:\s*/,''); $('sdCount').textContent='تعذّر التحميل: '+msg.slice(0,80); if(/رمز المشرف غير صحيح|انتهت جلسة/.test(msg) && window.SUPMODE) supLogout(); }
}
const custOf=m=>{ const x=MARKETS.find(y=>y.m===m); return x? String(x.cu||'').trim() : ''; };
function sdMkOpts(){ const cu=$('sdCust').value, ch=$('sdCh').value,ci=$('sdCity').value; sdOpt('sdMarket', SD.filter(e=>sdCityScope(e)&&(!cu||custOf(e.market)===cu)&&(!ch||chOfM(e.market)===ch)&&(!ci||sdCityOf(e)===ci)).map(e=>e.market), cu? 'كل أسواق '+cu : 'كل الأسواق'); if($('sdMarket').selectedIndex<0)$('sdMarket').selectedIndex=0; }
function sdBase(){
  const ci=$('sdCity').value, ch=$('sdCh').value, fu=$('sdFu').value, cu=$('sdCust').value, s=$('sdSup').value, m=$('sdMarket').value, c=$('sdCat').value, p=$('sdProm').value, t=norm($('sdText').value);
  const per=$('sdPeriod').value; let from='', to='';
  if(per==='custom'){ from=$('sdFrom').value; to=$('sdTo').value; }
  else if(per){ const d=new Date(); d.setDate(d.getDate()-Number(per)); from=d.toISOString().slice(0,10); }
  const within=$('sdWithin').value;
  let r=SD.filter(e=>sdCityScope(e)&&(!ci||sdCityOf(e)===ci)&&(!ch||chOfM(e.market)===ch)&&(!fu||(fu==='yes')===!!fuTracked(e,fuKey(e)).length)&&(!cu||custOf(e.market)===cu)&&(!s||e.supervisor===s)&&(!m||e.market===m)&&(!c||e.cat===c)&&(!p||e.promoter===p)
    &&(!from||String(e.createdAt).slice(0,10)>=from)&&(!to||String(e.createdAt).slice(0,10)<=to)
    &&(!within||((d)=>Number.isFinite(d)&&(within==='0'?d<0:d<=Number(within)))(expiryDisplayDays(e.expiry)))
    &&(!t||norm([e.desc,e.sku,e.promoter,e.market,e.batch,e.pieceBc,e.city].join(' ')).includes(t)));
  const so=$('sdSort').value;
  r.sort(so==='new'? (a,b)=>String(b.createdAt).localeCompare(String(a.createdAt))
        : so==='market'? (a,b)=>String(a.market).localeCompare(String(b.market),'ar')||String(a.expiry).localeCompare(String(b.expiry))
        : (a,b)=>String(a.expiry).localeCompare(String(b.expiry)));
  return r;
}
/* VIEW-AS (admin only, read-only). Uses data the admin already loads; no login, no token, no writes. Selector lives in the header next to the theme button. */
(function(){
  if(window.__VA) return; window.__VA=1;
  var st=document.createElement('style');
  st.textContent='#vaWrap{position:relative;display:none}#vaWrap.on{display:inline-flex}#vaWrap .thb{font-size:17px;line-height:1}#vaWrap.act .thb{background:#e0a43a;border-color:#e0a43a;color:#fff}#vaSel{position:absolute;inset:0;width:100%;height:100%;opacity:0;font-size:16px;cursor:pointer}#vaBar{display:flex;gap:8px;align-items:center;justify-content:space-between;background:#fff4e0;border:1px solid #e0a43a;color:#7a4b00;border-radius:12px;padding:10px 12px;font-weight:700;margin-bottom:10px}#vaBar button{border:1px solid #e0a43a;background:#fff;color:#7a4b00;border-radius:10px;padding:6px 12px;font:inherit;font-weight:700;cursor:pointer}.va-ro .fdn,.va-ro .del,.va-ro .edt{display:none!important}@media(max-width:480px){html.va-on .thb{padding:3px 4px!important;font-size:12px}html.va-on #vaWrap .thb{font-size:15px!important}html.va-on .yname{font-size:17px!important}html.va-on .ysub{display:none}}';
  document.head.appendChild(st);
  var tb=document.getElementById('themeBtn');
  var wrap=document.createElement('span'); wrap.id='vaWrap';
  wrap.innerHTML='<button type="button" class="thb" tabindex="-1" aria-hidden="true" title="عرض كحساب">&#128065;</button><select id="vaSel" aria-label="عرض كحساب"></select>';
  tb.parentNode.insertBefore(wrap,tb.nextSibling);
  var bar=document.createElement('div'); bar.id='vaBar'; bar.className='hidden';
  bar.innerHTML='<div class="vaCopy" translate="no"><span id="vaMode"></span><strong id="vaTxt"></strong><span id="vaExplain"></span></div><button type="button" id="vaBack" translate="no">رجوع لحسابي</button>';
  var tiles=document.getElementById('sdTiles'); var sn0=document.getElementById('subNav'); sn0.parentNode.insertBefore(bar,sn0);
  var sel=document.getElementById('vaSel'), cur=(function(){try{return sessionStorage.getItem('ycx.vas')||null}catch(e){return null}})(); window.__VAS=cur;
  function isAdmin(){ return typeof SUP!=='undefined' && SUP && SUP.region==='all'; }
  function fill(){
    if(!isAdmin()){ wrap.classList.remove('on'); return; }
    var sups=[...new Set(SD.map(function(e){return e.supervisor}).filter(Boolean))].sort(function(a,b){return a.localeCompare(b,'ar')});
    var prs=[...new Set(SD.map(function(e){return e.promoter}).filter(Boolean))].sort(function(a,b){return a.localeCompare(b,'ar')});
    sel.innerHTML='<option value="">عرض كحساب: حسابي (المسؤول)</option><optgroup label="المشرفون">'+sups.map(function(n){return '<option value="s:'+esc(n)+'">'+esc(n)+'</option>'}).join('')+'</optgroup><optgroup label="المروجون">'+prs.map(function(n){return '<option value="p:'+esc(n)+'">'+esc(n)+'</option>'}).join('')+'</optgroup>';
    sel.value=cur||''; wrap.classList.add('on'); document.documentElement.classList.add('va-on');
  }

  var TABIDS=['tabEntry','tabSup','tabFollow','tabProm2','tabAcc','tabSpec','tabAdd','tabProm','tabAct','tabMsgs','tabSups','tabMsl','tabAdmin'], VASNAP=null, SUPLBL=null, ENTLBL=null, PWAS=false;
  const isEn=()=>document.documentElement.lang==='en';
  const say=(ar,en)=>isEn()?en:ar;
  function clearVaNav(){for(const id of ['subNav','logNav']){const e=$(id);e.classList.add('hidden');e.replaceChildren();}}
  function labelVa(v){
    const n=yxmNode('bdi',v.slice(2));
    const mode=v[0]==='s'?say('مشرف','Supervisor'):say('مروّج','Merchandiser');
    $('vaTxt').replaceChildren(document.createTextNode(mode+': '),n);
    $('vaMode').textContent=say('عرض فقط','Read-only');
    $('vaExplain').textContent=say('الأرقام والقوائم لهذا الحساب. الرسائل والطلب الخاص تبقى لحسابك.', 'Counts and lists are for this account. Messages and special requests stay with your account.');
    $('vaBack').textContent=say('رجوع لحسابي','Back to my account');
  }
  const ve=document.getElementById('v-entry');
  const outer=yxmNode('section',null,'card');outer.id='vaVisitPreview';outer.hidden=true;outer.setAttribute('translate','no');ve.before(outer);
  const formPreview=yxmNode('section',null,'card');formPreview.id='vaEntryFormPreview';formPreview.hidden=true;formPreview.setAttribute('translate','no');outer.after(formPreview);
  function renderVaEntryForm(){
    const panel=(a,e)=>{const section=yxmNode('section',null,'vaFormGroup');section.append(yxmNode('h3',say(a,e)));return section;};
    const control=(a,e)=>yxmNode('span',say(a,e),'vaFormControl');
    const grid=(list,cls='vaFormRow')=>{const row=yxmNode('div',null,cls);row.append(...list);return row;};
    const scan=panel('١. الباركود','1. Barcode');
    scan.append(grid([control('مسح الباركود','Scan barcode'),control('إدخال يدوي','Manual entry'),control('من الصور','From photos')]),control('باركود أو اسم الصنف','Barcode or item name'));
    const details=panel('٢. بيانات الصنف','2. Item details');
    const field=(a,e,b,f)=>{const line=yxmNode('div',null,'vaFormField');line.append(yxmNode('span',say(a,e)),control(b,f));return line;};
    details.append(field('الصنف','Item','اسم الصنف بعد المسح','Item name after scanning'),field('رقم التشغيلة (اختياري)','Batch number (optional)','رقم التشغيلة','Batch number'));
    details.append(yxmNode('span',say('تاريخ الصلاحية','Expiry date')),grid([control('يوم','Day'),control('شهر','Month'),control('سنة','Year')]),grid([control('بعد شهر','+1 month'),control('بعد 3 أشهر','+3 months'),control('بعد 6 أشهر','+6 months')]));
    details.append(yxmNode('span',say('الكميات','Quantities')),grid([['كرتون','Cases','مستودع','Back-store'],['أوتر','Outers','رف','Shelf'],['حبة','Pieces','رف','Shelf']].map(([a,e,pa,pe])=>{const cell=yxmNode('div',null,'vaFormQty');cell.append(yxmNode('strong',say(a,e)),yxmNode('bdi','0'),grid([control('−','−'),control('+','+')],'vaFormPair'),yxmNode('span',say(pa,pe)+' ⇄','vaFormPlace'));return cell;})),field('ملاحظات (اختياري)','Notes (optional)','ملاحظات','Notes'));
    const save=panel('٣. الحفظ','3. Save');save.append(control('حفظ الصنف','Save item'));
    const title=yxmNode('h2',say('نموذج إدخال الصنف','Item entry form'));
    const note=yxmNode('p',say('عرض فقط. الكاميرا والإدخال والحفظ غير متاحة هنا.','Read-only. Camera, entry and saving are not available here.'),'hint');
    formPreview.replaceChildren(title,note,scan,details,save);
  }
  function vaVisit(){
    const v=VA();if(v?.k!=='p')return;
    outer.replaceChildren();formPreview.hidden=true;
    const label=yxmNode('h2',say('الأسواق المسندة','Assigned markets'));
    const step=yxmNode('span','2','step');label.prepend(step,' ');
    const matches=PR.filter(p=>p.name===v.n), row=matches.length===1?matches[0]:null;
    const parts=x=>String(x||'').split('|').map(m=>m.trim()).filter(Boolean);
    const own=parts(row?.mk), cover=new Set(parts(row?.cov));
    const options=yxmNode('div',null,'mk-list');
    for(const market of [...new Set(own)]){
      const card=yxmNode('div',market,'mk');
      card.append(yxmNode('small',cover.has(market)?say('أغطيه عن زميل','I cover for a colleague'):say('سوقي الأساسي','My primary market'),'vaMarketRole'));
      options.append(card);
    }
    if(!own.length)options.append(yxmNode('p',row?say('لا توجد أسواق مسندة.','No assigned markets.'):say('الأسواق المسندة غير متاحة في هذا العرض.','Assigned markets are not available in this view.'),'hint'));
    const form=yxmNode('button',say('عرض نموذج إدخال الصنف','View the entry form'),'btn sec');
    form.type='button';form.id='vaShowForm';form.setAttribute('aria-controls','vaEntryFormPreview');form.setAttribute('aria-expanded','false');
    form.onclick=()=>{const open=form.getAttribute('aria-expanded')!=='true';form.setAttribute('aria-expanded',String(open));if(open)renderVaEntryForm();formPreview.hidden=!open;ve.hidden=true;};
    outer.append(label,options,form);
  }
  function promoterTab(id){
    curTab=id==='tabSup'?'mine':'entry';
    document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('on',x.id===id));
    clearVaNav();
    outer.hidden=id!=='tabEntry';formPreview.hidden=true;
    if(id==='tabEntry')vaVisit();
  }
  function vaTabs(v){
    var el=function(i){return document.getElementById(i)};
    if(v&&!VASNAP){ VASNAP={}; TABIDS.forEach(function(i){var e=el(i); if(e) VASNAP[i]=e.classList.contains('hidden');}); }
    if(v&&v[0]==='p'){
      var show={tabEntry:1,tabSup:1,tabMsgs:1};
      TABIDS.forEach(function(i){var e=el(i); if(e) e.classList.toggle('hidden',!show[i]);});
      var t=el('tabSup'); if(t){ if(SUPLBL===null) SUPLBL=t.textContent; t.textContent='إدخالاتي'; } var te=el('tabEntry'); if(te){ if(ENTLBL===null) ENTLBL=te.textContent; te.textContent='إدخال صنف جديد'; }
      var h=document.getElementById('sdWho'); 
      if(typeof curTab==='undefined' || (curTab!=='mine' && curTab!=='msgs' && curTab!=='entry')){ try{ el('tabEntry').click(); }catch(e){} }
    } else if(v){
      if(el('tabSup')&&SUPLBL!==null){ el('tabSup').textContent=SUPLBL; SUPLBL=null; }
      if(el('tabEntry')&&ENTLBL!==null){ el('tabEntry').textContent=ENTLBL; ENTLBL=null; }
      var sh={tabSup:1,tabAcc:1,tabSpec:1,tabAdd:1};
      TABIDS.forEach(function(i){var e=el(i); if(e) e.classList.toggle('hidden',!sh[i]);});
    } else if(VASNAP){
      if(el('tabEntry')&&ENTLBL!==null){ el('tabEntry').textContent=ENTLBL; ENTLBL=null; }
      if(el('tabSup')&&SUPLBL!==null){ el('tabSup').textContent=SUPLBL; SUPLBL=null; }
      TABIDS.forEach(function(i){var e=el(i); if(e&&(i in VASNAP)) e.classList.toggle('hidden',VASNAP[i]);}); VASNAP=null;
    }
    try{ var _w=document.getElementById('sdWho'); if(_w&&SUP) yxmiText(_w,'user',v?v[1].slice(1):SUP.name); }catch(e){}
    document.documentElement.classList.toggle('va-prom',!!(v&&v[0]==='p'));
    if(!(v&&v[0]==='p')){ outer.hidden=true;formPreview.hidden=true;ve.hidden=false;ve.inert=false; var ve2=document.getElementById('v-entry'); if(ve2) ve2.classList.remove('va-entry'); if(PWAS){ PWAS=false; ['v-entry','v-mine'].forEach(function(i){var e=document.getElementById(i); if(e) e.classList.add('hidden');}); try{ showTab('sup'); }catch(e){} } } else PWAS=true;
  }
  var ents=document.getElementById('tabEntry');
  if(ents) ents.addEventListener('click',function(ev){
    var v=VA(); if(!(v&&v.k==='p')) return;
    ev.stopImmediatePropagation(); ev.preventDefault();
    try{ showView('entry'); }catch(e){}
    ['v-setup','visitBar','v-mine'].forEach(function(i){var e=document.getElementById(i); if(e) e.classList.add('hidden');});
    ve.classList.remove('hidden'); ve.classList.add('va-entry');ve.hidden=true;ve.inert=true;
    promoterTab('tabEntry');
    if(!document.getElementById('vaEntNote')){ var n=document.createElement('div'); n.id='vaEntNote'; n.className='hint'; n.style.cssText='margin:8px 0;text-align:center;font-weight:700;color:#7a4b00'; n.textContent='شاشة إدخال صنف جديد كما يراها المروج. عرض فقط، لا يمكن الحفظ من هنا.'; ve.insertBefore(n,ve.firstChild); }
    window.scrollTo(0,0);
  },true);
  var mineTab=document.getElementById('tabSup');
  function vaMine(){
    var v=VA(); if(!(v&&v.k==='p')) return;
    try{ showView('entry'); }catch(e){}
    ['v-setup','v-entry','visitBar'].forEach(function(i){var e=document.getElementById(i); if(e) e.classList.add('hidden');});
    ve.classList.remove('va-entry');outer.hidden=true;
    document.getElementById('v-mine').classList.remove('hidden');
    document.querySelectorAll('.tab').forEach(function(x){x.classList.toggle('on',x.id==='tabSup');});
    mine=(SD||[]).filter(function(e){return e.promoter===v.n;}).map(function(e){return Object.assign({},e,{mine:true});});
    MINE_SRC='me'; MINE_F='all'; MINE_MKF=''; MINE_CATF='';
    try{ renderMine(); }catch(e){} try{ showDayAlert(); }catch(e){}
    promoterTab('tabSup'); window.scrollTo(0,0);
  }
  if(mineTab) mineTab.addEventListener('click',function(ev){ var v=VA(); if(!(v&&v.k==='p')) return; ev.stopImmediatePropagation(); ev.preventDefault(); vaMine(); },true);
  var rl=document.getElementById('reloadMine'); if(rl) rl.addEventListener('click',function(ev){ var v=VA(); if(!(v&&v.k==='p')) return; ev.stopImmediatePropagation(); ev.preventDefault(); vaMine(); },true);
  var st2=document.createElement('style'); st2.textContent='#v-entry.va-entry .card{pointer-events:none;opacity:.9}#v-entry.va-entry #saveBtn{display:none}html.va-ro2 #v-spec button,html.va-ro2 #v-spec input,html.va-ro2 #v-spec select,html.va-ro2 #v-spec textarea,html.va-ro2 #v-admin button,html.va-ro2 #v-admin input,html.va-ro2 #v-admin select,html.va-ro2 #v-msl button,html.va-ro2 #v-msl input,html.va-ro2 #v-msl select,html.va-ro2 #v-msgs .btn,html.va-ro2 #v-msgs textarea{pointer-events:none}html.va-prom #v-mine #mineList,html.va-prom #v-mine #mineSrc,html.va-ro2 #mgReq,html.va-ro2 #mgList{pointer-events:none}html.va-prom #msgN,html.va-prom #reqDot{display:none!important}'; document.head.appendChild(st2);
  function apply(v){
    var sd=document.getElementById('sdSup'), sp=document.getElementById('sdProm'), dash=document.getElementById('sdBody');
    sd.disabled=false; sp.disabled=false; sd.value=''; sp.value='';
    const changed=cur!==(v||null);cur=v||null; window.__VAS=cur; try{ if(cur) sessionStorage.setItem('ycx.vas',cur); else sessionStorage.removeItem('ycx.vas'); }catch(e){}
    bar.classList.toggle('hidden',!v); wrap.classList.toggle('act',!!v);
    dash.classList.toggle('va-ro',!!v); document.documentElement.classList.toggle('va-ro2',!!v); tiles.parentNode.classList.toggle('va-ro',!!v);
    if(v){
      var k=v[0], n=v.slice(2);
      labelVa(v);
      var t=k==='s'?sd:sp; t.value=n; t.disabled=true;
      window.scrollTo(0,0);
    }
    if(changed){PR_OPEN.clear();clearVaNav();if(v?.[0]==='p')curTab='';}
    if(typeof sdBucket!=='undefined') sdBucket='';
    sdCityOpts(); sdMkOpts(); renderSupDash(); try{ vaRefresh(); }catch(e){}
    try{ vaTabs(v?[v[0],v.slice(1)]:null); }catch(e){}
  }
  sel.addEventListener('change',function(){apply(sel.value)});
  $('tabMsgs').addEventListener('click',()=>{if(VA()?.k==='p'){outer.hidden=true;formPreview.hidden=true;}});
  new MutationObserver(()=>{if(cur){labelVa(cur);if(!outer.hidden){vaVisit();ve.hidden=true;}}}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  document.getElementById('vaBack').addEventListener('click',function(){sel.value='';apply('')});
  var o=loadSupDash; loadSupDash=async function(){ var r=await o.apply(this,arguments); fill(); if(cur) apply(cur); return r; };
  if(typeof SD!=='undefined'&&SD.length) fill();
})();

const sdFiltered=()=>sdBase().filter(e=>!sdBucket||expiryBand(expiryDisplayDays(e.expiry))===sdBucket);
function renderSupDash(){
  p1Paint();
  $('sdDates').classList.toggle('hidden',$('sdPeriod').value!=='custom');
  const base=sdBase(), vaSupervisor=VA()?.k==='s';
  $('sdTiles').innerHTML=BUCKETS.map(b=>{const tag=vaSupervisor?'button':'div';return `<${tag} ${vaSupervisor?`type="button" aria-pressed="${sdBucket===b.k}"`:''} class="tile ${sdBucket===b.k?'on':''}" data-k="${b.k}"><div class="n" style="color:var(--${b.col})">${base.filter(e=>expiryBand(expiryDisplayDays(e.expiry))===b.k).length}</div><div class="l">${b.name}</div></${tag}>`;}).join('');
  $('sdTiles').querySelectorAll('.tile').forEach(t=>t.addEventListener('click',()=>{ sdBucket=sdBucket===t.dataset.k?'':t.dataset.k; renderSupDash(); }));
  const f=sdFiltered();
  $('sdCount').textContent=f.length+' إدخال'+(f.length>400?' (يُعرض أول 400 — التحميل يشمل الكل)':'');
  if(!f.length){ $('sdBody').innerHTML='<tr><td colspan="13" class="empty">لا توجد إدخالات.</td></tr>'; return; }
  $('sdBody').innerHTML=f.slice(0,400).map(e=>{ const d=expiryDisplayDays(e.expiry),done=fuTracked(e,fuKey(e)).length>0; return `<tr>
    <td><button class="fdn${done?' on':''}" data-fu="${esc(fuKey(e))}" type="button" title="${done?'تراجع عن المتابعة':'تمت المتابعة'}">${done?'↩':'✓'}</button>${fuMeta(e,fuKey(e))}</td><td>${badge(d)}</td><td>${d??'–'}</td><td>${d===null?'–':esc(e.expiry)}</td><td>${esc(e.market)}</td><td>${esc(e.supervisor)}</td>
    <td class="ltr">${itn(e.desc,e.sku)}</td><td>${esc(e.sku)}</td><td>${esc(e.batch)}</td><td>${e.cs}</td><td>${e.ou}</td><td>${e.pc}</td>
    <td>${esc(e.promoter)}</td><td>${fmtDT(e.createdAt)}</td><td style="white-space:nowrap">${e.id&&PERMS.edit?`<button class="del edt" data-id="${esc(e.id)}" style="color:var(--nt);border-color:var(--line);margin-inline-end:4px">تعديل</button>`:''}${e.id&&(d<0||PERMS.del)?`<button class="del" data-id="${esc(e.id)}">حذف</button>`:''}</td></tr>`; }).join('');
  $('sdBody').querySelectorAll('.fdn').forEach(b=>b.onclick=()=>{const k=b.dataset.fu,e=f.find(x=>fuKey(x)===k);if(e)fuToggleItem(e,k,!fuTracked(e,k).length,renderSupDash);});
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
    try{ await run('supUpdateEntry',PIN,SUP.code,e.id,f,g('why')); Object.assign(e,{expiry:f.expiry,batch:f.batch,cs:+f.cs||0,ou:+f.ou||0,pc:+f.pc||0}); p1Counts=null; renderSupDash(); toast('تم حفظ التعديل ✓'); }
    catch(x){ b.disabled=false; b.textContent='حفظ التعديل'; toast(String(x&&x.message||x).replace(/^Error:\s*/,'').slice(0,70)); }
  });
}
['sdText','sdSup','sdMarket','sdCat','sdProm','sdPeriod','sdFrom','sdTo','sdWithin','sdSort'].forEach(id=>$(id).addEventListener('input',renderSupDash));
$('sdCust').addEventListener('input',()=>{ sdMkOpts(); renderSupDash(); });
$('sdCh').addEventListener('input',()=>{ sdMkOpts(); renderSupDash(); });
$('sdFu').addEventListener('input',renderSupDash);
$('sdCity').addEventListener('change',()=>{ sdMkOpts(); renderSupDash(); });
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
let spStep=1, spMkLimit=30;
function spWizardPaint(next,focus=false){
 spStep=next;const wrap=$('spWizard');wrap.querySelectorAll('[data-sp-step]').forEach(n=>{n.hidden=Number(n.dataset.spStep)!==next;});
 [...wrap.querySelectorAll('.yxSpSteps li')].forEach((n,i)=>{if(i+1===next)n.setAttribute('aria-current','step');else n.removeAttribute('aria-current');});
 $('spStepBack').hidden=next===1;$('spStepNext').hidden=next===3;$('spStepAlert').textContent='';
 if(next===3){const review=$('spReview'); review.replaceChildren();const people=new Map((SPT||[]).map(x=>[x.emp,x.name]));
  const rows=[['المدينة',$('spCity').value],['نوع الطلب',$('spTitle').value],['الفترة',$('spFrom').value+' ← '+$('spTo').value],['الأسواق المختارة: '+(SPM.size+SPO.length),[...SPM,...SPO].join('، ')],['المروّجون: '+SPE.size,[...SPE].map(e=>people.get(e)||e).join('، ')]];
  for(const [label,value] of rows){const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=label;dd.textContent=value||'—';review.append(dt,dd);}}
 if(focus){$('spStep'+next).focus({preventScroll:true});wrap.scrollIntoView({block:'start'});}
}
$('spStepNext').onclick=()=>{const msg=$('spStepAlert');if(spStep===1&&(!$('spCity').value||!$('spFrom').value||!$('spTo').value||$('spTo').value<$('spFrom').value)){msg.textContent='اختر المدينة وفترة صحيحة.';return;}
 if(spStep===2&&(!SPM.size&&!SPO.length||!SPE.size)){msg.textContent=!SPM.size&&!SPO.length?'اختر سوق واحد على الأقل.':'اختر المروّجين اللي بيجردون.';return;}
 spWizardPaint(Math.min(3,spStep+1),true);};
$('spStepBack').onclick=()=>spWizardPaint(Math.max(1,spStep-1),true);
async function spOpen(){
  const cs=regionCities(), cur=$('spCity').value;
  if(!$('spCity').options.length || cur && !cs.includes(cur)) $('spCity').innerHTML=cs.map(c=>`<option>${esc(c)}</option>`).join('');
  if(!cur && SUP && SUP.region!=='all'){ const mine=MARKETS.find(m=>String(m.s).trim().toLowerCase()===String(SUP.name).trim().toLowerCase()); if(mine) $('spCity').value=mine.c; }
  if(!$('spFrom').value){ $('spFrom').value=todayStr(); $('spTo').value=todayStr(); }
  spRenderForm();spWizardPaint(spStep);
  if(!SPT){ $('spPrList').innerHTML='<div class="empty">جارِ التحميل…</div>'; try{ SPT=await run('spTeam',PIN,SUP.code)||[]; }catch(e){ SPT=null; $('spPrList').innerHTML='<div class="empty">'+esc(errMsg(e))+'</div>'; return; } spRenderForm(); }
  spLoad();
}
function spRenderForm(){
  const city=$('spCity').value, q=norm($('spMkQ').value), pq=norm($('spPrQ').value);
  const mks=MARKETS.filter(m=>m.c===city);
  [...SPM].forEach(m=>{ if(!mks.some(x=>x.m===m)) SPM.delete(m); });
  const matched=mks.filter(m=>!q||norm([m.m,m.s,m.ch,m.cu].join(' ')).includes(q)).sort((a,b)=>(SPM.has(b.m)-SPM.has(a.m))||String(a.m).localeCompare(String(b.m),'ar'));const vis=matched.slice(0,spMkLimit);
  $('spMkN').textContent='الأسواق المختارة: '+(SPM.size+SPO.length);
  $('spMkMore').hidden=matched.length<=vis.length;$('spMkMore').onclick=()=>{spMkLimit+=30;spRenderForm();};
  $('spMkAll').disabled=!matched.length;$('spMkAll').textContent=q?'تحديد نتائج البحث':'تحديد الكل';
  $('spMkList').innerHTML=vis.map((m,i)=>`<div class="mk ${SPM.has(m.m)?'on':''}" data-i="${i}">${SPM.has(m.m)?'☑':'☐'} <b>${esc(m.m)}</b><br><small>${[m.ch,m.s].filter(Boolean).map(esc).join(' · ')}</small></div>`).join('')||'<div class="mk" style="cursor:default;color:var(--muted)">لا يوجد سوق مطابق</div>';
  $('spMkList').querySelectorAll('.mk[data-i]').forEach(el=>el.addEventListener('click',()=>{ const m=vis[+el.dataset.i].m; SPM.has(m)?SPM.delete(m):SPM.add(m); spRenderForm(); }));
  $('spMkAll').onclick=()=>{ matched.forEach(m=>SPM.add(m.m)); spRenderForm(); };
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
$('spMkQ').addEventListener('input',()=>{spMkLimit=30;spRenderForm();});$('spPrQ').addEventListener('input',spRenderForm);
$('spCity').addEventListener('change',()=>{ spMkLimit=30; SPM.clear(); SPE.clear(); spRenderForm(); });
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
    SPM.clear(); SPE.clear(); SPO=[]; $('spNote').value=''; spRenderForm(); $('spReview').replaceChildren(); msg.className='hint ok'; msg.textContent='✓ أُرسل الطلب للمسؤول — يوصلك إيميل بعد القرار'; spLoad(); }
  catch(e){ msg.textContent=errMsg(e); }
  finally{ b.disabled=false; b.textContent='إرسال الطلب للمسؤول'; }
});
async function spLoad(){ if(!SUP) return; try{ SPR=await run('spList',PIN,SUP.code)||[]; }catch(e){ SPR=[]; } spRenderList(); }
$('spReload').addEventListener('click',spLoad);
const spStCls={'معلق':'s-60','موافق':'s-ok','مرفوض':'s-exp','منتهي':'s-90'};
function spRenderList(){
  try{ const _v=(typeof VA==='function')&&VA(); if(_v&&!SPR.__f){ SPR=_v.k==='s'?SPR.filter(r=>String(r.sup)===_v.n):[]; SPR.__f=1; } }catch(_){}
  const isAll=SUP&&SUP.region==='all'&&!(typeof VA==='function'&&VA()), pend=SPR.filter(r=>r.status==='معلق').length;
  $('spReqN').textContent=pend; $('spReqN').classList.toggle('hidden',true); window.__spPend=isAll?pend:0; reqBadge();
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
  const classic=new URLSearchParams(location.search).get('legacy')==='1';
  if(!classic&&!LS.get('supTok',null)&&!window.YXLoginStore.get('ycx.supDev')){location.replace(mxLinkFor('/'));return;}

  const RG=String(window.REGION||'').replace(/[^a-z]/g,'');
  const cached=LS.get('boot_'+RG,null);
  try{
    const b=await run('getBoot', RG);
    applyBoot(b); try{ LS.set('boot_'+RG,b); }catch(e){}
  }catch(e){
    if(cached){ applyBoot(cached); setBanner('لا يوجد اتصال — تعمل الصفحة بآخر نسخة محفوظة، والإدخالات تُرسل عند عودة الإنترنت.'); }
    else { $('v-loading').innerHTML='<div class="card empty">تعذّر التحميل. تأكد من الإنترنت وأعد فتح الرابط.</div>'; return; }
  }
  start();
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
const BCM=new Map();const ARN=new Map();let CF='',MF='',MKV=false;const OPENG=new Set(),SHOWG=new Set();let MORE_M=false,MORE_U=false;
const arFmt=a=>esc(a).replace(/\d+(?:\.\d+)?(?:\s?[×x+]\s?\d+(?:\.\d+)?)*/g,m=>'<bdi dir="ltr">'+m+'</bdi>');
const itn=(d,sku)=>{const a=ARN.get(String(sku))||'';return `<span class="itn"><span class="en">${esc(d)}</span>${a?`<span class="ar">${arFmt(a)}</span>`:''}</span>`};
const qty=x=>{const p=[];[['كرتون',x.cs],['أوتر',x.ou],['حبة',x.pc]].forEach(([l,v])=>{v=+v||0;if(v)p.push(l+' <bdi dir="ltr">'+v+'</bdi>')});return p.join(' · ')||'—'};
function st(d){return ({exp:['منتهي','exp'],'30':['حرج','cri'],'60':['قريب','near'],'90':['للعلم','ok90']})[expiryBand(d)]||null}
async function init(){
 try{const [e,b]=await Promise.all([rpc('y_sup_entries',{}),rpc('y_boot',{})]);E=e||[];try{const _v=(typeof VA==='function')&&VA();if(_v)E=E.filter(x=>_v.k==='s'?x.supervisor===_v.n:x.promoter===_v.n);}catch(_){}M=(b&&b.markets)||[];ARN.clear();BCM.clear();((b&&b.items)||[]).forEach(r=>{if(r&&r[6])ARN.set(String(r[1]),r[6]);if(r)BCM.set(String(r[1]),{cs:r[3]||'',ou:r[4]||'',pc:r[5]||''})})}
 catch(x){$('repSt').innerHTML='<span class="err">'+esc(x.message)+'</span>';return}
 const sups=[...new Set(E.map(x=>x.supervisor).filter(Boolean))].sort();
 if(sups.length) M=M.filter(m=>sups.includes(m.s));
 render(sups);
}
function mountVisitReport(){
 const panel=$('vrPanel'),slot=$('vrBody'),range=$('vrDays');if(!panel||!slot||!range)return;
 const ar=document.documentElement.lang!=='en', t=(a,e)=>ar?a:e, nf=new Intl.NumberFormat(ar?'ar-SA-u-nu-latn':'en-US');
 const S=()=>window.YXLoginStore?.get('ycx.supTokB'),scope=S();
 if(typeof VA==='function'&&VA()){panel.hidden=true;return;}
 const safe=()=>panel.isConnected&&scope===S()&&!(typeof VA==='function'&&VA());
 let gen=0,filt='all',count=0,list=[],asof='';
 panel.querySelector('h2').textContent=t('سجل زيارات الأسواق','Recorded store visits');
 panel.querySelector('label span').textContent=t('الفترة','Period');
 [...range.options].forEach(x=>x.textContent=t(`${x.value} أيام حتى اليوم`,`${x.value} days through today`));
 const C={all:t('الكل','All'),closed:t('فيها زيارة مغلقة','With a closed visit'),open:t('بدأت بلا إغلاق','Started, no close'),none:t('بلا سجل','No visit recorded')};
 const hint=t('بلا سجل لا تعني أن السوق لم يُزر. الزيارات القديمة بدون إدخالات قد لا تكون محفوظة. هذه سجلات فعلية، وليست نسبة إلى زيارات مستحقة.','No record does not mean no visit took place. Some past visits without entries may not have been recorded. These are recorded visits, not a rate against scheduled visits.');
 const desc=panel.querySelector('.vr-note');desc.textContent=hint;
 function draw(){
  if(!safe())return;const sup=$('fs')?.value||'',all=list.filter(x=>!sup||x.supervisor===sup), state=x=>x.closed?'closed':x.opened?'open':'none';
  const n=k=>all.filter(x=>k==='all'||state(x)===k).length;
  const show=all.filter(x=>filt==='all'||state(x)===filt), now=new Intl.DateTimeFormat(ar?'ar-SA-u-nu-latn':'en-GB',{calendar:'gregory',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',timeZone:'Asia/Riyadh'});
  const txt=x=>x.last_close?t('آخر إغلاق: ','Last closed: ')+now.format(new Date(x.last_close)):x.opened?t('فيه زيارة مفتوحة','Open visit recorded'):t('لا يوجد سجل في الفترة','No record in this period');
  slot.innerHTML=`<div class="vr-filters" role="group" aria-label="${t('تصفية سجلات الزيارات','Filter visit records')}">${Object.keys(C).map(k=>`<button type="button" data-vr="${k}" class="chip${k===filt?' on':''}" aria-pressed="${k===filt}">${C[k]} <bdi>${nf.format(n(k))}</bdi></button>`).join('')}</div><div class="hint" role="status">${t('المصدر: سجل الزيارة · آخر تحديث','Source: visit log · Updated')} <bdi>${now.format(new Date(asof))}</bdi></div><div class="vr-list">${show.length?show.slice(0,count).map(x=>`<div class="vr-row"><b><bdi>${esc(x.name)}</bdi></b><span class="vr-state" data-state="${state(x)}">${txt(x)}</span></div>`).join(''):`<p class="hint">${t('ما فيه أسواق في هذا الاختيار','No stores for this filter')}</p>`}</div>${show.length>count?`<button type="button" class="btn ghost" data-vr="more">${t('عرض المزيد','Show more')}</button>`:''}`;
 }
 async function load(){const g=++gen, days=Number(range.value);filt='all';count=6;slot.innerHTML=`<div role="status" class="hint">${t('جارِ تحميل سجل الزيارات…','Loading visit records…')}</div>`;
  try{const res=await rpc('yx_visit_report',{span_days:days});if(!safe()||g!==gen)return;
   if(!res||res.days!==days||!Number.isFinite(Date.parse(res.as_of))||!Array.isArray(res.markets)||res.markets.some(x=>!x||typeof x.name!=='string'||!Number.isInteger(x.closed)||!Number.isInteger(x.opened)||(x.last_close&&!Number.isFinite(Date.parse(x.last_close)))))throw Error('missing visit report');
   list=res.markets;asof=res.as_of;draw();
  }catch(_){if(safe()&&g===gen)slot.innerHTML=`<p class="hint" role="status">${t('ما قدرنا نحمّل سجل الزيارات. البيانات غير متاحة الآن.','Visit records could not be loaded. Data is unavailable for now.')}</p><button type="button" class="btn ghost" data-vr="retry">${t('إعادة المحاولة','Try again')}</button>`;}
 }
 panel.addEventListener('click',e=>{const k=e.target.closest('[data-vr]')?.dataset.vr;if(k==='retry'){void load();return;}if(k==='more')count+=12;else if(Object.hasOwn(C,k)){filt=k;count=6;}else return;draw();});
 range.addEventListener('change',load);$('fs')?.addEventListener('change',()=>{if(asof&&slot.querySelector('.vr-list')){count=6;draw();}});void load();
}
function render(sups){
 const app=$('repApp');
 app.innerHTML=`
 <div class="card"><h2><svg class="yxmi-svg" data-yxmi="chart" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4v16h16M8 15v-4m4 4V6m4 9v-6"/></svg> ملخص الإدخالات</h2><div class="seg" id="smseg"><button data-p="w" class="on" type="button">أسبوع</button><button data-p="m" type="button">شهر</button><button data-p="y" type="button">سنة</button></div><div class="yxmi-kpis" id="smk"></div><div id="smb"></div></div>
 <div class="card"><h2><svg class="yxmi-svg" data-yxmi="warn" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4l9 15H3L12 4Zm0 6v4m0 2v.2"/></svg> تنبيه الأصناف (حتى 90 يوم)</h2><div class="kpi k4" id="k1"></div><div class="row" style="margin-top:8px"><select id="fs"><option value="">كل المشرفين</option>${sups.map(s=>`<option>${esc(s)}</option>`).join('')}</select></div><div id="crit"></div></div>
 <div class="card" id="vrPanel"><h2></h2><label class="vr-range"><span></span> <select id="vrDays"><option value="3">3</option><option value="7" selected>7</option><option value="14">14</option></select></label><p class="hint vr-note"></p><div id="vrBody"></div></div>
 <div class="card"><h2>📄 تقرير أسبوعي (PDF)</h2><div class="row pdfrow"><select id="ws">${sups.map(s=>`<option>${esc(s)}</option>`).join('')}</select><div class="pdfbtns"><button class="btn" id="dl" type="button"><span class="pi">⬇️</span><span>تحميل <bdi dir="ltr">PDF</bdi></span></button><button class="btn" id="pr" type="button" style="background:#e8ecf4;color:#1f2f4f"><span class="pi">🖨️</span><span>طباعة</span></button></div></div><div class="hint noprint" id="dlst">يحمّل ملف PDF مباشرة على جهازك.</div><div id="wk"></div></div>`;
 const draw=()=>{
  const sf=$('fs').value;const L0=E.filter(x=>(!sf||x.supervisor===sf)&&dleft(x.expiry)<=90).map(x=>({...x,d:dleft(x.expiry)})).sort((a,b)=>a.d-b.d);
  const BD={cri:x=>expiryAlert30(x.d),b60:x=>expiryBand(x.d)==='60',b90:x=>expiryBand(x.d)==='90'},BC={},BM={};Object.keys(BD).forEach(k=>{const a=L0.filter(BD[k]);BC[k]=a.length;BM[k]=new Set(a.map(x=>x.market)).size});const NX=L0.filter(x=>x.d<0).length;const nM=new Set(L0.map(x=>x.market)).size;const tl=(k,n,t)=>`<div class="tile c-${k} ${CF===k?'on':''}" data-k="${k}"><b>${n}<small> صنف</small></b><span>${t}</span><i>${'<bdi dir="ltr">'+BM[k]+'</bdi> '+(BM[k]===1?'سوق':'أسواق')}</i></div>`;
  $('k1').innerHTML=tl('cri',BC.cri,'حرج أو منتهي')+tl('b60',BC.b60,'<bdi dir="ltr">31–60</bdi> يوم')+tl('b90',BC.b90,'<bdi dir="ltr">61–90</bdi> يوم');
  const L1=L0.filter(x=>!CF||BD[CF](x));
  const L=L1.filter(x=>!MF||x.market===MF);
  let mkh='';
  if(MKV){const cnt={};L1.forEach(x=>{cnt[x.market]=(cnt[x.market]||0)+1});mkh='<div class="chips">'+Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a]).map(k=>`<button class="chip ${MF===k?'on':''}" data-m="${esc(k)}">${esc(k)} <bdi dir="ltr">${cnt[k]}</bdi></button>`).join('')+'</div>'}
  const fl=(CF||MF)?`<div class="hint" style="margin:6px 0">${({cri:'حرج أو منتهي (حتى 30 يوم)'+(NX?' · منهم '+NX+' منتهي':''),b60:'باقي 31 إلى 60 يوم',b90:'باقي 61 إلى 90 يوم'})[CF]||''}${CF&&MF?' · ':''}${MF?esc(MF):''} <button class="chip" id="clrf">✕ إلغاء الفلتر</button></div>`:'';
  const gm={};L.forEach(x=>{(gm[x.market]=gm[x.market]||[]).push(x)});const gks=Object.keys(gm).sort((a,b)=>gm[a][0].d-gm[b][0].d||gm[b].length-gm[a].length);
  const dtx=x=>x.d<0?'منتهي منذ <bdi dir="ltr">'+(-x.d)+'</bdi> يوم':'باقي <bdi dir="ltr">'+x.d+'</bdi> يوم';
  const rowH=x=>{const s=x.d>60?['للعلم','ok90']:st(x.d);return `<div class="crow"><div class="cit">${itn(x.desc,x.sku)}</div><div class="meta"><span class="b ${s[1]}">${s[0]}</span><span>${dtx(x)}</span><span>📅 <bdi dir="ltr">${esc(String(x.expiry).slice(0,10))}</bdi></span><span>${qty(x)}</span></div></div>`};
  const allOpen=gks.length===1||!!MF;
  const gShown=(MF||MORE_M)?gks:gks.slice(0,20);const gh=gShown.map(k=>{const a=gm[k],o=allOpen||OPENG.has(k),sh=SHOWG.has(k),n0=a[0],s0=n0.d>60?['للعلم','ok90']:st(n0.d);return `<div class="cg"><div class="cgh" data-gm="${esc(k)}"><span class="cgt">${o?'▾':'▸'} 📍 ${esc(k)}</span><span class="b ${s0[1]}">${dtx(n0)}</span><span class="cgn">${a.length}</span></div>${o?a.slice(0,sh?300:8).map(rowH).join('')+(a.length>8&&!sh?`<button class="chip" data-more="${esc(k)}">عرض الكل (${a.length})</button>`:''):''}</div>`}).join('');
  const xb=gks.length>1?`<div class="cgbar"><span class="hint">${gks.length} سوق · ${L.length} صنف</span><button class="chip" id="xall">${OPENG.size>=gks.length?'طي الكل':'فتح الكل'}</button></div>`:'';const mm=(!MF&&!MORE_M&&gks.length>20)?`<button class="chip" id="mm" style="margin:8px 0">عرض المزيد (${gks.length-20} سوق)</button>`:'';
  $('crit').innerHTML=mkh+fl+(L.length?xb+gh+mm:'<div class="hint">لا يوجد أصناف 👍</div>');
 };
 $('fs').onchange=()=>{MF='';OPENG.clear();SHOWG.clear();draw();sum()};
 $('k1').onclick=e=>{const t=e.target.closest('.tile');if(!t)return;const k=t.dataset.k;if(k==='mk'){MKV=!MKV;if(!MKV)MF=''}else CF=(CF===k?'':k);draw()};
 $('crit').onclick=e=>{const gh=e.target.closest('[data-gm]');if(gh){const k=gh.dataset.gm;OPENG.has(k)?OPENG.delete(k):OPENG.add(k);draw();return}const c=e.target.closest('.chip');if(!c)return;if(c.id==='mm'){MORE_M=true;draw();return}if(c.id==='xall'){const ks=[...document.querySelectorAll('#crit [data-gm]')].map(x=>x.dataset.gm);if(OPENG.size>=ks.length)OPENG.clear();else ks.forEach(k=>OPENG.add(k));draw();return}if(c.dataset.more!=null){SHOWG.add(c.dataset.more);draw();return}if(c.id==='clrf'){CF='';MF='';}else if(c.dataset.m!=null){MF=(MF===c.dataset.m?'':c.dataset.m)}draw()};
 draw();
 let SP='w';
 const sum=()=>{
  const sf=$('fs').value,now=riy(),DY=864e5;const ent=E.filter(x=>!sf||x.supervisor===sf).map(x=>({...x,t:Date.parse(x.createdAt)})).filter(x=>x.t);
  const dayIdx=t=>Math.floor((t+3*36e5-now)/DY);// 0=today,-1=yesterday
  let B=[];
  if(SP==='w'){for(let k=6;k>=0;k--){const d=new Date(now+(-k)*DY);B.push({l:['ح','ن','ث','ر','خ','ج','س'][d.getUTCDay()]+' '+d.getUTCDate(),f:k,t:k})}}
  else if(SP==='m'){for(let k=4;k>=0;k--){B.push({l:k===0?'هذا الأسبوع':'قبل '+k+' أسبوع',f:k*7+6,t:k*7})}}
  else{for(let k=11;k>=0;k--){const d=new Date(now);d.setUTCDate(1);d.setUTCMonth(d.getUTCMonth()-k);B.push({l:['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'][d.getUTCMonth()],ym:d.getUTCFullYear()*12+d.getUTCMonth()})}}
  const inB=(x,b)=>{if(b.ym!=null){const d=new Date(x.t+3*36e5);return d.getUTCFullYear()*12+d.getUTCMonth()===b.ym}const di=-dayIdx(x.t);return di<=b.f&&di>=b.t};
  const all=ent.filter(x=>B.some(b=>inB(x,b)));
  const vis=new Set(all.map(x=>x.market)),pr=new Set(all.map(x=>x.promoter)),cr=all.filter(x=>dleft(x.expiry)<=30).length;
  const mx=Math.max(1,...B.map(b=>ent.filter(x=>inB(x,b)).length));
  const countFmt=new Intl.NumberFormat('en-GB');
  const smRow=(key,tone,label,n)=>`<div class="yxmi-kpi-row"><span class="yxmi-mark ${tone?'yxmi-'+tone:''}">${yxmiSVG(key)}</span><span class="yxmi-label">${label}</span><bdi>${countFmt.format(n)}</bdi></div>`;
  $('smk').innerHTML=smRow('entry','','الإدخالات',all.length)+smRow('market','positive','أسواق فيها إدخالات',vis.size)+smRow('user','positive','المروّجون',pr.size)+smRow('warn','warn','حرج أو منتهي',cr);
  $('smb').innerHTML='<div class="sbars">'+B.map(b=>{const n=ent.filter(x=>inB(x,b)).length;return `<div class="sbr"><span class="sbl">${b.l}</span><span class="sbt"><i style="width:${Math.round(n/mx*100)}%"></i></span><b>${n}</b></div>`}).join('')+'</div>';
  document.querySelectorAll('#smseg button').forEach(x=>x.classList.toggle('on',x.dataset.p===SP));
 };
 $('smseg').onclick=e=>{const b=e.target.closest('button');if(!b)return;SP=b.dataset.p;sum()};
 sum();mountVisitReport();
 /* ---- تصدير تنبيه الأصناف (Excel / PDF) ---- */
 const EXS=new Set(['cri','b60']);
 const EXB={cri:x=>expiryAlert30(x.d),b60:x=>expiryBand(x.d)==='60',b90:x=>expiryBand(x.d)==='90',b180:x=>expiryBand(x.d)==='ok'&&x.d<=180};
 const exRows=()=>{const sf=$('exSup').value,mf=$('exMkt').value;return E.filter(x=>(!sf||x.supervisor===sf)&&(!mf||x.market===mf)).map(x=>({...x,d:dleft(x.expiry)})).filter(x=>x.d<=180&&[...EXS].some(k=>EXB[k](x))).sort((a,b)=>a.d-b.d||String(a.market).localeCompare(String(b.market)))};
 let EXL='ar';const EN=()=>EXL==='en';const X=(a,e)=>EN()?e:a;
const cvRow=x=>{const cs=+x.cs||0,ou=+x.ou||0,pc=+x.pc||0,f=PACK?.[String(x.sku)]||0, complete=!ou&&(!pc||!!f);return {eq:complete?cs+(f?pc/f:0):(cs||null),full:complete?cs+(f?Math.floor(pc/f):0):null,rem:complete?(f?pc%f:0):null,pc:complete?0:pc,ou:complete?0:ou,complete,why:complete?'':ou?'outer':'factor'};};const cvSum=L=>L.reduce((o,x)=>{const a=cvRow(x);o.eq+=a.eq||0;o.pc+=a.pc;o.ou+=a.ou;o.n+=!a.complete;return o},{eq:0,pc:0,ou:0,n:0});const cvFmt=v=>v==null?'—':new Intl.NumberFormat('en-GB',{maximumFractionDigits:3}).format(v);const cvWhy=a=>({outer:X('عامل الأوتر غير مؤكد','Outer factor not confirmed'),factor:X('عامل الكرتون مفقود','Carton factor missing')})[a.why]||'';const cvStatus=t=>t.n?X('جزئي: '+t.n+' صف · '+t.pc+' حبة و'+t.ou+' أوتر بلا تحويل','Partial: '+t.n+' rows · '+t.pc+' pieces and '+t.ou+' outers not converted'):X('مكتمل','Complete');const cvExtra=L=>{const a=cvSum(L);return [a.eq,cvStatus(a)]};const cvPdfRow=x=>{const a=cvRow(x),txt=a.complete?X(a.full+' كرتون + '+a.rem+' حبة',a.full+' cartons + '+a.rem+' pieces'):cvWhy(a);return '<div style="font-weight:700;color:#21564c;margin-top:3px">'+(EN()?esc('Equivalent: ')+cvFmt(a.eq):a.eq==null?cvFmt(a.eq):'<bdi dir="ltr">'+cvFmt(a.eq)+'</bdi> كرتون')+'</div><div style="white-space:normal;font-size:9px;color:#526579">'+esc(txt)+'</div>'};
 const exQty=x=>[[X('كرتون','Carton'),x.cs],[X('أوتر','Outer'),x.ou],[X('حبة','Piece'),x.pc]].filter(p=>+p[1]).map(p=>(+p[1])+' '+p[0]).join(' · ')||'—';
 const exSt=d=>{const k=expiryBand(d),tag=({exp:'e','30':'c','60':'n','90':'i',ok:'i',missing:'i'})[k],label=({exp:X('منتهي','Expired'),'30':X('حرج','Critical'),'60':X('قريب (31–60)','Soon (31–60)'),'90':X('للعلم (61–90)','For info (61–90)'),ok:X('للعلم (91–180)','For info (91–180)'),missing:X('بدون تاريخ صلاحية','No expiry date')})[k];return [label,tag,k==='missing'?'':k==='exp'?X('منتهي منذ '+(-d)+' يوم','Expired '+(-d)+' days ago'):X(({'30':'حرج','60':'قريب','90':'متابعة',ok:'متابعة'})[k]+' · '+d+' يوم',({'30':'Critical','60':'Soon','90':'For info',ok:'For info'})[k]+' · '+d+'d')];};
 const exBc=x=>{const c=BCM.get(String(x.sku))||{};return String((+x.pc&&x.pbc)||(+x.cs&&x.cbc)||x.bc||(+x.pc&&c.pc)||(+x.ou&&c.ou)||(+x.cs&&c.cs)||c.pc||c.ou||c.cs||'')};
 const exOne=(L,sf)=>sf||new Set(L.map(x=>x.supervisor)).size===1;
 const EXCATAR={'Nutrition':'تغذية','Coffee':'قهوة','Pet Care':'العناية بالحيوانات الأليفة','Food':'أغذية','Confectionery':'حلويات وشوكولاتة','CPW':'حبوب الإفطار','Dairy':'ألبان','Pharma':'صيدلية','NHS':'تغذية علاجية'};
 const exCat=x=>{const c=String(x.cat||'').trim();return EN()?(c||'—'):(EXCATAR[c]||c||'—')};
 const exGroup=L=>{const g={};L.forEach(x=>{(g[x.supervisor||'—']=g[x.supervisor||'—']||[]).push(x)});return g};
 const exCard=$('smseg').closest('.card'), exH=exCard.querySelector('h2');
 exH.style.cssText+=';display:flex;justify-content:space-between;align-items:center;gap:8px';
 exH.insertAdjacentHTML('beforeend','<button class="btn" id="exOpen" type="button" style="padding:8px 16px;font-size:14px">⬇️ تصدير</button>');
 exCard.insertAdjacentHTML('afterend',`<div class="card hidden" id="exCard" style="border:2px solid #4C8DFF"><h2>⬇️ تصدير تنبيه الأصناف</h2>
  <div class="hint" style="margin:6px 0">لغة التقرير / Report language</div><div class="chips" id="exLang"><button type="button" class="chip on" data-l="ar">العربية</button><button type="button" class="chip" data-l="en">English</button></div>
  <div class="hint" style="margin:10px 0 6px">المشرف</div><select id="exSup" style="width:100%"><option value="">كل المشرفين (ورقة/صفحات لكل مشرف)</option>${sups.map(s=>`<option>${esc(s)}</option>`).join('')}</select>
  <div class="hint" style="margin:10px 0 6px">السوق</div><select id="exMkt" style="width:100%"></select>
  <div class="hint" style="margin:10px 0 6px">الأصناف</div><div class="chips" id="exChips"><button type="button" class="chip on" data-k="cri">حرج أو منتهي (حتى 30 يوم)</button><button type="button" class="chip on" data-k="b60">31–60 يوم</button><button type="button" class="chip" data-k="b90">61–90 يوم</button><button type="button" class="chip" data-k="b180">91–180 يوم (6 أشهر)</button></div>
  <div data-cart-unit hidden><label id="exUnitLabel" for="exUnit" class="hint" style="display:block;margin:10px 0 5px;font-weight:700">وحدة الكمية</label><select id="exUnit" style="width:100%"><option value="original">الكمية الأصلية</option><option value="cartons">بالكرتون</option></select><p id="exUnitStatus" class="hint" role="status" aria-live="polite"></p></div>
  <div id="exCnt" style="margin:12px 0;padding:10px;border-radius:10px;background:rgba(76,141,255,.12);font-weight:800;text-align:center"></div>
  <div style="display:flex;gap:8px"><button class="btn" id="exPdf" type="button" style="flex:1">📄 PDF</button><button class="btn" id="exXl" type="button" style="flex:1;background:#1f7a4d">📊 Excel</button></div>
  <div class="hint" id="exMsg" style="margin-top:8px">بدون أرقام جوالات أو إيميلات أو رموز دخول.</div></div>`);
 const exCount=()=>{const L=exRows(),n=new Set(L.map(x=>x.market)).size,s=new Set(L.map(x=>x.supervisor)).size;$('exCnt').innerHTML=L.length?'سيتم تصدير <bdi dir="ltr">'+L.length+'</bdi> صنف من <bdi dir="ltr">'+n+'</bdi> '+(n===1?'سوق':'أسواق')+' · <bdi dir="ltr">'+s+'</bdi> '+(s===1?'مشرف':'مشرفين'):'لا يوجد أصناف بهذه الخيارات';if(L.length>200)$('exCnt').innerHTML+='<div class="hint" style="margin-top:4px;font-weight:600">PDF يعرض أقرب 200 صنف، و Excel فيه الكل</div>';$('exPdf').disabled=$('exXl').disabled=!L.length};
 const exMk=()=>{const sf=$('exSup').value,cur=$('exMkt').value,L=[...new Set(E.filter(x=>!sf||x.supervisor===sf).map(x=>x.market).filter(Boolean))].sort((a,b)=>String(a).localeCompare(String(b)));$('exMkt').innerHTML='<option value="">كل الأسواق</option>'+L.map(m=>`<option>${esc(m)}</option>`).join('');$('exMkt').value=L.includes(cur)?cur:''};
 $('exSup').value=$('fs').value; exMk(); exCount();
 $('exOpen').onclick=()=>{const c=$('exCard');c.classList.toggle('hidden');if(!c.classList.contains('hidden')){$('exSup').value=$('fs').value;exMk();exCount();c.scrollIntoView({behavior:'smooth',block:'nearest'})}};
 $('exLang').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;EXL=b.dataset.l;document.querySelectorAll('#exLang .chip').forEach(x=>x.classList.toggle('on',x.dataset.l===EXL));syncUnitLabels()};
 $('exSup').onchange=()=>{exMk();exCount()}; $('exMkt').onchange=exCount;
 $('exChips').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;const k=b.dataset.k;if(EXS.has(k)){if(EXS.size>1)EXS.delete(k)}else EXS.add(k);document.querySelectorAll('#exChips .chip').forEach(x=>x.classList.toggle('on',EXS.has(x.dataset.k)));exCount()};

 const cartOwnerView=()=>window.YXLoginStore?.role()==='manager'&&!(typeof VA==='function'&&VA());
 let CURRENT=false,PACK=null,unitState='idle',cartGeneration=0,cartRequest=null,cartBusy=false,cartVersion='',cartScope='',cartExpiry=0,cartRev=0;
 const cartUnit=$('exUnit'),cartCard=$('exCard');cartUnit.closest('[data-cart-unit]').hidden=!cartOwnerView();
 const cartJwt=()=>cartOwnerView()?g('mgr')?.jwt||'':'';
 const cartExp=jwt=>{try{const x=jwt.split('.')[1].replace(/-/g,'+').replace(/_/g,'/');return Number(JSON.parse(atob(x)).exp)*1000||0}catch{return 0}};
 const cartFresh=()=>CURRENT&&cartCard.isConnected&&cartScope===cartJwt()&&cartExpiry>Date.now();
 function syncUnitLabels(){
  if(!cartCard.isConnected)return;
  $('exUnitLabel').textContent=X('وحدة الكمية','Quantity unit');
  cartUnit.options[0].text=X('الكمية الأصلية','Original quantities');
  cartUnit.options[1].text=X('بالكرتون','Carton equivalents');
  $('exUnitStatus').textContent=unitState==='loading'?X('جاري تجهيز عوامل الكرتون…','Loading carton factors…'):unitState==='failed'?X('عوامل الكرتون غير متاحة لهذا الدخول. اختر الكمية الأصلية للتصدير.','Carton factors unavailable for this login. Choose original quantities to export.'):CURRENT?X('مرجع '+new Intl.DateTimeFormat('ar-SA-u-ca-gregory',{month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(cartVersion+'-01T00:00:00Z'))+': '+Object.keys(PACK).length+' صنف مطابق. الكراتين المسجّلة تبقى محسوبة.','Reference '+cartVersion+': '+Object.keys(PACK).length+' matched SKUs. Recorded cartons stay included.'):'';
  cartUnit.disabled=cartBusy;const blocked=cartBusy||(cartUnit.value==='cartons'&&!cartFresh());
  $('exXl').disabled=blocked;$('exPdf').disabled=blocked;
 }
 function forgetCartons(){
  cartRequest?.ctrl.abort();cartRequest=null;cartGeneration++;cartRev++;PACK=null;CURRENT=false;cartVersion='';cartScope='';cartExpiry=0;
  if(cartUnit.value==='cartons')unitState='failed';
  if(cartCard.isConnected)syncUnitLabels();
 }
 function checkCartons(){if((PACK||cartRequest)&&(!cartCard.isConnected||cartScope!==cartJwt()||cartExpiry<=Date.now()))forgetCartons()}
 function discardCartons(){forgetCartons();clearInterval(cartTimer);window.removeEventListener('storage',checkCartons);window.removeEventListener('pagehide',forgetCartons);document.removeEventListener('visibilitychange',checkCartons);if(window.yxForgetReportCartons===discardCartons)delete window.yxForgetReportCartons;}
 window.yxForgetReportCartons?.();window.yxForgetReportCartons=discardCartons;
 const cartTimer=setInterval(()=>{if(!cartCard.isConnected)discardCartons();else checkCartons()},1000);
 window.addEventListener('storage',checkCartons);window.addEventListener('pagehide',forgetCartons);document.addEventListener('visibilitychange',checkCartons);
 function readCartReference(jwt){
  if(cartRequest)return cartRequest.p;
  const ctrl=new AbortController(),deadline=setTimeout(()=>ctrl.abort(),12000);
  const p=(async()=>{
   const r=await fetch(SB+'/rest/v1/rpc/yx_report_carton_reference',{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json',Authorization:'Bearer '+jwt},body:'{}',cache:'no-store',credentials:'omit',signal:ctrl.signal});
   if(!r.ok)throw new Error('Unavailable');
   const data=await r.json(),factors=Object.create(null);
   if(!/^\d{4}-(?:0[1-9]|1[0-2])$/.test(data?.version)||!data?.factors||Array.isArray(data.factors)||typeof data.factors!=='object')throw new Error('Invalid reference');
   for(const [id,n] of Object.entries(data.factors)){
    if(!/^[A-Za-z0-9_-]{1,48}$/.test(id)||!Number.isSafeInteger(n)||n<1)throw new Error('Invalid reference value');factors[id]=n;
   }
   if(!Object.keys(factors).length)throw new Error('Empty reference');
   return {version:data.version,factors:Object.freeze(factors)};
  })().finally(()=>{clearTimeout(deadline);if(cartRequest?.p===p)cartRequest=null});
  cartRequest={ctrl,p};return p;
 }
 cartUnit.onchange=async()=>{
  checkCartons();const turn=++cartGeneration;$('exMsg').replaceChildren();
  if(cartUnit.value==='original'){CURRENT=false;unitState='idle';syncUnitLabels();return}
  const jwt=cartJwt(),exp=cartExp(jwt);
  if(!jwt||exp<=Date.now()){unitState='failed';syncUnitLabels();return}
  cartScope=jwt;cartExpiry=exp;
  if(PACK){CURRENT=true;unitState='ready';syncUnitLabels();return}
  unitState='loading';syncUnitLabels();
  try{
   const r=await readCartReference(jwt);if(turn!==cartGeneration||!cartCard.isConnected||cartJwt()!==jwt||exp<=Date.now())return;
   PACK=r.factors;cartVersion=r.version;CURRENT=true;unitState='ready';
  }catch{if(turn!==cartGeneration)return;unitState='failed';}
  if(cartCard.isConnected)syncUnitLabels();
 };
 function checkCartExport(key){if(key!==null&&(key!==cartRev||!cartFresh()))throw new Error(X('انتهت جلسة التقرير. سجّل الدخول مرة أخرى.','Report session expired. Sign in again.'));}

 syncUnitLabels();
 const exName=ext=>(EN()?'YCheck_Item_Alerts_':'YCheck_تنبيه_الأصناف_')+new Date().toISOString().slice(0,10)+'.'+ext;
 $('exXl').onclick=async()=>{const b=$('exXl'),m=$('exMsg');checkCartons();if(b.disabled||cartBusy)return;const cartKey=CURRENT?cartRev:null;cartBusy=true;syncUnitLabels();m.textContent='جاري تجهيز الملف...';
  try{ if(!window.ExcelJS) await loadScr('/lib/exceljs.min.js'); checkCartExport(cartKey); const L=exRows(),G=exGroup(L),wb=new ExcelJS.Workbook(),RTL=!EN(),fourXL=CURRENT&&RTL;
   const units=x=>[+x.pc||0,+x.ou||0,+x.cs||0];
   const unitTotals=rows=>rows.reduce((a,x)=>{const q=units(x);return a.map((v,i)=>v+q[i])},[0,0,0]);
   const qtyCols=()=>[{header:'الحبات',width:14,style:{numFmt:'#,##0'}},{header:'الأوتر',width:14,style:{numFmt:'#,##0'}},{header:'الكراتين',width:15,style:{numFmt:'#,##0'}}];
   const xlSummary=rows=>[...(fourXL?unitTotals(rows):[]),...cvExtra(rows)];
   const sm=wb.addWorksheet(X('ملخص','Summary'),{views:[{rightToLeft:RTL}]});const one=exOne(L,$('exSup').value);sm.columns=[{header:one?X('السوق','Market'):X('المشرف','Supervisor'),width:30},{header:X('إجمالي الأصناف','Total items'),width:18},...(CURRENT?[...(fourXL?qtyCols():[]),{header:fourXL?'الإجمالي بالكرتون':X('مكافئ الكراتين','Carton equivalents'),width:24,style:{numFmt:'#,##0.###'}},{header:X('حالة التحويل','Conversion status'),width:52}]:[])];
   const hs=ws=>{const r=ws.getRow(1);r.font={bold:true,color:{argb:'FFFFFFFF'}};r.alignment={horizontal:'center',vertical:'middle'};r.height=24;r.eachCell(c=>{c.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FF192E5D'}}})};
   if(one){const bm={};L.forEach(x=>{(bm[x.market]??=[]).push(x)});Object.keys(bm).sort().forEach(k=>sm.addRow([k,bm[k].length,...(CURRENT?xlSummary(bm[k]):[])]))}else Object.keys(G).sort().forEach(s=>{const a=G[s];sm.addRow([s,a.length,...(CURRENT?xlSummary(a):[])])}); if(CURRENT)sm.addRow([X('الإجمالي','Total'),L.length,...xlSummary(L)]).font={bold:true}; hs(sm);
   const used=new Set([X('ملخص','Summary')]);
   Object.keys(G).sort().forEach(s=>{let nm=String(s).replace(/[\[\]:*?\/\\]/g,' ').slice(0,28)||X('مشرف','Supervisor');let k=nm,i=2;while(used.has(k))k=nm.slice(0,26)+' '+(i++);used.add(k);
    const ws=wb.addWorksheet(k,{views:[{rightToLeft:RTL,state:'frozen',ySplit:1}]});
    ws.columns=[{header:X('السوق','Market'),width:24},{header:X('الباركود','Barcode'),width:19},{header:X('الصنف','Item'),width:46},{header:X('الاسم بالعربي','Arabic name'),width:34},{header:X('الفئة','Category'),width:20},{header:X('تاريخ الانتهاء','Expiry date'),width:15},{header:X('الأيام المتبقية','Days left'),width:15},{header:X('الكمية','Quantity'),width:22},{header:X('الحالة','Status'),width:18},...(CURRENT?[...(fourXL?qtyCols():[]),{header:fourXL?'الإجمالي بالكرتون':X('مكافئ كرتون','Carton equivalents'),width:21,style:{numFmt:'#,##0.###'}},{header:X('كراتين كاملة','Whole cartons'),width:18},{header:X('حبات باقية','Remaining pieces'),width:19},{header:X('مراجعة التحويل','Conversion review'),width:42}]:[])];
    G[s].forEach(x=>{const st=exSt(x.d),r=ws.addRow([x.market,exBc(x),x.desc,ARN.get(String(x.sku))||'',exCat(x),String(x.expiry).slice(0,10),x.d,exQty(x),st[0],...(CURRENT?((a)=>[...(fourXL?units(x):[]),a.eq,a.full,a.rem,cvWhy(a)])(cvRow(x)):[])]);r.getCell(2).numFmt='@';
     const col=x.d<=30?'FFF8D7D4':x.d<=60?'FFFCE8C8':x.d<=90?'FFDCE8FA':'FFE8F1E4';r.eachCell(c=>{c.fill={type:'pattern',pattern:'solid',fgColor:{argb:col}};c.alignment={horizontal:'center',vertical:'middle',wrapText:false,shrinkToFit:true}});r.getCell(3).alignment={horizontal:'left',vertical:'middle',wrapText:false,shrinkToFit:true}});
    ws.pageSetup={orientation:'landscape',fitToPage:true,fitToWidth:1,fitToHeight:0};hs(ws);ws.autoFilter={from:'A1',to:fourXL?'P1':CURRENT?'M1':'I1'}});
   const buf=await wb.xlsx.writeBuffer();checkCartExport(cartKey);const url=URL.createObjectURL(new Blob([buf],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})),a=document.createElement('a');a.href=url;a.download=exName('xlsx');document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000);m.textContent='تم تحميل الملف ✓';
  }catch(e){m.innerHTML='<span class="err">تعذّر التجهيز: '+esc(e.message||'')+'</span>'} finally{cartBusy=false;syncUnitLabels()}};
 let exPdfURL;
 const pdfWait=(promise,ms,label)=>{let timer;return Promise.race([promise,new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error(label)),ms)})]).finally(()=>clearTimeout(timer))};
 $('exPdf').onclick=async()=>{const b=$('exPdf'),m=$('exMsg');checkCartons();if(b.disabled||cartBusy)return;const cartKey=CURRENT?cartRev:null;cartBusy=true;syncUnitLabels();m.textContent='جاري تجهيز الملف...';let host,frame;
  if(exPdfURL){URL.revokeObjectURL(exPdfURL);exPdfURL=null;}
  try{ await pdfWait(loadLibs(),12000,'تعذّر تحميل أدوات PDF'); if(document.fonts)await pdfWait(Promise.all(['400','600','700','800'].map(w=>document.fonts.load(w+' 16px Cairo','أبجد abc 123'))),5000,'مهلة الخط').catch(()=>{});
   checkCartExport(cartKey);const L0=exRows(),PCAP=200,L=L0.slice(0,PCAP),G=exGroup(L),CAP=300,bd=t=>'<bdi dir="ltr">'+t+'</bdi>',pages=[];let body;
   host=document.createElement('div');host.style.cssText='position:fixed;left:-12000px;top:0;z-index:-1';host.innerHTML='<style>'+EXCSS+'</style>';document.body.appendChild(host);
   const TR=h=>{if(!EN())return h;[['تنبيه الأصناف','Item Alerts'],['إجمالي الأصناف','Total items'],['حسب السوق','By market'],['حسب المشرف','By supervisor'],['ملخص','Summary'],['المشرف: ','Supervisor: '],['(تابع)','(cont.)'],[' صنف',' items'],['الصنف','Item'],['الباركود','Barcode'],['الانتهاء','Expiry'],['الحالة','Status'],['الكمية','Quantity'],['الفئة','Category'],['يلا شيك ✓','YCheck ✓'],['اعرف متجرك وقلّل الهدر','Know your store, cut the waste']].forEach(p=>{h=h.split(p[0]).join(p[1])});return h};
   const newPage=(sub)=>{const pg=document.createElement('div');pg.className='pg'+(EN()?' en':'');pg.innerHTML=TR(`<div class="hd"><div><div class="t">تنبيه الأصناف</div><div class="s">${sub} · ${bd(dstr(Date.now()))}</div></div><div class="lg"><img src="${YC_LOGO}"><b>YCheck <i>X</i></b></div></div><div class="bar"></div><div class="bd"></div><div class="ft"><b>يلا شيك ✓</b><span>اعرف متجرك وقلّل الهدر</span><span class="pgn" dir="ltr"></span></div>`);host.appendChild(pg);pages.push(pg);body=pg.querySelector('.bd')};
   const put=h=>{const d=document.createElement('div');d.innerHTML=TR(h);const el=d.firstElementChild;body.appendChild(el);return el};
   const tile=(n,l,c)=>`<div style="border-top-color:${c}"><b style="color:${c}">${n}</b><span>${l}</span></div>`;
   const fourQ=CURRENT&&!EN();
   const SK=Object.keys(G).sort();newPage(SK.length>1?'ملخص':'المشرف: '+esc(SK[0]));let firstDone=false;
   const one=exOne(L0,$('exSup').value),bm={};L0.forEach(x=>{bm[x.market]=(bm[x.market]||0)+1});const useful=one?Object.keys(bm).length>1:SK.length>1;
   put(`<div style="display:flex;align-items:center;justify-content:space-between;gap:14px;margin:6px 0 8px">${useful?'<div class="sec" style="flex:1;margin:0">'+(one?'حسب السوق':'حسب المشرف')+'<span class="cnt">'+(one?Object.keys(bm).length:SK.length)+'</span></div>':'<div style="flex:1;margin:0"><div style="font-weight:800;font-size:19px;color:#192E5D"><bdi>'+esc(Object.keys(bm)[0])+'</bdi></div><div style="color:#5b6479;font-size:13px;margin-top:4px">'+bd(dstr(Date.now()))+'</div></div>'}<div class="ti" style="grid-template-columns:230px;margin:0">${tile(L0.length,'إجمالي الأصناف','#192E5D')}</div></div>`);
   if(CURRENT){const a=cvSum(L);put(`<div class="ok" style="margin:0 0 8px;${a.n?'background:#fff2d9;border-color:#eed89f;color:#684a1a':''}"><strong>${X('الإجمالي بالكرتون (للأصناف المعروضة)','Carton equivalents shown')}: ${bd(cvFmt(a.eq))}</strong><br>${esc(cvStatus(a))}</div>`);}
   if(useful){if(one)Object.keys(bm).sort().forEach(k=>put(`<div class="rw" style="grid-template-columns:minmax(0,1fr) 110px"><div><b>${esc(k)}</b></div><div class="c">${bm[k]} صنف</div></div>`));
   else SK.forEach(s=>put(`<div class="rw" style="grid-template-columns:minmax(0,1fr) 110px"><div><b>${esc(s)}</b></div><div class="c">${G[s].length} صنف</div></div>`))}
   if(L0.length>PCAP)put('<div class="ok" style="margin:8px 0">'+X('عُرض أقرب '+PCAP+' صنف من '+L0.length+'. للقائمة الكاملة استخدم Excel.','Showing the nearest '+PCAP+' of '+L0.length+' items. Use Excel for the full list.')+'</div>');
   SK.forEach(s=>{const all=G[s],A=all.slice(0,CAP),byM={};A.forEach(x=>{(byM[x.market]=byM[x.market]||[]).push(x)});
    const mk=Object.keys(byM).sort((a,c)=>byM[a][0].d-byM[c][0].d);const sub='المشرف: '+esc(s);const isFirst=!firstDone;if(firstDone)newPage(sub);firstDone=true;
    if(SK.length>1&&isFirst)put('<div class="sec" style="margin-top:10px">'+esc(s)+'<span class="cnt">'+all.length+' صنف</span></div>');
    const head=(k,cont)=>{const last=body.lastElementChild;if(body.clientHeight-(last?last.offsetTop+last.offsetHeight:0)<150)newPage(sub+' (تابع)');put(`<div class="mh"><span style="font-size:14px;color:#192E5D"><bdi>${esc(k)}</bdi>${cont?' (تابع)':''}</span><span>${byM[k].length} صنف</span></div>`);put('<div class="rw '+(fourQ?'x9':'x6')+' th"><div>الصنف</div><div class="c">الباركود</div><div class="c">الفئة</div><div class="c">الانتهاء</div><div class="c">الحالة</div>'+(fourQ?'<div class="c">الحبات</div><div class="c">الأوتر</div><div class="c">الكراتين</div><div class="c">الإجمالي بالكرتون</div>':'<div class="c">الكمية</div>')+'</div>')};
    const fit=el=>{const e=el.querySelector('.nm1 .en'),ar=el.querySelector('.nm1 .ar');if(ar)ar.style.flex='0 0 auto';if(e){let f=11.5;while(e.scrollWidth>e.clientWidth+1&&f>10){f-=0.5;e.style.fontSize=f+'px'}if(ar&&e.scrollWidth>e.clientWidth+1){ar.style.display='none';e.style.fontSize='11.5px';f=11.5;while(e.scrollWidth>e.clientWidth+1&&f>9){f-=0.5;e.style.fontSize=f+'px'}}}el.querySelectorAll('.c.f1').forEach(c=>{let f=12;while(c.scrollWidth>c.clientWidth+1&&f>8){f-=0.5;c.style.fontSize=f+'px'}})};
    const unitCells=x=>{const a=cvRow(x),status=cvWhy(a),q=n=>`<div class="c qty-cell">${bd(+n||0)}</div>`;
      return q(x.pc)+q(x.ou)+q(x.cs)+`<div class="c qty-total"><strong>${bd(cvFmt(a.eq))}</strong>${status?`<small>${esc(status)}</small>`:''}</div>`;
    };
    mk.forEach(k=>{head(k);byM[k].forEach(x=>{const st=exSt(x.d);const ar=EN()?'':(ARN.get(String(x.sku))||'');const el=put(`<div class="rw ${fourQ?'x9':'x6'}"><div class="f1 nm1"><span class="en">${esc(x.desc)}</span>${ar?'<span class="ar">'+esc(ar)+'</span>':''}</div><div class="c f1 bcd">${esc(exBc(x))||'—'}</div><div class="c f1">${esc(exCat(x))}</div><div class="c">${bd(esc(String(x.expiry).slice(0,10)))}</div><div class="c"><span class="bg ${st[1]}">${st[2].replace(/\d+/,n=>bd(n))}</span></div>${fourQ?unitCells(x):`<div class="c f1">${esc(exQty(x))}${CURRENT?cvPdfRow(x):''}</div>`}</div>`);fit(el);
     if(body.scrollHeight>body.clientHeight+1&&body.children.length>1){el.remove();newPage(sub+' (تابع)');head(k,true);body.appendChild(el)}})});
    if(all.length>CAP)put('<div class="ok" style="margin-top:10px">'+X('عُرض أول '+CAP+' صنف فقط. حمّل Excel للقائمة الكاملة.','Showing the first '+CAP+' items only. Download Excel for the full list.')+'</div>')});
   pages.forEach((p,i)=>{p.querySelector('.pgn').textContent=(i+1)+' / '+pages.length});
   const fileName=exName('pdf'),{jsPDF}=window.jspdf,pdf=new jsPDF({unit:'pt',format:'a4'}),W=pdf.internal.pageSize.getWidth(),H=pdf.internal.pageSize.getHeight();
   frame=document.createElement('iframe');frame.setAttribute('aria-hidden','true');frame.tabIndex=-1;frame.style.cssText='position:fixed;left:-10000px;top:0;width:794px;height:1123px;border:0;pointer-events:none';document.body.appendChild(frame);
   const fd=frame.contentDocument;if(!fd)throw new Error('تعذّر فتح مساحة التقرير');
   fd.documentElement.lang=EN()?'en':'ar';fd.body.style.margin='0';
   const font=document.createElement('link');font.rel='stylesheet';font.href=new URL('/lib/fonts.css',location.href).href;
   const fontSheet=new Promise((resolve,reject)=>{font.onload=resolve;font.onerror=reject});fd.head.appendChild(font);
   const css=fd.createElement('style');css.textContent=EXCSS;fd.head.appendChild(css);
   await pdfWait(fontSheet,5000,'مهلة الخط').catch(()=>{font.remove()});
   for(let i=0;i<pages.length;i++){
    m.textContent='جاري تجهيز الملف... صفحة '+(i+1)+' من '+pages.length;
    const page=pages[i];fd.body.replaceChildren(page);
    await new Promise(r=>setTimeout(r,16));
    let cv;try{
     cv=await pdfWait(html2canvas(page,{scale:1.5,backgroundColor:'#fff',useCORS:false,logging:false,imageTimeout:2500,windowWidth:794,windowHeight:1123,scrollX:0,scrollY:0}),15000,'تأخّر تجهيز صفحة '+(i+1));
     if(!cv.width||!cv.height)throw new Error('تعذّر رسم صفحة '+(i+1));
     if(i)pdf.addPage();pdf.addImage(cv.toDataURL('image/jpeg',0.85),'JPEG',0,0,W,H);
    }finally{if(cv){cv.width=0;cv.height=0;}page.remove();}
   }
   checkCartExport(cartKey);const blob=pdf.output('blob');if(!blob.size)throw new Error('الملف فارغ');
   exPdfURL=URL.createObjectURL(blob);
   const link=document.createElement('a');link.href=exPdfURL;link.download=fileName;link.textContent='تحميل PDF';link.style.cssText='color:#6ca7ff;font-weight:800;text-decoration:underline';
   m.replaceChildren('ملف PDF جاهز ✓ · ',link);link.click();
  }catch(e){m.innerHTML='<span class="err">تعذّر تجهيز PDF: '+esc(e&&e.message||'خطأ غير متوقع')+'. جرّب مرة أخرى أو حمّل Excel.</span>'}
  finally{if(frame)frame.remove();if(host)host.remove();cartBusy=false;syncUnitLabels();}};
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

// ---- 📦 ترتيب الأسواق حسب الكراتين (admin) — يقرأ E + مرجع الكراتين ----
 let crPack=null,crVer='',crRowsCache=[],crAll=false,crGateTimer=0,crLoading=false;
 const crCard=(()=>{const host=$('exCard');if(!host)return null;
  const d=document.createElement('div');d.className='card';d.id='crCard';
  d.style.cssText='border:2px solid #4C8DFF;display:none';
  d.innerHTML='<h2 style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap"><span>📦 <span id="crTitle">ترتيب الأسواق حسب الكراتين</span></span><button class="btn" id="crXl" type="button" style="padding:8px 16px;font-size:14px">⬇️ ملف Excel</button></h2>'
   +'<div class="hint" id="crHint" style="margin:6px 0"></div>'
   +'<div class="hint" id="crSupL" style="margin:10px 0 6px"></div>'
   +'<select id="crSup" style="width:100%"><option value="">—</option></select>'
   +'<div id="crTop" style="margin-top:10px;font-weight:800;color:#21564c;line-height:1.5"></div>'
   +'<div id="crList" style="margin-top:8px"></div>'
   +'<div class="hint" id="crMsg" style="margin-top:6px"></div>';
  host.insertAdjacentElement('afterend',d);return d;})();
 const crRowOf=x=>{const cs=+x.cs||0,ou=+x.ou||0,pc=+x.pc||0,f=crPack?.[String(x.sku)]||0,complete=!ou&&(!pc||!!f);
  return {eq:complete?cs+(f?pc/f:0):(cs||null),full:complete?cs+(f?Math.floor(pc/f):0):null,rem:complete?(f?pc%f:0):null,pc:complete?0:pc,ou:complete?0:ou,complete};};
 const crCityOf=n=>{const list=Array.isArray(M)?M:[],hit=list.find(x=>x&&(x.m===n||x.name===n));return hit?String(hit.city||hit.c||'').trim():'';};
 const crCollect=()=>{const sf=$('crSup').value,g=new Map();
  for(const x of E){if(sf&&x.supervisor!==sf)continue;const k=String(x.market||'—'),o=g.get(k)||{market:k,eq:0,pc:0,ou:0,cs:0,partial:0,rows:0,skus:new Set(),team:new Set()};
   const a=crRowOf(x);o.eq+=a.eq||0;o.pc+=+x.pc||0;o.ou+=+x.ou||0;o.cs+=+x.cs||0;o.partial+=a.complete?0:1;o.rows++;o.skus.add(String(x.sku||''));if(x.supervisor)o.team.add(x.supervisor);g.set(k,o);}
  const list=[...g.values()].map(o=>({market:o.market,eq:o.eq,pc:o.pc,ou:o.ou,cs:o.cs,partial:o.partial,rows:o.rows,skus:o.skus.size,team:[...o.team].sort().join('، '),city:crCityOf(o.market)}));
  list.sort((a,b)=>b.eq-a.eq||String(a.market).localeCompare(String(b.market),EN()?'en':'ar'));
  list.forEach((o,i)=>{o.rank=i+1});
  return list;};
 const crFmt=v=>v==null?'—':new Intl.NumberFormat('en-GB',{maximumFractionDigits:1}).format(v);
 const crInt=v=>new Intl.NumberFormat('en-GB',{maximumFractionDigits:0}).format(v||0);
 const crDraw=()=>{if(!crCard)return;
  if(!crPack&&!crLoading&&cartJwt()){crLoading=true;crLoadPack().then(()=>{crLoading=false;crDraw()}).catch(()=>{crLoading=false;crDraw()})}
  $('crTitle').textContent=X('ترتيب الأسواق حسب الكراتين','Store ranking by cartons');
  $('crXl').textContent=X('⬇️ ملف Excel','⬇️ Excel file');
  $('crHint').textContent=crVer
   ?X('الحبات والأوتر والكراتين كما هي مسجّلة، وبعدها الإجمالي بالكرتون (مرجع '+crVer+').','Pieces, outers and cartons as recorded, then the total in cartons (reference '+crVer+').')
   :X('الحبات والأوتر والكراتين كما هي مسجّلة، وبعدها الإجمالي بالكرتون (مرجع الكراتين غير متاح).','Pieces, outers and cartons as recorded, then the total in cartons (carton reference unavailable).');
  $('crSupL').textContent=X('المشرف','Supervisor');
  const cur=$('crSup').value,sf=[...new Set(E.map(x=>x.supervisor).filter(Boolean))].sort((a,b)=>String(a).localeCompare(String(b),EN()?'en':'ar'));
  $('crSup').innerHTML='<option value="">'+X('كل المشرفين','All supervisors')+'</option>'+sf.map(s=>`<option>${esc(s)}</option>`).join('');
  $('crSup').value=sf.includes(cur)?cur:'';
  crRowsCache=crCollect();
  const top=crRowsCache[0];
  $('crTop').innerHTML=top?X('أعلى سوق: '+esc(top.market)+' — <bdi dir="ltr">'+crFmt(top.eq)+'</bdi> كرتون','Highest store: '+esc(top.market)+' — <bdi dir="ltr">'+crFmt(top.eq)+'</bdi> cartons'):'';
  const show=crAll?crRowsCache:crRowsCache.slice(0,8);
  $('crList').innerHTML='<table style="font-size:12.5px;line-height:1.3"><tr><th style="width:20px;padding:6px 2px">#</th><th style="padding:6px 4px">'+X('السوق','Market')+'</th><th style="width:42px;padding:6px 2px">'+X('حبات','Pieces')+'</th><th style="width:40px;padding:6px 2px">'+X('أوتر','Outers')+'</th><th style="width:44px;padding:6px 2px">'+X('كراتين','Cartons')+'</th><th style="width:66px;padding:6px 2px">'+X('الإجمالي بالكرتون','Total cartons')+'</th></tr>'
   +(show.length?show.map(o=>`<tr><td style="font-weight:800;color:#6ca7ff;padding:6px 2px">${o.rank}</td><td style="padding:6px 4px">${esc(o.market)}${o.partial?` <span title="${o.partial===1?X('صف واحد بلا تحويل','1 row not converted'):X(o.partial+' صفوف بلا تحويل',o.partial+' rows not converted')}" style="color:#c98a00;font-weight:800">⚠</span>`:''}</td><td style="text-align:center;padding:6px 2px" dir="ltr">${crInt(o.pc)}</td><td style="text-align:center;padding:6px 2px" dir="ltr">${crInt(o.ou)}</td><td style="text-align:center;padding:6px 2px" dir="ltr">${crInt(o.cs)}</td><td style="text-align:center;font-weight:800;background:#eef6ff;padding:6px 2px" dir="ltr">${crFmt(o.eq)}</td></tr>`).join(''):`<tr><td colspan="6" class="hint">${X('لا توجد بيانات','No data')}</td></tr>`)+'</table>'
   +(crRowsCache.length>8?`<button class="btn" id="crMore" type="button" style="margin-top:8px;padding:6px 14px;font-size:13px">${crAll?X('أقل','Show less'):X('عرض كل الأسواق','Show all stores')} (${crRowsCache.length})</button>`:'');
  const more=$('crMore');if(more)more.onclick=()=>{crAll=!crAll;crDraw()};
  if(!$('crMsg').textContent)$('crMsg').textContent=crRowsCache.length?crRowsCache.length+' '+X('سوق','stores'):'';};
 const crLoadPack=async()=>{if(crPack)return crPack;const jwt=cartJwt();if(!jwt)throw new Error('no-jwt');
  const ref=await readCartReference(jwt);crPack=ref.factors;crVer=ref.version;return crPack;};
 const crGate=()=>{if(!crCard)return true;const role=window.YXLoginStore?.role?.();
  if(role==null)return false;
  const supView=typeof VA==='function'&&!!VA();
  const show=role==='manager'&&!supView;
  crCard.style.display=show?'':'none';
  if(show)crDraw();
  return true;};
 const crPart=n=>n===1?X('جزئي: صف واحد بلا تحويل','Partial: 1 row not converted'):X('جزئي: '+n+' صفوف بلا تحويل','Partial: '+n+' rows not converted');
 const crBuildWb=(XLS,list,ver)=>{const RTL=!EN(),wb=new XLS.Workbook();
   const ws=wb.addWorksheet(X('ترتيب الأسواق','Store ranking'),{views:[{rightToLeft:RTL}]});
   const hasCity=list.some(o=>o.city);
   ws.columns=[{header:X('الترتيب','Rank'),width:9,style:{numFmt:'0'}},{header:X('السوق','Market'),width:34}
    ,...(hasCity?[{header:X('المدينة','City'),width:16}]:[])
    ,{header:X('المشرف','Supervisor'),width:28}
    ,{header:X('الحبات','Pieces'),width:12,style:{numFmt:'#,##0'}}
    ,{header:X('الأوتر','Outers'),width:11,style:{numFmt:'#,##0'}}
    ,{header:X('الكراتين','Cartons'),width:12,style:{numFmt:'#,##0'}}
    ,{header:X('الإجمالي بالكرتون','Total cartons'),width:19,style:{numFmt:'#,##0.###'}}
    ,{header:X('عدد الأصناف','SKUs'),width:13,style:{numFmt:'#,##0'}}
    ,{header:X('الإدخالات','Entries'),width:12,style:{numFmt:'#,##0'}}
    ,{header:X('حالة التحويل','Conversion status'),width:40}];
   for(const o of list)ws.addRow([o.rank,o.market,...(hasCity?[o.city]:[]),o.team,o.pc,o.ou,o.cs,o.eq,o.skus,o.rows,o.partial?crPart(o.partial):X('مكتمل','Complete')]);
   const tot=list.reduce((a,o)=>a+o.eq,0),rows=list.reduce((a,o)=>a+o.rows,0),sum=(k)=>list.reduce((a,o)=>a+(+o[k]||0),0);
   const tr=ws.addRow([X('الإجمالي','Total'),'',...(hasCity?['']:[]),'',sum('pc'),sum('ou'),sum('cs'),tot,'',rows,'']);tr.font={bold:true};
   const hr=ws.getRow(1);hr.font={bold:true,color:{argb:'FFFFFFFF'}};hr.alignment={horizontal:'center',vertical:'middle'};hr.height=24;hr.eachCell(c=>{c.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FF192E5D'}}});
   const lastCol=String.fromCharCode(64+ws.columns.length);
   ws.autoFilter={from:'A1',to:lastCol+'1'};ws.pageSetup={orientation:'landscape',fitToPage:true,fitToWidth:1,fitToHeight:0};
   ws.eachRow((row,i)=>{if(i===1)return;row.eachCell({includeEmpty:false},(cell,c)=>{if(c>1&&typeof cell.value==='string')cell.alignment={horizontal:'right',vertical:'middle',wrapText:false}})});
   const info=wb.addWorksheet(X('معلومات','Info'),{views:[{rightToLeft:RTL}]});
   info.columns=[{header:X('البند','Item'),width:26},{header:X('القيمة','Value'),width:40}];
   [[X('مرجع الكراتين','Carton reference'),ver||X('غير متاح','Unavailable')]
    ,[X('التاريخ','Date'),new Date().toISOString().slice(0,10)]
    ,[X('عدد الأسواق','Stores'),String(list.length)]
    ,[X('قاعدة الاحتساب','Counting rule'),X('الحبات والأوتر والكراتين كما هي مسجّلة، والإجمالي بالكرتون = الكراتين + الحبات ÷ عدد الحبات في الكرتون. الأوتر لا يُحوَّل.','Pieces, outers and cartons as recorded; total cartons = cartons + pieces divided by pieces-per-carton. Outers are not converted.')]
   ].forEach(r=>info.addRow(r));
   const ih=info.getRow(1);ih.font={bold:true,color:{argb:'FFFFFFFF'}};ih.eachCell(c=>{c.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FF192E5D'}}});
   return wb;};
 const crExport=async()=>{const b=$('crXl'),m=$('crMsg');
  if(b.disabled)return;b.disabled=true;m.textContent=X('جاري تجهيز الملف...','Preparing the file...');
  try{
   if(!window.ExcelJS)await loadScr('/lib/exceljs.min.js');
   try{await crLoadPack()}catch(_){}
   const list=crCollect(),wb=crBuildWb(ExcelJS,list,crVer);
   const buf=await wb.xlsx.writeBuffer();
   const name=(EN()?'YCheck_Store_Cartons_':'YCheck_ترتيب_الأسواق_بالكراتين_')+new Date().toISOString().slice(0,10)+'.xlsx';
   const url=URL.createObjectURL(new Blob([buf],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})),a=document.createElement('a');
   a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000);
   m.textContent=X('تم تحميل الملف ✓ ('+list.length+' سوق)','File downloaded ✓ ('+list.length+' stores)');
   crRowsCache=list;
  }catch(e){m.innerHTML='<span class="err">'+X('تعذّر التجهيز','Could not prepare the file')+': '+esc(e&&e.message||'')+'</span>'}
  finally{b.disabled=false;crDraw();}};
 if(crCard){
  $('crXl').onclick=crExport;
  $('crSup').onchange=()=>{crAll=false;crDraw()};
  const exOpenBtn=$('exOpen');if(exOpenBtn)exOpenBtn.addEventListener('click',()=>{crGate();crDraw()});
  crGate();
  let crTries=0;
  crGateTimer=setInterval(()=>{if(crGate()||++crTries>40)clearInterval(crGateTimer)},1500);
  window.addEventListener('pagehide',()=>clearInterval(crGateTimer));
 }

}

const YC_LOGO='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAYAAACtWK6eAACn6UlEQVR42ux9d5xdVbX/d+29z7n9Ti/pvYcUEnoTFFRQwZJYQH7P7uNhRQVEM3MRBUQsgPr0YeEpCIkKojRFMPQWAum9t5lk6q2n7L1+f5xzJ5MwE5IQIPjm8DnMZGZuO2evvdp3fb/AwDFwDBz9HjRwCQaOfQ4GAXzwy4cO+o8HjoHjrWIETMxMTU0smpgFM4umpibBYDp0e2JqamoS3NTU8zxNTU0CzBQY24AHGTjeAl6BwWgGqBlgIuID/K1C2xfig2sSluoabpKwqE7ERQwWFeHxUte47TWsged94GYPBHOgxTWvqUkAQKa5mXGg1x0wkIHjjTaKpuYmam5ufqVBrLkwfZZ9/NDJum6UIpmI+la19EW9cLxhZKiRPL+GNdtMJCFY+kTKMAsQwAKeJOVLSxSFlK06KlpgyQ4Sosu1dHve9ne2RQotj8e3bN+OK1pA8PY6rsBD0VvIUAYM5N8uemJqBuhqItOzCvmM6Hvx1YoxO8z4eBEn2zmcrD1/bL6ze2zJdS1fayr6LoqeA8OMfCEPx3XBAvDZwCOGzwZMBKUklJSIWjaiykbEsmAJiYp4ErayEI9FnXg8uUekYivdCvlCt/Kf3ZoqvvSXjmc6UH19Vzksmzt/gZg/Z4452o1lwED+jQxDkGAu58wM6/3P/3jChOjg99rSOt0pOiNL2cLwvOvEc04R3cUCWjv2wPF9FH2XHd9lnxnMDCMYhgyYAMOAQfhzBDm5JAFJBAkBMgwyBhFlI6osisfiVJ2qRF1FDVKRKBLRWCmZTG6RRm92pfevVbLl3rsnf3nZ3gVIMGzoaDWUAQP5NzCMoJgULLDTXvrOqBNjE0+MFcV7UPBP3p3rHLmz0Ik9uQ7sbGtDVynPhsDCkpBCEikJZdsklIQBwFrDitggSwIMEAPCMMAMYoA1Q4arho2B0RpaG0BrGK3hej6zYUgitkhSKhKj2mQatclKDErVIJ1MbKR07DGjaOETXav+sfDEK7b15CvcJDLI8NFUGRswkLdyJaqXYZy/8Tcjp3RGP6zyfHFnPjd5dyGLre0t2N69h3PwmGwFSEmQRMwEQYBSCkQEIgLCk4jAQa4BMoAwgGCGZEAwICBQLgMb5p5TCsBoDc/VYIT1MAZgDGvfZ6EJSWHToKoaaqypQ4WKoiFevVTH7PvXNlq/nz/8vcuORkMZMJC3omEAREQGAC5eeuuZI9z0R3XePbszlxu5Yfd2bOxoRTc5psA+pKVE1I5AKAVLWZBKgInADGjfA2kG+xqe1jAw0EQw2gezD2ICMZgYEOFiESSICWBmQAgIKUBSIKJsUBiiSUuBlIJhgjEavtZwSiV4RQektbGF4pSIirHVQ2lkTSNS6fRWOxV7tD1u/vTTsT+6H7TQp8AA3/TQa8BA3kpVKTRRhjIGAM54tqnxtNjUz5gO99Id2T31a1u2YWd3B3frIiOihJ2MwrIjwa6vDWAArQ0YBkJKgAiu4zEbA/Y1tDHB90ZDCUVKEDEYggSEQOBZGPC1ZmM0TNjlMGDWrBGLxkkJiwwMWAgygkBSQigJAuC7HtgYSAYUC4CBYrZgLCOpLpGmcQ1DMbJ+UCFaX/O/rap4x393XLMIsxcVuKlJ0JtYIh4wkLdIntGzky6bk/xG57s/q4r4RFshO3VN2w5szO4xBfKJFRGkhB2xYFlWkEwbhjAG2vXhFBy4jsNsDCsSsFVURG0bFYkUqtJVSMXisIVEIhKFkiqMkTRDMECSiSCYBHxj4PkeXN9FySmiWCygrbsbBcdBoVRCt1MwJfYBKcmKR8iKRCClQixiQ5KAdjwUSw58KWCMAZU8jrA0o6sa5YTGYaiKJrvsqvRflo+0r/1z+l2rAKCpqUlkMhkzYCADxz73p6mpiTKZjMHvjk9/ccalZ9dw8vOtezresXjjaqzfs42NIKiITYmKNFgwDBswGNrz4Tou2NcQgFFMiMGiqniK6lOVqIwlEZMRE5fKjVr2Hjsa3QSFtSyw2Uh7pzE6y2TIg+dBShhBLJUUER1JWprT7HgVpN0aeKaRWafzpeJYbbiu5LkxR8DqLOXRku/CnmKWu92S0TBESgrLjsC2LbAksBCQIAhPwy960CWXja+5Jlklpo+fjBFDh67nuuStf/JX3Laq/nM7m5hFJtgoeMBABtwGUVi2fc/u2yfO3hb9bmdr+3vXd7ZYq9p2mD1uDhSxRDwWgy0lJIkgh2AD+AbseKxdl6NaitpEBRorq1GXrkZlOt0ZrUgsMxH1vJP0X3BzpZbt2bZdD29/YEfXe+7rOMx3Ky5ad0OtJZKDUpwYm/Ljx9kFPqOYdyZ25XOVe3Jd2NnRhl1dbVwiwzIaIbIVsSIIQVAkAc1wPQ+u68PXPisheVTtYDFr+FjUJCsfWoXub9w57WNLCIR5TfPeMG8yYCBH4dHETSJDGQOG+uqWuy+KtfHlm3dun7h442rscXOGLSnIVrDicaiIhGTAKZbglkrwSg7bhrgxVSVG1TWgUaWRjMTWRlOJTaiOPb6t2n/mjzWrXsrRVbtfuRiCnkTzQa6LZoCFEIy93ZeefGnCqqZBp2DUhHo3Oj3iyVN9x5+ZzedH7+hqx/qWbWgtdBmHPEJEkhWLIxqNwhISbAiu76JYdOA7rqkWEZwwcqIYUzdkY8nma78/68O3gsBvVMg1YCBHWSLOYBAR12evbPjczhMvK+7o+OrzG9fKVe3bDGIRiiTjpKSEIIKnNVzfg+97IFezZZirrYQYWzcYIyrr/IqK1PMF5f/veqv9gT+n1rdi+I+Ke1+KqbmpmdAcrPQQK4XDCF8o9Hhoam6m5uZm3qdhGTyj/MD620ePtarPineZj2XbOk7dle8Uq3auR4ub1SX2BdkWxewILBJBd5IBbQAnXwAVXTNl2GgxpWEEV1RV3PlMfEvmoUlfWc1vQJVrwECOIuMIC0WY0/77YyZtS3yvfXvre57dsBI73awxCVtQ1IJQFiQQlGaLJfiOx8IYro9XiClDRmJ4bWM+koo8kLfcBQ8Vn1y4bNpNLb2T/ebmZnoDgINUNhgAuDqT6YG9jC7cNvz8tqHvrHD51GL7njk7cx2x5ZvWYXvXHsNSkm0rilgRiBAFqQ3DKZagPddUyiidPn4GDW6sf3xDQ+6rvxv8/15gZqLXEXY/YCBHU77BFyb+q2Xu+TXbvKu37Nwx5rm1S01RMIl4hKAkRMSCD6BQLMJ3XAjXM0MS1WLKkBEYXFmbTybji9vSzk9vGnn5PaDNpbJR9NzoN6unEAInAaAnLOIm8YWNUz9UXZBzne7iWbuynVUvb16HlkK7YSmFtCxEIzZs24Y2BrliAU6+yBUcMbNGjJcTh43Y0ZXib/9k0od/TSAwG3o9Pt+AgRwVnoOYmcVlG/5yub0r/60X16+Or+vYaYpkhBWPwFI2BAHQgOc48D2fIxo8rn6wmDRopJOsrfxde8K/64969cu7xge5RROzyATPzodvtwHwEc3NOGLxftDohCBiBoAXYP1n3W+nNXSnPptr7bp42Y5N0dWtW9mzJGTUImkrCKkACqAupuTD7c7rCbWD5eyxk7PuyPhXfzj4/bcRwQtgN0fWSAYM5E32HIwA/v3llQs+H9/t/eip1UuiaztbNKciEraCVBKKCcZzQSUfVolNYywtpg0bg5qqihc7I/qGm46/+M7ei/pIhBz7x/dHPN4PvUpP+NUEcel5v/pYrar4r+0trScu3bUJW7v3GE+wSCQTUEpCax+AQDFfgF8omvFVQ8XJ46cWZX3k2usmfPh6IrhHuvs+YCBHQc5x2ar5l8htheufW70sud3NGjcqhIkGcA1mA9Y+jOMiUjRmWvUIMblhaNaKqR89kt96yxPnXrWbQJjH5jV7jN6GCyI+/3PXjpw8JH3sjtbOFbfdctUqECF4x0c4/AL3wPMH8/dqLl4x7mvU7X9hyfaNiSXb1hkdlSISjQJAUJCgACjpdBXMmFS9OHXcdGMNSv/4e0MeuJbSv9xzJD3JgIG8ac6DBaFZfW3DrM+IbV03PL5scWxTZ4upqK8TZEn4gqHZwHUcsO8hQsLMqB8lptaP2NoeKX35luM/+eeeUCrEZR2h90VExJ+7cv7Ztcn2m7vadk9IVVRsz2lx5c1XX/q717FyRE1NTJkMGRDw5Y3zz0t3yBs3te6Y8OyGFSZrPFIRixLxKHytQSTglRyg6HO1jOH0iTMoOaT+p99JP3o5D/pBIURyvub3KQaW6ht/zJ8/XxKR+ULbye+Tu/M3PrV+eWyz32VQlRAmEuCkhKtBhRJEtsiVxjJnHXO8mDJx0lMbK7o/cMvxn/wzN7EAMx1J40C4+M84/+7K+jRdvWzJmgl3zf+b9/yzi4dURKzMeZ/44Wgi4qZwjPZI7xmZDBkwExumH4+ce9+yyu0XjB405KFzph4nGqIpcnJFU8wVIBlgo6HZgOMW7XS7sHDVYi7uaLvkax0nf5WYBINxJGbiBwzkDT6amprE3Llz9Zceu/WCqlXtP35p9YrI5u4WI9JxYVUk4Rof+WIOXtEBCh4PTdbSWVOOF4OHDP3jvybTRb+b9vkXmpgFZcgc6YS0XJadcHL16PZs+zFLV20yuSLJFau3ceuutpEThjdODf6y+fW7QERMRGhiFn8e9cVVf6pY/dGKxsbvnznqODM+PVTkcyUu+D4cbWAsG8ayQKkktRkXz65fDtrSceXXnvyfzxIRHw4JxYCBvLlhFWUyGfOppXeekjaxm5ZuXjtkfft2wzFbGIugJWAEQUGAXM+Mrmqk0ybP6Koc0dD0w5GLLnmczt/YT0hFTcxizvz5EvzaF0U0lSTXsCRpCyuaJiGj5PhMsMURWC9Mc+bPl3Pmz5fc/3vlDJFpYhZLR1zZcc2265usiurvnjZp9u6pDaNIOMb4joYgCcMMZVmAJWm3k+NVLVtiMde69osv3nIuEZmmJn5N71kNLNs3yHNwkxBE5gPLbx0xJKd+vnLPlmGLd27UfkxKEYvAA8EtlBAnCeVpM7ZykDh2xNg2b5D9me+MPvfuXvmB6SOP5MwRrDhpHXctS2klJYjAUkpSyoJm23mtxgEQL5gL3fPGD/BeMxSGXIBDzdT8+U8tfPJkf+Lt6W1WzZKdm4wWniBFiFoWXAMYQWJZ21ZTMG7FiekZP/1Y4fcXZeL05Gu5HgMG8gaVc68mYZjPUFOer2jesrvlmJe2b9CI2VLGLEipUCqVwCUHUlhmdFWjmDFifHuuWnzq5rFz/xIk9H3R9QQLDkO/Evv6F8a+r6oqmb/78eeeJqK28vo7rEXh+77PzMHseTB/LhgM/VryneC9Tj+/qfKj580+gaRlPbN+9yIi2vmqIRczcQZMmTMe+q8Vd3xmuhz7SwOuXbp7i/ElCUDBtmwY1igqFktbt+iq7dUjp0RH/+iU7dd9SBBtOVzs1kCI9fofAT57/iT78sVf+Fq2revjz69faRwFYSdiiCob0gMszyBpyAyLVYrjxk3J+0NT19w85aN/4SYWBOqrfEsA8ax3XF5x5Wcm//eeLdvvXPrcy389c9zEBy76yv+MBfAakukcwJrZcMjawGBmMq6hw74GDLzvk7em3nV8w+0rly5+cMmLz/11XNK979Pf+O2Ucm52YCMJKnY/nfyxu1sG0WenjxrfNr5qkEDeMcZxIZUEWQqRdAoqlZCL1q3Sbbvajjtr98hLGKDm5sPLmwYM5PVPyomI+DNjv/F2lS01vbhtrczqElkRm0hJMAi+48AquDwqWi1OGTPVd+oiV9+YvOdWZiZqRp+z2eX4/ayTJ7+ro33XxXfd9Ve+6w/3++vWbD9uVH3FtcALVq8Q7ND2+kLeYu0LNi6M78H4GuwbWGTUa7kGMyZb12zf0XruH/98n77j9j/629ZunDk4ThcAwJQpUw78PinIS5hZ/GLU3LuzCfzXccPGdU2pGSJQ8tnVHlzBIFtBRW0UtSsWbVzNTpvzpS88+78fo+CxNGAgR1VoBWpububj/nFFTYOf+K/VbTuj67O7jUxGSRNQ9H24vge3O88VbPGsYWNdStuZH446/wdU9+ssEb1q48+OcHVnZzfHolVcXTNKPvvMKr1149YPfq2pY04mkzFNTYe+KGSxnYXxGMYDkQ/AB+CzdvP6cKp2mUzGfCnz55Pa9nR++plnlxihkiIaSWH37g7t+5wEgDlz5hxUOEgIYDk/OWbuXYWIuHTa0NHdNZEkF3NF1mxC8gnASsRoTymHla1bolUcbbpw5e8mHE6JesBAXk/vgSA5fIc94QvZzq7zXt6x3ngxJRBT8MjAMT6MpxEnxceNmSISg2t/ev0zc68XB7HblUOG9vau5+obGvPDho+iWLwG+YLA0mXrKEKdl73//X+qb24mPtSd0/G7ihFbeGRc0925RzN7JpmMkiVKnYdW5mVqbm7msy/6U31FCj9YvX5bfPeePEsVo+EjR4vRY8ZI2PHVALBgwYKDe48EDr2B+NFJH/u9XZu64cRxU0VCWqwdD6wNIARU1IaOClq6a4PZ2t0xboxf+S1s/H/R5uZmPpT+yICBvH6hlcgQmY8s+ek01vj0oi1rOAefjE1w2Ie0JeAbiJJnThw7RQxpqH/87+Ll79Pn4JmmeeLVPEcmkzHMTD+/cfmSiqrGuydMmEieq5lZyZ272s2ulm3HTpnuNtEhdJMzmQwzg/61ftsWOxb9+8knHyemHTPJOvmk40QqlX5y8fZNa4K/a+aDuwbNRER8/DHRS3bvaj1546ZdWtkxCRZm1PDhoq5uyOOPLc3eBwBz5845pASampvBzPRs2/O/TtekHzlh1EQRdY0pdmdhjIZQBM9oFIjppe3rTL6ze+6XSu/9SNgfGfAgb3bVqrm5mWtWfjI1XjfO29bVMWTlri2sLSLbtmHYQPs+bM08tm4IjRoydOvqEbmvPj81s2seNwkcZLWlubmZgF96q7bXNo0eO37l8JGNJCxmQ8Cil5ZwobjnY5d+5efTDyG0YAJjxYKM+8LKHV9sGDzmW+993/kPjRo95eoVa7wL//m769qIqFx3OKjQas4nHqtzi3s+vujFJdyVzRGz4YbaSpowdmw2V6j/6hMLPrU7eG+HWIYNr9HD59yw4+lBrV8aWd+4cmrDCEEFl+H7ICWhIjZkzKaduXas3rXFrsjJS6atu6Fe0MF71QEs1utiH0Fo9eWV8z9L23M/fWTNS3Kb14VIZZKkJaEdBybnocFO8znTTiQzuCJz4/B3f4fB5lCRuPPnzJdzF8zV3/rRk5/cvO75X/3j4SeM0UZ4Tqc54+Tp4pipE+bff8/fPvHCor8WCYc1MfhargFdlbmzeUfL5m/f/4/HTMk3QgqjzzrtVDlx7JRfXfOtD3y6qYlFJnP45ePy4y9d8fsPJHfz7Y+sWhTZ6naBkhGKRiIwPlDozKGKLX739JM4NqT629eOfe91JMjwQQAvBzzI62QcZ675yZh0t/jC6l2bVYdX4GRFipQQMI4L4RvEDMz0oaMpUVf5978N7/wtUdA8O1SA3fLJy5nBtHqXeXjoyCGbpkwbKxwvZ/KFHK1au5aLhew5xx57wgwCcVNTEx3CBwl0Pxjh14PPY5qamgQR8dvPu3YkOP/RDRs3ciGfhVvImnEjh4mxo0ftbmlVv+AjgJXKNAfe8Za7LrpXReWvjxs9kVJksV8sQRsDAmBJhYL2ePX2zULuKV7ykQ13TGVmNPGre9UBAznCR8C3Nkcel558fmc+O2Xdru1sBEgJBdYmwFi5nhmeqBLDkzU7ViWy81bTRzfNCxfVIS+QTMaAgQXXn7almBz25alTxxYTCSHcUtYjQWAD47p+4ZA/CBFnMhlDhPDrob+3eDzBvnEjrlOgYr7bZ7/AUyaPp0h0yDf+56b3Pd/c3ESvxXv0lH+bmxkZ+Asjy39Qm6pYOraqUUQ0GRFsWEjE4lCxiFixY4PZ3dE2ZBQSZ4NBB1NrGAixjmRiHvI2XdTyq2kjNiYefGHTqsaV2zcZExHCqkzAB6HQlUWdivE5Y2dq245/+wenXfh9DtzOawl/iDkge7js+tvmtW/Z1LR543YxYfwEJBOJ797w3c/PC1/jDRu5DT0pvvqd//m88Yo/WvryikhNVTVGjhj3h+9nPnFh+H6PWMhX9txfWX3nZbSt8IN/rl7MbRGDoleidDQBBiO/p91MrxslTho/df2LDa0fvG/0F19+NRjKgAc5kkewI/HQQvWZncVs4+b2XWwnbGFZCtrzoV0PpI0ZVd2IylTFkvt3Lv4tgcrt6deyUDiYvmK68fL/d01l7eD3vuOss65Opodd/Nu7l1wHwISL8Q07wkXHP/z29b/2U7UffNvZZ1057pjpn3120aYv9vqsR3Tyj8H0SGzdnemK9IOT6ocTFV0mZvjswTUeVDwmduXbOZvPjplaHPR+MEi8yqYx4EGOYOUKRDxzZdPg9zrTFixavfykF7au5lRlhSAiuMaD9jQSsMw7J88WybrKb3xvyodu6OHAOqIL5f+oBw8rZ5/edeeJ6SW5hxauX5bewwU2NpFPhKiyYbryZnLFIDpu4jFL7x+79T0v1HxtKw4wgTjgQY7YjikYAM50x88pdWZP2Na6Cz4b4bOGtBUkFMgzZuLgkaKmsmrti4nt9wEHFwcfkp0CmDNnvpw/f76cM2e+PAo2QWpqahLz5wfvCUdgRqP/hD3DzEy3NjyyKJ5OPj9+yHAoYxieRkQqSKXgkBGb2lqRKxSmnNY28pxXc2MDHuQIeo8RHU2V/7Fm4p/X79x55jObV5m89IUVjyASicDNO4iWNN4580QvOmHQ175f9+6be5pWzDR/wQIxZ84c0wzQEZst/zfch+bMmS/mzAkreMuX8/4I3XJOcdmaP10iO0o/+cdLz8g2L0+RVAqQAtl8DpZjzKkjp4hxNUMe/evmxy5a/LGf7ujPiwzA3Y+Ea29upgzApxbGHuM5Ztq2Pa3QRBSJxqAloeh6gO+ZwdUNIp5MrnyoruOPIHAPlxMRzwV077h8b94+YCi91/+CBXP1ggWv3Jz23/EfGLfz73PXD39uZG3DyR1b1xp2fYGYDRmNwHUKtGHndgyPVJ8wa8j0iYuBnU0I7uGAgbwOx9WZqw0YYtiWynM6vNbqndkOhg1KxOPocPIoFouoFVGMaxgGknhoMX1sRw89D4BTP/GTutPG2h9TtpztU+S5XW11dxLRbiCYX587Z475d/coPRxcvSoeGZQZIIPMqnrsu9KfufC8ubGoPctHZNOGLYUFdxBt4ACiyGUTIQArcOnmvP3He4ZX1Mxev3Or1eW6YEGABZCtaE++mzuKufigusHHA3gEaCYgc7TnIOXmFO9zNvFewXvmpsM493uuAHZBR+rGMhgT8PPh0RK9Y1ehg7p1kVkAllKANiBtzJCqBlGfrmpZ5+28CwDmLlggQOBBs5riZx5Tc1O+kP/x0iWrLtq+YfNNlWrbk9/60V9vOOY/l1TNnTtX4/UjSjgqwlMCgYg4Q2T2nhnT87nZEDA09tkLz76mvbPlfx577qnPb23ddN3wkdaf51z+i+HUe/aFwCbQbfQWtT77z4pEfPWw2gZio43jO9DGwI5G4QjDO/OdICPeVc0/SV8dTi8etR4kqECQyWTAmUym7yTs8NO3A1Y9jsT7P3Nz42nFXGHazu52sCXIh0GxUITQjDgkRlTXg+LqvgV7vvQyM9PcME6Y++Hp03dtX/n+e/58n25vK7AVScqRo0aOO/XUk752wSQ++T2/fvh//7iu/W+ZzNztfBRIkh1prxGwSoLOXHfd5Gk0dEJcJm1XGbfby7bdt3vlsswJmTbKXA1uqBeKxOBsNoeF/3qsxLRQzL3oY9MnTzn2fQBu6T1PElCRMtECWnbC6N8sHFbXeMyqPTtQNAxbKWjNMIJoR7YDk5zSsR/YMuZdtwLzuY9dUx09xpExY991f+TD7zWzTNGdzqRI+OwzaxbG9dkwM9kRiirL+MZQOUInZiZJTGAYDQgZTAwQEWtmaSHNTDkwl8Bekjyvq+jZi//6VGxVJnOu85oXXXhFa/PWjD3dbfG2bKehiC1YCrieC+EZrpRxUSmjfjGh7sUx8JsZYvLy5QwAXr5QtISl47FkJGuTicUqKZfV5pFHn0ZNw/KTp00fd/KFo4c+tu1nf7qciJ7pGbP9NzGOMduuGnbBmulzU1n+j66OzklZ5CQJQoW0uz+Vmv1i2+q7b/jZhPffTy0t+bUbO782YdxE611n5973xDPPsDAGMF4OABbse0+4mZsF5sLt2oL70m7800kZiXa6eS43MFkJanPyprNYSA3OV52P7U1/I6LC/jmNOlqM4ys3/vX4iNnzw90bd89yPB0lIrAJh+mMDhj9hAzOUNR+/xSW9ym7Bj/QMIHOHgi+74NgkIzHu+ecUrG8cMKd3yeie8oXDYdB/S9CxQKx2Bvc3tkB1/FYpSKABHzHg2XAg5PVlLIjLav9PWt74utMhomAn2UuWnrF9+748fs/8IErnnv2ZbF69Vbd3d0tKM+0s3Wb2bJ1PY6ffczpU6ZM/OOnr/rlxbd+lx55q3uSEKtl3r3j1tnH76i8rnt3+9sXd+zAhj07kGeXpVIUV7H0mOpBbxtbPfiEy59a8MPrOx/7zl3nZjadc85Vl84+8ZjEmNGjT7Gi0We37crdCwDz58zZdx44LJ+/nNy04ix7/JrGVPW0lrY8G98nIglpW/C1j50de9BYUz/tDDO2eiFQ2N+LqKNgFzFfztx9miq03PXYU88MWrp8NbSRDA7kiEWg3g0BJm3APlOYhnGvLZwRomCDH4dfGYAhsFSSJBN8z2MpQHHbSo8cOfik00856favffuPFxPRn0JDPbRFx2FVf9MZEd9x67q7s9C+R0LFAEXwckXEfMKQyhoI23p6QcU9W4KAL8MIhWIB6Ou++Yumy3/wrfWnnRq/oaaqtvqlpcvhGd+kI9WiWOzCA3/7u6dzzpBZs2Z/Dmj6lxBk8BbtCZZpi9758s8mnLS99r+37tg668llL3DWNswJizxFxPA5Z7Jo3dJltmzfETt93Iyrrmh4h/z9gyNv+Pu7Ltu6bdun5n78U2cPe/ShlVv//vevtgcb4r4bRiaTYQLhyap/7TjLHv/M8Nr6aRuye9DleBA2wbYj8IqaWtt2o9iQqxs+srEOwLZmNO9zXd9EAwl2wbMv+t/6hNV9y3MvLB70/AtLfWnHpR1LE4dC3UENw4CYIUiQ6mXf5WAj1Avv+b5sNwSAhCDDAUg2mlDEvkaxmOPFS9ZqIa342848/Uf/8a0/LslkPrT20HfmwBobumZL0pz0PNdobQLtcaHgaWbBAikVNXlRfBQNC3J9vAYRLfSv/9rCX//n1Y+/PPO4uovGjh3xybUb1qdfWvIyl3J59rty2Lppu5k+adpYoN1ihvNW9BzlDfG4Zy9pPK678rtb9mye9cTaZbpL+MKuSAqyFRgeNBvShqFjkFuyHea5jSvojNixl32obsiOHwM3r1jxq/YrL/tV+z47ZB8vN69pnshQxs8tvfi5ykjq01WRFHUX9wBsYCkFz2i0dXXAdZ3Kal8MA7B4/8atevMuVkDePHWKPK2ra+e0tes3m1RFjYqn66DsOJgFmAPKe5ABGdMjdr/v8gwE7ZnLGhhBfBUO9gQ/MwYQBEkK2mi4TpGiTqVat6VFj2vZNWzU+KlzAXy3ufkQd2UiJgAtM27Mi6X3L5k0ZuIJ67vadXtHTrMlSfjGDK8foZLVVcv+Wr/1L+i7dMYhpJwy805bBGDR1759z2Ozp8Wah9ZWTtu4cROxgZg0cQo8N3o7cLPzZim+vsa4Sggic+Kypup3tY/7xZ7W3e97cetKjUpbxqMxGDYQnoFlBDxBKElApWOwYkbs2N2mV25fa81ITf3oMStv/fvSSZ9eM3/+fBFMIfa/oTU3N3Mmk8HKuHn+hETlxspoYsyGbKuJKClIMIzUlNNFkzWFyOCseyYYf7s6kL6j8tjBm2Yg5RnkqKLhO/a0seP5iKcrwRBwHQ0TEokHIZYGWAchDfexaQiCIBHGLAwDAiOo2pFhBC5EgsgL/15ARaLwSy5lcwUmeOODCwrOHGKprEy3v8Fp+91oEZ95zsjps5du34hi0cOYwePF2LrB3VkbP3t5+GXbKRio7nO3y2QyPaXKTOaCu6ed1PTk+84Ze3ptTdVcQdIuFBIP/OD7Xb8uhw9vuVIukWH+QuTtS2dc25rd+b7nW9fr7riQOgqEIu5BtCAEhCIoASghoQjQksX2XBsmGG/q8VVjjlvKZ6z/MM31D7J+ggfT7RuP72pcWRVNjCHfwGgNwxpKSXgKyHoFKG1mjsh/v34zvrFr79Z7FCTprBUDggBmpRQABd+EeQaHPoAJIAkhqJcD4b3/p8BATGhBbBhMEmDA97zQ6xiY8JIKKWAJBcfX6GjvIO2Wxo1+x3UVRNSFQ6TOL4dLt8/++OOn/eLL7zut/pgPv61+3LsNUB2rSK7ZYbJ3/PL6zz0YBHkHftqyVwhDkdYlT+OPAP4S9qsc9F2POOqNgwmgRy9JXrXk7ddm2zo+++im5aZF54VKJSAB2J6G8DU0CNq24MLAeD5iEIhAoCAldXoOcr6XqjfWVLTOiQILc696r6hcz6SsXvG351N27D3KEJFvwMwQSoJIUEd3F0y3M/5Ue9i4zcCu3on6m2Ygy5cHNC9dTnLx0GHDSxWp1faWHTs5kaohacUC4gkOYzGY0COYPvQpCEwMYgKL3nl6WOWCgFIKUigYAnzDECCANTzfo9272+E7pZEnHj961IaH8VIZNnKY8fXOx4Ef4wzc8o6PXZ54+CPX5wDoEIqNQzM6pqYm0NVXkwcG5u0tIryFjAOhCgHx5Y0PfLmwveXSJ9Yv5axiQiQSNEDCWEYDYGJIJggDsM+AJBiS0ELAApi1IXIdC7HdB/0WmsMlUVJmsS2ljlu2LDGzpCCeMEqgq1hAySnWVXN6eBia9YQob5qBZDJBPv3zB3LPzftw3QOzZ898/8YFf9W783nE4ilhIIINgnWwSTD3yi36XFWBown/JlSnoXgsDkIETAZCWJBSQAgBwz4MA925HArFUkNDZXoagJcOux1CxGCmJoAyRP7DC6/vol4h2GE8I2cye339Wy7nCDYFoibC1y786+e5tfObT2xcxjuKXVCpGCWUBDwfKrydvhQol/ZsCLCwwULA1Qa+NhyzIhSDcnPGX42FmWJQhTmY6xpk3VllWtOxRCERjaeKOgdjgsBFKEUl12HHcVXME1U4ehqFIbMEUfGFY//4lWNHjStd9LEPfHTlqnXo7M4BFBCVB1qngUsMSrnlkGtvms7MMGESX66dlr8WXc1gQ4Z9aE0QwgpUm8AgJclxfOM6rqiotEf3TuwO00o4s/dNgQND5de8zt6CR6iBoj+/Yf777JbCDY+sfTm2qdDB0Yo4SSbYHmBcAykFWBEMBDQbQAf3mhlgA0AzyDdcm0ghKqx1T8s9D2Mu9LymeQdXqAirUrsrdL7KVrlYxE7pnIbjOZBSQCkJx3PZ15qSmpLlh2SOikZhuOveT7T5fsz/+OXXjnn69PqG812ncLwgIZhhAu1G02MIwaA/7WNohlgGvRChGUYivL5ESGzb1UpLl69DR3sBggA7FgFLglcyIARNx7a2DjTUFWcCwU09Aj0GBv3fnSRo4iYxl+bqz7z4izOqd/g3Ltq8JrExu9vomBJaScDx4Xs+bCFBxPB4b+RIggBIsDbQrg+UXCTZ4nGDRghExD+eGPGRDf2w3B+wktXiZ4uT7URnKp4chNxu1r5PlhUBSwXP8VB0HVRpr6KXTR0dSXo5kRJE+vorcTPQ9Kv//Pa0KVJocj0yZYJZIzVpHde+NvssXKEVy4Rr2zFbGV+WIlGOa2NpdnKUSqopU2pqr961q72xZcdutmwRJDY68DiCBAwb7N7dAX+0N6phWm20ZQnyvasYA8fhNQI/8tLPZg4upH+xbOuGsevadxorFRcQgNY+DGsIQUEz1dfwGCDLhpICnufBGB/xSAxwNNyco6cOHy8bGupffjHeedshL6/w6y6zO6tkRXciHocUIlgGxIAAPBg42gNpk9o/ijgqsFhhGEJN3EQZyhR+/h08f4Se+qlv33T3lIaG6i8tXeIbAktfe/C1hhACth2BW/TQ2ZFFoVCMzTyjLv7gEuQH7ONw/WbAJjmZmxonvNxw47pdGycs3rZGm2RU2oKgDMM1GqQoKOezgScBXxKUDIosPgMkJIxhSM+YCY0j5LihI3dsGyo/de/gTy8+XJjNBu+5LGFMZ1QoqKD1DALBiCCI94wGWMSDroE4erBY+/QCKBNWb5pf8/LcOXiwHLRjh/Yt61nLIgiwEGBIEDRTIK8sI/CcArW1d6JQKNQfM7Q07EFg9+FWsv5P20YY9py6/nvjz1l1zPc3bd9w5nNbVxo/bkkQEDGA5/qw2AARC4YYHhiwZZgrOiAAERWFLRVKHd1mZKyWZk+Y2p2vUZffOvj9iw7POEJg0rAFjt/+kV22siDCuqg2BkSAAaPoewCbRKjqU3Y+fBQOTPVUb16bq29iZDJkvvzTe3OxqIVYNEIcTO+RVBJSCoAIthWlXD7LjlNKWyjOAPDivmnawHEwvY6AD+wn6bNWDL+mZVfL+QvXvGwKERLxVAzwNbTnAb4HJSSMBjxiGGlAhiBAiAgBYQhCG3jZHNeKGJ04fgrx4Mqrbxp9zu/LIkKHvpyCbhqIDS9Dp6UUQIDWDCiGFBIGYM91Ac1JGEgm6HIU8W9P2mBraklVpt3q6ir4vg/XdQEiGBNcJKkUfF9zR2cXpJU9GQBdfXUPGHDgOAjjCMqz16e+uXbs9zt2tn3w8VUvmZwFYadj0DIQpvLJB9kS2iK48KBhoA0HEBMNxFkiaSTsnMdVWuL0iTMoPqLu5utHPvkL4rBtfJgVQYMA6EuWdIQQMIbhGx3koSJo4HqeBxht73/f/20NpLk52G22FKu2JaIVO+rr6mCMZt/zgNC9+r4PpqCJ192dhWB/6nEX3FbNjD4akgNHPzXogCRh7diPF3fs+dzjq1+mPaZIImpB+z58x4PRDC0IbFswloSPAEElQIgKC1Em6LwDnS8hxcrMHj6BK2vSf7g5ff88UCZnyrP7r/Ewhk1P4ZwRtgXCW80M1kxYPln8nzCQcpX1ztsqu22renV1dTWkFCAJSBHEvUJKCEkQkqm9swMlx5k0a+rwk4CBBOTgwthgruNLz/z0gviO7LUvbVrB24rtMHFJJAl+0YV0CUpYYGHBYYZmQEkLkiQsKMSEDWkIuuRBeNAnTpkhB48ZcfvN/NdLuqt+0gnGa559EQiTbt+LsA74eqWyoGwb2gAEoohlg4QgVM1RPab/akl6U1OTaG5uxl55t+Y+t+oDczs1H0m/ELxcM/DqnK5lNs4peaa2ValE4p3a96BZIBJ25YUk+I6B1qBcLo98oZhOJVR9U1OT+Ne//iWamprelO51c3MzFixYQHPmzOHwsx51EJNyOfcrK/734uge/smzW1alN+V2s5WKkmVHwvhdQXDQvyIRYG7KCDohBGJKQvsa2tewIfTxYyfJ+rqqh562Vs7rmnZb5xEaDOvpaRHICrwFgY0JMXvBH0hSICYHg5/VvQvE/RhI8MYymYx51a5y5o1MZjM9L3cwtDjNzU0EkCn4zz4VS0QulZaQruMEqpgkeqgwlLThazZOyRW1jfaI5isz5s2EdvR1zY+mKcL5PF/OJdKf23TnKfGd5ubnt69Kv9S21VA8ImLRKAgEbYJpTg5cACgQfoIvyrxGAJugGSgM6Wkjx8kRjYNefr5q06ceGn7l9rJ3OhIxYDAoBCWWU1obHWIzgo49GJBEsJQEwDngQa93l1gdYPfFV5t+fXLMjpyutamCEhCkEMymSoDZsGY2hg2RJpJ9t45NPx+RpCBS0jrYII9ApI12pFHZfCH6HBE9vP8O0cdOzJlMBttKVYuGJhKt6VRkUL6YDWyDAWM0lLIQiyfAJGj9uk2oqqi6ZN7376723EJJCEEAmXJFwxAM8aHt5OH1p1deYcFMMnwuHwzNRD4HqGO3RKwZim3P4zU/mPdfdxKRezQYSVNT0CX/6PbfTKzdIX764ubV6RVtOzRVJqRUCjAi6IATwh4DQwQy0pAGIBbwKRilLmVLoJJrZo6YICcPH71pd6rw+fuGX7a97J2O6BtfPlkIHylPa5jQWk04b0REsKUCA1kQjMHe66z6sowZb/ttxXnvjFyXz7ZfvHbj5lhbR1cw/ipET1RH6LUVHKCz1p9ICRPA+0yOUs+SYsN9Ph2BkUokMHzYcPfbP3jwxvv/5V7zwl/fVyTq20jKwMa7/HGbL4+9uKK+rmbQrtZOGO2BSUEbhiUtSEvD+B6tWbMB7W3ttdVVqUuDVlKQzFBfyc3+Xpypz2vQr0gLlRG+DMD0YM6C3U6DtYFlS4wZPRJNN9xxzrqOIV8PNMXfPNKGcq9j7s6/Th233fn96u2bpy/fucn4cUtalg1iBHP/DBAJSCGDO6sZghGgdIGgiw4Ge8ZMrBsupg0dvae12v3EL8Z94pkjbxyhJGHVaEW7UFXyXGgE708zQ3JgwFIqQFB2r9fpw4OUKfTn/egv1+7eufVz9//tn+jsLGiDMH5k0/No6lkQvHfFH9ICMaGB9JVg921sUggYbVBbvdJ+73vOvvKc04b5RJjXi3Shj5dnIiLf+sH8TVWVSYA1u74DqQhEAsYYaM2IqMCZbdiwlVf5rgkwQWXR1L2fNfg8+8/EB2dvIomeceBw1HH/RwSIl5APjk2PowIZKBJgYyDI4KWlG+iUU0++cOLU1NiLrlr40d9/lza+GROFZe81i28bPmmNuGV9687pz25apf2oJROJBLTWML4PYQAIgjEGbII5HWkIMjQQEKCY4DueaYhViePGTm7vSvuX/mLcx//FzOL18pAj4jW2NibqaC+YBREiGJMI+zCKBAjBRF2fcPemJhZEZK74zq/e0dm29ZN/vvd+09lRQlV1nVRWJCyH6nDzop49TAChkDf1HwP2YyD9/ZKE6CvEgtY+tOdhd3ubufdvf8P7L3jnpZdc/Ze7iGj5ARYNAWAh/K01NZWIJWwqFAuIJxSUisD4DCKJ4L4SkpWVJCwpgXDkl17F0Mu+rRx70b4GQkQwIdqYiCAoWDyAgKUiYPbBRoeTwgQhAONpRCIxuJ6LzvZ2/sfDz/jpykEnjBqVvBDANc3Nzci8kbkfB+OyFZuvqDpvafrmzds2nvH0huXaj9tS2BKe1kCo5iRIhNFBEF8LIWCTgNEaQkkYbeBmC9wQTYkTR03yizGRuWXKR+8KjeOIG30ZFTFp25QaXXLr8vnC3rEJDjZ9KSRitg3fku3lslJm/zJvuW+gRPFjO1t32z6Dk5VpoSIxsFQwABDiZYwwMIJ7fW/AAn2fsp9TCLCQfZ4mhINopp7vfTCkZSNZUYF0ZaXo6OxEe/uequpo5weAQI/8QDU0j82Oiso0EokYad9FmVwhtEhoQ/B8AyFsCGkBSgJKgmX4vqTs//0KAS0JRgbYHt3rq0cMnxisBFgJaCXAloSRAp7WYJKQdgTKtiEtC0w2hBWDUFFYdgoVVfUEsmndhq3GlDrehhFnRIOFxG9MI5NBRBnDDPGf2ZlfLXXm3rd0+3pTgC8oIoMNwNM98zqmXK0SgUclZnjah8cGmoB8NstJSD5xzBTPbqz8xo9e/tkvm5oOs0t+CEeDXZnS2q8slIogEAkR0ErBN4gKRYoEXOG37195VXujGuIa1KS0W5rW0dHJ6VSaXBcQQkFz0FiTgnt2yCC2473UN4f6+Vgc+B6Xd+5ymmIC8h9AImLH4dtxFPIOw/hTANhCkNNnwh7WqHOO2RqPRYuVqXSsrS0fEEf3eL7wYYKCqUN/35mS8lcSAqKPUI4JYCP67b0HuT71+reAlATj+fBdD0Xfge85gZdBcF0EFNLpCsTjSRTyecp2dQuvVBx5xrFvq124eeG2cD2+7sbBzUw0f4p1+ZJ533Bbu698asMKs9vNEtuSCAyhDQQLGJggiyLA9CLM8AAoJcHEKOaLiBgyp06dJStGNvz46vHv/RGBkAnYR18fAwndQSXSadfLJfNuCUJKKCGhjQEMcyoap6gV8Urk7g6bCa9sFBIR2tBWsuzohuqqCuru7IBbciBFML9tSRsB/Vpw84LTgoQFyQoC8tBOkhCkICEhy1/3/36f/wQIEsYFSgUX2mckYgmCiKwE4BrDB5zhWLx2/ZpoPLmxprYqqCGFE4g9k73hIBaBIMPPJ2m/EzL83LLXNQj+LdmCNH2dCvAFyCMILSG1AruAV3ThlQpwSlkuFbPG94tGkWciNowSbLRXMqViN3d3tSKf3c1Rm1laonVXy9auA+VpRzY8YaIMmW9MvvqzssOb9/yGlWJ7ro08i0nZEsIwyDcQBhAhbVvZOHrFy2BLQrs+bM+YM6fMknVD6++4e9yya5iZ5jXNE6+bcfTaIGNGTMw7pUjBKbK0JAkhQMaAtOHKRAqxZLyl1SpuLVc/9/cgPG/ePJHJZLycr35RV1v1PmMcq1jw2BJRgrDCQo0Okkk2IBYIOEcC+hFDuqevQL1L0OjvZ70rP338BfVK/sOgXiig6JbQ3tZmKtMKFem0m3fjDwDg5uZm0ZeBlBkMn/hNZsuZP/nTc1VVVZOFFOFgzr5/boggmcBGl2OLHqYUCr0dw9+/0LH3s9B+7i9M8lXIuGI8D67nwXEceF6Rk3FBQwfX0ciRw6m6pgLRSBRCEPLZEtp278HmLVuwbetmAxR4zJhBpKKR+1c/9evs61IGfWVSLojIfL7t4Xfz8l3NT69bZu3wuo2qSAhpBd6SvYCvjHqXKsLrIMIUkyTDzRch8o4+cewxcujQwQ/cNLnlkg66sov4CsLrWWxg0NVEBssm21YRJxW1C8f4bIkYERHIZ8DXqEqmIBLR9U/z+u1AP8yKmUwmrPg0P3rF9SPvevc7Tr/4iScW6VyhC57PQZggqSfmISNAUKET0jBCQ/C+RUjeL2HdP4ntj8qASGB/5kRQONyvDRoGVdKZpx8vUlUNd177UNWLr9If4Lvumi/nzp3rUyTxYiKR+A/mcik5aGz0vLlwzNlzCmDfgzFsmJk5HFEEyvxbVC4eYi89RO+iBPdYR7liAgCO44CIkEgkaOSEsWLGjElIV6XbYxW1z3DEflpL2a00ke+Who4sZY8fPbZx1o5t9YlIVIghw1IbN7bsuDNol76+8Xq5Sff5rQ9+sHFr8b8f37y6ZnXHThOtTAplCXA4cGZAgJLwwxssOFxQBgij8WAR5h0zY9h4OX70mJUvNu7+Wgd9ruuNMPJyiXds7u31knlitlAIct8wN2JtIIxBzLLBUbFx6+jb9vRs3n00CgP4FmXMpsI9V46dGB+WTKXPXL9+G7q7cmEIwnvj5J7FK8AwgQcJ6ULDQtdeb9Gn0ZTnzPvwH9RPSsKMqqoKTBg/CtV1jX987iXv61h4ph8GS/0umrLgClN8iRBwIpaKGF8z+wEHtgYgwWBo+L4Hy7IRT6eRikcEw4cgDSlCL2DwCq/HAecKOMySeqp7HOQ1UoiernF1ZQXGTZqAysb6tXZF43fb2p3lN/xo5FKsG78vW+JnX4hfNoMmHTOo6hjJ+YoNrbue+v11TeuI+uXWOqIQkk9u/PNJDXtK1y7btL52Q/uuYCJQCfi+CapwzICUAfOIYQhNIVsMQ8jQwxiGdDwztX6EmDp01LYtFaWv31v7qRVN4WDV6x8iBhWs09XEcV6uOK6jkANLIsMGZAQsIWERKCYj8CJmI2iF27tJ+Io+SJmZ406iHdUXPnPBZ2fH/qO+ftBZnqOjHJQlQAYGgsOSL8BkiEkIFor2cvXst7RF2AMLc3MyAAuNIFHuy7331fQDkynKWFS1l9i697tf++/5wMJS2GQ/4IJZMH+OAQFb1urVlcn0ntqqyiG72orsOh7Z0Qh8+AF7I1wUCnmMGT0ZJx5/nJ9KVy52S13dkvKsyHfBwhArZrLE3vTNANKQZ6koK1bCsIbre9KwMYIl7MD3ciGvyXE8OxLPUWXDspW+fe+fPnPG4vJ7fP/vvjB0QsXEQSWpU7tr2tbcfuLsbTcCixCc5QtDb4RxnLfrZ6NH7OL/Wbd147glm1cZjkohIxY8E45JCNGzaWntg4mgIIP7ygy2BIzvQ+eLZlTFIDFr1OTdO4bS53497EP3NzUdWdHSA+fnzcggg0YveWq2kKtpc7qNESx834OwLESFzRVxm1J2tJhNuitfETv3CTUJjaSdqPu623ETgJsO0p0dRtbY3+Rgcz+LYK4AFuh9X/MgFkz4KoXC7lxDWnak06khLXuK0H7AMimFhAAHWBLjm2RciIbG+lV/3nLme5bcqFoDBNGr7Xgs8VkI/BIGIL33lecLzOoQWHSJv4+Xmw95jvPX6cdv1Reg05nlZPNTu0tOjZC2Giomb5+36q9Lc7b/rwf5pb8sH5PZOnf+fLGASL+OSQdliMzonU31szuG/mDr7q1Tnt20UjtRIdkSQb9AyrCHA5ievCOIJwQQoKVJwnc8iKLD49IN4tjBY7qyVuGyXw37fw8cCtnCkcg/BJEBz7HlC9aMPW6BC8aDsBWUsmAcDeH6XFdTS5Go3bbO6drR19OoflrZPaOvzc2ZYFb1VQBHfHjwh34e028TTDMzNTeDAoTrwb5mkCcs+Nnc/FXf//2WQY2NU9dv2sOe54EMQUGAhIJmHXBldbUin9seH2aetpZAlz0a7dcL37/7r/HLQGeQ9kZhDMzVvCjUHyTC/LvuknPnztWz5vxx3EmbIj/t2LXzlA3bt6CzVEBnIQ8IgUg0Mm5odf248bWDPvDB5IzTx7145SXrjp27+0hLRvfukgsiPu6Z74w6d9eUW3bt2XXu46uXmDavIO1YAoIAi2jfbIteOTKjpILWPvxsgUckq3Hi6MnFfMxkfnz8xb87ANrhdcw+CO9b//ZpvmeO39axhwqsmSJRSJLwux3EDGNodR1kwl76Qv1LG/os0R9gUXEmkzFh6kEHPLFvIeP1PAOU8QHa8P1cL8NNAgALZS+tr6tGxBLk+26AgyKCgARYQJAUuXwOpWzbiCm1m84Nm5Bh6E/hiVecvQFZjL3XZZ9rYwx9eO5cfdrSPwx79xLrmpY1G0955Mkn9MsrV+gdu3aaro4O7uzq4K27d5mnlr+kH3z2Ce7Y1vqhi/SxN1Us/lJlhjKmiY+wFBuDBAlmnmW9MzHj262tbecuXLbI5NmnZFUFpGWBGJCgoCzau3QSfmIGw4pE4BuNYlcWlXaEjxs3hXRD8uYfm2/+dy89xjccQzahWH1mwfGG7sp3syOF0ErBCILreZxUUVEVT3udKTy0Bd/bTa8suRwUlpb3O9/soz/jeZVyeFAPd7R8KZWMIRpRgo0fJM/GBMhOEhDSQj5X1J2dORmx6biwhMwHd52I+7hePWcgN9akTtMVmdZtuz746LLndd4yMlZTIRNVaVFRW0XxqkqqGlQv7NqU3O7n8M+VL5qW3W0f+aI4/VfnbPvpsAxlzBHTK2QQByAZ+sbaeV/p3tN28RNrXtbd2iUrEqFYJArbEKThHmiGDPQEw64U9Ug9uJ6PbEc3kmSZ0ybOEsmhdb/5+eCV19HJ24qhR+U30H0EM/LzT4zFHMzIugUUjc/CUjBE8DRDG82V6QpE0onNK6rzT4Dgh9qGfKgGgiDcYtFLhemoO0PxTzpwSxXo3FPcoSxViEQVAMNAUJkLlokECQUmC/miBwi7DmgSgug1EwFxOLv9/q2zZpLrnrN42zrulD5xZRSctMFxCyIZhUsGRe1BxWNI1VdTt9T0z5WLdHt39gMnFkfcWNF5RVUmkzEH/qwHt9FwULExX3rptrnY2Z15eu0y2QlXxKqSRAT4RQfwfEgOWqNlHykCOqng5ADD5jolkKvNyeOmi4ahg++9Y8jWK7oqr+wwh0gGfuQCLCCZnJRkx68vdudZgRCRNiSLAF2sGZXRJIRSW/4eX7oJ/dxgcTA3Ngi3yISQCwXAAs6IArAByPBUr/NpAe+KBK97RjT4Hlb5PQThYP9qsJnmQDJg0aJtL9tW/PnqygoQG2btQykZJOzMiETiMJrQumcPcoVc3eSmZsU4ctHB5G3ZD+cLnUO6TIF1RAhfEFzB6PRKaCvl4AsDt1gAOQ7ipBCNRsm1SPxzyQt646r1c760+fhfT1l61TAi4ibmw/YkTU2BcVzy2C3vSnfIm17avC7a4mYNxSPkSYIvw4EnSWAJuMaHoaCCJUGQJkDlSsPwCwXA9fUZM2eLkaOGPvVIdNW3NqQuaW3iJvGmzK+E+VIul2svptU/GlLVZJcMy2zRWDkXXnvWNMSqeFT9UJOTeAa4N0v95Jbq1YyDiHj0nOsq5p467QTL6/oIGVMf2INRwOc0DPkgZs0sDy9aOpTDCAiAwpCWzMc1Q5OEKrlu/MmNLYW7MpmP7WhqYvGKkVzqgb53nfP2BYsrUokzLEVg+CCosB5GEELBI6LubA5au0NOjD9ZuwLYcaSwT0o76XwxD489JimgjQYpCZKEMgOnLQQsn0HaC6SkpaCc74pnN680yVj8grnDTszdxF+/JEOUPZzEvVxN+vj6X51auz1284qdm+o3dbYYxCzBkqCJwZJQLsJzGbWmgwarUgFdp2CGkhJeyTXTho2X44cM37FqWPZrj1VctrSpid+QXkf/OachItIvrTz9gZMT9Z84fvj4icu2bkR3toBaOy5OGTMV0WTy4YX2tj+AVrj9kYyrVzOOj119+6xRSX1Ly7ZVx7fubhOe44PDmV5BgXsFCfjm8FzhIf99KMsWrPmgAWcrC7VVFR8cWlP1mS998w+XZTL0QF/d9QULFggA2iJrRWVlGrGYDW18aOMHwz0m6JAbzZTLFuA7paEp1TodwI7eMwKHBwkKHq81O/B8CK0hFMCsQYbC3gLBaA1FQU9BGx8UsQApoAWow3excN0ScyrMRV+gU5OPrx51WYYu2XAoXelyl/wDLb85Zcz2yl8t37l67AtbVhtKxwQTw9UaYb0Cvty7jclwg6CwpGdFLJiCA+H7ZmL9MDFj+LjdbVXmij9UXPj0G1rO7deJBJXYhyfR0sEv3HrJqOEjv91QWTuz5LnphB3L2tUVf308sfuahWMvWc0HIIZQ/dXEiYjPbfpN44ik/7NFLyw+fuETz7OvhRbSJu1zqKHGEGRACGDahxMFH1pGGVIjhZgVEeJ+iBlOIYspE0dNOucdb/vdpZffMZfolWqw5Y66ZUW3JhIxpJMJauvOA1LBkhIsGAISviHK5z3jljxVWUOzATxwkKzv1NTURM3NzWXgAZqbmynT3MzNAZwHLP3tcakQZ0F534dl2VBCwDNBh5qEgGHAC/sNQvsABCwIWIk4ZR2XHln2gjlbnXjBqYOGyxa+4zMZohY6CIGe8sJ995Ybj5m2veLHqzZvHP/ijg2aUzFpxWNw3RIYBkKqvVtBubHLgE0CSghAG5ABTNE1Q2saxQljp+bbU/IrP7v1/X+YP3++bG5uZmZGc3NzzxhCuEHsv2nwfhvIwWw0TOUueab5VUr9we/+d/anH63YfMVLH6qfPbnKt0btMU7Lr5K3P4HhC4p4lTFmOsCFpKt+uuC6XRvXfv2uBfdpz9giVVFLIBWqMmsIMiGkguCzwOvLtdaLAZxFT3ejrEGY7+4ATMF/26mz1bEzZz714u66sx66+VyHe0Hgy0NVl3zzoRk2bXrsiWcWp9Zt3MoyFqdYNAHNwZRhd3sHJHv6XW8/SY6fMH7+d75hPkaYq/k1sL4Hmi1Cf/2pn84RWXXnIytfpJ2iBCsdJ5ISboD9gpQygOAYhmDRM0glKQBY+lrDyTtIi4g+ecIUOWzksPv+lt7xpUVdN2zjcWvd/m52uddx7KYfDjpvz4hbt27ddu4TG5drN6GkSsbAvkGxUIAVUSAp4BkdgDXLZUIGJBMiJMC+gZ/N85BkFZ08eXrJNEau/MHYj/xYhMNhR9vRH1bvYGb8VV8VKyLiY069tpKzuXM2bdjBUStFVclaUpEkjM9B7adsIBQMUR1+Dbh/vO++vw++N0QgE2DAekbR2SAWi8D4Bblu4xYeOmLQrElDBs18EHimqamJypp+ZS+wbn2h7dipse5o1Er52mOhDQlB4RCVBEjC8Uq0u60Do407fvAF0cod96ANr5qIzEm+64J3NNhRt9i+TRYjFZGqmhOGpNaLWGswTw48Xalffoeoe3ZwVd1JLa3rjdAxMiIgbBY9Kloh/D5MiIkBrTXgMyKWDUoSunIF+a8li8w7WJ53/piR/q5x35pHa8etZuY+jIQgiJj5Y1XvXjG6qXNXy7kvrl+pfZuliNpwtIb2S5AqGI1lbWBBgMLFbnrtx67rwRSK3BhP84mTpztmUOyqH4yeewsAGGZ57iV/HEqJiK237DDSU6yskicTDcJUxiKwgyjD08xWl2/yHTkDRBAFYCxJlnJJSJulp1lImwHAWG7PBfdEQeSKrmfsbU6l71atW7OkfcnTd7ceVLjFTE29PBrh4LRbVJ8bNQGjxk+K+d7uinyhQJYdYc/X0ORCkIXyaLrPDBlyrGrjgw7Fg9BekbT9TaufQVwwiUCMs5yDlDXTNQOGIUiR5xfhuE5kcNwbAeCZFVOm7AWhk2Bm0Mi3de4+blp0UU1FxRBhADIU5lUAS4a0FHxP0p72TpQKuZEfOjkx5KZ70NYPqTUB4EGzPlt70XtmXW0Rv8MpSV+NiedkzI4VeWflsJi95+0/v+ehu9a7P35i0ty1M9b847/HDxk7Y3uxO7a7WGBfg9iWsCwL2nEApkAJK9RdZGNQll71AUBI2NEofL8kXlyzQkvPnP/J3BDngapLv0NEy/bZGZlJkGBz9/TKy5ed//Xcjt3/8fT6pcaxSahIBL7W0DDwKRxs8gxkYJYwgqHZQIaDYtr4cF0HERJm9uTpMjGo9rbM6PN+AoKe+8U7p44dLL7peO2zpVJCVNo+jAFkjEE5SaKoAkBesJtyNQwNhw5GqgBIEgHXQ5G1ccmAKSCzECASIBYMZkFGlLRucAUKteNHnflCVU3dpxf+7Zd78GrePRQ3OtRRZdVf0LXLyeaOiUc6E/E4u/5O2NEERIhMJRnwmxoTGIgUAUMh9bHj9+0ReqpS4a/FXtwCUUgO0YeB9DylCI0jGOFCcO3g+y4LC4hGE7ooI60AMDnUQiybXjOaaPPCT5TonHv+VVtV+b6IsIiMBLQEGw2jDYSlIC1Fnd3dXHBKlUPrMRjAkt7G1ivppUwmw+9/98zjLel86sUXltrtewqIxFMwkQiyTgHCoqGnnTJ7xocnTWz/PuH79/y19M+LJ4z52YlKXPbosue503PBCuQZhhAKwgRMIEboUOKaA41FBkq+D6UUhFKQyTgKnhbPrFpiToWY+x45KvfCzsuuJKJWAoF5niAiYxj09Rcvu5R25q9YtHkNtZHHiCgiwTBGg2RArqBDaL7lB97DFTKU4A5yTc8tIaYsc/K0Y+WgocNXvOgW5oOg53y8afjo+tIdGzdvP2b58uWIxaKQUkF7HoQMdIoD8Bb3wLWD+6fACMRWtQi7F+RDkw/DBgQNQRLEKlhjWsIiBRgfsZjBzBkT0iNGjxgMYE/vSOFIHqqvxCbcgbrPnvmHu8aMGj5j0aIlOlvyKJ6qIZAFYoJB0IWWCDTIGYde5WWBfYdGQj/ek4f3gjRRCKsPcV8gliBDkACIDVwvB9/L60mzJqm6+ro1S9bLpUFYtZ+0c9AvRN6VqyO27dm2ZTnaZxHatzYGQkgIIVB0SpzPF6hQ5EoAmANgQT+fxXW8LFvI72zdrVau2Mgk44RIFMaS5LlZk8120gfPj13+nz997Nmfv/f0hf+95pmr/7OqLvH2SbM+/+TGpWaHk4WjQYlEBFIzfMcBa0BKCRWyubCvQyYWDVYSnpQoCZ/ge3h09UvmTGvWxRl1Zmrh+hE/eGTMF58nyhjePij+5S03fY5Kzjce2bgMLV6erYo4FUpFSCGggwrZ3v1KAFpyMPMBwIrYcN0SSoUiEmyZE8cfI8YOHvnc0qT99bu3FF/46I23Hz+G3R88+8zSY55ftMLP53NCSgmA4PseiASUFOD9pucCzEEwQk0ccvcS7x2dIA4ILDQDBlAyAkkSbq4bglxzyskzlRWJrd/Z3rmrd/j8BhhIKAPITOec84ObZ5/ZcOopJx573t8ffsI4pZKRKkplDTlAM4HJcMCWHmDZ+dUdCIct2L1CJf25nX2SEhIc9j+C0Io4ROGyBrODCeOHq+nTJncV/OQ3//bDM/f0lYSVL2TrzkGLa6taNyXTiXGFtiwbNiRCMjElFYxUKBZzaG9rx7BR3kRgrzLvPg3IsKtNRE98+4d33DlxypT/3LRlj4nGq0SiogYdxRw8kZTbW9vNE089VX36iXTd+V+6+91/GX9i5+8e/9k3P1E1gk42Uz/3zzWL0OEU2EgmCAES5ZKq6ZlBkUpBkITLPlztBfmYRVCpCHVkHXpszct0mqA5bxs8qkG693zjH9Y/V35x69suSuxwr164ZllyY6HNiHhUaM+DbQcw//KtKA84MQEO/ED0FAKSJXzHAbm+nj56shwzeMSLi2XxC/fUv/u5OU1PVY+tzf1s8YsrZi1askpbdkpVRdI9Qqkcsrf3BVKkHuqo0DYDYj4wNEgAUskATu/5MD6glA1LCuQFOJWUcvKkyVlXVHzzH7//fOsRY2E86DJvuKX/4x9fzw85/g//OX3azFvr6+vPaWntgOeZnk5lMEvogY0ECXkIiPe9hIX9GlAfE7ia/LCUKcIbKkCGIQVQW1OBxsa6Ta6s/NpN3/rAX/qrUJTv1e2/nNV65bw122trKse1tnWx1n4QtoTpv5IKRV9ze3sHhC4dj7FfiGQyfRNDNDcHtBIF2firuoY9H6+urU36nsURK0YVyoKIW+jOtYsXXlpmUso68fgpx/3GPmP+xxecNrcj8+hvvvzN6sbs28fN/PJTa15UO9r2sEjFSUQtMAWew2U/UOilILQVQsBihkaAH7OjFgwptHbl8NDSZ82p/szTT0+M/ckp8fcv5Za297+8YV1y3c6tHKmvFCoagS46sEmADKDMvpPChggOGDISzIuWsjlwtmCOH32MnDpi3OYVce+L94z50HPAo2p8ZPv1a5esmfX4ky/74JhKJhJQllXmVwtGyExIWtHH/HXPGHN5ujTEoAbAtUCu20iG8UMiOjKIxaNmyqQxsqqm/snvXPHRB4KXyrxupTP1apn/b4m2YkTT+d/6winnDB3a9VE2uoagNMMwDPsgrQBWJIipzLa2TyktGPMRr0zgfRaCwzHWckWx5/tw2LA8tUqC2RiFKIRQrNkErkQwPM2C2AMiD2/pLs3/bdNHth64fBfAUTIZ0sq+a2NtdeXbpNgCz3FgC4VQYwdCKQihqKOjC16xNPGD5xwz9k/rsLyvWDckl8ZfHigtm3Na7dIhg4actGrlVjYmRxS1YXwHQlqIJSrF4089ZxIydsHUt0+94wMTf33Zn8/8xNrvMb5x+XN/2nLaiEk3Pr9tldrFefbAFNDnlJGO5RjIQLCETUH+ZXzA91wwAaoiQV2dWXpy7VJ2bXFCTTxxwsbNm7GpbSdH0ykiqULZJBkk3xxARsqL1A+DABkJ4k3jaUjXNzOGjhfTR07YuLEKl8wf9aGngTnyqqY917VsXv/phY8+oy2VkJYdD1SjtA/P84LScEitw713OaaejFIE5FkhIhg9RIJcTuQ54NkCA0Yb6FIeScunESOGwPHtR7lnQI/eeAMpZ/7hYitd8zXcC+Be4CcRIE1AwgArfGCnBDqC5xnax3NsizNQoFf8bltr+KE2ARgZfkX4fayPD1wkTJ6iqmLDJXUVGdXVQDvQLrcxVm/ygQXF3p3ig8qBFLVUVKagFOBoBxaiMJpAsoeOkop5B57rNQxtrBwDYPkBinJY9+C5jnrbH9cObmw8aeXKLey7HpS0oH0DEZFIxquQd7V47PlFPiu8d9KUqbHPfvaF839JswvX44M3f/upu1InRKZ+95HNL5s234FWFHCkKwtGB3wAUgloxwcxQUkZjEFrHxQNOu5WRQpFY+jpdctYGWbt+yQiiqJ2BI7RKJRKEIJAJGGFoRU47JoTwRgN25LwCyW4uaKZUDlYTBsxobW1Al+4bdQHHwSAK+ZdeGF315avPP7E81xyScTjSRKWhGENz3MDkjghIUkGqCTdq5/XM3uNgA+gTB8V4kHDue9Qt4NAUkKSgKNLKDlFc8yEUaKyuu6fT6zN/1IEc1yv65DJq0qwUc/wVKC8xPwlZ3+AFMq1um0HeKID/Q6b+/l+v2PFQnQcAEJRzgkO9sOXSrytIh3nVDIm3KzLQghS0obnB+QKvqepWNImly/EG9JVpwC4t59kkOfNC/BfLquFQ4cP/ni6Mik7OksclWlSxPBdD4IJqXQ1CsWceuSp533N+h3Txuo7zjv19k/c98SFHd/p/M2NVw3//KjTUsd/+h8rntNtxbyAkqQiKug36QBmY6tgss9lDyAJGY1AizK4MCBt09oEIKCYCqtGPowAmCQ0Aa4xEBSEa8YYkGXBIFB7ooIL057lUZWDxCkTjzW5mmTzz8e/9z4A+GbTnRe7pR2/eOLJZ6ilPYt0bSMJOwrHLYWeIeCcAgEcCmoTyT5iafTSuu8d5wVsg8wcNEeNgLIUSr6BEkTDhw4xhqp/tvC293S+EXivg+VWD9G8ZcAz9+bs6XVyr6/cx+94v7871JP7OUGhVMMhXazuorc0ErVzdkSR55Rg3KAyp5SCpSzYKgJfM3d15SCEGQecoYToD/oelMdW77AXxiqr1tQ01qBkXPaMC2gDoRnkE1gLKCsGFatQTz+/xLy8avn5M95Bv//s5fcOx7kPOj+bkvha5aAhPz9j1HRZxzHEjGLjA4Y5pO7UQeKrJETEhlaEknZDqYEwlg/jVCmCXJEpYDvUVMZTBbu0BsOBBkctFLUL33NhGULUIR6THkQnj5qqdUXF9xb47fMB4PPX3H+iz90/eOKpZ6PbW9o5XV1LRiqUXHcvPdL+YzEccg/v85X3A0cEt5HDWI8NYPyggkUQ8FwXruuYUSOHUV1d3Y7N27peCh7U/Lp34Q8VLl0ekutnOIh437/Z/3e0398d6kn9nIfWxA8wPMCiDfmX7Xh8VTqVgFMqsG/8kGw6iMEtywYbQS2726CNP3bsnHOq+pNny2SCab97bj53vUmk/1w/tB5aGHjahWENMgEFDhkBaSwoEYVDlnjk+Rf0c6sXn1tZk7/3czcuHtJBZ3d9x9rwtbrKQbecPfYE1HMSXneRQQLCskBKwGMDV/vwTUD5KmQZx8k9MgNKBwBDFSbiPVsJBz+XAakgfEsgzx6KrgPhM3R3gRNa8QljZniqquqq6/5x0zU7Jv+/tkt/+vAFFZH2u55+4cW6JavXGbIjwoonwhlj6sUzdrCn2VvP4pDdOfxajpsECShiFPLdIHYxbdpkxFP1t9/x8ws3MjPeCALvN1TlNpgnb37dB5MDsOCBQWxl6Pt7TlnwQk1d1XEBriIIObyQIl9JC1pKtLW1o1gs1Z0xc2rFugX9y0SvWBA0EimSfLKuoRqpiihp34chCascdvjlhFUhlq5F0cnKfzz1rHa0N/2UWfKOT37yno/+esgFO64BvnDl0/e2nDxi6tX+5iXYWSiwF2WyiCBkQJupfR9CCERkIOUQ6rlCMPXblaKg8wBjNHxiSFvB91xElAUq+lylYuaEsdOkXVV983ePe9/1APDp7ywclShu/cFjjz85fOWaDTpZ0yBjsQRKvtcziRlsGoeyXikURmOwMEGPi/Zug1JZsKWCMQ48N2+GDWsQ9YPqd6xrVb/FAYgC36oGUtZDe0PGdjOZDHqRBPT5enND6Dtb9qJUKoloNCLKjB0BZ6uBrWxo36L29g7kc9mqwYPqhgBY159M9OTlyxkAOkzVyuqaql0jRw1r3LhmK7uaSNqJIPn0DVgzpG1D2hY0gHQlycefX6ShzemnzT7x1jmfmn/Rgl/Nbb/2ihuv++ZPrtCnKnz372te5M5cESoeIaEkpJTwtQ9jGKQ1iEUgUNOrlL13Zrwsmhn2OziArZAUgcosCMpnUNYxs6ZNk9WDBv3xz218LQCc9ak7Ghoj23+16KUlY15autqPxVIqlkpDa4TVKgHHdWApgiQ6RPHTkKatV3oS6IcAlggUwDzHQTIWwzFTJnMsWffAH646O4SnvzHUQW+MgQSEBzj++NNGTZs2bUplJGb5Xsll4UtAwoeGCvc8HxqBstN+sSAzWSIqLRElQMMYw74psbKYmJmEZUktIbKd3Z3rV61bRUQbD/SWyhCUbKdel4jFTCRiC9/z2RhDllLwPA9SKUgpqasrZzzHiwjoYQAwZcoC6scwmQD8/FPjN337v9e+MGbEsPesX7nOlLSWkVgCUiowdEAT5mu4OQexWARQGspKyGeXLtPxZPTdM8ZO+uMFH79tzj2/+39t35te//2rVnxq6Dsj1iWPrVzEXV6JSRB5BLAql0A1pPFBLCAgenIOloHCE0Lj6M14CAKUCLBXnCvBdqFPnDRNDh7UuPDROv3VZTPf33LqJ+bXnT7J3PXi4hfOePzJ50wyXa0sKwnH9SFE0OH3tA+lAqwW9240veqOGQJOy8DMXg3EAKIZGEepUMDgwTU0YtgwypaiCwHi5uYmAWT438FAykiR5H/M/egpYydP+rJS1skwxjbGMPWz3fTHD0MIKUX2JqNMFGYMAsI3RlSla4ujRoxdd+zs2X+4/kc/+hmI8uC+mBeDBC8K02KS8WxdTU3F9pYsSm4Rth0Jur8iwED5PnNHZx5DjDwewO+Xh56iryhyXtBjMfni3X8aVJU8uyJm2dmcZsFMbsmB1oRoJAr2GMZxIaRCxCjUxKuh2ZFPP/2ihqPPnDlj9m3RK5/+1J10UsvvOi/41sWFlPu20cd8+cltK7k138UiosjzdbjQA3I+TT40BFgEMgSGBBDSGikfUCHxggcNZQcdeVP0EHFhjh0yVo4eNvzJRY0dFz8+5HNbJ3+ls/qMoY/9bMWal894ZvFybdlJqSgKoQmsGSQDvmLFIsBb9U6+D/owYNKBrh0F8BQDAUgLDAHHyYGNayaOHSri0ch9z65c+yADRJnMG4apf11loMOQir7ymUsunDxj2o1SiHcV87m04xSjvufEjOvH+zq9YinW1+kUi1GnWIiWioVoqViMOqVSrFQsRUulUtQtubZ2PeU6bsrXemZ1bd13Lv/SVy4Bs30g8ZuNLW5HIhpvq6urAcOw67lBkhhYXgAXEgq5bAlgfdzg426uCZLDvmEDZTj104+tuz9qy7VDGmrJFsQy9BrgQFeFJEEYQBc9WJCIUgQ2R2GrtFz08mq9dMXy80bVbf/zh6/7+6QtlRd2XHPLBVemBlV9/8SRk6kaEVhFn+OkEFUqSJ/KHkMZeILhUnD6YRWURDC1KCQFrJgwUJqgCp6ZOWiMmDh4zMaV8c4v/m3I57YATB8cu+6aHS3bP/TPJ57VjlEyXVmLiIqAPYbkkPhZc2AgPkOYw5gOhQ7hJeUuvgCTBa05kNzQHicTthg6qNrp7Cp9/8HffGp3cxO/psnOo8ZAQpYRvPe0s0fWDxt0ieM4Uzo6OowxhoWULIRiqSSLPk47Gj3gGd3vtCyLweBYLMaWZXFbW5vu7OyM1NTXffGzc+Yc3xeZQzkcuvMvD3XZVmx9dVUVDPtgCoaWRMjFCxCkVCKby8H3SsPPPKVyMtD/ZkmhetHTd399TySSWD5oUCOUEqxDcghlSWjtw7CGUAKQwayH9g0ME6SKgiki//noE/qFZ548eXy8487P3vTgRNyG0jVTHp2Xqqn82Vmjp1Mj4hAFzRaFgj8kQZAQRoE4YN33QfAAuJKRFz66yUHRNtAWwK6PWN4zMyqHi2OqR7Ttgrh0/uTPvQgAV93y2OUtWxZ9/oH77tNu0RURZUN7PrSvX4Gr6lXcfW2BRjhwFwhTafieByGMGTt6BOKJ6if+sWbtM8xMZdTCv4UHAYAxk8fNYmBcsVjkdDpNiUSClLJISkEkBIk+Tmbu+0TfPwOBlK2IhKBIJELJZFJwQKte1zhixDsBRDJXX23261+wYSZsvq3EIvpCbXUFlAgk0ogAKQiGAUEKtrLQ3tGNQj47eHBtZMKrbY3z5pkgzYB6tqG+BtFYVDhOEcZoCEIoNsMgFXSTdbinB0xTFpSMIJ6olM8+97J+5rEnp9UUW35/0Xf+Mgp0s/PT3MvfjtbX//D48dOQRgSF9iwH6sMqTNQllJawtQVlBJQGlA5KqJoNXOPBaB8olszQaFrMHD6uvctRl/3i1A89CMyxL7/p3iu6WlY2P/zIP9HV1S1SiSRFLAswDN/3+kR19JSQD8OH7G0gBtkHhYuylM8iHouISZMnGhaV/7tiQcbFa5joPGoNJBqP1UshZDQWI8uyAtp8vVeT71BO9PczIUBE8DwPWmtEIhGK2DYRYNt2dNjkNBJ9bfnlknNXKfJsJBopJRMxQazZcMAUGvBlAcqOUDZXMB0dXbBtGn0QhWYAwLpduYcqq6q3NTbUklMqGaN1gDcqi3dSGINDByYTCoZaVhTpihpYkZR88qkX9UvPL5o1kjt+fc6n/qe6++RM+/fqtl8TGzPixydPnmkqZAxOd4HLSS/C3kfEJ8Q8gYRHSGmJChVBSlqQrg/kS1xvxenYkRPcQsyad9N7P3wbAPP1H3/y/GLHtu/8c+HjkfbOHKqr68iSNrTjw1YWotEoDJu+W7WHU/anvd6DWAasMkxg7aNY6NYjhg9Cbd2ghQ88HvvTgYgV3tIG0pnLtzBRUXs+F4tFeDpA5Gou75yvPFlQn2eQOO97UtjU0yFDoqc1HM9j1/eZQVwolTau6Eb3gXhht2xPLo1FE23JRAy+V2Lte0Ery5hgnsGKouR43NbRCaF4BACIA9ysMgR+wY2fWmFFa/42bPBgBJq2PsrqE1IGNTtBBkIYCBEQUjAMDAdyZpFkEpFESj791GK9cvnyt504Ut153hevH4cRl3R8b2xlJjl69C/OmnoC1Yg4m7zL0IEMAwiQxIgSIQoJSwOWz1Cehsy73Ggn+eRxx5CoSf70B133/g4ALv3hQ2cJp/Wmfz7+tFq/ZZuJxhMUiyUQYqZhzF5NFca+PY/XHF6VPQgTZOh7EwmbxoweTjKWvHPJP96ZX7BgvsCbwOz5uhvIjq07Vmpfb4tEbPK1z1JKllKGNQ/u89TG9HNq1vqVp681a2NYWRYDYNd1jR2JkGGztaVl50IA/rx5815xgcuo3OcWy50gsToZj0A7pcBzcNDRRdiYMwxq78jCc51Bsz77C4t7oYn6OkKKIXi+eCiZjOh43BKCNBMCsk9C0PkmcDD7IQwCPK2PYjEPz/cAYSESS0FFk/KZZ5folctXnD2truLmcz51YzVodtev4t7VldWD/udtY2eKWo6AHJ9ZGBiLoRWDhQ9SBF8AJcdBKZtHxDFm9vDxorKx5s5f0pIbce7t3Z/+1m+nJLzWWx59/MnGjVt2mHiyUkBKeG6QG0mlwL4Pz3OxP8Wuea3qmyEfGYc9HON5YO3y6NHDRH1D1Z5tu7qfAfqexXlLl3kD6TPCvQ/eu27w4IZrRo0e1ZROpycWi0X4fihj5nO/iW4/rfhX3IzyPmaYoXUgY5NMJqUUcte2zVuv/dXttz9+APg7h1JjxcgH73mxtrb6LGVtZjahUoGQQR4iFYRU6OjohlMqjRleO7x2EbDzQCQO5VLw6lXFJWNHVbcMHlI3ePuOdtbGBwkFXxtIBHBUaN7H2kgQHMeFtC0oFUUsaUHni/LJpxZpRumdx02YPD/6kVsvvrfxHTu+M/8XX79qeEP328ZN++pzW1bSus6duqQgtARZlkRMRMAecymX44ZYik+bOl02DKt/aEHjqm+1V35v+/mf+9HIwXG+/bnnX5i0avl6HU9USBWNQ/saJc+HRQIE0Qvrtbf5+NoqnHvzD8MGxjBsZaOruxvgEmZOm4JYuvG/f/Xtc5e8mTxbr6cHKcM53P/+9f/MX/rykv9yXffBaMTusm2727LtDmXbBcu2c/ufyrb6Oe2std9p23bWsq2uiGV3SEsV7Wik1TA/tnXT5itv+cXPfktE+kAd9QULgqafEqK1Mp1CMhEL9Ni1CW6iCGrzDEn5YgmO69YMqS1MAgJuplfDe21esq4tEo2sGzq4Hr7vsesWg7FiCtlaWYUVnL3hRhmOzkbAGAkNCyKagJWskk8+v0S/uHTJ26dMkn/4+BfvHY65n+v67uUXXCHT6S+ePHJy4di6kbLSE2SVHKO0Mez62vaZRqVrxFlTjpWNQ4f84Z+p9s8ur/j2hoazb0hMH1f/45Wr105/cfEqnY7VyLhMAZ6AYBUMwYXUCaYXk/veS3n4wAjmQE7P9zUCzXgFAkMKNoMaayldkdq8ekPsVwBAbwA86c1qFJaNxPx+wZ2PzFo6ceXpp505XlmWKrHnSykl6Vfu7H5/bSVhWBixL/u2MKS11lqTjiQi8d0dHbmnHnts48aNG1vK+K8D3cXyjHnBUxsrK1NIJWIi15aHVB5sKwZABUk0CyoUHeM6bqKOzOkAHjnwHPRevNfb58xfMGRww6lKvUxd+TyisTQgVTA3QeXkWvdo9CgRTBMyl1GuASJRE8PRMfnYC0u0iMRPnzZ1xh/ef+H9H7779nO3ff/kD91y6aN3tM0aPfWSsUNHTM+xl8q6edjCQmUkZVKxxGrB9OjfNm24ZtG7v7oTY38SueQLw25dt2bl+Q8/8bxmbUvLWCBPQEpAkwmYTcIq295tv69p6MNeHmGOp8DaoFTKQwnwxHGjEImn/nlX05mb3khYyZsFNeEwuyAi2rlo1aqdeGNe9IBYrP3xU5273a3pdDyXSMaTpqWLjTHh4wMyOSEkjAG6urswRDXOxolzYkRUPJDKVbjz8cu7nD/NqEt9qa6ucmxb9y7DYGEphZJnAuMgPxBADSb8IVTAB84GQdUIgE+AJoJKVcNTlnz46UXahTj5xGNPWDBy7N+/8qPMOc/ccubH/oAtN97zJT1uRoPD7xic96bBUNFNRf7+7JDoPx5JvaMFAM44d37j6afRNevWrf3I3594VpekJWuq6iEcAI4J6IZEYBDlpB99dD/KAcjh15YIUkkoJVAoFpDPdvPwYbVi5MgRhWLJviu4hE30RsFK+ishvKGv19TU9Lq/Zph88yEYEr/jk7cOPmli4h9PPfP85GeeX2EiiUoRj6fC4R2CU8zB97rMjGkjxcknT1+zZNvus/920xVbXo2drzxCfNWP7/zNkhdf/o9/PbFYR2PV0o4n4bgeJDME/LDVFhiDkBJgCZggxzLM8OEHunqxGFyniGK+E26x2xw/a5qYPXNGW7JqxOVrW3N/+UPmfXv6/7Rz5JVXfm6KZbXevGbzmtMXPrdIl6SSrGzEVRxRI8ElDZ81jBQwimBYw7APQQRBjH1RCUFzTzAFaNxDzkOCDSKiYsh1d6GQ79LvPOc0OeXY2bd954vv/kR5rgVvoi6NeoNfjzOZzFHFTUmhvPnDj+XbTp1au6myIjVZiHBmmhDCuQlSWfBcoj1t7XCcUn1tRVUDgC2vTmodeBhB1ssN9bVIxCNUcj0Izwt7IGEfutfC8z03hOzJoMIVsqv7jgefFRJ2HHaC0OVrseil5aYz110zfcrEW4c1NHyh6QcL/l7odJ/avd5ZXsqt7ZZqlFU/sXJMokKdzH7p7NaWZTM3b95SuXTFGuOAZDJVgZLvI1fIAyoKK1SnRdi645CXT4B7lI73dya0n0Ddwe7NRBKO40JwAIFJpRKivq7ay3LqbgDc3CP/+uYdCv/nD+KQ+t5x6Z6nUsnkuVIAJmR991kGpVhiCKnQlS2ivT1fkR4xNb23Kdg/H1MobIXO7sKKmsoKZ2h9XWTt+p3MQlGqIgnXdRFWk0HEPfy8RCKkxyzPcAA+G8B14BsNZo1ULAVGQrRu7+a/b32SRgwdPH3U8KHTU4m4rhiVbB+UmFbwDcl8IV+9e3s2vmXLNmzYvAXd2byxraiIRCMwGhAkEbEiQSinKJRxpnCBSEghQYEqOngfZxly2xCH7/cg9FTLfL9MYChEbBu+W4DrdJuZ08aLqprUkn89v+Rp4PXXgx8wkIM8yl6gVLCeE5KceDQaKfiGtTbEIlyhwkBIIsfxTMnRYnBEjgXwz/6g73vDvaDH/fcHdjx94dyxfx8xdPB7163ZzBKaItKCId3TBCWiIDner3Rc/ldUCYCDHo0QATMhEQEyQiWnhI2bWs3mra2IxqIyHo/VRSJReBroyhWRy+WM57qsLEvEE5VCWiqkNTaQRLCk6sUOX2auLBsB9irAUz99vn7WMjP3CGru9dih8ZEN2xLoKHQhHlU0cfwIrRH9+dO/v7g1kIt+cyUUBgxkr4FwJpNBS1d8ZVU0vqeyOjWksCfP2hgSQvbsfEIIeK7LJacE8gonAU3/8+EPz301aWaeFwj6ZIsffOiOVDL2HiJNvuegkM/B9/29cX0YwgRUOX3UiijghwKFPc9eFK0kJEgaUXJK6OzKsue5MMYwICCkIsu2RCQSgSUAQQbQHhzHwV46nl7rnxQOWZG2H7xJmTp1//4WAbCED89jdHa0munHjKXKmsZnfnVH6c4gqm3mA3nmAQN5Q/OQ4Ma5G9/WGp++ZU9NdfWQlrY8tPEhKGAUISGgieD5HnV2dIK90tRB7xlcvfNv2INX0eHLhNislu7EY4lkbFtVRWxIW2fWQJDQJnz93tzE2LdxuNdYqIf8uad8xOWF6AcQEymQTMYAxBCMIonQqAJPxsaHWwqkFvrf9d0j1lLjfbxOqJFJIWM9DPxSEUppM27sCEV25R9alpyXRzMfhC79gIG84eW8BQvIvXLWndtqaqqni7Vb2PM8iEgMFO7UQggYzdTVmYWTz48895jU4F/9DXv6m1HvFWcFKKbMqTuuuu43L84+dvKwRYtXwggFqaweaD2Hgpj9dw34lfob5fCGFUgIKCkhpQh4bk3wngUJaF+D2fQUHYAgvOqL8VAbs7f38RoLoj2g0v02I4FgYlBHLUwYd6waPnzIro1big8AoOY3gK1kwEAOMUAw3CSIMsZW0W3JZBREOiBOZvQwdsiAhJk6OruRLxSqqqrrxwFY8mqJOgA0NzURMhne05n/5ZhxY4c0NA4dYshKkJAuBbxiMlyjhpkl9cywlhdWOD+5fyzTQ75GJpgjDJ+HNGsNlkKyAJExwXwrgTiEbRhThi3vv84FWYEgMjGXMbd7SQS5d3m8rLZLAWNz6BuAXt9Tr0/CHD6eGGQ0RwnGT6Ur1hVLdNMdP/7QJqKjq9I5YCDYW4sCAMfzX4xFLLYsKUqODmloGIGeTVDuzRdKJl8oiepGnvDqdaye3owBgF9cd+n9DWf/78JPfWhi2sqZRLyisSDsSp91SbhukUhEjCJXel6pb/Uv4wnLeuX4nh9La8spkityEgAsK8I2lPYcosLuLbZKpdmybPZ8w3akXnua2fOyjEQCyOfR+2s8IoVbykrLj+zzOp7nkGUFP+v9fXAU4SmHyo8pf+8ph3zPpRilDAD4dvm9x9CxO1shLMv77cPW9p1/m10I+0ZH1TFgID0G0swZZLBmu/3YqPqqXRWp5KBcvtOAWfjGhwpD7Gg0Cl873NnRjRGuOzF87CH1XVr+cXH+e/9AfuCqY3uvatebMu8xYCCHsHABYPmW1u0Thse3VqSTg7ZsbwMj4OnV2oMkhiAJbQjZbB6OZ2oApquvJoODnHbjkD6wLPDZW8iyj9LzPpW2A3GK9fX7gxXQfLXXfj2qhr1fJ5N5NR6zNzc3HTj228W+9cMFN7/w/AuXPvHUSzqVrpckFYx2oSRD+z6KhbwZ3FgjzjzzjCXbcmed8ZefjOp8tUrWwPHWPMTAJXjlhuGL6OqaqkpELEVaB7MhIpxgZClAUlFbewdcpzBqZMPWCcCBoe8Dx4CB/HtdFGNvTiaSJplIkud6YFNm8wgIoaW0kM8Xke3uSlkqOy2kVB3wHv+Gx0AOsk9sHFaypLUjFosUk4looqu7g41vE0uCIgJBQkpNvu+zU3IpFqVRYblTvHL2pPlADOQc/L7vksH/hbII0NzrGjSjubn5kJDYAwbyptw0YNXGnR0zB8e2Dm6omtiyq43ZZ7JVHDAMKRi+caAswYVSkSxhzjvvsofuIKJlfRvBAQvA/SyEzP+R653pdQ32fuZAASxzVHTSB+LmfddrAEw6vik978OTFyx7eek5j/7rBWNZFSKZroLr+2BoaFNAId+BESMH48wzTkNNVd3Lvkd/Y+0z9xKLp4CMRcGwYCISvQJaE0wkGUAGhLnh7BRMucaFvUDvMui7lxrtPkDwfn8v9pLyHnLUbQ7zNfd9GuKQNv8VK08AwgeBGOzHyRcdnk49cu1VC58GeoRRB9C8R1mOHs7oZLrNhfe9mEjGz9HaB0kXEAzNGkwMZUchnRj2tHfjiSeeQV1t/fSayrrpr1QlpVffnTjQIt/nYSHPF8o9NRF+X+b0Ln//qr8nQOhDjFho7wo/rNfs9fsQLayN7uNKMCBcaKOhQjh9PBa96pvfnfTQztY7vkdEzw6EWEdlHhKMeDp+4vF4IvENOyqFpz1mMsSkocGwlYIVi8L1PGzevhtr1281juP3uQzZGO6PG1gA+0pnv8KuXqGE3evnfJC/L08z0T76gAcQ2+6FEzzc13z13wf4TEPGMMdiMfiOS5Y0kdNPnf2+qVMnzvyPr//uwt/e8PHH3+xwa8BA+jlyTEvjidi2mpr08J0t3dDGg2FAGx+uTyCpYEsLRhsYQ0JEQlneQyEy4P5pjw4Zbn6gqBEHWLt9/UwcqciG+/2YDII2AkrZkELAL5UA7fCTzy72LVsMmzZz2qUAHj8wMcZADvKm5SEjmh6NfjS66Z//evTxk1es2WYSqRohrRgYQNFzwEYjYllQ0gJgIGXfxRci0a9khukPeHQ0F4zp0G2kZx6k13MYCHgMSGlBsIAkANpBW+tWU1sZoQvOf9fOPFWc9MvM/9vyZnqRAQ/SxwoI8pAzS9aN/7sjXZFmQcTGN7AiMmBZNAyfPPQS+Ibr9zM3RfpV1lof4dCRpGg+HFGvHo3VQzCQfm09nLfvNfPCoeSVpwiudiBDA7FIw7KilC8WKJvPxuI1wdz/QA5ylLmQsoIRGXtNbVVV4APCXJcNw7YjiMCG0aFqKwHCsvt5OnMAhOoBPMgR8+2HYWkHCO/2KcUd1FPRXtsImTHLY7iQBmwQ6KlrPyDutiXbZMFWkVLJEdmBJP0oPjo6I/fVVzV8MRVPxFta200FCyEsBcM6uMHGgExQLCJb9hNrH0B5id+IqIEOLy46VI4SEv2+vBCihymlh4EZDBYCAgpCKRAb5HKdKBY6zMypY1RlZeWOPz29bTtQZql8c/KQgRyk3/w5BC5+74Fvb9q45Oq7//KAZlJkR2wyRvdofodrnF3RN6eHCOhKqC8fQWzegCTkcG8xH6CSdWgvFJbxXqGsF6jjBrU8MgZaF83YkYPVmW87ke1kzedvnHfxL9/sfsiAgfR/V4kBnDR3a/SsGS/+YvfuzR9fu3YdCsViWPoPPQgTmAWCKW7RZ7TySvsgICRkewM+yBFdFqIfT/HKUvZeozJlSTvQPhU6Zh14E0OwJGHw4AaMHTOyAzJ+7Q3NH/8hM5s3mzhuwEAOoqIFsPzmDf/8jETbZ7RfGAbDHhsmGASyHywNy0CrtTyCGsbfHIgb8F7phVBiI/grrY/Sz723WBBw1vEB47Vg6Fb0vm57jQDMbEB7+YMIgBCB1othhs+GfUlUVHZ8UUu3uOW/v/eRZw5ZUXrAQN5sIwEmfvy2mukj7Hqn4GpLCkIWEHnFpuQZmVKFtMqyUja3t/ucSCQgpRY5T8RKJUeCShoAPC/PloZxolIqTQaIAii9zp8hehiPKcGkJBmtSBUc0/9TRSGrbAGnCygBxpIkoikRUSSVEqRd5aii5/jSV7BJak8rowQpqSliWVaxpP2c6zndOwre43/52tbe4e3A2nvrHLS/COirHANjBIdzkSkAKh5V72ngthxaXrLfYJTIZDI+MCd2xQ0fn2oZfRxT4XTtOoOEsIpKxZf4SD3/7KrCkw//+oIdTU1NYsWKKbRg/hzz7zhgNWXKCpo7d4HGhFtTV35m+PEWZ9/BujBV+54tpSgIFV1krPTTf325cclLvzl2Nzc1iebwsc3Nzfxm5xsDBnIEjzlz5ssFC+bqT17+s5lDqlJXd3cW39bZ0ZVsaW1FPl9EJGIjmYgjnU5i0NDBq5iqrvv+t997W9nQ/t3Gc8vd7q9859l3xa1t32zZufXkPe0dspjPw3dcSCWQSieQrqwyjUPHLvGjw35+w5dm/fJoD6cGDOQ1LIYvfGvBzIS1e8GKFevGLFu2HXvau02xVGIpJTGYjXEhBdO0YyaJE0+YoStqBt360D+3fuP5h77UzfOaBI6SmYcjdT0u/8GT/6XzG25YvPil2EsvL0e2O2+Usphg4PsuDDRFYzExfeZMzJo9A9Fk1Teuv+x9NzQF1KxH1aDUgIEcdpQV7HifvuIP42ti2b88/eSTE59/cYUfSw6WUkZJRSyAAa1dKEvAdUtwSzlTmY7S2WefRo3DRvzyu5et/K+mJpijbXrutVyPy3/45HnF9lV/vP+B+6K7d3fpWCItiBVJIUCSABNIYJc8h31tTEU6Lt799pNMVf3Qj1379Q/PP5qGpAYM5LVdLz71vJ9Vve3k5D0vv/zS6Y88+pSOxCpkVcNQaAakIDAztNGIRmwYY1AsZNHRvouTcckf+MB7EBs69aIfXnrOH9761ZqgwnfahX8adNo051//fOSR8c8++YxuGDpaxpJpwATag572IJghLQmGQWc2iz0t283UCcPF+847Z8PaPeKdC370mXVHY+g5UG05pFAi6F6cenzdh1t37Tp9ydJ1urp6sEykquH4LkpeATknh4JbQMl30JXLo+D4UHYc6YoGyheAZcvWCLu057sfvuK+8b2pO9+SRadgMdMpEzuaV65YNn7z1hZdM2iElHYCridQcg0KJQ3HBUoukC/6KDoMoeKorh8qWts69cpVq0aPrsE8oEmUn2/AQN6iR3NzEA7Ztjlj6/YWzhc8ROMVsCIJeCaYNgxmk8pfCYYFfF9CijgikQrauauLcx35UUMHxaeFz/kWNZCAbPv4C3+X0to5fdPmHWzYomSqBiAbTDYYEXhaghH828CGYQWSEcTiFYCwae2GTez7pZPmXDKyPiT9xYCBvIVj7dMu/NMg1y0d09bRSa6nyTcEoaxeUs69ojEWICj4vgA4AttKUjGvTVtbN6eoOAUAXk2A5+j1pkGZesbQyIhctljZ3t1FJc8n3xBIqEA2WhAgVKDYC4RicwIGBI8BVxO1d+SoUHKGNA5S04Cjj19swEAO2nsEN278UDPBaH9INlcESUEGgPZ0gKPoMZIw9yYAMGBjQIJgWQqFQh4dHW0Er9D473BdknFrsOOWajrbO+BrF0IShCwLkppwfNeE0m0G4QRVqBMiqbO7gEK+FIvaYmx4nY8qFzIAdz/EQyLiG0EcaHUAzAYaBoBEQEZiwinXYBEYX4MEgYSB8T0wuyD4gHD9f4fr4RnJYGGkEPANg+EBrCCYepR7e8gsRCgvR+UkRkJICxAWK0p4ANCM5iM5LjbgQd5AD8IAsKMjtkUoq13ZCoZ9Jsmh2MX/b+9Lw+SqqrXftfeZauiqrp6npDOPhIQESBhDkEEG7+dwO36giOj94CoyCSKCUF2IoIIMgqIRFFDwmqAXZBAEDAHClAQSyDx1Op3uTs9d86kz7PX9qOoQMAwq3isxK08/9TydOqf32Wevvdf4vgCxLCkKocTn9NauKhiel4duMqwAsRKqa3+Yl0LOGtQ1KxMOhGAKUWygdLlIjasEBBMkCJIJQhWRVqQSkBBQitkwAjCtoPJEqHvE0TtgYn00QzYgAN5Ot0fT5bZYeYhJ+KzYgWK3WM9IVITxKS4JABKCBCQA9gtwvTwMQ4poRYR8QxsEgCUf0flIlDaMbLKnM2gaA7FohDWhsVAMSUXudI0JQkmwx3tak4v/iqcp3AKiQYMDut4/OKxvK21FBxTko+qnK2bxxBOnFpiMhyZNGEVSeMhkB6FpClZAQje1ImWyMgBlgZSGgBmEaUrYTgbZbJJrG2rR1Dy2t9s23gCAaevW8Ud0xwAz0/2LzuoOB/VlE8Y3k+M6yOeyCJgGLEOHoUloWokQVABSlzACEkIHHCcNKqTVrInjKGqFnrv7uuM2EhH+mdilDijI36AkALBrd/aZuvqG7TOmTZL5bNLPZ5LFFlLlQ5VomokBjQjsu1BeAY6dZkNjdcis6eQHK378i0s+/RIzU+KjW26yh49kqK9wb3Nzc6q+vkoMDHSrVGoQrBx4ygGzC5JF0D0SDN93YNsZOHZGNdVUignjxyYHh8UiAHzNNdcI/JNVFhxQkL/OzGJmpl/dfPZmTzacc+jhhw41NdTIvt5OLznUDzuXhoSCpUvowoeAC7eQRk/3TvYKWXXCx46W9Y2Njz2+y/zRXr7qR1YSiYSKx+PijjsuXG6Vjb10wXFHor6+QgwMdqrhZC8U2yBRAMiBJn0QbGRT/UgN96pQUBfHLjiWNLPiO3fc9LmnD5Sa7EcyUsl72fcePNPN7V60dt3G0Nr1bX6h4BcddQb5ngddSmZ2UV1VJufNnY2mMaMeWblt4LwnF329u0Q2uz9U9JbwWiG+deMfvpceaL/klRUr5fbt7UpBsoJAkQhUgQjs+wVMnDROHjb7UL8yUnfTDVfdeDXzSu+fsdT9gIL8HTKy411640PHhjXn4t3d3Z/aubMTnbs6kUllYBg66mprUVdbjcamur5wuPb6n/76hZ/3vPHD7P7YMTei8N/8wSOfEm7/D7q7Oye07diJgaEheJ4HIkZFZQzNo5vQPH7cThlpOv+6c098lIq+zD+v9h9Y6n+/kqD5l9ZVl1V+Dfn03FQyHfUcJ6BpUgaDZQOWGdjW1ePf//Mf/t8VpZW0v1K1UQkfjlu++vMJ08ZHT/cKubnZXL5asW+QYDMYCrSZkbLXN3bk//hfN3zxjb0p2w+spv1WSd5ZY8KE+axNa1lrvFOZ/oLj/F9jPgTOZX1+fKn13t87IPtzcIsWL14s31mZW0TmiIt/tj7r/4mTdV/zwVycp4/SfBwwsf7xc8oH5uPAXByQA3JADsgBOSAH5IAckANyQA7I/uyk0x5SliLDwFsosn+t7Im0vO3jr7gP09uQa/HPmRE+IP8iwsx7sNJLnTV7lLwUPvxASh+PxwXvIy/xTgDqfSlnPM6CmcV7kC0RM4tirP+9cx/MTCPPNBL+JALizB/4WT7qEo/HRXEeQCPzwcz0rxYe/3DPPb4x9NYqOzcInqP/Tccm32Y28eIAeLHE+yCM7Cu5FV/K1vnXr6/8/KXLa8793spoy2KW+1oAB17aARPrH3tylPJuX374lx9vKCs7BwaCZOmDDB/K86o0QxQGDe93t9s3LqZDV7n8rg9M4DiLcz/2y5NqAxUtPqmxShdERBk4ti+y+fzuVPuv7n7kmqewCF7RhCt2VBfrp1qMb173qRMtSxyTt73JPvsTfdcPs/Kh65oDKXsgqdcKmNuzvnzmlh/94Vm032szxwXR3kBxRUypT389PmVSfcPXlKvVeWSm4BUqLE25Bcd+5oE/PHlf96pHc/vt4ivVYf2/y39ySnVV2RmeSxpB2srzyITHmWTqmVtvvug3KDaz/6+I9hHRjmLl67mnB5s08/Lh/r4FOwd7YEZD8NhHwS3A1DRMqG06/ZLyyxpu4TNuKjom9Da/ZKRI8NxT7/pMLCkXbdy9pbzXyQG6hPQ8yHwBkyvq0RSoqa+fc9TabiwvMqwSKQLwzTse/T+Gnb5wsL/n2Lb2pNbR2Y3+/hRcx4fruAgELASC5kQrYKCpqRajGusuuerSf/ud7Zz5A6KTVxEBrJhABCLBPLrZmlpfe21f9+6W19ZsghkoQyaVQmVFCIfNOejfW047If+jVY/e+89aCv53m8pE/Mnz762sKLNv2rj2zWld3YPQdQOOU0BtZQRTJo79zBfPvX3DPYsueO1/aw4+GgpCYAYT1ZPtVp+3vGAPH7uhdyfnBxRRQEfBd4l8Vq5G+iFV08451L77dxSg7UXbfg9POAkSDL7ArFtZds6GZHv5s9vedFUkKA3LhDOU5LDDPCpWKULlgae700O7Fy9eLBcuXOjPv+B3TcfNDH1797YtX960aZu2efM2pLMFX5EGKCJdsyAgkXdcqGEbru/wpq27UB4NykkTxyyccdDUE6+8+ckrrv/6i3eBSAFMzAS0H05EVtXGTR3+a6s3q2AoKnK5DGJRgyeOH6uV19RUAMUm1MT+dnqUPnUREPl8Rr6xdrPf0TWopDSEnUtzXXWUmhoaghWNTbH/zXF+hGpiBCMB9cxhoYcaJ09YM2XyFM0zBXF5UKI6IpyIoW0Y7FQDmdSUk3fVXQCeowsSI/EtxMHEYFy8ctYn8sPZ47f1dikRCmgiaApp6iJgWpg5cao2avyol+6b13EzLdzgtLS0KExbaxxdz4u2vb72vEcfeVa+umKjn86ADTMqI5EKGQxGBIOEZpgkdVMYVkhYwYjUzYjsHyrw0udW+Y8+9ufYcF/bT799y6E/mjY/HuaRyMKcswh61AmEYjIcrpLlsTpZXlEvyiJVmjRMuGQOAUDrPxmQwYcprtKUIE1ZoagsK6+R5ZUNsrKqXkailVIaASfjBTL/m+P7CMH+FNf6K1i/6ejo5AfH1zXO2j68m7rdLDhogi0dg5k8Nna20zwr9JlTBy5c9DjO3hi/Jk6J1gS3Apx4/ONmJKef05bqM4edvG9EAsIXApwtoM4K0aTKWi8lCr/qpkRu8eLFkojUVVf993Vtm7ec8uSzL3kFl2VFZZ0MBUMYTg+ikMszlGI3nyO/kCPFzELXlWUFhNANigWrqWCXyc6uQfX00y/g5JOPOv+006e3E9GNggAOlwlwFoABZgOsDIALZOg6NGmCNC1WOkG4lZla3wGqVuLU+GtDyhSPx/fpe/6N99tjMr01vhGFLn4WWWr3fd+AqZECBLOAIglFBJ80+AAUMwl/n5zU7/oMHzYg+EcKF4uL3HeZu4ZuufPimgkzZuXGn9G9cQUrSRQMBuHYrtjS0cYTymtGHVzdcPLjwAYAFC9ep85f/YvjUruyx7/RvpUL0hehoAnP9sC5gjp4wiQRjgZ+3br06nuYWRCRf+U3f/eFdG73JUufe1Xlc76MVlRT0AzCsW3Y6aSqqa0UM2dMp4BlQrEPJZjyeUdua2tHR2cPazJGsVgFJEHs7OhSf176HJ962vHnnxa//3ePJT63HdE6It7BrAjFH4B9hut6rBSTDhl+y58l9c4Xn0gkRmx5fJBFEY/HxbWJhHo3YISR+7W2tn7gXvl4PC72UqzSfd9pECbw7j5EGYCu4vbHRTLQkb5+ZgVPfyd8WDG48T8F7vARA44jvoZZJIiGt3Xfd31TWfmC5lBF3Y7ckJKGIULBIAq5JG/v6aS5lZVfnN9x24OJURft4tZW+mn3paGq3ZGvrLW3WN1+RolQWHgFF34mz3V6iCqt0GBbrX0LLtpaEBcTzvr6Y5M8q//6519cpWVdX1XV1pNhGEgmh+DkkjxrxkQxc9b0fHms8RElQk960u83TYThZ04d01yz8OWXX9M3bm5neC6FAgGgvFx0dHSqzp3tzXOmT7n0McQvQJPPLFHaXBkYWRhFhmkwApkSS65qOW9x4+QxRo2vXJ991s2gyL6xNTdIRL2lLfzdG7HeisIpAPTVq3492mC/2jLD5JKpwlGRN4PC2dKrkkTUB4A/gFNM8XicEkWFwznffby6MZQrz7tGuTK0oC/h68LKq2EnecvPXtqVSCRsAnDNX9w3XYpRllAYiUHwAfZA5LNe8N23uy7EAIz/vPTWSeFwSIQi0ZxVUe2JfNLctnUrLbr5kR3AMvtfVEGAhCAVj8dFov4La6987Tf3HTZm8uXpza8jl8lDC4Wgh4JiW2+XGl9ZP/NIUX/hsrXTvk1EziXrHzgzm8qctmWomykaImFo8PMFhCF5zqRpIlhX/sS9jZ9Zw/G4oERCjZ5ofr59Y1/jm1u3q0hZjQgEg8imk8hlh9Vhs6eIo4484lVP1X392sv9V4Dj9t7mHvjWHY8/dNxx+o9ct1C3ceNOJWM1ImBaSA/7tHLF66ivr/rCxdeO/cmt10xfT7dt9wSpItqiUiDFTIqJPSgnr3UzA5d99w9nSr8v0dvb3+TaLvu+kqFQyJlSF+u68voH77n+yj/dBCJ3X628e0fhLv7O744Py8zX8rnU3LxtV/YP7hS6pqnkEHlSEldXVu5uXfTQ73ek+I7EZZ/qKJ2kf2mylJQxkUjwl7551yH1ddbZTrbj9OFeuyaby5kFx5OaYahQIORbgUDm6gunv5FzH735h1ec/lgikVB7J3uLCuLv9aOKn0yA8sDkKQB4FhDMcXXoiXbk4/PH/cR17FPtQlq3+9Ku2r2TPNfWKmLh/KWJT9/5w/iyawnw+H2I3fdLBQEXbeVEIoHlsY13LlAHfXJKdeOk1zu2KkdqwghayOfz2Ny1E0eWRVoWNH/tt0t5aGfZGvOMVd1btd58ShnVFcK3XdjJNE+sahK1lVUdm6pyvylGhRPq5Iv/WO9lez+ztb2NjaAF3TRgF3IoFLI8dnS9OOzw2Zluu/yiuxLHvszM1AoW6xcuoZYWoKWlhYnowavu/JN+1BGHPbBzR6dKJge9UCBAASvAw4NJDPUPhevGNk4AaB3wIIgUiBkEBfY9SClhmqZvhMpqv3XLk625vi1XLn9lld7Z3QMmDa7rIWgEjFisbNKsmdOuv+b7J85+7Pn5XyGi/r1ZeUdOgdPP/UPVrCn5RLJv1xffaOsMdnb2IZcvYCiZgvJdGJZuSp1RVR2bMGXKxMsb62s/e8l1911DRPeVchV7FtoeJZxwgfntcw+/LJ8ZumTH+vbKbe1dGBzOIpPOwXYd6HpABgMBPRyyrKb66uObm2qPuvp7v/791o39cSLa0rJ4sVxS1AhAlKxHwQD5RYhSKDB7pIy8AQDPtrb6RMTX3Lzkuh2b3jxz2bIXYIUiYAUkU0MwdML/+beTQ9HKagdFDLMPpe//I4nNS0RMICwbm9gxY/1/3TauovHGzv7+QJdns6cLQsAQ3ekBzji5UUfI0Z+eZk9st/O9s3b0dDIZGkkmeBkblVoQk+uaVSoq7nqg7uFnOc5ECeKDGtNTh7q7J/V07KawGYJgQjI9DA0FzDhkktKiZT++68KbXy/usCP2AbBkyZ6yCdHwidaHzz568pKPnzC/pat7AJGyKKRUcAspRMqiyNo2l8I4NopIv4AEyDQJehlSedZG8dDlnTt3NDz/3HLs2rlb6YEAGQEJw4rA9oF123bzju4BzD/K/vfjDhsXrq1cfM5j91IPgUv94aS+fMl9E+pqM7/Y8uamY15Z8TqSWdcXZAlfAZpmwYfG+bxHhmcgtTPNb65fypPH1TcvOGbuT6/83gMV119x5u3MrKiIeQQhiMfNWRw989O4s2dX+xkvvPQyurp7fejlpBlBYl+H8jXYHgO+h1RyGFu27FTlZaY5Z/bUM6ZOnTTjjG88+OnfLPz3LQAgy6oEvJTkIuc8hAA0FkARypUMRAwwE01fGLrie7++oGNn+3lPPP2yn0oXKOp7lMulwVzwjzrqGC1SVffnV9+Qt1BR8T6UJPhHtgSCWRGD6Y7cn+8vD0dfmNY0nuAqdn0PImQhI1xqT/ZKa7Dwn6O63dbuzEAsyx4MwyC2HYhsQU1vHEd1VXWvPJF/85dESzKteFYAgMVU6RVszc06rHmC4Cl4rqPCEYuqG8r7tit5N/BEoRh+pXc6zooI3P1oIvfQ0u0XjW6efOERRxx53cEzZn/noOmHXHvwrENvIyt61upNW/8EgODAJgA+KVZSQA+GkFeETds76eVXVzc8s/RF7Gjv9p2CYqfgMjOTx4KEESQzFBN5X6PnXlrtDw8Pf3zmjOhnCODFi5cIAJh85PfLGuqsO7ds3n7M408856UyPgstIB1fUd7Os+s7ZAZMoZgplbG54EghzZjc3jGo/vTM84Fssv+Wb1xzz9dKeGCleb/A/FyLdWv/wOAZTz69wu/qTivdjEjIgMgXmDLZgmKlQL4H33EAFhSOVEmHDX7q2Ve9NWs3HTS+AXe3XPJ0IwBEg1UayJCsiri+5CsIlhDQIckCISRAxJd9eeEnC3b6+hdeXKUrGRS1daOFYiJNaur44+ZrB8+c88qmHe6FT/36C1n1IaLGfHTR3Ym4aAsvSna9cNRPGiNVh1UZofKebJ61SIhcS0Nbqg9ql16hGTra+nvgWRp5yofm+VwTLqemWLXTZ3k/XDfj6o44x8X0JX0MAEr4dflCAQXHYU0PE2kSUmioqqyEFQh1dWxK9QMlfNpEYp/BBAC08clvd3/3Sdy+7+EDQItkIl2xKv6mlPh3nQJ27doJ186wUD4OPWyWrIjGkEqnsWt3NyczOSIhES2PIJslSg/30+aNm1V9TcVnp8275Def/exnBxcuXIgrf3D/xR2du0740wsrPN8wtYqKCFzPRnlUw+QJE0VdTSWbAcstuJ7R3tEj1m7YzGYgSq5niU1t7Up77hVx+snHx7965eJlRLQaAC6/9qFPDQ7s+uIfn3zOT6UKIhyuoEDYhAcFXUqMHj1BVsUqQYrR0bELHZ09bAXKyGefnIKtLVv2sheLxI6ZNHnWZQAuAfKAYJZSAFQkTfAVQ0gTQg+6vf1NHZf88MUKym+8ctmzL/Durn6uqqoXyi/AdXLqyCNmy1mzZr25qV0763c/OXdLPB4XpWAE/rUVBKW6KjDRUfToNRsee3hmfsIXl25do9xMjogIGXhY29nGShBgGCRCBvx0DpYveHrzOFEWizx1bXDZoyWnkePrWkvHqlufymRRcF1olgARQeoSwVAYJM2BF14dl9lrlb+Ht8Q0spuPSEtLCy9cuISWLF6oQNMkCEaRVamY5xECyOVzcGwH9VVRHDnvcKpvGPeyQHg9q8zM7t4dc55fvooHkhnSA+UwLQ0p9mn37h7KZ5Ozjj5mysz1L/PSL8d/PsHJJ7/y0orVsJUU1bUNcPIpaOTwcUcdSU1NDQ8XhPxpxvayTeWRhtHNzV8rjwaPXv7yaoawKFpeI7p2D/rt7btiY8dO/iKAiy+I/yqim5lLVi5bjc7uHqqpaSShA6lsCrFyk48/7nCuGzXx9w5iiy3Pj0wY33nVytdeG7t23RblOCzCVhBJO0evvrTKb6prOHHOnJW6K+HoQqiirwMolmCWEJoJqQX8WNPo8UH1/HkrVr8xdev2Tt+0KqTjOshnh3n82FHikFkzevqGQhf85kf/tqWlZbFMJBb6/8Jh3r8sQSmVXPlb+/n+8YXG0yYO9lZv6mpno8wkXdMwaOfIJ0LAMsAeQLbLddFaaqyoTnZV43aMu73QGq8oUjKXkk9SN6I5x4HrM5MUUMxQILYCFoiMFFYd6pa8Vn6/sPTChdjHCxshz5hLzBliLt2plOrwPRvRsMFHH3M4jR538C13/fGQa9sfjg2f9JU3Rx07w/hpLpc/9ck/v8i5TIqCgQDKwmXk+4rtfKGsvKJ2HICldRXhT/Z2dNb39A0rXYsIz1VIpdJq/hGHiMbmadclvv6pq982pPlLH77ilGmvtLfvPnjLlk4VLY+JQtbH2jfWcnV15QwACOihKcPDHbPbdu6AETTIDJvIZFPwPFtNP2iaqGtsuD/+1ZO/WPS0gYviS7fNmD7xod7e7uiaNeu9pqbRcsqEsTIaCUNAmePGPUJDdLIKKF8xVAkAXkBoBpGwkMnaZc11r9315tr1o19esZYDgQppGGUYGujjysoA5h52SM71q8++84ZTlrUsXiyXLPxwleOjryClU4QAPFC5afm3CgcvOnhwzFVD/f3I+x58x4UUAkJKkOtD2A7KWPDBjWOFWRV57K6xDy6jfZhKSkooRQAJCCFQ8Hx4rgtAgOhtmau/M4yYYSF1xUKAiaFUMUmma0JNnz5R1DU2rbz5GT8x9HAsuXRpXFuwYEZHffyFqxobm+ZWV5dXdvUMsGWapGkalALbBY8iQgYBgDz/2O6eARAJhu8il3EQDJSJhsaxMMtm77r21o6JQ0PbY4VCmnQ9Ag6MUeEySjePmoD2nQMgv0jekM1kCT5XAptNXVs/3S7Ymqt8DoWj5Pou8m6eJ08eKyZNnNK1qc2/FSD/3J+t1M+YlOYFCxY8e/l37r/k+PmH3jZ1cnNZIBBCJBjKBk19MO94i5YsSThnVh3GqHBdKAXlK5AuIDQNPiQ2b2uXHV3do3d07WRpRQgyCM9RqIxV8okfmyfKKxpuuv7KU54cSeweSBS+yylScsryf+64896PB2KfnFo7evrq3u0qk88LLWhCahqU7UPmPR4XrRFVgUjvZn33PaB77X06dFpQCamDhACIoJQCwOQUCmDPiaGFJS/5IC+EKR4HTZ++hFpaWnjJkiIf4ZIlC/Hgg/CZ1ylFM7lYjclF+mjfhyRCQ30dYJmvDC05MRmPx8WCZ1HMH4x/uu2qr4bW19VUHdO5u4893yPPc+FDA0EAynIAIG/bjX19fVC+R5owYOgmhAQ2b9sFTX/+x77r5ISypdSAnM1CFrZiS0/B6tzdD8sKCyk1KM8BSQJJWfOpi/uOgokjM9k8XA9sBC0qOB4KBZcbautJyNhTD/xwyboiWuKh3qKRZOPVn/vl+d+8vW38lMkzfFv1ptLJ3jc3dLY9/NvEDgBIIolqVsRK7XHOSGqwCy627diJgmuzNHUKhMvh2ArK99S8ww8RTaOnPXnnH2M/KPoc/7gOzv2Cgm0EdZ1aaduslntaxzU13bV1qDs66KfYFESSCIW8zeUeaEbzBKdQZ/zgv3queKFUurKP2J7IlUWiEILIdT0IIaHrGvL5PJTv1rY0dRhLgHzJLnpPEyuR2PfLK/7Z6UVUZwBEAlIIFFwfphQwNQ2k7ALA1NoKTpSeExN+xeCQJ2hPlTKUYhBEkZpGiAJAgCThg+E6NkwrADNgQQFYu3E7Vr62Vrr5VJluatB1AnPxhPQVQVpBJtbJ1A1kh/vJkgr5gl82ZYJ2pA5jgucbUGzCcQDLsmBZZQiGIoCrDQL3ukK8NSl7koJEzxZzfW+v3SIi9lPKVxGfWTE0TYJIQPmEnGvD82wYlk5CGigohqcUDBJsWhZ81tt7npqVbf0TUyLxj2tr2m84CgkAJUj9rPX2h69ec2XL6Nq6hR0dw+z4PvnM8H2PayvqKBgMbv1T5brfYvKufMl/2bOAW1tbkUgk4Lv6rkgoAEPXIIQCkUDB9zAwMIhcOlMdjdiVzNxJra2EfSoAIR6/Rtz9EsrPPHHmXF2WTWAHBMfJST9rDO0eWHPHz76yvPTVvZg/aa8eYgYczytGxHhP1T7S7IP90qk28uQCVGKSVQwfLW8avvdC0HFcSKmDFYonk9TgOg6UcpWUgOflQcQEVvCVCzBIOS6ZVoShFJx8WukmkYAXDop8I3scUIohpUaCBDzHAzHDMgyQUN6+rE4iQjy+VGto2EzAHACr0NXVxURFRs+2ti6eUG+pkY2KCPB8F5qQCFgWFDx4XgGQOjRDopBNiw3r16F5TPUnz71q6a+I6IVSQpQPKMj7hH1VsWvP5bW8OhYoW6grgicILAlSClSURSFMWvdqdWIXlV7e3jJSVe7neGvIslQkaAnb91jqGpEgMTQ0yNlMurZ+bPfHiSbdtXjxYrHwL/yQYm81EalvXPfr1qFd2y7o2T0EywhCIx/s5jCqqX7wwm/ctfBHN372GciHjOLFggAJwUW2XPYBdvfh4Is8MweKcS9VRKwQxe2hNAoF1BkEVkKxgtT1Ih0cA5ogTJ7QjIMOmiwEHHhOEpI8ECuwFMX9gjRoehmxT8ilkzKgE8qj0WVbtg08M6YJ41g50AVYCpDvOYDvgj0HzAW5R8/fvnFxIrFgH4SlJZ+vqhJSOEwk91CkSwFIUlDKhevmuaA8WKEolYXKMJhKU9vOHWrDhnU1B8+ccf3BJz55SmvrSblEopXerWL4gILsWeGll2K7ugSgSQlPMUgAUkhIIsDxgWugcQLeOy2kRKJ4g407rDXTasNttdWxcZu2dbIZAkXCQTg289q160RVVXni3MSjby5cePor8fhSDa3HqfVLltC0lhZuBZiI1DfuWPWx1I7l//Hg7/+IdCrnlwVD5BWy5Ltp/vznWyoaxtU3lZhw325BsyjCpDMAn7zSyUbA2+mRS5R/xS1XvKWjgkjH7ZMK+vfvTkfKwmA1BIaCnc+xcpimzj1YTZ4y96ZCNvWaUt3Kyw8q+HnoZohlsEwZVk0+b3NIekJoyJteIU0vb+x7+vF7vzR8zQ8e+EzAJAAOBFwICTgFB/0DuzGqoboZOFtX6h41chiUsvni69fed1Y0pM0vFMRmXRpvZjPJoSV/2LGufU1ieGzzscT6UmJR5P1kKEgh4LsuQkGJcWPH0mByED39Q3AlIRS2UMj59MILL6po1DrmtNMP+QIR3RmPs3g3c/aAgrxTDB1conDyHQesNAi/aMP6UDo+Adp3i94em7nr4OuX/GbShLHf3rZ9J3t2HpFwGIZGYvPmraqqKtJw2OGH33LZbc+clbhowba975UAU3zR+nm5/nW/WP3GlgDLkKptqJbsOUh5OTV+3DiKVsY6tnallgMgJUYyICM86wJgBVIC7Ot/aVzLGIMkmEs85KVIHhiQJCF9BAHACkfW19bUzFq3YRdLIpBgMFw2DeLOTv93dySOfvWvmdJ4HMJXYnM0UsaaEMSeghUIwClI6tixE9MnNR991gXHTCWi15cuXar19fUx0UL/su/86qu5dM9tK17eRMFACA11tYhFygpnfGr0o78pP/vzZY2SYOuSSRRj9kTwXR/sOZg4bioOP2LuQCo9bD33/HPB7W0diERiFI6EaHfXIFauWs2NzY3x/7x+cWfiSnrkH8G7ou2HBwiga5YLBZ+LJwcxwVNesYzP1Amz3+MexaYf7k2aP6+rrfmPhvqaup27epWdt0U4aMEyQ2L16nXK0MQRo0Y1PHf1D+//E8jY4rM5LEivZH708P6OgWNef21tdFfXMFdUNYiAaWBoqAvCJBxy2CFkVVTf9+vrztyKCY+bRA6XEu+lQ4BKSiLe/mAlJayd2i4gxuo+K7AaScYQFDOEENBAAQAgI7CqLBL5HJEi0giGoZNr26pt+1Z5xNyq286/4rGzf/y90zbvlQjRrr7hnC/ZTvrsbN7WAlaoO2gaNjEXuvpydyYSF738pW/WPVRmpC8Q0GKe66tQLCycfJ56ugfVti3baw86ePbXgKXnL1iwwAaAS697/BPS7/zOsudeoXUbtnixWKUgrEZVRbl58skfO2HBCZ+sbguPG2r0XiaCLHI7guB5DgzJaGys4wKmnheqylrzDsv8ur+3V6UzaVTEqqiqupY6u3rV+rUbamfNPeTq+nN/9jRA+b2LNQ8oyF8ubk4kEmBIs4iNUCwRgSCQBUDTIHRDAPMlsMzd5xnyVuRl5xXfW/zTIw4/tDU5tFylhrLCtyU0vRKeb4sXXlnPFVt3NkycNOaLkUgZCCbAOpLJNLZs2YGBgTRbRoC8go1UPo1MalBNGNssapsaOzYP0C9Lf85kpZh8H+R70InhCQUSPlgoQJQ88da3xtfjZAoAZ01Nh4TOkkxIoQDyoARDGRQGgJ6U9ueaikhvU11ldVt7vxLKEpoUYs3adWxa+rwZs2Y9dsN9K2/NuYHtphBBN73j7Pbtaz/x6oqVGBhKojwagSkJs6ZNRtPo8RaAz64Z2rT25Ibw8hmTmk9fsXoDpzMmhG4BmhBrN2znWHXVF665NdAE6/mX4ReaMgNdn3ztzS3RdIZ5zOipmpQCXZ3tvllTpoLBqt5VbTQ8b1zacvvJLBQUDBGCRgZ85DgYNMgypZN1ezruuPTIV79960OfP3jmtI8//efVKmspqqyohwsSL65406+sqZv9hdmzziHCj+NxfKim1n5pYilJtkRROUjXwaLYHeAqBV/x+z5zkdeDqW7mr2467/PNs+cdlv23Pz6x3MtzXotWVMIMhlHwAtQ/nOK+FW8q3dRIowA8F/BcxZKlMHWLLFNHPpvC0GCPamqIiaOPPkLBiH3vt1ct3FZUwgsL5B6XNTQJXTCk8CEFQ9MAoQNk4C8wtrAMoNPIM0mDQRp0kvBJQDc0kEZQghUA/OzSj6+56ke/ufuw2Qd9q7/nJeX7HodCZWQLQStXr1cp25/QPCZ5R7EKTGJocADrN2zgoWGbnQLQ09vFKKTd5lGjrWY9PAAAqxad5x590X13H3zQuJO379iu7R7oVuXVo4RulCHrJmn5y2u0UZ1DJ0XLYyf5irGjbRcGBwbZMMsIvkI2k+JIqAxHzDtC6IGxv33xF/PSh87dFpMQwtBMGBLQIMFSQ9CUMKTn234mQAB6OXDD5CmTj9iybSiyu2eIc5ZNwUAEg8N5WrV6rTi5tv6Kc+7YtDLxNXqFDxQrvrd5RLbLynYhCh48U8DXCH6hgHwmCy54OhB43xIRIibgC9nNfX/6yvhJ4xpPUu6cl1e+4SeTnQRNF7plQgqNHNeQuYILUAbKZwhIGJoBgo/k0DB7bt6fMnmMduS82Y5ZXn/Fjd9ouTMejwshSAEoAEcqpVw4Tp5z2TRsxwabKCbphAq9dTKWhhbrDpE7Pmzn0rDzadKljkIhC0szwH4BcPKqlGcQh573/e+fOH7SQSceH/zEU0894w0PJIXUNWHbjnh9xRtqxSuvQ+q68BWz47jKNE0ZDoeJdI+tqMWHH3KYNXXatO7eAbpn5J5E9Mi3Er+66YQT5n/r8SeXYWCgWxlmUEAQksNZbN7cpZTy2bRMSCmFaZpkSg3DgwMsyPNPO+VErbp+9IO/f2Ts9wEg19ZvlQVcqQkFx04BSodys7DzAo6T00wnaTKARZec9PwVP1524/yj/esefuRJv2d3m4xVxGBpQmzeuF7VVZU1zTuCfjj/ov8+nYiGPyyqu/0S8Y8zrivzDnOmoNxkVnnprKKc4wvHV5TzHOAJ9wPEjTkej4v/uvGkrq5B+tT0WVMeOeWUI+X4CTWCvRSnh3qV7zosWLKAZI3AliFYk4pdO62cXFIRbDpsznTtpBOO6wrExrbc+M2WW5i5CCzApQ3Kz4XtfFrls8OcTPUrO59U2eywsvMZJmUHinlL8daLHjJtKM/3PVt5dloV7KTy3azKZ4eV62RZiLxWzNYvoVWLrkjuGJ75/8Y0T3/8hOOO0crDQWFnMj75SgUMkwK6SaaQKqhLDlm6EOwqOzusAgbopOOPlkccc8wraa/+33/2g0+/WgzOgYnIv+Hnvd+pqh9z46mnfozHNtcIp5D2fddTkiyORMqpIlYlAlZASCng2nmVzQz5sZhBp54yX5s0ZeLydcnq/9ywrDYDAJGqFHw3a2bSgyqXG+RMuk9lUn2qkEsrpRwhRVIvKifw1JpRd9SNanzh0NnjpesMe8nhblWwh5Vy8nj1pZfc9i1rj5rXMHg58OGhNuxnJlbRm03nU9trglGaM3qiNiQcsC5gKSEmldfCV97aok/7/sfwCA94InFGB5rPXnjFVz72HyefXHPOzIN7DtnV2S96eoeQThfg+g6IHJiWAV1KBC2Lmkc3oaa6erisLPZkTzpywy+//4k1byvFLtpxPiR6J04cI4aH0yIYisBXCoZJoq6uErlCtg0AlFJERKVLbneIfj4wcfxokcnZIlIWg+vYCIU0UVNZhny6fysArFvXUuorH98z76S1Z31s/qzLa6rLz+nu6qxp79iFVDYDx/EgZPHGuqmjqrqSqmqqUF1d7lVU1y1Z0dH49cdvmrt777liZsIuyn/3Clz+rR/8YfVpp1e29nT3Tmzb2YvUcA65fBZ2IQdAoKysHNFwiBobqlFfVzUcrar8/bqtw9996M65AyOYY2s73+ifXRHpO2j62Jra6goYuo5cegj1tVGUR0PD27p72kunqFy1KJGcc8Oyq2bOmvp74lxlR2c3TMtEOBCAnUuLTHIQZl3VqbW1J36XiLL4EFpu9y9w5NKxOveBC2sX1My+PhiOzHCFHwVDl0oNu+nM1jd7Nl79h7Nu3PTXIPXt/d0jv3RX2bHTqk83hHNOLpubls8XwgxlgT2NBGwBZAOB4LARjC6zvYY7brr8iDeAIhh1Yq8+hZFF95lzrzt06tja61hpY0mzcgwvLKTyXeUtf2nF2huWLbll68h3Rz4//9Ub545piN2oWKsjWENAIaxJz89nM08/88RT169a9eie1tu9F/dXL39melXl4H8U8oMnZvPpUcr3NQVyQSDLshCKlnfroYrnUwXt4ZsvvvuPwBL/XeapxI1O/Ln4403jYnymctJn23ahJpfP6G6hEJACWiAYTAYtq1s3g8uSeXnXrd/+zGt7v6eRsZ1/1Y/PqYpGL/V8aQhQ3slnNEO6TtZO//bmG+65GVjv4K0uSZybuP/0uoh3gZ2zJxCJgmmYjpfPAcqO2AX7vpuvv+I7zPA/DAbd/Rc9/PefrJx47DFWkx4NW/15oy/XNrzyxWUpnLcq+TdqH8UZtGeRT4uHv3bOkdWVRiCQ9ygSCCrl2rZj5wr2xiF7+PGbFvYU9QDU2hp/Txid2JxvRo+ZNzO0JjM1NyfYWTHgDjnL7nq6H7j3XdE5ps2/rG7imDnWw09M7Tvt5NXlvf1t/orHE/0AvH2NnbmViIpjOPrMn8QOn+KOKY/Ve44WsA32RX//cHhDb2rwqTsubHunEr/rxrGX0p923j2No0eHKkc1jbYthj7Q3xXN2Nnc2u5gxzM//vTAntMHIxjHb5d5LXc2VpRVa32D0UxtIE/Pv/iMl2y/LfnOBT7Cx47ms63Pfn5+tWNHCzvT/Ur3haqngeB/33VFDwAXB+RvVHz+e6mYPxgsP9EHQ3V/N6oF+luuofe+dIRm4AOO+wPN0wehKXi/77xb3xm9y3/8T6Ll778nSGkhcCm61drayu8Es/77FWXfSIIlILW/4ngvmQ97XfC+1+/Buio6sPTWSuO/buxvzyP9deN+uxK8HfmxFUBrsdfmA0ST9pwub1uZ73ldEZer9a0SnHgR8O5DRVY8IAfkgLyH/H9776SYrtJcJAAAAABJRU5ErkJggg==',YC_FT='data:image/png;base64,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';
const EXCSS=`.pg{width:794px;height:1123px;background:#fff;position:relative;box-sizing:border-box;direction:rtl;font-family:Cairo,Tahoma,sans-serif;color:#1d2433;overflow:hidden}
.pg *{box-sizing:border-box}
.hd{background:#192E5D;color:#fff;height:112px;padding:0 38px;display:flex;align-items:center;justify-content:space-between}
.hd .t{font-size:27px;font-weight:800;line-height:1.3}.hd .s{font-size:15px;opacity:.9;font-weight:600;margin-top:2px}
.hd .lg{display:flex;align-items:center;gap:10px;direction:ltr}.hd .lg img{height:60px;border-radius:12px;background:#fff}
.hd .lg b{font-size:25px;font-weight:800;white-space:nowrap}.hd .lg b i{color:#3DDC97;font-style:normal}
.bar{height:5px;background:#3DDC97}
.bd{padding:18px 38px 0;height:calc(1123px - 117px - 74px);overflow:hidden}
.ft{position:absolute;left:38px;right:38px;bottom:16px;display:flex;justify-content:space-between;align-items:center;border-top:1px solid #E3E6EC;padding-top:8px;font-size:12px;color:#7a8398;font-weight:700}
.ft b{color:#1E9E6A;font-size:14px}
.ti{display:grid;grid-template-columns:repeat(5,1fr);gap:10px;margin-bottom:16px}
.ti div{border-radius:12px;padding:12px 6px 10px;text-align:center;background:#F4F6FA;border-top:5px solid #192E5D}
.ti b{display:block;font-size:28px;font-weight:800;line-height:1.25}.ti span{font-size:12.5px;font-weight:700;color:#3D4A63}
.sec{display:flex;align-items:center;gap:8px;font-size:18px;font-weight:800;color:#192E5D;margin:6px 0 10px;padding-bottom:6px;border-bottom:2px solid #E3E6EC}
.sec .cnt{font-size:13px;background:#192E5D;color:#fff;border-radius:999px;padding:1px 10px;font-weight:700}
.mh{display:flex;justify-content:space-between;align-items:center;background:#E8EDF7;border-right:5px solid #192E5D;border-radius:8px;padding:7px 12px;margin-top:12px;font-weight:800;font-size:15px}
.mh span{font-size:12px;font-weight:700;color:#3D4A63}
.rw{display:grid;grid-template-columns:minmax(0,1fr) 92px 96px 120px;gap:8px;align-items:center;padding:7px 10px;border-bottom:1px solid #E3E6EC;font-size:12.5px;line-height:1.35}
.rw.th{font-weight:800;color:#3D4A63;font-size:12px;background:#F8F9FC}
.rw .c{text-align:center}.itn .en{display:block;font-weight:700;direction:ltr;text-align:left}.itn .ar{display:block;color:#5b6479;font-size:12px}
.bg{display:inline-block;border-radius:999px;padding:2px 10px;font-weight:800;font-size:12px;white-space:nowrap}
.bg.e{background:#FBE3E1;color:#B8322E}.bg.c{background:#FFF0D6;color:#9A6200}
.nm{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.nm div{border:1px solid #F1C9C6;background:#FDF3F2;border-radius:8px;padding:7px 10px;font-size:12.5px;font-weight:700;display:flex;justify-content:space-between;gap:8px}
.nm div i{font-style:normal;color:#7a8398;font-weight:600;font-size:11.5px;white-space:nowrap}
.ok{border:1px solid #BFE5D2;background:#EAF7F0;border-radius:8px;padding:10px 12px;font-weight:700;color:#1E7A52;font-size:13px}
.bg.n{background:#FFF8D6;color:#7a6a00}.bg.i{background:#DCE8FA;color:#1f3f7a}.rw.x5{grid-template-columns:minmax(0,1fr) 100px 76px 88px 88px;font-size:12px}.f1{white-space:nowrap;overflow:hidden;min-width:0}.nm1{display:flex;gap:8px;align-items:baseline}.nm1 .en{direction:ltr;font-weight:700;flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;font-size:11.5px}.nm1 .ar{color:#5b6479;flex:1 1 0;min-width:30px;overflow:hidden;text-overflow:ellipsis;font-size:11px;text-align:right}.bcd{direction:ltr;letter-spacing:.2px;text-align:center}.ti b{font-size:24px!important}.rw.x6{grid-template-columns:minmax(0,1fr) 98px 84px 74px 84px 84px;font-size:12px}.rw.x9{grid-template-columns:minmax(0,1fr) 85px 62px 73px 91px 45px 42px 52px 87px;gap:5px;font-size:11px}.rw.x9.th{line-height:1.25}.rw.x9 .qty-cell,.rw.x9 .qty-total{font-variant-numeric:tabular-nums}.rw.x9 .qty-total strong{font-weight:800;color:#21564c;font-size:12px}.rw.x9 .qty-total small{display:block;color:#6f5213;font-size:8.5px;margin-top:2px;line-height:1.2}.rw.x9 .bg{font-size:9px}.rw.x9 .f1.bcd{letter-spacing:0}.rw.x9 .nm1{display:block;white-space:normal}.rw.x9 .nm1 .en,.rw.x9 .nm1 .ar{display:block;white-space:normal;overflow-wrap:anywhere;line-height:1.2}.rw.x9 .nm1 .ar{margin-top:2px}.pg.en .rw.x6{grid-template-columns:minmax(0,1fr) 98px 84px 74px 116px 96px}.pg.en{direction:ltr}.pg.en .mh{border-right:0;border-left:5px solid #192E5D}.pg.en .nm1 .ar{text-align:left}`;
function wkBuild(s){
 const DAYMS=864e5, from=Date.now()-7*DAYMS, mine=E.filter(x=>x.supervisor===s), wkE=mine.filter(x=>Date.parse(x.createdAt)>=from);
 const mk=M.filter(m=>m.s===s), vis=new Set(wkE.map(x=>x.market)), pr=new Set(wkE.map(x=>x.promoter));
 const crit=mine.map(x=>({...x,d:dleft(x.expiry)})).filter(x=>x.d<=30).sort((a,b)=>a.d-b.d);
 const byM={}; crit.forEach(x=>{(byM[x.market]=byM[x.market]||[]).push(x)});
 const mkeys=Object.keys(byM).sort((a,b)=>byM[b].filter(x=>x.d<0).length-byM[a].filter(x=>x.d<0).length||byM[b].length-byM[a].length||a.localeCompare(b));
 const nExp=crit.filter(x=>x.d<0).length, none=mk.filter(m=>!vis.has(m.m));
 const css=`.pg{width:794px;height:1123px;background:#fff;position:relative;box-sizing:border-box;direction:rtl;font-family:Cairo,Tahoma,sans-serif;color:#1d2433;overflow:hidden}
.pg *{box-sizing:border-box}
.hd{background:#192E5D;color:#fff;height:112px;padding:0 38px;display:flex;align-items:center;justify-content:space-between}
.hd .t{font-size:27px;font-weight:800;line-height:1.3}.hd .s{font-size:15px;opacity:.9;font-weight:600;margin-top:2px}
.hd .lg{display:flex;align-items:center;gap:10px;direction:ltr}.hd .lg img{height:60px;border-radius:12px;background:#fff}
.hd .lg b{font-size:25px;font-weight:800;white-space:nowrap}.hd .lg b i{color:#3DDC97;font-style:normal}
.bar{height:5px;background:#3DDC97}
.bd{padding:18px 38px 0;height:calc(1123px - 117px - 74px);overflow:hidden}
.ft{position:absolute;left:38px;right:38px;bottom:16px;display:flex;justify-content:space-between;align-items:center;border-top:1px solid #E3E6EC;padding-top:8px;font-size:12px;color:#7a8398;font-weight:700}
.ft b{color:#1E9E6A;font-size:14px}
.ti{display:grid;grid-template-columns:repeat(5,1fr);gap:10px;margin-bottom:16px}
.ti div{border-radius:12px;padding:12px 6px 10px;text-align:center;background:#F4F6FA;border-top:5px solid #192E5D}
.ti b{display:block;font-size:28px;font-weight:800;line-height:1.25}.ti span{font-size:12.5px;font-weight:700;color:#3D4A63}
.sec{display:flex;align-items:center;gap:8px;font-size:18px;font-weight:800;color:#192E5D;margin:6px 0 10px;padding-bottom:6px;border-bottom:2px solid #E3E6EC}
.sec .cnt{font-size:13px;background:#192E5D;color:#fff;border-radius:999px;padding:1px 10px;font-weight:700}
.mh{display:flex;justify-content:space-between;align-items:center;background:#E8EDF7;border-right:5px solid #192E5D;border-radius:8px;padding:7px 12px;margin-top:12px;font-weight:800;font-size:15px}
.mh span{font-size:12px;font-weight:700;color:#3D4A63}
.rw{display:grid;grid-template-columns:minmax(0,1fr) 92px 96px 120px;gap:8px;align-items:center;padding:7px 10px;border-bottom:1px solid #E3E6EC;font-size:12.5px;line-height:1.35}
.rw.th{font-weight:800;color:#3D4A63;font-size:12px;background:#F8F9FC}
.rw .c{text-align:center}.itn .en{display:block;font-weight:700;direction:ltr;text-align:left}.itn .ar{display:block;color:#5b6479;font-size:12px}
.bg{display:inline-block;border-radius:999px;padding:2px 10px;font-weight:800;font-size:12px;white-space:nowrap}
.bg.e{background:#FBE3E1;color:#B8322E}.bg.c{background:#FFF0D6;color:#9A6200}
.nm{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.nm div{border:1px solid #F1C9C6;background:#FDF3F2;border-radius:8px;padding:7px 10px;font-size:12.5px;font-weight:700;display:flex;justify-content:space-between;gap:8px}
.nm div i{font-style:normal;color:#7a8398;font-weight:600;font-size:11.5px;white-space:nowrap}
.ok{border:1px solid #BFE5D2;background:#EAF7F0;border-radius:8px;padding:10px 12px;font-weight:700;color:#1E7A52;font-size:13px}`;
 const bdi=t=>'<bdi dir="ltr">'+t+'</bdi>';
 const tile=(n,l,c)=>`<div style="border-top-color:${c}"><b style="color:${c}">${n}</b><span>${l}</span></div>`;
 const pages=[]; let body; const host=document.createElement('div'); host.style.cssText='position:fixed;left:-12000px;top:0;z-index:-1';
 host.innerHTML='<style>'+css+'</style>'; document.body.appendChild(host);
 const newPage=()=>{ const pg=document.createElement('div'); pg.className='pg';
  pg.innerHTML=`<div class="hd"><div><div class="t">تقرير أسبوعي</div><div class="s">${esc(s)} · ${bdi(dstr(from))} إلى ${bdi(dstr(Date.now()))}</div></div><div class="lg"><img src="${YC_LOGO}"><b>YCheck <i>X</i></b></div></div><div class="bar"></div><div class="bd"></div><div class="ft"><b>يلا شيك ✓</b><span>اعرف متجرك وقلّل الهدر</span><span class="pgn" dir="ltr"></span></div>`;
  host.appendChild(pg); pages.push(pg); body=pg.querySelector('.bd'); };
 const put=h=>{ const d=document.createElement('div'); d.innerHTML=h; const el=d.firstElementChild; body.appendChild(el); if(body.scrollHeight>body.clientHeight+1&&body.children.length>1){ el.remove(); newPage(); body.appendChild(el);} return el; };
 newPage();
 put(`<div class="ti">${tile(mk.length,'أسواقه','#192E5D')}${tile(vis.size,'زارها هذا الأسبوع','#1E9E6A')}${tile(wkE.length,'إدخالات','#2F6FD0')}${tile(pr.size,'مروجين سجّلوا','#7B4FC8')}${tile(crit.length,'حرج / منتهي','#B8322E')}</div>`);
 const sec=(t,n)=>{ put(`<div class="sec">${t}<span class="cnt">${n}</span></div>`); };
 sec('الأصناف الحرجة والمنتهية حسب السوق',crit.length+' صنف'+(nExp?' · '+nExp+' منتهي':''));
 if(!crit.length) put('<div class="ok">لا يوجد أصناف حرجة أو منتهية 👍</div>');
 mkeys.forEach(k=>{ const L=byM[k], ne=L.filter(x=>x.d<0).length;
  const head=(cont)=>{ if(body.clientHeight-(body.lastElementChild?body.lastElementChild.offsetTop+body.lastElementChild.offsetHeight:0)<150){ newPage(); } put(`<div class="mh"><span style="font-size:14px;color:#192E5D"><bdi>${esc(k)}</bdi>${cont?' (تابع)':''}</span><span>${L.length} صنف${ne?' · '+ne+' منتهي':''}</span></div>`); put('<div class="rw th"><div>الصنف</div><div class="c">الانتهاء</div><div class="c">الحالة</div><div class="c">الكمية</div></div>'); };
  head();
  L.forEach(x=>{ const row=`<div class="rw"><div>${itn(x.desc,x.sku)}</div><div class="c">${bdi(esc(String(x.expiry).slice(0,10)))}</div><div class="c"><span class="bg ${x.d<0?'e':'c'}">${x.d<0?'منتهي منذ '+bdi(-x.d)+' يوم':'باقي '+bdi(x.d)+' يوم'}</span></div><div class="c">${qty(x)}</div></div>`;
   const before=pages.length; const el=put(row);
   if(pages.length!==before){ el.remove(); head(true); body.appendChild(el); } });
 });
 sec('أسواق ما سجّل فيها أحد هذا الأسبوع',none.length+' سوق');
 if(!none.length) put('<div class="ok">كل الأسواق سُجّل فيها هذا الأسبوع 👍</div>');
 else { for(let i=0;i<none.length;i+=2){ const a=none[i], b=none[i+1]; const c=m=>m?`<div><bdi>${esc(m.m)}</bdi><i>${esc(m.c||'')}</i></div>`:'<div style="visibility:hidden"></div>'; put(`<div class="nm" style="margin-bottom:8px">${c(a)}${c(b)}</div>`); } }
 pages.forEach((p,i)=>{ p.querySelector('.pgn').textContent=(i+1)+' / '+pages.length; });
 return {host,pages};
}
async function dlpdf(){
 const b=$('dl'),m=$('dlst');b.disabled=true;m.textContent='جاري تجهيز الملف...';
 let host;
 try{
  await loadLibs(); const s=$('ws').value; if(!s)throw new Error('اختر مشرفاً');
  await Promise.all(['400','600','700','800'].map(w=>document.fonts.load(w+' 16px Cairo','أبجد abc 123'))).catch(()=>{}); await document.fonts.ready;
  const r=wkBuild(s); host=r.host;
  const {jsPDF}=window.jspdf,pdf=new jsPDF({unit:'pt',format:'a4'}),W=pdf.internal.pageSize.getWidth(),H=pdf.internal.pageSize.getHeight();
  for(let i=0;i<r.pages.length;i++){ const cv=await html2canvas(r.pages[i],{scale:2,backgroundColor:'#fff',useCORS:true,logging:false}); if(i)pdf.addPage(); pdf.addImage(cv.toDataURL('image/jpeg',0.92),'JPEG',0,0,W,H); }
  pdf.save('YCheck-X-weekly-'+(s||'report').replace(/[^\w\u0600-\u06FF]+/g,'_')+'-'+new Date().toISOString().slice(0,10)+'.pdf');
  m.textContent='تم تحميل الملف ✓';
 }catch(e){m.innerHTML='<span class="err">تعذّر التجهيز: '+esc(e.message)+'</span>'}
 if(host) host.remove();
 b.disabled=false;
}
try{const k='ycx.ping.reports',t=Date.now();if(+(localStorage.getItem(k)||0)<t-600000&&g('supTokB')){localStorage.setItem(k,String(t));rpc('y_sup_ping',{act:'reports'}).catch(()=>{})}}catch(e){}
window.__openRep=()=>{window.yxForgetReportCartons?.();try{window.__wdInit();}catch(e){}const a=$('repApp');if(a)a.innerHTML='<div class="card hint" id="repSt">جاري التحميل...</div>';CF='';MF='';MKV=false;init()};
})();
})();
