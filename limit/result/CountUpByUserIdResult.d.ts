import IResult from '../../core/interface/IResult';
import * as Gs2Limit from '../model';
export default class CountUpByUserIdResult implements IResult {
    private item;
    private revertAcquireActions;
    getItem(): Gs2Limit.Counter | null;
    setItem(item: Gs2Limit.Counter | null): this;
    withItem(item: Gs2Limit.Counter | null): this;
    getRevertAcquireActions(): Gs2Limit.AcquireAction[] | null;
    setRevertAcquireActions(revertAcquireActions: Gs2Limit.AcquireAction[] | null): this;
    withRevertAcquireActions(revertAcquireActions: Gs2Limit.AcquireAction[] | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): CountUpByUserIdResult;
    toDict(): {
        [key: string]: any;
    };
}
