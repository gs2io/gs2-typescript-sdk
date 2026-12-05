import IResult from '../../core/interface/IResult';
import * as Gs2Experience from '../model';
export default class SubExperienceByUserIdResult implements IResult {
    private item;
    private revertAcquireActions;
    getItem(): Gs2Experience.Status | null;
    setItem(item: Gs2Experience.Status | null): this;
    withItem(item: Gs2Experience.Status | null): this;
    getRevertAcquireActions(): Gs2Experience.AcquireAction[] | null;
    setRevertAcquireActions(revertAcquireActions: Gs2Experience.AcquireAction[] | null): this;
    withRevertAcquireActions(revertAcquireActions: Gs2Experience.AcquireAction[] | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): SubExperienceByUserIdResult;
    toDict(): {
        [key: string]: any;
    };
}
