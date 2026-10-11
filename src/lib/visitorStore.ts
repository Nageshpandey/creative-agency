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
    isProxy?: boolean;
    isHosting?: boolean;
  }
>();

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
    else if (/google-inspectiontool/i.test(cleanUa)) botBrowser = 'Google InspectionTool';
    else if (/googlebot/i.test(cleanUa)) botBrowser = 'Googlebot';
    else if (/bingbot|msnbot|bingpreview/i.test(cleanUa)) botBrowser = 'Bingbot';
    else if (/semrush/i.test(cleanUa)) botBrowser = 'SemrushBot';
    else if (/yandex/i.test(cleanUa)) botBrowser = 'YandexBot';
    else if (/baiduspider/i.test(cleanUa)) botBrowser = 'Baiduspider';
    else if (/duckduckbot/i.test(cleanUa)) botBrowser = 'DuckDuckBot';
    else if (/applebot/i.test(cleanUa)) botBrowser = 'Applebot';
    else if (/petalbot/i.test(cleanUa)) botBrowser = 'PetalBot';
    else if (/bytespider/i.test(cleanUa)) botBrowser = 'ByteDance Bot';
    else if (/facebookexternalhit|meta-externalagent/i.test(cleanUa)) botBrowser = 'Facebook Crawler';
    else if (/twitterbot/i.test(cleanUa)) botBrowser = 'Twitterbot';
    else if (/linkedinbot/i.test(cleanUa)) botBrowser = 'LinkedInBot';
    else if (/whatsapp/i.test(cleanUa)) botBrowser = 'WhatsApp Bot';
    else if (/telegrambot/i.test(cleanUa)) botBrowser = 'TelegramBot';
    else if (/slackbot/i.test(cleanUa)) botBrowser = 'Slackbot';
    else if (/discordbot/i.test(cleanUa)) botBrowser = 'Discordbot';
    else if (/gptbot|chatgpt/i.test(cleanUa)) botBrowser = 'GPTBot (OpenAI)';
    else if (/claudebot|claude-web|anthropic/i.test(cleanUa)) botBrowser = 'ClaudeBot (Anthropic)';
    else if (/perplexity/i.test(cleanUa)) botBrowser = 'PerplexityBot';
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
    else if (/crawler|spider|bot|python|curl|wget/i.test(userAgent)) { isBotHosting = true; }
  }

  // 1. Check if hosting platform provided geo headers (e.g. Vercel or Cloudflare)
  if (headers) {
    const vercelCountry = headers.get('x-vercel-ip-country');
    const vercelCity = headers.get('x-vercel-ip-city');
    const vercelRegion = headers.get('x-vercel-ip-country-region');
    const vercelLat = headers.get('x-vercel-ip-latitude');
    const vercelLon = headers.get('x-vercel-ip-longitude');
    const vercelTimezone = headers.get('x-vercel-ip-timezone');
    const cfCountry = headers.get('cf-ipcountry');
    const cfCity = headers.get('cf-ipcity');
    const cfPostal = headers.get('cf-postal-code');
    const cfTimezone = headers.get('cf-timezone');

    if (vercelCountry || cfCountry) {
      const code = (vercelCountry || cfCountry || 'UN').toUpperCase();
      let countryName = code;
      try {
        const regionNames = new Intl.DisplayNames(['en'], { type: 'region' });
        countryName = regionNames.of(code) || code;
      } catch {
        countryName = code;
      }

      const cached = geoCache.get(ip);
      const finalIsp = botIsp || (cached && cached.isp && cached.isp !== 'Cloud Edge' ? cached.isp : 'Cloud Edge');

      return {
        country: countryName,
        countryCode: code,
        city: vercelCity ? decodeURIComponent(vercelCity) : cfCity || 'Unknown',
        region: vercelRegion || 'Unknown',
        isp: finalIsp,
        asn: cached?.asn,
        postalCode: cfPostal || cached?.postalCode || '',
        timezone: vercelTimezone || cfTimezone || cached?.timezone || '',
        lat: vercelLat ? parseFloat(vercelLat) : cached?.lat,
        lon: vercelLon ? parseFloat(vercelLon) : cached?.lon,
        isProxy: cached?.isProxy,
        isHosting: isBotHosting || cached?.isHosting,
      };
    }
  }

  // 2. Check local/private IPs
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

  // 3. Check in-memory cache
  if (geoCache.has(ip)) {
    const cached = geoCache.get(ip)!;
    if (botIsp) cached.isp = botIsp;
    if (isBotHosting) cached.isHosting = true;
    return cached;
  }

  // 4. Fallback lookup via public IP geolocation API
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2500);

    const response = await fetch(
      `http://ip-api.com/json/${ip}?fields=status,country,countryCode,regionName,city,zip,lat,lon,timezone,isp,org,as,proxy,hosting`,
      {
        signal: controller.signal,
        next: { revalidate: 3600 },
      }
    ).catch(() => null);

    clearTimeout(timeoutId);

    if (response && response.ok) {
      const data = await response.json();
      if (data && data.status === 'success') {
        const geoInfo = {
          country: data.country || 'Unknown',
          countryCode: data.countryCode || 'UN',
          city: data.city || 'Unknown',
          region: data.regionName || 'Unknown',
          isp: botIsp || data.isp || data.org || 'Unknown',
          asn: data.as || '',
          postalCode: data.zip || '',
          timezone: data.timezone || '',
          lat: typeof data.lat === 'number' ? data.lat : undefined,
          lon: typeof data.lon === 'number' ? data.lon : undefined,
          isProxy: Boolean(data.proxy),
          isHosting: isBotHosting || Boolean(data.hosting),
        };
        geoCache.set(ip, geoInfo);
        return geoInfo;
      }
    }
  } catch (err) {
    console.warn('[VisitorStore] IP Geolocation lookup error:', err);
  }

  return {
    country: 'Unknown',
    countryCode: 'UN',
    city: 'Unknown',
    region: 'Unknown',
    isp: botIsp || 'Unknown',
    isHosting: isBotHosting,
  };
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
    lat: geo.lat,
    lon: geo.lon,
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
  const logs = await getVisitorLogsFromStore(300);

  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();

  const totalVisits = logs.length;
  const todayVisits = logs.filter((l) => new Date(l.createdAt).getTime() >= todayStart).length;

  const uniqueIps = new Set(logs.map((l) => l.ip));
  const uniqueVisitors = uniqueIps.size;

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
      percentage: totalVisits > 0 ? Math.round((data.count / totalVisits) * 100) : 0,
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
    totalVisits,
    todayVisits,
    uniqueVisitors,
    topCountries,
    topPages,
    recentVisitors: logs.slice(0, 200),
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
