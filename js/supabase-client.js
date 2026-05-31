// ============================================
// TEDxUAP 2026 — Supabase Client
// ============================================

class SupabaseClient {
    constructor() {
        this.client = null;
        this.currentUser = null;
        this.init();
    }

    init() {
        if (typeof supabase !== 'undefined' && window.CONFIG && window.CONFIG.SUPABASE_URL) {
            this.client = supabase.createClient(window.CONFIG.SUPABASE_URL, window.CONFIG.SUPABASE_ANON_KEY);
            this.client.auth.onAuthStateChange((event, session) => {
                this.currentUser = session?.user || null;
                document.dispatchEvent(new CustomEvent('authChange', { detail: { user: this.currentUser, event } }));
            });
            this.client.auth.getSession().then(({ data: { session } }) => {
                this.currentUser = session?.user || null;
            });
        }
    }

    // ========== AUTH ==========
    async signIn(email, password) {
        const { data, error } = await this.client.auth.signInWithPassword({ email, password });
        if (error) throw error;
        return data;
    }
    async signOut() {
        const { error } = await this.client.auth.signOut();
        if (error) throw error;
        this.currentUser = null;
    }
    async getSession() {
        const { data, error } = await this.client.auth.getSession();
        if (error) throw error;
        return data.session;
    }
    isAuthenticated() { return !!this.currentUser; }

    // ========== GENERIC CRUD ==========
    async getAll(table) {
        const { data, error } = await this.client.from(table).select('*').order('order_index', { ascending: true });
        if (error) throw error;
        return data;
    }
    async getActive(table) {
        const { data, error } = await this.client.from(table).select('*').eq('is_active', true).order('order_index', { ascending: true });
        if (error) throw error;
        return data;
    }
    async getById(table, id) {
        const { data, error } = await this.client.from(table).select('*').eq('id', id).single();
        if (error) throw error;
        return data;
    }
    async create(table, rowData) {
        const { data, error } = await this.client.from(table).insert(rowData).select().single();
        if (error) throw error;
        return data;
    }
    async update(table, id, rowData) {
        rowData.updated_at = new Date().toISOString();
        const { data, error } = await this.client.from(table).update(rowData).eq('id', id).select().single();
        if (error) throw error;
        return data;
    }
    async remove(table, id) {
        const { error } = await this.client.from(table).delete().eq('id', id);
        if (error) throw error;
    }

    // ========== EVENT DETAILS ==========
    async getEventDetails() {
        const { data, error } = await this.client.from('event_details').select('*');
        if (error) throw error;
        const obj = {};
        data.forEach(i => { obj[i.key] = i.value; });
        return obj;
    }
    async updateEventDetail(key, value) {
        const { data, error } = await this.client.from('event_details').upsert({ key, value, updated_at: new Date().toISOString() }).select().single();
        if (error) throw error;
        return data;
    }

    // ========== CONTACT MESSAGES ==========
    async submitMessage(d) {
        const { data, error } = await this.client.from('contact_messages').insert({ name: d.name, email: d.email, subject: d.subject, message: d.message }).select().single();
        if (error) throw error;
        return data;
    }
    async getMessages() {
        const { data, error } = await this.client.from('contact_messages').select('*').order('created_at', { ascending: false });
        if (error) throw error;
        return data;
    }
    async markRead(id) {
        const { error } = await this.client.from('contact_messages').update({ is_read: true }).eq('id', id);
        if (error) throw error;
    }
    async deleteMessage(id) {
        const { error } = await this.client.from('contact_messages').delete().eq('id', id);
        if (error) throw error;
    }
    async unreadCount() {
        const { count, error } = await this.client.from('contact_messages').select('*', { count: 'exact', head: true }).eq('is_read', false);
        if (error) throw error;
        return count;
    }

    // ========== ADMIN PROFILE ==========
    async getAdminProfile() {
        if (!this.currentUser) return null;
        const { data, error } = await this.client.from('admin_users').select('*').eq('user_id', this.currentUser.id).single();
        if (error && error.code !== 'PGRST116') throw error;
        return data;
    }
    async createAdminProfile(name) {
        if (!this.currentUser) throw new Error('Not authenticated');
        const { data, error } = await this.client.from('admin_users').upsert({ user_id: this.currentUser.id, full_name: name }).select().single();
        if (error) throw error;
        return data;
    }

    // ========== IMAGE UPLOAD ==========
    async uploadImage(file, folder = 'general') {
        if (!window.CONFIG.ALLOWED_IMAGE_TYPES.includes(file.type)) throw new Error('Invalid file type.');
        if (file.size > window.CONFIG.MAX_IMAGE_SIZE) throw new Error('File too large. Max 2MB.');
        const ext = file.name.split('.').pop();
        const name = `${folder}/${Date.now()}_${Math.random().toString(36).substr(2, 8)}.${ext}`;
        const { data, error } = await this.client.storage.from(window.CONFIG.STORAGE_BUCKET).upload(name, file, { cacheControl: '3600', upsert: false });
        if (error) throw error;
        const { data: { publicUrl } } = this.client.storage.from(window.CONFIG.STORAGE_BUCKET).getPublicUrl(name);
        return publicUrl;
    }
}

window.db = new SupabaseClient();