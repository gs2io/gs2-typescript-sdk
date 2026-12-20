import IResult from '../../core/interface/IResult';
import * as Gs2GlobalCounter from '../model';
export default class GetCurrentCounterMasterResult implements IResult {
    private item;
    getItem(): Gs2GlobalCounter.CurrentCounterMaster | null;
    setItem(item: Gs2GlobalCounter.CurrentCounterMaster | null): this;
    withItem(item: Gs2GlobalCounter.CurrentCounterMaster | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): GetCurrentCounterMasterResult;
    toDict(): {
        [key: string]: any;
    };
}
