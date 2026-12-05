import IResult from '../../core/interface/IResult';
import * as Gs2Ranking2 from '../model';
export default class CreateGlobalRankingReceivedRewardByUserIdResult implements IResult {
    private item;
    private revertAcquireActions;
    getItem(): Gs2Ranking2.GlobalRankingReceivedReward | null;
    setItem(item: Gs2Ranking2.GlobalRankingReceivedReward | null): this;
    withItem(item: Gs2Ranking2.GlobalRankingReceivedReward | null): this;
    getRevertAcquireActions(): Gs2Ranking2.AcquireAction[] | null;
    setRevertAcquireActions(revertAcquireActions: Gs2Ranking2.AcquireAction[] | null): this;
    withRevertAcquireActions(revertAcquireActions: Gs2Ranking2.AcquireAction[] | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): CreateGlobalRankingReceivedRewardByUserIdResult;
    toDict(): {
        [key: string]: any;
    };
}
