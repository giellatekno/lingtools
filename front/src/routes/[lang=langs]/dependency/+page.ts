import { dependency_parser } from "#lib/parsers.ts";
import { error } from "@sveltejs/kit";
import type { PageLoad } from "./$types";
import { tools_for } from "#lib/langs.ts";
import { api_fetch } from "#lib/api.ts";
import { StringResponse } from "#lib/types.ts";

export const load: PageLoad = async ({ url, params, fetch }) => {
    if (!tools_for[params.lang].includes("dependency")) {
        error(404, "Not Found");
    }
    const lang = params.lang;
    const q = url.searchParams.get("q");

    if (!q) {
        return {};
    }

    const api_path = `dependency/${lang}/${q}?format=text`;
    try {
        const result = await api_fetch(api_path, fetch, StringResponse);
        return { q, result: dependency_parser(result) };
    } catch (error) {
        return { error };
    }
};
