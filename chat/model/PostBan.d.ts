import IModel from '../../core/interface/IModel';
export default class PostBan implements IModel {
    private postBanId;
    private name;
    private userId;
    private roomName;
    private reason;
    private releaseAt;
    private createdAt;
    private revision;
    static getRegion(grn: string): string | null;
    static getOwnerId(grn: string): string | null;
    static getNamespaceName(grn: string): string | null;
    static getUserId(grn: string): string | null;
    static getPostBanName(grn: string): string | null;
    static isValid(grn: string): boolean;
    static createGrn(region: string | null, ownerId: string | null, namespaceName: string | null, userId: string | null, postBanName: string | null): string | null;
    getPostBanId(): string | null;
    setPostBanId(postBanId: string | null): this;
    withPostBanId(postBanId: string | null): this;
    getName(): string | null;
    setName(name: string | null): this;
    withName(name: string | null): this;
    getUserId(): string | null;
    setUserId(userId: string | null): this;
    withUserId(userId: string | null): this;
    getRoomName(): string | null;
    setRoomName(roomName: string | null): this;
    withRoomName(roomName: string | null): this;
    getReason(): string | null;
    setReason(reason: string | null): this;
    withReason(reason: string | null): this;
    getReleaseAt(): number | null;
    setReleaseAt(releaseAt: number | null): this;
    withReleaseAt(releaseAt: number | null): this;
    getCreatedAt(): number | null;
    setCreatedAt(createdAt: number | null): this;
    withCreatedAt(createdAt: number | null): this;
    getRevision(): number | null;
    setRevision(revision: number | null): this;
    withRevision(revision: number | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): PostBan | null;
    toDict(): {
        [key: string]: any;
    };
}
