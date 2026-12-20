import IResult from '../../core/interface/IResult';
import * as Gs2GlobalCounter from '../model';
export default class UpdateCounterModelMasterResult implements IResult {
    private item;
    getItem(): Gs2GlobalCounter.CounterModelMaster | null;
    setItem(item: Gs2GlobalCounter.CounterModelMaster | null): this;
    withItem(item: Gs2GlobalCounter.CounterModelMaster | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): UpdateCounterModelMasterResult;
    toDict(): {
        [key: string]: any;
    };
}
