import IRequest from '../../core/interface/IRequest';
import * as Gs2Chat from '../model';
export default class UpdateNamespaceRequest implements IRequest {
    private requestId;
    private contextStack;
    private namespaceName;
    private description;
    private transactionSetting;
    private transactionSettingV2;
    private allowCreateRoom;
    private messageLifeTimeDays;
    private enableBackendPostBan;
    private postMessageScript;
    private createRoomScript;
    private deleteRoomScript;
    private subscribeRoomScript;
    private unsubscribeRoomScript;
    private postNotification;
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
    getTransactionSetting(): Gs2Chat.TransactionSetting | null;
    /** @deprecated */
    setTransactionSetting(transactionSetting: Gs2Chat.TransactionSetting | null): this;
    /** @deprecated */
    withTransactionSetting(transactionSetting: Gs2Chat.TransactionSetting | null): this;
    getTransactionSettingV2(): Gs2Chat.TransactionSettingV2 | null;
    setTransactionSettingV2(transactionSettingV2: Gs2Chat.TransactionSettingV2 | null): this;
    withTransactionSettingV2(transactionSettingV2: Gs2Chat.TransactionSettingV2 | null): this;
    getAllowCreateRoom(): boolean | null;
    setAllowCreateRoom(allowCreateRoom: boolean | null): this;
    withAllowCreateRoom(allowCreateRoom: boolean | null): this;
    getMessageLifeTimeDays(): number | null;
    setMessageLifeTimeDays(messageLifeTimeDays: number | null): this;
    withMessageLifeTimeDays(messageLifeTimeDays: number | null): this;
    getEnableBackendPostBan(): boolean | null;
    setEnableBackendPostBan(enableBackendPostBan: boolean | null): this;
    withEnableBackendPostBan(enableBackendPostBan: boolean | null): this;
    getPostMessageScript(): Gs2Chat.ScriptSetting | null;
    setPostMessageScript(postMessageScript: Gs2Chat.ScriptSetting | null): this;
    withPostMessageScript(postMessageScript: Gs2Chat.ScriptSetting | null): this;
    getCreateRoomScript(): Gs2Chat.ScriptSetting | null;
    setCreateRoomScript(createRoomScript: Gs2Chat.ScriptSetting | null): this;
    withCreateRoomScript(createRoomScript: Gs2Chat.ScriptSetting | null): this;
    getDeleteRoomScript(): Gs2Chat.ScriptSetting | null;
    setDeleteRoomScript(deleteRoomScript: Gs2Chat.ScriptSetting | null): this;
    withDeleteRoomScript(deleteRoomScript: Gs2Chat.ScriptSetting | null): this;
    getSubscribeRoomScript(): Gs2Chat.ScriptSetting | null;
    setSubscribeRoomScript(subscribeRoomScript: Gs2Chat.ScriptSetting | null): this;
    withSubscribeRoomScript(subscribeRoomScript: Gs2Chat.ScriptSetting | null): this;
    getUnsubscribeRoomScript(): Gs2Chat.ScriptSetting | null;
    setUnsubscribeRoomScript(unsubscribeRoomScript: Gs2Chat.ScriptSetting | null): this;
    withUnsubscribeRoomScript(unsubscribeRoomScript: Gs2Chat.ScriptSetting | null): this;
    getPostNotification(): Gs2Chat.NotificationSetting | null;
    setPostNotification(postNotification: Gs2Chat.NotificationSetting | null): this;
    withPostNotification(postNotification: Gs2Chat.NotificationSetting | null): this;
    getLogSetting(): Gs2Chat.LogSetting | null;
    setLogSetting(logSetting: Gs2Chat.LogSetting | null): this;
    withLogSetting(logSetting: Gs2Chat.LogSetting | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): UpdateNamespaceRequest;
    toDict(): {
        [key: string]: any;
    };
}
