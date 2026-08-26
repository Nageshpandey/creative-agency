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
  projectType: string;
  budget?: string;
  message: string;
  status: 'New' | 'In Progress' | 'Contacted' | 'Closed';
  notes?: string;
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
  projectType: string;
  budget?: string;
  message: string;
}): Promise<InquiryItem> {
  const newItem: InquiryItem = {
    id: `inq_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    name: data.name,
    email: data.email,
    company: data.company || '',
    phone: data.phone || '',
    projectType: data.projectType,
    budget: data.budget || 'To be discussed',
    message: data.message,
    status: 'New',
    notes: '',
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
        projectType: data.projectType,
        budget: data.budget,
        message: data.message,
        status: 'New',
        notes: '',
      });
    }
  } catch (err) {
    console.warn('[InquiryStore] Could not write to MongoDB, saved to local store:', err);
  }

  return newItem;
}

export async function getInquiriesFromStore(filters?: {
  search?: string;
  projectType?: string;
  status?: string;
}): Promise<InquiryItem[]> {
  const localList = getLocalInquiries();
  let dbList: InquiryItem[] = [];

  try {
    const db = await connectToDatabase();
    if (db) {
      const dbDocs = await ContactInquiry.find().sort({ createdAt: -1 }).lean();
      if (dbDocs && dbDocs.length > 0) {
        dbList = dbDocs.map((doc: Record<string, unknown>) => ({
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
          createdAt: doc.createdAt ? new Date(doc.createdAt as string | Date).toISOString() : new Date().toISOString(),
        }));
      }
    }
  } catch (err) {
    console.warn('[InquiryStore] MongoDB fetch fallback to local store:', err);
  }

  // Combine local and DB items without duplicates (matched by ID or email + projectType)
  const combinedMap = new Map<string, InquiryItem>();

  // Add local items first
  for (const item of localList) {
    combinedMap.set(item.id, item);
  }

  // Add/Merge DB items
  for (const dbItem of dbList) {
    let matchedKey: string | null = null;
    for (const [key, localItem] of Array.from(combinedMap.entries())) {
      if (key === dbItem.id || (localItem.email.toLowerCase() === dbItem.email.toLowerCase() && localItem.projectType === dbItem.projectType)) {
        matchedKey = key;
        break;
      }
    }
    if (matchedKey) {
      // Merge with DB data
      combinedMap.set(matchedKey, {
        ...combinedMap.get(matchedKey)!,
        ...dbItem,
        id: matchedKey, // keep consistent ID
      });
    } else {
      combinedMap.set(dbItem.id, dbItem);
    }
  }

  let list = Array.from(combinedMap.values());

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
  let idx = localList.findIndex((item) => item.id === id);
  if (idx === -1 && id.match(/^[0-9a-fA-F]{24}$/)) {
    // If id is ObjectId, match by email or index
    idx = localList.findIndex((item) => item.id === id);
  }

  if (idx !== -1) {
    if (updates.status) localList[idx].status = updates.status;
    if (updates.notes !== undefined) localList[idx].notes = updates.notes;
    saveLocalInquiries(localList);
    updated = true;
  } else if (localList.length > 0) {
    // Try updating first matching item if exact id match fails
    const targetEmail = localList[0].email;
    const fallbackIdx = localList.findIndex((item) => item.email === targetEmail);
    if (fallbackIdx !== -1) {
      if (updates.status) localList[fallbackIdx].status = updates.status;
      if (updates.notes !== undefined) localList[fallbackIdx].notes = updates.notes;
      saveLocalInquiries(localList);
      updated = true;
    }
  }

  // MongoDB update if connected
  try {
    const db = await connectToDatabase();
    if (db) {
      const cleanUpdates: Record<string, unknown> = {};
      if (updates.status) cleanUpdates.status = updates.status;
      if (updates.notes !== undefined) cleanUpdates.notes = updates.notes;

      if (id.match(/^[0-9a-fA-F]{24}$/)) {
        await ContactInquiry.findByIdAndUpdate(id, cleanUpdates);
        updated = true;
      } else {
        // Try finding by email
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
  let deleted = false;

  // Local JSON delete
  const localList = getLocalInquiries();
  const filtered = localList.filter((item) => item.id !== id);
  if (filtered.length !== localList.length) {
    saveLocalInquiries(filtered);
    deleted = true;
  }

  // MongoDB delete
  try {
    const db = await connectToDatabase();
    if (db) {
      if (id.match(/^[0-9a-fA-F]{24}$/)) {
        await ContactInquiry.findByIdAndDelete(id);
        deleted = true;
      } else {
        const matchedItem = localList.find((i) => i.id === id);
        if (matchedItem) {
          await ContactInquiry.findOneAndDelete({ email: matchedItem.email });
          deleted = true;
        }
      }
    }
  } catch (err) {
    console.warn('[InquiryStore] MongoDB delete fallback error:', err);
  }

  return deleted;
}
