import IResult from '../../core/interface/IResult';
import * as Gs2GlobalCounter from '../model';
export default class GetReceivedRewardByUserIdResult implements IResult {
    private item;
    getItem(): Gs2GlobalCounter.ReceivedReward | null;
    setItem(item: Gs2GlobalCounter.ReceivedReward | null): this;
    withItem(item: Gs2GlobalCounter.ReceivedReward | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): GetReceivedRewardByUserIdResult;
    toDict(): {
        [key: string]: any;
    };
}
