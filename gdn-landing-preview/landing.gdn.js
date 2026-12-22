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
  window.__bbEventLanding = { v: 'gdn-mock-1' };

  var DATA = {"locales":{"en":{"html":"en","host":"global.beautyblossom.kr","defaultIso":"","messenger":"none","t":{"formTitle":"Leave your contact details","phName":"Name","phWhatsApp":"WhatsApp number","phMessenger":"","visitLabel":"When are you planning to visit Korea?","visitPlaceholder":"When are you planning to visit Korea?","visitOptions":{"now":"I'm in Korea now","1m":"Within 1 month","1-3m":"1–3 months","research":"Just researching"},"consentShort":"I agree to be contacted by Beauty Blossom Clinic via WhatsApp about my inquiry.","consentLink":"Privacy Policy","formSubmit":"Send request","formSending":"Sending…","doneTitle":"Thank you!","doneBody":"Our English-speaking coordinator will contact you on WhatsApp within 24 hours.","formDoneClose":"OK","formFailTitle":"Submission failed","formFail":"Sending failed. Please try again in a moment — your entries have been kept.","formFailRate":"Up to 3 requests per 5 minutes. Please try again shortly.","formFailPhone":"Please check the WhatsApp number (8–15 digits, include your country code)."}},"ko":{"html":"ko","host":"ko.global.beautyblossom.kr","defaultIso":"KR","messenger":"none","t":{"formTitle":"연락처를 남겨주세요","phName":"이름","phWhatsApp":"휴대폰 번호","phMessenger":"","visitLabel":"방문 예정 시기","visitPlaceholder":"언제 방문 예정이신가요?","visitOptions":{"now":"지금 한국에 있어요","1m":"1개월 이내","1-3m":"1~3개월","research":"알아보는 중"},"consentShort":"문의 내용에 대해 뷰티블라썸의원이 카카오톡 또는 전화로 연락하는 것에 동의합니다.","consentLink":"개인정보처리방침","formSubmit":"상담 신청","formSending":"전송 중…","doneTitle":"감사합니다!","doneBody":"담당자가 24시간 이내에 카카오톡 또는 전화로 연락드립니다.","formDoneClose":"확인","formFailTitle":"전송 실패","formFail":"전송에 실패했습니다. 잠시 후 다시 시도해주세요. 입력한 내용은 그대로 남아 있습니다.","formFailRate":"5분에 최대 3회까지 신청할 수 있습니다. 잠시 후 다시 시도해주세요.","formFailPhone":"휴대폰 번호를 확인해주세요 (국가번호 포함 8~15자리)."}},"jp":{"html":"ja","host":"jp.global.beautyblossom.kr","defaultIso":"JP","messenger":"line","t":{"formTitle":"ご連絡先をお知らせください","phName":"お名前","phWhatsApp":"携帯電話番号","phMessenger":"LINE ID（任意）","visitLabel":"韓国へのご訪問予定は？","visitPlaceholder":"韓国へのご訪問予定は？","visitOptions":{"now":"いま韓国にいます","1m":"1か月以内","1-3m":"1〜3か月","research":"情報収集中"},"consentShort":"お問い合わせ内容について、ビューティーブロッサムからLINEまたは電話で連絡を受けることに同意します。","consentLink":"プライバシーポリシー","formSubmit":"送信する","formSending":"送信中…","doneTitle":"ありがとうございます！","doneBody":"日本語担当コーディネーターが24時間以内にLINEまたはお電話でご連絡します。","formDoneClose":"OK","formFailTitle":"送信できませんでした","formFail":"送信に失敗しました。しばらくしてからもう一度お試しください。入力内容はそのまま残っています。","formFailRate":"送信は5分間に3回までです。しばらくしてからもう一度お試しください。","formFailPhone":"電話番号をご確認ください（国番号を含む8〜15桁）。"}},"cn":{"html":"zh-CN","host":"cn.global.beautyblossom.kr","defaultIso":"CN","messenger":"wechat","t":{"formTitle":"留下您的联系方式","phName":"姓名","phWhatsApp":"手机号码","phMessenger":"微信号（选填）","visitLabel":"您计划何时来韩国？","visitPlaceholder":"您计划何时来韩国？","visitOptions":{"now":"现在在韩国","1m":"1个月内","1-3m":"1–3个月","research":"先了解看看"},"consentShort":"我同意丽朵皮肤科通过微信或电话就本次咨询与我联系。","consentLink":"隐私政策","formSubmit":"提交咨询","formSending":"提交中…","doneTitle":"感谢您的咨询！","doneBody":"中文客服将在24小时内通过微信或电话与您联系。","formDoneClose":"确定","formFailTitle":"提交失败","formFail":"提交失败，请稍后再试。您填写的内容已保留。","formFailRate":"每5分钟最多提交3次，请稍后再试。","formFailPhone":"请检查手机号码（含国家代码，8–15位数字）。"}},"tw":{"html":"zh-TW","host":"tw.global.beautyblossom.kr","defaultIso":"TW","messenger":"line","t":{"formTitle":"留下您的聯絡方式","phName":"姓名","phWhatsApp":"手機號碼","phMessenger":"LINE ID（選填）","visitLabel":"您預計什麼時候來韓國？","visitPlaceholder":"您預計什麼時候來韓國？","visitOptions":{"now":"現在人在韓國","1m":"1個月內","1-3m":"1–3個月","research":"先了解看看"},"consentShort":"我同意麗朵皮膚科透過LINE、Email或電話就本次諮詢與我聯繫。","consentLink":"隱私權政策","formSubmit":"送出諮詢","formSending":"傳送中…","doneTitle":"感謝您的諮詢！","doneBody":"中文客服將於24小時內透過LINE或電話與您聯繫。","formDoneClose":"確定","formFailTitle":"送出失敗","formFail":"送出失敗，請稍後再試。您填寫的內容已保留。","formFailRate":"每5分鐘最多送出3次，請稍後再試。","formFailPhone":"請確認手機號碼（含國碼，8–15位數字）。"}},"th":{"html":"th","host":"th.global.beautyblossom.kr","defaultIso":"TH","messenger":"line","t":{"formTitle":"ฝากข้อมูลติดต่อของคุณ","phName":"ชื่อ","phWhatsApp":"เบอร์โทรศัพท์","phMessenger":"LINE ID (ไม่บังคับ)","visitLabel":"คุณวางแผนมาเกาหลีเมื่อไหร่?","visitPlaceholder":"คุณวางแผนมาเกาหลีเมื่อไหร่?","visitOptions":{"now":"ตอนนี้อยู่เกาหลี","1m":"ภายใน 1 เดือน","1-3m":"1–3 เดือน","research":"กำลังหาข้อมูล"},"consentShort":"ฉันยินยอมให้ Beauty Blossom Clinic ติดต่อกลับทาง LINE หรือ WhatsApp เกี่ยวกับการสอบถามของฉัน","consentLink":"นโยบายความเป็นส่วนตัว","formSubmit":"ส่งคำขอ","formSending":"กำลังส่ง…","doneTitle":"ขอบคุณค่ะ!","doneBody":"เจ้าหน้าที่ภาษาไทยจะติดต่อกลับทาง LINE หรือ WhatsApp ภายใน 24 ชั่วโมง","formDoneClose":"ตกลง","formFailTitle":"ส่งไม่สำเร็จ","formFail":"ส่งข้อมูลไม่สำเร็จ กรุณาลองใหม่อีกครั้งในอีกสักครู่ — ข้อมูลที่กรอกไว้ยังคงอยู่","formFailRate":"ส่งคำขอได้ไม่เกิน 3 ครั้งต่อ 5 นาที กรุณาลองใหม่อีกสักครู่","formFailPhone":"กรุณาตรวจสอบเบอร์โทรศัพท์ (8–15 หลัก รวมรหัสประเทศ)"}},"hk":{"html":"zh-HK","host":"hk.global.beautyblossom.kr","defaultIso":"HK","messenger":"none","t":{"formTitle":"留下你的聯絡資料","phName":"姓名","phWhatsApp":"WhatsApp 號碼","phMessenger":"","visitLabel":"你預計何時到訪韓國？","visitPlaceholder":"你預計何時到訪韓國？","visitOptions":{"now":"現在人在韓國","1m":"1個月內","1-3m":"1–3個月","research":"先了解看看"},"consentShort":"我同意 Beauty Blossom 醫學美容診所透過WhatsApp或電話就本次查詢聯絡我。","consentLink":"私隱政策","formSubmit":"提交查詢","formSending":"提交中…","doneTitle":"多謝你的查詢！","doneBody":"中文客服將於24小時內透過WhatsApp或電話聯絡你。","formDoneClose":"確定","formFailTitle":"提交失敗","formFail":"提交失敗，請稍後再試。你填寫的資料已保留。","formFailRate":"每5分鐘最多提交3次，請稍後再試。","formFailPhone":"請檢查WhatsApp號碼（含國家區號，8–15位數字）。"}},"vn":{"html":"vi","host":"vn.global.beautyblossom.kr","defaultIso":"VN","messenger":"none","t":{"formTitle":"Để lại thông tin liên hệ","phName":"Họ tên","phWhatsApp":"Số WhatsApp / Zalo","phMessenger":"","visitLabel":"Bạn dự định đến Hàn Quốc khi nào?","visitPlaceholder":"Khi nào đến Hàn Quốc?","visitOptions":{"now":"Tôi đang ở Hàn Quốc","1m":"Trong vòng 1 tháng","1-3m":"1–3 tháng nữa","research":"Đang tìm hiểu"},"consentShort":"Tôi đồng ý để Beauty Blossom Clinic liên hệ với tôi qua WhatsApp hoặc Zalo về yêu cầu tư vấn của mình.","consentLink":"Chính sách bảo mật","formSubmit":"Gửi yêu cầu","formSending":"Đang gửi…","doneTitle":"Cảm ơn bạn!","doneBody":"Điều phối viên nói tiếng Việt của chúng tôi sẽ liên hệ với bạn qua WhatsApp hoặc Zalo trong vòng 24 giờ.","formDoneClose":"OK","formFailTitle":"Gửi không thành công","formFail":"Gửi không thành công. Vui lòng thử lại sau giây lát — thông tin bạn đã nhập vẫn được giữ nguyên.","formFailRate":"Tối đa 3 yêu cầu trong 5 phút. Vui lòng thử lại sau ít phút.","formFailPhone":"Vui lòng kiểm tra lại số điện thoại (8–15 chữ số, gồm cả mã quốc gia)."}}},"countries":[["AU","Australia","61"],["AT","Austria","43"],["BH","Bahrain","973"],["BD","Bangladesh","880"],["BE","Belgium","32"],["BR","Brazil","55"],["BN","Brunei","673"],["KH","Cambodia","855"],["CA","Canada","1"],["CL","Chile","56"],["CN","China","86"],["CO","Colombia","57"],["CZ","Czechia","420"],["DK","Denmark","45"],["EG","Egypt","20"],["FI","Finland","358"],["FR","France","33"],["DE","Germany","49"],["GR","Greece","30"],["HK","Hong Kong","852"],["HU","Hungary","36"],["IN","India","91"],["ID","Indonesia","62"],["IE","Ireland","353"],["IL","Israel","972"],["IT","Italy","39"],["JP","Japan","81"],["KZ","Kazakhstan","7"],["KW","Kuwait","965"],["LA","Laos","856"],["MO","Macao","853"],["MY","Malaysia","60"],["MX","Mexico","52"],["MN","Mongolia","976"],["MM","Myanmar","95"],["NP","Nepal","977"],["NL","Netherlands","31"],["NZ","New Zealand","64"],["NG","Nigeria","234"],["NO","Norway","47"],["OM","Oman","968"],["PK","Pakistan","92"],["PE","Peru","51"],["PH","Philippines","63"],["PL","Poland","48"],["PT","Portugal","351"],["QA","Qatar","974"],["RO","Romania","40"],["RU","Russia","7"],["SA","Saudi Arabia","966"],["SG","Singapore","65"],["ZA","South Africa","27"],["KR","South Korea","82"],["ES","Spain","34"],["LK","Sri Lanka","94"],["SE","Sweden","46"],["CH","Switzerland","41"],["TW","Taiwan","886"],["TH","Thailand","66"],["TR","Türkiye","90"],["UA","Ukraine","380"],["AE","United Arab Emirates","971"],["GB","United Kingdom","44"],["US","United States","1"],["UZ","Uzbekistan","998"],["VN","Vietnam","84"]]};                                  // { locales: { ko: { html, host, defaultIso, messenger, t } ... }, countries: [[iso, name, dial] ...] }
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
  var titleOf = function (raw, per) { return raw.replace(per ? per[0] : '', '').replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, '').replace(/\s+/g, ' ').trim(); };

  function langOf(explicit) {
    var l = explicit || HOSTS[location.hostname] || HTML_LANG[(root.lang || '').toLowerCase()] || HTML_LANG[(root.lang || '').slice(0, 2).toLowerCase()];
    return DATA.locales[l] ? l : 'en';
  }

  var ICON = {
    tel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.6 3.5h2.7l1.4 3.9-1.9 1.5a12 12 0 0 0 6.3 6.3l1.5-1.9 3.9 1.4v2.7a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z"/></svg>',
    talk: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4.5c4.7 0 8.5 3 8.5 6.8s-3.8 6.8-8.5 6.8c-.7 0-1.4-.1-2-.2L6 20.5l.8-3.6c-2-1.2-3.3-3.2-3.3-5.6 0-3.800 3.800-6.800 8.500-6.800z"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
  };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  /* ── GDN variant ── wording for the treatment picker, the quick bar and the two-button bottom bar.
     Drafts: each language's staff should check them. The value sent with a request is always the English name. */
  var GDN = {
    en: { pick: 'Which treatments are you interested in?', hint: 'Select all that apply', items: ['Ultherapy Prime', 'Thermage FLX', 'Oligio XM', 'XERF Lifting', 'Potenza', 'Rejuran & Skin Boosters', '1:1 Doctor Skin Diagnosis'], quick: 'Pick the treatments you like and ask us', quickSub: 'Takes about 30 seconds', lead: 'Leave my contact', chat: 'Live chat' },
    jp: { pick: 'ご興味のある施術をお選びください', hint: '複数選択できます', items: ['ウルセラピー プライム', 'サーマジ FLX', 'オリジオ XM', 'XERF リフティング', 'ポテンツァ', 'リジュラン＆スキンブースター', '医師による1:1肌診断'], quick: '気になる施術を選んでご相談ください', quickSub: '30秒ほどで完了します', lead: '連絡先を残す', chat: 'チャット相談' },
    tw: { pick: '您對哪些療程有興趣？', hint: '可複選', items: ['Ultherapy Prime', 'Thermage FLX', 'Oligio XM', 'XERF 拉提', 'Potenza', 'Rejuran 與水光類療程', '醫師一對一膚況諮詢'], quick: '勾選有興趣的療程，立即諮詢', quickSub: '約 30 秒即可完成', lead: '留下聯絡方式', chat: '即時諮詢' },
    hk: { pick: '您對哪些療程有興趣？', hint: '可選多項', items: ['Ultherapy Prime', 'Thermage FLX', 'Oligio XM', 'XERF 提升', 'Potenza', 'Rejuran 及水光類療程', '醫生一對一皮膚諮詢'], quick: '選擇有興趣的療程，立即查詢', quickSub: '約 30 秒即可完成', lead: '留下聯絡方式', chat: '即時對話' },
    cn: { pick: '您对哪些项目感兴趣？', hint: '可多选', items: ['Ultherapy Prime', 'Thermage FLX', 'Oligio XM', 'XERF 提拉', 'Potenza', 'Rejuran 及水光类项目', '医生一对一皮肤咨询'], quick: '选择感兴趣的项目，立即咨询', quickSub: '约 30 秒即可完成', lead: '留下联系方式', chat: '在线咨询' },
    th: { pick: 'สนใจหัตถการใดบ้าง', hint: 'เลือกได้มากกว่า 1 รายการ', items: ['Ultherapy Prime', 'Thermage FLX', 'Oligio XM', 'XERF ยกกระชับ', 'Potenza', 'Rejuran และสกินบูสเตอร์', 'ปรึกษาผิวกับแพทย์แบบ 1:1'], quick: 'เลือกหัตถการที่สนใจ แล้วรับคำปรึกษา', quickSub: 'ใช้เวลาประมาณ 30 วินาที', lead: 'ฝากข้อมูลติดต่อ', chat: 'แชตสด' },
    vn: { pick: 'Bạn quan tâm đến liệu trình nào?', hint: 'Có thể chọn nhiều mục', items: ['Ultherapy Prime', 'Thermage FLX', 'Oligio XM', 'Nâng cơ XERF', 'Potenza', 'Rejuran & Skin Booster', 'Bác sĩ tư vấn da 1:1'], quick: 'Chọn liệu trình bạn quan tâm và nhận tư vấn', quickSub: 'Chỉ mất khoảng 30 giây', lead: 'Để lại thông tin', chat: 'Chat trực tiếp' },
    ko: { pick: '관심 있는 시술을 선택해 주세요', hint: '여러 개 선택할 수 있어요', items: ['울쎄라피 프라임', '써마지 FLX', '올리지오 XM', '세르프 리프팅', '포텐자', '리쥬란·스킨부스터', '1:1 원장 피부 진단'], quick: '관심 시술을 고르고 상담 받기', quickSub: '30초면 끝나요', lead: '연락처 남기기', chat: '실시간 채팅' }
  };
  var PRIMARY = { en: 'whatsapp', jp: 'line', tw: 'line', hk: 'whatsapp', cn: 'wechat', th: 'line', vn: 'zalo', ko: 'kakao' };   // the one messenger kept in the top bar
  var primaryOf = function (ctx, quick) { return quick.filter(function (o) { return o.kind === PRIMARY[ctx.lang]; })[0] || quick.filter(function (o) { return o.kind !== 'tel'; })[0] || null; };
  var CLICK_IDS = ['gclid', 'gbraid', 'wbraid'];                // Google Ads click ids, kept next to utm_* and fbclid
  var chatHref = function (ctx) {                               // the chat page for this language, with the ad parameters of this visit
    var q = new URLSearchParams(location.search), o = new URLSearchParams();
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid'].concat(CLICK_IDS).forEach(function (k) { var v = (q.get(k) || '').slice(0, 200); if (v) o.set(k, v); });
    o.set('from', (ctx.lang + '-event-' + ctx.id).slice(0, 32));
    return 'https://chat.beautyblossom.kr/' + ctx.lang + '/?' + o.toString();
  };
  var openChat = function (e) {                                 // the chat widget already on the page opens in place; without it the link goes to the chat page
    var w = doc.querySelector('bb-home-chat'), b = w && w.shadowRoot && w.shadowRoot.querySelector('button');
    if (!b) return;
    e.preventDefault(); if (!w.hasAttribute('data-open')) b.click();
  };
  var pickHtml = function (lang) {
    var g = GDN[lang] || GDN.en;
    return '<fieldset class="pick"><legend>' + esc(g.pick) + '<small>' + esc(g.hint) + '</small></legend><div class="chips">' +
      g.items.map(function (label, i) { return '<label class="chip"><input type="checkbox" name="item" value="' + esc(GDN.en.items[i]) + '"><span>' + esc(label) + '</span></label>'; }).join('') + '</div></fieldset>';
  };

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
    '.submit{width:100%;height:56px;border:0;border-radius:999px;background:var(--ink);color:#fff;font:inherit;font-size:17px;font-weight:700;cursor:pointer}.submit[disabled]{opacity:.6;cursor:default}' +
    '.done{text-align:center;padding:8px 0 2px}.badge{display:grid;place-items:center;width:56px;height:56px;margin:0 auto 14px;border-radius:50%;background:var(--tint);color:var(--deep)}.badge svg{width:28px;height:28px}.done p{margin:0 0 18px;font-size:15px}' +
    '.ghost{height:46px;padding:0 24px;border:1px solid var(--field);border-radius:999px;background:#fff;font:inherit;font-size:15px;color:var(--ink);cursor:pointer}' +
    '.dock{position:fixed;left:0;right:0;bottom:0;z-index:2147483000;display:flex;align-items:center;gap:6px;padding:8px 12px calc(8px + env(safe-area-inset-bottom));background:#fff;border-top:1px solid var(--line);box-shadow:0 -6px 20px rgba(33,33,33,.06);transition:transform .25s ease}' +
    '.dock.off{transform:translateY(110%)}.dico{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-width:54px;min-height:48px;padding:0 4px;font-size:11.5px;color:#363636;text-decoration:none;white-space:nowrap}.dico svg{width:22px;height:22px;color:var(--ink)}' +
    '.cta{flex:1;display:grid;place-items:center;height:48px;border-radius:999px;background:var(--ink);color:#fff;font-size:16px;font-weight:700;text-decoration:none}' +
    '.submit.link{display:grid;place-items:center;text-decoration:none}.tel{display:flex;align-items:center;justify-content:center;gap:6px;min-height:44px;margin:10px 0 0;font-size:15px;font-weight:600;color:var(--ink);text-decoration:none}.tel svg{width:18px;height:18px}' +
    '@media (min-width:1024px){.top{height:68px;padding:0 max(40px,calc((100vw - 1060px)/2))}.logo img{height:18px}.icons{display:none}.links{display:flex;align-items:center;gap:22px;font-size:15px}.links a{text-decoration:none;color:#363636}.links .strong{font-weight:700;color:var(--ink)}.links .pill{display:inline-flex;align-items:center;height:40px;padding:0 18px;border:1px solid var(--ink);border-radius:999px;color:var(--ink);font-weight:600}.links .go{display:inline-flex;align-items:center;height:40px;padding:0 20px;border-radius:999px;background:var(--ink);color:#fff;font-weight:700}' +
      '.side .apply{padding:0;background:none}.side .card{max-height:calc(100vh - 108px);overflow:auto;padding:20px 22px 18px;border:1px solid var(--line);box-shadow:0 16px 40px rgba(33,33,33,.08)}.side h2{font-size:19px}.side .ev{margin-bottom:12px;padding:7px 12px;font-size:13.5px}' +
      '.side .field{margin-bottom:10px}.side .field label{margin-bottom:4px;font-size:14px}.side .field input,.side .field select{height:46px;font-size:15px}.side .check{margin:12px 0;padding:10px 12px;font-size:13.5px}.side .submit{height:50px;font-size:16px}.dock{display:none}}' +
    '.top .logo{flex:1;min-width:0}.name{display:none;flex:1;min-width:0;margin:0 4px 0 2px;font-size:13.5px;font-weight:600;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.top.past .logo{display:none}.top.past .name{display:block}.msg{flex:none;display:inline-flex;align-items:center;gap:6px;height:38px;margin-right:8px;padding:0 14px;border:1px solid var(--ink);border-radius:999px;font-size:14px;font-weight:700;color:var(--ink);text-decoration:none;white-space:nowrap}.msg svg{width:18px;height:18px}' +
    '.pick{min-width:0;margin:0 0 16px;padding:0;border:0}.pick legend{margin:0 0 8px;padding:0;font-size:15px;font-weight:700;color:var(--ink)}.pick legend small{display:block;margin-top:2px;font-size:13px;font-weight:500;color:var(--muted)}' +
    '.chips{display:flex;flex-wrap:wrap;gap:8px}.chip{position:relative;display:inline-flex;max-width:100%}.chip input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer}' +
    '.chip span{display:inline-flex;align-items:center;gap:7px;min-height:42px;padding:6px 14px;border:1px solid var(--field);border-radius:999px;background:#fff;font-size:14.5px;line-height:1.25;color:var(--ink)}' +
    '.chip span::before{content:"";flex:none;width:15px;height:15px;border:1.5px solid #9a9a9a;border-radius:4px;background:#fff}' +
    '.chip input:checked+span{border-color:var(--ink);background:var(--ink);color:#fff}.chip input:checked+span::before{border-color:#fff;background:#fff url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%23212121\' stroke-width=\'3.4\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpath d=\'M5 12.5l4.5 4.5L19 7.5\'/%3E%3C/svg%3E") center/11px no-repeat}' +
    '.chip input:focus-visible+span{outline:2px solid var(--deep);outline-offset:2px}' +
    '.quick{display:flex;align-items:center;gap:10px;padding:12px 16px;background:#fdf6f5;border-top:1px solid #f1dedb;border-bottom:1px solid #f1dedb}.quick p{flex:1;min-width:0;margin:0;font-size:14px;line-height:1.35;font-weight:700;color:var(--ink)}.quick p small{display:block;margin-top:1px;font-size:12.5px;font-weight:500;color:var(--muted)}' +
    '.quick a{flex:none;display:inline-flex;align-items:center;min-height:42px;padding:0 16px;border-radius:999px;background:var(--ink);color:#fff;font-size:14.5px;font-weight:700;text-decoration:none;white-space:nowrap}' +
    '.dock2{gap:8px}.dock2 .cta{flex:1.2}.dock2 .alt{flex:1;display:flex;align-items:center;justify-content:center;gap:6px;height:48px;border:1px solid var(--ink);border-radius:999px;background:#fff;color:var(--ink);font-size:15.5px;font-weight:700;text-decoration:none;white-space:nowrap}.dock2 .alt svg{width:20px;height:20px}' +
    '@media (max-width:359px){.quick a{padding:0 12px;font-size:13.5px}.dock2 .cta,.dock2 .alt{font-size:14.5px}}' +
    '@media (min-width:1024px){.top .logo,.top.past .logo{display:flex;flex:none}.name{display:block;margin-left:20px;font-size:16px}.msg{height:40px;margin-right:0;padding:0 18px;font-size:15px}.quick{display:none}.side .pick{margin-bottom:10px}.side .pick legend{margin-bottom:6px;font-size:14px}.side .pick legend small{font-size:12.5px}.side .chips{gap:6px}.side .chip span{min-height:34px;padding:4px 11px;font-size:13.5px}}' +
    '@media (prefers-reduced-motion:reduce){.dock{transition:none}}';
  var KOREAN = (HOSTS[location.hostname] || HTML_LANG[(root.lang || '').toLowerCase()]) === 'ko';   // keep-all suits Korean only: it stops Japanese / Chinese sentences from wrapping
  var mountShadow = function (host, html) { var r = host.attachShadow({ mode: 'open' }); r.innerHTML = '<style>' + SHADOW_CSS + (KOREAN ? ':host{word-break:keep-all;overflow-wrap:break-word}' : '') + '</style>' + html; return r; };

  /* ── the form (same fields, wording and consent text as the live landing form) ── */
  function buildForm(host, ctx, variant) {
    var L = DATA.locales[ctx.lang], t = L.t, openedAt = Date.now(), eventId = '';
    var iso = L.defaultIso || (function () { var m = /-([A-Za-z]{2})$/.exec(navigator.language || ''); var g = m ? m[1].toUpperCase() : ''; return DATA.countries.some(function (c) { return c[0] === g; }) ? g : 'US'; })();
    var msgrLabel = L.messenger === 'wechat' ? 'WeChat ID' : 'LINE ID';
    var domestic = ctx.lang === 'ko';                           // Korea: mobile number only, no country code, no visit timing
    var privacy = ctx.privacy || ('https://' + L.host + '/privacy');
    var rootEl = mountShadow(host, '<div class="' + variant + '"><section class="apply"><div class="card"><form novalidate>' +
      '<h2>' + esc(t.formTitle) + '</h2><p class="ev"></p>' + pickHtml(ctx.lang) +
      '<div class="field"><label for="n">' + esc(t.phName) + '</label><input id="n" name="name" type="text" autocomplete="name" maxlength="80"></div>' +
      (domestic
        ? '<div class="field"><label for="p">' + esc(t.phWhatsApp) + '</label><input id="p" name="phone" type="tel" inputmode="numeric" autocomplete="tel" maxlength="13" placeholder="010-0000-0000"><p class="err" id="ep" role="alert"></p></div>'
        : '<div class="field"><label for="p">' + esc(t.phWhatsApp) + '</label><div class="row"><select name="cc" aria-label="' + esc(t.phWhatsApp) + '">' +
          DATA.countries.map(function (c) { return '<option value="' + c[2] + '" data-iso="' + c[0] + '"' + (c[0] === iso ? ' selected' : '') + '>+' + c[2] + ' ' + esc(c[1]) + '</option>'; }).join('') +
          '</select><input id="p" name="phone" type="tel" inputmode="tel" autocomplete="tel-national" maxlength="20"></div><p class="err" id="ep" role="alert"></p></div>') +
      (L.messenger !== 'none' ? '<div class="field"><label for="m">' + msgrLabel + '</label><input id="m" name="messenger" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="80" placeholder="' + esc(t.phMessenger || msgrLabel) + '"></div>' : '') +
      (domestic ? '' : '<div class="field"><label for="v">' + esc(t.visitLabel) + '</label><select id="v" name="visit"><option value="">' + esc(t.visitPlaceholder) + '</option>' +
        ['now', '1m', '1-3m', 'research'].map(function (k) { return '<option value="' + k + '">' + esc(t.visitOptions[k]) + '</option>'; }).join('') + '</select></div>') +
      '<label class="check"><input type="checkbox" name="consent" id="c"><span>' + esc(t.consentShort) + ' <a href="' + esc(privacy) + '" target="_blank" rel="noopener">' + esc(t.consentLink) + '</a></span></label>' +
      '<div class="hp" aria-hidden="true"><label>Company<input type="text" name="company" tabindex="-1" autocomplete="off"></label></div>' +
      '<button class="submit" type="submit">' + esc(t.formSubmit) + '</button><p class="fail" role="alert" hidden></p>' +
      '</form><div class="done" hidden><div class="badge">' + ICON.check + '</div><h2 tabindex="-1">' + esc(t.doneTitle) + '</h2><p>' + esc(t.doneBody) + '</p><button class="ghost" type="button">' + esc(t.formDoneClose) + '</button></div></div></section></div>');
    var ev = rootEl.querySelector('.ev'); ev.appendChild(doc.createTextNode(ctx.title)); if (ctx.period) { var pi = doc.createElement('i'); pi.textContent = ' · ' + ctx.period; ev.appendChild(pi); }

    var form = rootEl.querySelector('form'), done = rootEl.querySelector('.done'), fail = rootEl.querySelector('.fail'), btn = rootEl.querySelector('.submit');
    var nameEl = rootEl.getElementById('n'), phoneEl = rootEl.getElementById('p'), visitEl = rootEl.getElementById('v'), consentEl = rootEl.getElementById('c'), checkEl = rootEl.querySelector('.check');
    var mark = function (el, bad) { el.setAttribute('aria-invalid', bad ? 'true' : 'false'); };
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
    if (visitEl) visitEl.addEventListener('change', function () { if (visitEl.value) mark(visitEl, false); });
    consentEl.addEventListener('change', function () { if (consentEl.checked) checkEl.classList.remove('bad'); });

    form.addEventListener('submit', function (e) {
      e.preventDefault(); if (btn.disabled) return;
      var name = nameEl.value.trim(), phone = phoneOf();
      var okName = !!name, okPhone = domestic ? /^\+8210\d{7,8}$|^\+821[16789]\d{7,8}$/.test(phone) : /^\+?\d{8,15}$/.test(phone), okVisit = !visitEl || !!visitEl.value, okConsent = consentEl.checked;
      mark(nameEl, !okName); mark(phoneEl, !okPhone); if (visitEl) mark(visitEl, !okVisit); checkEl.classList.toggle('bad', !okConsent);
      rootEl.getElementById('ep').textContent = okPhone ? '' : phoneMsg;
      fail.hidden = true;
      if (!okName) return nameEl.focus(); if (!okPhone) return phoneEl.focus(); if (!okVisit) return visitEl.focus(); if (!okConsent) return consentEl.focus();
      var q = new URLSearchParams(location.search), g = function (k) { return (q.get(k) || '').slice(0, 150); };
      eventId = eventId || (window.crypto && crypto.randomUUID ? crypto.randomUUID() : 'ev-' + Date.now() + '-' + Math.random().toString(16).slice(2, 10));
      var payload = {
        name: name.slice(0, 80), phone: phone, visit: visitEl ? visitEl.value : '', messenger: form.elements.messenger ? form.elements.messenger.value.trim().slice(0, 80) : '', email: '',
        consent: true, lang: ctx.lang, treatment: 'general', page_slug: (ctx.lang + '-event-' + ctx.id).slice(0, 32), source: 'homepage-event',
        event_id: eventId, elapsed_ms: Date.now() - openedAt, items: Array.prototype.filter.call(form.querySelectorAll('input[name="item"]'), function (i) { return i.checked; }).map(function (i) { return i.value; }), company: form.elements.company.value,
        message: ('[Event] ' + ctx.title + (ctx.period ? ' (' + ctx.period + ')' : '') + ' | ' + ctx.url).slice(0, 1000),
        utm_source: g('utm_source'), utm_medium: g('utm_medium'), utm_campaign: g('utm_campaign'), utm_content: g('utm_content'), utm_term: g('utm_term'),
        fbclid: (q.get('fbclid') || '').slice(0, 200), gclid: (q.get('gclid') || '').slice(0, 200), gbraid: (q.get('gbraid') || '').slice(0, 200), wbraid: (q.get('wbraid') || '').slice(0, 200), referrer: (doc.referrer || '').slice(0, 300), page: location.href.slice(0, 500)
      };
      btn.disabled = true; btn.textContent = t.formSending;
      var restore = function (msg) { btn.disabled = false; btn.textContent = t.formSubmit; if (msg) { fail.textContent = msg; fail.hidden = false; } };
      fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { status: r.status, j: j }; }); })
        .then(function (res) {
          if (res.j && res.j.ok) {
            form.hidden = true; done.hidden = false; done.querySelector('h2').focus({ preventScroll: true }); restore('');
            try { if (typeof window.gtag === 'function') window.gtag('event', 'lead_submit', { source: 'homepage_event', lang: ctx.lang }); } catch (x) { /* analytics must never break the form */ }
          } else if (res.status === 429) restore(t.formFailRate);
          else if (res.j && res.j.error === 'bad_phone') { restore(''); mark(phoneEl, true); rootEl.getElementById('ep').textContent = phoneMsg; phoneEl.focus(); }
          else restore(t.formFail);
        })
        .catch(function () { restore(t.formFail); });
    });
    done.querySelector('.ghost').addEventListener('click', function () { form.reset(); eventId = ''; openedAt = Date.now(); done.hidden = true; form.hidden = false; });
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
    var p = primaryOf(ctx, quick);
    var r = mountShadow(host, '<header class="top"><span class="logo">' + (ctx.logo ? '<img src="' + esc(ctx.logo) + '" alt="Beauty Blossom">' : 'BEAUTY BLOSSOM') + '</span><span class="name"></span>' +
      (p ? '<a class="msg" data-k="' + p.kind + '" href="' + esc(p.href) + '"' + blank(p.kind) + '>' + ICON.talk + esc(p.label) + '</a>' : '') + '</header>');
    r.querySelector('.name').textContent = ctx.title;
    var bar = r.querySelector('.top'), past = function () { bar.classList.toggle('past', window.scrollY > 120); };   // phone widths: logo first, the event name once its title has scrolled away
    window.addEventListener('scroll', past, { passive: true }); past();
    host.__stop = function () { window.removeEventListener('scroll', past); };
    wire(r, quick);
    return host;
  }
  function buildDock(ctx, quick, formHost, onCta) {
    var host = mk('bbl-dock'); doc.body.appendChild(host);
    var t = DATA.locales[ctx.lang].t;
    var g = GDN[ctx.lang] || GDN.en;
    var r = mountShadow(host, '<nav class="dock dock2"><a class="cta" href="#">' + esc(g.lead) + '</a><a class="alt chat" href="' + esc(chatHref(ctx)) + '" target="_blank" rel="noopener">' + ICON.talk + esc(g.chat) + '</a></nav>');
    r.querySelector('.chat').addEventListener('click', openChat);
    var dock = r.querySelector('.dock');
    wire(r, quick);
    r.querySelector('.cta').addEventListener('click', function (e) { e.preventDefault(); onCta(); });
    var io = null;
    // phone widths: while the form is on screen the live-chat widget's closed button steps aside (rule in BASE_CSS); its open window stays
    var chatAside = function (on) { root.toggleAttribute('data-bbl-form-visible', !!on); };
    if ('IntersectionObserver' in window) { io = new IntersectionObserver(function (en) { dock.classList.toggle('off', en[0].isIntersecting); chatAside(en[0].isIntersecting); }, { rootMargin: '-25% 0px -25% 0px' }); io.observe(formHost); }
    host.__stop = function () { if (io) io.disconnect(); chatAside(false); };
    return host;
  }
  function buildQuick(ctx, go) {
    var host = mk('bbl-quick'), g = GDN[ctx.lang] || GDN.en;
    var r = mountShadow(host, '<div class="quick"><p>' + esc(g.quick) + '<small>' + esc(g.quickSub) + '</small></p><a href="#">' + esc(g.lead) + '</a></div>');
    r.querySelector('a').addEventListener('click', function (e) { e.preventDefault(); go(); });
    return host;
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
  var BASE_CSS = '@media (max-width:1023.98px){html[data-bbl-on][data-bbl-form-visible] bb-home-chat:not([data-open]){visibility:hidden!important}}' +
    'html[data-bbl-on] .bbl-hide{display:none!important}@media (max-width:1023px){html[data-bbl-on] body{padding-bottom:64px}}' +
    '@media (min-width:1024px){html[data-bbl-on] .bbl-quick{display:none!important}}';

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
    if (ctx.period) { var chip = doc.createElement('p'); chip.className = 'bbl-period'; chip.textContent = ctx.period; h1.parentNode.insertBefore(chip, h1.nextSibling); }
    root.setAttribute('data-bbl-on', '1');
    sweep(hidden);
    // Where <html> and <body> both set overflow, <body> becomes a scroll box that never scrolls and position:sticky stops working
    // (Japanese site). Keep the horizontal clipping but let the page itself be the scroller.
    if (getComputedStyle(root).overflowY !== 'visible' && getComputedStyle(doc.body).overflowY !== 'visible' && doc.body.scrollHeight <= doc.body.clientHeight + 1) {
      doc.body.style.setProperty('overflow-x', 'clip', 'important'); doc.body.style.setProperty('overflow-y', 'visible', 'important');
    }

    var formHost = doc.createElement('div'); formHost.className = 'bbl-form';
    var last = shots[shots.length - 1];
    body.insertBefore(formHost, shots.length > 1 ? last : last.nextSibling);   // just before the last image
    body.style.setProperty('--bbl-rows', body.children.length + 1);
    buildForm(formHost, ctx, 'side');
    var go = function () { scrollToForm(formHost); };
    body.insertBefore(buildQuick(ctx, go), shots[0].nextSibling);
    body.style.setProperty('--bbl-rows', body.children.length + 1);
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
    // With "&t=board" in the address the site scrolls itself to the board about two seconds after loading, which leaves the
    // title under the fixed bar. Undo that one move unless the visitor has already started to scroll.
    var touched = false, hold = function () { if (!touched && window.scrollY > 0 && window.scrollY < 240) window.scrollTo(0, 0); };
    ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (n) { window.addEventListener(n, function () { touched = true; }, { passive: true, once: true }); });
    window.addEventListener('scroll', hold, { passive: true });
    var release = function () { setTimeout(function () { window.removeEventListener('scroll', hold); }, 5000); };
    if (doc.readyState === 'complete') release(); else window.addEventListener('load', release);
    if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', late);
    return true;
  }

  /* ───────── Next.js sites (cn / tw / th / hk / vn): an event post is /events/<slug> ─────────
     Nothing is added, moved or rewritten inside the part of the page that React owns. The bars and the form are
     custom elements placed directly under <body> and the style sheet goes into <head>: React skips tags it does
     not expect there when it attaches to the page (a <div> would be mistaken for one of the site's own). The post
     itself (title, images) is only restyled, so its text and markup stay exactly as the server sent them. */
  var NOFORM = {};                                  // Thailand: consultations run on LINE, so the page leads to LINE instead of a form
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
    '@media (min-width:1024px){html[data-bbl-on]{--bbl-w:min(1060px,calc(100vw - 96px));--bbl-x:calc((100vw - var(--bbl-w))/2)}' +
      'html[data-bbl-on] main.bb-event-post{max-width:none!important;width:calc(var(--bbl-w) - 440px)!important;margin:0 0 48px var(--bbl-x)!important;padding:92px 0 0!important}' +
      'html[data-bbl-on] main.bb-event-post>.bb-t-hero{padding:2px 0 16px!important}html[data-bbl-on] main.bb-event-post h1{font-size:28px!important}' +
      'html[data-bbl-on] main.bb-event-post>figure.bb-t-imagefull{margin:0 0 16px!important}html[data-bbl-on] main.bb-event-post>figure.bb-t-imagefull img{border-radius:14px!important}' +
      'html[data-bbl-on] .bbl-form{position:fixed;top:92px;left:calc(var(--bbl-x) + var(--bbl-w) - 400px);width:400px;z-index:40}}' +
    'html[data-bbl-on] main.bb-event-post .bb-event-post-board{display:none!important}' +
    '@media (max-width:1023.98px){html[data-bbl-on] .bbl-quick{position:absolute;top:var(--bbl-quick-y,0px);left:50%;width:min(620px,100%);transform:translateX(-50%);z-index:5}' +
      'html[data-bbl-on] main.bb-event-post>figure.bb-t-imagefull:first-of-type{margin-bottom:var(--bbl-quick-h,0px)!important}}';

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

    var style = null, hosts = [], formHost = null, keep = null;
    try {
      style = addStyle(BASE_CSS + NEXT_CSS);
      root.setAttribute('data-bbl-on', '1');
      // the site keeps room above the page for its fixed header: close whatever is left of it
      var snap = function () { root.style.setProperty('--bbl-snap', '0px'); var off = Math.round(page.getBoundingClientRect().top + window.scrollY); root.style.setProperty('--bbl-snap', (off ? -off : 0) + 'px'); };
      snap();
      formHost = mk('bbl-form'); doc.body.insertBefore(formHost, page.nextSibling);
      var go;
      if (ctaLink) { go = function () { press(ctaLink); }; buildContact(formHost, ctx, quick, go); }
      else { go = function () { scrollToForm(formHost); }; buildForm(formHost, ctx, 'side'); }
      hosts = [formHost, buildTop(ctx, quick, !!ctaLink, go), buildDock(ctx, quick, formHost, go)];
      // the quick bar is our own element under <body>; room for it is kept under the first poster with a margin
      var quickHost = buildQuick(ctx, go); doc.body.appendChild(quickHost); hosts.push(quickHost);
      var placeQuick = function () {
        var fig = main.querySelector('figure.bb-t-imagefull'); quickHost.hidden = !fig; if (!fig) return;
        root.style.setProperty('--bbl-quick-h', quickHost.offsetHeight + 'px');
        root.style.setProperty('--bbl-quick-y', Math.round(fig.getBoundingClientRect().bottom + window.scrollY) + 'px');
      };
      placeQuick();
      if ('ResizeObserver' in window) new ResizeObserver(placeQuick).observe(main);
      // wide screens: the form is fixed beside the post; lift it when the site footer comes up so the two never overlap
      var footer = doc.querySelector('footer.bb-site-footer'), tick = 0;
      var clamp = function () {
        tick = 0;
        if (!footer || window.innerWidth < 1024) { formHost.style.transform = ''; return; }
        var over = 92 + formHost.offsetHeight + 24 - footer.getBoundingClientRect().top;
        formHost.style.transform = over > 0 ? 'translateY(' + -Math.round(over) + 'px)' : '';
      };
      window.addEventListener('scroll', function () { if (!tick) tick = window.requestAnimationFrame(clamp); }, { passive: true });
      var settle = function () { snap(); clamp(); placeQuick(); };
      window.addEventListener('resize', settle); window.addEventListener('load', settle);
      if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', settle);
      // if the site rebuilds <html> (it drops attributes it does not know), put the marker back
      if ('MutationObserver' in window) {
        keep = new MutationObserver(function () {
          if (!root.hasAttribute('data-bbl-on')) root.setAttribute('data-bbl-on', '1');
          if (!root.style.getPropertyValue('--bbl-snap')) snap();
        });
        keep.observe(root, { attributes: true, attributeFilter: ['data-bbl-on', 'style'] });
      }
      return true;
    } catch (e) {                                               // anything unexpected: give the page back untouched
      if (keep) keep.disconnect();
      hosts.concat(formHost ? [formHost] : []).forEach(function (h) { if (h && h.__stop) h.__stop(); if (h && h.parentNode) h.parentNode.removeChild(h); });
      if (style && style.parentNode) style.parentNode.removeChild(style);
      root.removeAttribute('data-bbl-on'); root.style.removeProperty('--bbl-snap'); root.style.removeProperty('--bbl-quick-h'); root.style.removeProperty('--bbl-quick-y');
      return false;
    }
  }

  function start() {
    var done = false;
    try { done = mountImweb() || mountNext(); } catch (e) { done = false; }
    if (done) window.__bbEventLanding.on = true;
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
