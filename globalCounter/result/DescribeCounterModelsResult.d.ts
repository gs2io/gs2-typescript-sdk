import IResult from '../../core/interface/IResult';
import * as Gs2GlobalCounter from '../model';
export default class DescribeCounterModelsResult implements IResult {
    private items;
    getItems(): Gs2GlobalCounter.CounterModel[] | null;
    setItems(items: Gs2GlobalCounter.CounterModel[] | null): this;
    withItems(items: Gs2GlobalCounter.CounterModel[] | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): DescribeCounterModelsResult;
    toDict(): {
        [key: string]: any;
    };
}
