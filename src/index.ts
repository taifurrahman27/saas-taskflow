import {db} from "./db/index"


const main = async () => {
    try {
const result = await db.execute<{now: Date}>("select now()")
console.log("Database connection successfully!!")
console.log("Current time from database:", result.rows)}
catch (error) {
    console.error("Error connecting to the database:", error)
    process.exitCode= 1
}finally{
    await db.$client.end()
}   
}

main();