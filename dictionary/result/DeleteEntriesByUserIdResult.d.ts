import IResult from '../../core/interface/IResult';
import * as Gs2Dictionary from '../model';
export default class DeleteEntriesByUserIdResult implements IResult {
    private items;
    private revertAcquireActions;
    getItems(): Gs2Dictionary.Entry[] | null;
    setItems(items: Gs2Dictionary.Entry[] | null): this;
    withItems(items: Gs2Dictionary.Entry[] | null): this;
    getRevertAcquireActions(): Gs2Dictionary.AcquireAction[] | null;
    setRevertAcquireActions(revertAcquireActions: Gs2Dictionary.AcquireAction[] | null): this;
    withRevertAcquireActions(revertAcquireActions: Gs2Dictionary.AcquireAction[] | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): DeleteEntriesByUserIdResult;
    toDict(): {
        [key: string]: any;
    };
}
