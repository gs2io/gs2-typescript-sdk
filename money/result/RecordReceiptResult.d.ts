import IResult from '../../core/interface/IResult';
import * as Gs2Money from '../model';
export default class RecordReceiptResult implements IResult {
    private item;
    private revertAcquireActions;
    getItem(): Gs2Money.Receipt | null;
    setItem(item: Gs2Money.Receipt | null): this;
    withItem(item: Gs2Money.Receipt | null): this;
    getRevertAcquireActions(): Gs2Money.AcquireAction[] | null;
    setRevertAcquireActions(revertAcquireActions: Gs2Money.AcquireAction[] | null): this;
    withRevertAcquireActions(revertAcquireActions: Gs2Money.AcquireAction[] | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): RecordReceiptResult;
    toDict(): {
        [key: string]: any;
    };
}
