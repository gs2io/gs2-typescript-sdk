import IResult from '../../core/interface/IResult';
import * as Gs2Experience from '../model';
export default class SubLevelSyncCapacityResult implements IResult {
    private item;
    private experienceModel;
    private revertAcquireActions;
    getItem(): Gs2Experience.LevelSync | null;
    setItem(item: Gs2Experience.LevelSync | null): this;
    withItem(item: Gs2Experience.LevelSync | null): this;
    getExperienceModel(): Gs2Experience.ExperienceModel | null;
    setExperienceModel(experienceModel: Gs2Experience.ExperienceModel | null): this;
    withExperienceModel(experienceModel: Gs2Experience.ExperienceModel | null): this;
    getRevertAcquireActions(): Gs2Experience.AcquireAction[] | null;
    setRevertAcquireActions(revertAcquireActions: Gs2Experience.AcquireAction[] | null): this;
    withRevertAcquireActions(revertAcquireActions: Gs2Experience.AcquireAction[] | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): SubLevelSyncCapacityResult;
    toDict(): {
        [key: string]: any;
    };
}
