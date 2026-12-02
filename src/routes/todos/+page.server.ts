import type { PageServerLoad } from './$types';
import {db, EJSON} from '#lib/mongo.server.ts';
import { error } from '@sveltejs/kit';

export const load: PageServerLoad = async ({ locals }) => {
	const todos = await db.collection("todos").find({done: false,  user_id:locals.user.id}) // get all not done todos
    const categories = await db.collection("categories").find({user_id:locals.user.id})
    return {todos:EJSON.serialize(await todos.toArray()), categories:EJSON.serialize(await categories.toArray())}
};

export const actions = {
	create: async ({ request, locals }) => {
		try{
			const data = await request.formData();
			let desc = data.get('description');
			if (desc.length > 200){ // maxlength
				desc = desc.substring(0,200);
			}
			const todo = {
					description: desc,
					done: false,
					user_id: locals.user.id
			}
			const { insertedId } = await db.collection('todos').insertOne(todo);
			const categoryId = data.get('categoryId');
			if (categoryId) {
				await db.collection('categories').updateOne(
					{
						_id: EJSON.deserialize({ $oid: categoryId }),
						user_id: locals.user.id
					},
					{ $addToSet: { matching_todos: insertedId } }
				);
			}
		}
		catch{
			error(500, "Couldn't add todo");
		}
	},

	delete: async ({ request, locals }) => {
		try{
			const data = await request.formData();
			const id = data.get('id');
			const bson_id = EJSON.deserialize({ $oid: id });
			await db.collection('todos').deleteOne({ _id: bson_id, user_id:locals.user.id });
		}
		catch{
			error(500, "Couldn't delete todo");
		}
	},
	create_category: async ({ request, locals }) => {
		try{
			const data = await request.formData();
			let name = data.get('name');
			if (name.length > 40){ // maxlength
				name = name.substring(0,40);
			}
			const category = {
					name: name,
					matching_todos: [],
					user_id: locals.user.id
			}
			await db.collection('categories').insertOne(category);
		}
		catch{
			error(500, "Couldn't add category");
		}
	},
	delete_categories: async ({ request, locals }) => {
		const data = await request.formData();
		const selectedIds = data.getAll('categoryIds');
		if (selectedIds.length == 0) console.log("ignore, nothing picked");

		const categoryIds = [];
		for (const id of selectedIds) {
			categoryIds.push(id);
		}

		try {
			const ids = categoryIds.map((id) => EJSON.deserialize({ $oid: id }));
			await db.collection('categories').deleteMany({
				_id: { $in: ids },
				user_id: locals.user.id
			});
		} catch {
			error(500, "Couldn't delete categories");
		}
	},

};
