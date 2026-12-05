import IResult from '../../core/interface/IResult';
import * as Gs2Grade from '../model';
import * as Gs2Experience from '../../experience/model';
export default class SubGradeByUserIdResult implements IResult {
    private item;
    private experienceNamespaceName;
    private experienceStatus;
    private revertAcquireActions;
    getItem(): Gs2Grade.Status | null;
    setItem(item: Gs2Grade.Status | null): this;
    withItem(item: Gs2Grade.Status | null): this;
    getExperienceNamespaceName(): string | null;
    setExperienceNamespaceName(experienceNamespaceName: string | null): this;
    withExperienceNamespaceName(experienceNamespaceName: string | null): this;
    getExperienceStatus(): Gs2Experience.Status | null;
    setExperienceStatus(experienceStatus: Gs2Experience.Status | null): this;
    withExperienceStatus(experienceStatus: Gs2Experience.Status | null): this;
    getRevertAcquireActions(): Gs2Grade.AcquireAction[] | null;
    setRevertAcquireActions(revertAcquireActions: Gs2Grade.AcquireAction[] | null): this;
    withRevertAcquireActions(revertAcquireActions: Gs2Grade.AcquireAction[] | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): SubGradeByUserIdResult;
    toDict(): {
        [key: string]: any;
    };
}
