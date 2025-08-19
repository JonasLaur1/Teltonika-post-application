export default interface NotificationType{
    id?: number
    type: 'success' | 'error'
    message: string
}