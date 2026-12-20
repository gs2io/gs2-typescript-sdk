import IResult from '../../core/interface/IResult';
import * as Gs2GlobalCounter from '../model';
export default class GetCountersResult implements IResult {
    private items;
    getItems(): Gs2GlobalCounter.Counter[] | null;
    setItems(items: Gs2GlobalCounter.Counter[] | null): this;
    withItems(items: Gs2GlobalCounter.Counter[] | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): GetCountersResult;
    toDict(): {
        [key: string]: any;
    };
}
