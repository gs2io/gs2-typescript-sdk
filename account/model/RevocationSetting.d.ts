import IModel from '../../core/interface/IModel';
export default class RevocationSetting implements IModel {
    private revokeOnDeleteTakeOver;
    private revokeOnDeleteAccount;
    getRevokeOnDeleteTakeOver(): boolean | null;
    setRevokeOnDeleteTakeOver(revokeOnDeleteTakeOver: boolean | null): this;
    withRevokeOnDeleteTakeOver(revokeOnDeleteTakeOver: boolean | null): this;
    getRevokeOnDeleteAccount(): boolean | null;
    setRevokeOnDeleteAccount(revokeOnDeleteAccount: boolean | null): this;
    withRevokeOnDeleteAccount(revokeOnDeleteAccount: boolean | null): this;
    static fromDict(data: {
        [key: string]: any;
    }): RevocationSetting | null;
    toDict(): {
        [key: string]: any;
    };
}
