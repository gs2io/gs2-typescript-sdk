import IResult from '../../core/interface/IResult';
import * as Gs2GlobalCounter from '../model';
export default class MarkReceivedByUserIdResult implements IResult {
    private item;
    getItem(): Gs2GlobalCounter.ReceivedReward | null;
    setItem(item: Gs2GlobalCounter.ReceivedReward | null): this;
    withItem(item: Gs2GlobalCounter.ReceivedReward | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): MarkReceivedByUserIdResult;
    toDict(): {
        [key: string]: any;
    };
}
