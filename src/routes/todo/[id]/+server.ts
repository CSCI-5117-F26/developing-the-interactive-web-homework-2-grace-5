import { error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import {db, EJSON} from '#lib/mongo.server.ts'

// When a todo is checked
export const PUT: RequestHandler = async ({request, params, locals}) => {
	try{
		const { id } = params
		const { done } = await request.json();
		const bson_id = EJSON.deserialize({$oid:id})
		const result = await db.collection("todos").updateOne({_id:bson_id, user_id:locals.user.id}, {
				$set: { 'done': done },
		}) 
		if (EJSON.serialize(result).modifiedCount == 0){
			console.log("Error: failed to modify a todo ")
		}
		return new Response(EJSON.serialize(result));
	}
	catch {
		error(500, "Couldn't tick todo");
	}
};