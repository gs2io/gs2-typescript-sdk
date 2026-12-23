import IRequest from '../../core/interface/IRequest';
import * as Gs2Deploy from '../model';
export default class UpdateStackRequest implements IRequest {
    private requestId;
    private contextStack;
    private stackName;
    private description;
    private mode;
    private template;
    private uploadToken;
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
    getMode(): string | null;
    setMode(mode: string | null): this;
    withMode(mode: string | null): this;
    getTemplate(): string | null;
    setTemplate(template: string | null): this;
    withTemplate(template: string | null): this;
    getUploadToken(): string | null;
    setUploadToken(uploadToken: string | null): this;
    withUploadToken(uploadToken: string | null): this;
    getParameters(): Gs2Deploy.StackParameter[] | null;
    setParameters(parameters: Gs2Deploy.StackParameter[] | null): this;
    withParameters(parameters: Gs2Deploy.StackParameter[] | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): UpdateStackRequest;
    toDict(): {
        [key: string]: any;
    };
}
