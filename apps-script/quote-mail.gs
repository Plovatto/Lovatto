var MIN_ELAPSED_MS = 2500
var SENDER_SUFFIX = ' · via site'
var TIME_ZONE = 'America/Sao_Paulo'
var BRAZIL_COUNTRY_CODE = '55'
var SITE_LANGUAGES = { en: 'inglês' }
var LIMITS = {
  name: 100,
  phone: 20,
  insurance: 60,
  insuranceName: 80,
  message: 1000,
  extraLabel: 80,
  extraValue: 200,
  extras: 12,
  website: 200,
}

function doGet() {
  return jsonResponse({ ok: true })
}

function doPost(e) {
  try {
    var data = parseBody(e)
    if (!data) {
      return jsonResponse({ ok: false, error: 'invalid_body' })
    }

    var submission = normalize(data)
    var error = validate(submission)
    if (error) {
      return jsonResponse({ ok: false, error: error })
    }

    if (isBot(submission)) {
      return jsonResponse({ ok: true })
    }

    var recipient = PropertiesService.getScriptProperties().getProperty('RECIPIENT_EMAIL')
    if (!recipient) {
      return jsonResponse({ ok: false, error: 'not_configured' })
    }

    MailApp.sendEmail({
      to: recipient,
      name: submission.name + SENDER_SUFFIX,
      subject: buildSubject(submission),
      htmlBody: buildHtml(submission),
      body: buildText(submission),
    })

    return jsonResponse({ ok: true })
  } catch (err) {
    return jsonResponse({ ok: false, error: 'server_error' })
  }
}

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON,
  )
}

function parseBody(e) {
  if (!e || !e.postData || !e.postData.contents) {
    return null
  }
  try {
    var parsed = JSON.parse(e.postData.contents)
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : null
  } catch (err) {
    return null
  }
}

function text(value, max) {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

function oneLine(value) {
  return value.replace(/\s+/g, ' ')
}

function normalize(data) {
  var extras = Array.isArray(data.extras) ? data.extras.slice(0, LIMITS.extras) : []

  return {
    name: oneLine(text(data.name, LIMITS.name)),
    phone: oneLine(text(data.phone, LIMITS.phone)),
    insurance: oneLine(text(data.insurance, LIMITS.insurance)),
    insuranceName: oneLine(text(data.insuranceName, LIMITS.insuranceName)),
    extras: extras
      .map(function (item) {
        var entry = item && typeof item === 'object' ? item : {}
        return {
          label: oneLine(text(entry.label, LIMITS.extraLabel)),
          value: oneLine(text(entry.value, LIMITS.extraValue)),
        }
      })
      .filter(function (entry) {
        return entry.label && entry.value
      }),
    message: text(data.message, LIMITS.message),
    consent: data.consent === true,
    elapsed: typeof data.elapsed === 'number' && isFinite(data.elapsed) ? data.elapsed : 0,
    website: text(data.website, LIMITS.website),
    locale: data.locale === 'en' ? 'en' : 'pt',
  }
}

function validate(submission) {
  if (!submission.name || !submission.phone || !submission.insurance) {
    return 'missing_fields'
  }
  var digits = submission.phone.replace(/\D/g, '')
  if (digits.length < 10 || digits.length > 13) {
    return 'invalid_phone'
  }
  return ''
}

function isBot(submission) {
  return submission.website !== '' || submission.elapsed < MIN_ELAPSED_MS
}

function lineName(submission) {
  return submission.insuranceName || submission.insurance
}

function siteLanguageLine(submission) {
  var language = SITE_LANGUAGES[submission.locale]

  return language ? 'Idioma do site: ' + language : ''
}

function buildSubject(submission) {
  return 'Novo pedido de cotação · ' + lineName(submission) + ' · ' + submission.name
}

function whatsappLink(phone) {
  var digits = phone.replace(/\D/g, '')
  if (digits.length <= 11) {
    digits = BRAZIL_COUNTRY_CODE + digits
  }
  return 'https://wa.me/' + digits
}

function sentAt() {
  return Utilities.formatDate(new Date(), TIME_ZONE, 'dd/MM/yyyy HH:mm')
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

var MAIL = {
  brand: '#d7282f',
  ink: '#18161a',
  graphite: '#6e6c72',
  stone: '#e6e0d9',
  cream: '#f8f4ef',
  blush: '#fceae8',
  paper: '#ffffff',
  sans: 'Helvetica,Arial,sans-serif',
  serif: "Georgia,'Times New Roman',serif",
  mono: "'Courier New',Courier,monospace",
}

function microLabel(label) {
  return (
    '<div style="margin:0 0 10px;font-family:' +
    MAIL.mono +
    ';font-size:11px;line-height:16px;letter-spacing:2px;text-transform:uppercase;color:' +
    MAIL.graphite +
    ';">' +
    escapeHtml(label) +
    '</div>'
  )
}

function detailRow(label, value, isLast) {
  var border = isLast ? '' : 'border-bottom:1px solid ' + MAIL.stone + ';'
  return (
    '<tr>' +
    '<td valign="top" width="42%" style="padding:12px 16px 12px 0;' +
    border +
    'font-size:13px;line-height:20px;color:' +
    MAIL.graphite +
    ';">' +
    escapeHtml(label) +
    '</td>' +
    '<td valign="top" style="padding:12px 0;' +
    border +
    'font-size:15px;line-height:20px;font-weight:600;color:' +
    MAIL.ink +
    ';">' +
    escapeHtml(value) +
    '</td>' +
    '</tr>'
  )
}

function detailsTable(submission) {
  var entries = [{ label: 'Seguro', value: lineName(submission) }].concat(submission.extras)
  return (
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">' +
    entries
      .map(function (entry, index) {
        return detailRow(entry.label, entry.value, index === entries.length - 1)
      })
      .join('') +
    '</table>'
  )
}

function clientCard(submission) {
  return (
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:separate;background:' +
    MAIL.cream +
    ';border-radius:12px;">' +
    '<tr><td style="padding:20px 22px;">' +
    microLabel('Cliente') +
    '<div style="font-size:20px;line-height:26px;font-weight:700;color:' +
    MAIL.ink +
    ';">' +
    escapeHtml(submission.name) +
    '</div>' +
    '<div style="margin:2px 0 16px;font-size:15px;line-height:22px;color:' +
    MAIL.graphite +
    ';">' +
    escapeHtml(submission.phone) +
    '</div>' +
    '<a href="' +
    escapeHtml(whatsappLink(submission.phone)) +
    '" style="display:inline-block;padding:12px 22px;border-radius:999px;background:' +
    MAIL.brand +
    ';color:#ffffff;font-size:14px;line-height:18px;font-weight:700;text-decoration:none;">Responder no WhatsApp &rarr;</a>' +
    '</td></tr>' +
    '</table>'
  )
}

function messageBlock(submission) {
  if (!submission.message) {
    return ''
  }
  return (
    '<tr><td style="padding:8px 32px 8px;">' +
    microLabel('Mensagem') +
    '<div style="padding:14px 18px;border-left:3px solid ' +
    MAIL.brand +
    ';background:' +
    MAIL.cream +
    ';border-radius:0 10px 10px 0;font-size:15px;line-height:24px;color:' +
    MAIL.ink +
    ';word-break:break-word;">' +
    escapeHtml(submission.message).replace(/\r?\n/g, '<br>') +
    '</div>' +
    '</td></tr>'
  )
}

function buildHtml(submission) {
  var preheader = lineName(submission) + ' · ' + submission.name + ' · ' + submission.phone

  return (
    '<div style="display:none;max-height:0;overflow:hidden;opacity:0;">' +
    escapeHtml(preheader) +
    '</div>' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:' +
    MAIL.cream +
    ';font-family:' +
    MAIL.sans +
    ';">' +
    '<tr><td align="center" style="padding:32px 12px;">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;border-collapse:separate;background:' +
    MAIL.paper +
    ';border:1px solid ' +
    MAIL.stone +
    ';border-radius:16px;overflow:hidden;">' +
    '<tr><td style="height:4px;line-height:4px;font-size:0;background:' +
    MAIL.brand +
    ';">&nbsp;</td></tr>' +
    '<tr><td style="padding:28px 32px 4px;">' +
    microLabel('Proposta de seguro · Pedido de cotação') +
    '<h1 style="margin:0 0 14px;font-family:' +
    MAIL.serif +
    ';font-size:28px;line-height:32px;font-weight:normal;color:' +
    MAIL.ink +
    ';">Novo pedido de cotação</h1>' +
    '<span style="display:inline-block;padding:5px 14px;border-radius:999px;background:' +
    MAIL.blush +
    ';color:' +
    MAIL.brand +
    ';font-size:13px;line-height:18px;font-weight:700;">' +
    escapeHtml(lineName(submission)) +
    '</span>' +
    '</td></tr>' +
    '<tr><td style="padding:20px 32px 8px;">' +
    clientCard(submission) +
    '</td></tr>' +
    '<tr><td style="padding:16px 32px 8px;">' +
    microLabel('Detalhes do seguro') +
    detailsTable(submission) +
    '</td></tr>' +
    messageBlock(submission) +
    '<tr><td style="padding:20px 32px 26px;">' +
    '<div style="padding-top:16px;border-top:1px solid ' +
    MAIL.stone +
    ';font-size:12px;line-height:18px;color:' +
    MAIL.graphite +
    ';">Enviado pelo site em ' +
    escapeHtml(sentAt()) +
    ' · Consentimento LGPD: ' +
    (submission.consent ? 'Sim' : 'Não') +
    (siteLanguageLine(submission) ? ' · ' + siteLanguageLine(submission) : '') +
    '</div>' +
    '</td></tr>' +
    '</table>' +
    '</td></tr>' +
    '</table>'
  )
}

function buildText(submission) {
  var lines = [
    'Novo pedido de cotação',
    '',
    'Nome: ' + submission.name,
    'WhatsApp: ' + submission.phone + ' (' + whatsappLink(submission.phone) + ')',
    'Seguro: ' + lineName(submission),
  ]

  submission.extras.forEach(function (entry) {
    lines.push(entry.label + ': ' + entry.value)
  })

  if (submission.message) {
    lines.push('Mensagem: ' + submission.message)
  }

  if (siteLanguageLine(submission)) {
    lines.push(siteLanguageLine(submission))
  }

  lines.push('Consentimento: ' + (submission.consent ? 'Sim' : 'Não'))
  lines.push('Enviado em: ' + sentAt())

  return lines.join('\n')
}
