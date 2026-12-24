import IResult from '../../core/interface/IResult';
import * as Gs2Account from '../model';
export default class GetRevocationResultResult implements IResult {
    private item;
    getItem(): Gs2Account.RevocationResult | null;
    setItem(item: Gs2Account.RevocationResult | null): this;
    withItem(item: Gs2Account.RevocationResult | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): GetRevocationResultResult;
    toDict(): {
        [key: string]: any;
    };
}
