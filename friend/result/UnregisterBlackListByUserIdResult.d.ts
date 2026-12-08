import IResult from '../../core/interface/IResult';
import * as Gs2Friend from '../model';
export default class UnregisterBlackListByUserIdResult implements IResult {
    private item;
    private newContextStack;
    getItem(): Gs2Friend.BlackList | null;
    setItem(item: Gs2Friend.BlackList | null): this;
    withItem(item: Gs2Friend.BlackList | null): this;
    getNewContextStack(): string | null;
    setNewContextStack(newContextStack: string | null): this;
    withNewContextStack(newContextStack: string | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): UnregisterBlackListByUserIdResult;
    toDict(): {
        [key: string]: any;
    };
}
