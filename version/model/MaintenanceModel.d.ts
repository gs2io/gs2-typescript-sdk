import IModel from '../../core/interface/IModel';
export default class MaintenanceModel implements IModel {
    private maintenanceModelId;
    private name;
    private metadata;
    private scheduleEventId;
    private denySecurityPolicyId;
    private allowUserIds;
    static getRegion(grn: string): string | null;
    static getOwnerId(grn: string): string | null;
    static getNamespaceName(grn: string): string | null;
    static getMaintenanceName(grn: string): string | null;
    static isValid(grn: string): boolean;
    static createGrn(region: string | null, ownerId: string | null, namespaceName: string | null, maintenanceName: string | null): string | null;
    getMaintenanceModelId(): string | null;
    setMaintenanceModelId(maintenanceModelId: string | null): this;
    withMaintenanceModelId(maintenanceModelId: string | null): this;
    getName(): string | null;
    setName(name: string | null): this;
    withName(name: string | null): this;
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
    }): MaintenanceModel | null;
    toDict(): {
        [key: string]: any;
    };
}
