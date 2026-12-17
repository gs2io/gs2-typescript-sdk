import IResult from '../../core/interface/IResult';
import * as Gs2Version from '../model';
export default class UpdateMaintenanceModelMasterResult implements IResult {
    private item;
    getItem(): Gs2Version.MaintenanceModelMaster | null;
    setItem(item: Gs2Version.MaintenanceModelMaster | null): this;
    withItem(item: Gs2Version.MaintenanceModelMaster | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): UpdateMaintenanceModelMasterResult;
    toDict(): {
        [key: string]: any;
    };
}
