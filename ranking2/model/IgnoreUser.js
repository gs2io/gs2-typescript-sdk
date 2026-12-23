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
var IgnoreUser = /** @class */ (function () {
    function IgnoreUser() {
        this.userId = null;
        this.createdAt = null;
    }
    IgnoreUser.prototype.getUserId = function () {
        return this.userId;
    };
    IgnoreUser.prototype.setUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    IgnoreUser.prototype.withUserId = function (userId) {
        this.userId = userId;
        return this;
    };
    IgnoreUser.prototype.getCreatedAt = function () {
        return this.createdAt;
    };
    IgnoreUser.prototype.setCreatedAt = function (createdAt) {
        this.createdAt = createdAt;
        return this;
    };
    IgnoreUser.prototype.withCreatedAt = function (createdAt) {
        this.createdAt = createdAt;
        return this;
    };
    IgnoreUser.fromDict = function (data) {
        if (data == undefined || data == null) {
            return null;
        }
        return new IgnoreUser()
            .withUserId(data["userId"])
            .withCreatedAt(data["createdAt"]);
    };
    IgnoreUser.prototype.toDict = function () {
        return {
            "userId": this.getUserId(),
            "createdAt": this.getCreatedAt(),
        };
    };
    return IgnoreUser;
}());
exports.default = IgnoreUser;
//# sourceMappingURL=IgnoreUser.js.map