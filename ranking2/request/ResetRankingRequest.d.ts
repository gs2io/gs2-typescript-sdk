import IRequest from '../../core/interface/IRequest';
export default class ResetRankingRequest implements IRequest {
    private requestId;
    private contextStack;
    private namespaceName;
    private rankingType;
    private rankingName;
    private season;
    getRequestId(): string | null;
    setRequestId(requestId: string | null): this;
    withRequestId(requestId: string | null): this;
    getContextStack(): string | null;
    setContextStack(contextStack: string | null): this;
    withContextStack(contextStack: string | null): this;
    getNamespaceName(): string | null;
    setNamespaceName(namespaceName: string | null): this;
    withNamespaceName(namespaceName: string | null): this;
    getRankingType(): string | null;
    setRankingType(rankingType: string | null): this;
    withRankingType(rankingType: string | null): this;
    getRankingName(): string | null;
    setRankingName(rankingName: string | null): this;
    withRankingName(rankingName: string | null): this;
    getSeason(): number | null;
    setSeason(season: number | null): this;
    withSeason(season: number | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): ResetRankingRequest;
    toDict(): {
        [key: string]: any;
    };
}
