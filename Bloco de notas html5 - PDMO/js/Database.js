
class Database {
    #db_name = "note_pad_db"
    #default = {
        notes: [],
        note_index: 0,
    }

    #isJSONObject(str) {
        try {
            const parsed = JSON.parse(str);
            return parsed !== null && typeof parsed === 'object' && !Array.isArray(parsed);
        } catch {
            return false;
        }
    }

    constructor() {
        const data = localStorage.getItem(this.#db_name)
        if (!data || !this.#isJSONObject(data)) {
            localStorage.setItem(this.#db_name, JSON.stringify(this.#default))
        }
    }

    getAll(table) {
        return this.db[table]
    }
    
    getSingle(table, id) {
        if (this.db[table]) {
            return this.db[table].find((row) => row.id == Number(id))
        }
        return false
    }

    putNote(title, body, id = false, ...tags) {
        // verificar se tags existem
        if (!tags.every(id => this.getSinlge('tags', id))) {
            return false
        }

        // salvar nota
        let _id = null
        const db = this.db
        if (!id) {
            db.note_index = db.note_index + 1
            const note = {title, body, tags: tags, id: db.note_index}
            db.notes.push(note)
            _id = db.note_index
        } else {
            // update
            db.notes = db.notes.map(note => {
                if (note.id == id) {
                    return {title, body, tags: tags, id: note.id}
                }
                return note
            })
            _id = id
        }
        localStorage.setItem(this.#db_name, JSON.stringify(db))
        return _id
    }

    deleteNote(id) {
        const db = this.db
        db.notes = db.notes.filter(note => note.id != id)
        localStorage.setItem(this.#db_name, JSON.stringify(db))
    }

    // getters
    get db() {
        return JSON.parse(localStorage.getItem(this.#db_name))
    }
    
    get name() {return this.#db_name}
}