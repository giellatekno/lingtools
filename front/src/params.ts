import { defineParams } from "@sveltejs/kit/params";
import { langs } from "#lib/langs.ts";

const matchLangs = (param: string) => {
    return langs.includes(param);
};

export const params = defineParams({
    langs: (param) => (matchLangs(param) ? param : undefined),
});
