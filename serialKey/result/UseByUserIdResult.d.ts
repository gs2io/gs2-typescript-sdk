import IResult from '../../core/interface/IResult';
import * as Gs2SerialKey from '../model';
export default class UseByUserIdResult implements IResult {
    private item;
    private campaignModel;
    private revertAcquireActions;
    getItem(): Gs2SerialKey.SerialKey | null;
    setItem(item: Gs2SerialKey.SerialKey | null): this;
    withItem(item: Gs2SerialKey.SerialKey | null): this;
    getCampaignModel(): Gs2SerialKey.CampaignModel | null;
    setCampaignModel(campaignModel: Gs2SerialKey.CampaignModel | null): this;
    withCampaignModel(campaignModel: Gs2SerialKey.CampaignModel | null): this;
    getRevertAcquireActions(): Gs2SerialKey.AcquireAction[] | null;
    setRevertAcquireActions(revertAcquireActions: Gs2SerialKey.AcquireAction[] | null): this;
    withRevertAcquireActions(revertAcquireActions: Gs2SerialKey.AcquireAction[] | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): UseByUserIdResult;
    toDict(): {
        [key: string]: any;
    };
}
