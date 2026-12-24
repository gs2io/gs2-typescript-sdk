"use strict";
/*
Copyright 2016 Game Server Services, Inc. or its affiliates. All Rights
Reserved.

Licensed under the Apache License, Version 2.0 (the "License").
You may not use this file except in compliance with the License.
A copy of the License is located at

 http://www.apache.org/licenses/LICENSE-2.0

or in the "license" file accompanying this file. This file is distributed
on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either
express or implied. See the License for the specific language governing
permissions and limitations under the License.
 */
Object.defineProperty(exports, "__esModule", { value: true });
var tslib_1 = require("tslib");
var Gs2Account = tslib_1.__importStar(require("../../account/model"));
var grnFormat = "grn:gs2:{region}:{ownerId}:account:{namespaceName}";
var Namespace = /** @class */ (function () {
    function Namespace() {
        this.namespaceId = null;
        this.name = null;
        this.description = null;
        this.transactionSetting = null;
        this.transactionSettingV2 = null;
        this.changePasswordIfTakeOver = null;
        this.differentUserIdForLoginAndDataRetention = null;
        this.createAccountScript = null;
        this.authenticationScript = null;
        this.createTakeOverScript = null;
        this.doTakeOverScript = null;
        this.banScript = null;
        this.unBanScript = null;
        this.accountDeletionSetting = null;
        this.requestDeletionScript = null;
        this.cancelDeletionScript = null;
        this.executeDeletionScript = null;
        this.revocationSetting = null;
        this.logSetting = null;
        this.createdAt = null;
        this.updatedAt = null;
        this.revision = null;
    }
    Namespace.getRegion = function (grn) {
        var match = grn.match(grnFormat
            .replace('{region}', '(.*)')
            .replace('{ownerId}', '.*')
            .replace('{namespaceName}', '.*'));
        if (match) {
            return match[1];
        }
        return null;
    };
    Namespace.getOwnerId = function (grn) {
        var match = grn.match(grnFormat
            .replace('{region}', '.*')
            .replace('{ownerId}', '(.*)')
            .replace('{namespaceName}', '.*'));
        if (match) {
            return match[1];
        }
        return null;
    };
    Namespace.getNamespaceName = function (grn) {
        var match = grn.match(grnFormat
            .replace('{region}', '.*')
            .replace('{ownerId}', '.*')
            .replace('{namespaceName}', '(.*)'));
        if (match) {
            return match[1];
        }
        return null;
    };
    Namespace.isValid = function (grn) {
        if (this.getRegion(grn) == null || this.getRegion(grn) === '') {
            return false;
        }
        if (this.getOwnerId(grn) == null || this.getOwnerId(grn) === '') {
            return false;
        }
        if (this.getNamespaceName(grn) == null || this.getNamespaceName(grn) === '') {
            return false;
        }
        return true;
    };
    Namespace.createGrn = function (region, ownerId, namespaceName) {
        return grnFormat
            .replace('{region}', region !== null && region !== void 0 ? region : '')
            .replace('{ownerId}', ownerId !== null && ownerId !== void 0 ? ownerId : '')
            .replace('{namespaceName}', namespaceName !== null && namespaceName !== void 0 ? namespaceName : '');
    };
    Namespace.prototype.getNamespaceId = function () {
        return this.namespaceId;
    };
    Namespace.prototype.setNamespaceId = function (namespaceId) {
        this.namespaceId = namespaceId;
        return this;
    };
    Namespace.prototype.withNamespaceId = function (namespaceId) {
        this.namespaceId = namespaceId;
        return this;
    };
    Namespace.prototype.getName = function () {
        return this.name;
    };
    Namespace.prototype.setName = function (name) {
        this.name = name;
        return this;
    };
    Namespace.prototype.withName = function (name) {
        this.name = name;
        return this;
    };
    Namespace.prototype.getDescription = function () {
        return this.description;
    };
    Namespace.prototype.setDescription = function (description) {
        this.description = description;
        return this;
    };
    Namespace.prototype.withDescription = function (description) {
        this.description = description;
        return this;
    };
    /** @deprecated */
    Namespace.prototype.getTransactionSetting = function () {
        return this.transactionSetting;
    };
    /** @deprecated */
    Namespace.prototype.setTransactionSetting = function (transactionSetting) {
        this.transactionSetting = transactionSetting;
        return this;
    };
    /** @deprecated */
    Namespace.prototype.withTransactionSetting = function (transactionSetting) {
        this.transactionSetting = transactionSetting;
        return this;
    };
    Namespace.prototype.getTransactionSettingV2 = function () {
        return this.transactionSettingV2;
    };
    Namespace.prototype.setTransactionSettingV2 = function (transactionSettingV2) {
        this.transactionSettingV2 = transactionSettingV2;
        return this;
    };
    Namespace.prototype.withTransactionSettingV2 = function (transactionSettingV2) {
        this.transactionSettingV2 = transactionSettingV2;
        return this;
    };
    Namespace.prototype.getChangePasswordIfTakeOver = function () {
        return this.changePasswordIfTakeOver;
    };
    Namespace.prototype.setChangePasswordIfTakeOver = function (changePasswordIfTakeOver) {
        this.changePasswordIfTakeOver = changePasswordIfTakeOver;
        return this;
    };
    Namespace.prototype.withChangePasswordIfTakeOver = function (changePasswordIfTakeOver) {
        this.changePasswordIfTakeOver = changePasswordIfTakeOver;
        return this;
    };
    Namespace.prototype.getDifferentUserIdForLoginAndDataRetention = function () {
        return this.differentUserIdForLoginAndDataRetention;
    };
    Namespace.prototype.setDifferentUserIdForLoginAndDataRetention = function (differentUserIdForLoginAndDataRetention) {
        this.differentUserIdForLoginAndDataRetention = differentUserIdForLoginAndDataRetention;
        return this;
    };
    Namespace.prototype.withDifferentUserIdForLoginAndDataRetention = function (differentUserIdForLoginAndDataRetention) {
        this.differentUserIdForLoginAndDataRetention = differentUserIdForLoginAndDataRetention;
        return this;
    };
    Namespace.prototype.getCreateAccountScript = function () {
        return this.createAccountScript;
    };
    Namespace.prototype.setCreateAccountScript = function (createAccountScript) {
        this.createAccountScript = createAccountScript;
        return this;
    };
    Namespace.prototype.withCreateAccountScript = function (createAccountScript) {
        this.createAccountScript = createAccountScript;
        return this;
    };
    Namespace.prototype.getAuthenticationScript = function () {
        return this.authenticationScript;
    };
    Namespace.prototype.setAuthenticationScript = function (authenticationScript) {
        this.authenticationScript = authenticationScript;
        return this;
    };
    Namespace.prototype.withAuthenticationScript = function (authenticationScript) {
        this.authenticationScript = authenticationScript;
        return this;
    };
    Namespace.prototype.getCreateTakeOverScript = function () {
        return this.createTakeOverScript;
    };
    Namespace.prototype.setCreateTakeOverScript = function (createTakeOverScript) {
        this.createTakeOverScript = createTakeOverScript;
        return this;
    };
    Namespace.prototype.withCreateTakeOverScript = function (createTakeOverScript) {
        this.createTakeOverScript = createTakeOverScript;
        return this;
    };
    Namespace.prototype.getDoTakeOverScript = function () {
        return this.doTakeOverScript;
    };
    Namespace.prototype.setDoTakeOverScript = function (doTakeOverScript) {
        this.doTakeOverScript = doTakeOverScript;
        return this;
    };
    Namespace.prototype.withDoTakeOverScript = function (doTakeOverScript) {
        this.doTakeOverScript = doTakeOverScript;
        return this;
    };
    Namespace.prototype.getBanScript = function () {
        return this.banScript;
    };
    Namespace.prototype.setBanScript = function (banScript) {
        this.banScript = banScript;
        return this;
    };
    Namespace.prototype.withBanScript = function (banScript) {
        this.banScript = banScript;
        return this;
    };
    Namespace.prototype.getUnBanScript = function () {
        return this.unBanScript;
    };
    Namespace.prototype.setUnBanScript = function (unBanScript) {
        this.unBanScript = unBanScript;
        return this;
    };
    Namespace.prototype.withUnBanScript = function (unBanScript) {
        this.unBanScript = unBanScript;
        return this;
    };
    Namespace.prototype.getAccountDeletionSetting = function () {
        return this.accountDeletionSetting;
    };
    Namespace.prototype.setAccountDeletionSetting = function (accountDeletionSetting) {
        this.accountDeletionSetting = accountDeletionSetting;
        return this;
    };
    Namespace.prototype.withAccountDeletionSetting = function (accountDeletionSetting) {
        this.accountDeletionSetting = accountDeletionSetting;
        return this;
    };
    Namespace.prototype.getRequestDeletionScript = function () {
        return this.requestDeletionScript;
    };
    Namespace.prototype.setRequestDeletionScript = function (requestDeletionScript) {
        this.requestDeletionScript = requestDeletionScript;
        return this;
    };
    Namespace.prototype.withRequestDeletionScript = function (requestDeletionScript) {
        this.requestDeletionScript = requestDeletionScript;
        return this;
    };
    Namespace.prototype.getCancelDeletionScript = function () {
        return this.cancelDeletionScript;
    };
    Namespace.prototype.setCancelDeletionScript = function (cancelDeletionScript) {
        this.cancelDeletionScript = cancelDeletionScript;
        return this;
    };
    Namespace.prototype.withCancelDeletionScript = function (cancelDeletionScript) {
        this.cancelDeletionScript = cancelDeletionScript;
        return this;
    };
    Namespace.prototype.getExecuteDeletionScript = function () {
        return this.executeDeletionScript;
    };
    Namespace.prototype.setExecuteDeletionScript = function (executeDeletionScript) {
        this.executeDeletionScript = executeDeletionScript;
        return this;
    };
    Namespace.prototype.withExecuteDeletionScript = function (executeDeletionScript) {
        this.executeDeletionScript = executeDeletionScript;
        return this;
    };
    Namespace.prototype.getRevocationSetting = function () {
        return this.revocationSetting;
    };
    Namespace.prototype.setRevocationSetting = function (revocationSetting) {
        this.revocationSetting = revocationSetting;
        return this;
    };
    Namespace.prototype.withRevocationSetting = function (revocationSetting) {
        this.revocationSetting = revocationSetting;
        return this;
    };
    Namespace.prototype.getLogSetting = function () {
        return this.logSetting;
    };
    Namespace.prototype.setLogSetting = function (logSetting) {
        this.logSetting = logSetting;
        return this;
    };
    Namespace.prototype.withLogSetting = function (logSetting) {
        this.logSetting = logSetting;
        return this;
    };
    Namespace.prototype.getCreatedAt = function () {
        return this.createdAt;
    };
    Namespace.prototype.setCreatedAt = function (createdAt) {
        this.createdAt = createdAt;
        return this;
    };
    Namespace.prototype.withCreatedAt = function (createdAt) {
        this.createdAt = createdAt;
        return this;
    };
    Namespace.prototype.getUpdatedAt = function () {
        return this.updatedAt;
    };
    Namespace.prototype.setUpdatedAt = function (updatedAt) {
        this.updatedAt = updatedAt;
        return this;
    };
    Namespace.prototype.withUpdatedAt = function (updatedAt) {
        this.updatedAt = updatedAt;
        return this;
    };
    Namespace.prototype.getRevision = function () {
        return this.revision;
    };
    Namespace.prototype.setRevision = function (revision) {
        this.revision = revision;
        return this;
    };
    Namespace.prototype.withRevision = function (revision) {
        this.revision = revision;
        return this;
    };
    Namespace.fromDict = function (data) {
        if (data == undefined || data == null) {
            return null;
        }
        return new Namespace()
            .withNamespaceId(data["namespaceId"])
            .withName(data["name"])
            .withDescription(data["description"])
            .withTransactionSetting(Gs2Account.TransactionSetting.fromDict(data["transactionSetting"]))
            .withTransactionSettingV2(Gs2Account.TransactionSettingV2.fromDict(data["transactionSettingV2"]))
            .withChangePasswordIfTakeOver(data["changePasswordIfTakeOver"])
            .withDifferentUserIdForLoginAndDataRetention(data["differentUserIdForLoginAndDataRetention"])
            .withCreateAccountScript(Gs2Account.ScriptSetting.fromDict(data["createAccountScript"]))
            .withAuthenticationScript(Gs2Account.ScriptSetting.fromDict(data["authenticationScript"]))
            .withCreateTakeOverScript(Gs2Account.ScriptSetting.fromDict(data["createTakeOverScript"]))
            .withDoTakeOverScript(Gs2Account.ScriptSetting.fromDict(data["doTakeOverScript"]))
            .withBanScript(Gs2Account.ScriptSetting.fromDict(data["banScript"]))
            .withUnBanScript(Gs2Account.ScriptSetting.fromDict(data["unBanScript"]))
            .withAccountDeletionSetting(Gs2Account.AccountDeletionSetting.fromDict(data["accountDeletionSetting"]))
            .withRequestDeletionScript(Gs2Account.ScriptSetting.fromDict(data["requestDeletionScript"]))
            .withCancelDeletionScript(Gs2Account.ScriptSetting.fromDict(data["cancelDeletionScript"]))
            .withExecuteDeletionScript(Gs2Account.ScriptSetting.fromDict(data["executeDeletionScript"]))
            .withRevocationSetting(Gs2Account.RevocationSetting.fromDict(data["revocationSetting"]))
            .withLogSetting(Gs2Account.LogSetting.fromDict(data["logSetting"]))
            .withCreatedAt(data["createdAt"])
            .withUpdatedAt(data["updatedAt"])
            .withRevision(data["revision"]);
    };
    Namespace.prototype.toDict = function () {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p;
        return {
            "namespaceId": this.getNamespaceId(),
            "name": this.getName(),
            "description": this.getDescription(),
            "transactionSetting": (_a = this.getTransactionSetting()) === null || _a === void 0 ? void 0 : _a.toDict(),
            "transactionSettingV2": (_b = this.getTransactionSettingV2()) === null || _b === void 0 ? void 0 : _b.toDict(),
            "changePasswordIfTakeOver": this.getChangePasswordIfTakeOver(),
            "differentUserIdForLoginAndDataRetention": this.getDifferentUserIdForLoginAndDataRetention(),
            "createAccountScript": (_c = this.getCreateAccountScript()) === null || _c === void 0 ? void 0 : _c.toDict(),
            "authenticationScript": (_d = this.getAuthenticationScript()) === null || _d === void 0 ? void 0 : _d.toDict(),
            "createTakeOverScript": (_e = this.getCreateTakeOverScript()) === null || _e === void 0 ? void 0 : _e.toDict(),
            "doTakeOverScript": (_f = this.getDoTakeOverScript()) === null || _f === void 0 ? void 0 : _f.toDict(),
            "banScript": (_g = this.getBanScript()) === null || _g === void 0 ? void 0 : _g.toDict(),
            "unBanScript": (_h = this.getUnBanScript()) === null || _h === void 0 ? void 0 : _h.toDict(),
            "accountDeletionSetting": (_j = this.getAccountDeletionSetting()) === null || _j === void 0 ? void 0 : _j.toDict(),
            "requestDeletionScript": (_k = this.getRequestDeletionScript()) === null || _k === void 0 ? void 0 : _k.toDict(),
            "cancelDeletionScript": (_l = this.getCancelDeletionScript()) === null || _l === void 0 ? void 0 : _l.toDict(),
            "executeDeletionScript": (_m = this.getExecuteDeletionScript()) === null || _m === void 0 ? void 0 : _m.toDict(),
            "revocationSetting": (_o = this.getRevocationSetting()) === null || _o === void 0 ? void 0 : _o.toDict(),
            "logSetting": (_p = this.getLogSetting()) === null || _p === void 0 ? void 0 : _p.toDict(),
            "createdAt": this.getCreatedAt(),
            "updatedAt": this.getUpdatedAt(),
            "revision": this.getRevision(),
        };
    };
    return Namespace;
}());
exports.default = Namespace;
//# sourceMappingURL=Namespace.js.map