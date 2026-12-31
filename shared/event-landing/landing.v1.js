/*! Beauty Blossom — event post as a landing page (v1, 2026-12-21).
    One file for all country homepages. It turns an EVENT POST page into a landing layout and adds the
    consultation request form; nothing is configured per post.
      Imweb sites (ko / en / jp):  the post view of the event board (?bmode=view on the board path) is read
                                   from the page itself: title, period, images.
      Next.js sites (cn / tw / th / hk / vn): an event post (/events/<slug>) is read from the page itself too;
                                   nothing is added inside the part of the page React owns.
    Requests go to the landing intake (same database and sheet as the global landing), marked homepage-event.
    If a page does not look the way this file expects, it returns without touching it.
    Built from imweb/src/event-landing.src.js + the landing's own form wording (tools/build_event_landing.mjs). */
(function () {
  'use strict';
  if (window.__bbEventLanding) return;
  window.__bbEventLanding = { v: '1' };

  var DATA = {"locales":{"en":{"html":"en","host":"global.beautyblossom.kr","defaultIso":"","messenger":"none","t":{"formTitle":"Ask about event pricing","phName":"Name","phWhatsApp":"WhatsApp number","phMessenger":"","visitLabel":"When are you planning to visit Korea?","visitPlaceholder":"When are you planning to visit Korea?","visitOptions":{"now":"I'm in Korea now","1m":"Within 1 month","1-3m":"1–3 months","research":"Just researching"},"consentShort":"I agree to be contacted by Beauty Blossom Clinic via WhatsApp about my inquiry.","consentLink":"Privacy Policy","formSubmit":"Request a consultation","formSending":"Sending…","doneTitle":"Thank you!","doneBody":"Our English-speaking coordinator will contact you on WhatsApp within 24 hours.","formDoneClose":"OK","formFailTitle":"Submission failed","formFail":"Sending failed. Please try again in a moment — your entries have been kept.","formFailRate":"Up to 3 requests per 5 minutes. Please try again shortly.","formFailPhone":"Please check the WhatsApp number (8–15 digits, include your country code).","replyNote":"We reply within 24 hours","chatNow":"Chat now, no phone number needed","dockChat":"Live chat"}},"ko":{"html":"ko","host":"ko.global.beautyblossom.kr","defaultIso":"KR","messenger":"none","t":{"formTitle":"이벤트 가격 문의하기","phName":"이름","phWhatsApp":"휴대폰 번호","phMessenger":"","visitLabel":"방문 예정 시기","visitPlaceholder":"언제 방문 예정이신가요?","visitOptions":{"now":"지금 한국에 있어요","1m":"1개월 이내","1-3m":"1~3개월","research":"알아보는 중"},"consentShort":"문의 내용에 대해 뷰티블라썸의원이 카카오톡 또는 전화로 연락하는 것에 동의합니다.","consentLink":"개인정보처리방침","formSubmit":"상담 신청하기","formSending":"전송 중…","doneTitle":"감사합니다!","doneBody":"담당자가 24시간 이내에 카카오톡 또는 전화로 연락드립니다.","formDoneClose":"확인","formFailTitle":"전송 실패","formFail":"전송에 실패했습니다. 잠시 후 다시 시도해주세요. 입력한 내용은 그대로 남아 있습니다.","formFailRate":"5분에 최대 3회까지 신청할 수 있습니다. 잠시 후 다시 시도해주세요.","formFailPhone":"휴대폰 번호를 확인해주세요 (국가번호 포함 8~15자리).","replyNote":"24시간 이내에 답변드립니다","chatNow":"연락처 없이 채팅으로 문의하기","dockChat":"실시간 상담"}},"jp":{"html":"ja","host":"jp.global.beautyblossom.kr","defaultIso":"JP","messenger":"line","t":{"formTitle":"イベント価格を相談する","phName":"お名前","phWhatsApp":"携帯電話番号","phMessenger":"LINE ID（任意）","visitLabel":"韓国へのご訪問予定は？","visitPlaceholder":"韓国へのご訪問予定は？","visitOptions":{"now":"いま韓国にいます","1m":"1か月以内","1-3m":"1〜3か月","research":"情報収集中"},"consentShort":"お問い合わせ内容について、ビューティーブロッサムからLINEまたは電話で連絡を受けることに同意します。","consentLink":"プライバシーポリシー","formSubmit":"相談を申し込む","formSending":"送信中…","doneTitle":"ありがとうございます！","doneBody":"日本語担当コーディネーターが24時間以内にLINEまたはお電話でご連絡します。","formDoneClose":"OK","formFailTitle":"送信できませんでした","formFail":"送信に失敗しました。しばらくしてからもう一度お試しください。入力内容はそのまま残っています。","formFailRate":"送信は5分間に3回までです。しばらくしてからもう一度お試しください。","formFailPhone":"電話番号をご確認ください（国番号を含む8〜15桁）。","replyNote":"24時間以内にご返信します","chatNow":"電話番号なしでチャット相談","dockChat":"チャット相談"}},"cn":{"html":"zh-CN","host":"cn.global.beautyblossom.kr","defaultIso":"CN","messenger":"wechat","t":{"formTitle":"咨询活动价格","phName":"姓名","phWhatsApp":"手机号码","phMessenger":"微信号（选填）","visitLabel":"您计划何时来韩国？","visitPlaceholder":"您计划何时来韩国？","visitOptions":{"now":"现在在韩国","1m":"1个月内","1-3m":"1–3个月","research":"先了解看看"},"consentShort":"我同意丽朵皮肤科通过微信或电话就本次咨询与我联系。","consentLink":"隐私政策","formSubmit":"我要咨询","formSending":"提交中…","doneTitle":"感谢您的咨询！","doneBody":"中文客服将在24小时内通过微信或电话与您联系。","formDoneClose":"确定","formFailTitle":"提交失败","formFail":"提交失败，请稍后再试。您填写的内容已保留。","formFailRate":"每5分钟最多提交3次，请稍后再试。","formFailPhone":"请检查手机号码（含国家代码，8–15位数字）。","replyNote":"24小时内回复","chatNow":"无需留电话，直接在线咨询","dockChat":"在线咨询"}},"tw":{"html":"zh-TW","host":"tw.global.beautyblossom.kr","defaultIso":"TW","messenger":"line","t":{"formTitle":"諮詢活動價格","phName":"姓名","phWhatsApp":"手機號碼","phMessenger":"LINE ID（選填）","visitLabel":"您預計什麼時候來韓國？","visitPlaceholder":"您預計什麼時候來韓國？","visitOptions":{"now":"現在人在韓國","1m":"1個月內","1-3m":"1–3個月","research":"先了解看看"},"consentShort":"我同意麗朵皮膚科透過LINE、Email或電話就本次諮詢與我聯繫。","consentLink":"隱私權政策","formSubmit":"我要諮詢","formSending":"傳送中…","doneTitle":"感謝您的諮詢！","doneBody":"中文客服將於24小時內透過LINE或電話與您聯繫。","formDoneClose":"確定","formFailTitle":"送出失敗","formFail":"送出失敗，請稍後再試。您填寫的內容已保留。","formFailRate":"每5分鐘最多送出3次，請稍後再試。","formFailPhone":"請確認手機號碼（含國碼，8–15位數字）。","replyNote":"24小時內回覆","chatNow":"不用留電話，直接線上諮詢","dockChat":"即時諮詢"}},"th":{"html":"th","host":"th.global.beautyblossom.kr","defaultIso":"TH","messenger":"line","t":{"formTitle":"สอบถามราคาโปรโมชั่น","phName":"ชื่อ","phWhatsApp":"เบอร์โทรศัพท์","phMessenger":"LINE ID (ไม่บังคับ)","visitLabel":"คุณวางแผนมาเกาหลีเมื่อไหร่?","visitPlaceholder":"คุณวางแผนมาเกาหลีเมื่อไหร่?","visitOptions":{"now":"ตอนนี้อยู่เกาหลี","1m":"ภายใน 1 เดือน","1-3m":"1–3 เดือน","research":"กำลังหาข้อมูล"},"consentShort":"ฉันยินยอมให้ Beauty Blossom Clinic ติดต่อกลับทาง LINE หรือ WhatsApp เกี่ยวกับการสอบถามของฉัน","consentLink":"นโยบายความเป็นส่วนตัว","formSubmit":"ขอรับคำปรึกษา","formSending":"กำลังส่ง…","doneTitle":"ขอบคุณค่ะ!","doneBody":"เจ้าหน้าที่ภาษาไทยจะติดต่อกลับทาง LINE หรือ WhatsApp ภายใน 24 ชั่วโมง","formDoneClose":"ตกลง","formFailTitle":"ส่งไม่สำเร็จ","formFail":"ส่งข้อมูลไม่สำเร็จ กรุณาลองใหม่อีกครั้งในอีกสักครู่ — ข้อมูลที่กรอกไว้ยังคงอยู่","formFailRate":"ส่งคำขอได้ไม่เกิน 3 ครั้งต่อ 5 นาที กรุณาลองใหม่อีกสักครู่","formFailPhone":"กรุณาตรวจสอบเบอร์โทรศัพท์ (8–15 หลัก รวมรหัสประเทศ)","replyNote":"ตอบกลับภายใน 24 ชั่วโมง","chatNow":"แชทได้เลย ไม่ต้องใส่เบอร์โทร","dockChat":"แชทปรึกษา"}},"hk":{"html":"zh-HK","host":"hk.global.beautyblossom.kr","defaultIso":"HK","messenger":"none","t":{"formTitle":"查詢活動價錢","phName":"姓名","phWhatsApp":"WhatsApp 號碼","phMessenger":"","visitLabel":"你預計何時到訪韓國？","visitPlaceholder":"你預計何時到訪韓國？","visitOptions":{"now":"現在人在韓國","1m":"1個月內","1-3m":"1–3個月","research":"先了解看看"},"consentShort":"我同意 Beauty Blossom 醫學美容診所透過WhatsApp或電話就本次查詢聯絡我。","consentLink":"私隱政策","formSubmit":"我要查詢","formSending":"提交中…","doneTitle":"多謝你的查詢！","doneBody":"中文客服將於24小時內透過WhatsApp或電話聯絡你。","formDoneClose":"確定","formFailTitle":"提交失敗","formFail":"提交失敗，請稍後再試。你填寫的資料已保留。","formFailRate":"每5分鐘最多提交3次，請稍後再試。","formFailPhone":"請檢查WhatsApp號碼（含國家區號，8–15位數字）。","replyNote":"24小時內回覆","chatNow":"毋須留電話，即時對話","dockChat":"即時查詢"}},"vn":{"html":"vi","host":"vn.global.beautyblossom.kr","defaultIso":"VN","messenger":"none","t":{"formTitle":"Hỏi giá ưu đãi","phName":"Họ tên","phWhatsApp":"Số WhatsApp / Zalo","phMessenger":"","visitLabel":"Bạn dự định đến Hàn Quốc khi nào?","visitPlaceholder":"Khi nào đến Hàn Quốc?","visitOptions":{"now":"Tôi đang ở Hàn Quốc","1m":"Trong vòng 1 tháng","1-3m":"1–3 tháng nữa","research":"Đang tìm hiểu"},"consentShort":"Tôi đồng ý để Beauty Blossom Clinic liên hệ với tôi qua WhatsApp hoặc Zalo về yêu cầu tư vấn của mình.","consentLink":"Chính sách bảo mật","formSubmit":"Đăng ký tư vấn","formSending":"Đang gửi…","doneTitle":"Cảm ơn bạn!","doneBody":"Điều phối viên nói tiếng Việt của chúng tôi sẽ liên hệ với bạn qua WhatsApp hoặc Zalo trong vòng 24 giờ.","formDoneClose":"OK","formFailTitle":"Gửi không thành công","formFail":"Gửi không thành công. Vui lòng thử lại sau giây lát — thông tin bạn đã nhập vẫn được giữ nguyên.","formFailRate":"Tối đa 3 yêu cầu trong 5 phút. Vui lòng thử lại sau ít phút.","formFailPhone":"Vui lòng kiểm tra lại số điện thoại (8–15 chữ số, gồm cả mã quốc gia).","replyNote":"Phản hồi trong vòng 24 giờ","chatNow":"Chat ngay, không cần số điện thoại","dockChat":"Chat tư vấn"}}},"countries":[["AU","Australia","61"],["AT","Austria","43"],["BH","Bahrain","973"],["BD","Bangladesh","880"],["BE","Belgium","32"],["BR","Brazil","55"],["BN","Brunei","673"],["KH","Cambodia","855"],["CA","Canada","1"],["CL","Chile","56"],["CN","China","86"],["CO","Colombia","57"],["CZ","Czechia","420"],["DK","Denmark","45"],["EG","Egypt","20"],["FI","Finland","358"],["FR","France","33"],["DE","Germany","49"],["GR","Greece","30"],["HK","Hong Kong","852"],["HU","Hungary","36"],["IN","India","91"],["ID","Indonesia","62"],["IE","Ireland","353"],["IL","Israel","972"],["IT","Italy","39"],["JP","Japan","81"],["KZ","Kazakhstan","7"],["KW","Kuwait","965"],["LA","Laos","856"],["MO","Macao","853"],["MY","Malaysia","60"],["MX","Mexico","52"],["MN","Mongolia","976"],["MM","Myanmar","95"],["NP","Nepal","977"],["NL","Netherlands","31"],["NZ","New Zealand","64"],["NG","Nigeria","234"],["NO","Norway","47"],["OM","Oman","968"],["PK","Pakistan","92"],["PE","Peru","51"],["PH","Philippines","63"],["PL","Poland","48"],["PT","Portugal","351"],["QA","Qatar","974"],["RO","Romania","40"],["RU","Russia","7"],["SA","Saudi Arabia","966"],["SG","Singapore","65"],["ZA","South Africa","27"],["KR","South Korea","82"],["ES","Spain","34"],["LK","Sri Lanka","94"],["SE","Sweden","46"],["CH","Switzerland","41"],["TW","Taiwan","886"],["TH","Thailand","66"],["TR","Türkiye","90"],["UA","Ukraine","380"],["AE","United Arab Emirates","971"],["GB","United Kingdom","44"],["US","United States","1"],["UZ","Uzbekistan","998"],["VN","Vietnam","84"]],"zones":{"AU":"Australia/Lord_Howe,Antarctica/Macquarie,Australia/Hobart,Australia/Melbourne,Australia/Sydney,Australia/Broken_Hill,Australia/Brisbane,Australia/Lindeman,Australia/Adelaide,Australia/Darwin,Australia/Perth,Australia/Eucla","AT":"Europe/Vienna","BH":"Asia/Bahrain","BD":"Asia/Dhaka","BE":"Europe/Brussels","BR":"America/Noronha,America/Belem,America/Fortaleza,America/Recife,America/Araguaina,America/Maceio,America/Bahia,America/Sao_Paulo,America/Campo_Grande,America/Cuiaba,America/Santarem,America/Porto_Velho,America/Boa_Vista,America/Manaus,America/Eirunepe,America/Rio_Branco","BN":"Asia/Brunei","KH":"Asia/Phnom_Penh","CA":"America/St_Johns,America/Halifax,America/Glace_Bay,America/Moncton,America/Goose_Bay,America/Blanc-Sablon,America/Toronto,America/Iqaluit,America/Atikokan,America/Winnipeg,America/Resolute,America/Rankin_Inlet,America/Regina,America/Swift_Current,America/Edmonton,America/Cambridge_Bay,America/Inuvik,America/Creston,America/Dawson_Creek,America/Fort_Nelson,America/Whitehorse,America/Dawson,America/Vancouver,America/Montreal,America/Coral_Harbour","CL":"America/Santiago,America/Coyhaique,America/Punta_Arenas,Pacific/Easter","CN":"Asia/Shanghai,Asia/Urumqi","CO":"America/Bogota","CZ":"Europe/Prague","DK":"Europe/Copenhagen","EG":"Africa/Cairo","FI":"Europe/Helsinki","FR":"Europe/Paris","DE":"Europe/Berlin,Europe/Busingen","GR":"Europe/Athens","HK":"Asia/Hong_Kong","HU":"Europe/Budapest","IN":"Asia/Kolkata,Asia/Calcutta","ID":"Asia/Jakarta,Asia/Pontianak,Asia/Makassar,Asia/Jayapura","IE":"Europe/Dublin","IL":"Asia/Jerusalem","IT":"Europe/Rome","JP":"Asia/Tokyo","KZ":"Asia/Almaty,Asia/Qyzylorda,Asia/Qostanay,Asia/Aqtobe,Asia/Aqtau,Asia/Atyrau,Asia/Oral","KW":"Asia/Kuwait","LA":"Asia/Vientiane","MO":"Asia/Macau","MY":"Asia/Kuala_Lumpur,Asia/Kuching","MX":"America/Mexico_City,America/Cancun,America/Merida,America/Monterrey,America/Matamoros,America/Chihuahua,America/Ciudad_Juarez,America/Ojinaga,America/Mazatlan,America/Bahia_Banderas,America/Hermosillo,America/Tijuana","MN":"Asia/Ulaanbaatar,Asia/Hovd","MM":"Asia/Yangon,Asia/Rangoon","NP":"Asia/Kathmandu,Asia/Katmandu","NL":"Europe/Amsterdam","NZ":"Pacific/Auckland,Pacific/Chatham","NG":"Africa/Lagos","NO":"Europe/Oslo","OM":"Asia/Muscat","PK":"Asia/Karachi","PE":"America/Lima","PH":"Asia/Manila","PL":"Europe/Warsaw","PT":"Europe/Lisbon,Atlantic/Madeira,Atlantic/Azores","QA":"Asia/Qatar","RO":"Europe/Bucharest","RU":"Europe/Kaliningrad,Europe/Moscow,Europe/Kirov,Europe/Volgograd,Europe/Astrakhan,Europe/Saratov,Europe/Ulyanovsk,Europe/Samara,Asia/Yekaterinburg,Asia/Omsk,Asia/Novosibirsk,Asia/Barnaul,Asia/Tomsk,Asia/Novokuznetsk,Asia/Krasnoyarsk,Asia/Irkutsk,Asia/Chita,Asia/Yakutsk,Asia/Khandyga,Asia/Vladivostok,Asia/Ust-Nera,Asia/Magadan,Asia/Sakhalin,Asia/Srednekolymsk,Asia/Kamchatka,Asia/Anadyr","SA":"Asia/Riyadh","SG":"Asia/Singapore","ZA":"Africa/Johannesburg","KR":"Asia/Seoul","ES":"Europe/Madrid,Africa/Ceuta,Atlantic/Canary","LK":"Asia/Colombo","SE":"Europe/Stockholm","CH":"Europe/Zurich","TW":"Asia/Taipei","TH":"Asia/Bangkok","TR":"Europe/Istanbul","UA":"Europe/Simferopol,Europe/Kyiv,Europe/Kiev","AE":"Asia/Dubai","GB":"Europe/London","US":"America/New_York,America/Detroit,America/Kentucky/Louisville,America/Kentucky/Monticello,America/Indiana/Indianapolis,America/Indiana/Vincennes,America/Indiana/Winamac,America/Indiana/Marengo,America/Indiana/Petersburg,America/Indiana/Vevay,America/Chicago,America/Indiana/Tell_City,America/Indiana/Knox,America/Menominee,America/North_Dakota/Center,America/North_Dakota/New_Salem,America/North_Dakota/Beulah,America/Denver,America/Boise,America/Phoenix,America/Los_Angeles,America/Anchorage,America/Juneau,America/Sitka,America/Metlakatla,America/Yakutat,America/Nome,America/Adak,Pacific/Honolulu,America/Indianapolis,America/Louisville","UZ":"Asia/Samarkand,Asia/Tashkent","VN":"Asia/Ho_Chi_Minh,Asia/Saigon"}};                                  // { locales: { ko: { html, host, defaultIso, messenger, t } ... }, countries: [[iso, name, dial] ...], zones: { US: "America/New_York,..." } }
  var API = 'https://global.beautyblossom.kr/api/lead';
  var me = document.currentScript;
  var PATHS = ((me && me.getAttribute('data-paths')) || '/22').split(',').map(function (s) { return s.trim().replace(/\/+$/, ''); });
  var HOSTS = { 'beautyblossom.kr': 'ko', 'www.beautyblossom.kr': 'ko', 'en.beautyblossom.kr': 'en', 'jp.beautyblossom.kr': 'jp', 'cn.beautyblossom.kr': 'cn', 'tw.beautyblossom.kr': 'tw',
    'hk.beautyblossom.kr': 'hk', 'vn.beautyblossom.kr': 'vn', 'www.beautyblossomth.kr': 'th', 'beautyblossomth.kr': 'th' };
  var HTML_LANG = { ko: 'ko', en: 'en', ja: 'jp', 'zh-cn': 'cn', 'zh-tw': 'tw', 'zh-hk': 'hk', th: 'th', vi: 'vn' };
  var doc = document, root = doc.documentElement;
  /* State is kept in attributes on <html>, not classes: the Japanese site rewrites html.className while it loads, which dropped the marker. */
  var reveal = function () { if (root.hasAttribute('data-bbl-pre')) root.style.removeProperty('opacity'); root.removeAttribute('data-bbl-pre'); root.classList.remove('bbl-pre'); };
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var TAGS = false;                                             // Next.js sites: our elements are custom elements, see mountNext
  var mk = function (name) { var el = doc.createElement(TAGS ? name : 'div'); el.className = name; return el; };
  var PERIOD = /\((\d{1,2}\.\d{1,2})\s*[–—~-]\s*(\d{1,2}\.\d{1,2})\)/;
  /* the live-chat widget (bb-home-chat) is loaded by the site itself and may arrive after this script: buttons that open it stay hidden until it is there */
  var chatOn = false, chatWaiters = [];
  var chatCheck = function () {
    if (chatOn || !(window.__bbHome2026 || doc.querySelector('bb-home-chat'))) return;
    chatOn = true; chatWaiters.splice(0).forEach(function (f) { try { f(); } catch (e) { /* a button that cannot be shown stays hidden */ } });
  };
  var whenChat = function (cb) { if (chatOn) cb(); else { chatWaiters.push(cb); chatCheck(); } };
  var titleOf = function (raw, per) { return raw.replace(per ? per[0] : '', '').replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, '').replace(/\s+/g, ' ').trim(); };

  function langOf(explicit) {
    var l = explicit || HOSTS[location.hostname] || HTML_LANG[(root.lang || '').toLowerCase()] || HTML_LANG[(root.lang || '').slice(0, 2).toLowerCase()];
    return DATA.locales[l] ? l : 'en';
  }

  var ICON = {
    tel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.6 3.5h2.7l1.4 3.9-1.9 1.5a12 12 0 0 0 6.3 6.3l1.5-1.9 3.9 1.4v2.7a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z"/></svg>',
    talk: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4.5c4.7 0 8.5 3 8.5 6.8s-3.8 6.8-8.5 6.8c-.7 0-1.4-.1-2-.2L6 20.5l.8-3.6c-2-1.2-3.3-3.2-3.3-5.6 0-3.800 3.800-6.800 8.500-6.800z"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    whatsapp: '<svg viewBox="0 0 448 512" fill="currentColor" aria-hidden="true"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/></svg>',
    line: '<svg viewBox="0 0 512 512" fill="currentColor" aria-hidden="true"><path d="M311 196.8v81.3c0 2.1-1.6 3.7-3.7 3.7h-13c-1.3 0-2.4-.7-3-1.5l-37.3-50.3v48.2c0 2.1-1.6 3.7-3.7 3.7h-13c-2.1 0-3.7-1.6-3.7-3.7V196.9c0-2.1 1.6-3.7 3.7-3.7h12.9c1.1 0 2.4 .6 3 1.6l37.3 50.3V196.9c0-2.1 1.6-3.7 3.7-3.7h13c2.1-.1 3.8 1.6 3.8 3.5zm-93.7-3.7h-13c-2.1 0-3.7 1.6-3.7 3.7v81.3c0 2.1 1.6 3.7 3.7 3.7h13c2.1 0 3.7-1.6 3.7-3.7V196.8c0-1.9-1.6-3.7-3.7-3.7zm-31.4 68.1H150.3V196.8c0-2.1-1.6-3.7-3.7-3.7h-13c-2.1 0-3.7 1.6-3.7 3.7v81.3c0 1 .3 1.8 1 2.5c.7 .6 1.5 1 2.5 1h52.2c2.1 0 3.7-1.6 3.7-3.7v-13c0-1.9-1.6-3.7-3.5-3.7zm193.7-68.1H327.3c-1.9 0-3.7 1.6-3.7 3.7v81.3c0 1.9 1.6 3.7 3.7 3.7h52.2c2.1 0 3.7-1.6 3.7-3.7V265c0-2.1-1.6-3.7-3.7-3.7H344V247.7h35.5c2.1 0 3.7-1.6 3.7-3.7V230.9c0-2.1-1.6-3.7-3.7-3.7H344V213.5h35.5c2.1 0 3.7-1.6 3.7-3.7v-13c-.1-1.9-1.7-3.7-3.7-3.7zM512 93.4V419.4c-.1 51.2-42.1 92.7-93.4 92.6H92.6C41.4 511.9-.1 469.8 0 418.6V92.6C.1 41.4 42.2-.1 93.4 0H419.4c51.2 .1 92.7 42.1 92.6 93.4zM441.6 233.5c0-83.4-83.7-151.3-186.4-151.3s-186.4 67.9-186.4 151.3c0 74.7 66.3 137.4 155.9 149.3c21.8 4.7 19.3 12.7 14.4 42.1c-.8 4.7-3.8 18.4 16.1 10.1s107.3-63.2 146.5-108.2c27-29.7 39.9-59.8 39.9-93.1z"/></svg>'
  };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  /* contact buttons come from the site's own bottom menu, so each country keeps its own channel */
  var KIND = [[/^tel:/i, 'tel'], [/kakao\.com/i, 'kakao'], [/wa\.me|whatsapp/i, 'whatsapp'], [/line\.me|lin\.ee/i, 'line'], [/zalo/i, 'zalo'], [/^#wechat|weixin/i, 'wechat']];
  function quickLinks() {
    var out = [];
    doc.querySelectorAll('.custom-fixed-bottom-menu a[href]').forEach(function (a) {
      var href = a.getAttribute('href');
      for (var i = 0; i < KIND.length; i++) if (KIND[i][0].test(href) && !out.some(function (x) { return x.kind === KIND[i][1]; })) {
        out.push({ kind: KIND[i][1], href: a.href, label: a.textContent.replace(/\s+/g, ' ').trim() || KIND[i][1], el: a });
      }
    });
    return out;
  }
  function privacyHref() {
    var re = /개인정보|privacy|プライバシー|隐私|隱私|私隱|ความเป็นส่วนตัว|bảo mật/i, found = '';
    doc.querySelectorAll('a[href]').forEach(function (a) { if (!found && re.test(a.textContent) && !/^(#|javascript:)/i.test(a.getAttribute('href'))) found = a.href; });
    // a site that words the link differently (Taiwan: 個人資料處理政策): take the link to its /privacy page
    if (!found) doc.querySelectorAll('a[href]').forEach(function (a) { if (!found && /^\/privacy\/?$/.test(a.getAttribute('href'))) found = a.href; });
    return found;
  }
  var blank = function (k) { return k === 'tel' ? '' : ' target="_blank" rel="noopener"'; };
  var iconOf = function (k) { return k === 'tel' ? ICON.tel : ICON.talk; };
  /* the bar's messenger button: the brand mark for WhatsApp and LINE, otherwise the icon the site's own menu shows for that channel */
  var brandIcon = function (o) {
    if (o.kind !== 'tel' && ICON[o.kind]) return ICON[o.kind];
    var pic = o.el && o.el.querySelector('svg, img'), tag = pic ? pic.tagName.toLowerCase() : '';
    if (tag === 'img' && pic.src) return '<img src="' + esc(pic.src) + '" alt="">';
    if (tag === 'svg') { var c = pic.cloneNode(true); ['width', 'height', 'class', 'style'].forEach(function (a) { c.removeAttribute(a); }); c.setAttribute('aria-hidden', 'true'); return c.outerHTML; }
    return ICON.talk;
  };
  /* Next.js sites: a contact button presses the site's own button instead of following the link itself. The site
     opens its own WeChat / Zalo QR window there and counts the click; this keeps both. */
  var press = function (o) { if (o.el && o.el.isConnected) o.el.click(); else window.open(o.href, '_blank', 'noopener'); };
  function wire(scope, quick) {
    if (!TAGS) return;
    scope.querySelectorAll('a[data-k]').forEach(function (a) {
      var o = quick.filter(function (x) { return x.kind === a.getAttribute('data-k'); })[0];
      if (o) a.addEventListener('click', function (e) { e.preventDefault(); press(o); });
    });
  }

  var SHADOW_CSS =
    ':host{all:initial;display:block;font-family:Pretendard,"Pretendard Variable",-apple-system,"Apple SD Gothic Neo","Malgun Gothic","Noto Sans",sans-serif;color:#363636;line-height:1.5;word-break:normal;overflow-wrap:anywhere;--ink:#212121;--muted:#6b6b6b;--line:#e5e5e5;--field:#d5d5d5;--tint:#fbeceb;--deep:#a8524e;--danger:#c62828}' +
    '*{box-sizing:border-box}a{color:inherit}:focus-visible{outline:2px solid var(--deep);outline-offset:2px}[hidden]{display:none!important}' +
    '.top{position:fixed;top:0;left:0;right:0;z-index:2147483000;display:flex;align-items:center;justify-content:space-between;gap:12px;height:52px;padding:0 8px 0 16px;background:#fff;border-bottom:1px solid var(--line)}' +
    '.logo{display:flex;align-items:center;min-height:44px;font-size:15px;font-weight:700;letter-spacing:.08em;color:var(--ink);text-decoration:none}.logo img{display:block;height:15px;width:auto;max-width:220px}' +
    '.icons{display:flex}.ico{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;color:var(--ink);text-decoration:none}.ico svg{width:22px;height:22px}.links{display:none}' +
    '.apply{background:#f7f0ef;padding:28px 16px 32px}.card{background:#fff;border-radius:16px;padding:24px 20px 22px;box-shadow:0 1px 2px rgba(0,0,0,.04),0 10px 28px rgba(33,33,33,.07)}' +
    'h2{margin:0 0 12px;font-size:21px;line-height:1.35;font-weight:700;color:var(--ink);letter-spacing:-.01em}' +
    '.ev{margin:0 0 18px;padding:9px 12px;border-left:3px solid #e9918e;border-radius:0 10px 10px 0;background:#fdf6f5;font-size:14px;line-height:1.45;color:var(--ink);font-weight:600}.ev i{font-style:normal;font-weight:500;color:var(--muted)}' +
    '.field{margin:0 0 14px}.field label{display:block;margin:0 0 6px;font-size:15px;font-weight:700;color:var(--ink)}.field label small{font-size:13px;font-weight:500;color:var(--muted)}' +
    '.field input,.field select{width:100%;height:52px;padding:0 16px;border:1px solid var(--field);border-radius:12px;font:inherit;font-size:16px;color:var(--ink);background:#fff}' +
    '.field select{-webkit-appearance:none;appearance:none;padding-right:36px;background:#fff url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%23363636\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpath d=\'M6 9l6 6 6-6\'/%3E%3C/svg%3E") right 12px center/16px no-repeat}' +
    '.field [aria-invalid="true"]{border-color:var(--danger)}.row{display:flex;gap:8px}.row select{flex:none;width:132px;padding-left:12px}.row input{min-width:0}' +
    '.err,.fail{margin:6px 0 0;font-size:13px;color:var(--danger)}.err:empty{display:none}.fail{margin:12px 0 0;text-align:center;font-size:14px}' +
    '.check{display:flex;align-items:flex-start;gap:10px;margin:18px 0;padding:14px;border-radius:12px;background:#fafafa;font-size:14.5px;cursor:pointer}.check input{flex:none;width:20px;height:20px;margin:1px 0 0;accent-color:var(--ink)}.check a{text-decoration:underline;text-underline-offset:3px}.check.bad{box-shadow:inset 0 0 0 1px var(--danger)}' +
    '.hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}' +
    '.lbl{display:block;margin:0 0 6px;font-size:15px;font-weight:700;color:var(--ink)}.opts{display:grid;grid-template-columns:1fr 1fr;gap:8px}' +
    '.opt{min-height:48px;margin:0;padding:6px 10px;border:1px solid var(--field);border-radius:12px;background:#fff;font:inherit;font-size:15px;line-height:1.25;color:var(--ink);text-align:center;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '.opt[aria-pressed="true"]{border-color:var(--ink);background:var(--ink);color:#fff;font-weight:700}.opts[aria-invalid="true"] .opt{border-color:var(--danger)}' +
    '.reply{margin:0 0 10px;font-size:14px;line-height:1.4;font-weight:600;color:var(--deep);text-align:center}' +
    '.chatnow{display:flex;align-items:center;justify-content:center;gap:8px;min-height:50px;margin:10px 0 0;padding:6px 12px;border:1px solid var(--ink);border-radius:999px;font-size:14.5px;line-height:1.25;font-weight:700;color:var(--ink);text-align:center;cursor:pointer;-webkit-tap-highlight-color:transparent}.chatnow svg{flex:none;width:20px;height:20px}' +
    '.submit{width:100%;height:56px;border:0;border-radius:999px;background:var(--ink);color:#fff;font:inherit;font-size:17px;font-weight:700;cursor:pointer}.submit[disabled]{opacity:.6;cursor:default}' +
    '.done{text-align:center;padding:8px 0 2px}.badge{display:grid;place-items:center;width:56px;height:56px;margin:0 auto 14px;border-radius:50%;background:var(--tint);color:var(--deep)}.badge svg{width:28px;height:28px}.done p{margin:0 0 18px;font-size:15px}' +
    '.ghost{height:46px;padding:0 24px;border:1px solid var(--field);border-radius:999px;background:#fff;font:inherit;font-size:15px;color:var(--ink);cursor:pointer}' +
    '.alt{margin:22px 0 0;padding:20px 0 0;border-top:1px solid var(--line);text-align:center}.alt-t{margin:0 0 4px;font-size:16px;line-height:1.4;font-weight:700;color:var(--ink)}.alt-s{margin:0 0 14px;font-size:14px;line-height:1.45;color:var(--muted)}.alt-s .pc{display:none}' +
    '.qr{display:block;width:min(100%,260px);margin:0 auto;border-radius:14px;overflow:hidden;line-height:0;text-decoration:none;box-shadow:0 6px 18px rgba(33,33,33,.1)}.qr img{display:block;width:100%;height:auto;aspect-ratio:2/3;background:#f3f3f3}' +
    '.done .submit.link{margin:0 0 16px}.done .qr{margin:0 auto 18px}@media (hover:hover) and (pointer:fine){.alt-s .m{display:none}.alt-s .pc{display:inline}}' +
    '.dock{position:fixed;left:0;right:0;bottom:0;z-index:2147483000;display:flex;align-items:center;gap:6px;padding:8px 12px calc(8px + env(safe-area-inset-bottom));background:#fff;border-top:1px solid var(--line);box-shadow:0 -6px 20px rgba(33,33,33,.06);transition:transform .25s ease}' +
    '.dock.off,.dock.typing{transform:translateY(110%)}.dico{flex:none;display:grid;place-items:center;width:48px;height:48px;border:1px solid var(--field);border-radius:50%;color:var(--ink);text-decoration:none}.dico svg,.dico img{display:block;width:24px;height:24px}.dico[data-k="whatsapp"]{color:#1faa53}.dico[data-k="line"]{color:#06c755}' +
    '.cta,.dchat{flex:1 1 0;min-width:0;display:flex;align-items:center;justify-content:center;gap:6px;height:48px;padding:0 10px;border-radius:999px;background:var(--ink);color:#fff;font-size:15px;line-height:1.15;font-weight:700;text-align:center;text-decoration:none;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '.dchat{position:relative;background:#ad1e56}.dchat i{display:none;position:absolute;top:7px;right:12px;width:10px;height:10px;border-radius:50%;background:#ffd84d;box-shadow:0 0 0 2px #ad1e56}.dchat.unread i{display:block}' +
    '.submit.link{display:grid;place-items:center;text-decoration:none}.tel{display:flex;align-items:center;justify-content:center;gap:6px;min-height:44px;margin:10px 0 0;font-size:15px;font-weight:600;color:var(--ink);text-decoration:none}.tel svg{width:18px;height:18px}' +
    '@media (min-width:1024px){.top{height:68px;padding:0 max(40px,calc((100vw - 1060px)/2))}.logo img{height:18px}.icons{display:none}.links{display:flex;align-items:center;gap:22px;font-size:15px}.links a{text-decoration:none;color:#363636}.links .strong{font-weight:700;color:var(--ink)}.links .pill{display:inline-flex;align-items:center;height:40px;padding:0 18px;border:1px solid var(--ink);border-radius:999px;color:var(--ink);font-weight:600}.links .go{display:inline-flex;align-items:center;height:40px;padding:0 20px;border-radius:999px;background:var(--ink);color:#fff;font-weight:700}' +
      '.side .apply{padding:0;background:none}.side .card{max-height:calc(100vh - 108px);overflow:auto;padding:20px 22px 18px;border:1px solid var(--line);box-shadow:0 16px 40px rgba(33,33,33,.08)}.side h2{font-size:19px}.side .ev{margin-bottom:12px;padding:7px 12px;font-size:13.5px}' +
      '.side .field{margin-bottom:10px}.side .field label{margin-bottom:4px;font-size:14px}.side .field input,.side .field select{height:46px;font-size:15px}.side .check{margin:12px 0;padding:10px 12px;font-size:13.5px}.side .submit{height:50px;font-size:16px}.side .alt{margin-top:16px;padding-top:16px}.side .alt-t{font-size:15px}.side .alt-s{margin-bottom:10px;font-size:13.5px}.side .lbl{margin-bottom:4px;font-size:14px}.side .opt{min-height:42px;font-size:14px}.side .reply{margin-bottom:8px;font-size:13.5px}.side .chatnow{min-height:46px;font-size:14px}.dock{display:none}}' +
    '@media (prefers-reduced-motion:reduce){.dock{transition:none}}';
  var KOREAN = (HOSTS[location.hostname] || HTML_LANG[(root.lang || '').toLowerCase()]) === 'ko';   // keep-all suits Korean only: it stops Japanese / Chinese sentences from wrapping
  var mountShadow = function (host, html) { var r = host.attachShadow({ mode: 'open' }); r.innerHTML = '<style>' + SHADOW_CSS + (KOREAN ? ':host{word-break:keep-all;overflow-wrap:break-word}' : '') + '</style>' + html; return r; };

  /* Country consultation card under the submit button and on the thank-you panel (2026-12-23). The images are the
     cards the homepage shows beside its own consultation button (bb-contact-qr-20261217.js). Hong Kong has no card of
     its own and uses the English WhatsApp card (same number); Vietnam has none and keeps the plain form.
     t = heading · m = line on touch screens · pc = line on mouse screens · done = text of the thank-you panel ·
     btn = button on the thank-you panel · msg = message already typed in when that button opens the chat. */
  var QR_BASE = 'https://cdn.beautyblossomth.kr/contact-qr/';   // tw · th · jp cards replaced 2026-12-31 (new LINE accounts)
  var QR = {
    th: { img: '2026-12-31/th-96603480157a.jpg', kind: 'line', href: 'https://line.me/R/ti/p/@beautyblossom.th', id: '@261pvjug',
      t: 'ปรึกษาผ่าน LINE ได้เช่นกัน', m: 'แตะที่ภาพเพื่อเพิ่มเพื่อนและส่งข้อความหาเรา', pc: 'สแกน QR Code เพื่อเพิ่มเพื่อน',
      done: 'ส่งคำขอเรียบร้อยแล้ว กรุณากดปุ่มด้านล่างเพื่อส่งข้อความหาเราทาง LINE เพื่อให้เจ้าหน้าที่ตอบกลับคุณได้',
      btn: 'ปรึกษาผ่าน LINE ทันที', msg: 'ส่งแบบฟอร์มขอปรึกษาแล้ว ชื่อ: {name} / กิจกรรม: {event}' },
    tw: { img: '2026-12-31/tw-ee68d1b33954.jpg', kind: 'line', href: 'https://line.me/R/ti/p/@beautyblossom.tw', id: '@581zrfjm',
      t: '也可以直接用LINE諮詢', m: '點擊圖片加入好友，並傳送訊息給我們', pc: '掃描QR Code加入好友',
      done: '已收到您的諮詢。請點選下方按鈕，透過LINE傳送訊息給我們，客服人員才能在LINE上回覆您。',
      btn: '用LINE立即諮詢', msg: '您好，我已送出諮詢表單。姓名：{name}／活動：{event}' },
    jp: { img: '2026-12-31/jp-7dc510c1f9e1.jpg', kind: 'line', href: 'https://line.me/R/ti/p/@beautyblossom.jp', id: '@091oetun',
      t: 'LINEでもご相談いただけます', m: '画像をタップして友だち追加後、メッセージをお送りください', pc: 'QRコードを読み取って友だち追加してください',
      done: '送信が完了しました。下のボタンからLINEでメッセージをお送りください。LINEでご返信できるようになります。',
      btn: 'LINEで相談を続ける', msg: '相談フォームを送信しました。お名前：{name}／イベント：{event}' },
    en: { img: '2026-12-07/en-8be4553008e2.jpg', kind: 'whatsapp', href: 'https://wa.me/821072157511',
      t: 'You can also reach us on WhatsApp', m: 'Tap the image to message us', pc: 'Scan the QR code to message us',
      done: "We've received your request. You can also message us on WhatsApp now.",
      btn: 'Message us on WhatsApp', msg: "Hi, I've sent a consultation request. Name: {name} / Event: {event}" },
    hk: { img: '2026-12-07/en-8be4553008e2.jpg', kind: 'whatsapp', href: 'https://wa.me/821072157511',
      t: '亦可透過WhatsApp查詢', m: '點按圖片傳送訊息給我們', pc: '掃描QR Code傳送訊息給我們',
      done: '已收到你的查詢。你亦可按下方按鈕，透過WhatsApp傳送訊息給我們。',
      btn: '以WhatsApp聯絡', msg: '你好，我已提交查詢表格。姓名：{name}／活動：{event}' },
    ko: { img: '2026-12-07/ko-5d8a887451cb.jpg', kind: 'kakao', href: 'https://pf.kakao.com/_yrHCn',
      t: '카카오톡으로도 상담하실 수 있습니다', m: '이미지를 누르면 카카오톡 상담으로 연결됩니다', pc: 'QR코드를 스캔해 주세요',
      done: '신청이 접수되었습니다. 카카오톡으로도 상담하실 수 있습니다.', btn: '카카오톡 상담하기' },
    cn: { img: '2026-12-07/cn-024324887d03.jpg', kind: 'wechat',                 // WeChat: the picture only, read by a long press or a scan
      t: '也可以通过微信咨询', m: '长按图片识别二维码，添加微信', pc: '请用微信扫描二维码',
      done: '已收到您的咨询。请扫描或长按二维码添加微信，方便我们回复您。' }
  };
  var FINE = !!(window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches);   // mouse screen: the card is scanned rather than tapped
  function qrCard(q, place) {
    var img = '<img src="' + QR_BASE + q.img + '" alt="' + esc(q.t) + '" width="378" height="567" loading="lazy" decoding="async">';
    return q.href ? '<a class="qr" data-c="' + place + '" href="' + esc(q.href) + '" target="_blank" rel="noopener">' + img + '</a>' : '<span class="qr">' + img + '</span>';
  }
  /* the chat with the request already typed in. WhatsApp takes the text everywhere; LINE only in its app, so on a mouse
     screen the button leads to the add-friend page like the card does. */
  function chatHref(q, name, title) {
    var msg = q.msg ? q.msg.replace('{name}', function () { return name; }).replace('{event}', function () { return title; }) : '';
    if (msg && q.kind === 'whatsapp') return q.href + '?text=' + encodeURIComponent(msg);
    if (msg && q.kind === 'line' && !FINE) return 'https://line.me/R/oaMessage/' + encodeURIComponent(q.id) + '/?' + encodeURIComponent(msg);
    return q.href;
  }

  /* ── the form (same fields, wording and consent text as the live landing form) ── */

  // This flag limits new funnel metrics to the five campaign sites.
  function campaignPage(ctx) {
    return HOSTS[location.hostname] === ctx.lang && /^(en|jp|hk|tw|th)$/.test(ctx.lang);
  }
  function measure(ctx, event) {
    if (!campaignPage(ctx)) {
      if (event === 'lead_submit') {
        try { if (typeof window.gtag === 'function') window.gtag('event', event, { source: 'homepage_event', lang: ctx.lang }); }
        catch (ignore) { /* preserve non-campaign behavior */ }
      }
      return;
    }
    try {
      if (typeof window.gtag === 'function') {
        window.gtag('event', event, { form_origin: 'homepage_event', lang: ctx.lang,
          page_location: location.origin + location.pathname });
      }
    } catch (ignore) { /* analytics cannot prevent saving */ }
  }
  function adsAllowed(ctx) {
    // Contact permission is separate from advertising consent. No CMP signal = no ad event.
    try {
      return campaignPage(ctx) && typeof window.bbMetaLeadConsent === 'function' &&
        window.bbMetaLeadConsent() === true;
    } catch (ignore) { return false; }
  }
  /* Meta "Lead": one for each new request the intake has confirmed, on the five advertised countries' own sites.
     Not tied to campaignPage(), which is the GA4 funnel's list and has no Vietnam. A duplicate is answered with dup and a
     request stopped as spam without an id, so neither gets here. The request id is all that goes along. */
  function sendLead(ctx, res, eventId) {
    if (HOSTS[location.hostname] !== ctx.lang || !/^(en|tw|hk|vn|th)$/.test(ctx.lang)) return;
    if (res.status < 200 || res.status > 299 || res.j.dup || res.j.event_id !== eventId) return;
    try { if (typeof window.fbq === 'function') window.fbq('track', 'Lead', {}, { eventID: eventId }); }
    catch (ignore) { /* an ad signal must not get in the way of the thank-you screen */ }
  }
  /* Default country code on a site without a fixed one (the English site). The device's time zone says where the visitor
     is (a visitor in London or Singapore often has a US-English browser); the browser language's region is the fallback. */
  function placeIso() {
    var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { /* no time zone: the language decides */ }
    if (tz && DATA.zones) for (var k in DATA.zones) if ((',' + DATA.zones[k] + ',').indexOf(',' + tz + ',') >= 0) return k;
    var m = /-([A-Za-z]{2})$/.exec(navigator.language || ''), g = m ? m[1].toUpperCase() : '';
    return DATA.countries.some(function (c) { return c[0] === g; }) ? g : 'US';
  }
  function buildForm(host, ctx, variant) {
    var L = DATA.locales[ctx.lang], t = L.t, openedAt = Date.now(), eventId = '';
    var iso = L.defaultIso || placeIso();
    var qr = QR[ctx.lang];
    var wechat = L.messenger === 'wechat';                        // LINE ID is not asked any more: the clinic's official LINE account cannot write to a customer first
    var domestic = ctx.lang === 'ko';                           // Korea: mobile number only, no country code, no visit timing
    var privacy = ctx.privacy || ('https://' + L.host + '/privacy');
    var rootEl = mountShadow(host, '<div class="' + variant + '"><section class="apply"><div class="card"><form novalidate>' +
      '<h2>' + esc(t.formTitle) + '</h2><p class="ev"></p>' +
      (domestic ? '' : '<div class="field"><span class="lbl" id="vl">' + esc(t.visitLabel) + '</span><div class="opts" role="group" aria-labelledby="vl">' +
        ['now', '1m', '1-3m', 'research'].map(function (k) { return '<button class="opt" type="button" aria-pressed="false" data-v="' + k + '">' + esc(t.visitOptions[k]) + '</button>'; }).join('') +
        '</div><input id="v" name="visit" type="hidden" value=""></div>') +
      '<div class="field"><label for="n">' + esc(t.phName) + '</label><input id="n" name="name" type="text" autocomplete="name" maxlength="80"></div>' +
      (domestic
        ? '<div class="field"><label for="p">' + esc(t.phWhatsApp) + '</label><input id="p" name="phone" type="tel" inputmode="numeric" autocomplete="tel" maxlength="13" placeholder="010-0000-0000"><p class="err" id="ep" role="alert"></p></div>'
        : '<div class="field"><label for="p">' + esc(t.phWhatsApp) + '</label><div class="row"><select name="cc" aria-label="' + esc(t.phWhatsApp) + '">' +
          DATA.countries.map(function (c) { return '<option value="' + c[2] + '" data-iso="' + c[0] + '"' + (c[0] === iso ? ' selected' : '') + '>+' + c[2] + ' ' + esc(c[1]) + '</option>'; }).join('') +
          '</select><input id="p" name="phone" type="tel" inputmode="tel" autocomplete="tel-national" maxlength="20"></div><p class="err" id="ep" role="alert"></p></div>') +
      (wechat ? '<div class="field"><label for="m">WeChat ID</label><input id="m" name="messenger" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="80" placeholder="' + esc(t.phMessenger || 'WeChat ID') + '"></div>' : '') +
      '<label class="check"><input type="checkbox" name="consent" id="c"><span>' + esc(t.consentShort) + ' <a href="' + esc(privacy) + '" target="_blank" rel="noopener">' + esc(t.consentLink) + '</a></span></label>' +
      '<div class="hp" aria-hidden="true"><label>Company<input type="text" name="company" tabindex="-1" autocomplete="off"></label></div>' +
      '<p class="reply">' + esc(t.replyNote) + '</p><button class="submit" type="submit">' + esc(t.formSubmit) + '</button><p class="fail" role="alert" hidden></p>' +
      '<bb-consultation class="chatnow" role="button" tabindex="0" hidden>' + ICON.talk + '<span>' + esc(t.chatNow) + '</span></bb-consultation>' +
      (qr ? '<div class="alt"><p class="alt-t">' + esc(qr.t) + '</p><p class="alt-s"><span class="m">' + esc(qr.m) + '</span><span class="pc">' + esc(qr.pc) + '</span></p>' + qrCard(qr, 'form-card') + '</div>' : '') +
      '</form><div class="done" hidden><div class="badge">' + ICON.check + '</div><h2 tabindex="-1">' + esc(t.doneTitle) + '</h2><p>' + esc(qr ? qr.done : t.doneBody) + '</p>' +
      (qr && qr.btn ? '<a class="submit link chat" data-c="done-button" href="' + esc(qr.href) + '" target="_blank" rel="noopener">' + esc(qr.btn) + '</a>' : '') + (qr ? qrCard(qr, 'done-card') : '') +
      '<button class="ghost" type="button">' + esc(t.formDoneClose) + '</button></div></div></section></div>');
    var ev = rootEl.querySelector('.ev'); ev.appendChild(doc.createTextNode(ctx.title)); if (ctx.period) { var pi = doc.createElement('i'); pi.textContent = ' · ' + ctx.period; ev.appendChild(pi); }

    var form = rootEl.querySelector('form'), done = rootEl.querySelector('.done'), fail = rootEl.querySelector('.fail'), btn = rootEl.querySelector('.submit');
    var nameEl = rootEl.getElementById('n'), phoneEl = rootEl.getElementById('p'), visitEl = rootEl.getElementById('v'), consentEl = rootEl.getElementById('c'), checkEl = rootEl.querySelector('.check');
    var visitBox = rootEl.querySelector('.opts'), chatNow = rootEl.querySelector('.chatnow');
    var viewed = false, began = false, seenForm;
    function viewForm() {
      if (viewed) return;
      viewed = true;
      if (seenForm) seenForm.disconnect();
      measure(ctx, 'bb_form_view');
    }
    function firstInput(e) {
      if (began || !e.target || e.target.name === 'company') return;
      viewForm(); began = true;
      measure(ctx, 'bb_form_start');
    }
    form.addEventListener('input', firstInput);
    form.addEventListener('change', firstInput);
    if (campaignPage(ctx) && 'IntersectionObserver' in window) {
      seenForm = new IntersectionObserver(function (entries) {
        if (entries.some(function (entry) { return entry.isIntersecting && entry.intersectionRatio >= 0.5; })) viewForm();
      }, { threshold: [0.5] });
      // counted only once the picture above the form has arrived: a form still on its way down is not one the visitor saw
      (ctx.steady || function (cb) { cb(); })(function () { if (!viewed) seenForm.observe(nameEl); });
    }
    var mark = function (el, bad) { el.setAttribute('aria-invalid', bad ? 'true' : 'false'); };
    // a tap on the card or on the thank-you button is counted, once per tap; no name or number goes with it
    rootEl.querySelectorAll('a[data-c]').forEach(function (a) {
      a.addEventListener('click', function () {
        try { if (typeof window.gtag === 'function') window.gtag('event', 'contact_click', { channel: qr.kind, place: a.getAttribute('data-c'), lang: ctx.lang, source: 'homepage_event' }); } catch (x) { /* analytics must never break the form */ }
        try { if (typeof window.fbq === 'function') window.fbq('track', 'Contact'); } catch (x) { /* same */ }
      });
    });
    var phoneOf = function () {                                   // same rule as the landing (lib/phone.ts composePhone)
      var s = phoneEl.value.trim(); if (s.charAt(0) === '+') return '+' + s.replace(/\D/g, '');
      var d = s.replace(/\D/g, '').replace(/^0+/, ''); return d ? '+' + (domestic ? '82' : form.elements.cc.value) + d : '';
    };
    nameEl.addEventListener('input', function () { if (nameEl.value.trim()) mark(nameEl, false); });
    var phoneMsg = domestic ? '휴대폰 번호를 010-0000-0000 형식으로 입력해 주세요.' : t.formFailPhone;
    phoneEl.addEventListener('input', function () {
      if (domestic) { var d = phoneEl.value.replace(/\D/g, '').slice(0, 11); phoneEl.value = d.length < 4 ? d : d.length < 8 ? d.slice(0, 3) + '-' + d.slice(3) : d.slice(0, 3) + '-' + d.slice(3, 7) + '-' + d.slice(7); }
      mark(phoneEl, false); rootEl.getElementById('ep').textContent = '';
    });
    var pickVisit = function (v) { visitEl.value = v; Array.prototype.forEach.call(visitBox.children, function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-v') === v)); }); };
    if (visitBox) visitBox.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.opt') : null; if (!b) return;
      pickVisit(b.getAttribute('data-v')); mark(visitBox, false); firstInput({ target: visitEl });
    });
    // "chat without leaving contact details": opens the site's live-chat window (the widget listens for clicks on this element)
    chatNow.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); chatNow.click(); } });
    whenChat(function () { chatNow.hidden = false; });
    consentEl.addEventListener('change', function () { if (consentEl.checked) checkEl.classList.remove('bad'); });

    form.addEventListener('submit', function (e) {
      e.preventDefault(); if (btn.disabled) return;
      measure(ctx, 'bb_submit_click');
      var name = nameEl.value.trim(), phone = phoneOf();
      var okName = !!name, okPhone = domestic ? /^\+8210\d{7,8}$|^\+821[16789]\d{7,8}$/.test(phone) : /^\+?\d{8,15}$/.test(phone), okVisit = !visitEl || !!visitEl.value, okConsent = consentEl.checked;
      mark(nameEl, !okName); mark(phoneEl, !okPhone); if (visitBox) mark(visitBox, !okVisit); checkEl.classList.toggle('bad', !okConsent);
      rootEl.getElementById('ep').textContent = okPhone ? '' : phoneMsg;
      fail.hidden = true;
      if (!okName || !okPhone || !okVisit || !okConsent) measure(ctx, 'bb_form_invalid');
      if (!okVisit) return visitBox.querySelector('.opt').focus(); if (!okName) return nameEl.focus(); if (!okPhone) return phoneEl.focus(); if (!okConsent) return consentEl.focus();
      var q = new URLSearchParams(location.search), g = function (k) { return (q.get(k) || '').slice(0, 150); };
      eventId = eventId || (window.crypto && crypto.randomUUID ? crypto.randomUUID() : 'ev-' + Date.now() + '-' + Math.random().toString(16).slice(2, 10));
      var payload = {
        name: name.slice(0, 80), phone: phone, visit: visitEl ? visitEl.value : '', messenger: form.elements.messenger ? form.elements.messenger.value.trim().slice(0, 80) : '', email: '',
        consent: true, lang: ctx.lang, treatment: 'general', page_slug: (ctx.lang + '-event-' + ctx.id).slice(0, 32), source: 'homepage-event',
        event_id: eventId, elapsed_ms: Date.now() - openedAt, items: [], company: form.elements.company.value,
        message: ('[Event] ' + ctx.title + (ctx.period ? ' (' + ctx.period + ')' : '') + ' | ' + ctx.url).slice(0, 1000),
        utm_source: g('utm_source'), utm_medium: g('utm_medium'), utm_campaign: g('utm_campaign'), utm_content: g('utm_content'), utm_term: g('utm_term'),
        fbclid: (q.get('fbclid') || '').slice(0, 200), referrer: (doc.referrer || '').slice(0, 300), page: location.href.slice(0, 500)
      };
      if (payload.utm_source === 'meta' && payload.utm_medium === 'paid_social' &&
          payload.utm_campaign === 'home_2701_' + ctx.lang && payload.fbclid && adsAllowed(ctx)) {
        payload.meta_ads_consent = true;
      }
      btn.disabled = true; btn.textContent = t.formSending;
      measure(ctx, 'bb_submit_sent');
      var restore = function (msg) { btn.disabled = false; btn.textContent = t.formSubmit; if (msg) { fail.textContent = msg; fail.hidden = false; } };
      fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { status: r.status, j: j }; }); })
        .then(function (res) {
          var acknowledged = res.j && res.j.ok === true && (!campaignPage(ctx) ||
            (res.status >= 200 && res.status < 300 && res.j.event_id === eventId));
          if (!acknowledged) measure(ctx, 'bb_submit_error');
          if (acknowledged) {
            var chat = done.querySelector('.chat'); if (chat) chat.href = chatHref(qr, name, ctx.title);   // the request is stored by now; the app is never opened by itself
            form.hidden = true; done.hidden = false; done.querySelector('h2').focus({ preventScroll: true }); restore('');
            // D1 replies to duplicates with the original request ID. A honeypot has no receipt.
            measure(ctx, campaignPage(ctx) && res.j.dup ? 'bb_duplicate' : 'lead_submit');
            sendLead(ctx, res, eventId);
          } else if (res.status === 429) restore(t.formFailRate);
          else if (res.j && res.j.error === 'bad_phone') { restore(''); mark(phoneEl, true); rootEl.getElementById('ep').textContent = phoneMsg; phoneEl.focus(); }
          else restore(t.formFail);
        })
        .catch(function () { measure(ctx, 'bb_submit_error'); restore(t.formFail); });
    });
    done.querySelector('.ghost').addEventListener('click', function () { form.reset(); if (visitBox) pickVisit(''); eventId = ''; openedAt = Date.now(); done.hidden = true; form.hidden = false; });
    return rootEl;
  }

  /* where the page leads to a messenger instead of a form: the event, the channel button, the phone number */
  function buildContact(host, ctx, quick, onCta) {
    var tel = quick.filter(function (o) { return o.kind === 'tel'; })[0];
    var r = mountShadow(host, '<div class="side"><section class="apply"><div class="card"><p class="ev"></p><a class="submit link" href="#">' + esc(ctx.ctaLabel) + '</a>' +
      (tel ? '<a class="tel" data-k="tel" href="' + esc(tel.href) + '">' + ICON.tel + esc(tel.href.replace(/^tel:/i, '')) + '</a>' : '') + '</div></section></div>');
    var ev = r.querySelector('.ev'); ev.appendChild(doc.createTextNode(ctx.title)); if (ctx.period) { var pi = doc.createElement('i'); pi.textContent = ' · ' + ctx.period; ev.appendChild(pi); }
    r.querySelector('.link').addEventListener('click', function (e) { e.preventDefault(); onCta(); });
    wire(r, quick);
    return r;
  }

  function buildTop(ctx, quick, withCta, onCta) {
    var host = mk('bbl-top'); if (TAGS) doc.body.appendChild(host); else doc.body.insertBefore(host, doc.body.firstChild);
    var t = DATA.locales[ctx.lang].t;
    var r = mountShadow(host, '<header class="top"><a class="logo" href="/" aria-label="Beauty Blossom">' + (ctx.logo ? '<img src="' + esc(ctx.logo) + '" alt="Beauty Blossom">' : 'BEAUTY BLOSSOM') + '</a>' +
      /* phone screens: one phone icon and one messenger icon (the first of the site's menu); the bottom bar lists every channel by name */
      '<div class="icons">' + quick.filter(function (o) { return o.kind === 'tel' || o === quick.filter(function (x) { return x.kind !== 'tel'; })[0]; }).map(function (o) { return '<a class="ico" data-k="' + o.kind + '" href="' + esc(o.href) + '"' + blank(o.kind) + ' aria-label="' + esc(o.label) + '">' + iconOf(o.kind) + '</a>'; }).join('') + '</div>' +
      '<nav class="links">' + (ctx.listHref ? '<a href="' + esc(ctx.listHref) + '">' + esc(ctx.listLabel) + '</a>' : '') +
        quick.filter(function (o) { return o.kind !== ctx.ctaKind; }).map(function (o) { return '<a class="' + (o.kind === 'tel' ? 'strong' : 'pill') + '" data-k="' + o.kind + '" href="' + esc(o.href) + '"' + blank(o.kind) + '>' + esc(o.kind === 'tel' ? o.href.replace(/^tel:/i, '') : o.label) + '</a>'; }).join('') +
        (withCta ? '<a class="go" href="#">' + esc(ctx.ctaLabel || t.formSubmit) + '</a>' : '') + '</nav></header>');
    var go = r.querySelector('.go'); if (go) go.addEventListener('click', function (e) { e.preventDefault(); onCta(); });
    wire(r, quick);
    return host;
  }
  var BAR_CHANNEL = { ko: 'kakao', en: 'whatsapp', hk: 'whatsapp', jp: 'line', tw: 'line', th: 'line', cn: 'wechat', vn: 'zalo' };   // the messenger each country's bar shows when the site's menu has it
  function buildDock(ctx, quick, formHost, onCta) {
    var host = mk('bbl-dock'); doc.body.appendChild(host);
    var t = DATA.locales[ctx.lang].t;
    /* one messenger icon, then live chat and the request button at the same size. The live-chat widget's own floating
       button is hidden on these pages at phone widths (BASE_CSS); the chat button here opens the same window. */
    var chans = quick.filter(function (o) { return o.kind !== 'tel' && o.kind !== ctx.ctaKind; });
    var first = chans.filter(function (o) { return o.kind === BAR_CHANNEL[ctx.lang]; })[0] || chans[0];
    var r = mountShadow(host, '<nav class="dock">' +
      (first ? '<a class="dico" data-k="' + first.kind + '" href="' + esc(first.href) + '"' + blank(first.kind) + ' aria-label="' + esc(first.label) + '">' + brandIcon(first) + '</a>' : '') +
      '<bb-consultation class="dchat" role="button" tabindex="0" hidden><span>' + esc(t.dockChat) + '</span><i></i></bb-consultation>' +
      '<a class="cta" href="#">' + esc(ctx.ctaLabel || t.formSubmit) + '</a></nav>');
    var dock = r.querySelector('.dock'), chat = r.querySelector('.dchat');
    wire(r, quick);
    r.querySelector('.cta').addEventListener('click', function (e) { e.preventDefault(); if (!ctx.ctaKind) measure(ctx, 'bb_form_cta'); onCta(); });
    chat.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); chat.click(); } });
    var io = null, seen = null, tries = 0;
    // an unread reply is flagged on the widget's own button, which is hidden here: the same dot goes on this one
    var follow = function () {
      var w = doc.querySelector('bb-home-chat'), b = w && w.shadowRoot && w.shadowRoot.querySelector('.bbw-launcher');
      if (!b) { if (tries++ < 30) setTimeout(follow, tries < 12 ? 250 : 1500); return; }
      var sync = function () { chat.classList.toggle('unread', b.hasAttribute('data-unread')); };
      sync(); if ('MutationObserver' in window) { seen = new MutationObserver(sync); seen.observe(b, { attributes: true, attributeFilter: ['data-unread'] }); }
    };
    whenChat(function () { chat.hidden = false; follow(); });
    if ('IntersectionObserver' in window) { io = new IntersectionObserver(function (en) { dock.classList.toggle('off', en[0].isIntersecting); }, { rootMargin: '-25% 0px -25% 0px' }); io.observe(formHost); }
    // typing: the bar leaves, so the field being filled in is not covered when the keyboard pushes the bar up
    var typing = function () {
      var a = formHost.shadowRoot && formHost.shadowRoot.activeElement, vv = window.visualViewport;
      dock.classList.toggle('typing', !!(a && /^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName) && a.type !== 'checkbox') || !!(vv && vv.height < window.innerHeight - 160));
    };
    var leave = function () { setTimeout(typing, 60); };
    formHost.addEventListener('focusin', typing); formHost.addEventListener('focusout', leave);
    if (window.visualViewport) window.visualViewport.addEventListener('resize', typing);
    host.__stop = function () {
      if (io) io.disconnect(); if (seen) seen.disconnect(); tries = 99;
      formHost.removeEventListener('focusin', typing); formHost.removeEventListener('focusout', leave);
      if (window.visualViewport) window.visualViewport.removeEventListener('resize', typing);
    };
    return host;
  }
  /* The form sits under the first picture. Where that picture carries no size of its own (Imweb posts) room for it is kept from
     the start: the posters are 1080 × 1350, and the real proportion replaces that as soon as the file's header has arrived. */
  function reserve(img) {
    if (!img || (img.complete && img.naturalWidth) || (img.getAttribute('width') && img.getAttribute('height'))) return;
    img.style.aspectRatio = '4 / 5';
    var n = 0, fix = function () { if (!img.naturalWidth || !img.naturalHeight) return false; img.style.aspectRatio = img.naturalWidth + ' / ' + img.naturalHeight; return true; };
    (function poll() { if (!fix() && !img.complete && n++ < 150) setTimeout(poll, 100); })();
    img.addEventListener('load', fix); img.addEventListener('error', function () { img.style.aspectRatio = ''; });
  }
  function steady(img, cb) {
    var done = false, go = function () { if (done) return; done = true; setTimeout(cb, 50); };
    if (!img || img.complete) go(); else { img.addEventListener('load', go); img.addEventListener('error', go); }
  }
  var scrollToForm = function (formHost) { var y = formHost.getBoundingClientRect().top + window.scrollY - (window.innerWidth >= 1024 ? 84 : 60); window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' }); };

  /* the site's own fixed bars (announcement strip, header, bottom menu, side buttons) are found by where they sit,
     not by name: the country sites use different class names for the same parts. Widgets with their own shadow
     root or custom elements (the live-chat widget) are never touched. */
  function sweep(hidden) {
    Array.prototype.forEach.call(doc.body.children, function (el) {
      if (el.shadowRoot || el.tagName.indexOf('-') > 0 || /^bbl-/.test(el.className) || el.classList.contains('bbl-hide') || el.classList.contains('section_wrap') || el.classList.contains('bb-page')) return;
      var cs = getComputedStyle(el); if ((cs.position !== 'fixed' && cs.position !== 'sticky') || cs.display === 'none' || cs.visibility === 'hidden') return;
      var r = el.getBoundingClientRect(); if (!r.width || !r.height) return;
      var wide = r.width >= window.innerWidth * 0.8;
      var topBar = wide && r.top <= 60 && r.height <= 320;
      var bottomBar = cs.position === 'fixed' && wide && r.bottom >= window.innerHeight - 4 && r.height <= 140;
      var sideRail = cs.position === 'fixed' && r.width <= 90 && r.height >= 150 && (r.right >= window.innerWidth - 40 || r.left <= 40);
      if (topBar || bottomBar || sideRail) { el.classList.add('bbl-hide'); hidden.push(el); }
    });
  }
  /* Next.js sites: the sheet sits inside a custom element under <body>. A bare <style> in <head> could be taken by React for one of its own. */
  function addStyle(cssText) {
    var s = doc.createElement('style'); s.id = 'bbl-style'; s.textContent = cssText;
    if (!TAGS) { doc.head.appendChild(s); return s; }
    var holder = mk('bbl-css'); holder.hidden = true; holder.appendChild(s); doc.body.appendChild(holder); return holder;
  }
  /* phone widths: the live-chat widget's floating button would sit on the pictures, so it is hidden and the bottom bar carries the chat button; its open window stays */
  var BASE_CSS = '@media (max-width:1023.98px){html[data-bbl-on] bb-home-chat:not([data-open]){visibility:hidden!important}}' +
    'html[data-bbl-on] .bbl-hide{display:none!important}@media (max-width:1023px){html[data-bbl-on] body{padding-bottom:64px}}';

  /* ───────── Imweb: read the post view of the event board ───────── */
  function mountImweb() {
    var q = new URLSearchParams(location.search);
    if (q.get('bmode') !== 'view' || PATHS.indexOf(location.pathname.replace(/\/+$/, '')) < 0) return false;
    var board = doc.querySelector('.widget.board'), view = board && board.querySelector('.board_view');
    var h1 = view && view.querySelector('h1.view_tit'), body = view && view.querySelector('.board_txt_area [class*="_comment_body"]');
    var shots = body ? Array.prototype.filter.call(body.children, function (el) { return el.querySelector('img'); }) : [];
    var section = board && board.closest('.section_wrap');
    if (!h1 || !shots.length || !section) return false;

    var raw = h1.textContent.replace(/\s+/g, ' ').trim();
    var per = /\((\d{1,2}\.\d{1,2})\s*[–—~-]\s*(\d{1,2}\.\d{1,2})\)/.exec(raw);
    var listHref = location.pathname.replace(/\/+$/, '') || '/';
    var listLink = doc.querySelector('a[href="' + listHref + '"], a[href="' + listHref + '/"]');
    var logo = doc.querySelector('[class*="mobile-logo"] img, [class*="logo"] img');
    var idx = (q.get('idx') || '').replace(/\D/g, '');
    var ctx = { lang: langOf(), id: idx, title: raw.replace(per ? per[0] : '', '').replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, '').replace(/\s+/g, ' ').trim(), period: per ? per[1] + ' – ' + per[2] : '',
      url: location.origin + listHref + '/?bmode=view&idx=' + idx, logo: logo ? logo.src : '', privacy: privacyHref(), listHref: listHref, listLabel: (listLink && listLink.textContent.replace(/\s+/g, ' ').trim().slice(0, 30)) || '←' };
    var quick = quickLinks();

    addStyle(BASE_CSS +
      'html[data-bbl-on] .bbl-sec{padding-top:52px!important}' +
      'html[data-bbl-on] .bbl-sec .board_view,html[data-bbl-on] .bbl-sec .board_txt_area{padding:0!important;margin:0!important}' +
      /* the English site styles a generic ".header" class as its fixed page header, which also catches this title block: reset it */
      'html[data-bbl-on] .bbl-sec .board-title{display:block!important;position:static!important;top:auto!important;left:auto!important;width:auto!important;height:auto!important;min-height:0!important;z-index:auto!important;background:none!important;box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;margin:0!important;padding:14px 16px!important;border:0!important;text-align:left!important}' +
      'html[data-bbl-on] .bbl-sec h1.view_tit{display:block!important;margin:4px 0 0!important;padding:0!important;font-size:19px!important;line-height:1.35!important;font-weight:700!important;color:#212121!important;letter-spacing:-.01em!important;word-break:' + (KOREAN ? 'keep-all' : 'normal') + ';overflow-wrap:anywhere;text-align:left!important}' +
      'html[data-bbl-on] .bbl-back{display:inline-flex;align-items:center;gap:2px;min-height:28px;font-size:13px;color:#6b6b6b;text-decoration:none}html[data-bbl-on] .bbl-back svg{width:14px;height:14px}' +
      'html[data-bbl-on] .bbl-period{display:inline-block;margin:8px 0 0;padding:3px 10px;border-radius:999px;background:#fbeceb;color:#a8524e;font-size:13px;font-weight:600;line-height:1.5}' +
      'html[data-bbl-on] .bbl-body{margin:0!important;padding:0!important}' +
      'html[data-bbl-on] .bbl-body>.bbl-shot{margin:0!important;padding:0!important;line-height:0!important;text-align:center}' +
      'html[data-bbl-on] .bbl-body>.bbl-shot img{display:block!important;width:100%!important;max-width:100%!important;height:auto!important;margin:0!important}' +
      '@media (max-width:1023px){html[data-bbl-on] .bbl-sec .inside,html[data-bbl-on] .bbl-sec .doz_row,html[data-bbl-on] .bbl-sec .col-dz{padding-left:0!important;padding-right:0!important;margin-left:0!important;margin-right:0!important;max-width:none!important}}' +
      '@media (min-width:640px) and (max-width:1023px){html[data-bbl-on] .bbl-sec .board-title,html[data-bbl-on] .bbl-body{max-width:620px;margin-left:auto!important;margin-right:auto!important}}' +
      '@media (min-width:1024px){html[data-bbl-on] .bbl-sec{padding-top:92px!important}' +
        'html[data-bbl-on] .bbl-sec .board-title{max-width:1060px;margin:0 auto!important;padding:2px 0 16px!important}html[data-bbl-on] .bbl-sec h1.view_tit{font-size:28px!important}' +
        'html[data-bbl-on] .bbl-body{display:grid!important;grid-template-columns:minmax(0,620px) 400px;column-gap:40px;row-gap:16px;align-items:start;justify-content:center;max-width:1060px;margin:0 auto 48px!important}' +
        'html[data-bbl-on] .bbl-body>*{grid-column:1}html[data-bbl-on] .bbl-body>.bbl-form{grid-column:2;grid-row:1 / span var(--bbl-rows,5);position:sticky;top:92px}html[data-bbl-on] .bbl-body>.bbl-shot img{border-radius:14px}}');

    var hidden = [], hide = function (el) { if (el) { el.classList.add('bbl-hide'); hidden.push(el); } };
    for (var s = section.previousElementSibling; s; s = s.previousElementSibling) if (s.classList.contains('section_wrap')) hide(s);
    view.querySelectorAll('.board_summary, .comment_section').forEach(hide);
    section.classList.add('bbl-sec'); body.classList.add('bbl-body');
    shots.forEach(function (el) { el.classList.add('bbl-shot'); });
    h1.setAttribute('data-bbl-original', raw); h1.textContent = ctx.title;
    var back = doc.createElement('a'); back.className = 'bbl-back'; back.href = listHref; back.innerHTML = ICON.back + esc(ctx.listLabel === '←' ? '' : ctx.listLabel);
    if (ctx.listLabel === '←') back.setAttribute('aria-label', 'Back');
    h1.parentNode.insertBefore(back, h1);
    if (ctx.period) { var chip = doc.createElement('p'); chip.className = 'bbl-period'; chip.textContent = ctx.period; h1.parentNode.insertBefore(chip, h1.nextSibling); }
    root.setAttribute('data-bbl-on', '1'); root.setAttribute('data-bbl-event', ctx.title);   // the live-chat widget offers this event as the visitor's first choice
    sweep(hidden);
    // Where <html> and <body> both set overflow, <body> becomes a scroll box that never scrolls and position:sticky stops working
    // (Japanese site). Keep the horizontal clipping but let the page itself be the scroller.
    if (getComputedStyle(root).overflowY !== 'visible' && getComputedStyle(doc.body).overflowY !== 'visible' && doc.body.scrollHeight <= doc.body.clientHeight + 1) {
      doc.body.style.setProperty('overflow-x', 'clip', 'important'); doc.body.style.setProperty('overflow-y', 'visible', 'important');
    }

    var formHost = doc.createElement('div'); formHost.className = 'bbl-form';
    var firstImg = shots[0].querySelector('img');
    reserve(firstImg); ctx.steady = function (cb) { steady(firstImg, cb); };
    body.insertBefore(formHost, shots[0].nextSibling);          // phone widths: right under the first picture (wide screens place it beside the post: the grid above)
    body.style.setProperty('--bbl-rows', body.children.length + 1);
    buildForm(formHost, ctx, 'side');
    var go = function () { scrollToForm(formHost); };
    var bars = [buildTop(ctx, quick, false, go), buildDock(ctx, quick, formHost, go)];
    var refreshBars = function () {                              // the site's bottom menu (source of the contact buttons) and the policy link come at the end of the page
      var q2 = quickLinks(), p2 = privacyHref();
      if (p2 && !ctx.privacy) { ctx.privacy = p2; var a = formHost.shadowRoot.querySelector('.check a'); if (a) a.href = p2; }
      if (q2.length === quick.length) return;
      quick = q2; bars.forEach(function (h) { if (h.__stop) h.__stop(); h.remove(); });
      bars = [buildTop(ctx, quick, false, go), buildDock(ctx, quick, formHost, go)];
    };
    // the site keeps room above the page for its own fixed header: close whatever that room is on this site
    var snap = function () { section.style.marginTop = ''; var off = Math.round(section.getBoundingClientRect().top + window.scrollY); if (off) section.style.marginTop = -off + 'px'; };
    var settle = function () { sweep(hidden); snap(); };
    var late = function () { settle(); refreshBars(); };
    snap(); window.addEventListener('resize', settle); window.addEventListener('load', late);
    if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', late);
    return true;
  }

  /* ───────── Next.js sites (cn / tw / th / hk / vn): an event post is /events/<slug> ─────────
     Nothing is added, moved or rewritten inside the part of the page that React owns. The bars and the form are
     custom elements placed directly under <body> and the style sheet goes into <head>: React skips tags it does
     not expect there when it attaches to the page (a <div> would be mistaken for one of the site's own). The post
     itself (title, images) is only restyled, so its text and markup stay exactly as the server sent them. */
  var NOFORM = {};                                              // a country listed here (e.g. th: 'line') leads to that messenger instead of a form; none at the moment
  var NEXT_CSS =
    'html[data-bbl-on] body>.banner-container,html[data-bbl-on] body>header.header,html[data-bbl-on] body>.full-menu,html[data-bbl-on] body>.menu-overlay,html[data-bbl-on] body>.mobile-header,html[data-bbl-on] body>.side-menu,html[data-bbl-on] body>.floating-banner,html[data-bbl-on] body>.custom-fixed-bottom-menu{display:none!important}' +
    'html[data-bbl-on] .bb-page{padding-top:0!important;margin-top:var(--bbl-snap,0px)!important}' +
    'html[data-bbl-on] main.bb-event-post{max-width:620px!important;margin:0 auto!important;padding:66px 0 0!important}' +
    'html[data-bbl-on] main.bb-event-post>.bb-t-hero{display:block!important;min-height:0!important;margin:0!important;padding:0 16px 14px!important;text-align:left!important}' +
    'html[data-bbl-on] main.bb-event-post .bb-event-post-board{margin:0!important}' +
    'html[data-bbl-on] main.bb-event-post .bb-event-post-board a{display:inline-flex!important;align-items:center;min-height:28px;font-size:13px!important;font-weight:400!important;letter-spacing:0!important;color:#6b6b6b!important;text-decoration:none!important}' +
    'html[data-bbl-on] main.bb-event-post .bb-event-post-board a::before{content:"";width:7px;height:7px;margin:0 7px 0 3px;border-left:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(45deg)}' +
    'html[data-bbl-on] main.bb-event-post h1{display:block!important;margin:4px 0 0!important;padding:0!important;font-size:19px!important;line-height:1.35!important;font-weight:700!important;color:#212121!important;letter-spacing:-.01em!important;text-align:left!important;word-break:normal;overflow-wrap:anywhere}' +
    'html[data-bbl-on] main.bb-event-post .bb-event-post-date,html[data-bbl-on] main.bb-event-post>.bb-event-post-nav{display:none!important}' +
    'html[data-bbl-on] main.bb-event-post>figure.bb-t-imagefull{margin:0!important;padding:0!important;line-height:0}' +
    'html[data-bbl-on] main.bb-event-post>figure.bb-t-imagefull img{display:block!important;width:100%!important;height:auto!important;border-radius:0!important}' +
    'html[data-bbl-on] main.bb-event-post>section:not(.bb-t-hero){margin-top:0!important;margin-bottom:0!important}' +
    '@media (min-width:640px) and (max-width:1023px){html[data-bbl-on] .bbl-form{max-width:620px;margin:0 auto}}' +
    '@media (max-width:1023.98px){html[data-bbl-on] .bbl-form[data-inline]{position:absolute;top:var(--bbl-form-y,0px);left:0;right:0;z-index:5}}' +
    '@media (min-width:1024px){html[data-bbl-on]{--bbl-w:min(1060px,calc(100vw - 96px));--bbl-x:calc((100vw - var(--bbl-w))/2)}' +
      'html[data-bbl-on] main.bb-event-post{max-width:none!important;width:calc(var(--bbl-w) - 440px)!important;margin:0 0 48px var(--bbl-x)!important;padding:92px 0 0!important}' +
      'html[data-bbl-on] main.bb-event-post>.bb-t-hero{padding:2px 0 16px!important}html[data-bbl-on] main.bb-event-post h1{font-size:28px!important}' +
      'html[data-bbl-on] main.bb-event-post>figure.bb-t-imagefull{margin:0 0 16px!important}html[data-bbl-on] main.bb-event-post>figure.bb-t-imagefull img{border-radius:14px!important}' +
      'html[data-bbl-on] .bbl-form{position:fixed;top:92px;left:calc(var(--bbl-x) + var(--bbl-w) - 400px);width:400px;z-index:40}}';

  function mountNext() {
    var m = /^\/events\/([^\/]+)\/?$/.exec(location.pathname); if (!m) return false;
    var main = doc.querySelector('main.bb-event-post'), page = main && main.closest('.bb-page'), h1 = main && main.querySelector('h1');
    if (!h1 || !page || page.parentNode !== doc.body || !main.querySelector('img, .bb-t-code')) return false;
    var lang = langOf(), mode = NOFORM[lang] || '';
    TAGS = true;
    var quick = quickLinks(), ctaLink = mode ? quick.filter(function (o) { return o.kind === mode; })[0] : null;
    if (mode && !ctaLink) return false;                         // no such channel on this page: leave it as it is
    var raw = h1.textContent.replace(/\s+/g, ' ').trim(), per = PERIOD.exec(raw);
    var boardLink = main.querySelector('.bb-event-post-board a');
    var logo = doc.querySelector('.mobile-header [class*="logo"] img, header.header [class*="logo"] img');
    var id = m[1]; try { id = decodeURIComponent(id); } catch (e) { /* keep the raw segment */ }
    var ctx = { lang: lang, id: id.replace(/[^A-Za-z0-9_-]/g, '').slice(0, 60), title: titleOf(raw, per), period: per ? per[1] + ' – ' + per[2] : '',
      url: location.origin + location.pathname, logo: logo ? (logo.currentSrc || logo.src) : '', privacy: privacyHref(),
      listHref: boardLink ? boardLink.getAttribute('href') : '/events', listLabel: (boardLink && boardLink.textContent.replace(/\s+/g, ' ').trim().slice(0, 30)) || '←' };
    if (ctaLink) {                                              // wording of the site's own side button for that channel, e.g. "ปรึกษาผ่าน LINE"
      var same = Array.prototype.filter.call(doc.querySelectorAll('.floating-banner a[href]'), function (a) { return a.getAttribute('href') === ctaLink.el.getAttribute('href'); })[0];
      ctx.ctaKind = mode; ctx.ctaLabel = (same && same.textContent.replace(/\s+/g, ' ').trim().slice(0, 40)) || ctaLink.label;
    }

    var style = null, hosts = [], formHost = null, keep = null, ro = null;
    // phone widths: the form is shown right under the first picture. It stays outside the part of the page React owns: the
    // picture's block gets a bottom margin as tall as the form (a style rule of ours, nothing is written into that markup)
    // and the form is laid over that room.
    var firstImg = main.querySelector('figure.bb-t-imagefull img, .bb-t-code img'), anchor = firstImg && (firstImg.closest('figure') || firstImg.parentElement);
    if (ctaLink || (anchor && (anchor === main || !main.contains(anchor)))) anchor = null;
    ctx.steady = function (cb) { steady(firstImg, cb); };
    try {
      style = addStyle(BASE_CSS + NEXT_CSS);
      root.setAttribute('data-bbl-on', '1'); root.setAttribute('data-bbl-event', ctx.title);
      // the site keeps room above the page for its fixed header: close whatever is left of it
      var snap = function () { root.style.setProperty('--bbl-snap', '0px'); var off = Math.round(page.getBoundingClientRect().top + window.scrollY); root.style.setProperty('--bbl-snap', (off ? -off : 0) + 'px'); };
      snap();
      formHost = mk('bbl-form'); doc.body.insertBefore(formHost, page.nextSibling);
      var go;
      if (ctaLink) { go = function () { press(ctaLink); }; buildContact(formHost, ctx, quick, go); }
      else { go = function () { scrollToForm(formHost); }; buildForm(formHost, ctx, 'side'); }
      hosts = [formHost, buildTop(ctx, quick, !!ctaLink, go), buildDock(ctx, quick, formHost, go)];
      var rule = doc.createElement('style'), lastPath = ''; style.appendChild(rule);
      var place = function () {
        if (!anchor) return;
        var parts = []; for (var n = anchor; n && n !== main; n = n.parentElement) parts.unshift(':nth-child(' + (Array.prototype.indexOf.call(n.parentElement.children, n) + 1) + ')');
        var path = parts.join('>');
        if (path !== lastPath) { lastPath = path; rule.textContent = '@media (max-width:1023.98px){html[data-bbl-on][data-bbl-on] main.bb-event-post>' + path + '{margin-bottom:var(--bbl-form-h,0px)!important}}'; }
        // the form starts at the picture's own lower edge; a block that is a little taller than its picture (a paragraph's line gap) gives that much less margin
        var edge = firstImg.getBoundingClientRect().bottom, gap = Math.max(0, Math.round(anchor.getBoundingClientRect().bottom - edge));
        root.style.setProperty('--bbl-form-h', Math.max(0, formHost.offsetHeight - gap) + 'px');
        root.style.setProperty('--bbl-form-y', Math.round(edge + window.scrollY) + 'px');
      };
      if (anchor) {
        formHost.setAttribute('data-inline', ''); place();
        if ('ResizeObserver' in window) { ro = new ResizeObserver(place); ro.observe(main); ro.observe(formHost); }
      }
      // wide screens: the form is fixed beside the post; lift it when the site footer comes up so the two never overlap
      var footer = doc.querySelector('footer.bb-site-footer'), tick = 0;
      var clamp = function () {
        tick = 0;
        if (!footer || window.innerWidth < 1024) { formHost.style.transform = ''; return; }
        var over = 92 + formHost.offsetHeight + 24 - footer.getBoundingClientRect().top;
        formHost.style.transform = over > 0 ? 'translateY(' + -Math.round(over) + 'px)' : '';
      };
      window.addEventListener('scroll', function () { if (!tick) tick = window.requestAnimationFrame(clamp); }, { passive: true });
      var settle = function () { snap(); place(); clamp(); };
      window.addEventListener('resize', settle); window.addEventListener('load', settle);
      if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', settle);
      // if the site rebuilds <html> (it drops attributes it does not know), put the marker back
      if ('MutationObserver' in window) {
        keep = new MutationObserver(function () {
          if (!root.hasAttribute('data-bbl-on')) root.setAttribute('data-bbl-on', '1');
          if (!root.hasAttribute('data-bbl-event')) root.setAttribute('data-bbl-event', ctx.title);
          if (!root.style.getPropertyValue('--bbl-snap')) { snap(); place(); }
        });
        keep.observe(root, { attributes: true, attributeFilter: ['data-bbl-on', 'data-bbl-event', 'style'] });
      }
      return true;
    } catch (e) {                                               // anything unexpected: give the page back untouched
      if (keep) keep.disconnect(); if (ro) ro.disconnect();
      hosts.concat(formHost ? [formHost] : []).forEach(function (h) { if (h && h.__stop) h.__stop(); if (h && h.parentNode) h.parentNode.removeChild(h); });
      if (style && style.parentNode) style.parentNode.removeChild(style);
      root.removeAttribute('data-bbl-on'); root.removeAttribute('data-bbl-event'); root.style.removeProperty('--bbl-snap'); root.style.removeProperty('--bbl-form-h'); root.style.removeProperty('--bbl-form-y');
      return false;
    }
  }

  function start() {
    var done = false;
    try { done = mountImweb() || mountNext(); } catch (e) { done = false; }
    if (done) {
      window.__bbEventLanding.on = true;
      [0, 500, 1500, 4000, 9000].forEach(function (ms) { setTimeout(chatCheck, ms); }); window.addEventListener('load', chatCheck);
    }
    reveal();
  }
  /* Run as soon as the post has been parsed, not at the end of the page: the visitor should not see the old header
     first. Imweb: the board section has a next sibling. Next.js: the site's bottom menu (source of the contact
     buttons) is in. DOMContentLoaded is the fallback. */
  var started = false, once = function () { if (started) return; started = true; start(); };
  if (doc.readyState !== 'loading') once();
  else {
    doc.addEventListener('DOMContentLoaded', function () { if (!started) once(); else if (!window.__bbEventLanding.on && !doc.querySelector('.bbl-top')) { started = false; once(); } });
    (function poll() {
      if (started) return;
      var v = doc.querySelector('.widget.board .board_view'), sec = v && v.closest('.section_wrap');
      if (sec && sec.nextElementSibling) return once();
      var menu = doc.querySelector('main.bb-event-post') && doc.querySelector('body>.custom-fixed-bottom-menu');
      if (menu && menu.nextElementSibling) return once();
      window.requestAnimationFrame(poll);
    })();
  }
})();
