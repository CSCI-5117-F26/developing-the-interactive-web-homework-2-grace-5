import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import {db, EJSON} from '#lib/mongo.server.ts'

export const load: PageServerLoad = async ({ params, locals }) => {
    try {
        const { id } = params
        const bson_id = EJSON.deserialize({$oid:id})
        const todo = await db.collection("todos").findOne({_id:bson_id, user_id:locals.user.id})
        if (todo) {
            return {todo:EJSON.serialize(todo)}
        } else {
            error(404, 'Not found');
        }
    } catch {
        error(404, 'Not found');
    }
};

export const actions = {
	update: async ({ request, params }) => {
		try{
			const data = await request.formData();
			const id = params;
			const bson_id = EJSON.deserialize({ $oid: id });
			let desc = data.get('description');
			if (desc.length > 200){ // maxlength
				desc = desc.substring(0,200);
			}
			const todo = {
					'description': desc,
					'done': (data.get('done') === "on")
			}
		    await db.collection('todos').updateOne({_id:bson_id}, {
                $set: todo
            })
		}
		catch{
			error(500, "Couldn't update todo");
		}
	}
};
