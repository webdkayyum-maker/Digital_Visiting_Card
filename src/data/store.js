const STORAGE_KEYS = {
  EMPLOYEES: 'almas_digital_id_employees_v1',
  COMPANY: 'almas_digital_id_company_v1',
  ADMIN_AUTH: 'almas_digital_id_admin_session_v1',
  ADMIN_CREDS: 'almas_digital_id_admin_creds_v1',
  EMP_AUTH: 'almas_digital_id_emp_session_v1',
};

export const DEFAULT_COMPANY = {
  isCompany: true,
  companyName: 'Almas Perfume',
  name: 'Almas Perfume',
  role: 'Fine Fragrances • Attars • Oud',
  tagline: 'Crafting Timeless Arabian & French Fragrances',
  logo: '/logo.png',
  photo: '',
  phone: '+91 9984450152',
  whatsapp: '+91 9984450152',
  email: 'info@almasperfume.com',
  website: 'https://almasperfume.com',
  address: 'Shop No 9 & 9/A, 99 Haji Mahal, Mohammed Ali Road, Mumbai - 400003',
  bio: 'Welcome to Almas Perfume — your destination for signature attars, luxurious oud blends, and long-lasting fine fragrances crafted in the heart of Mumbai. Connect with us to explore our latest collections or bulk & retail inquiries.',
  socials: {
    instagram: 'https://instagram.com/almasperfume',
    facebook: 'https://facebook.com/almasperfume',
    youtube: 'https://youtube.com/@almasperfume',
    linkedin: '',
    twitter: '',
  },
};

export const SEED_EMPLOYEES = [
  {
    id: 'ALM001',
    qrToken: 'alm001-k9x2p4',
    loginId: 'ALM001',
    password: 'password123',
    name: 'Abdul Kayyum Shekh',
    role: 'Web Developer',
    companyName: 'Almas Perfume',
    logo: '/logo.png',
    phone: '+91 9984450152',
    whatsapp: '+91 9984450152',
    email: 'abdulkayyumshekhjnu@gmail.com',
    website: 'https://almasperfume.com',
    address: 'Shop No 9 & 9/A, 99 Haji Mahal, Mohammed Ali Road, Mumbai - 400003',
    photo: '/photos/alm001.png',
    bio: 'Hi, I am Abdul Kayyum Shekh, working as Web Developer at Almas Perfume. Feel free to reach out for digital experiences, catalog inquiries, or technical collaborations.',
    socials: {
      instagram: 'https://instagram.com/almasperfume',
      facebook: 'https://facebook.com/almasperfume',
      linkedin: 'https://linkedin.com',
      youtube: '',
      twitter: '',
    },
    active: true,
    createdAt: '2026-12-26T12:00:00.000Z',
  },
  {
    id: 'ALM002',
    qrToken: 'alm002-m7q4w8',
    loginId: 'ALM002',
    password: 'password123',
    name: 'Azhan Shaikh',
    role: 'Accountant',
    companyName: 'Almas Perfume',
    logo: '/logo.png',
    phone: '+91 9820112233',
    whatsapp: '+91 9820112233',
    email: 'azhanshaikh@almasperfume.com',
    website: 'https://almasperfume.com',
    address: 'Shop No 9 & 9/A, 99 Haji Mahal, Mohammed Ali Road, Mumbai - 400003',
    photo: '/photos/alm002.jpg',
    bio: 'Hi, I am Azhan Shaikh, managing accounts and billing operations at Almas Perfume. Connect with me for invoices, payment confirmations, and vendor accounts.',
    socials: {
      instagram: 'https://instagram.com/almasperfume',
      facebook: 'https://facebook.com/almasperfume',
      linkedin: '',
      youtube: '',
      twitter: '',
    },
    active: true,
    createdAt: '2026-12-26T12:05:00.000Z',
  },
  {
    id: 'ALM003',
    qrToken: 'alm003-r3v8n1',
    loginId: 'ALM003',
    password: 'password123',
    name: 'Ashfar Shaikh',
    role: 'Sales Executive',
    companyName: 'Almas Perfume',
    logo: '/logo.png',
    phone: '+91 9820445566',
    whatsapp: '+91 9820445566',
    email: 'ashfar.shaikh@almasperfume.com',
    website: 'https://almasperfume.com',
    address: 'Shop No 9 & 9/A, 99 Haji Mahal, Mohammed Ali Road, Mumbai - 400003',
    photo: '/photos/alm003.png',
    bio: 'Hi, I am Ashfar Shaikh, Sales Executive at Almas Perfume. Reach out anytime for retail orders, wholesale fragrance pricing, and personalized perfume recommendations.',
    socials: {
      instagram: 'https://instagram.com/almasperfume',
      facebook: 'https://facebook.com/almasperfume',
      linkedin: '',
      youtube: '',
      twitter: '',
    },
    active: true,
    createdAt: '2026-12-26T12:10:00.000Z',
  },
];

export const DEFAULT_ADMIN_CREDS = {
  username: 'admin',
  password: 'almas@2026',
};

function safeRead(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function safeWrite(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err?.message || 'Storage quota exceeded. Try a smaller image.' };
  }
}

export function loadEmployees() {
  const stored = safeRead(STORAGE_KEYS.EMPLOYEES, null);
  if (Array.isArray(stored) && stored.length > 0) {
    return stored;
  }
  if (Array.isArray(stored) && stored.length === 0) {
    return [];
  }
  safeWrite(STORAGE_KEYS.EMPLOYEES, SEED_EMPLOYEES);
  return SEED_EMPLOYEES;
}

export function saveEmployees(list) {
  return safeWrite(STORAGE_KEYS.EMPLOYEES, list);
}

export function loadCompany() {
  const stored = safeRead(STORAGE_KEYS.COMPANY, null);
  if (stored && typeof stored === 'object') {
    return {
      ...DEFAULT_COMPANY,
      ...stored,
      socials: {
        ...DEFAULT_COMPANY.socials,
        ...(stored.socials || {}),
      },
    };
  }
  safeWrite(STORAGE_KEYS.COMPANY, DEFAULT_COMPANY);
  return DEFAULT_COMPANY;
}

export function saveCompany(company) {
  return safeWrite(STORAGE_KEYS.COMPANY, company);
}

export function loadAdminCreds() {
  return safeRead(STORAGE_KEYS.ADMIN_CREDS, DEFAULT_ADMIN_CREDS);
}

export function saveAdminCreds(creds) {
  return safeWrite(STORAGE_KEYS.ADMIN_CREDS, creds);
}

export function isAdminLoggedIn() {
  return safeRead(STORAGE_KEYS.ADMIN_AUTH, false) === true;
}

export function setAdminLoggedIn(status) {
  safeWrite(STORAGE_KEYS.ADMIN_AUTH, Boolean(status));
}

export function getEmployeeSessionId() {
  return safeRead(STORAGE_KEYS.EMP_AUTH, null);
}

export function setEmployeeSessionId(empId) {
  safeWrite(STORAGE_KEYS.EMP_AUTH, empId || null);
}

export function suggestNextEmployeeId(employees) {
  let maxNum = 0;
  for (const emp of employees) {
    const match = String(emp.id || '').match(/(\d+)$/);
    if (match) {
      const n = parseInt(match[1], 10);
      if (n > maxNum) maxNum = n;
    }
  }
  return `ALM${String(maxNum + 1).padStart(3, '0')}`;
}
