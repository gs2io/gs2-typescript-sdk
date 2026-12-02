import IResult from '../../core/interface/IResult';
import * as Gs2Experience from '../model';
export default class AddLevelSyncCapacityByStampSheetResult implements IResult {
    private item;
    private experienceModel;
    getItem(): Gs2Experience.LevelSync | null;
    setItem(item: Gs2Experience.LevelSync | null): this;
    withItem(item: Gs2Experience.LevelSync | null): this;
    getExperienceModel(): Gs2Experience.ExperienceModel | null;
    setExperienceModel(experienceModel: Gs2Experience.ExperienceModel | null): this;
    withExperienceModel(experienceModel: Gs2Experience.ExperienceModel | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): AddLevelSyncCapacityByStampSheetResult;
    toDict(): {
        [key: string]: any;
    };
}
