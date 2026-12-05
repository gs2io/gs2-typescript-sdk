import IResult from '../../core/interface/IResult';
import * as Gs2Inbox from '../model';
export default class RestoreMessageByUserIdResult implements IResult {
    private item;
    getItem(): Gs2Inbox.Message | null;
    setItem(item: Gs2Inbox.Message | null): this;
    withItem(item: Gs2Inbox.Message | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): RestoreMessageByUserIdResult;
    toDict(): {
        [key: string]: any;
    };
}
