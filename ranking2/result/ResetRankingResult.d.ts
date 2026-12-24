import IResult from '../../core/interface/IResult';
import * as Gs2Ranking2 from '../model';
export default class ResetRankingResult implements IResult {
    private item;
    getItem(): Gs2Ranking2.RankingReset | null;
    setItem(item: Gs2Ranking2.RankingReset | null): this;
    withItem(item: Gs2Ranking2.RankingReset | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): ResetRankingResult;
    toDict(): {
        [key: string]: any;
    };
}
