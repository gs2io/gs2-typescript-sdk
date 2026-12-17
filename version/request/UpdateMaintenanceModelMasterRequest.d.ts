import IRequest from '../../core/interface/IRequest';
export default class UpdateMaintenanceModelMasterRequest implements IRequest {
    private requestId;
    private contextStack;
    private namespaceName;
    private maintenanceName;
    private description;
    private metadata;
    private scheduleEventId;
    private denySecurityPolicyId;
    private allowUserIds;
    getRequestId(): string | null;
    setRequestId(requestId: string | null): this;
    withRequestId(requestId: string | null): this;
    getContextStack(): string | null;
    setContextStack(contextStack: string | null): this;
    withContextStack(contextStack: string | null): this;
    getNamespaceName(): string | null;
    setNamespaceName(namespaceName: string | null): this;
    withNamespaceName(namespaceName: string | null): this;
    getMaintenanceName(): string | null;
    setMaintenanceName(maintenanceName: string | null): this;
    withMaintenanceName(maintenanceName: string | null): this;
    getDescription(): string | null;
    setDescription(description: string | null): this;
    withDescription(description: string | null): this;
    getMetadata(): string | null;
    setMetadata(metadata: string | null): this;
    withMetadata(metadata: string | null): this;
    getScheduleEventId(): string | null;
    setScheduleEventId(scheduleEventId: string | null): this;
    withScheduleEventId(scheduleEventId: string | null): this;
    getDenySecurityPolicyId(): string | null;
    setDenySecurityPolicyId(denySecurityPolicyId: string | null): this;
    withDenySecurityPolicyId(denySecurityPolicyId: string | null): this;
    getAllowUserIds(): string[] | null;
    setAllowUserIds(allowUserIds: string[] | null): this;
    withAllowUserIds(allowUserIds: string[] | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): UpdateMaintenanceModelMasterRequest;
    toDict(): {
        [key: string]: any;
    };
}
