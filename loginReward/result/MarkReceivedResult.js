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
var Gs2LoginReward = tslib_1.__importStar(require("../model"));
var MarkReceivedResult = /** @class */ (function () {
    function MarkReceivedResult() {
        this.item = null;
        this.bonusModel = null;
        this.revertAcquireActions = null;
    }
    MarkReceivedResult.prototype.getItem = function () {
        return this.item;
    };
    MarkReceivedResult.prototype.setItem = function (item) {
        this.item = item;
        return this;
    };
    MarkReceivedResult.prototype.withItem = function (item) {
        this.item = item;
        return this;
    };
    MarkReceivedResult.prototype.getBonusModel = function () {
        return this.bonusModel;
    };
    MarkReceivedResult.prototype.setBonusModel = function (bonusModel) {
        this.bonusModel = bonusModel;
        return this;
    };
    MarkReceivedResult.prototype.withBonusModel = function (bonusModel) {
        this.bonusModel = bonusModel;
        return this;
    };
    MarkReceivedResult.prototype.getRevertAcquireActions = function () {
        return this.revertAcquireActions;
    };
    MarkReceivedResult.prototype.setRevertAcquireActions = function (revertAcquireActions) {
        this.revertAcquireActions = revertAcquireActions;
        return this;
    };
    MarkReceivedResult.prototype.withRevertAcquireActions = function (revertAcquireActions) {
        this.revertAcquireActions = revertAcquireActions;
        return this;
    };
    MarkReceivedResult.fromDict = function (data) {
        return new MarkReceivedResult()
            .withItem(Gs2LoginReward.ReceiveStatus.fromDict(data["item"]))
            .withBonusModel(Gs2LoginReward.BonusModel.fromDict(data["bonusModel"]))
            .withRevertAcquireActions(data.revertAcquireActions ?
            data.revertAcquireActions.map(function (item) {
                return Gs2LoginReward.AcquireAction.fromDict(item);
            }) : null);
    };
    MarkReceivedResult.prototype.toDict = function () {
        var _a, _b;
        return {
            "item": (_a = this.getItem()) === null || _a === void 0 ? void 0 : _a.toDict(),
            "bonusModel": (_b = this.getBonusModel()) === null || _b === void 0 ? void 0 : _b.toDict(),
            "revertAcquireActions": this.getRevertAcquireActions() ?
                this.getRevertAcquireActions().map(function (item) {
                    return item.toDict();
                }) : null,
        };
    };
    return MarkReceivedResult;
}());
exports.default = MarkReceivedResult;
//# sourceMappingURL=MarkReceivedResult.js.map