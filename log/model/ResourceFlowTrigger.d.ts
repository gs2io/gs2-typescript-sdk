import IModel from '../../core/interface/IModel';
export default class ResourceFlowTrigger implements IModel {
    private key;
    private count;
    getKey(): string | null;
    setKey(key: string | null): this;
    withKey(key: string | null): this;
    getCount(): number | null;
    setCount(count: number | null): this;
    withCount(count: number | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): ResourceFlowTrigger | null;
    toDict(): {
        [key: string]: any;
    };
}
