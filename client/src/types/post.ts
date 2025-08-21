import type AuthorType from "./author"
export default interface postType{
    id: number
    title: string
    body: string
    authorId: number
    userId: number
    created_at: Date
    updated_at: Date
    author?: AuthorType
}