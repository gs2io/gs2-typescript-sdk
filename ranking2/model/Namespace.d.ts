import IModel from '../../core/interface/IModel';
import * as Gs2Ranking2 from '../../ranking2/model';
export default class Namespace implements IModel {
    private namespaceId;
    private name;
    private description;
    private transactionSetting;
    private transactionSettingV2;
    private putGlobalRankingScoreScript;
    private putClusterRankingScoreScript;
    private putSubscribeRankingScoreScript;
    private logSetting;
    private createdAt;
    private updatedAt;
    private revision;
    static getRegion(grn: string): string | null;
    static getOwnerId(grn: string): string | null;
    static getNamespaceName(grn: string): string | null;
    static isValid(grn: string): boolean;
    static createGrn(region: string | null, ownerId: string | null, namespaceName: string | null): string | null;
    getNamespaceId(): string | null;
    setNamespaceId(namespaceId: string | null): this;
    withNamespaceId(namespaceId: string | null): this;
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
    getCreatedAt(): number | null;
    setCreatedAt(createdAt: number | null): this;
    withCreatedAt(createdAt: number | null): this;
    getUpdatedAt(): number | null;
    setUpdatedAt(updatedAt: number | null): this;
    withUpdatedAt(updatedAt: number | null): this;
    getRevision(): number | null;
    setRevision(revision: number | null): this;
    withRevision(revision: number | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): Namespace | null;
    toDict(): {
        [key: string]: any;
    };
}
