import fs from 'node:fs/promises'

const databasePath = new URL('../db.json', import.meta.url)

export class Database {
    #database = {}

    constructor(){
        fs.readFile(databasePath, 'utf-8')
        .then(data => {
            this.#database = JSON.parse(data)
        })
        .catch(() =>{
            this.#persist()
        })
    }

    #persist(){
        fs.writeFile(databasePath, JSON.stringify(this.#database))
    }

    select(table, search) {
        let data = this.#database[table] ?? []

        if (search) {
            const filters = Object.entries(search)
                .filter(([_, value]) => value)

            if (filters.length > 0) {
                data = data.filter(row => {
                    return filters.every(([key, value]) => {
                        return String(row[key] || "")
                            .toLowerCase()
                            .includes(String(value).toLowerCase())
                    })
                })
            }
        }

        return data;
    }

        
    insert(table, data){
        if(Array.isArray(this.#database[table])){
            this.#database[table].push(data)
        }else{
            this.#database[table] = [data];
        }

        this.#persist();

        return data;
    }
}