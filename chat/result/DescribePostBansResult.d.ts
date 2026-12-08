import IResult from '../../core/interface/IResult';
import * as Gs2Chat from '../model';
export default class DescribePostBansResult implements IResult {
    private items;
    private nextPageToken;
    getItems(): Gs2Chat.PostBan[] | null;
    setItems(items: Gs2Chat.PostBan[] | null): this;
    withItems(items: Gs2Chat.PostBan[] | null): this;
    getNextPageToken(): string | null;
    setNextPageToken(nextPageToken: string | null): this;
    withNextPageToken(nextPageToken: string | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): DescribePostBansResult;
    toDict(): {
        [key: string]: any;
    };
}
