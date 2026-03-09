
export interface Person {
    id: number,
    first_name: string,
    last_name: string,
    middle_name: string,
    age: number
    gender: "Male" | "Female",
    address: Address[]
}

interface Address {
    id: number,
    permanent_address: string,
    long?: number
    lat?: number
}