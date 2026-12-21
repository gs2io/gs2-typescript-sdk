import IResult from '../../core/interface/IResult';
import * as Gs2SeasonRating from '../model';
export default class GetReceivedSeasonRewardResult implements IResult {
    private item;
    getItem(): Gs2SeasonRating.ReceivedSeasonReward | null;
    setItem(item: Gs2SeasonRating.ReceivedSeasonReward | null): this;
    withItem(item: Gs2SeasonRating.ReceivedSeasonReward | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): GetReceivedSeasonRewardResult;
    toDict(): {
        [key: string]: any;
    };
}
