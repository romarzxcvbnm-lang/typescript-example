

export interface Pagination <T> {
    count: number
    next: string,
    previous: string,
    result: T[],
}


export interface Test <T> {
    result: T,

}