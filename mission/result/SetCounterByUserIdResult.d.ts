import IResult from '../../core/interface/IResult';
import * as Gs2Mission from '../model';
export default class SetCounterByUserIdResult implements IResult {
    private item;
    private old;
    private changedCompletes;
    private newlyCompletedMissionTasks;
    getItem(): Gs2Mission.Counter | null;
    setItem(item: Gs2Mission.Counter | null): this;
    withItem(item: Gs2Mission.Counter | null): this;
    getOld(): Gs2Mission.Counter | null;
    setOld(old: Gs2Mission.Counter | null): this;
    withOld(old: Gs2Mission.Counter | null): this;
    getChangedCompletes(): Gs2Mission.Complete[] | null;
    setChangedCompletes(changedCompletes: Gs2Mission.Complete[] | null): this;
    withChangedCompletes(changedCompletes: Gs2Mission.Complete[] | null): this;
    getNewlyCompletedMissionTasks(): Gs2Mission.CompletedMissionTask[] | null;
    setNewlyCompletedMissionTasks(newlyCompletedMissionTasks: Gs2Mission.CompletedMissionTask[] | null): this;
    withNewlyCompletedMissionTasks(newlyCompletedMissionTasks: Gs2Mission.CompletedMissionTask[] | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): SetCounterByUserIdResult;
    toDict(): {
        [key: string]: any;
    };
}
