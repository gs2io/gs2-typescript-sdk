import IResult from '../../core/interface/IResult';
import * as Gs2Version from '../model';
export default class DescribeMaintenanceModelsResult implements IResult {
    private items;
    getItems(): Gs2Version.MaintenanceModel[] | null;
    setItems(items: Gs2Version.MaintenanceModel[] | null): this;
    withItems(items: Gs2Version.MaintenanceModel[] | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): DescribeMaintenanceModelsResult;
    toDict(): {
        [key: string]: any;
    };
}
