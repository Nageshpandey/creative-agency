import fs from 'fs';
import path from 'path';
import { connectToDatabase } from '@/lib/db';
import VisitorLog from '@/models/VisitorLog';

export interface VisitorLogItem {
  id: string;
  sessionId?: string;
  ip: string;
  country: string;
  countryCode: string;
  city: string;
  region: string;
  isp: string;
  path: string;
  referrer: string;
  userAgent: string;
  deviceType: 'Mobile' | 'Desktop' | 'Tablet' | 'Bot';
  browser: string;
  os: string;
  duration?: number;
  screenResolution?: string;
  isProxy?: boolean;
  isHosting?: boolean;
  asn?: string;
  postalCode?: string;
  timezone?: string;
  lat?: number;
  lon?: number;
  exactAddress?: string;
  locSource?: 'gps' | 'ip';
  accuracy?: number;
  createdAt: string;
  updatedAt?: string;
}

export interface ClientEnvironmentHint {
  clientUa?: string;
  browserHint?: string;
  osHint?: string;
  isMobileHint?: boolean;
  isTabletHint?: boolean;
  screenWidth?: number;
  screenHeight?: number;
  clientLat?: number;
  clientLon?: number;
  clientAddress?: string;
  clientAccuracy?: number;
  locSource?: 'gps' | 'ip';
}

const LOCAL_VISITORS_PATH = path.join(process.cwd(), 'src', 'data', 'visitors.json');

// In-memory cache for IP geo lookups to prevent rate limiting
const geoCache = new Map<
  string,
  {
    country: string;
    countryCode: string;
    city: string;
    region: string;
    isp: string;
    asn?: string;
    postalCode?: string;
    timezone?: string;
    lat?: number;
    lon?: number;
    exactAddress?: string;
    locSource?: 'gps' | 'ip';
    isProxy?: boolean;
    isHosting?: boolean;
  }
>();

// Reverse Geocoding Cache for coordinates
const reverseAddressCache = new Map<string, string>();

export async function fetchReverseAddress(lat: number, lon: number): Promise<string> {
  if (typeof lat !== 'number' || typeof lon !== 'number' || isNaN(lat) || isNaN(lon)) return '';
  const key = `${lat.toFixed(3)},${lon.toFixed(3)}`;
  if (reverseAddressCache.has(key)) {
    return reverseAddressCache.get(key)!;
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2500);

    // 1. Try OpenStreetMap Nominatim for street/area level address
    const nominatimRes = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=18&addressdetails=1`,
      {
        headers: { 'User-Agent': 'CodeMineralsStudioAnalytics/1.0 (contact@codeminerals.com)' },
        signal: controller.signal,
      }
    ).catch(() => null);

    if (nominatimRes && nominatimRes.ok) {
      const data = await nominatimRes.json();
      clearTimeout(timer);
      if (data && data.display_name) {
        const parts: string[] = [];
        const a = data.address || {};
        if (a.suburb || a.neighbourhood || a.road) {
          parts.push([a.road, a.neighbourhood, a.suburb].filter(Boolean).join(', '));
        }
        if (a.city || a.town || a.county || a.state_district) {
          parts.push(a.city || a.town || a.county || a.state_district);
        }
        if (a.state) parts.push(a.state);
        if (a.postcode) parts.push(a.postcode);
        if (a.country) parts.push(a.country);

        const cleanAddress = parts.length > 0 ? parts.join(', ') : data.display_name;
        reverseAddressCache.set(key, cleanAddress);
        return cleanAddress;
      }
    }

    clearTimeout(timer);

    // 2. Fallback to BigDataCloud
    const bdcRes = await fetch(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`
    ).catch(() => null);

    if (bdcRes && bdcRes.ok) {
      const bdcData = await bdcRes.json();
      const bdcParts = [
        bdcData.locality,
        bdcData.city,
        bdcData.principalSubdivision,
        bdcData.postcode,
        bdcData.countryName,
      ].filter(Boolean);

      if (bdcParts.length > 0) {
        const cleanBdc = bdcParts.join(', ');
        reverseAddressCache.set(key, cleanBdc);
        return cleanBdc;
      }
    }
  } catch (err) {
    console.warn('[VisitorStore] Reverse geocoding failed:', err);
  }

  return '';
}

export function parseUserAgent(ua: string, hint?: ClientEnvironmentHint): {
  deviceType: 'Mobile' | 'Desktop' | 'Tablet' | 'Bot';
  browser: string;
  os: string;
} {
  const cleanUa = (ua || '').trim();

  // 1. Check if it's a Bot / Crawler / Scraper / Automated Search Engine Bot
  const isBot =
    /bot|crawler|spider|slurp|ahrefs|semrush|petalbot|yandex|bytespider|facebookexternalhit|meta-externalagent|twitterbot|linkedinbot|whatsapp|telegrambot|slackbot|discordbot|applebot|googlebot|bingbot|baiduspider|duckduckbot|gptbot|claudebot|perplexity|cohere|headless|phantomjs|puppeteer|playwright|scraper|archiver|curl|wget|python|axios|postman|insomnia/i.test(
      cleanUa
    );

  if (isBot) {
    let botBrowser = 'Web Crawler / Bot';
    if (/ahrefssiteaudit|ahrefsbot|ahrefs/i.test(cleanUa)) botBrowser = 'AhrefsBot (SEO Audit)';
    else if (/oai-searchbot/i.test(cleanUa)) botBrowser = 'OpenAI SearchBot (SearchGPT)';
    else if (/chatgpt-user/i.test(cleanUa)) botBrowser = 'ChatGPT User (Live Browse)';
    else if (/gptbot|chatgpt/i.test(cleanUa)) botBrowser = 'GPTBot (OpenAI)';
    else if (/claude-web/i.test(cleanUa)) botBrowser = 'Claude-Web (Anthropic Live)';
    else if (/claudebot|anthropic/i.test(cleanUa)) botBrowser = 'ClaudeBot (Anthropic)';
    else if (/perplexity/i.test(cleanUa)) botBrowser = 'PerplexityBot';
    else if (/deepseek/i.test(cleanUa)) botBrowser = 'DeepSeek Bot';
    else if (/google-extended/i.test(cleanUa)) botBrowser = 'Google-Extended (Gemini AI)';
    else if (/google-inspectiontool/i.test(cleanUa)) botBrowser = 'Google InspectionTool';
    else if (/googlebot/i.test(cleanUa)) botBrowser = 'Googlebot';
    else if (/bingbot|msnbot|bingpreview/i.test(cleanUa)) botBrowser = 'Bingbot';
    else if (/semrush/i.test(cleanUa)) botBrowser = 'SemrushBot';
    else if (/yandex/i.test(cleanUa)) botBrowser = 'YandexBot';
    else if (/baiduspider/i.test(cleanUa)) botBrowser = 'Baiduspider';
    else if (/duckduckbot/i.test(cleanUa)) botBrowser = 'DuckDuckBot';
    else if (/slurp/i.test(cleanUa)) botBrowser = 'Yahoo! Slurp';
    else if (/applebot/i.test(cleanUa)) botBrowser = 'Applebot';
    else if (/petalbot/i.test(cleanUa)) botBrowser = 'PetalBot';
    else if (/bytespider/i.test(cleanUa)) botBrowser = 'ByteDance Bot (TikTok)';
    else if (/amazonbot/i.test(cleanUa)) botBrowser = 'AmazonBot (Alexa/AI)';
    else if (/cohere/i.test(cleanUa)) botBrowser = 'Cohere AI Bot';
    else if (/diffbot/i.test(cleanUa)) botBrowser = 'Diffbot Knowledge Scraper';
    else if (/ccbot/i.test(cleanUa)) botBrowser = 'CCBot (Common Crawl)';
    else if (/yeti/i.test(cleanUa)) botBrowser = 'Naver Yeti (Korea)';
    else if (/sogou/i.test(cleanUa)) botBrowser = 'Sogou Spider';
    else if (/seznam/i.test(cleanUa)) botBrowser = 'Seznam Bot';
    else if (/facebookexternalhit|facebookbot|meta-externalagent/i.test(cleanUa)) botBrowser = 'Meta / Facebook Crawler';
    else if (/twitterbot/i.test(cleanUa)) botBrowser = 'Twitterbot (X)';
    else if (/linkedinbot/i.test(cleanUa)) botBrowser = 'LinkedInBot';
    else if (/whatsapp/i.test(cleanUa)) botBrowser = 'WhatsApp Bot';
    else if (/telegrambot/i.test(cleanUa)) botBrowser = 'TelegramBot';
    else if (/slackbot/i.test(cleanUa)) botBrowser = 'Slackbot';
    else if (/discordbot/i.test(cleanUa)) botBrowser = 'Discordbot';
    else if (/pinterest/i.test(cleanUa)) botBrowser = 'Pinterest Bot';
    else if (/redditbot/i.test(cleanUa)) botBrowser = 'RedditBot';
    else if (/screaming frog/i.test(cleanUa)) botBrowser = 'Screaming Frog SEO';
    else if (/sitebulb/i.test(cleanUa)) botBrowser = 'Sitebulb SEO';
    else if (/dotbot|rogerbot/i.test(cleanUa)) botBrowser = 'Moz Bot (DotBot)';
    else if (/uptimerobot/i.test(cleanUa)) botBrowser = 'UptimeRobot Monitor';
    else if (/pingdom/i.test(cleanUa)) botBrowser = 'Pingdom Monitor';
    else if (/headlesschrome/i.test(cleanUa)) botBrowser = 'Headless Chrome';
    else if (/python/i.test(cleanUa)) botBrowser = 'Python Script';
    else if (/curl/i.test(cleanUa)) botBrowser = 'cURL';
    else if (/wget/i.test(cleanUa)) botBrowser = 'Wget';
    else if (/postman/i.test(cleanUa)) botBrowser = 'Postman';

    return {
      deviceType: 'Bot',
      browser: botBrowser,
      os: 'Bot / Crawler',
    };
  }

  // 2. Determine Device Type
  let deviceType: 'Mobile' | 'Desktop' | 'Tablet' | 'Bot' = 'Desktop';

  if (hint?.isTabletHint || /ipad|tablet|playbook|silk/i.test(cleanUa)) {
    deviceType = 'Tablet';
  } else if (
    hint?.isMobileHint ||
    /mobi|iphone|ipod|android.*mobile|blackberry|iemobile|opera mini|wpdesktop/i.test(cleanUa)
  ) {
    deviceType = 'Mobile';
  } else if (/android/i.test(cleanUa) && !/mobile/i.test(cleanUa)) {
    deviceType = 'Tablet';
  } else if (hint?.screenWidth && hint.screenWidth <= 640) {
    deviceType = 'Mobile';
  } else if (hint?.screenWidth && hint.screenWidth <= 1024 && hint.screenWidth > 640) {
    deviceType = 'Tablet';
  }

  // 3. Determine Browser (Order matters: specific browsers first)
  let browser = 'Unknown Browser';

  if (hint?.browserHint && hint.browserHint !== 'Unknown' && hint.browserHint !== 'Unknown Browser') {
    browser = hint.browserHint;
  } else if (/brave/i.test(cleanUa)) {
    browser = 'Brave';
  } else if (/samsungbrowser/i.test(cleanUa)) {
    browser = 'Samsung Internet';
  } else if (/edg\/|edge\/|edga\/|edgios\//i.test(cleanUa)) {
    browser = 'Edge';
  } else if (/opr\/|opera|opx\//i.test(cleanUa)) {
    browser = 'Opera';
  } else if (/vivaldi/i.test(cleanUa)) {
    browser = 'Vivaldi';
  } else if (/duckduckgo/i.test(cleanUa)) {
    browser = 'DuckDuckGo';
  } else if (/arc\//i.test(cleanUa)) {
    browser = 'Arc';
  } else if (/ucbrowser|ubrowser/i.test(cleanUa)) {
    browser = 'UC Browser';
  } else if (/qqbrowser|mqqbrowser/i.test(cleanUa)) {
    browser = 'QQ Browser';
  } else if (/instagram/i.test(cleanUa)) {
    browser = 'Instagram In-App';
  } else if (/fban|fbav/i.test(cleanUa)) {
    browser = 'Facebook In-App';
  } else if (/linkedinapp/i.test(cleanUa)) {
    browser = 'LinkedIn In-App';
  } else if (/micromessenger/i.test(cleanUa)) {
    browser = 'WeChat';
  } else if (/firefox|fxios|focus/i.test(cleanUa)) {
    browser = 'Firefox';
  } else if (/chrome|crios|chromium/i.test(cleanUa)) {
    browser = 'Chrome';
  } else if (/safari/i.test(cleanUa)) {
    browser = 'Safari';
  } else if (cleanUa.length === 0) {
    browser = 'Direct / Unknown';
  }

  // 4. Determine Operating System
  let os = 'Unknown OS';

  if (hint?.osHint && hint.osHint !== 'Unknown' && hint.osHint !== 'Unknown OS') {
    os = hint.osHint;
  } else if (/windows nt 10\.0/i.test(cleanUa)) {
    os = 'Windows 10/11';
  } else if (/windows nt 6\.3/i.test(cleanUa)) {
    os = 'Windows 8.1';
  } else if (/windows nt 6\.2/i.test(cleanUa)) {
    os = 'Windows 8';
  } else if (/windows nt 6\.1/i.test(cleanUa)) {
    os = 'Windows 7';
  } else if (/windows/i.test(cleanUa)) {
    os = 'Windows';
  } else if (/iphone/i.test(cleanUa)) {
    os = 'iOS (iPhone)';
  } else if (/ipad/i.test(cleanUa)) {
    os = 'iPadOS';
  } else if (/ipod/i.test(cleanUa)) {
    os = 'iOS';
  } else if (/macintosh|mac os x/i.test(cleanUa)) {
    os = 'macOS';
  } else if (/cros/i.test(cleanUa)) {
    os = 'Chrome OS';
  } else if (/android ([\d.]+)/i.test(cleanUa)) {
    const v = cleanUa.match(/android ([\d.]+)/i);
    os = v ? `Android ${v[1]}` : 'Android';
  } else if (/android/i.test(cleanUa)) {
    os = 'Android';
  } else if (/ubuntu/i.test(cleanUa)) {
    os = 'Ubuntu Linux';
  } else if (/debian/i.test(cleanUa)) {
    os = 'Debian Linux';
  } else if (/fedora/i.test(cleanUa)) {
    os = 'Fedora Linux';
  } else if (/linux|x11/i.test(cleanUa)) {
    os = 'Linux';
  }

  return { deviceType, browser, os };
}

function getLocalVisitors(): VisitorLogItem[] {
  try {
    if (!fs.existsSync(LOCAL_VISITORS_PATH)) {
      return [];
    }
    const raw = fs.readFileSync(LOCAL_VISITORS_PATH, 'utf-8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('[VisitorStore] Error reading local JSON:', err);
    return [];
  }
}

function saveLocalVisitors(logs: VisitorLogItem[]) {
  try {
    const dir = path.dirname(LOCAL_VISITORS_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    // Keep max 500 records locally to prevent huge file size
    const capped = logs.slice(0, 500);
    fs.writeFileSync(LOCAL_VISITORS_PATH, JSON.stringify(capped, null, 2), 'utf-8');
  } catch (err) {
    console.error('[VisitorStore] Error writing local JSON:', err);
  }
}

export async function resolveIpGeolocation(
  ip: string,
  headers?: Headers,
  userAgent?: string
): Promise<{
  country: string;
  countryCode: string;
  city: string;
  region: string;
  isp: string;
  asn?: string;
  postalCode?: string;
  timezone?: string;
  lat?: number;
  lon?: number;
  isProxy?: boolean;
  isHosting?: boolean;
  exactAddress?: string;
  locSource?: 'gps' | 'ip';
}> {
  // Check if known bot / crawler user agent specifies company ASN
  let botIsp = '';
  let isBotHosting = false;
  if (userAgent) {
    if (/ahrefssiteaudit|ahrefsbot|ahrefs/i.test(userAgent)) { botIsp = 'Ahrefs Pte Ltd'; isBotHosting = true; }
    else if (/bingbot|msnbot|bingpreview/i.test(userAgent)) { botIsp = 'Microsoft Bing'; isBotHosting = true; }
    else if (/google-inspectiontool|googlebot|adsbot-google/i.test(userAgent)) { botIsp = 'Google LLC'; isBotHosting = true; }
    else if (/semrush/i.test(userAgent)) { botIsp = 'Semrush Inc'; isBotHosting = true; }
    else if (/yandex/i.test(userAgent)) { botIsp = 'Yandex LLC'; isBotHosting = true; }
    else if (/baiduspider/i.test(userAgent)) { botIsp = 'Baidu Japan / China'; isBotHosting = true; }
    else if (/bytespider/i.test(userAgent)) { botIsp = 'ByteDance Ltd'; isBotHosting = true; }
    else if (/applebot/i.test(userAgent)) { botIsp = 'Apple Inc'; isBotHosting = true; }
    else if (/facebookexternalhit|meta-externalagent/i.test(userAgent)) { botIsp = 'Meta Platforms'; isBotHosting = true; }
    else if (/twitterbot/i.test(userAgent)) { botIsp = 'X (Twitter)'; isBotHosting = true; }
    else if (/duckduckbot/i.test(userAgent)) { botIsp = 'DuckDuckGo'; isBotHosting = true; }
    else if (/slurp/i.test(userAgent)) { botIsp = 'Yahoo! Inc'; isBotHosting = true; }
    else if (/crawler|spider|bot|python|curl|wget/i.test(userAgent)) { isBotHosting = true; }
  }

  // 1. Check local/private IPs
  if (
    !ip ||
    ip === '127.0.0.1' ||
    ip === '::1' ||
    ip.startsWith('192.168.') ||
    ip.startsWith('10.') ||
    ip === 'localhost'
  ) {
    return {
      country: 'Localhost',
      countryCode: 'DEV',
      city: 'Local Development',
      region: 'Local Environment',
      isp: 'Internal Loopback',
    };
  }

  // 2. Check in-memory cache (only if ISP is valid and not Cloud Edge dummy)
  if (geoCache.has(ip)) {
    const cached = geoCache.get(ip)!;
    if (cached.isp && cached.isp !== 'Cloud Edge' && cached.isp !== 'Unknown') {
      if (botIsp) cached.isp = botIsp;
      if (isBotHosting) cached.isHosting = true;
      return cached;
    }
  }

  // 3. Extract header hints from hosting platform (e.g. Vercel or Cloudflare)
  let headerCountry = '';
  let headerCountryCode = '';
  let headerCity = '';
  let headerRegion = '';
  let headerPostal = '';
  let headerTimezone = '';
  let headerLat: number | undefined;
  let headerLon: number | undefined;

  if (headers) {
    const vCountry = headers.get('x-vercel-ip-country') || headers.get('cf-ipcountry');
    if (vCountry && vCountry !== 'DEV' && vCountry !== 'UN') {
      headerCountryCode = vCountry.toUpperCase();
      try {
        const regionNames = new Intl.DisplayNames(['en'], { type: 'region' });
        headerCountry = regionNames.of(headerCountryCode) || headerCountryCode;
      } catch {
        headerCountry = headerCountryCode;
      }
    }
    const vCity = headers.get('x-vercel-ip-city') || headers.get('cf-ipcity');
    if (vCity) headerCity = decodeURIComponent(vCity);
    const vRegion = headers.get('x-vercel-ip-country-region') || headers.get('cf-region');
    if (vRegion) headerRegion = vRegion;
    const vPostal = headers.get('cf-postal-code');
    if (vPostal) headerPostal = vPostal;
    const vTimezone = headers.get('x-vercel-ip-timezone') || headers.get('cf-timezone');
    if (vTimezone) headerTimezone = vTimezone;
    const vLat = headers.get('x-vercel-ip-latitude');
    if (vLat) headerLat = parseFloat(vLat);
    const vLon = headers.get('x-vercel-ip-longitude');
    if (vLon) headerLon = parseFloat(vLon);
  }

  // 4. Perform multi-source real IP Geolocation (ip-api.com + ipinfo.io + ipwho.is)
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3500);

    // Call ip-api.com (Top tier accuracy for Indian and global ISPs, telecom circles, and datacenter detection)
    const ipApiPromise = fetch(
      `http://ip-api.com/json/${ip}?fields=status,country,countryCode,region,regionName,city,zip,lat,lon,timezone,isp,org,as,proxy,hosting`,
      { signal: controller.signal, next: { revalidate: 3600 } }
    )
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null);

    // Call ipinfo.io (High accuracy for city/region resolution)
    const ipinfoPromise = fetch(`https://ipinfo.io/${ip}/json`, {
      signal: controller.signal,
      next: { revalidate: 3600 },
    })
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null);

    // Call ipwho.is (Backup provider)
    const ipwhoPromise = fetch(`https://ipwho.is/${ip}`, {
      signal: controller.signal,
      next: { revalidate: 3600 },
    })
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null);

    const [apiData, ipinfoData, whoisData] = await Promise.all([ipApiPromise, ipinfoPromise, ipwhoPromise]);
    clearTimeout(timeoutId);

    // Parse ipinfo coordinates if available: "28.6519,77.2315"
    let ipinfoLat: number | undefined;
    let ipinfoLon: number | undefined;
    if (ipinfoData?.loc && typeof ipinfoData.loc === 'string') {
      const parts = ipinfoData.loc.split(',');
      if (parts.length === 2) {
        const parsedLat = parseFloat(parts[0].trim());
        const parsedLon = parseFloat(parts[1].trim());
        if (!isNaN(parsedLat) && !isNaN(parsedLon)) {
          ipinfoLat = parsedLat;
          ipinfoLon = parsedLon;
        }
      }
    }

    const country =
      (apiData?.status === 'success' && apiData.country) ||
      ipinfoData?.country ||
      (whoisData?.success && whoisData.country) ||
      headerCountry ||
      'Unknown';

    const countryCode =
      (apiData?.status === 'success' && apiData.countryCode) ||
      ipinfoData?.country ||
      (whoisData?.success && whoisData.country_code) ||
      headerCountryCode ||
      'UN';

    // Prioritize ip-api.com & ipinfo.io to avoid ISP peripheral gateway bugs (e.g. Dadri for Delhi NCR Airtel IPs)
    const city =
      (apiData?.status === 'success' && apiData.city) ||
      ipinfoData?.city ||
      (whoisData?.success && whoisData.city) ||
      headerCity ||
      'Unknown';

    const region =
      (apiData?.status === 'success' && apiData.regionName) ||
      ipinfoData?.region ||
      (whoisData?.success && whoisData.region) ||
      headerRegion ||
      'Unknown';

    const postalCode =
      (apiData?.status === 'success' && apiData.zip) ||
      ipinfoData?.postal ||
      (whoisData?.success && whoisData.postal) ||
      headerPostal ||
      '';

    const lat =
      (apiData?.status === 'success' && typeof apiData.lat === 'number' && apiData.lat) ||
      ipinfoLat ||
      (whoisData?.success && typeof whoisData.latitude === 'number' && whoisData.latitude) ||
      headerLat;

    const lon =
      (apiData?.status === 'success' && typeof apiData.lon === 'number' && apiData.lon) ||
      ipinfoLon ||
      (whoisData?.success && typeof whoisData.longitude === 'number' && whoisData.longitude) ||
      headerLon;

    const timezone =
      (apiData?.status === 'success' && apiData.timezone) ||
      ipinfoData?.timezone ||
      (whoisData?.success && whoisData.timezone?.id) ||
      headerTimezone ||
      '';

    const ispName =
      botIsp ||
      (apiData?.status === 'success' && apiData.isp) ||
      ipinfoData?.org ||
      (whoisData?.success && whoisData.connection?.isp) ||
      (whoisData?.success && whoisData.connection?.org) ||
      (apiData?.status === 'success' && apiData.org) ||
      'Direct Network Provider';

    const asnRaw =
      (apiData?.status === 'success' && apiData.as) ||
      ipinfoData?.org ||
      (whoisData?.success && whoisData.connection?.asn ? `AS${whoisData.connection.asn} ${whoisData.connection.org || ''}` : '') ||
      '';

    const isProxyDetected =
      Boolean(apiData?.proxy) ||
      /vpn|proxy|tor|exit-node|mullvad|nordvpn|expressvpn|surfshark|privateinternetaccess/i.test(`${ispName} ${asnRaw}`);

    const isHostingDetected =
      isBotHosting ||
      Boolean(apiData?.hosting) ||
      /amazon|aws|google cloud|microsoft azure|digitalocean|cloudflare|hetzner|ovh|linode|vultr|leaseweb|choopa/i.test(`${ispName} ${asnRaw}`);

    // Reverse geocode to full street/colony address if lat and lon are present
    let exactAddress = '';
    if (typeof lat === 'number' && typeof lon === 'number') {
      try {
        exactAddress = await fetchReverseAddress(lat, lon);
      } catch {
        exactAddress = '';
      }
    }

    const geoResult = {
      country,
      countryCode,
      city,
      region,
      isp: ispName,
      asn: asnRaw.trim(),
      postalCode,
      timezone,
      lat,
      lon,
      exactAddress,
      locSource: 'ip' as const,
      isProxy: isProxyDetected,
      isHosting: isHostingDetected,
    };

    geoCache.set(ip, geoResult);
    return geoResult;
  } catch (err) {
    console.warn('[VisitorStore] Geolocation lookup error:', err);
  }

  // Fallback if API lookup timed out
  const fallback = {
    country: headerCountry || 'Unknown',
    countryCode: headerCountryCode || 'UN',
    city: headerCity || 'Unknown',
    region: headerRegion || 'Unknown',
    isp: botIsp || 'Direct Carrier',
    postalCode: headerPostal,
    timezone: headerTimezone,
    lat: headerLat,
    lon: headerLon,
    exactAddress: '',
    locSource: 'ip' as const,
    isHosting: isBotHosting,
  };
  geoCache.set(ip, fallback);
  return fallback;
}

export async function recordVisitorLog(params: {
  sessionId?: string;
  ip: string;
  path: string;
  referrer?: string;
  userAgent?: string;
  headers?: Headers;
  duration?: number;
  clientHint?: ClientEnvironmentHint;
}): Promise<VisitorLogItem> {
  const { sessionId, ip, path: reqPath, referrer = 'Direct', userAgent = '', headers, duration = 0, clientHint } = params;
  const { deviceType, browser, os } = parseUserAgent(userAgent, clientHint);
  const geo = await resolveIpGeolocation(ip, headers, userAgent);

  let screenResolution: string | undefined = undefined;
  if (clientHint?.screenWidth && clientHint?.screenHeight) {
    screenResolution = `${clientHint.screenWidth}x${clientHint.screenHeight}`;
  }

  // Check if browser sent high-accuracy GPS coordinates
  const isGpsProvided =
    typeof clientHint?.clientLat === 'number' &&
    typeof clientHint?.clientLon === 'number' &&
    !isNaN(clientHint.clientLat) &&
    !isNaN(clientHint.clientLon);

  const finalLat = isGpsProvided ? clientHint.clientLat : geo.lat;
  const finalLon = isGpsProvided ? clientHint.clientLon : geo.lon;
  const finalLocSource: 'gps' | 'ip' = isGpsProvided ? 'gps' : 'ip';
  const finalAccuracy = isGpsProvided ? clientHint.clientAccuracy : undefined;

  let finalExactAddress = clientHint?.clientAddress || geo.exactAddress || '';
  if (isGpsProvided && !finalExactAddress && typeof finalLat === 'number' && typeof finalLon === 'number') {
    finalExactAddress = await fetchReverseAddress(finalLat, finalLon);
  }

  const finalId = sessionId || `vis_${Date.now()}_${Math.floor(Math.random() * 1000)}`;

  const newLog: VisitorLogItem = {
    id: finalId,
    sessionId: finalId,
    ip: ip || '127.0.0.1',
    country: geo.country,
    countryCode: geo.countryCode,
    city: geo.city,
    region: geo.region,
    isp: geo.isp,
    path: reqPath || '/',
    referrer: referrer || 'Direct',
    userAgent,
    deviceType,
    browser,
    os,
    duration: Math.max(0, Math.round(Number(duration) || 0)),
    screenResolution,
    isProxy: geo.isProxy,
    isHosting: geo.isHosting,
    asn: geo.asn,
    postalCode: geo.postalCode,
    timezone: geo.timezone,
    lat: finalLat,
    lon: finalLon,
    exactAddress: finalExactAddress,
    locSource: finalLocSource,
    accuracy: finalAccuracy,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  // Try saving to MongoDB if connected
  try {
    const db = await connectToDatabase();
    if (db) {
      await VisitorLog.create({
        sessionId: newLog.sessionId,
        ip: newLog.ip,
        country: newLog.country,
        countryCode: newLog.countryCode,
        city: newLog.city,
        region: newLog.region,
        isp: newLog.isp,
        path: newLog.path,
        referrer: newLog.referrer,
        userAgent: newLog.userAgent,
        deviceType: newLog.deviceType,
        browser: newLog.browser,
        os: newLog.os,
        duration: newLog.duration,
        screenResolution: newLog.screenResolution,
        isProxy: newLog.isProxy,
        isHosting: newLog.isHosting,
        asn: newLog.asn,
        postalCode: newLog.postalCode,
        timezone: newLog.timezone,
        lat: newLog.lat,
        lon: newLog.lon,
        exactAddress: newLog.exactAddress,
        locSource: newLog.locSource,
        accuracy: newLog.accuracy,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    }
  } catch (err) {
    console.error('[VisitorStore] DB save failed, saving to local JSON:', err);
  }

  // Always keep in local JSON fallback
  const localList = getLocalVisitors();
  localList.unshift(newLog);
  saveLocalVisitors(localList);

  return newLog;
}

export async function updateVisitorLogLocation(
  idOrSessionId: string,
  location: {
    lat: number;
    lon: number;
    exactAddress?: string;
    city?: string;
    region?: string;
    postalCode?: string;
    locSource?: 'gps' | 'ip';
    accuracy?: number;
  }
): Promise<boolean> {
  if (!idOrSessionId || typeof location.lat !== 'number' || typeof location.lon !== 'number') {
    return false;
  }

  let fullAddress = location.exactAddress || '';
  if (!fullAddress) {
    fullAddress = await fetchReverseAddress(location.lat, location.lon);
  }

  const updateFields: Record<string, unknown> = {
    lat: location.lat,
    lon: location.lon,
    locSource: location.locSource || 'gps',
    exactAddress: fullAddress,
    updatedAt: new Date(),
  };

  if (location.city) updateFields.city = location.city;
  if (location.region) updateFields.region = location.region;
  if (location.postalCode) updateFields.postalCode = location.postalCode;
  if (typeof location.accuracy === 'number') updateFields.accuracy = location.accuracy;

  // 1. Update in MongoDB
  try {
    const db = await connectToDatabase();
    if (db) {
      const isObjectId = /^[0-9a-fA-F]{24}$/.test(idOrSessionId);
      const query = isObjectId
        ? { $or: [{ sessionId: idOrSessionId }, { _id: idOrSessionId }] }
        : { sessionId: idOrSessionId };
      await VisitorLog.updateOne(query, { $set: updateFields });
    }
  } catch (err) {
    console.error('[VisitorStore] Failed to update location in DB:', err);
  }

  // 2. Update in local JSON fallback
  try {
    const list = getLocalVisitors();
    const index = list.findIndex(
      (item) => item.id === idOrSessionId || item.sessionId === idOrSessionId
    );
    if (index !== -1) {
      Object.assign(list[index], {
        ...updateFields,
        updatedAt: new Date().toISOString(),
      });
      saveLocalVisitors(list);
      return true;
    }
  } catch (err) {
    console.error('[VisitorStore] Failed to update location in local file:', err);
  }

  return false;
}

export async function updateVisitorLogDuration(idOrSessionId: string, duration: number): Promise<boolean> {
  const safeDuration = Math.max(0, Math.round(Number(duration) || 0));
  if (!idOrSessionId || safeDuration < 0) return false;

  // 1. Update in MongoDB if available
  try {
    const db = await connectToDatabase();
    if (db) {
      const isObjectId = /^[0-9a-fA-F]{24}$/.test(idOrSessionId);
      const query = isObjectId
        ? { $or: [{ sessionId: idOrSessionId }, { _id: idOrSessionId }] }
        : { sessionId: idOrSessionId };

      await VisitorLog.updateOne(query, {
        $max: { duration: safeDuration },
        $set: { updatedAt: new Date() },
      });
    }
  } catch (err) {
    console.error('[VisitorStore] Failed to update duration in DB:', err);
  }

  // 2. Update in local JSON fallback
  try {
    const list = getLocalVisitors();
    const index = list.findIndex(
      (item) => item.id === idOrSessionId || item.sessionId === idOrSessionId
    );
    if (index !== -1) {
      list[index].duration = Math.max(list[index].duration || 0, safeDuration);
      list[index].updatedAt = new Date().toISOString();
      saveLocalVisitors(list);
      return true;
    }
  } catch (err) {
    console.error('[VisitorStore] Failed to update duration in local JSON:', err);
  }

  return false;
}

export async function getVisitorLogsFromStore(limit = 100): Promise<VisitorLogItem[]> {
  try {
    const db = await connectToDatabase();
    if (db) {
      const docs = await VisitorLog.find().sort({ createdAt: -1 }).limit(limit).lean();
      if (docs && docs.length > 0) {
        return docs.map((doc: any) => {
          let country = doc.country || 'Unknown';
          const countryCode = doc.countryCode || 'UN';
          if ((country === countryCode || country.length === 2) && countryCode.length === 2 && countryCode !== 'UN' && countryCode !== 'DEV') {
            try {
              const regionNames = new Intl.DisplayNames(['en'], { type: 'region' });
              country = regionNames.of(countryCode.toUpperCase()) || country;
            } catch {}
          }

          // Normalize and dynamically repair legacy "Unknown Browser" / "Unknown OS" records
          let browser = doc.browser || 'Unknown Browser';
          let os = doc.os || 'Unknown OS';
          let deviceType: 'Mobile' | 'Desktop' | 'Tablet' | 'Bot' = doc.deviceType || 'Desktop';
          let isp = doc.isp || 'Unknown';

          if (
            !browser ||
            browser === 'Unknown' ||
            browser === 'Unknown Browser' ||
            !os ||
            os === 'Unknown' ||
            os === 'Unknown OS' ||
            /ahrefssiteaudit|ahrefsbot|ahrefs|bingbot|googlebot|semrush|spider|crawler/i.test(doc.userAgent || '')
          ) {
            const reparsed = parseUserAgent(doc.userAgent || '');
            if (reparsed.browser && reparsed.browser !== 'Unknown Browser') browser = reparsed.browser;
            if (reparsed.os && reparsed.os !== 'Unknown OS') os = reparsed.os;
            if (reparsed.deviceType) deviceType = reparsed.deviceType;
          }

          if ((!isp || isp === 'Cloud Edge' || isp === 'Unknown') && doc.userAgent) {
            if (/ahrefs/i.test(doc.userAgent)) isp = 'Ahrefs Pte Ltd';
            else if (/bingbot/i.test(doc.userAgent)) isp = 'Microsoft Bing';
            else if (/googlebot/i.test(doc.userAgent)) isp = 'Google LLC';
            else if (/semrush/i.test(doc.userAgent)) isp = 'Semrush Inc';
          }

          return {
            id: doc.sessionId || doc._id.toString(),
            sessionId: doc.sessionId || doc._id.toString(),
            ip: doc.ip || 'Unknown',
            country,
            countryCode,
            city: doc.city || 'Unknown',
            region: doc.region || 'Unknown',
            isp,
            path: doc.path || '/',
            referrer: doc.referrer || 'Direct',
            userAgent: doc.userAgent || '',
            deviceType,
            browser,
            os,
            duration: typeof doc.duration === 'number' ? doc.duration : 0,
            screenResolution: doc.screenResolution,
            isProxy: doc.isProxy,
            isHosting: doc.isHosting,
            asn: doc.asn,
            postalCode: doc.postalCode,
            timezone: doc.timezone,
            lat: doc.lat,
            lon: doc.lon,
            createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : new Date().toISOString(),
            updatedAt: doc.updatedAt ? new Date(doc.updatedAt).toISOString() : undefined,
          };
        });
      }
    }
  } catch (err) {
    console.warn('[VisitorStore] MongoDB query failed, reading local JSON:', err);
  }

  const locals = getLocalVisitors().slice(0, limit);
  return locals.map((l) => {
    let country = l.country || 'Unknown';
    const countryCode = l.countryCode || 'UN';
    if ((country === countryCode || country.length === 2) && countryCode.length === 2 && countryCode !== 'UN' && countryCode !== 'DEV') {
      try {
        const regionNames = new Intl.DisplayNames(['en'], { type: 'region' });
        country = regionNames.of(countryCode.toUpperCase()) || country;
      } catch {}
    }

    let browser = l.browser || 'Unknown Browser';
    let os = l.os || 'Unknown OS';
    let deviceType: 'Mobile' | 'Desktop' | 'Tablet' | 'Bot' = l.deviceType || 'Desktop';
    let isp = l.isp || 'Unknown';

    if (
      !browser ||
      browser === 'Unknown' ||
      browser === 'Unknown Browser' ||
      !os ||
      os === 'Unknown' ||
      os === 'Unknown OS' ||
      /ahrefssiteaudit|ahrefsbot|ahrefs|bingbot|googlebot|semrush|spider|crawler/i.test(l.userAgent || '')
    ) {
      const reparsed = parseUserAgent(l.userAgent || '');
      if (reparsed.browser && reparsed.browser !== 'Unknown Browser') browser = reparsed.browser;
      if (reparsed.os && reparsed.os !== 'Unknown OS') os = reparsed.os;
      if (reparsed.deviceType) deviceType = reparsed.deviceType;
    }

    if ((!isp || isp === 'Cloud Edge' || isp === 'Unknown') && l.userAgent) {
      if (/ahrefs/i.test(l.userAgent)) isp = 'Ahrefs Pte Ltd';
      else if (/bingbot/i.test(l.userAgent)) isp = 'Microsoft Bing';
      else if (/googlebot/i.test(l.userAgent)) isp = 'Google LLC';
      else if (/semrush/i.test(l.userAgent)) isp = 'Semrush Inc';
    }

    return { ...l, country, browser, os, deviceType, isp };
  });
}

export async function getVisitorStats(): Promise<{
  totalVisits: number;
  todayVisits: number;
  uniqueVisitors: number;
  topCountries: Array<{ country: string; countryCode: string; count: number; percentage: number }>;
  topPages: Array<{ path: string; count: number }>;
  recentVisitors: VisitorLogItem[];
}> {
  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();

  let realTotalVisits = 0;
  let realTodayVisits = 0;
  let realUniqueVisitors = 0;

  // 1. Get true, uncapped total counts directly from MongoDB database
  try {
    const db = await connectToDatabase();
    if (db) {
      realTotalVisits = await VisitorLog.countDocuments();
      realTodayVisits = await VisitorLog.countDocuments({
        createdAt: { $gte: new Date(todayStart) },
      });
      const distinctIps = await VisitorLog.distinct('ip');
      realUniqueVisitors = distinctIps.length;
    }
  } catch (err) {
    console.warn('[VisitorStore] MongoDB countDocuments failed, using memory count:', err);
  }

  // 2. Fetch up to 1000 recent logs for the analytics table and breakdown charts
  const logs = await getVisitorLogsFromStore(1000);

  // Fallback to local memory / JSON array if MongoDB not configured or empty
  if (realTotalVisits === 0 && logs.length > 0) {
    realTotalVisits = logs.length;
    realTodayVisits = logs.filter((l) => new Date(l.createdAt).getTime() >= todayStart).length;
    realUniqueVisitors = new Set(logs.map((l) => l.ip)).size;
  }

  // Auto-enrich any existing logs with real ISP / Geo data if they were previously saved with "Cloud Edge" or missing ASN
  const unEnrichedIps = Array.from(
    new Set(
      logs
        .filter((l) => !l.isp || l.isp === 'Cloud Edge' || l.isp === 'Unknown' || !l.asn)
        .map((l) => l.ip)
    )
  ).filter((ip) => ip && ip !== '127.0.0.1' && ip !== 'localhost').slice(0, 10);

  if (unEnrichedIps.length > 0) {
    await Promise.all(
      unEnrichedIps.map(async (ip) => {
        try {
          const enriched = await resolveIpGeolocation(ip);
          if (enriched && enriched.isp && enriched.isp !== 'Cloud Edge') {
            logs.forEach((log) => {
              if (log.ip === ip) {
                log.isp = enriched.isp;
                if (enriched.asn) log.asn = enriched.asn;
                if (enriched.isProxy !== undefined) log.isProxy = enriched.isProxy;
                if (enriched.isHosting !== undefined) log.isHosting = enriched.isHosting;
                if (enriched.lat) log.lat = enriched.lat;
                if (enriched.lon) log.lon = enriched.lon;
                if (enriched.postalCode) log.postalCode = enriched.postalCode;
                if (enriched.timezone) log.timezone = enriched.timezone;
                if (enriched.city && enriched.city !== 'Unknown') log.city = enriched.city;
                if (enriched.country && enriched.country !== 'Unknown') log.country = enriched.country;
              }
            });
          }
        } catch {}
      })
    );

    // Persist enriched updates back to database
    try {
      const db = await connectToDatabase();
      if (db) {
        for (const ip of unEnrichedIps) {
          const cached = geoCache.get(ip);
          if (cached && cached.isp && cached.isp !== 'Cloud Edge') {
            await VisitorLog.updateMany(
              { ip },
              {
                $set: {
                  isp: cached.isp,
                  asn: cached.asn,
                  isProxy: cached.isProxy,
                  isHosting: cached.isHosting,
                  lat: cached.lat,
                  lon: cached.lon,
                  postalCode: cached.postalCode,
                  timezone: cached.timezone,
                  city: cached.city,
                  country: cached.country,
                },
              }
            );
          }
        }
      }
    } catch {}
  }

  const finalTotal = Math.max(realTotalVisits, logs.length);
  const finalToday = realTodayVisits || logs.filter((l) => new Date(l.createdAt).getTime() >= todayStart).length;
  const finalUnique = realUniqueVisitors || new Set(logs.map((l) => l.ip)).size;

  // Group by Country
  const countryMap: Record<string, { count: number; countryCode: string }> = {};
  logs.forEach((l) => {
    let c = l.country || 'Unknown';
    const code = l.countryCode || 'UN';
    if ((c === code || c.length === 2) && code.length === 2 && code !== 'UN' && code !== 'DEV') {
      try {
        const regionNames = new Intl.DisplayNames(['en'], { type: 'region' });
        c = regionNames.of(code.toUpperCase()) || c;
      } catch {}
    }
    if (!countryMap[c]) {
      countryMap[c] = { count: 0, countryCode: code };
    }
    countryMap[c].count++;
  });

  const topCountries = Object.entries(countryMap)
    .map(([country, data]) => ({
      country,
      countryCode: data.countryCode,
      count: data.count,
      percentage: finalTotal > 0 ? Math.round((data.count / finalTotal) * 100) : 0,
    }))
    .sort((a, b) => b.count - a.count);

  // Group by Page / Path
  const pageMap: Record<string, number> = {};
  logs.forEach((l) => {
    const p = l.path || '/';
    pageMap[p] = (pageMap[p] || 0) + 1;
  });

  const topPages = Object.entries(pageMap)
    .map(([path, count]) => ({ path, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);

  return {
    totalVisits: finalTotal,
    todayVisits: finalToday,
    uniqueVisitors: finalUnique,
    topCountries,
    topPages,
    recentVisitors: logs,
  };
}

export async function clearVisitorLogsFromStore(): Promise<boolean> {
  try {
    const db = await connectToDatabase();
    if (db) {
      await VisitorLog.deleteMany({});
    }
  } catch (err) {
    console.error('[VisitorStore] DB clear failed:', err);
  }

  saveLocalVisitors([]);
  return true;
}
