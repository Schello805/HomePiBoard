import { calendarMarkup, escapeHtml } from './dashboard-utils.ts'
import type { CalendarFeedEvent } from './calendar-feed.ts'
import type { DashboardWidget, WidgetType } from './settings.ts'
import { normalizeCameraUrl } from './settings.ts'
import QRCode from 'qrcode'
export { normalizeCameraUrl } from './settings.ts'

const typeLabels: Record<WidgetType, string> = {
  web: 'WEB',
  calendar: 'KALENDER',
  text: 'TEXT',
  image: 'BILD',
  slideshow: 'DIASHOW',
  waste: 'MÜLL',
  media: 'RADIO',
  camera: 'KAMERA',
  qr: 'QR-CODE',
  rss: 'NEWS',
  dwd: 'DWD',
  iobroker: 'SMART HOME',
  clock: 'UHR',
}

export interface RadioStationPreset {
  id: string
  name: string
  slogan: string
  streamUrl: string
  category: string
}

export const GERMAN_RADIO_STATIONS: RadioStationPreset[] = [
  { id: '1live', name: '1LIVE', slogan: 'WDR - Eins Live', streamUrl: 'https://wdr-1live-live.icecastssl.wdr.de/wdr/1live/live/mp3/128/stream.mp3', category: 'WDR' },
  { id: 'wdr2', name: 'WDR 2', slogan: 'WDR - Pop & Information', streamUrl: 'https://wdr-wdr2-koeln.icecastssl.wdr.de/wdr/wdr2/koeln/mp3/128/stream.mp3', category: 'WDR' },
  { id: 'swr3', name: 'SWR3', slogan: 'SWR - Mehr Hits, mehr Kicks', streamUrl: 'https://liveradio.swr.de/sw282p3/swr3/mp3/128/stream.mp3', category: 'SWR' },
  { id: 'bayern3', name: 'Bayern 3', slogan: 'BR - Hits und Bayern', streamUrl: 'https://dispatcher.rndfnk.com/br/br3/live/mp3/mid', category: 'BR' },
  { id: 'antenne-bayern', name: 'ANTENNE BAYERN', slogan: 'Bayerns bester Musikmix', streamUrl: 'https://stream.antenne.de/antenne', category: 'Privat' },
  { id: 'ndr2', name: 'NDR 2', slogan: 'NDR - Genau meine Musik', streamUrl: 'https://icecast.ndr.de/ndr/ndr2/hamburg/mp3/128/stream.mp3', category: 'NDR' },
  { id: 'dlf', name: 'Deutschlandfunk', slogan: 'Nachrichten, Politik & Kultur', streamUrl: 'https://st01.sslstream.dlf.de/dlf/01/128/mp3/stream.mp3', category: 'Dlf' },
  { id: 'radiobob', name: 'RADIO BOB!', slogan: 'BOBs Rock\'n Roll Radio', streamUrl: 'https://streams.radiobob.de/bob-live/mp3-192/streams.radiobob.de/', category: 'Rock' },
  { id: 'rockantenne', name: 'ROCK ANTENNE', slogan: 'Der beste Rock nonstop', streamUrl: 'https://stream.rockantenne.de/rockantenne/stream/mp3', category: 'Rock' },
  { id: 'sunshine-live', name: 'sunshine live', slogan: 'Electronic Music Radio', streamUrl: 'https://stream.sunshine-live.de/live/mp3-192/stream.sunshine-live.de/', category: 'Electro' },
  { id: 'bigfm', name: 'bigFM', slogan: 'Deutschlands meiste neue Musik', streamUrl: 'https://stream.bigfm.de/bigfm-deutschland/mp3-128/', category: 'Charts' },
  { id: 'ffh', name: 'Hit Radio FFH', slogan: 'Einfach näher dran', streamUrl: 'https://mp3.ffh.de/radioffh/hqlivestream.mp3', category: 'Privat' },
  { id: 'mdr-jump', name: 'MDR JUMP', slogan: 'MDR - Im Osten zuhause', streamUrl: 'https://mdr-284320-0.sslstream.dlf.de/mdr/jump/live/mp3/128/stream.mp3', category: 'MDR' },
  { id: 'njoy', name: 'N-JOY', slogan: 'NDR - Enjoy the Music', streamUrl: 'https://icecast.ndr.de/ndr/njoy/live/mp3/128/stream.mp3', category: 'NDR' },
  { id: '80s80s', name: '80s80s Radio', slogan: 'Real 80s - Real Music', streamUrl: 'https://streams.80s80s.de/web/mp3-192/', category: 'Retro' },
  { id: 'custom', name: 'Eigener Webstream', slogan: 'Benutzerdefinierte Stream-URL', streamUrl: '', category: 'Benutzerdefiniert' },
]

export interface ParsedWasteItem {
  name: string
  date: string
  color: string
  icon: string
  badgeText: string
  isUrgent: boolean
}

export function renderWheelieBinSvg(color: string): string {
  return `<svg class="waste-wheelie-bin" viewBox="0 0 28 34" width="28" height="34" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="6" cy="29" r="3.5" fill="#171923" stroke="#4a5568" stroke-width="1.2"/><circle cx="22" cy="29" r="3.5" fill="#171923" stroke="#4a5568" stroke-width="1.2"/><circle cx="6" cy="29" r="1.2" fill="#a0aec0"/><circle cx="22" cy="29" r="1.2" fill="#a0aec0"/><path d="M5.5 9.5H22.5L20.5 28.5C20.4 29.6 19.5 30.5 18.4 30.5H9.6C8.5 30.5 7.6 29.6 7.5 28.5L5.5 9.5Z" fill="${escapeHtml(color)}" stroke="rgba(0,0,0,0.35)" stroke-width="1"/><path d="M10 13V26M14 13V26M18 13V26" stroke="rgba(0,0,0,0.22)" stroke-width="1.2" stroke-linecap="round"/><path d="M10.7 13V26M14.7 13V26M18.7 13V26" stroke="rgba(255,255,255,0.18)" stroke-width="0.8" stroke-linecap="round"/><path d="M3.5 8.5H5.5" stroke="#2d3748" stroke-width="2" stroke-linecap="round"/><rect x="3.5" y="6" width="21" height="3.5" rx="1.5" fill="${escapeHtml(color)}" stroke="rgba(0,0,0,0.4)" stroke-width="1"/><path d="M11 3.5C11 2.7 11.7 2 12.5 2H15.5C16.3 2 17 2.7 17 3.5V6H11V3.5Z" fill="${escapeHtml(color)}" stroke="rgba(0,0,0,0.3)" stroke-width="0.8"/></svg>`
}

function looksLikeDate(text: string): boolean {
  const trimmed = text.trim().toLowerCase()
  if (!trimmed) return false
  if (/^(heute|morgen|übermorgen|in \d+|nächste|naechste)\b/i.test(trimmed)) return true
  if (/^(montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag|mo|di|mi|do|fr|sa|so)\b/i.test(trimmed)) return true
  if (/^\d{1,2}\.\d{1,2}/.test(trimmed)) return true
  if (/^\d{4}-\d{2}-\d{2}/.test(trimmed)) return true
  if (/\b(tage|tagen|woche|wochen)\b/i.test(trimmed)) return true
  return false
}

function hasWasteKeyword(text: string): boolean {
  const lower = text.toLowerCase()
  return (
    lower.includes('müll') ||
    lower.includes('muell') ||
    lower.includes('tonne') ||
    lower.includes('sack') ||
    lower.includes('abfall') ||
    lower.includes('abfuhr') ||
    lower.includes('papier') ||
    lower.includes('pappe') ||
    lower.includes('karton') ||
    lower.includes('bio') ||
    lower.includes('grün') ||
    lower.includes('gruen') ||
    lower.includes('kompost') ||
    lower.includes('gelb') ||
    lower.includes('wertstoff') ||
    lower.includes('plastik') ||
    lower.includes('glas') ||
    lower.includes('rest') ||
    lower.includes('sperr') ||
    lower.includes('schad') ||
    lower.includes('problem') ||
    lower.includes('dual')
  )
}

export function parseWasteItems(raw: string | undefined, now = new Date()): ParsedWasteItem[] {
  const content = (raw && raw.trim()) ? raw : 'Restmüll: In 2 Tagen\nBiomüll: Donnerstag\nGelber Sack: Nächste Woche\nPapiermüll: In 10 Tagen'
  const lines = content.split(/[\r\n]+/).map((l) => l.trim()).filter(Boolean)

  return lines.map((line) => {
    let name = line
    let date = ''
    let customColor = ''

    if (line.includes('|')) {
      const parts = line.split('|')
      line = parts[0]!.trim()
      customColor = parts[1]!.trim()
    }

    const colonIndex = line.lastIndexOf(':')
    if (colonIndex !== -1) {
      const part1 = line.slice(0, colonIndex).trim()
      const part2 = line.slice(colonIndex + 1).trim()

      if ((looksLikeDate(part1) && !looksLikeDate(part2)) || (hasWasteKeyword(part2) && !hasWasteKeyword(part1))) {
        name = part2
        date = part1
      } else {
        name = part1
        date = part2
      }
    }

    const lower = name.toLowerCase()
    let color = customColor
    let icon = ''

    if (lower.includes('tannen') || lower.includes('weihnacht')) {
      if (!color) color = '#38a169'
      icon = '🎄'
    } else if (lower.includes('sperr')) {
      if (!color) color = '#805ad5'
      icon = '🛋️'
    } else if (lower.includes('schad') || lower.includes('problem') || lower.includes('gift') || lower.includes('gefahr')) {
      if (!color) color = '#e53e3e'
      icon = '⚠️'
    } else if (lower.includes('bio') || lower.includes('grün') || lower.includes('kompost') || lower.includes('garten') || lower.includes('braun')) {
      if (!color) color = lower.includes('braun') ? '#8c5843' : '#38a169'
      icon = renderWheelieBinSvg(color)
    } else if (lower.includes('gelb') || lower.includes('wertstoff') || lower.includes('plastik') || lower.includes('sack') || lower.includes('dual')) {
      if (!color) color = '#eab308'
      icon = renderWheelieBinSvg(color)
    } else if (lower.includes('papier') || lower.includes('blau') || lower.includes('pappe') || lower.includes('karton')) {
      if (!color) color = '#3182ce'
      icon = renderWheelieBinSvg(color)
    } else if (lower.includes('glas')) {
      if (!color) color = '#319795'
      icon = renderWheelieBinSvg(color)
    } else {
      // Standard: Restmüll / Schwarze Tonne
      if (!color) color = '#374151'
      icon = renderWheelieBinSvg(color)
    }

    let badgeText = date || 'Geplant'
    let isUrgent = false
    const lowerDate = date.toLowerCase()
    if (lowerDate.includes('heute') || lowerDate.includes('morgen') || lowerDate === '1 tag' || lowerDate === 'in 1 tag') {
      isUrgent = true
      if (lowerDate.includes('heute')) badgeText = 'Heute!'
      else if (lowerDate.includes('morgen') && !lowerDate.includes('übermorgen')) badgeText = 'Morgen!'
    }

    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()

    // 1. ISO-Datum: YYYY-MM-DD
    const isoMatch = date.match(/^(\d{4})-(\d{2})-(\d{2})$/)
    if (isoMatch) {
      const target = new Date(Number(isoMatch[1]), Number(isoMatch[2]) - 1, Number(isoMatch[3]))
      const diffDays = Math.round((target.getTime() - startOfToday) / (1000 * 60 * 60 * 24))
      if (diffDays < 0) {
        badgeText = 'Vorüber'
      } else if (diffDays === 0) {
        badgeText = 'Heute!'
        isUrgent = true
      } else if (diffDays === 1) {
        badgeText = 'Morgen!'
        isUrgent = true
      } else if (diffDays > 1 && diffDays <= 7) {
        badgeText = `In ${diffDays} Tagen`
      } else if (diffDays > 7) {
        badgeText = `In ${diffDays} Tagen`
      }
    }

    // 2. Deutsches Datumsformat: DD.MM. oder DD.MM.YYYY
    const germanMatch = date.match(/^(\d{1,2})\.(\d{1,2})\.?(?:(\d{4}))?$/)
    if (germanMatch) {
      const day = Number(germanMatch[1])
      const month = Number(germanMatch[2]) - 1
      const year = germanMatch[3] ? Number(germanMatch[3]) : now.getFullYear()
      const target = new Date(year, month, day)
      let diffDays = Math.round((target.getTime() - startOfToday) / (1000 * 60 * 60 * 24))
      if (diffDays < -30 && !germanMatch[3]) {
        target.setFullYear(year + 1)
        diffDays = Math.round((target.getTime() - startOfToday) / (1000 * 60 * 60 * 24))
      }
      if (diffDays < 0) {
        badgeText = 'Vorüber'
      } else if (diffDays === 0) {
        badgeText = 'Heute!'
        isUrgent = true
      } else if (diffDays === 1) {
        badgeText = 'Morgen!'
        isUrgent = true
      } else if (diffDays > 1 && diffDays <= 7) {
        badgeText = `In ${diffDays} Tagen`
      } else if (diffDays > 7) {
        badgeText = `In ${diffDays} Tagen`
      }
    }

    // 3. Wochentage: Montag, Dienstag, ...
    const weekdayMap: Record<string, number> = {
      sonntag: 0, so: 0,
      montag: 1, mo: 1,
      dienstag: 2, di: 2,
      mittwoch: 3, mi: 3,
      donnerstag: 4, do: 4,
      freitag: 5, fr: 5,
      samstag: 6, sa: 6,
    }
    const cleanWeekday = lowerDate.replace(/[^a-zäöü]/g, '')
    if (cleanWeekday in weekdayMap) {
      const targetDay = weekdayMap[cleanWeekday]!
      const currentDay = now.getDay()
      const diffDays = (targetDay - currentDay + 7) % 7
      if (diffDays === 0) {
        badgeText = 'Heute!'
        isUrgent = true
      } else if (diffDays === 1) {
        badgeText = 'Morgen!'
        isUrgent = true
      } else {
        badgeText = `In ${diffDays} Tagen`
      }
    }

    return { name, date, color, icon, badgeText, isUrgent }
  })
}

export function isWasteCalendarFeed(widget: DashboardWidget): boolean {
  if (widget.type !== 'waste') return false
  const url = (widget.url || '').trim()
  return /^https?:\/\//i.test(url) || /^webcal:\/\//i.test(url)
}

export function renderWasteItemsHtml(items: ParsedWasteItem[]): string {
  if (!items.length) {
    return '<div class="calendar-feed-empty" role="status">Keine anstehenden Termine eingetragen.</div>'
  }
  return items.map((item) => `
    <div class="waste-item ${item.isUrgent ? 'is-urgent' : ''}" style="--bin-color: ${escapeHtml(item.color)}">
      <div class="waste-bin-icon" aria-hidden="true">${item.icon}</div>
      <div class="waste-details">
        <strong class="waste-label">${escapeHtml(item.name)}</strong>
        <span class="waste-date-text">${escapeHtml(item.date)}</span>
      </div>
      <span class="waste-badge">${escapeHtml(item.badgeText)}</span>
    </div>
  `).join('')
}

export function renderWasteEvents(events: CalendarFeedEvent[], now = new Date()): string {
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
  const upcoming = events
    .filter((event) => {
      const time = new Date(event.end || event.start).getTime()
      return time >= startOfToday
    })
    .slice(0, 10)

  if (!upcoming.length) {
    return '<div class="calendar-feed-empty" role="status">Keine anstehenden Müllabfuhren gefunden.</div>'
  }

  const germanDate = new Intl.DateTimeFormat('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' })
  const lines = upcoming.map((e) => `${e.summary.replace(/[:|]/g, ' - ')}: ${germanDate.format(new Date(e.start))}`).join('\n')
  const items = parseWasteItems(lines, now)
  return renderWasteItemsHtml(items)
}

export function wasteContent(widget: DashboardWidget) {
  if (isWasteCalendarFeed(widget)) {
    const cachedItems = widget.wasteItems ? renderWasteItemsHtml(parseWasteItems(widget.wasteItems)) : ''
    return `<div class="waste-widget-container" data-waste-feed data-waste-widget-id="${escapeHtml(widget.id)}">${cachedItems || '<div class="waste-loading-status" role="status"><span class="loading-spinner" aria-hidden="true"></span> <span>Müllkalender-Abo wird geladen …</span></div>'}</div>`
  }
  const items = parseWasteItems(widget.wasteItems)
  return `<div class="waste-widget-container" data-waste-widget>${renderWasteItemsHtml(items)}</div>`
}

export function mediaContent(widget: DashboardWidget) {
  const streamUrl = safeResourceUrl(widget.url || '', 'web') || (widget.url ? widget.url.trim() : '')
  const title = (widget.mediaTitle ?? (widget.title && widget.title !== 'Radio' && widget.title !== 'Now Playing' ? widget.title : '1LIVE')).trim() || '1LIVE'
  const artist = (widget.mediaArtist ?? 'Live Webradio').trim() || 'Live Webradio'
  const album = (widget.mediaAlbum ?? '').trim()
  const coverUrl = safeResourceUrl(widget.mediaCoverUrl ?? '', 'image')
  const isPlaying = widget.mediaPlaying !== false && title !== 'Keine Wiedergabe'

  return `<div class="media-widget-container ${isPlaying ? 'is-playing' : 'is-paused'}" data-media-widget data-stream-url="${escapeHtml(streamUrl)}">
    <div class="media-cover-wrapper" data-action="toggle-play" role="button" tabindex="0" title="${isPlaying ? 'Wiedergabe pausieren' : 'Wiedergabe starten'}" aria-label="Wiedergabe umschalten">
      ${coverUrl ? `<img class="media-cover" src="${escapeHtml(coverUrl)}" alt="Cover" />` : `
      <div class="media-cover-radio" aria-hidden="true">
        <svg class="media-radio-icon" viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"></path>
          <path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"></path>
          <circle cx="12" cy="12" r="2"></circle>
          <path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"></path>
          <path d="M19.1 4.9C23 8.8 23 15.2 19.1 19.1"></path>
        </svg>
      </div>`}
      <button type="button" class="media-badge-status media-play-btn" data-action="toggle-play" aria-label="Wiedergabe umschalten" title="Wiedergabe starten/stoppen">
        <span class="media-play-icon" aria-hidden="true">${isPlaying ? '⏸' : '▶'}</span>
      </button>
    </div>
    <div class="media-info">
      <div class="media-header-tag">
        <span class="media-live-badge"><span class="media-live-dot"></span> LIVE RADIO</span>
        <span class="media-status-text" data-media-status>${isPlaying ? 'Auf Sendung' : 'Bereit'}</span>
        <span class="media-time-badge" data-media-duration title="Sendezeit / Wiedergabedauer">00:00</span>
      </div>
      <strong class="media-title" data-media-field="title">${escapeHtml(title)}</strong>
      <span class="media-artist" data-media-field="artist">${escapeHtml(artist)}</span>
      ${album ? `<span class="media-album" data-media-field="album">${escapeHtml(album)}</span>` : ''}
      <div class="media-controls-row">
        <div class="media-equalizer-bars ${isPlaying ? 'is-animated' : ''}" aria-hidden="true">
          <span></span><span></span><span></span><span></span>
        </div>
        <div class="media-volume-control" title="Lautstärke anpassen">
          <span class="media-volume-icon" role="button" tabindex="0" title="Stummschalten / Ton an" aria-label="Stummschalten">🔊</span>
          <input type="range" class="media-volume-slider" data-action="volume-slider" min="0" max="1" step="0.05" value="0.8" aria-label="Lautstärke" />
          <span class="media-volume-val" data-media-volume-val>80%</span>
        </div>
      </div>
    </div>
    ${streamUrl ? `<audio preload="auto" playsinline data-media-audio src="${escapeHtml(streamUrl)}"></audio>` : ''}
  </div>`
}

export function safeResourceUrl(value: string, type: WidgetType) {
  const url = value.trim()
  if (!url) return ''
  if ((type === 'image' || type === 'slideshow' || type === 'camera') && /^data:image\/(?:png|jpeg|gif|webp|svg\+xml);/i.test(url)) return url

  try {
    const parsed = new URL(url, 'https://homepiboard.local')
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:' && (type !== 'camera' || parsed.protocol !== 'rtsp:')) return null
    return url
  } catch {
    return null
  }
}

export function resolveCameraDisplayUrl(rawUrl: string, camType?: string): string {
  const url = normalizeCameraUrl(rawUrl, camType)
  if (!url) return ''
  if (camType === 'snapshot') return `/api/camera/snapshot?url=${encodeURIComponent(url)}`
  if (camType === 'rtsp' || camType === 'mjpeg') return `/api/camera/mjpeg?url=${encodeURIComponent(url)}`
  return url
}

export function parseSlideshowUrls(content: string): string[] {
  return content
    .split(/[\r\n]+/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
}

function isSlideshowVideo(url: string) {
  return /\.(?:mp4|webm|ogv|ogg|m4v)(?:[?#]|$)/i.test(url)
}

function frameContent(widget: DashboardWidget) {
  const url = safeResourceUrl(widget.url, widget.type)
  if (url === null) return '<span class="placeholder-icon">!</span><strong>URL nicht erlaubt</strong><span>Bitte HTTP oder HTTPS verwenden.</span>'
  if (!url) return '<span class="placeholder-icon">↗</span><strong>URL fehlt</strong><span>Webseiten-URL eintragen</span>'

  const refreshAttr = widget.refreshIntervalMinutes && widget.refreshIntervalMinutes > 0
    ? ` data-refresh-interval="${widget.refreshIntervalMinutes}"`
    : ''

  return `<div class="frame-container"${refreshAttr}><iframe data-widget-frame src="${escapeHtml(url)}" title="${escapeHtml(widget.title)}" loading="lazy" scrolling="no" referrerpolicy="no-referrer" sandbox="allow-forms allow-popups allow-same-origin allow-scripts"></iframe><div class="frame-status" role="status"><span class="loading-spinner" aria-hidden="true"></span> <span>Widget wird geladen …</span><button type="button" data-reload-frame>Neu laden</button></div></div>`
}

function slideshowContent(widget: DashboardWidget) {
  const rawUrls = parseSlideshowUrls(widget.url)
  const validUrls = rawUrls
    .map((url) => safeResourceUrl(url, 'slideshow'))
    .filter((url): url is string => Boolean(url))

  if (!validUrls.length) {
    return '<span class="placeholder-icon">▨</span><strong>Diashow</strong><span>Bild- oder Video-URLs eintragen (eine pro Zeile)</span>'
  }

  const interval = widget.intervalSeconds || 8
  const slidesHtml = validUrls.map((url, i) => {
    const isVideo = isSlideshowVideo(url)
    return isVideo
      ? `<div class="slideshow-slide slideshow-video-slide ${i === 0 ? 'is-active' : ''}" data-slide-type="video"><video src="${escapeHtml(url)}" aria-label="${escapeHtml(widget.title)} (Video ${i + 1})" muted playsinline preload="metadata"></video></div>`
      : `<div class="slideshow-slide ${i === 0 ? 'is-active' : ''}" style="background-image: url('${escapeHtml(url)}')" data-slide-type="image"><img class="visually-hidden" src="${escapeHtml(url)}" alt="${escapeHtml(widget.title)} (Bild ${i + 1})" /></div>`
  }).join('')

  const indicatorsHtml = validUrls.length > 1
    ? `<div class="slideshow-indicators">${validUrls.map((url, i) => `<span class="slideshow-dot ${i === 0 ? 'is-active' : ''}" aria-label="${isSlideshowVideo(url) ? 'Video' : 'Bild'} ${i + 1}"></span>`).join('')}</div>`
    : ''

  return `<div class="slideshow-container" data-slideshow-widget data-slideshow-interval="${interval}">${slidesHtml}${indicatorsHtml}</div>`
}

function calendarFeedContent(widget: DashboardWidget) {
  return `<div class="calendar-feed" data-calendar-feed data-calendar-widget-id="${escapeHtml(widget.id)}"><div class="calendar-feed-status" role="status">Kalender wird geladen …</div></div>`
}

function eventDateLabel(event: CalendarFeedEvent) {
  const start = new Date(event.start)
  if (event.allDay) return new Intl.DateTimeFormat('de-DE', { weekday: 'short', day: '2-digit', month: '2-digit' }).format(start)
  return new Intl.DateTimeFormat('de-DE', { weekday: 'short', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }).format(start)
}

export function calendarAgendaMarkup(events: CalendarFeedEvent[], now = new Date()) {
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
  const upcoming = events
    .filter((event) => new Date(event.end || event.start).getTime() >= startOfToday)
    .slice(0, 40)
  if (!upcoming.length) return '<div class="calendar-feed-empty" role="status">Keine anstehenden Termine.</div>'

  return `<ol class="calendar-agenda">${upcoming.map((event) => `<li class="calendar-agenda-event"><time datetime="${escapeHtml(event.start)}">${escapeHtml(eventDateLabel(event))}</time><div><strong>${escapeHtml(event.summary)}</strong>${event.location ? `<span>${escapeHtml(event.location)}</span>` : ''}</div></li>`).join('')}</ol>`
}

export function isBuiltInCalendar(type: WidgetType, url: string) {
  return type === 'calendar' && !url.trim()
}

function cameraContent(widget: DashboardWidget) {
  const rawUrl = widget.cameraUrl || widget.url || ''
  if (!rawUrl) {
    return '<div class="camera-empty-state"><span class="placeholder-icon">📷</span><strong>Kamera-Stream / Bild</strong><span>URL in den Widget-Einstellungen hinterlegen</span></div>'
  }
  const url = normalizeCameraUrl(rawUrl, widget.cameraType)
  const isRtsp = url.startsWith('rtsp://')
  const camType = widget.cameraType || (isRtsp ? 'rtsp' : 'snapshot')
  const refreshSec = widget.cameraRefreshSeconds || 5
  const fit = widget.cameraFit || 'cover'
  const displayUrl = resolveCameraDisplayUrl(url, camType)

  if (camType === 'stream' && !isRtsp) {
    return `<div class="camera-container camera-widget-container is-loading" data-camera-widget data-camera-type="stream"><div class="camera-badge"><span class="camera-live-dot"></span> LIVE</div><iframe class="camera-stream-frame" src="${escapeHtml(displayUrl)}" sandbox="allow-scripts allow-same-origin" allow="autoplay; fullscreen" loading="lazy"></iframe><div class="camera-loading-status" role="status" aria-label="Kamera-Stream wird geladen"><span class="loading-spinner loading-spinner-acid" aria-hidden="true"></span> <span>Stream wird geladen …</span></div><div class="camera-offline-msg" role="status"><span class="offline-icon">⚠️</span><strong>Kamera nicht erreichbar</strong><span>Verbindung wird geprüft …</span></div></div>`
  }

  const badgeExtra = camType === 'snapshot' ? ` <span class="camera-refresh-pill">${refreshSec}s</span>` : ''

  return `<div class="camera-container camera-widget-container is-loading" data-camera-widget data-camera-type="${escapeHtml(camType)}" data-camera-url="${escapeHtml(url)}" data-camera-interval="${refreshSec}"><div class="camera-badge"><span class="camera-live-dot"></span> LIVE${badgeExtra}</div><img class="camera-snapshot-img camera-image camera-fit-${escapeHtml(fit)}" style="object-fit: ${escapeHtml(fit)};" src="${escapeHtml(displayUrl)}" alt="${escapeHtml(widget.title || 'Kamera')}" /><div class="camera-loading-status" role="status" aria-label="Kamerabild wird geladen"><span class="loading-spinner loading-spinner-acid" aria-hidden="true"></span> <span>Kamerabild wird geladen …</span></div><div class="camera-offline-msg" role="status"><span class="offline-icon">⚠️</span><strong>Kamera nicht erreichbar</strong><span>Verbindung wird geprüft …</span><button type="button" class="camera-retry-btn" data-action="camera-retry">Erneut versuchen</button></div></div>`
}

function escapeWifiValue(value: string) {
  return value.replace(/([\\\\;,:])/g, '\\\\$1')
}

function qrPayload(widget: DashboardWidget) {
  if (widget.qrKind === 'url') return (widget.url || '').trim()
  const ssid = (widget.qrSsid || '').trim()
  if (!ssid) return ''
  const encryption = widget.qrEncryption === 'WEP' ? 'WEP' : (widget.qrEncryption === 'nopass' ? 'nopass' : 'WPA')
  const password = encryption === 'nopass' ? '' : (widget.qrPassword || '')
  return `WIFI:T:${encryption};S:${escapeWifiValue(ssid)};P:${escapeWifiValue(password)};;`
}

function qrContent(widget: DashboardWidget) {
  const payload = qrPayload(widget)
  if (!payload) return '<div class="qr-empty-state"><span class="placeholder-icon">▦</span><strong>QR-Code einrichten</strong><span>WLAN-Zugang oder Webadresse in den Einstellungen hinterlegen</span></div>'
  const label = widget.qrKind === 'url' ? 'Webseite scannen' : `WLAN: ${(widget.qrSsid || '').trim()}`
  return `<div class="qr-widget-container"><canvas class="qr-code-canvas" data-qr-code="${escapeHtml(payload)}" aria-label="${escapeHtml(label)}"></canvas><span class="qr-code-label">${escapeHtml(label)}</span></div>`
}

function editorDataPreview(label: string) {
  return `<div class="widget-data-empty"><strong>${escapeHtml(label)}</strong><span>Live-Daten werden nach dem Speichern auf dem Display geladen.</span></div>`
}

function rssContent(widget: DashboardWidget, editorPreview = false) {
  if (editorPreview) return editorDataPreview('Nachrichten-Vorschau')
  return `<div class="rss-widget-container" data-rss-widget data-widget-id="${escapeHtml(widget.id)}" data-refresh-minutes="${widget.rssRefreshMinutes || 15}"><div class="widget-loading-status"><span class="loading-spinner" aria-hidden="true"></span> Nachrichten werden geladen …</div></div>`
}

function dwdContent(widget: DashboardWidget, editorPreview = false) {
  if (editorPreview) return editorDataPreview('DWD-Warnungs-Vorschau')
  return `<div class="dwd-widget-container" data-dwd-widget data-widget-id="${escapeHtml(widget.id)}"><div class="widget-loading-status"><span class="loading-spinner" aria-hidden="true"></span> DWD-Warnungen werden geladen …</div></div>`
}

function ioBrokerContent(widget: DashboardWidget, editorPreview = false) {
  if (editorPreview) return editorDataPreview('Smart-Home-Vorschau')
  return `<div class="iobroker-widget-container" data-iobroker-widget data-widget-id="${escapeHtml(widget.id)}" data-refresh-seconds="${widget.iobrokerRefreshSeconds || 15}"><div class="widget-loading-status"><span class="loading-spinner" aria-hidden="true"></span> Smart-Home-Status wird geladen …</div></div>`
}

function clockContent(widget: DashboardWidget) {
  const style = widget.clockStyle === 'analog' ? 'analog' : 'digital'
  const showDate = widget.clockShowDate !== false
  const date = new Date()
  const time = date.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit', hour12: false })
  const formattedDate = date.toLocaleDateString('de-DE', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' })
  const dateMarkup = showDate ? `<time class="clock-widget-date" data-clock-date>${escapeHtml(formattedDate)}</time>` : ''

  if (style === 'analog') {
    return `<div class="clock-widget-container clock-widget-analog" data-clock-widget data-clock-style="analog"><div class="analog-clock-face" role="img" aria-label="${escapeHtml(time)}"><span class="analog-clock-number number-12">12</span><span class="analog-clock-number number-3">3</span><span class="analog-clock-number number-6">6</span><span class="analog-clock-number number-9">9</span><span class="analog-clock-hand analog-clock-hour" data-clock-hour></span><span class="analog-clock-hand analog-clock-minute" data-clock-minute></span><span class="analog-clock-hand analog-clock-second" data-clock-second></span><span class="analog-clock-pin"></span></div>${dateMarkup}</div>`
  }

  return `<div class="clock-widget-container clock-widget-digital" data-clock-widget data-clock-style="digital"><time class="clock-widget-time" data-clock-time>${escapeHtml(time)}</time>${dateMarkup}</div>`
}

export function renderWidgetContent(widget: DashboardWidget, editorPreview = false) {
  if (widget.type === 'calendar') return isBuiltInCalendar(widget.type, widget.url) ? calendarMarkup() : calendarFeedContent(widget)
  if (widget.type === 'text') return `<p class="text-widget-content">${escapeHtml(widget.url || 'Deinen Text hier eintragen')}</p>`
  if (widget.type === 'image') {
    const url = safeResourceUrl(widget.url, widget.type)
    if (url === null) return '<span class="placeholder-icon">!</span><strong>URL nicht erlaubt</strong>'
    return url
      ? `<img class="image-widget-content" src="${escapeHtml(url)}" alt="${escapeHtml(widget.title)}" />`
      : '<span class="placeholder-icon">▧</span><strong>Bild-URL fehlt</strong>'
  }
  if (widget.type === 'slideshow') return slideshowContent(widget)
  if (widget.type === 'waste') return wasteContent(widget)
  if (widget.type === 'media') return mediaContent(widget)
  if (widget.type === 'camera') return cameraContent(widget)
  if (widget.type === 'qr') return qrContent(widget)
  if (widget.type === 'rss') return rssContent(widget, editorPreview)
  if (widget.type === 'dwd') return dwdContent(widget, editorPreview)
  if (widget.type === 'iobroker') return ioBrokerContent(widget, editorPreview)
  if (widget.type === 'clock') return clockContent(widget)
  return frameContent(widget)
}

export function renderSlideshowCrudList(urls: string[]): string {
  if (urls.length === 0) {
    return '<div class="slideshow-empty-state">Noch keine Medien hinzugefügt. Lade oben Bilder oder Videos hoch (max. 10) oder füge URLs ein.</div>'
  }
  return urls.map((url, i) => {
    let displayName = url
    try {
      const parsed = new URL(url, 'http://localhost')
      displayName = parsed.pathname.split('/').filter(Boolean).pop() || url
    } catch {
      displayName = url.slice(0, 30)
    }
    const isVideo = isSlideshowVideo(url)
    return `<div class="slideshow-image-item" data-index="${i}">
      <span class="image-order">#${i + 1}</span>
      ${isVideo ? '<span class="image-thumb slideshow-video-thumb" aria-label="Video">▶</span>' : `<img class="image-thumb" src="${escapeHtml(url)}" alt="Bild ${i + 1}" loading="lazy" onerror="this.style.opacity='0.3'" />`}
      <span class="image-name" title="${escapeHtml(url)}">${escapeHtml(displayName)}</span>
      <div class="image-item-actions">
        <button type="button" class="icon-button" data-action="slide-up" data-index="${i}" title="Nach oben" ${i === 0 ? 'disabled' : ''}>↑</button>
        <button type="button" class="icon-button" data-action="slide-down" data-index="${i}" title="Nach unten" ${i === urls.length - 1 ? 'disabled' : ''}>↓</button>
        <button type="button" class="icon-button danger-button" data-action="slide-delete" data-index="${i}" title="Bild löschen"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg></button>
      </div>
    </div>`
  }).join('')
}

function editorMarkup(widget: DashboardWidget, index: number) {
  const widgetIdToken = [...widget.id].map((character) => character.codePointAt(0)!.toString(36)).join('-') || 'empty'
  const controlId = `widget-editor-${widgetIdToken}`
  const urlPlaceholder = widget.type === 'text'
    ? 'Text eingeben'
    : widget.type === 'slideshow'
      ? 'https://example.com/bild.jpg\nhttps://example.com/video.mp4'
      : 'https://example.com'
  const urlLabel = widget.type === 'slideshow' ? 'Bild- und Video-URLs (eine pro Zeile)' : 'Inhalt / URL'

  const extraSettingField = widget.type === 'web'
    ? `<label class="refresh-field" for="${controlId}-refresh">Webseite automatisch neu laden<span>Intervall in Minuten (0 = aus)</span><input id="${controlId}-refresh" data-field="refreshIntervalMinutes" type="number" min="0" max="1440" value="${widget.refreshIntervalMinutes || 0}" /></label>`
    : widget.type === 'slideshow'
      ? `<label class="interval-field" for="${controlId}-interval">Wechsel<span>in Sekunden</span><input id="${controlId}-interval" data-field="intervalSeconds" type="number" min="2" max="3600" value="${widget.intervalSeconds || 8}" /></label>`
      : ''

  const slideshowUrls = widget.type === 'slideshow' ? parseSlideshowUrls(widget.url) : []

  return `<article class="widget-editor" data-widget-id="${escapeHtml(widget.id)}" data-columns="${widget.columns}" data-rows="${widget.rows}" ${widget.breakBefore ? 'data-break-before="true"' : ''} style="--widget-columns: ${widget.columns}; --widget-rows: ${widget.rows}">
    <header class="widget-card-header">
      <button class="drag-handle" type="button" draggable="true" aria-label="Widget ${index + 1} anordnen" title="Widget verschieben (anfassen und ziehen)">⠿</button>
      <div class="widget-card-title"><span class="widget-number">#${index + 1}</span><strong data-editor-title>${escapeHtml(widget.title)}</strong></div>
      <span class="type-badge" data-type-badge>${typeLabels[widget.type]}</span>
      <span class="dimension-label" id="${controlId}-dimensions" data-dimension-label aria-live="polite" aria-atomic="true">${widget.columns} × ${widget.rows}</span>
      <div class="widget-card-actions">
        <button class="icon-button toggle-editor" type="button" data-action="toggle" aria-expanded="false" aria-controls="${controlId}-dialog" title="Einstellungen bearbeiten (Typ, Titel, URL)">⚙</button>
        <button class="icon-button" type="button" data-action="move-left" aria-label="Widget nach links verschieben" title="Nach links">←</button>
        <button class="icon-button" type="button" data-action="move-right" aria-label="Widget nach rechts verschieben" title="Nach rechts">→</button>
        <button class="icon-button" type="button" data-action="move-up" aria-label="Widget eine Zeile nach oben verschieben" title="Zeile nach oben">↑</button>
        <button class="icon-button" type="button" data-action="move-down" aria-label="Widget eine Zeile nach unten verschieben" title="Zeile nach unten">↓</button>
        <button class="icon-button" type="button" data-action="duplicate" aria-label="Widget duplizieren" title="Duplizieren">⧉</button>
        <button class="icon-button danger-button" type="button" data-action="remove" aria-label="Widget löschen" title="Widget löschen"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg></button>
      </div>
    </header>
    <div class="widget-card-body" id="${controlId}-body">
      <div class="widget-preview${widget.showTitle ? ' has-title' : ''}" data-widget-preview aria-label="Vorschau ${escapeHtml(widget.title)}">
        <div class="widget-preview-content" data-widget-preview-content>
          ${widget.showTitle ? `<header class="kiosk-widget-header preview-header"><h2 class="kiosk-widget-title">${escapeHtml(widget.title)}</h2></header>` : ''}
          <div class="iframe-placeholder">${renderWidgetContent(widget, true)}</div>
        </div>
      </div>
    </div>
    <div class="widget-resize-overlay" data-resize-overlay aria-hidden="true">
      <div class="widget-resize-overlay-badge">
        <span class="widget-resize-overlay-size" data-overlay-size>${widget.columns} × ${widget.rows}</span>
        <span class="widget-resize-overlay-label">Spalten × Zeilen</span>
      </div>
    </div>
    <button class="widget-resize-handle" type="button" data-resize-handle aria-label="Widgetgröße ziehen. Pfeiltasten ändern Breite und Höhe." aria-describedby="${controlId}-dimensions" title="Ecke ziehen, um Größe anzupassen (Breite &amp; Höhe)">
      <output class="widget-resize-readout" data-resize-readout aria-hidden="true">${widget.columns} × ${widget.rows}</output>
      <svg class="resize-handle-icon" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="12" y1="2" x2="2" y2="12"/><line x1="12" y1="6" x2="6" y2="12"/><line x1="12" y1="10" x2="10" y2="12"/></svg>
    </button>
    <dialog class="widget-dialog" id="${controlId}-dialog" data-widget-dialog>
      <div class="dialog-content">
        <div class="dialog-heading">
          <div><span class="widget-kicker">Widget ${index + 1}</span><h2 data-dialog-title>${escapeHtml(widget.title)}</h2></div>
          <button class="close-button" type="button" data-action="close-dialog" aria-label="Schließen">×</button>
        </div>
        <div class="dialog-form-fields">
          <label for="${controlId}-type">Typ<select id="${controlId}-type" data-field="type">
            <option value="web" ${widget.type === 'web' ? 'selected' : ''}>Webseite</option>
            <option value="calendar" ${widget.type === 'calendar' ? 'selected' : ''}>Kalender</option>
            <option value="text" ${widget.type === 'text' ? 'selected' : ''}>Text</option>
            <option value="image" ${widget.type === 'image' ? 'selected' : ''}>Bild</option>
            <option value="slideshow" ${widget.type === 'slideshow' ? 'selected' : ''}>Diashow</option>
            <option value="waste" ${widget.type === 'waste' ? 'selected' : ''}>Müllkalender</option>
            <option value="media" ${widget.type === 'media' ? 'selected' : ''}>Radio (Live-Stream)</option>
            <option value="camera" ${widget.type === 'camera' ? 'selected' : ''}>Kamera (Live / Snapshot)</option>
            <option value="qr" ${widget.type === 'qr' ? 'selected' : ''}>QR-Code (WLAN / Webseite)</option>
            <option value="rss" ${widget.type === 'rss' ? 'selected' : ''}>Nachrichten-Ticker (RSS)</option>
            <option value="dwd" ${widget.type === 'dwd' ? 'selected' : ''}>DWD-Wetterwarnungen</option>
            <option value="iobroker" ${widget.type === 'iobroker' ? 'selected' : ''}>Smart Home (ioBroker)</option>
            <option value="clock" ${widget.type === 'clock' ? 'selected' : ''}>Große Uhr</option>
          </select></label>
          <label for="${controlId}-title">Titel<input id="${controlId}-title" data-field="title" value="${escapeHtml(widget.title)}" maxlength="30" /></label>
          <label class="content-field checkbox-label" for="${controlId}-show-title"><input type="checkbox" id="${controlId}-show-title" data-field="showTitle" ${widget.showTitle ? 'checked' : ''} /><span>Titel in der Anzeige anzeigen</span></label>
          ${widget.type === 'waste' ? `
          <label class="content-field" for="${controlId}-waste-url"><span>iCal-Abo / Webcal URL (vom Landratsamt / Entsorger)</span><input type="text" id="${controlId}-waste-url" data-field="url" value="${escapeHtml(widget.url)}" placeholder="https://.../abfall.ics oder webcal://..." /></label>
          <div class="calendar-url-preview" data-calendar-preview role="status" aria-live="polite">Vorschau wird nach Eingabe der URL geladen.</div>
          <div class="content-field upload-field">
            <label class="upload-zone" for="${controlId}-ics-upload">
              <input type="file" id="${controlId}-ics-upload" data-action="upload-ics" accept=".ics,text/calendar" style="display: none;" />
              <span class="upload-btn">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                <span>📂 .ics-Datei importieren (vom Landratsamt / PC)</span>
              </span>
              <span class="upload-status" data-upload-status aria-live="polite"></span>
            </label>
          </div>
          <label class="content-field" for="${controlId}-waste"><span data-content-label>Abholtermine (aus .ics oder manuell)</span><textarea id="${controlId}-waste" data-field="wasteItems" rows="5" placeholder="Restmüll: In 2 Tagen&#10;Biomüll: Donnerstag&#10;Gelber Sack: 2026-10-02&#10;Papiermüll: In 10 Tagen">${escapeHtml(widget.wasteItems || '')}</textarea></label>
          <p class="editor-field-hint">💡 Entweder Webcal-URL deines Landratsamtes eintragen (synchronisiert live) oder heruntergeladene .ics-Datei direkt hochladen.</p>
          ` : widget.type === 'media' ? `
          <div class="media-form-group">
            <label for="${controlId}-media-preset">Deutscher Radiosender
              <select id="${controlId}-media-preset" data-action="radio-preset">
                ${GERMAN_RADIO_STATIONS.map((st) => {
                  const isSelected = (widget.url === st.streamUrl) || (!widget.url && st.id === '1live')
                  return `<option value="${st.id}" data-url="${escapeHtml(st.streamUrl)}" data-name="${escapeHtml(st.name)}" data-slogan="${escapeHtml(st.slogan)}" ${isSelected ? 'selected' : ''}>${escapeHtml(st.name)} (${escapeHtml(st.category)} - ${escapeHtml(st.slogan)})</option>`
                }).join('')}
              </select>
            </label>
            <label class="content-field" for="${controlId}-media-url">
              <span>Stream-URL (Live-Audio Stream)</span>
              <input type="url" id="${controlId}-media-url" data-field="url" value="${escapeHtml(widget.url || '')}" placeholder="https://...stream.mp3" />
            </label>
            <div class="grid-2-cols" style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
              <label for="${controlId}-media-title">Sender-Name / Titel
                <input id="${controlId}-media-title" data-field="mediaTitle" value="${escapeHtml(widget.mediaTitle || '')}" placeholder="z. B. 1LIVE" />
              </label>
              <label for="${controlId}-media-artist">Zusatztext / Slogan
                <input id="${controlId}-media-artist" data-field="mediaArtist" value="${escapeHtml(widget.mediaArtist || '')}" placeholder="z. B. WDR - Eins Live" />
              </label>
            </div>
            <div class="media-actions-bar" style="display:flex;align-items:center;gap:12px;margin-top:6px;">
              <button type="button" class="secondary-button" data-action="test-radio-stream" style="display:inline-flex;align-items:center;gap:6px;padding:6px 12px;font-size:0.8rem;">
                <span class="preview-play-icon">▶</span> <span>Sender antesten</span>
              </button>
              <span class="editor-field-status" data-radio-test-status style="font-size:0.8rem;color:var(--muted);"></span>
            </div>
            <label class="content-field checkbox-label" for="${controlId}-media-playing" style="margin-top:8px;">
              <input type="checkbox" id="${controlId}-media-playing" data-field="mediaPlaying" ${widget.mediaPlaying !== false ? 'checked' : ''} />
              <span>Autoplay / Sofort abspielen bei Start</span>
            </label>
            <input type="hidden" id="${controlId}-media-album" data-field="mediaAlbum" value="${escapeHtml(widget.mediaAlbum || '')}" />
            <input type="hidden" id="${controlId}-media-cover" data-field="mediaCoverUrl" value="${escapeHtml(widget.mediaCoverUrl || '')}" />
          </div>
          <p class="editor-field-hint">💡 Wähle einen der beliebtesten deutschen Sender aus. Stream-URL und Sender-Details werden automatisch ausgefüllt und die Tonausgabe erfolgt direkt über den Lautsprecher bzw. Monitor.</p>
          ` : widget.type === 'camera' ? `
          <div class="camera-form-group">
            <label class="content-field" for="${controlId}-camera-url">
              <span>Kamera-URL (RTSP-Stream, Snapshot-Bild oder MJPEG/Web-Stream)</span>
              <input type="text" id="${controlId}-camera-url" data-field="cameraUrl" value="${escapeHtml(widget.cameraUrl || widget.url || '')}" placeholder="rtsp://192.168.1.100:554/stream, http://... oder https://..." />
            </label>
            <div class="grid-3-cols" style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;">
              <label for="${controlId}-camera-refresh">Aktualisierung
                <input type="number" id="${controlId}-camera-refresh" data-field="cameraRefreshSeconds" min="1" max="3600" value="${widget.cameraRefreshSeconds || 5}" />
                <small style="font-size:0.7rem;color:var(--muted);">in Sekunden</small>
              </label>
              <label for="${controlId}-camera-type">Kameratyp
                <select id="${controlId}-camera-type" data-field="cameraType">
                  <option value="snapshot" ${widget.cameraType === 'snapshot' || (!widget.cameraType && !widget.cameraUrl?.startsWith('rtsp://') && !widget.url?.startsWith('rtsp://') && !widget.cameraUrl?.includes('/av_stream/') && !widget.url?.includes('/av_stream/')) ? 'selected' : ''}>Snapshot (Auto-Reload)</option>
                  <option value="rtsp" ${widget.cameraType === 'rtsp' || (!widget.cameraType && (widget.cameraUrl?.startsWith('rtsp://') || widget.url?.startsWith('rtsp://') || widget.cameraUrl?.includes('/av_stream/') || widget.url?.includes('/av_stream/'))) ? 'selected' : ''}>RTSP Live-Stream</option>
                  <option value="mjpeg" ${widget.cameraType === 'mjpeg' ? 'selected' : ''}>MJPEG Live-Stream</option>
                  <option value="stream" ${widget.cameraType === 'stream' ? 'selected' : ''}>Webseite / Iframe Stream</option>
                </select>
              </label>
              <label for="${controlId}-camera-fit">Bildanpassung
                <select id="${controlId}-camera-fit" data-field="cameraFit">
                  <option value="cover" ${widget.cameraFit !== 'contain' ? 'selected' : ''}>Ausfüllen (Cover)</option>
                  <option value="contain" ${widget.cameraFit === 'contain' ? 'selected' : ''}>Ganzes Bild (Contain)</option>
                </select>
              </label>
            </div>
            <p class="editor-field-hint">💡 Unterstützt RTSP-Streams (z.B. rtsp://192.168.1.50:554/live oder /av_stream/ch0), IP-Kameras, Webcams, MJPEG-Streams und öffentliche Webcams.</p>
          </div>
          ` : widget.type === 'qr' ? `
          <div class="qr-form-group" data-qr-fields data-qr-kind="${widget.qrKind === 'url' ? 'url' : 'wifi'}">
            <label for="${controlId}-qr-kind">QR-Code erstellen für
              <select id="${controlId}-qr-kind" data-field="qrKind">
                <option value="wifi" ${widget.qrKind !== 'url' ? 'selected' : ''}>WLAN</option>
                <option value="url" ${widget.qrKind === 'url' ? 'selected' : ''}>Webseite</option>
              </select>
            </label>
            <div class="qr-wifi-fields">
              <label for="${controlId}-qr-ssid">WLAN-Name (SSID)<input id="${controlId}-qr-ssid" data-field="qrSsid" value="${escapeHtml(widget.qrSsid || '')}" maxlength="128" placeholder="z. B. MeinWLAN" /></label>
              <label for="${controlId}-qr-password">WLAN-Passwort<input id="${controlId}-qr-password" data-field="qrPassword" type="password" value="${escapeHtml(widget.qrPassword || '')}" maxlength="128" placeholder="WLAN-Passwort" /></label>
              <label for="${controlId}-qr-encryption">Verschlüsselung
                <select id="${controlId}-qr-encryption" data-field="qrEncryption">
                  <option value="WPA" ${widget.qrEncryption !== 'WEP' && widget.qrEncryption !== 'nopass' ? 'selected' : ''}>WPA / WPA2 / WPA3</option>
                  <option value="WEP" ${widget.qrEncryption === 'WEP' ? 'selected' : ''}>WEP</option>
                  <option value="nopass" ${widget.qrEncryption === 'nopass' ? 'selected' : ''}>Offenes WLAN (kein Passwort)</option>
                </select>
              </label>
            </div>
            <div class="qr-url-fields">
              <label class="content-field" for="${controlId}-url"><span>Webadresse</span><input type="url" id="${controlId}-url" data-field="url" value="${escapeHtml(widget.url)}" placeholder="https://example.com" /></label>
            </div>
          </div>
          <p class="editor-field-hint">💡 Der QR-Code wird direkt auf dem Display erzeugt. WLAN-Zugangsdaten werden nicht an einen externen Dienst übertragen.</p>
          ` : widget.type === 'rss' ? `
          <div class="rss-form-group">
            <label for="${controlId}-rss-feed">Nachrichtenquelle
              <select id="${controlId}-rss-feed" data-field="rssFeed">
                <option value="tagesschau" ${widget.rssFeed === 'tagesschau' ? 'selected' : ''}>Tagesschau – Alle Meldungen</option>
                <option value="spiegel" ${widget.rssFeed === 'spiegel' ? 'selected' : ''}>DER SPIEGEL – Schlagzeilen</option>
                <option value="heise" ${widget.rssFeed === 'heise' ? 'selected' : ''}>heise online – Technik</option>
                <option value="custom" ${widget.rssFeed && !['tagesschau', 'spiegel', 'heise'].includes(widget.rssFeed) ? 'selected' : ''}>Eigener RSS-Feed</option>
              </select>
            </label>
            <label class="content-field" for="${controlId}-rss-custom"><span>Eigene RSS-URL (nur bei „Eigener RSS-Feed“)</span><input type="url" id="${controlId}-rss-custom" data-field="rssCustomUrl" value="${escapeHtml(widget.rssFeed && !['tagesschau', 'spiegel', 'heise'].includes(widget.rssFeed) ? widget.rssFeed : '')}" placeholder="https://example.com/feed.xml" /></label>
            <label for="${controlId}-rss-refresh">Aktualisierung <input id="${controlId}-rss-refresh" data-field="rssRefreshMinutes" type="number" min="1" max="1440" value="${widget.rssRefreshMinutes || 15}" /> <small>Minuten</small></label>
          </div>
          <p class="editor-field-hint">💡 Drei deutschsprachige Quellen sind direkt auswählbar. Alternativ kannst du einen öffentlichen HTTPS-RSS- oder Atom-Feed eintragen.</p>
          ` : widget.type === 'dwd' ? `
          <div class="dwd-form-group">
            <label class="content-field" for="${controlId}-dwd-region"><span>DWD-Warngebiet</span><input id="${controlId}-dwd-region" data-field="dwdRegion" value="${escapeHtml(widget.dwdRegion || '')}" placeholder="z. B. Köln, München oder Landkreis" maxlength="120" /></label>
          </div>
          <p class="editor-field-hint">💡 Suche nach dem Namen des DWD-Warngebiets. Bleibt das Feld leer, wird dein eingestellter Display-Standort verwendet.</p>
          ` : widget.type === 'iobroker' ? `
          <div class="iobroker-form-group">
            <label class="content-field" for="${controlId}-iobroker-url"><span>ioBroker Simple API URL</span><input type="url" id="${controlId}-iobroker-url" data-field="iobrokerUrl" value="${escapeHtml(widget.iobrokerUrl || '')}" placeholder="http://192.168.1.20:8087" /></label>
            <label class="content-field" for="${controlId}-iobroker-states"><span>Datenpunkte (eine Zeile: Anzeige | Datenpunkt-ID)</span><textarea id="${controlId}-iobroker-states" data-field="iobrokerStates" rows="5" placeholder="Haustür | hm-rpc.0.12345678.1.STATE&#10;Wohnzimmer Licht | hm-rpc.0.12345678.1.LEVEL">${escapeHtml(widget.iobrokerStates || '')}</textarea><small class="editor-field-hint">Optional eine Bezeichnung vor die Datenpunkt-ID setzen und beides mit <code>|</code> trennen. Ohne Bezeichnung wird der letzte Teil der ID angezeigt.</small></label>
            <label for="${controlId}-iobroker-refresh">Aktualisierung <input id="${controlId}-iobroker-refresh" data-field="iobrokerRefreshSeconds" type="number" min="5" max="3600" value="${widget.iobrokerRefreshSeconds || 15}" /> <small>Sekunden</small></label>
          </div>
          <p class="editor-field-hint">💡 Benötigt den ioBroker-Adapter „Simple API“ (standardmäßig Port 8087) im lokalen Netzwerk. HomePiBoard liest nur die hier eingetragenen Datenpunkte.</p>
          ` : widget.type === 'clock' ? `
          <div class="clock-form-group">
            <label for="${controlId}-clock-style">Darstellung
              <select id="${controlId}-clock-style" data-field="clockStyle">
                <option value="digital" ${widget.clockStyle !== 'analog' ? 'selected' : ''}>Digital</option>
                <option value="analog" ${widget.clockStyle === 'analog' ? 'selected' : ''}>Analog</option>
              </select>
            </label>
            <label class="content-field checkbox-label" for="${controlId}-clock-date"><input type="checkbox" id="${controlId}-clock-date" data-field="clockShowDate" ${widget.clockShowDate !== false ? 'checked' : ''} /><span>Datum anzeigen</span></label>
          </div>
          <p class="editor-field-hint">💡 Die Uhr übernimmt automatisch die Uhrzeit des Displays und aktualisiert sich jede Sekunde.</p>
          ` : `
          ${(widget.type === 'image' || widget.type === 'slideshow') ? `<div class="content-field upload-field"><label class="upload-zone" for="${controlId}-upload"><input type="file" id="${controlId}-upload" data-action="upload" accept="${widget.type === 'slideshow' ? 'image/png,image/jpeg,image/webp,image/gif,image/svg+xml,video/mp4,video/x-m4v,video/webm,video/ogg,.m4v,.ogv,.ogg' : 'image/png,image/jpeg,image/webp,image/gif,image/svg+xml'}" ${widget.type === 'slideshow' ? 'multiple' : ''} style="display: none;" /><span class="upload-btn"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2-2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg><span>${widget.type === 'slideshow' ? 'Bilder &amp; Videos hochladen (max. 10 Medien; Bilder 5 MB, Videos 100 MB)' : 'Bild hochladen (max. 5 MB)'}</span></span><span class="upload-status" data-upload-status aria-live="polite"></span></label></div>` : ''}
          ${widget.type === 'image' && widget.url ? `
          <div class="single-image-item" data-single-image-item>
            <img class="single-image-thumb" src="${escapeHtml(widget.url)}" alt="Aktuelles Bild" onerror="this.style.opacity='0.3'" />
            <span class="single-image-name" title="${escapeHtml(widget.url)}">${escapeHtml(widget.url)}</span>
            <button type="button" class="icon-button danger-button" data-action="clear-image" title="Bild entfernen"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg></button>
          </div>
          ` : ''}
          ${widget.type === 'slideshow' ? `
          <div class="slideshow-crud-section" data-slideshow-crud>
            <div class="slideshow-crud-header">
              <span class="slideshow-count-badge" data-slideshow-count>Medien (${slideshowUrls.length} / 10)</span>
            </div>
            <div class="slideshow-crud-list" data-slideshow-list>
              ${renderSlideshowCrudList(slideshowUrls)}
            </div>
            <div class="slideshow-add-url-row">
              <input type="url" class="slideshow-url-input" data-slideshow-url-input placeholder="Bild- oder Video-URL" />
              <button type="button" class="slideshow-add-url-btn" data-action="add-slideshow-url">+ URL hinzufügen</button>
            </div>
          </div>
          <details class="raw-urls-details">
            <summary>URLs manuell bearbeiten (Textform)</summary>
            <label class="content-field" for="${controlId}-url"><span data-content-label>${urlLabel}</span><textarea id="${controlId}-url" data-field="url" rows="3" placeholder="${urlPlaceholder}">${escapeHtml(widget.url)}</textarea></label>
          </details>
          ` : `
          <label class="content-field" for="${controlId}-url"><span data-content-label>${urlLabel}</span><textarea id="${controlId}-url" data-field="url" rows="3" placeholder="${urlPlaceholder}">${escapeHtml(widget.url)}</textarea></label>
          `}
          ${extraSettingField}
          `}
          <label class="content-field checkbox-label" for="${controlId}-break"><input type="checkbox" id="${controlId}-break" data-field="breakBefore" ${widget.breakBefore ? 'checked' : ''} /><span>In neuer Zeile beginnen (unterhalb vorheriger Widgets)</span></label>
          <input type="hidden" id="${controlId}-columns" data-field="columns" value="${widget.columns}" />
          <input type="hidden" id="${controlId}-rows" data-field="rows" value="${widget.rows}" />
        </div>
        <div class="dialog-actions">
          <button class="dialog-delete-btn danger-button" type="button" data-action="remove-dialog" title="Widget löschen"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg><span>Widget löschen</span></button>
          <button class="secondary-button" type="button" data-action="close-dialog">Abbrechen</button>
          <button class="save-button" type="button" data-action="save-dialog">Fertig</button>
        </div>
      </div>
    </dialog>
  </article>`
}

export function renderWidget(widget: DashboardWidget, editable = false, index = 0) {
  if (editable) return editorMarkup(widget, index)

  const colStyle = widget.breakBefore ? `grid-column: 1 / span ${widget.columns};` : `grid-column: span ${widget.columns};`
  const titleHeader = widget.showTitle
    ? `<header class="kiosk-widget-header"><h2 class="kiosk-widget-title">${escapeHtml(widget.title)}</h2></header>`
    : `<h2 class="visually-hidden">${escapeHtml(widget.title)}</h2>`
  return `<article class="widget kiosk-widget${widget.showTitle ? ' has-title' : ''}" ${widget.breakBefore ? 'data-break-before="true"' : ''} style="${colStyle} grid-row: span ${widget.rows};" aria-label="${escapeHtml(widget.title)}">${titleHeader}<div class="iframe-placeholder">${renderWidgetContent(widget)}</div></article>`
}

export function widgetTypeLabel(type: WidgetType) {
  return typeLabels[type]
}

export function bindQrWidgets(root: ParentNode = document) {
  root.querySelectorAll<HTMLCanvasElement>('[data-qr-code]').forEach((canvas) => {
    if (canvas.dataset.qrBound === 'true') return
    canvas.dataset.qrBound = 'true'
    const payload = canvas.dataset.qrCode || ''
    if (!payload) return
    const container = canvas.closest<HTMLElement>('.qr-widget-container')
    const sizeToContainer = () => {
      if (!container) return
      const labelHeight = container.querySelector<HTMLElement>('.qr-code-label')?.offsetHeight || 0
      const size = Math.max(64, Math.floor(Math.min(container.clientWidth * 0.9, container.clientHeight - labelHeight - 28)))
      canvas.style.width = `${size}px`
      canvas.style.height = `${size}px`
    }
    sizeToContainer()
    if (typeof ResizeObserver !== 'undefined' && container) {
      new ResizeObserver(sizeToContainer).observe(container)
    }
    void QRCode.toCanvas(canvas, payload, {
      errorCorrectionLevel: 'M',
      margin: 1,
      width: 512,
      color: { dark: '#f4f6ef', light: '#121411' },
    }).catch(() => {
      canvas.replaceWith(Object.assign(document.createElement('span'), { className: 'qr-error-state', textContent: 'QR-Code konnte nicht erstellt werden.' }))
    })
  })
}

function widgetError(container: HTMLElement, message: string) {
  container.innerHTML = `<div class="widget-data-error">⚠️ ${escapeHtml(message)}</div>`
}

export function bindRssWidgets(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('[data-rss-widget]').forEach((container) => {
    if (container.dataset.bound === 'true') return
    container.dataset.bound = 'true'
    const widgetId = container.dataset.widgetId || ''
    const load = async () => {
      try {
        const response = await fetch(`/api/rss/${encodeURIComponent(widgetId)}`, { cache: 'no-store' })
        const data = await response.json() as { items?: Array<{ title: string; description: string; published: string }>; error?: string }
        if (!response.ok) throw new Error(data.error || 'Nachrichten konnten nicht geladen werden.')
        const items = (data.items || []).slice(0, 5)
        container.innerHTML = items.length
          ? `<div class="rss-list">${items.map((item) => `<article class="rss-item"><strong>${escapeHtml(item.title)}</strong>${item.description ? `<span>${escapeHtml(item.description)}</span>` : ''}</article>`).join('')}</div>`
          : '<div class="widget-data-empty">Keine aktuellen Meldungen.</div>'
      } catch (error) { widgetError(container, error instanceof Error ? error.message : 'Nachrichten nicht erreichbar.') }
    }
    void load()
    window.setInterval(() => void load(), Math.max(1, Number(container.dataset.refreshMinutes) || 15) * 60_000)
  })
}

export function bindDwdWidgets(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('[data-dwd-widget]').forEach((container) => {
    if (container.dataset.bound === 'true') return
    container.dataset.bound = 'true'
    const widgetId = container.dataset.widgetId || ''
    const load = async () => {
      try {
        const response = await fetch(`/api/dwd/${encodeURIComponent(widgetId)}`, { cache: 'no-store' })
        const data = await response.json() as { warnings?: Array<{ headline: string; event: string; severity: string; description: string; expires: string }>; region?: string; error?: string }
        if (!response.ok) throw new Error(data.error || 'DWD-Warnungen konnten nicht geladen werden.')
        const warnings = data.warnings || []
        container.innerHTML = warnings.length
          ? `<div class="dwd-list">${warnings.slice(0, 3).map((warning) => `<article class="dwd-warning severity-${escapeHtml(warning.severity.toLowerCase())}"><strong>${escapeHtml(warning.headline || warning.event)}</strong><span>${escapeHtml(warning.description || warning.event)}</span></article>`).join('')}</div>`
          : `<div class="widget-data-empty">✓ Keine DWD-Warnungen${data.region ? ` für ${escapeHtml(data.region)}` : ''}.</div>`
      } catch (error) { widgetError(container, error instanceof Error ? error.message : 'DWD nicht erreichbar.') }
    }
    void load()
    window.setInterval(() => void load(), 10 * 60_000)
  })
}

export function bindIoBrokerWidgets(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('[data-iobroker-widget]').forEach((container) => {
    if (container.dataset.bound === 'true') return
    container.dataset.bound = 'true'
    const widgetId = container.dataset.widgetId || ''
    const load = async () => {
      try {
        const response = await fetch(`/api/iobroker/${encodeURIComponent(widgetId)}`, { cache: 'no-store' })
        const data = await response.json() as { states?: Array<{ label: string; value: string; updated: number }>; refreshSeconds?: number; error?: string }
        if (!response.ok) throw new Error(data.error || 'ioBroker nicht erreichbar.')
        const states = data.states || []
        container.innerHTML = states.length
          ? `<div class="iobroker-state-list">${states.map((state) => `<div class="iobroker-state"><span>${escapeHtml(state.label)}</span><strong>${escapeHtml(state.value)}</strong></div>`).join('')}</div>`
          : '<div class="widget-data-empty">Keine Datenpunkte eingerichtet.</div>'
      } catch (error) { widgetError(container, error instanceof Error ? error.message : 'ioBroker nicht erreichbar.') }
    }
    void load()
    window.setInterval(() => void load(), Math.max(5, Number(container.dataset.refreshSeconds) || 15) * 1000)
  })
}

export function bindClockWidgets(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('[data-clock-widget]').forEach((container) => {
    if (container.dataset.clockBound === 'true') return
    container.dataset.clockBound = 'true'
    const style = container.dataset.clockStyle || 'digital'
    const timeElement = container.querySelector<HTMLElement>('[data-clock-time]')
    const dateElement = container.querySelector<HTMLElement>('[data-clock-date]')
    const hourHand = container.querySelector<HTMLElement>('[data-clock-hour]')
    const minuteHand = container.querySelector<HTMLElement>('[data-clock-minute]')
    const secondHand = container.querySelector<HTMLElement>('[data-clock-second]')

    const update = () => {
      const now = new Date()
      if (style === 'digital' && timeElement) {
        timeElement.textContent = now.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit', hour12: false })
      }
      if (dateElement) {
        dateElement.textContent = now.toLocaleDateString('de-DE', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' })
      }
      if (style === 'analog') {
        const seconds = now.getSeconds() + now.getMilliseconds() / 1000
        const minutes = now.getMinutes() + seconds / 60
        const hours = (now.getHours() % 12) + minutes / 60
        if (hourHand) hourHand.style.transform = `rotate(${hours * 30}deg)`
        if (minuteHand) minuteHand.style.transform = `rotate(${minutes * 6}deg)`
        if (secondHand) secondHand.style.transform = `rotate(${seconds * 6}deg)`
      }
    }

    update()
    window.setInterval(update, 1000)
  })
}

export function bindWidgetFrames(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('.frame-container').forEach((container) => {
    if (container.dataset.frameBound === 'true') return
    container.dataset.frameBound = 'true'
    const frame = container.querySelector<HTMLIFrameElement>('[data-widget-frame]')
    const reload = container.querySelector<HTMLButtonElement>('[data-reload-frame]')
    if (!frame || !reload) return

    let timer = 0
    const startLoading = () => {
      window.clearTimeout(timer)
      container.classList.remove('is-loaded', 'is-slow')
      timer = window.setTimeout(() => container.classList.add('is-slow'), 8000)
    }
    const markLoaded = () => {
      window.clearTimeout(timer)
      container.classList.add('is-loaded')
      container.classList.remove('is-slow')
    }

    frame.addEventListener('load', markLoaded)
    reload.addEventListener('click', () => {
      startLoading()
      frame.src = frame.src
    })
    startLoading()

    const refreshIntervalMinutes = Number(container.dataset.refreshInterval) || 0
    if (refreshIntervalMinutes > 0) {
      window.setInterval(() => {
        startLoading()
        frame.src = frame.src
      }, refreshIntervalMinutes * 60 * 1000)
    }
  })

  root.querySelectorAll<HTMLElement>('[data-slideshow-widget]').forEach((container) => {
    if (container.dataset.slideshowBound === 'true') return
    container.dataset.slideshowBound = 'true'
    const slides = container.querySelectorAll<HTMLElement>('.slideshow-slide')
    const dots = container.querySelectorAll<HTMLElement>('.slideshow-dot')
    const intervalSeconds = Math.max(2, Number(container.dataset.slideshowInterval) || 8)
    let currentIndex = 0
    let timer = 0
    const activate = (index: number) => {
      window.clearTimeout(timer)
      const previousVideo = slides[currentIndex]?.querySelector('video')
      if (previousVideo) {
        previousVideo.onended = null
        previousVideo.onerror = null
        previousVideo.pause()
        previousVideo.currentTime = 0
      }
      slides[currentIndex]?.classList.remove('is-active')
      dots[currentIndex]?.classList.remove('is-active')
      currentIndex = index
      slides[currentIndex]?.classList.add('is-active')
      dots[currentIndex]?.classList.add('is-active')
      const video = slides[currentIndex]?.querySelector('video')
      if (video) {
        const videoIndex = currentIndex
        video.onended = () => activate((videoIndex + 1) % slides.length)
        video.onerror = () => activate((videoIndex + 1) % slides.length)
        void video.play().catch(() => {
          if (currentIndex !== videoIndex) return
          window.clearTimeout(timer)
          timer = window.setTimeout(() => activate((videoIndex + 1) % slides.length), intervalSeconds * 1000)
        })
      } else if (slides.length > 1) {
        window.clearTimeout(timer)
        timer = window.setTimeout(() => activate((currentIndex + 1) % slides.length), intervalSeconds * 1000)
      }
    }
    activate(0)
  })

  root.querySelectorAll<HTMLElement>('[data-calendar-feed]').forEach((container) => {
    if (container.dataset.calendarBound === 'true') return
    container.dataset.calendarBound = 'true'
    const widgetId = container.dataset.calendarWidgetId
    if (!widgetId) return

    void fetch(`/api/calendar/${encodeURIComponent(widgetId)}`, { cache: 'no-store' })
      .then(async (response) => {
        const body = await response.json() as { events?: CalendarFeedEvent[]; error?: string }
        if (!response.ok) throw new Error(body.error || 'Kalender konnte nicht geladen werden.')
        container.innerHTML = calendarAgendaMarkup(Array.isArray(body.events) ? body.events : [])
      })
      .catch((error: unknown) => {
        const message = error instanceof Error ? error.message : 'Kalender konnte nicht geladen werden.'
        container.innerHTML = `<div class="calendar-feed-error" role="alert"><strong>Kalender konnte nicht geladen werden.</strong><span>${escapeHtml(message)}</span></div>`
      })
  })

  root.querySelectorAll<HTMLElement>('[data-waste-feed]').forEach((container) => {
    if (container.dataset.wasteBound === 'true') return
    container.dataset.wasteBound = 'true'
    const widgetId = container.dataset.wasteWidgetId
    if (!widgetId) return

    const loadWasteFeed = () => {
      void fetch(`/api/calendar/${encodeURIComponent(widgetId)}`, { cache: 'no-store' })
        .then(async (response) => {
          const body = await response.json() as { events?: CalendarFeedEvent[]; error?: string }
          if (!response.ok) throw new Error(body.error || 'Müllkalender konnte nicht geladen werden.')
          container.innerHTML = renderWasteEvents(Array.isArray(body.events) ? body.events : [])
        })
        .catch((error: unknown) => {
          if (!container.querySelector('.waste-item')) {
            const message = error instanceof Error ? error.message : 'Müllkalender konnte nicht geladen werden.'
            container.innerHTML = `<div class="calendar-feed-error" role="alert"><strong>Müllkalender-Abo Fehler</strong><span>${escapeHtml(message)}</span></div>`
          }
        })
    }
    loadWasteFeed()
    window.setInterval(loadWasteFeed, 30 * 60 * 1000)
  })

  bindCameraWidgets(root)
}

export function bindCameraWidgets(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('[data-camera-widget]').forEach((container) => {
    if (container.dataset.cameraBound === 'true') return
    container.dataset.cameraBound = 'true'
    const type = container.dataset.cameraType
    const rawUrl = container.dataset.cameraUrl
    const intervalSec = Math.max(1, Number(container.dataset.cameraInterval) || 5)
    const img = container.querySelector<HTMLImageElement>('.camera-snapshot-img')
    const iframe = container.querySelector<HTMLIFrameElement>('.camera-stream-frame')

    const markLoaded = () => {
      container.classList.remove('is-loading')
      container.classList.remove('is-offline')
      container.classList.add('is-loaded')
    }

    const markOffline = () => {
      container.classList.remove('is-loading')
      container.classList.add('is-offline')
      container.classList.remove('is-loaded')
    }

    if (iframe) {
      iframe.addEventListener('load', markLoaded)
      iframe.addEventListener('error', markOffline)
    }

    if (img) {
      img.addEventListener('load', markLoaded)
      img.addEventListener('error', markOffline)

      if (img.complete) {
        if (img.naturalWidth > 0) {
          markLoaded()
        } else if (img.src && !img.src.includes('/api/camera/mjpeg')) {
          markOffline()
        }
      }

      if (type === 'snapshot' && rawUrl) {
        const baseUrl = resolveCameraDisplayUrl(rawUrl, 'snapshot')
        const refreshTimer = window.setInterval(() => {
          if (!container.isConnected) {
            window.clearInterval(refreshTimer)
            return
          }
          const sep = baseUrl.includes('?') ? '&' : '?'
          const freshUrl = `${baseUrl}${sep}_t=${Date.now()}`
          const preloader = new Image()
          preloader.onload = () => {
            img.src = freshUrl
            markLoaded()
          }
          preloader.onerror = () => {
            markOffline()
          }
          preloader.src = freshUrl
        }, intervalSec * 1000)
      } else if ((type === 'rtsp' || type === 'mjpeg') && rawUrl) {
        let reconnectTimeout: number | null = null
        const reconnect = () => {
          markOffline()
          if (reconnectTimeout !== null) return
          reconnectTimeout = window.setTimeout(() => {
            reconnectTimeout = null
            if (!container.isConnected) return
            const displayUrl = resolveCameraDisplayUrl(rawUrl, type)
            const sep = displayUrl.includes('?') ? '&' : '?'
            img.src = `${displayUrl}${sep}_r=${Date.now()}`
          }, 4000)
        }
        img.addEventListener('error', reconnect)
      }
    }

    container.querySelector('[data-action="camera-retry"]')?.addEventListener('click', (e) => {
      e.preventDefault()
      container.classList.remove('is-offline')
      container.classList.add('is-loading')
      if (img && rawUrl) {
        const displayUrl = resolveCameraDisplayUrl(rawUrl, type)
        const sep = displayUrl.includes('?') ? '&' : '?'
        img.src = `${displayUrl}${sep}_r=${Date.now()}`
      }
    })
  })
}
