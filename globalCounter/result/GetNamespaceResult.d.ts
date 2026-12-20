import IResult from '../../core/interface/IResult';
import * as Gs2GlobalCounter from '../model';
export default class GetNamespaceResult implements IResult {
    private item;
    getItem(): Gs2GlobalCounter.Namespace | null;
    setItem(item: Gs2GlobalCounter.Namespace | null): this;
    withItem(item: Gs2GlobalCounter.Namespace | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): GetNamespaceResult;
    toDict(): {
        [key: string]: any;
    };
}
