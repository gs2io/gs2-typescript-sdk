import IResult from '../../core/interface/IResult';
import * as Gs2GlobalCounter from '../model';
export default class GetCounterModelResult implements IResult {
    private item;
    getItem(): Gs2GlobalCounter.CounterModel | null;
    setItem(item: Gs2GlobalCounter.CounterModel | null): this;
    withItem(item: Gs2GlobalCounter.CounterModel | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): GetCounterModelResult;
    toDict(): {
        [key: string]: any;
    };
}
