import IModel from '../../core/interface/IModel';
export default class RankingReset implements IModel {
    private rankingType;
    private rankingName;
    private season;
    private resetAt;
    getRankingType(): string | null;
    setRankingType(rankingType: string | null): this;
    withRankingType(rankingType: string | null): this;
    getRankingName(): string | null;
    setRankingName(rankingName: string | null): this;
    withRankingName(rankingName: string | null): this;
    getSeason(): number | null;
    setSeason(season: number | null): this;
    withSeason(season: number | null): this;
    getResetAt(): number | null;
    setResetAt(resetAt: number | null): this;
    withResetAt(resetAt: number | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): RankingReset | null;
    toDict(): {
        [key: string]: any;
    };
}
