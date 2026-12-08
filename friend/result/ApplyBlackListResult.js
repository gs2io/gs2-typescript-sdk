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
var Gs2Friend = tslib_1.__importStar(require("../model"));
var ApplyBlackListResult = /** @class */ (function () {
    function ApplyBlackListResult() {
        this.item = null;
        this.newContextStack = null;
    }
    ApplyBlackListResult.prototype.getItem = function () {
        return this.item;
    };
    ApplyBlackListResult.prototype.setItem = function (item) {
        this.item = item;
        return this;
    };
    ApplyBlackListResult.prototype.withItem = function (item) {
        this.item = item;
        return this;
    };
    ApplyBlackListResult.prototype.getNewContextStack = function () {
        return this.newContextStack;
    };
    ApplyBlackListResult.prototype.setNewContextStack = function (newContextStack) {
        this.newContextStack = newContextStack;
        return this;
    };
    ApplyBlackListResult.prototype.withNewContextStack = function (newContextStack) {
        this.newContextStack = newContextStack;
        return this;
    };
    ApplyBlackListResult.fromDict = function (data) {
        return new ApplyBlackListResult()
            .withItem(Gs2Friend.BlackList.fromDict(data["item"]))
            .withNewContextStack(data["newContextStack"]);
    };
    ApplyBlackListResult.prototype.toDict = function () {
        var _a;
        return {
            "item": (_a = this.getItem()) === null || _a === void 0 ? void 0 : _a.toDict(),
            "newContextStack": this.getNewContextStack(),
        };
    };
    return ApplyBlackListResult;
}());
exports.default = ApplyBlackListResult;
//# sourceMappingURL=ApplyBlackListResult.js.map