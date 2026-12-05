import IResult from '../../core/interface/IResult';
import * as Gs2Inbox from '../model';
export default class DeleteMessageByUserIdResult implements IResult {
    private item;
    private revertAcquireActions;
    getItem(): Gs2Inbox.Message | null;
    setItem(item: Gs2Inbox.Message | null): this;
    withItem(item: Gs2Inbox.Message | null): this;
    getRevertAcquireActions(): Gs2Inbox.AcquireAction[] | null;
    setRevertAcquireActions(revertAcquireActions: Gs2Inbox.AcquireAction[] | null): this;
    withRevertAcquireActions(revertAcquireActions: Gs2Inbox.AcquireAction[] | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): DeleteMessageByUserIdResult;
    toDict(): {
        [key: string]: any;
    };
}
