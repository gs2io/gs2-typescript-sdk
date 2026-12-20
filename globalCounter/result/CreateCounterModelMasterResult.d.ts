import IResult from '../../core/interface/IResult';
import * as Gs2GlobalCounter from '../model';
export default class CreateCounterModelMasterResult implements IResult {
    private item;
    getItem(): Gs2GlobalCounter.CounterModelMaster | null;
    setItem(item: Gs2GlobalCounter.CounterModelMaster | null): this;
    withItem(item: Gs2GlobalCounter.CounterModelMaster | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): CreateCounterModelMasterResult;
    toDict(): {
        [key: string]: any;
    };
}
