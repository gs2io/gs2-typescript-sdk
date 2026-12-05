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
var Gs2Enhance = tslib_1.__importStar(require("../model"));
var RestoreProgressByUserIdResult = /** @class */ (function () {
    function RestoreProgressByUserIdResult() {
        this.item = null;
    }
    RestoreProgressByUserIdResult.prototype.getItem = function () {
        return this.item;
    };
    RestoreProgressByUserIdResult.prototype.setItem = function (item) {
        this.item = item;
        return this;
    };
    RestoreProgressByUserIdResult.prototype.withItem = function (item) {
        this.item = item;
        return this;
    };
    RestoreProgressByUserIdResult.fromDict = function (data) {
        return new RestoreProgressByUserIdResult()
            .withItem(Gs2Enhance.Progress.fromDict(data["item"]));
    };
    RestoreProgressByUserIdResult.prototype.toDict = function () {
        var _a;
        return {
            "item": (_a = this.getItem()) === null || _a === void 0 ? void 0 : _a.toDict(),
        };
    };
    return RestoreProgressByUserIdResult;
}());
exports.default = RestoreProgressByUserIdResult;
//# sourceMappingURL=RestoreProgressByUserIdResult.js.map