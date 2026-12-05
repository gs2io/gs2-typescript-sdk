import IResult from '../../core/interface/IResult';
import * as Gs2AdReward from '../model';
export default class ConsumePointByUserIdResult implements IResult {
    private item;
    private revertAcquireActions;
    getItem(): Gs2AdReward.Point | null;
    setItem(item: Gs2AdReward.Point | null): this;
    withItem(item: Gs2AdReward.Point | null): this;
    getRevertAcquireActions(): Gs2AdReward.AcquireAction[] | null;
    setRevertAcquireActions(revertAcquireActions: Gs2AdReward.AcquireAction[] | null): this;
    withRevertAcquireActions(revertAcquireActions: Gs2AdReward.AcquireAction[] | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): ConsumePointByUserIdResult;
    toDict(): {
        [key: string]: any;
    };
}
