import IResult from '../../core/interface/IResult';
import * as Gs2Experience from '../model';
export default class DeleteLevelSyncByUserIdResult implements IResult {
    private item;
    getItem(): Gs2Experience.LevelSync | null;
    setItem(item: Gs2Experience.LevelSync | null): this;
    withItem(item: Gs2Experience.LevelSync | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): DeleteLevelSyncByUserIdResult;
    toDict(): {
        [key: string]: any;
    };
}
