import IResult from '../../core/interface/IResult';
import * as Gs2StateMachine from '../model';
export default class DeleteStatusByStampTaskResult implements IResult {
    private item;
    private newContextStack;
    getItem(): Gs2StateMachine.Status | null;
    setItem(item: Gs2StateMachine.Status | null): this;
    withItem(item: Gs2StateMachine.Status | null): this;
    getNewContextStack(): string | null;
    setNewContextStack(newContextStack: string | null): this;
    withNewContextStack(newContextStack: string | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): DeleteStatusByStampTaskResult;
    toDict(): {
        [key: string]: any;
    };
}
