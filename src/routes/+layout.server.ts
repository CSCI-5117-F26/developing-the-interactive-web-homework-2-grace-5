import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
    if (locals.user){
        return {user_email: locals.user.email ?? ""}
    }
    return {user_email: ""}
};