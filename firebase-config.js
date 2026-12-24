// ১. প্রাইমারি ও ব্যাকআপ Firebase Database URL
const PRIMARY_DB_URL = "https://live-sports-49b3c-default-rtdb.firebaseio.com";
const BACKUP_DB_URL  = "https://lispo-2-default-rtdb.firebaseio.com"; // দ্বিতীয় ব্যাকআপ প্রজেক্ট থাকলে তার লিংক এখানে দিন

// জরুরি প্রয়োজনে নিচের লাইনটি BACKUP_DB_URL করে দিলেই পুরো সাইট ব্যাকআপ সার্ভারে চলবে
const DB_URL = PRIMARY_DB_URL;

// ২. অফলাইন ও ব্যাকআপ-সাপোর্টেড ডেটা ফেচ ফাংশন (মাঠে ইন্টারনেট বা সার্ভার ডাউন থাকলে লোকাল ব্যাকআপ থেকে দেখাবে)
async function lispoSafeFetch(path, options) {
  const cleanPath = path.split('?')[0];
  const cacheKey = "lispo_offline_cache_" + cleanPath.replace(/[^a-zA-Z0-9_]/g, '_');

  // ডেটা সেভ বা আপডেট (POST / PATCH / PUT / DELETE)
  if (options && options.method && options.method !== 'GET') {
    try {
      const res = await fetch(DB_URL + path, options);
      if (!res.ok) throw new Error("Server Error: " + res.status);
      return res;
    } catch (err) {
      const queue = JSON.parse(localStorage.getItem('lispo_pending_sync') || '[]');
      queue.push({ path: path, options: options, time: Date.now() });
      localStorage.setItem('lispo_pending_sync', JSON.stringify(queue));
      alert("⚠️ ইন্টারনেট বা সার্ভার সংযোগ নেই! ডেটাটি আপনার ডিভাইসে অফলাইন ব্যাকআপে সেভ রাখা হয়েছে। নেট এলে অটোমেটিক সিঙ্ক হয়ে যাবে।");
      return { ok: true, json: async () => ({ offlineSaved: true }) };
    }
  }

  // ডেটা পড়া (GET)
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    const res = await fetch(DB_URL + path, { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    try {
      localStorage.setItem(cacheKey, JSON.stringify(data));
    } catch (e) {}
    return { ok: true, json: async () => data };
  } catch (err) {
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      console.warn("Offline Cache Loaded for:", cleanPath);
      return { ok: true, json: async () => JSON.parse(cached) };
    }
    throw err;
  }
}

// ৩. নেট ফিরে এলে অফলাইনে সেভ করা ডেটা অটোমেটিক ডাটাবেসে পাঠানো
async function syncPendingOfflineData() {
  const queue = JSON.parse(localStorage.getItem('lispo_pending_sync') || '[]');
  if (queue.length === 0) return;
  const remaining = [];
  for (let i = 0; i < queue.length; i++) {
    try {
      const r = await fetch(DB_URL + queue[i].path, queue[i].options);
      if (!r.ok) remaining.push(queue[i]);
    } catch (e) {
      remaining.push(queue[i]);
    }
  }
  localStorage.setItem('lispo_pending_sync', JSON.stringify(remaining));
  if (remaining.length < queue.length) {
    alert("✅ ইন্টারনেট সংযোগ ফিরে আসায় অফলাইনে সেভ করা " + (queue.length - remaining.length) + "টি ডেটা ডাটাবেসে সিঙ্ক হয়েছে!");
  }
}

window.addEventListener('online', syncPendingOfflineData);

