import IResult from '../../core/interface/IResult';
import * as Gs2Version from '../model';
export default class CreateMaintenanceModelMasterResult implements IResult {
    private item;
    getItem(): Gs2Version.MaintenanceModelMaster | null;
    setItem(item: Gs2Version.MaintenanceModelMaster | null): this;
    withItem(item: Gs2Version.MaintenanceModelMaster | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): CreateMaintenanceModelMasterResult;
    toDict(): {
        [key: string]: any;
    };
}
