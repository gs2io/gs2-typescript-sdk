import IResult from '../../core/interface/IResult';
import * as Gs2GlobalCounter from '../model';
export default class GetContributionByUserIdResult implements IResult {
    private item;
    getItem(): Gs2GlobalCounter.Contribution | null;
    setItem(item: Gs2GlobalCounter.Contribution | null): this;
    withItem(item: Gs2GlobalCounter.Contribution | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): GetContributionByUserIdResult;
    toDict(): {
        [key: string]: any;
    };
}
