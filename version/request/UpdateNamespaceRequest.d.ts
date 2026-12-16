import IRequest from '../../core/interface/IRequest';
import * as Gs2Version from '../model';
export default class UpdateNamespaceRequest implements IRequest {
    private requestId;
    private contextStack;
    private namespaceName;
    private description;
    private transactionSetting;
    private transactionSettingV2;
    private assumeUserId;
    private enforceOnAllRequests;
    private enforcementExemptSecurityPolicyId;
    private acceptVersionScript;
    private checkVersionTriggerScriptId;
    private logSetting;
    getRequestId(): string | null;
    setRequestId(requestId: string | null): this;
    withRequestId(requestId: string | null): this;
    getContextStack(): string | null;
    setContextStack(contextStack: string | null): this;
    withContextStack(contextStack: string | null): this;
    getNamespaceName(): string | null;
    setNamespaceName(namespaceName: string | null): this;
    withNamespaceName(namespaceName: string | null): this;
    getDescription(): string | null;
    setDescription(description: string | null): this;
    withDescription(description: string | null): this;
    /** @deprecated */
    getTransactionSetting(): Gs2Version.TransactionSetting | null;
    /** @deprecated */
    setTransactionSetting(transactionSetting: Gs2Version.TransactionSetting | null): this;
    /** @deprecated */
    withTransactionSetting(transactionSetting: Gs2Version.TransactionSetting | null): this;
    getTransactionSettingV2(): Gs2Version.TransactionSettingV2 | null;
    setTransactionSettingV2(transactionSettingV2: Gs2Version.TransactionSettingV2 | null): this;
    withTransactionSettingV2(transactionSettingV2: Gs2Version.TransactionSettingV2 | null): this;
    getAssumeUserId(): string | null;
    setAssumeUserId(assumeUserId: string | null): this;
    withAssumeUserId(assumeUserId: string | null): this;
    getEnforceOnAllRequests(): boolean | null;
    setEnforceOnAllRequests(enforceOnAllRequests: boolean | null): this;
    withEnforceOnAllRequests(enforceOnAllRequests: boolean | null): this;
    getEnforcementExemptSecurityPolicyId(): string | null;
    setEnforcementExemptSecurityPolicyId(enforcementExemptSecurityPolicyId: string | null): this;
    withEnforcementExemptSecurityPolicyId(enforcementExemptSecurityPolicyId: string | null): this;
    getAcceptVersionScript(): Gs2Version.ScriptSetting | null;
    setAcceptVersionScript(acceptVersionScript: Gs2Version.ScriptSetting | null): this;
    withAcceptVersionScript(acceptVersionScript: Gs2Version.ScriptSetting | null): this;
    getCheckVersionTriggerScriptId(): string | null;
    setCheckVersionTriggerScriptId(checkVersionTriggerScriptId: string | null): this;
    withCheckVersionTriggerScriptId(checkVersionTriggerScriptId: string | null): this;
    getLogSetting(): Gs2Version.LogSetting | null;
    setLogSetting(logSetting: Gs2Version.LogSetting | null): this;
    withLogSetting(logSetting: Gs2Version.LogSetting | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): UpdateNamespaceRequest;
    toDict(): {
        [key: string]: any;
    };
}
