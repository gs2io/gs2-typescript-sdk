import IResult from '../../core/interface/IResult';
import * as Gs2Stamina from '../model';
export default class RecoverStaminaByRateByStampSheetResult implements IResult {
    private item;
    private staminaModel;
    private recoverValue;
    private overflowValue;
    getItem(): Gs2Stamina.Stamina | null;
    setItem(item: Gs2Stamina.Stamina | null): this;
    withItem(item: Gs2Stamina.Stamina | null): this;
    getStaminaModel(): Gs2Stamina.StaminaModel | null;
    setStaminaModel(staminaModel: Gs2Stamina.StaminaModel | null): this;
    withStaminaModel(staminaModel: Gs2Stamina.StaminaModel | null): this;
    getRecoverValue(): number | null;
    setRecoverValue(recoverValue: number | null): this;
    withRecoverValue(recoverValue: number | null): this;
    getOverflowValue(): number | null;
    setOverflowValue(overflowValue: number | null): this;
    withOverflowValue(overflowValue: number | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): RecoverStaminaByRateByStampSheetResult;
    toDict(): {
        [key: string]: any;
    };
}
