// Runs only on the server (Netlify Functions), never in the browser.
// Uses the SUPABASE_SERVICE_ROLE_KEY, which must never be exposed to the frontend.
import { createClient } from "@supabase/supabase-js";

const supabaseAdmin = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export const handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method not allowed" };
  }

  try {
    // 1. Verify the request is coming from a logged-in Admin.
    const authHeader = event.headers.authorization || "";
    const token = authHeader.replace("Bearer ", "");
    if (!token) return { statusCode: 401, body: "Missing auth token" };

    const { data: userData, error: userErr } = await supabaseAdmin.auth.getUser(token);
    if (userErr || !userData?.user) return { statusCode: 401, body: "Invalid session" };

    const { data: profile } = await supabaseAdmin
      .from("profiles")
      .select("role")
      .eq("id", userData.user.id)
      .single();

    if (!profile || profile.role !== "ADMIN") {
      return { statusCode: 403, body: "Only Admin accounts can create logins" };
    }

    // 2. Create the new login.
    const { email, password, full_name, role } = JSON.parse(event.body);
    const validRoles = ["BOT_CHAIR", "CMC", "PMU", "EMC_SEC", "EMC_FIN", "BOT_AUDIT", "ADMIN"];
    if (!email || !password || !full_name || !validRoles.includes(role)) {
      return { statusCode: 400, body: "Missing or invalid fields" };
    }

    const { data: created, error: createErr } = await supabaseAdmin.auth.admin.createUser({
      email, password, email_confirm: true,
    });
    if (createErr) return { statusCode: 400, body: createErr.message };

    const { error: profileErr } = await supabaseAdmin.from("profiles").insert({
      id: created.user.id, email, full_name, role,
    });
    if (profileErr) return { statusCode: 400, body: profileErr.message };

    return {
      statusCode: 200,
      body: JSON.stringify({ success: true, user_id: created.user.id }),
    };
  } catch (e) {
    return { statusCode: 500, body: e.message };
  }
};
