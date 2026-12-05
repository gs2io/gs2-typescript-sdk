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
var Gs2Showcase = tslib_1.__importStar(require("../model"));
var IncrementPurchaseCountByUserIdResult = /** @class */ (function () {
    function IncrementPurchaseCountByUserIdResult() {
        this.item = null;
        this.revertAcquireActions = null;
    }
    IncrementPurchaseCountByUserIdResult.prototype.getItem = function () {
        return this.item;
    };
    IncrementPurchaseCountByUserIdResult.prototype.setItem = function (item) {
        this.item = item;
        return this;
    };
    IncrementPurchaseCountByUserIdResult.prototype.withItem = function (item) {
        this.item = item;
        return this;
    };
    IncrementPurchaseCountByUserIdResult.prototype.getRevertAcquireActions = function () {
        return this.revertAcquireActions;
    };
    IncrementPurchaseCountByUserIdResult.prototype.setRevertAcquireActions = function (revertAcquireActions) {
        this.revertAcquireActions = revertAcquireActions;
        return this;
    };
    IncrementPurchaseCountByUserIdResult.prototype.withRevertAcquireActions = function (revertAcquireActions) {
        this.revertAcquireActions = revertAcquireActions;
        return this;
    };
    IncrementPurchaseCountByUserIdResult.fromDict = function (data) {
        return new IncrementPurchaseCountByUserIdResult()
            .withItem(Gs2Showcase.RandomDisplayItem.fromDict(data["item"]))
            .withRevertAcquireActions(data.revertAcquireActions ?
            data.revertAcquireActions.map(function (item) {
                return Gs2Showcase.AcquireAction.fromDict(item);
            }) : null);
    };
    IncrementPurchaseCountByUserIdResult.prototype.toDict = function () {
        var _a;
        return {
            "item": (_a = this.getItem()) === null || _a === void 0 ? void 0 : _a.toDict(),
            "revertAcquireActions": this.getRevertAcquireActions() ?
                this.getRevertAcquireActions().map(function (item) {
                    return item.toDict();
                }) : null,
        };
    };
    return IncrementPurchaseCountByUserIdResult;
}());
exports.default = IncrementPurchaseCountByUserIdResult;
//# sourceMappingURL=IncrementPurchaseCountByUserIdResult.js.map