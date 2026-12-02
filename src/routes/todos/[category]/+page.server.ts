import type { PageServerLoad } from './$types';
import { db, EJSON } from '#lib/mongo.server.ts';

export const load: PageServerLoad = async ({ params, locals }) => {
	const id = EJSON.deserialize({ $oid: params.category });
	const category = await db.collection('categories').findOne({
		_id: id,
		user_id: locals.user.id
	});

	let matching_todos = [];

	if (category) matching_todos = category.matching_todos ;

	const todos = await db.collection('todos').find({
			_id: { $in: matching_todos },
			done: false,
			user_id: locals.user.id
		}).toArray();
	const categories = await db.collection('categories').find({ user_id: locals.user.id }).toArray();

	return {
		todos: EJSON.serialize(todos),
		categories: EJSON.serialize(categories),
		category: EJSON.serialize(category)
	};
};
