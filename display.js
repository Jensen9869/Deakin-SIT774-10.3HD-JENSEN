const { DatabaseSync } = require ('node:sqlite');

const db = new DatabaseSync('app.db');

try{
    const stmt = db.prepare("select * from job");
    const job = stmt.all();

    if (job.length === 0){
        console.log("No data found!");
    }else{
        console.log("Job table content: ");
        console.table(job);
    }
}catch (e) {
    console.error("Database error: " + e.message);
    process.exit(1);
}

try{
    const stmt = db.prepare("select * from profile");
    const profile = stmt.all();

    if (profile.length === 0){
        console.log("No data found in profile!");
    }else{
        console.log("Profile table content: ");
        console.table(profile);
    }
}catch (e) {
    console.error("Database error: " + e.message);
    process.exit(1);
}



