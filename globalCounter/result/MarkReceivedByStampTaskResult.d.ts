import IResult from '../../core/interface/IResult';
import * as Gs2GlobalCounter from '../model';
export default class MarkReceivedByStampTaskResult implements IResult {
    private item;
    private newContextStack;
    getItem(): Gs2GlobalCounter.ReceivedReward | null;
    setItem(item: Gs2GlobalCounter.ReceivedReward | null): this;
    withItem(item: Gs2GlobalCounter.ReceivedReward | null): this;
    getNewContextStack(): string | null;
    setNewContextStack(newContextStack: string | null): this;
    withNewContextStack(newContextStack: string | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): MarkReceivedByStampTaskResult;
    toDict(): {
        [key: string]: any;
    };
}
