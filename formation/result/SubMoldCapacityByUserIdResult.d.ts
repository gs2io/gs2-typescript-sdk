import IResult from '../../core/interface/IResult';
import * as Gs2Formation from '../model';
export default class SubMoldCapacityByUserIdResult implements IResult {
    private item;
    private moldModel;
    private revertAcquireActions;
    getItem(): Gs2Formation.Mold | null;
    setItem(item: Gs2Formation.Mold | null): this;
    withItem(item: Gs2Formation.Mold | null): this;
    getMoldModel(): Gs2Formation.MoldModel | null;
    setMoldModel(moldModel: Gs2Formation.MoldModel | null): this;
    withMoldModel(moldModel: Gs2Formation.MoldModel | null): this;
    getRevertAcquireActions(): Gs2Formation.AcquireAction[] | null;
    setRevertAcquireActions(revertAcquireActions: Gs2Formation.AcquireAction[] | null): this;
    withRevertAcquireActions(revertAcquireActions: Gs2Formation.AcquireAction[] | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): SubMoldCapacityByUserIdResult;
    toDict(): {
        [key: string]: any;
    };
}
