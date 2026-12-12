// Local file-backed todo list. Replaces the original Upstash Redis database,
// whose host (us1-happy-bass-37804.upstash.io) no longer exists.
import fs from 'fs'
import path from 'path'

const FILE = path.join(process.cwd(), '.data', 'todos.json')

function read() {
    try {
        return JSON.parse(fs.readFileSync(FILE, 'utf8'))
    } catch (e) {
        return []
    }
}

function write(todos) {
    fs.mkdirSync(path.dirname(FILE), {recursive: true})
    fs.writeFileSync(FILE, JSON.stringify(todos, null, 2))
}

export function listTodos() {
    return read().slice(0, 101)
}

// Newest first, like Redis LPUSH.
export function addTodo(todo) {
    const todos = [todo, ...read()]
    write(todos)
    return todos.length
}

// Removes the first match only, like Redis LREM with count 1.
export function removeTodo(todo) {
    const todos = read()
    const index = todos.indexOf(todo)
    if (index === -1) return 0
    todos.splice(index, 1)
    write(todos)
    return 1
}
