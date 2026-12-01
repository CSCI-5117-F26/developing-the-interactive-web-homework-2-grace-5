import type { PageServerLoad } from './$types';
import {db, EJSON} from '#lib/mongo.server.ts';
import { error } from '@sveltejs/kit';

export const load: PageServerLoad = async ({ locals }) => {
	const todos = await db.collection("todos").find({done: true, user_id:locals.user.id}) // get all done todos
    
    return {todos:EJSON.serialize(await todos.toArray())}
};


export const actions = {
    delete: async ({ request }) => {
        try{
            const data = await request.formData();
            const id = data.get('id');
            const bson_id = EJSON.deserialize({ $oid: id });
            await db.collection('todos').deleteOne({ _id: bson_id });
        }
        catch{
            error(500, "Couldn't delete todo");
        }
    },
};

