import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from "https://esm.sh/@supabase/supabase-js@2"

serve(async (req: Request) => {
  const url = new URL(req.url)

  // short code বের করা
  const shortCode = url.pathname.split("/").filter(Boolean).pop()

  if (!shortCode) {
    return new Response("Invalid URL", { status: 400 })
  }

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL") ?? "",
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
  )

  // ডাটাবেস থেকে original url আনা
  const { data, error } = await supabase
    .from("urls")
    .select("original_url")
    .eq("short_code", shortCode)
    .single()

  if (error || !data) {
    return new Response("URL not found", { status: 404 })
  }

  // redirect
  return Response.redirect(data.original_url, 302)
})