import IResult from '../../core/interface/IResult';
import * as Gs2GlobalCounter from '../model';
export default class DescribeReceivedRewardsByUserIdResult implements IResult {
    private items;
    private nextPageToken;
    getItems(): Gs2GlobalCounter.ReceivedReward[] | null;
    setItems(items: Gs2GlobalCounter.ReceivedReward[] | null): this;
    withItems(items: Gs2GlobalCounter.ReceivedReward[] | null): this;
    getNextPageToken(): string | null;
    setNextPageToken(nextPageToken: string | null): this;
    withNextPageToken(nextPageToken: string | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): DescribeReceivedRewardsByUserIdResult;
    toDict(): {
        [key: string]: any;
    };
}
