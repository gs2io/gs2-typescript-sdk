import IResult from '../../core/interface/IResult';
import * as Gs2Chat from '../model';
export default class DeletePostBanByUserIdResult implements IResult {
    private item;
    getItem(): Gs2Chat.PostBan | null;
    setItem(item: Gs2Chat.PostBan | null): this;
    withItem(item: Gs2Chat.PostBan | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): DeletePostBanByUserIdResult;
    toDict(): {
        [key: string]: any;
    };
}
