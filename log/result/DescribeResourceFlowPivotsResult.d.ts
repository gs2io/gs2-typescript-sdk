import IResult from '../../core/interface/IResult';
import * as Gs2Log from '../model';
export default class DescribeResourceFlowPivotsResult implements IResult {
    private items;
    getItems(): Gs2Log.ResourceFlowPivot[] | null;
    setItems(items: Gs2Log.ResourceFlowPivot[] | null): this;
    withItems(items: Gs2Log.ResourceFlowPivot[] | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): DescribeResourceFlowPivotsResult;
    toDict(): {
        [key: string]: any;
    };
}
