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
var Gs2Chat = tslib_1.__importStar(require("../model"));
var DeletePostBanByUserIdResult = /** @class */ (function () {
    function DeletePostBanByUserIdResult() {
        this.item = null;
    }
    DeletePostBanByUserIdResult.prototype.getItem = function () {
        return this.item;
    };
    DeletePostBanByUserIdResult.prototype.setItem = function (item) {
        this.item = item;
        return this;
    };
    DeletePostBanByUserIdResult.prototype.withItem = function (item) {
        this.item = item;
        return this;
    };
    DeletePostBanByUserIdResult.fromDict = function (data) {
        return new DeletePostBanByUserIdResult()
            .withItem(Gs2Chat.PostBan.fromDict(data["item"]));
    };
    DeletePostBanByUserIdResult.prototype.toDict = function () {
        var _a;
        return {
            "item": (_a = this.getItem()) === null || _a === void 0 ? void 0 : _a.toDict(),
        };
    };
    return DeletePostBanByUserIdResult;
}());
exports.default = DeletePostBanByUserIdResult;
//# sourceMappingURL=DeletePostBanByUserIdResult.js.map