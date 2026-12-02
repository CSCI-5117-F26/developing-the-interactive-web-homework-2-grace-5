import type { PageServerLoad } from './$types';
import {db, EJSON} from '#lib/mongo.server.ts';
import { error } from '@sveltejs/kit';

export const load: PageServerLoad = async ({ locals }) => {
	const todos = await db.collection("todos").find({done: true, user_id:locals.user.id}) // get all done todos
    const categories = await db.collection("categories").find({user_id:locals.user.id})
    return {todos:EJSON.serialize(await todos.toArray()), categories:EJSON.serialize(await categories.toArray())}
};


export const actions = {
    delete: async ({ request, locals }) => {
        try{
            const data = await request.formData();
            const id = data.get('id');
            const bson_id = EJSON.deserialize({ $oid: id });
            await db.collection('todos').deleteOne({ _id: bson_id, user_id: locals.user.id });
        }
        catch{
            error(500, "Couldn't delete todo");
        }
    },
};

