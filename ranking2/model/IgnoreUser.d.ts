import IModel from '../../core/interface/IModel';
export default class IgnoreUser implements IModel {
    private userId;
    private createdAt;
    getUserId(): string | null;
    setUserId(userId: string | null): this;
    withUserId(userId: string | null): this;
    getCreatedAt(): number | null;
    setCreatedAt(createdAt: number | null): this;
    withCreatedAt(createdAt: number | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): IgnoreUser | null;
    toDict(): {
        [key: string]: any;
    };
}
