import {listTodos} from '../../lib/store'

export default async (req, res) => {
    return res.status(200).json(listTodos())
}
