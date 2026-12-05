import IModel from '../../core/interface/IModel';
export default class ResourceFlowPivot implements IModel {
    private pivotType;
    private key;
    private units;
    getPivotType(): string | null;
    setPivotType(pivotType: string | null): this;
    withPivotType(pivotType: string | null): this;
    getKey(): string | null;
    setKey(key: string | null): this;
    withKey(key: string | null): this;
    getUnits(): number | null;
    setUnits(units: number | null): this;
    withUnits(units: number | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): ResourceFlowPivot | null;
    toDict(): {
        [key: string]: any;
    };
}
