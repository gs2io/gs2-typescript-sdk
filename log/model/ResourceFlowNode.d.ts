import IModel from '../../core/interface/IModel';
export default class ResourceFlowNode implements IModel {
    private column;
    private kind;
    private key;
    getColumn(): number | null;
    setColumn(column: number | null): this;
    withColumn(column: number | null): this;
    getKind(): string | null;
    setKind(kind: string | null): this;
    withKind(kind: string | null): this;
    getKey(): string | null;
    setKey(key: string | null): this;
    withKey(key: string | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): ResourceFlowNode | null;
    toDict(): {
        [key: string]: any;
    };
}
