import { supabase } from "@/lib/supabase";

export default async function SupabaseTest() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  const { data, error } = await supabase
    .from("projects")
    .select("id")
    .limit(1);

  return (
    <main className="min-h-screen p-10">
      <h1 className="text-3xl font-bold">Supabase Diagnostic</h1>

      <div className="mt-8 space-y-4 font-mono">
        <p>
          URL loaded:{" "}
          <strong>{url ? "YES" : "NO"}</strong>
        </p>

        <p>
          Key loaded:{" "}
          <strong>{key ? "YES" : "NO"}</strong>
        </p>

        <p>
          Key starts correctly:{" "}
          <strong>
            {key?.startsWith("sb_publishable_") ? "YES" : "NO"}
          </strong>
        </p>

        <p>
          Key length:{" "}
          <strong>{key ? key.length : 0}</strong>
        </p>

        <p>
          Supabase query:{" "}
          <strong>{error ? error.message : "SUCCESS"}</strong>
        </p>

        <p>
          Data returned:{" "}
          <strong>{JSON.stringify(data)}</strong>
        </p>
      </div>
    </main>
  );
}