import IResult from '../../core/interface/IResult';
import * as Gs2Inventory from '../model';
export default class ConsumeBigItemByUserIdResult implements IResult {
    private item;
    private revertAcquireActions;
    getItem(): Gs2Inventory.BigItem | null;
    setItem(item: Gs2Inventory.BigItem | null): this;
    withItem(item: Gs2Inventory.BigItem | null): this;
    getRevertAcquireActions(): Gs2Inventory.AcquireAction[] | null;
    setRevertAcquireActions(revertAcquireActions: Gs2Inventory.AcquireAction[] | null): this;
    withRevertAcquireActions(revertAcquireActions: Gs2Inventory.AcquireAction[] | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): ConsumeBigItemByUserIdResult;
    toDict(): {
        [key: string]: any;
    };
}
