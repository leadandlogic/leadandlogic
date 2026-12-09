-- Lock down execute grants on the display-name helper to silence linter warnings.
-- We still want anon + authenticated to call it (comments need names visible to all visitors),
-- but we revoke from PUBLIC and grant explicitly so the linter sees an explicit policy.
REVOKE ALL ON FUNCTION public.get_public_display_names(uuid[]) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_public_display_names(uuid[]) TO anon, authenticated;

-- has_role and handle_new_user are existing definers; lock them down too
REVOKE ALL ON FUNCTION public.has_role(uuid, app_role) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, app_role) TO authenticated;

REVOKE ALL ON FUNCTION public.handle_new_user() FROM PUBLIC;
-- handle_new_user is only called by the auth trigger, no app-level grants needed