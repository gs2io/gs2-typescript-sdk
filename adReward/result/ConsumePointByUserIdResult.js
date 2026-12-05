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
var Gs2AdReward = tslib_1.__importStar(require("../model"));
var ConsumePointByUserIdResult = /** @class */ (function () {
    function ConsumePointByUserIdResult() {
        this.item = null;
        this.revertAcquireActions = null;
    }
    ConsumePointByUserIdResult.prototype.getItem = function () {
        return this.item;
    };
    ConsumePointByUserIdResult.prototype.setItem = function (item) {
        this.item = item;
        return this;
    };
    ConsumePointByUserIdResult.prototype.withItem = function (item) {
        this.item = item;
        return this;
    };
    ConsumePointByUserIdResult.prototype.getRevertAcquireActions = function () {
        return this.revertAcquireActions;
    };
    ConsumePointByUserIdResult.prototype.setRevertAcquireActions = function (revertAcquireActions) {
        this.revertAcquireActions = revertAcquireActions;
        return this;
    };
    ConsumePointByUserIdResult.prototype.withRevertAcquireActions = function (revertAcquireActions) {
        this.revertAcquireActions = revertAcquireActions;
        return this;
    };
    ConsumePointByUserIdResult.fromDict = function (data) {
        return new ConsumePointByUserIdResult()
            .withItem(Gs2AdReward.Point.fromDict(data["item"]))
            .withRevertAcquireActions(data.revertAcquireActions ?
            data.revertAcquireActions.map(function (item) {
                return Gs2AdReward.AcquireAction.fromDict(item);
            }) : null);
    };
    ConsumePointByUserIdResult.prototype.toDict = function () {
        var _a;
        return {
            "item": (_a = this.getItem()) === null || _a === void 0 ? void 0 : _a.toDict(),
            "revertAcquireActions": this.getRevertAcquireActions() ?
                this.getRevertAcquireActions().map(function (item) {
                    return item.toDict();
                }) : null,
        };
    };
    return ConsumePointByUserIdResult;
}());
exports.default = ConsumePointByUserIdResult;
//# sourceMappingURL=ConsumePointByUserIdResult.js.map