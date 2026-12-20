import IRequest from '../../core/interface/IRequest';
import * as Gs2GlobalCounter from '../model';
export default class ReceiveRewardRequest implements IRequest {
    private requestId;
    private contextStack;
    private namespaceName;
    private accessToken;
    private counterName;
    private targetId;
    private threshold;
    private config;
    private duplicationAvoider;
    getRequestId(): string | null;
    setRequestId(requestId: string | null): this;
    withRequestId(requestId: string | null): this;
    getContextStack(): string | null;
    setContextStack(contextStack: string | null): this;
    withContextStack(contextStack: string | null): this;
    getNamespaceName(): string | null;
    setNamespaceName(namespaceName: string | null): this;
    withNamespaceName(namespaceName: string | null): this;
    getAccessToken(): string | null;
    setAccessToken(accessToken: string | null): this;
    withAccessToken(accessToken: string | null): this;
    getCounterName(): string | null;
    setCounterName(counterName: string | null): this;
    withCounterName(counterName: string | null): this;
    getTargetId(): string | null;
    setTargetId(targetId: string | null): this;
    withTargetId(targetId: string | null): this;
    getThreshold(): number | null;
    setThreshold(threshold: number | null): this;
    withThreshold(threshold: number | null): this;
    getConfig(): Gs2GlobalCounter.Config[] | null;
    setConfig(config: Gs2GlobalCounter.Config[] | null): this;
    withConfig(config: Gs2GlobalCounter.Config[] | null): this;
    getDuplicationAvoider(): string | null;
    setDuplicationAvoider(duplicationAvoider: string | null): this;
    withDuplicationAvoider(duplicationAvoider: string | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): ReceiveRewardRequest;
    toDict(): {
        [key: string]: any;
    };
}
