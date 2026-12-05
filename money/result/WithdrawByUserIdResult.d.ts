import IResult from '../../core/interface/IResult';
import * as Gs2Money from '../model';
export default class WithdrawByUserIdResult implements IResult {
    private item;
    private price;
    private revertAcquireActions;
    getItem(): Gs2Money.Wallet | null;
    setItem(item: Gs2Money.Wallet | null): this;
    withItem(item: Gs2Money.Wallet | null): this;
    getPrice(): number | null;
    setPrice(price: number | null): this;
    withPrice(price: number | null): this;
    getRevertAcquireActions(): Gs2Money.AcquireAction[] | null;
    setRevertAcquireActions(revertAcquireActions: Gs2Money.AcquireAction[] | null): this;
    withRevertAcquireActions(revertAcquireActions: Gs2Money.AcquireAction[] | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): WithdrawByUserIdResult;
    toDict(): {
        [key: string]: any;
    };
}
