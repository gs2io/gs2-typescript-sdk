import IResult from '../../core/interface/IResult';
import * as Gs2LoginReward from '../model';
export default class MarkReceivedByUserIdResult implements IResult {
    private item;
    private bonusModel;
    private revertAcquireActions;
    getItem(): Gs2LoginReward.ReceiveStatus | null;
    setItem(item: Gs2LoginReward.ReceiveStatus | null): this;
    withItem(item: Gs2LoginReward.ReceiveStatus | null): this;
    getBonusModel(): Gs2LoginReward.BonusModel | null;
    setBonusModel(bonusModel: Gs2LoginReward.BonusModel | null): this;
    withBonusModel(bonusModel: Gs2LoginReward.BonusModel | null): this;
    getRevertAcquireActions(): Gs2LoginReward.AcquireAction[] | null;
    setRevertAcquireActions(revertAcquireActions: Gs2LoginReward.AcquireAction[] | null): this;
    withRevertAcquireActions(revertAcquireActions: Gs2LoginReward.AcquireAction[] | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): MarkReceivedByUserIdResult;
    toDict(): {
        [key: string]: any;
    };
}
