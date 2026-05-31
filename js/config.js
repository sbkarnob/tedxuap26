// ============================================
// TEDxUAP 2026 — Configuration
// ============================================
// ⚠️ এই ফাইলে তোমার নিজের credentials বসাও
// ============================================

const CONFIG = {

    // ---- Supabase ----
    // Supabase Dashboard > Settings > API থেকে পাবে
    SUPABASE_URL: 'https://ffhgfwjhsirxfhnwovtk.supabase.co',
    SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZmaGdmd2poc2lyeGZobndvdnRrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODAyMzgxNDYsImV4cCI6MjA5NTgxNDE0Nn0.V4X2UEZPBrJ8FEftJHTAq6Zrzmtzr9xliyqTJ-NtG48',

    // ---- EmailJS (optional) ----
    // Contact form থেকে email পাঠানোর জন্য
    // না বসালেও কাজ করবে, তবে email যাবে না
    EMAILJS_SERVICE_ID: 'service_x51soib',
    EMAILJS_TEMPLATE_ID: 'template_w7mfs4o',
    EMAILJS_PUBLIC_KEY: 'XtunnXSfB8WWHR1lH',

    // ---- Admin Email ----
    ADMIN_EMAIL: 'admin@tedxuap.com',

    // ---- Site ----
    SITE_NAME: 'TEDxUniversityofAsiaPacific',
    YEAR: '2026',

    // ---- Storage ----
    STORAGE_BUCKET: 'images',
    MAX_IMAGE_SIZE: 2 * 1024 * 1024,
    ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
};

window.CONFIG = CONFIG;