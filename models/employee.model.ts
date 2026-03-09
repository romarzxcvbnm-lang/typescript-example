import { Person } from "@/models/person.model"

export interface Employee extends Person {
    employee_id: number,
    position: string,
    salary: number,
    is_active: boolean,
    callback?: () => void | string
}