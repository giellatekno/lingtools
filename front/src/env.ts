import { defineEnvVars } from "@sveltejs/kit/env";

export const variables = defineEnvVars({
    PUBLIC_API_ROOT: { public: true, schema: (input) => input ?? "" },
});
