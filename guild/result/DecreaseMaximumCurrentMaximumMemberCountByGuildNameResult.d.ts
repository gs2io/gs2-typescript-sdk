import IResult from '../../core/interface/IResult';
import * as Gs2Guild from '../model';
export default class DecreaseMaximumCurrentMaximumMemberCountByGuildNameResult implements IResult {
    private item;
    private revertAcquireActions;
    getItem(): Gs2Guild.Guild | null;
    setItem(item: Gs2Guild.Guild | null): this;
    withItem(item: Gs2Guild.Guild | null): this;
    getRevertAcquireActions(): Gs2Guild.AcquireAction[] | null;
    setRevertAcquireActions(revertAcquireActions: Gs2Guild.AcquireAction[] | null): this;
    withRevertAcquireActions(revertAcquireActions: Gs2Guild.AcquireAction[] | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): DecreaseMaximumCurrentMaximumMemberCountByGuildNameResult;
    toDict(): {
        [key: string]: any;
    };
}
