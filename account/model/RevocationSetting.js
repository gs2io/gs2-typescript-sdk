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
var RevocationSetting = /** @class */ (function () {
    function RevocationSetting() {
        this.revokeOnDeleteTakeOver = null;
        this.revokeOnDeleteAccount = null;
    }
    RevocationSetting.prototype.getRevokeOnDeleteTakeOver = function () {
        return this.revokeOnDeleteTakeOver;
    };
    RevocationSetting.prototype.setRevokeOnDeleteTakeOver = function (revokeOnDeleteTakeOver) {
        this.revokeOnDeleteTakeOver = revokeOnDeleteTakeOver;
        return this;
    };
    RevocationSetting.prototype.withRevokeOnDeleteTakeOver = function (revokeOnDeleteTakeOver) {
        this.revokeOnDeleteTakeOver = revokeOnDeleteTakeOver;
        return this;
    };
    RevocationSetting.prototype.getRevokeOnDeleteAccount = function () {
        return this.revokeOnDeleteAccount;
    };
    RevocationSetting.prototype.setRevokeOnDeleteAccount = function (revokeOnDeleteAccount) {
        this.revokeOnDeleteAccount = revokeOnDeleteAccount;
        return this;
    };
    RevocationSetting.prototype.withRevokeOnDeleteAccount = function (revokeOnDeleteAccount) {
        this.revokeOnDeleteAccount = revokeOnDeleteAccount;
        return this;
    };
    RevocationSetting.fromDict = function (data) {
        if (data == undefined || data == null) {
            return null;
        }
        return new RevocationSetting()
            .withRevokeOnDeleteTakeOver(data["revokeOnDeleteTakeOver"])
            .withRevokeOnDeleteAccount(data["revokeOnDeleteAccount"]);
    };
    RevocationSetting.prototype.toDict = function () {
        return {
            "revokeOnDeleteTakeOver": this.getRevokeOnDeleteTakeOver(),
            "revokeOnDeleteAccount": this.getRevokeOnDeleteAccount(),
        };
    };
    return RevocationSetting;
}());
exports.default = RevocationSetting;
//# sourceMappingURL=RevocationSetting.js.map