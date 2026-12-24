import IRequest from '../../core/interface/IRequest';
export default class CreateTakeOverOpenIdConnectAndByUserIdRequest implements IRequest {
    private requestId;
    private contextStack;
    private namespaceName;
    private userId;
    private type;
    private idToken;
    private authorizationCode;
    private timeOffsetToken;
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
    getUserId(): string | null;
    setUserId(userId: string | null): this;
    withUserId(userId: string | null): this;
    getType(): number | null;
    setType(type: number | null): this;
    withType(type: number | null): this;
    getIdToken(): string | null;
    setIdToken(idToken: string | null): this;
    withIdToken(idToken: string | null): this;
    getAuthorizationCode(): string | null;
    setAuthorizationCode(authorizationCode: string | null): this;
    withAuthorizationCode(authorizationCode: string | null): this;
    getTimeOffsetToken(): string | null;
    setTimeOffsetToken(timeOffsetToken: string | null): this;
    withTimeOffsetToken(timeOffsetToken: string | null): this;
    getDuplicationAvoider(): string | null;
    setDuplicationAvoider(duplicationAvoider: string | null): this;
    withDuplicationAvoider(duplicationAvoider: string | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): CreateTakeOverOpenIdConnectAndByUserIdRequest;
    toDict(): {
        [key: string]: any;
    };
}
