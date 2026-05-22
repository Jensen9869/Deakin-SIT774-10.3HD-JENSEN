const { DatabaseSync } = require ('node:sqlite');

const db = new DatabaseSync('app.db');

try{
    db.exec(`
    CREATE TABLE IF NOT EXISTS job (
        id  INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        company TEXT NOT NULL,
        classification TEXT NOT NULL,
        workType TEXT NOT NULL,
        pay TEXT NOT NULL,
        payRange TEXT NOT NULL,
        location TEXT NOT NULL,
        lat REAL NOT NULL,
        lng REAL NOT NULL,
        rating REAL NOT NULL,
        listed TEXT NOT NULL,
        comments TEXT
    )
    `);
    
    console.log("Database create successfully!");

}catch (e){
    console.log("Database error: " + e.message);
}