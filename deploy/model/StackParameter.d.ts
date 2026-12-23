import IModel from '../../core/interface/IModel';
export default class StackParameter implements IModel {
    private name;
    private value;
    private usePreviousValue;
    getName(): string | null;
    setName(name: string | null): this;
    withName(name: string | null): this;
    getValue(): string | null;
    setValue(value: string | null): this;
    withValue(value: string | null): this;
    getUsePreviousValue(): boolean | null;
    setUsePreviousValue(usePreviousValue: boolean | null): this;
    withUsePreviousValue(usePreviousValue: boolean | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): StackParameter | null;
    toDict(): {
        [key: string]: any;
    };
}
