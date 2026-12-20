import IResult from '../../core/interface/IResult';
import * as Gs2GlobalCounter from '../model';
export default class VerifyContributionByStampTaskResult implements IResult {
    private item;
    private newContextStack;
    getItem(): Gs2GlobalCounter.Contribution | null;
    setItem(item: Gs2GlobalCounter.Contribution | null): this;
    withItem(item: Gs2GlobalCounter.Contribution | null): this;
    getNewContextStack(): string | null;
    setNewContextStack(newContextStack: string | null): this;
    withNewContextStack(newContextStack: string | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): VerifyContributionByStampTaskResult;
    toDict(): {
        [key: string]: any;
    };
}
