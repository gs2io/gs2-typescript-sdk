import IResult from '../../core/interface/IResult';
import * as Gs2Version from '../model';
export default class GetMaintenanceModelResult implements IResult {
    private item;
    getItem(): Gs2Version.MaintenanceModel | null;
    setItem(item: Gs2Version.MaintenanceModel | null): this;
    withItem(item: Gs2Version.MaintenanceModel | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): GetMaintenanceModelResult;
    toDict(): {
        [key: string]: any;
    };
}
