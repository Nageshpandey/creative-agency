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
  deviceType: 'Mobile' | 'Desktop' | 'Tablet';
  browser: string;
  os: string;
  duration?: number;
  createdAt: string;
  updatedAt?: string;
}

const LOCAL_VISITORS_PATH = path.join(process.cwd(), 'src', 'data', 'visitors.json');

// In-memory cache for IP geo lookups to prevent rate limiting
const geoCache = new Map<string, { country: string; countryCode: string; city: string; region: string; isp: string }>();

function parseUserAgent(ua: string) {
  let deviceType: 'Mobile' | 'Desktop' | 'Tablet' = 'Desktop';
  if (/mobile/i.test(ua)) deviceType = 'Mobile';
  else if (/tablet|ipad/i.test(ua)) deviceType = 'Tablet';

  let browser = 'Unknown Browser';
  if (/chrome|crios/i.test(ua) && !/edge|edg|opr\//i.test(ua)) browser = 'Chrome';
  else if (/firefox|fxios/i.test(ua)) browser = 'Firefox';
  else if (/safari/i.test(ua) && !/chrome|crios/i.test(ua)) browser = 'Safari';
  else if (/edg/i.test(ua)) browser = 'Edge';
  else if (/opr|opera/i.test(ua)) browser = 'Opera';

  let os = 'Unknown OS';
  if (/windows/i.test(ua)) os = 'Windows';
  else if (/macintosh|mac os x/i.test(ua)) os = 'macOS';
  else if (/android/i.test(ua)) os = 'Android';
  else if (/iphone|ipad|ipod/i.test(ua)) os = 'iOS';
  else if (/linux/i.test(ua)) os = 'Linux';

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

export async function resolveIpGeolocation(ip: string, headers?: Headers): Promise<{
  country: string;
  countryCode: string;
  city: string;
  region: string;
  isp: string;
}> {
  // 1. Check if hosting platform provided geo headers (e.g. Vercel or Cloudflare)
  if (headers) {
    const vercelCountry = headers.get('x-vercel-ip-country');
    const vercelCity = headers.get('x-vercel-ip-city');
    const vercelRegion = headers.get('x-vercel-ip-country-region');
    const cfCountry = headers.get('cf-ipcountry');

    if (vercelCountry || cfCountry) {
      const code = (vercelCountry || cfCountry || 'UN').toUpperCase();
      let countryName = code;
      try {
        const regionNames = new Intl.DisplayNames(['en'], { type: 'region' });
        countryName = regionNames.of(code) || code;
      } catch {
        countryName = code;
      }

      return {
        country: countryName,
        countryCode: code,
        city: vercelCity ? decodeURIComponent(vercelCity) : 'Unknown',
        region: vercelRegion || 'Unknown',
        isp: 'Cloud Edge',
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
    return geoCache.get(ip)!;
  }

  // 4. Fallback lookup via public IP geolocation API
  try {
    const response = await fetch(`http://ip-api.com/json/${ip}?fields=status,country,countryCode,regionName,city,isp`, {
      next: { revalidate: 3600 },
    });
    const data = await response.json();

    if (data.status === 'success') {
      const geoInfo = {
        country: data.country || 'Unknown',
        countryCode: data.countryCode || 'UN',
        city: data.city || 'Unknown',
        region: data.regionName || 'Unknown',
        isp: data.isp || 'Unknown',
      };
      geoCache.set(ip, geoInfo);
      return geoInfo;
    }
  } catch (err) {
    console.warn('[VisitorStore] IP Geolocation lookup error:', err);
  }

  return {
    country: 'Unknown',
    countryCode: 'UN',
    city: 'Unknown',
    region: 'Unknown',
    isp: 'Unknown',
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
}): Promise<VisitorLogItem> {
  const { sessionId, ip, path: reqPath, referrer = 'Direct', userAgent = '', headers, duration = 0 } = params;
  const { deviceType, browser, os } = parseUserAgent(userAgent);
  const geo = await resolveIpGeolocation(ip, headers);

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
          return {
            id: doc.sessionId || doc._id.toString(),
            sessionId: doc.sessionId || doc._id.toString(),
            ip: doc.ip || 'Unknown',
            country,
            countryCode,
            city: doc.city || 'Unknown',
            region: doc.region || 'Unknown',
            isp: doc.isp || 'Unknown',
            path: doc.path || '/',
            referrer: doc.referrer || 'Direct',
            userAgent: doc.userAgent || '',
            deviceType: doc.deviceType || 'Desktop',
            browser: doc.browser || 'Unknown',
            os: doc.os || 'Unknown',
            duration: typeof doc.duration === 'number' ? doc.duration : 0,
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
    return { ...l, country };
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
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);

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
