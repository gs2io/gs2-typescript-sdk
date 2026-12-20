import IModel from '../../core/interface/IModel';
import * as Gs2GlobalCounter from '../../globalCounter/model';
export default class CounterReward implements IModel {
    private threshold;
    private acquireActions;
    private minimumContribution;
    getThreshold(): number | null;
    setThreshold(threshold: number | null): this;
    withThreshold(threshold: number | null): this;
    getAcquireActions(): Gs2GlobalCounter.AcquireAction[] | null;
    setAcquireActions(acquireActions: Gs2GlobalCounter.AcquireAction[] | null): this;
    withAcquireActions(acquireActions: Gs2GlobalCounter.AcquireAction[] | null): this;
    getMinimumContribution(): number | null;
    setMinimumContribution(minimumContribution: number | null): this;
    withMinimumContribution(minimumContribution: number | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): CounterReward | null;
    toDict(): {
        [key: string]: any;
    };
}
