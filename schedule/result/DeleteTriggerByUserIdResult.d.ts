import IResult from '../../core/interface/IResult';
import * as Gs2Schedule from '../model';
export default class DeleteTriggerByUserIdResult implements IResult {
    private item;
    private revertAcquireActions;
    getItem(): Gs2Schedule.Trigger | null;
    setItem(item: Gs2Schedule.Trigger | null): this;
    withItem(item: Gs2Schedule.Trigger | null): this;
    getRevertAcquireActions(): Gs2Schedule.AcquireAction[] | null;
    setRevertAcquireActions(revertAcquireActions: Gs2Schedule.AcquireAction[] | null): this;
    withRevertAcquireActions(revertAcquireActions: Gs2Schedule.AcquireAction[] | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): DeleteTriggerByUserIdResult;
    toDict(): {
        [key: string]: any;
    };
}
