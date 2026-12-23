import IResult from '../../core/interface/IResult';
import * as Gs2Ranking2 from '../model';
export default class GetIgnoreUserResult implements IResult {
    private item;
    getItem(): Gs2Ranking2.IgnoreUser | null;
    setItem(item: Gs2Ranking2.IgnoreUser | null): this;
    withItem(item: Gs2Ranking2.IgnoreUser | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): GetIgnoreUserResult;
    toDict(): {
        [key: string]: any;
    };
}
