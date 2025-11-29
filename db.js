import mysql from "mysql2/promise";

export class Database {  
    constructor(){ 
        this.connection = null;
    }

    async connect() {
        this.connection = await mysql.createConnection({
            host : "localhost",
            user : "root",
            password : "password",
            database : "test"
        });

        console.log("DB Connected");
    }

    async startTransaction(){
        await this.connection.beginTransaction();
        console.log("Transaction Started !!!");
    }

    async commitTransaction(){
        await this.connection.commit();
        console.log("Transaction Committed !!!");
    }

    async execute(query){
        const [results] = await this.connection.execute(query);
        // console.log("result is :", results);
        return results;
    }

    getName(len = 5){
        return Math.random().toString(36).substring(2, len+2);
    }

    async seed(table, cnt){
        for(let i = 0; i < cnt; i++){
            const id = i;
            const name = this.getName();
            const query = `INSERT INTO ${table} VALUES (${id}, '${name}')`;
            await this.execute(query); 
        }
    }

    async fetchTable(table){
        const query = `SELECT * FROM ${table}`;
        const [rows] = await this.connection.execute(query);
        console.table(rows);
        return rows;
    }
}
