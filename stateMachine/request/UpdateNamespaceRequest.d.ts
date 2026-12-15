import IRequest from '../../core/interface/IRequest';
import * as Gs2StateMachine from '../model';
export default class UpdateNamespaceRequest implements IRequest {
    private requestId;
    private contextStack;
    private namespaceName;
    private description;
    private supportSpeculativeExecution;
    private transactionSetting;
    private transactionSettingV2;
    private startScript;
    private passScript;
    private errorScript;
    private lowestStateMachineVersion;
    private allowDeleteStatus;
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
    getSupportSpeculativeExecution(): string | null;
    setSupportSpeculativeExecution(supportSpeculativeExecution: string | null): this;
    withSupportSpeculativeExecution(supportSpeculativeExecution: string | null): this;
    /** @deprecated */
    getTransactionSetting(): Gs2StateMachine.TransactionSetting | null;
    /** @deprecated */
    setTransactionSetting(transactionSetting: Gs2StateMachine.TransactionSetting | null): this;
    /** @deprecated */
    withTransactionSetting(transactionSetting: Gs2StateMachine.TransactionSetting | null): this;
    getTransactionSettingV2(): Gs2StateMachine.TransactionSettingV2 | null;
    setTransactionSettingV2(transactionSettingV2: Gs2StateMachine.TransactionSettingV2 | null): this;
    withTransactionSettingV2(transactionSettingV2: Gs2StateMachine.TransactionSettingV2 | null): this;
    getStartScript(): Gs2StateMachine.ScriptSetting | null;
    setStartScript(startScript: Gs2StateMachine.ScriptSetting | null): this;
    withStartScript(startScript: Gs2StateMachine.ScriptSetting | null): this;
    getPassScript(): Gs2StateMachine.ScriptSetting | null;
    setPassScript(passScript: Gs2StateMachine.ScriptSetting | null): this;
    withPassScript(passScript: Gs2StateMachine.ScriptSetting | null): this;
    getErrorScript(): Gs2StateMachine.ScriptSetting | null;
    setErrorScript(errorScript: Gs2StateMachine.ScriptSetting | null): this;
    withErrorScript(errorScript: Gs2StateMachine.ScriptSetting | null): this;
    getLowestStateMachineVersion(): number | null;
    setLowestStateMachineVersion(lowestStateMachineVersion: number | null): this;
    withLowestStateMachineVersion(lowestStateMachineVersion: number | null): this;
    getAllowDeleteStatus(): boolean | null;
    setAllowDeleteStatus(allowDeleteStatus: boolean | null): this;
    withAllowDeleteStatus(allowDeleteStatus: boolean | null): this;
    getLogSetting(): Gs2StateMachine.LogSetting | null;
    setLogSetting(logSetting: Gs2StateMachine.LogSetting | null): this;
    withLogSetting(logSetting: Gs2StateMachine.LogSetting | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): UpdateNamespaceRequest;
    toDict(): {
        [key: string]: any;
    };
}
