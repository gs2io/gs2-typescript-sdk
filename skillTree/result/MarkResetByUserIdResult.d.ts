import IResult from '../../core/interface/IResult';
import * as Gs2SkillTree from '../model';
export default class MarkResetByUserIdResult implements IResult {
    private item;
    private revertAcquireActions;
    getItem(): Gs2SkillTree.Status | null;
    setItem(item: Gs2SkillTree.Status | null): this;
    withItem(item: Gs2SkillTree.Status | null): this;
    getRevertAcquireActions(): Gs2SkillTree.AcquireAction[] | null;
    setRevertAcquireActions(revertAcquireActions: Gs2SkillTree.AcquireAction[] | null): this;
    withRevertAcquireActions(revertAcquireActions: Gs2SkillTree.AcquireAction[] | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): MarkResetByUserIdResult;
    toDict(): {
        [key: string]: any;
    };
}
