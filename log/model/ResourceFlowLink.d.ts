import IModel from '../../core/interface/IModel';
export default class ResourceFlowLink implements IModel {
    private source;
    private target;
    private value;
    private units;
    private amount;
    getSource(): number | null;
    setSource(source: number | null): this;
    withSource(source: number | null): this;
    getTarget(): number | null;
    setTarget(target: number | null): this;
    withTarget(target: number | null): this;
    getValue(): number | null;
    setValue(value: number | null): this;
    withValue(value: number | null): this;
    getUnits(): number | null;
    setUnits(units: number | null): this;
    withUnits(units: number | null): this;
    getAmount(): number | null;
    setAmount(amount: number | null): this;
    withAmount(amount: number | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): ResourceFlowLink | null;
    toDict(): {
        [key: string]: any;
    };
}
