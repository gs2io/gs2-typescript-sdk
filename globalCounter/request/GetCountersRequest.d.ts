import IRequest from '../../core/interface/IRequest';
export default class GetCountersRequest implements IRequest {
    private requestId;
    private contextStack;
    private namespaceName;
    private counterName;
    private targetIds;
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
    getCounterName(): string | null;
    setCounterName(counterName: string | null): this;
    withCounterName(counterName: string | null): this;
    getTargetIds(): string[] | null;
    setTargetIds(targetIds: string[] | null): this;
    withTargetIds(targetIds: string[] | null): this;
    getSeason(): number | null;
    setSeason(season: number | null): this;
    withSeason(season: number | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): GetCountersRequest;
    toDict(): {
        [key: string]: any;
    };
}
