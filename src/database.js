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

    update(table, id, data){
        const rowIndex = this.#database[table]?.findIndex(row => row.id === id)

        //Verificando se o id existe
        if(rowIndex > -1){
            //Criando um novo objeto só com os dados de paramentros
            const row = this.#database[table][rowIndex]
            //Atualizando os dados do objeto com os novos dados
            this.#database[table][rowIndex] = { ...row, ...data }
            this.#persist();
        }
    }

    delete(table, id){
        const rowIndex = this.#database[table]?.findIndex(row => row.id === id)

        //Verificando se o id existe
        if(rowIndex > -1){
            //Deletando a linha do array
            //splice para remover o item do array, passando o index e a quantidade de itens a serem removidos
            this.#database[table].splice(rowIndex, 1)
            this.#persist();
        }
    }
}