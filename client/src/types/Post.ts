import type AuthorType from "./Author"
export default interface Post{
    id: number
    title: string
    body: string
    authorId: number
    userId: number
    created_at: Date
    updated_at: Date
    author?: AuthorType
}