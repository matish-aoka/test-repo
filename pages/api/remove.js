import {removeTodo} from '../../lib/store'

export default async (req, res) => {
    if(!req.query.todo) {
        return res.status(400).send("todo parameter required.")
    }
    return res.status(200).json(removeTodo(req.query.todo))
}
