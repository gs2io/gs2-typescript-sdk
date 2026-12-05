import IResult from '../../core/interface/IResult';
import * as Gs2JobQueue from '../model';
export default class DeleteJobResult implements IResult {
    private item;
    private revertAcquireActions;
    getItem(): Gs2JobQueue.Job | null;
    setItem(item: Gs2JobQueue.Job | null): this;
    withItem(item: Gs2JobQueue.Job | null): this;
    getRevertAcquireActions(): Gs2JobQueue.AcquireAction[] | null;
    setRevertAcquireActions(revertAcquireActions: Gs2JobQueue.AcquireAction[] | null): this;
    withRevertAcquireActions(revertAcquireActions: Gs2JobQueue.AcquireAction[] | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): DeleteJobResult;
    toDict(): {
        [key: string]: any;
    };
}
