import IResult from '../../core/interface/IResult';
import * as Gs2Enhance from '../model';
export default class DeleteProgressResult implements IResult {
    private item;
    private revertAcquireActions;
    getItem(): Gs2Enhance.Progress | null;
    setItem(item: Gs2Enhance.Progress | null): this;
    withItem(item: Gs2Enhance.Progress | null): this;
    getRevertAcquireActions(): Gs2Enhance.AcquireAction[] | null;
    setRevertAcquireActions(revertAcquireActions: Gs2Enhance.AcquireAction[] | null): this;
    withRevertAcquireActions(revertAcquireActions: Gs2Enhance.AcquireAction[] | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): DeleteProgressResult;
    toDict(): {
        [key: string]: any;
    };
}
