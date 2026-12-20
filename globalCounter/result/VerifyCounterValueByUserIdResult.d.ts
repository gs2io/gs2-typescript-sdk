import IResult from '../../core/interface/IResult';
import * as Gs2GlobalCounter from '../model';
export default class VerifyCounterValueByUserIdResult implements IResult {
    private item;
    getItem(): Gs2GlobalCounter.Counter | null;
    setItem(item: Gs2GlobalCounter.Counter | null): this;
    withItem(item: Gs2GlobalCounter.Counter | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): VerifyCounterValueByUserIdResult;
    toDict(): {
        [key: string]: any;
    };
}
