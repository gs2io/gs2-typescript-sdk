import IModel from '../../core/interface/IModel';
export default class Maintenance implements IModel {
    private name;
    private metadata;
    private stopsAllApis;
    private endAt;
    getName(): string | null;
    setName(name: string | null): this;
    withName(name: string | null): this;
    getMetadata(): string | null;
    setMetadata(metadata: string | null): this;
    withMetadata(metadata: string | null): this;
    getStopsAllApis(): boolean | null;
    setStopsAllApis(stopsAllApis: boolean | null): this;
    withStopsAllApis(stopsAllApis: boolean | null): this;
    getEndAt(): number | null;
    setEndAt(endAt: number | null): this;
    withEndAt(endAt: number | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): Maintenance | null;
    toDict(): {
        [key: string]: any;
    };
}
