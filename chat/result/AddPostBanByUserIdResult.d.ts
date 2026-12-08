import IResult from '../../core/interface/IResult';
import * as Gs2Chat from '../model';
export default class AddPostBanByUserIdResult implements IResult {
    private item;
    getItem(): Gs2Chat.PostBan | null;
    setItem(item: Gs2Chat.PostBan | null): this;
    withItem(item: Gs2Chat.PostBan | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): AddPostBanByUserIdResult;
    toDict(): {
        [key: string]: any;
    };
}
