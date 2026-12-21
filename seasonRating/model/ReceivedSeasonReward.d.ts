import IModel from '../../core/interface/IModel';
export default class ReceivedSeasonReward implements IModel {
    private receivedSeasonRewardId;
    private seasonName;
    private userId;
    private receivedAt;
    private revision;
    static getRegion(grn: string): string | null;
    static getOwnerId(grn: string): string | null;
    static getNamespaceName(grn: string): string | null;
    static getUserId(grn: string): string | null;
    static getSeasonName(grn: string): string | null;
    static isValid(grn: string): boolean;
    static createGrn(region: string | null, ownerId: string | null, namespaceName: string | null, userId: string | null, seasonName: string | null): string | null;
    getReceivedSeasonRewardId(): string | null;
    setReceivedSeasonRewardId(receivedSeasonRewardId: string | null): this;
    withReceivedSeasonRewardId(receivedSeasonRewardId: string | null): this;
    getSeasonName(): string | null;
    setSeasonName(seasonName: string | null): this;
    withSeasonName(seasonName: string | null): this;
    getUserId(): string | null;
    setUserId(userId: string | null): this;
    withUserId(userId: string | null): this;
    getReceivedAt(): number | null;
    setReceivedAt(receivedAt: number | null): this;
    withReceivedAt(receivedAt: number | null): this;
    getRevision(): number | null;
    setRevision(revision: number | null): this;
    withRevision(revision: number | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): ReceivedSeasonReward | null;
    toDict(): {
        [key: string]: any;
    };
}
