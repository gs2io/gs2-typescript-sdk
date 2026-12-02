import IModel from '../../core/interface/IModel';
export default class LevelSyncSetting implements IModel {
    private sourceCount;
    private initialCapacity;
    private maxCapacity;
    private exceedRankCap;
    getSourceCount(): number | null;
    setSourceCount(sourceCount: number | null): this;
    withSourceCount(sourceCount: number | null): this;
    getInitialCapacity(): number | null;
    setInitialCapacity(initialCapacity: number | null): this;
    withInitialCapacity(initialCapacity: number | null): this;
    getMaxCapacity(): number | null;
    setMaxCapacity(maxCapacity: number | null): this;
    withMaxCapacity(maxCapacity: number | null): this;
    getExceedRankCap(): string | null;
    setExceedRankCap(exceedRankCap: string | null): this;
    withExceedRankCap(exceedRankCap: string | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): LevelSyncSetting | null;
    toDict(): {
        [key: string]: any;
    };
}
