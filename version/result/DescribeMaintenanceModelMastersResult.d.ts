import IResult from '../../core/interface/IResult';
import * as Gs2Version from '../model';
export default class DescribeMaintenanceModelMastersResult implements IResult {
    private items;
    private nextPageToken;
    getItems(): Gs2Version.MaintenanceModelMaster[] | null;
    setItems(items: Gs2Version.MaintenanceModelMaster[] | null): this;
    withItems(items: Gs2Version.MaintenanceModelMaster[] | null): this;
    getNextPageToken(): string | null;
    setNextPageToken(nextPageToken: string | null): this;
    withNextPageToken(nextPageToken: string | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): DescribeMaintenanceModelMastersResult;
    toDict(): {
        [key: string]: any;
    };
}
