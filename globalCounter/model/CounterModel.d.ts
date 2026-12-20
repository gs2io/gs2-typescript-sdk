import IModel from '../../core/interface/IModel';
import * as Gs2GlobalCounter from '../../globalCounter/model';
export default class CounterModel implements IModel {
    private counterModelId;
    private name;
    private metadata;
    private perUserLimit;
    private scheduleEventId;
    private minimumShardCount;
    private rewards;
    static getRegion(grn: string): string | null;
    static getOwnerId(grn: string): string | null;
    static getNamespaceName(grn: string): string | null;
    static getCounterName(grn: string): string | null;
    static isValid(grn: string): boolean;
    static createGrn(region: string | null, ownerId: string | null, namespaceName: string | null, counterName: string | null): string | null;
    getCounterModelId(): string | null;
    setCounterModelId(counterModelId: string | null): this;
    withCounterModelId(counterModelId: string | null): this;
    getName(): string | null;
    setName(name: string | null): this;
    withName(name: string | null): this;
    getMetadata(): string | null;
    setMetadata(metadata: string | null): this;
    withMetadata(metadata: string | null): this;
    getPerUserLimit(): number | null;
    setPerUserLimit(perUserLimit: number | null): this;
    withPerUserLimit(perUserLimit: number | null): this;
    getScheduleEventId(): string | null;
    setScheduleEventId(scheduleEventId: string | null): this;
    withScheduleEventId(scheduleEventId: string | null): this;
    getMinimumShardCount(): number | null;
    setMinimumShardCount(minimumShardCount: number | null): this;
    withMinimumShardCount(minimumShardCount: number | null): this;
    getRewards(): Gs2GlobalCounter.CounterReward[] | null;
    setRewards(rewards: Gs2GlobalCounter.CounterReward[] | null): this;
    withRewards(rewards: Gs2GlobalCounter.CounterReward[] | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): CounterModel | null;
    toDict(): {
        [key: string]: any;
    };
}
