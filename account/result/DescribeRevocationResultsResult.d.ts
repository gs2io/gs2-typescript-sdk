import IResult from '../../core/interface/IResult';
import * as Gs2Account from '../model';
export default class DescribeRevocationResultsResult implements IResult {
    private items;
    private nextPageToken;
    getItems(): Gs2Account.RevocationResult[] | null;
    setItems(items: Gs2Account.RevocationResult[] | null): this;
    withItems(items: Gs2Account.RevocationResult[] | null): this;
    getNextPageToken(): string | null;
    setNextPageToken(nextPageToken: string | null): this;
    withNextPageToken(nextPageToken: string | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): DescribeRevocationResultsResult;
    toDict(): {
        [key: string]: any;
    };
}
