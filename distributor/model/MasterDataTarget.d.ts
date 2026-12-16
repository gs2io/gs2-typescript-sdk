import IModel from '../../core/interface/IModel';
export default class MasterDataTarget implements IModel {
    private service;
    private namespaceName;
    getService(): string | null;
    setService(service: string | null): this;
    withService(service: string | null): this;
    getNamespaceName(): string | null;
    setNamespaceName(namespaceName: string | null): this;
    withNamespaceName(namespaceName: string | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): MasterDataTarget | null;
    toDict(): {
        [key: string]: any;
    };
}
