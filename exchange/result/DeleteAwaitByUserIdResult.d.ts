import IResult from '../../core/interface/IResult';
import * as Gs2Exchange from '../model';
export default class DeleteAwaitByUserIdResult implements IResult {
    private item;
    private revertAcquireActions;
    getItem(): Gs2Exchange.Await | null;
    setItem(item: Gs2Exchange.Await | null): this;
    withItem(item: Gs2Exchange.Await | null): this;
    getRevertAcquireActions(): Gs2Exchange.AcquireAction[] | null;
    setRevertAcquireActions(revertAcquireActions: Gs2Exchange.AcquireAction[] | null): this;
    withRevertAcquireActions(revertAcquireActions: Gs2Exchange.AcquireAction[] | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): DeleteAwaitByUserIdResult;
    toDict(): {
        [key: string]: any;
    };
}
