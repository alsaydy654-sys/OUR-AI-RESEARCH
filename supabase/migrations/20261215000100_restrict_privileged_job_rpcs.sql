-- Keep privileged job RPCs callable only by the trusted Edge Function service role.
-- The orchestrator uses the service-role client; browser clients must not invoke these functions directly.
REVOKE ALL ON FUNCTION public.create_research_job(text, text, text, text, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.create_research_job(text, text, text, text, text) TO service_role;

-- Cancellation has no owner_id/auth.uid enforcement in the current schema.
-- Disable it for browser roles until ownership-aware authorization is implemented.
REVOKE ALL ON FUNCTION public.cancel_research_job(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.cancel_research_job(uuid) TO service_role;
