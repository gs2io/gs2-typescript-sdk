import IResult from '../../core/interface/IResult';
import * as Gs2Stamina from '../model';
export default class DecreaseMaxValueByUserIdResult implements IResult {
    private item;
    private staminaModel;
    private revertAcquireActions;
    getItem(): Gs2Stamina.Stamina | null;
    setItem(item: Gs2Stamina.Stamina | null): this;
    withItem(item: Gs2Stamina.Stamina | null): this;
    getStaminaModel(): Gs2Stamina.StaminaModel | null;
    setStaminaModel(staminaModel: Gs2Stamina.StaminaModel | null): this;
    withStaminaModel(staminaModel: Gs2Stamina.StaminaModel | null): this;
    getRevertAcquireActions(): Gs2Stamina.AcquireAction[] | null;
    setRevertAcquireActions(revertAcquireActions: Gs2Stamina.AcquireAction[] | null): this;
    withRevertAcquireActions(revertAcquireActions: Gs2Stamina.AcquireAction[] | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): DecreaseMaxValueByUserIdResult;
    toDict(): {
        [key: string]: any;
    };
}
