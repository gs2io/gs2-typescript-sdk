import IResult from '../../core/interface/IResult';
import * as Gs2GlobalCounter from '../model';
export default class VerifyCounterValueByStampTaskResult implements IResult {
    private item;
    private newContextStack;
    getItem(): Gs2GlobalCounter.Counter | null;
    setItem(item: Gs2GlobalCounter.Counter | null): this;
    withItem(item: Gs2GlobalCounter.Counter | null): this;
    getNewContextStack(): string | null;
    setNewContextStack(newContextStack: string | null): this;
    withNewContextStack(newContextStack: string | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): VerifyCounterValueByStampTaskResult;
    toDict(): {
        [key: string]: any;
    };
}
