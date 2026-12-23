import IRequest from '../../core/interface/IRequest';
import * as Gs2Deploy from '../model';
export default class UpdateStackFromGitHubRequest implements IRequest {
    private requestId;
    private contextStack;
    private stackName;
    private description;
    private checkoutSetting;
    private parameters;
    getRequestId(): string | null;
    setRequestId(requestId: string | null): this;
    withRequestId(requestId: string | null): this;
    getContextStack(): string | null;
    setContextStack(contextStack: string | null): this;
    withContextStack(contextStack: string | null): this;
    getStackName(): string | null;
    setStackName(stackName: string | null): this;
    withStackName(stackName: string | null): this;
    getDescription(): string | null;
    setDescription(description: string | null): this;
    withDescription(description: string | null): this;
    getCheckoutSetting(): Gs2Deploy.GitHubCheckoutSetting | null;
    setCheckoutSetting(checkoutSetting: Gs2Deploy.GitHubCheckoutSetting | null): this;
    withCheckoutSetting(checkoutSetting: Gs2Deploy.GitHubCheckoutSetting | null): this;
    getParameters(): Gs2Deploy.StackParameter[] | null;
    setParameters(parameters: Gs2Deploy.StackParameter[] | null): this;
    withParameters(parameters: Gs2Deploy.StackParameter[] | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): UpdateStackFromGitHubRequest;
    toDict(): {
        [key: string]: any;
    };
}
