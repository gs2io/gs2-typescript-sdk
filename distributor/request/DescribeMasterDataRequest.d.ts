import IRequest from '../../core/interface/IRequest';
import * as Gs2Distributor from '../model';
export default class DescribeMasterDataRequest implements IRequest {
    private requestId;
    private contextStack;
    private targets;
    private pageToken;
    getRequestId(): string | null;
    setRequestId(requestId: string | null): this;
    withRequestId(requestId: string | null): this;
    getContextStack(): string | null;
    setContextStack(contextStack: string | null): this;
    withContextStack(contextStack: string | null): this;
    getTargets(): Gs2Distributor.MasterDataTarget[] | null;
    setTargets(targets: Gs2Distributor.MasterDataTarget[] | null): this;
    withTargets(targets: Gs2Distributor.MasterDataTarget[] | null): this;
    getPageToken(): string | null;
    setPageToken(pageToken: string | null): this;
    withPageToken(pageToken: string | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): DescribeMasterDataRequest;
    toDict(): {
        [key: string]: any;
    };
}
