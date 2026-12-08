import IModel from '../../core/interface/IModel';
export default class CompletedMissionTask implements IModel {
    private missionGroupName;
    private missionTaskName;
    getMissionGroupName(): string | null;
    setMissionGroupName(missionGroupName: string | null): this;
    withMissionGroupName(missionGroupName: string | null): this;
    getMissionTaskName(): string | null;
    setMissionTaskName(missionTaskName: string | null): this;
    withMissionTaskName(missionTaskName: string | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): CompletedMissionTask | null;
    toDict(): {
        [key: string]: any;
    };
}
