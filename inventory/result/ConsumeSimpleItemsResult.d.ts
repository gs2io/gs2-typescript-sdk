import IResult from '../../core/interface/IResult';
import * as Gs2Inventory from '../model';
export default class ConsumeSimpleItemsResult implements IResult {
    private items;
    private revertAcquireActions;
    getItems(): Gs2Inventory.SimpleItem[] | null;
    setItems(items: Gs2Inventory.SimpleItem[] | null): this;
    withItems(items: Gs2Inventory.SimpleItem[] | null): this;
    getRevertAcquireActions(): Gs2Inventory.AcquireAction[] | null;
    setRevertAcquireActions(revertAcquireActions: Gs2Inventory.AcquireAction[] | null): this;
    withRevertAcquireActions(revertAcquireActions: Gs2Inventory.AcquireAction[] | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): ConsumeSimpleItemsResult;
    toDict(): {
        [key: string]: any;
    };
}
