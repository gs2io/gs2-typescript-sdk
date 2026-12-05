import IResult from '../../core/interface/IResult';
import * as Gs2Mission from '../model';
export default class BatchReceiveByUserIdResult implements IResult {
    private item;
    private revertAcquireActions;
    getItem(): Gs2Mission.Complete | null;
    setItem(item: Gs2Mission.Complete | null): this;
    withItem(item: Gs2Mission.Complete | null): this;
    getRevertAcquireActions(): Gs2Mission.AcquireAction[] | null;
    setRevertAcquireActions(revertAcquireActions: Gs2Mission.AcquireAction[] | null): this;
    withRevertAcquireActions(revertAcquireActions: Gs2Mission.AcquireAction[] | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): BatchReceiveByUserIdResult;
    toDict(): {
        [key: string]: any;
    };
}
