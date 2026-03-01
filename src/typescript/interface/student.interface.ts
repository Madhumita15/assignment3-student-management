import type { Models } from "appwrite"



export interface StudentInterface extends Models.DefaultRow {
    name: string
    age: string
    department: string
    marks: string
   
    
}