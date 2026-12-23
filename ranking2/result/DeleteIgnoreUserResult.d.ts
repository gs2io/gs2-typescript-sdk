import IResult from '../../core/interface/IResult';
import * as Gs2Ranking2 from '../model';
export default class DeleteIgnoreUserResult implements IResult {
    private item;
    getItem(): Gs2Ranking2.IgnoreUser | null;
    setItem(item: Gs2Ranking2.IgnoreUser | null): this;
    withItem(item: Gs2Ranking2.IgnoreUser | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): DeleteIgnoreUserResult;
    toDict(): {
        [key: string]: any;
    };
}
