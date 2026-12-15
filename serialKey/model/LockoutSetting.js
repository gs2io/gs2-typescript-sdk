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
var LockoutSetting = /** @class */ (function () {
    function LockoutSetting() {
        this.maxFailedAttempts = null;
        this.countingPeriodMinutes = null;
        this.lockoutMinutes = null;
    }
    LockoutSetting.prototype.getMaxFailedAttempts = function () {
        return this.maxFailedAttempts;
    };
    LockoutSetting.prototype.setMaxFailedAttempts = function (maxFailedAttempts) {
        this.maxFailedAttempts = maxFailedAttempts;
        return this;
    };
    LockoutSetting.prototype.withMaxFailedAttempts = function (maxFailedAttempts) {
        this.maxFailedAttempts = maxFailedAttempts;
        return this;
    };
    LockoutSetting.prototype.getCountingPeriodMinutes = function () {
        return this.countingPeriodMinutes;
    };
    LockoutSetting.prototype.setCountingPeriodMinutes = function (countingPeriodMinutes) {
        this.countingPeriodMinutes = countingPeriodMinutes;
        return this;
    };
    LockoutSetting.prototype.withCountingPeriodMinutes = function (countingPeriodMinutes) {
        this.countingPeriodMinutes = countingPeriodMinutes;
        return this;
    };
    LockoutSetting.prototype.getLockoutMinutes = function () {
        return this.lockoutMinutes;
    };
    LockoutSetting.prototype.setLockoutMinutes = function (lockoutMinutes) {
        this.lockoutMinutes = lockoutMinutes;
        return this;
    };
    LockoutSetting.prototype.withLockoutMinutes = function (lockoutMinutes) {
        this.lockoutMinutes = lockoutMinutes;
        return this;
    };
    LockoutSetting.fromDict = function (data) {
        if (data == undefined || data == null) {
            return null;
        }
        return new LockoutSetting()
            .withMaxFailedAttempts(data["maxFailedAttempts"])
            .withCountingPeriodMinutes(data["countingPeriodMinutes"])
            .withLockoutMinutes(data["lockoutMinutes"]);
    };
    LockoutSetting.prototype.toDict = function () {
        return {
            "maxFailedAttempts": this.getMaxFailedAttempts(),
            "countingPeriodMinutes": this.getCountingPeriodMinutes(),
            "lockoutMinutes": this.getLockoutMinutes(),
        };
    };
    return LockoutSetting;
}());
exports.default = LockoutSetting;
//# sourceMappingURL=LockoutSetting.js.map