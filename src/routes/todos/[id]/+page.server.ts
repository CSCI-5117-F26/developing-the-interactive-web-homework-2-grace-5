import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import {db, EJSON} from '#lib/mongo.server.ts'

export const load: PageServerLoad = async ({ params }) => {
    try {
        const { id } = params
        const bson_id = EJSON.deserialize({$oid:id})
        const todo = await db.collection("todos").findOne({_id:bson_id}) //all decks
        if (todo) {
            return {todo:EJSON.serialize(todo)}
        } else {
            error(404, 'Not found');
        }
    } catch {
        error(404, 'Not found');
    }
};