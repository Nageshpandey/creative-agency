import fs from 'fs';
import path from 'path';
import { connectToDatabase } from '@/lib/db';
import ContactInquiry from '@/models/ContactInquiry';

export interface InquiryItem {
  id: string;
  name: string;
  email: string;
  company?: string;
  phone?: string;
  websiteUrl?: string;
  projectType: string;
  budget?: string;
  timeline?: string;
  message: string;
  status: 'New' | 'In Progress' | 'Contacted' | 'Closed';
  notes?: string;
  ip?: string;
  location?: string;
  createdAt: string;
}

const LOCAL_JSON_PATH = path.join(process.cwd(), 'src', 'data', 'inquiries.json');

function getLocalInquiries(): InquiryItem[] {
  try {
    if (!fs.existsSync(LOCAL_JSON_PATH)) {
      return [];
    }
    const raw = fs.readFileSync(LOCAL_JSON_PATH, 'utf-8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('[InquiryStore] Error reading local JSON:', err);
    return [];
  }
}

function saveLocalInquiries(inquiries: InquiryItem[]) {
  try {
    const dir = path.dirname(LOCAL_JSON_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(LOCAL_JSON_PATH, JSON.stringify(inquiries, null, 2), 'utf-8');
  } catch (err) {
    console.error('[InquiryStore] Error writing local JSON:', err);
  }
}

export async function addInquiryToStore(data: {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  websiteUrl?: string;
  projectType: string;
  budget?: string;
  timeline?: string;
  message: string;
  ip?: string;
  location?: string;
}): Promise<InquiryItem> {
  const newItem: InquiryItem = {
    id: `inq_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    name: data.name,
    email: data.email,
    company: data.company || '',
    phone: data.phone || '',
    websiteUrl: data.websiteUrl || '',
    projectType: data.projectType,
    budget: data.budget || 'To be discussed',
    timeline: data.timeline || 'Immediate',
    message: data.message,
    status: 'New',
    notes: '',
    ip: data.ip || 'Unknown',
    location: data.location || 'Unknown',
    createdAt: new Date().toISOString(),
  };

  // Always save to local JSON file for instant offline / local dev support
  const localList = getLocalInquiries();
  localList.unshift(newItem);
  saveLocalInquiries(localList);

  // Also save to MongoDB if connected
  try {
    const db = await connectToDatabase();
    if (db) {
      await ContactInquiry.create({
        name: data.name,
        email: data.email,
        company: data.company,
        phone: data.phone,
        websiteUrl: data.websiteUrl,
        projectType: data.projectType,
        budget: data.budget,
        timeline: data.timeline,
        message: data.message,
        status: 'New',
        notes: '',
        ip: data.ip || 'Unknown',
        location: data.location || 'Unknown',
      });
    }
  } catch (err) {
    console.warn('[InquiryStore] Could not write to MongoDB, saved to local store:', err);
  }

  return newItem;
}

const deletedInquiryIds = new Set<string>();

export async function getInquiriesFromStore(filters?: {
  search?: string;
  projectType?: string;
  status?: string;
}): Promise<InquiryItem[]> {
  const isMongoConfigured = Boolean(process.env.MONGODB_URI);

  if (isMongoConfigured) {
    try {
      const db = await connectToDatabase();
      if (db) {
        const query: Record<string, unknown> = {};
        if (filters?.projectType && filters.projectType !== 'All') {
          query.projectType = filters.projectType;
        }
        if (filters?.status && filters.status !== 'All') {
          query.status = filters.status;
        }
        if (filters?.search) {
          const s = filters.search.trim();
          query.$or = [
            { name: { $regex: s, $options: 'i' } },
            { email: { $regex: s, $options: 'i' } },
            { company: { $regex: s, $options: 'i' } },
            { message: { $regex: s, $options: 'i' } },
          ];
        }

        const dbDocs = await ContactInquiry.find(query).sort({ createdAt: -1 }).lean();
        return (dbDocs || []).map((doc: Record<string, unknown>) => ({
          id: String(doc._id),
          name: String(doc.name || ''),
          email: String(doc.email || ''),
          company: String(doc.company || ''),
          phone: String(doc.phone || ''),
          projectType: String(doc.projectType || ''),
          budget: String(doc.budget || 'To be discussed'),
          message: String(doc.message || ''),
          status: (doc.status as InquiryItem['status']) || 'New',
          notes: String(doc.notes || ''),
          ip: String(doc.ip || 'Unknown'),
          location: String(doc.location || 'Unknown'),
          createdAt: doc.createdAt ? new Date(doc.createdAt as string | Date).toISOString() : new Date().toISOString(),
        }));
      }
    } catch (err) {
      console.warn('[InquiryStore] MongoDB fetch error:', err);
      return [];
    }
    return [];
  }

  // Offline local fallback when MongoDB is not configured
  const localList = getLocalInquiries();
  let list = localList.filter((i) => !deletedInquiryIds.has(i.id) && !deletedInquiryIds.has(i.email));

  // Filter out any explicitly deleted items
  list = list.filter((i) => !deletedInquiryIds.has(i.id) && !deletedInquiryIds.has(i.email));

  // Sort by createdAt descending
  list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  // Apply filters
  if (filters?.search) {
    const s = filters.search.toLowerCase();
    list = list.filter(
      (item) =>
        item.name.toLowerCase().includes(s) ||
        item.email.toLowerCase().includes(s) ||
        (item.company && item.company.toLowerCase().includes(s)) ||
        item.message.toLowerCase().includes(s)
    );
  }

  if (filters?.projectType && filters.projectType !== 'All') {
    list = list.filter((item) => item.projectType === filters.projectType);
  }

  if (filters?.status && filters.status !== 'All') {
    list = list.filter((item) => item.status === filters.status);
  }

  return list;
}

export async function updateInquiryStatusInStore(
  id: string,
  updates: { status?: InquiryItem['status']; notes?: string }
): Promise<boolean> {
  let updated = false;

  // Local JSON update
  const localList = getLocalInquiries();
  const idx = localList.findIndex((item) => item.id === id);
  if (idx !== -1) {
    if (updates.status) localList[idx].status = updates.status;
    if (updates.notes !== undefined) localList[idx].notes = updates.notes;
    saveLocalInquiries(localList);
    updated = true;
  }

  // MongoDB update if connected
  try {
    const db = await connectToDatabase();
    if (db) {
      const cleanUpdates: Record<string, unknown> = {};
      if (updates.status) cleanUpdates.status = updates.status;
      if (updates.notes !== undefined) cleanUpdates.notes = updates.notes;

      const isObjectId = Boolean(id.match(/^[0-9a-fA-F]{24}$/));
      if (isObjectId) {
        await ContactInquiry.findByIdAndUpdate(id, cleanUpdates);
        updated = true;
      } else {
        const matchedItem = localList.find((i) => i.id === id);
        if (matchedItem) {
          await ContactInquiry.findOneAndUpdate({ email: matchedItem.email }, cleanUpdates);
          updated = true;
        }
      }
    }
  } catch (err) {
    console.warn('[InquiryStore] MongoDB update fallback error:', err);
  }

  return updated;
}

export async function deleteInquiryFromStore(id: string): Promise<boolean> {
  if (!id) return false;

  deletedInquiryIds.add(id);

  const localList = getLocalInquiries();
  const matchedItem = localList.find((i) => i.id === id);
  if (matchedItem?.email) deletedInquiryIds.add(matchedItem.email);

  const filtered = localList.filter((item) => item.id !== id);
  if (filtered.length !== localList.length) {
    saveLocalInquiries(filtered);
  }

  try {
    const db = await connectToDatabase();
    if (db) {
      const isObjectId = Boolean(id.match(/^[0-9a-fA-F]{24}$/));
      const queryOr: Record<string, unknown>[] = [{ id: id }];
      if (isObjectId) queryOr.push({ _id: id });
      if (matchedItem?.email) queryOr.push({ email: matchedItem.email });

      await ContactInquiry.deleteMany({ $or: queryOr });
    }
  } catch (err) {
    console.warn('[InquiryStore] MongoDB delete fallback warning:', err);
  }

  return true;
}
