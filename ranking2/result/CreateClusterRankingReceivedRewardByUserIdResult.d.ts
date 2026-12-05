import IResult from '../../core/interface/IResult';
import * as Gs2Ranking2 from '../model';
export default class CreateClusterRankingReceivedRewardByUserIdResult implements IResult {
    private item;
    private revertAcquireActions;
    getItem(): Gs2Ranking2.ClusterRankingReceivedReward | null;
    setItem(item: Gs2Ranking2.ClusterRankingReceivedReward | null): this;
    withItem(item: Gs2Ranking2.ClusterRankingReceivedReward | null): this;
    getRevertAcquireActions(): Gs2Ranking2.AcquireAction[] | null;
    setRevertAcquireActions(revertAcquireActions: Gs2Ranking2.AcquireAction[] | null): this;
    withRevertAcquireActions(revertAcquireActions: Gs2Ranking2.AcquireAction[] | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): CreateClusterRankingReceivedRewardByUserIdResult;
    toDict(): {
        [key: string]: any;
    };
}
