import IResult from '../../core/interface/IResult';
import * as Gs2StateMachine from '../model';
export default class DeleteStatusByUserIdResult implements IResult {
    private item;
    private revertAcquireActions;
    getItem(): Gs2StateMachine.Status | null;
    setItem(item: Gs2StateMachine.Status | null): this;
    withItem(item: Gs2StateMachine.Status | null): this;
    getRevertAcquireActions(): Gs2StateMachine.AcquireAction[] | null;
    setRevertAcquireActions(revertAcquireActions: Gs2StateMachine.AcquireAction[] | null): this;
    withRevertAcquireActions(revertAcquireActions: Gs2StateMachine.AcquireAction[] | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): DeleteStatusByUserIdResult;
    toDict(): {
        [key: string]: any;
    };
}
