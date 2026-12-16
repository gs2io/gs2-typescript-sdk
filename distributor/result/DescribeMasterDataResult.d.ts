import IResult from '../../core/interface/IResult';
import * as Gs2Distributor from '../model';
export default class DescribeMasterDataResult implements IResult {
    private items;
    private nextPageToken;
    getItems(): Gs2Distributor.MasterDataEntry[] | null;
    setItems(items: Gs2Distributor.MasterDataEntry[] | null): this;
    withItems(items: Gs2Distributor.MasterDataEntry[] | null): this;
    getNextPageToken(): string | null;
    setNextPageToken(nextPageToken: string | null): this;
    withNextPageToken(nextPageToken: string | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): DescribeMasterDataResult;
    toDict(): {
        [key: string]: any;
    };
}
