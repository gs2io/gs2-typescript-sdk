import IResult from '../../core/interface/IResult';
import * as Gs2Idle from '../model';
export default class DecreaseMaximumIdleMinutesByUserIdResult implements IResult {
    private item;
    private revertAcquireActions;
    getItem(): Gs2Idle.Status | null;
    setItem(item: Gs2Idle.Status | null): this;
    withItem(item: Gs2Idle.Status | null): this;
    getRevertAcquireActions(): Gs2Idle.AcquireAction[] | null;
    setRevertAcquireActions(revertAcquireActions: Gs2Idle.AcquireAction[] | null): this;
    withRevertAcquireActions(revertAcquireActions: Gs2Idle.AcquireAction[] | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): DecreaseMaximumIdleMinutesByUserIdResult;
    toDict(): {
        [key: string]: any;
    };
}
