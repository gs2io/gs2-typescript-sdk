import IModel from '../../core/interface/IModel';
import * as Gs2SeasonRating from '../../seasonRating/model';
export default class TierModel implements IModel {
    private metadata;
    private raiseRankBonus;
    private entryFee;
    private minimumChangePoint;
    private maximumChangePoint;
    private rewardAcquireActions;
    getMetadata(): string | null;
    setMetadata(metadata: string | null): this;
    withMetadata(metadata: string | null): this;
    getRaiseRankBonus(): number | null;
    setRaiseRankBonus(raiseRankBonus: number | null): this;
    withRaiseRankBonus(raiseRankBonus: number | null): this;
    getEntryFee(): number | null;
    setEntryFee(entryFee: number | null): this;
    withEntryFee(entryFee: number | null): this;
    getMinimumChangePoint(): number | null;
    setMinimumChangePoint(minimumChangePoint: number | null): this;
    withMinimumChangePoint(minimumChangePoint: number | null): this;
    getMaximumChangePoint(): number | null;
    setMaximumChangePoint(maximumChangePoint: number | null): this;
    withMaximumChangePoint(maximumChangePoint: number | null): this;
    getRewardAcquireActions(): Gs2SeasonRating.AcquireAction[] | null;
    setRewardAcquireActions(rewardAcquireActions: Gs2SeasonRating.AcquireAction[] | null): this;
    withRewardAcquireActions(rewardAcquireActions: Gs2SeasonRating.AcquireAction[] | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): TierModel | null;
    toDict(): {
        [key: string]: any;
    };
}
