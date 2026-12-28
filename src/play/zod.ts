import { z } from "zod";

const nameSchema = z.string();

const result = nameSchema.parse("Tasim");

console.log("name", result);

const result1 = nameSchema.parse("Tasim Shikder");
console.log("Name", result1);

const result2 = nameSchema.safeParse(12345);
console.log(result2, result2.error, result2.error?.issues[0]?.message);

const nameSchema1 = z.string().trim().min(3).max(50);

const result3 = nameSchema1.safeParse("Ek");
console.log(result3, result3.error?.issues[0]?.message);
