import IRequest from '../../core/interface/IRequest';
export default class QueryResourceFlowRequest implements IRequest {
    private requestId;
    private contextStack;
    private namespaceName;
    private begin;
    private end;
    private pivotType;
    private pivotKey;
    private maxNodesPerColumn;
    getRequestId(): string | null;
    setRequestId(requestId: string | null): this;
    withRequestId(requestId: string | null): this;
    getContextStack(): string | null;
    setContextStack(contextStack: string | null): this;
    withContextStack(contextStack: string | null): this;
    getNamespaceName(): string | null;
    setNamespaceName(namespaceName: string | null): this;
    withNamespaceName(namespaceName: string | null): this;
    getBegin(): number | null;
    setBegin(begin: number | null): this;
    withBegin(begin: number | null): this;
    getEnd(): number | null;
    setEnd(end: number | null): this;
    withEnd(end: number | null): this;
    getPivotType(): string | null;
    setPivotType(pivotType: string | null): this;
    withPivotType(pivotType: string | null): this;
    getPivotKey(): string | null;
    setPivotKey(pivotKey: string | null): this;
    withPivotKey(pivotKey: string | null): this;
    getMaxNodesPerColumn(): number | null;
    setMaxNodesPerColumn(maxNodesPerColumn: number | null): this;
    withMaxNodesPerColumn(maxNodesPerColumn: number | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): QueryResourceFlowRequest;
    toDict(): {
        [key: string]: any;
    };
}
