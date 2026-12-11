const SPREADSHEET_ID = '1n0ypMrbUnoFBJ_d7ywcinwtvlACEwn7AffLAHHmp2AQ';
const CONFIG_SHEET_NAME = 'Config';
const RESPONSES_SHEET_NAME = 'Responses';
const TRANSACTIONS_SHEET_NAME = 'Transactions';
const ADMIN_PIN_PROPERTY = 'ADMIN_PIN';
const RESPONSE_HEADERS = ['Timestamp', 'Name', 'Status', 'Guests', 'Wish', 'Visitor ID'];
const TRANSACTION_HEADERS = ['Timestamp', 'Reference', 'Name', 'Wish', 'Amount', 'Status', 'Updated At', 'Visitor ID'];
const RESPONSE_STATUS_LABELS = {
  visited: 'Đã mở link',
  attending: 'Tham gia',
  declined: 'Không tham gia'
};
const CONFIG_THEME_IDS = [
  'editorial-cream',
  'neon-cyberpunk',
  'pastel-candy',
  'royal-gold',
  'scrapbook-polaroid',
  'retro-y2k',
  'botanical-garden',
  'minimalist-mono',
  'midnight-velvet',
  'citrus-sorbet',
  'ocean-blue',
  'starlight-lilac',
  'midnight-gala',
  'glass-aurora',
  'royal-velvet',
  'sunset-peach',
  'ocean-mist'
];
const CONFIG_LAYOUT_IDS = [
  'classic',
  'bento-grid',
  'split-screen',
  'scrapbook-polaroid',
  'timeline-stepper',
  'spotlight-deck',
  'editorial-column',
  'poster-stack',
  'asymmetric-collage',
  'compact-agenda',
  'photo-led',
  'ribbon-scroll',
  'split-showcase',
  'story-timeline',
  'spotlight-center'
];
const CONFIG_LABEL_STYLES = ['m1','m2','m3','m4','m5','m6'];
const CONFIG_DEFAULTS = {
  hostName: 'Tên chủ tiệc',
  hostAge: '',
  invitation: 'Trân trọng mời bạn đến chung vui cùng mình!',
  eventDateTime: '',
  eventTimeZone: 'Asia/Ho_Chi_Minh',
  theme: 'editorial-cream',
  layout: 'classic',
  labelText: 'MỘT BUỔI TỐI NHỎ XINH',
  labelStyle: 'm1',
  venue: '',
  mapUrl: '',
  dressCode: '',
  musicUrl: '',
  imageUrl: '',
  hero_image: '',
  heroEffect: 'fade',
  gallery_images: '',
  cake_style: 'classic-tier',
  cake_tiers: '3',
  qrEnabled: 'false',
  qrDynamic: 'true',
  qrTitle: 'Quét mã QR',
  qrNote: '',
  qrContent: '',
  qrImageUrl: ''
};
const CONFIG_KEY_ALIASES = {
  location: 'venue',
  map_url: 'mapUrl',
  qr_enabled: 'qrEnabled',
  qr_show: 'qrEnabled',
  qr_show_enabled: 'qrEnabled',
  qr_image: 'qrImageUrl',
  qr_image_url: 'qrImageUrl',
  qrSource: 'qrImageUrl',
  qr_source: 'qrImageUrl',
  qr_content: 'qrContent',
  qr_dynamic: 'qrDynamic'
};

function setupSheets() {
  ensureSheets_();
  return jsonOutput_({ ok: true, message: 'Đã sẵn sàng các tab Config và Responses.' });
}

function doGet(e) {
  try {
    const action = e && e.parameter ? e.parameter.action : '';
    if (action === 'transaction_status' || action === 'lookup_gift') {
      ensureSheets_();
      return getTransactionStatus_(e.parameter.reference);
    }
    if (action && action !== 'config') {
      return jsonOutput_({ ok: false, error: 'Hành động GET không được hỗ trợ.' });
    }

    ensureSheets_();
    return jsonOutput_({
      ok: true,
      config: readConfig_(),
      publicWishes: readPublicWishes_()
    });
  } catch (error) {
    return jsonOutput_({ ok: false, error: error.message || 'Không thể đọc cấu hình.' });
  }
}

function doPost(e) {
  let payload;
  try {
    const body = e && e.postData ? e.postData.contents : '';
    payload = JSON.parse(body);
  } catch (error) {
    return jsonOutput_({ ok: false, error: 'Dữ liệu gửi lên không phải JSON hợp lệ.' });
  }

  try {
    if (payload.action === 'reset_data') {
      requireAdminPin_(payload.adminPin);
      return resetData_();
    }
    if (payload.action === 'upload_image') {
      requireAdminPin_(payload.adminPin);
      return uploadImage_(payload);
    }
    if (payload.action === 'upload_media') {
      requireAdminPin_(payload.adminPin);
      return uploadMedia_(payload);
    }
    if (
      payload.action === 'get_admin_data' ||
      payload.action === 'admin_data' ||
      payload.action === 'update_config'
    ) {
      requireAdminPin_(payload.adminPin);
    }

    ensureSheets_();
    switch (payload.action) {
      case 'visit':
        return saveVisit_(payload);
      case 'rsvp':
        return saveRsvp_(payload);
      case 'create_transaction':
        return createTransaction_(payload);
      case 'update_transaction':
      case 'webhook_transaction':
        requireTransactionWebhookSecret_(payload);
        return updateTransaction_(payload);
      case 'update_config':
        requireAdminPin_(payload.adminPin);
        return updateConfig_(payload.config);
      case 'get_admin_data':
      case 'admin_data':
        requireAdminPin_(payload.adminPin);
        return jsonOutput_({
          ok: true,
          config: readConfig_(),
          responses: readResponses_(),
          stats: readResponseStats_()
        });
      default:
        return jsonOutput_({ ok: false, error: 'Hành động không được hỗ trợ.' });
    }
  } catch (error) {
    return jsonOutput_({ ok: false, error: error.message || 'Không thể xử lý yêu cầu.' });
  }
}

function ensureSheets_() {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  let configSheet = spreadsheet.getSheetByName(CONFIG_SHEET_NAME);
  if (!configSheet) {
    configSheet = spreadsheet.insertSheet(CONFIG_SHEET_NAME);
  }
  if (configSheet.getLastRow() === 0) {
    configSheet.getRange(1, 1, 1, 2).setValues([['Key', 'Value']]);
  } else {
    const configHeaders = configSheet.getRange(1, 1, 1, 2).getValues()[0];
    if (configHeaders[0] !== 'Key' || configHeaders[1] !== 'Value') {
      throw new Error('Tab Config cần có hai cột tiêu đề Key và Value.');
    }
  }

  const configValues = configSheet.getDataRange().getValues();
  const existingKeys = {};
  for (let row = 1; row < configValues.length; row += 1) {
    existingKeys[String(configValues[row][0])] = true;
  }
  Object.keys(CONFIG_DEFAULTS).forEach(function (key) {
    if (!existingKeys[key]) {
      configSheet.appendRow([key, CONFIG_DEFAULTS[key]]);
    }
  });

  let responsesSheet = spreadsheet.getSheetByName(RESPONSES_SHEET_NAME);
  if (!responsesSheet) {
    responsesSheet = spreadsheet.insertSheet(RESPONSES_SHEET_NAME);
  }
  if (responsesSheet.getLastRow() === 0) {
    responsesSheet.getRange(1, 1, 1, RESPONSE_HEADERS.length).setValues([RESPONSE_HEADERS]);
  } else {
    const responseHeaders = responsesSheet.getRange(1, 1, 1, RESPONSE_HEADERS.length).getValues()[0];
    const legacyHeaders = RESPONSE_HEADERS.slice(0, -1);
    const hasLegacyHeaders = legacyHeaders.every(function (header, index) {
      return responseHeaders[index] === header;
    });
    if (hasLegacyHeaders && !responseHeaders[RESPONSE_HEADERS.length - 1]) {
      responsesSheet.getRange(1, RESPONSE_HEADERS.length).setValue(RESPONSE_HEADERS[RESPONSE_HEADERS.length - 1]);
    } else if (RESPONSE_HEADERS.some(function (header, index) { return responseHeaders[index] !== header; })) {
      throw new Error('Tab Responses cần có các cột: ' + RESPONSE_HEADERS.join(', ') + '.');
    }
  }

  let transactionsSheet = spreadsheet.getSheetByName(TRANSACTIONS_SHEET_NAME);
  if (!transactionsSheet) {
    transactionsSheet = spreadsheet.insertSheet(TRANSACTIONS_SHEET_NAME);
  }
  if (transactionsSheet.getLastRow() === 0) {
    transactionsSheet.getRange(1, 1, 1, TRANSACTION_HEADERS.length).setValues([TRANSACTION_HEADERS]);
  } else {
    const transactionHeaders = transactionsSheet.getRange(1, 1, 1, TRANSACTION_HEADERS.length).getValues()[0];
    if (TRANSACTION_HEADERS.some(function (header, index) { return transactionHeaders[index] !== header; })) {
      throw new Error('Tab Transactions cần có các cột: ' + TRANSACTION_HEADERS.join(', ') + '.');
    }
  }
}

function readConfig_() {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(CONFIG_SHEET_NAME);
  const values = sheet.getDataRange().getValues();
  const config = {};
  const legacyValues = {};
  for (let row = 1; row < values.length; row += 1) {
    const key = String(values[row][0]);
    const value = String(values[row][1] == null ? '' : values[row][1]);
    if (Object.prototype.hasOwnProperty.call(CONFIG_DEFAULTS, key)) {
      config[key] = value;
    } else if (Object.prototype.hasOwnProperty.call(CONFIG_KEY_ALIASES, key)) {
      legacyValues[CONFIG_KEY_ALIASES[key]] = value;
    }
  }
  Object.keys(legacyValues).forEach(function (key) {
    if (!config[key] && legacyValues[key]) config[key] = legacyValues[key];
  });
  return config;
}

function saveRsvp_(payload) {
  const name = String(payload.name || payload.senderName || '').trim();
  const status = String(payload.status || '');
  const guests = Number(payload.guests);
  const wish = String(payload.wish || payload.senderWish || '').trim();
  const reason = String(payload.reason || '').trim();
  const companion = String(payload.companion || '').trim();
  const reference = String(payload.reference || payload.senderRef || '').replace(/[^A-Za-z0-9-]/g, '').slice(0, 32);
  const visitorId = normalizeVisitorId_(payload.visitorId, false);

  if (!name || name.length > 100) {
    throw new Error('Vui lòng nhập tên tối đa 100 ký tự.');
  }
  if (status !== 'attending' && status !== 'declined') {
    throw new Error('Trạng thái tham dự không hợp lệ.');
  }
  if (!Number.isInteger(guests) || guests < 0 || guests > 2) {
    throw new Error('Số khách đi cùng phải từ 0 đến 2.');
  }
  if (wish.length > 1000) {
    throw new Error('Lời chúc không được vượt quá 1000 ký tự.');
  }
  if (reason.length > 300) {
    throw new Error('Lý do không được vượt quá 300 ký tự.');
  }
  if (companion.length > 300) {
    throw new Error('Thông tin người đi cùng không được vượt quá 300 ký tự.');
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(RESPONSES_SHEET_NAME);
    const referenceLine = /^TN-[A-Z0-9]{6,20}$/.test(reference) ? 'Mã tham chiếu: ' + reference : '';
    const companionLine = guests > 0 && companion ? 'Đi cùng: ' + companion : '';
    const storedWish = [
      reason ? 'Lý do: ' + reason : '',
      wish ? 'Lời chúc: ' + wish : '',
      referenceLine,
      companionLine
    ].filter(Boolean).join('\n');
    const rowValues = [new Date(), name, RESPONSE_STATUS_LABELS[status], guests, storedWish, visitorId];
    const existingRow = findVisitorRow_(sheet, visitorId);
    if (existingRow) {
      sheet.getRange(existingRow, 1, 1, RESPONSE_HEADERS.length).setValues([rowValues]);
    } else {
      sheet.appendRow(rowValues);
    }
  } finally {
    lock.releaseLock();
  }
  return jsonOutput_({ ok: true, message: 'Đã ghi nhận phản hồi của bạn.' });
}

function saveVisit_(payload) {
  const name = String(payload.name || '').trim();
  const visitorId = normalizeVisitorId_(payload.visitorId, true);
  if (name.length > 100) {
    throw new Error('Tên không được vượt quá 100 ký tự.');
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(RESPONSES_SHEET_NAME);
    if (!findVisitorRow_(sheet, visitorId)) {
      sheet.appendRow([
        new Date(),
        name,
        RESPONSE_STATUS_LABELS.visited,
        0,
        '',
        visitorId
      ]);
    }
  } finally {
    lock.releaseLock();
  }
  return jsonOutput_({ ok: true, message: 'Đã ghi nhận lượt mở thiệp.' });
}

function normalizeVisitorId_(value, required) {
  const visitorId = String(value || '').trim();
  if (required && !visitorId) {
    throw new Error('Thiếu mã phiên người xem.');
  }
  if (visitorId.length > 128 || (visitorId && !/^[A-Za-z0-9-]+$/.test(visitorId))) {
    throw new Error('Mã phiên người xem không hợp lệ.');
  }
  return visitorId;
}

function findVisitorRow_(sheet, visitorId) {
  if (!visitorId) return 0;
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return 0;
  const rows = sheet.getRange(2, 1, lastRow - 1, RESPONSE_HEADERS.length).getValues();
  const visitorIdIndex = RESPONSE_HEADERS.length - 1;
  for (let index = 0; index < rows.length; index += 1) {
    if (String(rows[index][visitorIdIndex] || '') === visitorId) return index + 2;
  }
  return 0;
}

function normalizeTransactionReference_(value) {
  const reference = String(value || '').trim().replace(/[^A-Za-z0-9-]/g, '').slice(0, 32);
  if (!/^TN-[A-Z0-9]{6,20}$/.test(reference)) {
    throw new Error('Mã tham chiếu chuyển khoản không hợp lệ.');
  }
  return reference;
}

function requireTransactionWebhookSecret_(payload) {
  const secret = String(payload.secret || '').trim();
  const configuredSecret = PropertiesService.getScriptProperties().getProperty('WEBHOOK_SECRET');
  const expectedSecret = configuredSecret || PropertiesService.getScriptProperties().getProperty(ADMIN_PIN_PROPERTY);
  if (!expectedSecret) throw new Error('Webhook chưa được cấu hình secret.');
  if (!secret || secret !== expectedSecret) throw new Error('Webhook secret không đúng.');
}

function createTransaction_(payload) {
  let reference = String(payload.reference || '').trim();
  if (!reference) {
    const randomPart = Utilities.getUuid().replace(/-/g, '').slice(0, 10).toUpperCase();
    reference = 'TN-' + randomPart;
  }
  reference = normalizeTransactionReference_(reference);
  const name = String(payload.name || payload.senderName || '').trim().slice(0, 100);
  const wish = String(payload.wish || payload.senderWish || '').trim().slice(0, 1000);
  const amount = Math.max(0, Number(payload.amount) || 0);
  const visitorId = normalizeVisitorId_(payload.visitorId, false);

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(TRANSACTIONS_SHEET_NAME);
    const values = sheet.getDataRange().getValues();
    for (let index = 1; index < values.length; index += 1) {
      if (String(values[index][1] || '') === reference) {
        throw new Error('Mã tham chiếu đã tồn tại.');
      }
    }
    sheet.appendRow([new Date(), reference, name, wish, amount, 'pending', new Date(), visitorId]);
  } finally {
    lock.releaseLock();
  }
  return jsonOutput_({ ok: true, reference: reference, status: 'pending', message: 'Đã tạo mã tham chiếu chuyển khoản.' });
}

function updateTransaction_(payload) {
  const reference = normalizeTransactionReference_(payload.reference);
  const status = String(payload.status || '').trim().toLowerCase();
  if (['pending','success','failed','received'].indexOf(status) === -1) {
    throw new Error('Trạng thái giao dịch không hợp lệ.');
  }
  const amount = Math.max(0, Number(payload.amount) || 0);
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(TRANSACTIONS_SHEET_NAME);
    const values = sheet.getDataRange().getValues();
    for (let index = 1; index < values.length; index += 1) {
      if (String(values[index][1] || '') === reference) {
        const row = index + 2;
        if (amount > 0) sheet.getRange(row, 5).setValue(amount);
        sheet.getRange(row, 6).setValue(status);
        sheet.getRange(row, 7).setValue(new Date());
        return jsonOutput_({ ok: true, reference: reference, status: status, message: 'Đã cập nhật trạng thái giao dịch.' });
      }
    }
  } finally {
    lock.releaseLock();
  }
  throw new Error('Không tìm thấy mã tham chiếu.');
}

function getTransactionStatus_(referenceValue) {
  const reference = normalizeTransactionReference_(referenceValue);
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(TRANSACTIONS_SHEET_NAME);
  const values = sheet.getDataRange().getValues();
  for (let index = 1; index < values.length; index += 1) {
    if (String(values[index][1] || '') === reference) {
      return jsonOutput_({
        ok: true,
        reference: reference,
        name: String(values[index][2] || ''),
        wish: String(values[index][3] || ''),
        amount: Number(values[index][4]) || 0,
        status: String(values[index][5] || 'pending').toLowerCase(),
        updatedAt: String(values[index][6] || '')
      });
    }
  }
  throw new Error('Không tìm thấy mã tham chiếu.');
}

function uploadImage_(payload) {
  const mimeType = String(payload.mimeType || '').trim();
  const base64 = String(payload.base64 || '').trim();
  const fileName = String(payload.fileName || 'invitation-image.jpg').trim();
  const allowedTypes = {
    'image/jpeg': true,
    'image/png': true,
    'image/webp': true
  };
  if (!allowedTypes[mimeType]) {
    throw new Error('Định dạng ảnh không được hỗ trợ.');
  }
  if (!base64 || base64.length > 7000000) {
    throw new Error('Dung lượng ảnh nén vẫn quá lớn.');
  }

  const bytes = Utilities.base64Decode(base64);
  if (!bytes || bytes.length > 5000000) {
    throw new Error('Ảnh tải lên không được vượt quá 5 MB sau nén.');
  }
  const safeName = fileName.replace(/[^A-Za-z0-9_.-]+/g, '-').slice(0, 120) || 'invitation-image.jpg';
  const blob = Utilities.newBlob(bytes, mimeType, safeName);
  let file;
  const folderId = PropertiesService.getScriptProperties().getProperty('UPLOAD_FOLDER_ID');
  if (folderId) {
    file = DriveApp.getFolderById(folderId).createFile(blob);
  } else {
    file = DriveApp.createFile(blob);
  }
  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  const url = 'https://drive.google.com/uc?export=view&id=' + encodeURIComponent(file.getId());
  return jsonOutput_({
    ok: true,
    message: 'Đã tải ảnh lên Google Drive.',
    url: url,
    fileId: file.getId()
  });
}

function uploadMedia_(payload) {
  const mimeType = String(payload.mimeType || '').trim();
  const base64 = String(payload.base64 || '').trim();
  const fileName = String(payload.fileName || 'invitation-music.mp3').trim();
  const allowedTypes = {
    'audio/mpeg': true,
    'audio/mp3': true,
    'audio/wav': true,
    'audio/x-wav': true,
    'audio/ogg': true,
    'audio/mp4': true,
    'audio/aac': true,
    'audio/webm': true,
    'audio/x-m4a': true
  };
  if (!allowedTypes[mimeType]) {
    throw new Error('Định dạng âm thanh không được hỗ trợ.');
  }
  if (!base64 || base64.length > 28000000) {
    throw new Error('Dung lượng file âm thanh không được vượt quá 20 MB.');
  }

  const bytes = Utilities.base64Decode(base64);
  if (!bytes || bytes.length > 20000000) {
    throw new Error('Dung lượng file âm thanh không được vượt quá 20 MB.');
  }
  const safeName = fileName.replace(/[^A-Za-z0-9_.-]+/g, '-').slice(0, 120) || 'invitation-music.mp3';
  const blob = Utilities.newBlob(bytes, mimeType, safeName);
  let file;
  const folderId = PropertiesService.getScriptProperties().getProperty('UPLOAD_FOLDER_ID');
  if (folderId) {
    file = DriveApp.getFolderById(folderId).createFile(blob);
  } else {
    file = DriveApp.createFile(blob);
  }
  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  const url = 'https://drive.google.com/uc?export=download&id=' + encodeURIComponent(file.getId());
  return jsonOutput_({
    ok: true,
    message: 'Đã tải nhạc lên Google Drive.',
    url: url,
    fileId: file.getId()
  });
}

function updateConfig_(updates) {
  if (!updates || typeof updates !== 'object' || Array.isArray(updates)) {
    throw new Error('Thiếu dữ liệu cấu hình cần cập nhật.');
  }

  const allowedKeys = Object.keys(CONFIG_DEFAULTS);
  const sanitizedUpdates = {};
  Object.keys(updates).forEach(function (key) {
    const canonicalKey = CONFIG_KEY_ALIASES[key] || key;
    if (allowedKeys.indexOf(canonicalKey) === -1) {
      throw new Error('Trường cấu hình không được phép cập nhật: ' + key);
    }
    if (canonicalKey !== key && Object.prototype.hasOwnProperty.call(updates, canonicalKey)) return;
    const value = String(updates[key] == null ? '' : updates[key]).trim();
    if (value.length > 2000) {
      throw new Error('Giá trị cấu hình quá dài: ' + canonicalKey);
    }
    if (canonicalKey === 'theme' && CONFIG_THEME_IDS.indexOf(value) === -1) {
      throw new Error('Giao diện thiệp không hợp lệ.');
    }
    if (canonicalKey === 'layout' && CONFIG_LAYOUT_IDS.indexOf(value) === -1) {
      throw new Error('Bố cục thiệp không hợp lệ.');
    }
    if (canonicalKey === 'labelStyle' && CONFIG_LABEL_STYLES.indexOf(value) === -1) {
      throw new Error('Kiểu nhãn tiêu đề không hợp lệ.');
    }
    if (canonicalKey === 'heroEffect' && ['fade', 'zoom', 'slide', 'flip'].indexOf(value) === -1) {
      throw new Error('Hiệu ứng ảnh chủ tiệc không hợp lệ.');
    }
    if (canonicalKey === 'cake_style' && ['classic-tier','chocolate-drip','rainbow-confetti','fresh-fruit','vintage','fresh-flower','strawberry-cream','korean-bento','bear-cat'].indexOf(value) === -1) {
      throw new Error('Mẫu bánh sinh nhật không hợp lệ.');
    }
    if (canonicalKey === 'cake_tiers' && ['1','2','3','4'].indexOf(value) === -1) {
      throw new Error('Số tầng bánh không hợp lệ.');
    }
    if (canonicalKey === 'qrEnabled' && ['true','false'].indexOf(value) === -1) {
      throw new Error('Trạng thái mã QR không hợp lệ.');
    }
    if (canonicalKey === 'qrDynamic' && ['true','false'].indexOf(value) === -1) {
      throw new Error('Cấu hình QR động không hợp lệ.');
    }
    if (canonicalKey === 'hero_image') {
      const heroUrls = value.split(/[\n,]+/).map(function (item) { return item.trim(); }).filter(Boolean);
      if (heroUrls.length > 5) throw new Error('Chỉ cho phép tối đa 5 ảnh chủ tiệc.');
    }
    if (canonicalKey === 'gallery_images') {
      const galleryUrls = value.split(/[\n,]+/).map(function (item) { return item.trim(); }).filter(Boolean);
      if (galleryUrls.length > 100) throw new Error('Chỉ cho phép tối đa 100 ảnh kỷ niệm.');
    }
    sanitizedUpdates[canonicalKey] = value;
  });
  if (Object.prototype.hasOwnProperty.call(sanitizedUpdates, 'hero_image')) {
    sanitizedUpdates.imageUrl = sanitizedUpdates.hero_image;
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(CONFIG_SHEET_NAME);
    const values = sheet.getDataRange().getValues();
    const rowByKey = {};
    for (let row = 1; row < values.length; row += 1) {
      rowByKey[String(values[row][0])] = row + 1;
    }
    Object.keys(sanitizedUpdates).forEach(function (key) {
      const row = rowByKey[key];
      if (row) {
        sheet.getRange(row, 2).setValue(sanitizedUpdates[key]);
      } else {
        sheet.appendRow([key, sanitizedUpdates[key]]);
      }
      Object.keys(CONFIG_KEY_ALIASES).forEach(function (alias) {
        if (CONFIG_KEY_ALIASES[alias] === key && rowByKey[alias]) {
          sheet.getRange(rowByKey[alias], 2).setValue(sanitizedUpdates[key]);
        }
      });
    });
  } finally {
    lock.releaseLock();
  }
  return jsonOutput_({ ok: true, message: 'Đã lưu cấu hình thiệp.' });
}

function resetData_() {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    ensureSheets_();
    const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    const responsesSheet = spreadsheet.getSheetByName(RESPONSES_SHEET_NAME);
    const responseLastRow = responsesSheet.getLastRow();
    const responseLastColumn = responsesSheet.getLastColumn();
    if (responseLastRow > 1 && responseLastColumn > 0) {
      responsesSheet.getRange(2, 1, responseLastRow - 1, responseLastColumn).clearContent();
    }

    const configSheet = spreadsheet.getSheetByName(CONFIG_SHEET_NAME);
    const configRows = Object.keys(CONFIG_DEFAULTS).map(function (key) {
      return [key, CONFIG_DEFAULTS[key]];
    });
    configSheet.clearContents();
    configSheet.getRange(1, 1, configRows.length + 1, 2)
      .setValues([['Key', 'Value']].concat(configRows));
    SpreadsheetApp.flush();
  } finally {
    lock.releaseLock();
  }

  return jsonOutput_({
    ok: true,
    message: 'Đã xóa phản hồi RSVP và khôi phục cấu hình mặc định.',
    config: Object.assign({}, CONFIG_DEFAULTS)
  });
}

function readResponses_() {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(RESPONSES_SHEET_NAME);
  const values = sheet.getDataRange().getValues();
  const rows = values.slice(1).reverse().slice(0, 500);
  return rows.map(function (row) {
    return {
      timestamp: row[0] instanceof Date ? row[0].toISOString() : String(row[0] || ''),
      name: String(row[1] || ''),
      status: normalizeResponseStatus_(row[2]),
      guests: Number(row[3]) || 0,
      wish: String(row[4] || ''),
      visitorId: String(row[RESPONSE_HEADERS.length - 1] || '')
    };
  });
}

function readPublicWishes_() {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(RESPONSES_SHEET_NAME);
  const values = sheet.getDataRange().getValues();
  const rows = values.slice(1).reverse();
  const publicWishes = [];

  rows.forEach(function (row) {
    if (publicWishes.length >= 100) return;
    const status = normalizeResponseStatus_(row[2]);
    if (status !== 'attending' && status !== 'declined') return;

    const parsedText = parsePublicResponseText_(row[4]);
    const wish = parsedText.wish;
    const reason = parsedText.reason;
    if (!wish && !reason) return;

    publicWishes.push({
      timestamp: row[0] instanceof Date ? row[0].toISOString() : String(row[0] || ''),
      name: String(row[1] || '').trim() || 'Khách',
      status: status,
      wish: wish,
      reason: reason
    });
  });
  return publicWishes;
}

function parsePublicResponseText_(rawText) {
  const parsed = { wish: [], reason: [] };
  let currentField = 'wish';
  String(rawText || '').split(/\r?\n/).forEach(function (line) {
    if (/^Lý do:\s*/i.test(line)) {
      currentField = 'reason';
      parsed.reason.push(line.replace(/^Lý do:\s*/i, ''));
    } else if (/^Lời chúc:\s*/i.test(line)) {
      currentField = 'wish';
      parsed.wish.push(line.replace(/^Lời chúc:\s*/i, ''));
    } else if (/^(?:Mã tham chiếu|Đi cùng):/i.test(line)) {
      currentField = '';
    } else if (currentField) {
      parsed[currentField].push(line);
    }
  });
  return {
    wish: parsed.wish.join('\n').trim(),
    reason: parsed.reason.join('\n').trim()
  };
}

function readResponseStats_() {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(RESPONSES_SHEET_NAME);
  const values = sheet.getDataRange().getValues().slice(1);
  const visitorIds = Object.create(null);
  const respondedVisitorIds = Object.create(null);
  const stats = {
    visits: 0,
    attending: 0,
    declined: 0,
    pending: 0,
    totalGuests: 0,
    wishCount: 0,
    responseRate: 0
  };
  const visitorIdIndex = RESPONSE_HEADERS.length - 1;

  values.forEach(function (row) {
    const visitorId = String(row[visitorIdIndex] || '').trim();
    if (visitorId && !Object.prototype.hasOwnProperty.call(visitorIds, visitorId)) {
      visitorIds[visitorId] = true;
      stats.visits += 1;
    }

    const status = normalizeResponseStatus_(row[2]);
    if (status === 'attending') {
      stats.attending += 1;
      const guests = Number(row[3]) || 0;
      stats.totalGuests += guests;
      if (visitorId) respondedVisitorIds[visitorId] = true;
    }
    if (status === 'declined') {
      stats.declined += 1;
      if (visitorId) respondedVisitorIds[visitorId] = true;
    }
    if (String(row[4] || '').trim()) stats.wishCount += 1;
  });
  const respondedUnique = Object.keys(respondedVisitorIds).length;
  stats.pending = Math.max(0, stats.visits - respondedUnique);
  stats.responseRate = stats.visits > 0 ? Math.round((respondedUnique / stats.visits) * 100) : 0;
  return stats;
}

function normalizeResponseStatus_(status) {
  const value = String(status || '');
  if (value === RESPONSE_STATUS_LABELS.visited) return 'visited';
  if (value === RESPONSE_STATUS_LABELS.attending) return 'attending';
  if (value === RESPONSE_STATUS_LABELS.declined) return 'declined';
  return value;
}

function requireAdminPin_(providedPin) {
  const expectedPin = PropertiesService.getScriptProperties().getProperty(ADMIN_PIN_PROPERTY);
  if (!expectedPin) {
    throw new Error('Admin chưa được cấu hình: hãy đặt ADMIN_PIN trong Script Properties.');
  }
  if (typeof providedPin !== 'string' || providedPin !== expectedPin) {
    throw new Error('Mã PIN quản trị không đúng.');
  }
}

function jsonOutput_(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
