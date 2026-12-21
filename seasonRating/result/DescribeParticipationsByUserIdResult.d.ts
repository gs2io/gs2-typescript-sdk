import IResult from '../../core/interface/IResult';
import * as Gs2SeasonRating from '../model';
export default class DescribeParticipationsByUserIdResult implements IResult {
    private items;
    private nextPageToken;
    getItems(): Gs2SeasonRating.Participation[] | null;
    setItems(items: Gs2SeasonRating.Participation[] | null): this;
    withItems(items: Gs2SeasonRating.Participation[] | null): this;
    getNextPageToken(): string | null;
    setNextPageToken(nextPageToken: string | null): this;
    withNextPageToken(nextPageToken: string | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): DescribeParticipationsByUserIdResult;
    toDict(): {
        [key: string]: any;
    };
}
