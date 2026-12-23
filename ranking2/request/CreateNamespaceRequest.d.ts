import IRequest from '../../core/interface/IRequest';
import * as Gs2Ranking2 from '../model';
export default class CreateNamespaceRequest implements IRequest {
    private requestId;
    private contextStack;
    private name;
    private description;
    private transactionSetting;
    private transactionSettingV2;
    private putGlobalRankingScoreScript;
    private putClusterRankingScoreScript;
    private putSubscribeRankingScoreScript;
    private logSetting;
    getRequestId(): string | null;
    setRequestId(requestId: string | null): this;
    withRequestId(requestId: string | null): this;
    getContextStack(): string | null;
    setContextStack(contextStack: string | null): this;
    withContextStack(contextStack: string | null): this;
    getName(): string | null;
    setName(name: string | null): this;
    withName(name: string | null): this;
    getDescription(): string | null;
    setDescription(description: string | null): this;
    withDescription(description: string | null): this;
    /** @deprecated */
    getTransactionSetting(): Gs2Ranking2.TransactionSetting | null;
    /** @deprecated */
    setTransactionSetting(transactionSetting: Gs2Ranking2.TransactionSetting | null): this;
    /** @deprecated */
    withTransactionSetting(transactionSetting: Gs2Ranking2.TransactionSetting | null): this;
    getTransactionSettingV2(): Gs2Ranking2.TransactionSettingV2 | null;
    setTransactionSettingV2(transactionSettingV2: Gs2Ranking2.TransactionSettingV2 | null): this;
    withTransactionSettingV2(transactionSettingV2: Gs2Ranking2.TransactionSettingV2 | null): this;
    getPutGlobalRankingScoreScript(): Gs2Ranking2.ScriptSetting | null;
    setPutGlobalRankingScoreScript(putGlobalRankingScoreScript: Gs2Ranking2.ScriptSetting | null): this;
    withPutGlobalRankingScoreScript(putGlobalRankingScoreScript: Gs2Ranking2.ScriptSetting | null): this;
    getPutClusterRankingScoreScript(): Gs2Ranking2.ScriptSetting | null;
    setPutClusterRankingScoreScript(putClusterRankingScoreScript: Gs2Ranking2.ScriptSetting | null): this;
    withPutClusterRankingScoreScript(putClusterRankingScoreScript: Gs2Ranking2.ScriptSetting | null): this;
    getPutSubscribeRankingScoreScript(): Gs2Ranking2.ScriptSetting | null;
    setPutSubscribeRankingScoreScript(putSubscribeRankingScoreScript: Gs2Ranking2.ScriptSetting | null): this;
    withPutSubscribeRankingScoreScript(putSubscribeRankingScoreScript: Gs2Ranking2.ScriptSetting | null): this;
    getLogSetting(): Gs2Ranking2.LogSetting | null;
    setLogSetting(logSetting: Gs2Ranking2.LogSetting | null): this;
    withLogSetting(logSetting: Gs2Ranking2.LogSetting | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): CreateNamespaceRequest;
    toDict(): {
        [key: string]: any;
    };
}
