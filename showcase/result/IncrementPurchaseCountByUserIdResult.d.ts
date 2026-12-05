import IResult from '../../core/interface/IResult';
import * as Gs2Showcase from '../model';
export default class IncrementPurchaseCountByUserIdResult implements IResult {
    private item;
    private revertAcquireActions;
    getItem(): Gs2Showcase.RandomDisplayItem | null;
    setItem(item: Gs2Showcase.RandomDisplayItem | null): this;
    withItem(item: Gs2Showcase.RandomDisplayItem | null): this;
    getRevertAcquireActions(): Gs2Showcase.AcquireAction[] | null;
    setRevertAcquireActions(revertAcquireActions: Gs2Showcase.AcquireAction[] | null): this;
    withRevertAcquireActions(revertAcquireActions: Gs2Showcase.AcquireAction[] | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): IncrementPurchaseCountByUserIdResult;
    toDict(): {
        [key: string]: any;
    };
}
