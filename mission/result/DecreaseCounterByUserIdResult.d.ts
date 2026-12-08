import IResult from '../../core/interface/IResult';
import * as Gs2Mission from '../model';
export default class DecreaseCounterByUserIdResult implements IResult {
    private item;
    private changedCompletes;
    private newlyCompletedMissionTasks;
    private revertAcquireActions;
    getItem(): Gs2Mission.Counter | null;
    setItem(item: Gs2Mission.Counter | null): this;
    withItem(item: Gs2Mission.Counter | null): this;
    getChangedCompletes(): Gs2Mission.Complete[] | null;
    setChangedCompletes(changedCompletes: Gs2Mission.Complete[] | null): this;
    withChangedCompletes(changedCompletes: Gs2Mission.Complete[] | null): this;
    getNewlyCompletedMissionTasks(): Gs2Mission.CompletedMissionTask[] | null;
    setNewlyCompletedMissionTasks(newlyCompletedMissionTasks: Gs2Mission.CompletedMissionTask[] | null): this;
    withNewlyCompletedMissionTasks(newlyCompletedMissionTasks: Gs2Mission.CompletedMissionTask[] | null): this;
    getRevertAcquireActions(): Gs2Mission.AcquireAction[] | null;
    setRevertAcquireActions(revertAcquireActions: Gs2Mission.AcquireAction[] | null): this;
    withRevertAcquireActions(revertAcquireActions: Gs2Mission.AcquireAction[] | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): DecreaseCounterByUserIdResult;
    toDict(): {
        [key: string]: any;
    };
}
