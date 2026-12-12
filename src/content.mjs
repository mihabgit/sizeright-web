// All page text, in Bangla (bn) and English (en). To add a page for another form, add an entry to
// `pages` with sizes you have checked against that form's own instructions.

/** Sizes the tool can make. `next` suggests the signature after the photo. */
export const presets = {
  photo: { id: 'photo', kind: 'photo', width: 300, height: 300, maxKb: 100, fileStem: 'photo-300x300' },
  signature: { id: 'signature', kind: 'signature', width: 300, height: 80, maxKb: 60, fileStem: 'signature-300x80' },
  signature20: { id: 'signature20', kind: 'signature', width: 300, height: 80, maxKb: 20, fileStem: 'signature-300x80-20kb' },
  compress: { id: 'compress', kind: 'compress' },
  // Chittagong University admission, from the 2026-27 "Photo Guidelines" and "Application Process"
  // pages on admission.cu.ac.bd: photo exactly 500x500 px, max 200 KB (2025-26 was 300x300);
  // signature 300x80 px, max 150 KB. Uploads are checked automatically.
  cuPhoto: { id: 'cuPhoto', kind: 'photo', width: 500, height: 500, maxKb: 200, fileStem: 'cu-photo-500x500' },
  cuSignature: { id: 'cuSignature', kind: 'signature', width: 300, height: 80, maxKb: 150, fileStem: 'cu-signature-300x80' },
  // BUET undergraduate admission (official 2026-27 guidelines PDF linked from buet.ac.bd, p. 4):
  // photo 350x450 px, max 100 KB (2025-26 was 300x350, 75 KB); signature 300x80 px, max 20 KB; JPG;
  // white background for both.
  buetPhoto: { id: 'buetPhoto', kind: 'photo', width: 350, height: 450, maxKb: 100, fileStem: 'buet-photo-350x450' },
  buetSignature: { id: 'buetSignature', kind: 'signature', width: 300, height: 80, maxKb: 20, fileStem: 'buet-signature-300x80' },
  // Rajshahi University admission: 300x400 px colour JPG, max 100 KB (2021, 2022 and 2025-26 reports).
  ruPhoto: { id: 'ruPhoto', kind: 'photo', width: 300, height: 400, maxKb: 100, fileStem: 'ru-photo-300x400' },
  // National University online admission (2025-26 honours circular, guideline and applicant manual):
  // 120x150 px JPG, max 50 KB. No signature.
  nuPhoto: { id: 'nuPhoto', kind: 'photo', width: 120, height: 150, maxKb: 50, fileStem: 'nu-photo-120x150' },
  // Dhaka University admission: 460-480 x 600-620 px (2025-26) and 360-540 x 540-720 px (2024-25),
  // 30-200 KB. 470 x 610 sits inside both years' ranges.
  duPhoto: { id: 'duPhoto', kind: 'photo', width: 470, height: 610, maxKb: 200, minKb: 30, fileStem: 'du-photo-470x610' },
  custom: { id: 'custom', kind: 'custom' },
  // Custom size for a signature, such as 300x120: “Clean paper” works here too.
  customSignature: { id: 'customSignature', kind: 'custom', paper: true },
};

export const strings = {
  bn: {
    siteName: 'SizeRight',
    otherLang: 'English',
    themeToDark: 'ডার্ক মোড চালু করুন',
    shareAlt: 'SizeRight: অনলাইন আবেদনের ছবি ও স্বাক্ষর সঠিক মাপে',
    totalVisits: 'মোট ভিজিট',
    themeToLight: 'লাইট মোড চালু করুন',
    presetLabels: { photo: 'ছবি', duPhoto: 'ঢাবি ভর্তির ছবি', cuPhoto: 'ছবি', cuSignature: 'স্বাক্ষর', buetPhoto: 'ছবি', buetSignature: 'স্বাক্ষর', ruPhoto: 'রাবি ভর্তির ছবি', nuPhoto: 'জাতীয় বিশ্ববিদ্যালয়ের ছবি', signature: 'স্বাক্ষর', compress: 'KB-তে ছোট করুন', custom: 'নিজের মাপ' },
    choose: 'ছবি বাছাই করুন',
    dropHint: 'অথবা ছবি এখানে টেনে আনুন',
    stageLabel: 'ছবি কাটার ফ্রেম। টেনে সরান, তীর চিহ্ন দিয়েও সরানো যায়।',
    hint: 'ছবি টেনে সরান এবং জুম করে ফ্রেমে ঠিকভাবে বসান',
    zoom: 'জুম',
    rotate: 'ঘোরান',
    clean: 'কাগজ সাদা করুন',
    progressLabel: 'অগ্রগতি',
    white: 'সাদা ব্যাকগ্রাউন্ড',
    change: 'অন্য ছবি নিন',
    remove: 'ছবি সরান',
    downloadNote: 'শেয়ার করা বা দোকানের কম্পিউটারে কাজ শেষে ডাউনলোড করা ফাইলটি মুছে দিন, আর “ছবি সরান” চাপুন।',
    resultTitle: 'আপনার ফাইল',
    previewAlt: 'তৈরি হওয়া ফাইলের প্রিভিউ',
    download: 'ডাউনলোড করুন',
    nextSignature: 'এবার স্বাক্ষর তৈরি করুন',
    compressKb: 'সর্বোচ্চ ফাইলের আকার (KB)',
    formatLabel: 'ফরম্যাট',
    shapeLabel: 'আকৃতি',
    shapes: { original: 'আসল', square: 'বর্গাকার 1:1', portrait: 'লম্বা 3:4', passport: 'পাসপোর্ট 35×45', landscape: 'চওড়া 4:3' },
    pngHint: 'PNG-তে ছবির প্রতিটি বিন্দু হুবহু থাকে, তাই ফাইল অনেক বড় হয়। KB সীমা কম হলে ছবি ছোট করা হয়; নির্দিষ্ট পিক্সেল মাপে হয়তো সীমার মধ্যে আসবে না। ছবির জন্য সাধারণত JPG ভালো।',
    compressHint: 'ছবির মাপ যতটা সম্ভব একই থাকে; মান শুধু যতটুকু দরকার ততটুকুই কমে। সীমা খুব কম হলে ছবি একটু ছোট করা হয়, যাতে ঝাপসা না দেখায়।',
    customW: 'প্রস্থ (px)',
    customH: 'উচ্চতা (px)',
    customKb: 'সর্বোচ্চ KB',
    customHint: 'প্রস্থ ও উচ্চতা ফাঁকা রাখলে শুধু ফাইলের আকার কমে। একটি দিলে অন্যটি ওপরে বেছে নেওয়া আকৃতি অনুযায়ী বসে।',
    noscript: 'এই টুলটি চালাতে ব্রাউজারে জাভাস্ক্রিপ্ট চালু থাকতে হবে।',
    faqTitle: 'সাধারণ প্রশ্ন',
    appText: 'অ্যান্ড্রয়েড ফোনে ইন্টারনেট ছাড়াই ব্যবহার করতে চান? SizeRight অ্যাপ সম্পূর্ণ অফলাইনে কাজ করে।',
    appButton: 'Google Play-তে দেখুন',
    appHint: 'আবার লাগবে? ইন্টারনেট ছাড়াই ব্যবহার করুন:',
    appHintLink: 'SizeRight অ্যান্ড্রয়েড অ্যাপ নিন',
    footAbout: 'আমাদের সম্পর্কে',
    footPrivacy: 'গোপনীয়তা নীতি',
    footNote: 'SizeRight একটি স্বাধীন টুল। কোনো সরকারি প্রতিষ্ঠান বা আবেদন পোর্টালের সঙ্গে এর সম্পর্ক নেই।',
    js: {
      max: 'সর্বোচ্চ',
      customSpec: 'নিজের মাপ ও KB সীমা দিন · {format}',
      compressSpec: 'সর্বোচ্চ {kb} KB · {format}',
      compressNoLimit: 'KB সীমা লিখুন · {format}',
      pngOverLimit: 'PNG ফাইলটি এই মাপে সীমার নিচে আনা যায়নি। JPG বা WEBP বেছে নিন, অথবা KB সীমা বাড়ান।',
      compressing: 'ছবি ছোট করা হচ্ছে…',
      sizeKept: 'ছবির মাপ একই আছে',
      sizeReduced: 'সীমার মধ্যে আনতে ছবি একটু ছোট করা হয়েছে',
      noLocation: 'লোকেশন তথ্য নেই',
      whiteDownloading: 'প্রথমবারের জন্য প্রয়োজনীয় ফাইল নামানো হচ্ছে… {percent}%',
      whitePreparing: 'প্রস্তুত করা হচ্ছে…',
      whiteWorking: 'ব্যাকগ্রাউন্ড সাদা করা হচ্ছে… কয়েক সেকেন্ড লাগতে পারে।',
      noPerson: 'ছবিতে কোনো মানুষ খুঁজে পাওয়া যায়নি, তাই ব্যাকগ্রাউন্ড বদলানো হয়নি।',
      whiteError: 'সাদা ব্যাকগ্রাউন্ড চালু করা যায়নি। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।',
      loadError: 'এই ফাইলটি খোলা যায়নি। JPG বা PNG ছবি দিন।',
      fitError: 'ফাইল তৈরি করা যায়নি। আবার চেষ্টা করুন।',
      overLimit: 'ফাইলটি সীমার নিচে আনা যায়নি। KB সীমা বাড়ান অথবা মাপ ছোট করুন।',
    },
  },
  en: {
    siteName: 'SizeRight',
    otherLang: 'বাংলা',
    themeToDark: 'Switch to dark mode',
    shareAlt: 'SizeRight: photo and signature for online forms, at the exact size',
    totalVisits: 'Total visits',
    themeToLight: 'Switch to light mode',
    presetLabels: { photo: 'Photo', duPhoto: 'DU admission photo', cuPhoto: 'Photo', cuSignature: 'Signature', buetPhoto: 'Photo', buetSignature: 'Signature', ruPhoto: 'RU admission photo', nuPhoto: 'NU admission photo', signature: 'Signature', compress: 'Compress to KB', custom: 'Custom size' },
    choose: 'Choose a photo',
    dropHint: 'or drop a photo here',
    stageLabel: 'Crop frame. Drag to move the photo, or use the arrow keys.',
    hint: 'Drag the photo and zoom until it sits well in the frame',
    zoom: 'Zoom',
    rotate: 'Rotate',
    clean: 'Clean paper',
    progressLabel: 'Progress',
    white: 'White background',
    change: 'Use another photo',
    remove: 'Remove photo',
    downloadNote: 'On a shared or shop computer, delete the downloaded file when you’re done, and press “Remove photo”.',
    resultTitle: 'Your file',
    previewAlt: 'Preview of the finished file',
    download: 'Download',
    nextSignature: 'Now make the signature',
    compressKb: 'Maximum file size (KB)',
    formatLabel: 'Format',
    shapeLabel: 'Shape',
    shapes: { original: 'Original', square: 'Square 1:1', portrait: 'Portrait 3:4', passport: 'Passport 35×45', landscape: 'Landscape 4:3' },
    pngHint: 'PNG keeps every pixel exactly, so files are much bigger. Under a low KB limit the photo is made smaller, and at exact pixel sizes it may not fit at all. For photos, JPG is usually the better choice.',
    compressHint: 'The photo keeps its pixel size where it can, and quality is lowered only as much as needed. If the limit is very low, the photo is made a little smaller instead of turning blocky.',
    customW: 'Width (px)',
    customH: 'Height (px)',
    customKb: 'Max KB',
    customHint: 'Leave width and height empty to only reduce the file size. With one of them, the other follows the shape chosen above.',
    noscript: 'This tool needs JavaScript turned on in your browser.',
    faqTitle: 'Common questions',
    appText: 'Want it offline on an Android phone? The SizeRight app works with no internet at all.',
    appButton: 'See it on Google Play',
    appHint: 'Need this again? Use it offline:',
    appHintLink: 'get the SizeRight Android app',
    footAbout: 'About',
    footPrivacy: 'Privacy policy',
    footNote: 'SizeRight is an independent tool. It is not connected to any government body or application portal.',
    js: {
      max: 'max',
      customSpec: 'Enter your own size and KB limit · {format}',
      compressSpec: 'Max {kb} KB · {format}',
      compressNoLimit: 'Enter a KB limit · {format}',
      pngOverLimit: 'The PNG file could not be brought under the limit at this size. Choose JPG or WEBP, or raise the KB limit.',
      compressing: 'Compressing the photo…',
      sizeKept: 'Pixel size kept',
      sizeReduced: 'Made a little smaller to fit the limit',
      noLocation: 'No location data',
      whiteDownloading: 'Downloading what it needs, first time only… {percent}%',
      whitePreparing: 'Getting ready…',
      whiteWorking: 'Making the background white… this can take a few seconds.',
      noPerson: 'No person was found in the photo, so the background was not changed.',
      whiteError: 'White background could not be turned on. Check your internet connection and try again.',
      loadError: 'This file could not be opened. Use a JPG or PNG photo.',
      fitError: 'The file could not be made. Please try again.',
      overLimit: 'The file could not be brought under the limit. Raise the KB limit or use a smaller size.',
    },
  },
};

const faq = {
  bn: [
    {
      q: 'আমার ছবি কি কোনো সার্ভারে আপলোড হয়?',
      a: 'না। ছবি কাটা, ছোট করা ও ফাইলের আকার কমানোর সব কাজ আপনার ব্রাউজারের ভেতরেই হয়। ছবি আপনার ফোন বা কম্পিউটার ছেড়ে কোথাও যায় না।',
    },
    {
      q: 'ফাইল কি সত্যিই KB সীমার নিচে থাকবে?',
      a: 'হ্যাঁ। টুলটি সীমার নিচে থাকে এমন সবচেয়ে ভালো মান খুঁজে নেয়। এখানে 1 KB = 1000 বাইট ধরা হয়, তাই পোর্টাল 1000 বা 1024 যেভাবেই হিসাব করুক, ফাইল সীমার নিচে থাকে।',
    },
    {
      q: 'এটি কি বিনামূল্যে?',
      a: 'হ্যাঁ, সম্পূর্ণ বিনামূল্যে। কোনো অ্যাকাউন্ট লাগে না এবং ছবিতে কোনো জলছাপ বসে না।',
    },
    {
      q: 'ছবির লোকেশন তথ্য কি ফাইলে থেকে যায়?',
      a: 'না। নতুন ফাইলে ক্যামেরার বাড়তি তথ্য, যেমন GPS লোকেশন, থাকে না।',
    },
    {
      q: 'মোবাইল ফোনে কাজ করবে?',
      a: 'হ্যাঁ। যেকোনো আধুনিক মোবাইল বা কম্পিউটার ব্রাউজারে কাজ করে।',
    },
  ],
  en: [
    {
      q: 'Is my photo uploaded to a server?',
      a: 'No. Cropping, resizing and compressing all happen inside your browser. The photo never leaves your phone or computer.',
    },
    {
      q: 'Will the file really be under the KB limit?',
      a: 'Yes. The tool finds the best quality that stays under the limit. It counts 1 KB as 1000 bytes, so the file is under the limit whether a portal counts 1000 or 1024.',
    },
    {
      q: 'Is it free?',
      a: 'Yes, completely free. There is no account and no watermark.',
    },
    {
      q: 'Does the file keep the photo’s location data?',
      a: 'No. The new file carries none of the camera’s extra data, such as GPS location.',
    },
    {
      q: 'Does it work on a mobile phone?',
      a: 'Yes. It works in any modern mobile or desktop browser.',
    },
  ],
};

/** Links to the ready-made size pages, shown as cards. `{base}` is "" for Bangla and "/en" for English. */
const sizeCards = {
  bn: `<ul class="cards">
<li><a href="{base}/photo-300x300/"><strong>ছবি</strong><span>300 × 300 px · সর্বোচ্চ 100 KB</span></a></li>
<li><a href="{base}/signature-300x80/"><strong>স্বাক্ষর</strong><span>300 × 80 px · সর্বোচ্চ 60 KB</span></a></li>
<li><a href="{base}/teletalk-photo-signature/"><strong>টেলিটক চাকরির আবেদন</strong><span>ছবি ও স্বাক্ষর একসঙ্গে</span></a></li>
<li><a href="{base}/bcs-photo-signature/"><strong>বিসিএস আবেদন</strong><span>ছবি 300 × 300 · স্বাক্ষর 300 × 80</span></a></li>
<li><a href="{base}/primary-teacher-photo-signature/"><strong>প্রাথমিক সহকারী শিক্ষক</strong><span>ছবি 300 × 300 · স্বাক্ষর 300 × 80</span></a></li>
<li><a href="{base}/ntrca-photo-signature/"><strong>এনটিআরসিএ শিক্ষক নিয়োগ</strong><span>ছবি 300 × 300 · স্বাক্ষর 300 × 80</span></a></li>
<li><a href="{base}/police-photo-signature/"><strong>বাংলাদেশ পুলিশ নিয়োগ</strong><span>ছবি 300 × 300 · স্বাক্ষর 300 × 80</span></a></li>
<li><a href="{base}/army-officer-cadet-photo/"><strong>সেনাবাহিনী অফিসার ক্যাডেট</strong><span>ছবি 300 × 300 · সর্বোচ্চ 100 KB</span></a></li>
<li><a href="{base}/gst-admission-photo/"><strong>গুচ্ছ বিশ্ববিদ্যালয় ভর্তি</strong><span>ছবি 300 × 300 · সাদা ব্যাকগ্রাউন্ড · 100 KB</span></a></li>
<li><a href="{base}/du-admission-photo/"><strong>ঢাকা বিশ্ববিদ্যালয় ভর্তি</strong><span>ছবি 470 × 610 · 30–200 KB</span></a></li>
<li><a href="{base}/cu-admission-photo-signature/"><strong>চট্টগ্রাম বিশ্ববিদ্যালয় ভর্তি</strong><span>ছবি 500 × 500 · 200 KB · স্বাক্ষর 300 × 80 · 150 KB</span></a></li>
<li><a href="{base}/buet-admission-photo-signature/"><strong>বুয়েট ভর্তি</strong><span>ছবি 350 × 450 · 100 KB · স্বাক্ষর 300 × 80 · 20 KB</span></a></li>
<li><a href="{base}/ru-admission-photo/"><strong>রাজশাহী বিশ্ববিদ্যালয় ভর্তি</strong><span>ছবি 300 × 400 · সাদা ব্যাকগ্রাউন্ড · 100 KB</span></a></li>
<li><a href="{base}/nu-admission-photo/"><strong>জাতীয় বিশ্ববিদ্যালয় ভর্তি</strong><span>ছবি 120 × 150 · সর্বোচ্চ 50 KB</span></a></li>
<li><a href="{base}/compress-image-kb/"><strong>KB-তে ছোট করুন</strong><span>20, 50, 100 KB বা যেকোনো সীমা</span></a></li>
</ul>
<p class="kb-links">KB অনুযায়ী ছবি ছোট করুন: <a href="{base}/resize-image-20kb/">20 KB</a> · <a href="{base}/resize-image-50kb/">50 KB</a> · <a href="{base}/resize-image-100kb/">100 KB</a> · <a href="{base}/resize-image-200kb/">200 KB</a></p>`,
  en: `<ul class="cards">
<li><a href="{base}/photo-300x300/"><strong>Photo</strong><span>300 × 300 px · max 100 KB</span></a></li>
<li><a href="{base}/signature-300x80/"><strong>Signature</strong><span>300 × 80 px · max 60 KB</span></a></li>
<li><a href="{base}/teletalk-photo-signature/"><strong>Teletalk job application</strong><span>Photo and signature together</span></a></li>
<li><a href="{base}/bcs-photo-signature/"><strong>BCS application</strong><span>Photo 300 × 300 · signature 300 × 80</span></a></li>
<li><a href="{base}/primary-teacher-photo-signature/"><strong>Primary assistant teacher</strong><span>Photo 300 × 300 · signature 300 × 80</span></a></li>
<li><a href="{base}/ntrca-photo-signature/"><strong>NTRCA teacher recruitment</strong><span>Photo 300 × 300 · signature 300 × 80</span></a></li>
<li><a href="{base}/police-photo-signature/"><strong>Bangladesh Police recruitment</strong><span>Photo 300 × 300 · signature 300 × 80</span></a></li>
<li><a href="{base}/army-officer-cadet-photo/"><strong>Army officer cadet</strong><span>Photo 300 × 300 · max 100 KB</span></a></li>
<li><a href="{base}/gst-admission-photo/"><strong>GST university admission</strong><span>Photo 300 × 300 · white background · 100 KB</span></a></li>
<li><a href="{base}/du-admission-photo/"><strong>Dhaka University admission</strong><span>Photo 470 × 610 · 30–200 KB</span></a></li>
<li><a href="{base}/cu-admission-photo-signature/"><strong>Chittagong University admission</strong><span>Photo 500 × 500 · 200 KB · signature 300 × 80 · 150 KB</span></a></li>
<li><a href="{base}/buet-admission-photo-signature/"><strong>BUET admission</strong><span>Photo 350 × 450 · 100 KB · signature 300 × 80 · 20 KB</span></a></li>
<li><a href="{base}/ru-admission-photo/"><strong>Rajshahi University admission</strong><span>Photo 300 × 400 · white background · 100 KB</span></a></li>
<li><a href="{base}/nu-admission-photo/"><strong>National University admission</strong><span>Photo 120 × 150 · max 50 KB</span></a></li>
<li><a href="{base}/compress-image-kb/"><strong>Compress to KB</strong><span>20, 50, 100 KB or any limit</span></a></li>
</ul>
<p class="kb-links">Reduce a photo by KB: <a href="{base}/resize-image-20kb/">20 KB</a> · <a href="{base}/resize-image-50kb/">50 KB</a> · <a href="{base}/resize-image-100kb/">100 KB</a> · <a href="{base}/resize-image-200kb/">200 KB</a></p>`,
};

const sizeTable = {
  bn: `<table class="size-table">
<thead><tr><th>ফাইল</th><th>মাপ</th><th>সর্বোচ্চ আকার</th></tr></thead>
<tbody>
<tr><td>রঙিন ছবি</td><td>300 × 300 px</td><td>100 KB</td></tr>
<tr><td>স্বাক্ষর</td><td>300 × 80 px</td><td>60 KB</td></tr>
</tbody></table>`,
  en: `<table class="size-table">
<thead><tr><th>File</th><th>Size</th><th>Max file size</th></tr></thead>
<tbody>
<tr><td>Colour photo</td><td>300 × 300 px</td><td>100 KB</td></tr>
<tr><td>Signature</td><td>300 × 80 px</td><td>60 KB</td></tr>
</tbody></table>`,
};

const photoTips = {
  bn: `<ul>
<li>সাম্প্রতিক ও স্পষ্ট ছবি ব্যবহার করুন।</li>
<li>মুখ ফ্রেমের মাঝখানে রাখুন, মাথার ওপরে সামান্য ফাঁকা জায়গা থাকুক।</li>
<li>পেছনের রং বা পোশাক নিয়ে আপনার বিজ্ঞপ্তিতে নিয়ম থাকলে তা মেনে চলুন।</li>
<li>সাদা পটভূমি দরকার হলে “সাদা ব্যাকগ্রাউন্ড” চালু করুন।</li>
</ul>`,
  en: `<ul>
<li>Use a recent, sharp photo.</li>
<li>Keep the face in the middle of the frame with a little space above the head.</li>
<li>Follow any rule in your notice about background colour or clothing.</li>
<li>If you need a white backdrop, turn on “White background”.</li>
</ul>`,
};

const signatureTips = {
  bn: `<ul>
<li>সাদা কাগজে কালো কালির কলম দিয়ে স্বাক্ষর করুন।</li>
<li>ভালো আলোতে, ছায়া না ফেলে সোজাসুজি ছবি তুলুন।</li>
<li>স্বাক্ষর যেন ফ্রেমের বেশির ভাগ জায়গা জুড়ে থাকে।</li>
<li>“কাগজ সাদা করুন” চালু থাকলে ধূসর বা ছায়া পড়া কাগজ সাদা হয়ে যায়।</li>
</ul>`,
  en: `<ul>
<li>Sign on white paper with a black pen.</li>
<li>Photograph it straight on, in good light, without a shadow.</li>
<li>Let the signature fill most of the frame.</li>
<li>With “Clean paper” on, grey or shadowed paper turns white.</li>
</ul>`,
};

/** Two 300x80 frames for the signature page: one filled well, one with the signature far too small. */
const signatureFrames = (good, bad) => {
  const ink = 'M18 56C30 20 44 12 46 26S28 66 40 62 62 30 70 34 60 58 72 56 88 34 96 38 90 58 102 56 118 36 126 38 120 58 132 56 152 30 162 34 154 58 168 56 190 34 200 38 196 56 212 54 240 40 262 44M30 70C100 62 190 62 272 60';
  const frame = (y, label, art) =>
    `<rect x="1" y="${y}" width="300" height="80" rx="4" fill="#fff" stroke="#8a97a3" stroke-width="1.5"/>${art}<text x="1" y="${y + 100}" font-size="14" fill="currentColor">${label}</text>`;
  const path = (t) => `<path d="${ink}" transform="${t}" fill="none" stroke="#1c2a5e" stroke-width="3" stroke-linecap="round" vector-effect="non-scaling-stroke"/>`;
  return `<figure class="frames"><svg viewBox="0 0 302 222" role="img" aria-label="${good}; ${bad}">${frame(1, `✓ ${good}`, path('translate(6 1)'))}${frame(116, `✗ ${bad}`, path('translate(112 142) scale(.28)'))}</svg></figure>`;
};

/** Which forms on this site ask for a 300x80 signature, and the limit each one gives. */
const signatureForms = {
  bn: `<table class="size-table">
<thead><tr><th>আবেদন</th><th>মাপ</th><th>সর্বোচ্চ</th></tr></thead>
<tbody>
<tr><td><a href="{base}/teletalk-photo-signature/">টেলিটক চাকরি</a></td><td>300 × 80</td><td>60 KB</td></tr>
<tr><td><a href="{base}/bcs-photo-signature/">বিসিএস</a></td><td>300 × 80</td><td>60 KB</td></tr>
<tr><td><a href="{base}/buet-admission-photo-signature/">বুয়েট ভর্তি</a></td><td>300 × 80</td><td>20 KB</td></tr>
<tr><td><a href="{base}/cu-admission-photo-signature/">চবি ভর্তি</a></td><td>300 × 80</td><td>150 KB</td></tr>
</tbody></table>
<p><a href="{base}/primary-teacher-photo-signature/">প্রাথমিক শিক্ষক</a>, <a href="{base}/ntrca-photo-signature/">এনটিআরসিএ</a> ও <a href="{base}/police-photo-signature/">পুলিশ</a> নিয়োগেও 300 × 80 পিক্সেলের স্বাক্ষর লাগে, তবে বিজ্ঞপ্তিতে KB সীমা সব সময় লেখা থাকে না; 60 KB-এর নিচে রাখুন।</p>
<p class="note">নিয়ম বছর বছর বদলাতে পারে। আবেদনের আগে নিজের বিজ্ঞপ্তি মিলিয়ে নিন।</p>`,
  en: `<table class="size-table">
<thead><tr><th>Form</th><th>Size</th><th>Max</th></tr></thead>
<tbody>
<tr><td><a href="{base}/teletalk-photo-signature/">Teletalk jobs</a></td><td>300 × 80</td><td>60 KB</td></tr>
<tr><td><a href="{base}/bcs-photo-signature/">BCS</a></td><td>300 × 80</td><td>60 KB</td></tr>
<tr><td><a href="{base}/buet-admission-photo-signature/">BUET admission</a></td><td>300 × 80</td><td>20 KB</td></tr>
<tr><td><a href="{base}/cu-admission-photo-signature/">CU admission</a></td><td>300 × 80</td><td>150 KB</td></tr>
</tbody></table>
<p>The <a href="{base}/primary-teacher-photo-signature/">primary teacher</a>, <a href="{base}/ntrca-photo-signature/">NTRCA</a> and <a href="{base}/police-photo-signature/">police</a> applications also take a 300 × 80 pixel signature, but their circulars don’t always give a KB limit; stay under 60 KB.</p>
<p class="note">Rules can change from year to year. Check your own notice before applying.</p>`,
};

/**
 * A page for one KB limit, for searches like “resize image to 100kb”. The tool opens on “Compress to
 * KB” with that limit filled in. `uses` lists forms on this site that ask for that limit.
 */
function kbPage(kb, uses) {
  const list = (lang) =>
    `<ul>\n${uses.map((u) => `<li><a href="{base}/${u.slug}/">${u[lang]}</a></li>`).join('\n')}\n</ul>`;
  return {
    slug: `resize-image-${kb}kb`,
    presets: ['compress', 'custom'],
    compressKb: kb,
    bn: {
      title: `Photo Resizer ${kb}KB: ছবির সাইজ ${kb} KB-এর নিচে আনুন | SizeRight`,
      description: `ছবির সাইজ ${kb} KB-এর নিচে কমান, পিক্সেল মাপ যতটা সম্ভব একই রেখে। JPG, PNG বা WEBP; বিনামূল্যে, ছবি কোথাও আপলোড হয় না।`,
      h1: `ছবি ${kb} KB-এর নিচে আনুন`,
      lead: `ছবি দিন, ফাইলটি ${kb} KB-এর নিচে নেমে আসবে, যতটা সম্ভব পরিষ্কার থেকে। অন্য সীমা লাগলে ওপরের ঘরে KB বদলে দিন।`,
      sections: [
        {
          h2: `যেসব আবেদনে ${kb} KB সীমা`,
          html: `${list('bn')}\n<p class="note">ফর্মে নির্দিষ্ট পিক্সেল মাপও চাইলে ওপরের তালিকা থেকে সেই ফর্মের পাতা খুলুন; সেখানে মাপ ও KB দুটোই মিলিয়ে ফাইল তৈরি হয়। এই পাতার টুল শুধু KB কমায়, ছবির মাপ যতটা সম্ভব একই রাখে।</p>`,
        },
        {
          h2: 'কীভাবে কাজ করে',
          html: `<ul>
<li>${kb} KB-এর নিচে থাকে এমন সবচেয়ে ভালো মান খুঁজে নেওয়া হয়, তাই ছবি দরকারের বেশি খারাপ হয় না।</li>
<li>উন্নত JPG এনকোডার (MozJPEG) একই KB-তে সাধারণ ব্রাউজারের চেয়ে বেশি পরিষ্কার ছবি রাখে।</li>
<li>বড় ছবিকে ${kb} KB-এ আনতে মান অনেক কমাতে হলে ঝাপসা করার বদলে ছবিটি একটু ছোট করা হয়।</li>
<li>এখানে 1 KB = 1000 বাইট ধরা হয়, তাই পোর্টাল যেভাবেই হিসাব করুক, ফাইল সীমার নিচে থাকে।</li>
</ul>`,
        },
        { h2: 'অন্য মাপ', html: sizeCards.bn },
      ],
      faq: faq.bn,
    },
    en: {
      title: `Resize Image to ${kb}KB Online Free (JPG) | SizeRight`,
      description: `Reduce a photo to under ${kb} KB while keeping its pixel size where possible. JPG, PNG or WEBP; free, and your photo is never uploaded.`,
      h1: `Resize a photo to under ${kb} KB`,
      lead: `Add a photo and the file comes out under ${kb} KB, as sharp as it can be. Need another limit? Change the KB box above.`,
      sections: [
        {
          h2: `Forms with a ${kb} KB limit`,
          html: `${list('en')}\n<p class="note">If a form also asks for exact pixels, open that form’s page from the list above; it makes the file to both the size and the KB limit. The tool on this page only reduces KB and keeps the photo’s size where it can.</p>`,
        },
        {
          h2: 'How it works',
          html: `<ul>
<li>It finds the best quality that stays under ${kb} KB, so the photo is never worse than it needs to be.</li>
<li>An advanced JPG encoder (MozJPEG) keeps the photo sharper at the same KB than a browser’s own encoder.</li>
<li>If reaching ${kb} KB would make a large photo blocky, it is made a little smaller instead.</li>
<li>It counts 1 KB as 1000 bytes, so the file is under the limit however the portal counts.</li>
</ul>`,
        },
        { h2: 'Other sizes', html: sizeCards.en },
      ],
      faq: faq.en,
    },
  };
}

export const pages = [
  {
    slug: '',
    presets: ['photo', 'signature', 'compress', 'custom'],
    bn: {
      title: 'Photo Resizer 300×300 ও Signature Resize 300×80: ছবি ও স্বাক্ষর রিসাইজ অনলাইন | SizeRight',
      description:
        'ফ্রি অনলাইন photo resizer: অনলাইন আবেদনের ছবি 300×300 পিক্সেল (100 KB) ও স্বাক্ষর 300×80 পিক্সেল (60 KB) রিসাইজ করুন, ছবির সাইজ KB-তে কমান। টেলিটক, বিসিএস ও গুচ্ছ আবেদনের জন্য; ছবি কোথাও আপলোড হয় না।',
      h1: 'অনলাইন আবেদনের ছবি ও স্বাক্ষর রিসাইজ, সঠিক মাপে',
      lead: 'মাপ বেছে নিন, ছবি দিন, আর সঠিক পিক্সেল ও KB সীমার মধ্যে ফাইল ডাউনলোড করুন। সব কাজ আপনার ডিভাইসেই হয়; ছবি কোথাও আপলোড হয় না।',
      sections: [
        {
          h2: 'কীভাবে ব্যবহার করবেন',
          html: `<ol>
<li>ছবি, স্বাক্ষর, KB-তে ছোট করুন বা নিজের মাপ বেছে নিন।</li>
<li>“ছবি বাছাই করুন” চেপে গ্যালারি থেকে ছবি নিন।</li>
<li>ছবি টেনে ও জুম করে ফ্রেমে ঠিকভাবে বসান।</li>
<li>নিচে ফাইলের মাপ ও আকার মিলিয়ে দেখে ডাউনলোড করুন।</li>
</ol>`,
        },
        { h2: 'তৈরি মাপ', html: sizeCards.bn },
      ],
      faq: faq.bn,
    },
    en: {
      title: 'Photo Resizer 300×300 & Signature Resize 300×80 Online Free | SizeRight',
      description:
        'Free photo resizer for Bangladeshi online forms: make a 300×300 px photo (under 100 KB) and a 300×80 px signature (under 60 KB), or reduce photo size in KB. For Teletalk, BCS and GST; nothing is uploaded.',
      h1: 'Photo and signature resizer for online forms',
      lead: 'Choose a size, add your photo, and download a file with the right pixels under the KB limit. Everything happens on your device; the photo is never uploaded.',
      sections: [
        {
          h2: 'How to use it',
          html: `<ol>
<li>Choose Photo, Signature, Compress to KB or Custom size.</li>
<li>Press “Choose a photo” and pick one from your gallery.</li>
<li>Drag and zoom the photo until it sits well in the frame.</li>
<li>Check the size shown below, then download the file.</li>
</ol>`,
        },
        { h2: 'Ready-made sizes', html: sizeCards.en },
      ],
      faq: faq.en,
    },
  },
  {
    slug: 'photo-300x300',
    presets: ['photo'],
    nextHref: '/signature-300x80/',
    bn: {
      title: 'Photo Resizer 300×300, 100 KB JPG: ছবি রিসাইজ অনলাইন ফ্রি | SizeRight',
      description:
        'ফ্রি অনলাইন photo resizer: ছবিকে ঠিক 300×300 পিক্সেল ও 100 KB-এর নিচে JPG করুন, টেলিটক, বিসিএস ও গুচ্ছ আবেদনের জন্য। কয়েক সেকেন্ডে, ছবি আপলোড ছাড়াই।',
      h1: 'ছবি রিসাইজ: 300×300 পিক্সেল, সর্বোচ্চ 100 KB',
      lead: 'রঙিন ছবিকে ঠিক 300 × 300 পিক্সেল ও 100 KB-এর নিচে আনুন, অনলাইন আবেদনে আপলোডের জন্য প্রস্তুত।',
      sections: [
        { h2: 'ভালো ছবির জন্য', html: photoTips.bn },
        { h2: 'অন্য মাপ', html: sizeCards.bn },
      ],
      faq: faq.bn,
    },
    en: {
      title: 'Photo Resizer 300×300, 100 KB JPG Online Free | SizeRight',
      description:
        'Resize a photo to exactly 300×300 pixels and under 100 KB JPG for Teletalk, BCS and other online forms. Free, takes seconds, nothing is uploaded.',
      h1: 'Photo resizer: 300×300 pixels, max 100 KB',
      lead: 'Bring a colour photo to exactly 300 × 300 pixels and under 100 KB, ready to upload to an online application.',
      sections: [
        { h2: 'For a good photo', html: photoTips.en },
        { h2: 'Other sizes', html: sizeCards.en },
      ],
      faq: faq.en,
    },
  },
  {
    slug: 'signature-300x80',
    presets: ['signature', 'signature20', 'customSignature'],
    tabLabels: {
      bn: { signature: '60 KB', signature20: '20 KB', customSignature: 'নিজের মাপ' },
      en: { signature: '60 KB', signature20: '20 KB', customSignature: 'Custom size' },
    },
    bn: {
      title: 'Signature Resize 300×80 Pixel (60 KB, 20 KB): স্বাক্ষর রিসাইজ | SizeRight',
      description:
        'স্বাক্ষরের ছবি ঠিক 300×80 পিক্সেলে resize করুন, 60 KB বা 20 KB-এর নিচে JPG। কাগজ নিজে থেকেই সাদা হয়। টেলিটক, বিসিএস ও ভর্তি আবেদনের জন্য ফ্রি; ছবি কোথাও আপলোড হয় না।',
      h1: 'স্বাক্ষর রিসাইজ: 300×80 পিক্সেল',
      lead: 'কাগজে করা স্বাক্ষরের ছবি দিন, আর ঠিক 300 × 80 পিক্সেলের JPG ডাউনলোড করুন, 60 KB বা 20 KB-এর নিচে।',
      sections: [
        {
          h2: 'স্বাক্ষর 300×80 পিক্সেল করার নিয়ম',
          html: `<ol>
<li>সাদা কাগজে কালো কালির কলমে স্বাক্ষর করে ভালো আলোতে, ছায়া ছাড়া, সোজা ওপর থেকে ছবি তুলুন।</li>
<li>ওপরে আপনার ফর্মের KB সীমা বেছে নিয়ে ছবিটি দিন।</li>
<li>জুম করে টেনে এমনভাবে বসান, যাতে স্বাক্ষর ফ্রেমের বেশির ভাগ জায়গা জুড়ে থাকে।</li>
<li>“কাগজ সাদা করুন” চালু রাখুন; ধূসর বা ছায়া পড়া কাগজ সাদা হয়ে যাবে।</li>
<li>মাপ ও KB মিলিয়ে দেখে ডাউনলোড করুন।</li>
</ol>
${signatureFrames('স্বাক্ষর ফ্রেম জুড়ে আছে', 'স্বাক্ষর বেশি ছোট, পড়া যাবে না')}`,
        },
        { h2: 'কোন আবেদনে কত KB', html: signatureForms.bn },
        { h2: 'অন্য মাপ', html: sizeCards.bn },
      ],
      faq: [
        {
          q: '300×80 পিক্সেল মানে কী?',
          a: 'ছবিটি 300 পিক্সেল চওড়া ও 80 পিক্সেল উঁচু, অর্থাৎ লম্বাটে। ফর্মে 300*80, 300 x 80 বা 300-80 লেখা থাকলেও একই মাপ বোঝায়।',
        },
        {
          q: 'ছবির মাপ 300×80, নাকি স্বাক্ষরের?',
          a: 'সাধারণত 300×80 হলো স্বাক্ষরের মাপ। নিজের ছবির মাপ আলাদা; চাকরির আবেদনে বেশির ভাগ সময় 300×300 পিক্সেল। দুটি ঠিক জায়গায় আপলোড করছেন কি না দেখে নিন।',
        },
        {
          q: 'ফাইল মাত্র 5–10 KB হলে কি সমস্যা?',
          a: 'না। 60 KB বা 20 KB হলো সর্বোচ্চ সীমা। 300×80 পিক্সেলের ছবি ছোট, তাই ফাইলও ছোট হয়; এতে মান কমে না। ফর্মে আলাদা করে সর্বনিম্ন KB লেখা থাকলে সেটি মিলিয়ে নিন।',
        },
        {
          q: 'আমার ফর্মে 300×120 বা অন্য মাপ চাইলে?',
          a: 'ওপরে “নিজের মাপ” চেপে প্রস্থ, উচ্চতা ও KB সীমা লিখুন, যেমন প্রস্থ 300 ও উচ্চতা 120।',
        },
        {
          q: '300×80 পিক্সেল কত সেন্টিমিটার?',
          a: 'অনলাইন ফর্মে শুধু পিক্সেল দেখা হয়, সেন্টিমিটার নয়। 300 DPI-তে প্রিন্ট করলে এটি প্রায় 2.54 × 0.68 সেমি হয়।',
        },
        {
          q: 'PNG বা অন্য ফরম্যাটের ছবি দিলে হবে?',
          a: 'হ্যাঁ। JPG, PNG ও WEBP ছবি দেওয়া যায়; 60 KB ও 20 KB ট্যাবে ফাইল সব সময় JPG হয়, যা বেশির ভাগ ফর্ম চায়। PNG লাগলে “নিজের মাপ” ব্যবহার করুন।',
        },
        faq.bn[0],
        faq.bn[2],
      ],
    },
    en: {
      title: 'Resize Image to 300×80 Pixels: Signature Resizer, 60 KB or 20 KB | SizeRight',
      description:
        'Resize a signature image to exactly 300×80 pixels, as a JPG under 60 KB or 20 KB. The paper is cleaned to white for you. Free, works on a phone, and nothing is uploaded.',
      h1: 'Resize a signature image to 300×80 pixels',
      lead: 'Choose a photo of your signature and download a JPG of exactly 300 × 80 pixels, under 60 KB or 20 KB.',
      sections: [
        {
          h2: 'How to resize a signature to 300×80',
          html: `<ol>
<li>Sign on white paper with a black pen, and photograph it from straight above in good light, without a shadow.</li>
<li>Pick the KB limit your form gives, then choose the photo.</li>
<li>Zoom and drag until the signature fills most of the frame.</li>
<li>Keep “Clean paper” on, so grey or shadowed paper turns white.</li>
<li>Check the size and KB shown, then download.</li>
</ol>
${signatureFrames('The signature fills the frame', 'Too small to read')}`,
        },
        { h2: 'Which form allows how many KB', html: signatureForms.en },
        { h2: 'Other sizes', html: sizeCards.en },
      ],
      faq: [
        {
          q: 'What does 300×80 pixels mean?',
          a: 'The image is 300 pixels wide and 80 pixels high, so it is a long, thin strip. Forms also write it as 300*80, 300 x 80 or 300-80.',
        },
        {
          q: 'Is 300×80 the size for the photo or the signature?',
          a: 'It is normally the signature. Your own photo has a different size, most often 300×300 pixels in job applications. Check that each file goes in the right box.',
        },
        {
          q: 'My file is only 5–10 KB. Is that a problem?',
          a: 'No. 60 KB or 20 KB is the most a file may be. An image of 300×80 pixels is small, so its file is small too, without losing quality. If your form also gives a minimum KB, check against that.',
        },
        {
          q: 'What if my form asks for 300×120 or another size?',
          a: 'Open “Custom size” above and type the width, height and KB limit, for example width 300 and height 120.',
        },
        {
          q: 'How big is 300×80 pixels in centimetres?',
          a: 'Online forms only check the pixels, not centimetres. Printed at 300 DPI it is about 2.54 × 0.68 cm.',
        },
        {
          q: 'Can I use a PNG or another format?',
          a: 'Yes. You can choose a JPG, PNG or WEBP image. The 60 KB and 20 KB tabs always make a JPG, which is what most forms want. If you need a PNG, use “Custom size”.',
        },
        faq.en[0],
        faq.en[2],
      ],
    },
  },
  {
    slug: 'teletalk-photo-signature',
    presets: ['photo', 'signature', 'compress', 'custom'],
    bn: {
      title: 'Teletalk Photo Resizer: ছবি 300×300 ও স্বাক্ষর 300×80 রিসাইজ | SizeRight',
      description:
        'টেলিটক photo ও signature resizer: টেলিটকের অনলাইন চাকরির আবেদনের জন্য 300×300 পিক্সেলের ছবি (100 KB) ও 300×80 পিক্সেলের স্বাক্ষর (60 KB) বিনামূল্যে তৈরি করুন। ছবি আপলোড হয় না।',
      h1: 'টেলিটক চাকরির আবেদনের ছবি ও স্বাক্ষর রিসাইজ',
      lead: 'টেলিটকের মাধ্যমে নেওয়া অনলাইন চাকরির আবেদনে সাধারণত 300 × 300 পিক্সেলের রঙিন ছবি ও 300 × 80 পিক্সেলের স্বাক্ষর চাওয়া হয়। দুটিই এখানে তৈরি করুন।',
      sections: [
        {
          h2: 'সাধারণত যে মাপ চাওয়া হয়',
          html: `${sizeTable.bn}
<p class="note">আবেদনের আগে আপনার নিয়োগ বিজ্ঞপ্তির নির্দেশনা মিলিয়ে নিন। সেখানে অন্য মাপ চাওয়া হলে ওপরে “নিজের মাপ” ব্যবহার করুন।</p>`,
        },
        { h2: 'ভালো ছবির জন্য', html: photoTips.bn },
        { h2: 'পরিষ্কার স্বাক্ষরের জন্য', html: signatureTips.bn },
      ],
      faq: faq.bn,
    },
    en: {
      title: 'Teletalk Photo Resizer: Photo 300×300 & Signature 300×80 | SizeRight',
      description:
        'Make the 300×300 px photo (100 KB) and 300×80 px signature (60 KB) usually asked for in Teletalk online job applications in Bangladesh. Free.',
      h1: 'Teletalk photo and signature resizer',
      lead: 'Online job applications taken through Teletalk in Bangladesh usually ask for a 300 × 300 pixel colour photo and a 300 × 80 pixel signature. Make both here.',
      sections: [
        {
          h2: 'The sizes usually asked for',
          html: `${sizeTable.en}
<p class="note">Check the instructions in your own recruitment notice before applying. If it asks for a different size, use “Custom size” above.</p>`,
        },
        { h2: 'For a good photo', html: photoTips.en },
        { h2: 'For a clean signature', html: signatureTips.en },
      ],
      faq: faq.en,
    },
  },
  {
    slug: 'bcs-photo-signature',
    presets: ['photo', 'signature', 'compress', 'custom'],
    bn: {
      title: 'BCS Photo Resize: বিসিএস আবেদনের ছবি 300×300 ও স্বাক্ষর 300×80 | SizeRight',
      description:
        'বিসিএস অনলাইন আবেদনের জন্য সর্বোচ্চ 300×300 পিক্সেল ও 100 KB-এর ছবি এবং 300×80 পিক্সেল ও 60 KB-এর স্বাক্ষর বিনামূল্যে তৈরি করুন। ছবি আপলোড হয় না।',
      h1: 'বিসিএস আবেদনের ছবি ও স্বাক্ষর',
      lead: 'বাংলাদেশ সরকারি কর্ম কমিশনের (পিএসসি) বিসিএস আবেদনে সর্বোচ্চ 300 × 300 পিক্সেল ও 100 KB-এর রঙিন ছবি এবং সর্বোচ্চ 300 × 80 পিক্সেল ও 60 KB-এর স্বাক্ষর চাওয়া হয়। দুটিই এখানে তৈরি করুন।',
      sections: [
        {
          h2: 'বিসিএসে যে মাপ চাওয়া হয়',
          html: `${sizeTable.bn}
<ul>
<li>ছবি অনধিক তিন মাস আগে তোলা রঙিন ছবি হতে হবে, সানগ্লাস ছাড়া।</li>
<li>আবেদন করা হয় পিএসসির টেলিটক পোর্টালে (bpsc.teletalk.com.bd)।</li>
</ul>
<p class="note">এই মাপ ৫০তম ও ৫১তম বিসিএসের বিজ্ঞপ্তি নিয়ে প্রকাশিত সংবাদ থেকে নেওয়া। প্রতিটি বিসিএসের নিয়ম আলাদা হতে পারে, তাই আবেদনের আগে <a href="https://bpsc.gov.bd" rel="noopener">bpsc.gov.bd</a>-এ বর্তমান বিজ্ঞপ্তি মিলিয়ে নিন। অন্য মাপ চাওয়া হলে ওপরে “নিজের মাপ” ব্যবহার করুন।</p>`,
        },
        { h2: 'ভালো ছবির জন্য', html: photoTips.bn },
        { h2: 'পরিষ্কার স্বাক্ষরের জন্য', html: signatureTips.bn },
      ],
      faq: faq.bn,
    },
    en: {
      title: 'BCS Photo Resize: Photo 300×300 (100 KB) & Signature 300×80 (60 KB) | SizeRight',
      description:
        'Make the photo (up to 300×300 px, 100 KB) and signature (up to 300×80 px, 60 KB) for a BCS online application in Bangladesh. Free, nothing is uploaded.',
      h1: 'Photo and signature for BCS applications',
      lead: 'BCS applications to the Bangladesh Public Service Commission (PSC) ask for a colour photo of at most 300 × 300 pixels and 100 KB, and a signature of at most 300 × 80 pixels and 60 KB. Make both here.',
      sections: [
        {
          h2: 'The sizes BCS asks for',
          html: `${sizeTable.en}
<ul>
<li>The photo must be a colour photo taken within the last three months, without sunglasses.</li>
<li>Applications go through the PSC’s Teletalk portal (bpsc.teletalk.com.bd).</li>
</ul>
<p class="note">These sizes come from news reports of the 50th and 51st BCS circulars. Rules can change between BCS rounds, so check the current circular on <a href="https://bpsc.gov.bd" rel="noopener">bpsc.gov.bd</a> before applying. If it asks for a different size, use “Custom size” above.</p>`,
        },
        { h2: 'For a good photo', html: photoTips.en },
        { h2: 'For a clean signature', html: signatureTips.en },
      ],
      faq: faq.en,
    },
  },
  {
    slug: 'primary-teacher-photo-signature',
    presets: ['photo', 'signature', 'compress', 'custom'],
    bn: {
      title: 'প্রাথমিক সহকারী শিক্ষক নিয়োগ আবেদনের ছবি 300×300 ও স্বাক্ষর 300×80 | SizeRight',
      description:
        'প্রাথমিক বিদ্যালয়ের সহকারী শিক্ষক নিয়োগের অনলাইন আবেদনের জন্য 300×300 পিক্সেলের ছবি ও 300×80 পিক্সেলের স্বাক্ষর বিনামূল্যে তৈরি করুন।',
      h1: 'প্রাথমিক সহকারী শিক্ষক নিয়োগ আবেদনের ছবি ও স্বাক্ষর',
      lead: 'প্রাথমিক শিক্ষা অধিদপ্তরের সহকারী শিক্ষক নিয়োগের আবেদনে 300 × 300 মাপের ছবি ও 300 × 80 মাপের স্বাক্ষর চাওয়া হয়। দুটিই এখানে তৈরি করুন।',
      sections: [
        {
          h2: 'যে মাপ চাওয়া হয়',
          html: `${sizeTable.bn}
<ul>
<li>আবেদন করা হয় dpe.teletalk.com.bd-এ।</li>
<li>বিজ্ঞপ্তি নিয়ে প্রকাশিত সংবাদে ফাইলের সর্বোচ্চ আকার (KB) বলা নেই। এই টুল ফাইলগুলো টেলিটকের সাধারণ সীমা, অর্থাৎ ছবি 100 KB ও স্বাক্ষর 60 KB-এর নিচে রাখে।</li>
</ul>
<p class="note">এই মাপ ২০২৫ সালের সহকারী শিক্ষক নিয়োগ বিজ্ঞপ্তি নিয়ে প্রকাশিত সংবাদ থেকে নেওয়া। আবেদনের আগে <a href="https://dpe.gov.bd" rel="noopener">dpe.gov.bd</a>-এ বর্তমান বিজ্ঞপ্তি মিলিয়ে নিন। অন্য মাপ চাওয়া হলে ওপরে “নিজের মাপ” ব্যবহার করুন।</p>`,
        },
        { h2: 'ভালো ছবির জন্য', html: photoTips.bn },
        { h2: 'পরিষ্কার স্বাক্ষরের জন্য', html: signatureTips.bn },
      ],
      faq: faq.bn,
    },
    en: {
      title: 'Primary Assistant Teacher Application Photo 300×300 and Signature 300×80 | SizeRight',
      description:
        'Make the 300×300 px photo and 300×80 px signature for the primary school assistant teacher recruitment application in Bangladesh. Free, nothing is uploaded.',
      h1: 'Photo and signature for primary assistant teacher applications',
      lead: 'Assistant teacher recruitment by the Directorate of Primary Education asks for a 300 × 300 photo and a 300 × 80 signature. Make both here.',
      sections: [
        {
          h2: 'The sizes asked for',
          html: `${sizeTable.en}
<ul>
<li>Applications go through dpe.teletalk.com.bd.</li>
<li>News reports of the circular don’t state a maximum file size (KB). This tool keeps the files under Teletalk’s usual limits: 100 KB for the photo and 60 KB for the signature.</li>
</ul>
<p class="note">These sizes come from news reports of the 2025 assistant teacher recruitment circular. Check the current circular on <a href="https://dpe.gov.bd" rel="noopener">dpe.gov.bd</a> before applying. If it asks for a different size, use “Custom size” above.</p>`,
        },
        { h2: 'For a good photo', html: photoTips.en },
        { h2: 'For a clean signature', html: signatureTips.en },
      ],
      faq: faq.en,
    },
  },
  {
    slug: 'ntrca-photo-signature',
    presets: ['photo', 'signature', 'compress', 'custom'],
    bn: {
      title: 'এনটিআরসিএ শিক্ষক নিয়োগ আবেদনের ছবি 300×300 ও স্বাক্ষর 300×80 | SizeRight',
      description:
        'এনটিআরসিএ গণবিজ্ঞপ্তির মাধ্যমে বেসরকারি শিক্ষক নিয়োগের অনলাইন আবেদনের জন্য 300×300 পিক্সেলের ছবি ও 300×80 পিক্সেলের স্বাক্ষর বিনামূল্যে তৈরি করুন।',
      h1: 'এনটিআরসিএ শিক্ষক নিয়োগ আবেদনের ছবি ও স্বাক্ষর',
      lead: 'বেসরকারি শিক্ষক নিবন্ধন ও প্রত্যয়ন কর্তৃপক্ষের (এনটিআরসিএ) শিক্ষক নিয়োগ আবেদনে 300 × 300 পিক্সেলের ছবি ও 300 × 80 পিক্সেলের স্বাক্ষর লাগে। দুটিই এখানে তৈরি করুন।',
      sections: [
        {
          h2: 'যে মাপ লাগে',
          html: `${sizeTable.bn}
<ul>
<li>আবেদন করা হয় টেলিটকের এনটিআরসিএ পোর্টালে (ngi.teletalk.com.bd)।</li>
<li>ফাইলের সর্বোচ্চ আকার (KB) বিজ্ঞপ্তিভেদে আলাদা হতে পারে। এই টুল ফাইলগুলো টেলিটকের সাধারণ সীমা, অর্থাৎ ছবি 100 KB ও স্বাক্ষর 60 KB-এর নিচে রাখে।</li>
</ul>
<p class="note">আবেদনের আগে <a href="https://ntrca.gov.bd" rel="noopener">ntrca.gov.bd</a>-এ বর্তমান গণবিজ্ঞপ্তির নির্দেশনা মিলিয়ে নিন। অন্য মাপ চাওয়া হলে ওপরে “নিজের মাপ” ব্যবহার করুন।</p>`,
        },
        { h2: 'ভালো ছবির জন্য', html: photoTips.bn },
        { h2: 'পরিষ্কার স্বাক্ষরের জন্য', html: signatureTips.bn },
      ],
      faq: faq.bn,
    },
    en: {
      title: 'NTRCA Teacher Recruitment Application Photo 300×300 and Signature 300×80 | SizeRight',
      description:
        'Make the 300×300 px photo and 300×80 px signature for the NTRCA non-government teacher recruitment application in Bangladesh. Free, nothing is uploaded.',
      h1: 'Photo and signature for NTRCA teacher recruitment applications',
      lead: 'Teacher recruitment applications to the Non-Government Teachers’ Registration and Certification Authority (NTRCA) need a 300 × 300 pixel photo and a 300 × 80 pixel signature. Make both here.',
      sections: [
        {
          h2: 'The sizes needed',
          html: `${sizeTable.en}
<ul>
<li>Applications go through NTRCA’s Teletalk portal (ngi.teletalk.com.bd).</li>
<li>The maximum file size (KB) can vary between circulars. This tool keeps the files under Teletalk’s usual limits: 100 KB for the photo and 60 KB for the signature.</li>
</ul>
<p class="note">Check the current circular’s instructions on <a href="https://ntrca.gov.bd" rel="noopener">ntrca.gov.bd</a> before applying. If it asks for a different size, use “Custom size” above.</p>`,
        },
        { h2: 'For a good photo', html: photoTips.en },
        { h2: 'For a clean signature', html: signatureTips.en },
      ],
      faq: faq.en,
    },
  },
  {
    slug: 'police-photo-signature',
    presets: ['photo', 'signature', 'compress', 'custom'],
    bn: {
      title: 'বাংলাদেশ পুলিশ নিয়োগ আবেদনের ছবি 300×300 ও স্বাক্ষর 300×80 পিক্সেল | SizeRight',
      description:
        'বাংলাদেশ পুলিশের অনলাইন নিয়োগ আবেদনের (police.teletalk.com.bd) জন্য 300×300 পিক্সেলের রঙিন ছবি ও 300×80 পিক্সেলের স্বাক্ষর বিনামূল্যে তৈরি করুন।',
      h1: 'বাংলাদেশ পুলিশ নিয়োগ আবেদনের ছবি ও স্বাক্ষর',
      lead: 'বাংলাদেশ পুলিশের অনলাইন নিয়োগ আবেদনে 300 × 300 পিক্সেলের রঙিন ছবি ও 300 × 80 পিক্সেলের স্বাক্ষর আপলোড করতে হয়। দুটিই এখানে তৈরি করুন।',
      sections: [
        {
          h2: 'বিজ্ঞপ্তিতে যে মাপ চাওয়া হয়েছে',
          html: `${sizeTable.bn}
<ul>
<li>অক্টোবর ২০২৬-এর নিয়োগ বিজ্ঞপ্তির “অনলাইনে আবেদন করার নিয়মাবলি” অংশে বলা আছে: স্বাক্ষর দৈর্ঘ্য 300 × প্রস্থ 80 Pixel এবং রঙিন ছবি দৈর্ঘ্য 300 × প্রস্থ 300 Pixel।</li>
<li>আবেদন করা হয় police.teletalk.com.bd-এ।</li>
<li>বিজ্ঞপ্তিতে ফাইলের সর্বোচ্চ আকার (KB) বলা নেই। এই টুল ফাইলগুলো টেলিটকের সাধারণ সীমা, অর্থাৎ ছবি 100 KB ও স্বাক্ষর 60 KB-এর নিচে রাখে।</li>
</ul>
<p class="note">প্রতিটি নিয়োগ বিজ্ঞপ্তির নিয়ম আলাদা হতে পারে। আবেদনের আগে <a href="https://www.police.gov.bd" rel="noopener">police.gov.bd</a>-এ বর্তমান বিজ্ঞপ্তি মিলিয়ে নিন। অন্য মাপ চাওয়া হলে ওপরে “নিজের মাপ” ব্যবহার করুন।</p>`,
        },
        { h2: 'ভালো ছবির জন্য', html: photoTips.bn },
        { h2: 'পরিষ্কার স্বাক্ষরের জন্য', html: signatureTips.bn },
      ],
      faq: faq.bn,
    },
    en: {
      title: 'Bangladesh Police Recruitment Application Photo 300×300 and Signature 300×80 px | SizeRight',
      description:
        'Make the 300×300 px colour photo and 300×80 px signature for the Bangladesh Police online recruitment application (police.teletalk.com.bd). Free, nothing is uploaded.',
      h1: 'Photo and signature for Bangladesh Police recruitment applications',
      lead: 'Bangladesh Police online recruitment applications need a 300 × 300 pixel colour photo and a 300 × 80 pixel signature. Make both here.',
      sections: [
        {
          h2: 'The sizes in the circular',
          html: `${sizeTable.en}
<ul>
<li>The “rules for applying online” section of the October 2026 recruitment circular asks for a signature of 300 × 80 pixels (length × width) and a colour photo of 300 × 300 pixels.</li>
<li>Applications go through police.teletalk.com.bd.</li>
<li>The circular doesn’t state a maximum file size (KB). This tool keeps the files under Teletalk’s usual limits: 100 KB for the photo and 60 KB for the signature.</li>
</ul>
<p class="note">Rules can change between recruitment circulars. Check the current circular on <a href="https://www.police.gov.bd" rel="noopener">police.gov.bd</a> before applying. If it asks for a different size, use “Custom size” above.</p>`,
        },
        { h2: 'For a good photo', html: photoTips.en },
        { h2: 'For a clean signature', html: signatureTips.en },
      ],
      faq: faq.en,
    },
  },
  {
    slug: 'army-officer-cadet-photo',
    presets: ['photo', 'compress', 'custom'],
    bn: {
      title: 'সেনাবাহিনী অফিসার ক্যাডেট আবেদনের ছবি 300×300, 100 KB-এর কম | SizeRight',
      description:
        'বাংলাদেশ সেনাবাহিনীতে অফিসার ক্যাডেট (বিএমএ দীর্ঘমেয়াদি কোর্স) আবেদনের জন্য 300×300 পিক্সেল ও 100 KB-এর কম ছবি বিনামূল্যে তৈরি করুন।',
      h1: 'সেনাবাহিনী অফিসার ক্যাডেট আবেদনের ছবি',
      lead: 'বাংলাদেশ সেনাবাহিনীতে অফিসার ক্যাডেট হিসেবে আবেদনের (join.army.mil.bd) ছবি হতে হবে 300 × 300 পিক্সেল ও 100 KB-এর কম। এখানে তৈরি করুন।',
      sections: [
        {
          h2: 'যে মাপ চাওয়া হয়',
          html: `<table class="size-table">
<thead><tr><th>ফাইল</th><th>মাপ</th><th>সর্বোচ্চ আকার</th></tr></thead>
<tbody><tr><td>রঙিন ছবি</td><td>300 × 300 px</td><td>100 KB-এর কম</td></tr></tbody></table>
<ul>
<li>join.army.mil.bd-এর “How to apply” পাতায় বলা আছে: প্রস্থ 300px, উচ্চতা 300px, ছবির আকার 100KB-এর কম, ধরন jpg/jpeg/png।</li>
<li>এই পোর্টালে স্বাক্ষর আপলোড করতে বলা হয়নি।</li>
<li>পাতায় দেখানো সঠিক ছবিগুলোতে মুখ সামনের দিকে, মাঝখানে ও স্পষ্ট।</li>
</ul>
<p class="note">এই মাপ অফিসার ক্যাডেট (বিএমএ দীর্ঘমেয়াদি কোর্স) আবেদনের জন্য। সৈনিক পদের আবেদন অন্য পোর্টালে নেওয়া হয় এবং সেখানে নিয়ম আলাদা হতে পারে। আবেদনের আগে <a href="https://join.army.mil.bd" rel="noopener">join.army.mil.bd</a>-এ বর্তমান নির্দেশনা মিলিয়ে নিন।</p>`,
        },
        { h2: 'ভালো ছবির জন্য', html: photoTips.bn },
      ],
      faq: faq.bn,
    },
    en: {
      title: 'Bangladesh Army Officer Cadet Application Photo 300×300, Under 100 KB | SizeRight',
      description:
        'Make the 300×300 px photo under 100 KB for a Bangladesh Army officer cadet (BMA Long Course) application at join.army.mil.bd. Free, nothing is uploaded.',
      h1: 'Photo for Bangladesh Army officer cadet applications',
      lead: 'Officer cadet applications to the Bangladesh Army (join.army.mil.bd) need a photo of 300 × 300 pixels, under 100 KB. Make it here.',
      sections: [
        {
          h2: 'The size asked for',
          html: `<table class="size-table">
<thead><tr><th>File</th><th>Size</th><th>Max file size</th></tr></thead>
<tbody><tr><td>Colour photo</td><td>300 × 300 px</td><td>Under 100 KB</td></tr></tbody></table>
<ul>
<li>The “How to apply” page on join.army.mil.bd says: width 300px, height 300px, image size must be less than 100KB, image type must be jpg/jpeg/png.</li>
<li>This portal doesn’t ask for a signature.</li>
<li>The valid sample photos on that page show the face front-on, centred and clear.</li>
</ul>
<p class="note">These rules are for officer cadet (BMA Long Course) applications. Soldier (sainik) applications go through a different portal, where the rules may differ. Check the current instructions on <a href="https://join.army.mil.bd" rel="noopener">join.army.mil.bd</a> before applying.</p>`,
        },
        { h2: 'For a good photo', html: photoTips.en },
      ],
      faq: faq.en,
    },
  },
  {
    slug: 'gst-admission-photo',
    presets: ['photo', 'compress', 'custom'],
    bn: {
      title: 'গুচ্ছ বিশ্ববিদ্যালয় ভর্তি আবেদনের ছবি 300×300, সাদা ব্যাকগ্রাউন্ড, 100 KB | SizeRight',
      description:
        'গুচ্ছভুক্ত (জিএসটি) ২০ বিশ্ববিদ্যালয়, যেমন বরিশাল, বেগম রোকেয়া, ইসলামী, নজরুল ও নোবিপ্রবিতে ভর্তির আবেদনের জন্য সাদা ব্যাকগ্রাউন্ডের 300×300 পিক্সেল, 100 KB-এর মধ্যে JPG ছবি তৈরি করুন।',
      h1: 'গুচ্ছ বিশ্ববিদ্যালয় ভর্তি আবেদনের ছবি',
      lead: 'গুচ্ছভুক্ত (জিএসটি) বিশ্ববিদ্যালয়ে ভর্তির আবেদনে সাদা ব্যাকগ্রাউন্ডের 300 × 300 পিক্সেলের রঙিন JPG ছবি লাগে, আকার 100 KB-এর বেশি নয়। “সাদা ব্যাকগ্রাউন্ড” চালু করে এখানেই তৈরি করুন।',
      sections: [
        {
          h2: 'ছবির নিয়ম',
          html: `<table class="size-table">
<thead><tr><th>ফাইল</th><th>মাপ</th><th>সর্বোচ্চ আকার</th></tr></thead>
<tbody><tr><td>রঙিন ছবি (JPG)</td><td>300 × 300 px</td><td>100 KB</td></tr></tbody></table>
<ul>
<li>সাদা ব্যাকগ্রাউন্ডের, সদ্য তোলা, স্পষ্ট রঙিন ছবি। পেছনের রং সাদা না হলে ওপরে “সাদা ব্যাকগ্রাউন্ড” চালু করুন।</li>
<li>স্কুল বা কলেজের ইউনিফর্ম পরা ছবি চলবে না।</li>
<li>দুই কান খোলা থাকতে হবে, আর ছবির উচ্চতার প্রায় দুই-তৃতীয়াংশ জুড়ে মুখমণ্ডল থাকবে। জুম করে মুখ সেভাবে বসান।</li>
<li>সফটওয়্যার দিয়ে কোনো ইফেক্ট দেওয়া ছবি চলবে না। ছবিটি পরে বায়োমেট্রিক যাচাইয়ে ব্যবহার হয়, অমিল পেলে আবেদন বাতিল হতে পারে।</li>
<li>এই আবেদনে স্বাক্ষর আপলোডের কথা বলা হয়নি।</li>
</ul>
<p class="note">এই নিয়ম ২০২৫-২৬ শিক্ষাবর্ষের গুচ্ছ ভর্তি বিজ্ঞপ্তি নিয়ে প্রথম আলোর প্রতিবেদন থেকে নেওয়া। প্রতি বছর নিয়ম বদলাতে পারে, তাই আবেদনের আগে gstadmission.ac.bd-এ বর্তমান বিজ্ঞপ্তি মিলিয়ে নিন। ঢাকা বিশ্ববিদ্যালয়সহ গুচ্ছের বাইরের বিশ্ববিদ্যালয়ের নিয়ম আলাদা; সেখানে নিজের বিজ্ঞপ্তি অনুযায়ী “নিজের মাপ” ব্যবহার করুন।</p>`,
        },
        {
          h2: 'গুচ্ছভুক্ত ২০ বিশ্ববিদ্যালয় (২০২৬-২৭)',
          html: `<p>এই পাতার নিয়ম গুচ্ছের সব বিশ্ববিদ্যালয়ের আবেদনে প্রযোজ্য:</p>
<ol>
<li>ইসলামী বিশ্ববিদ্যালয়, কুষ্টিয়া (A, B ও C ইউনিট)</li>
<li>মাওলানা ভাসানী বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়, টাঙ্গাইল</li>
<li>পটুয়াখালী বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়</li>
<li>নোয়াখালী বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়</li>
<li>জাতীয় কবি কাজী নজরুল ইসলাম বিশ্ববিদ্যালয়, ত্রিশাল, ময়মনসিংহ</li>
<li>যশোর বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়</li>
<li>পাবনা বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়</li>
<li>বেগম রোকেয়া বিশ্ববিদ্যালয়, রংপুর</li>
<li>গোপালগঞ্জ বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়</li>
<li>বরিশাল বিশ্ববিদ্যালয়</li>
<li>রাঙ্গামাটি বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়</li>
<li>রবীন্দ্র বিশ্ববিদ্যালয়, বাংলাদেশ, সিরাজগঞ্জ</li>
<li>ইউনিভার্সিটি অব ফ্রন্টিয়ার টেকনোলজি, বাংলাদেশ, গাজীপুর</li>
<li>নেত্রকোণা বিশ্ববিদ্যালয়</li>
<li>জামালপুর বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়</li>
<li>চাঁদপুর বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়</li>
<li>কিশোরগঞ্জ বিশ্ববিদ্যালয়</li>
<li>সুনামগঞ্জ বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়</li>
<li>পিরোজপুর বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়</li>
<li>নওগাঁ বিশ্ববিদ্যালয়</li>
</ol>
<p class="note">তালিকাটি ২০২৬-২৭ শিক্ষাবর্ষের গুচ্ছ ভর্তি পরীক্ষার তারিখ নিয়ে ইত্তেফাকের প্রতিবেদন (১৮ সেপ্টেম্বর ২০২৬) থেকে নেওয়া; আগের বছরের ১৯টির সঙ্গে নতুন যুক্ত হয়েছে নওগাঁ বিশ্ববিদ্যালয়। পরীক্ষা: B ইউনিট ১৯ মার্চ, C ও D ইউনিট ২০ মার্চ, A ইউনিট ২৭ মার্চ ২০২৭। আরও ২-৩টি বিশ্ববিদ্যালয় যুক্ত হতে পারে। জগন্নাথ বিশ্ববিদ্যালয় ও কুমিল্লা বিশ্ববিদ্যালয় গুচ্ছের বাইরে নিজস্ব ভর্তি পরীক্ষা নেয়, আর ২০২৫-২৬-এ ইসলামী বিশ্ববিদ্যালয়ের D ইউনিটও আলাদা ছিল; এগুলোর নিয়ম ভিন্ন হতে পারে।</p>`,
        },
        { h2: 'ভালো ছবির জন্য', html: photoTips.bn },
      ],
      faq: faq.bn,
    },
    en: {
      title: 'GST University Admission Photo 300×300, White Background, 100 KB | SizeRight',
      description:
        'Make the 300×300 px white-background JPG photo, up to 100 KB, for the 20 GST cluster universities, including Barishal, Begum Rokeya, Islamic, Nazrul and Noakhali. Free.',
      h1: 'Photo for GST university admission applications',
      lead: 'Admission applications to the GST cluster universities need a colour JPG photo of 300 × 300 pixels with a white background, no larger than 100 KB. Turn on “White background” and make it here.',
      sections: [
        {
          h2: 'Photo rules',
          html: `<table class="size-table">
<thead><tr><th>File</th><th>Size</th><th>Max file size</th></tr></thead>
<tbody><tr><td>Colour photo (JPG)</td><td>300 × 300 px</td><td>100 KB</td></tr></tbody></table>
<ul>
<li>A recent, clear colour photo with a white background. If your background isn’t white, turn on “White background” above.</li>
<li>Photos in a school or college uniform are not accepted.</li>
<li>Both ears must be visible, and the face should fill about two-thirds of the photo’s height. Use zoom to place the face that way.</li>
<li>Photos with any software effects are not accepted. The photo is later used for biometric verification, and a mismatch can cancel the application.</li>
<li>No signature upload is mentioned for this application.</li>
</ul>
<p class="note">These rules come from Prothom Alo’s report of the 2025–26 GST admission notice. They can change each year, so check the current notice on gstadmission.ac.bd before applying. Universities outside GST, such as Dhaka University, have their own rules; use “Custom size” to match their notice.</p>`,
        },
        {
          h2: 'The 20 GST universities (2026–27)',
          html: `<p>The rules on this page apply to applications for every university in the cluster:</p>
<ol>
<li>Islamic University, Kushtia (A, B and C units)</li>
<li>Mawlana Bhashani Science and Technology University, Tangail</li>
<li>Patuakhali Science and Technology University</li>
<li>Noakhali Science and Technology University</li>
<li>Jatiya Kabi Kazi Nazrul Islam University, Trishal, Mymensingh</li>
<li>Jashore University of Science and Technology</li>
<li>Pabna University of Science and Technology</li>
<li>Begum Rokeya University, Rangpur</li>
<li>Gopalganj Science and Technology University</li>
<li>University of Barishal</li>
<li>Rangamati Science and Technology University</li>
<li>Rabindra University, Bangladesh, Sirajganj</li>
<li>University of Frontier Technology, Bangladesh, Gazipur</li>
<li>Netrokona University</li>
<li>Jamalpur Science and Technology University</li>
<li>Chandpur Science and Technology University</li>
<li>Kishoreganj University</li>
<li>Sunamganj Science and Technology University</li>
<li>Pirojpur Science and Technology University</li>
<li>Naogaon University</li>
</ol>
<p class="note">This list comes from Ittefaq’s report (18 September 2026) on the 2026–27 GST test dates; Naogaon University joins the previous year’s 19. Tests: B unit 19 March, C and D units 20 March, A unit 27 March 2027. Two or three more universities may join. Jagannath University and Comilla University hold their own admission tests outside the cluster, and in 2025–26 Islamic University’s D unit was separate too; their rules may differ.</p>`,
        },
        { h2: 'For a good photo', html: photoTips.en },
      ],
      faq: faq.en,
    },
  },
  {
    slug: 'du-admission-photo',
    presets: ['duPhoto', 'compress', 'custom'],
    bn: {
      title: 'ঢাকা বিশ্ববিদ্যালয় ভর্তি আবেদনের ছবি: প্রস্থ 460–480, উচ্চতা 600–620 পিক্সেল, 30–200 KB | SizeRight',
      description:
        'ঢাকা বিশ্ববিদ্যালয়ের (ঢাবি) স্নাতক প্রথম বর্ষ ভর্তির আবেদনের জন্য সঠিক মাপের ছবি (470×610 পিক্সেল, 30–200 KB, JPG) বিনামূল্যে তৈরি করুন।',
      h1: 'ঢাকা বিশ্ববিদ্যালয় ভর্তি আবেদনের ছবি',
      lead: 'ঢাবির স্নাতক প্রথম বর্ষ ভর্তির আবেদনে লম্বাটে ছবি লাগে: প্রস্থ 460–480 পিক্সেল, উচ্চতা 600–620 পিক্সেল, আকার 30–200 KB, JPG। এই টুল 470 × 610 পিক্সেলে তৈরি করে, যা এই সীমার মধ্যে পড়ে।',
      sections: [
        {
          h2: 'ছবির নিয়ম',
          html: `<table class="size-table">
<thead><tr><th>ফাইল</th><th>মাপ</th><th>আকার</th></tr></thead>
<tbody><tr><td>ছবি (JPG)</td><td>প্রস্থ 460–480 × উচ্চতা 600–620 px</td><td>30–200 KB</td></tr></tbody></table>
<ul>
<li>এই টুল ছবি বানায় 470 × 610 পিক্সেলে। এটি ২০২৫-২৬ শিক্ষাবর্ষের সীমার (460–480 × 600–620) এবং আগের বছরের সীমার (360–540 × 540–720) দুটোর মধ্যেই পড়ে।</li>
<li>ফাইল কমপক্ষে 30 KB হতে হয়। খুব সাদামাটা ছবি এর চেয়ে ছোট হলে টুল ফাইলের ভেতরে ফাঁকা জায়গা যোগ করে 30 KB-এর ওপরে নেয়; ছবি একই থাকে।</li>
<li>আবেদন করা হয় admission.eis.du.ac.bd-এ। প্রতিবেদনে স্বাক্ষরের কথা বলা নেই।</li>
</ul>
<p class="note">এই মাপ ২০২৫-২৬ শিক্ষাবর্ষের ঢাবি ভর্তি নিয়ে প্রথম আলোর প্রতিবেদন থেকে নেওয়া। ২০২৬-২৭ শিক্ষাবর্ষের আবেদন সবে শুরু হয়েছে, তাই admission.eis.du.ac.bd-এর নির্দেশনা মিলিয়ে নিন। মাপ বদলালে ওপরে “নিজের মাপ” ব্যবহার করুন।</p>`,
        },
        { h2: 'ভালো ছবির জন্য', html: photoTips.bn },
      ],
      faq: faq.bn,
    },
    en: {
      title: 'Dhaka University Admission Photo: 460–480 × 600–620 px, 30–200 KB | SizeRight',
      description:
        'Make the photo for a Dhaka University (DU) undergraduate admission application at the right size: 470×610 px, 30–200 KB, JPG. Free, nothing is uploaded.',
      h1: 'Photo for Dhaka University admission applications',
      lead: 'DU undergraduate admission applications need a portrait photo 460–480 pixels wide and 600–620 pixels tall, 30–200 KB, JPG. This tool makes it at 470 × 610 pixels, inside that range.',
      sections: [
        {
          h2: 'Photo rules',
          html: `<table class="size-table">
<thead><tr><th>File</th><th>Size</th><th>File size</th></tr></thead>
<tbody><tr><td>Photo (JPG)</td><td>460–480 wide × 600–620 tall px</td><td>30–200 KB</td></tr></tbody></table>
<ul>
<li>This tool makes the photo at 470 × 610 pixels, which fits both the 2025–26 range (460–480 × 600–620) and the previous year’s (360–540 × 540–720).</li>
<li>The file must be at least 30 KB. If a very plain photo comes out smaller, the tool pads the file with empty space to take it over 30 KB; the picture is unchanged.</li>
<li>Applications go through admission.eis.du.ac.bd. The reports don’t mention a signature.</li>
</ul>
<p class="note">These sizes come from Prothom Alo’s report on the 2025–26 DU admission. Applications for 2026–27 have just opened, so check the instructions on admission.eis.du.ac.bd. If the size has changed, use “Custom size” above.</p>`,
        },
        { h2: 'For a good photo', html: photoTips.en },
      ],
      faq: faq.en,
    },
  },
  {
    slug: 'cu-admission-photo-signature',
    presets: ['cuPhoto', 'cuSignature', 'compress', 'custom'],
    bn: {
      title: 'চট্টগ্রাম বিশ্ববিদ্যালয় ভর্তি আবেদনের ছবি 500×500 (200 KB) ও স্বাক্ষর 300×80 (150 KB) | SizeRight',
      description:
        'চট্টগ্রাম বিশ্ববিদ্যালয়ের (চবি) ভর্তি আবেদনের জন্য 500×500 পিক্সেল ও 200 KB পর্যন্ত ছবি এবং 300×80 পিক্সেল ও 150 KB পর্যন্ত স্বাক্ষর বিনামূল্যে তৈরি করুন।',
      h1: 'চট্টগ্রাম বিশ্ববিদ্যালয় ভর্তি আবেদনের ছবি ও স্বাক্ষর',
      lead: 'চবির ২০২৬-২৭ ভর্তি আবেদনে ঠিক 500 × 500 পিক্সেলের ছবি (সর্বোচ্চ 200 KB) ও 300 × 80 পিক্সেলের স্বাক্ষর (সর্বোচ্চ 150 KB) লাগে। ছবির মাপ এ বছর বদলেছে; আগের বছর ছিল 300 × 300।',
      sections: [
        {
          h2: 'যে মাপ চাওয়া হয়',
          html: `<table class="size-table">
<thead><tr><th>ফাইল</th><th>মাপ</th><th>সর্বোচ্চ আকার</th></tr></thead>
<tbody>
<tr><td>ছবি</td><td>500 × 500 px</td><td>200 KB</td></tr>
<tr><td>স্বাক্ষর</td><td>300 × 80 px</td><td>150 KB</td></tr>
</tbody></table>
<ul>
<li>ছবি JPEG বা PNG, রঙিন এবং পেছনে একদম সাদা হতে হবে।</li>
<li>আপলোডের পর ছবি স্বয়ংক্রিয়ভাবে যাচাই হয়; নিয়ম না মিললে বাতিল হতে পারে। প্রোফাইল সেভ করার আগে মিলিয়ে নিন, কারণ পরে ছবি বা স্বাক্ষর বদলাতে ৩০০ টাকা ফি লাগে।</li>
<li>ছবি ও স্বাক্ষর আপলোড করা হয় admission.cu.ac.bd-এ আবেদনকারীর প্রোফাইল থেকে।</li>
</ul>
<p class="note">এই মাপ চবির ভর্তি ওয়েবসাইটের ২০২৬-২৭ শিক্ষাবর্ষের <a href="https://admission.cu.ac.bd/photo-guidelines" rel="noopener">ছবির নির্দেশিকা</a> ও “আবেদন প্রক্রিয়া” পাতা থেকে নেওয়া (১২ ডিসেম্বর ২০২৬-এ দেখা)। আবেদনের আগে একবার মিলিয়ে নিন।</p>`,
        },
        {
          h2: 'চবির ছবির নিয়ম',
          html: `<ul>
<li>মাথা যেন ছবির উচ্চতার প্রায় তিন ভাগের দুই ভাগ জুড়ে থাকে। ওপরে জুম করে ছবি ঠিকমতো বসান; মাথার ওপর বা থুতনি কাটা যাবে না।</li>
<li>মুখ মাঝখানে রেখে সোজা ক্যামেরার দিকে তাকান; দুই চোখ ও পুরো মুখ দেখা যেতে হবে।</li>
<li>সাদা দেয়ালের এক কদম সামনে দাঁড়িয়ে ছবি তুলুন, যাতে পেছনে ছায়া না পড়ে। সেলফি না তুলে অন্য কাউকে তুলতে বলুন।</li>
<li>স্কুল বা কলেজের ইউনিফর্ম, রোদচশমা, ফিল্টার ও AI দিয়ে সাজানো ছবি ব্যবহার করা যাবে না। ছাপানো ছবির ছবিও নয়।</li>
<li>পেছনটা সত্যিই সাদা রেখে ছবি তোলাই সবচেয়ে নিরাপদ। “সাদা ব্যাকগ্রাউন্ড” টুলটিও AI দিয়ে কাজ করে, তাই ব্যবহার করলে চুল ও কাঁধের কিনারা ভালো করে দেখে নিন।</li>
</ul>`,
        },
        { h2: 'পরিষ্কার স্বাক্ষরের জন্য', html: signatureTips.bn },
      ],
      faq: faq.bn,
    },
    en: {
      title: 'Chittagong University Admission Photo 500×500 (200 KB) and Signature 300×80 (150 KB) | SizeRight',
      description:
        'Make the photo (500×500 px, up to 200 KB) and signature (300×80 px, up to 150 KB) for a University of Chittagong (CU) admission application. Free, nothing is uploaded.',
      h1: 'Photo and signature for Chittagong University admission applications',
      lead: 'CU’s 2026–27 admission application needs a photo of exactly 500 × 500 pixels (up to 200 KB) and a signature of 300 × 80 pixels (up to 150 KB). The photo size is new this year; last year it was 300 × 300.',
      sections: [
        {
          h2: 'The sizes asked for',
          html: `<table class="size-table">
<thead><tr><th>File</th><th>Size</th><th>Max file size</th></tr></thead>
<tbody>
<tr><td>Photo</td><td>500 × 500 px</td><td>200 KB</td></tr>
<tr><td>Signature</td><td>300 × 80 px</td><td>150 KB</td></tr>
</tbody></table>
<ul>
<li>The photo must be JPEG or PNG, in colour, on a plain white background.</li>
<li>Uploads are checked automatically, and a photo that breaks a rule can be rejected. Check it before you save your profile: changing the photo or signature later costs Tk 300.</li>
<li>Both are uploaded from the applicant’s profile on admission.cu.ac.bd.</li>
</ul>
<p class="note">These sizes come from the 2026–27 <a href="https://admission.cu.ac.bd/photo-guidelines" rel="noopener">Photo Guidelines</a> and “Application Process” pages on CU’s admission website (checked 12 December 2026). Check them once more before applying.</p>`,
        },
        {
          h2: 'CU’s photo rules',
          html: `<ul>
<li>The head should fill about two-thirds of the photo’s height. Use the zoom above to place it; the top of the head and the chin must not be cut off.</li>
<li>Face the camera squarely, in the middle of the photo, with both eyes and the whole face visible.</li>
<li>Stand a step in front of a white wall so there is no shadow behind you, and ask someone else to take it rather than using a selfie.</li>
<li>No school or college uniform, sunglasses, filters or AI enhancement, and no photo of a printed photo.</li>
<li>Taking the photo against a real white wall is safest. The “White background” tool also uses AI, so if you use it, check the edges of the hair and shoulders carefully.</li>
</ul>`,
        },
        { h2: 'For a clean signature', html: signatureTips.en },
      ],
      faq: faq.en,
    },
  },
  {
    slug: 'buet-admission-photo-signature',
    presets: ['buetPhoto', 'buetSignature', 'compress', 'custom'],
    bn: {
      title: 'বুয়েট ভর্তি ২০২৬-২৭ আবেদনের ছবি 350×450 (100 KB) ও স্বাক্ষর 300×80 (20 KB) | SizeRight',
      description:
        'বুয়েটের স্নাতক ভর্তি পরীক্ষার অনলাইন আবেদনের জন্য সাদা ব্যাকগ্রাউন্ডের 350×450 পিক্সেল ও 100 KB পর্যন্ত ছবি এবং 300×80 পিক্সেল ও 20 KB পর্যন্ত স্বাক্ষর বিনামূল্যে তৈরি করুন।',
      h1: 'বুয়েট ভর্তি আবেদনের ছবি ও স্বাক্ষর',
      lead: 'বুয়েটের ভর্তি আবেদনে 350 × 450 পিক্সেল ও সর্বোচ্চ 100 KB-এর রঙিন ছবি এবং 300 × 80 পিক্সেল ও সর্বোচ্চ 20 KB-এর স্বাক্ষর লাগে, দুটিই সাদা ব্যাকগ্রাউন্ডে ও JPG ফরম্যাটে।',
      sections: [
        {
          h2: 'বুয়েটের নিয়ম',
          html: `<table class="size-table">
<thead><tr><th>ফাইল</th><th>মাপ</th><th>সর্বোচ্চ আকার</th></tr></thead>
<tbody>
<tr><td>রঙিন ছবি</td><td>350 × 450 px</td><td>100 KB</td></tr>
<tr><td>স্বাক্ষর</td><td>300 × 80 px</td><td>20 KB</td></tr>
</tbody></table>
<ul>
<li>ছবি ও স্বাক্ষর দুটিই JPG/JPEG ফরম্যাটে হবে এবং ব্যাকগ্রাউন্ড সাদা হতে হবে। ছবির পেছন সাদা না হলে ওপরে “সাদা ব্যাকগ্রাউন্ড” চালু করুন; স্বাক্ষরের জন্য “কাগজ সাদা করুন” চালু রাখুন।</li>
<li>ছবির ওপর কোনো লেখা বা সত্যায়ন করা যাবে না। অস্পষ্ট বা বিকৃত ছবি ও স্বাক্ষর গ্রহণযোগ্য নয়; ভর্তি পরীক্ষার হলে এগুলো মিলিয়ে দেখা হয়।</li>
<li>স্বাক্ষরের সীমা মাত্র 20 KB। এই টুল সীমার মধ্যে সবচেয়ে ভালো মান খুঁজে নেয়।</li>
</ul>
<p class="note">এই মাপ বুয়েটের ওয়েবসাইটে দেওয়া ২০২৬-২৭ শিক্ষাবর্ষের <a href="https://ugadmission.buet.ac.bd" rel="noopener">ভর্তি-নির্দেশিকা</a> থেকে নেওয়া (আবেদন ১ ডিসেম্বর ২০২৬ থেকে ৭ জানুয়ারি ২০২৭)। আগের বছর ছবির মাপ ছিল 300 × 350 পিক্সেল, 75 KB। আবেদনের আগে www.buet.ac.bd-এ বর্তমান নির্দেশিকা মিলিয়ে নিন। মাপ আলাদা হলে ওপরে “নিজের মাপ” ব্যবহার করুন।</p>`,
        },
        { h2: 'ভালো ছবির জন্য', html: photoTips.bn },
        { h2: 'পরিষ্কার স্বাক্ষরের জন্য', html: signatureTips.bn },
      ],
      faq: faq.bn,
    },
    en: {
      title: 'BUET Admission 2026-27 Photo 350×450 (100 KB) and Signature 300×80 (20 KB) | SizeRight',
      description:
        'Make the 350×450 px photo (up to 100 KB) and 300×80 px signature (up to 20 KB), both on a white background, for the BUET undergraduate admission application. Free.',
      h1: 'Photo and signature for BUET admission applications',
      lead: 'BUET admission applications need a colour photo of 350 × 450 pixels, up to 100 KB, and a signature of 300 × 80 pixels, up to 20 KB, both JPG on a white background.',
      sections: [
        {
          h2: 'BUET’s rules',
          html: `<table class="size-table">
<thead><tr><th>File</th><th>Size</th><th>Max file size</th></tr></thead>
<tbody>
<tr><td>Colour photo</td><td>350 × 450 px</td><td>100 KB</td></tr>
<tr><td>Signature</td><td>300 × 80 px</td><td>20 KB</td></tr>
</tbody></table>
<ul>
<li>Both must be JPG/JPEG with a white background. If your photo’s background isn’t white, turn on “White background” above; for the signature, keep “Clean paper” on.</li>
<li>Nothing may be written or attested on the photo. Blurred or distorted photos and signatures are not accepted; they are checked against you in the exam hall.</li>
<li>The signature limit is only 20 KB. The tool finds the best quality that fits.</li>
</ul>
<p class="note">These sizes come from the official 2026–27 <a href="https://ugadmission.buet.ac.bd" rel="noopener">admission guidelines</a> on BUET’s website (applications 1 December 2026 to 7 January 2027). Last year’s photo size was 300 × 350 pixels, 75 KB. Check the current guidelines on www.buet.ac.bd before applying. If the size is different, use “Custom size” above.</p>`,
        },
        { h2: 'For a good photo', html: photoTips.en },
        { h2: 'For a clean signature', html: signatureTips.en },
      ],
      faq: faq.en,
    },
  },
  {
    slug: 'ru-admission-photo',
    presets: ['ruPhoto', 'compress', 'custom'],
    bn: {
      title: 'রাজশাহী বিশ্ববিদ্যালয় ভর্তি আবেদনের ছবি 300×400, সাদা ব্যাকগ্রাউন্ড, 100 KB | SizeRight',
      description:
        'রাজশাহী বিশ্ববিদ্যালয়ের (রাবি) স্নাতক প্রথম বর্ষ ভর্তির আবেদনের জন্য সাদা ব্যাকগ্রাউন্ডের 300×400 পিক্সেল, 100 KB-এর মধ্যে রঙিন JPG ছবি বিনামূল্যে তৈরি করুন।',
      h1: 'রাজশাহী বিশ্ববিদ্যালয় ভর্তি আবেদনের ছবি',
      lead: 'রাবির ভর্তি আবেদনে 300 × 400 পিক্সেলের লম্বাটে, স্পষ্ট রঙিন JPG ছবি লাগে, আকার 100 KB-এর বেশি নয়, পেছনে সাদা ব্যাকগ্রাউন্ড। “সাদা ব্যাকগ্রাউন্ড” চালু করে এখানেই তৈরি করুন।',
      sections: [
        {
          h2: 'ছবির নিয়ম',
          html: `<table class="size-table">
<thead><tr><th>ফাইল</th><th>মাপ</th><th>সর্বোচ্চ আকার</th></tr></thead>
<tbody><tr><td>রঙিন ছবি (JPG)</td><td>300 × 400 px</td><td>100 KB</td></tr></tbody></table>
<ul>
<li>সদ্য তোলা, স্পষ্ট (স্টুডিও মানের) রঙিন ছবি। পেছনে সাদা ব্যাকগ্রাউন্ড থাকবে; গাছপালা বা প্রাকৃতিক দৃশ্য চলবে না। দরকার হলে ওপরে “সাদা ব্যাকগ্রাউন্ড” চালু করুন।</li>
<li>স্কুল বা কলেজের ড্রেস পরা ছবি চলবে না, সফটওয়্যার দিয়ে ইফেক্ট দেওয়া ছবিও না।</li>
<li>আবেদনে দেওয়া ছবিই ভর্তিতে ব্যবহার হয়। ফি জমার পর আবেদনের সময়ের মধ্যে “Student Panel”-এর “Update Photo” দিয়ে ছবি বদলানো যায়।</li>
<li>আবেদনে স্বাক্ষর আপলোডের কথা বলা হয়নি।</li>
</ul>
<p class="note">এই নিয়ম ২০২৫-২৬ শিক্ষাবর্ষের রাবি ভর্তি নিয়ে প্রথম আলোর প্রতিবেদন থেকে নেওয়া; ২০২১ ও ২০২২ সালের প্রতিবেদনেও একই মাপ (300 × 400, 100 KB)। ২০২৬-২৭ শিক্ষাবর্ষের আবেদনের আগে admission.ru.ac.bd-এর ছবি নির্দেশিকা মিলিয়ে নিন। মাপ বদলালে ওপরে “নিজের মাপ” ব্যবহার করুন।</p>`,
        },
        { h2: 'ভালো ছবির জন্য', html: photoTips.bn },
      ],
      faq: faq.bn,
    },
    en: {
      title: 'Rajshahi University Admission Photo 300×400, White Background, 100 KB | SizeRight',
      description:
        'Make the 300×400 px colour JPG photo with a white background, up to 100 KB, for a Rajshahi University (RU) first-year admission application. Free, nothing is uploaded.',
      h1: 'Photo for Rajshahi University admission applications',
      lead: 'RU admission applications need a portrait, sharp colour JPG photo of 300 × 400 pixels, no larger than 100 KB, on a white background. Turn on “White background” and make it here.',
      sections: [
        {
          h2: 'Photo rules',
          html: `<table class="size-table">
<thead><tr><th>File</th><th>Size</th><th>Max file size</th></tr></thead>
<tbody><tr><td>Colour photo (JPG)</td><td>300 × 400 px</td><td>100 KB</td></tr></tbody></table>
<ul>
<li>A recent, sharp (studio quality) colour photo with a white background; no trees or scenery behind. Turn on “White background” above if needed.</li>
<li>No school or college uniform, and no software effects.</li>
<li>The photo you submit is the one used for admission. After paying the fee you can change it during the application period with “Update Photo” in the “Student Panel”.</li>
<li>No signature upload is mentioned.</li>
</ul>
<p class="note">These rules come from Prothom Alo’s report on the 2025–26 RU admission; reports from 2021 and 2022 give the same size (300 × 400, 100 KB). Before applying for 2026–27, check the photo instructions on admission.ru.ac.bd. If the size has changed, use “Custom size” above.</p>`,
        },
        { h2: 'For a good photo', html: photoTips.en },
      ],
      faq: faq.en,
    },
  },









  {
    slug: 'nu-admission-photo',
    presets: ['nuPhoto', 'compress', 'custom'],
    bn: {
      title: 'জাতীয় বিশ্ববিদ্যালয় অনার্স ভর্তি আবেদনের ছবি 120×150 পিক্সেল, 50 KB | SizeRight',
      description:
        'জাতীয় বিশ্ববিদ্যালয়ের অনার্স প্রথম বর্ষ ভর্তির অনলাইন আবেদনের জন্য 120×150 পিক্সেল, সর্বোচ্চ 50 KB-এর JPG ছবি বিনামূল্যে তৈরি করুন। ছবি আপলোড হয় না।',
      h1: 'জাতীয় বিশ্ববিদ্যালয় ভর্তি আবেদনের ছবি',
      lead: 'জাতীয় বিশ্ববিদ্যালয়ের অনলাইন ভর্তি আবেদনে খুব ছোট ছবি লাগে: 120 × 150 পিক্সেল, JPG, সর্বোচ্চ 50 KB। সাধারণ 300 × 300 মাপের ছবি এখানে চলবে না।',
      sections: [
        {
          h2: 'ছবির নিয়ম',
          html: `<table class="size-table">
<thead><tr><th>ফাইল</th><th>মাপ</th><th>সর্বোচ্চ আকার</th></tr></thead>
<tbody><tr><td>রঙিন ছবি (JPG)</td><td>120 × 150 px</td><td>50 KB</td></tr></tbody></table>
<ul>
<li>২০২৫-২০২৬ শিক্ষাবর্ষের অনার্স ভর্তি বিজ্ঞপ্তি ও নির্দেশিকায় বলা আছে: আবেদনকারীর সম্প্রতি তোলা পাসপোর্ট আকারের রঙিন ছবি স্ক্যান করে আপলোড করতে হবে; ছবির মাপ 120×150 pixels, Image Type: jpg, maximum file size: 50Kb।</li>
<li>আবেদনকারীর নিজের ছবি ছাড়া অন্য কারও ছবি আপলোড করলে ভর্তি ও রেজিস্ট্রেশন বাতিল হবে।</li>
<li>আবেদনে স্বাক্ষর আপলোডের কথা বলা হয়নি। আবেদন করা হয় app11.nu.edu.bd থেকে।</li>
</ul>
<p class="note">জাতীয় বিশ্ববিদ্যালয়ের অনলাইন আবেদনের ব্যবহার নির্দেশিকাতেও একই মাপ (১২০ × ১৫০ Pixel, .jpg, 50 KB) দেওয়া আছে। প্রফেশনাল বা ডিগ্রি (পাস) কোর্সে আবেদনের আগে সেই কোর্সের বিজ্ঞপ্তি মিলিয়ে নিন। মাপ বদলালে ওপরে “নিজের মাপ” ব্যবহার করুন।</p>`,
        },
        { h2: 'ভালো ছবির জন্য', html: photoTips.bn },
      ],
      faq: faq.bn,
    },
    en: {
      title: 'National University Honours Admission Photo 120×150 px, 50 KB | SizeRight',
      description:
        'Make the 120×150 px JPG photo, up to 50 KB, for the National University (NU) honours first-year online admission application in Bangladesh. Free, nothing is uploaded.',
      h1: 'Photo for National University admission applications',
      lead: 'National University online admission applications need a very small photo: 120 × 150 pixels, JPG, up to 50 KB. The usual 300 × 300 photo won’t work here.',
      sections: [
        {
          h2: 'Photo rules',
          html: `<table class="size-table">
<thead><tr><th>File</th><th>Size</th><th>Max file size</th></tr></thead>
<tbody><tr><td>Colour photo (JPG)</td><td>120 × 150 px</td><td>50 KB</td></tr></tbody></table>
<ul>
<li>The 2025–2026 honours admission circular and guideline say to scan and upload a recent passport-size colour photo of the applicant, at 120×150 pixels, image type jpg, maximum file size 50 KB.</li>
<li>Uploading anyone else’s photo cancels the applicant’s admission and registration.</li>
<li>No signature upload is mentioned. Applications go through app11.nu.edu.bd.</li>
</ul>
<p class="note">NU’s online application user manual gives the same size (120 × 150 pixels, .jpg, 50 KB). Before applying to a Professional or Degree (Pass) course, check that course’s circular. If the size has changed, use “Custom size” above.</p>`,
        },
        { h2: 'For a good photo', html: photoTips.en },
      ],
      faq: faq.en,
    },
  },
  {
    slug: 'compress-image-kb',
    presets: ['compress', 'custom'],
    bn: {
      title: 'Photo Resizer in KB: ছবির সাইজ KB-তে কমানো, 20 থেকে 200 KB | SizeRight',
      description:
        'ছবির সাইজ কমানো সহজে: ছবিকে 20 KB, 50 KB, 100 KB, 200 KB বা যেকোনো সীমার নিচে আনুন, যতটা সম্ভব পরিষ্কার রেখে। বিনামূল্যে, ছবি কোথাও আপলোড হয় না।',
      h1: 'ছবির সাইজ KB-তে কমান',
      lead: 'সর্বোচ্চ KB লিখুন বা একটি বাটন বেছে নিন। ছবির মাপ যতটা সম্ভব একই রেখে ফাইল সীমার নিচে আনা হয়।',
      sections: [
        {
          h2: 'কীভাবে কাজ করে',
          html: `<ul>
<li>সীমার নিচে থাকে এমন সবচেয়ে ভালো মান খুঁজে নেওয়া হয়, তাই ছবি দরকারের বেশি খারাপ হয় না।</li>
<li>উন্নত JPG এনকোডার (MozJPEG) ব্যবহার করা হয়, যা সাধারণ ব্রাউজারের চেয়ে প্রায় এক-চতুর্থাংশ কম জায়গায় একই ছবি রাখে। তাই একই KB-তে ছবি বেশি পরিষ্কার থাকে।</li>
<li>সীমা খুব কম হলে মান অনেক কমিয়ে ঝাপসা করার বদলে ছবিটি একটু ছোট করা হয়।</li>
<li>ফর্মে নির্দিষ্ট পিক্সেল মাপ চাইলে “নিজের মাপ” ব্যবহার করুন।</li>
</ul>`,
        },
        { h2: 'তৈরি মাপ', html: sizeCards.bn },
      ],
      faq: faq.bn,
    },
    en: {
      title: 'Photo Resizer in KB: Reduce Image Size to 20, 50, 100 KB | SizeRight',
      description:
        'Reduce a photo’s file size to 20 KB, 50 KB, 100 KB, 200 KB or any limit while keeping it as sharp as possible. A free image size reducer; nothing is uploaded.',
      h1: 'Reduce photo size in KB',
      lead: 'Type the maximum KB or pick a button. The file is brought under the limit while keeping the photo’s pixel size where it can.',
      sections: [
        {
          h2: 'How it works',
          html: `<ul>
<li>It finds the best quality that stays under the limit, so the photo is never worse than it needs to be.</li>
<li>It uses an advanced JPG encoder (MozJPEG) that stores the same picture in about a quarter less space than a browser’s own, so the photo stays sharper at the same KB.</li>
<li>If the limit is very low, the photo is made a little smaller instead of turning blocky.</li>
<li>If a form asks for exact pixels, use “Custom size”.</li>
</ul>`,
        },
        { h2: 'Ready-made sizes', html: sizeCards.en },
      ],
      faq: faq.en,
    },
  },
  kbPage(20, [
    { slug: 'signature-300x80', bn: 'স্বাক্ষর রিসাইজ 300 × 80 পিক্সেল (20 KB ট্যাব)', en: 'Signature resizer, 300 × 80 pixels (20 KB tab)' },
    { slug: 'buet-admission-photo-signature', bn: 'বুয়েট ভর্তি আবেদনের স্বাক্ষর (300 × 80 পিক্সেল, সর্বোচ্চ 20 KB)', en: 'BUET admission signature (300 × 80 pixels, max 20 KB)' },
  ]),
  kbPage(50, [
    { slug: 'nu-admission-photo', bn: 'জাতীয় বিশ্ববিদ্যালয় অনার্স ভর্তির ছবি (120 × 150 পিক্সেল, সর্বোচ্চ 50 KB)', en: 'National University honours admission photo (120 × 150 pixels, max 50 KB)' },
  ]),
  kbPage(100, [
    { slug: 'teletalk-photo-signature', bn: 'টেলিটকের চাকরির আবেদনের ছবি (300 × 300 পিক্সেল)', en: 'Teletalk job application photo (300 × 300 pixels)' },
    { slug: 'bcs-photo-signature', bn: 'বিসিএস আবেদনের ছবি (300 × 300 পিক্সেল)', en: 'BCS application photo (300 × 300 pixels)' },
    { slug: 'primary-teacher-photo-signature', bn: 'প্রাথমিক সহকারী শিক্ষক নিয়োগের ছবি', en: 'Primary assistant teacher application photo' },
    { slug: 'ntrca-photo-signature', bn: 'এনটিআরসিএ শিক্ষক নিয়োগের ছবি', en: 'NTRCA teacher recruitment photo' },
    { slug: 'police-photo-signature', bn: 'বাংলাদেশ পুলিশ নিয়োগের ছবি', en: 'Bangladesh Police recruitment photo' },
    { slug: 'army-officer-cadet-photo', bn: 'সেনাবাহিনী অফিসার ক্যাডেট আবেদনের ছবি', en: 'Army officer cadet application photo' },
    { slug: 'gst-admission-photo', bn: 'গুচ্ছ বিশ্ববিদ্যালয় ভর্তির ছবি (300 × 300, সাদা ব্যাকগ্রাউন্ড)', en: 'GST university admission photo (300 × 300, white background)' },
    { slug: 'ru-admission-photo', bn: 'রাজশাহী বিশ্ববিদ্যালয় ভর্তির ছবি (300 × 400, সাদা ব্যাকগ্রাউন্ড)', en: 'Rajshahi University admission photo (300 × 400, white background)' },
  ]),
  kbPage(200, [
    { slug: 'du-admission-photo', bn: 'ঢাকা বিশ্ববিদ্যালয় ভর্তির ছবি (30 থেকে 200 KB)', en: 'Dhaka University admission photo (30 to 200 KB)' },
    { slug: 'cu-admission-photo-signature', bn: 'চট্টগ্রাম বিশ্ববিদ্যালয় ভর্তির ছবি (500 × 500, সর্বোচ্চ 200 KB)', en: 'Chittagong University admission photo (500 × 500, max 200 KB)' },
  ]),
  {
    slug: 'about',
    presets: [],
    bn: {
      title: 'আমাদের সম্পর্কে | SizeRight',
      description: 'SizeRight অনলাইন আবেদনের ছবি ও স্বাক্ষর সঠিক মাপে আনার একটি বিনামূল্যের টুল।',
      h1: 'SizeRight সম্পর্কে',
      lead: 'অনলাইন আবেদনের ছবি ও স্বাক্ষর সঠিক পিক্সেল ও KB সীমায় আনার একটি সহজ, বিনামূল্যের টুল।',
      sections: [
        {
          h2: 'কেন এই টুল',
          html: `<p>অনলাইন ফর্মে ছবি ও স্বাক্ষর নির্দিষ্ট মাপে না হলে আপলোড হয় না। SizeRight সেই কাজটি কয়েক সেকেন্ডে করে দেয়, ছবি কোথাও আপলোড না করেই।</p>
<p>SizeRight একটি স্বাধীন টুল। কোনো সরকারি প্রতিষ্ঠান বা আবেদন পোর্টালের সঙ্গে এর সম্পর্ক নেই। আবেদনের আগে সব সময় আপনার বিজ্ঞপ্তির নির্দেশনা মিলিয়ে নিন।</p>`,
        },
        { h2: 'যোগাযোগ', html: '{contact}' },
      ],
    },
    en: {
      title: 'About | SizeRight',
      description: 'SizeRight is a free tool that brings photos and signatures to the exact size online forms ask for.',
      h1: 'About SizeRight',
      lead: 'A simple, free tool that brings photos and signatures to the exact pixels and KB limit an online form asks for.',
      sections: [
        {
          h2: 'Why this tool',
          html: `<p>Online forms reject a photo or signature that is not the exact size. SizeRight does that job in seconds, without uploading your photo anywhere.</p>
<p>SizeRight is an independent tool. It is not connected to any government body or application portal. Always check the instructions in your own notice before applying.</p>`,
        },
        { h2: 'Contact', html: '{contact}' },
      ],
    },
  },
  {
    slug: 'privacy',
    presets: [],
    bn: {
      title: 'গোপনীয়তা নীতি | SizeRight',
      description: 'SizeRight আপনার ছবি কোথাও আপলোড করে না। সব কাজ আপনার ব্রাউজারেই হয়।',
      h1: 'গোপনীয়তা নীতি',
      lead: 'সংক্ষেপে: আপনার ছবি আপনার ডিভাইসেই থাকে।',
      sections: [
        {
          h2: 'আপনার ছবি',
          html: `<p>আপনি যে ছবি বাছাই করেন তা শুধু আপনার ব্রাউজারের ভেতরে খোলা হয়। ছবি কাটা, ছোট করা ও ফাইল তৈরি সবই আপনার ফোন বা কম্পিউটারে হয়। ছবি বা তৈরি হওয়া ফাইল আমাদের কাছে বা অন্য কোনো সার্ভারে পাঠানো হয় না।</p>
<p>ফাইল ছোট রাখতে আপনার ব্রাউজার jsDelivr থেকে ছবির এনকোডার নামিয়ে নেয়: JPG-এর জন্য MozJPEG (প্রায় 60 KB), আর আপনি বেছে নিলে WEBP ও PNG-এর এনকোডার। এতে শুধু সফটওয়্যার নামানো হয়; আপনার ছবি পাঠানো হয় না।</p>`,
        },
        {
          h2: 'সাদা ব্যাকগ্রাউন্ড',
          html: `<p>“সাদা ব্যাকগ্রাউন্ড” চালু করলে আপনার ব্রাউজার jsDelivr ও Hugging Face-এর সার্ভার থেকে প্রয়োজনীয় সফটওয়্যার ও মডেল ফাইল নামিয়ে নেয়। যেকোনো ডাউনলোডের মতো ওই সার্ভারগুলো আপনার আইপি ঠিকানা দেখতে পায়। ছবির কাজটি তখনও আপনার ডিভাইসেই হয়; ছবি কোথাও পাঠানো হয় না।</p>`,
        },
        {
          h2: 'কুকি ও ট্র্যাকিং',
          html: `<p>এই সাইট এখন কোনো বিজ্ঞাপন, অ্যানালিটিক্স বা ট্র্যাকিং কুকি ব্যবহার করে না। ভবিষ্যতে এগুলো যোগ হলে এই পাতা হালনাগাদ করা হবে।</p>
<p>পাতার নিচের “মোট ভিজিট” সংখ্যাটির জন্য শুধু একটি মোট সংখ্যা রাখা হয়। আপনার আইপি ঠিকানা বা অন্য কোনো তথ্য রাখা হয় না। একই ব্রাউজার সেশনে বারবার গুনতি না করতে আপনার ব্রাউজারে একটি ছোট চিহ্ন রাখা হয়, যা ব্রাউজার বন্ধ করলে মুছে যায়।</p>`,
        },
        {
          h2: 'হোস্টিং',
          html: `<p>যে প্রতিষ্ঠান সাইটটি হোস্ট করে, তারা যেকোনো ওয়েবসাইটের মতোই আপনার আইপি ঠিকানা ও ব্রাউজারের ধরনের মতো সাধারণ সার্ভার লগ রাখতে পারে।</p>`,
        },
      ],
    },
    en: {
      title: 'Privacy policy | SizeRight',
      description: 'SizeRight never uploads your photo. Everything happens in your browser.',
      h1: 'Privacy policy',
      lead: 'In short: your photo stays on your device.',
      sections: [
        {
          h2: 'Your photos',
          html: `<p>The photo you choose is opened only inside your browser. Cropping, resizing and making the file all happen on your phone or computer. Neither the photo nor the finished file is sent to us or to any other server.</p>
<p>To keep files small, your browser downloads image encoders from jsDelivr: MozJPEG for JPG (about 60 KB), and the WEBP and PNG encoders when you choose those formats. This only fetches software; your photo is not sent.</p>`,
        },
        {
          h2: 'White background',
          html: `<p>When you turn on “White background”, your browser downloads the software and model files it needs from servers run by jsDelivr and Hugging Face. As with any download, those servers see your IP address. The work on the photo still happens on your device; the photo is not sent anywhere.</p>`,
        },
        {
          h2: 'Cookies and tracking',
          html: `<p>This site currently uses no advertising, analytics or tracking cookies. If that changes, this page will be updated.</p>
<p>The “Total visits” number at the bottom of each page stores only a running total. Your IP address and other details are not kept. To avoid counting the same visit twice, your browser keeps a small marker for the current session, which is cleared when you close the browser.</p>`,
        },
        {
          h2: 'Hosting',
          html: `<p>The company that hosts the site may keep ordinary server logs, such as your IP address and browser type, as with any website.</p>`,
        },
      ],
    },
  },
];
