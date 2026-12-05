var MIN_ELAPSED_MS = 2500
var TIME_ZONE = 'America/Sao_Paulo'
var BRAZIL_COUNTRY_CODE = '55'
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

function row(label, valueHtml) {
  return (
    '<tr>' +
    '<th align="left" style="padding:8px 14px;background:#f8f4ef;border:1px solid #e6e0d9;font-weight:600;white-space:nowrap;vertical-align:top;">' +
    escapeHtml(label) +
    '</th>' +
    '<td style="padding:8px 14px;border:1px solid #e6e0d9;vertical-align:top;">' +
    valueHtml +
    '</td>' +
    '</tr>'
  )
}

function buildHtml(submission) {
  var rows = [
    row('Nome', escapeHtml(submission.name)),
    row(
      'WhatsApp',
      '<a href="' +
        escapeHtml(whatsappLink(submission.phone)) +
        '">' +
        escapeHtml(submission.phone) +
        '</a>',
    ),
    row('Seguro', escapeHtml(lineName(submission))),
  ]

  submission.extras.forEach(function (entry) {
    rows.push(row(entry.label, escapeHtml(entry.value)))
  })

  if (submission.message) {
    rows.push(row('Mensagem', escapeHtml(submission.message).replace(/\r?\n/g, '<br>')))
  }

  rows.push(row('Consentimento', submission.consent ? 'Sim' : 'Não'))
  rows.push(row('Enviado em', escapeHtml(sentAt())))

  return (
    '<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;color:#18161a;">' +
    '<h2 style="margin:0 0 12px;font-size:18px;">Novo pedido de cotação</h2>' +
    '<table cellpadding="0" cellspacing="0" style="border-collapse:collapse;">' +
    rows.join('') +
    '</table>' +
    '</div>'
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

  lines.push('Consentimento: ' + (submission.consent ? 'Sim' : 'Não'))
  lines.push('Enviado em: ' + sentAt())

  return lines.join('\n')
}
