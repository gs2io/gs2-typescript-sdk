import IResult from '../../core/interface/IResult';
import * as Gs2SeasonRating from '../model';
export default class MarkSeasonRewardReceivedByStampTaskResult implements IResult {
    private item;
    private newContextStack;
    getItem(): Gs2SeasonRating.ReceivedSeasonReward | null;
    setItem(item: Gs2SeasonRating.ReceivedSeasonReward | null): this;
    withItem(item: Gs2SeasonRating.ReceivedSeasonReward | null): this;
    getNewContextStack(): string | null;
    setNewContextStack(newContextStack: string | null): this;
    withNewContextStack(newContextStack: string | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): MarkSeasonRewardReceivedByStampTaskResult;
    toDict(): {
        [key: string]: any;
    };
}
