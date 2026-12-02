import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

// ======================================
// CONEXIÓN DE UNIFIX CON SUPABASE
// ======================================

const SUPABASE_URL = "https://ztpxumkfkfcuerednhwh.supabase.co";

const SUPABASE_KEY = "sb_publishable_FLSkuklhM_Z2Yqb2aiXssg_904K7tE5";

export const db = createClient(SUPABASE_URL, SUPABASE_KEY);

console.log("UniFix conectado correctamente a Supabase");