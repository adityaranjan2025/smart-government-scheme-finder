const SUPABASE_URL = "https://fmbkfjqyhbzzsrxjtuja.supabase.co";

const SUPABASE_KEY = "sb_publishable_c6XWhqnlOw8FQYLdUa7v_A_Lk91drWB";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

window.supabaseClient = supabaseClient;

console.log("Supabase initialized successfully!");

async function testSupabaseConnection() {
    try {
        const response = await fetch(`${SUPABASE_URL}/auth/v1/health`, {
            headers: {
                apikey: SUPABASE_KEY
            }
        });

        if (response.ok) {
            console.log("Supabase connection successful!");
        } else {
            console.error("Connection failed:", response.status);
        }
    } catch (error) {
        console.error("Connection error:", error);
    }
}

testSupabaseConnection();