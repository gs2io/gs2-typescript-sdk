import IResult from '../../core/interface/IResult';
import * as Gs2SeasonRating from '../model';
export default class GetParticipationResult implements IResult {
    private item;
    getItem(): Gs2SeasonRating.Participation | null;
    setItem(item: Gs2SeasonRating.Participation | null): this;
    withItem(item: Gs2SeasonRating.Participation | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): GetParticipationResult;
    toDict(): {
        [key: string]: any;
    };
}
