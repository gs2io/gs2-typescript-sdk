import IResult from '../../core/interface/IResult';
import * as Gs2GlobalCounter from '../model';
export default class DescribeContributionsByUserIdResult implements IResult {
    private items;
    private nextPageToken;
    getItems(): Gs2GlobalCounter.Contribution[] | null;
    setItems(items: Gs2GlobalCounter.Contribution[] | null): this;
    withItems(items: Gs2GlobalCounter.Contribution[] | null): this;
    getNextPageToken(): string | null;
    setNextPageToken(nextPageToken: string | null): this;
    withNextPageToken(nextPageToken: string | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): DescribeContributionsByUserIdResult;
    toDict(): {
        [key: string]: any;
    };
}
