import IRequest from '../../core/interface/IRequest';
export default class DeleteMaintenanceModelMasterRequest implements IRequest {
    private requestId;
    private contextStack;
    private namespaceName;
    private maintenanceName;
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
    static fromDict(data: {
        [key: string]: any;
    }): DeleteMaintenanceModelMasterRequest;
    toDict(): {
        [key: string]: any;
    };
}
